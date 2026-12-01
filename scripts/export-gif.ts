import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright-core";
import { getExplanationById } from "../packages/content/src/index.js";
import type { PersonaId } from "../packages/core/src/schema.js";

/**
 * Exports step frames of any scene/persona to crisp 2x PNG frames (and optional
 * WebM capture) using the preinstalled Google Chrome + Playwright.
 *
 * Usage:
 *   pnpm export:gif -- --id tpil4-dtt-composite-types --persona oop --url http://127.0.0.1:4173
 */
async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const getArg = (flag: string, fallback: string) => {
    const idx = args.indexOf(flag);
    return idx !== -1 && args[idx + 1] ? args[idx + 1]! : fallback;
  };

  const id = getArg("--id", "tpil4-dtt-composite-types");
  const persona = getArg("--persona", "beginner") as PersonaId;
  const baseUrl = getArg("--url", "http://127.0.0.1:4173");
  const outDir = path.resolve(process.cwd(), "artifacts-out", `${id}-${persona}`);

  const explanation = getExplanationById(id);
  if (!explanation) {
    throw new Error(`Unknown explanation id: ${id}`);
  }
  const asset = explanation.variants[persona];
  if (!asset || asset.kind !== "scene") {
    throw new Error(`No scene asset found for ${id} (${persona})`);
  }

  await fs.mkdir(outDir, { recursive: true });

  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
    headless: true,
    args: ["--no-sandbox", "--disable-gpu"]
  });

  try {
    const context = await browser.newContext({
      viewport: { width: 640, height: 720 },
      deviceScaleFactor: 2
    });
    const page = await context.newPage();
    await page.goto(
      `${baseUrl}/?view=studio&id=${encodeURIComponent(id)}&persona=${persona}`,
      { waitUntil: "networkidle" }
    );

    const card = page.getByTestId("lad-stage-player").first();
    await card.waitFor({ state: "visible" });

    // Pause autoplay so we capture each step deterministically
    const pauseBtn = card.getByTestId("lad-play-pause");
    if ((await pauseBtn.textContent())?.trim() === "Pause") {
      await pauseBtn.click();
    }

    for (let i = 0; i < asset.steps.length; i += 1) {
      await page.waitForTimeout(350);
      const file = path.join(outDir, `step-${String(i + 1).padStart(2, "0")}.png`);
      await card.screenshot({ path: file });
      console.log(`Captured ${file}`);
      if (i < asset.steps.length - 1) {
        await card.getByTestId("lad-next-step").click();
      }
    }
    console.log(
      `Exported ${asset.steps.length} crisp 2x frames to ${outDir}. (Combine with ffmpeg/gifski if GIF output is desired.)`
    );
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
