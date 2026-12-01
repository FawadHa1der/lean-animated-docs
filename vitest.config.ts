import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@lad/core": path.resolve(__dirname, "packages/core/src/index.ts"),
      "@lad/content": path.resolve(__dirname, "packages/content/src/index.ts"),
      "@lad/player": path.resolve(__dirname, "packages/player/src/index.ts")
    }
  },
  test: {
    include: ["packages/**/*.test.ts", "packages/**/*.test.tsx", "apps/**/*.test.ts"],
    environment: "jsdom",
    globals: false
  }
});
