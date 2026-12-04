import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import type { BookId, BookManifest, SyncedBookPage } from "../packages/core/src/index.js";

const execFileAsync = promisify(execFile);
const SYNCED_DIR = path.resolve(process.cwd(), "apps/web/public/synced-books");

function isBalancedScopes(code: string): boolean {
  const clean = code.replace(/\/-[\s\S]*?-\//g, "").replace(/--.*$/gm, "");
  let depth = 0;
  for (const line of clean.split("\n")) {
    const t = line.trim();
    if (/^(namespace|section)\b/.test(t)) depth++;
    else if (/^end(\s|$)/.test(t)) depth--;
    if (depth < 0) return false;
  }
  return depth === 0;
}

function hasExternalImport(code: string): string | null {
  for (const line of code.split("\n")) {
    const m = line.match(/^\s*import\s+([A-Za-z0-9_.]+)/);
    if (m && m[1] !== "Init" && !m[1]!.startsWith("Init.")) {
      return m[1]!;
    }
  }
  return null;
}

async function runPool<T, R>(
  items: T[],
  concurrency: number,
  fn: (item: T, idx: number) => Promise<R>
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(concurrency, Math.max(1, items.length)) }, async () => {
      while (next < items.length) {
        const i = next++;
        results[i] = await fn(items[i]!, i);
      }
    })
  );
  return results;
}

async function checkBook(book: BookId, tmpDir: string): Promise<{
  verified: number;
  expectedError: number;
  nonRunnable: number;
  failures: string[];
}> {
  const bookDir = path.join(SYNCED_DIR, book);
  const manifest = JSON.parse(
    await fs.readFile(path.join(bookDir, "manifest.json"), "utf8")
  ) as BookManifest;

  const batchable: Array<{ id: string; code: string }> = [];
  const solo: Array<{ id: string; code: string }> = [];
  const failures: string[] = [];
  let verified = 0;
  let expectedError = 0;
  let nonRunnable = 0;

  for (const entry of manifest.readingOrder) {
    const page = JSON.parse(
      await fs.readFile(path.join(bookDir, "pages", `${entry.slug}.json`), "utf8")
    ) as SyncedBookPage;
    const metaMap = page.snippetMeta ?? {};
    for (const [key, meta] of Object.entries(metaMap)) {
      if (meta.status === "expected-error") {
        expectedError++;
        continue;
      }
      if (meta.status === "non-runnable") {
        nonRunnable++;
        continue;
      }
      verified++;
      const code = page.runnableSnippets?.[key];
      const id = `${book}/${entry.slug}#${key}`;
      if (!code || !code.trim()) {
        failures.push(`${id}: marked verified but missing code in runnableSnippets`);
        continue;
      }
      const badImp = hasExternalImport(code);
      if (badImp) {
        failures.push(`${id}: imports '${badImp}' which is outside QED64 Lean Core (init-only)`);
        continue;
      }
      const isBuiltinExtMethod =
        /^\s*(?:(?:private|protected|partial|noncomputable|unsafe|local|scoped|@\[[^\]]+\])\s+)*(?:def|abbrev|theorem|lemma)\s+(?:Nat|Int|Float|String|Char|Bool|List|Array|Option|Sum|Prod|Except|IO|Fin|Lean)\./m.test(
          code
        );
      if (
        isBalancedScopes(code) &&
        !/\b_root_\./.test(code) &&
        !/^\s*private\s+/m.test(code) &&
        !isBuiltinExtMethod
      ) {
        batchable.push({ id, code });
      } else {
        solo.push({ id, code });
      }
    }
  }

  const cleanBatch: Array<{ id: string; code: string }> = [];
  const globalBatch: Array<{ id: string; code: string }> = [];
  const unbalancedSolo: Array<{ id: string; code: string }> = [];
  const globalRe =
    /^\s*(?:(?:@\[[^\]]+\]\s*)?instance\b|deriving\s+instance\b|infix|infixl|infixr|prefix|postfix|notation|macro|syntax|elab|attribute|declare_syntax_cat|local\s+attribute|scoped\s+attribute|set_option\s+pp\.|open\s+scoped)/m;

  for (const item of batchable) {
    if (globalRe.test(item.code)) globalBatch.push(item);
    else cleanBatch.push(item);
  }
  unbalancedSolo.push(...solo);

  async function verifyBinary(
    chunk: Array<{ id: string; code: string }>,
    tag: string
  ): Promise<void> {
    if (chunk.length === 0) return;
    if (chunk.length === 1) {
      const item = chunk[0]!;
      const file = path.join(tmpDir, `${book}_1_${tag}_${Math.random().toString(36).slice(2)}.lean`);
      await fs.writeFile(file, `${item.code}\n`, "utf8");
      try {
        await execFileAsync("lean", [file], {
          maxBuffer: 10 * 1024 * 1024,
          timeout: 60000
        });
      } catch (err: unknown) {
        const e = err as { stdout?: string; stderr?: string; message?: string };
        const firstLine =
          `${e.stdout ?? ""}\n${e.stderr ?? e.message ?? ""}`
            .split("\n")
            .find((l) => /error/.test(l)) ?? "Lean compilation failed";
        failures.push(`${item.id}: ${firstLine}`);
      } finally {
        await fs.unlink(file).catch(() => {});
      }
      return;
    }

    const file = path.join(tmpDir, `${book}_b_${tag}_${Math.random().toString(36).slice(2)}.lean`);
    const content = chunk
      .map((item, j) => `namespace LAD_CHK_${tag}_${j}\n${item.code}\nend LAD_CHK_${tag}_${j}\n`)
      .join("\n");
    await fs.writeFile(file, content, "utf8");
    try {
      await execFileAsync("lean", [file], {
        maxBuffer: 40 * 1024 * 1024,
        timeout: 90000
      });
    } catch {
      const mid = Math.floor(chunk.length / 2);
      await verifyBinary(chunk.slice(0, mid), `${tag}L`);
      await verifyBinary(chunk.slice(mid), `${tag}R`);
    } finally {
      await fs.unlink(file).catch(() => {});
    }
  }

  const allChunks: Array<{ items: Array<{ id: string; code: string }>; tag: string }> = [];
  for (let i = 0; i < cleanBatch.length; i += 70) {
    allChunks.push({ items: cleanBatch.slice(i, i + 70), tag: `C${i}` });
  }
  for (let i = 0; i < globalBatch.length; i += 12) {
    allChunks.push({ items: globalBatch.slice(i, i + 12), tag: `G${i}` });
  }

  const concurrency = Math.max(2, Math.min(4, os.cpus().length));
  await runPool(allChunks, concurrency, async (c) => {
    await verifyBinary(c.items, c.tag);
  });

  await runPool(unbalancedSolo, concurrency, async (item, si) => {
    await verifyBinary([item], `U${si}`);
  });

  return { verified, expectedError, nonRunnable, failures };
}

async function main(): Promise<void> {
  const t0 = Date.now();
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "lad-book-check-"));
  const allFailures: string[] = [];
  let totalVerified = 0;

  try {
    for (const book of ["tpil4", "fpil"] as BookId[]) {
      const res = await checkBook(book, tmpDir);
      totalVerified += res.verified;
      allFailures.push(...res.failures);
      console.log(
        `  [${book.toUpperCase()}] verified=${res.verified}, expected-error=${res.expectedError}, non-runnable=${res.nonRunnable}, failures=${res.failures.length}`
      );
    }
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }

  if (totalVerified < 1350) {
    allFailures.push(
      `Expected >= 1350 verified QED64 book snippets across TPIL4 + FPIL, got ${totalVerified}`
    );
  }

  if (allFailures.length > 0) {
    console.error("\nBook snippet verification FAILED:");
    for (const f of allFailures.slice(0, 30)) {
      console.error(`  - ${f}`);
    }
    process.exit(1);
  }

  console.log(
    `\nAll ${totalVerified} verified TPIL4 + FPIL QED64 snippets compiled cleanly with zero external imports in ${((Date.now() - t0) / 1000).toFixed(1)}s!`
  );
}

main().catch((err) => {
  console.error("Book snippet check errored:", err);
  process.exit(1);
});
