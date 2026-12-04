import assert from "node:assert/strict";
import http from "node:http";
import {
  extractRenderedVersoProse,
  extractVerbatimProseFromHtml,
  findShippedTemplateStep,
  openStudio,
  pauseStagePlayerIfPlaying,
  stepStagePlayerToIndex,
  waitForBeaconsSettled,
  waitForVersoProseReady,
} from "./browser.js";
import {
  FPIL_SUBSTANTIVE_PATHS,
  FPIL_UNCOVERED_PATHS,
  ISOLATION_HEADERS,
  PERSONA_IDS,
  RESIZER_BOUNDS,
  readSyncedPageJson,
} from "./contracts.js";
import type { BookId, E2ETestCase } from "./types.js";

interface RawHttpResponse {
  status: number;
  headers: http.IncomingHttpHeaders;
  body: string;
}

function rawHttpRequest(
  baseUrl: string,
  method: string,
  rawPath: string,
): Promise<RawHttpResponse> {
  const parsed = new URL(baseUrl);
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: parsed.hostname,
        port: parsed.port ? Number(parsed.port) : 80,
        method,
        path: rawPath,
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("error", reject);
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () => {
          resolve({
            status: res.statusCode ?? 0,
            headers: res.headers,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
      },
    );
    req.setTimeout(15_000, () => {
      req.destroy(new Error(`rawHttpRequest timed out: ${method} ${rawPath}`));
    });
    req.on("error", reject);
    req.end();
  });
}

function normalizeWhitespace(raw: string | null | undefined): string {
  return (raw ?? "").replace(/\s+/g, " ").trim();
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function normalizedLevenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 0;

  // Keep shorter string as columns for O(min(m, n)) memory.
  const [rows, cols] = a.length >= b.length ? [a, b] : [b, a];
  let prev = new Uint32Array(cols.length + 1);
  let curr = new Uint32Array(cols.length + 1);
  for (let j = 0; j <= cols.length; j++) {
    prev[j] = j;
  }

  for (let i = 1; i <= rows.length; i++) {
    curr[0] = i;
    const rc = rows.charCodeAt(i - 1);
    for (let j = 1; j <= cols.length; j++) {
      const cost = rc === cols.charCodeAt(j - 1) ? 0 : 1;
      const del = prev[j]! + 1;
      const ins = curr[j - 1]! + 1;
      const sub = prev[j - 1]! + cost;
      curr[j] = del < ins ? (del < sub ? del : sub) : ins < sub ? ins : sub;
    }
    const tmp = prev;
    prev = curr;
    curr = tmp;
  }

  return prev[cols.length]! / maxLen;
}

export const TIER2_READER_COVERAGE_TESTS: readonly E2ETestCase[] = [
  // ── F01: Verbatim Official Verso Book Text Preservation (5) ─────────────
  {
    id: "T2-F01-01",
    tier: 2,
    features: ["F01"],
    title:
      "Cover root pages (page='/', slug='root') for TPIL4 & FPIL render verbatim prose with 0 code blocks and 0 QED buttons",
    async run(ctx) {
      const books: readonly BookId[] = ["tpil4", "fpil"];

      await ctx.withPage({ site: "hub" }, async (session) => {
        for (const book of books) {
          const rootJson = readSyncedPageJson(ctx.repoRoot, book, "root");
          assert.equal(
            rootJson.pagePath,
            "",
            `${book}/pages/root.json pagePath must be empty string`,
          );
          assert.equal(
            Object.keys(rootJson.runnableSnippets).length,
            0,
            `${book}/pages/root.json should declare 0 runnableSnippets`,
          );
          const expected = extractVerbatimProseFromHtml(rootJson.mainHtml);
          assert.equal(
            expected.codeBlocks.length,
            0,
            `${book}/pages/root.json expected 0 codeBlocks`,
          );

          // Note: ?page=%2F resolves cleanly to root.json (empty ?page= falls back to default chapter).
          await session.goto(`/?book=${book}&page=%2F&noautoboot=1`);
          await waitForVersoProseReady(session.page);
          await session.page.waitForTimeout(150);

          const rendered = await extractRenderedVersoProse(session.page);
          assert.equal(
            await session.page.locator(".lad-prose-qed-btn").count(),
            0,
            `${book} cover root page must attach 0 .lad-prose-qed-btn controls`,
          );
          assert.equal(
            await session.page.locator("[data-testid^='lad-beacon-']").count(),
            0,
            `${book} cover root page must render 0 prose beacons`,
          );
          assert.equal(
            rendered.codeBlocks.length,
            0,
            `${book} cover root page must render 0 code blocks`,
          );
          assert.deepEqual(
            rendered.paragraphs,
            expected.paragraphs,
            `${book} cover root page paragraphs diverged from verbatim root.json`,
          );
          assert.equal(
            rendered.fullText,
            expected.fullText,
            `${book} cover root page fullText diverged from verbatim root.json`,
          );
        }

        // Also confirm clicking .brand-btn from a chapter reaches the TPIL4 cover root page.
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1",
        );
        await waitForVersoProseReady(session.page);
        const brandBtn = session.page.locator(".brand-btn").first();
        await brandBtn.waitFor({ state: "visible", timeout: 10_000 });
        await brandBtn.click();
        const tpilRoot = extractVerbatimProseFromHtml(
          readSyncedPageJson(ctx.repoRoot, "tpil4", "root").mainHtml,
        );
        await session.page.waitForFunction(
          (expectedTitle) => {
            const h1 = document.querySelector("div.verso-prose h1");
            return Boolean(
              h1 && (h1.textContent ?? "").includes(expectedTitle),
            );
          },
          "Theorem Proving in Lean 4",
          { timeout: 10_000 },
        );
        const brandRendered = await extractRenderedVersoProse(session.page);
        assert.equal(
          brandRendered.fullText,
          tpilRoot.fullText,
          "Clicking .brand-btn did not load verbatim TPIL4 cover root page",
        );
        assert.equal(
          await session.page.locator(".lad-prose-qed-btn").count(),
          0,
          "Cover root page navigated via .brand-btn must have 0 .lad-prose-qed-btn controls",
        );

        session.assertZeroErrors("T2-F01-01");
      });
    },
  },
  {
    id: "T2-F01-02",
    tier: 2,
    features: ["F01"],
    title:
      "Longest FPIL mega-page (Worked-Example___-Typed-Queries/, 6,914 words) preserves 100% verbatim prose & code blocks",
    async run(ctx) {
      const pagePath =
        "Programming-with-Dependent-Types/Worked-Example___-Typed-Queries/";
      const slug =
        "programming-with-dependent-types--worked-example-typed-queries";
      const pageJson = readSyncedPageJson(ctx.repoRoot, "fpil", slug);
      const expected = extractVerbatimProseFromHtml(pageJson.mainHtml);
      const expectedWords = countWords(expected.fullText);
      assert.ok(
        expectedWords >= 6500,
        `Expected mega-page word count >= 6500, got ${expectedWords}`,
      );

      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          `/?book=fpil&page=${encodeURIComponent(pagePath)}&noautoboot=1`,
        );
        await waitForVersoProseReady(session.page);
        await session.page
          .locator(".lad-prose-qed-btn")
          .first()
          .waitFor({ state: "visible", timeout: 15_000 });

        const rendered = await extractRenderedVersoProse(session.page);
        const renderedWords = countWords(rendered.fullText);
        assert.equal(
          renderedWords,
          expectedWords,
          `Mega-page rendered word count mismatch (got ${renderedWords}, expected ${expectedWords})`,
        );
        assert.equal(
          rendered.paragraphs.length,
          expected.paragraphs.length,
          `Mega-page paragraph count mismatch (got ${rendered.paragraphs.length}, expected ${expected.paragraphs.length})`,
        );
        assert.deepEqual(
          rendered.paragraphs,
          expected.paragraphs,
          "Mega-page rendered paragraphs diverged from verbatim mainHtml",
        );
        assert.deepEqual(
          rendered.codeBlocks,
          expected.codeBlocks,
          "Mega-page rendered code blocks diverged from verbatim mainHtml",
        );
        assert.equal(
          rendered.fullText,
          expected.fullText,
          "Mega-page rendered fullText diverged from verbatim mainHtml",
        );

        const qedBtnCount = await session.page
          .locator(".lad-prose-qed-btn")
          .count();
        assert.ok(
          qedBtnCount >= 1,
          `Expected >= 1 .lad-prose-qed-btn on mega-page, got ${qedBtnCount}`,
        );
        session.assertZeroErrors("T2-F01-02");
      });
    },
  },
  {
    id: "T2-F01-03",
    tier: 2,
    features: ["F01"],
    title:
      "FPIL pagePath containing ___ and -- (Hello___-World___/Worked-Example___--cat/) routes and renders verbatim prose",
    async run(ctx) {
      const pagePath = "Hello___-World___/Worked-Example___--cat/";
      const slug = "hello-world--worked-example-cat";
      const pageJson = readSyncedPageJson(ctx.repoRoot, "fpil", slug);
      const expected = extractVerbatimProseFromHtml(pageJson.mainHtml);

      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          `/?book=fpil&page=${encodeURIComponent(pagePath)}&noautoboot=1`,
        );
        await waitForVersoProseReady(session.page);

        const h1Text = normalizeWhitespace(
          await session.page.locator("div.verso-prose h1").first().textContent(),
        );
        assert.ok(
          h1Text.includes("Worked Example: cat"),
          `Expected h1 containing "Worked Example: cat", got "${h1Text}"`,
        );

        const currentPageParam = new URL(session.page.url()).searchParams.get(
          "page",
        );
        assert.equal(
          currentPageParam,
          pagePath,
          `Expected URL ?page= to preserve special punctuation "${pagePath}", got "${String(currentPageParam)}"`,
        );

        const rendered = await extractRenderedVersoProse(session.page);
        assert.deepEqual(
          rendered.paragraphs,
          expected.paragraphs,
          "Special-punctuation slug paragraphs diverged from verbatim mainHtml",
        );
        assert.deepEqual(
          rendered.codeBlocks,
          expected.codeBlocks,
          "Special-punctuation slug codeBlocks diverged from verbatim mainHtml",
        );
        assert.equal(
          rendered.fullText,
          expected.fullText,
          "Special-punctuation slug fullText diverged from verbatim mainHtml",
        );
        session.assertZeroErrors("T2-F01-03");
      });
    },
  },
  {
    id: "T2-F01-04",
    tier: 2,
    features: ["F01"],
    title:
      "Non-existent ?page=Does-Not-Exist/ recovers gracefully to book cover page with zero pageerror or 404 requests",
    async run(ctx) {
      const books: readonly BookId[] = ["tpil4", "fpil"];

      await ctx.withPage({ site: "hub" }, async (session) => {
        for (const book of books) {
          const expectedRoot = extractVerbatimProseFromHtml(
            readSyncedPageJson(ctx.repoRoot, book, "root").mainHtml,
          );
          await session.goto(
            `/?book=${book}&page=Does-Not-Exist%2F&noautoboot=1`,
          );
          await waitForVersoProseReady(session.page);

          const rendered = await extractRenderedVersoProse(session.page);
          assert.ok(
            !rendered.fullText.includes("Could not load"),
            `${book}: unexpected load error banner rendered for Does-Not-Exist/: ${rendered.fullText.slice(0, 200)}`,
          );
          assert.deepEqual(
            rendered.paragraphs,
            expectedRoot.paragraphs,
            `${book}: Does-Not-Exist/ did not recover cleanly to cover root paragraphs`,
          );
          assert.equal(
            rendered.fullText,
            expectedRoot.fullText,
            `${book}: Does-Not-Exist/ did not recover cleanly to cover root fullText`,
          );
        }
        session.assertZeroErrors("T2-F01-04");
      });
    },
  },
  {
    id: "T2-F01-05",
    tier: 2,
    features: ["F01"],
    title:
      "Upstream verbatim typo 'tricker' is preserved untouched on FPIL Ch. 4.3 (Monads/Example___-Arithmetic-in-Monads/)",
    async run(ctx) {
      const pagePath = "Monads/Example___-Arithmetic-in-Monads/";
      const slug = "monads--example-arithmetic-in-monads";
      const pageJson = readSyncedPageJson(ctx.repoRoot, "fpil", slug);
      const expected = extractVerbatimProseFromHtml(pageJson.mainHtml);

      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          `/?book=fpil&page=${encodeURIComponent(pagePath)}&noautoboot=1`,
        );
        await waitForVersoProseReady(session.page);

        const rendered = await extractRenderedVersoProse(session.page);
        assert.ok(
          rendered.paragraphs.some((p) => p.includes("bind is a bit tricker.")),
          'Expected verbatim upstream typo "bind is a bit tricker." to be preserved untouched on FPIL Ch. 4.3',
        );
        assert.deepEqual(
          rendered.paragraphs,
          expected.paragraphs,
          "FPIL Ch. 4.3 paragraphs diverged from verbatim mainHtml",
        );
        assert.equal(
          rendered.fullText,
          expected.fullText,
          "FPIL Ch. 4.3 fullText diverged from verbatim mainHtml",
        );
        session.assertZeroErrors("T2-F01-05");
      });
    },
  },

  // ── F02: Default-On init-Only QED64 Editor & Decluttered 2-Tab Rail (5) ─
  {
    id: "T2-F02-01",
    tier: 2,
    features: ["F02"],
    title:
      "?mode=both is rejected and falls back cleanly to init-only QED64 tab with zero split tab",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=both",
        );
        await waitForVersoProseReady(session.page);

        const qedTab = session.page.locator("[data-testid='sideview-tab-qed64']");
        const animTab = session.page.locator(
          "[data-testid='sideview-tab-animations']",
        );
        await qedTab.waitFor({ state: "visible", timeout: 10_000 });

        assert.equal(
          await qedTab.getAttribute("aria-selected"),
          "true",
          "Expected ?mode=both to fall back to sideview-tab-qed64 active",
        );
        assert.equal(
          await animTab.getAttribute("aria-selected"),
          "false",
          "Expected sideview-tab-animations to be inactive on ?mode=both",
        );
        assert.equal(
          await session.page.locator("[data-testid='sideview-tab-split']").count(),
          0,
          "Legacy split/Both tab must not exist on ?mode=both",
        );
        assert.equal(
          await session.page.locator(".sideview-tab").count(),
          2,
          "Expected strictly 2 sideview tabs on ?mode=both",
        );
        assert.equal(
          await session.page
            .locator("[data-testid='lad-companion-stage']")
            .count(),
          0,
          "Companion stage must not mount in split view on ?mode=both",
        );

        await session.page
          .locator("[data-testid='qed64-side-view']")
          .waitFor({ state: "visible", timeout: 10_000 });
        const iframe = session.page.locator("[data-testid='qed64-iframe']");
        await iframe.waitFor({ state: "visible", timeout: 10_000 });
        const src = (await iframe.getAttribute("src")) ?? "";
        assert.ok(
          src.includes("snapshots=snapshots%2Finit-only"),
          `Expected qed64-iframe src to enforce init-only snapshots on ?mode=both, got: ${src}`,
        );

        session.assertZeroMathlibRequests("T2-F02-01");
        session.assertZeroErrors("T2-F02-01");
      });
    },
  },
  {
    id: "T2-F02-02",
    tier: 2,
    features: ["F02"],
    title:
      "?mode=invalid-tab falls back cleanly to init-only QED64 editor without error",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=fpil&page=Getting-to-Know-Lean%2FEvaluating-Expressions%2F&mode=invalid-tab",
        );
        await waitForVersoProseReady(session.page);

        const qedTab = session.page.locator("[data-testid='sideview-tab-qed64']");
        const animTab = session.page.locator(
          "[data-testid='sideview-tab-animations']",
        );
        await qedTab.waitFor({ state: "visible", timeout: 10_000 });

        assert.equal(
          await qedTab.getAttribute("aria-selected"),
          "true",
          "Expected ?mode=invalid-tab to fall back to sideview-tab-qed64 active",
        );
        assert.equal(
          await animTab.getAttribute("aria-selected"),
          "false",
          "Expected sideview-tab-animations to be inactive on ?mode=invalid-tab",
        );
        assert.equal(
          await session.page.locator("[data-testid='sideview-tab-split']").count(),
          0,
          "Split tab must not exist on ?mode=invalid-tab",
        );
        assert.equal(
          await session.page.locator(".sideview-tab").count(),
          2,
          "Expected strictly 2 sideview tabs on ?mode=invalid-tab",
        );
        assert.equal(
          await session.page
            .locator("[data-testid='lad-companion-stage']")
            .count(),
          0,
          "Companion stage must not render when falling back to qed64",
        );

        const iframe = session.page.locator("[data-testid='qed64-iframe']");
        await iframe.waitFor({ state: "visible", timeout: 10_000 });
        const src = (await iframe.getAttribute("src")) ?? "";
        assert.ok(
          src.includes("snapshots=snapshots%2Finit-only"),
          `Expected qed64-iframe src to reference init-only snapshots on ?mode=invalid-tab, got: ${src}`,
        );

        session.assertZeroMathlibRequests("T2-F02-02");
        session.assertZeroErrors("T2-F02-02");
      });
    },
  },
  {
    id: "T2-F02-03",
    tier: 2,
    features: ["F02"],
    title:
      "?noautoboot=1 suppresses immediate qed64-iframe auto-boot while showing qed64-launch-btn that boots init-only iframe on click",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1",
        );
        await waitForVersoProseReady(session.page);

        const qedTab = session.page.locator("[data-testid='sideview-tab-qed64']");
        await qedTab.waitFor({ state: "visible", timeout: 10_000 });
        assert.equal(
          await qedTab.getAttribute("aria-selected"),
          "true",
          "sideview-tab-qed64 must be active with ?noautoboot=1",
        );

        const iframe = session.page.locator("[data-testid='qed64-iframe']");
        assert.equal(
          await iframe.count(),
          0,
          "qed64-iframe must NOT auto-mount when ?noautoboot=1 is set",
        );

        const launchBtn = session.page.locator(
          "[data-testid='qed64-launch-btn']",
        );
        await launchBtn.waitFor({ state: "visible", timeout: 10_000 });
        assert.equal(
          await launchBtn.isEnabled(),
          true,
          "qed64-launch-btn must be enabled when ?noautoboot=1 is set",
        );

        await launchBtn.click();
        await iframe.waitFor({ state: "visible", timeout: 10_000 });
        const src = (await iframe.getAttribute("src")) ?? "";
        assert.ok(
          src.includes("snapshots=snapshots%2Finit-only"),
          `Expected manually launched qed64-iframe to use init-only snapshots, got: ${src}`,
        );

        session.assertZeroMathlibRequests("T2-F02-03");
        session.assertZeroErrors("T2-F02-03");
      });
    },
  },
  {
    id: "T2-F02-04",
    tier: 2,
    features: ["F02"],
    title:
      "Real vite preview rejects /snapshots/init-only/ path traversal & subpaths with HTTP 404 and COOP/COEP/CORP headers",
    async run(ctx) {
      const previewUrl = await ctx.getPreviewUrl("hub");
      const rawPaths = [
        "/snapshots/init-only/..%2Fsecret",
        "/snapshots/init-only/sub/path",
        "/snapshots/init-only/",
      ];

      for (const rawPath of rawPaths) {
        const resp = await rawHttpRequest(previewUrl, "GET", rawPath);
        assert.equal(
          resp.status,
          404,
          `Expected HTTP 404 for GET ${rawPath} on vite preview, got ${resp.status}`,
        );
        for (const [headerName, expectedValue] of Object.entries(
          ISOLATION_HEADERS,
        )) {
          assert.equal(
            resp.headers[headerName],
            expectedValue,
            `Header ${headerName} mismatch on 404 response for ${rawPath}`,
          );
        }
      }
    },
  },
  {
    id: "T2-F02-05",
    tier: 2,
    features: ["F02"],
    title:
      "Real vite preview rejects POST /snapshots/init-only/index.json with HTTP 405 and Allow: GET, HEAD",
    async run(ctx) {
      const previewUrl = await ctx.getPreviewUrl("hub");
      const resp = await fetch(`${previewUrl}/snapshots/init-only/index.json`, {
        method: "POST",
      });
      await resp.text();

      assert.equal(
        resp.status,
        405,
        `Expected HTTP 405 for POST /snapshots/init-only/index.json on vite preview (matching Cloudflare Pages Function functions/snapshots/[[path]].ts), got ${resp.status} (Allow: ${String(resp.headers.get("allow"))})`,
      );
      const allow = resp.headers.get("allow") ?? "";
      const allowedMethods = allow
        .split(",")
        .map((m) => m.trim().toUpperCase())
        .filter(Boolean)
        .sort();
      assert.deepEqual(
        allowedMethods,
        ["GET", "HEAD"],
        `Expected Allow header strictly equal to "GET, HEAD" on 405 response, got: "${allow}"`,
      );
      for (const [headerName, expectedValue] of Object.entries(
        ISOLATION_HEADERS,
      )) {
        assert.equal(
          resp.headers.get(headerName),
          expectedValue,
          `Header ${headerName} mismatch on 405 response for POST /snapshots/init-only/index.json`,
        );
      }
    },
  },

  // ── F03: Dual-Mode Drag-Resizer & Companion Jump-Pill Strip (5) ─────────
  {
    id: "T2-F03-01",
    tier: 2,
    features: ["F03"],
    title:
      "Resizer lower clamp boundary recovers localStorage['lad-side-width']='50' into valid [380, 1040] range",
    async run(ctx) {
      await ctx.withPage(
        { site: "hub", initialLocalStorage: { "lad-side-width": "50" } },
        async (session) => {
          await session.goto(
            "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&noautoboot=1",
          );
          await waitForVersoProseReady(session.page);
          await session.page
            .locator("[data-testid='lad-companion-stage']")
            .waitFor({ state: "visible", timeout: 15_000 });

          const resizer = session.page.locator(
            "[data-testid='sideview-resizer']",
          );
          await resizer.waitFor({ state: "visible", timeout: 10_000 });
          const stageCol = session.page.locator(".reader-stage-col");

          const ariaVal = Number(await resizer.getAttribute("aria-valuenow"));
          const renderedWidth = (await stageCol.boundingBox())?.width ?? 0;
          const stored = await session.page.evaluate(() =>
            window.localStorage.getItem("lad-side-width"),
          );

          assert.ok(
            Number.isFinite(ariaVal) &&
              ariaVal >= RESIZER_BOUNDS.min &&
              ariaVal <= RESIZER_BOUNDS.max &&
              ariaVal !== 50,
            `Expected out-of-range stored width "50" to clamp/recover into [${RESIZER_BOUNDS.min}, ${RESIZER_BOUNDS.max}], got aria-valuenow=${ariaVal}`,
          );
          assert.ok(
            renderedWidth >= RESIZER_BOUNDS.min - 2 &&
              Math.abs(renderedWidth - ariaVal) <= 6,
            `Expected rendered rail width (${renderedWidth}px) to match recovered aria-valuenow (${ariaVal}px) and be >= ${RESIZER_BOUNDS.min}px`,
          );
          assert.equal(
            Number(stored),
            ariaVal,
            `Expected localStorage['lad-side-width'] to be repaired to ${ariaVal}, got "${String(stored)}"`,
          );
          session.assertZeroErrors("T2-F03-01");
        },
      );
    },
  },
  {
    id: "T2-F03-02",
    tier: 2,
    features: ["F03"],
    title:
      "Resizer upper clamp boundary recovers localStorage['lad-side-width']='9999' into valid [380, 1040] range with zero overflow",
    async run(ctx) {
      await ctx.withPage(
        { site: "hub", initialLocalStorage: { "lad-side-width": "9999" } },
        async (session) => {
          await session.goto(
            "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&noautoboot=1",
          );
          await waitForVersoProseReady(session.page);
          await session.page
            .locator("[data-testid='lad-companion-stage']")
            .waitFor({ state: "visible", timeout: 15_000 });

          const resizer = session.page.locator(
            "[data-testid='sideview-resizer']",
          );
          await resizer.waitFor({ state: "visible", timeout: 10_000 });
          const stageCol = session.page.locator(".reader-stage-col");

          const ariaVal = Number(await resizer.getAttribute("aria-valuenow"));
          const renderedWidth = (await stageCol.boundingBox())?.width ?? 0;
          const { stored, pageOverflow } = await session.page.evaluate(() => ({
            stored: window.localStorage.getItem("lad-side-width"),
            pageOverflow:
              document.documentElement.scrollWidth - window.innerWidth,
          }));

          assert.ok(
            Number.isFinite(ariaVal) &&
              ariaVal >= RESIZER_BOUNDS.min &&
              ariaVal <= RESIZER_BOUNDS.max &&
              ariaVal !== 9999,
            `Expected out-of-range stored width "9999" to clamp/recover into [${RESIZER_BOUNDS.min}, ${RESIZER_BOUNDS.max}], got aria-valuenow=${ariaVal}`,
          );
          assert.ok(
            renderedWidth <= RESIZER_BOUNDS.max + 2 &&
              Math.abs(renderedWidth - ariaVal) <= 6,
            `Expected rendered rail width (${renderedWidth}px) to match recovered aria-valuenow (${ariaVal}px) and be <= ${RESIZER_BOUNDS.max}px`,
          );
          assert.equal(
            Number(stored),
            ariaVal,
            `Expected localStorage['lad-side-width'] to be repaired to ${ariaVal}, got "${String(stored)}"`,
          );
          assert.ok(
            pageOverflow <= 4,
            `Expected horizontal overflow <= 4px after recovering width="9999", got ${pageOverflow}px`,
          );
          session.assertZeroErrors("T2-F03-02");
        },
      );
    },
  },
  {
    id: "T2-F03-03",
    tier: 2,
    features: ["F03"],
    title:
      "Malformed localStorage['lad-side-width']='not-a-number' recovers gracefully to default width and persists cleanly",
    async run(ctx) {
      await ctx.withPage(
        {
          site: "hub",
          initialLocalStorage: { "lad-side-width": "not-a-number" },
        },
        async (session) => {
          await session.goto(
            "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&noautoboot=1",
          );
          await waitForVersoProseReady(session.page);
          await session.page
            .locator("[data-testid='lad-companion-stage']")
            .waitFor({ state: "visible", timeout: 15_000 });

          const resizer = session.page.locator(
            "[data-testid='sideview-resizer']",
          );
          await resizer.waitFor({ state: "visible", timeout: 10_000 });
          const stageCol = session.page.locator(".reader-stage-col");

          const ariaVal = Number(await resizer.getAttribute("aria-valuenow"));
          const renderedWidth = (await stageCol.boundingBox())?.width ?? 0;
          const stored = await session.page.evaluate(() =>
            window.localStorage.getItem("lad-side-width"),
          );

          assert.ok(
            Number.isFinite(ariaVal) && ariaVal >= 460 && ariaVal <= 640,
            `Expected malformed width to recover to default [460, 640] range, got aria-valuenow=${ariaVal}`,
          );
          assert.ok(
            Math.abs(renderedWidth - ariaVal) <= 6,
            `Rendered rail width (${renderedWidth}px) diverged from recovered aria-valuenow (${ariaVal}px)`,
          );
          assert.ok(
            stored !== null &&
              stored !== "not-a-number" &&
              stored !== "NaN" &&
              Number(stored) === ariaVal,
            `Expected repaired finite numeric string in localStorage, got "${String(stored)}"`,
          );

          await session.page.reload({ waitUntil: "domcontentloaded" });
          await waitForVersoProseReady(session.page);
          await resizer.waitFor({ state: "visible", timeout: 10_000 });
          const ariaAfterReload = Number(
            await resizer.getAttribute("aria-valuenow"),
          );
          assert.equal(
            ariaAfterReload,
            ariaVal,
            `Expected repaired width (${ariaVal}) to persist across reload, got ${ariaAfterReload}`,
          );
          session.assertZeroErrors("T2-F03-03");
        },
      );
    },
  },
  {
    id: "T2-F03-04",
    tier: 2,
    features: ["F03"],
    title:
      "Repeated ArrowLeft×30 and ArrowRight×30 clamp strictly within [380, 1040] without NaN or horizontal overflow",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&noautoboot=1",
        );
        await waitForVersoProseReady(session.page);
        await session.page
          .locator("[data-testid='lad-companion-stage']")
          .waitFor({ state: "visible", timeout: 15_000 });

        const resizer = session.page.locator("[data-testid='sideview-resizer']");
        await resizer.waitFor({ state: "visible", timeout: 10_000 });
        const stageCol = session.page.locator(".reader-stage-col");
        await resizer.focus();

        // Press ArrowLeft 30 times (+1200px) -> hits upper clamp <= 1040.
        for (let i = 0; i < 30; i++) {
          await session.page.keyboard.press("ArrowLeft");
        }
        const maxVal = Number(await resizer.getAttribute("aria-valuenow"));
        const maxWidth = (await stageCol.boundingBox())?.width ?? 0;
        const maxState = await session.page.evaluate(() => ({
          stored: window.localStorage.getItem("lad-side-width"),
          overflow: document.documentElement.scrollWidth - window.innerWidth,
        }));

        assert.ok(
          Number.isFinite(maxVal) &&
            maxVal >= 700 &&
            maxVal <= RESIZER_BOUNDS.max,
          `Expected ArrowLeft×30 to clamp within [700, ${RESIZER_BOUNDS.max}], got ${maxVal}`,
        );
        assert.ok(
          Math.abs(maxWidth - maxVal) <= 6,
          `Rendered width (${maxWidth}px) diverged from upper-clamped aria-valuenow (${maxVal}px)`,
        );
        assert.equal(
          Number(maxState.stored),
          maxVal,
          `Expected localStorage['lad-side-width']=${maxVal} at upper clamp, got "${String(maxState.stored)}"`,
        );
        assert.ok(
          maxState.overflow <= 4,
          `Expected <= 4px horizontal overflow at upper clamp, got ${maxState.overflow}px`,
        );

        // Press ArrowRight 30 times (-1200px) -> hits exact lower clamp 380.
        for (let i = 0; i < 30; i++) {
          await session.page.keyboard.press("ArrowRight");
        }
        const minVal = Number(await resizer.getAttribute("aria-valuenow"));
        const minWidth = (await stageCol.boundingBox())?.width ?? 0;
        const minState = await session.page.evaluate(() => ({
          stored: window.localStorage.getItem("lad-side-width"),
          overflow: document.documentElement.scrollWidth - window.innerWidth,
        }));

        assert.equal(
          minVal,
          RESIZER_BOUNDS.min,
          `Expected ArrowRight×30 to hit exact lower clamp ${RESIZER_BOUNDS.min}, got ${minVal}`,
        );
        assert.ok(
          Math.abs(minWidth - RESIZER_BOUNDS.min) <= 6,
          `Rendered width (${minWidth}px) diverged from lower clamp ${RESIZER_BOUNDS.min}px`,
        );
        assert.equal(
          minState.stored,
          String(RESIZER_BOUNDS.min),
          `Expected localStorage['lad-side-width']="${RESIZER_BOUNDS.min}" at lower clamp, got "${String(minState.stored)}"`,
        );
        assert.ok(
          minState.overflow <= 4,
          `Expected <= 4px horizontal overflow at lower clamp, got ${minState.overflow}px`,
        );
        session.assertZeroErrors("T2-F03-04");
      });
    },
  },
  {
    id: "T2-F03-05",
    tier: 2,
    features: ["F03"],
    title:
      "Dense chapter (Dependent-Type-Theory/) jump-pill strip at 1140px narrow desktop keeps scrollable strip and zero horizontal overflow",
    async run(ctx) {
      await ctx.withPage(
        { site: "hub", viewport: { width: 1140, height: 900 } },
        async (session) => {
          await session.goto(
            "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&noautoboot=1",
          );
          const beaconCount = await waitForBeaconsSettled(session.page);
          assert.ok(
            beaconCount >= 2,
            `Expected >= 2 beacons on Dependent-Type-Theory/, got ${beaconCount}`,
          );

          const stageCol = session.page.locator(".reader-stage-col");
          await stageCol.waitFor({ state: "visible", timeout: 10_000 });
          const resizer = session.page.locator(
            "[data-testid='sideview-resizer']",
          );
          await resizer.waitFor({ state: "visible", timeout: 10_000 });

          const pills = session.page.locator("[data-testid^='lad-jump-']");
          const pillCount = await pills.count();
          assert.equal(
            pillCount,
            beaconCount,
            `Expected jump-pill count (${pillCount}) to equal beacon count (${beaconCount}) at 1140px`,
          );

          const metrics = await session.page.evaluate(() => {
            const list = document.querySelector(".lad-concept-list");
            const style = list ? window.getComputedStyle(list) : null;
            return {
              hasList: Boolean(list),
              overflowX: style?.overflowX ?? "",
              overflowY: style?.overflowY ?? "",
              scrollWidth: document.documentElement.scrollWidth,
              innerWidth: window.innerWidth,
              pageOverflow:
                document.documentElement.scrollWidth - window.innerWidth,
            };
          });

          assert.equal(
            metrics.hasList,
            true,
            ".lad-concept-list missing at 1140px narrow desktop",
          );
          const scrollable =
            metrics.overflowY === "auto" ||
            metrics.overflowY === "scroll" ||
            metrics.overflowX === "auto" ||
            metrics.overflowX === "scroll";
          assert.ok(
            scrollable,
            `Expected .lad-concept-list to be scrollable at 1140px, got overflowY=${metrics.overflowY}, overflowX=${metrics.overflowX}`,
          );
          assert.ok(
            metrics.pageOverflow <= 4,
            `Expected <= 4px horizontal overflow at 1140px narrow desktop, got ${metrics.pageOverflow}px (scrollWidth=${metrics.scrollWidth}, innerWidth=${metrics.innerWidth})`,
          );

          // Select last pill to confirm full interactivity without introducing overflow.
          const lastPill = pills.nth(pillCount - 1);
          await lastPill.scrollIntoViewIfNeeded();
          await lastPill.click();
          const lastCls = (await lastPill.getAttribute("class")) ?? "";
          assert.ok(
            lastCls.includes("is-current"),
            `Expected last jump pill to gain .is-current at 1140px, got "${lastCls}"`,
          );
          const overflowAfterClick = await session.page.evaluate(
            () => document.documentElement.scrollWidth - window.innerWidth,
          );
          assert.ok(
            overflowAfterClick <= 4,
            `Expected <= 4px horizontal overflow after clicking last jump pill at 1140px, got ${overflowAfterClick}px`,
          );
          session.assertZeroErrors("T2-F03-05");
        },
      );
    },
  },

  // ── F04: Deep & Wide Book Coverage & Post-KaTeX Paragraph Anchoring (5) ─
  {
    id: "T2-F04-01",
    tier: 2,
    features: ["F04"],
    title:
      "Uncovered front-matter & summary pages render chapter-animations-directory fallback with 0 beacons and zero errors",
    async run(ctx) {
      const targetPages = [
        "Getting-to-Know-Lean/Summary/",
        "Acknowledgments/",
      ] as const;
      for (const p of targetPages) {
        assert.ok(
          FPIL_UNCOVERED_PATHS.includes(p),
          `Test fixture path "${p}" must be listed in FPIL_UNCOVERED_PATHS`,
        );
      }

      await ctx.withPage({ site: "hub" }, async (session) => {
        for (const pagePath of targetPages) {
          await session.goto(
            `/?book=fpil&page=${encodeURIComponent(pagePath)}&mode=animations&noautoboot=1`,
          );
          await waitForVersoProseReady(session.page);

          const dirCard = session.page.locator(
            "[data-testid='chapter-animations-directory']",
          );
          await dirCard.waitFor({ state: "visible", timeout: 10_000 });

          assert.equal(
            await session.page.locator("[data-testid^='lad-beacon-']").count(),
            0,
            `${pagePath}: expected 0 prose beacons on uncovered page`,
          );
          assert.equal(
            await session.page
              .locator("[data-testid='lad-companion-stage']")
              .count(),
            0,
            `${pagePath}: expected 0 lad-companion-stage on uncovered page`,
          );
          const guidePills = await dirCard.locator(".lad-guide-pill").count();
          assert.ok(
            guidePills >= 1,
            `${pagePath}: expected >= 1 clickable .lad-guide-pill in chapter-animations-directory, got ${guidePills}`,
          );
        }
        session.assertZeroErrors("T2-F04-01");
      });
    },
  },
  {
    id: "T2-F04-02",
    tier: 2,
    features: ["F04"],
    title:
      "All 54 substantive FPIL pages render >= 1 post-KaTeX <p>-anchored beacon each (zero uncovered substantive pages)",
    async run(ctx) {
      assert.equal(
        FPIL_SUBSTANTIVE_PATHS.length,
        54,
        `Expected exact 54 FPIL_SUBSTANTIVE_PATHS, got ${FPIL_SUBSTANTIVE_PATHS.length}`,
      );

      const missingBeaconPages: string[] = [];
      const outsidePPages: string[] = [];
      const fallbackPages: string[] = [];
      const chunkSize = 11;

      for (let i = 0; i < FPIL_SUBSTANTIVE_PATHS.length; i += chunkSize) {
        const chunk = FPIL_SUBSTANTIVE_PATHS.slice(i, i + chunkSize);
        await ctx.withPage({ site: "hub" }, async (session) => {
          for (const pagePath of chunk) {
            await session.goto(
              `/?book=fpil&page=${encodeURIComponent(pagePath)}&mode=animations&noautoboot=1`,
            );
            await waitForVersoProseReady(session.page);
            await session.page.waitForSelector(
              "[data-testid^='lad-beacon-'], [data-testid='chapter-animations-directory'], [data-testid='lad-companion-stage']",
              { timeout: 10_000 },
            );

            // If companion stage mounted (page has animations), wait briefly for beacons to finish post-KaTeX flush.
            const hasStage =
              (await session.page
                .locator("[data-testid='lad-companion-stage']")
                .count()) > 0;
            if (
              hasStage &&
              (await session.page
                .locator("[data-testid^='lad-beacon-']")
                .count()) === 0
            ) {
              await session.page
                .waitForSelector("[data-testid^='lad-beacon-']", {
                  timeout: 2_000,
                })
                .catch(() => undefined);
            }

            const audit = await session.page.evaluate(() => {
              const h1 = (
                document.querySelector("div.verso-prose h1")?.textContent ?? ""
              )
                .replace(/\s+/g, " ")
                .trim();
              const beacons = Array.from(
                document.querySelectorAll("[data-testid^='lad-beacon-']"),
              );
              const badParent = beacons.filter(
                (b) => b.closest("p") === null || b.closest("pre, code") !== null,
              ).length;
              return {
                h1,
                beaconCount: beacons.length,
                badParent,
              };
            });

            if (audit.h1.startsWith("Functional Programming in Lean")) {
              fallbackPages.push(pagePath);
            } else if (audit.beaconCount < 1) {
              missingBeaconPages.push(pagePath);
            } else if (audit.badParent > 0) {
              outsidePPages.push(`${pagePath} (${audit.badParent} invalid)`);
            }
          }
          session.assertZeroErrors(`T2-F04-02:chunk-${i}`);
        });
      }

      assert.equal(
        fallbackPages.length,
        0,
        `FPIL substantive pages fell back to cover page (${fallbackPages.length}/54): ${fallbackPages.join(", ")}`,
      );
      assert.equal(
        outsidePPages.length,
        0,
        `FPIL substantive pages with beacons outside <p> or inside <pre>/<code>: ${outsidePPages.join(", ")}`,
      );
      assert.equal(
        missingBeaconPages.length,
        0,
        `Substantive FPIL pages missing <p>-anchored beacons (${missingBeaconPages.length}/${FPIL_SUBSTANTIVE_PATHS.length}): ${missingBeaconPages.join(", ")}`,
      );
    },
  },
  {
    id: "T2-F04-03",
    tier: 2,
    features: ["F04"],
    title:
      "Dense TPIL4 chapters (Dependent-Type-Theory/ & Propositions-and-Proofs/) have zero duplicate beacon IDs and strict 1-to-1 <p> ownership",
    async run(ctx) {
      const chapters = [
        "Dependent-Type-Theory/",
        "Propositions-and-Proofs/",
      ] as const;

      await ctx.withPage({ site: "hub" }, async (session) => {
        for (const pagePath of chapters) {
          await session.goto(
            `/?book=tpil4&page=${encodeURIComponent(pagePath)}&mode=animations&noautoboot=1`,
          );
          const count = await waitForBeaconsSettled(session.page);
          assert.ok(
            count >= 2,
            `${pagePath}: expected >= 2 beacons on dense chapter, got ${count}`,
          );

          const audit = await session.page.evaluate(() => {
            const beacons = Array.from(
              document.querySelectorAll("[data-testid^='lad-beacon-']"),
            );
            const beaconIds = beacons.map(
              (b) => b.getAttribute("data-testid") ?? "",
            );
            const uniqueBeaconIds = new Set(beaconIds);
            const parents = new Set<Element>();
            let outsideP = 0;
            let inCodeOrPre = 0;

            for (const b of beacons) {
              if (b.closest("pre, code")) inCodeOrPre++;
              const p = b.closest("p");
              if (!p) outsideP++;
              else parents.add(p);
            }

            const multiBeaconParagraphs = Array.from(
              document.querySelectorAll("div.verso-prose p"),
            ).filter(
              (p) => p.querySelectorAll("[data-testid^='lad-beacon-']").length > 1,
            ).length;

            const jumpIds = Array.from(
              document.querySelectorAll("[data-testid^='lad-jump-']"),
            ).map((j) => j.getAttribute("data-testid") ?? "");

            return {
              beaconCount: beacons.length,
              uniqueBeaconIdCount: uniqueBeaconIds.size,
              duplicateBeaconIds: beaconIds.filter(
                (id, idx) => beaconIds.indexOf(id) !== idx,
              ),
              uniqueParagraphs: parents.size,
              outsideP,
              inCodeOrPre,
              multiBeaconParagraphs,
              jumpCount: jumpIds.length,
              uniqueJumpIdCount: new Set(jumpIds).size,
            };
          });

          assert.equal(
            audit.uniqueBeaconIdCount,
            audit.beaconCount,
            `${pagePath}: duplicate data-testid="lad-beacon-*" found: ${audit.duplicateBeaconIds.join(", ")}`,
          );
          assert.equal(
            audit.outsideP,
            0,
            `${pagePath}: found ${audit.outsideP} beacon(s) outside <p>`,
          );
          assert.equal(
            audit.inCodeOrPre,
            0,
            `${pagePath}: found ${audit.inCodeOrPre} beacon(s) inside <pre>/<code>`,
          );
          assert.equal(
            audit.multiBeaconParagraphs,
            0,
            `${pagePath}: found ${audit.multiBeaconParagraphs} <p> element(s) owning > 1 beacon`,
          );
          assert.equal(
            audit.uniqueParagraphs,
            audit.beaconCount,
            `${pagePath}: beacon-to-<p> mapping is not 1-to-1 (${audit.uniqueParagraphs} unique <p> vs ${audit.beaconCount} beacons)`,
          );
          assert.equal(
            audit.jumpCount,
            audit.beaconCount,
            `${pagePath}: jump-pill count (${audit.jumpCount}) must equal beacon count (${audit.beaconCount})`,
          );
          assert.equal(
            audit.uniqueJumpIdCount,
            audit.jumpCount,
            `${pagePath}: duplicate data-testid="lad-jump-*" IDs detected`,
          );
        }
        session.assertZeroErrors("T2-F04-03");
      });
    },
  },
  {
    id: "T2-F04-04",
    tier: 2,
    features: ["F04"],
    title:
      "Post-KaTeX pages (Quantifiers-and-Equality/, Inductive-Types/, plus KaTeX-bearing TPIL4 & FPIL chapters) resolve all beacons cleanly after math expansion",
    async run(ctx) {
      const targets: ReadonlyArray<{
        book: BookId;
        pagePath: string;
        expectKatex: boolean;
      }> = [
        { book: "tpil4", pagePath: "Quantifiers-and-Equality/", expectKatex: false },
        { book: "tpil4", pagePath: "Inductive-Types/", expectKatex: false },
        { book: "tpil4", pagePath: "Tactics/", expectKatex: true },
        { book: "tpil4", pagePath: "Axioms-and-Computation/", expectKatex: true },
        {
          book: "fpil",
          pagePath: "Getting-to-Know-Lean/Datatypes-and-Patterns/",
          expectKatex: true,
        },
        {
          book: "fpil",
          pagePath:
            "Programming___-Proving___-and-Performance/Insertion-Sort-and-Array-Mutation/",
          expectKatex: true,
        },
      ];

      await ctx.withPage({ site: "hub" }, async (session) => {
        for (const target of targets) {
          await session.goto(
            `/?book=${target.book}&page=${encodeURIComponent(target.pagePath)}&mode=animations&noautoboot=1`,
          );
          const count = await waitForBeaconsSettled(session.page);
          assert.ok(
            count >= 1,
            `${target.book}/${target.pagePath}: expected >= 1 beacon after math DOM expansion, got ${count}`,
          );

          const audit = await session.page.evaluate(() => {
            const beacons = Array.from(
              document.querySelectorAll("[data-testid^='lad-beacon-']"),
            );
            const parents = new Set<Element>();
            let outsideP = 0;
            let inCodeOrPre = 0;
            for (const b of beacons) {
              if (b.closest("pre, code")) inCodeOrPre++;
              const p = b.closest("p");
              if (!p) outsideP++;
              else parents.add(p);
            }
            const katexCount = document.querySelectorAll(
              "div.verso-prose .katex",
            ).length;
            const unrenderedMath = document.querySelectorAll(
              'div.verso-prose code.math:not([data-katex-rendered="1"])',
            ).length;
            return {
              beaconCount: beacons.length,
              uniqueParagraphs: parents.size,
              outsideP,
              inCodeOrPre,
              katexCount,
              unrenderedMath,
            };
          });

          assert.equal(
            audit.unrenderedMath,
            0,
            `${target.book}/${target.pagePath}: found ${audit.unrenderedMath} unrendered code.math tag(s)`,
          );
          if (target.expectKatex) {
            assert.ok(
              audit.katexCount >= 1,
              `${target.book}/${target.pagePath}: expected >= 1 rendered .katex node, got ${audit.katexCount}`,
            );
          }
          assert.equal(
            audit.outsideP,
            0,
            `${target.book}/${target.pagePath}: found ${audit.outsideP} beacon(s) outside <p>`,
          );
          assert.equal(
            audit.inCodeOrPre,
            0,
            `${target.book}/${target.pagePath}: found ${audit.inCodeOrPre} beacon(s) inside <pre>/<code>`,
          );
          assert.equal(
            audit.uniqueParagraphs,
            audit.beaconCount,
            `${target.book}/${target.pagePath}: beacons did not map 1-to-1 to <p> (${audit.uniqueParagraphs} vs ${audit.beaconCount})`,
          );
        }
        session.assertZeroErrors("T2-F04-04");
      });
    },
  },
  {
    id: "T2-F04-05",
    tier: 2,
    features: ["F04"],
    title:
      "Sampled titles, captions, takeaways, and funTips across both books contain zero raw markdown (**...**, ```) leaks",
    async run(ctx) {
      const samplePages: ReadonlyArray<{ book: BookId; pagePath: string }> = [
        { book: "tpil4", pagePath: "Dependent-Type-Theory/" },
        { book: "tpil4", pagePath: "Propositions-and-Proofs/" },
        { book: "tpil4", pagePath: "Tactics/" },
        { book: "tpil4", pagePath: "Type-Classes/" },
        { book: "fpil", pagePath: "Getting-to-Know-Lean/Evaluating-Expressions/" },
        { book: "fpil", pagePath: "Monads/The-Monad-Type-Class/" },
        {
          book: "fpil",
          pagePath:
            "Programming___-Proving___-and-Performance/Insertion-Sort-and-Array-Mutation/",
        },
      ];

      const rawBoldRe = /\*\*[^*\n]+\*\*/;
      const leaks: string[] = [];
      let checkedFields = 0;

      await ctx.withPage({ site: "hub" }, async (session) => {
        for (const sample of samplePages) {
          await session.goto(
            `/?book=${sample.book}&page=${encodeURIComponent(sample.pagePath)}&mode=animations&noautoboot=1`,
          );
          const beaconCount = await waitForBeaconsSettled(session.page);
          assert.ok(
            beaconCount >= 1,
            `${sample.book}/${sample.pagePath}: expected >= 1 beacon`,
          );
          await session.page
            .locator("[data-testid='lad-stage-player']")
            .first()
            .waitFor({ state: "visible", timeout: 10_000 });

          const pills = session.page.locator("[data-testid^='lad-jump-']");
          const availablePills = await pills.count();
          const conceptIterations = availablePills > 0 ? Math.min(2, availablePills) : 1;

          for (let pIdx = 0; pIdx < conceptIterations; pIdx++) {
            if (availablePills > 0) {
              await pills.nth(pIdx).click();
            }
            for (const persona of ["beginner", "prover"] as const) {
              await session.page
                .locator(`[data-testid='lad-persona-${persona}']`)
                .click();
              await pauseStagePlayerIfPlaying(session.page);

              const dots = session.page.locator(".lad-step-dot");
              const stepCount = Math.max(1, await dots.count());
              for (let sIdx = 0; sIdx < stepCount; sIdx++) {
                if ((await dots.count()) > sIdx) {
                  await dots.nth(sIdx).click();
                }
                const fields = await session.page.evaluate(() => ({
                  title: (
                    document.querySelector(".lad-stage-title")?.textContent ?? ""
                  )
                    .replace(/\s+/g, " ")
                    .trim(),
                  caption: (
                    document.querySelector("[data-testid='lad-step-caption']")
                      ?.textContent ?? ""
                  )
                    .replace(/\s+/g, " ")
                    .trim(),
                  takeaway: (
                    document.querySelector(".lad-takeaway")?.textContent ?? ""
                  )
                    .replace(/\s+/g, " ")
                    .trim(),
                  funTip: (
                    document.querySelector(".lad-fun-tip")?.textContent ?? ""
                  )
                    .replace(/\s+/g, " ")
                    .trim(),
                }));

                for (const [fieldName, value] of Object.entries(fields)) {
                  if (!value) continue;
                  checkedFields++;
                  if (rawBoldRe.test(value) || value.includes("```")) {
                    leaks.push(
                      `${sample.book}/${sample.pagePath}[pill=${pIdx},persona=${persona},step=${sIdx}].${fieldName}: "${value.slice(0, 120)}"`,
                    );
                  }
                }
              }
            }
          }
        }
        session.assertZeroErrors("T2-F04-05");
      });

      assert.ok(
        checkedFields >= 20,
        `Expected >= 20 non-empty rendered text fields checked, got ${checkedFields}`,
      );
      assert.equal(
        leaks.length,
        0,
        `Raw markdown leaks detected (${leaks.length}): ${leaks.slice(0, 5).join(" | ")}`,
      );
    },
  },

  // ── F05: 4 Distinct Personas & Beginner Accessibility (5) ───────────────
  {
    id: "T2-F05-01",
    tier: 2,
    features: ["F05"],
    title:
      "Invalid ?persona=wizard falls back gracefully to 'beginner' without error and self-heals URL & localStorage",
    async run(ctx) {
      await ctx.withPage(
        { site: "hub", initialLocalStorage: { "lad-persona": "prover" } },
        async (session) => {
          await session.goto(
            "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&persona=wizard&noautoboot=1",
          );
          await waitForVersoProseReady(session.page);
          await session.page
            .locator("[data-testid='lad-stage-player']")
            .first()
            .waitFor({ state: "visible", timeout: 10_000 });

          await session.page.waitForFunction(
            () =>
              new URL(window.location.href).searchParams.get("persona") ===
              "beginner",
            undefined,
            { timeout: 10_000 },
          );

          assert.equal(
            await session.page
              .locator("[data-testid='lad-persona-beginner']")
              .getAttribute("aria-selected"),
            "true",
            "Expected ?persona=wizard to fall back to lad-persona-beginner active",
          );
          for (const other of ["oop", "fp", "prover"] as const) {
            assert.equal(
              await session.page
                .locator(`[data-testid='lad-persona-${other}']`)
                .getAttribute("aria-selected"),
              "false",
              `Expected lad-persona-${other} aria-selected=false on ?persona=wizard fallback`,
            );
          }

          const stored = await session.page.evaluate(() =>
            window.localStorage.getItem("lad-persona"),
          );
          assert.equal(
            stored,
            "beginner",
            `Expected localStorage['lad-persona'] to self-heal to "beginner", got "${String(stored)}"`,
          );

          const title = normalizeWhitespace(
            await session.page.locator(".lad-stage-title").first().textContent(),
          );
          const caption = normalizeWhitespace(
            await session.page
              .locator("[data-testid='lad-step-caption']")
              .first()
              .textContent(),
          );
          assert.ok(
            title.length > 0 && caption.length > 0,
            "StagePlayer rendered empty title/caption after ?persona=wizard fallback",
          );
          session.assertZeroErrors("T2-F05-01");
        },
      );
    },
  },
  {
    id: "T2-F05-02",
    tier: 2,
    features: ["F05"],
    title:
      "Rapid persona cycling (beginner → oop → fp → prover → beginner ×2) settles cleanly on beginner with matching DOM state",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&persona=beginner&noautoboot=1",
        );
        await waitForVersoProseReady(session.page);
        await session.page
          .locator("[data-testid='lad-stage-player']")
          .first()
          .waitFor({ state: "visible", timeout: 10_000 });
        await stepStagePlayerToIndex(session.page, 0);

        const initialTitle = normalizeWhitespace(
          await session.page.locator(".lad-stage-title").first().textContent(),
        );
        const initialCaption = normalizeWhitespace(
          await session.page
            .locator("[data-testid='lad-step-caption']")
            .first()
            .textContent(),
        );
        assert.ok(
          initialTitle.length > 0 && initialCaption.length > 0,
          "Expected non-empty baseline beginner title and caption",
        );

        const cycle = ["oop", "fp", "prover", "beginner"] as const;
        for (let round = 0; round < 2; round++) {
          for (const persona of cycle) {
            await session.page
              .locator(`[data-testid='lad-persona-${persona}']`)
              .click();
          }
        }

        await session.page.waitForFunction(
          () =>
            document
              .querySelector("[data-testid='lad-persona-beginner']")
              ?.getAttribute("aria-selected") === "true" &&
            new URL(window.location.href).searchParams.get("persona") ===
              "beginner",
          undefined,
          { timeout: 10_000 },
        );
        await stepStagePlayerToIndex(session.page, 0);

        for (const persona of PERSONA_IDS) {
          assert.equal(
            await session.page
              .locator(`[data-testid='lad-persona-${persona}']`)
              .getAttribute("aria-selected"),
            persona === "beginner" ? "true" : "false",
            `Unexpected aria-selected for ${persona} after rapid persona cycling`,
          );
        }

        const stored = await session.page.evaluate(() =>
          window.localStorage.getItem("lad-persona"),
        );
        assert.equal(
          stored,
          "beginner",
          `Expected localStorage['lad-persona']="beginner" after rapid cycling, got "${String(stored)}"`,
        );

        const settledTitle = normalizeWhitespace(
          await session.page.locator(".lad-stage-title").first().textContent(),
        );
        const settledCaption = normalizeWhitespace(
          await session.page
            .locator("[data-testid='lad-step-caption']")
            .first()
            .textContent(),
        );
        assert.equal(
          settledTitle,
          initialTitle,
          "Beginner title did not settle back to initial baseline after rapid persona cycling",
        );
        assert.equal(
          settledCaption,
          initialCaption,
          "Beginner Step-1 caption did not settle back to initial baseline after rapid persona cycling",
        );
        session.assertZeroErrors("T2-F05-02");
      });
    },
  },
  {
    id: "T2-F05-03",
    tier: 2,
    features: ["F05"],
    title:
      "Live shipped memory-lab layout & stack-order modes on beginner reader pages have zero raw hex/transformer jargon and display everyday labels",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const layoutMatch = findShippedTemplateStep(catalog, "memory-lab", {
        preferredIds: ["fpil-dense-arrays-layout"],
        persona: "beginner",
        predicate: (step) => step.visual.mode === "layout",
      });
      const stackMatch = findShippedTemplateStep(catalog, "memory-lab", {
        preferredIds: ["fpil-dense-transformer-order"],
        persona: "beginner",
        predicate: (step) => step.visual.mode === "stack-order",
      });

      assert.ok(
        layoutMatch,
        "No shipped beginner memory-lab step with mode='layout' found in catalog",
      );
      assert.ok(
        stackMatch,
        "No shipped beginner memory-lab step with mode='stack-order' found in catalog",
      );

      const rawHexRe = /\b0x[0-9a-f]{2,}\b/i;
      const forbiddenJargon = [
        "StateT",
        "ExceptT",
        "OUTER: Except ε",
        "OUTER: StateM σ",
        "List α (Linked Nodes)",
        "Array α (Contiguous Strip)",
        "pointer hops · O(n)",
        "MONAD TRANSFORMER ORDER LAB",
      ];

      const targets = [
        {
          mode: "layout" as const,
          match: layoutMatch,
          requiredBeginnerLabels: ["Clue Chain", "Numbered Lockers"],
        },
        {
          mode: "stack-order" as const,
          match: stackMatch,
          requiredBeginnerLabels: ["Receipt", "Whiteboard"],
        },
      ];

      await ctx.withPage({ site: "hub" }, async (session) => {
        const leaks: string[] = [];

        for (const target of targets) {
          const { entry, stepIndex } = target.match;
          await session.goto(
            `/?book=${entry.book}&page=${encodeURIComponent(entry.pagePath)}&mode=animations&persona=beginner&noautoboot=1`,
          );
          await waitForBeaconsSettled(session.page);

          const beacon = session.page
            .locator(`[data-testid='lad-beacon-${entry.id}']`)
            .first();
          const jump = session.page
            .locator(`[data-testid='lad-jump-${entry.id}']`)
            .first();

          if ((await beacon.count()) > 0 && (await beacon.isVisible())) {
            await beacon.click();
          } else {
            await jump.waitFor({ state: "visible", timeout: 10_000 });
            await jump.click();
          }

          await stepStagePlayerToIndex(session.page, stepIndex);
          const lab = session.page
            .locator("[data-testid='lad-memory-lab']")
            .first();
          await lab.waitFor({ state: "visible", timeout: 10_000 });

          const observedTexts: string[] = [];
          const auditCurrentState = async (stateLabel: string): Promise<void> => {
            const text = normalizeWhitespace(await lab.textContent());
            observedTexts.push(text);
            const hexMatch = text.match(rawHexRe);
            if (hexMatch) {
              leaks.push(
                `${entry.id}(${target.mode}/${stateLabel}): leaked raw hex "${hexMatch[0]}"`,
              );
            }
            for (const term of forbiddenJargon) {
              if (text.includes(term)) {
                leaks.push(
                  `${entry.id}(${target.mode}/${stateLabel}): leaked jargon "${term}"`,
                );
              }
            }
          };

          await auditCurrentState("initial");

          const buttons = lab.locator("button");
          const btnCount = await buttons.count();
          assert.ok(
            btnCount >= 1,
            `Expected >= 1 interactive button inside lad-memory-lab (${target.mode})`,
          );
          let clicked = 0;
          for (let i = 0; i < btnCount; i++) {
            const btn = buttons.nth(i);
            if ((await btn.isVisible()) && (await btn.isEnabled())) {
              await btn.click();
              clicked++;
              await auditCurrentState(`btn-${i}`);
            }
          }
          assert.ok(
            clicked >= 1,
            `Expected >= 1 visible enabled button inside lad-memory-lab (${target.mode})`,
          );

          const allText = observedTexts.join(" || ");
          for (const required of target.requiredBeginnerLabels) {
            assert.ok(
              allText.includes(required),
              `${entry.id}(${target.mode}): expected beginner-friendly label "${required}" in lad-memory-lab, observed: ${allText.slice(0, 350)}`,
            );
          }
        }

        assert.equal(
          leaks.length,
          0,
          `Beginner memory-lab jargon leaks detected: ${leaks.join("; ")}`,
        );
        session.assertZeroErrors("T2-F05-03");
      });
    },
  },
  {
    id: "T2-F05-04",
    tier: 2,
    features: ["F05"],
    title:
      "prover & oop personas genuinely diverge from beginner (normalized Levenshtein >= 0.25) across TPIL4 & FPIL concepts",
    async run(ctx) {
      const sampleIds = [
        "tpil4-dtt-every-expr-has-type",
        "tpil4-prop-conjunction-intro",
        "fpil-eval-algebra-machine",
        "fpil-monad-typeclass",
      ] as const;

      await ctx.withPage({ site: "hub" }, async (session) => {
        for (const id of sampleIds) {
          await openStudio(session.page, session.baseUrl, {
            id,
            persona: "beginner",
          });

          const snapshots: Record<"beginner" | "oop" | "prover", string> = {
            beginner: "",
            oop: "",
            prover: "",
          };

          for (const persona of ["beginner", "oop", "prover"] as const) {
            await session.page
              .locator(`[data-testid='lad-persona-${persona}']`)
              .click();
            await stepStagePlayerToIndex(session.page, 0);

            const snapshot = await session.page.evaluate(() => {
              const title = (
                document.querySelector(".lad-stage-title")?.textContent ?? ""
              )
                .replace(/\s+/g, " ")
                .trim();
              const caption = (
                document.querySelector("[data-testid='lad-step-caption']")
                  ?.textContent ?? ""
              )
                .replace(/\s+/g, " ")
                .trim();
              const takeaway = (
                document.querySelector(".lad-takeaway")?.textContent ?? ""
              )
                .replace(/\s+/g, " ")
                .trim();
              return `${title} | ${caption} | ${takeaway}`;
            });
            assert.ok(
              snapshot.length > 20,
              `${id}[${persona}]: rendered persona snapshot unexpectedly empty: "${snapshot}"`,
            );
            snapshots[persona] = snapshot;
          }

          const pairs: ReadonlyArray<
            readonly ["beginner" | "oop" | "prover", "beginner" | "oop" | "prover"]
          > = [
            ["beginner", "oop"],
            ["beginner", "prover"],
            ["oop", "prover"],
          ];

          for (const [pA, pB] of pairs) {
            assert.notEqual(
              snapshots[pA],
              snapshots[pB],
              `${id}: persona "${pA}" and "${pB}" rendered identical text (possible copy-paste)`,
            );
            const dist = normalizedLevenshtein(snapshots[pA], snapshots[pB]);
            assert.ok(
              dist >= 0.25,
              `${id}: normalized Levenshtein(${pA}, ${pB}) = ${dist.toFixed(3)} < 0.25 (too similar)`,
            );
          }
        }
        session.assertZeroErrors("T2-F05-04");
      });
    },
  },
  {
    id: "T2-F05-05",
    tier: 2,
    features: ["F05"],
    title:
      "Corrupted localStorage['lad-persona']='__bad__' recovers cleanly to 'beginner' and persists across reload",
    async run(ctx) {
      await ctx.withPage(
        { site: "hub", initialLocalStorage: { "lad-persona": "__bad__" } },
        async (session) => {
          await session.goto(
            "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&noautoboot=1",
          );
          await waitForVersoProseReady(session.page);

          const beginnerBtn = session.page.locator(
            "[data-testid='lad-persona-beginner']",
          );
          await beginnerBtn.waitFor({ state: "visible", timeout: 10_000 });
          assert.equal(
            await beginnerBtn.getAttribute("aria-selected"),
            "true",
            "Expected corrupted localStorage['lad-persona'] to recover to beginner",
          );
          for (const other of ["oop", "fp", "prover"] as const) {
            assert.equal(
              await session.page
                .locator(`[data-testid='lad-persona-${other}']`)
                .getAttribute("aria-selected"),
              "false",
              `Expected lad-persona-${other} aria-selected=false after corrupted localStorage recovery`,
            );
          }

          const repaired = await session.page.evaluate(() =>
            window.localStorage.getItem("lad-persona"),
          );
          assert.equal(
            repaired,
            "beginner",
            `Expected localStorage['lad-persona'] to be repaired to "beginner", got "${String(repaired)}"`,
          );

          // Reload without ?persona= to confirm recovery stays durable.
          await session.goto(
            "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&noautoboot=1",
          );
          await waitForVersoProseReady(session.page);
          await beginnerBtn.waitFor({ state: "visible", timeout: 10_000 });
          assert.equal(
            await beginnerBtn.getAttribute("aria-selected"),
            "true",
            "Expected repaired beginner persona to persist cleanly across reload",
          );
          assert.equal(
            await session.page.evaluate(() =>
              window.localStorage.getItem("lad-persona"),
            ),
            "beginner",
          );
          session.assertZeroErrors("T2-F05-05");
        },
      );
    },
  },
];
