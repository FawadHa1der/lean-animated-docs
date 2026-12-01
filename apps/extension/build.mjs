import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";
import react from "@vitejs/plugin-react";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, "dist");

async function run() {
  await fs.rm(distDir, { recursive: true, force: true });
  await fs.mkdir(distDir, { recursive: true });

  // 1. Build self-contained IIFE content script (no external ESM imports at runtime in MV3)
  await build({
    configFile: false,
    root: __dirname,
    plugins: [react()],
    define: {
      "process.env.NODE_ENV": JSON.stringify("production")
    },
    build: {
      outDir: distDir,
      emptyOutDir: false,
      sourcemap: false,
      lib: {
        entry: path.join(__dirname, "src/content.tsx"),
        name: "LeanAnimatedDocsContent",
        formats: ["iife"],
        fileName: () => "content.js"
      },
      rollupOptions: {
        output: {
          inlineDynamicImports: true
        }
      }
    }
  });

  // 2. Build MV3 service worker background.js
  await build({
    configFile: false,
    root: __dirname,
    define: {
      "process.env.NODE_ENV": JSON.stringify("production")
    },
    build: {
      outDir: distDir,
      emptyOutDir: false,
      lib: {
        entry: path.join(__dirname, "src/background.ts"),
        formats: ["es"],
        fileName: () => "background.js"
      }
    }
  });

  // 3. Build popup.html and sidepanel.html pages
  await build({
    configFile: false,
    root: __dirname,
    base: "./",
    plugins: [react()],
    build: {
      outDir: distDir,
      emptyOutDir: false,
      rollupOptions: {
        input: {
          popup: path.join(__dirname, "popup.html"),
          sidepanel: path.join(__dirname, "sidepanel.html")
        }
      }
    }
  });

  // 4. Copy manifest.json
  await fs.copyFile(
    path.join(__dirname, "manifest.json"),
    path.join(distDir, "manifest.json")
  );

  console.log("Built Chrome MV3 extension into apps/extension/dist");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
