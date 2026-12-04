import { execFile, spawn } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import type { ParagraphExplanation } from "../packages/core/src/index.js";
import { ALL_EXPLANATIONS } from "../packages/content/src/index.js";

const execFileAsync = promisify(execFile);

const LEAN_IDENT_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;
const SMALL_RUN_THRESHOLD = 80;
const NATIVE_CHUNK_SIZE = 250;
const FALLBACK_CHUNK_SIZE = 400;
const STARTUP_GRACE_MS = 60_000;
const STALL_TIMEOUT_MS = 45_000;
const WATCHDOG_POLL_MS = 1_000;
const SOLO_TIMEOUT_MS = 45_000;
const MAX_STDERR_BYTES = 64 * 1024;

type WorkerStatus = "ok" | "error" | "external_import" | "needs_solo";
type RunnerMode = "native" | "lean --run";

interface RawCheckItem {
  id: string;
  rawCode: string;
}

interface CheckItem {
  idx: number;
  id: string;
  code: string;
}

interface ResultItem {
  idx: number;
  id: string;
  status: WorkerStatus;
  errors: string[];
}

interface WorkerRunOutcome {
  exitCode: number | null;
  signal: NodeJS.Signals | null;
  timedOut: boolean;
  timeoutReason: string;
  spawnError: string | null;
  stderr: string;
}

/**
 * Embedded Lean 4.36.0 Immutable-Init-Environment Elaborator Driver.
 *
 * Written into `tmpDir/driver.lean` at runtime (and optionally compiled to an
 * ephemeral `-O0 -lleanshared` binary inside `tmpDir` for larger runs).
 *
 * Architectural guarantees:
 * 1. Narrow import (`Lean.Elab.Frontend` only); batch mode elaborates snippets
 *    against an isolated, immutable `Init`-only `Environment` (`loadExts := true`).
 * 2. Real Lean 4.36 AST header parsing (`Parser.parseHeader` + `HeaderSyntax.imports`)
 *    enforces `Init`-only imports with zero JS regexes.
 * 3. Every snippet elaborates at real top level (no wrapper namespaces) with a
 *    unique portable `mainModule` and fresh `Command.State`, guaranteeing zero
 *    cross-snippet state leakage and zero `#exit` batch truncation.
 * 4. Explicit-header `Init`-only snippets (`module` / `prelude` / `import Init.*`)
 *    execute in a dedicated single-item `--solo` mode (without pre-loading
 *    `baseEnv`) via `Elab.processHeader` + `IO.processCommands`, writing their
 *    NDJSON completion record only after elaboration returns.
 * 5. Flushes `{"ready":true}` followed by one NDJSON line per item to `outPath`
 *    (never stdout) so crashes, early `IO.Process.exit`, and hangs are cleanly
 *    isolated with zero silent drops in both batch and `--solo` modes.
 */
const DRIVER_LEAN_SOURCE = `import Lean.Elab.Frontend

open Lean Elab

structure InputItem where
  idx : Nat
  id : String
  code : String
  deriving FromJson, Inhabited

structure ResultItem where
  idx : Nat
  id : String
  status : String
  errors : Array String := #[]
  deriving ToJson

private def isAsciiIdentChar (c : Char) : Bool :=
  ('a' ≤ c && c ≤ 'z') || ('A' ≤ c && c ≤ 'Z') || ('0' ≤ c && c ≤ '9') || c == '_'

private def isSafeModuleSegment (s : String) : Bool :=
  !s.isEmpty && s.all isAsciiIdentChar

private def hasOnlySafeSegments : Name → Bool
  | .anonymous => true
  | .str p s => isSafeModuleSegment s && hasOnlySafeSegments p
  | .num _ _ => false

private def isAllowedInitImport (mod : Name) : Bool :=
  (mod == \`Init || mod.getRoot == \`Init) && hasOnlySafeSegments mod

private def collectErrors (id : String) (msgs : MessageLog) : IO (Array String) := do
  let mut errs : Array String := #[]
  for m in msgs.unreported.toList ++ msgs.reported.toList do
    if m.severity == .error then
      let s := (← m.toString (includeEndPos := false)).trimAscii.copy
      let entry := if s.isEmpty then s!"{id}:1:0: error: elaboration failed" else s
      if !errs.contains entry then
        errs := errs.push entry
  if errs.isEmpty && msgs.hasErrors then
    errs := errs.push s!"{id}:1:0: error: Lean elaboration reported an error without diagnostic text"
  return errs

private def checkOne (baseEnv : Environment) (opts : Options) (workerTag : String) (item : InputItem) :
    IO ResultItem := do
  try
    let inputCtx := Parser.mkInputContext item.code item.id
    let (header, parserState, headerMsgs) ← Parser.parseHeader inputCtx
    if headerMsgs.hasErrors then
      return {
        idx := item.idx
        id := item.id
        status := "error"
        errors := ← collectErrors item.id headerMsgs
      }
    let isMod := HeaderSyntax.isModule header
    let hasPrelude :=
      match header with
      | \`(Parser.Module.header| $[module]? $[prelude%$preTk]? $_*) => preTk.isSome
      | _ => false
    let explicitImps := HeaderSyntax.imports header (includeInit := false)
    let bad := explicitImps.filter (fun imp => !isAllowedInitImport imp.module) |>.map (·.module.toString)
    if !bad.isEmpty then
      return {
        idx := item.idx
        id := item.id
        status := "external_import"
        errors := bad.map (fun m => s!"{item.id}:1:0: error: imports '{m}' which is outside Lean 4 Core (Init-only)")
      }
    if isMod || hasPrelude || !explicitImps.isEmpty then
      return { idx := item.idx, id := item.id, status := "needs_solo", errors := #[] }
    let modName := Name.mkSimple s!"_lad_{workerTag}_{item.idx}"
    let env := baseEnv.setMainModule modName
    let cmdState := Command.mkState env {} opts
    let st ← IO.processCommands inputCtx parserState cmdState
    let combinedMsgs := headerMsgs ++ st.commandState.messages
    let errs ← collectErrors item.id combinedMsgs
    if combinedMsgs.hasErrors || !errs.isEmpty then
      return { idx := item.idx, id := item.id, status := "error", errors := errs }
    else
      return { idx := item.idx, id := item.id, status := "ok", errors := #[] }
  catch e =>
    return {
      idx := item.idx
      id := item.id
      status := "error"
      errors := #[s!"{item.id}:1:0: error: internal elaborator error: {e}"]
    }

private unsafe def checkSolo (opts : Options) (workerTag : String) (item : InputItem) :
    IO ResultItem := do
  try
    let inputCtx := Parser.mkInputContext item.code item.id
    let (header, parserState, headerMsgs) ← Parser.parseHeader inputCtx
    if headerMsgs.hasErrors then
      return {
        idx := item.idx
        id := item.id
        status := "error"
        errors := ← collectErrors item.id headerMsgs
      }
    let explicitImps := HeaderSyntax.imports header (includeInit := false)
    let bad := explicitImps.filter (fun imp => !isAllowedInitImport imp.module) |>.map (·.module.toString)
    if !bad.isEmpty then
      return {
        idx := item.idx
        id := item.id
        status := "external_import"
        errors := bad.map (fun m => s!"{item.id}:1:0: error: imports '{m}' which is outside Lean 4 Core (Init-only)")
      }
    let modName := Name.mkSimple s!"_lad_{workerTag}_{item.idx}"
    Lean.enableInitializersExecution
    let (env, headerMsgs2) ← Elab.processHeader header opts headerMsgs inputCtx
      (trustLevel := 1024) (leakEnv := true) (mainModule := modName)
    if headerMsgs2.hasErrors then
      return {
        idx := item.idx
        id := item.id
        status := "error"
        errors := ← collectErrors item.id headerMsgs2
      }
    let env := env.setMainModule modName
    let cmdState := Command.mkState env {} opts
    let st ← IO.processCommands inputCtx parserState cmdState
    let combinedMsgs := headerMsgs2 ++ st.commandState.messages
    let errs ← collectErrors item.id combinedMsgs
    if combinedMsgs.hasErrors || !errs.isEmpty then
      return { idx := item.idx, id := item.id, status := "error", errors := errs }
    else
      return { idx := item.idx, id := item.id, status := "ok", errors := #[] }
  catch e =>
    return {
      idx := item.idx
      id := item.id
      status := "error"
      errors := #[s!"{item.id}:1:0: error: internal elaborator error: {e}"]
    }

private def parseInputItems (inPath : String) : IO (Array InputItem) := do
  let raw ← IO.FS.readFile inPath
  match Json.parse raw >>= fromJson? with
  | .ok xs => pure xs
  | .error err => throw <| IO.userError s!"Failed to parse input JSON: {err}"

unsafe def main (args : List String) : IO Unit := do
  let opts := Elab.async.set (Lean.internal.cmdlineSnapshots.set {} true) true
  match args with
  | ["--solo", inPath, outPath, workerTag] =>
    let items ← parseInputItems inPath
    let #[item] := items
      | throw <| IO.userError s!"Solo mode requires exactly 1 input item, got {items.size}"
    let sp ← searchPathRef.get
    if sp.isEmpty then
      Lean.initSearchPath (← Lean.findSysroot)
    let outHandle ← IO.FS.Handle.mk outPath .write
    outHandle.putStrLn "{\\"ready\\":true}"
    outHandle.flush
    let res ← checkSolo opts workerTag item
    outHandle.putStrLn (toJson res).compress
    outHandle.flush
  | [inPath, outPath, workerTag] =>
    let items ← parseInputItems inPath
    let sp ← searchPathRef.get
    if sp.isEmpty then
      Lean.initSearchPath (← Lean.findSysroot)
    Lean.enableInitializersExecution
    let baseEnv ← Lean.importModules (leakEnv := true) (loadExts := true)
      #[{ module := \`Init }, { module := \`Init, isMeta := true }] {} (trustLevel := 1024)
    let outHandle ← IO.FS.Handle.mk outPath .write
    outHandle.putStrLn "{\\"ready\\":true}"
    outHandle.flush
    for item in items do
      let res ← checkOne baseEnv opts workerTag item
      outHandle.putStrLn (toJson res).compress
      outHandle.flush
  | _ =>
    throw <| IO.userError "Usage: driver [--solo] <input.json> <output.jsonl> <workerTag>"
`;

async function runPool<T, R>(
  items: T[],
  concurrency: number,
  fn: (item: T, idx: number) => Promise<R>
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  const workerCount = Math.min(Math.max(1, concurrency), Math.max(1, items.length));
  await Promise.all(
    Array.from({ length: workerCount }, async () => {
      while (next < items.length) {
        const i = next++;
        results[i] = await fn(items[i]!, i);
      }
    })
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

function isReadyLine(line: string): boolean {
  try {
    const obj = JSON.parse(line) as unknown;
    return (
      typeof obj === "object" &&
      obj !== null &&
      (obj as { ready?: unknown }).ready === true
    );
  } catch {
    return false;
  }
}

function formatStderrExcerpt(stderr: string): string {
  const lines = stderr
    .split(/\r?\n/)
    .map((l) => l.trimEnd())
    .filter((l) => l.trim().length > 0)
    .slice(0, 6);
  if (lines.length === 0) return "";
  return `\n    stderr: ${lines.join("\n    ")}`;
}

function isValidResultItem(value: unknown): value is ResultItem {
  if (typeof value !== "object" || value === null) return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.idx === "number" &&
    Number.isInteger(obj.idx) &&
    obj.idx >= 0 &&
    typeof obj.id === "string" &&
    (obj.status === "ok" ||
      obj.status === "error" ||
      obj.status === "external_import" ||
      obj.status === "needs_solo") &&
    Array.isArray(obj.errors) &&
    obj.errors.every((e) => typeof e === "string")
  );
}

async function tryCompileNativeDriver(
  tmpDir: string,
  driverPath: string
): Promise<string | null> {
  if (process.platform !== "linux" && process.platform !== "darwin") {
    return null;
  }
  try {
    const { stdout: libdirOut } = await execFileAsync("lean", ["--print-libdir"], {
      timeout: 15_000,
      maxBuffer: 1024 * 1024
    });
    const libdir = libdirOut.trim();
    if (!libdir) return null;

    const driverCPath = path.join(tmpDir, "driver.c");
    const driverBinPath = path.join(tmpDir, "driver");

    await execFileAsync("lean", [`-R${tmpDir}`, "-c", driverCPath, driverPath], {
      timeout: 45_000,
      maxBuffer: 10 * 1024 * 1024
    });
    await execFileAsync(
      "leanc",
      [
        "-O0",
        "-o",
        driverBinPath,
        driverCPath,
        `-L${libdir}`,
        `-Wl,-rpath,${libdir}`,
        "-lleanshared"
      ],
      {
        timeout: 45_000,
        maxBuffer: 10 * 1024 * 1024
      }
    );
    return driverBinPath;
  } catch {
    console.log("Note: Native Lean driver compile unavailable; falling back to `lean --run`.");
    return null;
  }
}

function spawnWorkerProcess(
  command: string,
  args: string[],
  outFile: string,
  itemCount: number,
  stallTimeoutMs: number = STALL_TIMEOUT_MS
): Promise<WorkerRunOutcome> {
  return new Promise((resolve) => {
    const child = spawn(command, args, {
      stdio: ["ignore", "pipe", "pipe"]
    });

    // Drain stdout so unexpected raw C/IO prints can never fill the pipe buffer.
    child.stdout.resume();

    let stderr = "";
    let stderrBytes = 0;
    child.stderr.on("data", (chunk: Buffer) => {
      if (stderrBytes >= MAX_STDERR_BYTES) return;
      const remainingBytes = MAX_STDERR_BYTES - stderrBytes;
      const slice = chunk.length > remainingBytes ? chunk.subarray(0, remainingBytes) : chunk;
      stderr += slice.toString("utf8");
      stderrBytes += slice.length;
    });

    const startedAt = Date.now();
    let lastSize = 0;
    let lastProgressAt = startedAt;
    let hasReceivedBytes = false;
    let timedOut = false;
    let timeoutReason = "";
    let settled = false;
    let polling = false;

    const hardCeilingMs = Math.max(120_000, itemCount * 1_000);

    const killForTimeout = (reason: string): void => {
      if (settled || timedOut) return;
      timedOut = true;
      timeoutReason = reason;
      try {
        child.kill("SIGKILL");
      } catch {
        // Process already exited.
      }
    };

    const hardTimer = setTimeout(() => {
      killForTimeout(`hard chunk ceiling (${Math.round(hardCeilingMs / 1000)}s) exceeded`);
    }, hardCeilingMs);

    const pollTimer = setInterval(() => {
      if (settled || timedOut || polling) return;
      polling = true;
      void fs
        .stat(outFile)
        .then((stat) => {
          if (settled || timedOut) return;
          if (stat.size > lastSize) {
            lastSize = stat.size;
            lastProgressAt = Date.now();
            hasReceivedBytes = true;
          } else {
            const now = Date.now();
            if (!hasReceivedBytes && now - startedAt >= STARTUP_GRACE_MS) {
              killForTimeout("startup grace (60s) exceeded before readiness");
            } else if (hasReceivedBytes && now - lastProgressAt >= stallTimeoutMs) {
              killForTimeout(`${Math.round(stallTimeoutMs / 1000)}s no-progress stall`);
            }
          }
        })
        .catch(() => {
          if (settled || timedOut) return;
          if (!hasReceivedBytes && Date.now() - startedAt >= STARTUP_GRACE_MS) {
            killForTimeout("startup grace (60s) exceeded before readiness");
          }
        })
        .finally(() => {
          polling = false;
        });
    }, WATCHDOG_POLL_MS);

    const finish = (outcome: WorkerRunOutcome): void => {
      if (settled) return;
      settled = true;
      clearInterval(pollTimer);
      clearTimeout(hardTimer);
      resolve(outcome);
    };

    child.on("error", (err) => {
      finish({
        exitCode: null,
        signal: null,
        timedOut,
        timeoutReason,
        spawnError: err.message,
        stderr
      });
    });

    child.on("close", (exitCode, signal) => {
      finish({
        exitCode,
        signal,
        timedOut,
        timeoutReason,
        spawnError: null,
        stderr
      });
    });
  });
}

async function checkLeanSnippets(): Promise<void> {
  const t0 = Date.now();
  const onlyPrefixes = parseOnlyPrefixes();

  // Pre-flight 1: reject duplicate concept IDs across the entire content registry.
  const seenConceptIds = new Set<string>();
  const dupConceptIds = new Set<string>();
  for (const exp of ALL_EXPLANATIONS) {
    if (seenConceptIds.has(exp.id)) {
      dupConceptIds.add(exp.id);
    } else {
      seenConceptIds.add(exp.id);
    }
  }
  if (dupConceptIds.size > 0) {
    console.error(`FAIL: Duplicate concept id(s): ${[...dupConceptIds].join(", ")}`);
    process.exit(1);
  }

  let targetConcepts: readonly ParagraphExplanation[] = ALL_EXPLANATIONS;
  if (onlyPrefixes) {
    targetConcepts = ALL_EXPLANATIONS.filter((exp) =>
      onlyPrefixes.some((p) => exp.id.startsWith(p))
    );
    if (targetConcepts.length === 0) {
      console.error(`FAIL: No concepts matched --only "${onlyPrefixes.join(",")}"`);
      process.exit(1);
    }
    console.log(
      `Filtering Lean checks via --only "${onlyPrefixes.join(",")}" (${targetConcepts.length}/${ALL_EXPLANATIONS.length} concepts)`
    );
  }

  // Pre-flight 2: validate step IDs (identifier syntax + per-persona uniqueness)
  // and collect per-step + concatenated concept snippets (exact ReaderView.tsx mirror).
  const preflightFailures: string[] = [];
  const rawStepItems: RawCheckItem[] = [];
  const rawConcatItems: RawCheckItem[] = [];

  for (const exp of targetConcepts) {
    for (const [persona, asset] of Object.entries(exp.variants)) {
      if (!asset || asset.kind !== "scene") continue;

      const personaKey = `${exp.id}/${persona}`;
      const seenStepIds = new Set<string>();
      const uniqueChecks: string[] = [];

      for (const step of asset.steps) {
        if (!LEAN_IDENT_RE.test(step.id)) {
          preflightFailures.push(
            `${personaKey}/${step.id}: step.id is not a valid Lean identifier (must match /^[A-Za-z_][A-Za-z0-9_]*$/)`
          );
        }
        if (seenStepIds.has(step.id)) {
          preflightFailures.push(
            `${personaKey}/${step.id}: duplicate step.id within persona '${personaKey}'`
          );
        } else {
          seenStepIds.add(step.id);
        }

        const orig = step.leanCheck ?? "";
        if (orig.length === 0) continue;

        rawStepItems.push({
          id: `${personaKey}/${step.id}`,
          rawCode: orig
        });

        const trimmed = orig.trim();
        if (trimmed && !uniqueChecks.includes(trimmed)) {
          uniqueChecks.push(trimmed);
        }
      }

      // Exact mirror of apps/web/src/ReaderView.tsx buildConceptLeanSnippet():
      // compile concatenated unique step checks whenever >= 2 distinct checks exist.
      if (uniqueChecks.length >= 2) {
        rawConcatItems.push({
          id: `${personaKey} [concatenated]`,
          rawCode: uniqueChecks.join("\n\n")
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

  const allItems: CheckItem[] = [...rawStepItems, ...rawConcatItems].map((item, idx) => ({
    idx,
    id: item.id,
    code: item.rawCode.endsWith("\n") ? item.rawCode : `${item.rawCode}\n`
  }));

  if (allItems.length === 0) {
    const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(
      `Verified 0 per-step snippets + 0 concatenated concept bundles (${targetConcepts.length} concepts) in ${elapsed}s!`
    );
    return;
  }

  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "lad-lean-check-"));
  const failures: string[] = [];
  const standaloneQueue: CheckItem[] = [];
  const accountedIndices = new Set<number>();
  let abortedItemCount = 0;
  let runnerMode: RunnerMode = "lean --run";
  let workerCount = 1;

  try {
    const driverPath = path.join(tmpDir, "driver.lean");
    await fs.writeFile(driverPath, DRIVER_LEAN_SOURCE, "utf8");

    let driverBin: string | null = null;
    if (allItems.length > SMALL_RUN_THRESHOLD) {
      driverBin = await tryCompileNativeDriver(tmpDir, driverPath);
    }

    const cpuCount = Math.max(1, os.cpus().length);
    let numChunks = 1;
    if (allItems.length <= SMALL_RUN_THRESHOLD) {
      runnerMode = "lean --run";
      workerCount = 1;
      numChunks = 1;
    } else if (driverBin) {
      runnerMode = "native";
      workerCount = Math.max(1, Math.min(4, cpuCount));
      numChunks = Math.max(workerCount, Math.ceil(allItems.length / NATIVE_CHUNK_SIZE));
    } else {
      runnerMode = "lean --run";
      const fallbackCap = os.totalmem() < 10 * 1024 ** 3 ? 2 : 4;
      workerCount = Math.max(1, Math.min(fallbackCap, cpuCount));
      numChunks = Math.max(workerCount, Math.ceil(allItems.length / FALLBACK_CHUNK_SIZE));
    }

    const chunks: CheckItem[][] = Array.from({ length: numChunks }, () => []);
    for (let i = 0; i < allItems.length; i++) {
      chunks[i % numChunks]!.push(allItems[i]!);
    }
    const nonEmptyChunks = chunks.filter((c) => c.length > 0);

    console.log(
      `Type-checking ${rawStepItems.length} per-step snippets + ${rawConcatItems.length} concatenated concept bundles (${targetConcepts.length} concepts; mode=${runnerMode}, chunks=${nonEmptyChunks.length}, workers=${workerCount})...`
    );

    const runChunkWithRecovery = async (chunk: CheckItem[], chunkIndex: number): Promise<void> => {
      let remaining = chunk;
      let attempt = 0;

      while (remaining.length > 0) {
        attempt++;
        const workerTag = `c${chunkIndex}_a${attempt}`;
        const inFile = path.join(tmpDir, `in_${workerTag}.json`);
        const outFile = path.join(tmpDir, `out_${workerTag}.jsonl`);
        await fs.writeFile(inFile, JSON.stringify(remaining), "utf8");

        const command = driverBin ?? "lean";
        const args = driverBin
          ? [inFile, outFile, workerTag]
          : ["--run", driverPath, inFile, outFile, workerTag];

        const run = await spawnWorkerProcess(command, args, outFile, remaining.length);
        const rawOut = await fs.readFile(outFile, "utf8").catch(() => null);
        await fs.unlink(inFile).catch(() => {});
        await fs.unlink(outFile).catch(() => {});

        const rawLines = rawOut ? rawOut.split(/\r?\n/).filter((line) => line.length > 0) : [];
        const readyOk = rawLines.length > 0 && isReadyLine(rawLines[0]!);

        if (!readyOk) {
          const reason = run.timedOut
            ? run.timeoutReason
            : run.spawnError
              ? `spawn error: ${run.spawnError}`
              : `code=${run.exitCode}, signal=${run.signal}`;
          failures.push(
            `[worker ${workerTag}] failed at startup before signaling readiness (${reason})${formatStderrExcerpt(run.stderr)}`
          );
          abortedItemCount += remaining.length;
          return;
        }

        const expectedByIdx = new Map<number, CheckItem>(remaining.map((it) => [it.idx, it]));
        const returned = new Map<number, ResultItem>();
        let protocolAborted = false;

        for (let i = 1; i < rawLines.length; i++) {
          let parsed: unknown;
          try {
            parsed = JSON.parse(rawLines[i]!);
          } catch {
            // Gracefully stop if the final line was truncated mid-write during SIGKILL/crash.
            if (i === rawLines.length - 1) {
              break;
            }
            failures.push(
              `[worker ${workerTag}] protocol error: corrupted JSON on line ${i + 1}`
            );
            protocolAborted = true;
            break;
          }

          if (!isValidResultItem(parsed)) {
            failures.push(
              `[worker ${workerTag}] protocol error: invalid result payload on line ${i + 1}`
            );
            protocolAborted = true;
            break;
          }

          const expected = expectedByIdx.get(parsed.idx);
          if (!expected || expected.id !== parsed.id || returned.has(parsed.idx)) {
            failures.push(
              `[worker ${workerTag}] protocol error: mismatched or duplicate result idx=${parsed.idx} id=${parsed.id}`
            );
            protocolAborted = true;
            break;
          }

          returned.set(parsed.idx, parsed);
        }

        for (const item of remaining) {
          const res = returned.get(item.idx);
          if (!res) continue;
          if (res.status === "needs_solo") {
            standaloneQueue.push(item);
            continue;
          }
          accountedIndices.add(res.idx);
          if (res.status === "error" || res.status === "external_import") {
            const msgs =
              res.errors.length > 0
                ? res.errors.slice(0, 6).map((m) => m.replace(/\r?\n/g, "\n    "))
                : [`${res.id}:1:0: error: Lean verification failed (${res.status})`];
            failures.push(`${res.id}:\n    ${msgs.join("\n    ")}`);
          }
        }

        if (protocolAborted) {
          abortedItemCount += remaining.filter((it) => !returned.has(it.idx)).length;
          return;
        }

        if (returned.size === remaining.length) {
          if (run.exitCode !== 0 || run.signal !== null || run.timedOut) {
            const detail = run.timedOut
              ? run.timeoutReason
              : `code=${run.exitCode}, signal=${run.signal}`;
            failures.push(
              `[worker ${workerTag}] unexpected post-completion termination (${detail})${formatStderrExcerpt(run.stderr)}`
            );
          }
          break;
        }

        // At least one item is missing (REGARDLESS of exitCode === 0 or !== 0).
        // Unconditionally fail the first missing item (never forgive via standalone `lean`,
        // because `#eval IO.Process.exit 0` exits 0 in standalone `lean` too) and
        // re-dispatch all remaining downstream items in a fresh worker.
        const firstMissingPos = remaining.findIndex((it) => !returned.has(it.idx));
        const culprit = remaining[firstMissingPos]!;
        accountedIndices.add(culprit.idx);
        const cause = run.timedOut
          ? `timed out (${run.timeoutReason})`
          : `terminated Lean worker prematurely (code=${run.exitCode}, signal=${run.signal})`;
        failures.push(
          `${culprit.id}:\n    ${cause} without completing verification${formatStderrExcerpt(run.stderr)}`
        );
        remaining = remaining.slice(firstMissingPos + 1).filter((it) => !returned.has(it.idx));
      }
    };

    await runPool(nonEmptyChunks, workerCount, (chunk, chunkIndex) =>
      runChunkWithRecovery(chunk, chunkIndex)
    );

    // Run validated Init-only explicit-header snippets (`module`/`prelude`/`import Init.*`)
    // through dedicated single-item `--solo` driver processes with the NDJSON completion sentinel,
    // so early `#eval (IO.Process.exit 0 : IO Unit)` or crashes can never bypass verification.
    if (standaloneQueue.length > 0) {
      await runPool(standaloneQueue, workerCount, async (item) => {
        const workerTag = `solo_${item.idx}`;
        const inFile = path.join(tmpDir, `in_${workerTag}.json`);
        const outFile = path.join(tmpDir, `out_${workerTag}.jsonl`);
        await fs.writeFile(inFile, JSON.stringify([item]), "utf8");

        const command = driverBin ?? "lean";
        const args = driverBin
          ? ["--solo", inFile, outFile, workerTag]
          : ["--run", driverPath, "--solo", inFile, outFile, workerTag];

        try {
          const run = await spawnWorkerProcess(command, args, outFile, 1, SOLO_TIMEOUT_MS);
          const rawOut = await fs.readFile(outFile, "utf8").catch(() => null);

          const rawLines = rawOut ? rawOut.split(/\r?\n/).filter((line) => line.length > 0) : [];
          const readyOk = rawLines.length > 0 && isReadyLine(rawLines[0]!);

          if (!readyOk) {
            const reason = run.timedOut
              ? run.timeoutReason
              : run.spawnError
                ? `spawn error: ${run.spawnError}`
                : `code=${run.exitCode}, signal=${run.signal}`;
            failures.push(
              `${item.id}:\n    [worker ${workerTag}] failed at startup before signaling readiness (${reason})${formatStderrExcerpt(run.stderr)}`
            );
            return;
          }

          if (rawLines.length > 2) {
            failures.push(
              `${item.id}:\n    [worker ${workerTag}] protocol error: expected at most 1 solo result line, got ${rawLines.length - 1}`
            );
            return;
          }

          let res: ResultItem | null = null;
          if (rawLines.length === 2) {
            let parsed: unknown;
            let parseFailed = false;
            try {
              parsed = JSON.parse(rawLines[1]!);
            } catch {
              // Gracefully treat truncated final line from crash/SIGKILL as premature termination.
              parseFailed = true;
            }

            if (!parseFailed) {
              if (!isValidResultItem(parsed) || parsed.idx !== item.idx || parsed.id !== item.id) {
                failures.push(
                  `${item.id}:\n    [worker ${workerTag}] protocol error: invalid or mismatched solo result payload`
                );
                return;
              }
              res = parsed;
            }
          }

          if (!res) {
            const cause = run.timedOut
              ? `timed out (${run.timeoutReason})`
              : `terminated Lean worker prematurely (code=${run.exitCode}, signal=${run.signal})`;
            failures.push(
              `${item.id}:\n    ${cause} without completing verification${formatStderrExcerpt(run.stderr)}`
            );
            return;
          }

          if (res.status === "error" || res.status === "external_import") {
            const msgs =
              res.errors.length > 0
                ? res.errors.slice(0, 6).map((m) => m.replace(/\r?\n/g, "\n    "))
                : [`${res.id}:1:0: error: Lean verification failed (${res.status})`];
            failures.push(`${res.id}:\n    ${msgs.join("\n    ")}`);
          } else if (res.status !== "ok") {
            failures.push(
              `${item.id}:\n    [worker ${workerTag}] protocol error: unexpected solo status '${res.status}'`
            );
          }

          if (run.exitCode !== 0 || run.signal !== null || run.timedOut) {
            const detail = run.timedOut
              ? run.timeoutReason
              : `code=${run.exitCode}, signal=${run.signal}`;
            failures.push(
              `${item.id}:\n    [worker ${workerTag}] unexpected post-completion termination (${detail})${formatStderrExcerpt(run.stderr)}`
            );
          }
        } finally {
          accountedIndices.add(item.idx);
          await fs.unlink(inFile).catch(() => {});
          await fs.unlink(outFile).catch(() => {});
        }
      });
    }
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }

  if (accountedIndices.size + abortedItemCount !== allItems.length) {
    failures.push(
      `[internal] completeness assertion failed: ${accountedIndices.size} accounted + ${abortedItemCount} aborted !== ${allItems.length} total items`
    );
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
    `Verified ${rawStepItems.length} per-step snippets + ${rawConcatItems.length} concatenated concept bundles (${targetConcepts.length} concepts; mode=${runnerMode}, workers=${workerCount}, standalone=${standaloneQueue.length}) with Lean 4 (Init-only) in ${elapsed}s!`
  );
}

checkLeanSnippets().catch((err) => {
  console.error("Lean snippet check failed:", err?.stderr || err?.stdout || err);
  process.exit(1);
});
