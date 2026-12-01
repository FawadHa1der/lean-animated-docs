import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { ALL_EXPLANATIONS } from "../packages/content/src/index.js";

const execFileAsync = promisify(execFile);

async function checkLeanSnippets(): Promise<void> {
  const chunks: string[] = [];
  let snippetCount = 0;

  for (const exp of ALL_EXPLANATIONS) {
    for (const [persona, asset] of Object.entries(exp.variants)) {
      if (!asset || asset.kind !== "scene") continue;
      for (const step of asset.steps) {
        if (!step.leanCheck) continue;
        snippetCount += 1;
        const ns = `Check_${exp.id.replace(/[^a-zA-Z0-9]/g, "_")}_${persona}_${step.id}`;
        chunks.push(
          `namespace ${ns}\n${step.leanCheck}\nend ${ns}\n`
        );
      }
    }
  }

  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "lad-lean-check-"));
  const leanFile = path.join(tmpDir, "CheckSnippets.lean");
  await fs.writeFile(leanFile, chunks.join("\n"), "utf-8");

  console.log(`Type-checking ${snippetCount} embedded Lean 4 snippets with lean...`);
  try {
    const { stdout, stderr } = await execFileAsync("lean", [leanFile], {
      maxBuffer: 10 * 1024 * 1024
    });
    if (stdout.trim()) {
      console.log(
        stdout
          .trim()
          .split("\n")
          .slice(0, 12)
          .join("\n")
      );
      const lines = stdout.trim().split("\n").length;
      if (lines > 12) console.log(`  ... (${lines - 12} more #check/#eval lines)`);
    }
    if (stderr.trim()) {
      console.error(stderr.trim());
    }
    console.log(`All ${snippetCount} Lean 4 snippets compiled cleanly!`);
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
}

checkLeanSnippets().catch((err) => {
  console.error("Lean snippet check failed:", err.stderr || err.stdout || err);
  process.exit(1);
});
