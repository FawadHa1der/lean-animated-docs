import { execFile, spawn } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import type { ParagraphExplanation } from "../packages/core/src/index.js";
import { ALL_EXPLANATIONS } from "../packages/content/src/index.js";

const execFileAsync = promisify(execFile);

const LEAN_IDENT_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;

// Expanded 73-name fallback used ONLY if dynamic Lean 4 `Init` root loading fails.
const FALLBACK_PRELUDE_IDENTIFIERS: ReadonlySet<string> = new Set([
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
  "GetElem?",
  "Inhabited",
  "Nonempty",
  "Quot",
  "Quotient",
  "Setoid",
  "rfl",
  "funext",
  "propext",
  "congrArg",
  "HAdd",
  "HSub",
  "HMul",
  "HDiv",
  "HMod",
  "HPow",
  "HAppend",
  "StateM",
  "StateT",
  "ReaderM",
  "ReaderT",
  "ExceptT",
  "Id",
  "Hashable",
  "UInt8",
  "UInt16",
  "UInt32",
  "UInt64",
  "USize",
  "BitVec",
  "ByteArray",
  "Repr",
  "Iff",
  "Float",
  "Task"
]);

// Namespace-only `Init` prefixes (not themselves root constants, so `def Function := 1` is valid
// standalone, while `def Function.comp := 1` or `def Classical.em := 1` collides at root level).
const EXTRA_INIT_NAMESPACES: ReadonlySet<string> = new Set([
  "Break",
  "Classical",
  "Continue",
  "DerivingHelpers",
  "EarlyReturn",
  "Function",
  "GE",
  "GT",
  "Lean",
  "Pi",
  "Relation",
  "Runtime",
  "ShareCommon",
  "Std",
  "System",
  "_private",
  "default",
  "hint",
  "imp"
]);

const INIT_PRELUDE_QUERY = `import Lean.CoreM
#eval show Lean.CoreM Unit from do
  let env ← Lean.getEnv
  let modNames := env.header.moduleNames
  let mut initMods : Array Bool := Array.replicate modNames.size false
  for h : i in [:modNames.size] do
    let ms := modNames[i].toString
    if ms == "Init" || ms.startsWith "Init." then
      initMods := initMods.set! i true
  let mut out : Array String := #[]
  for (n, _) in env.constants.map₁ do
    if let .str .anonymous s := n then
      if let some idx := env.getModuleIdxFor? n then
        if initMods[idx.toNat]! then
          out := out.push s
  IO.println ("BEGIN_INIT_ROOTS\\n" ++ "\\n".intercalate out.toList ++ "\\nEND_INIT_ROOTS")
`;

// Matches identifier-continuation code points in Lean 4 (including Unicode subscripts/superscripts
// which are NOT in JS /\p{ID_Continue}/u) so primed identifiers (`x'`, `h₁'`, `a'b'`) are never
// mistaken for Char literals (`'a'`, `'"'`).
const LEAN_ID_REST_END_RE =
  /[\p{L}\p{N}\p{Mn}\p{Mc}_?'!»\u2070-\u209f\u1d2c-\u1d6a]$/u;

const LEAN_CHAR_LIT_RE =
  /^'(?:\\x[0-9a-fA-F]{2}|\\u[0-9a-fA-F]{4}|\\[^\r\n]|[^'\\\r\n])'/u;

// Lean 4 identifier-continuation characters (non-guillemet, non-dot).
const ID_CONT_NO_DOT = String.raw`[\p{L}\p{N}\p{Mn}\p{Mc}_'?!\u2070-\u209f\u1d2c-\u1d6a]`;

// Standalone keyword boundaries for guillemet-interior-masked code:
// - Lookbehind excludes identifier chars, `.` (qualified/field access like `Foo.import`, `s.end`),
//   and `«`, while deliberately allowing `»` (`«Init»import`, `end«A»def`).
// - Lookahead excludes identifier chars and `»`, while deliberately allowing `«` (`import«Std»`, `def«funext»`).
const KW_PRE = String.raw`(?<![\p{L}\p{N}\p{Mn}\p{Mc}_'?!«.\u2070-\u209f\u1d2c-\u1d6a])`;
const KW_POST = String.raw`(?![\p{L}\p{N}\p{Mn}\p{Mc}_'?!»\u2070-\u209f\u1d2c-\u1d6a])`;

const LEAN_DOTTED_NAME_SRC = String.raw`(?:«[^»\n]*»|[\p{L}_]${ID_CONT_NO_DOT}*)(?:\.(?:«[^»\n]*»|[\p{L}_]${ID_CONT_NO_DOT}*))*`;

// Token-level full-document import scanner (handles same-line multi-imports, `module import`,
// `prelude import`, zero-space `import«Std»`, multiline/comment-split imports, and modifiers).
const IMPORT_STMT_RE = new RegExp(
  `${KW_PRE}import${KW_POST}(?:\\s+(?:all|public|meta)${KW_POST})*(?:\\s+|(?=[«]))((?:«[^»\\n]*»|[^\\s;«»]+)(?:\\.(?:«[^»\\n]*»|[^\\s;«»]+))*)`,
  "gu"
);

const INIT_MODULE_TOKEN_RE =
  /^(?:«Init»|Init)(?:\.(?:[A-Za-z_][A-Za-z0-9_']*|[«][^».\s]+[»]))*$/;

// Any standalone `import` token or file-leading `module` / `prelude` header routes to `"solo"`.
const FILE_HEADER_SOLO_RE = new RegExp(
  `(?:^\\s*(?:module|prelude)${KW_POST}|${KW_PRE}import${KW_POST})`,
  "u"
);

// Matches `_root_.` or `«_root_».` anywhere in clean code (even inside nested namespaces).
const ROOT_PREFIX_RE =
  /(?<![\p{L}\p{N}\p{Mn}\p{Mc}_'?!.\u2070-\u209f\u1d2c-\u1d6a])(?:_root_|«_root_»)\./u;

// Strict single-command scope line matchers and mid-line scope keyword detector.
const NS_START_RE = new RegExp(`^namespace${KW_POST}`, "u");
const NS_LINE_RE = new RegExp(`^namespace(?:\\s+|(?=[«]))(${LEAN_DOTTED_NAME_SRC})$`, "u");
const SEC_START_RE = new RegExp(`^(?:(?:noncomputable|public)\\s+)*section${KW_POST}`, "u");
const SEC_LINE_RE = new RegExp(
  `^(?:(?:noncomputable|public)\\s+)*section(?:(?:\\s+|(?=[«]))(${LEAN_DOTTED_NAME_SRC}))?$`,
  "u"
);
const MUTUAL_START_RE = new RegExp(`^mutual${KW_POST}`, "u");
const END_START_RE = new RegExp(`^end${KW_POST}`, "u");
const END_LINE_RE = new RegExp(`^end(?:(?:\\s+|(?=[«]))(${LEAN_DOTTED_NAME_SRC}))?$`, "u");
const SCOPE_KW_TOKEN_RE = new RegExp(
  `${KW_PRE}(?:namespace|section|mutual|end)${KW_POST}`,
  "u"
);

// Any standalone `scoped` token anywhere routes to `"solo"` (catches all modifier-prefixed `scoped`,
// `open scoped`, `@[scoped ...]`, `attribute [scoped ...]`, and multiline `... in scoped`).
const SCOPED_TOKEN_RE = new RegExp(`${KW_PRE}scoped${KW_POST}`, "u");

// Commands/modifiers that are never safe inside a shared batch namespace.
const ALWAYS_SOLO_KW_RE = new RegExp(
  `${KW_PRE}(?:declare_syntax_cat|grind_pattern|unif_hint|binder_predicate|initialize|builtin_initialize|builtin_simproc|builtin_dsimproc|builtin_cbv_simproc|private)${KW_POST}`,
  "u"
);

// Preceding standalone `local` check (e.g. `local instance`, `@[local instance]`, `local notation`).
const PRECEDED_BY_LOCAL_RE = new RegExp(
  `(?:^|[^\\p{L}\\p{N}\\p{Mn}\\p{Mc}_'?!«.\\u2070-\\u209f\\u1d2c-\\u1d6a])local\\s+$`,
  "u"
);

// Any standalone `instance` token not immediately preceded by `local ` routes to `"solo"`.
const INSTANCE_TOKEN_RE = new RegExp(`${KW_PRE}instance${KW_POST}`, "gu");

// Any syntax/macro/elab/notation/fixity/simproc command not immediately preceded by `local ` -> `"solo"`.
const LOCALIZABLE_SYNTAX_KW_RE = new RegExp(
  `${KW_PRE}(?:notation|macro|macro_rules|syntax|elab|elab_rules|simproc|dsimproc|cbv_simproc|infix|infixl|infixr|prefix|postfix)${KW_POST}`,
  "gu"
);

// Bare `set_option` (not `set_option <opt> <val> in ...` on the same line) routes to `"solo"`.
const SET_OPTION_TOKEN_RE = new RegExp(`${KW_PRE}set_option${KW_POST}`, "gu");
const SET_OPTION_IN_TAIL_RE = new RegExp(
  `^[ \\t]+[^\\s]+[ \\t]+(?:true|false|-?\\d+|"[^"\\n]*"|[^\\s]+)[ \\t]+in${KW_POST}`,
  "u"
);

// Truly local-scoped declarations stay safely batched in small `"global"` chunks of 12.
const LOCAL_SCOPED_BUCKET_RE = new RegExp(
  `(?:${KW_PRE}local\\s+(?:instance|infix|infixl|infixr|prefix|postfix|notation|macro|macro_rules|syntax|elab|elab_rules|simproc|dsimproc|cbv_simproc)${KW_POST}|${KW_PRE}attribute\\s*\\[|@\\[)`,
  "u"
);

// Token-level attribute opener (`attribute [...]`, `attribute[...]`, `@[...]`) for balanced-bracket scan.
const ATTR_OPEN_RE = new RegExp(`(?:${KW_PRE}attribute\\s*\\[|@\\[)`, "gu");

// Non-line-anchored Unicode-aware top-level declaration scanner (no modifier enumeration needed;
// supports `?`/`!`, guillemets with or without space, strict-implicit `⦃`, `|`, and universe params).
const TOP_LEVEL_DECL_RE = new RegExp(
  `${KW_PRE}(?:def|abbrev|theorem|lemma|structure|inductive|coinductive|class(?:\\s+inductive)?|axiom|opaque|instance)(?:\\s+|(?=[«]))(${LEAN_DOTTED_NAME_SRC})(?=\\s|$|[:(\\[{⦃|]|\\.\\{)`,
  "gu"
);

interface CheckItem {
  id: string;
  code: string;
  clean: string;
  kind: "step" | "concat";
  personaKey: string;
}

type CheckTask =
  | { kind: "batch"; items: CheckItem[]; tag: string }
  | { kind: "solo"; item: CheckItem; tag: string };

/**
 * Dynamically loads all root-level constants defined in Lean 4's `Init` / `Init.*` modules
 * via a single `lean --stdin` invocation (falls back to `FALLBACK_PRELUDE_IDENTIFIERS` on error).
 */
async function loadInitPreludeNames(): Promise<ReadonlySet<string>> {
  return new Promise<ReadonlySet<string>>((resolve) => {
    let settled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const finish = (result: ReadonlySet<string>, warnMsg?: string) => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      if (warnMsg) {
        console.warn(`WARN: ${warnMsg}; falling back to built-in Prelude root list.`);
      }
      resolve(result);
    };

    let child: ReturnType<typeof spawn>;
    try {
      child = spawn("lean", ["--stdin"], { stdio: ["pipe", "pipe", "pipe"] });
    } catch (err) {
      finish(
        FALLBACK_PRELUDE_IDENTIFIERS,
        `Failed to spawn Lean for dynamic Init root query (${String(err)})`
      );
      return;
    }

    const stdoutChunks: Buffer[] = [];
    const stderrChunks: Buffer[] = [];

    timer = setTimeout(() => {
      try {
        child.kill("SIGKILL");
      } catch {
        // Process already exited
      }
      finish(
        FALLBACK_PRELUDE_IDENTIFIERS,
        "Dynamic Init root query timed out after 20s"
      );
    }, 20000);

    child.stdout?.on("data", (chunk: Buffer) => stdoutChunks.push(chunk));
    child.stderr?.on("data", (chunk: Buffer) => stderrChunks.push(chunk));
    child.stdin?.on("error", () => {});

    child.on("error", (err) => {
      finish(
        FALLBACK_PRELUDE_IDENTIFIERS,
        `Lean process error during Init root query (${err.message})`
      );
    });

    child.on("close", (code) => {
      if (code !== 0) {
        const stderr = Buffer.concat(stderrChunks).toString("utf8").trim();
        finish(
          FALLBACK_PRELUDE_IDENTIFIERS,
          `Dynamic Init root query exited with code ${code}${stderr ? `: ${stderr.slice(0, 200)}` : ""}`
        );
        return;
      }
      const stdout = Buffer.concat(stdoutChunks).toString("utf8");
      const startMarker = "BEGIN_INIT_ROOTS\n";
      const endMarker = "\nEND_INIT_ROOTS";
      const startIdx = stdout.indexOf(startMarker);
      const endIdx =
        startIdx >= 0 ? stdout.indexOf(endMarker, startIdx + startMarker.length) : -1;
      if (startIdx < 0 || endIdx < 0) {
        finish(
          FALLBACK_PRELUDE_IDENTIFIERS,
          "Dynamic Init root query output missing markers"
        );
        return;
      }
      const body = stdout.slice(startIdx + startMarker.length, endIdx);
      const roots = new Set<string>();
      for (const line of body.split("\n")) {
        const name = line.trim();
        if (name) roots.add(name);
      }
      if (roots.size < 500) {
        finish(
          FALLBACK_PRELUDE_IDENTIFIERS,
          `Dynamic Init root query returned only ${roots.size} roots (expected >= 500)`
        );
        return;
      }
      finish(roots);
    });

    child.stdin?.end(INIT_PRELUDE_QUERY, "utf8");
  });
}

function isLeanIdRestBefore(code: string, idx: number): boolean {
  if (idx <= 0) return false;
  const prev = code.slice(Math.max(0, idx - 2), idx);
  return LEAN_ID_REST_END_RE.test(prev);
}

/**
 * Strips Lean nested block comments (`/- ... -/`), line comments (`-- ...`), and blanks the
 * interior of string, raw string (`r#"..."#`), interpolated string (`s!"..."`), and `Char`
 * literals while preserving newlines and guillemet identifiers (`«...»`), so static checks
 * never false-trigger on string/comment content or primed identifiers (`x'`, `h₁'`).
 */
function stripLeanComments(rawCode: string): string {
  const code = rawCode.replace(/\r\n?/g, "\n");
  let out = "";
  let i = 0;
  let blockDepth = 0;
  let rawHashes = -1;
  let inString = false;
  let inInterpString = false;
  const interpBraceStack: number[] = [];

  while (i < code.length) {
    const ch = code[i]!;
    const next = code[i + 1];

    // 1. Nested block comment `/- ... -/`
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

    // 2. Raw string literal `r"..."`, `r#"..."#`, etc. (no backslash escaping)
    if (rawHashes >= 0) {
      if (ch === '"') {
        let matched = true;
        for (let k = 1; k <= rawHashes; k++) {
          if (code[i + k] !== "#") {
            matched = false;
            break;
          }
        }
        if (matched) {
          out += '"' + "#".repeat(rawHashes);
          i += 1 + rawHashes;
          rawHashes = -1;
          continue;
        }
      }
      out += ch === "\n" ? "\n" : " ";
      i += 1;
      continue;
    }

    // 3. Standard string literal `"..."`
    if (inString) {
      if (ch === "\\" && next !== undefined) {
        out += next === "\n" ? " \n" : "  ";
        i += 2;
        continue;
      }
      if (ch === '"') {
        inString = false;
        out += '"';
        i += 1;
        continue;
      }
      out += ch === "\n" ? "\n" : " ";
      i += 1;
      continue;
    }

    // 4. Interpolated string segment (`s!"..."`, `f!"..."`, `m!"..."`)
    if (inInterpString) {
      if (ch === "\\" && next !== undefined) {
        out += next === "\n" ? " \n" : "  ";
        i += 2;
        continue;
      }
      if (ch === "{") {
        interpBraceStack.push(0);
        inInterpString = false;
        out += "{";
        i += 1;
        continue;
      }
      if (ch === '"') {
        inInterpString = false;
        out += '"';
        i += 1;
        continue;
      }
      out += ch === "\n" ? "\n" : " ";
      i += 1;
      continue;
    }

    // 5. Normal code mode
    // Guillemet identifier `«...»`: preserve verbatim without triggering string/comment lexing
    if (ch === "«") {
      out += ch;
      i += 1;
      while (i < code.length && code[i] !== "»" && code[i] !== "\n") {
        out += code[i]!;
        i += 1;
      }
      if (i < code.length && code[i] === "»") {
        out += "»";
        i += 1;
      }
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

    if (interpBraceStack.length > 0) {
      if (ch === "{") {
        interpBraceStack[interpBraceStack.length - 1]! += 1;
        out += "{";
        i += 1;
        continue;
      }
      if (ch === "}") {
        const top = interpBraceStack[interpBraceStack.length - 1]!;
        if (top === 0) {
          interpBraceStack.pop();
          inInterpString = true;
        } else {
          interpBraceStack[interpBraceStack.length - 1] = top - 1;
        }
        out += "}";
        i += 1;
        continue;
      }
    }

    // Interpolated string opener (`s!"`, `f!"`, `m!"`, etc.)
    if (ch === "!" && next === '"' && isLeanIdRestBefore(code, i)) {
      inInterpString = true;
      out += '!"';
      i += 2;
      continue;
    }

    // Raw string opener (`r"`, `r#"`, `r##"`, ...)
    if (ch === "r" && !isLeanIdRestBefore(code, i)) {
      let hashes = 0;
      while (code[i + 1 + hashes] === "#") {
        hashes += 1;
      }
      if (code[i + 1 + hashes] === '"') {
        rawHashes = hashes;
        out += code.slice(i, i + 2 + hashes);
        i += 2 + hashes;
        continue;
      }
    }

    // Char literal (`'a'`, `'"'`, `'\''`, `'\x22'`, `'\u0022'`, `'🚀'`) — guarded against primes
    if (ch === "'" && !isLeanIdRestBefore(code, i)) {
      const m = code.slice(i, i + 12).match(LEAN_CHAR_LIT_RE);
      if (m) {
        out += " ".repeat(m[0].length);
        i += m[0].length;
        continue;
      }
    }

    if (ch === '"') {
      inString = true;
      out += '"';
      i += 1;
      continue;
    }

    out += ch;
    i += 1;
  }

  return out;
}

/**
 * Replaces characters strictly inside `«...»` guillemet identifiers with `_` (preserving
 * exact string length and character indices) so token-level keyword scanners never false-match
 * words inside guillemets (e.g. `«a import Std»`), while keeping `«` and `»` as token delimiters.
 */
function maskGuillemetInteriors(cleanCode: string): string {
  if (!cleanCode.includes("«")) return cleanCode;
  let out = "";
  let inGuil = false;
  for (let i = 0; i < cleanCode.length; i++) {
    const ch = cleanCode[i]!;
    if (!inGuil) {
      if (ch === "«") inGuil = true;
      out += ch;
    } else if (ch === "»" || ch === "\n") {
      inGuil = false;
      out += ch;
    } else {
      out += "_";
    }
  }
  return out;
}

function extractBalancedBracketBody(
  code: string,
  openBracketIdx: number
): { body: string; closeIdx: number } | null {
  let depth = 0;
  for (let i = openBracketIdx; i < code.length; i++) {
    const ch = code[i]!;
    if (ch === "[") {
      depth += 1;
    } else if (ch === "]") {
      depth -= 1;
      if (depth === 0) {
        return { body: code.slice(openBracketIdx + 1, i), closeIdx: i };
      }
    }
  }
  return null;
}

function splitAttributeEntries(body: string): string[] {
  const entries: string[] = [];
  let start = 0;
  let paren = 0;
  let bracket = 0;
  let brace = 0;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i]!;
    if (ch === "(") paren += 1;
    else if (ch === ")" && paren > 0) paren -= 1;
    else if (ch === "[") bracket += 1;
    else if (ch === "]" && bracket > 0) bracket -= 1;
    else if (ch === "{") brace += 1;
    else if (ch === "}" && brace > 0) brace -= 1;
    else if (ch === "," && paren === 0 && bracket === 0 && brace === 0) {
      entries.push(body.slice(start, i).trim());
      start = i + 1;
    }
  }
  entries.push(body.slice(start).trim());
  return entries.filter((e) => e.length > 0);
}

/**
 * Returns true if any `attribute [...]` or `@[...]` in `masked` is unclosed, empty, or
 * contains any comma-separated entry not explicitly scoped with `local`.
 */
function hasGlobalOrScopedAttribute(masked: string): boolean {
  for (const m of masked.matchAll(ATTR_OPEN_RE)) {
    const openIdx = (m.index ?? 0) + m[0].length - 1;
    const extracted = extractBalancedBracketBody(masked, openIdx);
    if (!extracted) return true;
    const entries = splitAttributeEntries(extracted.body);
    if (entries.length === 0) return true;
    for (const entry of entries) {
      if (!/^local\s+\S/.test(entry)) {
        return true;
      }
    }
  }
  return false;
}

function hasNonLocalInstance(masked: string): boolean {
  for (const m of masked.matchAll(INSTANCE_TOKEN_RE)) {
    const prefix = masked.slice(0, m.index ?? 0);
    if (!PRECEDED_BY_LOCAL_RE.test(prefix)) {
      return true;
    }
  }
  return false;
}

function hasNonLocalSyntaxCommand(masked: string): boolean {
  for (const m of masked.matchAll(LOCALIZABLE_SYNTAX_KW_RE)) {
    const prefix = masked.slice(0, m.index ?? 0);
    if (!PRECEDED_BY_LOCAL_RE.test(prefix)) {
      return true;
    }
  }
  return false;
}

function hasBareSetOption(masked: string): boolean {
  for (const m of masked.matchAll(SET_OPTION_TOKEN_RE)) {
    const tailStart = (m.index ?? 0) + m[0].length;
    const nlIdx = masked.indexOf("\n", tailStart);
    const lineRest = nlIdx >= 0 ? masked.slice(tailStart, nlIdx) : masked.slice(tailStart);
    if (!SET_OPTION_IN_TAIL_RE.test(lineRest)) {
      return true;
    }
  }
  return false;
}

interface ScopeFrame {
  kind: "namespace" | "section" | "mutual";
  name: string | null;
}

/**
 * Splits a dotted Lean identifier into unquoted name segments while respecting dots inside `«...»`.
 */
function splitLeanName(raw: string): string[] {
  const parts: string[] = [];
  let cur = "";
  let inGuil = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i]!;
    if (ch === "«") {
      inGuil = true;
    } else if (ch === "»") {
      inGuil = false;
    } else if (ch === "." && !inGuil) {
      parts.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  parts.push(cur);
  return parts;
}

/**
 * Stack-tracks `namespace`, `(?:noncomputable|public)? section`, `mutual`, and `end`.
 * - Only `namespace` frames alter `nsDepth`, matching Lean 4's rule that declarations inside
 *   `section` / `noncomputable section` / `mutual` still reside in the enclosing namespace.
 * - Tracks top-level namespace roots opened at `nsDepth === 0` so reopening `Init` namespaces
 *   (`namespace Nat`, `namespace Classical`, `namespace List`, ...) routes to `"solo"`.
 * - Flags any trailing tokens on a scope line or mid-line scope keyword (`hasInlineScopeCommand`)
 *   so same-line scope+command constructs (`section S def funext := 1`, `end T def funext := 1`,
 *   `def x := 1 end A`, etc.) can never silently slip past top-level checks.
 */
function analyzeScopes(
  cleanCode: string,
  maskedCode: string
): {
  balanced: boolean;
  hasInlineScopeCommand: boolean;
  topLevelNamespaces: string[];
  topLevelCode: string;
  topLevelMasked: string;
} {
  const stack: ScopeFrame[] = [];
  let nsDepth = 0;
  let balanced = true;
  let hasInlineScopeCommand = false;
  const topLevelNamespaces: string[] = [];
  const topLevelLines: string[] = [];
  const topLevelMaskedLines: string[] = [];

  const rawLines = cleanCode.split("\n");
  const maskedLines = maskedCode.split("\n");

  for (let idx = 0; idx < rawLines.length; idx++) {
    const rawLine = rawLines[idx]!;
    const maskedLine = maskedLines[idx]!;
    const t = rawLine.trim();
    const mt = maskedLine.trim();

    if (NS_START_RE.test(mt)) {
      const nsMatch = t.match(NS_LINE_RE);
      if (!nsMatch) {
        hasInlineScopeCommand = true;
      } else {
        const parts = splitLeanName(nsMatch[1]!);
        if (nsDepth === 0 && parts[0]) {
          topLevelNamespaces.push(parts[0]);
        }
        for (const part of parts) {
          stack.push({ kind: "namespace", name: part });
          nsDepth += 1;
        }
      }
      topLevelLines.push("");
      topLevelMaskedLines.push("");
      continue;
    }

    if (SEC_START_RE.test(mt)) {
      const secMatch = t.match(SEC_LINE_RE);
      if (!secMatch) {
        hasInlineScopeCommand = true;
      } else if (secMatch[1]) {
        const parts = splitLeanName(secMatch[1]);
        for (const part of parts) {
          stack.push({ kind: "section", name: part });
        }
      } else {
        stack.push({ kind: "section", name: null });
      }
      topLevelLines.push("");
      topLevelMaskedLines.push("");
      continue;
    }

    if (MUTUAL_START_RE.test(mt)) {
      if (t !== "mutual") {
        hasInlineScopeCommand = true;
      } else {
        stack.push({ kind: "mutual", name: null });
      }
      topLevelLines.push("");
      topLevelMaskedLines.push("");
      continue;
    }

    if (END_START_RE.test(mt)) {
      const endMatch = t.match(END_LINE_RE);
      if (!endMatch) {
        hasInlineScopeCommand = true;
      } else if (endMatch[1]) {
        const parts = splitLeanName(endMatch[1]);
        for (let k = parts.length - 1; k >= 0; k--) {
          const frame = stack.pop();
          if (!frame) {
            balanced = false;
            break;
          }
          if (frame.kind === "namespace") nsDepth -= 1;
          if (frame.name !== parts[k]) {
            balanced = false;
          }
        }
      } else {
        const frame = stack.pop();
        if (!frame) {
          balanced = false;
        } else if (frame.kind === "namespace") {
          nsDepth -= 1;
        }
      }
      topLevelLines.push("");
      topLevelMaskedLines.push("");
      continue;
    }

    if (SCOPE_KW_TOKEN_RE.test(mt)) {
      hasInlineScopeCommand = true;
    }

    if (nsDepth === 0) {
      topLevelLines.push(rawLine);
      topLevelMaskedLines.push(maskedLine);
    }
  }

  if (stack.length !== 0) {
    balanced = false;
  }

  return {
    balanced,
    hasInlineScopeCommand,
    topLevelNamespaces,
    topLevelCode: topLevelLines.join("\n"),
    topLevelMasked: topLevelMaskedLines.join("\n")
  };
}

/**
 * Returns the first imported module outside `Init` / `Init.*`, or null if all imports are Init-only.
 */
function hasExternalImport(cleanCode: string): string | null {
  const masked = maskGuillemetInteriors(cleanCode);
  for (const m of masked.matchAll(IMPORT_STMT_RE)) {
    const maskedMod = m[1]!;
    const modStart = (m.index ?? 0) + m[0].length - maskedMod.length;
    const mod = cleanCode.slice(modStart, modStart + maskedMod.length);
    if (!INIT_MODULE_TOKEN_RE.test(mod)) {
      return mod;
    }
  }
  return null;
}

/**
 * Detects top-level declarations outside snippet-local namespaces (including inside `section` /
 * `noncomputable section` / `mutual`) that shadow any Lean 4 `Init` root constant or extend an
 * `Init` root namespace (e.g. `def Eq.refl`, `def Classical.em`, `def Function.comp`), so they
 * are verified standalone without an outer batch namespace hiding collisions.
 */
function hasTopLevelPreludeShadow(
  topLevelCode: string,
  topLevelMasked: string,
  preludeRoots: ReadonlySet<string>
): boolean {
  for (const m of topLevelMasked.matchAll(TOP_LEVEL_DECL_RE)) {
    const maskedName = m[1]!;
    const nameStart = (m.index ?? 0) + m[0].length - maskedName.length;
    const rawName = topLevelCode.slice(nameStart, nameStart + maskedName.length);
    const parts = splitLeanName(rawName);
    const root = parts[0]!;
    if (root === "_root_") return true;
    if (parts.length === 1) {
      if (preludeRoots.has(root)) return true;
    } else {
      if (preludeRoots.has(root) || EXTRA_INIT_NAMESPACES.has(root)) return true;
    }
  }
  return false;
}

function classifyBucketFromClean(
  clean: string,
  preludeRoots: ReadonlySet<string>
): "solo" | "global" | "clean" {
  const masked = maskGuillemetInteriors(clean);
  const scopes = analyzeScopes(clean, masked);
  const reopensInitNs = scopes.topLevelNamespaces.some(
    (root) => preludeRoots.has(root) || EXTRA_INIT_NAMESPACES.has(root)
  );

  if (
    !scopes.balanced ||
    scopes.hasInlineScopeCommand ||
    reopensInitNs ||
    FILE_HEADER_SOLO_RE.test(masked) ||
    ROOT_PREFIX_RE.test(clean) ||
    hasTopLevelPreludeShadow(scopes.topLevelCode, scopes.topLevelMasked, preludeRoots) ||
    SCOPED_TOKEN_RE.test(masked) ||
    ALWAYS_SOLO_KW_RE.test(masked) ||
    hasNonLocalInstance(masked) ||
    hasNonLocalSyntaxCommand(masked) ||
    hasBareSetOption(masked) ||
    hasGlobalOrScopedAttribute(masked)
  ) {
    return "solo";
  }

  if (LOCAL_SCOPED_BUCKET_RE.test(masked)) {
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
  const concatItems: CheckItem[] = [];

  for (const exp of targetConcepts) {
    for (const [persona, asset] of Object.entries(exp.variants)) {
      if (!asset || asset.kind !== "scene") continue;

      const personaKey = `${exp.id}/${persona}`;
      const uniqueChecks: string[] = [];
      let personaHasPreflightFailure = false;

      for (const step of asset.steps) {
        if (!LEAN_IDENT_RE.test(step.id)) {
          preflightFailures.push(
            `${personaKey}/${step.id}: step.id is not a valid Lean identifier (must match /^[A-Za-z_][A-Za-z0-9_]*$/)`
          );
          personaHasPreflightFailure = true;
        }

        const raw = (step.leanCheck ?? "").trim();
        if (!raw) continue;

        const clean = stripLeanComments(raw);
        const badImp = hasExternalImport(clean);
        if (badImp) {
          preflightFailures.push(
            `${personaKey}/${step.id}: imports '${badImp}' which is outside Lean 4 Core (Init-only)`
          );
          personaHasPreflightFailure = true;
          continue;
        }

        stepItems.push({
          id: `${personaKey}/${step.id}`,
          code: raw,
          clean,
          kind: "step",
          personaKey
        });

        if (!uniqueChecks.includes(raw)) {
          uniqueChecks.push(raw);
        }
      }

      // Exact mirror of apps/web/src/ReaderView.tsx buildConceptLeanSnippet():
      // compile concatenated unique step checks whenever >= 2 distinct checks exist.
      if (!personaHasPreflightFailure && uniqueChecks.length >= 2) {
        const joined = uniqueChecks.join("\n\n");
        concatItems.push({
          id: `${personaKey} [concatenated]`,
          code: joined,
          clean: stripLeanComments(joined),
          kind: "concat",
          personaKey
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

  const preludeRoots = await loadInitPreludeNames();

  const cleanSteps: CheckItem[] = [];
  const globalSteps: CheckItem[] = [];
  const cleanConcats: CheckItem[] = [];
  const globalConcats: CheckItem[] = [];
  const soloItems: CheckItem[] = [];
  const soloPersonas = new Set<string>();

  for (const item of stepItems) {
    const bucket = classifyBucketFromClean(item.clean, preludeRoots);
    if (bucket === "solo") {
      soloItems.push(item);
      soloPersonas.add(item.personaKey);
    } else if (bucket === "global") {
      globalSteps.push(item);
    } else {
      cleanSteps.push(item);
    }
  }

  for (const item of concatItems) {
    const bucket = soloPersonas.has(item.personaKey)
      ? "solo"
      : classifyBucketFromClean(item.clean, preludeRoots);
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

  const tasks: CheckTask[] = [
    ...allBatches.map((b): CheckTask => ({ kind: "batch", items: b.items, tag: b.tag })),
    ...soloItems.map((item, idx): CheckTask => ({ kind: "solo", item, tag: `S${idx}` }))
  ];

  try {
    await runPool(tasks, concurrency, async (task) => {
      if (task.kind === "batch") {
        await verifyBinary(task.items, task.tag);
      } else {
        await verifySolo(task.item, task.tag);
      }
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
