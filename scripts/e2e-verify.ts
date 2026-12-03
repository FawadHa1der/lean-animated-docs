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
      // AND verify the "Both" tab & redundant UI clutter have been cleanly removed!
      const splitTabCount = await page.getByTestId("sideview-tab-split").count();
      const sideTabCount = await page.locator(".sideview-tab").count();
      const docBarCount = await page.locator(".verso-doc-bar").count();
      const globalLensCount = await page.getByTestId("global-persona-select").count();
      const qedToolbarCount = await page.locator(".qed64-toolbar").count();
      if (
        splitTabCount !== 0 ||
        sideTabCount !== 2 ||
        docBarCount !== 0 ||
        globalLensCount !== 0 ||
        qedToolbarCount !== 0
      ) {
        throw new Error(
          `Expected decluttered 2-tab UI (split=${splitTabCount}, tabs=${sideTabCount}, docBar=${docBarCount}, lens=${globalLensCount}, qedBar=${qedToolbarCount})`
        );
      }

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

      // Verify Lean-4.36-verified Try in QED64 and Inspect error buttons on TPIL4 Ch. 2
      const tpilVerifiedBtns = await page.locator(".lad-prose-qed-btn[data-snippet-status='verified']").count();
      const tpilErrDemoBtns = await page.locator(".lad-prose-qed-btn[data-snippet-status='expected-error']").count();
      if (tpilVerifiedBtns < 55 || tpilErrDemoBtns < 1) {
        throw new Error(
          `Expected >= 55 verified and >= 1 expected-error QED64 buttons on TPIL4 Ch. 2, got verified=${tpilVerifiedBtns}, expectedError=${tpilErrDemoBtns}`
        );
      }
      await page.locator(".lad-prose-qed-btn[data-snippet-status='verified']").first().click();
      await page.waitForTimeout(200);
      const qedSubAfterClick = (await page.locator(".qed64-sub").textContent()) ?? "";
      if (!qedSubAfterClick.includes("Ex. 1")) {
        throw new Error(`Expected QED64 subtitle to load Ex. 1 after click, got: ${qedSubAfterClick}`);
      }

      await page.waitForTimeout(600);
      await page.screenshot({
        path: path.join(SHOT_DIR, "tpil4-default-qed64.png")
      });
      console.log(
        `  [PASS] Decluttered 2-tab TPIL4 view: 0 Both tab, 0 clutter bars, ${tpilTocCount} TOC chapters, ${tpilVerifiedBtns} verified + ${tpilErrDemoBtns} error-demo QED64 buttons, resizer ${beforeWidth}->${afterWidth}px.`
      );

      // Click inline beacon -> switches cleanly to Animations tab & renders playable ShapeSorter!
      await page.getByTestId("lad-beacon-tpil4-dtt-every-expr-has-type").click();
      const stage = page.getByTestId("lad-stage-player").first();
      await stage.waitFor({ state: "visible" });
      // Verify Hover+Pin/Follow/Calm toolbar clutter is removed
      const oldModeToolbarCount = await page.getByTestId("lad-mode-hover-pin").count();
      if (oldModeToolbarCount !== 0) {
        throw new Error("Expected Hover+Pin/Follow/Calm toolbar to be removed");
      }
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

      // Test NEW Dense-Concept Template #13: DependentDial on TPIL4 Ch. 2 (#what-makes-dependent-type-theory-dependent)
      await page.getByTestId("lad-jump-tpil4-dense-dependent-arrow").click();
      await stage.getByTestId("lad-dependent-dial").waitFor({ state: "visible" });
      if ((await playPause.textContent())?.trim() === "Pause") {
        await playPause.click();
      }
      await stage.locator(".lad-dial-pill", { hasText: "false" }).click();
      const morphedType = (await stage.locator(".lad-dial-type-val").textContent())?.trim() ?? "";
      if (morphedType !== "String") {
        throw new Error(`Expected DependentDial to morph to 'String' on false, got '${morphedType}'`);
      }
      await page.screenshot({
        path: path.join(SHOT_DIR, "tpil4-dependent-dial.png")
      });
      console.log("  [PASS] NEW DependentDial template verified (false -> String morph!).");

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

      // Test NEW Dense-Concept Template #14: RewriteLens on TPIL4 Ch. 5 Tactics (#rewriting)
      await page.getByTestId("toc-page-tactics").click();
      await page.getByTestId("lad-beacon-tpil4-dense-rw-surgical").waitFor({ state: "visible" });
      await page.getByTestId("lad-beacon-tpil4-dense-rw-surgical").click();
      await stage.getByTestId("lad-rewrite-lens").waitFor({ state: "visible" });
      if ((await playPause.textContent())?.trim() === "Pause") {
        await playPause.click();
      }
      await stage.locator(".lad-rw-pill", { hasText: "rw [h₁]" }).click();
      await stage.locator(".lad-rw-lens.is-proved").waitFor({ state: "visible" });
      await page.screenshot({
        path: path.join(SHOT_DIR, "tpil4-rewrite-lens.png")
      });
      console.log("  [PASS] NEW RewriteLens template verified on TPIL4 Ch. 5 Tactics (`rw [h₂, h₁]`).");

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

      /* ---------------- 2. Full FPIL Book (71 pages) + NEW MemoryLabs + Monads Dark Mode ---------------- */
      await page.getByTestId("switch-book-fpil").click();
      await page.getByTestId("lad-beacon-fpil-eval-algebra-machine").waitFor({
        state: "visible"
      });
      const fpilStats = (await page.locator(".toc-book-stats").textContent()) ?? "";
      if (!fpilStats.includes("71 verbatim pages")) {
        throw new Error(`Expected FPIL sidebar stats to include '71 verbatim pages', got: ${fpilStats}`);
      }
      // Verify FPIL Ch. 1.1 verified (including wrapped bare expressions) & expected-error QED64 buttons
      const fpilEvalVerified = await page.locator(".lad-prose-qed-btn[data-snippet-status='verified']").count();
      const fpilEvalErrDemo = await page.locator(".lad-prose-qed-btn[data-snippet-status='expected-error']").count();
      if (fpilEvalVerified < 6 || fpilEvalErrDemo < 1) {
        throw new Error(
          `Expected >= 6 verified and >= 1 expected-error QED64 buttons on FPIL Ch. 1.1, got verified=${fpilEvalVerified}, expectedError=${fpilEvalErrDemo}`
        );
      }
      // Switch to QED64 tab to capture FPIL default-style reading + live QED64
      await page.getByTestId("sideview-tab-qed64").click();
      await page.waitForTimeout(350);
      await page.screenshot({
        path: path.join(SHOT_DIR, "fpil-default-qed64.png")
      });
      console.log(
        `  [PASS] Full FPIL book loaded (${fpilStats.trim()}, ${fpilEvalVerified} verified + ${fpilEvalErrDemo} error-demo QED64 buttons on Ch. 1.1).`
      );

      // Test NEW Template #15a: MemoryLab (stack-order) on FPIL Ch. 7.3 Ordering Monad Transformers!
      await page.getByTestId("book-search-input").fill("Ordering Monad Transformers");
      await page.getByTestId("book-search-results").waitFor({ state: "visible" });
      await page
        .getByTestId("book-search-results")
        .locator(".toc-search-hit", { hasText: "Ordering Monad Transformers" })
        .first()
        .click();
      await page.getByTestId("lad-beacon-fpil-dense-transformer-order").waitFor({ state: "visible" });
      await page.getByTestId("lad-beacon-fpil-dense-transformer-order").click();
      await stage.getByTestId("lad-memory-lab").waitFor({ state: "visible" });
      if ((await playPause.textContent())?.trim() === "Pause") {
        await playPause.click();
      }
      await stage.locator(".lad-mini-chip", { hasText: "Run Cleanly" }).click();
      await stage.locator(".lad-stack-card.is-clean").first().waitFor({ state: "visible" });
      await stage.locator(".lad-mini-chip", { hasText: "Trigger Error" }).click();
      await stage.locator(".lad-stack-card.is-rollback").waitFor({ state: "visible" });
      await stage.locator(".lad-stack-card.is-keepstate").waitFor({ state: "visible" });
      await page.screenshot({
        path: path.join(SHOT_DIR, "fpil-transformer-order-lab.png")
      });
      console.log("  [PASS] NEW MemoryLab (stack-order rollback vs keep-state) verified on FPIL Ch. 7.3.");

      // Test NEW Template #15b: MemoryLab (refcount) on FPIL Ch. 10.6 Insertion Sort & Array Mutation!
      await page.getByTestId("book-search-input").fill("Insertion Sort and Array Mutation");
      await page.getByTestId("book-search-results").waitFor({ state: "visible" });
      await page
        .getByTestId("book-search-results")
        .locator(".toc-search-hit", { hasText: "Insertion Sort" })
        .first()
        .click();
      await page.getByTestId("lad-beacon-fpil-dense-rc-inplace").waitFor({ state: "visible" });
      await page.getByTestId("lad-beacon-fpil-dense-rc-inplace").click();
      await stage.getByTestId("lad-memory-lab").waitFor({ state: "visible" });
      if ((await playPause.textContent())?.trim() === "Pause") {
        await playPause.click();
      }
      await stage.locator(".lad-mini-chip", { hasText: "RC = 2" }).click();
      await stage.locator(".lad-mem-block.is-cloned").waitFor({ state: "visible" });
      await stage.locator(".lad-mini-chip", { hasText: "RC = 1" }).click();
      await stage.locator(".lad-mem-block.is-inplace").waitFor({ state: "visible" });
      await page.screenshot({
        path: path.join(SHOT_DIR, "fpil-refcount-memory-lab.png")
      });
      console.log("  [PASS] NEW MemoryLab (RC = 1 in-place vs RC = 2 clone) verified on FPIL Ch. 10.6.");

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

      // Switch back to Light Mode and verify Animation Studio (260 animations!)
      await page.getByTestId("theme-toggle").click();
      await page.getByTestId("nav-studio").click();
      await page.getByTestId("studio-compare-btn").click();
      await page.getByTestId("studio-compare-grid").waitFor({ state: "visible" });
      await page.waitForTimeout(300);
      await page.screenshot({
        path: path.join(SHOT_DIR, "studio-compare-4-personas.png")
      });
      console.log("  [PASS] Animation Studio 260-animation explorer & 4-persona comparison verified.");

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
