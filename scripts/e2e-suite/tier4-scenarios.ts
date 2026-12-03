import assert from "node:assert/strict";
import crypto from "node:crypto";
import type { Locator, Page } from "playwright-core";
import {
  applyStudioJson,
  ensureStagePlayerPlaying,
  extractRenderedVersoProse,
  extractVerbatimProseFromHtml,
  findShippedTemplateStep,
  fulfillOfficialBookPageFromLocal,
  getStudioSearchInput,
  getStudioTemplateFilter,
  openStudio,
  pauseStagePlayerIfPlaying,
  stepStagePlayerToIndex,
  waitForBeaconsSettled,
  waitForVersoProseReady,
} from "./browser.js";
import {
  ANALOGY_WORLD_TEMPLATES,
  CONTENT_TARGETS,
  DEDICATED_SITE_URLS,
  MOBILE_MAX_OVERFLOW_PX,
  MOBILE_VIEWPORT,
  PERSONA_IDS,
  RESIZER_BOUNDS,
  TEMPLATE_TEST_IDS,
  buildStudioExplanationFixture,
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
    `[${label}] Expected exactly 2 .sideview-tab buttons`,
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

async function measureMobileOverflow(page: Page): Promise<number> {
  return await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
}

async function assertMobileOverflowOk(page: Page, label: string): Promise<void> {
  const overflow = await measureMobileOverflow(page);
  assert.ok(
    overflow <= MOBILE_MAX_OVERFLOW_PX,
    `[${label}] Horizontal overflow ${overflow}px exceeds ${MOBILE_MAX_OVERFLOW_PX}px at ${MOBILE_VIEWPORT.width}px viewport`,
  );
}

function isMultiControlAnalogyWorldStep(step: StudioStepSpec): boolean {
  const v = step.visual;
  switch (v.template) {
    case "balance-scale":
      return Array.isArray(v.steps) && v.steps.length >= 1;
    case "vending-machine":
      return Array.isArray(v.slots) && v.slots.length >= 2;
    case "bouncer-gate":
      return Array.isArray(v.visitors) && v.visitors.length >= 2;
    case "kitchen-assembly":
      return (
        (Array.isArray(v.stations) && v.stations.length >= 2) ||
        Boolean(v.comparison)
      );
    case "real-world-ledger":
      return (
        (Array.isArray(v.items) && v.items.length >= 2) ||
        Boolean(v.sliceData) ||
        Boolean(v.toggleA && v.toggleB)
      );
    case "scope-curtain":
      return Array.isArray(v.scenes) && v.scenes.length >= 2;
    default:
      return false;
  }
}

interface ActiveConceptSyncHints {
  codeChip: string;
  conceptTag: string;
  stageTitle: string;
}

async function captureActiveConceptSyncHints(
  page: Page,
): Promise<ActiveConceptSyncHints> {
  const player = page.locator("[data-testid='lad-stage-player']").first();
  const codeChipLoc = player.locator("[data-testid='lad-code-chip']").first();
  const codeChip =
    (await codeChipLoc.count()) > 0
      ? stripInlineMarkdownAndNormalize((await codeChipLoc.textContent()) ?? "")
      : "";
  const kickerLoc = player.locator(".lad-concept-kicker span").first();
  const rawKicker =
    (await kickerLoc.count()) > 0 ? ((await kickerLoc.textContent()) ?? "") : "";
  const conceptTag = stripInlineMarkdownAndNormalize(
    rawKicker.replace(/^✦\s*/, ""),
  );
  const titleLoc = player.locator(".lad-stage-title").first();
  const stageTitle =
    (await titleLoc.count()) > 0
      ? stripInlineMarkdownAndNormalize((await titleLoc.textContent()) ?? "")
      : "";
  return { codeChip, conceptTag, stageTitle };
}

function deliveredPayloadMatchesConcept(
  payload: string,
  hints: ActiveConceptSyncHints,
): boolean {
  const normPayload = stripInlineMarkdownAndNormalize(payload).toLowerCase();
  if (!normPayload) return false;
  const candidates = [hints.codeChip, hints.conceptTag, hints.stageTitle]
    .map((s) => s.toLowerCase().trim())
    .filter((s) => s.length >= 3);
  if (candidates.length === 0) return false;
  return candidates.some((c) => normPayload.includes(c));
}

async function stepToTemplateInPlayer(
  page: Page,
  templateTestId: string,
  scope?: Locator,
  options: { preferNonFinal?: boolean } = {},
): Promise<boolean> {
  const root = scope ?? page.locator("[data-testid='lad-stage-player']").first();
  await assertVisibleGuard(
    root,
    `Expected StagePlayer container visible before stepping to ${templateTestId}`,
    10_000,
  );
  if ((await root.locator("[data-testid='lad-play-pause']").count()) > 0) {
    await pauseStagePlayerIfPlaying(page, root);
  }

  const target = root.locator(`[data-testid='${templateTestId}']`).first();
  const dots = root.locator(".lad-step-dot");
  const dotCount = await dots.count();

  if (!options.preferNonFinal || dotCount <= 1) {
    if ((await target.count()) > 0 && (await target.isVisible())) {
      return true;
    }
    for (let i = 0; i < dotCount; i++) {
      await dots.nth(i).click();
      if ((await target.count()) > 0 && (await target.isVisible())) {
        return true;
      }
    }
    return false;
  }

  // Prefer non-final steps (0 .. dotCount - 2) before checking the final step (dotCount - 1)
  for (let i = 0; i < dotCount - 1; i++) {
    await dots.nth(i).click();
    if ((await target.count()) > 0 && (await target.isVisible())) {
      return true;
    }
  }
  await dots.nth(dotCount - 1).click();
  return (await target.count()) > 0 && (await target.isVisible());
}

async function clickTocPage(
  page: Page,
  slug: string,
  expectedPagePath: string,
  options: {
    parentChapterTitle?: string;
    mobile?: boolean;
    beaconTimeoutMs?: number;
  } = {},
): Promise<number> {
  const sidebar = page.locator("[data-testid='book-toc-sidebar']");
  const toggleBtn = page.locator("[data-testid='toc-toggle-btn']");

  if (options.mobile) {
    const isExpanded = (await toggleBtn.getAttribute("aria-expanded")) === "true";
    if (!isExpanded) {
      await toggleBtn.click();
    }
    await assertVisibleGuard(
      page.locator("[data-testid='book-toc-sidebar'].is-open"),
      `Expected mobile TOC drawer [data-testid='book-toc-sidebar'].is-open before selecting ${slug}`,
      5_000,
    );
  } else {
    const isVisible = await sidebar.isVisible().catch(() => false);
    if (!isVisible && (await toggleBtn.count()) > 0) {
      await toggleBtn.click();
      await assertVisibleGuard(
        sidebar,
        `Expected desktop TOC sidebar visible before selecting ${slug}`,
        5_000,
      );
    }
  }

  const targetBtn = page.locator(`[data-testid='toc-page-${slug}']`).first();
  if (options.parentChapterTitle && (await targetBtn.count()) === 0) {
    const caret = page
      .locator(
        `button.toc-caret[aria-label="Expand ${options.parentChapterTitle}"]`,
      )
      .first();
    await assertVisibleGuard(
      caret,
      `Expected TOC expand caret for parent chapter "${options.parentChapterTitle}" before selecting ${slug}`,
      5_000,
    );
    await caret.click();
  }

  await assertVisibleGuard(
    targetBtn,
    `Expected TOC button [data-testid='toc-page-${slug}'] to be visible`,
    5_000,
  );
  await targetBtn.click();

  await page.waitForFunction(
    (targetPath: string) =>
      new URL(window.location.href).searchParams.get("page") === targetPath,
    expectedPagePath,
    { timeout: 10_000 },
  );

  if (options.mobile) {
    await page
      .locator("[data-testid='book-toc-sidebar']:not(.is-open)")
      .waitFor({ state: "attached", timeout: 5_000 })
      .catch(() => {});
  }

  return await waitForBeaconsSettled(page, options.beaconTimeoutMs ?? 10_000);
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
  "            if (eventName === 'ready') { cb({ ready: true }); }",
  "            else if (eventName === 'status') { cb({ ready: true, phase: 'ready', state: 'ready' }); }",
  "            else if (eventName === 'boot') { cb({ ready: true, done: true, progress: 1 }); }",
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

export const TIER4_SCENARIO_TESTS: readonly E2ETestCase[] = [
  {
    id: "T4-01",
    tier: 4,
    features: ["F01", "F02", "F04", "F05", "F06", "F08", "F10", "F11"],
    title: "Complete Beginner Reading TPIL4 End-to-End",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const ch3LockMatch = findShippedTemplateStep(catalog, "lock-and-key", {
        preferredIds: ["tpil4-prop-conjunction-intro"],
        persona: "beginner",
        predicate: (_step, entry) =>
          entry.book === "tpil4" &&
          entry.pagePath === "Propositions-and-Proofs/",
      });

      await ctx.withPage({ site: "hub" }, async (session) => {
        const failures: string[] = [];
        const harness = await installWarmQed64Stub(session.page, session.baseUrl);

        await session.goto("/", "load");
        const ch2Beacons = await waitForBeaconsSettled(session.page, 15_000);
        assert.ok(
          ch2Beacons >= 1,
          `Expected >= 1 beacon on default TPIL4 landing chapter, got ${ch2Beacons}`,
        );

        // 1. Verify landing invariants (TPIL4 active, QED64 default init-only, decluttered rail)
        const tpilBtnActive = await session.page
          .locator("[data-testid='switch-book-tpil4']")
          .evaluate((el) => el.classList.contains("is-active"));
        assert.equal(
          tpilBtnActive,
          true,
          "Expected switch-book-tpil4 .is-active on Hub landing",
        );
        const qedTab = session.page.locator("[data-testid='sideview-tab-qed64']");
        const animTab = session.page.locator(
          "[data-testid='sideview-tab-animations']",
        );
        assert.equal(
          await qedTab.getAttribute("aria-selected"),
          "true",
          "Expected QED64 tab selected by default on desktop landing",
        );

        const iframeLoc = session.page.locator("[data-testid='qed64-iframe']");
        await assertVisibleGuard(
          iframeLoc,
          "Expected default-on qed64-iframe visible on landing",
          10_000,
        );
        const initialSrc = (await iframeLoc.getAttribute("src")) ?? "";
        assert.ok(
          initialSrc.includes("snapshots=snapshots%2Finit-only"),
          `Expected default QED64 iframe init-only, got: ${initialSrc}`,
        );
        await harness.waitUntilApiReady();
        await assertDeclutteredTwoTabReader(session.page, "T4-01:landing");
        session.assertZeroMathlibRequests("T4-01:landing");

        // 2. Verify Ch. 2 verbatim prose
        await assertVerbatimProseMatches(
          session.page,
          ctx.repoRoot,
          "tpil4",
          "dependent-type-theory",
          "T4-01:ch2",
        );

        const iframeHandle = await iframeLoc.elementHandle();
        assert.ok(iframeHandle, "Failed to acquire warm qed64-iframe handle");
        try {
          const fetchesBefore = harness.getFetchCount();
          const qedSubLoc = session.page.locator(".qed64-sub").first();
          await assertVisibleGuard(
            qedSubLoc,
            "Expected .qed64-sub visible in QED64 header before beacon click",
            3_000,
          );
          const subBefore = (await qedSubLoc.innerText()).trim();
          const docsBefore = await harness.readCapturedDocs();
          const initialHashCode = decodeURIComponent(
            initialSrc.split("#code=")[1] ?? "",
          );

          // 3. Click prose beacon in Ch. 2 -> Animations tab with warm iframe preserved
          const ch2TargetBeacon = session.page.locator(
            "[data-testid='lad-beacon-tpil4-dtt-every-expr-has-type']",
          );
          await assertVisibleGuard(
            ch2TargetBeacon,
            "Expected lad-beacon-tpil4-dtt-every-expr-has-type on Ch. 2",
            5_000,
          );
          await ch2TargetBeacon.click();

          assert.equal(
            await animTab.getAttribute("aria-selected"),
            "true",
            "Expected beacon click to switch to Animations tab",
          );
          await assertVisibleGuard(
            session.page.locator("[data-testid='lad-companion-stage']"),
            "Expected lad-companion-stage visible after beacon click",
            10_000,
          );
          await assertVisibleGuard(
            session.page.locator("[data-testid='lad-stage-player']").first(),
            "Expected lad-stage-player visible after beacon click",
            10_000,
          );
          assert.equal(
            await iframeHandle.evaluate((el) => el.isConnected),
            true,
            "Warm qed64-iframe was detached during Animations tab viewing",
          );
          assert.equal(
            await session.page
              .locator("[data-testid='lad-persona-beginner']")
              .first()
              .getAttribute("aria-selected"),
            "true",
            "Expected beginner persona active by default",
          );

          // 4. Inspect AnalogyFrame (soft-collect shortfall pre-M3 so rest of journey runs)
          const analogyFrame = session.page
            .locator("[data-testid='lad-analogy-frame']")
            .first();
          await analogyFrame
            .waitFor({ state: "visible", timeout: 1_500 })
            .catch(() => {});
          if (
            (await analogyFrame.count()) > 0 &&
            (await analogyFrame.isVisible())
          ) {
            const frameAudit = await analogyFrame.evaluate((el) => {
              const worldText = (
                el.querySelector(".lad-analogy-world")?.textContent ?? ""
              )
                .replace(/\s+/g, " ")
                .trim();
              const settingText = (
                el.querySelector(".lad-analogy-setting")?.textContent ?? ""
              )
                .replace(/\s+/g, " ")
                .trim();
              const chips = Array.from(
                el.querySelectorAll(".lad-analogy-bridge .lad-analogy-chip"),
              ).map((c) => (c.textContent ?? "").replace(/\s+/g, " ").trim());
              const imgCount = el.querySelectorAll("img").length;
              return { worldText, settingText, chips, imgCount };
            });
            if (frameAudit.worldText.length === 0) {
              failures.push(
                "Ch. 2 AnalogyFrame missing non-empty .lad-analogy-world",
              );
            }
            if (frameAudit.settingText.length === 0) {
              failures.push(
                "Ch. 2 AnalogyFrame missing non-empty .lad-analogy-setting",
              );
            }
            if (
              frameAudit.chips.length < 1 ||
              !frameAudit.chips.some((c) => c.includes("↔"))
            ) {
              failures.push(
                `Ch. 2 AnalogyFrame missing >= 1 .lad-analogy-chip containing ↔ (chips=${JSON.stringify(frameAudit.chips)})`,
              );
            }
            if (frameAudit.imgCount !== 0) {
              failures.push("Ch. 2 AnalogyFrame rendered forbidden external <img>");
            }
          } else {
            failures.push(
              "Ch. 2 beginner concept tpil4-dtt-every-expr-has-type did not render [data-testid='lad-analogy-frame']",
            );
          }

          // 5. Interact with shape-sorter (prefer non-final step so auto-pause can run without Replay reset)
          const foundSorter = await stepToTemplateInPlayer(
            session.page,
            "lad-shape-sorter",
            undefined,
            { preferNonFinal: true },
          );
          assert.equal(
            foundSorter,
            true,
            "Expected lad-shape-sorter on tpil4-dtt-every-expr-has-type (beginner)",
          );
          const playPauseLoc = session.page
            .locator("[data-testid='lad-stage-player'] [data-testid='lad-play-pause']")
            .first();
          const hasPlayPause =
            (await playPauseLoc.count()) > 0 && (await playPauseLoc.isVisible());
          const playPauseBefore = hasPlayPause
            ? (await playPauseLoc.innerText()).trim()
            : "";
          const canTestAutoPause =
            hasPlayPause && playPauseBefore !== "Replay";
          if (canTestAutoPause) {
            await ensureStagePlayerPlaying(session.page);
          }

          const mismatchPeg = session.page
            .locator("[data-testid='lad-shape-sorter'] .lad-peg-btn", {
              hasText: /\btrue\b/i,
            })
            .first();
          await assertVisibleGuard(
            mismatchPeg,
            "Expected mismatch peg button ('true') visible inside lad-shape-sorter",
            3_000,
          );
          await mismatchPeg.click();
          await assertVisibleGuard(
            session.page.locator(
              "[data-testid='lad-shape-sorter'] .lad-sorter-reaction.is-bonk",
            ),
            "Expected .is-bonk reaction when clicking mismatch peg 'true'",
            3_000,
          );
          if (canTestAutoPause) {
            assert.equal(
              (await playPauseLoc.innerText()).trim(),
              "Play",
              "Clicking shape-sorter peg did not auto-pause StagePlayer",
            );
          }

          const matchPeg = session.page
            .locator("[data-testid='lad-shape-sorter'] .lad-peg-btn", {
              hasText: /10\s*\^\s*50|42/,
            })
            .first();
          await assertVisibleGuard(
            matchPeg,
            "Expected matching Nat peg button ('10 ^ 50' or '42') visible inside lad-shape-sorter",
            3_000,
          );
          await matchPeg.click();
          await assertVisibleGuard(
            session.page.locator(
              "[data-testid='lad-shape-sorter'] .lad-sorter-reaction.is-fit",
            ),
            "Expected .is-fit reaction when clicking matching Nat peg",
            3_000,
          );

          // 6. Keyboard step forward with ArrowRight (wraps cleanly if on final step)
          const playerRoot = session.page
            .locator("[data-testid='lad-stage-player']")
            .first();
          const counterLoc = playerRoot.locator(".lad-step-counter").first();
          await assertVisibleGuard(
            counterLoc,
            "Expected .lad-step-counter visible inside StagePlayer before ArrowRight",
            3_000,
          );
          const counterBeforeKey = (await counterLoc.innerText()).trim();
          await playerRoot.focus();
          await session.page.keyboard.press("ArrowRight");
          await session.page.waitForFunction(
            (prev: string) => {
              const el = document.querySelector(
                "[data-testid='lad-stage-player'] .lad-step-counter",
              );
              return Boolean(el) && (el?.textContent ?? "").trim() !== prev;
            },
            counterBeforeKey,
            { timeout: 5_000 },
          );
          const counterAfterKey = (await counterLoc.innerText()).trim();
          assert.notEqual(
            counterAfterKey,
            counterBeforeKey,
            "ArrowRight did not advance StagePlayer step counter",
          );

          // 7. Click lad-try-qed64-btn -> returns to QED64 preserving warm iframe + delivering matching concept code
          const tryBtn = session.page
            .locator("[data-testid='lad-try-qed64-btn']")
            .first();
          await assertVisibleGuard(
            tryBtn,
            "Expected lad-try-qed64-btn visible inside StagePlayer on Ch. 2",
            5_000,
          );
          const syncHints = await captureActiveConceptSyncHints(session.page);
          assert.ok(
            syncHints.codeChip.length >= 3 ||
              syncHints.conceptTag.length >= 3 ||
              syncHints.stageTitle.length >= 3,
            `Expected active StagePlayer sync hints before lad-try-qed64-btn click (got ${JSON.stringify(syncHints)})`,
          );
          await tryBtn.click();
          assert.equal(
            await qedTab.getAttribute("aria-selected"),
            "true",
            "lad-try-qed64-btn did not switch back to QED64 tab",
          );
          await assertVisibleGuard(
            iframeLoc,
            "qed64-iframe not visible after clicking lad-try-qed64-btn",
            10_000,
          );
          assert.equal(
            await iframeHandle.evaluate((beforeEl) =>
              Object.is(
                beforeEl,
                document.querySelector("[data-testid='qed64-iframe']"),
              ),
            ),
            true,
            "Warm qed64-iframe DOM node was recreated on lad-try-qed64-btn sync",
          );
          assert.equal(
            harness.getFetchCount(),
            fetchesBefore,
            "Unexpected /qed64 reload fetch during warm lad-try-qed64-btn sync",
          );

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
                const len = Array.isArray(win?.__ladCapturedDocs)
                  ? win.__ladCapturedDocs.length
                  : 0;
                return (
                  len > prevDocsLen ||
                  (iframe.getAttribute("src") ?? "") !== prevSrc
                );
              },
              { prevDocsLen: docsBefore.length, prevSrc: initialSrc },
              { timeout: 5_000 },
            )
            .catch(() => {});

          await assertVisibleGuard(
            qedSubLoc,
            "Expected .qed64-sub visible in QED64 header after lad-try-qed64-btn click",
            3_000,
          );
          const subAfter = (await qedSubLoc.innerText()).trim();
          const expectedSubTag = syncHints.conceptTag.toLowerCase();
          assert.ok(
            subAfter.length > 0 &&
              subAfter !== "Lean 4.36 Core" &&
              subAfter !== "TPIL4 Starter" &&
              (expectedSubTag.length > 0
                ? subAfter.toLowerCase().includes(expectedSubTag)
                : subAfter !== subBefore),
            `Expected .qed64-sub to reflect synced concept "${syncHints.conceptTag}" (was "${subBefore}"), got "${subAfter}"`,
          );

          const docsAfter = await harness.readCapturedDocs();
          const afterSrc = (await iframeLoc.getAttribute("src")) ?? "";
          const afterHashCode = decodeURIComponent(
            afterSrc.split("#code=")[1] ?? "",
          );
          const lastDocText =
            docsAfter.length > docsBefore.length
              ? docsAfter[docsAfter.length - 1]!.text.trim()
              : "";
          const apiSynced =
            lastDocText.length > 0 &&
            lastDocText !== initialHashCode.trim() &&
            deliveredPayloadMatchesConcept(lastDocText, syncHints);
          const hashSynced =
            afterSrc.includes("#code=") &&
            afterHashCode.trim().length > 0 &&
            afterHashCode.trim() !== initialHashCode.trim() &&
            deliveredPayloadMatchesConcept(afterHashCode, syncHints);
          assert.ok(
            apiSynced || hashSynced,
            `Warm lad-try-qed64-btn click did not deliver matching concept code via qed64:frame-api setDocument (lastDoc="${lastDocText.slice(0, 140)}") or #code= matching hints=${JSON.stringify(syncHints)}`,
          );
        } finally {
          await iframeHandle.dispose();
        }

        // 8. Advance via pager to Ch. 3 (Propositions-and-Proofs/)
        await session.page.locator("[data-testid='pager-next']").click();
        await session.page.waitForFunction(
          () =>
            new URL(window.location.href).searchParams.get("page") ===
            "Propositions-and-Proofs/",
          undefined,
          { timeout: 10_000 },
        );
        const ch3Beacons = await waitForBeaconsSettled(session.page, 15_000);
        assert.ok(
          ch3Beacons >= 1,
          `Expected >= 1 beacon on Ch. 3 Propositions-and-Proofs/, got ${ch3Beacons}`,
        );
        await assertVerbatimProseMatches(
          session.page,
          ctx.repoRoot,
          "tpil4",
          "propositions-and-proofs",
          "T4-01:ch3",
        );

        // 9. Interact with lock-and-key in Ch. 3
        const ch3ConceptId =
          ch3LockMatch?.entry.id ?? "tpil4-prop-conjunction-intro";
        const ch3Beacon = session.page.locator(
          `[data-testid='lad-beacon-${ch3ConceptId}']`,
        );
        const targetCh3Beacon =
          (await ch3Beacon.count()) > 0
            ? ch3Beacon.first()
            : session.page.locator("[data-testid^='lad-beacon-']").first();
        await targetCh3Beacon.click();
        assert.equal(
          await animTab.getAttribute("aria-selected"),
          "true",
          "Ch. 3 prose beacon did not switch back to Animations tab",
        );

        const foundLock = await stepToTemplateInPlayer(
          session.page,
          "lad-lock-and-key",
        );
        assert.equal(
          foundLock,
          true,
          `Expected lad-lock-and-key on Ch. 3 concept ${ch3ConceptId}`,
        );
        const lockRoot = session.page
          .locator("[data-testid='lad-lock-and-key']")
          .first();
        const lockStates = new Set<string>();
        lockStates.add(await snapshotContainerState(lockRoot));
        const keyChips = lockRoot.locator(".lad-key-chip, .lad-mini-chip, button");
        const keyCount = await keyChips.count();
        assert.ok(keyCount >= 1, "Expected >= 1 interactive key in lock-and-key");
        for (let i = 0; i < keyCount && i < 4; i++) {
          const btn = keyChips.nth(i);
          if ((await btn.isVisible()) && (await btn.isEnabled())) {
            await btn.click();
            lockStates.add(await snapshotContainerState(lockRoot));
          }
        }
        assert.ok(
          lockStates.size >= 2,
          "Clicking lock-and-key controls in Ch. 3 did not update visual state",
        );

        session.assertZeroMathlibRequests("T4-01");
        session.assertZeroErrors("T4-01");
        assert.equal(
          failures.length,
          0,
          `T4-01 TPIL4 Beginner journey shortfalls:\n- ${failures.join("\n- ")}`,
        );
      });
    },
  },
  {
    id: "T4-02",
    tier: 4,
    features: ["F01", "F04", "F05", "F06", "F09", "F11"],
    title: "OOP Developer Learning Functional Programming in FPIL",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        const failures: string[] = [];

        await session.goto("/?noautoboot=1");
        await waitForVersoProseReady(session.page);

        // 1. Switch Hub to FPIL
        const fpilBtn = session.page.locator("[data-testid='switch-book-fpil']");
        await fpilBtn.click();
        await session.page.waitForFunction(
          () =>
            document
              .querySelector("[data-testid='switch-book-fpil']")
              ?.classList.contains("is-active") ?? false,
          undefined,
          { timeout: 10_000 },
        );
        await waitForBeaconsSettled(session.page, 15_000);

        // 2. Switch to Animations and choose OOP persona
        await session.page
          .locator("[data-testid='sideview-tab-animations']")
          .click();
        const oopBtn = session.page
          .locator("[data-testid='lad-persona-oop']")
          .first();
        await assertVisibleGuard(
          oopBtn,
          "Expected lad-persona-oop button visible on FPIL Animations tab",
          10_000,
        );
        await oopBtn.click();
        assert.equal(await oopBtn.getAttribute("aria-selected"), "true");
        assert.equal(
          await session.page.evaluate(() =>
            window.localStorage.getItem("lad-persona"),
          ),
          "oop",
          "Expected localStorage['lad-persona'] === 'oop'",
        );

        // 3. Search "monad" and jump to Ch. 4.2 The Monad Type Class
        const searchInput = session.page.locator(
          "[data-testid='book-search-input']",
        );
        await searchInput.fill("monad");
        const searchResults = session.page.locator(
          "[data-testid='book-search-results']",
        );
        await assertVisibleGuard(
          searchResults,
          "Expected book-search-results visible for query 'monad'",
          5_000,
        );
        const targetHit = searchResults
          .locator(".toc-search-hit", { hasText: /The Monad Type Class/i })
          .first();
        await assertVisibleGuard(
          targetHit,
          "Expected 'The Monad Type Class' hit in FPIL search results",
          5_000,
        );
        await targetHit.click();

        await session.page.waitForFunction(
          () =>
            new URL(window.location.href).searchParams.get("page") ===
            "Monads/The-Monad-Type-Class/",
          undefined,
          { timeout: 10_000 },
        );
        const ch42Beacons = await waitForBeaconsSettled(session.page, 15_000);
        assert.ok(
          ch42Beacons >= 1,
          `Expected >= 1 beacon on FPIL Ch. 4.2, got ${ch42Beacons}`,
        );
        await assertVerbatimProseMatches(
          session.page,
          ctx.repoRoot,
          "fpil",
          "monads--the-monad-type-class",
          "T4-02:ch4.2",
        );

        // Select fpil-monad-typeclass concept
        const monadBeacon = session.page.locator(
          "[data-testid='lad-beacon-fpil-monad-typeclass']",
        );
        const monadJump = session.page.locator(
          "[data-testid='lad-jump-fpil-monad-typeclass']",
        );
        if ((await monadBeacon.count()) > 0) {
          await monadBeacon.first().click();
        } else if ((await monadJump.count()) > 0) {
          await monadJump.first().click();
        }
        assert.equal(
          await session.page
            .locator("[data-testid='lad-persona-oop']")
            .first()
            .getAttribute("aria-selected"),
          "true",
          "OOP persona was not preserved upon navigating to Ch. 4.2",
        );

        // 4. Inspect OOP AnalogyFrame (per-chip 3-way Real Life ↔ Lean ↔ Familiar bridge) & funTip
        const frame = session.page
          .locator("[data-testid='lad-analogy-frame']")
          .first();
        await frame.waitFor({ state: "visible", timeout: 1_500 }).catch(() => {});
        if ((await frame.count()) > 0 && (await frame.isVisible())) {
          const oopAudit = await frame.evaluate((el) => {
            const worldText = (
              el.querySelector(".lad-analogy-world")?.textContent ?? ""
            )
              .replace(/\s+/g, " ")
              .trim();
            const settingText = (
              el.querySelector(".lad-analogy-setting")?.textContent ?? ""
            )
              .replace(/\s+/g, " ")
              .trim();
            const chips = Array.from(
              el.querySelectorAll(".lad-analogy-bridge .lad-analogy-chip"),
            ).map((chip) => {
              const fullText = (chip.textContent ?? "")
                .replace(/\s+/g, " ")
                .trim();
              const arrowCount = (fullText.match(/↔/g) ?? []).length;
              const famEl = chip.querySelector(".lad-analogy-familiar");
              const famText = (famEl?.textContent ?? "")
                .replace(/\s+/g, " ")
                .trim();
              const famVisible = Boolean(
                famEl &&
                  getComputedStyle(famEl).display !== "none" &&
                  getComputedStyle(famEl).visibility !== "hidden" &&
                  (famEl.getBoundingClientRect().width > 0 ||
                    famEl.getBoundingClientRect().height > 0),
              );
              return { fullText, arrowCount, famText, famVisible };
            });
            return { worldText, settingText, chips };
          });
          if (oopAudit.worldText.length === 0) {
            failures.push(
              "OOP AnalogyFrame on fpil-monad-typeclass missing non-empty .lad-analogy-world",
            );
          }
          if (oopAudit.settingText.length === 0) {
            failures.push(
              "OOP AnalogyFrame on fpil-monad-typeclass missing non-empty .lad-analogy-setting",
            );
          }
          const hasThreeWayFamiliarChip = oopAudit.chips.some(
            (c) => c.arrowCount >= 2 && c.famVisible && c.famText.length > 0,
          );
          if (!hasThreeWayFamiliarChip) {
            failures.push(
              `OOP AnalogyFrame on fpil-monad-typeclass lacks a per-chip 3-way Real Life ↔ Lean ↔ Familiar bridge (.lad-analogy-chip with >= 2 ↔ and visible non-empty .lad-analogy-familiar); chips=${JSON.stringify(oopAudit.chips)}`,
            );
          }
        } else {
          failures.push(
            "OOP persona on fpil-monad-typeclass did not render [data-testid='lad-analogy-frame']",
          );
        }

        // Check .lad-fun-tip across all steps of fpil-monad-typeclass on oop
        await pauseStagePlayerIfPlaying(session.page);
        const dots = session.page.locator(
          "[data-testid='lad-stage-player'] .lad-step-dot",
        );
        const dotCount = Math.max(1, await dots.count());
        let foundFunTip = false;
        for (let i = 0; i < dotCount; i++) {
          if ((await dots.count()) > i) {
            await dots.nth(i).click();
          }
          const tip = session.page.locator(".lad-fun-tip").first();
          if ((await tip.count()) > 0 && (await tip.isVisible())) {
            const tipText = stripInlineMarkdownAndNormalize(
              (await tip.textContent()) ?? "",
            )
              .replace(/^✦\s*/, "")
              .trim();
            if (tipText.length > 0) {
              foundFunTip = true;
            }
          }
        }
        if (!foundFunTip) {
          failures.push(
            "OOP persona on fpil-monad-typeclass rendered 0 non-empty .lad-fun-tip across all steps",
          );
        }

        // 5. Interact with monad-railway failure detour (Step 1 on OOP!)
        const foundRail = await stepToTemplateInPlayer(
          session.page,
          "lad-tpl-monad-railway",
        );
        assert.equal(
          foundRail,
          true,
          "Expected lad-tpl-monad-railway on fpil-monad-typeclass (oop)",
        );
        const railRoot = session.page
          .locator("[data-testid='lad-tpl-monad-railway']")
          .first();
        const railControls = railRoot.locator("button, [role='button']");
        const railControlCount = await railControls.count();
        assert.ok(
          railControlCount >= 1,
          `Expected >= 1 interactive control inside lad-tpl-monad-railway, got ${railControlCount}`,
        );
        const railStates = new Set<string>();
        railStates.add(await snapshotContainerState(railRoot));
        for (let i = 0; i < railControlCount && i < 6; i++) {
          const btn = railControls.nth(i);
          if ((await btn.isVisible()) && (await btn.isEnabled())) {
            await btn.click();
            railStates.add(await snapshotContainerState(railRoot));
          }
        }
        assert.ok(
          railStates.size >= 2,
          "Clicking monad-railway detour/station buttons on OOP did not change state",
        );

        // 6. Jump via TOC to newly covered Ch. 4.3 Arithmetic in Monads
        const ch43Beacons = await clickTocPage(
          session.page,
          "monads--example-arithmetic-in-monads",
          "Monads/Example___-Arithmetic-in-Monads/",
          { parentChapterTitle: "Monads", beaconTimeoutMs: 3_000 },
        );
        if (ch43Beacons < 1) {
          failures.push(
            `FPIL Ch. 4.3 (Monads/Example___-Arithmetic-in-Monads/) rendered ${ch43Beacons} beacons (expected >= 1)`,
          );
        } else {
          await assertParagraphOnlyUniqueBeacons(session.page, "T4-02:ch4.3");
        }

        // 7. Jump via TOC to newly covered Ch. 7.3 Typed Queries (collapsed parent!)
        const ch73Beacons = await clickTocPage(
          session.page,
          "programming-with-dependent-types--worked-example-typed-queries",
          "Programming-with-Dependent-Types/Worked-Example___-Typed-Queries/",
          {
            parentChapterTitle: "Programming with Dependent Types",
            beaconTimeoutMs: 3_000,
          },
        );
        if (ch73Beacons < 1) {
          failures.push(
            `FPIL Ch. 7.3 (Programming-with-Dependent-Types/Worked-Example___-Typed-Queries/) rendered ${ch73Beacons} beacons (expected >= 1)`,
          );
        } else {
          await assertParagraphOnlyUniqueBeacons(session.page, "T4-02:ch7.3");
        }

        // 8. Reload preserves OOP persona
        await session.page.reload({ waitUntil: "domcontentloaded" });
        await waitForVersoProseReady(session.page);
        assert.equal(
          await session.page.evaluate(() =>
            window.localStorage.getItem("lad-persona"),
          ),
          "oop",
          "localStorage['lad-persona'] lost 'oop' after reload",
        );
        await session.page
          .locator("[data-testid='sideview-tab-animations']")
          .click();
        const oopAfterReload = session.page
          .locator("[data-testid='lad-persona-oop']")
          .first();
        await oopAfterReload
          .waitFor({ state: "visible", timeout: 2_000 })
          .catch(() => {});
        if (
          (await oopAfterReload.count()) === 0 ||
          !(await oopAfterReload.isVisible())
        ) {
          // Ch. 7.3 has 0 concepts pre-M4; navigate back to Ch. 4.2 to prove StagePlayer mounts with oop active
          await clickTocPage(
            session.page,
            "monads--the-monad-type-class",
            "Monads/The-Monad-Type-Class/",
            { parentChapterTitle: "Monads", beaconTimeoutMs: 10_000 },
          );
          await session.page
            .locator("[data-testid='sideview-tab-animations']")
            .click();
          await assertVisibleGuard(
            oopAfterReload,
            "Expected lad-persona-oop visible after reload & returning to Ch. 4.2",
            5_000,
          );
        }
        assert.equal(
          await oopAfterReload.getAttribute("aria-selected"),
          "true",
          "OOP persona was not restored as aria-selected='true' after page reload",
        );

        session.assertZeroErrors("T4-02");
        assert.equal(
          failures.length,
          0,
          `T4-02 FPIL OOP Developer journey shortfalls:\n- ${failures.join("\n- ")}`,
        );
      });
    },
  },
  {
    id: "T4-03",
    tier: 4,
    features: ["F01", "F03", "F04", "F05", "F07", "F08", "F11"],
    title: "Theorem Prover Deep-Dive Across TPIL4 Chapters 5-12",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const targetChapterPaths = new Set([
        "Tactics/",
        "Induction-and-Recursion/",
        "Type-Classes/",
        "The-Conversion-Tactic-Mode/",
        "Axioms-and-Computation/",
      ]);

      let worldTarget: {
        template: AnalogyWorldTemplateId;
        entry: StudioCatalogEntry;
        persona: PersonaId;
        stepIndex: number;
      } | null = null;

      const worldSearchPasses: ReadonlyArray<{
        persona?: PersonaId;
        requireMultiControl: boolean;
      }> = [
        { persona: "prover", requireMultiControl: true },
        { persona: "prover", requireMultiControl: false },
        { requireMultiControl: true },
        { requireMultiControl: false },
      ];

      for (const pass of worldSearchPasses) {
        for (const tpl of ANALOGY_WORLD_TEMPLATES) {
          const match = findShippedTemplateStep(catalog, tpl, {
            persona: pass.persona,
            predicate: (s, e) =>
              e.book === "tpil4" &&
              targetChapterPaths.has(e.pagePath) &&
              (!pass.requireMultiControl || isMultiControlAnalogyWorldStep(s)),
          });
          if (match) {
            worldTarget = {
              template: tpl,
              entry: match.entry,
              persona: match.persona,
              stepIndex: match.stepIndex,
            };
            break;
          }
        }
        if (worldTarget) break;
      }

      const rwMatch = findShippedTemplateStep(catalog, "rewrite-lens", {
        preferredIds: ["tpil4-dense-rw-surgical"],
        persona: "prover",
        predicate: (_s, e) => e.book === "tpil4" && e.pagePath === "Tactics/",
      });
      const dominoMatch = findShippedTemplateStep(catalog, "domino-chain", {
        preferredIds: [
          "tpil4-induction-domino-chain",
          "tpil4-dense-well-founded",
        ],
        persona: "prover",
        predicate: (_s, e) =>
          e.book === "tpil4" && e.pagePath === "Induction-and-Recursion/",
      });
      const socketMatch = findShippedTemplateStep(catalog, "adapter-socket", {
        preferredIds: ["tpil4-typeclasses-socket"],
        persona: "prover",
        predicate: (_s, e) =>
          e.book === "tpil4" && e.pagePath === "Type-Classes/",
      });

      await ctx.withPage({ site: "hub" }, async (session) => {
        const failures: string[] = [];
        let verifiedNewSvgWorld = false;

        const selectConceptOnCurrentPage = async (
          conceptId: string,
        ): Promise<void> => {
          const jump = session.page.locator(
            `[data-testid='lad-jump-${conceptId}']`,
          );
          if ((await jump.count()) > 0 && (await jump.isVisible())) {
            await jump.click();
            return;
          }
          const beacon = session.page.locator(
            `[data-testid='lad-beacon-${conceptId}']`,
          );
          if ((await beacon.count()) > 0) {
            await beacon.first().click();
          }
        };

        const verifyNewWorldIfOnChapter = async (
          pagePath: string,
        ): Promise<void> => {
          if (
            !worldTarget ||
            verifiedNewSvgWorld ||
            worldTarget.entry.pagePath !== pagePath
          ) {
            return;
          }
          await selectConceptOnCurrentPage(worldTarget.entry.id);
          if (worldTarget.persona !== "prover") {
            await session.page
              .locator(`[data-testid='lad-persona-${worldTarget.persona}']`)
              .first()
              .click();
          }
          const tplTestId = TEMPLATE_TEST_IDS[worldTarget.template];
          const worldRoot = session.page
            .locator(`[data-testid='${tplTestId}']`)
            .first();
          const variantSteps =
            worldTarget.entry.variants[worldTarget.persona]?.steps ?? [];
          if (variantSteps.length > 1) {
            await stepStagePlayerToIndex(session.page, worldTarget.stepIndex);
          }
          if (!((await worldRoot.count()) > 0 && (await worldRoot.isVisible()))) {
            const stepped = await stepToTemplateInPlayer(session.page, tplTestId);
            assert.equal(
              stepped,
              true,
              `Expected new SVG world ${tplTestId} on ${worldTarget.entry.id}/${worldTarget.persona} step ${worldTarget.stepIndex}`,
            );
          }
          await assertVisibleGuard(
            worldRoot,
            `Expected ${tplTestId} visible on ${worldTarget.entry.id}/${worldTarget.persona} step ${worldTarget.stepIndex}`,
            5_000,
          );
          assert.ok(
            (await worldRoot.locator("svg").count()) >= 1,
            `New SVG world ${tplTestId} rendered 0 <svg> elements`,
          );
          const svgBox = await worldRoot.locator("svg").first().boundingBox();
          assert.ok(
            svgBox && svgBox.width >= 20 && svgBox.height >= 20,
            `New SVG world ${tplTestId} missing visible inline <svg>`,
          );
          assert.equal(
            await worldRoot.locator("img").count(),
            0,
            `New SVG world ${tplTestId} rendered external <img>`,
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
            `New SVG world ${tplTestId} interactive controls did not change state`,
          );
          if (worldTarget.persona !== "prover") {
            await session.page
              .locator("[data-testid='lad-persona-prover']")
              .first()
              .click();
          }
          verifiedNewSvgWorld = true;
        };

        // Start on Ch. 5 Tactics in Animations mode
        await session.goto(
          "/?book=tpil4&page=Tactics%2F&mode=animations&noautoboot=1",
        );
        const ch5Beacons = await waitForBeaconsSettled(session.page, 15_000);
        assert.ok(ch5Beacons >= 1, "Expected >= 1 beacon on TPIL4 Ch. 5 Tactics/");
        await assertParagraphOnlyUniqueBeacons(session.page, "T4-03:ch5");
        await assertVerbatimProseMatches(
          session.page,
          ctx.repoRoot,
          "tpil4",
          "tactics",
          "T4-03:ch5",
        );

        const proverBtn = session.page
          .locator("[data-testid='lad-persona-prover']")
          .first();
        await assertVisibleGuard(
          proverBtn,
          "Expected lad-persona-prover button visible on Ch. 5",
          10_000,
        );
        await proverBtn.click();
        assert.equal(await proverBtn.getAttribute("aria-selected"), "true");
        assert.equal(
          await session.page.evaluate(() =>
            window.localStorage.getItem("lad-persona"),
          ),
          "prover",
        );

        // Ch. 5: rewrite-lens
        assert.ok(rwMatch, "No shipped TPIL4 Ch. 5 rewrite-lens concept found");
        await selectConceptOnCurrentPage(rwMatch.entry.id);
        assert.equal(
          await stepToTemplateInPlayer(session.page, "lad-rewrite-lens"),
          true,
          `Expected lad-rewrite-lens on ${rwMatch.entry.id}`,
        );
        const rwPills = session.page.locator(
          "[data-testid='lad-rewrite-lens'] .lad-rw-pill",
        );
        const rwCount = await rwPills.count();
        assert.ok(rwCount >= 2, `Expected >= 2 rewrite pills, got ${rwCount}`);
        await rwPills.nth(rwCount - 1).click();
        await assertVisibleGuard(
          session.page.locator(
            "[data-testid='lad-rewrite-lens'] .lad-rw-lens.is-proved",
          ),
          "Expected .lad-rw-lens.is-proved after clicking final rewrite step",
          3_000,
        );
        await verifyNewWorldIfOnChapter("Tactics/");

        // Ch. 8: Induction-and-Recursion + domino-chain
        const ch8Beacons = await clickTocPage(
          session.page,
          "induction-and-recursion",
          "Induction-and-Recursion/",
          { beaconTimeoutMs: 15_000 },
        );
        assert.ok(ch8Beacons >= 1, "Expected >= 1 beacon on TPIL4 Ch. 8");
        await assertParagraphOnlyUniqueBeacons(session.page, "T4-03:ch8");
        await assertVerbatimProseMatches(
          session.page,
          ctx.repoRoot,
          "tpil4",
          "induction-and-recursion",
          "T4-03:ch8",
        );
        assert.equal(
          await session.page
            .locator("[data-testid='lad-persona-prover']")
            .first()
            .getAttribute("aria-selected"),
          "true",
          "prover persona not preserved on Ch. 8",
        );

        assert.ok(dominoMatch, "No shipped TPIL4 Ch. 8 domino-chain concept found");
        await selectConceptOnCurrentPage(dominoMatch.entry.id);
        assert.equal(
          await stepToTemplateInPlayer(session.page, "lad-domino-chain"),
          true,
          `Expected lad-domino-chain on ${dominoMatch.entry.id} (prover)`,
        );
        const dominoStatus = session.page
          .locator(
            "[data-testid='lad-domino-chain'] .lad-domino-footer .lad-domino-status",
          )
          .first();
        await assertVisibleGuard(
          dominoStatus,
          `Expected .lad-domino-status visible on ${dominoMatch.entry.id}`,
          3_000,
        );
        const dominoTexts = new Set<string>();
        for (const labelRe of [/Break Base/i, /Break Step/i, /Push/i]) {
          const dominoBtn = session.page
            .locator("[data-testid='lad-domino-chain'] .lad-domino-btns button", {
              hasText: labelRe,
            })
            .first();
          await assertVisibleGuard(
            dominoBtn,
            `Expected domino-chain button matching ${labelRe} visible on ${dominoMatch.entry.id}`,
            3_000,
          );
          await dominoBtn.click();
          dominoTexts.add(
            stripInlineMarkdownAndNormalize(
              (await dominoStatus.textContent()) ?? "",
            ),
          );
        }
        assert.equal(
          dominoTexts.size,
          3,
          `Expected 3 distinct domino-chain footer statuses (Break Base / Break Step / Push), got ${JSON.stringify([...dominoTexts])}`,
        );
        await verifyNewWorldIfOnChapter("Induction-and-Recursion/");

        // Ch. 10: Type-Classes + adapter-socket
        const ch10Beacons = await clickTocPage(
          session.page,
          "type-classes",
          "Type-Classes/",
          { beaconTimeoutMs: 15_000 },
        );
        assert.ok(ch10Beacons >= 1, "Expected >= 1 beacon on TPIL4 Ch. 10");
        await assertParagraphOnlyUniqueBeacons(session.page, "T4-03:ch10");
        await assertVerbatimProseMatches(
          session.page,
          ctx.repoRoot,
          "tpil4",
          "type-classes",
          "T4-03:ch10",
        );
        assert.equal(
          await session.page
            .locator("[data-testid='lad-persona-prover']")
            .first()
            .getAttribute("aria-selected"),
          "true",
          "prover persona not preserved on Ch. 10",
        );

        assert.ok(socketMatch, "No shipped TPIL4 Ch. 10 adapter-socket concept found");
        await selectConceptOnCurrentPage(socketMatch.entry.id);
        assert.equal(
          await stepToTemplateInPlayer(session.page, "lad-adapter-socket"),
          true,
          `Expected lad-adapter-socket on ${socketMatch.entry.id}`,
        );
        const socketRoot = session.page
          .locator("[data-testid='lad-adapter-socket']")
          .first();
        const socketBtns = socketRoot.locator(".lad-peg-btn");
        const socketBtnCount = await socketBtns.count();
        assert.ok(socketBtnCount >= 2, "Expected >= 2 adapter-socket shelf chips");
        const socketStates = new Set<string>();
        socketStates.add(await snapshotContainerState(socketRoot));
        for (let i = 0; i < socketBtnCount; i++) {
          const btn = socketBtns.nth(i);
          if ((await btn.isVisible()) && (await btn.isEnabled())) {
            await btn.click();
            socketStates.add(await snapshotContainerState(socketRoot));
          }
        }
        assert.ok(
          socketStates.size >= 2,
          "Clicking adapter-socket chips on Ch. 10 did not change state",
        );
        await verifyNewWorldIfOnChapter("Type-Classes/");

        // Ch. 11: The-Conversion-Tactic-Mode
        const ch11Beacons = await clickTocPage(
          session.page,
          "the-conversion-tactic-mode",
          "The-Conversion-Tactic-Mode/",
          { beaconTimeoutMs: 15_000 },
        );
        assert.ok(ch11Beacons >= 1, "Expected >= 1 beacon on TPIL4 Ch. 11");
        await assertParagraphOnlyUniqueBeacons(session.page, "T4-03:ch11");
        await assertVerbatimProseMatches(
          session.page,
          ctx.repoRoot,
          "tpil4",
          "the-conversion-tactic-mode",
          "T4-03:ch11",
        );
        assert.equal(
          await session.page
            .locator("[data-testid='lad-persona-prover']")
            .first()
            .getAttribute("aria-selected"),
          "true",
          "prover persona not preserved on Ch. 11",
        );
        await verifyNewWorldIfOnChapter("The-Conversion-Tactic-Mode/");

        // Ch. 12: Axioms-and-Computation
        const ch12Beacons = await clickTocPage(
          session.page,
          "axioms-and-computation",
          "Axioms-and-Computation/",
          { beaconTimeoutMs: 15_000 },
        );
        assert.ok(ch12Beacons >= 1, "Expected >= 1 beacon on TPIL4 Ch. 12");
        await assertParagraphOnlyUniqueBeacons(session.page, "T4-03:ch12");
        await assertVerbatimProseMatches(
          session.page,
          ctx.repoRoot,
          "tpil4",
          "axioms-and-computation",
          "T4-03:ch12",
        );
        assert.equal(
          await session.page
            .locator("[data-testid='lad-persona-prover']")
            .first()
            .getAttribute("aria-selected"),
          "true",
          "prover persona not preserved on Ch. 12",
        );
        await verifyNewWorldIfOnChapter("Axioms-and-Computation/");

        if (!verifiedNewSvgWorld) {
          failures.push(
            `No shipped concept in TPIL4 Chapters 5-12 instantiates any of the 6 new illustrated SVG worlds (${ANALOGY_WORLD_TEMPLATES.join(", ")})`,
          );
        }

        // Resize Animations rail
        const resizer = session.page
          .locator("[data-testid='sideview-resizer']")
          .first();
        await assertVisibleGuard(
          resizer,
          "Expected sideview-resizer visible in Animations mode on Ch. 12",
          3_000,
        );
        const railCol = session.page.locator(".reader-stage-col").first();
        const widthBefore = (await railCol.boundingBox())?.width ?? 0;
        const ariaBefore = Number(await resizer.getAttribute("aria-valuenow"));
        await resizer.focus();
        await session.page.keyboard.press("ArrowLeft");
        await session.page.keyboard.press("ArrowLeft");
        const widthAfter = (await railCol.boundingBox())?.width ?? 0;
        const ariaAfter = Number(await resizer.getAttribute("aria-valuenow"));
        const persistedWidth = Number(
          await session.page.evaluate(() =>
            window.localStorage.getItem("lad-side-width"),
          ),
        );
        assert.ok(
          widthAfter > widthBefore && ariaAfter > ariaBefore,
          `Expected ArrowLeft x2 on Animations resizer to widen rail (width ${widthBefore} -> ${widthAfter}, aria ${ariaBefore} -> ${ariaAfter})`,
        );
        assert.ok(
          persistedWidth >= RESIZER_BOUNDS.min &&
            persistedWidth <= RESIZER_BOUNDS.max,
          `Persisted lad-side-width (${persistedWidth}) out of bounds [${RESIZER_BOUNDS.min}, ${RESIZER_BOUNDS.max}]`,
        );

        session.assertZeroErrors("T4-03");
        assert.equal(
          failures.length,
          0,
          `T4-03 Theorem Prover TPIL4 Ch. 5-12 journey shortfalls:\n- ${failures.join("\n- ")}`,
        );
      });
    },
  },
  {
    id: "T4-04",
    tier: 4,
    features: ["F01", "F02", "F04", "F11", "F12"],
    title: "Standalone TPIL4 Site (dist-tpil4/) Full Deployment Journey",
    async run(ctx) {
      const tpil4BaseUrl = await ctx.getSiteUrl("tpil4");
      const prunedResp = await fetch(
        `${tpil4BaseUrl}/synced-books/fpil/manifest.json`,
      );
      assert.equal(
        prunedResp.status,
        404,
        `Expected pruned FPIL manifest on dist-tpil4/ to return 404, got ${prunedResp.status}`,
      );

      await ctx.withPage({ site: "tpil4" }, async (session) => {
        await session.goto("/?book=fpil&noautoboot=1");
        await waitForVersoProseReady(session.page);

        assert.equal(
          await session.page.evaluate(() => window.crossOriginIsolated),
          true,
          "Expected window.crossOriginIsolated === true on standalone dist-tpil4/",
        );
        await session.page.waitForFunction(
          () => new URL(window.location.href).searchParams.get("book") === null,
          undefined,
          { timeout: 5_000 },
        );
        assert.equal(
          await session.page.locator("[data-testid='switch-book-tpil4']").count(),
          0,
          "Expected switch-book-tpil4 hidden on standalone dist-tpil4/",
        );
        assert.equal(
          await session.page.locator("[data-testid='switch-book-fpil']").count(),
          0,
          "Expected switch-book-fpil hidden on standalone dist-tpil4/",
        );
        const sisterLink = session.page.locator(
          "[data-testid='sister-book-link']",
        );
        await assertVisibleGuard(
          sisterLink,
          "Expected sister-book-link visible on standalone dist-tpil4/",
          5_000,
        );
        assert.equal(
          await sisterLink.getAttribute("href"),
          DEDICATED_SITE_URLS.fpil,
        );
        assert.equal(
          await session.page
            .locator("[data-testid='sideview-tab-qed64']")
            .getAttribute("aria-selected"),
          "true",
        );
        assert.equal(
          await session.page.locator(".sideview-tab").count(),
          2,
        );

        // Browse Ch. 1 -> Ch. 2 -> Ch. 7 via TOC
        const chapters: ReadonlyArray<{ slug: string; pagePath: string }> = [
          { slug: "introduction", pagePath: "Introduction/" },
          { slug: "dependent-type-theory", pagePath: "Dependent-Type-Theory/" },
          { slug: "inductive-types", pagePath: "Inductive-Types/" },
        ];
        for (const ch of chapters) {
          const count = await clickTocPage(session.page, ch.slug, ch.pagePath, {
            beaconTimeoutMs: 15_000,
          });
          assert.ok(
            count >= 1,
            `Expected >= 1 beacon on standalone TPIL4 ${ch.pagePath}, got ${count}`,
          );
          await assertVerbatimProseMatches(
            session.page,
            ctx.repoRoot,
            "tpil4",
            ch.slug,
            `T4-04:${ch.slug}`,
          );
        }

        // Verify #sectionId hash deep-link on Ch. 7 (#inductive-families)
        await session.goto(
          "/?page=Inductive-Types%2F&noautoboot=1#inductive-families",
        );
        await waitForVersoProseReady(session.page);
        await session.page.waitForFunction(
          () => {
            const target = document.getElementById("inductive-families");
            if (!target) return false;
            const top = target.getBoundingClientRect().top;
            return (
              top >= -150 && top <= window.innerHeight && window.scrollY > 0
            );
          },
          undefined,
          { timeout: 10_000 },
        );

        // Open Studio within the SAME session on standalone dist-tpil4/
        await openStudio(session.page, session.baseUrl);
        assert.ok(
          (await session.page.locator("button.studio-item").count()) >= 1,
          "Expected >= 1 concept in standalone TPIL4 Studio",
        );
        await assertVisibleGuard(
          session.page.locator("[data-testid='lad-stage-player']").first(),
          "Expected StagePlayer visible in standalone TPIL4 Studio",
          10_000,
        );
        assert.equal(
          await session.page
            .locator("[data-testid='sister-book-link']")
            .getAttribute("href"),
          DEDICATED_SITE_URLS.fpil,
        );
        assert.equal(
          await session.page.locator("[data-testid='switch-book-tpil4']").count(),
          0,
        );
        const kickers = await session.page
          .locator(".studio-item-kicker")
          .allTextContents();
        assert.ok(
          kickers.length >= 1 &&
            kickers.every((k) => k.trim().toUpperCase().startsWith("TPIL4")),
          `Expected all standalone TPIL4 Studio items to belong to TPIL4, saw kickers: ${kickers.slice(0, 5).join(", ")}`,
        );

        session.assertZeroMathlibRequests("T4-04");
        session.assertZeroErrors("T4-04");
      });
    },
  },
  {
    id: "T4-05",
    tier: 4,
    features: ["F01", "F02", "F04", "F08", "F11", "F12"],
    title: "Standalone FPIL Site (dist-fpil/) Full Deployment Journey",
    async run(ctx) {
      const fpilBaseUrl = await ctx.getSiteUrl("fpil");
      const prunedResp = await fetch(
        `${fpilBaseUrl}/synced-books/tpil4/manifest.json`,
      );
      assert.equal(
        prunedResp.status,
        404,
        `Expected pruned TPIL4 manifest on dist-fpil/ to return 404, got ${prunedResp.status}`,
      );

      await ctx.withPage({ site: "fpil" }, async (session) => {
        const failures: string[] = [];

        await session.goto("/?book=tpil4&noautoboot=1");
        await waitForVersoProseReady(session.page);

        assert.equal(
          await session.page.evaluate(() => window.crossOriginIsolated),
          true,
          "Expected window.crossOriginIsolated === true on standalone dist-fpil/",
        );
        await session.page.waitForFunction(
          () => new URL(window.location.href).searchParams.get("book") === null,
          undefined,
          { timeout: 5_000 },
        );
        assert.equal(
          await session.page.locator("[data-testid='switch-book-tpil4']").count(),
          0,
        );
        assert.equal(
          await session.page.locator("[data-testid='switch-book-fpil']").count(),
          0,
        );
        const sisterLink = session.page.locator(
          "[data-testid='sister-book-link']",
        );
        await assertVisibleGuard(
          sisterLink,
          "Expected sister-book-link visible on standalone dist-fpil/",
          5_000,
        );
        assert.equal(
          await sisterLink.getAttribute("href"),
          DEDICATED_SITE_URLS.tpil4,
        );
        assert.equal(
          await session.page
            .locator("[data-testid='sideview-tab-qed64']")
            .getAttribute("aria-selected"),
          "true",
        );

        // Browse newly covered FPIL chapters via TOC
        const newlyCovered: ReadonlyArray<{
          slug: string;
          pagePath: string;
          parentChapterTitle?: string;
          checkVerbatim: boolean;
        }> = [
          {
            slug: "introduction",
            pagePath: "Introduction/",
            checkVerbatim: true,
          },
          {
            slug: "getting-to-know-lean--characters-strings-and-slices",
            pagePath: "Getting-to-Know-Lean/Characters___-Strings___-and-Slices/",
            parentChapterTitle: "Getting to Know Lean",
            checkVerbatim: true,
          },
          {
            slug: "monad-transformers--more-do-features",
            pagePath: "Monad-Transformers/More-do-Features/",
            parentChapterTitle: "Monad Transformers",
            checkVerbatim: false,
          },
          {
            slug: "programming-proving-and-performance--bounded-numbers",
            pagePath:
              "Programming___-Proving___-and-Performance/Bounded-Numbers/",
            parentChapterTitle: "Programming, Proving, and Performance",
            checkVerbatim: false,
          },
        ];

        for (const ch of newlyCovered) {
          const count = await clickTocPage(session.page, ch.slug, ch.pagePath, {
            parentChapterTitle: ch.parentChapterTitle,
            beaconTimeoutMs: 3_000,
          });
          if (ch.checkVerbatim) {
            await assertVerbatimProseMatches(
              session.page,
              ctx.repoRoot,
              "fpil",
              ch.slug,
              `T4-05:${ch.slug}`,
            );
          }
          if (count < 1) {
            failures.push(
              `Standalone dist-fpil/ newly covered page ${ch.pagePath} rendered ${count} beacons (expected >= 1)`,
            );
          } else {
            await assertParagraphOnlyUniqueBeacons(
              session.page,
              `T4-05:${ch.slug}`,
            );
          }
        }

        // Interact with memory-lab across ALL 3 modes (refcount, stack-order, layout)
        const memoryLabStops: ReadonlyArray<{
          mode: string;
          slug: string;
          pagePath: string;
          parentChapterTitle: string;
          conceptId: string;
        }> = [
          {
            mode: "refcount",
            slug: "programming-proving-and-performance--insertion-sort-and-array-mutation",
            pagePath:
              "Programming___-Proving___-and-Performance/Insertion-Sort-and-Array-Mutation/",
            parentChapterTitle: "Programming, Proving, and Performance",
            conceptId: "fpil-dense-rc-inplace",
          },
          {
            mode: "stack-order",
            slug: "monad-transformers--ordering-monad-transformers",
            pagePath: "Monad-Transformers/Ordering-Monad-Transformers/",
            parentChapterTitle: "Monad Transformers",
            conceptId: "fpil-dense-transformer-order",
          },
          {
            mode: "layout",
            slug: "overloading-and-type-classes--arrays-and-indexing",
            pagePath: "Overloading-and-Type-Classes/Arrays-and-Indexing/",
            parentChapterTitle: "Overloading and Type Classes",
            conceptId: "fpil-dense-arrays-layout",
          },
        ];

        for (const stop of memoryLabStops) {
          const count = await clickTocPage(
            session.page,
            stop.slug,
            stop.pagePath,
            {
              parentChapterTitle: stop.parentChapterTitle,
              beaconTimeoutMs: 15_000,
            },
          );
          assert.ok(
            count >= 1,
            `Expected >= 1 beacon on ${stop.pagePath} for memory-lab ${stop.mode}`,
          );
          const beacon = session.page.locator(
            `[data-testid='lad-beacon-${stop.conceptId}']`,
          );
          await assertVisibleGuard(
            beacon,
            `Expected lad-beacon-${stop.conceptId} on ${stop.pagePath}`,
            5_000,
          );
          await beacon.first().click();

          const foundLab = await stepToTemplateInPlayer(
            session.page,
            "lad-memory-lab",
          );
          assert.equal(
            foundLab,
            true,
            `Expected lad-memory-lab on ${stop.conceptId} (${stop.mode})`,
          );

          const labRoot = session.page
            .locator("[data-testid='lad-memory-lab']")
            .first();
          const controls = labRoot.locator("button, [role='button']");
          const controlCount = await controls.count();
          assert.ok(
            controlCount >= 2,
            `Expected >= 2 interactive controls in memory-lab (${stop.mode}), got ${controlCount}`,
          );
          const states = new Set<string>();
          states.add(await snapshotContainerState(labRoot));
          for (let i = 0; i < controlCount && i < 6; i++) {
            const ctrl = controls.nth(i);
            if ((await ctrl.isVisible()) && (await ctrl.isEnabled())) {
              await ctrl.click();
              states.add(await snapshotContainerState(labRoot));
            }
          }
          assert.ok(
            states.size >= 2,
            `memory-lab (${stop.mode}) chips on ${stop.conceptId} did not produce >= 2 visual states`,
          );
        }

        session.assertZeroMathlibRequests("T4-05");
        session.assertZeroErrors("T4-05");
        assert.equal(
          failures.length,
          0,
          `T4-05 Standalone FPIL journey shortfalls:\n- ${failures.join("\n- ")}`,
        );
      });
    },
  },
  {
    id: "T4-06",
    tier: 4,
    features: ["F04", "F05", "F06", "F07", "F11"],
    title: "Animation Studio Power-User Inspection & Authoring Journey",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");

      await ctx.withPage({ site: "hub" }, async (session) => {
        const failures: string[] = [];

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
        if (initialCount < CONTENT_TARGETS.totalConcepts) {
          failures.push(
            `Studio catalog ships ${initialCount} concepts (target >= ${CONTENT_TARGETS.totalConcepts})`,
          );
        }

        // 1. Search filter
        const searchInput = getStudioSearchInput(session.page);
        await assertVisibleGuard(
          searchInput,
          "Expected Studio search input visible",
          3_000,
        );
        await searchInput.fill("monad");
        const monadCount = await items.count();
        assert.ok(
          monadCount > 0 && monadCount < initialCount,
          `Expected search 'monad' to narrow concepts (got ${monadCount} of ${initialCount})`,
        );
        await searchInput.fill("");
        assert.equal(
          await items.count(),
          initialCount,
          "Clearing Studio search input did not restore initial concept count",
        );

        // 2. Template dropdown filter (including all 6 new SVG worlds)
        const tplFilter = getStudioTemplateFilter(session.page);
        await assertVisibleGuard(
          tplFilter,
          "Expected Studio template filter dropdown visible",
          3_000,
        );
        const optionValues = await tplFilter
          .locator("option")
          .evaluateAll((opts) =>
            opts.map((o) => (o as HTMLOptionElement).value),
          );
        for (const worldTpl of ANALOGY_WORLD_TEMPLATES) {
          assert.ok(
            optionValues.includes(worldTpl),
            `Studio template filter missing <option value="${worldTpl}">`,
          );
        }

        await tplFilter.selectOption("shape-sorter");
        const sorterCount = await items.count();
        assert.ok(
          sorterCount > 0 && sorterCount < initialCount,
          `Filtering by shape-sorter yielded ${sorterCount} of ${initialCount}`,
        );

        // Test new SVG world filter option
        const populatedWorld = ANALOGY_WORLD_TEMPLATES.find((tpl) =>
          Boolean(findShippedTemplateStep(catalog, tpl)),
        );
        const selectedWorld: AnalogyWorldTemplateId =
          populatedWorld ?? "balance-scale";
        await tplFilter.selectOption(selectedWorld);
        const worldItemCount = await items.count();
        if (worldItemCount >= 1) {
          await items.first().click();
          const tplTestId = TEMPLATE_TEST_IDS[selectedWorld];

          // StudioView filters by union of templates across all 4 personas: check current (beginner) first, then cycle personas
          let foundWorldOnPersona: PersonaId | null = null;
          if (await stepToTemplateInPlayer(session.page, tplTestId)) {
            foundWorldOnPersona = "beginner";
          } else {
            for (const p of PERSONA_IDS) {
              if (p === "beginner") continue;
              const pBtn = session.page
                .locator(
                  `[data-testid='lad-stage-player'] [data-testid='lad-persona-${p}']`,
                )
                .first();
              if ((await pBtn.count()) > 0 && (await pBtn.isVisible())) {
                await pBtn.click();
                if (await stepToTemplateInPlayer(session.page, tplTestId)) {
                  foundWorldOnPersona = p;
                  break;
                }
              }
            }
          }
          assert.ok(
            foundWorldOnPersona !== null,
            `Expected ${tplTestId} visible across personas (${PERSONA_IDS.join(", ")}) after filtering Studio by ${selectedWorld}`,
          );
          const worldRoot = session.page
            .locator(`[data-testid='${tplTestId}']`)
            .first();
          assert.ok(
            (await worldRoot.locator("svg").count()) >= 1,
            `Filtered SVG world ${selectedWorld} rendered 0 <svg> elements`,
          );
          const svgBox = await worldRoot.locator("svg").first().boundingBox();
          assert.ok(
            svgBox && svgBox.width >= 20 && svgBox.height >= 20,
            `Filtered SVG world ${selectedWorld} did not render >= 20x20 inline <svg>`,
          );
          if (foundWorldOnPersona !== "beginner") {
            const begBtn = session.page
              .locator(
                "[data-testid='lad-stage-player'] [data-testid='lad-persona-beginner']",
              )
              .first();
            if ((await begBtn.count()) > 0 && (await begBtn.isVisible())) {
              await begBtn.click();
            }
          }
        } else {
          await assertVisibleGuard(
            session.page.locator("[data-testid='studio-empty-state']"),
            "Expected graceful [data-testid='studio-empty-state'] when 0 concepts match world filter",
            3_000,
          );
          failures.push(
            `0 of ${initialCount} shipped Studio concepts instantiate any of the 6 new illustrated SVG worlds (${ANALOGY_WORLD_TEMPLATES.join(", ")})`,
          );
        }

        await tplFilter.selectOption("all");
        assert.equal(
          await items.count(),
          initialCount,
          "Resetting template filter to 'all' did not restore full Studio list",
        );

        // 3. Compare-4 grid
        const compareBtn = session.page.locator(
          "[data-testid='studio-compare-btn']",
        );
        await compareBtn.click();
        const compareGrid = session.page.locator(
          "[data-testid='studio-compare-grid']",
        );
        await assertVisibleGuard(
          compareGrid,
          "Expected studio-compare-grid visible",
          5_000,
        );
        const comparePlayers = compareGrid.locator(
          "[data-testid='lad-stage-player']",
        );
        assert.equal(
          await comparePlayers.count(),
          4,
          "Expected 4 persona StagePlayers in Compare-4 grid",
        );
        for (let i = 0; i < 4; i++) {
          const title = stripInlineMarkdownAndNormalize(
            (await comparePlayers
              .nth(i)
              .locator(".lad-stage-title")
              .first()
              .textContent()) ?? "",
          );
          const caption = stripInlineMarkdownAndNormalize(
            (await comparePlayers
              .nth(i)
              .locator("[data-testid='lad-step-caption']")
              .first()
              .textContent()) ?? "",
          );
          assert.ok(
            title.length > 0 && caption.length > 0,
            `Compare-4 card #${i} has empty title/caption`,
          );
        }
        await compareBtn.click();

        // 4. Live JSON editor negative rejection + valid AnalogyFrame & stepBadge live edit
        const badSyntaxStatus = await applyStudioJson(
          session.page,
          "{ broken json",
        );
        assert.equal(
          badSyntaxStatus.includes("Valid Scene Schema"),
          false,
          `Invalid JSON syntax unexpectedly validated: "${badSyntaxStatus}"`,
        );

        const badSchemaFixture = buildStudioExplanationFixture({
          analogy: { world: "", setting: "invalid empty world" },
        });
        const badSchemaStatus = await applyStudioJson(
          session.page,
          JSON.stringify(badSchemaFixture, null, 2),
        );
        assert.equal(
          badSchemaStatus.includes("Valid Scene Schema"),
          false,
          `Schema-invalid empty analogy.world unexpectedly validated: "${badSchemaStatus}"`,
        );

        const validFixture = buildStudioExplanationFixture({
          title: "Studio Authoring Analogy Edit",
          caption: "Verified live AnalogyFrame and stepBadge rendering.",
          stepBadge: "Step 1 · Everyday Setup",
          analogy: {
            world: "Parcel Sorting Counter",
            setting: "Every parcel fits strictly into its matching typed chute.",
            icon: "parcel",
            bridge: [
              { realLife: "Typed chute", inLean: "Type", familiar: "Interface" },
              {
                realLife: "Barcode label",
                inLean: ": Nat",
                familiar: "Annotation",
              },
            ],
          },
        });
        const validStatus = await applyStudioJson(
          session.page,
          JSON.stringify(validFixture, null, 2),
        );
        assert.ok(
          validStatus.includes("Valid Scene Schema"),
          `Valid AnalogyFrame + stepBadge JSON failed validation: "${validStatus}"`,
        );

        await stepStagePlayerToIndex(session.page, 0);
        const liveTitle = stripInlineMarkdownAndNormalize(
          (await session.page
            .locator("[data-testid='lad-stage-player'] .lad-stage-title")
            .first()
            .textContent()) ?? "",
        );
        assert.equal(liveTitle, "Studio Authoring Analogy Edit");

        const liveFrame = session.page
          .locator("[data-testid='lad-analogy-frame']")
          .first();
        await assertVisibleGuard(
          liveFrame,
          "Expected lad-analogy-frame visible after live Studio JSON edit",
          5_000,
        );
        const liveFrameText = stripInlineMarkdownAndNormalize(
          (await liveFrame.textContent()) ?? "",
        );
        assert.ok(
          liveFrameText.toLowerCase().includes("parcel sorting counter") &&
            liveFrameText
              .toLowerCase()
              .includes("every parcel fits strictly into its matching typed chute.") &&
            liveFrameText.includes("↔"),
          `Live AnalogyFrame text missing authored world/setting/bridge: "${liveFrameText}"`,
        );
        assert.ok(
          (await liveFrame.locator("svg").count()) >= 1,
          "Live AnalogyFrame missing inline SVG world icon",
        );
        assert.equal(
          await liveFrame.locator("img").count(),
          0,
          "Live AnalogyFrame rendered forbidden <img>",
        );

        const liveBadge = session.page
          .locator("[data-testid='lad-step-badge']")
          .first();
        await assertVisibleGuard(
          liveBadge,
          "Expected lad-step-badge visible after live Studio JSON edit",
          5_000,
        );
        assert.equal(
          stripInlineMarkdownAndNormalize(
            (await liveBadge.textContent()) ?? "",
          ).toLowerCase(),
          "step 1 · everyday setup",
        );

        session.assertZeroErrors("T4-06");
        assert.equal(
          failures.length,
          0,
          `T4-06 Studio Power-User journey shortfalls:\n- ${failures.join("\n- ")}`,
        );
      });
    },
  },
  {
    id: "T4-07",
    tier: 4,
    features: ["F05", "F08", "F10", "F11", "F13"],
    title: "Mobile (390x844) + Dark Mode + Reduced Motion Learner Journey",
    async run(ctx) {
      await ctx.withPage(
        {
          site: "hub",
          viewport: MOBILE_VIEWPORT,
          deviceScaleFactor: 2,
          reducedMotion: "reduce",
        },
        async (session) => {
          const failures: string[] = [];

          await session.goto("/?noautoboot=1");
          await waitForVersoProseReady(session.page);
          await assertMobileOverflowOk(session.page, "T4-07:landing");

          // 1. Toggle Dark Mode
          const themeToggle = session.page.locator(
            "[data-testid='theme-toggle']",
          );
          await assertVisibleGuard(
            themeToggle,
            "Expected theme-toggle button visible on mobile",
            5_000,
          );
          const currentTheme = await session.page.evaluate(
            () => document.documentElement.dataset.theme ?? "light",
          );
          if (currentTheme !== "dark") {
            await themeToggle.click();
          }
          assert.equal(
            await session.page.evaluate(
              () => document.documentElement.dataset.theme,
            ),
            "dark",
            "Expected data-theme='dark' after clicking theme-toggle on mobile",
          );
          assert.equal(
            await session.page.evaluate(() =>
              window.localStorage.getItem("lad-theme"),
            ),
            "dark",
          );

          // 2. Switch to FPIL
          await session.page
            .locator("[data-testid='switch-book-fpil']")
            .click();
          await session.page.waitForFunction(
            () =>
              document
                .querySelector("[data-testid='switch-book-fpil']")
                ?.classList.contains("is-active") ?? false,
            undefined,
            { timeout: 10_000 },
          );
          await waitForVersoProseReady(session.page);

          // 3. Open Mobile TOC drawer, expand parent chapter, navigate to Ch. 8.6
          const ch86Beacons = await clickTocPage(
            session.page,
            "programming-proving-and-performance--insertion-sort-and-array-mutation",
            "Programming___-Proving___-and-Performance/Insertion-Sort-and-Array-Mutation/",
            {
              parentChapterTitle: "Programming, Proving, and Performance",
              mobile: true,
              beaconTimeoutMs: 15_000,
            },
          );
          assert.ok(
            ch86Beacons >= 1,
            `Expected >= 1 beacon on mobile FPIL Ch. 8.6, got ${ch86Beacons}`,
          );

          // 4. Tap beacon -> strictly scope all interactions to .lad-inline-mobile-slot
          const rcBeacon = session.page.locator(
            "[data-testid='lad-beacon-fpil-dense-rc-inplace']",
          );
          await assertVisibleGuard(
            rcBeacon,
            "Expected lad-beacon-fpil-dense-rc-inplace on FPIL Ch. 8.6",
            5_000,
          );
          await rcBeacon.first().click();

          const mobilePlayer = session.page
            .locator(".lad-inline-mobile-slot [data-testid='lad-stage-player']")
            .first();
          await assertVisibleGuard(
            mobilePlayer,
            "Expected .lad-inline-mobile-slot [data-testid='lad-stage-player'] visible on mobile",
            10_000,
          );
          await pauseStagePlayerIfPlaying(session.page, mobilePlayer);

          assert.equal(
            await mobilePlayer
              .locator("[data-testid='lad-persona-beginner']")
              .getAttribute("aria-selected"),
            "true",
            "Expected beginner persona active by default inside mobilePlayer",
          );

          // 5. Interact with Beginner jargon-free memory-lab inside mobilePlayer
          const foundLab = await stepToTemplateInPlayer(
            session.page,
            "lad-memory-lab",
            mobilePlayer,
          );
          assert.equal(
            foundLab,
            true,
            "Expected lad-memory-lab inside mobilePlayer on fpil-dense-rc-inplace",
          );
          const mobileLab = mobilePlayer
            .locator("[data-testid='lad-memory-lab']")
            .first();

          const initText = stripInlineMarkdownAndNormalize(
            (await mobilePlayer.textContent()) ?? "",
          );
          const initLeaks = findForbiddenBeginnerJargon(initText);
          if (initLeaks.length > 0) {
            failures.push(
              `Mobile Beginner memory-lab initial state leaked forbidden jargon: ${initLeaks.join(", ")}`,
            );
          }

          const chips = mobileLab.locator("button.lad-mini-chip");
          const chipCount = await chips.count();
          assert.ok(
            chipCount >= 2,
            `Expected >= 2 button.lad-mini-chip controls in mobile memory-lab, got ${chipCount}`,
          );
          const states = new Set<string>();
          states.add(await snapshotContainerState(mobileLab));
          for (let i = 0; i < chipCount; i++) {
            const chip = chips.nth(i);
            if ((await chip.isVisible()) && (await chip.isEnabled())) {
              await chip.click();
              const toggledText = stripInlineMarkdownAndNormalize(
                (await mobilePlayer.textContent()) ?? "",
              );
              const toggledLeaks = findForbiddenBeginnerJargon(toggledText);
              if (toggledLeaks.length > 0) {
                failures.push(
                  `Mobile Beginner memory-lab chip #${i} leaked forbidden jargon: ${toggledLeaks.join(", ")}`,
                );
              }
              states.add(await snapshotContainerState(mobileLab));
            }
          }
          assert.ok(
            states.size >= 2,
            "Mobile memory-lab chips did not visibly update state",
          );

          const begOverflow = await measureMobileOverflow(session.page);
          if (begOverflow > MOBILE_MAX_OVERFLOW_PX) {
            failures.push(
              `[T4-07:beginner-lab] Horizontal overflow ${begOverflow}px exceeds ${MOBILE_MAX_OVERFLOW_PX}px at ${MOBILE_VIEWPORT.width}px viewport`,
            );
          }
          assert.equal(
            await mobilePlayer
              .locator("svg animate, svg animateMotion, svg animateTransform")
              .count(),
            0,
            "Active SMIL <animate*> detected in mobilePlayer under prefers-reduced-motion: reduce",
          );

          // 6. Switch to fp persona inside mobilePlayer
          const fpBtn = mobilePlayer.locator("[data-testid='lad-persona-fp']");
          await fpBtn.click();
          assert.equal(await fpBtn.getAttribute("aria-selected"), "true");
          assert.equal(
            await session.page.evaluate(() =>
              window.localStorage.getItem("lad-persona"),
            ),
            "fp",
            "Expected localStorage['lad-persona'] === 'fp' after mobile switch",
          );
          await pauseStagePlayerIfPlaying(session.page, mobilePlayer);

          const fpTitle = stripInlineMarkdownAndNormalize(
            (await mobilePlayer
              .locator(".lad-stage-title")
              .first()
              .textContent()) ?? "",
          );
          const fpCaption = stripInlineMarkdownAndNormalize(
            (await mobilePlayer
              .locator("[data-testid='lad-step-caption']")
              .first()
              .textContent()) ?? "",
          );
          assert.ok(
            fpTitle.length > 0 && fpCaption.length > 0,
            "Expected non-empty title & caption after switching to fp persona on mobile",
          );

          const fpOverflow = await measureMobileOverflow(session.page);
          if (fpOverflow > MOBILE_MAX_OVERFLOW_PX) {
            failures.push(
              `[T4-07:fp-persona] Horizontal overflow ${fpOverflow}px exceeds ${MOBILE_MAX_OVERFLOW_PX}px at ${MOBILE_VIEWPORT.width}px viewport`,
            );
          }
          assert.equal(
            await session.page
              .locator("svg animate, svg animateMotion, svg animateTransform")
              .count(),
            0,
            "Active SMIL <animate*> detected page-wide under prefers-reduced-motion: reduce",
          );

          session.assertZeroErrors("T4-07");
          assert.equal(
            failures.length,
            0,
            `T4-07 Mobile + Dark + Reduced Motion shortfalls:\n- ${failures.join("\n- ")}`,
          );
        },
      );
    },
  },
  {
    id: "T4-08",
    tier: 4,
    features: ["F02", "F12", "F13"],
    title: "Chrome MV3 Extension Full Workflow (apps/extension/dist)",
    async run(ctx) {
      await ctx.withExtension(async (ext) => {
        assert.ok(
          ext.extId.length > 0,
          "MV3 extension service worker did not resolve a non-empty extId",
        );

        // Part 1: Official TPIL4 page + Shadow DOM animation rail collapse -> beacon re-open
        const docPage = await ext.context.newPage();
        const docTracker = attachExtensionErrorTracker(docPage);
        try {
          const officialUrl = await fulfillOfficialBookPageFromLocal(
            docPage,
            ctx.repoRoot,
            "tpil4",
            "dependent-type-theory",
          );
          await docPage.goto(officialUrl, {
            waitUntil: "domcontentloaded",
            timeout: 20_000,
          });
          await docPage
            .locator("#lad-ext-shadow-host")
            .waitFor({ state: "attached", timeout: 15_000 });
          await docPage
            .locator(".lad-ext-beacon")
            .first()
            .waitFor({ state: "visible", timeout: 15_000 });

          const injected = await docPage.evaluate(() => {
            const host = document.querySelector("#lad-ext-shadow-host");
            const sr = host?.shadowRoot ?? null;
            return {
              hasHost: Boolean(host),
              hasOpenShadowRoot: Boolean(sr),
              styleCount: sr ? sr.querySelectorAll("style").length : 0,
              beaconCount: document.querySelectorAll(".lad-ext-beacon").length,
              qedBtnCount: document.querySelectorAll(".lad-ext-qed-btn").length,
            };
          });
          assert.equal(injected.hasHost, true, "Missing #lad-ext-shadow-host");
          assert.equal(
            injected.hasOpenShadowRoot,
            true,
            "Shadow DOM root is not open/attached",
          );
          assert.ok(
            injected.styleCount >= 1,
            `Expected >= 1 <style> inside Shadow DOM, got ${injected.styleCount}`,
          );
          assert.ok(
            injected.beaconCount >= 1,
            `Expected >= 1 .lad-ext-beacon injected on official TPIL4 page, got ${injected.beaconCount}`,
          );
          assert.ok(
            injected.qedBtnCount >= 1,
            `Expected >= 1 .lad-ext-qed-btn injected on official TPIL4 page, got ${injected.qedBtnCount}`,
          );

          // Non-tautological rail re-open: first collapse default-open rail via "Hide"
          const hideBtn = docPage
            .locator("#lad-ext-shadow-host .lad-rail-header-strip button", {
              hasText: /^Hide$/i,
            })
            .first();
          await assertVisibleGuard(
            hideBtn,
            "Expected Shadow DOM rail header 'Hide' button visible before testing collapse -> beacon re-open",
            5_000,
          );
          await hideBtn.click();

          await assertVisibleGuard(
            docPage
              .locator("#lad-ext-shadow-host [data-testid='lad-ext-expand']")
              .first(),
            "Expected [data-testid='lad-ext-expand'] visible after hiding Shadow DOM rail",
            5_000,
          );
          assert.equal(
            await docPage.evaluate(() =>
              document.documentElement.classList.contains("lad-ext-rail-open"),
            ),
            false,
            "Expected html.lad-ext-rail-open === false after collapsing rail",
          );

          // Click host-page prose beacon to prove it genuinely re-opens the Shadow DOM rail
          const beacons = docPage.locator(".lad-ext-beacon");
          const targetBeacon =
            (await beacons.count()) >= 2 ? beacons.nth(1) : beacons.first();
          await targetBeacon.click();

          await docPage.waitForFunction(
            () => {
              const host = document.querySelector("#lad-ext-shadow-host");
              const sr = host?.shadowRoot;
              if (!sr) return false;
              const openClass =
                document.documentElement.classList.contains(
                  "lad-ext-rail-open",
                );
              const shell = sr.querySelector(".lad-rail-shell");
              const stage = sr.querySelector(
                "[data-testid='lad-companion-stage']",
              );
              const player = sr.querySelector(
                "[data-testid='lad-stage-player']",
              );
              const expandBtn = sr.querySelector(
                "[data-testid='lad-ext-expand']",
              );
              const pinnedP = document.querySelector(
                'p[data-lad-ext-pinned="true"][data-lad-ext-active="true"]',
              );
              return Boolean(
                openClass && shell && stage && player && !expandBtn && pinnedP,
              );
            },
            undefined,
            { timeout: 10_000 },
          );

          const reopenedTitle = await docPage.evaluate(() => {
            const sr = document.querySelector(
              "#lad-ext-shadow-host",
            )?.shadowRoot;
            const titleEl = sr?.querySelector(".lad-stage-title");
            return (titleEl?.textContent ?? "").trim();
          });
          assert.ok(
            reopenedTitle.length > 0,
            "Expected non-empty .lad-stage-title in re-opened Shadow DOM rail",
          );

          // Interact inside Shadow DOM rail (switch persona to oop)
          const shadowOopBtn = docPage
            .locator("#lad-ext-shadow-host [data-testid='lad-persona-oop']")
            .first();
          await assertVisibleGuard(
            shadowOopBtn,
            "Expected lad-persona-oop visible inside Shadow DOM rail",
            5_000,
          );
          await shadowOopBtn.click();
          assert.equal(
            await shadowOopBtn.getAttribute("aria-selected"),
            "true",
            "Clicking lad-persona-oop inside Shadow DOM did not set aria-selected='true'",
          );

          docTracker.assertClean("T4-08:docPage");
        } finally {
          await docPage.close().catch(() => undefined);
        }

        // Part 2: Sidepanel workflow in the SAME extension context (pre-attach tracker before openSidepanel)
        const spTrackersByPage = new Map<Page, ExtensionPageErrorTracker>();
        const onSidepanelPage = (p: Page): void => {
          if (!spTrackersByPage.has(p)) {
            spTrackersByPage.set(p, attachExtensionErrorTracker(p));
          }
        };
        ext.context.on("page", onSidepanelPage);
        let sp: Page;
        try {
          sp = await ext.openSidepanel({ stubEmbed: true });
        } finally {
          ext.context.off("page", onSidepanelPage);
        }
        const spTracker =
          spTrackersByPage.get(sp) ?? attachExtensionErrorTracker(sp);
        try {
          assert.equal(
            await sp.evaluate(() => window.crossOriginIsolated),
            true,
            "Expected MV3 sidepanel window.crossOriginIsolated === true",
          );
          const tabQed = sp.locator("[data-testid='sp-tab-qed64']");
          const tabAnim = sp.locator("[data-testid='sp-tab-animations']");
          const spIframe = sp.locator("[data-testid='sp-qed64-iframe']");

          assert.equal(await tabQed.getAttribute("aria-selected"), "true");
          await assertVisibleGuard(
            spIframe,
            "Expected sp-qed64-iframe visible in sidepanel",
            10_000,
          );
          const spSrc = (await spIframe.getAttribute("src")) ?? "";
          assert.ok(
            spSrc.includes("env=init") && !/mathlib/i.test(spSrc),
            `Expected sidepanel iframe init-only without Mathlib, got: ${spSrc}`,
          );

          await tabAnim.click();
          assert.equal(await tabAnim.getAttribute("aria-selected"), "true");
          await assertVisibleGuard(
            sp.locator("[data-testid='lad-companion-stage']"),
            "Expected lad-companion-stage visible on sidepanel Animations tab",
            10_000,
          );
          await assertVisibleGuard(
            sp.locator("[data-testid='lad-stage-player']").first(),
            "Expected lad-stage-player visible on sidepanel Animations tab",
            10_000,
          );
          assert.equal(
            await spIframe.count(),
            1,
            "Expected sp-qed64-iframe to remain mounted while viewing Animations tab",
          );

          await tabQed.click();
          assert.equal(await tabQed.getAttribute("aria-selected"), "true");
          await assertVisibleGuard(
            spIframe,
            "Expected sp-qed64-iframe visible again after returning to QED64 tab",
            10_000,
          );

          spTracker.assertClean("T4-08:sidepanel");
        } finally {
          await sp.close().catch(() => undefined);
        }
      });
    },
  },
  {
    id: "T4-09",
    tier: 4,
    features: ["F04", "F14"],
    title: "Full Release Verification CLI Pipeline",
    async run(ctx) {
      const failures: string[] = [];

      const captureGitSnapshot = async (): Promise<{
        statusLines: string[];
        diffSha256: string;
      }> => {
        const st = await ctx.runCli(
          "git",
          [
            "status",
            "--porcelain=v1",
            "-uall",
            "--",
            ".",
            ":!.agents/teamwork",
          ],
          { timeoutMs: 30_000 },
        );
        assert.equal(
          st.exitCode,
          0,
          `git status failed (exit=${st.exitCode}): ${st.stderr}`,
        );
        const df = await ctx.runCli("git", ["diff", "--no-ext-diff"], {
          timeoutMs: 30_000,
        });
        assert.equal(
          df.exitCode,
          0,
          `git diff failed (exit=${df.exitCode}): ${df.stderr}`,
        );
        const statusLines = st.stdout
          .split(/\r?\n/)
          .filter((line) => line.length > 0);
        const diffSha256 = crypto
          .createHash("sha256")
          .update(df.stdout)
          .digest("hex");
        return { statusLines, diffSha256 };
      };

      const beforeGit = await captureGitSnapshot();
      const beforeStatusSet = new Set(beforeGit.statusLines);

      const clipTail = (res: { stdout: string; stderr: string }): string =>
        `${res.stderr || res.stdout}`
          .trim()
          .replace(/\s+/g, " ")
          .slice(-240);

      // Gate 1: pnpm typecheck
      const typecheckRes = await ctx.runCli("pnpm", ["typecheck"], {
        timeoutMs: 240_000,
      });
      if (typecheckRes.timedOut || typecheckRes.exitCode !== 0) {
        failures.push(
          `Gate 1 (pnpm typecheck) failed: timedOut=${typecheckRes.timedOut}, exitCode=${typecheckRes.exitCode} (${clipTail(typecheckRes)})`,
        );
      } else {
        const tcOut = `${typecheckRes.stdout}\n${typecheckRes.stderr}`;
        for (const pkg of [
          "packages/core",
          "packages/player",
          "packages/content",
          "apps/extension",
          "apps/web",
        ]) {
          if (!tcOut.includes(pkg)) {
            failures.push(
              `Gate 1 (pnpm typecheck) output missing workspace package "${pkg}"`,
            );
          }
        }
      }

      // Gate 2: pnpm test
      const testRes = await ctx.runCli("pnpm", ["test"], {
        timeoutMs: 240_000,
      });
      if (testRes.timedOut || testRes.exitCode !== 0) {
        failures.push(
          `Gate 2 (pnpm test) failed: timedOut=${testRes.timedOut}, exitCode=${testRes.exitCode} (${clipTail(testRes)})`,
        );
      } else {
        const testOut = `${testRes.stdout}\n${testRes.stderr}`;
        for (const suiteDir of [
          "packages/core/src/__tests__/",
          "packages/content/src/__tests__/",
          "packages/player/src/__tests__/",
        ]) {
          if (!testOut.includes(suiteDir)) {
            failures.push(
              `Gate 2 (pnpm test) output missing Vitest suite directory "${suiteDir}"`,
            );
          }
        }
      }

      // Gate 3: pnpm check:lean
      const leanRes = await ctx.runCli("pnpm", ["check:lean"], {
        timeoutMs: 360_000,
      });
      if (leanRes.timedOut || leanRes.exitCode !== 0) {
        failures.push(
          `Gate 3 (pnpm check:lean) failed: timedOut=${leanRes.timedOut}, exitCode=${leanRes.exitCode} (${clipTail(leanRes)})`,
        );
      } else {
        const leanOut = `${leanRes.stdout}\n${leanRes.stderr}`;
        const m =
          /Verified\s+(\d+)\s+per-step snippets\s+\+\s+(\d+)\s+concatenated concept bundles\s+\((\d+)\s+concepts;[^)]*\)\s+with Lean 4 \(Init-only\)/i.exec(
            leanOut,
          );
        if (!m) {
          failures.push(
            `Gate 3 (pnpm check:lean) output did not match Init-only summary contract`,
          );
        } else {
          const perStep = Number(m[1]);
          const concatBundles = Number(m[2]);
          const concepts = Number(m[3]);
          if (perStep <= 0 || concatBundles <= 0) {
            failures.push(
              `Gate 3 (pnpm check:lean) invalid counts perStep=${perStep}, concatBundles=${concatBundles}`,
            );
          }
          if (concepts < CONTENT_TARGETS.totalConcepts) {
            failures.push(
              `Gate 3 (pnpm check:lean) verified ${concepts} concepts < target ${CONTENT_TARGETS.totalConcepts}`,
            );
          }
        }
      }

      // Gate 4: pnpm check:book-snippets
      const snippetsRes = await ctx.runCli("pnpm", ["check:book-snippets"], {
        timeoutMs: 360_000,
      });
      if (snippetsRes.timedOut || snippetsRes.exitCode !== 0) {
        failures.push(
          `Gate 4 (pnpm check:book-snippets) failed: timedOut=${snippetsRes.timedOut}, exitCode=${snippetsRes.exitCode} (${clipTail(snippetsRes)})`,
        );
      } else {
        const snipOut = `${snippetsRes.stdout}\n${snippetsRes.stderr}`;
        if (!/\[TPIL4\][^\n]*failures=0/i.test(snipOut)) {
          failures.push(
            "Gate 4 (pnpm check:book-snippets) missing [TPIL4] failures=0 confirmation",
          );
        }
        if (!/\[FPIL\][^\n]*failures=0/i.test(snipOut)) {
          failures.push(
            "Gate 4 (pnpm check:book-snippets) missing [FPIL] failures=0 confirmation",
          );
        }
        const m =
          /All\s+(\d+)\s+verified TPIL4 \+ FPIL QED64 snippets compiled cleanly with zero external imports/i.exec(
            snipOut,
          );
        if (!m) {
          failures.push(
            "Gate 4 (pnpm check:book-snippets) output missing verified total summary line",
          );
        } else {
          const verifiedCount = Number(m[1]);
          if (verifiedCount < CONTENT_TARGETS.bookSnippetsMin) {
            failures.push(
              `Gate 4 (pnpm check:book-snippets) verified ${verifiedCount} snippets < minimum ${CONTENT_TARGETS.bookSnippetsMin}`,
            );
          }
        }
      }

      // Gate 5: pnpm check:anchors -- --local --strict (300s timeout for VM load + 191 post-M3/M4 concepts)
      const anchorsRes = await ctx.runCli(
        "pnpm",
        ["check:anchors", "--", "--local", "--strict"],
        { timeoutMs: 300_000 },
      );
      if (anchorsRes.timedOut || anchorsRes.exitCode !== 0) {
        failures.push(
          `Gate 5 (pnpm check:anchors -- --local --strict) failed: timedOut=${anchorsRes.timedOut}, exitCode=${anchorsRes.exitCode} (${clipTail(anchorsRes)})`,
        );
      } else {
        const ancOut = `${anchorsRes.stdout}\n${anchorsRes.stderr}`;
        const m =
          /Anchor check summary \(local synced snapshots,\s*(\d+)\s+KaTeX math elements rendered\):\s*(\d+)\/(\d+)\s+matched\s+\(0 drifted,\s*0 missing\)/i.exec(
            ancOut,
          );
        if (!m) {
          failures.push(
            "Gate 5 (pnpm check:anchors) output did not match strict post-KaTeX 0 drifted / 0 missing summary",
          );
        } else {
          const katexRendered = Number(m[1]);
          const matched = Number(m[2]);
          const total = Number(m[3]);
          if (katexRendered <= 0) {
            failures.push(
              `Gate 5 (pnpm check:anchors) rendered ${katexRendered} KaTeX math elements (expected > 0)`,
            );
          }
          if (matched !== total) {
            failures.push(
              `Gate 5 (pnpm check:anchors) partial match ${matched}/${total}`,
            );
          }
          if (matched < CONTENT_TARGETS.totalConcepts) {
            failures.push(
              `Gate 5 (pnpm check:anchors) matched ${matched} concepts < target ${CONTENT_TARGETS.totalConcepts}`,
            );
          }
        }
      }

      // Post-Run Working-Tree Cleanliness Assertion (safe for .agents/teamwork concurrent handoffs)
      const afterGit = await captureGitSnapshot();
      const introduced = afterGit.statusLines.filter(
        (line) => !beforeStatusSet.has(line),
      );
      if (introduced.length > 0) {
        failures.push(
          `Working tree dirtied by verification CLI pipeline: ${introduced.join(" | ")}`,
        );
      }
      if (afterGit.diffSha256 !== beforeGit.diffSha256) {
        failures.push(
          `Tracked git diff SHA-256 changed during CLI pipeline (${beforeGit.diffSha256.slice(0, 12)} -> ${afterGit.diffSha256.slice(0, 12)})`,
        );
      }

      assert.equal(
        failures.length,
        0,
        `T4-09 Release Verification CLI Pipeline shortfalls:\n- ${failures.join("\n- ")}`,
      );
    },
  },
];
