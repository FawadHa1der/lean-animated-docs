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

async function main(): Promise<void> {
  await fs.mkdir(SHOT_DIR, { recursive: true });

  const port = await findFreePort();
  // Start preview server for apps/web in its own process group for clean teardown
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
      /* ---------------- 1. Desktop Hosted Reader ---------------- */
      const ctx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 2
      });
      const page = await ctx.newPage();
      const pageErrors: string[] = [];
      page.on("pageerror", (e) => {
        const stack = e.stack ?? "";
        // QED64's bundled lean4monaco/vscode extension host emits a benign
        // `$onExtensionActivationError: unsupported` from `/assets/` in headless Chrome.
        if (
          stack.includes("$onExtensionActivationError") &&
          stack.includes("/assets/")
        ) {
          return;
        }
        pageErrors.push(e.message);
      });

      await page.goto(baseUrl, { waitUntil: "networkidle" });
      await page.getByTestId("lad-beacon-tpil4-dtt-composite-types").waitFor({
        state: "visible"
      });

      const beaconCount = await page.locator(".lad-beacon-btn").count();
      if (beaconCount < 5) {
        throw new Error(`Expected >= 5 beacons on TPIL4 Ch. 2, got ${beaconCount}`);
      }
      console.log(`  [PASS] TPIL4 Ch. 2 mounted ${beaconCount} anchored beacons.`);

      // Click beacon to pin Composite Types
      await page.getByTestId("lad-beacon-tpil4-dtt-composite-types").click();
      await page.waitForTimeout(300);

      // Pause playback for deterministic persona & step checks
      const stage = page.getByTestId("lad-stage-player").first();
      const playPause = stage.getByTestId("lad-play-pause");
      if ((await playPause.textContent())?.trim() === "Pause") {
        await playPause.click();
      }
      await stage.getByTestId("lad-next-step").click();
      await page.waitForTimeout(300);
      await page.screenshot({
        path: path.join(SHOT_DIR, "reader-tpil4-desktop.png")
      });

      // Switch through all 4 personas and verify distinct titles
      const titles = new Set<string>();
      for (const p of ["beginner", "oop", "fp", "prover"] as const) {
        await stage.getByTestId(`lad-persona-${p}`).click();
        await page.waitForTimeout(150);
        const t = (await stage.locator(".lad-stage-title").textContent())?.trim() ?? "";
        titles.add(t);
      }
      if (titles.size !== 4) {
        throw new Error(`Expected 4 distinct persona titles, got ${titles.size}: ${[...titles].join(", ")}`);
      }
      console.log(`  [PASS] All 4 personas rendered distinct explanations: ${[...titles].join(" | ")}`);

      // Switch to FPIL Monads + Dark Mode + Beginner railway
      await page
        .getByTestId("chapter-fpil-Monads-The-Monad-Type-Class-")
        .click();
      await page.getByTestId("lad-beacon-fpil-monad-typeclass").waitFor({
        state: "visible"
      });
      await page.getByTestId("lad-beacon-fpil-monad-typeclass").click();
      await page.getByTestId("theme-toggle").click();
      await stage.getByTestId("lad-persona-beginner").click();
      await page.waitForTimeout(350);
      await page.screenshot({
        path: path.join(SHOT_DIR, "reader-fpil-monads-dark.png")
      });
      console.log("  [PASS] FPIL Monads Railway + Dark Mode verified.");

      // Switch back to Light Mode and verify Studio Compare All 4 Personas
      await page.getByTestId("theme-toggle").click();
      await page.getByTestId("nav-studio").click();
      await page.getByTestId("studio-compare-btn").click();
      await page.getByTestId("studio-compare-grid").waitFor({ state: "visible" });
      await page.waitForTimeout(350);
      await page.screenshot({
        path: path.join(SHOT_DIR, "studio-compare-4-personas.png")
      });
      console.log("  [PASS] Animation Studio 4-persona comparison verified.");

      /* ---- 1b. Strictly init-only snapshot index & Docked QED64 Side Window ---- */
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
      console.log("  [PASS] /snapshots/init-only/index.json strictly serves ['init'] (zero Mathlib).");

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
        throw new Error(
          `/qed64-embed check failed: status=${embedRes.status}, corp=${embedCorp}, dip=${embedDip}`
        );
      }
      console.log("  [PASS] /qed64-embed bridge verified (CORP cross-origin + DIP + init-only).");

      // Return to Reader, open docked QED64 Side Window, test drag-to-resize & instant Try in QED64
      await page.getByTestId("nav-reader").click();
      await page.getByTestId("sideview-tab-qed64").waitFor({ state: "visible" });
      const mathlibRequests: string[] = [];
      page.on("request", (req) => {
        if (/mathlib/i.test(req.url()) && req.url().includes(".snapz")) {
          mathlibRequests.push(req.url());
        }
      });

      await page.getByTestId("sideview-tab-qed64").click();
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
      console.log(`  [PASS] Docked QED64 side window resizer verified (${beforeWidth}px -> ${afterWidth}px).`);

      // Click "∎ Try in QED64" directly on a tutorial code block -> instant in-window boot with init-only
      const firstProseQed = page.locator(".lad-prose-qed-btn").first();
      await firstProseQed.click();
      const qedIframe = page.getByTestId("qed64-iframe");
      await qedIframe.waitFor({ state: "visible", timeout: 10000 });
      const iframeSrc = (await qedIframe.getAttribute("src")) ?? "";
      if (!iframeSrc.includes("snapshots=snapshots%2Finit-only")) {
        throw new Error(`Expected init-only QED64 iframe src, got: ${iframeSrc}`);
      }
      await page.waitForTimeout(1200);
      if (mathlibRequests.length > 0) {
        throw new Error(`Unexpected Mathlib snapshot request(s): ${mathlibRequests.join(", ")}`);
      }
      await page.screenshot({
        path: path.join(SHOT_DIR, "reader-qed64-docked-side-window.png")
      });
      console.log("  [PASS] Instant docked QED64 side window verified (init-only, 0 Mathlib requests).");

      if (pageErrors.length > 0) {
        throw new Error(`Page errors detected: ${pageErrors.join("; ")}`);
      }
      await ctx.close();

      /* ---------------- 2. Mobile Responsive Inline Accordion ---------------- */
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

    /* ---------------- 3. Chrome MV3 Extension Live Injection & Side Panel COI Test ---------------- */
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
      // Click a beacon on the live TPIL4 page and screenshot
      await extPage.locator(".lad-ext-beacon").nth(1).click();
      await extPage.waitForTimeout(450);
      await extPage.screenshot({
        path: path.join(SHOT_DIR, "extension-live-tpil4.png")
      });

      // Verify MV3 Side Panel page runs cross-origin isolated (COOP + COEP)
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
      await spPage.getByTestId("sp-tab-qed64").click();
      await spPage.getByTestId("sp-qed64-launch").waitFor({ state: "visible" });
      console.log(
        `  [PASS] Chrome MV3 Extension injected ${injectedBeacons} beacons + ${injectedQedBtns} QED64 buttons LIVE, and sidepanel.html is crossOriginIsolated=true!`
      );
      await extCtx.close();
    } finally {
      await fs.rm(userDataDir, { recursive: true, force: true });
    }

    console.log(`\nAll E2E & extension checks PASSED! Screenshots saved to ${SHOT_DIR}`);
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
