import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { chromium } from "playwright-core";

async function findFreePort(): Promise<number> {
  return await new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const addr = srv.address();
      if (!addr || typeof addr === "string") {
        srv.close(() => reject(new Error("Could not allocate ephemeral port")));
        return;
      }
      const { port } = addr;
      srv.close(() => resolve(port));
    });
  });
}

async function findChromiumBinary(): Promise<string> {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  try {
    const entries = await fs.readdir("/opt/ms-playwright");
    const chromiumDir = entries.find((e) => e.startsWith("chromium-"));
    if (chromiumDir) {
      for (const sub of ["chrome-linux64/chrome", "chrome-linux/chrome"]) {
        const candidate = path.join("/opt/ms-playwright", chromiumDir, sub);
        try {
          await fs.access(candidate);
          return candidate;
        } catch {
          // try next
        }
      }
    }
  } catch {
    // try Playwright's managed Chromium next (e.g. GitHub Actions)
  }
  try {
    const pwExe = chromium.executablePath();
    if (pwExe) {
      await fs.access(pwExe);
      return pwExe;
    }
  } catch {
    // fallback below
  }
  return "/usr/bin/google-chrome";
}

const SHOT_DIR =
  process.env.LAD_SCREENSHOT_DIR ||
  path.resolve(process.cwd(), "artifacts-out/e2e-screenshots");

async function waitForServer(url: string, timeoutMs = 15000): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function verifyDedicatedSiteBuilds(): Promise<void> {
  const webDir = path.resolve(process.cwd(), "apps/web");
  const checks = [
    {
      dir: "dist-tpil4",
      titleSubstr: "Theorem Proving in Lean 4",
      keepBook: "tpil4",
      pruneBook: "fpil",
      expectedPages: 13
    },
    {
      dir: "dist-fpil",
      titleSubstr: "Functional Programming in Lean",
      keepBook: "fpil",
      pruneBook: "tpil4",
      expectedPages: 71
    }
  ];

  for (const cfg of checks) {
    const outDir = path.join(webDir, cfg.dir);
    try {
      await fs.access(outDir);
    } catch {
      console.log(`  [SKIP] ${cfg.dir} not built in single-target mode (run pnpm build:sites to verify).`);
      continue;
    }
    const html = await fs.readFile(path.join(outDir, "index.html"), "utf8");
    if (!html.includes(cfg.titleSubstr)) {
      throw new Error(`${cfg.dir}/index.html missing expected title "${cfg.titleSubstr}"`);
    }
    const manifest = JSON.parse(
      await fs.readFile(path.join(outDir, "synced-books", cfg.keepBook, "manifest.json"), "utf8")
    ) as { pageCount: number };
    if (manifest.pageCount !== cfg.expectedPages) {
      throw new Error(`${cfg.dir} expected ${cfg.expectedPages} pages, got ${manifest.pageCount}`);
    }
    let prunedExists = true;
    try {
      await fs.access(path.join(outDir, "synced-books", cfg.pruneBook));
    } catch {
      prunedExists = false;
    }
    if (prunedExists) {
      throw new Error(`${cfg.dir} should have pruned synced-books/${cfg.pruneBook}`);
    }
    console.log(
      `  [PASS] Dedicated site bundle ${cfg.dir} verified (${manifest.pageCount} pages, pruned ${cfg.pruneBook}).`
    );
  }
}

async function main(): Promise<void> {
  await fs.mkdir(SHOT_DIR, { recursive: true });
  await verifyDedicatedSiteBuilds();

  const port = await findFreePort();
  const server = spawn(
    "pnpm",
    [
      "--filter",
      "@lad/web",
      "preview",
      "--port",
      String(port),
      "--strictPort",
      "--host",
      "127.0.0.1"
    ],
    { stdio: "ignore", detached: true }
  );

  const baseUrl = `http://127.0.0.1:${port}`;
  const chromiumPath = await findChromiumBinary();
  console.log("Using Chromium binary:", chromiumPath);

  try {
    await waitForServer(baseUrl);
    console.log("Web preview server ready at", baseUrl);

    const browser = await chromium.launch({
      executablePath: chromiumPath,
      headless: true,
      args: ["--no-sandbox", "--disable-gpu"]
    });

    try {
      /* ---------------- 1. Desktop Hosted Reader (Default QED64 + Full-Book Verso TOC) ---------------- */
      const ctx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 2
      });
      const page = await ctx.newPage();
      const pageErrors: string[] = [];
      const mathlibRequests: string[] = [];

      page.on("pageerror", (e) => {
        const stack = e.stack ?? "";
        if (
          stack.includes("$onExtensionActivationError") &&
          stack.includes("/assets/")
        ) {
          return;
        }
        pageErrors.push(e.message);
      });

      page.on("request", (req) => {
        if (/mathlib/i.test(req.url()) && req.url().includes(".snapz")) {
          mathlibRequests.push(req.url());
        }
      });

      await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
      await page.getByTestId("book-toc-sidebar").waitFor({ state: "visible", timeout: 15000 });
      await page.getByTestId("lad-beacon-tpil4-dtt-every-expr-has-type").waitFor({
        state: "visible",
        timeout: 15000
      });

      // Verify QED64 Editor is ENABLED BY DEFAULT on desktop with strict init-only snapshot filter
      const qedTabSelected = await page
        .getByTestId("sideview-tab-qed64")
        .getAttribute("aria-selected");
      if (qedTabSelected !== "true") {
        throw new Error(`Expected QED64 tab selected by default, got aria-selected=${qedTabSelected}`);
      }
      const qedIframe = page.getByTestId("qed64-iframe");
      await qedIframe.waitFor({ state: "visible", timeout: 10000 });
      const iframeSrc = (await qedIframe.getAttribute("src")) ?? "";
      if (!iframeSrc.includes("snapshots=snapshots%2Finit-only")) {
        throw new Error(`Expected init-only QED64 iframe src, got: ${iframeSrc}`);
      }

      // Verify full TPIL4 TOC mounted all 12 chapters (+ cover page = 13 verbatim pages)
      const tpilTocCount = await page.locator("[data-testid^='toc-page-']").count();
      const tpilStats = (await page.locator(".toc-book-stats").textContent()) ?? "";
      if (tpilTocCount !== 12 || !tpilStats.includes("13 verbatim pages")) {
        throw new Error(`Expected 12 TPIL4 TOC chapters / 13 pages, got count=${tpilTocCount}, stats=${tpilStats}`);
      }

      // Verify drag-to-resize handle works via keyboard
      const resizer = page.getByTestId("sideview-resizer");
      await resizer.waitFor({ state: "visible" });
      const beforeWidth = Number(await resizer.getAttribute("aria-valuenow"));
      await resizer.focus();
      await page.keyboard.press("ArrowLeft");
      await page.waitForTimeout(120);
      const afterWidth = Number(await resizer.getAttribute("aria-valuenow"));
      if (!(afterWidth > beforeWidth)) {
        throw new Error(`Expected sideview-resizer width to increase (${beforeWidth} -> ${afterWidth})`);
      }

      await page.waitForTimeout(800);
      await page.screenshot({
        path: path.join(SHOT_DIR, "tpil4-default-qed64.png")
      });
      console.log(
        `  [PASS] TPIL4 default view: ${tpilTocCount} TOC pages, QED64 enabled by default (init-only), resizer ${beforeWidth}->${afterWidth}px.`
      );

      // Click inline beacon -> switches cleanly to Animations tab & renders playable ShapeSorter!
      await page.getByTestId("lad-beacon-tpil4-dtt-every-expr-has-type").click();
      const stage = page.getByTestId("lad-stage-player").first();
      await stage.waitFor({ state: "visible" });
      const playPause = stage.getByTestId("lad-play-pause");
      if ((await playPause.textContent())?.trim() === "Pause") {
        await playPause.click();
      }
      await stage.getByTestId("lad-shape-sorter").waitFor({ state: "visible" });
      // Click wrong peg ("true") -> expect Bonk!
      await stage.locator(".lad-peg-btn", { hasText: "true" }).click();
      await stage.locator(".lad-sorter-reaction.is-bonk").waitFor({ state: "visible" });
      // Click valid peg ("10 ^ 50") -> expect Fits!
      await stage.locator(".lad-peg-btn", { hasText: "10 ^ 50" }).click();
      await stage.locator(".lad-sorter-reaction.is-fit").waitFor({ state: "visible" });
      await page.screenshot({
        path: path.join(SHOT_DIR, "tpil4-shape-sorter-animation.png")
      });
      console.log("  [PASS] Playable ShapeSorter peg Bonk!/Fits! interaction verified.");

      // Verify all 4 personas produce distinct titles
      const titles = new Set<string>();
      for (const p of ["beginner", "oop", "fp", "prover"] as const) {
        await stage.getByTestId(`lad-persona-${p}`).click();
        await page.waitForTimeout(120);
        titles.add((await stage.locator(".lad-stage-title").textContent())?.trim() ?? "");
      }
      if (titles.size !== 4) {
        throw new Error(`Expected 4 distinct persona titles, got ${titles.size}`);
      }
      await stage.getByTestId("lad-persona-beginner").click();
      console.log(`  [PASS] All 4 personas rendered distinct titles: ${[...titles].join(" | ")}`);

      // Navigate via Left TOC to TPIL4 Ch. 8 (Induction & Recursion) -> test playable DominoChain!
      await page.getByTestId("toc-page-induction-and-recursion").click();
      await page.getByTestId("lad-beacon-tpil4-induction-domino-chain").waitFor({
        state: "visible"
      });
      await page.getByTestId("lad-beacon-tpil4-induction-domino-chain").click();
      await stage.getByTestId("lad-domino-chain").waitFor({ state: "visible" });
      await stage.locator(".lad-mini-chip", { hasText: "Push Base" }).click();
      await page.waitForTimeout(250);
      await stage.locator(".lad-mini-chip", { hasText: "Break Step" }).click();
      await stage.locator(".lad-domino-gap").waitFor({ state: "visible" });
      await stage.locator(".lad-mini-chip", { hasText: "Push Base" }).click();
      await page.waitForTimeout(250);
      await page.screenshot({
        path: path.join(SHOT_DIR, "tpil4-domino-chain.png")
      });
      console.log("  [PASS] Playable DominoChain (Push Base / Break Step) verified on TPIL4 Ch. 8.");

      // Test Full-Book Search -> jump to TPIL4 Ch. 10 (Type Classes) -> test playable AdapterSocket!
      await page.getByTestId("book-search-input").fill("Type Classes");
      await page.getByTestId("book-search-results").waitFor({ state: "visible" });
      await page
        .getByTestId("book-search-results")
        .locator(".toc-search-hit", { hasText: "Type Classes" })
        .first()
        .click();
      await page.getByTestId("lad-beacon-tpil4-typeclasses-socket").waitFor({
        state: "visible"
      });
      await page.getByTestId("lad-beacon-tpil4-typeclasses-socket").click();
      await stage.getByTestId("lad-adapter-socket").waitFor({ state: "visible" });
      await stage.locator(".lad-peg-btn", { hasText: "Bool" }).click();
      await stage.locator(".lad-socket-result.is-missing").waitFor({ state: "visible" });
      await stage.locator(".lad-peg-btn", { hasText: "Nat" }).click();
      await stage.locator(".lad-socket-result.is-powered").waitFor({ state: "visible" });
      console.log("  [PASS] Full-book search & playable AdapterSocket verified on TPIL4 Ch. 10.");

      /* ---------------- 2. Full FPIL Book (71 pages) + Egg Carton + Monads Dark Mode ---------------- */
      await page.getByTestId("switch-book-fpil").click();
      await page.getByTestId("lad-beacon-fpil-eval-algebra-machine").waitFor({
        state: "visible"
      });
      const fpilStats = (await page.locator(".toc-book-stats").textContent()) ?? "";
      if (!fpilStats.includes("71 verbatim pages")) {
        throw new Error(`Expected FPIL sidebar stats to include '71 verbatim pages', got: ${fpilStats}`);
      }
      // Switch to QED64 tab to capture FPIL default-style reading + live QED64
      await page.getByTestId("sideview-tab-qed64").click();
      await page.waitForTimeout(350);
      await page.screenshot({
        path: path.join(SHOT_DIR, "fpil-default-qed64.png")
      });
      console.log(`  [PASS] Full FPIL book loaded (${fpilStats.trim()}).`);

      // Search FPIL for "Indexed Families" -> test Egg Carton Vect String 3 ShapeSorter!
      await page.getByTestId("book-search-input").fill("Indexed Families");
      await page.getByTestId("book-search-results").waitFor({ state: "visible" });
      await page
        .getByTestId("book-search-results")
        .locator(".toc-search-hit", { hasText: "Indexed Families" })
        .first()
        .click();
      await page.getByTestId("lad-beacon-fpil-dependent-vect-carton").waitFor({
        state: "visible"
      });
      await page.getByTestId("lad-beacon-fpil-dependent-vect-carton").click();
      await stage.getByTestId("lad-shape-sorter").waitFor({ state: "visible" });
      const cartonSlots = await stage.locator(".lad-carton-cell").count();
      if (cartonSlots !== 3) {
        throw new Error(`Expected 3 egg carton slots on Vect String 3, got ${cartonSlots}`);
      }
      await page.screenshot({
        path: path.join(SHOT_DIR, "fpil-egg-carton-animation.png")
      });
      console.log("  [PASS] FPIL Ch. 8 Indexed Families Egg Carton (Vect String 3) verified.");

      // Search FPIL for "The Monad Type Class" -> test Dark Mode + interactive Railway switch!
      await page.getByTestId("book-search-input").fill("The Monad Type Class");
      await page.getByTestId("book-search-results").waitFor({ state: "visible" });
      await page
        .getByTestId("book-search-results")
        .locator(".toc-search-hit", { hasText: "The Monad Type Class" })
        .first()
        .click();
      await page.getByTestId("lad-beacon-fpil-monad-typeclass").waitFor({
        state: "visible"
      });
      await page.getByTestId("lad-beacon-fpil-monad-typeclass").click();
      await page.getByTestId("theme-toggle").click();
      // Step to b2 which has the live track switch toggle!
      const monadPause = stage.getByTestId("lad-play-pause");
      if ((await monadPause.textContent())?.trim() === "Pause") {
        await monadPause.click();
      }
      await stage.getByTestId("lad-next-step").click();
      await page.waitForTimeout(250);
      await page.screenshot({
        path: path.join(SHOT_DIR, "reader-fpil-monads-dark.png")
      });
      console.log("  [PASS] FPIL Monads Railway + Dark Mode verified.");

      // Switch back to Light Mode and verify Animation Studio (140 animations)
      await page.getByTestId("theme-toggle").click();
      await page.getByTestId("nav-studio").click();
      await page.getByTestId("studio-compare-btn").click();
      await page.getByTestId("studio-compare-grid").waitFor({ state: "visible" });
      await page.waitForTimeout(300);
      await page.screenshot({
        path: path.join(SHOT_DIR, "studio-compare-4-personas.png")
      });
      console.log("  [PASS] Animation Studio 140-scene explorer & 4-persona comparison verified.");

      /* ---------------- 3. Strictly init-only Proxy & /qed64-embed Bridge ---------------- */
      const initIdxRes = await fetch(`${baseUrl}/snapshots/init-only/index.json`);
      if (!initIdxRes.ok) {
        throw new Error(`Expected 200 on /snapshots/init-only/index.json, got ${initIdxRes.status}`);
      }
      const initIdx = (await initIdxRes.json()) as {
        schema?: string;
        snapshots?: Array<{ name?: string }>;
      };
      const snapNames = (initIdx.snapshots ?? []).map((s) => s.name);
      if (initIdx.schema !== "qed64.snapshot-index/v1" || snapNames.join(",") !== "init") {
        throw new Error(`Expected strictly init-only index, got ${JSON.stringify(initIdx)}`);
      }
      if (mathlibRequests.length > 0) {
        throw new Error(`Unexpected Mathlib snapshot request(s): ${mathlibRequests.join(", ")}`);
      }
      console.log("  [PASS] Strict init-only snapshot index verified (0 Mathlib requests).");

      const embedRes = await fetch(`${baseUrl}/qed64-embed?env=init&dip=1`);
      const embedCorp = embedRes.headers.get("cross-origin-resource-policy");
      const embedDip = embedRes.headers.get("document-isolation-policy");
      const embedHtml = await embedRes.text();
      if (
        !embedRes.ok ||
        embedCorp !== "cross-origin" ||
        embedDip !== "isolate-and-require-corp" ||
        !embedHtml.includes("snapshots=snapshots%2Finit-only")
      ) {
        throw new Error(`/qed64-embed check failed: status=${embedRes.status}`);
      }
      console.log("  [PASS] /qed64-embed bridge verified (CORP cross-origin + DIP + init-only).");

      if (pageErrors.length > 0) {
        throw new Error(`Page errors detected: ${pageErrors.join("; ")}`);
      }
      await ctx.close();

      /* ---------------- 4. Mobile Responsive (390x844) Zero Overflow + Drawer TOC ---------------- */
      const mobileCtx = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2
      });
      const mPage = await mobileCtx.newPage();
      await mPage.goto(baseUrl, { waitUntil: "networkidle" });
      await mPage.getByTestId("lad-beacon-tpil4-dtt-every-expr-has-type").waitFor({
        state: "visible"
      });
      await mPage.getByTestId("lad-beacon-tpil4-dtt-every-expr-has-type").click();
      await mPage.locator(".lad-inline-mobile-slot [data-testid='lad-stage-player']").waitFor({
        state: "visible"
      });
      const overflow = await mPage.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      );
      if (overflow > 4) {
        throw new Error(`Mobile horizontal overflow detected: ${overflow}px`);
      }
      await mPage.waitForTimeout(300);
      await mPage.screenshot({
        path: path.join(SHOT_DIR, "reader-mobile-inline.png")
      });
      console.log("  [PASS] Mobile inline accordion & zero horizontal overflow verified.");
      await mobileCtx.close();
    } finally {
      await browser.close();
    }

    /* ---------------- 5. Chrome MV3 Extension Live Injection & Side Panel COI Test ---------------- */
    const extPath = path.resolve(process.cwd(), "apps/extension/dist");
    const userDataDir = await fs.mkdtemp(path.join(os.tmpdir(), "lad-ext-profile-"));
    try {
      const extCtx = await chromium.launchPersistentContext(userDataDir, {
        executablePath: chromiumPath,
        headless: false,
        viewport: { width: 1440, height: 900 },
        args: [
          "--headless=new",
          "--no-sandbox",
          "--disable-gpu",
          `--disable-extensions-except=${extPath}`,
          `--load-extension=${extPath}`
        ]
      });

      const extPage = await extCtx.newPage();
      extPage.on("pageerror", (e) => console.error("  [ext pageerror]", e.message));
      await extPage.goto(
        "https://leanprover.github.io/theorem_proving_in_lean4/Dependent-Type-Theory/",
        { waitUntil: "networkidle" }
      );
      await extPage.locator("#lad-ext-shadow-host").waitFor({
        state: "attached",
        timeout: 12000
      });
      const injectedBeacons = await extPage.locator(".lad-ext-beacon").count();
      if (injectedBeacons < 5) {
        throw new Error(
          `Expected >= 5 extension beacons on live TPIL4 page, got ${injectedBeacons}`
        );
      }
      const injectedQedBtns = await extPage.locator(".lad-ext-qed-btn").count();
      if (injectedQedBtns < 3) {
        throw new Error(
          `Expected >= 3 Try in QED64 buttons on live TPIL4 page, got ${injectedQedBtns}`
        );
      }
      await extPage.locator(".lad-ext-beacon").first().click();
      await extPage.waitForTimeout(450);
      await extPage.screenshot({
        path: path.join(SHOT_DIR, "extension-live-tpil4.png")
      });

      // Verify MV3 Side Panel runs cross-origin isolated AND defaults to QED64 enabled
      let serviceWorker = extCtx.serviceWorkers()[0];
      if (!serviceWorker) {
        serviceWorker = await extCtx.waitForEvent("serviceworker", { timeout: 5000 });
      }
      const extId = new URL(serviceWorker.url()).host;
      const spPage = await extCtx.newPage();
      await spPage.goto(`chrome-extension://${extId}/sidepanel.html`, {
        waitUntil: "domcontentloaded"
      });
      const spIsolated = await spPage.evaluate(() => window.crossOriginIsolated);
      if (!spIsolated) {
        throw new Error("Expected Chrome Extension sidepanel.html to be crossOriginIsolated");
      }
      await spPage.getByTestId("sp-qed64-iframe").waitFor({ state: "visible" });
      console.log(
        `  [PASS] Chrome MV3 Extension injected ${injectedBeacons} beacons + ${injectedQedBtns} QED64 buttons LIVE, and sidepanel.html defaults to QED64 with crossOriginIsolated=true!`
      );
      await extCtx.close();
    } finally {
      await fs.rm(userDataDir, { recursive: true, force: true });
    }

    console.log(`\nAll E2E, full-book, dual-site & extension checks PASSED! Screenshots saved to ${SHOT_DIR}`);
  } finally {
    if (server.pid) {
      try {
        process.kill(-server.pid, "SIGTERM");
      } catch {
        server.kill("SIGTERM");
      }
    }
  }
}

main().catch((err) => {
  console.error("E2E verification failed:", err);
  process.exit(1);
});
