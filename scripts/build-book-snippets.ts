import crypto from "node:crypto";
import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { JSDOM } from "jsdom";
import {
  collectLeanCodeTargets,
  extractCleanLeanFromElement,
  getCanonicalSnippetKey,
  isErrorAnnotatedElement,
  type BookId,
  type BookManifest,
  type RunnableSnippetMeta,
  type SyncedBookPage
} from "../packages/core/src/index.js";

const execFileAsync = promisify(execFile);
const SYNCED_DIR = path.resolve(process.cwd(), "apps/web/public/synced-books");

const LEAN_JSON_ESCAPE_SHIM = `-- Lean Core helper for Lean.Json.escape (no external import required)
def Lean.Json.escape (s : String) : String :=
  s.foldl (fun acc c => acc ++ match c with
    | '"' => "\\\\\\""
    | '\\\\' => "\\\\\\\\"
    | '\\n' => "\\\\n"
    | '\\r' => "\\\\r"
    | '\\t' => "\\\\t"
    | _ => c.toString) ""`;

const HIDDEN_DECIDABLE_SHIM = `namespace Hidden
class inductive Decidable (p : Prop) where
  | isFalse (h : ¬p) : Decidable p
  | isTrue  (h : p)  : Decidable p
end Hidden`;

const COMMAND_START_RE =
  /^(#eval|#check|#print|#reduce|#guard|def|abbrev|theorem|lemma|example|structure|inductive|class|instance|namespace|section|end|open|variable|universe|set_option|attribute|local|scoped|infix|infixl|infixr|prefix|postfix|notation|macro|syntax|elab|mutual|partial|private|protected|noncomputable|unsafe|opaque|axiom|deriving|import|export|initialize|builtin_initialize|@\[|\/--)\b/;

const BUILTIN_IGNORE = new Set([
  "Nat", "Int", "Float", "String", "Char", "Bool", "Unit", "Empty", "Prop", "Type", "Sort",
  "List", "Array", "Option", "Sum", "Prod", "IO", "Fin", "Subtype", "Sigma", "PSigma",
  "PUnit", "ULift", "PLift", "Thunk", "ByteArray", "Subarray", "UInt8", "UInt16", "UInt32", "UInt64", "USize",
  "Eq", "Ne", "And", "Or", "Not", "Iff", "True", "False", "Exists", "Decidable", "DecidableEq",
  "Add", "Sub", "Mul", "Div", "Mod", "Pow", "Neg", "HAdd", "HSub", "HMul", "HDiv", "HMod", "HPow", "HAppend", "Append",
  "BEq", "Ord", "LT", "LE", "Ordering", "Hashable", "Repr", "ToString", "Inhabited", "Nonempty", "OfNat",
  "Pure", "Bind", "Seq", "SeqLeft", "SeqRight", "Alternative", "OrElse", "Zero",
  "Id", "MonadState", "MonadReader", "MonadExcept", "MonadLift", "MonadLiftT", "MonadControl",
  "MonadWithReader", "GetElem", "LawfulMonad", "LawfulFunctor", "Coe", "CoeDep", "CoeSort", "CoeFun",
  "System", "Std", "Init", "FilePath", "Functor", "Applicative", "Monad"
]);

const LEAN_ERR_LINE_RE = /:(\d+):\d+: (error|warning)(?:\([^)]*\))?:(.*)/;
const LEAN_SYNTH_NS_RE = /\bLAD_[A-Z]+_\d+_\d+\./g;

interface DeclInfo {
  defines: Set<string>;
  shortDefines: Set<string>;
  primaryNames: string[];
  ctors: Set<string>;
  fields: Set<string>;
  methods: Map<string, string[]>; // methodName -> qualified names (e.g. modifyBoth -> [Point.modifyBoth])
  operators: Set<string>;
  instances: Array<{ cls: string; args: string; typeIds: string[] }>;
  hasDerivingRepr: boolean;
  isInductive: boolean;
  isStructure: boolean;
}

interface BookBlock {
  order: number;
  pageIdx: number;
  slug: string;
  pageTitle: string;
  pageNum: string;
  chapter: string;
  idx: number;
  key: string;
  isErr: boolean;
  hasSchematic: boolean;
  isCommand: boolean;
  rawCode: string;
  versoFallback: string | null;
  info: DeclInfo;
}

interface CatalogDecl {
  order: number;
  sourceBlockOrder: number;
  pageIdx: number;
  slug: string;
  pageTitle: string;
  chapter: string;
  setupCode: string;
  setupInfo: DeclInfo;
  isSynthetic?: boolean;
}

interface CheckResult {
  ok: boolean;
  errs: string[];
}

function sha256Hex(input: string): string {
  return crypto.createHash("sha256").update(input).digest("hex");
}

function stripSyntheticNs(text: string): string {
  return text.replace(LEAN_SYNTH_NS_RE, "");
}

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

function hasDisallowedImport(code: string): boolean {
  for (const line of code.split("\n")) {
    const m = line.match(/^\s*import\s+([A-Za-z0-9_.]+)/);
    if (m && m[1] !== "Init" && !m[1]!.startsWith("Init.")) {
      return true;
    }
  }
  return false;
}

function extractDeclInfo(code: string): DeclInfo {
  const defines = new Set<string>();
  const shortDefines = new Set<string>();
  const primaryNames: string[] = [];
  const ctors = new Set<string>();
  const fields = new Set<string>();
  const methods = new Map<string, string[]>();
  const operators = new Set<string>();
  const instances: Array<{ cls: string; args: string; typeIds: string[] }> = [];
  const hasDerivingRepr = /\bderiving\b[^\n]*\bRepr\b/.test(code);
  let isInductive = false;
  let isStructure = false;

  const lines = code.split("\n");
  let curInductive: string | null = null;
  let curStructure: string | null = null;
  const curNamespace: string[] = [];

  const addMethod = (method: string, qual: string) => {
    const list = methods.get(method) ?? [];
    if (!list.includes(qual)) list.push(qual);
    methods.set(method, list);
  };

  for (const rawLine of lines) {
    const line = rawLine.replace(/--.*$/, "");
    const trimmed = line.trim();
    if (!trimmed) continue;

    const nsM = trimmed.match(/^namespace\s+([A-Za-z0-9_.']+)/);
    if (nsM) {
      curNamespace.push(nsM[1]!);
      defines.add(nsM[1]!);
      curInductive = null;
      curStructure = null;
      continue;
    }
    if (/^end(\s|$)/.test(trimmed)) {
      if (curNamespace.length > 0) curNamespace.pop();
      curInductive = null;
      curStructure = null;
      continue;
    }

    const indent = rawLine.length - rawLine.trimStart().length;
    if (indent === 0) {
      curInductive = null;
      curStructure = null;

      // Index explicit `open Foo (a b c)` so unqualified names like `plus` resolve cleanly!
      const openSpecM = trimmed.match(/^open\s+([A-Za-z0-9_.']+)\s*\(([^)]+)\)/);
      if (openSpecM) {
        for (const sym of openSpecM[2]!.split(/\s+/).filter(Boolean)) {
          defines.add(sym);
          shortDefines.add(sym);
        }
        continue;
      }

      // Custom infix / prefix / postfix / notation / macro operators
      const opM = trimmed.match(
        /^(?:(?:local|scoped)\s+)?(?:infix|infixl|infixr|prefix|postfix|notation|macro)\b[^"]*"([^"]+)"/
      );
      if (opM) {
        const op = opM[1]!.trim();
        if (op) operators.add(op);
        continue;
      }

      const declM = trimmed.match(
        /^(?:(?:private|protected|partial|noncomputable|unsafe|local|scoped|@\[[^\]]+\])\s+)*(def|abbrev|theorem|lemma|structure|inductive|class\s+inductive|class|opaque|axiom)\s+([A-Za-z_][A-Za-z0-9_.']*)/
      );
      if (declM) {
        const kind = declM[1]!;
        const name = declM[2]!;
        const prefix = curNamespace.length > 0 ? `${curNamespace.join(".")}.` : "";
        const fullName = prefix + name;
        defines.add(fullName);
        defines.add(name);
        if (!primaryNames.includes(fullName)) primaryNames.push(fullName);

        const parts = fullName.split(".");
        const short = parts[parts.length - 1]!;
        shortDefines.add(short);
        if (parts.length > 1) {
          addMethod(short, fullName);
        }

        if (kind.includes("inductive")) {
          curInductive = fullName;
          isInductive = true;
        } else if (kind === "structure" || kind === "class") {
          curStructure = fullName;
          if (kind === "structure") isStructure = true;
          ctors.add(`${fullName}.mk`);
        }
        continue;
      }

      const instM = trimmed.match(
        /^(?:(?:local|scoped|@\[[^\]]+\])\s+)*instance\b([^:=]*?):\s*([A-Za-z_][A-Za-z0-9_.']*)\s+(.+?)(?::=|where|$)/
      );
      if (instM) {
        const namePart = instM[1]!.trim();
        const namedM = namePart.match(/^([A-Za-z_][A-Za-z0-9_.']*)/);
        if (
          namedM &&
          !namedM[1]!.startsWith("[") &&
          !namedM[1]!.startsWith("{") &&
          !namedM[1]!.startsWith("(")
        ) {
          defines.add(namedM[1]!);
        }
        const cls = instM[2]!;
        const args = instM[3]!.trim();
        const typeIds = Array.from(args.matchAll(/\b([A-Z][A-Za-z0-9_.']*)\b/g)).map(
          (m) => m[1]!
        );
        instances.push({ cls, args, typeIds });
        continue;
      }

      const derivInstM = trimmed.match(/^deriving\s+instance\s+(.+?)\s+for\s+(.+)$/);
      if (derivInstM) {
        const classes = derivInstM[1]!.split(",").map((s) => s.trim()).filter(Boolean);
        const types = derivInstM[2]!.split(",").map((s) => s.trim()).filter(Boolean);
        for (const cls of classes) {
          for (const t of types) {
            instances.push({ cls, args: t, typeIds: [t] });
          }
        }
      }
    } else if (curInductive && trimmed.startsWith("|")) {
      const ctorM = trimmed.match(/^\|\s*([A-Za-z_][A-Za-z0-9_']*)/);
      if (ctorM) {
        ctors.add(`${curInductive}.${ctorM[1]!}`);
        ctors.add(ctorM[1]!);
      }
    } else if (curStructure) {
      const ctorM = trimmed.match(/^([A-Za-z_][A-Za-z0-9_']*)\s*::/);
      if (ctorM) {
        // Custom constructor replaces default `.mk`!
        ctors.delete(`${curStructure}.mk`);
        ctors.add(`${curStructure}.${ctorM[1]!}`);
        ctors.add(ctorM[1]!);
      } else {
        const fieldM = trimmed.match(/^([A-Za-z_][A-Za-z0-9_']*)\s*:/);
        if (fieldM) {
          const fn = fieldM[1]!;
          fields.add(`${curStructure}.${fn}`);
          fields.add(fn);
          addMethod(fn, `${curStructure}.${fn}`);
        }
      }
    }
  }

  return {
    defines,
    shortDefines,
    primaryNames,
    ctors,
    fields,
    methods,
    operators,
    instances,
    hasDerivingRepr,
    isInductive,
    isStructure
  };
}

const TOP_DECL_BOUNDARY_RE =
  /^(?:(?:private|protected|partial|noncomputable|unsafe|local|scoped|@\[[^\]]+\])\s+)*(?:def|abbrev|theorem|lemma|structure|inductive|class\s+inductive|class|instance|opaque|axiom|infix|infixl|infixr|prefix|postfix|notation|macro|syntax|elab|deriving\s+instance|universe|variable)\b/;

/**
 * Split a multi-declaration Lean block into individual top-level declaration
 * units (keeping `namespace ... end`, `section ... end`, `mutual ... end`,
 * attributes/docstrings, `open`, and trailing `deriving Repr` clauses attached).
 */
function splitTopLevelDecls(code: string): string[] {
  const lines = code.split("\n");
  const units: string[] = [];
  let cur: string[] = [];
  let curHasDecl = false;
  let scopeDepth = 0;

  for (const line of lines) {
    const clean = line.replace(/--.*$/, "").trim();
    const indent = line.length - line.trimStart().length;

    const startsDecl =
      (TOP_DECL_BOUNDARY_RE.test(clean) || /^(namespace|section|mutual)\b/.test(clean)) &&
      !/^deriving\s+(?!instance\b)/.test(clean);
    const startsAttrOrDoc = /^(@\[|\/--)/.test(clean);

    if (
      scopeDepth === 0 &&
      indent === 0 &&
      curHasDecl &&
      (startsDecl || startsAttrOrDoc)
    ) {
      const chunk = cur.join("\n").trim();
      if (chunk) units.push(chunk);
      cur = [line];
      curHasDecl = startsDecl;
    } else {
      cur.push(line);
      if (indent === 0 && startsDecl) curHasDecl = true;
    }

    if (indent === 0) {
      if (/^(namespace|section|mutual)\b/.test(clean)) scopeDepth++;
      else if (/^end(\s|$)/.test(clean) && scopeDepth > 0) scopeDepth--;
    }
  }

  const last = cur.join("\n").trim();
  if (last) units.push(last);
  return units.length > 0 ? units : [code.trim()];
}

async function execLean(file: string): Promise<{ ok: boolean; out: string }> {
  try {
    const { stdout, stderr } = await execFileAsync("lean", ["-DmaxErrors=10000", file], {
      maxBuffer: 40 * 1024 * 1024,
      timeout: 90000
    });
    return { ok: true, out: `${stdout}\n${stderr}` };
  } catch (err: unknown) {
    const e = err as { stdout?: string; stderr?: string; message?: string };
    return { ok: false, out: `${e.stdout ?? ""}\n${e.stderr ?? e.message ?? ""}` };
  }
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

const BUILTIN_EXT_METHOD_RE =
  /^\s*(?:(?:private|protected|partial|noncomputable|unsafe|local|scoped|@\[[^\]]+\])\s+)*(?:def|abbrev|theorem|lemma)\s+(?:Nat|Int|Float|String|Char|Bool|List|Array|Option|Sum|Prod|Except|IO|Fin|Lean)\./m;

function mustRunTopLevel(code: string): boolean {
  return (
    /^\s*import\s+/m.test(code) ||
    !isBalancedScopes(code) ||
    /\b_root_\./.test(code) ||
    /^\s*private\s+/m.test(code) ||
    BUILTIN_EXT_METHOD_RE.test(code)
  );
}

function mayLeakGlobally(code: string): boolean {
  return /^\s*(?:(?:@\[[^\]]+\]\s*)?instance\b|deriving\s+instance\b|infix|infixl|infixr|prefix|postfix|notation|macro|syntax|elab|attribute|declare_syntax_cat|local\s+attribute|scoped\s+attribute|set_option\s+pp\.|open\s+scoped)/m.test(
    code
  );
}

async function checkBatch(
  tmpDir: string,
  entries: Array<{ key: string; code: string }>,
  extraHeader = "",
  chunkSize = 60
): Promise<Map<string, CheckResult>> {
  const cleanBatch: Array<{ key: string; code: string }> = [];
  const globalBatch: Array<{ key: string; code: string }> = [];
  const solo: Array<{ key: string; code: string }> = [];

  for (const e of entries) {
    if (mustRunTopLevel(e.code)) {
      solo.push(e);
    } else if (mayLeakGlobally(e.code)) {
      globalBatch.push(e);
    } else {
      cleanBatch.push(e);
    }
  }

  const results = new Map<string, CheckResult>();
  const chunks: Array<{ items: Array<{ key: string; code: string }>; isGlobal: boolean }> = [];
  for (let i = 0; i < cleanBatch.length; i += chunkSize) {
    chunks.push({ items: cleanBatch.slice(i, i + chunkSize), isGlobal: false });
  }
  for (let i = 0; i < globalBatch.length; i += 14) {
    chunks.push({ items: globalBatch.slice(i, i + 14), isGlobal: true });
  }

  const concurrency = Math.max(2, Math.min(4, os.cpus().length));

  await runPool(chunks, concurrency, async ({ items: chunk, isGlobal }, ci) => {
    let lineNo = 1;
    const parts: string[] = [];
    const ranges: Array<{ e: { key: string; code: string }; start: number; end: number }> = [];

    for (let j = 0; j < chunk.length; j++) {
      const e = chunk[j]!;
      const start = lineNo;
      const ns = `LAD_B_${ci}_${j}`;
      const body = extraHeader ? `${extraHeader}\n${e.code}` : e.code;
      const block = `namespace ${ns}\n${body}\nend ${ns}\n`;
      parts.push(block);
      const numLines = block.split("\n").length;
      ranges.push({ e, start, end: start + numLines });
      lineNo += numLines;
    }

    const file = path.join(tmpDir, `batch_${ci}_${Math.random().toString(36).slice(2)}.lean`);
    await fs.writeFile(file, parts.join("\n"), "utf8");
    const r = await execLean(file);
    await fs.unlink(file).catch(() => {});

    if (r.ok) {
      for (const rg of ranges) {
        results.set(rg.e.key, { ok: true, errs: [] });
      }
      return;
    }

    const errByLine = new Map<number, string[]>();
    let curLine: number | null = null;
    for (const line of r.out.split("\n")) {
      const m = line.match(LEAN_ERR_LINE_RE);
      if (m) {
        if (m[2] === "error") {
          curLine = Number(m[1]);
          const arr = errByLine.get(curLine) ?? [];
          arr.push(line);
          errByLine.set(curLine, arr);
        } else {
          curLine = null;
        }
      } else if (curLine !== null && line.trim()) {
        const arr = errByLine.get(curLine)!;
        arr[arr.length - 1] += `\n${line}`;
      }
    }

    for (const rg of ranges) {
      const errs: string[] = [];
      for (const [ln, msgs] of errByLine.entries()) {
        if (ln >= rg.start && ln <= rg.end) errs.push(...msgs);
      }
      const errJoined = errs.join("\n");
      if (errs.length === 0 && !/maximum number of errors/.test(r.out)) {
        results.set(rg.e.key, { ok: true, errs: [] });
      } else if (
        errs.length === 0 ||
        (isGlobal &&
          (rg.e.code.includes("#guard_msgs") ||
            (!/unknown (?:identifier|constant|namespace) `|expected command|unexpected token/i.test(
              errJoined
            ) &&
              /(has already been declared|Ambiguous term|overloaded|expected to be|did not match)/i.test(
                errJoined
              ))))
      ) {
        // Cross-snippet global table interference (e.g. duplicate instance/notation/#guard_msgs) -> recheck solo!
        solo.push(rg.e);
      } else {
        results.set(rg.e.key, { ok: false, errs });
      }
    }
  });

  await runPool(solo, concurrency, async (e, si) => {
    const file = path.join(tmpDir, `solo_${si}_${Math.random().toString(36).slice(2)}.lean`);
    const body = extraHeader ? `${extraHeader}\n${e.code}\n` : `${e.code}\n`;
    await fs.writeFile(file, body, "utf8");
    const r = await execLean(file);
    await fs.unlink(file).catch(() => {});
    results.set(e.key, { ok: r.ok, errs: r.ok ? [] : [r.out.trim()] });
  });

  return results;
}

/**
 * Strict final verification with recursive binary-splitting: asserts EVERY
 * single verified snippet compiles cleanly with exit code 0 and zero external
 * imports, without wasting time re-checking passing neighbors one-by-one.
 */
async function strictVerifyAll(
  tmpDir: string,
  entries: Array<{ key: string; code: string }>
): Promise<Set<string>> {
  const verified = new Set<string>();
  const batchable: Array<{ key: string; code: string }> = [];
  const solo: Array<{ key: string; code: string }> = [];

  for (const e of entries) {
    if (hasDisallowedImport(e.code)) continue;
    if (!mustRunTopLevel(e.code) && !mayLeakGlobally(e.code)) batchable.push(e);
    else solo.push(e);
  }

  async function verifyChunkBinary(
    chunk: Array<{ key: string; code: string }>,
    tag: string
  ): Promise<void> {
    if (chunk.length === 0) return;
    if (chunk.length === 1) {
      const e = chunk[0]!;
      const file = path.join(tmpDir, `strict1_${tag}_${Math.random().toString(36).slice(2)}.lean`);
      await fs.writeFile(file, `${e.code}\n`, "utf8");
      const r = await execLean(file);
      await fs.unlink(file).catch(() => {});
      if (r.ok) verified.add(e.key);
      return;
    }
    const content = chunk
      .map((e, j) => `namespace LAD_V_${tag}_${j}\n${e.code}\nend LAD_V_${tag}_${j}\n`)
      .join("\n");
    const file = path.join(tmpDir, `strict_${tag}_${Math.random().toString(36).slice(2)}.lean`);
    await fs.writeFile(file, content, "utf8");
    const r = await execLean(file);
    await fs.unlink(file).catch(() => {});
    if (r.ok) {
      for (const e of chunk) verified.add(e.key);
      return;
    }
    const mid = Math.floor(chunk.length / 2);
    await verifyChunkBinary(chunk.slice(0, mid), `${tag}L`);
    await verifyChunkBinary(chunk.slice(mid), `${tag}R`);
  }

  const concurrency = Math.max(2, Math.min(4, os.cpus().length));
  const chunks: Array<Array<{ key: string; code: string }>> = [];
  for (let i = 0; i < batchable.length; i += 70) {
    chunks.push(batchable.slice(i, i + 70));
  }

  await runPool(chunks, concurrency, async (chunk, ci) => {
    await verifyChunkBinary(chunk, String(ci));
  });

  const soloBalanced = solo.filter((e) => !mustRunTopLevel(e.code));
  const soloTopLevel = solo.filter((e) => mustRunTopLevel(e.code));
  const soloChunks: Array<Array<{ key: string; code: string }>> = [];
  for (let i = 0; i < soloBalanced.length; i += 12) {
    soloChunks.push(soloBalanced.slice(i, i + 12));
  }

  await runPool(soloChunks, concurrency, async (chunk, ci) => {
    await verifyChunkBinary(chunk, `G${ci}`);
  });

  await runPool(soloTopLevel, concurrency, async (e, si) => {
    const file = path.join(tmpDir, `strict_u_${si}_${Math.random().toString(36).slice(2)}.lean`);
    await fs.writeFile(file, `${e.code}\n`, "utf8");
    const r = await execLean(file);
    await fs.unlink(file).catch(() => {});
    if (r.ok) verified.add(e.key);
  });

  return verified;
}

function parseMissingNeeds(errTextRaw: string, probeErrTextRaw = "") {
  const errText = stripSyntheticNs(errTextRaw);
  const probeErrText = stripSyntheticNs(probeErrTextRaw);
  const combined = `${errText}\n${probeErrText}`;

  const idents = new Set<string>();
  const methods = new Set<string>();
  const instances: Array<{ cls: string; typeHint: string }> = [];
  const wantsReprFor = new Set<string>();
  const requiredCtors = new Set<string>();
  let wantsCommand = false;

  const pushIdentWithPrefixes = (rawId: string, fromProbeOnly: boolean) => {
    const id = rawId.trim();
    if (!id) return;
    if (
      fromProbeOnly &&
      /^[a-zα-ωβγδεζηθικλμνξοπρστυφχψω]['0-9₀-₉]*$/.test(id)
    ) {
      return;
    }
    idents.add(id);
    if (id.includes(".")) {
      const parts = id.split(".");
      // Add prefix (e.g. origin.x -> origin, Point.mk -> Point, Plus.plus -> Plus, vowels.contains -> vowels)
      if (parts[0] && !BUILTIN_IGNORE.has(parts[0])) {
        idents.add(parts[0]);
      }
      if (parts.length > 2) {
        idents.add(parts.slice(0, -1).join("."));
      }
      // Track tail as potential dot-notation method (e.g. fourAndThree.modifyBoth -> modifyBoth)
      const tail = parts[parts.length - 1];
      if (tail && /^[a-z]/.test(tail)) {
        methods.add(tail);
      }
    }
  };

  for (const m of errText.matchAll(/unknown identifier `([^`]+)`/gi)) {
    pushIdentWithPrefixes(m[1]!, false);
  }
  for (const m of probeErrText.matchAll(/unknown identifier `([^`]+)`/gi)) {
    const id = m[1]!;
    pushIdentWithPrefixes(id, !errText.includes(id));
  }
  for (const m of combined.matchAll(/unknown constant `([^`]+)`/gi)) {
    const id = m[1]!;
    pushIdentWithPrefixes(id, false);
    if (id.includes(".")) requiredCtors.add(id);
  }
  for (const m of combined.matchAll(/unknown namespace `([^`]+)`/gi)) {
    pushIdentWithPrefixes(m[1]!, false);
  }
  for (const m of combined.matchAll(/The identifier `([^`]+)` is unknown/gi)) {
    pushIdentWithPrefixes(m[1]!, false);
  }
  for (const m of combined.matchAll(/\{([A-Z][A-Za-z0-9_']*)\s*:\s*Sort\s*\?u\./g)) {
    idents.add(m[1]!);
  }
  for (const m of combined.matchAll(
    /Invalid field notation:[\s\S]*?has type `([A-Z][A-Za-z0-9_.']*)`/g
  )) {
    idents.add(m[1]!);
  }
  for (const m of combined.matchAll(
    /Invalid field `([^`]+)`: The environment does not contain `([^`]+)`/gi
  )) {
    const fieldName = m[1]!;
    const full = m[2]!;
    idents.add(full);
    methods.add(fieldName);
    const parent = full.split(".").slice(0, -1).join(".");
    if (parent && !BUILTIN_IGNORE.has(parent)) idents.add(parent);
  }
  for (const m of combined.matchAll(
    /Invalid pattern variable:.*`([A-Z][A-Za-z0-9_']+\.[A-Za-z0-9_']+)`/g
  )) {
    const full = m[1]!;
    requiredCtors.add(full);
    idents.add(full);
    idents.add(full.split(".")[0]!);
  }
  for (const m of combined.matchAll(
    /The expected type `([A-Z][A-Za-z0-9_.']*)` is not an inductive type/g
  )) {
    idents.add(m[1]!);
  }
  for (const m of combined.matchAll(
    /invalid use of explicit universe parameters, `([A-Z][A-Za-z0-9_.']*)` is a local variable/g
  )) {
    idents.add(m[1]!);
  }
  const HETERO_TO_HOMO: Record<string, string> = {
    HAdd: "Add",
    HSub: "Sub",
    HMul: "Mul",
    HDiv: "Div",
    HMod: "Mod",
    HPow: "Pow",
    HAppend: "Append",
    HOrElse: "OrElse",
    HAndThen: "AndThen"
  };
  for (const m of errText.matchAll(
    /failed to synthesize(?: instance of type class)?\s*\n\s*([A-Za-z_][A-Za-z0-9_.']*)\s+([^\n]+)/gi
  )) {
    const cls = m[1]!;
    const rest = m[2]!.trim();
    const allTypes = Array.from(rest.matchAll(/\b([A-Z][A-Za-z0-9_.']*)\b/g)).map((x) => x[1]!);
    const nonBuiltin = allTypes.find((t) => !BUILTIN_IGNORE.has(t));
    const typeHint = nonBuiltin ?? allTypes[0] ?? "";
    instances.push({ cls, typeHint });
    const homo = HETERO_TO_HOMO[cls];
    if (homo) {
      instances.push({ cls: homo, typeHint });
    }
  }
  for (const m of errText.matchAll(/type expected, got\s*\n?\s*\([^:]+:\s*([A-Z][A-Za-z0-9_.']*)/g)) {
    instances.push({ cls: "CoeSort", typeHint: m[1]! });
  }
  for (const m of errText.matchAll(
    /Function expected at[\s\S]*?but this term has type\s*\n\s*([A-Z][A-Za-z0-9_.']*)/g
  )) {
    instances.push({ cls: "CoeFun", typeHint: m[1]! });
  }
  for (const m of errText.matchAll(
    /(?:Type mismatch|Application type mismatch)[\s\S]*?has type\s*\n\s*([A-Z][A-Za-z0-9_.']*)[\s\S]*?but is expected to have type\s*\n\s*([A-Z][A-Za-z0-9_.']*)/g
  )) {
    const srcTy = m[1]!;
    if (!BUILTIN_IGNORE.has(srcTy)) {
      instances.push({ cls: "Coe", typeHint: srcTy });
      instances.push({ cls: "CoeDep", typeHint: srcTy });
    }
  }
  for (const m of errText.matchAll(
    /Could not synthesize a `ToExpr`, `Repr`, or `ToString` instance for type\s*\n\s*([A-Za-z_][A-Za-z0-9_.']*)/gi
  )) {
    wantsReprFor.add(m[1]!);
    instances.push({ cls: "Repr", typeHint: m[1]! });
    instances.push({ cls: "ToString", typeHint: m[1]! });
  }
  if (/expected command/.test(errText)) wantsCommand = true;

  return {
    idents: Array.from(idents),
    methods: Array.from(methods),
    instances,
    wantsCommand,
    wantsReprFor: Array.from(wantsReprFor),
    requiredCtors: Array.from(requiredCtors)
  };
}

function proximityScore(d: CatalogDecl, target: BookBlock): number {
  if (d.isSynthetic) return 500;
  if (d.pageIdx === target.pageIdx && d.order < target.order) {
    return 10000 - (target.order - d.order);
  }
  if (d.pageIdx === target.pageIdx && d.order > target.order) {
    return 8000 - (d.order - target.order);
  }
  if (d.chapter === target.chapter && d.order < target.order) {
    return 6000 - (target.order - d.order);
  }
  if (d.order < target.order) {
    return 4000 - (target.order - d.order);
  }
  return 1000 - (d.order - target.order);
}

function collidesWithTarget(d: CatalogDecl, target: BookBlock): boolean {
  for (const td of target.info.primaryNames) {
    if (d.setupInfo.primaryNames.includes(td)) return true;
  }
  return false;
}

function findDeclForIdent(
  catalog: CatalogDecl[],
  target: BookBlock,
  ident: string,
  alreadyOrders: Set<number>,
  requiredCtors: Set<string>
): CatalogDecl | null {
  if (BUILTIN_IGNORE.has(ident)) return null;

  // Never pull a second conflicting definition of `ident` (e.g. `structure Pos` when `inductive Pos` is already included!)
  for (const d of catalog) {
    if (!alreadyOrders.has(d.order)) continue;
    if (d.setupInfo.defines.has(ident)) {
      let missingRequiredCtor = false;
      for (const rc of requiredCtors) {
        if (rc.startsWith(`${ident}.`) && !d.setupInfo.ctors.has(rc)) {
          missingRequiredCtor = true;
          break;
        }
      }
      if (!missingRequiredCtor) return null;
    }
  }

  const candidates: Array<{ d: CatalogDecl; score: number }> = [];

  for (const d of catalog) {
    if (d.sourceBlockOrder === target.order || alreadyOrders.has(d.order)) continue;
    if (collidesWithTarget(d, target)) continue;

    let matchType = 0;
    if (d.setupInfo.defines.has(ident)) matchType = 4;
    else if (d.setupInfo.ctors.has(ident)) matchType = 3;
    else if (d.setupInfo.fields.has(ident)) matchType = 2;
    else if (d.setupInfo.shortDefines.has(ident)) matchType = 1;
    if (matchType === 0) continue;

    // Constructor compatibility bonus: if target needs Pos.one, strongly prefer inductive Pos over structure Pos!
    let ctorBonus = 0;
    for (const rc of requiredCtors) {
      if (d.setupInfo.ctors.has(rc)) ctorBonus += 50000;
      else if (rc.startsWith(`${ident}.`) && !d.setupInfo.ctors.has(rc)) {
        ctorBonus -= 30000;
      }
    }
    // Also check if target code literally mentions `<ident>.one` / `<ident>.succ` / etc.
    if (d.setupInfo.isInductive) {
      for (const c of d.setupInfo.ctors) {
        if (c.includes(".") && target.rawCode.includes(c)) ctorBonus += 25000;
      }
    }

    const reprBonus = d.setupInfo.hasDerivingRepr ? 50 : 0;
    candidates.push({
      d,
      score: matchType * 100000 + ctorBonus + proximityScore(d, target) + reprBonus
    });
  }

  candidates.sort((a, b) => b.score - a.score);
  return candidates[0]?.d ?? null;
}

function findDeclForMethod(
  catalog: CatalogDecl[],
  target: BookBlock,
  methodName: string,
  alreadyOrders: Set<number>
): CatalogDecl | null {
  const candidates: Array<{ d: CatalogDecl; score: number }> = [];
  for (const d of catalog) {
    if (d.sourceBlockOrder === target.order || alreadyOrders.has(d.order)) continue;
    if (collidesWithTarget(d, target)) continue;
    if (!d.setupInfo.methods.has(methodName)) continue;
    candidates.push({ d, score: proximityScore(d, target) });
  }
  candidates.sort((a, b) => b.score - a.score);
  return candidates[0]?.d ?? null;
}

function findDeclForInstance(
  catalog: CatalogDecl[],
  target: BookBlock,
  cls: string,
  typeHint: string,
  alreadyOrders: Set<number>
): CatalogDecl | null {
  const candidates: Array<{ d: CatalogDecl; score: number }> = [];
  for (const d of catalog) {
    if (d.sourceBlockOrder === target.order || alreadyOrders.has(d.order)) continue;
    if (collidesWithTarget(d, target)) continue;

    let matched = false;
    for (const inst of d.setupInfo.instances) {
      if (inst.cls === cls || inst.cls.endsWith(`.${cls}`)) {
        if (
          !typeHint ||
          inst.typeIds.some((t) => t === typeHint || t.endsWith(`.${typeHint}`)) ||
          inst.args.includes(typeHint)
        ) {
          matched = true;
          break;
        }
      }
    }
    if (
      !matched &&
      cls === "Repr" &&
      d.setupInfo.hasDerivingRepr &&
      typeHint &&
      d.setupInfo.defines.has(typeHint)
    ) {
      matched = true;
    }
    if (!matched) continue;

    candidates.push({ d, score: proximityScore(d, target) });
  }
  candidates.sort((a, b) => b.score - a.score);
  return candidates[0]?.d ?? null;
}

function findSamePageShadowedOrOperatorDecls(
  catalog: CatalogDecl[],
  target: BookBlock,
  alreadyOrders: Set<number>
): CatalogDecl[] {
  const hits: CatalogDecl[] = [];
  // Tokenize target code (identifiers + custom operators)
  const tokens = new Set(
    Array.from(target.rawCode.matchAll(/[A-Za-z_][A-Za-z0-9_.']*/g)).map((m) => m[0]!)
  );
  // Check earlier declarations on the SAME page (closest first)
  const pageDecls = catalog
    .filter(
      (d) =>
        d.pageIdx === target.pageIdx &&
        d.order < target.order &&
        !alreadyOrders.has(d.order) &&
        !collidesWithTarget(d, target)
    )
    .sort((a, b) => b.order - a.order);

  for (const d of pageDecls) {
    // Match custom operators like ~~>
    for (const op of d.setupInfo.operators) {
      if (target.rawCode.includes(op)) {
        hits.push(d);
        break;
      }
    }
    // Match shadowed Init / local definitions referenced directly in target code
    for (const name of d.setupInfo.primaryNames) {
      const short = name.split(".").pop()!;
      if (tokens.has(name) || tokens.has(short)) {
        if (!hits.includes(d)) hits.push(d);
        break;
      }
    }
    if (hits.length >= 3) break;
  }

  // Also check same-chapter shadowed types like Except/State/Reader/Pos/PPoint/NonEmptyList/Monoid/Validate/FastPos/MyList
  if (hits.length === 0) {
    const chapDecls = catalog
      .filter(
        (d) =>
          d.chapter === target.chapter &&
          d.order < target.order &&
          !alreadyOrders.has(d.order) &&
          !collidesWithTarget(d, target)
      )
      .sort((a, b) => b.order - a.order);
    for (const d of chapDecls) {
      for (const name of d.setupInfo.primaryNames) {
        if (tokens.has(name) && /^[A-Z]/.test(name)) {
          hits.push(d);
          break;
        }
      }
      if (hits.length >= 2) break;
    }
  }

  return hits;
}

interface ResolveState {
  block: BookBlock;
  wrapMode: "raw" | "eval" | "check";
  preludeOrders: Set<number>;
  extraDerivingRepr: Set<string>;
  requiredCtors: Set<string>;
  useVersoFallback: boolean;
  useHiddenDecidable: boolean;
  wrapInHiddenNamespace: boolean;
  done: boolean;
  dirty: boolean;
  lastErr: string;
}

function assembleSnippetCode(
  st: ResolveState,
  catalogByOrder: Map<number, CatalogDecl>,
  includeComments: boolean
): { code: string; hasContext: boolean } {
  if (st.useVersoFallback && st.block.versoFallback) {
    return { code: st.block.versoFallback.trim(), hasContext: false };
  }

  const preludeDecls = Array.from(st.preludeOrders)
    .map((ord) => catalogByOrder.get(ord))
    .filter((d): d is CatalogDecl => Boolean(d))
    .sort((a, b) => a.order - b.order);

  // Deduplicate declarations defining the exact same primary name, keeping constructor-compatible / latest one
  const deduped: CatalogDecl[] = [];
  const primaryIdx = new Map<string, number>();

  for (const d of preludeDecls) {
    const primary = d.setupInfo.primaryNames[0];
    if (primary && primaryIdx.has(primary)) {
      const prevI = primaryIdx.get(primary)!;
      const prev = deduped[prevI]!;
      let prevWins = false;
      for (const rc of st.requiredCtors) {
        if (prev.setupInfo.ctors.has(rc) && !d.setupInfo.ctors.has(rc)) {
          prevWins = true;
          break;
        }
      }
      if (!prevWins) {
        deduped[prevI] = d;
      }
    } else {
      if (primary) primaryIdx.set(primary, deduped.length);
      deduped.push(d);
    }
  }

  const setupParts: string[] = [];
  if (st.useHiddenDecidable) {
    setupParts.push(HIDDEN_DECIDABLE_SHIM);
  }
  for (const d of deduped) {
    let c = d.setupCode;
    for (const ty of st.extraDerivingRepr) {
      if (
        d.setupInfo.defines.has(ty) &&
        /\b(structure|inductive)\b/.test(c) &&
        !/\bderiving\b[^\n]*\bRepr\b/.test(c)
      ) {
        c = `${c}\nderiving Repr`;
      }
    }
    setupParts.push(c);
  }

  let body = st.block.rawCode;
  if (st.wrapInHiddenNamespace) {
    body = `namespace Hidden\n${body}\nend Hidden`;
  } else if (st.wrapMode === "eval") {
    body = body.includes("\n") ? `#eval (\n${body}\n)` : `#eval ${body}`;
  } else if (st.wrapMode === "check") {
    body = body.includes("\n") ? `#check (\n${body}\n)` : `#check ${body}`;
  }

  if (setupParts.length === 0) {
    return { code: body, hasContext: st.wrapInHiddenNamespace };
  }

  if (!includeComments) {
    return {
      code: `${setupParts.join("\n\n")}\n\n${body}`,
      hasContext: true
    };
  }

  const headerComment = `-- Setup auto-included so this example runs standalone in QED64`;
  return {
    code: `${headerComment}\n${setupParts.join("\n\n")}\n\n-- Example\n${body}`,
    hasContext: true
  };
}

async function processBook(book: BookId, tmpDir: string): Promise<void> {
  const bookDir = path.join(SYNCED_DIR, book);
  const manifestPath = path.join(bookDir, "manifest.json");
  const manifest = JSON.parse(await fs.readFile(manifestPath, "utf8")) as BookManifest;

  const pages: Array<{ slug: string; filePath: string; data: SyncedBookPage }> = [];
  const allBlocks: BookBlock[] = [];
  const declCatalog: CatalogDecl[] = [];
  let globalOrder = 0;

  for (let pi = 0; pi < manifest.readingOrder.length; pi++) {
    const entry = manifest.readingOrder[pi]!;
    const filePath = path.join(bookDir, "pages", `${entry.slug}.json`);
    const data = JSON.parse(await fs.readFile(filePath, "utf8")) as SyncedBookPage;
    pages.push({ slug: entry.slug, filePath, data });

    const dom = new JSDOM(`<body>${data.mainHtml}</body>`);
    const targets = collectLeanCodeTargets(dom.window.document.body);
    const chapter = entry.pagePath.split("/")[0] || "root";

    for (let idx = 0; idx < targets.length; idx++) {
      const el = targets[idx]!;
      const rawCode = extractCleanLeanFromElement(el, { keepHidden: true });
      const key = getCanonicalSnippetKey(el, idx);
      const isErr = isErrorAnnotatedElement(el);
      const codeNoComments = rawCode.replace(/\/-[\s\S]*?-\//g, "").replace(/--.*$/gm, "");
      const firstLine =
        codeNoComments
          .split("\n")
          .map((l) => l.trim())
          .find((l) => l.length > 0) ?? "";
      const isCommand = COMMAND_START_RE.test(firstLine);
      const hasSchematic =
        /(?<![A-Za-z0-9_'\]\)])\.\.\.(?![=A-Za-z0-9_'\(\[])|…|\bE₁\b|\bEₙ\b|\bStmt\b/.test(
          codeNoComments
        );
      const versoFallback =
        book === "tpil4" && data.runnableSnippets?.[key]
          ? data.runnableSnippets[key]!
          : null;

      const info = extractDeclInfo(rawCode);
      const order = globalOrder++;
      const block: BookBlock = {
        order,
        pageIdx: pi,
        slug: entry.slug,
        pageTitle: entry.title,
        pageNum: entry.num,
        chapter,
        idx,
        key,
        isErr,
        hasSchematic,
        isCommand,
        rawCode,
        versoFallback,
        info
      };
      allBlocks.push(block);

      if (
        !isErr &&
        !hasSchematic &&
        isCommand &&
        (info.defines.size > 0 ||
          info.instances.length > 0 ||
          info.operators.size > 0 ||
          /^\s*(open|universe|variable|deriving)\b/m.test(rawCode))
      ) {
        const setupLines = rawCode
          .split("\n")
          .filter((l) => !/^\s*#(eval|check|print|reduce)\b/.test(l));
        const setupCode = setupLines.join("\n").trim();
        if (setupCode) {
          const units = splitTopLevelDecls(setupCode);
          for (let ui = 0; ui < units.length; ui++) {
            const unit = units[ui]!;
            const unitInfo = extractDeclInfo(unit);
            if (
              unitInfo.defines.size > 0 ||
              unitInfo.instances.length > 0 ||
              unitInfo.operators.size > 0 ||
              /^\s*(open|universe|variable|deriving)\b/m.test(unit)
            ) {
              declCatalog.push({
                order: order + ui * 0.001,
                sourceBlockOrder: order,
                pageIdx: pi,
                slug: entry.slug,
                pageTitle: entry.title,
                chapter,
                setupCode: unit,
                setupInfo: unitInfo
              });
            }
          }
        }
      }
    }
  }

  const syntheticJsonOrder = -100;
  declCatalog.push({
    order: syntheticJsonOrder,
    sourceBlockOrder: syntheticJsonOrder,
    pageIdx: -1,
    slug: "_shim",
    pageTitle: "Lean Core Shim",
    chapter: "_shim",
    setupCode: LEAN_JSON_ESCAPE_SHIM,
    setupInfo: extractDeclInfo(LEAN_JSON_ESCAPE_SHIM),
    isSynthetic: true
  });

  const catalogByOrder = new Map<number, CatalogDecl>(
    declCatalog.map((d) => [d.order, d])
  );

  const normalStates: ResolveState[] = [];
  const errorStates: ResolveState[] = [];
  const nonRunnableKeys = new Set<string>();

  for (const b of allBlocks) {
    const uid = `${b.slug}::${b.key}`;
    if (!b.rawCode || b.rawCode.length < 3 || b.hasSchematic) {
      nonRunnableKeys.add(uid);
      continue;
    }
    const baseState: ResolveState = {
      block: b,
      wrapMode: "raw",
      preludeOrders: new Set(),
      extraDerivingRepr: new Set(),
      requiredCtors: new Set(),
      useVersoFallback: false,
      useHiddenDecidable: false,
      wrapInHiddenNamespace: false,
      done: false,
      dirty: true,
      lastErr: ""
    };
    if (b.isErr || (book === "fpil" && b.rawCode.trim() === "#check { x := 0.0, y := 0.0 }")) {
      errorStates.push(baseState);
    } else {
      normalStates.push(baseState);
    }
  }

  const t0 = Date.now();
  console.log(
    `\n=== Building Lean 4.36 verified snippets for ${book.toUpperCase()} (${allBlocks.length} blocks: ${normalStates.length} candidates, ${errorStates.length} error demos, ${nonRunnableKeys.size} schematic/empty) ===`
  );

  const maxRounds = book === "tpil4" ? 4 : 12;
  for (let round = 0; round < maxRounds; round++) {
    const pending = normalStates.filter((s) => !s.done && s.dirty);
    if (pending.length === 0) break;

    const batchInput = pending.map((s) => ({
      key: `${s.block.slug}::${s.block.key}`,
      code: assembleSnippetCode(s, catalogByOrder, false).code
    }));
    const res = await checkBatch(tmpDir, batchInput);

    const needProbe: ResolveState[] = [];
    for (const st of pending) {
      st.dirty = false;
      const uid = `${st.block.slug}::${st.block.key}`;
      const r = res.get(uid);
      if (r?.ok) {
        st.done = true;
      } else {
        const errText = (r?.errs ?? []).join("\n");
        st.lastErr = errText;
        if (
          book === "fpil" &&
          !/expected command/.test(errText) &&
          !/unexpected token/.test(errText) &&
          (!/unknown (?:identifier|constant|namespace) `/i.test(errText) ||
            /Function expected at|contains universe level metavariables|invalid \{\.\.\.\} notation|expected structure|Invalid `⟨\.\.\.⟩` notation/i.test(
              errText
            ))
        ) {
          needProbe.push(st);
        }
      }
    }

    const probeRes =
      needProbe.length > 0
        ? await checkBatch(
            tmpDir,
            needProbe.map((s) => ({
              key: `${s.block.slug}::${s.block.key}`,
              code: assembleSnippetCode(s, catalogByOrder, false).code
            })),
            "set_option autoImplicit false"
          )
        : new Map<string, CheckResult>();

    let changed = 0;
    for (const st of pending) {
      if (st.done) continue;
      const uid = `${st.block.slug}::${st.block.key}`;
      const errText = st.lastErr;
      const probeText = (probeRes.get(uid)?.errs ?? []).join("\n");
      const needs = parseMissingNeeds(errText, probeText);
      let mutated = false;

      for (const rc of needs.requiredCtors) {
        if (!st.requiredCtors.has(rc)) {
          st.requiredCtors.add(rc);
          const parent = rc.split(".")[0];
          if (parent) {
            for (const ord of Array.from(st.preludeOrders)) {
              const prev = catalogByOrder.get(ord);
              if (prev && prev.setupInfo.defines.has(parent) && !prev.setupInfo.ctors.has(rc)) {
                st.preludeOrders.delete(ord);
                mutated = true;
              }
            }
          }
        }
      }

      if (
        book === "tpil4" &&
        !st.useHiddenDecidable &&
        /Reflects c/.test(errText) &&
        /\bDecidable\b/.test(st.block.rawCode)
      ) {
        st.useHiddenDecidable = true;
        mutated = true;
      }
      if (
        !mutated &&
        !st.wrapInHiddenNamespace &&
        /has already been declared/.test(errText) &&
        isBalancedScopes(st.block.rawCode)
      ) {
        st.wrapInHiddenNamespace = true;
        mutated = true;
      }
      if (
        book === "tpil4" &&
        !mutated &&
        !st.useVersoFallback &&
        st.block.versoFallback &&
        st.block.versoFallback.trim() !== st.block.rawCode.trim()
      ) {
        st.useVersoFallback = true;
        mutated = true;
      }

      if (book === "fpil") {
        // Wrap concrete bare expressions in #eval (or #check fallback)
        if (needs.wantsCommand && st.wrapMode === "raw" && !st.block.isCommand) {
          st.wrapMode = "eval";
          mutated = true;
        }

        // Resolve missing identifiers
        for (const id of needs.idents) {
          const found = findDeclForIdent(
            declCatalog,
            st.block,
            id,
            st.preludeOrders,
            st.requiredCtors
          );
          if (found) {
            st.preludeOrders.add(found.order);
            mutated = true;
          }
        }

        // Resolve dot-notation methods (e.g. fourAndThree.modifyBoth -> Point.modifyBoth, x.toNat -> Pos.toNat)
        for (const mName of needs.methods) {
          const found = findDeclForMethod(declCatalog, st.block, mName, st.preludeOrders);
          if (found) {
            st.preludeOrders.add(found.order);
            mutated = true;
          }
        }

        // Resolve missing typeclass instances
        for (const inst of needs.instances) {
          const found = findDeclForInstance(
            declCatalog,
            st.block,
            inst.cls,
            inst.typeHint,
            st.preludeOrders
          );
          if (found) {
            st.preludeOrders.add(found.order);
            mutated = true;
          }
        }

        // Add `deriving Repr` if #eval fails solely due to missing Repr on a prelude type
        for (const ty of needs.wantsReprFor) {
          if (!st.extraDerivingRepr.has(ty)) {
            st.extraDerivingRepr.add(ty);
            mutated = true;
          }
        }

        // Fallback: if nothing else resolved and error indicates shadowed Init / custom infix operator
        if (
          !mutated &&
          /(Function expected at|Type mismatch|Application type mismatch|failed to synthesize|expected structure|invalid \{\.\.\.\} notation|unexpected token|Invalid `⟨\.\.\.⟩` notation)/i.test(
            errText
          )
        ) {
          const shadowHits = findSamePageShadowedOrOperatorDecls(
            declCatalog,
            st.block,
            st.preludeOrders
          );
          for (const h of shadowHits) {
            st.preludeOrders.add(h.order);
            mutated = true;
          }
        }

        // Fallback for bare #eval expression whose type is a function / Prop / Type without Repr
        if (
          !mutated &&
          st.wrapMode === "eval" &&
          /Could not synthesize a `ToExpr`, `Repr`, or `ToString`/.test(errText)
        ) {
          st.wrapMode = "check";
          mutated = true;
        }
      }

      if (mutated) {
        st.dirty = true;
        changed++;
      }
    }

    const passedNow = normalStates.filter((s) => s.done).length;
    console.log(
      `  Round ${round}: ${passedNow}/${normalStates.length} compiled (tested=${pending.length}, mutated=${changed}, ${((Date.now() - t0) / 1000).toFixed(1)}s)`
    );
    if (changed === 0) break;
  }

  // Enrich FPIL intentional error demos with prerequisite declarations (so QED64 shows the INTENDED error, not Unknown identifier!)
  if (book === "fpil" && errorStates.length > 0) {
    for (let round = 0; round < 3; round++) {
      const pendingErr = errorStates.filter((s) => s.dirty);
      if (pendingErr.length === 0) break;
      const res = await checkBatch(
        tmpDir,
        pendingErr.map((s) => ({
          key: `${s.block.slug}::${s.block.key}`,
          code: assembleSnippetCode(s, catalogByOrder, false).code
        })),
        "set_option autoImplicit false"
      );
      let changed = 0;
      for (const st of pendingErr) {
        st.dirty = false;
        const uid = `${st.block.slug}::${st.block.key}`;
        const errText = (res.get(uid)?.errs ?? []).join("\n");
        const needs = parseMissingNeeds(errText);
        // Only resolve missing prerequisites — never change error demo into passing if it's supposed to error!
        let mutated = false;
        for (const id of needs.idents) {
          const found = findDeclForIdent(
            declCatalog,
            st.block,
            id,
            st.preludeOrders,
            st.requiredCtors
          );
          // Only pull from earlier in the same page or chapter for error demos
          if (found && found.order < st.block.order && found.chapter === st.block.chapter) {
            st.preludeOrders.add(found.order);
            mutated = true;
          }
        }
        if (mutated) {
          st.dirty = true;
          changed++;
        }
      }
      if (changed === 0) break;
    }
  }

  // STRICT EXIT-CODE-0 FINAL VERIFICATION of all passing normal snippets!
  const passingCandidates = normalStates
    .filter((s) => s.done)
    .map((s) => {
      const assembled = assembleSnippetCode(s, catalogByOrder, true);
      return {
        uid: `${s.block.slug}::${s.block.key}`,
        st: s,
        code: assembled.code,
        hasContext: assembled.hasContext
      };
    });

  const strictPassed = await strictVerifyAll(
    tmpDir,
    passingCandidates.map((c) => ({ key: c.uid, code: c.code }))
  );

  const byPage = new Map<
    string,
    {
      snippets: Record<string, string>;
      meta: Record<string, RunnableSnippetMeta>;
    }
  >();
  for (const p of pages) {
    byPage.set(p.slug, { snippets: {}, meta: {} });
  }

  let verifiedCount = 0;
  let withContextCount = 0;
  let wrappedCount = 0;
  let expectedErrorCount = 0;
  let nonRunnableCount = 0;

  for (const c of passingCandidates) {
    const bucket = byPage.get(c.st.block.slug)!;
    if (strictPassed.has(c.uid)) {
      bucket.snippets[c.st.block.key] = c.code;
      const meta: RunnableSnippetMeta = { status: "verified" };
      if (c.hasContext) {
        meta.hasContext = true;
        withContextCount++;
      }
      if (c.st.wrapMode === "eval" || c.st.wrapMode === "check") {
        meta.wrapped = c.st.wrapMode;
        wrappedCount++;
      }
      bucket.meta[c.st.block.key] = meta;
      verifiedCount++;
    } else {
      bucket.meta[c.st.block.key] = { status: "non-runnable" };
      nonRunnableCount++;
    }
  }

  // Unresolved normal blocks -> non-runnable (no misleading broken button!)
  const unresolvedList: ResolveState[] = [];
  for (const st of normalStates) {
    if (st.done) continue;
    unresolvedList.push(st);
    const bucket = byPage.get(st.block.slug)!;
    bucket.meta[st.block.key] = { status: "non-runnable" };
    nonRunnableCount++;
  }

  // Intentional error demos -> expected-error
  for (const st of errorStates) {
    const bucket = byPage.get(st.block.slug)!;
    const assembled = assembleSnippetCode(st, catalogByOrder, true);
    bucket.snippets[st.block.key] = assembled.code;
    const meta: RunnableSnippetMeta = { status: "expected-error" };
    if (assembled.hasContext) meta.hasContext = true;
    bucket.meta[st.block.key] = meta;
    expectedErrorCount++;
  }

  // Initially schematic / empty blocks -> non-runnable
  for (const b of allBlocks) {
    const uid = `${b.slug}::${b.key}`;
    if (nonRunnableKeys.has(uid)) {
      const bucket = byPage.get(b.slug)!;
      bucket.meta[b.key] = { status: "non-runnable" };
      nonRunnableCount++;
    }
  }

  // Persist updated JSONs cleanly
  const updatedHashes: string[] = [];
  for (const p of pages) {
    const bucket = byPage.get(p.slug)!;
    p.data.runnableSnippets = bucket.snippets;
    p.data.snippetMeta = bucket.meta;
    p.data.contentHash = sha256Hex(
      JSON.stringify({
        mainHtml: p.data.mainHtml,
        runnableSnippets: p.data.runnableSnippets,
        snippetMeta: p.data.snippetMeta,
        sections: p.data.sections
      })
    ).slice(0, 16);
    updatedHashes.push(`${p.data.pagePath}:${p.data.contentHash}`);
    await fs.writeFile(p.filePath, JSON.stringify(p.data), "utf8");
  }

  manifest.treeHash = sha256Hex(updatedHashes.join("\n")).slice(0, 16);
  await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2), "utf8");

  console.log(
    `  [DONE ${book.toUpperCase()}] verified=${verifiedCount} (withContext=${withContextCount}, wrapped=${wrappedCount}), expected-error=${expectedErrorCount}, non-runnable=${nonRunnableCount} (strictly verified exit-0!)`
  );
  if (unresolvedList.length > 0) {
    console.log(`  Unresolved / classified non-runnable (${unresolvedList.length}):`);
    for (const u of unresolvedList.slice(0, 40)) {
      const errOne = stripSyntheticNs(u.lastErr)
        .split("\n")
        .find((l) => LEAN_ERR_LINE_RE.test(l))
        ?.replace(/^.*error(?:\([^)]*\))?:\s*/, "")
        .slice(0, 85);
      console.log(
        `    - ${u.block.slug}#${u.block.idx} (${u.block.key}): ${u.block.rawCode.slice(0, 62).replace(/\n/g, " \\n ")}  ==>  ${errOne ?? "n/a"}`
      );
    }
    if (unresolvedList.length > 40) {
      console.log(`    ... and ${unresolvedList.length - 40} more`);
    }
  }
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const bookFlagIdx = args.indexOf("--book");
  const filterBook =
    bookFlagIdx >= 0 ? (args[bookFlagIdx + 1] as BookId | undefined) : undefined;
  const books: BookId[] = filterBook ? [filterBook] : ["tpil4", "fpil"];

  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "lad-book-snippets-"));
  try {
    for (const book of books) {
      await processBook(book, tmpDir);
    }
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error("Failed to build book snippets:", err);
  process.exit(1);
});
