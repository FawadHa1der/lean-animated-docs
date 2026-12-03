import assert from "node:assert/strict";
import {
  extractRenderedVersoProse,
  extractVerbatimProseFromHtml,
  openStudio,
  pauseStagePlayerIfPlaying,
  waitForBeaconsSettled,
  waitForVersoProseReady,
} from "./browser.js";
import {
  CONTENT_TARGETS,
  FPIL_MANIFEST_PAGE_COUNT,
  FPIL_NEWLY_COVERED_REPRESENTATIVE_PATHS,
  ISOLATION_HEADERS,
  MANIFEST_REQUIRED_KEYS,
  PAGE_JSON_REQUIRED_KEYS,
  PERSONA_IDS,
  RESIZER_BOUNDS,
  TPIL4_CHAPTER_PATHS,
  TPIL4_MANIFEST_PAGE_COUNT,
  listSyncedPageFiles,
  readSyncedManifest,
  readSyncedPageJson,
} from "./contracts.js";
import type { BookId, E2ETestCase, PersonaId } from "./types.js";

function assertExactKeys(
  obj: Record<string, unknown>,
  expectedKeys: readonly string[],
  label: string,
): void {
  const actual = Object.keys(obj).sort();
  const expected = [...expectedKeys].sort();
  assert.deepEqual(
    actual,
    expected,
    `${label}: key mismatch (actual=${JSON.stringify(actual)}, expected=${JSON.stringify(expected)})`,
  );
}

function verifyBookManifestAndPages(
  repoRoot: string,
  book: BookId,
  expectedPageCount: number,
): void {
  const manifest = readSyncedManifest(repoRoot, book);
  assertExactKeys(
    manifest as unknown as Record<string, unknown>,
    MANIFEST_REQUIRED_KEYS,
    `${book}/manifest.json`,
  );
  assert.equal(manifest.book, book, `${book}/manifest.json book field mismatch`);
  assert.equal(
    manifest.pageCount,
    expectedPageCount,
    `${book}/manifest.json pageCount mismatch`,
  );
  assert.equal(
    manifest.readingOrder.length,
    expectedPageCount,
    `${book}/manifest.json readingOrder length mismatch`,
  );

  const pageFiles = listSyncedPageFiles(repoRoot, book);
  assert.equal(
    pageFiles.length,
    expectedPageCount,
    `${book}/pages/*.json file count mismatch`,
  );

  for (const item of manifest.readingOrder) {
    const pageJson = readSyncedPageJson(repoRoot, book, item.slug);
    assertExactKeys(
      pageJson as unknown as Record<string, unknown>,
      PAGE_JSON_REQUIRED_KEYS,
      `${book}/pages/${item.slug}.json`,
    );
    assert.equal(pageJson.book, book, `${book}/${item.slug}: book mismatch`);
    assert.equal(
      pageJson.slug,
      item.slug,
      `${book}/${item.slug}: slug mismatch`,
    );
    assert.equal(
      pageJson.pagePath,
      item.pagePath,
      `${book}/${item.slug}: pagePath mismatch`,
    );
    assert.ok(
      typeof pageJson.mainHtml === "string" && pageJson.mainHtml.trim().length > 0,
      `${book}/${item.slug}: mainHtml must be non-empty`,
    );
    assert.ok(
      Array.isArray(pageJson.sections),
      `${book}/${item.slug}: sections must be an array`,
    );
    assert.ok(
      pageJson.runnableSnippets !== null &&
        typeof pageJson.runnableSnippets === "object",
      `${book}/${item.slug}: runnableSnippets must be an object`,
    );
  }
}

export const TIER1_READER_COVERAGE_TESTS: readonly E2ETestCase[] = [
  // ── F01: Verbatim Official Verso Book Text Preservation (5) ─────────────
  {
    id: "T1-F01-01",
    tier: 1,
    features: ["F01"],
    title: "TPIL4 manifest.json (13 pages) and all 13 pages/*.json satisfy exact schema",
    async run(ctx) {
      verifyBookManifestAndPages(ctx.repoRoot, "tpil4", TPIL4_MANIFEST_PAGE_COUNT);
    },
  },
  {
    id: "T1-F01-02",
    tier: 1,
    features: ["F01"],
    title: "FPIL manifest.json (71 pages) and all 71 pages/*.json satisfy exact schema",
    async run(ctx) {
      verifyBookManifestAndPages(ctx.repoRoot, "fpil", FPIL_MANIFEST_PAGE_COUNT);
    },
  },
  {
    id: "T1-F01-03",
    tier: 1,
    features: ["F01"],
    title: "TPIL4 Dependent-Type-Theory/ rendered prose matches verbatim mainHtml untouched",
    async run(ctx) {
      const pageJson = readSyncedPageJson(
        ctx.repoRoot,
        "tpil4",
        "dependent-type-theory",
      );
      const expected = extractVerbatimProseFromHtml(pageJson.mainHtml);

      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto("/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1");
        await waitForBeaconsSettled(session.page);
        const rendered = await extractRenderedVersoProse(session.page);

        assert.equal(
          rendered.paragraphs.length,
          expected.paragraphs.length,
          `Paragraph count mismatch on TPIL4 Dependent-Type-Theory/ (got ${rendered.paragraphs.length}, expected ${expected.paragraphs.length})`,
        );
        assert.deepEqual(
          rendered.paragraphs,
          expected.paragraphs,
          "Rendered paragraph text diverged from verbatim TPIL4 Dependent-Type-Theory/ mainHtml",
        );
        assert.equal(
          rendered.fullText,
          expected.fullText,
          "Rendered fullText diverged from verbatim TPIL4 Dependent-Type-Theory/ mainHtml",
        );
        session.assertZeroErrors("T1-F01-03");
      });
    },
  },
  {
    id: "T1-F01-04",
    tier: 1,
    features: ["F01"],
    title: "FPIL Getting-to-Know-Lean/Evaluating-Expressions/ rendered prose matches verbatim mainHtml untouched",
    async run(ctx) {
      const pageJson = readSyncedPageJson(
        ctx.repoRoot,
        "fpil",
        "getting-to-know-lean--evaluating-expressions",
      );
      const expected = extractVerbatimProseFromHtml(pageJson.mainHtml);

      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=fpil&page=Getting-to-Know-Lean%2FEvaluating-Expressions%2F&noautoboot=1",
        );
        await waitForBeaconsSettled(session.page);
        const rendered = await extractRenderedVersoProse(session.page);

        assert.equal(
          rendered.paragraphs.length,
          expected.paragraphs.length,
          `Paragraph count mismatch on FPIL Evaluating-Expressions/ (got ${rendered.paragraphs.length}, expected ${expected.paragraphs.length})`,
        );
        assert.deepEqual(
          rendered.paragraphs,
          expected.paragraphs,
          "Rendered paragraph text diverged from verbatim FPIL Evaluating-Expressions/ mainHtml",
        );
        assert.equal(
          rendered.fullText,
          expected.fullText,
          "Rendered fullText diverged from verbatim FPIL Evaluating-Expressions/ mainHtml",
        );
        session.assertZeroErrors("T1-F01-04");
      });
    },
  },
  {
    id: "T1-F01-05",
    tier: 1,
    features: ["F01"],
    title: "Prose QED64 verified & expected-error buttons preserve code text verbatim and KaTeX renders math offline",
    async run(ctx) {
      const fpilJson = readSyncedPageJson(
        ctx.repoRoot,
        "fpil",
        "getting-to-know-lean--evaluating-expressions",
      );
      const expectedFpil = extractVerbatimProseFromHtml(fpilJson.mainHtml);

      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=fpil&page=Getting-to-Know-Lean%2FEvaluating-Expressions%2F&noautoboot=1",
        );
        await waitForBeaconsSettled(session.page);

        const verifiedCount = await session.page
          .locator('.lad-prose-qed-btn[data-snippet-status="verified"]')
          .count();
        const expectedErrCount = await session.page
          .locator('.lad-prose-qed-btn[data-snippet-status="expected-error"]')
          .count();
        const katexCount = await session.page
          .locator("div.verso-prose .katex")
          .count();

        assert.ok(
          verifiedCount >= 1,
          `Expected >= 1 verified .lad-prose-qed-btn on FPIL Evaluating-Expressions/, got ${verifiedCount}`,
        );
        assert.ok(
          expectedErrCount >= 1,
          `Expected >= 1 expected-error .lad-prose-qed-btn on FPIL Evaluating-Expressions/, got ${expectedErrCount}`,
        );
        assert.ok(
          katexCount >= 1,
          `Expected >= 1 offline rendered .katex element on FPIL Evaluating-Expressions/, got ${katexCount}`,
        );

        const rendered = await extractRenderedVersoProse(session.page);
        assert.deepEqual(
          rendered.codeBlocks,
          expectedFpil.codeBlocks,
          "Prose code blocks were mutated after attaching .lad-prose-qed-btn buttons",
        );
        assert.equal(
          rendered.fullText,
          expectedFpil.fullText,
          "Full text diverged after KaTeX + QED button attachment",
        );

        // Also confirm math rendering on TPIL4 math-bearing chapter (Tactics/).
        await session.goto("/?book=tpil4&page=Tactics%2F&noautoboot=1");
        await waitForVersoProseReady(session.page);
        const tpilKatexCount = await session.page
          .locator("div.verso-prose .katex")
          .count();
        assert.ok(
          tpilKatexCount >= 1,
          `Expected >= 1 offline rendered .katex element on TPIL4 Tactics/, got ${tpilKatexCount}`,
        );
        session.assertZeroErrors("T1-F01-05");
      });
    },
  },

  // ── F02: Default-On init-Only QED64 Editor & Decluttered 2-Tab Rail (5) ─
  {
    id: "T1-F02-01",
    tier: 1,
    features: ["F02"],
    title: "Desktop reader opens with init-only QED64 editor active by default and zero Mathlib .snapz requests",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto("/?book=tpil4&page=Dependent-Type-Theory%2F");
        await waitForVersoProseReady(session.page);

        const qedTab = session.page.locator("[data-testid='sideview-tab-qed64']");
        await qedTab.waitFor({ state: "visible", timeout: 10_000 });
        assert.equal(
          await qedTab.getAttribute("aria-selected"),
          "true",
          "sideview-tab-qed64 should be active (aria-selected=true) by default",
        );

        const iframe = session.page.locator("[data-testid='qed64-iframe']");
        await iframe.waitFor({ state: "visible", timeout: 10_000 });
        const src = (await iframe.getAttribute("src")) ?? "";
        assert.ok(
          src.includes("snapshots=snapshots%2Finit-only"),
          `Expected qed64-iframe src to reference init-only snapshots, got: ${src}`,
        );
        session.assertZeroMathlibRequests("T1-F02-01");
        session.assertZeroErrors("T1-F02-01");
      });
    },
  },
  {
    id: "T1-F02-02",
    tier: 1,
    features: ["F02"],
    title: "Decluttered 2-tab desktop reader UI invariants hold with zero legacy clutter controls",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto("/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1");
        await waitForVersoProseReady(session.page);

        assert.equal(
          await session.page.locator("[data-testid='sideview-tab-split']").count(),
          0,
          "Legacy split/Both tab must not exist",
        );
        assert.equal(
          await session.page.locator(".sideview-tab").count(),
          2,
          "Expected strictly 2 sideview tabs (QED64 Editor & Animations)",
        );
        assert.equal(
          await session.page.locator(".verso-doc-bar").count(),
          0,
          "Legacy .verso-doc-bar clutter must not exist",
        );
        assert.equal(
          await session.page.locator("[data-testid='global-persona-select']").count(),
          0,
          "Legacy global-persona-select must not exist",
        );
        assert.equal(
          await session.page.locator(".qed64-toolbar").count(),
          0,
          "Legacy .qed64-toolbar clutter must not exist",
        );
        assert.equal(
          await session.page.locator("[data-testid='lad-mode-hover-pin']").count(),
          0,
          "Legacy lad-mode-hover-pin clutter must not exist",
        );
        session.assertZeroErrors("T1-F02-02");
      });
    },
  },
  {
    id: "T1-F02-03",
    tier: 1,
    features: ["F02"],
    title: "Switching between QED64 and Animations tabs keeps qed64-iframe mounted (warm DOM node identity)",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto("/?book=tpil4&page=Dependent-Type-Theory%2F");
        await waitForVersoProseReady(session.page);

        const iframeLoc = session.page.locator("[data-testid='qed64-iframe']");
        await iframeLoc.waitFor({ state: "visible", timeout: 10_000 });
        const beforeHandle = await iframeLoc.elementHandle();
        assert.ok(beforeHandle, "Expected mounted qed64-iframe handle before switch");

        const animTab = session.page.locator("[data-testid='sideview-tab-animations']");
        await animTab.click();
        assert.equal(
          await animTab.getAttribute("aria-selected"),
          "true",
          "sideview-tab-animations must become aria-selected=true after click",
        );
        await session.page
          .locator("[data-testid='lad-companion-stage']")
          .waitFor({ state: "visible", timeout: 10_000 });

        const stillConnected = await beforeHandle.evaluate(
          (el) => el.isConnected,
        );
        assert.equal(
          stillConnected,
          true,
          "qed64-iframe must remain mounted in DOM while viewing Animations tab",
        );

        const qedTab = session.page.locator("[data-testid='sideview-tab-qed64']");
        await qedTab.click();
        assert.equal(
          await qedTab.getAttribute("aria-selected"),
          "true",
          "sideview-tab-qed64 must become aria-selected=true after switching back",
        );
        await iframeLoc.waitFor({ state: "visible", timeout: 10_000 });

        const sameNode = await beforeHandle.evaluate((beforeEl) => {
          const afterEl = document.querySelector("[data-testid='qed64-iframe']");
          return Object.is(beforeEl, afterEl);
        });
        assert.equal(
          sameNode,
          true,
          "Switching back to QED64 tab must preserve the exact same iframe DOM element",
        );
        await beforeHandle.dispose();
        session.assertZeroErrors("T1-F02-03");
      });
    },
  },
  {
    id: "T1-F02-04",
    tier: 1,
    features: ["F02"],
    title: "Real vite preview GET /snapshots/init-only/index.json returns init-only index with COOP/COEP/CORP",
    async run(ctx) {
      const previewUrl = await ctx.getPreviewUrl("hub");
      const resp = await fetch(`${previewUrl}/snapshots/init-only/index.json`);
      assert.equal(
        resp.status,
        200,
        `Expected HTTP 200 for /snapshots/init-only/index.json, got ${resp.status}`,
      );

      for (const [headerName, expectedValue] of Object.entries(ISOLATION_HEADERS)) {
        assert.equal(
          resp.headers.get(headerName),
          expectedValue,
          `Header ${headerName} mismatch on /snapshots/init-only/index.json`,
        );
      }

      const body = (await resp.json()) as {
        schema?: string;
        snapshots?: Array<{ name?: string }>;
      };
      assert.equal(
        body.schema,
        "qed64.snapshot-index/v1",
        `Unexpected snapshot index schema: ${String(body.schema)}`,
      );
      assert.ok(
        Array.isArray(body.snapshots),
        "Snapshot index response must include snapshots array",
      );
      const names = body.snapshots.map((s) => s.name);
      assert.deepEqual(
        names,
        ["init"],
        `Expected strictly ["init"] snapshot (zero Mathlib), got ${JSON.stringify(names)}`,
      );
    },
  },
  {
    id: "T1-F02-05",
    tier: 1,
    features: ["F02"],
    title: "Real vite preview GET /qed64-embed?env=init&dip=1 returns CORP cross-origin, DIP, CSP frame-ancestors, init-only body",
    async run(ctx) {
      const previewUrl = await ctx.getPreviewUrl("hub");
      const resp = await fetch(`${previewUrl}/qed64-embed?env=init&dip=1`);
      assert.equal(
        resp.status,
        200,
        `Expected HTTP 200 for /qed64-embed?env=init&dip=1, got ${resp.status}`,
      );
      assert.equal(
        resp.headers.get("cross-origin-resource-policy"),
        "cross-origin",
        "Expected Cross-Origin-Resource-Policy: cross-origin on /qed64-embed",
      );
      assert.equal(
        resp.headers.get("document-isolation-policy"),
        "isolate-and-require-corp",
        "Expected Document-Isolation-Policy: isolate-and-require-corp on /qed64-embed?dip=1",
      );
      const csp = resp.headers.get("content-security-policy") ?? "";
      assert.ok(
        csp.includes("frame-ancestors"),
        `Expected Content-Security-Policy with frame-ancestors, got: ${csp}`,
      );
      const html = await resp.text();
      assert.ok(
        html.includes("snapshots=snapshots%2Finit-only"),
        "Expected /qed64-embed HTML body to reference snapshots=snapshots%2Finit-only",
      );
      assert.ok(
        html.includes("dip=1"),
        "Expected /qed64-embed?env=init&dip=1 body to propagate dip=1",
      );
    },
  },

  // ── F03: Dual-Mode Drag-Resizer & Companion Jump-Pill Strip (5) ─────────
  {
    id: "T1-F03-01",
    tier: 1,
    features: ["F03"],
    title: "sideview-resizer is interactive via ArrowLeft/ArrowRight keyboard in QED64 mode",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto("/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1");
        await waitForVersoProseReady(session.page);
        await waitForBeaconsSettled(session.page);

        const resizer = session.page.locator("[data-testid='sideview-resizer']");
        await resizer.waitFor({ state: "visible", timeout: 15_000 });
        const stageCol = session.page.locator(".reader-stage-col");

        const initialVal = Number(await resizer.getAttribute("aria-valuenow"));
        const initialWidth = (await stageCol.boundingBox())?.width ?? 0;
        assert.ok(initialVal >= RESIZER_BOUNDS.min, `Initial aria-valuenow invalid: ${initialVal}`);
        assert.ok(initialWidth >= RESIZER_BOUNDS.min - 2, `Initial rail width invalid: ${initialWidth}`);

        await resizer.focus();
        await session.page.keyboard.press("ArrowLeft");
        await session.page.keyboard.press("ArrowLeft");

        const widerVal = Number(await resizer.getAttribute("aria-valuenow"));
        const widerWidth = (await stageCol.boundingBox())?.width ?? 0;
        assert.ok(
          widerVal > initialVal,
          `Expected ArrowLeft to widen QED64 rail aria-valuenow (${initialVal} -> ${widerVal})`,
        );
        assert.ok(
          widerWidth > initialWidth,
          `Expected ArrowLeft to widen .reader-stage-col (${initialWidth} -> ${widerWidth})`,
        );

        await session.page.keyboard.press("ArrowRight");
        const narrowedVal = Number(await resizer.getAttribute("aria-valuenow"));
        const narrowedWidth = (await stageCol.boundingBox())?.width ?? 0;
        assert.ok(
          narrowedVal < widerVal,
          `Expected ArrowRight to narrow QED64 rail aria-valuenow (${widerVal} -> ${narrowedVal})`,
        );
        assert.ok(
          narrowedWidth < widerWidth,
          `Expected ArrowRight to narrow .reader-stage-col (${widerWidth} -> ${narrowedWidth})`,
        );
        session.assertZeroErrors("T1-F03-01");
      });
    },
  },
  {
    id: "T1-F03-02",
    tier: 1,
    features: ["F03"],
    title: "sideview-resizer is present and keyboard-interactive in Animations mode",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&noautoboot=1",
        );
        await waitForVersoProseReady(session.page);
        await waitForBeaconsSettled(session.page);
        await session.page
          .locator("[data-testid='lad-companion-stage']")
          .waitFor({ state: "visible", timeout: 15_000 });

        const resizer = session.page.locator("[data-testid='sideview-resizer']");
        assert.ok(
          (await resizer.count()) > 0 && (await resizer.isVisible()),
          "sideview-resizer is not rendered/visible in Animations mode (expected dual-mode resizer)",
        );

        const stageCol = session.page.locator(".reader-stage-col");
        const initialVal = Number(await resizer.getAttribute("aria-valuenow"));
        const initialWidth = (await stageCol.boundingBox())?.width ?? 0;

        await resizer.focus();
        await session.page.keyboard.press("ArrowLeft");
        await session.page.keyboard.press("ArrowLeft");

        const widerVal = Number(await resizer.getAttribute("aria-valuenow"));
        const widerWidth = (await stageCol.boundingBox())?.width ?? 0;
        assert.ok(
          widerVal > initialVal && widerWidth > initialWidth,
          `Expected ArrowLeft to widen Animations rail (aria: ${initialVal}->${widerVal}, width: ${initialWidth}->${widerWidth})`,
        );

        await session.page.keyboard.press("ArrowRight");
        const narrowedVal = Number(await resizer.getAttribute("aria-valuenow"));
        const narrowedWidth = (await stageCol.boundingBox())?.width ?? 0;
        assert.ok(
          narrowedVal < widerVal && narrowedWidth < widerWidth,
          `Expected ArrowRight to narrow Animations rail (aria: ${widerVal}->${narrowedVal}, width: ${widerWidth}->${narrowedWidth})`,
        );
        session.assertZeroErrors("T1-F03-02");
      });
    },
  },
  {
    id: "T1-F03-03",
    tier: 1,
    features: ["F03"],
    title: "Pointer drag on sideview-resizer resizes Animations rail and persists localStorage['lad-side-width']",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&noautoboot=1",
        );
        await waitForVersoProseReady(session.page);
        await waitForBeaconsSettled(session.page);
        await session.page
          .locator("[data-testid='lad-companion-stage']")
          .waitFor({ state: "visible", timeout: 15_000 });

        const resizer = session.page.locator("[data-testid='sideview-resizer']");
        assert.ok(
          (await resizer.count()) > 0 && (await resizer.isVisible()),
          "sideview-resizer is not rendered/visible in Animations mode for pointer drag",
        );

        const box = await resizer.boundingBox();
        assert.ok(box, "sideview-resizer boundingBox unavailable");
        const stageCol = session.page.locator(".reader-stage-col");
        const beforeWidth = (await stageCol.boundingBox())?.width ?? 0;

        const startX = box.x + box.width / 2;
        const startY = box.y + Math.min(box.height / 2, 200);
        await session.page.mouse.move(startX, startY);
        await session.page.mouse.down();
        await session.page.mouse.move(startX - 100, startY, { steps: 8 });
        await session.page.mouse.up();

        const afterWidth = (await stageCol.boundingBox())?.width ?? 0;
        const persisted = Number(
          await session.page.evaluate(() =>
            window.localStorage.getItem("lad-side-width"),
          ),
        );

        assert.ok(
          afterWidth > beforeWidth + 20,
          `Expected pointer drag left to widen Animations rail (${beforeWidth} -> ${afterWidth})`,
        );
        assert.ok(
          Number.isFinite(persisted) &&
            persisted >= RESIZER_BOUNDS.min &&
            persisted <= RESIZER_BOUNDS.max &&
            Math.abs(persisted - afterWidth) <= 10,
          `Expected localStorage['lad-side-width'] (${persisted}) to persist updated rail width (${afterWidth}) within [${RESIZER_BOUNDS.min}, ${RESIZER_BOUNDS.max}]`,
        );
        session.assertZeroErrors("T1-F03-03");
      });
    },
  },
  {
    id: "T1-F03-04",
    tier: 1,
    features: ["F03"],
    title: "Dense chapter jump-pill strip renders all chapter concepts inside a scrollable container without overflow",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&noautoboot=1",
        );
        const beaconCount = await waitForBeaconsSettled(session.page);
        assert.ok(
          beaconCount >= 1,
          `Expected >= 1 beacon on Dependent-Type-Theory/, got ${beaconCount}`,
        );

        const pillCount = await session.page
          .locator("[data-testid^='lad-jump-']")
          .count();
        assert.equal(
          pillCount,
          beaconCount,
          `Jump-pill count (${pillCount}) should match rendered chapter beacon count (${beaconCount})`,
        );

        const stripMetrics = await session.page.evaluate(() => {
          const container = document.querySelector(".lad-concept-list");
          if (!container) return null;
          const style = window.getComputedStyle(container);
          return {
            overflowX: style.overflowX,
            overflowY: style.overflowY,
            maxHeight: style.maxHeight,
            pageOverflow:
              document.documentElement.scrollWidth - window.innerWidth,
          };
        });

        assert.ok(stripMetrics, ".lad-concept-list container not found");
        const isScrollableContainer =
          stripMetrics.overflowY === "auto" ||
          stripMetrics.overflowY === "scroll" ||
          stripMetrics.overflowX === "auto" ||
          stripMetrics.overflowX === "scroll";
        assert.ok(
          isScrollableContainer,
          `Expected .lad-concept-list to be a capped/scrollable container (overflowY/X auto or scroll), got overflowY=${stripMetrics.overflowY}, overflowX=${stripMetrics.overflowX}, maxHeight=${stripMetrics.maxHeight}`,
        );
        assert.ok(
          stripMetrics.pageOverflow <= 4,
          `Expected zero horizontal page overflow, got ${stripMetrics.pageOverflow}px`,
        );
        session.assertZeroErrors("T1-F03-04");
      });
    },
  },
  {
    id: "T1-F03-05",
    tier: 1,
    features: ["F03"],
    title: "Clicking a non-first jump pill switches active StagePlayer title and updates .is-current highlight",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&noautoboot=1",
        );
        await waitForBeaconsSettled(session.page);

        const pills = session.page.locator("[data-testid^='lad-jump-']");
        const count = await pills.count();
        assert.ok(count >= 2, `Expected >= 2 jump pills, got ${count}`);

        const titleLoc = session.page.locator(".lad-stage-title").first();
        await titleLoc.waitFor({ state: "visible", timeout: 10_000 });
        const firstTitle = (await titleLoc.innerText()).trim();
        const firstClassBefore = (await pills.nth(0).getAttribute("class")) ?? "";
        assert.ok(
          firstClassBefore.includes("is-current"),
          `Expected first jump pill to have .is-current initially, got: ${firstClassBefore}`,
        );

        await pills.nth(1).click();
        await session.page.waitForFunction(
          (prev) => {
            const h = document.querySelector(".lad-stage-title");
            return Boolean(h && h.textContent && h.textContent.trim() !== prev);
          },
          firstTitle,
          { timeout: 5_000 },
        );

        const secondTitle = (await titleLoc.innerText()).trim();
        const secondClassAfter = (await pills.nth(1).getAttribute("class")) ?? "";
        const firstClassAfter = (await pills.nth(0).getAttribute("class")) ?? "";

        assert.notEqual(
          secondTitle,
          firstTitle,
          "StagePlayer title did not change after clicking 2nd jump pill",
        );
        assert.ok(
          secondClassAfter.includes("is-current"),
          `Expected 2nd jump pill to gain .is-current, got: ${secondClassAfter}`,
        );
        assert.ok(
          !firstClassAfter.includes("is-current"),
          `Expected 1st jump pill to lose .is-current, got: ${firstClassAfter}`,
        );
        session.assertZeroErrors("T1-F03-05");
      });
    },
  },

  // ── F04: Deep & Wide Book Coverage & Post-KaTeX Paragraph Anchoring (5) ─
  {
    id: "T1-F04-01",
    tier: 1,
    features: ["F04"],
    title: "Built site ships >= 96 TPIL4 concepts, >= 95 FPIL concepts (>= 191 total, >= 764 animations)",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const tpil4Count = catalog.filter((c) => c.book === "tpil4").length;
      const fpilCount = catalog.filter((c) => c.book === "fpil").length;
      const totalAnimations = catalog.reduce(
        (sum, c) =>
          sum +
          PERSONA_IDS.filter((p) => Boolean(c.variants[p]?.steps?.length)).length,
        0,
      );

      assert.ok(
        tpil4Count >= CONTENT_TARGETS.tpil4Concepts,
        `Expected >= ${CONTENT_TARGETS.tpil4Concepts} TPIL4 concepts in built site, got ${tpil4Count}`,
      );
      assert.ok(
        fpilCount >= CONTENT_TARGETS.fpilConcepts,
        `Expected >= ${CONTENT_TARGETS.fpilConcepts} FPIL concepts in built site, got ${fpilCount}`,
      );
      assert.ok(
        catalog.length >= CONTENT_TARGETS.totalConcepts,
        `Expected >= ${CONTENT_TARGETS.totalConcepts} total concepts, got ${catalog.length}`,
      );
      assert.ok(
        totalAnimations >= CONTENT_TARGETS.totalAnimations,
        `Expected >= ${CONTENT_TARGETS.totalAnimations} total persona animations, got ${totalAnimations}`,
      );
    },
  },
  {
    id: "T1-F04-02",
    tier: 1,
    features: ["F04"],
    title: "All 12 substantive TPIL4 chapters render >= 1 post-KaTeX beacon inside a real <p> element",
    async run(ctx) {
      const missingChapters: string[] = [];
      const invalidParentChapters: string[] = [];
      const chunkSize = 4;

      for (let i = 0; i < TPIL4_CHAPTER_PATHS.length; i += chunkSize) {
        const chunk = TPIL4_CHAPTER_PATHS.slice(i, i + chunkSize);
        await ctx.withPage({ site: "hub" }, async (session) => {
          for (const pagePath of chunk) {
            await session.goto(
              `/?book=tpil4&page=${encodeURIComponent(pagePath)}&noautoboot=1`,
            );
            const count = await waitForBeaconsSettled(session.page);
            if (count < 1) {
              missingChapters.push(pagePath);
              continue;
            }
            const allInP = await session.page.evaluate(() => {
              const beacons = Array.from(
                document.querySelectorAll("[data-testid^='lad-beacon-']"),
              );
              return beacons.every((b) => b.closest("p") !== null);
            });
            if (!allInP) {
              invalidParentChapters.push(pagePath);
            }
          }
          session.assertZeroErrors(`T1-F04-02:chunk-${i}`);
        });
      }

      assert.equal(
        missingChapters.length,
        0,
        `TPIL4 chapters missing beacons (${missingChapters.length}/12): ${missingChapters.join(", ")}`,
      );
      assert.equal(
        invalidParentChapters.length,
        0,
        `TPIL4 chapters with beacons outside <p>: ${invalidParentChapters.join(", ")}`,
      );
    },
  },
  {
    id: "T1-F04-03",
    tier: 1,
    features: ["F04"],
    title: "All 13 representative newly covered FPIL pages render >= 1 post-KaTeX beacon inside <p>",
    async run(ctx) {
      const missingPages: string[] = [];
      const chunkSize = 4;

      for (
        let i = 0;
        i < FPIL_NEWLY_COVERED_REPRESENTATIVE_PATHS.length;
        i += chunkSize
      ) {
        const chunk = FPIL_NEWLY_COVERED_REPRESENTATIVE_PATHS.slice(
          i,
          i + chunkSize,
        );
        await ctx.withPage({ site: "hub" }, async (session) => {
          for (const pagePath of chunk) {
            await session.goto(
              `/?book=fpil&page=${encodeURIComponent(pagePath)}&noautoboot=1`,
            );
            const count = await waitForBeaconsSettled(session.page);
            if (count < 1) {
              missingPages.push(pagePath);
              continue;
            }
            const allInP = await session.page.evaluate(() => {
              const beacons = Array.from(
                document.querySelectorAll("[data-testid^='lad-beacon-']"),
              );
              return beacons.every((b) => b.closest("p") !== null);
            });
            if (!allInP) {
              missingPages.push(`${pagePath} (outside <p>)`);
            }
          }
          session.assertZeroErrors(`T1-F04-03:chunk-${i}`);
        });
      }

      assert.equal(
        missingPages.length,
        0,
        `Newly covered FPIL pages missing <p>-anchored beacons (${missingPages.length}/${FPIL_NEWLY_COVERED_REPRESENTATIVE_PATHS.length}): ${missingPages.join(", ")}`,
      );
    },
  },
  {
    id: "T1-F04-04",
    tier: 1,
    features: ["F04"],
    title: "Beacons anchor 1-to-1 strictly inside <p> (never <pre>/<code>) and captions contain zero raw markdown",
    async run(ctx) {
      const samplePages: Array<{ book: BookId; pagePath: string }> = [
        { book: "tpil4", pagePath: "Dependent-Type-Theory/" },
        { book: "tpil4", pagePath: "Propositions-and-Proofs/" },
        { book: "tpil4", pagePath: "Tactics/" },
        { book: "fpil", pagePath: "Getting-to-Know-Lean/Evaluating-Expressions/" },
        { book: "fpil", pagePath: "Monads/The-Monad-Type-Class/" },
        {
          book: "fpil",
          pagePath:
            "Programming___-Proving___-and-Performance/Insertion-Sort-and-Array-Mutation/",
        },
      ];

      const chunkSize = 3;
      for (let i = 0; i < samplePages.length; i += chunkSize) {
        const chunk = samplePages.slice(i, i + chunkSize);
        await ctx.withPage({ site: "hub" }, async (session) => {
          for (const sample of chunk) {
            await session.goto(
              `/?book=${sample.book}&page=${encodeURIComponent(sample.pagePath)}&mode=animations&noautoboot=1`,
            );
            const count = await waitForBeaconsSettled(session.page);
            assert.ok(
              count >= 1,
              `Expected >= 1 beacon on ${sample.book}/${sample.pagePath}, got ${count}`,
            );

            const anchorAudit = await session.page.evaluate(() => {
              const beacons = Array.from(
                document.querySelectorAll("[data-testid^='lad-beacon-']"),
              );
              const parents = new Set<Element>();
              let inCodeOrPre = 0;
              let outsideP = 0;
              for (const b of beacons) {
                if (b.closest("pre, code")) inCodeOrPre++;
                const p = b.closest("p");
                if (!p) outsideP++;
                else parents.add(p);
              }
              return {
                beaconCount: beacons.length,
                uniqueParagraphs: parents.size,
                inCodeOrPre,
                outsideP,
              };
            });

            assert.equal(
              anchorAudit.outsideP,
              0,
              `${sample.book}/${sample.pagePath}: found ${anchorAudit.outsideP} beacon(s) outside <p>`,
            );
            assert.equal(
              anchorAudit.inCodeOrPre,
              0,
              `${sample.book}/${sample.pagePath}: found ${anchorAudit.inCodeOrPre} beacon(s) inside <pre>/<code>`,
            );
            assert.equal(
              anchorAudit.uniqueParagraphs,
              anchorAudit.beaconCount,
              `${sample.book}/${sample.pagePath}: multiple beacons shared the same <p> (${anchorAudit.uniqueParagraphs} unique vs ${anchorAudit.beaconCount} total)`,
            );

            const captionText = await session.page
              .locator("[data-testid='lad-step-caption']")
              .first()
              .innerText();
            assert.ok(
              !/\*\*[^*]+\*\*/.test(captionText) && !captionText.includes("```"),
              `${sample.book}/${sample.pagePath}: raw unrendered markdown found in caption: ${captionText}`,
            );
          }
          session.assertZeroErrors(`T1-F04-04:chunk-${i}`);
        });
      }
    },
  },
  {
    id: "T1-F04-05",
    tier: 1,
    features: ["F04"],
    title: "Verified TPIL4 content defect fixes: zero 'Dependent Recensors' typo and fixed beacons render cleanly",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const typoHits: string[] = [];
      for (const entry of catalog) {
        if (/dependent\s+recensors/i.test(JSON.stringify(entry.raw))) {
          typoHits.push(entry.id);
        }
      }
      assert.equal(
        typoHits.length,
        0,
        `Found legacy typo "Dependent Recensors" in shipped concept(s): ${typoHits.join(", ")}`,
      );

      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto("/?book=tpil4&page=Interacting-with-Lean%2F&noautoboot=1");
        await waitForBeaconsSettled(session.page);
        const msgBeacon = session.page.locator(
          "[data-testid='lad-beacon-tpil4-interacting-messages']",
        );
        assert.equal(
          await msgBeacon.count(),
          1,
          "Expected lad-beacon-tpil4-interacting-messages to render on Interacting-with-Lean/",
        );
        const msgInP = await msgBeacon.evaluate((el) => el.closest("p") !== null);
        assert.equal(
          msgInP,
          true,
          "lad-beacon-tpil4-interacting-messages must anchor inside a <p>",
        );

        await session.goto("/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1");
        await waitForBeaconsSettled(session.page);
        const compBeacon = session.page.locator(
          "[data-testid='lad-beacon-tpil4-dtt-composite-types']",
        );
        assert.equal(
          await compBeacon.count(),
          1,
          "Expected lad-beacon-tpil4-dtt-composite-types to render on Dependent-Type-Theory/",
        );
        const compInP = await compBeacon.evaluate((el) => el.closest("p") !== null);
        assert.equal(
          compInP,
          true,
          "lad-beacon-tpil4-dtt-composite-types must anchor inside a <p>",
        );
        session.assertZeroErrors("T1-F04-05");
      });
    },
  },

  // ── F05: 4 Distinct Personas & Beginner Accessibility (5) ───────────────
  {
    id: "T1-F05-01",
    tier: 1,
    features: ["F05"],
    title: "All 4 personas render and switch live on tpil4-dtt-every-expr-has-type with 4 distinct views",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: "tpil4-dtt-every-expr-has-type",
        });
        await pauseStagePlayerIfPlaying(session.page);

        const fingerprints = new Set<string>();
        for (const persona of PERSONA_IDS) {
          const btn = session.page.locator(`[data-testid='lad-persona-${persona}']`);
          await btn.waitFor({ state: "visible", timeout: 5_000 });
          await btn.click();
          assert.equal(
            await btn.getAttribute("aria-selected"),
            "true",
            `Persona button lad-persona-${persona} must have aria-selected=true after click`,
          );
          const title = (
            await session.page.locator(".lad-stage-title").first().innerText()
          ).trim();
          const caption = (
            await session.page
              .locator("[data-testid='lad-step-caption']")
              .first()
              .innerText()
          ).trim();
          assert.ok(title.length > 0 && caption.length > 0, `Empty title/caption for persona ${persona}`);
          fingerprints.add(`${title} || ${caption}`);
        }

        assert.equal(
          fingerprints.size,
          4,
          `Expected 4 genuinely distinct persona title/caption views, got ${fingerprints.size}`,
        );
        session.assertZeroErrors("T1-F05-01");
      });
    },
  },
  {
    id: "T1-F05-02",
    tier: 1,
    features: ["F05"],
    title: "All 4 personas yield distinct non-empty captions and takeaways on FPIL fpil-monad-typeclass",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: "fpil-monad-typeclass",
        });
        await pauseStagePlayerIfPlaying(session.page);

        const views = new Set<string>();
        for (const persona of PERSONA_IDS) {
          const btn = session.page.locator(`[data-testid='lad-persona-${persona}']`);
          await btn.click();
          assert.equal(await btn.getAttribute("aria-selected"), "true");

          const caption = (
            await session.page
              .locator("[data-testid='lad-step-caption']")
              .first()
              .innerText()
          ).trim();
          const takeaway = (
            await session.page.locator(".lad-takeaway").first().innerText()
          ).trim();
          assert.ok(caption.length > 10, `Caption too short/empty for ${persona}`);
          assert.ok(takeaway.length > 10, `Takeaway too short/empty for ${persona}`);
          views.add(`${caption} || ${takeaway}`);
        }

        assert.equal(
          views.size,
          4,
          `Expected 4 distinct caption+takeaway views on fpil-monad-typeclass, got ${views.size}`,
        );
        session.assertZeroErrors("T1-F05-02");
      });
    },
  },
  {
    id: "T1-F05-03",
    tier: 1,
    features: ["F05"],
    title: "Beginner persona on memory-lab concepts (fpil-dense-rc-inplace, fpil-dense-transformer-order) has zero raw hex/transformer jargon leaks",
    async run(ctx) {
      const forbiddenBeginnerTerms = [
        "0x7F00",
        "0x8A20",
        "StateT σ",
        "ExceptT ε",
        "PERCEUS REFERENCE-COUNT MEMORY LAB",
      ];
      const concepts = [
        "fpil-dense-rc-inplace",
        "fpil-dense-transformer-order",
      ];

      await ctx.withPage({ site: "hub" }, async (session) => {
        const leaks: string[] = [];

        for (const id of concepts) {
          await openStudio(session.page, session.baseUrl, {
            id,
            persona: "beginner",
          });
          await pauseStagePlayerIfPlaying(session.page);

          const player = session.page.locator("[data-testid='lad-stage-player']").first();
          const collectLeaks = async (stateLabel: string): Promise<void> => {
            const visibleText = await player.innerText();
            for (const term of forbiddenBeginnerTerms) {
              if (visibleText.includes(term)) {
                leaks.push(`${id} (${stateLabel}): leaked "${term}"`);
              }
            }
          };

          await collectLeaks("initial");
          const toggleBtns = player.locator(".lad-canvas button");
          const btnCount = await toggleBtns.count();
          for (let i = 0; i < btnCount; i++) {
            const btn = toggleBtns.nth(i);
            if ((await btn.isVisible()) && (await btn.isEnabled())) {
              await btn.click();
              await collectLeaks(`toggle-${i}`);
            }
          }
        }

        assert.equal(
          leaks.length,
          0,
          `Beginner memory-lab jargon leaks detected: ${leaks.join("; ")}`,
        );
        session.assertZeroErrors("T1-F05-03");
      });
    },
  },
  {
    id: "T1-F05-04",
    tier: 1,
    features: ["F05"],
    title: "Non-beginner personas (oop, fp, prover) display funTip and interactive steps across sampled TPIL4 & FPIL concepts",
    async run(ctx) {
      const sampleIds = [
        "tpil4-dtt-every-expr-has-type",
        "tpil4-dtt-composite-types",
        "tpil4-prop-conjunction-intro",
        "fpil-eval-algebra-machine",
        "fpil-monad-typeclass",
        "fpil-io-step-by-step",
      ];
      const nonBeginnerPersonas: readonly PersonaId[] = ["oop", "fp", "prover"];

      await ctx.withPage({ site: "hub" }, async (session) => {
        const gaps: string[] = [];

        for (const id of sampleIds) {
          await openStudio(session.page, session.baseUrl, { id });
          await pauseStagePlayerIfPlaying(session.page);

          for (const persona of nonBeginnerPersonas) {
            await session.page
              .locator(`[data-testid='lad-persona-${persona}']`)
              .click();
            await pauseStagePlayerIfPlaying(session.page);

            const dots = session.page.locator(".lad-step-dot");
            const stepCount = Math.max(1, await dots.count());
            let foundFunTip = false;
            let foundInteractiveStep = false;
            for (let s = 0; s < stepCount; s++) {
              if ((await dots.count()) > s) {
                await dots.nth(s).click();
              }
              if (!foundFunTip) {
                const funTipLoc = session.page.locator(".lad-fun-tip").first();
                if (
                  (await funTipLoc.count()) > 0 &&
                  (await funTipLoc.innerText()).trim().length > 0
                ) {
                  foundFunTip = true;
                }
              }
              if (!foundInteractiveStep) {
                const interactiveControls = await session.page
                  .locator(".lad-canvas button, .lad-canvas [role='button']")
                  .count();
                if (interactiveControls > 0) {
                  foundInteractiveStep = true;
                }
              }
              if (foundFunTip && foundInteractiveStep) {
                break;
              }
            }
            if (!foundFunTip) {
              gaps.push(`${id}[${persona}]: missing .lad-fun-tip across ${stepCount} step(s)`);
            }
            if (!foundInteractiveStep) {
              gaps.push(`${id}[${persona}]: 0 interactive controls across ${stepCount} step(s)`);
            }
          }
        }

        assert.equal(
          gaps.length,
          0,
          `Non-beginner depth parity gaps (${gaps.length}): ${gaps.slice(0, 8).join("; ")}`,
        );
        session.assertZeroErrors("T1-F05-04");
      });
    },
  },
  {
    id: "T1-F05-05",
    tier: 1,
    features: ["F05"],
    title: "Persona selection persists via ?persona=fp and localStorage['lad-persona'] across reload",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&persona=fp&noautoboot=1",
        );
        await waitForVersoProseReady(session.page);

        const fpBtn = session.page.locator("[data-testid='lad-persona-fp']");
        await fpBtn.waitFor({ state: "visible", timeout: 10_000 });
        assert.equal(
          await fpBtn.getAttribute("aria-selected"),
          "true",
          "Expected ?persona=fp to activate lad-persona-fp",
        );

        const stored = await session.page.evaluate(() =>
          window.localStorage.getItem("lad-persona"),
        );
        assert.equal(
          stored,
          "fp",
          `Expected localStorage['lad-persona'] to persist "fp", got ${String(stored)}`,
        );

        // Reload cleanly WITHOUT ?persona= query param and confirm localStorage restores "fp".
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&noautoboot=1",
        );
        await waitForVersoProseReady(session.page);
        await fpBtn.waitFor({ state: "visible", timeout: 10_000 });
        assert.equal(
          await fpBtn.getAttribute("aria-selected"),
          "true",
          "Expected lad-persona-fp to remain active after reload from localStorage",
        );
        session.assertZeroErrors("T1-F05-05");
      });
    },
  },
];
