import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  applyStudioJson,
  fulfillOfficialBookPageFromLocal,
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
  DEDICATED_SITE_URLS,
  ISOLATION_HEADERS,
  MOBILE_MAX_OVERFLOW_PX,
  MOBILE_VIEWPORT,
  MV3_MANIFEST_CONTRACT,
  MV3_SIDEPANEL_TEST_IDS,
  SITE_DIST_DIRS,
} from "./contracts.js";
import { parseHeadersFile } from "./server.js";
import type { E2ETestCase, TargetSite } from "./types.js";

function collectLocalHtmlAssetRefs(html: string): string[] {
  const refs: string[] = [];
  const regex = /\b(?:src|href)=["'](\.[^"']+)["']/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) {
    if (match[1]) refs.push(match[1]);
  }
  return refs;
}

export const TIER1_NAV_DEPLOY_CLI_TESTS: readonly E2ETestCase[] = [
  // ── F11: Navigation, Search, Pager, Deep Links & Studio (5) ─────────────
  {
    id: "T1-F11-01",
    tier: 1,
    features: ["F11"],
    title: "Sidebar TOC toggles cleanly and navigates TPIL4 & FPIL chapters updating ?page= and aria-current",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto("/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1");
        await waitForVersoProseReady(session.page);

        const sidebar = session.page.locator("[data-testid='book-toc-sidebar']");
        const toggleBtn = session.page.locator("[data-testid='toc-toggle-btn']");
        await sidebar.waitFor({ state: "visible", timeout: 10_000 });
        assert.equal(await toggleBtn.getAttribute("aria-expanded"), "true");

        await toggleBtn.click();
        assert.equal(await toggleBtn.getAttribute("aria-expanded"), "false");
        assert.equal(await sidebar.isVisible(), false);

        await toggleBtn.click();
        assert.equal(await toggleBtn.getAttribute("aria-expanded"), "true");
        await sidebar.waitFor({ state: "visible", timeout: 5_000 });

        const tacticsBtn = session.page.locator("[data-testid='toc-page-tactics']");
        await tacticsBtn.click();
        await session.page.waitForFunction(
          () => {
            const p = new URL(window.location.href).searchParams.get("page");
            return p === "Tactics/";
          },
          undefined,
          { timeout: 10_000 },
        );
        await waitForVersoProseReady(session.page);
        assert.equal(
          await tacticsBtn.getAttribute("aria-current"),
          "page",
          "toc-page-tactics must have aria-current=page after navigation",
        );

        // Switch to FPIL and navigate via TOC.
        await session.page.locator("[data-testid='switch-book-fpil']").click();
        await waitForVersoProseReady(session.page);
        const fpilTypesBtn = session.page.locator(
          "[data-testid='toc-page-getting-to-know-lean--types']",
        );
        await fpilTypesBtn.waitFor({ state: "visible", timeout: 10_000 });
        await fpilTypesBtn.click();
        await session.page.waitForFunction(
          () =>
            new URL(window.location.href).searchParams.get("page") ===
            "Getting-to-Know-Lean/Types/",
          undefined,
          { timeout: 10_000 },
        );
        assert.equal(
          await fpilTypesBtn.getAttribute("aria-current"),
          "page",
          "FPIL TOC button must gain aria-current=page after click",
        );
        session.assertZeroErrors("T1-F11-01");
      });
    },
  },
  {
    id: "T1-F11-02",
    tier: 1,
    features: ["F11"],
    title: "Full-book search returns live results in book-search-results and clicking a hit navigates to target page",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto("/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1");
        await waitForVersoProseReady(session.page);

        const searchInput = session.page.locator("[data-testid='book-search-input']");
        await searchInput.waitFor({ state: "visible", timeout: 10_000 });
        await searchInput.fill("inductive");

        const results = session.page.locator("[data-testid='book-search-results']");
        await results.waitFor({ state: "visible", timeout: 10_000 });
        const hits = results.locator(".toc-search-hit");
        const hitCount = await hits.count();
        assert.ok(
          hitCount >= 1,
          `Expected >= 1 .toc-search-hit for query "inductive", got ${hitCount}`,
        );

        // Prefer a hit targeting Inductive Types (distinct from Dependent-Type-Theory/).
        const inductiveHit = hits.filter({ hasText: /Inductive Types/i }).first();
        const targetHit = (await inductiveHit.count()) > 0 ? inductiveHit : hits.first();
        await targetHit.click();

        await session.page.waitForFunction(
          () => {
            const p = new URL(window.location.href).searchParams.get("page") ?? "";
            return p.length > 0 && p !== "Dependent-Type-Theory/";
          },
          undefined,
          { timeout: 10_000 },
        );
        await waitForVersoProseReady(session.page);
        session.assertZeroErrors("T1-F11-02");
      });
    },
  },
  {
    id: "T1-F11-03",
    tier: 1,
    features: ["F11"],
    title: "Chapter pager steps forward/backward, internal SPA link navigates cleanly, and #sectionId hash scrolls target heading into view",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto("/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1");
        await waitForVersoProseReady(session.page);

        await session.page
          .locator("[data-testid='chapter-pager']")
          .waitFor({ state: "visible", timeout: 10_000 });

        await session.page.locator("[data-testid='pager-next']").click();
        await session.page.waitForFunction(
          () =>
            new URL(window.location.href).searchParams.get("page") ===
            "Propositions-and-Proofs/",
          undefined,
          { timeout: 10_000 },
        );
        await waitForVersoProseReady(session.page);

        await session.page.locator("[data-testid='pager-prev']").click();
        await session.page.waitForFunction(
          () =>
            new URL(window.location.href).searchParams.get("page") ===
            "Dependent-Type-Theory/",
          undefined,
          { timeout: 10_000 },
        );
        await waitForVersoProseReady(session.page);

        // Step forward again and click a visible cross-chapter internal SPA link inside prose.
        await session.page.locator("[data-testid='pager-next']").click();
        await session.page.waitForFunction(
          () =>
            new URL(window.location.href).searchParams.get("page") ===
            "Propositions-and-Proofs/",
          undefined,
          { timeout: 10_000 },
        );
        await waitForVersoProseReady(session.page);

        const spaLink = session.page
          .locator(
            'div.verso-prose p a[data-lad-page="Dependent-Type-Theory/"][data-lad-hash="variables-and-sections"]',
          )
          .first();
        await spaLink.waitFor({ state: "visible", timeout: 10_000 });
        await spaLink.click();
        await session.page.waitForFunction(
          () =>
            new URL(window.location.href).searchParams.get("page") ===
            "Dependent-Type-Theory/",
          undefined,
          { timeout: 10_000 },
        );
        await waitForVersoProseReady(session.page);
        await session.page.waitForFunction(
          () => {
            const target = document.getElementById("variables-and-sections");
            if (!target) return false;
            const top = target.getBoundingClientRect().top;
            return top >= -150 && top <= window.innerHeight;
          },
          undefined,
          { timeout: 5_000 },
        );

        // Deep-link directly with a distinct lowercase #sectionId hash on fresh load.
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1#implicit-arguments",
        );
        await waitForVersoProseReady(session.page);
        await session.page.waitForFunction(
          () => {
            const target = document.getElementById("implicit-arguments");
            if (!target) return false;
            const top = target.getBoundingClientRect().top;
            return top >= -150 && top <= window.innerHeight;
          },
          undefined,
          { timeout: 5_000 },
        );

        const hashCheck = await session.page.evaluate(() => {
          const target = document.getElementById("implicit-arguments");
          if (!target) return null;
          const rect = target.getBoundingClientRect();
          return {
            exists: true,
            top: rect.top,
            innerHeight: window.innerHeight,
            scrollY: window.scrollY,
          };
        });
        assert.ok(
          hashCheck?.exists,
          "Target heading #implicit-arguments not found in DOM",
        );
        assert.ok(
          hashCheck.top >= -150 && hashCheck.top <= hashCheck.innerHeight,
          `Expected #implicit-arguments to scroll into viewport, got top=${hashCheck.top} (innerHeight=${hashCheck.innerHeight}, scrollY=${hashCheck.scrollY})`,
        );
        session.assertZeroErrors("T1-F11-03");
      });
    },
  },
  {
    id: "T1-F11-04",
    tier: 1,
    features: ["F11"],
    title: "StudioView opens requested ?id=, toggles Compare-4 grid, and filters concepts via Studio search & template dropdown",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: "tpil4-dtt-every-expr-has-type",
        });

        const currentItem = session.page.locator(
          "button.studio-item[aria-current='true']",
        );
        await currentItem.waitFor({ state: "visible", timeout: 10_000 });
        const currentText = (await currentItem.innerText()).trim();
        assert.ok(
          /Dependent-Type-Theory/i.test(currentText),
          `Expected active Studio item to belong to Dependent-Type-Theory, got: "${currentText}"`,
        );

        const jsonBtn = session.page.locator("[data-testid='studio-json-btn']");
        const editor = getStudioJsonEditor(session.page);
        const jsonWasVisible = await editor.isVisible();
        if (!jsonWasVisible) {
          await jsonBtn.click();
          await editor.waitFor({ state: "visible", timeout: 10_000 });
        }
        const activeConcept = JSON.parse(await editor.inputValue()) as {
          id?: string;
        };
        assert.equal(
          activeConcept.id,
          "tpil4-dtt-every-expr-has-type",
          `Expected ?id=tpil4-dtt-every-expr-has-type to load that concept, got id="${String(activeConcept.id)}"`,
        );
        if (!jsonWasVisible) {
          await jsonBtn.click();
        }

        // Compare-4 toggle.
        const compareBtn = session.page.locator("[data-testid='studio-compare-btn']");
        await compareBtn.click();
        const compareGrid = session.page.locator("[data-testid='studio-compare-grid']");
        await compareGrid.waitFor({ state: "visible", timeout: 10_000 });
        assert.equal(
          await compareGrid.locator("[data-testid='lad-stage-player']").count(),
          4,
          "Expected studio-compare-grid to render all 4 persona StagePlayers",
        );
        await compareBtn.click();

        // Studio search input & template dropdown filters.
        const items = session.page.locator("button.studio-item");
        const initialCount = await items.count();
        assert.ok(initialCount > 10, `Expected > 10 Studio items, got ${initialCount}`);

        const searchInput = getStudioSearchInput(session.page);
        assert.ok(
          (await searchInput.count()) > 0 && (await searchInput.isVisible()),
          "StudioView compact search input not found/visible in sidebar",
        );
        await searchInput.fill("monad");
        const searchedCount = await items.count();
        assert.ok(
          searchedCount > 0 && searchedCount < initialCount,
          `Expected Studio search "monad" to filter concept count (got ${searchedCount} of ${initialCount})`,
        );
        await searchInput.fill("");
        assert.equal(
          await items.count(),
          initialCount,
          "Clearing Studio search input did not restore full concept list",
        );

        const templateFilter = getStudioTemplateFilter(session.page);
        assert.ok(
          (await templateFilter.count()) > 0 && (await templateFilter.isVisible()),
          "StudioView template filter dropdown not found/visible in sidebar",
        );
        const optionValues = await templateFilter
          .locator("option")
          .evaluateAll((opts) =>
            opts.map((o) => (o as HTMLOptionElement).value).filter(Boolean),
          );
        const specificOption =
          optionValues.find((v) => v === "shape-sorter") ??
          optionValues.find((v) => v !== "all" && v !== "All");
        assert.ok(
          specificOption,
          `Expected specific template options in Studio template filter dropdown, got: ${JSON.stringify(optionValues)}`,
        );
        await templateFilter.selectOption(specificOption);
        const filteredCount = await items.count();
        assert.ok(
          filteredCount > 0 && filteredCount < initialCount,
          `Expected Studio template filter "${specificOption}" to filter concept list (got ${filteredCount} of ${initialCount})`,
        );
        session.assertZeroErrors("T1-F11-04");
      });
    },
  },
  {
    id: "T1-F11-05",
    tier: 1,
    features: ["F11"],
    title: "StudioView live JSON editor validates schema-compliant edits and updates StagePlayer title/caption immediately",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: "tpil4-dtt-every-expr-has-type",
          persona: "beginner",
        });
        await stepStagePlayerToIndex(session.page, 0);

        await session.page.locator("[data-testid='studio-json-btn']").click();
        const editor = getStudioJsonEditor(session.page);
        await editor.waitFor({ state: "visible", timeout: 10_000 });

        const original = JSON.parse(await editor.inputValue()) as {
          variants: {
            beginner: {
              title: string;
              steps: Array<{ caption: string }>;
            };
          };
        };
        const editedTitle = "E2E Live Studio Edited Title";
        const editedCaption = "E2E live JSON caption verified immediately.";
        original.variants.beginner.title = editedTitle;
        original.variants.beginner.steps[0]!.caption = editedCaption;

        const statusText = await applyStudioJson(
          session.page,
          JSON.stringify(original, null, 2),
        );
        assert.ok(
          statusText.includes("Valid Scene Schema"),
          `Expected "Valid Scene Schema" status banner, got: "${statusText}"`,
        );

        const renderedTitle = (
          await session.page.locator(".lad-stage-title").first().innerText()
        ).trim();
        const renderedCaption = (
          await session.page
            .locator("[data-testid='lad-step-caption']")
            .first()
            .innerText()
        ).trim();
        assert.equal(renderedTitle, editedTitle, "StagePlayer title did not update live from JSON edit");
        assert.ok(
          renderedCaption.includes(editedCaption),
          `StagePlayer caption did not update live from JSON edit; got: "${renderedCaption}"`,
        );
        session.assertZeroErrors("T1-F11-05");
      });
    },
  },

  // ── F12: Multi-Target Deployment & Isolation Integrity (5) ──────────────
  {
    id: "T1-F12-01",
    tier: 1,
    features: ["F12"],
    title: "Hub dist/ displays both book switcher pills, hides sister-book-link, and switches TPIL4 ↔ FPIL cleanly",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto("/?noautoboot=1");
        await waitForVersoProseReady(session.page);

        const tpilBtn = session.page.locator("[data-testid='switch-book-tpil4']");
        const fpilBtn = session.page.locator("[data-testid='switch-book-fpil']");
        await tpilBtn.waitFor({ state: "visible", timeout: 10_000 });
        await fpilBtn.waitFor({ state: "visible", timeout: 10_000 });
        assert.equal(
          await session.page.locator("[data-testid='sister-book-link']").count(),
          0,
          "Hub deployment should not show standalone sister-book-link",
        );

        const tpilCls = (await tpilBtn.getAttribute("class")) ?? "";
        assert.ok(tpilCls.includes("is-active"), `Expected TPIL4 active by default, got: ${tpilCls}`);

        await fpilBtn.click();
        await session.page.waitForFunction(
          () =>
            document
              .querySelector("[data-testid='switch-book-fpil']")
              ?.classList.contains("is-active") ?? false,
          undefined,
          { timeout: 10_000 },
        );
        await waitForVersoProseReady(session.page);

        await tpilBtn.click();
        await session.page.waitForFunction(
          () =>
            document
              .querySelector("[data-testid='switch-book-tpil4']")
              ?.classList.contains("is-active") ?? false,
          undefined,
          { timeout: 10_000 },
        );
        await waitForVersoProseReady(session.page);
        session.assertZeroErrors("T1-F12-01");
      });
    },
  },
  {
    id: "T1-F12-02",
    tier: 1,
    features: ["F12"],
    title: "Standalone dist-tpil4/ hides book switcher, links to dedicated FPIL URL, and returns 404 for pruned FPIL manifest",
    async run(ctx) {
      const tpil4Url = await ctx.getSiteUrl("tpil4");
      const prunedResp = await fetch(`${tpil4Url}/synced-books/fpil/manifest.json`);
      assert.equal(
        prunedResp.status,
        404,
        `Expected pruned FPIL manifest on dist-tpil4/ to return 404, got ${prunedResp.status}`,
      );

      await ctx.withPage({ site: "tpil4" }, async (session) => {
        await session.goto("/?noautoboot=1");
        await waitForVersoProseReady(session.page);

        assert.equal(
          await session.page.locator("[data-testid='switch-book-tpil4']").count(),
          0,
          "Standalone dist-tpil4 must hide switch-book-tpil4",
        );
        assert.equal(
          await session.page.locator("[data-testid='switch-book-fpil']").count(),
          0,
          "Standalone dist-tpil4 must hide switch-book-fpil",
        );

        const sister = session.page.locator("[data-testid='sister-book-link']");
        await sister.waitFor({ state: "visible", timeout: 10_000 });
        assert.equal(
          await sister.getAttribute("href"),
          DEDICATED_SITE_URLS.fpil,
          "Standalone dist-tpil4 sister-book-link href mismatch",
        );
        session.assertZeroErrors("T1-F12-02");
      });
    },
  },
  {
    id: "T1-F12-03",
    tier: 1,
    features: ["F12"],
    title: "Standalone dist-fpil/ hides book switcher, links to dedicated TPIL4 URL, and returns 404 for pruned TPIL4 manifest",
    async run(ctx) {
      const fpilUrl = await ctx.getSiteUrl("fpil");
      const prunedResp = await fetch(`${fpilUrl}/synced-books/tpil4/manifest.json`);
      assert.equal(
        prunedResp.status,
        404,
        `Expected pruned TPIL4 manifest on dist-fpil/ to return 404, got ${prunedResp.status}`,
      );

      await ctx.withPage({ site: "fpil" }, async (session) => {
        await session.goto("/?noautoboot=1");
        await waitForVersoProseReady(session.page);

        assert.equal(
          await session.page.locator("[data-testid='switch-book-tpil4']").count(),
          0,
          "Standalone dist-fpil must hide switch-book-tpil4",
        );
        assert.equal(
          await session.page.locator("[data-testid='switch-book-fpil']").count(),
          0,
          "Standalone dist-fpil must hide switch-book-fpil",
        );

        const sister = session.page.locator("[data-testid='sister-book-link']");
        await sister.waitFor({ state: "visible", timeout: 10_000 });
        assert.equal(
          await sister.getAttribute("href"),
          DEDICATED_SITE_URLS.tpil4,
          "Standalone dist-fpil sister-book-link href mismatch",
        );
        session.assertZeroErrors("T1-F12-03");
      });
    },
  },
  {
    id: "T1-F12-04",
    tier: 1,
    features: ["F12"],
    title: "All 3 targets ship identical COOP/COEP/CORP _headers and run with window.crossOriginIsolated === true",
    async run(ctx) {
      const sites: readonly TargetSite[] = ["hub", "tpil4", "fpil"];
      const headerBuffers = sites.map((site) => {
        const headersPath = path.join(ctx.repoRoot, SITE_DIST_DIRS[site], "_headers");
        assert.ok(fs.existsSync(headersPath), `Missing _headers file at ${headersPath}`);
        const parsed = parseHeadersFile(headersPath);
        const normalized: Record<string, string> = {};
        for (const [k, v] of Object.entries(parsed)) {
          normalized[k.toLowerCase()] = v;
        }
        for (const [reqKey, reqVal] of Object.entries(ISOLATION_HEADERS)) {
          assert.equal(
            normalized[reqKey],
            reqVal,
            `${site} _headers missing/mismatched ${reqKey}`,
          );
        }
        return fs.readFileSync(headersPath);
      });

      assert.equal(
        Buffer.compare(headerBuffers[0]!, headerBuffers[1]!),
        0,
        "dist/_headers and dist-tpil4/_headers are not byte-identical",
      );
      assert.equal(
        Buffer.compare(headerBuffers[0]!, headerBuffers[2]!),
        0,
        "dist/_headers and dist-fpil/_headers are not byte-identical",
      );

      for (const site of sites) {
        await ctx.withPage({ site }, async (session) => {
          await session.goto("/?noautoboot=1");
          await waitForVersoProseReady(session.page);
          const coi = await session.page.evaluate(() => window.crossOriginIsolated);
          assert.equal(
            coi,
            true,
            `Expected window.crossOriginIsolated === true on site=${site}, got ${String(coi)}`,
          );
          session.assertZeroErrors(`T1-F12-04:${site}`);
        });
      }
    },
  },
  {
    id: "T1-F12-05",
    tier: 1,
    features: ["F12"],
    title: "Navigating Hub, Standalone TPIL4, Standalone FPIL, and Studio yields zero console.error, pageerror, or same-origin HTTP >= 400",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto("/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1");
        await waitForVersoProseReady(session.page);
        await session.goto(
          "/?book=fpil&page=Getting-to-Know-Lean%2FEvaluating-Expressions%2F&noautoboot=1",
        );
        await waitForVersoProseReady(session.page);
        await openStudio(session.page, session.baseUrl);
        session.assertZeroErrors("T1-F12-05:hub");
      });

      for (const site of ["tpil4", "fpil"] as const) {
        await ctx.withPage({ site }, async (session) => {
          await session.goto("/?noautoboot=1");
          await waitForVersoProseReady(session.page);
          await openStudio(session.page, session.baseUrl);
          session.assertZeroErrors(`T1-F12-05:${site}`);
        });
      }
    },
  },

  // ── F13: Chrome MV3 Extension, Dark/Light Themes & Mobile 390px (5) ─────
  {
    id: "T1-F13-01",
    tier: 1,
    features: ["F13"],
    title: "apps/extension/dist/manifest.json satisfies MV3/COOP/COEP/4-host contract and all referenced files exist on disk",
    async run(ctx) {
      const extDir = path.join(ctx.repoRoot, "apps/extension/dist");
      const manifestPath = path.join(extDir, "manifest.json");
      assert.ok(fs.existsSync(manifestPath), `Missing MV3 manifest at ${manifestPath}`);

      const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as {
        manifest_version?: number;
        permissions?: string[];
        cross_origin_opener_policy?: { value?: string };
        cross_origin_embedder_policy?: { value?: string };
        host_permissions?: string[];
        background?: { service_worker?: string };
        action?: { default_popup?: string };
        side_panel?: { default_path?: string };
        content_scripts?: Array<{ matches?: string[]; js?: string[] }>;
      };

      assert.equal(manifest.manifest_version, MV3_MANIFEST_CONTRACT.manifestVersion);
      for (const perm of MV3_MANIFEST_CONTRACT.requiredPermissions) {
        assert.ok(
          manifest.permissions?.includes(perm),
          `MV3 manifest missing required permission "${perm}"`,
        );
      }
      assert.equal(
        manifest.cross_origin_opener_policy?.value,
        MV3_MANIFEST_CONTRACT.coop,
      );
      assert.equal(
        manifest.cross_origin_embedder_policy?.value,
        MV3_MANIFEST_CONTRACT.coep,
      );

      for (const pattern of MV3_MANIFEST_CONTRACT.hostPatterns) {
        assert.ok(
          manifest.host_permissions?.includes(pattern),
          `MV3 manifest host_permissions missing pattern: ${pattern}`,
        );
        assert.ok(
          manifest.content_scripts?.[0]?.matches?.includes(pattern),
          `MV3 manifest content_scripts[0].matches missing pattern: ${pattern}`,
        );
      }

      const filesToVerify = new Set<string>();
      if (manifest.background?.service_worker) {
        filesToVerify.add(manifest.background.service_worker);
      }
      if (manifest.action?.default_popup) {
        filesToVerify.add(manifest.action.default_popup);
      }
      if (manifest.side_panel?.default_path) {
        filesToVerify.add(manifest.side_panel.default_path);
      }
      for (const cs of manifest.content_scripts ?? []) {
        for (const jsFile of cs.js ?? []) {
          filesToVerify.add(jsFile);
        }
      }

      assert.ok(filesToVerify.size >= 4, "Expected >= 4 referenced extension files");
      for (const rel of filesToVerify) {
        const abs = path.join(extDir, rel);
        assert.ok(fs.existsSync(abs), `Referenced MV3 asset missing on disk: ${rel}`);
        if (rel.endsWith(".html")) {
          const html = fs.readFileSync(abs, "utf8");
          for (const assetRef of collectLocalHtmlAssetRefs(html)) {
            const assetAbs = path.resolve(path.dirname(abs), assetRef);
            assert.ok(
              fs.existsSync(assetAbs),
              `Asset "${assetRef}" referenced in ${rel} missing on disk`,
            );
          }
        }
      }
    },
  },
  {
    id: "T1-F13-02",
    tier: 1,
    features: ["F13"],
    title: "Unpacked MV3 extension boots service worker and sidepanel.html runs crossOriginIsolated with init-only QED64 and Animations tab",
    async run(ctx) {
      await ctx.withExtension(async (ext) => {
        assert.ok(ext.extId.length > 0, "Expected non-empty extension ID");
        const sp = await ext.openSidepanel({ stubEmbed: true });
        try {
          const coi = await sp.evaluate(() => window.crossOriginIsolated);
          assert.equal(
            coi,
            true,
            `Expected sidepanel.html window.crossOriginIsolated === true, got ${String(coi)}`,
          );

          const qedTab = sp.locator(`[data-testid='${MV3_SIDEPANEL_TEST_IDS.tabQed64}']`);
          const animTab = sp.locator(
            `[data-testid='${MV3_SIDEPANEL_TEST_IDS.tabAnimations}']`,
          );
          const iframe = sp.locator(
            `[data-testid='${MV3_SIDEPANEL_TEST_IDS.qed64Iframe}']`,
          );

          assert.equal(await qedTab.getAttribute("aria-selected"), "true");
          await iframe.waitFor({ state: "visible", timeout: 10_000 });
          const src = (await iframe.getAttribute("src")) ?? "";
          assert.ok(
            src.includes("env=init"),
            `Expected sidepanel iframe src to use env=init, got: ${src}`,
          );

          await animTab.click();
          assert.equal(
            await animTab.getAttribute("aria-selected"),
            "true",
            "sp-tab-animations did not become aria-selected=true on click",
          );
          await sp
            .locator("[data-testid='lad-companion-stage']")
            .waitFor({ state: "visible", timeout: 10_000 });
          assert.equal(
            await iframe.count(),
            1,
            "sp-qed64-iframe should remain mounted when switching to sp-tab-animations",
          );
        } finally {
          await sp.close();
        }
      });
    },
  },
  {
    id: "T1-F13-03",
    tier: 1,
    features: ["F13"],
    title: "Unpacked MV3 content script injects open Shadow DOM host, prose beacons, and QED64 buttons onto official TPIL4 page",
    async run(ctx) {
      await ctx.withExtension(async (ext) => {
        const page = await ext.context.newPage();
        try {
          const officialUrl = await fulfillOfficialBookPageFromLocal(
            page,
            ctx.repoRoot,
            "tpil4",
            "dependent-type-theory",
          );
          await page.goto(officialUrl, {
            waitUntil: "domcontentloaded",
            timeout: 20_000,
          });
          await page.waitForSelector("#lad-ext-shadow-host", {
            state: "attached",
            timeout: 15_000,
          });
          await page.waitForSelector(".lad-ext-beacon", { timeout: 15_000 });

          const injected = await page.evaluate(() => {
            const host = document.getElementById("lad-ext-shadow-host");
            const sr = host?.shadowRoot ?? null;
            return {
              hasHost: Boolean(host),
              hasOpenShadowRoot: Boolean(sr),
              styleCount: sr ? sr.querySelectorAll("style").length : 0,
              beaconCount: document.querySelectorAll(".lad-ext-beacon").length,
              qedBtnCount: document.querySelectorAll(".lad-ext-qed-btn").length,
            };
          });

          assert.equal(injected.hasHost, true, "#lad-ext-shadow-host not attached");
          assert.equal(
            injected.hasOpenShadowRoot,
            true,
            "#lad-ext-shadow-host missing open shadowRoot",
          );
          assert.ok(
            injected.styleCount >= 1,
            "Expected self-contained <style> inside Shadow DOM host",
          );
          assert.ok(
            injected.beaconCount >= 1,
            `Expected >= 1 .lad-ext-beacon injected on official TPIL4 page, got ${injected.beaconCount}`,
          );
          assert.ok(
            injected.qedBtnCount >= 1,
            `Expected >= 1 .lad-ext-qed-btn injected on official TPIL4 page, got ${injected.qedBtnCount}`,
          );

          await page.locator(".lad-ext-beacon").first().click();
          await page.waitForFunction(
            () => {
              const sr = document.getElementById("lad-ext-shadow-host")?.shadowRoot;
              return Boolean(sr?.querySelector("[data-testid='lad-stage-player']"));
            },
            undefined,
            { timeout: 10_000 },
          );
        } finally {
          await page.close();
        }
      });
    },
  },
  {
    id: "T1-F13-04",
    tier: 1,
    features: ["F13"],
    title: "theme-toggle switches data-theme between light and dark, persists localStorage['lad-theme'], and renders SVG stages cleanly",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&noautoboot=1",
        );
        await waitForVersoProseReady(session.page);
        await pauseStagePlayerIfPlaying(session.page);

        const toggle = session.page.locator("[data-testid='theme-toggle']");
        await toggle.waitFor({ state: "visible", timeout: 10_000 });

        const readTheme = async (): Promise<{ dom: string | undefined; ls: string | null }> =>
          await session.page.evaluate(() => ({
            dom: document.documentElement.dataset.theme,
            ls: window.localStorage.getItem("lad-theme"),
          }));

        const initial = await readTheme();
        const expectedToggled = initial.dom === "dark" ? "light" : "dark";

        await toggle.click();
        const afterFirst = await readTheme();
        assert.equal(afterFirst.dom, expectedToggled, "documentElement.dataset.theme did not toggle");
        assert.equal(afterFirst.ls, expectedToggled, "localStorage['lad-theme'] did not persist toggle");

        const darkSvgBox = await session.page
          .locator("[data-testid='lad-stage-player'] svg")
          .first()
          .boundingBox();
        assert.ok(
          darkSvgBox && darkSvgBox.width > 0 && darkSvgBox.height > 0,
          "SVG stage not visible after first theme toggle",
        );

        await toggle.click();
        const afterSecond = await readTheme();
        assert.equal(afterSecond.dom, initial.dom ?? "light");
        assert.equal(afterSecond.ls, initial.dom ?? "light");

        const lightSvgBox = await session.page
          .locator("[data-testid='lad-stage-player'] svg")
          .first()
          .boundingBox();
        assert.ok(
          lightSvgBox && lightSvgBox.width > 0 && lightSvgBox.height > 0,
          "SVG stage not visible after toggling theme back",
        );
        session.assertZeroErrors("T1-F13-04");
      });
    },
  },
  {
    id: "T1-F13-05",
    tier: 1,
    features: ["F13"],
    title: "Mobile viewport (390×844) opens inline .lad-inline-mobile-slot StagePlayer on beacon click with <= 4px horizontal overflow",
    async run(ctx) {
      await ctx.withPage(
        { site: "hub", viewport: MOBILE_VIEWPORT, deviceScaleFactor: 2 },
        async (session) => {
          await session.goto(
            "/?book=tpil4&page=Dependent-Type-Theory%2F&noautoboot=1",
          );
          const beacons = await waitForBeaconsSettled(session.page);
          assert.ok(beacons >= 1, `Expected >= 1 beacon on mobile, got ${beacons}`);

          const overflowBefore = await session.page.evaluate(
            () => document.documentElement.scrollWidth - window.innerWidth,
          );
          assert.ok(
            overflowBefore <= MOBILE_MAX_OVERFLOW_PX,
            `Mobile horizontal overflow before beacon click: ${overflowBefore}px > ${MOBILE_MAX_OVERFLOW_PX}px`,
          );

          await session.page.locator("[data-testid^='lad-beacon-']").first().click();
          const inlinePlayer = session.page
            .locator(".lad-inline-mobile-slot [data-testid='lad-stage-player']")
            .first();
          await inlinePlayer.waitFor({ state: "visible", timeout: 10_000 });

          const overflowAfter = await session.page.evaluate(
            () => document.documentElement.scrollWidth - window.innerWidth,
          );
          assert.ok(
            overflowAfter <= MOBILE_MAX_OVERFLOW_PX,
            `Mobile horizontal overflow after opening inline StagePlayer: ${overflowAfter}px > ${MOBILE_MAX_OVERFLOW_PX}px`,
          );
          session.assertZeroErrors("T1-F13-05");
        },
      );
    },
  },

  // ── F14: CLI & Static Verification Gates (5) ────────────────────────────
  {
    id: "T1-F14-01",
    tier: 1,
    features: ["F14"],
    title: "pnpm check:lean -- --only=tpil4-dtt-every-expr-has-type verifies per-step + concatenated Init-only Lean 4.36 bundles",
    async run(ctx) {
      const res = await ctx.runCli(
        "pnpm",
        ["check:lean", "--", "--only=tpil4-dtt-every-expr-has-type"],
        { timeoutMs: 120_000 },
      );
      assert.equal(res.timedOut, false, "pnpm check:lean timed out");
      assert.equal(
        res.exitCode,
        0,
        `pnpm check:lean failed (exit=${String(res.exitCode)}): ${res.stderr || res.stdout}`,
      );
      assert.ok(
        /per-step snippets/i.test(res.stdout) &&
          /concatenated concept bundles/i.test(res.stdout) &&
          /Init-only/i.test(res.stdout),
        `Expected check:lean stdout to confirm per-step + concatenated Init-only verification; got:\n${res.stdout}`,
      );
    },
  },
  {
    id: "T1-F14-02",
    tier: 1,
    features: ["F14"],
    title: "pnpm check:anchors -- --local --strict --only=tpil4-dtt-every-expr-has-type exits 0 with 1/1 matched",
    async run(ctx) {
      const res = await ctx.runCli(
        "pnpm",
        [
          "check:anchors",
          "--",
          "--local",
          "--strict",
          "--only=tpil4-dtt-every-expr-has-type",
        ],
        { timeoutMs: 60_000 },
      );
      assert.equal(res.timedOut, false, "pnpm check:anchors timed out");
      assert.equal(
        res.exitCode,
        0,
        `pnpm check:anchors failed (exit=${String(res.exitCode)}): ${res.stderr || res.stdout}`,
      );
      assert.ok(
        res.stdout.includes("1/1 matched (0 drifted, 0 missing)"),
        `Expected "1/1 matched (0 drifted, 0 missing)" in check:anchors output; got:\n${res.stdout}`,
      );
    },
  },
  {
    id: "T1-F14-03",
    tier: 1,
    features: ["F14"],
    title: "pnpm check:anchors -- --local --strict --only=fpil-eval-algebra-machine --json --markdown produces valid exact-section reports",
    async run(ctx) {
      await ctx.withTempDir("lad-e2e-anchors-", async (tmpDir) => {
        const jsonPath = path.join(tmpDir, "anchor-report.json");
        const mdPath = path.join(tmpDir, "anchor-report.md");

        const res = await ctx.runCli(
          "pnpm",
          [
            "check:anchors",
            "--",
            "--local",
            "--strict",
            "--only=fpil-eval-algebra-machine",
            "--json",
            jsonPath,
            "--markdown",
            mdPath,
          ],
          { timeoutMs: 60_000 },
        );

        assert.equal(res.timedOut, false, "pnpm check:anchors report run timed out");
        assert.equal(
          res.exitCode,
          0,
          `pnpm check:anchors report run failed (exit=${String(res.exitCode)}): ${res.stderr || res.stdout}`,
        );
        assert.ok(fs.existsSync(jsonPath), "Expected JSON anchor report file to be created");
        assert.ok(fs.existsSync(mdPath), "Expected Markdown anchor report file to be created");

        const jsonReport = JSON.parse(fs.readFileSync(jsonPath, "utf8")) as {
          results?: Array<{
            id?: string;
            status?: string;
            matchQuality?: string;
          }>;
        };
        assert.equal(
          jsonReport.results?.length,
          1,
          `Expected 1 anchor result in JSON report, got ${String(jsonReport.results?.length)}`,
        );
        assert.equal(jsonReport.results[0]?.id, "fpil-eval-algebra-machine");
        assert.equal(jsonReport.results[0]?.status, "ok");
        assert.equal(jsonReport.results[0]?.matchQuality, "exact-section");

        const mdContent = fs.readFileSync(mdPath, "utf8");
        assert.ok(
          mdContent.includes("## Anchor Drift Report") &&
            mdContent.includes("Total anchors checked:** 1") &&
            mdContent.includes("Exact matches:** 1") &&
            mdContent.includes("Broken / missing:** 0") &&
            mdContent.includes("exact-section"),
          `Markdown report missing expected drift summary contract:\n${mdContent.slice(0, 400)}`,
        );
      });
    },
  },
  {
    id: "T1-F14-04",
    tier: 1,
    features: ["F14"],
    title: "pnpm test exits 0 and runs Vitest unit suites across @lad/core, @lad/content, and @lad/player",
    async run(ctx) {
      const playerTestsDir = path.join(
        ctx.repoRoot,
        "packages/player/src/__tests__",
      );
      const hasPlayerTestsDir = fs.existsSync(playerTestsDir);
      const playerTestFiles = hasPlayerTestsDir
        ? fs
            .readdirSync(playerTestsDir)
            .filter((f) => /\.test\.tsx?$/.test(f))
        : [];

      const res = await ctx.runCli("pnpm", ["test"], { timeoutMs: 120_000 });
      assert.equal(res.timedOut, false, "pnpm test timed out");
      assert.equal(
        res.exitCode,
        0,
        `pnpm test failed (exit=${String(res.exitCode)}): ${res.stderr || res.stdout}`,
      );
      assert.ok(
        playerTestFiles.length >= 1,
        `Expected >= 1 Vitest test file in packages/player/src/__tests__/, found ${playerTestFiles.length}`,
      );

      const combined = `${res.stdout}\n${res.stderr}`;
      assert.ok(
        combined.includes("packages/core/src/__tests__/"),
        "Vitest output did not include @lad/core test execution",
      );
      assert.ok(
        combined.includes("packages/content/src/__tests__/"),
        "Vitest output did not include @lad/content test execution",
      );
      assert.ok(
        combined.includes("packages/player/src/__tests__/"),
        "Vitest output did not confirm @lad/player test file execution",
      );
    },
  },
  {
    id: "T1-F14-05",
    tier: 1,
    features: ["F14"],
    title: "pnpm typecheck exits 0 cleanly across all 5 workspace packages",
    async run(ctx) {
      const res = await ctx.runCli("pnpm", ["typecheck"], {
        timeoutMs: 180_000,
      });
      assert.equal(res.timedOut, false, "pnpm typecheck timed out");
      assert.equal(
        res.exitCode,
        0,
        `pnpm typecheck failed (exit=${String(res.exitCode)}): ${res.stderr || res.stdout}`,
      );
      const combined = `${res.stdout}\n${res.stderr}`;
      for (const pkg of [
        "packages/core",
        "packages/player",
        "packages/content",
        "apps/extension",
        "apps/web",
      ]) {
        assert.ok(
          combined.includes(pkg),
          `pnpm typecheck output did not confirm workspace package "${pkg}"`,
        );
      }
    },
  },
];
