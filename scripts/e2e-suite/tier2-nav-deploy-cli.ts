import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import type { Page } from "playwright-core";
import {
  applyStudioJson,
  findShippedTemplateStep,
  getStudioJsonEditor,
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
  DEDICATED_SITE_URLS,
  ISOLATION_HEADERS,
  MOBILE_MAX_OVERFLOW_PX,
  MOBILE_VIEWPORT,
  MV3_SIDEPANEL_TEST_IDS,
  TEMPLATE_TEST_IDS,
} from "./contracts.js";
import type { AnalogyWorldTemplateId, E2ETestCase } from "./types.js";

function normalizeText(raw: string | null | undefined): string {
  return (raw ?? "").replace(/\s+/g, " ").trim();
}

export const TIER2_NAV_DEPLOY_CLI_TESTS: readonly E2ETestCase[] = [
  // ── F11: Navigation, Full-Book Search, Hash & StudioView (5) ────────────
  {
    id: "T2-F11-01",
    tier: 2,
    features: ["F11"],
    title:
      "Full-book search with zero-match query renders graceful empty state and clearing restores TOC navigation",
    async run(ctx) {
      const missingQuery = "zzzz_nonexistent_lean_symbol_9999";

      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1",
        );
        await waitForVersoProseReady(session.page);

        const searchInput = session.page.locator(
          "[data-testid='book-search-input']",
        );
        await searchInput.waitFor({ state: "visible", timeout: 10_000 });
        await searchInput.fill(missingQuery);

        const results = session.page.locator(
          "[data-testid='book-search-results']",
        );
        await results.waitFor({ state: "visible", timeout: 10_000 });
        assert.equal(
          await results.locator(".toc-search-hit").count(),
          0,
          `Expected 0 search hits for "${missingQuery}"`,
        );

        const emptyState = results.locator(".toc-empty").first();
        await emptyState.waitFor({ state: "visible", timeout: 5_000 });
        const emptyText = normalizeText(await emptyState.textContent());
        assert.ok(
          /No sections matched/i.test(emptyText) &&
            emptyText.includes(missingQuery),
          `Unexpected empty search message: "${emptyText}"`,
        );

        // Clearing search detaches results and restores normal TOC tree.
        await searchInput.fill("");
        assert.equal(
          await results.count(),
          0,
          "book-search-results should detach after clearing search query",
        );
        await session.page
          .locator(".toc-nav")
          .first()
          .waitFor({ state: "visible", timeout: 5_000 });
        session.assertZeroErrors("T2-F11-01");
      });
    },
  },
  {
    id: "T2-F11-02",
    tier: 2,
    features: ["F11"],
    title:
      "Full-book search with regex metacharacters ('(a+b)*[0]?' and unbalanced brackets) does not throw SyntaxError and stays healthy",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1",
        );
        await waitForVersoProseReady(session.page);

        const searchInput = session.page.locator(
          "[data-testid='book-search-input']",
        );
        const results = session.page.locator(
          "[data-testid='book-search-results']",
        );
        await searchInput.waitFor({ state: "visible", timeout: 10_000 });

        for (const pattern of ["(a+b)*[0]?", "[unclosed(\\d+"]) {
          await searchInput.fill(pattern);
          await results.waitFor({ state: "visible", timeout: 5_000 });
          assert.equal(
            session.pageErrors.length,
            0,
            `Regex metacharacter query "${pattern}" triggered pageerror: ${session.pageErrors.join(" | ")}`,
          );
          assert.equal(
            session.consoleErrors.length,
            0,
            `Regex metacharacter query "${pattern}" triggered console.error: ${session.consoleErrors.join(" | ")}`,
          );
        }

        // Confirm search remains responsive for a normal term afterward.
        await searchInput.fill("inductive");
        const hits = results.locator(".toc-search-hit");
        await hits.first().waitFor({ state: "visible", timeout: 5_000 });
        assert.ok(
          (await hits.count()) >= 1,
          'Expected >= 1 search hit for "inductive" after metacharacter probes',
        );
        session.assertZeroErrors("T2-F11-02");
      });
    },
  },
  {
    id: "T2-F11-03",
    tier: 2,
    features: ["F11"],
    title:
      "Invalid #nonexistent-anchor-xyz hash fragment loads chapter cleanly without error",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1#nonexistent-anchor-xyz",
        );
        await waitForVersoProseReady(session.page);
        await waitForBeaconsSettled(session.page);

        const check = await session.page.evaluate(() => ({
          missingTarget: document.getElementById("nonexistent-anchor-xyz"),
          paragraphCount: document.querySelectorAll("div.verso-prose p").length,
          proseText: (
            document.querySelector("div.verso-prose")?.textContent ?? ""
          ).slice(0, 600),
        }));

        assert.equal(
          check.missingTarget,
          null,
          "Target #nonexistent-anchor-xyz should genuinely not exist",
        );
        assert.ok(
          check.paragraphCount >= 10,
          `Expected full chapter prose (>= 10 paragraphs) with invalid hash, got ${check.paragraphCount}`,
        );
        assert.ok(
          check.proseText.includes("Dependent Type Theory"),
          `Expected Dependent Type Theory prose to render intact, got: "${check.proseText.slice(0, 120)}"`,
        );
        session.assertZeroErrors("T2-F11-03");
      });
    },
  },
  {
    id: "T2-F11-04",
    tier: 2,
    features: ["F11"],
    title:
      "StudioView rejects invalid JSON syntax ('{ broken json') AND schema-invalid JSON ({'id': ''}) while preserving preview and recovering on valid JSON",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: "tpil4-dtt-every-expr-has-type",
          persona: "beginner",
        });
        await pauseStagePlayerIfPlaying(session.page);

        const stage = session.page
          .locator("[data-testid='lad-stage-player']")
          .first();
        const originalTitle = normalizeText(
          await stage.locator(".lad-stage-title").textContent(),
        );
        assert.ok(originalTitle.length > 0, "Expected non-empty original Studio title");

        const editor = getStudioJsonEditor(session.page);
        if (!(await editor.isVisible())) {
          await session.page.locator("[data-testid='studio-json-btn']").click();
          await editor.waitFor({ state: "visible", timeout: 10_000 });
        }
        const originalJson = await editor.inputValue();

        // 1. Invalid JSON syntax
        const syntaxStatus = await applyStudioJson(session.page, "{ broken json");
        assert.ok(
          !syntaxStatus.includes("Valid Scene Schema") &&
            /JSON syntax error/i.test(syntaxStatus),
          `Expected clear JSON syntax error banner, got: "${syntaxStatus}"`,
        );
        assert.equal(
          await session.page
            .locator("[data-testid='lad-stage-player']")
            .count(),
          1,
          "StagePlayer preview crashed/unmounted on invalid JSON syntax",
        );
        assert.equal(
          normalizeText(await stage.locator(".lad-stage-title").textContent()),
          originalTitle,
          "StagePlayer title unexpectedly changed on invalid JSON syntax",
        );

        // 2. Valid JSON syntax, invalid Zod schema
        const schemaStatus = await applyStudioJson(
          session.page,
          JSON.stringify({ id: "" }),
        );
        assert.ok(
          !schemaStatus.includes("Valid Scene Schema") &&
            !/JSON syntax error/i.test(schemaStatus) &&
            /id:/i.test(schemaStatus),
          `Expected schema validation error citing "id:", got: "${schemaStatus}"`,
        );
        assert.equal(
          await session.page
            .locator("[data-testid='lad-stage-player']")
            .count(),
          1,
          "StagePlayer preview crashed/unmounted on schema-invalid JSON",
        );
        assert.equal(
          normalizeText(await stage.locator(".lad-stage-title").textContent()),
          originalTitle,
          "StagePlayer title unexpectedly changed on schema-invalid JSON",
        );

        // 3. Recovery when valid JSON is restored
        const recoveredStatus = await applyStudioJson(session.page, originalJson);
        assert.ok(
          recoveredStatus.includes("Valid Scene Schema"),
          `Expected valid status banner on recovery, got: "${recoveredStatus}"`,
        );
        session.assertZeroErrors("T2-F11-04");
      });
    },
  },
  {
    id: "T2-F11-05",
    tier: 2,
    features: ["F11"],
    title:
      "StudioView search + template filter yielding 0 concepts renders graceful empty state and Reset button restores full catalog",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl);

        const items = session.page.locator("button.studio-item");
        const initialCount = await items.count();
        assert.ok(
          initialCount > 10,
          `Expected > 10 Studio items initially, got ${initialCount}`,
        );

        const searchInput = getStudioSearchInput(session.page);
        const templateFilter = getStudioTemplateFilter(session.page);
        await searchInput.waitFor({ state: "visible", timeout: 10_000 });
        await templateFilter.waitFor({ state: "visible", timeout: 10_000 });

        await searchInput.fill("zzzz_nonexistent_concept_9999");
        await templateFilter.selectOption("shape-sorter");

        assert.equal(
          await items.count(),
          0,
          "Expected 0 studio-item buttons for guaranteed non-matching filter",
        );

        const emptyState = session.page.locator(
          "[data-testid='studio-empty-state']",
        );
        await emptyState.waitFor({ state: "visible", timeout: 5_000 });
        assert.ok(
          /No concepts match your filter/i.test(
            normalizeText(await emptyState.textContent()),
          ),
          `Unexpected studio-empty-state text: "${normalizeText(await emptyState.textContent())}"`,
        );

        const filterMeta = normalizeText(
          await session.page.locator(".studio-filter-meta").first().textContent(),
        );
        assert.ok(
          filterMeta.includes(`Showing 0 of ${initialCount}`),
          `Expected .studio-filter-meta to report "Showing 0 of ${initialCount}", got "${filterMeta}"`,
        );

        // Preview remains mounted even with 0 filtered items
        await session.page
          .locator("[data-testid='lad-stage-player']")
          .first()
          .waitFor({ state: "visible", timeout: 5_000 });

        // Clicking Reset filters restores full concept list
        const resetBtn = emptyState.locator("button").first();
        assert.ok((await resetBtn.isVisible()) && (await resetBtn.isEnabled()));
        await resetBtn.click();

        assert.equal(
          await items.count(),
          initialCount,
          `Expected Reset filters to restore all ${initialCount} concepts`,
        );
        assert.equal(
          await emptyState.count(),
          0,
          "studio-empty-state should disappear after resetting filters",
        );
        assert.equal(await searchInput.inputValue(), "");
        assert.equal(await templateFilter.inputValue(), "all");
        session.assertZeroErrors("T2-F11-05");
      });
    },
  },

  // ── F12: Multi-Target Deployment & Isolation Negative Cases (5) ─────────
  {
    id: "T2-F12-01",
    tier: 2,
    features: ["F12"],
    title:
      "Standalone dist-tpil4/ ignores ?book=fpil query override, strips book param from URL, and stays locked to TPIL4",
    async run(ctx) {
      await ctx.withPage({ site: "tpil4" }, async (session) => {
        await session.goto("/?book=fpil&noautoboot=1");
        await waitForVersoProseReady(session.page);

        await session.page.waitForFunction(
          () => !new URL(window.location.href).searchParams.has("book"),
          undefined,
          { timeout: 10_000 },
        );
        assert.equal(
          new URL(session.page.url()).searchParams.get("book"),
          null,
          "Standalone dist-tpil4 did not strip ?book=fpil from URL",
        );

        const brandTitle = normalizeText(
          await session.page.locator("h1.brand-title").first().textContent(),
        );
        assert.equal(brandTitle, "Theorem Proving in Lean 4");
        assert.equal(
          await session.page.locator("[data-testid='switch-book-tpil4']").count(),
          0,
        );
        assert.equal(
          await session.page.locator("[data-testid='switch-book-fpil']").count(),
          0,
        );
        const sister = session.page.locator("[data-testid='sister-book-link']");
        await sister.waitFor({ state: "visible", timeout: 10_000 });
        assert.equal(await sister.getAttribute("href"), DEDICATED_SITE_URLS.fpil);
        session.assertZeroErrors("T2-F12-01");
      });
    },
  },
  {
    id: "T2-F12-02",
    tier: 2,
    features: ["F12"],
    title:
      "Standalone dist-fpil/ ignores ?book=tpil4 query override, strips book param from URL, and stays locked to FPIL",
    async run(ctx) {
      await ctx.withPage({ site: "fpil" }, async (session) => {
        await session.goto("/?book=tpil4&noautoboot=1");
        await waitForVersoProseReady(session.page);

        await session.page.waitForFunction(
          () => !new URL(window.location.href).searchParams.has("book"),
          undefined,
          { timeout: 10_000 },
        );
        assert.equal(
          new URL(session.page.url()).searchParams.get("book"),
          null,
          "Standalone dist-fpil did not strip ?book=tpil4 from URL",
        );

        const brandTitle = normalizeText(
          await session.page.locator("h1.brand-title").first().textContent(),
        );
        assert.equal(brandTitle, "Functional Programming in Lean");
        assert.equal(
          await session.page.locator("[data-testid='switch-book-tpil4']").count(),
          0,
        );
        assert.equal(
          await session.page.locator("[data-testid='switch-book-fpil']").count(),
          0,
        );
        const sister = session.page.locator("[data-testid='sister-book-link']");
        await sister.waitFor({ state: "visible", timeout: 10_000 });
        assert.equal(
          await sister.getAttribute("href"),
          DEDICATED_SITE_URLS.tpil4,
        );
        session.assertZeroErrors("T2-F12-02");
      });
    },
  },
  {
    id: "T2-F12-03",
    tier: 2,
    features: ["F12"],
    title:
      "Unknown ?view=bogus falls back gracefully to 'reader' view and updates URL query param",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto("/?view=bogus&noautoboot=1");
        await waitForVersoProseReady(session.page);

        await session.page.waitForFunction(
          () =>
            new URL(window.location.href).searchParams.get("view") === "reader",
          undefined,
          { timeout: 10_000 },
        );
        assert.equal(
          await session.page
            .locator("[data-testid='nav-reader']")
            .getAttribute("aria-current"),
          "page",
          "nav-reader should have aria-current='page' after ?view=bogus fallback",
        );
        await session.page
          .locator("[data-testid='book-toc-sidebar']")
          .waitFor({ state: "visible", timeout: 10_000 });
        await session.page
          .locator("[data-testid='sideview-tab-qed64']")
          .waitFor({ state: "visible", timeout: 10_000 });
        assert.equal(
          await session.page.locator("[data-testid='studio-compare-btn']").count(),
          0,
          "Studio controls should not render when falling back to reader view",
        );
        session.assertZeroErrors("T2-F12-03");
      });
    },
  },
  {
    id: "T2-F12-04",
    tier: 2,
    features: ["F12"],
    title:
      "Missing static asset GET /lad-assets/does-not-exist.js returns HTTP 404 (not 200 index.html) with COOP/COEP/CORP headers",
    async run(ctx) {
      const hubUrl = await ctx.getSiteUrl("hub");
      const resp = await fetch(`${hubUrl}/lad-assets/does-not-exist.js`);
      const body = await resp.text();

      assert.equal(
        resp.status,
        404,
        `Expected HTTP 404 for missing /lad-assets/does-not-exist.js, got ${resp.status}`,
      );
      const contentType = resp.headers.get("content-type") ?? "";
      assert.ok(
        !contentType.toLowerCase().includes("text/html"),
        `Missing JS asset should not return HTML content-type, got: "${contentType}"`,
      );
      assert.ok(
        !body.toLowerCase().includes("<!doctype html"),
        "Missing JS asset returned SPA index.html instead of 404",
      );
      for (const [headerName, expectedValue] of Object.entries(
        ISOLATION_HEADERS,
      )) {
        assert.equal(
          resp.headers.get(headerName),
          expectedValue,
          `Header ${headerName} mismatch on 404 static asset response`,
        );
      }
    },
  },
  {
    id: "T2-F12-05",
    tier: 2,
    features: ["F12"],
    title:
      "Real vite preview rejects POST /qed64-embed with HTTP 405, Allow: GET, HEAD, and COOP/COEP headers",
    async run(ctx) {
      const previewUrl = await ctx.getPreviewUrl("hub");
      const resp = await fetch(`${previewUrl}/qed64-embed`, { method: "POST" });
      await resp.text();

      assert.equal(
        resp.status,
        405,
        `Expected HTTP 405 for POST /qed64-embed on vite preview (matching Cloudflare Pages Function apps/web/functions/qed64-embed.ts), got ${resp.status} (Allow: ${String(resp.headers.get("allow"))})`,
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
        `Expected Allow header strictly equal to "GET, HEAD" on 405 /qed64-embed response, got: "${allow}"`,
      );
      assert.equal(
        resp.headers.get("cross-origin-opener-policy"),
        ISOLATION_HEADERS["cross-origin-opener-policy"],
      );
      assert.equal(
        resp.headers.get("cross-origin-embedder-policy"),
        ISOLATION_HEADERS["cross-origin-embedder-policy"],
      );
    },
  },

  // ── F13: MV3 Extension, Dark/Light Themes & Mobile 390px Boundaries (5) ─
  {
    id: "T2-F13-01",
    tier: 2,
    features: ["F13"],
    title:
      "MV3 extension sidepanel.html sp-qed64-iframe defaults strictly to env=init with zero Mathlib requests",
    async run(ctx) {
      await ctx.withExtension(async (ext) => {
        const mathlibReqs: string[] = [];
        const onRequest = (req: { url(): string }): void => {
          const url = req.url();
          if (/mathlib/i.test(url)) {
            mathlibReqs.push(url);
          }
        };
        ext.context.on("request", onRequest);

        let sp: Page | null = null;
        try {
          sp = await ext.openSidepanel({ stubEmbed: true });

          const iframe = sp.locator(
            `[data-testid='${MV3_SIDEPANEL_TEST_IDS.qed64Iframe}']`,
          );
          await iframe.waitFor({ state: "visible", timeout: 10_000 });
          const src = (await iframe.getAttribute("src")) ?? "";
          assert.ok(src.length > 0, "sp-qed64-iframe src attribute is empty");

          const parsed = new URL(src);
          assert.ok(
            parsed.pathname === "/qed64-embed" ||
              parsed.pathname === "/qed64-embed/",
            `Unexpected sidepanel embed pathname: "${parsed.pathname}"`,
          );
          assert.equal(
            parsed.searchParams.get("env"),
            "init",
            `Expected sidepanel iframe env=init, got: "${src}"`,
          );
          assert.ok(
            !/mathlib/i.test(src),
            `Sidepanel default iframe src must not reference Mathlib: "${src}"`,
          );

          const coreBtn = sp
            .locator(".sp-qed-controls button", { hasText: /Core/i })
            .first();
          const mathlibBtn = sp
            .locator(".sp-qed-controls button", { hasText: /Mathlib/i })
            .first();
          assert.ok(
            (await coreBtn.count()) >= 1,
            'Expected "Core" env button inside .sp-qed-controls',
          );
          await coreBtn.waitFor({ state: "visible", timeout: 5_000 });
          const coreClassTokens = ((await coreBtn.getAttribute("class")) ?? "")
            .trim()
            .split(/\s+/)
            .filter(Boolean);
          assert.ok(
            coreClassTokens.includes("is-primary"),
            `Expected "Core" env button to have exact CSS class token "is-primary" by default, got class="${coreClassTokens.join(" ")}"`,
          );

          assert.ok(
            (await mathlibBtn.count()) >= 1,
            'Expected "+Mathlib" env button inside .sp-qed-controls',
          );
          await mathlibBtn.waitFor({ state: "visible", timeout: 5_000 });
          const mathlibClassTokens = (
            (await mathlibBtn.getAttribute("class")) ?? ""
          )
            .trim()
            .split(/\s+/)
            .filter(Boolean);
          assert.ok(
            !mathlibClassTokens.includes("is-primary"),
            `Expected "+Mathlib" env button NOT to have exact CSS class token "is-primary" by default, got class="${mathlibClassTokens.join(" ")}"`,
          );

          assert.equal(
            mathlibReqs.length,
            0,
            `Unexpected Mathlib network requests in MV3 sidepanel: ${mathlibReqs.join(", ")}`,
          );
        } finally {
          ext.context.off("request", onRequest);
          if (sp) {
            await sp.close();
          }
        }
      });
    },
  },
  {
    id: "T2-F13-02",
    tier: 2,
    features: ["F13"],
    title:
      "MV3 extension content script does NOT inject #lad-ext-shadow-host or beacons on non-matching page URLs",
    async run(ctx) {
      const nonMatchingUrls = [
        "https://example.com/unrelated-page",
        "https://lean-lang.org/unrelated-docs/index.html",
      ] as const;

      const decoyHtml = [
        "<!doctype html>",
        '<html lang="en">',
        "<head><meta charset='utf-8'><title>Unrelated Docs</title></head>",
        "<body><main>",
        "<p>\"Type theory\" gets its name from the fact that every expression has an associated type.</p>",
        '<pre class="hl lean"><code>#check Nat</code></pre>',
        "</main></body>",
        "</html>",
      ].join("\n");

      await ctx.withExtension(async (ext) => {
        for (const url of nonMatchingUrls) {
          const page = await ext.context.newPage();
          try {
            await page.route(url, async (route) => {
              await route.fulfill({
                status: 200,
                contentType: "text/html; charset=utf-8",
                body: decoyHtml,
              });
            });
            await page.goto(url, {
              waitUntil: "domcontentloaded",
              timeout: 15_000,
            });
            await page.waitForTimeout(600);

            const injected = await page.evaluate(() => ({
              hostCount: document.querySelectorAll("#lad-ext-shadow-host").length,
              beaconCount: document.querySelectorAll(".lad-ext-beacon").length,
              qedCount: document.querySelectorAll(".lad-ext-qed-btn").length,
              styleCount: document.querySelectorAll("#lad-ext-page-styles").length,
              railOpen:
                document.documentElement.classList.contains("lad-ext-rail-open"),
            }));

            assert.equal(
              injected.hostCount,
              0,
              `Extension erroneously injected #lad-ext-shadow-host on non-matching URL ${url}`,
            );
            assert.equal(
              injected.beaconCount,
              0,
              `Extension erroneously injected .lad-ext-beacon on non-matching URL ${url}`,
            );
            assert.equal(
              injected.qedCount,
              0,
              `Extension erroneously injected .lad-ext-qed-btn on non-matching URL ${url}`,
            );
            assert.equal(
              injected.styleCount,
              0,
              `Extension erroneously injected #lad-ext-page-styles on non-matching URL ${url}`,
            );
            assert.equal(
              injected.railOpen,
              false,
              `Extension erroneously added lad-ext-rail-open class on non-matching URL ${url}`,
            );
          } finally {
            await page.close();
          }
        }
      });
    },
  },
  {
    id: "T2-F13-03",
    tier: 2,
    features: ["F13"],
    title:
      "Mobile 390×844 on FPIL longest page (Worked-Example___-Typed-Queries/) and dense TPIL4 (Dependent-Type-Theory/) maintains <= 4px overflow",
    async run(ctx) {
      await ctx.withPage(
        { site: "hub", viewport: MOBILE_VIEWPORT, deviceScaleFactor: 2 },
        async (session) => {
          // 1. FPIL longest mega-page
          await session.goto(
            `/?book=fpil&page=${encodeURIComponent(
              "Programming-with-Dependent-Types/Worked-Example___-Typed-Queries/",
            )}&noautoboot=1`,
          );
          await waitForVersoProseReady(session.page);

          const fpilMetrics = await session.page.evaluate(() => ({
            proseLen: (
              document.querySelector("div.verso-prose")?.textContent ?? ""
            ).trim().length,
            overflow: document.documentElement.scrollWidth - window.innerWidth,
          }));
          assert.ok(
            fpilMetrics.proseLen > 10_000,
            `Expected full FPIL mega-page prose (> 10,000 chars), got ${fpilMetrics.proseLen}`,
          );
          assert.ok(
            fpilMetrics.overflow <= MOBILE_MAX_OVERFLOW_PX,
            `Mobile 390px horizontal overflow on FPIL longest page: ${fpilMetrics.overflow}px > ${MOBILE_MAX_OVERFLOW_PX}px`,
          );

          // 2. Dense TPIL4 chapter
          await session.goto(
            "/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1",
          );
          const beacons = await waitForBeaconsSettled(session.page);
          assert.ok(
            beacons >= 1,
            `Expected >= 1 beacon on mobile Dependent-Type-Theory/, got ${beacons}`,
          );
          const tpilOverflow = await session.page.evaluate(
            () => document.documentElement.scrollWidth - window.innerWidth,
          );
          assert.ok(
            tpilOverflow <= MOBILE_MAX_OVERFLOW_PX,
            `Mobile 390px horizontal overflow on TPIL4 Dependent-Type-Theory/: ${tpilOverflow}px > ${MOBILE_MAX_OVERFLOW_PX}px`,
          );
          assert.equal(
            await session.page.locator(".reader-stage-col").isVisible(),
            false,
            "Desktop .reader-stage-col should be hidden at 390px mobile viewport",
          );
          session.assertZeroErrors("T2-F13-03");
        },
      );
    },
  },
  {
    id: "T2-F13-04",
    tier: 2,
    features: ["F13"],
    title:
      "Toggling theme-toggle dark → light → dark preserves active animation step index, caption, and persona selection",
    async run(ctx) {
      await ctx.withPage(
        { site: "hub", initialLocalStorage: { "lad-theme": "dark" } },
        async (session) => {
          await session.goto(
            "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&noautoboot=1",
          );
          await waitForVersoProseReady(session.page);

          const stage = session.page
            .locator("[data-testid='lad-stage-player']")
            .first();
          await stage.waitFor({ state: "visible", timeout: 10_000 });
          assert.equal(
            await session.page.evaluate(
              () => document.documentElement.dataset.theme,
            ),
            "dark",
            "Expected initial theme to start in dark mode from localStorage",
          );

          const fpBtn = session.page.locator("[data-testid='lad-persona-fp']");
          await fpBtn.click();
          assert.equal(await fpBtn.getAttribute("aria-selected"), "true");

          await stepStagePlayerToIndex(session.page, 1, stage);
          const expectedCounter = normalizeText(
            await stage.locator(".lad-step-counter").textContent(),
          );
          const expectedCaption = normalizeText(
            await stage.locator("[data-testid='lad-step-caption']").textContent(),
          );
          assert.ok(
            /^Step 2\//.test(expectedCounter),
            `Expected counter matching /^Step 2\\//, got "${expectedCounter}"`,
          );
          assert.ok(expectedCaption.length > 0, "Expected non-empty Step 2 caption");

          const themeToggle = session.page.locator("[data-testid='theme-toggle']");

          // Toggle dark -> light
          await themeToggle.click();
          assert.equal(
            await session.page.evaluate(() => ({
              dom: document.documentElement.dataset.theme,
              ls: window.localStorage.getItem("lad-theme"),
            })).then((r) => `${r.dom}|${r.ls}`),
            "light|light",
          );
          assert.equal(await stage.getAttribute("data-lad-theme"), "light");
          assert.equal(
            normalizeText(await stage.locator(".lad-step-counter").textContent()),
            expectedCounter,
            "Active step counter changed after dark → light toggle",
          );
          assert.equal(
            normalizeText(
              await stage.locator("[data-testid='lad-step-caption']").textContent(),
            ),
            expectedCaption,
            "Active step caption changed after dark → light toggle",
          );
          assert.equal(await fpBtn.getAttribute("aria-selected"), "true");

          // Toggle light -> dark
          await themeToggle.click();
          assert.equal(
            await session.page.evaluate(() => ({
              dom: document.documentElement.dataset.theme,
              ls: window.localStorage.getItem("lad-theme"),
              persona: window.localStorage.getItem("lad-persona"),
            })).then((r) => `${r.dom}|${r.ls}|${r.persona}`),
            "dark|dark|fp",
          );
          assert.equal(await stage.getAttribute("data-lad-theme"), "dark");
          assert.equal(
            normalizeText(await stage.locator(".lad-step-counter").textContent()),
            expectedCounter,
            "Active step counter changed after light → dark toggle",
          );
          assert.equal(
            normalizeText(
              await stage.locator("[data-testid='lad-step-caption']").textContent(),
            ),
            expectedCaption,
            "Active step caption changed after light → dark toggle",
          );
          assert.equal(await fpBtn.getAttribute("aria-selected"), "true");
          session.assertZeroErrors("T2-F13-04");
        },
      );
    },
  },
  {
    id: "T2-F13-05",
    tier: 2,
    features: ["F13"],
    title:
      "Mobile 390×844 dark mode with an open inline SVG world animation in .lad-inline-mobile-slot maintains <= 4px horizontal overflow",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      let matchedTemplate: AnalogyWorldTemplateId | null = null;
      let match: ReturnType<typeof findShippedTemplateStep> = null;
      for (const tpl of ANALOGY_WORLD_TEMPLATES) {
        const candidate = findShippedTemplateStep(catalog, tpl);
        if (candidate) {
          matchedTemplate = tpl;
          match = candidate;
          break;
        }
      }

      assert.ok(
        match && matchedTemplate,
        `No shipped concept uses any illustrated SVG world template (${ANALOGY_WORLD_TEMPLATES.join(", ")}) in built site catalog (${catalog.length} concepts inspected) — cannot verify mobile 390px dark-mode inline reader accordion`,
      );

      await ctx.withPage(
        {
          site: "hub",
          viewport: MOBILE_VIEWPORT,
          deviceScaleFactor: 2,
          initialLocalStorage: { "lad-theme": "dark" },
        },
        async (session) => {
          await session.goto(
            `/?book=${match!.entry.book}&page=${encodeURIComponent(
              match!.entry.pagePath,
            )}&persona=${match!.persona}&noautoboot=1`,
          );
          await waitForBeaconsSettled(session.page);

          assert.equal(
            await session.page.evaluate(
              () => document.documentElement.dataset.theme,
            ),
            "dark",
            "Expected dark theme on mobile reader",
          );

          const beacon = session.page
            .locator(`[data-testid='lad-beacon-${match!.entry.id}']`)
            .first();
          await beacon.waitFor({ state: "visible", timeout: 10_000 });
          await beacon.click();

          const inlinePlayer = session.page
            .locator(".lad-inline-mobile-slot [data-testid='lad-stage-player']")
            .first();
          await inlinePlayer.waitFor({ state: "visible", timeout: 10_000 });
          assert.equal(await inlinePlayer.getAttribute("data-lad-theme"), "dark");

          const stepCount =
            match!.entry.variants[match!.persona]?.steps.length ?? 0;
          if (stepCount > 1 || match!.stepIndex > 0) {
            await stepStagePlayerToIndex(
              session.page,
              match!.stepIndex,
              inlinePlayer,
            );
          }

          const worldRoot = inlinePlayer
            .locator(`[data-testid='${TEMPLATE_TEST_IDS[matchedTemplate!]}']`)
            .first();
          await worldRoot.waitFor({ state: "visible", timeout: 10_000 });
          const svgBox = await worldRoot.locator("svg").first().boundingBox();
          assert.ok(
            svgBox && svgBox.width > 0 && svgBox.height > 0,
            `Expected visible inline <svg> for ${matchedTemplate} in mobile dark-mode accordion, got box=${JSON.stringify(svgBox)}`,
          );

          const docOverflow = await session.page.evaluate(
            () => document.documentElement.scrollWidth - window.innerWidth,
          );
          assert.ok(
            docOverflow <= MOBILE_MAX_OVERFLOW_PX,
            `Mobile 390px dark-mode inline SVG world (${matchedTemplate}) overflowed document horizontally by ${docOverflow}px > ${MOBILE_MAX_OVERFLOW_PX}px`,
          );

          const clipMetrics = await inlinePlayer.evaluate(
            (playerEl, params) => {
              const { worldTestId, maxOverflowPx } = params;
              const worldEl = playerEl.querySelector(
                `[data-testid='${worldTestId}']`,
              ) as HTMLElement | null;
              if (!worldEl) {
                return null;
              }
              const playerRect = playerEl.getBoundingClientRect();
              const worldRect = worldEl.getBoundingClientRect();

              const visibleSvgs = Array.from(worldEl.querySelectorAll("svg"))
                .map((svg, index) => ({
                  index,
                  className: svg.getAttribute("class") ?? "",
                  rect: svg.getBoundingClientRect(),
                }))
                .filter(
                  (entry) => entry.rect.width > 0 && entry.rect.height > 0,
                );
              const primarySvg = visibleSvgs.reduce<
                (typeof visibleSvgs)[number] | null
              >(
                (widest, current) =>
                  !widest || current.rect.width > widest.rect.width
                    ? current
                    : widest,
                null,
              );
              const clippedSvgs = visibleSvgs
                .filter(
                  (entry) =>
                    entry.rect.left < playerRect.left - maxOverflowPx ||
                    entry.rect.right > playerRect.right + maxOverflowPx,
                )
                .map((entry) => ({
                  index: entry.index,
                  className: entry.className,
                  left: entry.rect.left,
                  right: entry.rect.right,
                  width: entry.rect.width,
                }));

              const clippedDescendants: Array<{
                tag: string;
                className: string;
                scrollWidth: number;
                clientWidth: number;
                overflow: number;
              }> = [];
              for (const node of Array.from(worldEl.querySelectorAll("*"))) {
                if (!(node instanceof HTMLElement)) {
                  continue;
                }
                const overflowX = window.getComputedStyle(node).overflowX;
                if (overflowX !== "hidden" && overflowX !== "clip") {
                  continue;
                }
                const overflow = node.scrollWidth - node.clientWidth;
                if (overflow > maxOverflowPx) {
                  clippedDescendants.push({
                    tag: node.tagName.toLowerCase(),
                    className: node.className,
                    scrollWidth: node.scrollWidth,
                    clientWidth: node.clientWidth,
                    overflow,
                  });
                }
              }

              return {
                playerOverflow: playerEl.scrollWidth - playerEl.clientWidth,
                playerScrollWidth: playerEl.scrollWidth,
                playerClientWidth: playerEl.clientWidth,
                worldOverflow: worldEl.scrollWidth - worldEl.clientWidth,
                worldScrollWidth: worldEl.scrollWidth,
                worldClientWidth: worldEl.clientWidth,
                playerLeft: playerRect.left,
                playerRight: playerRect.right,
                worldLeft: worldRect.left,
                worldRight: worldRect.right,
                leftClipPx: playerRect.left - worldRect.left,
                rightClipPx: worldRect.right - playerRect.right,
                svgLeft: primarySvg ? primarySvg.rect.left : null,
                svgRight: primarySvg ? primarySvg.rect.right : null,
                svgLeftClipPx: primarySvg
                  ? playerRect.left - primarySvg.rect.left
                  : null,
                svgRightClipPx: primarySvg
                  ? primarySvg.rect.right - playerRect.right
                  : null,
                clippedSvgs,
                clippedDescendants,
              };
            },
            {
              worldTestId: TEMPLATE_TEST_IDS[matchedTemplate!],
              maxOverflowPx: MOBILE_MAX_OVERFLOW_PX,
            },
          );
          assert.ok(
            clipMetrics !== null,
            `Could not measure internal overflow metrics for ${matchedTemplate} inside inline StagePlayer`,
          );
          assert.ok(
            clipMetrics.playerOverflow <= MOBILE_MAX_OVERFLOW_PX,
            `Mobile 390px dark-mode inline StagePlayer clipped ${matchedTemplate} internally: scrollWidth=${clipMetrics.playerScrollWidth} > clientWidth=${clipMetrics.playerClientWidth} (overflow=${clipMetrics.playerOverflow}px > ${MOBILE_MAX_OVERFLOW_PX}px)`,
          );
          assert.ok(
            clipMetrics.worldOverflow <= MOBILE_MAX_OVERFLOW_PX,
            `Mobile 390px dark-mode SVG world root (${matchedTemplate}) overflowed internally: scrollWidth=${clipMetrics.worldScrollWidth} > clientWidth=${clipMetrics.worldClientWidth} (overflow=${clipMetrics.worldOverflow}px > ${MOBILE_MAX_OVERFLOW_PX}px)`,
          );
          assert.ok(
            clipMetrics.worldLeft >=
              clipMetrics.playerLeft - MOBILE_MAX_OVERFLOW_PX,
            `Mobile 390px dark-mode SVG world (${matchedTemplate}) clipped past inline StagePlayer left edge: worldLeft=${clipMetrics.worldLeft.toFixed(1)} < playerLeft=${clipMetrics.playerLeft.toFixed(1)} (-${clipMetrics.leftClipPx.toFixed(1)}px > ${MOBILE_MAX_OVERFLOW_PX}px)`,
          );
          assert.ok(
            clipMetrics.worldRight <=
              clipMetrics.playerRight + MOBILE_MAX_OVERFLOW_PX,
            `Mobile 390px dark-mode SVG world (${matchedTemplate}) clipped past inline StagePlayer right edge: worldRight=${clipMetrics.worldRight.toFixed(1)} > playerRight=${clipMetrics.playerRight.toFixed(1)} (+${clipMetrics.rightClipPx.toFixed(1)}px > ${MOBILE_MAX_OVERFLOW_PX}px)`,
          );
          assert.ok(
            clipMetrics.svgLeft !== null && clipMetrics.svgRight !== null,
            `Could not find visible primary <svg> inside ${matchedTemplate} world container`,
          );
          assert.ok(
            clipMetrics.svgLeft >=
              clipMetrics.playerLeft - MOBILE_MAX_OVERFLOW_PX,
            `Mobile 390px dark-mode primary <svg> (${matchedTemplate}) clipped past inline StagePlayer left edge: svgLeft=${clipMetrics.svgLeft.toFixed(1)} < playerLeft=${clipMetrics.playerLeft.toFixed(1)} (-${(clipMetrics.svgLeftClipPx ?? 0).toFixed(1)}px > ${MOBILE_MAX_OVERFLOW_PX}px)`,
          );
          assert.ok(
            clipMetrics.svgRight <=
              clipMetrics.playerRight + MOBILE_MAX_OVERFLOW_PX,
            `Mobile 390px dark-mode primary <svg> (${matchedTemplate}) clipped past inline StagePlayer right edge: svgRight=${clipMetrics.svgRight.toFixed(1)} > playerRight=${clipMetrics.playerRight.toFixed(1)} (+${(clipMetrics.svgRightClipPx ?? 0).toFixed(1)}px > ${MOBILE_MAX_OVERFLOW_PX}px)`,
          );
          assert.equal(
            clipMetrics.clippedSvgs.length,
            0,
            `Mobile 390px dark-mode inline <svg> element(s) in ${matchedTemplate} clipped past inline StagePlayer bounds [${clipMetrics.playerLeft.toFixed(1)}, ${clipMetrics.playerRight.toFixed(1)}]: ${JSON.stringify(clipMetrics.clippedSvgs)}`,
          );
          assert.equal(
            clipMetrics.clippedDescendants.length,
            0,
            `Mobile 390px dark-mode SVG world (${matchedTemplate}) has overflow-hidden/clip descendant(s) clipping content horizontally (> ${MOBILE_MAX_OVERFLOW_PX}px): ${JSON.stringify(clipMetrics.clippedDescendants)}`,
          );

          session.assertZeroErrors("T2-F13-05");
        },
      );
    },
  },

  // ── F14: CLI & Static Verification Gates Negative Cases (5) ─────────────
  {
    id: "T2-F14-01",
    tier: 2,
    features: ["F14"],
    title: "pnpm check:lean -- --only (missing value) exits 1 with diagnostic",
    async run(ctx) {
      const res = await ctx.runCli("pnpm", ["check:lean", "--", "--only"], {
        timeoutMs: 120_000,
      });
      const combined = `${res.stdout}\n${res.stderr}`;
      assert.equal(res.timedOut, false, "check:lean --only timed out");
      assert.equal(
        res.exitCode,
        1,
        `Expected exit code 1 for check:lean --only (missing value), got ${String(res.exitCode)}:\n${combined}`,
      );
      assert.ok(
        /FAIL.*--only/i.test(combined),
        `Expected diagnostic mentioning FAIL and --only, got:\n${combined}`,
      );
    },
  },
  {
    id: "T2-F14-02",
    tier: 2,
    features: ["F14"],
    title:
      "pnpm check:lean -- --only=nonexistent-concept-xyz (0 matches) exits 1 with diagnostic",
    async run(ctx) {
      const res = await ctx.runCli(
        "pnpm",
        ["check:lean", "--", "--only=nonexistent-concept-xyz"],
        { timeoutMs: 120_000 },
      );
      const combined = `${res.stdout}\n${res.stderr}`;
      assert.equal(res.timedOut, false, "check:lean --only=nonexistent timed out");
      assert.equal(
        res.exitCode,
        1,
        `Expected exit code 1 for check:lean 0-match filter, got ${String(res.exitCode)}:\n${combined}`,
      );
      assert.ok(
        /No concepts matched/i.test(combined) &&
          combined.includes("nonexistent-concept-xyz"),
        `Expected "No concepts matched" diagnostic citing nonexistent-concept-xyz, got:\n${combined}`,
      );
    },
  },
  {
    id: "T2-F14-03",
    tier: 2,
    features: ["F14"],
    title:
      "pnpm check:anchors -- --local --only (missing value) exits 1 with diagnostic",
    async run(ctx) {
      const res = await ctx.runCli(
        "pnpm",
        ["check:anchors", "--", "--local", "--only"],
        { timeoutMs: 120_000 },
      );
      const combined = `${res.stdout}\n${res.stderr}`;
      assert.equal(res.timedOut, false, "check:anchors --only timed out");
      assert.equal(
        res.exitCode,
        1,
        `Expected exit code 1 for check:anchors --only (missing value), got ${String(res.exitCode)}:\n${combined}`,
      );
      assert.ok(
        /FAIL.*--only/i.test(combined),
        `Expected diagnostic mentioning FAIL and --only, got:\n${combined}`,
      );
    },
  },
  {
    id: "T2-F14-04",
    tier: 2,
    features: ["F14"],
    title:
      "pnpm check:anchors -- --local --only=nonexistent-concept-xyz (0 matches) exits 1 with diagnostic",
    async run(ctx) {
      const res = await ctx.runCli(
        "pnpm",
        ["check:anchors", "--", "--local", "--only=nonexistent-concept-xyz"],
        { timeoutMs: 120_000 },
      );
      const combined = `${res.stdout}\n${res.stderr}`;
      assert.equal(
        res.timedOut,
        false,
        "check:anchors --only=nonexistent timed out",
      );
      assert.equal(
        res.exitCode,
        1,
        `Expected exit code 1 for check:anchors 0-match filter, got ${String(res.exitCode)}:\n${combined}`,
      );
      assert.ok(
        /No explanations matched/i.test(combined) &&
          combined.includes("nonexistent-concept-xyz"),
        `Expected "No explanations matched" diagnostic citing nonexistent-concept-xyz, got:\n${combined}`,
      );
    },
  },
  {
    id: "T2-F14-05",
    tier: 2,
    features: ["F14"],
    title:
      "pnpm check:anchors -- --local --only=tpil4-dtt-every-expr-has-type --json <nonexistent-dir>/out.json exits 1 with ENOENT",
    async run(ctx) {
      await ctx.withTempDir("lad-e2e-anchors-neg-", async (tmpDir) => {
        const badPath = path.join(tmpDir, "nonexistent-dir-e2e-xyz", "out.json");
        const res = await ctx.runCli(
          "pnpm",
          [
            "check:anchors",
            "--",
            "--local",
            "--only=tpil4-dtt-every-expr-has-type",
            "--json",
            badPath,
          ],
          { timeoutMs: 120_000 },
        );
        const combined = `${res.stdout}\n${res.stderr}`;
        assert.equal(res.timedOut, false, "check:anchors bad --json path timed out");
        assert.equal(
          res.exitCode,
          1,
          `Expected exit code 1 for non-existent --json parent directory, got ${String(res.exitCode)}:\n${combined}`,
        );
        assert.equal(
          fs.existsSync(badPath),
          false,
          `Output file should not have been created at ${badPath}`,
        );
        assert.ok(
          /ENOENT|no such file/i.test(combined),
          `Expected ENOENT / no such file diagnostic for unwritable --json path, got:\n${combined}`,
        );
      });
    },
  },
];
