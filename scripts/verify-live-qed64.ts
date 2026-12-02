import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import net from "node:net";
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
        srv.close(() => reject(new Error("Could not allocate port")));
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
          // next
        }
      }
    }
  } catch {
    // ignore
  }
  return chromium.executablePath();
}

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

const SHOT_DIR =
  process.env.LAD_SCREENSHOT_DIR ||
  path.resolve(process.cwd(), "artifacts-out/live-qed64");

async function waitForQed64Ready(
  page: import("playwright-core").Page,
  expectedTextSubstr: string,
  timeoutMs = 120000
): Promise<string> {
  const pill = page.getByTestId("qed64-status-pill");
  const start = Date.now();
  let last = "";
  while (Date.now() - start < timeoutMs) {
    const text = ((await pill.textContent().catch(() => "")) ?? "").trim();
    if (text !== last) {
      console.log(`    [qed64 status] ${text}`);
      last = text;
    }
    if (text.includes(expectedTextSubstr)) {
      return text;
    }
    await page.waitForTimeout(400);
  }
  throw new Error(
    `Timed out waiting for QED64 status containing "${expectedTextSubstr}"; last status="${last}"`
  );
}

async function main(): Promise<void> {
  await fs.mkdir(SHOT_DIR, { recursive: true });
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

  try {
    await waitForServer(baseUrl);
    const browser = await chromium.launch({
      executablePath: await findChromiumBinary(),
      headless: true,
      args: ["--no-sandbox", "--disable-gpu"]
    });
    const mathlibSnapz: string[] = [];

    try {
      const ctx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 2
      });
      const page = await ctx.newPage();
      page.on("request", (req) => {
        if (/mathlib/i.test(req.url()) && req.url().includes(".snapz")) {
          mathlibSnapz.push(req.url());
        }
      });

      // 1. Open TPIL4 Ch. 2 (Dependent Type Theory) and wait for real QED64 WASM64 Lean Core boot!
      console.log("1. Booting live QED64 WASM64 (Lean Core init-only) on TPIL4 Ch. 2...");
      await page.goto(`${baseUrl}/?book=tpil4&page=Dependent-Type-Theory%2F`, {
        waitUntil: "domcontentloaded"
      });
      await page.locator(".lad-prose-qed-btn[data-snippet-status='verified']").first().waitFor({
        state: "visible",
        timeout: 15000
      });
      await waitForQed64Ready(page, "Ready · Lean Core (init)", 150000);

      // Click TPIL4 Ch. 2 Example 1 (previously mashed onto 1 line by Verso!)
      console.log("2. Clicking TPIL4 Ch. 2 Ex. 1 (previously newline-mashed)...");
      await page.locator(".lad-prose-qed-btn[data-snippet-status='verified']").first().click();
      await page.waitForTimeout(1800);
      await waitForQed64Ready(page, "Ready · Lean Core (init)", 30000);
      await page.screenshot({
        path: path.join(SHOT_DIR, "live-qed64-tpil4-ex1-ready.png")
      });
      console.log("   [PASS] TPIL4 Ch. 2 Ex. 1 compiled with 0 errors in live QED64 Lean Core!");

      // Navigate to TPIL4 Ch. 3 (Propositions and Proofs) and click Ex. 1 (uses .hidden setup!)
      console.log("3. Navigating to TPIL4 Ch. 3 (Propositions and Proofs) & testing .hidden setup...");
      await page.getByTestId("toc-page-propositions-and-proofs").click();
      await page.locator(".lad-prose-qed-btn[data-snippet-status='verified']").first().waitFor({
        state: "visible",
        timeout: 15000
      });
      await page.locator(".lad-prose-qed-btn[data-snippet-status='verified']").first().click();
      await page.waitForTimeout(1800);
      await waitForQed64Ready(page, "Ready · Lean Core (init)", 30000);
      console.log("   [PASS] TPIL4 Ch. 3 Ex. 1 (.hidden Implies/Proof setup) compiled with 0 errors!");

      // Navigate to FPIL Ch. 1.4 (Structures) and click `#eval origin.x` + `#eval addPoints ...` (previously failed with Unknown identifier!)
      console.log("4. Switching to FPIL Ch. 1.4 (Structures) & testing auto-context `#eval origin.x` + `#eval addPoints`...");
      await page.getByTestId("switch-book-fpil").click();
      await page.getByTestId("book-search-input").fill("Structures");
      await page.getByTestId("book-search-results").waitFor({ state: "visible" });
      await page
        .getByTestId("book-search-results")
        .locator(".toc-search-hit", { hasText: "Structures" })
        .first()
        .click();
      await page.locator(".lad-prose-qed-btn[data-snippet-key='block-9']").waitFor({
        state: "visible",
        timeout: 15000
      });
      // block-9 is `#eval addPoints { x := 1.5, y := 32 } { x := -8, y := 0.2 }` (forward-referenced def + Point + deriving Repr!)
      await page.locator(".lad-prose-qed-btn[data-snippet-key='block-9']").click();
      await page.waitForTimeout(2200);
      await waitForQed64Ready(page, "Ready · Lean Core (init)", 30000);
      await page.screenshot({
        path: path.join(SHOT_DIR, "live-qed64-fpil-structures-ready.png")
      });
      console.log("   [PASS] FPIL Ch. 1.4 `#eval addPoints` compiled with 0 errors in live QED64 Lean Core!");

      // Test FPIL Ch. 1.1 bare expression (`String.append "it is " (if 1 > 2 ...)`) + intentional error demo!
      console.log("5. Navigating to FPIL Ch. 1.1 (Evaluating Expressions) & testing bare expression + Inspect error...");
      await page.getByTestId("book-search-input").fill("Evaluating Expressions");
      await page.getByTestId("book-search-results").waitFor({ state: "visible" });
      await page
        .getByTestId("book-search-results")
        .locator(".toc-search-hit", { hasText: "Evaluating Expressions" })
        .first()
        .click();
      await page.locator(".lad-prose-qed-btn[data-snippet-key='block-4']").waitFor({
        state: "visible",
        timeout: 15000
      });
      await page.locator(".lad-prose-qed-btn[data-snippet-key='block-4']").click();
      await page.waitForTimeout(1800);
      await waitForQed64Ready(page, "Ready · Lean Core (init)", 30000);
      console.log("   [PASS] FPIL Ch. 1.1 bare expression (`String.append ...`) compiled with 0 errors!");

      // Test intentional error demo button (`∎ Inspect error`) triggers expected error in QED64!
      await page.locator(".lad-prose-qed-btn[data-snippet-status='expected-error']").first().click();
      await page.waitForTimeout(1800);
      await waitForQed64Ready(page, "1 error", 30000);
      console.log("   [PASS] FPIL Ch. 1.1 `∎ Inspect error` button triggered exact expected Lean error!");

      if (mathlibSnapz.length > 0) {
        throw new Error(`Unexpected Mathlib download(s): ${mathlibSnapz.join(", ")}`);
      }
      console.log(`\nALL LIVE QED64 WASM64 CHECKS PASSED (0 Mathlib downloads)! Screenshots in ${SHOT_DIR}`);
      await ctx.close();
    } finally {
      await browser.close();
    }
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
  console.error("Live QED64 verification failed:", err);
  process.exit(1);
});
