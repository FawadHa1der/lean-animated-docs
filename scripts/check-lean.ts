import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import type { ParagraphExplanation } from "../packages/core/src/index.js";
import { ALL_EXPLANATIONS } from "../packages/content/src/index.js";

const execFileAsync = promisify(execFile);

const LEAN_IDENT_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;

const PRELUDE_IDENTIFIERS = new Set([
  "id",
  "Nat",
  "Int",
  "Bool",
  "String",
  "Char",
  "List",
  "Array",
  "Option",
  "Sum",
  "Prod",
  "Except",
  "IO",
  "Fin",
  "Unit",
  "Empty",
  "True",
  "False",
  "And",
  "Or",
  "Not",
  "Eq",
  "Exists",
  "Sigma",
  "Subtype",
  "Functor",
  "Applicative",
  "Monad",
  "Add",
  "Mul",
  "ToString",
  "BEq",
  "Decidable",
  "Coe",
  "CoeFun",
  "CoeSort",
  "OfNat",
  "GetElem",
  "Inhabited",
  "Nonempty",
  "Quot",
  "Quotient",
  "Setoid"
]);

const BUILTIN_EXT_METHOD_RE =
  /^\s*(?:(?:private|protected|partial|noncomputable|unsafe|local|scoped|@\[[^\]]+\])\s+)*(?:def|abbrev|theorem|lemma)\s+(?:Nat|Int|Float|String|Char|Bool|List|Array|Option|Sum|Prod|Except|IO|Fin|Lean)\./m;

// Global syntax/option commands that can leak across namespace boundaries
const SOLO_GLOBAL_SYNTAX_RE =
  /^\s*(?:infix|infixl|infixr|prefix|postfix|notation|macro|macro_rules|syntax|elab|declare_syntax_cat|set_option\b(?![^\n]*\bin\b)|open\s+scoped\b)/m;

// Non-local, non-scoped `instance` or `deriving instance`
const NON_LOCAL_INSTANCE_RE =
  /^\s*(?:@\[[^\]]+\]\s*)?(?:(?:protected|noncomputable|unsafe)\s+)*(?:instance\b|deriving\s+instance\b)/m;

// Declares a fresh type/class inside the same snippet (contains instance target locally)
const DECLARES_LOCAL_TYPE_RE =
  /^\s*(?:(?:private|protected|unsafe)\s+)*(?:structure|inductive|class)\b/m;

// Scoped/attribute declarations or instances on locally declared types -> small isolated chunks
const GLOBAL_BUCKET_RE =
  /^\s*(?:scoped\s+|(?:local\s+)?attribute\b)/m;

interface CheckItem {
  id: string;
  code: string;
  kind: "step" | "concat";
}

/**
 * Strips Lean nested block comments (`/- ... -/`) and line comments (`-- ...`),
 * preserving newlines so line-anchored regexes stay accurate.
 */
function stripLeanComments(code: string): string {
  let out = "";
  let i = 0;
  let blockDepth = 0;
  let inString = false;

  while (i < code.length) {
    const ch = code[i]!;
    const next = code[i + 1];

    if (blockDepth > 0) {
      if (ch === "/" && next === "-") {
        blockDepth += 1;
        out += "  ";
        i += 2;
      } else if (ch === "-" && next === "/") {
        blockDepth -= 1;
        out += "  ";
        i += 2;
      } else if (ch === "\n") {
        out += "\n";
        i += 1;
      } else {
        out += " ";
        i += 1;
      }
      continue;
    }

    if (inString) {
      if (ch === "\\" && next !== undefined) {
        out += ch + next;
        i += 2;
        continue;
      }
      if (ch === '"') {
        inString = false;
      }
      out += ch;
      i += 1;
      continue;
    }

    if (ch === '"') {
      inString = true;
      out += ch;
      i += 1;
      continue;
    }

    if (ch === "/" && next === "-") {
      blockDepth = 1;
      out += "  ";
      i += 2;
      continue;
    }

    if (ch === "-" && next === "-") {
      while (i < code.length && code[i] !== "\n") {
        out += " ";
        i += 1;
      }
      continue;
    }

    out += ch;
    i += 1;
  }

  return out;
}

function isBalancedScopes(cleanCode: string): boolean {
  let depth = 0;
  for (const line of cleanCode.split("\n")) {
    const t = line.trim();
    if (/^(namespace|section)\b/.test(t)) depth += 1;
    else if (/^end(\s|$)/.test(t)) depth -= 1;
    if (depth < 0) return false;
  }
  return depth === 0;
}

/**
 * Returns the first imported module outside `Init` / `Init.*`, or null if all imports are Init-only.
 */
function hasExternalImport(cleanCode: string): string | null {
  for (const line of cleanCode.split("\n")) {
    const m = line.match(/^\s*(?:(?:public|meta|all)\s+)*import\s+(.+)$/);
    if (!m) continue;
    const modules = m[1]!.trim().split(/\s+/).filter(Boolean);
    for (const mod of modules) {
      if (mod !== "Init" && !mod.startsWith("Init.")) {
        return mod;
      }
    }
  }
  return null;
}

/**
 * Detects top-level declarations outside snippet-local namespaces that shadow core Prelude names,
 * so they are checked standalone without an outer namespace hiding shadowing errors.
 */
function hasTopLevelPreludeShadow(cleanCode: string): boolean {
  let depth = 0;
  for (const line of cleanCode.split("\n")) {
    const t = line.trim();
    if (/^(namespace|section)\b/.test(t)) {
      depth += 1;
      continue;
    }
    if (/^end(\s|$)/.test(t)) {
      depth = Math.max(0, depth - 1);
      continue;
    }
    if (depth !== 0) continue;
    const m = t.match(
      /^(?:(?:private|protected|partial|noncomputable|unsafe|local|scoped|@\[[^\]]+\])\s+)*(?:def|abbrev|theorem|lemma|structure|inductive|class)\s+([A-Za-z_][A-Za-z0-9_']*)(?=\s|$|[:(\[{])/
    );
    if (m && PRELUDE_IDENTIFIERS.has(m[1]!)) {
      return true;
    }
  }
  return false;
}

function classifyBucket(code: string): "solo" | "global" | "clean" {
  const clean = stripLeanComments(code);

  if (
    !isBalancedScopes(clean) ||
    /^\s*(?:(?:public|meta|all)\s+)*import\s+/m.test(clean) ||
    /\b_root_\./.test(clean) ||
    /^\s*private\s+/m.test(clean) ||
    BUILTIN_EXT_METHOD_RE.test(clean) ||
    hasTopLevelPreludeShadow(clean) ||
    SOLO_GLOBAL_SYNTAX_RE.test(clean)
  ) {
    return "solo";
  }

  // Non-local instance that does NOT declare a local structure/inductive/class -> solo
  // so global instances on built-in types can never leak into sibling snippets.
  if (NON_LOCAL_INSTANCE_RE.test(clean)) {
    return DECLARES_LOCAL_TYPE_RE.test(clean) ? "global" : "solo";
  }

  if (GLOBAL_BUCKET_RE.test(clean)) {
    return "global";
  }

  return "clean";
}

async function runPool<T, R>(
  items: T[],
  concurrency: number,
  fn: (item: T, idx: number) => Promise<R>
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  await Promise.all(
    Array.from(
      { length: Math.min(concurrency, Math.max(1, items.length)) },
      async () => {
        while (next < items.length) {
          const i = next++;
          results[i] = await fn(items[i]!, i);
        }
      }
    )
  );
  return results;
}

function parseOnlyPrefixes(): string[] | null {
  const eqPrefix = "--only=";
  const eqArg = process.argv.find((a) => a.startsWith(eqPrefix));
  let raw: string | undefined;
  if (eqArg !== undefined) {
    raw = eqArg.slice(eqPrefix.length);
  } else {
    const idx = process.argv.indexOf("--only");
    if (idx < 0) return null;
    raw = process.argv[idx + 1];
  }
  if (!raw || raw.startsWith("--")) {
    console.error("FAIL: Flag --only requires a non-flag comma-separated ID prefix argument.");
    process.exit(1);
  }
  const prefixes = raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (prefixes.length === 0) {
    console.error("FAIL: Flag --only requires at least one non-empty ID prefix.");
    process.exit(1);
  }
  return prefixes;
}

function extractLeanDiagnostics(
  err: unknown,
  tempFile: string,
  itemId: string
): string {
  const e = err as { stdout?: string; stderr?: string; message?: string };
  const combined = `${e.stdout ?? ""}\n${e.stderr ?? ""}`.trim();
  const text = combined || e.message || "Lean compilation failed";
  const lines = text
    .split("\n")
    .map((l) => l.replaceAll(tempFile, itemId))
    .filter((l) => l.trim().length > 0);
  const errorLines = lines.filter((l) => /\berror\b/i.test(l));
  const chosen = errorLines.length > 0 ? errorLines.slice(0, 6) : lines.slice(0, 6);
  return chosen.join("\n    ");
}

async function checkLeanSnippets(): Promise<void> {
  const t0 = Date.now();
  const onlyPrefixes = parseOnlyPrefixes();

  let targetConcepts: readonly ParagraphExplanation[] = ALL_EXPLANATIONS;
  if (onlyPrefixes) {
    targetConcepts = ALL_EXPLANATIONS.filter((exp) =>
      onlyPrefixes.some((p) => exp.id.startsWith(p))
    );
    if (targetConcepts.length === 0) {
      console.error(
        `FAIL: No concepts matched --only "${onlyPrefixes.join(",")}"`
      );
      process.exit(1);
    }
    console.log(
      `Filtering Lean checks via --only "${onlyPrefixes.join(",")}" (${targetConcepts.length}/${ALL_EXPLANATIONS.length} concepts)`
    );
  }

  const preflightFailures: string[] = [];
  const stepItems: CheckItem[] = [];
  const concatItems: Array<CheckItem & { forceSolo?: boolean }> = [];

  for (const exp of targetConcepts) {
    for (const [persona, asset] of Object.entries(exp.variants)) {
      if (!asset || asset.kind !== "scene") continue;

      const uniqueChecks: string[] = [];
      let personaHasPreflightFailure = false;
      let personaHasSoloStep = false;

      for (const step of asset.steps) {
        if (!LEAN_IDENT_RE.test(step.id)) {
          preflightFailures.push(
            `${exp.id}/${persona}/${step.id}: step.id is not a valid Lean identifier (must match /^[A-Za-z_][A-Za-z0-9_]*$/)`
          );
          personaHasPreflightFailure = true;
        }

        const raw = (step.leanCheck ?? "").trim();
        if (!raw) continue;

        const badImp = hasExternalImport(stripLeanComments(raw));
        if (badImp) {
          preflightFailures.push(
            `${exp.id}/${persona}/${step.id}: imports '${badImp}' which is outside Lean 4 Core (Init-only)`
          );
          personaHasPreflightFailure = true;
          continue;
        }

        if (classifyBucket(raw) === "solo") {
          personaHasSoloStep = true;
        }

        stepItems.push({
          id: `${exp.id}/${persona}/${step.id}`,
          code: raw,
          kind: "step"
        });

        if (!uniqueChecks.includes(raw)) {
          uniqueChecks.push(raw);
        }
      }

      // Exact mirror of apps/web/src/ReaderView.tsx buildConceptLeanSnippet():
      // compile concatenated unique step checks whenever >= 2 distinct checks exist.
      if (!personaHasPreflightFailure && uniqueChecks.length >= 2) {
        concatItems.push({
          id: `${exp.id}/${persona} [concatenated]`,
          code: uniqueChecks.join("\n\n"),
          kind: "concat",
          forceSolo: personaHasSoloStep
        });
      }
    }
  }

  if (preflightFailures.length > 0) {
    console.error("\nPre-flight Lean snippet checks FAILED:");
    for (const f of preflightFailures) {
      console.error(`  - ${f}`);
    }
    process.exit(1);
  }

  const cleanSteps: CheckItem[] = [];
  const globalSteps: CheckItem[] = [];
  const cleanConcats: CheckItem[] = [];
  const globalConcats: CheckItem[] = [];
  const soloItems: CheckItem[] = [];

  for (const item of stepItems) {
    const bucket = classifyBucket(item.code);
    if (bucket === "solo") soloItems.push(item);
    else if (bucket === "global") globalSteps.push(item);
    else cleanSteps.push(item);
  }

  for (const item of concatItems) {
    const bucket = item.forceSolo ? "solo" : classifyBucket(item.code);
    if (bucket === "solo") soloItems.push(item);
    else if (bucket === "global") globalConcats.push(item);
    else cleanConcats.push(item);
  }

  const allBatches: Array<{ items: CheckItem[]; tag: string }> = [];
  for (let i = 0; i < cleanSteps.length; i += 140) {
    allBatches.push({ items: cleanSteps.slice(i, i + 140), tag: `StepC${i}` });
  }
  for (let i = 0; i < globalSteps.length; i += 12) {
    allBatches.push({ items: globalSteps.slice(i, i + 12), tag: `StepG${i}` });
  }
  for (let i = 0; i < cleanConcats.length; i += 80) {
    allBatches.push({ items: cleanConcats.slice(i, i + 80), tag: `ConceptC${i}` });
  }
  for (let i = 0; i < globalConcats.length; i += 12) {
    allBatches.push({ items: globalConcats.slice(i, i + 12), tag: `ConceptG${i}` });
  }

  const concurrency = Math.max(2, Math.min(4, os.cpus().length));
  console.log(
    `Type-checking ${stepItems.length} per-step snippets + ${concatItems.length} concatenated concept bundles (${targetConcepts.length} concepts; ${allBatches.length} batches + ${soloItems.length} solo, concurrency=${concurrency})...`
  );

  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "lad-lean-check-"));
  const failures: string[] = [];

  async function verifySolo(item: CheckItem, tag: string): Promise<void> {
    const file = path.join(
      tmpDir,
      `solo_${tag}_${Math.random().toString(36).slice(2)}.lean`
    );
    await fs.writeFile(file, `${item.code}\n`, "utf8");
    try {
      await execFileAsync("lean", [file], {
        maxBuffer: 10 * 1024 * 1024,
        timeout: 45000
      });
    } catch (err) {
      const diag = extractLeanDiagnostics(err, file, item.id);
      failures.push(`${item.id}:\n    ${diag}`);
    } finally {
      await fs.unlink(file).catch(() => {});
    }
  }

  async function verifyBinary(chunk: CheckItem[], tag: string): Promise<void> {
    if (chunk.length === 0) return;
    if (chunk.length === 1) {
      await verifySolo(chunk[0]!, tag);
      return;
    }

    const file = path.join(
      tmpDir,
      `batch_${tag}_${Math.random().toString(36).slice(2)}.lean`
    );
    const nsPrefix = chunk[0]!.kind === "concat" ? "Concept" : "Step";
    const content = chunk
      .map(
        (item, j) =>
          `namespace ${nsPrefix}_${tag}_${j}\n${item.code}\nend ${nsPrefix}_${tag}_${j}\n`
      )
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

  try {
    await runPool(allBatches, concurrency, async (batch) => {
      await verifyBinary(batch.items, batch.tag);
    });
    await runPool(soloItems, concurrency, async (item, idx) => {
      await verifySolo(item, `S${idx}`);
    });
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }

  if (failures.length > 0) {
    console.error(`\nLean 4 verification FAILED (${failures.length} failure(s)):`);
    for (const f of failures) {
      console.error(`  - ${f}`);
    }
    process.exit(1);
  }

  const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(
    `Verified ${stepItems.length} per-step snippets + ${concatItems.length} concatenated concept bundles (${targetConcepts.length} concepts) with Lean 4 (Init-only) in ${elapsed}s!`
  );
}

checkLeanSnippets().catch((err) => {
  console.error("Lean snippet check failed:", err?.stderr || err?.stdout || err);
  process.exit(1);
});
