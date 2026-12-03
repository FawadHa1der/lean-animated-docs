import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import type { Locator, Page } from "playwright-core";
import {
  applyStudioJson,
  ensureStagePlayerPlaying,
  extractRenderedVersoProse,
  extractVerbatimProseFromHtml,
  findShippedTemplateStep,
  getStudioJsonEditor,
  getStudioSearchInput,
  getStudioTemplateFilter,
  openStudio,
  pauseStagePlayerIfPlaying,
  stepStagePlayerToIndex,
  waitForBeaconsSettled,
  waitForVersoProseReady,
  type ShippedTemplateMatch,
} from "./browser.js";
import {
  ANALOGY_WORLD_TEMPLATES,
  CONTENT_TARGETS,
  DEDICATED_SITE_URLS,
  FPIL_SUBSTANTIVE_PATHS,
  MOBILE_MAX_OVERFLOW_PX,
  MOBILE_VIEWPORT,
  PERSONA_IDS,
  RESIZER_BOUNDS,
  TEMPLATE_TEST_IDS,
  TPIL4_CHAPTER_PATHS,
  readSyncedPageJson,
} from "./contracts.js";
import type {
  AnalogyWorldTemplateId,
  BookId,
  E2ETestCase,
  PersonaId,
  StudioCatalogEntry,
  StudioStepSpec,
} from "./types.js";

const FORBIDDEN_BEGINNER_JARGON: readonly string[] = [
  "0x7f00",
  "0x8a20",
  "statet σ",
  "exceptt ε",
  "perceus reference-count memory lab",
] as const;

function stripInlineMarkdownAndNormalize(value: string): string {
  return value
    .replace(/\*\*`([^`]+)`\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function findForbiddenBeginnerJargon(rawText: string): string[] {
  const lower = stripInlineMarkdownAndNormalize(rawText).toLowerCase();
  return FORBIDDEN_BEGINNER_JARGON.filter((term) => lower.includes(term));
}

async function snapshotContainerState(root: Locator): Promise<string> {
  return await root.evaluate((el) => {
    const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
    const active = Array.from(
      el.querySelectorAll(
        ".is-active, .is-selected, .is-powered, .is-missing, .is-fit, .is-bonk, .is-unlocked, .is-inserted, .is-bypass, .is-happy, .is-proved, [aria-pressed='true'], [aria-selected='true']",
      ),
    )
      .map((n) => `${n.tagName}:${n.className}:${(n.textContent ?? "").trim()}`)
      .join("|");
    const svgAttrs = Array.from(
      el.querySelectorAll("svg [transform], svg [style], svg [data-state]"),
    )
      .map(
        (n) =>
          `${n.tagName}:${n.getAttribute("transform") ?? ""}:${n.getAttribute("style") ?? ""}:${n.getAttribute("data-state") ?? ""}`,
      )
      .join("|");
    return `${text} ## ${active} ## ${svgAttrs}`;
  });
}

interface Box2D {
  x: number;
  y: number;
  width: number;
  height: number;
}

function boxesOverlap(a: Box2D, b: Box2D, tol = 2): boolean {
  const horiz = a.x + a.width - tol > b.x && b.x + b.width - tol > a.x;
  const vert = a.y + a.height - tol > b.y && b.y + b.height - tol > a.y;
  return horiz && vert;
}

function parseRgb(color: string): [number, number, number] | null {
  const m = /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i.exec(color);
  if (!m) return null;
  const r = Number(m[1]);
  const g = Number(m[2]);
  const b = Number(m[3]);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return null;
  return [r, g, b];
}

function relativeLuminance(rgb: [number, number, number]): number {
  const [r, g, b] = rgb.map((ch) => {
    const s = ch / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(
  a: [number, number, number],
  b: [number, number, number],
): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

interface FoundAnalogyWorld {
  template: AnalogyWorldTemplateId;
  match: ShippedTemplateMatch;
}

function findAnyShippedAnalogyWorld(
  catalog: readonly StudioCatalogEntry[],
  predicate?: (
    step: StudioStepSpec,
    entry: StudioCatalogEntry,
    persona: PersonaId,
  ) => boolean,
): FoundAnalogyWorld | null {
  for (const template of ANALOGY_WORLD_TEMPLATES) {
    const match = findShippedTemplateStep(catalog, template, { predicate });
    if (match) {
      return { template, match };
    }
  }
  return null;
}

async function assertVisibleGuard(
  loc: Locator,
  message: string,
  timeoutMs = 1_500,
): Promise<void> {
  await loc.waitFor({ state: "visible", timeout: timeoutMs }).catch(() => {});
  assert.ok((await loc.count()) > 0 && (await loc.isVisible()), message);
}

async function assertDeclutteredTwoTabReader(
  page: Page,
  label: string,
): Promise<void> {
  assert.equal(
    await page.locator("[data-testid='sideview-tab-split']").count(),
    0,
    `[${label}] Expected zero sideview-tab-split ("Both" tab removed)`,
  );
  assert.equal(
    await page.locator(".sideview-tab").count(),
    2,
    `[${label}] Expected exactly 2 .sideview-tab buttons (QED64 | Animations)`,
  );
  assert.equal(
    await page.locator(".verso-doc-bar").count(),
    0,
    `[${label}] Expected zero .verso-doc-bar clutter`,
  );
  assert.equal(
    await page.locator("[data-testid='global-persona-select']").count(),
    0,
    `[${label}] Expected zero global-persona-select clutter`,
  );
  assert.equal(
    await page.locator(".qed64-toolbar").count(),
    0,
    `[${label}] Expected zero .qed64-toolbar clutter`,
  );
  assert.equal(
    await page.locator("[data-testid='lad-mode-hover-pin']").count(),
    0,
    `[${label}] Expected zero lad-mode-hover-pin clutter`,
  );
}

async function assertVerbatimProseMatches(
  page: Page,
  repoRoot: string,
  book: BookId,
  slug: string,
  label: string,
): Promise<void> {
  const pageJson = readSyncedPageJson(repoRoot, book, slug);
  const expected = extractVerbatimProseFromHtml(pageJson.mainHtml);
  const rendered = await extractRenderedVersoProse(page);

  assert.equal(
    rendered.paragraphs.length,
    expected.paragraphs.length,
    `[${label}] Paragraph count mismatch on ${book}/${slug} (got ${rendered.paragraphs.length}, expected ${expected.paragraphs.length})`,
  );
  assert.deepEqual(
    rendered.paragraphs,
    expected.paragraphs,
    `[${label}] Rendered paragraphs diverged from verbatim ${book}/${slug} mainHtml`,
  );
  assert.deepEqual(
    rendered.codeBlocks,
    expected.codeBlocks,
    `[${label}] Rendered code blocks diverged from verbatim ${book}/${slug} mainHtml`,
  );
  assert.equal(
    rendered.fullText,
    expected.fullText,
    `[${label}] Rendered fullText diverged from verbatim ${book}/${slug} mainHtml`,
  );
}

async function assertParagraphOnlyUniqueBeacons(
  page: Page,
  label: string,
): Promise<number> {
  const audit = await page.evaluate(() => {
    const beacons = Array.from(
      document.querySelectorAll("[data-testid^='lad-beacon-']"),
    );
    const pSet = new Set<Element>();
    const badIds: string[] = [];
    for (const b of beacons) {
      const id = b.getAttribute("data-testid") ?? "";
      const p = b.closest("p");
      const inCode = b.closest("pre, code");
      if (!p || inCode) {
        badIds.push(id);
      } else {
        pSet.add(p);
      }
    }
    return {
      total: beacons.length,
      uniqueParagraphs: pSet.size,
      badIds,
    };
  });
  assert.equal(
    audit.badIds.length,
    0,
    `[${label}] Beacons anchored outside <p> or inside <pre>/<code>: ${audit.badIds.join(", ")}`,
  );
  assert.equal(
    audit.uniqueParagraphs,
    audit.total,
    `[${label}] Expected 1-to-1 unique <p> beacon ownership (${audit.uniqueParagraphs} unique <p> for ${audit.total} beacons)`,
  );
  return audit.total;
}

const WARM_QED64_STUB_HTML = [
  "<!doctype html>",
  '<html lang="en">',
  "<head>",
  '  <meta charset="utf-8">',
  "  <title>QED64 Warm API Stub</title>",
  "</head>",
  "<body>",
  '  <div data-testid="qed64-warm-stub">QED64 Warm API Stub</div>',
  "  <script>",
  "    window.__ladCapturedDocs = [];",
  "    window.__ladFrameApiDispatched = false;",
  "    (function () {",
  "      var api = {",
  "        setDocument: function (text, opts) {",
  "          window.__ladCapturedDocs.push({ text: String(text ?? ''), opts: opts ?? null });",
  "          return Promise.resolve();",
  "        },",
  "        getDocument: function () {",
  "          var docs = window.__ladCapturedDocs;",
  "          return docs.length > 0 ? docs[docs.length - 1].text : '';",
  "        },",
  "        status: function () {",
  "          return { ready: true, phase: 'ready', state: 'ready', detail: 'Ready' };",
  "        },",
  "        on: function (eventName, cb) {",
  "          if (typeof cb === 'function') {",
  "            if (eventName === 'ready') { try { cb({ ready: true }); } catch (_) {} }",
  "            else if (eventName === 'status') { try { cb({ ready: true, phase: 'ready', state: 'ready' }); } catch (_) {} }",
  "            else if (eventName === 'boot') { try { cb({ ready: true, done: true, progress: 1 }); } catch (_) {} }",
  "          }",
  "          return function () {};",
  "        }",
  "      };",
  "      function dispatchApi() {",
  "        if (window.__ladFrameApiDispatched) return;",
  "        try {",
  "          window.parent.dispatchEvent(new CustomEvent('qed64:frame-api', { detail: { frame: window, api: api } }));",
  "          window.__ladFrameApiDispatched = true;",
  "        } catch (_) {}",
  "      }",
  "      dispatchApi();",
  "      window.addEventListener('load', dispatchApi);",
  "    })();",
  "  </script>",
  "</body>",
  "</html>",
].join("\n");

interface WarmQed64Harness {
  getFetchCount: () => number;
  readCapturedDocs: () => Promise<Array<{ text: string }>>;
  waitUntilApiReady: () => Promise<void>;
}

async function installWarmQed64Stub(
  page: Page,
  baseUrl: string,
): Promise<WarmQed64Harness> {
  const baseOrigin = new URL(baseUrl).origin;
  let fetchCount = 0;

  await page.route(
    (url) =>
      url.origin === baseOrigin &&
      (url.pathname === "/qed64" || url.pathname === "/qed64/"),
    async (route) => {
      fetchCount += 1;
      await route.fulfill({
        status: 200,
        contentType: "text/html; charset=utf-8",
        headers: {
          "Cross-Origin-Opener-Policy": "same-origin",
          "Cross-Origin-Embedder-Policy": "require-corp",
          "Cross-Origin-Resource-Policy": "same-origin",
        },
        body: WARM_QED64_STUB_HTML,
      });
    },
  );

  return {
    getFetchCount: () => fetchCount,
    async readCapturedDocs(): Promise<Array<{ text: string }>> {
      return await page.evaluate(() => {
        const iframe = document.querySelector(
          "[data-testid='qed64-iframe']",
        ) as HTMLIFrameElement | null;
        const win = iframe?.contentWindow as
          | (Window & { __ladCapturedDocs?: Array<{ text: string }> })
          | null
          | undefined;
        return Array.isArray(win?.__ladCapturedDocs)
          ? win.__ladCapturedDocs.map((d) => ({ text: String(d.text ?? "") }))
          : [];
      });
    },
    async waitUntilApiReady(): Promise<void> {
      await page.waitForFunction(
        () => {
          const iframe = document.querySelector(
            "[data-testid='qed64-iframe']",
          ) as HTMLIFrameElement | null;
          const win = iframe?.contentWindow as
            | (Window & { __ladFrameApiDispatched?: boolean })
            | null
            | undefined;
          const pill = document.querySelector(
            "[data-testid='qed64-status-pill'], .qed64-status-pill",
          );
          const pillReady = pill
            ? /ready/i.test(pill.textContent ?? "")
            : true;
          return Boolean(win?.__ladFrameApiDispatched) && pillReady;
        },
        undefined,
        { timeout: 10_000 },
      );
    },
  };
}

async function dragResizerByDelta(
  page: Page,
  deltaX: number,
  label: string,
): Promise<void> {
  const resizer = page.locator("[data-testid='sideview-resizer']").first();
  await assertVisibleGuard(
    resizer,
    `[${label}] Expected [data-testid='sideview-resizer'] to be visible`,
    3_000,
  );
  const box = await resizer.boundingBox();
  assert.ok(
    box && box.width > 0 && box.height > 0,
    `[${label}] sideview-resizer has invalid boundingBox: ${JSON.stringify(box)}`,
  );
  const startX = box.x + box.width / 2;
  const startY = box.y + Math.min(box.height / 2, 200);
  await page.mouse.move(startX, startY);
  await page.mouse.down();
  await page.mouse.move(startX + deltaX, startY, { steps: 8 });
  await page.mouse.up();
}

async function assertMobileOverflowOk(page: Page, label: string): Promise<void> {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  assert.ok(
    overflow <= MOBILE_MAX_OVERFLOW_PX,
    `[${label}] Horizontal overflow ${overflow}px exceeds ${MOBILE_MAX_OVERFLOW_PX}px at ${MOBILE_VIEWPORT.width}px viewport`,
  );
}

interface ExtensionPageErrorTracker {
  consoleErrors: string[];
  pageErrors: string[];
  mathlibRequests: string[];
  assertClean: (label: string) => void;
}

function attachExtensionErrorTracker(page: Page): ExtensionPageErrorTracker {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const mathlibRequests: string[] = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });
  page.on("pageerror", (err) => {
    pageErrors.push(err.stack ?? err.message);
  });
  page.on("request", (req) => {
    const url = req.url();
    if (/mathlib/i.test(url) && url.includes(".snapz")) {
      mathlibRequests.push(url);
    }
  });

  return {
    consoleErrors,
    pageErrors,
    mathlibRequests,
    assertClean(label: string): void {
      assert.equal(
        consoleErrors.length,
        0,
        `[${label}] Unexpected console.error(s): ${consoleErrors.join(" | ")}`,
      );
      assert.equal(
        pageErrors.length,
        0,
        `[${label}] Unexpected pageerror(s): ${pageErrors.join(" | ")}`,
      );
      assert.equal(
        mathlibRequests.length,
        0,
        `[${label}] Unexpected Mathlib .snapz request(s): ${mathlibRequests.join(", ")}`,
      );
    },
  };
}

export const TIER3_PAIRWISE_TESTS: readonly E2ETestCase[] = [
  {
    id: "T3-01",
    tier: 3,
    features: ["F01", "F04"],
    title:
      "Verbatim mainHtml prose remains textually preserved after KaTeX rendering and multi-beacon injection on dense TPIL4 & FPIL pages",
    async run(ctx) {
      const pages: ReadonlyArray<{
        book: BookId;
        pagePath: string;
        slug: string;
        expectKatex: boolean;
        minBeacons: number;
      }> = [
        {
          book: "tpil4",
          pagePath: "Tactics/",
          slug: "tactics",
          expectKatex: true,
          minBeacons: 2,
        },
        {
          book: "tpil4",
          pagePath: "Dependent-Type-Theory/",
          slug: "dependent-type-theory",
          expectKatex: false,
          minBeacons: 6,
        },
        {
          book: "fpil",
          pagePath: "Overloading-and-Type-Classes/Coercions/",
          slug: "overloading-and-type-classes--coercions",
          expectKatex: true,
          minBeacons: 2,
        },
        {
          book: "fpil",
          pagePath: "Monads/The-Monad-Type-Class/",
          slug: "monads--the-monad-type-class",
          expectKatex: false,
          minBeacons: 3,
        },
      ];

      await ctx.withPage({ site: "hub" }, async (session) => {
        for (const p of pages) {
          await session.goto(
            `/?book=${p.book}&page=${encodeURIComponent(p.pagePath)}&noautoboot=1`,
          );
          const beaconCount = await waitForBeaconsSettled(session.page, 15_000);
          assert.ok(
            beaconCount >= p.minBeacons,
            `Expected >= ${p.minBeacons} beacons on ${p.book}/${p.pagePath}, got ${beaconCount}`,
          );
          if (p.expectKatex) {
            const katexCount = await session.page
              .locator("div.verso-prose .katex")
              .count();
            assert.ok(
              katexCount >= 1,
              `Expected >= 1 rendered .katex math element on ${p.book}/${p.pagePath}, got ${katexCount}`,
            );
          }
          await assertParagraphOnlyUniqueBeacons(
            session.page,
            `T3-01:${p.book}/${p.slug}`,
          );
          await assertVerbatimProseMatches(
            session.page,
            ctx.repoRoot,
            p.book,
            p.slug,
            `T3-01:${p.book}/${p.slug}`,
          );
        }
        session.assertZeroErrors("T3-01");
      });
    },
  },
  {
    id: "T3-02",
    tier: 3,
    features: ["F02", "F10"],
    title:
      "Prose beacon switches QED64 -> Animations preserving warm iframe identity, and lad-try-qed64-btn returns to QED64 syncing concept code",
    async run(ctx) {
      // Part A: Warm iframe object identity + live qed64:frame-api code delivery
      await ctx.withPage({ site: "hub" }, async (session) => {
        const harness = await installWarmQed64Stub(session.page, session.baseUrl);
        await session.goto("/?book=tpil4&page=Dependent-Type-Theory%2F", "load");
        const beaconCount = await waitForBeaconsSettled(session.page, 15_000);
        assert.ok(
          beaconCount >= 2,
          `Expected >= 2 beacons on Dependent-Type-Theory/, got ${beaconCount}`,
        );

        const qedTab = session.page.locator("[data-testid='sideview-tab-qed64']");
        const animTab = session.page.locator(
          "[data-testid='sideview-tab-animations']",
        );
        const iframeLoc = session.page.locator("[data-testid='qed64-iframe']");

        assert.equal(
          await qedTab.getAttribute("aria-selected"),
          "true",
          "Expected QED64 tab active by default on desktop reader",
        );
        await assertVisibleGuard(
          iframeLoc,
          "Expected qed64-iframe to be visible on warm auto-boot landing",
          10_000,
        );
        const initialSrc = (await iframeLoc.getAttribute("src")) ?? "";
        assert.ok(
          initialSrc.includes("snapshots=snapshots%2Finit-only"),
          `Expected initial qed64-iframe src to use init-only snapshots, got: ${initialSrc}`,
        );
        assert.ok(
          initialSrc.includes("#code="),
          `Expected initial qed64-iframe src to carry starter #code=, got: ${initialSrc}`,
        );
        await harness.waitUntilApiReady();

        const beforeHandle = await iframeLoc.elementHandle();
        assert.ok(beforeHandle, "Could not acquire warm qed64-iframe ElementHandle");
        try {
          const fetchesBefore = harness.getFetchCount();
          const subBefore = (
            await session.page.locator(".qed64-sub").first().innerText()
          ).trim();
          const docsBefore = await harness.readCapturedDocs();
          const initialHashCode = decodeURIComponent(
            initialSrc.split("#code=")[1] ?? "",
          );

          const preferredBeacon = session.page.locator(
            "[data-testid='lad-beacon-tpil4-dtt-composite-types']",
          );
          const targetBeacon =
            (await preferredBeacon.count()) > 0
              ? preferredBeacon.first()
              : session.page.locator("[data-testid^='lad-beacon-']").nth(1);
          await targetBeacon.click();

          await assertVisibleGuard(
            session.page.locator("[data-testid='lad-companion-stage']"),
            "Expected lad-companion-stage visible after clicking prose beacon",
            10_000,
          );
          assert.equal(
            await animTab.getAttribute("aria-selected"),
            "true",
            "Expected sideview-tab-animations active after clicking prose beacon",
          );
          const stillConnected = await beforeHandle.evaluate(
            (el) => el.isConnected,
          );
          assert.equal(
            stillConnected,
            true,
            "Warm qed64-iframe was unmounted when switching to Animations tab",
          );

          const tryBtn = session.page
            .locator("[data-testid='lad-try-qed64-btn']")
            .first();
          await assertVisibleGuard(
            tryBtn,
            "Expected lad-try-qed64-btn visible inside StagePlayer",
            10_000,
          );
          await tryBtn.click();

          assert.equal(
            await qedTab.getAttribute("aria-selected"),
            "true",
            "Expected sideview-tab-qed64 active after clicking lad-try-qed64-btn",
          );
          await assertVisibleGuard(
            iframeLoc,
            "Expected qed64-iframe visible after returning via lad-try-qed64-btn",
            10_000,
          );

          const sameIframeObj = await beforeHandle.evaluate((beforeEl) =>
            Object.is(
              beforeEl,
              document.querySelector("[data-testid='qed64-iframe']"),
            ),
          );
          assert.equal(
            sameIframeObj,
            true,
            "qed64-iframe DOM node was recreated instead of preserved warm across beacon -> lad-try-qed64-btn roundtrip",
          );
          assert.equal(
            harness.getFetchCount(),
            fetchesBefore,
            `Expected zero /qed64 reload fetches on warm sync (before=${fetchesBefore}, after=${harness.getFetchCount()})`,
          );

          // Wait briefly for setDocument delivery or #code= update
          await session.page
            .waitForFunction(
              ({ prevDocsLen, prevSrc }) => {
                const iframe = document.querySelector(
                  "[data-testid='qed64-iframe']",
                ) as HTMLIFrameElement | null;
                if (!iframe) return false;
                const win = iframe.contentWindow as
                  | (Window & { __ladCapturedDocs?: Array<{ text: string }> })
                  | null;
                const docsLen = Array.isArray(win?.__ladCapturedDocs)
                  ? win.__ladCapturedDocs.length
                  : 0;
                return (
                  docsLen > prevDocsLen ||
                  (iframe.getAttribute("src") ?? "") !== prevSrc
                );
              },
              { prevDocsLen: docsBefore.length, prevSrc: initialSrc },
              { timeout: 5_000 },
            )
            .catch(() => {});

          const subAfter = (
            await session.page.locator(".qed64-sub").first().innerText()
          ).trim();
          assert.ok(
            subAfter.length > 0 && subAfter !== subBefore,
            `Expected .qed64-sub to update from "${subBefore}" to concept name, got "${subAfter}"`,
          );

          const docsAfter = await harness.readCapturedDocs();
          const afterSrc = (await iframeLoc.getAttribute("src")) ?? "";
          const afterHashCode = decodeURIComponent(
            afterSrc.split("#code=")[1] ?? "",
          );

          const deliveredViaApi =
            docsAfter.length > docsBefore.length &&
            docsAfter[docsAfter.length - 1]!.text.trim().length > 0 &&
            docsAfter[docsAfter.length - 1]!.text.trim() !==
              initialHashCode.trim();
          const deliveredViaHash =
            afterSrc.includes("#code=") &&
            afterHashCode.trim().length > 0 &&
            afterHashCode.trim() !== initialHashCode.trim();

          assert.ok(
            deliveredViaApi || deliveredViaHash,
            `Expected warm lad-try-qed64-btn sync to deliver concept Lean code via qed64:frame-api setDocument (docs before=${docsBefore.length}, after=${docsAfter.length}) or #code= update`,
          );
        } finally {
          await beforeHandle.dispose();
        }
        session.assertZeroMathlibRequests("T3-02:warm");
        session.assertZeroErrors("T3-02:warm");
      });

      // Part B: Cold-boot #code= URL sync under noautoboot=1
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1",
        );
        const beaconCount = await waitForBeaconsSettled(session.page, 15_000);
        assert.ok(
          beaconCount >= 2,
          `Expected >= 2 beacons on cold-boot Dependent-Type-Theory/, got ${beaconCount}`,
        );

        const preferredBeacon = session.page.locator(
          "[data-testid='lad-beacon-tpil4-dtt-composite-types']",
        );
        const targetBeacon =
          (await preferredBeacon.count()) > 0
            ? preferredBeacon.first()
            : session.page.locator("[data-testid^='lad-beacon-']").nth(1);
        await targetBeacon.click();
        await assertVisibleGuard(
          session.page.locator("[data-testid='lad-companion-stage']"),
          "Expected lad-companion-stage visible on cold-boot beacon click",
          10_000,
        );

        const tryBtn = session.page
          .locator("[data-testid='lad-try-qed64-btn']")
          .first();
        await assertVisibleGuard(
          tryBtn,
          "Expected lad-try-qed64-btn visible on cold-boot Animations tab",
          10_000,
        );
        await tryBtn.click();

        const iframeLoc = session.page.locator("[data-testid='qed64-iframe']");
        await assertVisibleGuard(
          iframeLoc,
          "Expected qed64-iframe to mount after cold-boot lad-try-qed64-btn click",
          10_000,
        );
        const coldSrc = (await iframeLoc.getAttribute("src")) ?? "";
        assert.ok(
          coldSrc.includes("snapshots=snapshots%2Finit-only"),
          `Expected cold-boot qed64-iframe src to remain init-only, got: ${coldSrc}`,
        );
        assert.ok(
          coldSrc.includes("#code="),
          `Expected cold-boot qed64-iframe src to contain #code=, got: ${coldSrc}`,
        );
        const decodedCode = decodeURIComponent(coldSrc.split("#code=")[1] ?? "");
        assert.ok(
          decodedCode.length > 10 && !decodedCode.includes("TPIL4 Starter"),
          `Expected cold-boot #code= to contain synced concept Lean snippet rather than starter, got: ${decodedCode.slice(0, 140)}`,
        );

        session.assertZeroMathlibRequests("T3-02:cold");
        session.assertZeroErrors("T3-02:cold");
      });
    },
  },
  {
    id: "T3-03",
    tier: 3,
    features: ["F02", "F03"],
    title:
      "Drag-resizing in QED64 -> Animations -> QED64 keeps synchronized rail width and localStorage['lad-side-width'] without layout jump",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1",
        );
        await waitForBeaconsSettled(session.page, 15_000);

        const qedTab = session.page.locator("[data-testid='sideview-tab-qed64']");
        const animTab = session.page.locator(
          "[data-testid='sideview-tab-animations']",
        );
        const resizer = session.page
          .locator("[data-testid='sideview-resizer']")
          .first();
        const railCol = session.page.locator(".reader-stage-col").first();

        assert.equal(await qedTab.getAttribute("aria-selected"), "true");
        await assertVisibleGuard(
          resizer,
          "Expected sideview-resizer visible in QED64 mode",
          5_000,
        );

        const w0 = (await railCol.boundingBox())?.width ?? 0;
        assert.ok(w0 >= RESIZER_BOUNDS.min, `Initial rail width ${w0} < min`);

        // Drag LEFT widens right-side rail
        await dragResizerByDelta(session.page, -90, "T3-03:qed64-drag");
        const wAfterQedDrag = (await railCol.boundingBox())?.width ?? 0;
        const ls1 = Number(
          await session.page.evaluate(() =>
            window.localStorage.getItem("lad-side-width"),
          ),
        );
        const aria1 = Number(await resizer.getAttribute("aria-valuenow"));
        assert.ok(
          wAfterQedDrag > w0 + 40,
          `Expected QED64 drag left (-90px) to widen rail (w0=${w0}, after=${wAfterQedDrag})`,
        );
        assert.ok(
          wAfterQedDrag >= RESIZER_BOUNDS.min &&
            wAfterQedDrag <= RESIZER_BOUNDS.max,
          `Rail width ${wAfterQedDrag} outside bounds [${RESIZER_BOUNDS.min}, ${RESIZER_BOUNDS.max}]`,
        );
        assert.ok(
          Math.abs(ls1 - wAfterQedDrag) <= 10,
          `localStorage lad-side-width (${ls1}) diverged from rendered rail width (${wAfterQedDrag})`,
        );
        assert.ok(
          Math.abs(aria1 - ls1) <= 2,
          `resizer aria-valuenow (${aria1}) diverged from localStorage (${ls1})`,
        );

        // Switch to Animations mode
        await animTab.click();
        await assertVisibleGuard(
          session.page.locator("[data-testid='lad-companion-stage']"),
          "Expected lad-companion-stage visible after switching to Animations tab",
          10_000,
        );
        const wInAnim = (await railCol.boundingBox())?.width ?? 0;
        assert.ok(
          Math.abs(wInAnim - wAfterQedDrag) <= 4,
          `Layout jump switching QED64 -> Animations: ${wAfterQedDrag}px -> ${wInAnim}px`,
        );
        await assertVisibleGuard(
          resizer,
          "Expected sideview-resizer visible in Animations mode",
          3_000,
        );
        const ariaAnimBefore = Number(
          await resizer.getAttribute("aria-valuenow"),
        );
        assert.ok(
          Math.abs(ariaAnimBefore - ls1) <= 2,
          `Animations resizer aria-valuenow (${ariaAnimBefore}) did not match persisted width (${ls1})`,
        );

        // Drag RIGHT narrows right-side rail in Animations mode
        await dragResizerByDelta(session.page, 60, "T3-03:anim-drag");
        const wAfterAnimDrag = (await railCol.boundingBox())?.width ?? 0;
        const ls2 = Number(
          await session.page.evaluate(() =>
            window.localStorage.getItem("lad-side-width"),
          ),
        );
        const aria2 = Number(await resizer.getAttribute("aria-valuenow"));
        assert.ok(
          wAfterAnimDrag < wInAnim - 20,
          `Expected Animations drag right (+60px) to narrow rail (before=${wInAnim}, after=${wAfterAnimDrag})`,
        );
        assert.ok(
          wAfterAnimDrag >= RESIZER_BOUNDS.min &&
            wAfterAnimDrag <= RESIZER_BOUNDS.max,
          `Animations rail width ${wAfterAnimDrag} outside bounds [${RESIZER_BOUNDS.min}, ${RESIZER_BOUNDS.max}]`,
        );
        assert.ok(
          ls2 !== ls1 && Math.abs(ls2 - wAfterAnimDrag) <= 10,
          `Expected updated lad-side-width (${ls2}) != (${ls1}) matching width (${wAfterAnimDrag})`,
        );
        assert.ok(
          Math.abs(aria2 - ls2) <= 2,
          `Animations resizer aria-valuenow (${aria2}) diverged from localStorage (${ls2})`,
        );

        // Switch back to QED64 mode
        await qedTab.click();
        assert.equal(await qedTab.getAttribute("aria-selected"), "true");
        const wBackInQed = (await railCol.boundingBox())?.width ?? 0;
        assert.ok(
          Math.abs(wBackInQed - wAfterAnimDrag) <= 4,
          `Layout jump switching Animations -> QED64: ${wAfterAnimDrag}px -> ${wBackInQed}px`,
        );
        const ariaBack = Number(await resizer.getAttribute("aria-valuenow"));
        assert.ok(
          Math.abs(ariaBack - ls2) <= 2,
          `QED64 resizer aria-valuenow (${ariaBack}) diverged from synced width (${ls2})`,
        );

        const pageOverflow = await session.page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        assert.ok(
          pageOverflow <= 4,
          `Unexpected horizontal page overflow after dual-mode resize: ${pageOverflow}px`,
        );
        session.assertZeroErrors("T3-03");
      });
    },
  },
  {
    id: "T3-04",
    tier: 3,
    features: ["F03", "F04"],
    title:
      "Clicking jump pills in dense CompanionStage updates active stage, scrolls prose, and syncs anchored paragraph beacon highlight",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&noautoboot=1",
        );
        const beaconCount = await waitForBeaconsSettled(session.page, 15_000);
        assert.ok(
          beaconCount >= 4,
          `Expected >= 4 beacons on Dependent-Type-Theory/, got ${beaconCount}`,
        );

        const pills = session.page.locator("[data-testid^='lad-jump-']");
        const pillCount = await pills.count();
        assert.equal(
          pillCount,
          beaconCount,
          `Jump pill count (${pillCount}) did not match prose beacon count (${beaconCount})`,
        );

        const idxA = 2;
        const idxB = Math.min(beaconCount - 1, 5);
        assert.notEqual(idxA, idxB, "Expected distinct target jump-pill indices");

        const pillA = pills.nth(idxA);
        const pillB = pills.nth(idxB);
        const idA = ((await pillA.getAttribute("data-testid")) ?? "").replace(
          /^lad-jump-/,
          "",
        );
        const idB = ((await pillB.getAttribute("data-testid")) ?? "").replace(
          /^lad-jump-/,
          "",
        );
        assert.ok(idA.length > 0 && idB.length > 0 && idA !== idB);

        const stageTitleLoc = session.page
          .locator("[data-testid='lad-stage-player'] .lad-stage-title")
          .first();
        await assertVisibleGuard(
          stageTitleLoc,
          "Expected StagePlayer .lad-stage-title visible",
          10_000,
        );
        const title0 = (await stageTitleLoc.innerText()).trim();

        const verifyJumpSync = async (
          pill: Locator,
          targetId: string,
          prevTitle: string,
          inactiveId?: string,
        ): Promise<string> => {
          await pill.click();
          await session.page.waitForFunction(
            ({ prev }) => {
              const t = document.querySelector(
                "[data-testid='lad-stage-player'] .lad-stage-title",
              );
              return Boolean(t) && (t?.textContent ?? "").trim() !== prev;
            },
            { prev: prevTitle },
            { timeout: 5_000 },
          );
          const nextTitle = (await stageTitleLoc.innerText()).trim();
          assert.notEqual(
            nextTitle,
            prevTitle,
            `StagePlayer title did not change when clicking lad-jump-${targetId}`,
          );
          assert.equal(
            await pill.getAttribute("aria-current"),
            "true",
            `Expected lad-jump-${targetId} aria-current='true'`,
          );
          const hasCurrentClass = await pill.evaluate((el) =>
            el.classList.contains("is-current"),
          );
          assert.equal(
            hasCurrentClass,
            true,
            `Expected lad-jump-${targetId} to carry .is-current`,
          );

          await session.page.waitForFunction(
            (anchorId: string) => {
              const p = document.querySelector(
                `p[data-lad-anchor="${anchorId}"]`,
              );
              if (!p) return false;
              const active = p.getAttribute("data-lad-active") === "true";
              const pinned = p.getAttribute("data-lad-pinned") === "true";
              const rect = p.getBoundingClientRect();
              const inView =
                rect.top >= -150 && rect.top <= window.innerHeight + 120;
              return active && pinned && inView;
            },
            targetId,
            { timeout: 6_000 },
          );

          const domSync = await session.page.evaluate(
            ({ anchorId, prevId }) => {
              const actives = Array.from(
                document.querySelectorAll('p[data-lad-active="true"]'),
              ).map((el) => el.getAttribute("data-lad-anchor"));
              const targetP = document.querySelector(
                `p[data-lad-anchor="${anchorId}"]`,
              );
              const beaconInside = Boolean(
                targetP?.querySelector(`[data-testid="lad-beacon-${anchorId}"]`),
              );
              const prevActive = prevId
                ? document
                    .querySelector(`p[data-lad-anchor="${prevId}"]`)
                    ?.getAttribute("data-lad-active") ?? null
                : null;
              return { actives, beaconInside, prevActive };
            },
            { anchorId: targetId, prevId: inactiveId ?? null },
          );

          assert.deepEqual(
            domSync.actives,
            [targetId],
            `Expected strictly one active anchored <p> (${targetId}), got ${JSON.stringify(domSync.actives)}`,
          );
          assert.equal(
            domSync.beaconInside,
            true,
            `Expected [data-testid='lad-beacon-${targetId}'] inside active <p data-lad-anchor='${targetId}'>`,
          );
          if (inactiveId) {
            assert.notEqual(
              domSync.prevActive,
              "true",
              `Previous paragraph ${inactiveId} remained data-lad-active="true" after jumping to ${targetId}`,
            );
          }
          return nextTitle;
        };

        const titleA = await verifyJumpSync(pillA, idA, title0);
        const firstStillCurrent = await pills
          .nth(0)
          .evaluate((el) => el.classList.contains("is-current"));
        assert.equal(
          firstStillCurrent,
          false,
          "First jump pill remained .is-current after selecting pill A",
        );

        await verifyJumpSync(pillB, idB, titleA, idA);
        const pillAStillCurrent = await pillA.evaluate((el) =>
          el.classList.contains("is-current"),
        );
        assert.equal(
          pillAStillCurrent,
          false,
          "Pill A remained .is-current after selecting pill B",
        );

        session.assertZeroErrors("T3-04");
      });
    },
  },
  {
    id: "T3-05",
    tier: 3,
    features: ["F05", "F06"],
    title:
      "Switching personas (beginner -> oop -> fp -> prover) updates AnalogyFrame (including 3-way bridge) and StagePlayer visual/caption in lockstep",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const match = catalog.find((entry) => {
        const allHaveAnalogy = PERSONA_IDS.every((p) => {
          const a = entry.variants[p]?.analogy;
          return Boolean(a?.world?.trim() && a?.setting?.trim());
        });
        if (!allHaveAnalogy) return false;
        return (["oop", "fp", "prover"] as const).some((p) =>
          (entry.variants[p]?.analogy?.bridge ?? []).some((b) =>
            Boolean(b.realLife?.trim() && b.inLean?.trim() && b.familiar?.trim()),
          ),
        );
      });

      assert.ok(
        match,
        `No shipped concept across ${catalog.length} catalog items defines AnalogyFrame across all 4 personas with a non-beginner Real Life ↔ Lean ↔ Familiar bridge`,
      );

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: match.id,
          persona: "beginner",
        });
        await pauseStagePlayerIfPlaying(session.page);

        const stageFingerprints = new Set<string>();
        const analogyFrameTexts = new Set<string>();
        let verifiedFamiliarBridge = false;

        for (const persona of PERSONA_IDS) {
          const personaBtn = session.page.locator(
            `[data-testid='lad-persona-${persona}']`,
          );
          await personaBtn.click();
          assert.equal(
            await personaBtn.getAttribute("aria-selected"),
            "true",
            `Expected lad-persona-${persona} to be selected`,
          );
          await pauseStagePlayerIfPlaying(session.page);

          const frame = session.page
            .locator("[data-testid='lad-analogy-frame']")
            .first();
          await assertVisibleGuard(
            frame,
            `Expected [data-testid='lad-analogy-frame'] visible on ${match.id}/${persona}`,
            3_000,
          );

          const frameText = stripInlineMarkdownAndNormalize(
            (await frame.textContent()) ?? "",
          );
          const expectedAnalogy = match.variants[persona]!.analogy!;
          const normWorld = stripInlineMarkdownAndNormalize(
            expectedAnalogy.world,
          );
          const normSetting = stripInlineMarkdownAndNormalize(
            expectedAnalogy.setting,
          );
          assert.ok(
            frameText.toLowerCase().includes(normWorld.toLowerCase()),
            `AnalogyFrame on ${match.id}/${persona} missing world "${normWorld}" (got "${frameText}")`,
          );
          assert.ok(
            frameText.toLowerCase().includes(normSetting.toLowerCase()),
            `AnalogyFrame on ${match.id}/${persona} missing setting "${normSetting}" (got "${frameText}")`,
          );

          const bridge = expectedAnalogy.bridge ?? [];
          if (bridge.length > 0) {
            const firstBridge = bridge[0]!;
            assert.ok(
              frameText.includes("↔"),
              `AnalogyFrame bridge on ${match.id}/${persona} missing ↔ separator`,
            );
            assert.ok(
              frameText
                .toLowerCase()
                .includes(
                  stripInlineMarkdownAndNormalize(
                    firstBridge.realLife,
                  ).toLowerCase(),
                ),
              `AnalogyFrame bridge on ${match.id}/${persona} missing realLife "${firstBridge.realLife}"`,
            );
            assert.ok(
              frameText
                .toLowerCase()
                .includes(
                  stripInlineMarkdownAndNormalize(
                    firstBridge.inLean,
                  ).toLowerCase(),
                ),
              `AnalogyFrame bridge on ${match.id}/${persona} missing inLean "${firstBridge.inLean}"`,
            );
          }

          if (persona !== "beginner") {
            const familiarItem = bridge.find((b) => Boolean(b.familiar?.trim()));
            if (familiarItem?.familiar) {
              assert.ok(
                frameText
                  .toLowerCase()
                  .includes(
                    stripInlineMarkdownAndNormalize(
                      familiarItem.familiar,
                    ).toLowerCase(),
                  ),
                `AnalogyFrame bridge on ${match.id}/${persona} missing familiar "${familiarItem.familiar}"`,
              );
              verifiedFamiliarBridge = true;
            }
          }

          const title = stripInlineMarkdownAndNormalize(
            (await session.page
              .locator("[data-testid='lad-stage-player'] .lad-stage-title")
              .first()
              .textContent()) ?? "",
          );
          const caption = stripInlineMarkdownAndNormalize(
            (await session.page
              .locator("[data-testid='lad-step-caption']")
              .first()
              .textContent()) ?? "",
          );
          const canvasInfo = await session.page.evaluate(() => {
            const player = document.querySelector(
              "[data-testid='lad-stage-player']",
            );
            if (!player) return { testIds: "", text: "" };
            const ids = Array.from(player.querySelectorAll("[data-testid]"))
              .map((n) => n.getAttribute("data-testid") ?? "")
              .filter(
                (id) =>
                  id.startsWith("lad-tpl-") ||
                  /^lad-(shape-sorter|lock-and-key|adapter-socket|domino-chain|dependent-dial|rewrite-lens|memory-lab|balance-scale|vending-machine|bouncer-gate|kitchen-assembly|real-world-ledger|scope-curtain)$/.test(
                    id,
                  ),
              )
              .join(",");
            return {
              testIds: ids,
              text: (player.textContent ?? "").replace(/\s+/g, " ").trim(),
            };
          });

          assert.ok(
            title.length > 0 && caption.length > 0 && canvasInfo.text.length > 0,
            `Expected non-empty title/caption/canvas on ${match.id}/${persona}`,
          );
          stageFingerprints.add(
            `${title} || ${caption} || ${canvasInfo.testIds}`,
          );
          analogyFrameTexts.add(frameText);
        }

        assert.equal(
          stageFingerprints.size,
          4,
          `Expected 4 distinct persona stage views on ${match.id}, got ${stageFingerprints.size}`,
        );
        assert.ok(
          analogyFrameTexts.size >= 2,
          `Expected AnalogyFrame to adapt across personas on ${match.id}, got ${analogyFrameTexts.size} distinct frame(s)`,
        );
        assert.equal(
          verifiedFamiliarBridge,
          true,
          `Expected >= 1 non-beginner persona to render Real Life ↔ Lean ↔ Familiar bridge on ${match.id}`,
        );
        session.assertZeroErrors("T3-05");
      });
    },
  },
  {
    id: "T3-06",
    tier: 3,
    features: ["F05", "F08"],
    title:
      "Switching memory-lab between beginner (jargon-free) and oop/prover updates visual labels and preserves interactive controls",
    async run(ctx) {
      const targets: ReadonlyArray<{ id: string; techPattern: RegExp }> = [
        {
          id: "fpil-dense-rc-inplace",
          techPattern: /0x7f00|rc\s*=\s*1|heap|perceus/i,
        },
        {
          id: "fpil-dense-transformer-order",
          techPattern: /statet|exceptt|except|statem|transformer/i,
        },
      ];

      await ctx.withPage({ site: "hub" }, async (session) => {
        const failures: string[] = [];

        for (const target of targets) {
          await openStudio(session.page, session.baseUrl, {
            id: target.id,
            persona: "beginner",
          });
          await pauseStagePlayerIfPlaying(session.page);

          const lab = session.page
            .locator("[data-testid='lad-memory-lab']")
            .first();
          await assertVisibleGuard(
            lab,
            `Expected lad-memory-lab visible on ${target.id}/beginner`,
            5_000,
          );

          const beginnerInitialText = stripInlineMarkdownAndNormalize(
            (await lab.textContent()) ?? "",
          );
          const initLeaks = findForbiddenBeginnerJargon(beginnerInitialText);
          if (initLeaks.length > 0) {
            failures.push(
              `${target.id}/beginner initial state leaked forbidden jargon: ${initLeaks.join(", ")}`,
            );
          }

          const beginnerChips = lab.locator("button.lad-mini-chip");
          const beginnerChipCount = await beginnerChips.count();
          assert.ok(
            beginnerChipCount >= 2,
            `Expected >= 2 button.lad-mini-chip controls on ${target.id}/beginner, got ${beginnerChipCount}`,
          );
          const beginnerStates = new Set<string>();
          beginnerStates.add(await snapshotContainerState(lab));
          for (let i = 0; i < beginnerChipCount; i++) {
            const chip = beginnerChips.nth(i);
            if ((await chip.isVisible()) && (await chip.isEnabled())) {
              await chip.click();
              const toggledText = stripInlineMarkdownAndNormalize(
                (await lab.textContent()) ?? "",
              );
              const leaks = findForbiddenBeginnerJargon(toggledText);
              if (leaks.length > 0) {
                failures.push(
                  `${target.id}/beginner chip #${i} leaked forbidden jargon: ${leaks.join(", ")}`,
                );
              }
              beginnerStates.add(await snapshotContainerState(lab));
            }
          }
          assert.ok(
            beginnerStates.size >= 2,
            `Expected beginner memory-lab chips on ${target.id} to produce >= 2 distinct DOM states`,
          );

          // Switch live to oop and prover without reloading
          for (const techPersona of ["oop", "prover"] as const) {
            const pBtn = session.page.locator(
              `[data-testid='lad-persona-${techPersona}']`,
            );
            await pBtn.click();
            assert.equal(await pBtn.getAttribute("aria-selected"), "true");
            await pauseStagePlayerIfPlaying(session.page);

            await assertVisibleGuard(
              lab,
              `Expected lad-memory-lab visible after switching ${target.id} to ${techPersona}`,
              5_000,
            );
            const techText = stripInlineMarkdownAndNormalize(
              (await lab.textContent()) ?? "",
            );
            assert.notEqual(
              techText,
              beginnerInitialText,
              `memory-lab labels on ${target.id} did not update when switching beginner -> ${techPersona}`,
            );
            assert.ok(
              target.techPattern.test(techText),
              `Expected technical terminology (${target.techPattern}) on ${target.id}/${techPersona}, got "${techText.slice(0, 160)}"`,
            );

            const techChips = lab.locator("button.lad-mini-chip");
            const techChipCount = await techChips.count();
            assert.ok(
              techChipCount >= 2,
              `Expected >= 2 interactive chips on ${target.id}/${techPersona}, got ${techChipCount}`,
            );
            const techStates = new Set<string>();
            for (let i = 0; i < techChipCount; i++) {
              const chip = techChips.nth(i);
              if ((await chip.isVisible()) && (await chip.isEnabled())) {
                await chip.click();
                techStates.add(await snapshotContainerState(lab));
              }
            }
            assert.ok(
              techStates.size >= 2,
              `Expected interactive chips on ${target.id}/${techPersona} to remain responsive (>= 2 states)`,
            );
          }

          // Switch back to beginner and verify zero sticky technical jargon
          const begBtn = session.page.locator(
            "[data-testid='lad-persona-beginner']",
          );
          await begBtn.click();
          assert.equal(await begBtn.getAttribute("aria-selected"), "true");
          await pauseStagePlayerIfPlaying(session.page);
          await assertVisibleGuard(
            lab,
            `Expected lad-memory-lab visible after switching ${target.id} back to beginner`,
            5_000,
          );
          const backText = stripInlineMarkdownAndNormalize(
            (await lab.textContent()) ?? "",
          );
          const backLeaks = findForbiddenBeginnerJargon(backText);
          if (backLeaks.length > 0) {
            failures.push(
              `${target.id}/beginner return state leaked sticky technical jargon: ${backLeaks.join(", ")}`,
            );
          }
        }

        session.assertZeroErrors("T3-06");
        assert.equal(
          failures.length,
          0,
          `Beginner jargon leaks detected in memory-lab:\n- ${failures.join("\n- ")}`,
        );
      });
    },
  },
  {
    id: "T3-07",
    tier: 3,
    features: ["F06", "F07"],
    title:
      "Live shipped concept using a new illustrated SVG world renders AnalogyFrame and stepBadge alongside interactive SVG controls with zero overlap",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const found = findAnyShippedAnalogyWorld(catalog, (step, entry, persona) => {
        const analogy = entry.variants[persona]?.analogy;
        return Boolean(
          analogy?.world?.trim() &&
            analogy?.setting?.trim() &&
            step.stepBadge?.trim(),
        );
      });

      if (!found) {
        const anyWorld = findAnyShippedAnalogyWorld(catalog);
        assert.ok(
          found,
          anyWorld
            ? `Shipped SVG world "${anyWorld.template}" (${anyWorld.match.entry.id}/${anyWorld.match.persona}) lacks AnalogyFrame + stepBadge`
            : `0 of ${catalog.length} shipped concepts instantiate any of the 6 new illustrated SVG worlds (${ANALOGY_WORLD_TEMPLATES.join(", ")}) with AnalogyFrame + stepBadge`,
        );
      }

      const { template, match } = found;
      const worldTestId = TEMPLATE_TEST_IDS[template];
      const expectedAnalogy = match.entry.variants[match.persona]!.analogy!;
      const expectedBadge = match.step.stepBadge!;

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: match.entry.id,
          persona: match.persona,
        });
        await stepStagePlayerToIndex(session.page, match.stepIndex);

        const frame = session.page
          .locator("[data-testid='lad-analogy-frame']")
          .first();
        const badge = session.page
          .locator("[data-testid='lad-step-badge']")
          .first();
        const worldRoot = session.page
          .locator(`[data-testid='${worldTestId}']`)
          .first();

        await assertVisibleGuard(
          frame,
          `Expected lad-analogy-frame visible on ${match.entry.id}/${match.persona}`,
          5_000,
        );
        await assertVisibleGuard(
          badge,
          `Expected lad-step-badge visible on ${match.entry.id}/${match.persona} step ${match.stepIndex}`,
          5_000,
        );
        await assertVisibleGuard(
          worldRoot,
          `Expected ${worldTestId} visible on ${match.entry.id}/${match.persona} step ${match.stepIndex}`,
          5_000,
        );

        const frameText = stripInlineMarkdownAndNormalize(
          (await frame.textContent()) ?? "",
        );
        assert.ok(
          frameText
            .toLowerCase()
            .includes(
              stripInlineMarkdownAndNormalize(
                expectedAnalogy.world,
              ).toLowerCase(),
            ),
          `AnalogyFrame missing world "${expectedAnalogy.world}"`,
        );
        assert.ok(
          frameText
            .toLowerCase()
            .includes(
              stripInlineMarkdownAndNormalize(
                expectedAnalogy.setting,
              ).toLowerCase(),
            ),
          `AnalogyFrame missing setting "${expectedAnalogy.setting}"`,
        );
        assert.equal(
          await frame.locator("img").count(),
          0,
          "AnalogyFrame must use inline SVG only (0 <img>)",
        );

        const badgeText = stripInlineMarkdownAndNormalize(
          (await badge.textContent()) ?? "",
        );
        assert.equal(
          badgeText.toLowerCase(),
          stripInlineMarkdownAndNormalize(expectedBadge).toLowerCase(),
          `stepBadge text mismatch: got "${badgeText}", expected "${expectedBadge}"`,
        );

        assert.ok(
          (await worldRoot.locator("svg").count()) >= 1,
          `Expected >= 1 inline <svg> inside ${worldTestId}`,
        );
        const svgBox = await worldRoot.locator("svg").first().boundingBox();
        assert.ok(
          svgBox && svgBox.width >= 20 && svgBox.height >= 20,
          `Expected visible >= 20x20 <svg> inside ${worldTestId}, got ${JSON.stringify(svgBox)}`,
        );
        assert.equal(
          await worldRoot.locator("img").count(),
          0,
          `Expected 0 external <img> inside ${worldTestId}`,
        );

        const assertNoOverlap = async (phase: string): Promise<void> => {
          const frameBox = await frame.boundingBox();
          const badgeBox = await badge.boundingBox();
          const worldBox = await worldRoot.boundingBox();
          assert.ok(
            frameBox && badgeBox && worldBox,
            `[${phase}] Missing boundingBox among frame/badge/worldRoot`,
          );
          assert.equal(
            boxesOverlap(frameBox, worldBox, 2),
            false,
            `[${phase}] AnalogyFrame overlaps SVG world ${worldTestId}`,
          );
          assert.equal(
            boxesOverlap(badgeBox, worldBox, 2),
            false,
            `[${phase}] stepBadge overlaps SVG world ${worldTestId}`,
          );
          assert.equal(
            boxesOverlap(frameBox, badgeBox, 2),
            false,
            `[${phase}] AnalogyFrame overlaps stepBadge`,
          );
        };

        await assertNoOverlap("initial");

        const controls = worldRoot.locator("button, [role='button']");
        const controlCount = await controls.count();
        assert.ok(
          controlCount >= 1,
          `Expected >= 1 interactive control inside ${worldTestId}`,
        );
        const states = new Set<string>();
        states.add(await snapshotContainerState(worldRoot));
        let clicked = 0;
        for (let i = 0; i < controlCount && clicked < 5; i++) {
          const btn = controls.nth(i);
          if ((await btn.isVisible()) && (await btn.isEnabled())) {
            await btn.click();
            clicked += 1;
            states.add(await snapshotContainerState(worldRoot));
          }
        }
        assert.ok(
          clicked >= 1 && states.size >= 2,
          `Expected interactive controls inside ${worldTestId} to change DOM state (clicked=${clicked}, states=${states.size})`,
        );

        await assertNoOverlap("post-interaction");
        session.assertZeroErrors("T3-07");
      });
    },
  },
  {
    id: "T3-08",
    tier: 3,
    features: ["F07", "F10"],
    title:
      "Interacting with a shipped illustrated SVG world auto-pauses StagePlayer and same-template stepping preserves DOM identity",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");

      let sameWorldPair: {
        template: AnalogyWorldTemplateId;
        entry: StudioCatalogEntry;
        persona: PersonaId;
        stepIndex: number;
      } | null = null;

      for (const entry of catalog) {
        for (const persona of PERSONA_IDS) {
          const steps = entry.variants[persona]?.steps ?? [];
          for (let i = 0; i + 1 < steps.length; i++) {
            const tpl = steps[i]?.visual?.template;
            if (
              tpl &&
              steps[i + 1]?.visual?.template === tpl &&
              (ANALOGY_WORLD_TEMPLATES as readonly string[]).includes(tpl)
            ) {
              sameWorldPair = {
                template: tpl as AnalogyWorldTemplateId,
                entry,
                persona,
                stepIndex: i,
              };
              break;
            }
          }
          if (sameWorldPair) break;
        }
        if (sameWorldPair) break;
      }

      const singleWorld = sameWorldPair
        ? null
        : findAnyShippedAnalogyWorld(catalog);

      assert.ok(
        sameWorldPair || singleWorld,
        `0 of ${catalog.length} shipped concepts instantiate any of the 6 new illustrated SVG worlds (${ANALOGY_WORLD_TEMPLATES.join(", ")})`,
      );

      const template = sameWorldPair
        ? sameWorldPair.template
        : singleWorld!.template;
      const entry = sameWorldPair
        ? sameWorldPair.entry
        : singleWorld!.match.entry;
      const persona = sameWorldPair
        ? sameWorldPair.persona
        : singleWorld!.match.persona;
      const stepIndex = sameWorldPair
        ? sameWorldPair.stepIndex
        : singleWorld!.match.stepIndex;
      const worldTestId = TEMPLATE_TEST_IDS[template];

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: entry.id,
          persona,
        });
        await stepStagePlayerToIndex(session.page, stepIndex);

        const worldRoot = session.page
          .locator(`[data-testid='${worldTestId}']`)
          .first();
        await assertVisibleGuard(
          worldRoot,
          `Expected ${worldTestId} visible on ${entry.id}/${persona} step ${stepIndex}`,
          5_000,
        );

        // Part 1: Auto-pause on clicking SVG world interactive control
        await ensureStagePlayerPlaying(session.page);
        const playPause = session.page
          .locator("[data-testid='lad-stage-player'] [data-testid='lad-play-pause']")
          .first();
        const counter = session.page
          .locator("[data-testid='lad-stage-player'] .lad-step-counter")
          .first();
        const counterBefore = (await counter.innerText()).trim();

        const controls = worldRoot.locator("button, [role='button']");
        const controlCount = await controls.count();
        let clicked = false;
        for (let i = 0; i < controlCount; i++) {
          const btn = controls.nth(i);
          if ((await btn.isVisible()) && (await btn.isEnabled())) {
            await btn.click();
            clicked = true;
            break;
          }
        }
        assert.ok(
          clicked,
          `No visible enabled interactive button found inside ${worldTestId} on ${entry.id}/${persona}`,
        );

        const playTextAfter = (await playPause.innerText()).trim();
        const playAriaAfter = (await playPause.getAttribute("aria-label")) ?? "";
        assert.ok(
          playTextAfter === "Play" || /play/i.test(playAriaAfter),
          `Clicking control in ${worldTestId} did not auto-pause StagePlayer (button="${playTextAfter}", aria="${playAriaAfter}")`,
        );
        await session.page.waitForTimeout(3_200);
        assert.equal(
          (await counter.innerText()).trim(),
          counterBefore,
          `StagePlayer auto-advanced after auto-pausing on ${worldTestId} interaction`,
        );

        // Part 2: Same-template DOM identity preservation across consecutive steps
        let stepIdxForIdentity = stepIndex;
        if (!sameWorldPair) {
          // Real shipped SVG world exists, only in mixed-template scenes: clone real entry duplicating its world step
          const cloned = JSON.parse(JSON.stringify(entry.raw)) as Record<
            string,
            unknown
          >;
          const variants = cloned.variants as Record<
            string,
            { steps: StudioStepSpec[] }
          >;
          const targetSteps = variants[persona]!.steps;
          const dupStep: StudioStepSpec = {
            ...JSON.parse(JSON.stringify(targetSteps[stepIndex]!)),
            id: `${targetSteps[stepIndex]!.id}_next`,
            caption: `${targetSteps[stepIndex]!.caption} (next step)`,
          };
          targetSteps.splice(stepIndex + 1, 0, dupStep);
          const status = await applyStudioJson(
            session.page,
            JSON.stringify(cloned, null, 2),
          );
          assert.ok(
            status.includes("Valid Scene Schema"),
            `Cloning shipped SVG world entry for consecutive-step identity check failed validation: ${status}`,
          );
          await stepStagePlayerToIndex(session.page, stepIdxForIdentity);
        }

        const beforeHandle = await session.page
          .locator(`[data-testid='lad-stage-player'] [data-testid='${worldTestId}']`)
          .first()
          .elementHandle();
        assert.ok(
          beforeHandle,
          `Could not acquire ElementHandle for ${worldTestId} before stepping`,
        );
        try {
          await session.page
            .locator("[data-testid='lad-stage-player'] [data-testid='lad-next-step']")
            .first()
            .click();
          await session.page.waitForFunction(
            (expectedPrefix: string) => {
              const el = document.querySelector(
                "[data-testid='lad-stage-player'] .lad-step-counter",
              );
              return (el?.textContent ?? "").trim().startsWith(expectedPrefix);
            },
            `Step ${stepIdxForIdentity + 2}/`,
            { timeout: 5_000 },
          );
          const preserved = await beforeHandle.evaluate(
            (beforeEl, testId) => {
              const afterEl = document.querySelector(
                `[data-testid='lad-stage-player'] [data-testid='${testId}']`,
              );
              return beforeEl.isConnected && Object.is(beforeEl, afterEl);
            },
            worldTestId,
          );
          assert.equal(
            preserved,
            true,
            `Stepping between consecutive ${template} steps remounted [data-testid='${worldTestId}'] instead of preserving DOM identity`,
          );
        } finally {
          await beforeHandle.dispose();
        }

        session.assertZeroErrors("T3-08");
      });
    },
  },
  {
    id: "T3-09",
    tier: 3,
    features: ["F08", "F10"],
    title:
      "shape-sorter, dependent-dial, and domino-chain auto-pause StagePlayer and stay interactive with 0 SMIL under prefers-reduced-motion: reduce",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const sorterMatch = findShippedTemplateStep(catalog, "shape-sorter", {
        preferredIds: ["tpil4-dtt-every-expr-has-type"],
        persona: "beginner",
      });
      const dialMatch = findShippedTemplateStep(catalog, "dependent-dial", {
        preferredIds: ["tpil4-dense-dependent-arrow"],
        persona: "beginner",
      });
      const dominoMatch = findShippedTemplateStep(catalog, "domino-chain", {
        preferredIds: ["tpil4-induction-domino-chain"],
        persona: "beginner",
      });
      assert.ok(sorterMatch, "No shipped shape-sorter step found");
      assert.ok(dialMatch, "No shipped dependent-dial step found");
      assert.ok(dominoMatch, "No shipped domino-chain step found");

      // Part A: Auto-pause across all 3 templates under standard motion
      await ctx.withPage({ site: "hub" }, async (session) => {
        // 1. shape-sorter
        await openStudio(session.page, session.baseUrl, {
          id: sorterMatch.entry.id,
          persona: sorterMatch.persona,
        });
        await stepStagePlayerToIndex(session.page, sorterMatch.stepIndex);
        await ensureStagePlayerPlaying(session.page);
        await session.page
          .locator("[data-testid='lad-shape-sorter'] .lad-peg-btn", {
            hasText: /\btrue\b/i,
          })
          .first()
          .click();
        await assertVisibleGuard(
          session.page.locator(
            "[data-testid='lad-shape-sorter'] .lad-sorter-reaction.is-bonk",
          ),
          "Expected .is-bonk on shape-sorter mismatch peg",
          3_000,
        );
        assert.equal(
          (
            await session.page
              .locator("[data-testid='lad-play-pause']")
              .first()
              .innerText()
          ).trim(),
          "Play",
          "shape-sorter interaction did not auto-pause StagePlayer",
        );

        // 2. dependent-dial
        await openStudio(session.page, session.baseUrl, {
          id: dialMatch.entry.id,
          persona: dialMatch.persona,
        });
        await stepStagePlayerToIndex(session.page, dialMatch.stepIndex);
        await ensureStagePlayerPlaying(session.page);
        await session.page
          .locator("[data-testid='lad-dependent-dial'] .lad-dial-pill", {
            hasText: /false/i,
          })
          .first()
          .click();
        const dialType = stripInlineMarkdownAndNormalize(
          (await session.page
            .locator("[data-testid='lad-dependent-dial'] .lad-dial-type-val")
            .first()
            .textContent()) ?? "",
        );
        assert.ok(
          /String/i.test(dialType),
          `Expected dependent-dial false -> String, got "${dialType}"`,
        );
        assert.equal(
          (
            await session.page
              .locator("[data-testid='lad-play-pause']")
              .first()
              .innerText()
          ).trim(),
          "Play",
          "dependent-dial interaction did not auto-pause StagePlayer",
        );

        // 3. domino-chain
        await openStudio(session.page, session.baseUrl, {
          id: dominoMatch.entry.id,
          persona: dominoMatch.persona,
        });
        await stepStagePlayerToIndex(session.page, dominoMatch.stepIndex);
        await ensureStagePlayerPlaying(session.page);
        const dominoStatus = session.page
          .locator(
            "[data-testid='lad-domino-chain'] .lad-domino-footer .lad-domino-status",
          )
          .first();
        const beforeStatus = stripInlineMarkdownAndNormalize(
          (await dominoStatus.textContent()) ?? "",
        );
        await session.page
          .locator("[data-testid='lad-domino-chain'] .lad-domino-btns button", {
            hasText: /Break Step/i,
          })
          .first()
          .click();
        const afterStatus = stripInlineMarkdownAndNormalize(
          (await dominoStatus.textContent()) ?? "",
        );
        assert.notEqual(
          afterStatus,
          beforeStatus,
          "domino-chain Break Step did not change status text",
        );
        assert.equal(
          (
            await session.page
              .locator("[data-testid='lad-play-pause']")
              .first()
              .innerText()
          ).trim(),
          "Play",
          "domino-chain interaction did not auto-pause StagePlayer",
        );

        session.assertZeroErrors("T3-09:autopause");
      });

      // Part B: prefers-reduced-motion: reduce suppresses SMIL while keeping all 3 toys functional
      await ctx.withPage(
        { site: "hub", reducedMotion: "reduce" },
        async (session) => {
          const assertZeroSmil = async (label: string): Promise<void> => {
            const smilCount = await session.page
              .locator(
                "[data-testid='lad-stage-player'] svg animate, [data-testid='lad-stage-player'] svg animateMotion, [data-testid='lad-stage-player'] svg animateTransform",
              )
              .count();
            assert.equal(
              smilCount,
              0,
              `[${label}] Expected 0 SMIL <animate*> under prefers-reduced-motion: reduce, found ${smilCount}`,
            );
          };

          // 1. shape-sorter under reduced motion
          await openStudio(session.page, session.baseUrl, {
            id: sorterMatch.entry.id,
            persona: sorterMatch.persona,
          });
          await stepStagePlayerToIndex(session.page, sorterMatch.stepIndex);
          await assertZeroSmil("shape-sorter:before");
          await session.page
            .locator("[data-testid='lad-shape-sorter'] .lad-peg-btn", {
              hasText: /\btrue\b/i,
            })
            .first()
            .click();
          await assertVisibleGuard(
            session.page.locator(
              "[data-testid='lad-shape-sorter'] .lad-sorter-reaction.is-bonk",
            ),
            "shape-sorter failed .is-bonk under reduced motion",
            3_000,
          );
          await session.page
            .locator("[data-testid='lad-shape-sorter'] .lad-peg-btn", {
              hasText: /10\s*\^\s*50|42/,
            })
            .first()
            .click();
          await assertVisibleGuard(
            session.page.locator(
              "[data-testid='lad-shape-sorter'] .lad-sorter-reaction.is-fit",
            ),
            "shape-sorter failed .is-fit under reduced motion",
            3_000,
          );
          await assertZeroSmil("shape-sorter:after");

          // 2. dependent-dial under reduced motion
          await openStudio(session.page, session.baseUrl, {
            id: dialMatch.entry.id,
            persona: dialMatch.persona,
          });
          await stepStagePlayerToIndex(session.page, dialMatch.stepIndex);
          await assertZeroSmil("dependent-dial:before");
          await session.page
            .locator("[data-testid='lad-dependent-dial'] .lad-dial-pill", {
              hasText: /false/i,
            })
            .first()
            .click();
          const dialType = stripInlineMarkdownAndNormalize(
            (await session.page
              .locator("[data-testid='lad-dependent-dial'] .lad-dial-type-val")
              .first()
              .textContent()) ?? "",
          );
          assert.ok(
            /String/i.test(dialType),
            `dependent-dial failed false -> String under reduced motion (got "${dialType}")`,
          );
          await assertZeroSmil("dependent-dial:after");

          // 3. domino-chain under reduced motion
          await openStudio(session.page, session.baseUrl, {
            id: dominoMatch.entry.id,
            persona: dominoMatch.persona,
          });
          await stepStagePlayerToIndex(session.page, dominoMatch.stepIndex);
          await assertZeroSmil("domino-chain:before");
          const dominoStatus = session.page
            .locator(
              "[data-testid='lad-domino-chain'] .lad-domino-footer .lad-domino-status",
            )
            .first();
          await session.page
            .locator("[data-testid='lad-domino-chain'] .lad-domino-btns button", {
              hasText: /Break Base/i,
            })
            .first()
            .click();
          const breakBaseText = stripInlineMarkdownAndNormalize(
            (await dominoStatus.textContent()) ?? "",
          );
          await session.page
            .locator("[data-testid='lad-domino-chain'] .lad-domino-btns button", {
              hasText: /Push/i,
            })
            .first()
            .click();
          const pushText = stripInlineMarkdownAndNormalize(
            (await dominoStatus.textContent()) ?? "",
          );
          assert.notEqual(
            pushText,
            breakBaseText,
            "domino-chain Break Base vs Push produced identical status under reduced motion",
          );
          await assertZeroSmil("domino-chain:after");

          session.assertZeroErrors("T3-09:reduced-motion");
        },
      );
    },
  },
  {
    id: "T3-10",
    tier: 3,
    features: ["F09", "F11"],
    title:
      "StudioView template filter accurately filters monad-railway, universe-tower, and function-pipe and Compare-4 renders all 4 personas",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const targetTemplates = [
        "monad-railway",
        "universe-tower",
        "function-pipe",
      ] as const;

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl);
        const bothBooksBtn = session.page
          .locator("button", { hasText: /^Both Books/ })
          .first();
        if (
          (await bothBooksBtn.count()) > 0 &&
          (await bothBooksBtn.isVisible())
        ) {
          await bothBooksBtn.click();
        }

        const items = session.page.locator("button.studio-item");
        const initialCount = await items.count();
        assert.equal(
          initialCount,
          catalog.length,
          `Studio initial count (${initialCount}) did not match catalog length (${catalog.length})`,
        );

        const templateFilter = getStudioTemplateFilter(session.page);
        await assertVisibleGuard(
          templateFilter,
          "Expected Studio template filter dropdown to be visible",
          3_000,
        );

        const compareBtn = session.page.locator(
          "[data-testid='studio-compare-btn']",
        );
        const compareGrid = session.page.locator(
          "[data-testid='studio-compare-grid']",
        );

        for (const tpl of targetTemplates) {
          const expectedEntries = catalog.filter((entry) =>
            PERSONA_IDS.some((p) =>
              (entry.variants[p]?.steps ?? []).some(
                (s) => s.visual?.template === tpl,
              ),
            ),
          );
          assert.ok(
            expectedEntries.length >= 1,
            `Expected >= 1 catalog entry using template "${tpl}"`,
          );

          await templateFilter.selectOption(tpl);
          const filteredCount = await items.count();
          assert.equal(
            filteredCount,
            expectedEntries.length,
            `Studio filter "${tpl}" rendered ${filteredCount} items, expected exact catalog match ${expectedEntries.length}`,
          );
          assert.ok(
            filteredCount < initialCount,
            `Studio filter "${tpl}" did not narrow list (${filteredCount} vs ${initialCount})`,
          );

          await items.first().click();
          await compareBtn.click();
          await assertVisibleGuard(
            compareGrid,
            `Expected studio-compare-grid visible for filtered template "${tpl}"`,
            5_000,
          );

          const cards = compareGrid.locator("[data-testid='lad-stage-player']");
          assert.equal(
            await cards.count(),
            4,
            `Expected 4 persona StagePlayer cards in Compare-4 for "${tpl}"`,
          );

          const tplTestId = TEMPLATE_TEST_IDS[tpl];
          let templateVisibleInAnyCard = false;

          for (let cardIdx = 0; cardIdx < 4; cardIdx++) {
            const card = cards.nth(cardIdx);
            const box = await card.boundingBox();
            assert.ok(
              box && box.width > 100 && box.height > 100,
              `Compare-4 card #${cardIdx} for "${tpl}" has invalid box=${JSON.stringify(box)}`,
            );
            const title = (
              await card.locator(".lad-stage-title").first().innerText()
            ).trim();
            assert.ok(
              title.length > 0,
              `Compare-4 card #${cardIdx} for "${tpl}" has empty .lad-stage-title`,
            );

            // Pause card and step through .lad-step-dot indices to find the filtered template
            await pauseStagePlayerIfPlaying(session.page, card);
            const tplLoc = card.locator(`[data-testid='${tplTestId}']`).first();
            if ((await tplLoc.count()) > 0 && (await tplLoc.isVisible())) {
              templateVisibleInAnyCard = true;
            } else if (!templateVisibleInAnyCard) {
              const dots = card.locator(".lad-step-dot");
              const dotCount = await dots.count();
              for (let stepIdx = 0; stepIdx < dotCount; stepIdx++) {
                await dots.nth(stepIdx).click();
                if ((await tplLoc.count()) > 0 && (await tplLoc.isVisible())) {
                  templateVisibleInAnyCard = true;
                  break;
                }
              }
            }
          }

          assert.equal(
            templateVisibleInAnyCard,
            true,
            `Filtered template "${tpl}" ([data-testid='${tplTestId}']) did not render visibly on any step of any Compare-4 persona card`,
          );

          // Toggle Compare-4 off before next template
          await compareBtn.click();
        }

        await templateFilter.selectOption("all");
        assert.equal(
          await items.count(),
          initialCount,
          "Resetting Studio template filter to 'all' did not restore full concept list",
        );
        session.assertZeroErrors("T3-10");
      });
    },
  },
  {
    id: "T3-11",
    tier: 3,
    features: ["F11", "F04"],
    title:
      "Full-Book Search jumps directly into newly covered FPIL chapters (7.3 Typed Queries & 4.3 Arithmetic in Monads) and resolves post-KaTeX beacons",
    async run(ctx) {
      const targets: ReadonlyArray<{
        query: string;
        hitPattern: RegExp;
        expectedPagePath: string;
        expectKatex: boolean;
      }> = [
        {
          query: "Typed Queries",
          hitPattern: /Typed Queries/i,
          expectedPagePath:
            "Programming-with-Dependent-Types/Worked-Example___-Typed-Queries/",
          expectKatex: false,
        },
        {
          query: "Arithmetic in Monads",
          hitPattern: /Arithmetic in Monads/i,
          expectedPagePath: "Monads/Example___-Arithmetic-in-Monads/",
          expectKatex: true,
        },
      ];

      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=fpil&page=Getting-to-Know-Lean%2FEvaluating-Expressions%2F&noautoboot=1",
        );
        await waitForVersoProseReady(session.page);

        const searchInput = session.page.locator(
          "[data-testid='book-search-input']",
        );
        const searchResults = session.page.locator(
          "[data-testid='book-search-results']",
        );
        const failures: string[] = [];

        for (const target of targets) {
          await searchInput.fill(target.query);
          await assertVisibleGuard(
            searchResults,
            `Expected book-search-results visible for query "${target.query}"`,
            5_000,
          );
          const hit = searchResults
            .locator(".toc-search-hit", { hasText: target.hitPattern })
            .first();
          await assertVisibleGuard(
            hit,
            `Expected search hit matching ${target.hitPattern} for query "${target.query}"`,
            5_000,
          );
          await hit.click();

          await session.page.waitForFunction(
            (expectedPath: string) =>
              new URL(window.location.href).searchParams.get("page") ===
              expectedPath,
            target.expectedPagePath,
            { timeout: 10_000 },
          );

          const beaconCount = await waitForBeaconsSettled(session.page, 3_000);
          if (target.expectKatex) {
            const katexCount = await session.page
              .locator("div.verso-prose .katex")
              .count();
            assert.ok(
              katexCount >= 1,
              `Expected >= 1 KaTeX element on ${target.expectedPagePath}, got ${katexCount}`,
            );
          }

          if (beaconCount < 1) {
            failures.push(
              `Expected >= 1 post-KaTeX beacon after searching "${target.query}" -> ${target.expectedPagePath}, got ${beaconCount}`,
            );
            continue;
          }

          await assertParagraphOnlyUniqueBeacons(
            session.page,
            `T3-11:${target.expectedPagePath}`,
          );
          await session.page
            .locator("[data-testid^='lad-beacon-']")
            .first()
            .click();
          await assertVisibleGuard(
            session.page.locator("[data-testid='lad-stage-player']").first(),
            `Expected StagePlayer visible after clicking beacon on ${target.expectedPagePath}`,
            5_000,
          );
        }

        session.assertZeroErrors("T3-11");
        assert.equal(
          failures.length,
          0,
          `Newly covered FPIL chapter beacon shortfalls after Full-Book Search:\n- ${failures.join("\n- ")}`,
        );
      });
    },
  },
  {
    id: "T3-12",
    tier: 3,
    features: ["F11", "F01"],
    title:
      "Stepping Prev/Next pager across 3 consecutive chapters preserves verbatim prose and cleans up prior beacons & QED buttons with zero leaks",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto("/?book=tpil4&page=Introduction%2F&noautoboot=1");

        const verifyChapter = async (
          expectedPagePath: string,
          slug: string,
          forbiddenPrevIds: readonly string[],
        ): Promise<string[]> => {
          await session.page.waitForFunction(
            (targetPath: string) =>
              new URL(window.location.href).searchParams.get("page") ===
              targetPath,
            expectedPagePath,
            { timeout: 10_000 },
          );
          const beaconCount = await waitForBeaconsSettled(session.page, 15_000);
          assert.ok(
            beaconCount >= 1,
            `Expected >= 1 beacon on ${expectedPagePath}, got ${beaconCount}`,
          );

          const domCheck = await session.page.evaluate(() => {
            const beaconIds = Array.from(
              document.querySelectorAll("[data-testid^='lad-beacon-']"),
            ).map((el) => el.getAttribute("data-testid") ?? "");
            const qedBtns = Array.from(
              document.querySelectorAll(".lad-prose-qed-btn"),
            );
            const orphanedQedBtns = qedBtns.filter(
              (el) => !el.closest("div.verso-prose"),
            ).length;
            return { beaconIds, orphanedQedBtns };
          });

          assert.equal(
            new Set(domCheck.beaconIds).size,
            domCheck.beaconIds.length,
            `Duplicate beacon data-testids found on ${expectedPagePath}: ${domCheck.beaconIds.join(", ")}`,
          );
          const leaked = domCheck.beaconIds.filter((id) =>
            forbiddenPrevIds.includes(id),
          );
          assert.equal(
            leaked.length,
            0,
            `Stale beacon(s) leaked onto ${expectedPagePath}: ${leaked.join(", ")}`,
          );
          assert.equal(
            domCheck.orphanedQedBtns,
            0,
            `Found ${domCheck.orphanedQedBtns} orphaned .lad-prose-qed-btn outside div.verso-prose on ${expectedPagePath}`,
          );

          await assertVerbatimProseMatches(
            session.page,
            ctx.repoRoot,
            "tpil4",
            slug,
            `T3-12:${slug}`,
          );
          return domCheck.beaconIds;
        };

        const introIds = await verifyChapter("Introduction/", "introduction", []);

        await session.page.locator("[data-testid='pager-next']").click();
        const dttIds = await verifyChapter(
          "Dependent-Type-Theory/",
          "dependent-type-theory",
          introIds,
        );

        await session.page.locator("[data-testid='pager-next']").click();
        const propIds = await verifyChapter(
          "Propositions-and-Proofs/",
          "propositions-and-proofs",
          [...introIds, ...dttIds],
        );

        await session.page.locator("[data-testid='pager-prev']").click();
        const dttIdsBack = await verifyChapter(
          "Dependent-Type-Theory/",
          "dependent-type-theory",
          propIds,
        );

        assert.deepEqual(
          [...dttIdsBack].sort(),
          [...dttIds].sort(),
          "Roundtrip pager-prev to Dependent-Type-Theory/ changed beacon set",
        );
        session.assertZeroErrors("T3-12");
      });
    },
  },
  {
    id: "T3-13",
    tier: 3,
    features: ["F12", "F02"],
    title:
      "Standalone dist-tpil4 and dist-fpil both maintain default-on init-only QED64, 2-tab decluttered UI, and crossOriginIsolated === true",
    async run(ctx) {
      const targets: ReadonlyArray<{
        site: "tpil4" | "fpil";
        expectedSister: string;
      }> = [
        { site: "tpil4", expectedSister: DEDICATED_SITE_URLS.fpil },
        { site: "fpil", expectedSister: DEDICATED_SITE_URLS.tpil4 },
      ];

      for (const target of targets) {
        await ctx.withPage({ site: target.site }, async (session) => {
          await session.goto("/");
          await waitForVersoProseReady(session.page);

          const isolated = await session.page.evaluate(
            () => window.crossOriginIsolated,
          );
          assert.equal(
            isolated,
            true,
            `Expected window.crossOriginIsolated === true on standalone ${target.site}`,
          );

          assert.equal(
            await session.page.locator("[data-testid='switch-book-tpil4']").count(),
            0,
            `Expected switch-book-tpil4 hidden on standalone ${target.site}`,
          );
          assert.equal(
            await session.page.locator("[data-testid='switch-book-fpil']").count(),
            0,
            `Expected switch-book-fpil hidden on standalone ${target.site}`,
          );

          const sisterLink = session.page.locator(
            "[data-testid='sister-book-link']",
          );
          await assertVisibleGuard(
            sisterLink,
            `Expected sister-book-link visible on standalone ${target.site}`,
            5_000,
          );
          assert.equal(
            await sisterLink.getAttribute("href"),
            target.expectedSister,
            `Unexpected sister-book-link href on standalone ${target.site}`,
          );

          assert.equal(
            await session.page
              .locator("[data-testid='sideview-tab-qed64']")
              .getAttribute("aria-selected"),
            "true",
            `Expected QED64 tab active by default on standalone ${target.site}`,
          );
          const iframeLoc = session.page.locator("[data-testid='qed64-iframe']");
          await assertVisibleGuard(
            iframeLoc,
            `Expected default-on qed64-iframe visible on standalone ${target.site}`,
            10_000,
          );
          const src = (await iframeLoc.getAttribute("src")) ?? "";
          assert.ok(
            src.includes("snapshots=snapshots%2Finit-only"),
            `Expected standalone ${target.site} QED64 iframe to be init-only, got: ${src}`,
          );

          await assertDeclutteredTwoTabReader(
            session.page,
            `T3-13:${target.site}`,
          );
          session.assertZeroMathlibRequests(`T3-13:${target.site}`);
          session.assertZeroErrors(`T3-13:${target.site}`);
        });
      }
    },
  },
  {
    id: "T3-14",
    tier: 3,
    features: ["F12", "F11"],
    title:
      "StudioView (?view=studio) inside standalone dist-tpil4 and dist-fpil preserves sister-book-link, hides switcher, scopes book catalog, and yields zero HTTP >= 400",
    async run(ctx) {
      const targets: ReadonlyArray<{
        site: "tpil4" | "fpil";
        book: BookId;
        expectedSister: string;
      }> = [
        { site: "tpil4", book: "tpil4", expectedSister: DEDICATED_SITE_URLS.fpil },
        { site: "fpil", book: "fpil", expectedSister: DEDICATED_SITE_URLS.tpil4 },
      ];

      for (const target of targets) {
        await ctx.withPage({ site: target.site }, async (session) => {
          await openStudio(session.page, session.baseUrl);

          assert.equal(
            await session.page.locator("[data-testid='switch-book-tpil4']").count(),
            0,
            `switch-book-tpil4 leaked into standalone ${target.site} Studio`,
          );
          assert.equal(
            await session.page.locator("[data-testid='switch-book-fpil']").count(),
            0,
            `switch-book-fpil leaked into standalone ${target.site} Studio`,
          );

          const sisterLink = session.page.locator(
            "[data-testid='sister-book-link']",
          );
          await assertVisibleGuard(
            sisterLink,
            `Expected sister-book-link visible in standalone ${target.site} Studio`,
            5_000,
          );
          assert.equal(
            await sisterLink.getAttribute("href"),
            target.expectedSister,
            `Unexpected sister-book-link href in standalone ${target.site} Studio`,
          );

          const items = session.page.locator("button.studio-item");
          const itemCount = await items.count();
          assert.ok(
            itemCount >= 10,
            `Expected >= 10 Studio items in standalone ${target.site}, got ${itemCount}`,
          );

          // Verify first & last items belong strictly to target.book via JSON editor
          const jsonBtn = session.page.locator("[data-testid='studio-json-btn']");
          const editor = getStudioJsonEditor(session.page);
          if (!(await editor.isVisible())) {
            await jsonBtn.click();
            await editor.waitFor({ state: "visible", timeout: 10_000 });
          }

          for (const idx of [0, itemCount - 1]) {
            await items.nth(idx).click();
            await session.page.waitForFunction(
              (targetIdx: number) => {
                const btns = document.querySelectorAll("button.studio-item");
                return btns[targetIdx]?.getAttribute("aria-current") === "true";
              },
              idx,
              { timeout: 5_000 },
            );
            const parsed = JSON.parse(await editor.inputValue()) as {
              anchor?: { book?: string };
            };
            assert.equal(
              parsed.anchor?.book,
              target.book,
              `Standalone ${target.site} Studio item #${idx} leaked book="${parsed.anchor?.book}"`,
            );
          }

          // Exercise Compare-4
          const compareBtn = session.page.locator(
            "[data-testid='studio-compare-btn']",
          );
          await compareBtn.click();
          const compareGrid = session.page.locator(
            "[data-testid='studio-compare-grid']",
          );
          await assertVisibleGuard(
            compareGrid,
            `Expected Compare-4 grid visible in standalone ${target.site} Studio`,
            5_000,
          );
          assert.equal(
            await compareGrid.locator("[data-testid='lad-stage-player']").count(),
            4,
            `Expected 4 persona cards in standalone ${target.site} Compare-4`,
          );
          await compareBtn.click();

          // Exercise search & template filter cleanly
          const searchInput = getStudioSearchInput(session.page);
          await assertVisibleGuard(
            searchInput,
            `Expected Studio search input visible in standalone ${target.site}`,
            3_000,
          );
          await searchInput.fill("type");
          assert.ok(
            (await items.count()) >= 1,
            `Expected >= 1 search hit for 'type' in standalone ${target.site} Studio`,
          );
          await searchInput.fill("");

          const tplFilter = getStudioTemplateFilter(session.page);
          await assertVisibleGuard(
            tplFilter,
            `Expected Studio template filter visible in standalone ${target.site}`,
            3_000,
          );
          await tplFilter.selectOption("all");
          assert.equal(
            await items.count(),
            itemCount,
            `Expected full Studio list restored in standalone ${target.site}`,
          );

          session.assertZeroErrors(`T3-14:${target.site}`);
        });
      }
    },
  },
  {
    id: "T3-15",
    tier: 3,
    features: ["F13", "F07"],
    title:
      "Switching Dark Mode (theme-toggle) on a shipped illustrated SVG world updates CSS variables keeping SVG text/strokes legible with zero errors",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const found = findAnyShippedAnalogyWorld(catalog);
      assert.ok(
        found,
        `0 of ${catalog.length} shipped concepts use any of the 6 new illustrated SVG worlds (${ANALOGY_WORLD_TEMPLATES.join(", ")}) for dark-mode legibility check`,
      );

      const { template, match } = found;
      const worldTestId = TEMPLATE_TEST_IDS[template];

      await ctx.withPage({ site: "hub", colorScheme: "light" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: match.entry.id,
          persona: match.persona,
        });
        await stepStagePlayerToIndex(session.page, match.stepIndex);

        const worldRoot = session.page
          .locator(`[data-testid='${worldTestId}']`)
          .first();
        await assertVisibleGuard(
          worldRoot,
          `Expected ${worldTestId} visible before theme toggle`,
          5_000,
        );

        const themeToggle = session.page.locator("[data-testid='theme-toggle']");
        await assertVisibleGuard(
          themeToggle,
          "Expected theme-toggle button visible",
          3_000,
        );

        // Ensure deterministic light -> dark transition
        const initialTheme = await session.page.evaluate(
          () => document.documentElement.dataset.theme ?? "light",
        );
        if (initialTheme === "dark") {
          await themeToggle.click();
        }

        const captureTelemetry = async () =>
          await session.page.evaluate((testId: string) => {
            const scope =
              document.querySelector(".lad-scope") ??
              document.documentElement;
            const scopeStyle = getComputedStyle(scope);
            const player = document.querySelector(
              "[data-testid='lad-stage-player']",
            );
            const playerStyle = player ? getComputedStyle(player) : scopeStyle;
            const root = document.querySelector(`[data-testid='${testId}']`);
            const svg = root?.querySelector("svg");
            const svgStyles = svg
              ? Array.from(svg.querySelectorAll("text, path, rect, circle, line")).map(
                  (node) => {
                    const cs = getComputedStyle(node);
                    return {
                      tag: node.tagName.toLowerCase(),
                      fill: cs.fill,
                      stroke: cs.stroke,
                      opacity: cs.opacity,
                      visible:
                        node.getBoundingClientRect().width > 0 ||
                        node.getBoundingClientRect().height > 0,
                    };
                  },
                )
              : [];
            return {
              theme: document.documentElement.dataset.theme ?? "",
              ladBg: scopeStyle.getPropertyValue("--lad-bg").trim(),
              ladSurface: scopeStyle.getPropertyValue("--lad-surface").trim(),
              ladInk: scopeStyle.getPropertyValue("--lad-ink").trim(),
              stageBg: playerStyle.backgroundColor,
              stageColor: playerStyle.color,
              svgStyles,
            };
          }, worldTestId);

        const light = await captureTelemetry();
        await themeToggle.click();

        const dark = await captureTelemetry();
        assert.equal(
          dark.theme,
          "dark",
          `Expected document.documentElement.dataset.theme === "dark", got "${dark.theme}"`,
        );
        assert.equal(
          await session.page.evaluate(() =>
            window.localStorage.getItem("lad-theme"),
          ),
          "dark",
          "Expected localStorage['lad-theme'] === 'dark'",
        );
        assert.notEqual(
          dark.ladBg,
          light.ladBg,
          "--lad-bg CSS variable did not update in dark mode",
        );
        assert.notEqual(
          dark.ladSurface,
          light.ladSurface,
          "--lad-surface CSS variable did not update in dark mode",
        );
        assert.notEqual(
          dark.ladInk,
          light.ladInk,
          "--lad-ink CSS variable did not update in dark mode",
        );

        const darkBgRgb = parseRgb(dark.stageBg);
        const darkInkRgb = parseRgb(dark.stageColor);
        assert.ok(
          darkBgRgb && darkInkRgb,
          `Could not parse dark stage colors bg="${dark.stageBg}", ink="${dark.stageColor}"`,
        );
        assert.ok(
          relativeLuminance(darkBgRgb) < 0.15,
          `Dark stage background too bright (luminance=${relativeLuminance(darkBgRgb).toFixed(3)})`,
        );
        assert.ok(
          relativeLuminance(darkInkRgb) > 0.65,
          `Dark stage ink too dim (luminance=${relativeLuminance(darkInkRgb).toFixed(3)})`,
        );
        assert.ok(
          contrastRatio(darkBgRgb, darkInkRgb) >= 4.5,
          `Dark stage WCAG contrast ratio ${contrastRatio(darkBgRgb, darkInkRgb).toFixed(2)} < 4.5`,
        );

        const svgBox = await worldRoot.locator("svg").first().boundingBox();
        assert.ok(
          svgBox && svgBox.width >= 20 && svgBox.height >= 20,
          `SVG world ${worldTestId} collapsed in dark mode: ${JSON.stringify(svgBox)}`,
        );

        const anySvgStyleChanged = dark.svgStyles.some((d, idx) => {
          const l = light.svgStyles[idx];
          return l && (d.fill !== l.fill || d.stroke !== l.stroke);
        });
        assert.equal(
          anySvgStyleChanged,
          true,
          `No SVG fill/stroke inside ${worldTestId} reacted to dark-mode CSS variable switch`,
        );

        const invisibleTexts = dark.svgStyles.filter(
          (s) =>
            s.tag === "text" &&
            s.visible &&
            (s.fill === "none" || s.opacity === "0" || s.fill === dark.stageBg),
        );
        assert.equal(
          invisibleTexts.length,
          0,
          `Found ${invisibleTexts.length} illegible/invisible SVG <text> element(s) in dark mode on ${worldTestId}`,
        );

        const controls = worldRoot.locator("button, [role='button']");
        const controlCount = await controls.count();
        const states = new Set<string>();
        states.add(await snapshotContainerState(worldRoot));
        for (let i = 0; i < controlCount && i < 5; i++) {
          const btn = controls.nth(i);
          if ((await btn.isVisible()) && (await btn.isEnabled())) {
            await btn.click();
            states.add(await snapshotContainerState(worldRoot));
          }
        }
        assert.ok(
          states.size >= 2,
          `SVG world ${worldTestId} controls failed to update state in dark mode`,
        );

        session.assertZeroErrors("T3-15");
      });
    },
  },
  {
    id: "T3-16",
    tier: 3,
    features: ["F13", "F05"],
    title:
      "Mobile 390x844 inline prose-beacon accordion switches all 4 personas distinctly with <= 4px horizontal overflow",
    async run(ctx) {
      await ctx.withPage(
        { site: "hub", viewport: MOBILE_VIEWPORT, deviceScaleFactor: 2 },
        async (session) => {
          await session.goto(
            "/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1",
          );
          const beaconCount = await waitForBeaconsSettled(session.page, 15_000);
          assert.ok(
            beaconCount >= 1,
            `Expected >= 1 beacon on mobile Dependent-Type-Theory/, got ${beaconCount}`,
          );

          const preferred = session.page.locator(
            "[data-testid='lad-beacon-tpil4-dtt-every-expr-has-type']",
          );
          const beacon =
            (await preferred.count()) > 0
              ? preferred.first()
              : session.page.locator("[data-testid^='lad-beacon-']").first();
          await beacon.click();

          const inlinePlayer = session.page
            .locator(".lad-inline-mobile-slot [data-testid='lad-stage-player']")
            .first();
          await assertVisibleGuard(
            inlinePlayer,
            "Expected .lad-inline-mobile-slot [data-testid='lad-stage-player'] visible after tapping beacon on mobile",
            10_000,
          );
          await pauseStagePlayerIfPlaying(session.page, inlinePlayer);

          const fingerprints = new Set<string>();
          for (const persona of PERSONA_IDS) {
            const pBtn = inlinePlayer.locator(
              `[data-testid='lad-persona-${persona}']`,
            );
            await pBtn.click();
            assert.equal(
              await pBtn.getAttribute("aria-selected"),
              "true",
              `Mobile inline persona ${persona} did not become aria-selected='true'`,
            );
            await pauseStagePlayerIfPlaying(session.page, inlinePlayer);

            const title = stripInlineMarkdownAndNormalize(
              (await inlinePlayer
                .locator(".lad-stage-title")
                .first()
                .textContent()) ?? "",
            );
            const caption = stripInlineMarkdownAndNormalize(
              (await inlinePlayer
                .locator("[data-testid='lad-step-caption']")
                .first()
                .textContent()) ?? "",
            );
            assert.ok(
              title.length > 0 && caption.length > 0,
              `Empty title/caption in mobile inline accordion on persona ${persona}`,
            );
            fingerprints.add(`${title} || ${caption}`);

            await assertMobileOverflowOk(session.page, `T3-16:${persona}`);
            const box = await inlinePlayer.boundingBox();
            assert.ok(
              box &&
                box.width > 0 &&
                box.width <= MOBILE_VIEWPORT.width + MOBILE_MAX_OVERFLOW_PX,
              `Mobile inline player box width (${box?.width}) exceeds viewport (${MOBILE_VIEWPORT.width} + ${MOBILE_MAX_OVERFLOW_PX}) on persona ${persona}`,
            );
          }

          assert.equal(
            fingerprints.size,
            4,
            `Expected 4 distinct persona views inside mobile inline accordion, got ${fingerprints.size}`,
          );
          assert.equal(
            await session.page.evaluate(() =>
              window.localStorage.getItem("lad-persona"),
            ),
            "prover",
            "Expected localStorage['lad-persona'] === 'prover' after cycling personas on mobile",
          );
          session.assertZeroErrors("T3-16");
        },
      );
    },
  },
  {
    id: "T3-17",
    tier: 3,
    features: ["F13", "F02"],
    title:
      "Chrome MV3 extension sidepanel runs crossOriginIsolated with init-only QED64 and preserves warm iframe across tab switches",
    async run(ctx) {
      await ctx.withExtension(async (ext) => {
        const sp = await ext.openSidepanel({ stubEmbed: true });
        const tracker = attachExtensionErrorTracker(sp);
        try {
          const isolated = await sp.evaluate(() => window.crossOriginIsolated);
          assert.equal(
            isolated,
            true,
            "Expected MV3 sidepanel.html window.crossOriginIsolated === true",
          );

          const tabQed = sp.locator("[data-testid='sp-tab-qed64']");
          const tabAnim = sp.locator("[data-testid='sp-tab-animations']");
          const iframeLoc = sp.locator("[data-testid='sp-qed64-iframe']");

          assert.equal(await tabQed.getAttribute("aria-selected"), "true");
          await assertVisibleGuard(
            iframeLoc,
            "Expected sp-qed64-iframe visible by default in MV3 sidepanel",
            10_000,
          );
          const src = (await iframeLoc.getAttribute("src")) ?? "";
          assert.ok(
            src.includes("env=init") && !/mathlib/i.test(src),
            `Expected sidepanel iframe src to be init-only without Mathlib, got: ${src}`,
          );

          const beforeHandle = await iframeLoc.elementHandle();
          assert.ok(beforeHandle, "Could not acquire sp-qed64-iframe handle");
          try {
            await tabAnim.click();
            assert.equal(await tabAnim.getAttribute("aria-selected"), "true");
            await assertVisibleGuard(
              sp.locator("[data-testid='lad-companion-stage']"),
              "Expected lad-companion-stage visible on sidepanel Animations tab",
              10_000,
            );
            const stillMounted = await beforeHandle.evaluate(
              (el) => el.isConnected,
            );
            assert.equal(
              stillMounted,
              true,
              "Sidepanel sp-qed64-iframe unmounted when switching to Animations tab",
            );

            await tabQed.click();
            assert.equal(await tabQed.getAttribute("aria-selected"), "true");
            await assertVisibleGuard(
              iframeLoc,
              "Expected sp-qed64-iframe visible upon switching back to QED64 tab",
              10_000,
            );
            const exactSameNode = await beforeHandle.evaluate((beforeEl) =>
              Object.is(
                beforeEl,
                document.querySelector("[data-testid='sp-qed64-iframe']"),
              ),
            );
            assert.equal(
              exactSameNode,
              true,
              "Sidepanel sp-qed64-iframe DOM node was recreated across tab roundtrip",
            );
          } finally {
            await beforeHandle.dispose();
          }

          tracker.assertClean("T3-17");
        } finally {
          await sp.close().catch(() => undefined);
        }
      });
    },
  },
  {
    id: "T3-18",
    tier: 3,
    features: ["F14", "F04"],
    title:
      "Full pnpm check:anchors -- --local --strict validates 100% of registered concepts (>= 191 across 12 TPIL4 + 54 FPIL pages) matching deployed Studio catalog",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");

      await ctx.withTempDir("lad-e2e-t3-18-", async (tmpDir) => {
        const jsonPath = path.join(tmpDir, "anchors.json");
        const res = await ctx.runCli(
          "pnpm",
          ["check:anchors", "--", "--local", "--strict", "--json", jsonPath],
          { timeoutMs: 300_000 },
        );

        assert.equal(
          res.timedOut,
          false,
          `pnpm check:anchors -- --local --strict timed out after ${res.durationMs}ms`,
        );
        assert.equal(
          res.exitCode,
          0,
          `pnpm check:anchors -- --local --strict exited ${res.exitCode}: ${(res.stderr || res.stdout).slice(-500)}`,
        );

        const combined = `${res.stdout}\n${res.stderr}`;
        const summaryMatch =
          /Anchor check summary \(local synced snapshots,\s*(\d+)\s+KaTeX math elements rendered\):\s*(\d+)\/(\d+)\s+matched\s+\((\d+)\s+drifted,\s*(\d+)\s+missing\)\./i.exec(
            combined,
          );
        assert.ok(
          summaryMatch,
          `Could not parse check:anchors summary line from stdout:\n${combined.slice(-600)}`,
        );

        const katexRendered = Number(summaryMatch[1]);
        const matched = Number(summaryMatch[2]);
        const total = Number(summaryMatch[3]);
        const drifted = Number(summaryMatch[4]);
        const missing = Number(summaryMatch[5]);

        assert.ok(
          katexRendered >= 1,
          `Expected >= 1 KaTeX math element rendered, got ${katexRendered}`,
        );
        assert.equal(
          matched,
          total,
          `Expected 100% matched anchors (${matched}/${total})`,
        );
        assert.equal(drifted, 0, `Expected 0 drifted anchors, got ${drifted}`);
        assert.equal(missing, 0, `Expected 0 missing anchors, got ${missing}`);

        assert.ok(
          fs.existsSync(jsonPath),
          `Expected JSON report written at ${jsonPath}`,
        );
        const report = JSON.parse(fs.readFileSync(jsonPath, "utf8")) as {
          mode: string;
          results: Array<{
            id: string;
            book: string;
            pagePath: string;
            status: string;
            matchQuality: string;
            score: number;
          }>;
        };
        assert.ok(
          /local/i.test(report.mode),
          `Expected local anchor report mode, got "${report.mode}"`,
        );
        assert.equal(report.results.length, matched);

        const degradedOrNonExact = report.results.filter(
          (r) =>
            r.status !== "ok" ||
            r.matchQuality !== "exact-section" ||
            r.score !== 1,
        );
        assert.equal(
          degradedOrNonExact.length,
          0,
          `Found ${degradedOrNonExact.length} non-exact anchor(s): ${degradedOrNonExact.slice(0, 5).map((r) => `${r.id}(${r.status}/${r.matchQuality}/${r.score})`).join(", ")}`,
        );

        // Deployed Studio catalog <-> CLI exact ID parity
        const cliIds = report.results.map((r) => r.id).sort();
        const catalogIds = catalog.map((c) => c.id).sort();
        assert.deepEqual(
          cliIds,
          catalogIds,
          `CLI check:anchors IDs (${cliIds.length}) diverged from deployed Studio catalog IDs (${catalogIds.length})`,
        );

        // Full target book coverage floor checks
        const shortfalls: string[] = [];
        if (matched < CONTENT_TARGETS.totalConcepts) {
          shortfalls.push(
            `anchored concept count ${matched} < target ${CONTENT_TARGETS.totalConcepts}`,
          );
        }
        const tpil4Pages = new Set(
          report.results
            .filter((r) => r.book === "tpil4")
            .map((r) => r.pagePath),
        );
        const fpilPages = new Set(
          report.results
            .filter((r) => r.book === "fpil")
            .map((r) => r.pagePath),
        );
        const missingTpil4 = TPIL4_CHAPTER_PATHS.filter(
          (p) => !tpil4Pages.has(p),
        );
        const missingFpil = FPIL_SUBSTANTIVE_PATHS.filter(
          (p) => !fpilPages.has(p),
        );
        if (missingTpil4.length > 0) {
          shortfalls.push(
            `TPIL4 uncovered chapters (${missingTpil4.length}): ${missingTpil4.join(", ")}`,
          );
        }
        if (missingFpil.length > 0) {
          shortfalls.push(
            `FPIL uncovered substantive pages (${missingFpil.length}/${FPIL_SUBSTANTIVE_PATHS.length}): ${missingFpil.slice(0, 6).join(", ")}${missingFpil.length > 6 ? "..." : ""}`,
          );
        }

        assert.equal(
          shortfalls.length,
          0,
          `Full anchor coverage shortfalls:\n- ${shortfalls.join("\n- ")}`,
        );
      });
    },
  },
];
