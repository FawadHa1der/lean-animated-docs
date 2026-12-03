import { AssertionError } from "node:assert";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  BrowserManager,
  discoverStudioCatalog,
  withExtensionContext,
} from "./browser.js";
import { runCli, withTempDir } from "./cli-helper.js";
import { FEATURE_IDS, SITE_DIST_DIRS } from "./contracts.js";
import {
  serveStaticSite,
  startPreviewServer,
  type ServerHandle,
} from "./server.js";
import { TIER1_NAV_DEPLOY_CLI_TESTS } from "./tier1-nav-deploy-cli.js";
import { TIER1_READER_COVERAGE_TESTS } from "./tier1-reader-coverage.js";
import { TIER1_TEMPLATES_PLAYER_TESTS } from "./tier1-templates-player.js";
import type {
  CliRunOptions,
  CliRunResult,
  E2ETestCase,
  E2ETestContext,
  ExtensionSession,
  FeatureId,
  FeatureSummary,
  PageSessionOptions,
  StudioCatalogEntry,
  SuiteReport,
  TargetSite,
  TestOutcomeStatus,
  TestResult,
  TierNumber,
  TierSummary,
  TrackedPageSession,
} from "./types.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "../..");

const TIER1_TESTS: readonly E2ETestCase[] = [
  ...TIER1_READER_COVERAGE_TESTS,
  ...TIER1_TEMPLATES_PLAYER_TESTS,
  ...TIER1_NAV_DEPLOY_CLI_TESTS,
];

interface ParsedCliArgs {
  tier: TierNumber | "all" | null;
  features: Set<FeatureId> | null;
  filter: string | null;
  jsonPath: string | null;
  list: boolean;
  failFast: boolean;
  help: boolean;
}

const VALID_FEATURE_SET = new Set<string>(FEATURE_IDS);

function printUsage(): void {
  const lines = [
    "Usage: pnpm exec tsx scripts/e2e-suite/run.ts [options]",
    "",
    "Options:",
    "  --tier <1|2|3|4|all>      Select tier to run or list",
    "  --feature <F01,F02,...>   Filter by comma-separated feature IDs (F01..F14)",
    "  --filter <substring>      Case-insensitive substring match on ID, title, or feature",
    "  --json <path>             Write structured SuiteReport JSON to path",
    "  --list                    List matched tests and tier/feature counts without running",
    "  --fail-fast               Stop immediately after the first failing/errored test",
    "  --help, -h                Show this usage help",
  ];
  process.stdout.write(`${lines.join("\n")}\n`);
}

function parseCliArgs(argv: readonly string[]): ParsedCliArgs {
  const parsed: ParsedCliArgs = {
    tier: null,
    features: null,
    filter: null,
    jsonPath: null,
    list: false,
    failFast: false,
    help: false,
  };

  const readOptionValue = (
    flagName: string,
    inlineValue: string | undefined,
    indexRef: { i: number },
  ): string => {
    if (inlineValue !== undefined) {
      if (inlineValue.trim() === "") {
        throw new Error(`Flag ${flagName} requires a non-empty value`);
      }
      return inlineValue;
    }
    const next = argv[indexRef.i + 1];
    if (next === undefined || next.startsWith("-")) {
      throw new Error(`Flag ${flagName} requires a value`);
    }
    indexRef.i += 1;
    if (next.trim() === "") {
      throw new Error(`Flag ${flagName} requires a non-empty value`);
    }
    return next;
  };

  const indexRef = { i: 0 };
  for (; indexRef.i < argv.length; indexRef.i++) {
    const raw = argv[indexRef.i]!;
    if (!raw.startsWith("-")) {
      throw new Error(`Unexpected positional argument: ${raw}`);
    }

    const eqIdx = raw.indexOf("=");
    const flag = eqIdx === -1 ? raw : raw.slice(0, eqIdx);
    const inlineVal = eqIdx === -1 ? undefined : raw.slice(eqIdx + 1);

    switch (flag) {
      case "--help":
      case "-h":
        if (inlineVal !== undefined) {
          throw new Error(`Flag ${flag} does not accept a value`);
        }
        parsed.help = true;
        break;

      case "--list":
        if (inlineVal !== undefined) {
          throw new Error("Flag --list does not accept a value");
        }
        parsed.list = true;
        break;

      case "--fail-fast":
        if (inlineVal !== undefined) {
          throw new Error("Flag --fail-fast does not accept a value");
        }
        parsed.failFast = true;
        break;

      case "--tier": {
        const val = readOptionValue("--tier", inlineVal, indexRef);
        if (val === "all") {
          parsed.tier = "all";
        } else if (val === "1" || val === "2" || val === "3" || val === "4") {
          parsed.tier = Number(val) as TierNumber;
        } else {
          throw new Error(
            `Invalid --tier value "${val}". Expected one of: 1, 2, 3, 4, all`,
          );
        }
        break;
      }

      case "--feature": {
        const val = readOptionValue("--feature", inlineVal, indexRef);
        const tokens = val.split(",").map((t) => t.trim());
        if (tokens.some((t) => t === "")) {
          throw new Error(`Invalid empty feature token in --feature "${val}"`);
        }
        const set = parsed.features ?? new Set<FeatureId>();
        for (const token of tokens) {
          if (!VALID_FEATURE_SET.has(token)) {
            throw new Error(
              `Invalid feature ID "${token}". Expected one of: ${FEATURE_IDS.join(", ")}`,
            );
          }
          set.add(token as FeatureId);
        }
        parsed.features = set;
        break;
      }

      case "--filter": {
        parsed.filter = readOptionValue("--filter", inlineVal, indexRef);
        break;
      }

      case "--json": {
        parsed.jsonPath = readOptionValue("--json", inlineVal, indexRef);
        break;
      }

      default:
        throw new Error(`Unknown CLI flag: ${flag}`);
    }
  }

  return parsed;
}

async function loadOptionalTier(
  filename: string,
  exportName: string,
): Promise<readonly E2ETestCase[] | null> {
  const filePath = path.join(__dirname, filename);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const mod = (await import(pathToFileURL(filePath).href)) as Record<
    string,
    unknown
  >;
  const tests = (mod[exportName] ?? mod.default) as
    | readonly E2ETestCase[]
    | undefined;
  if (!Array.isArray(tests)) {
    throw new Error(
      `Tier module ${filename} must export array ${exportName} or default`,
    );
  }
  return tests;
}

interface LoadedTierRegistry {
  byTier: Map<TierNumber, readonly E2ETestCase[]>;
  missingTiers: TierNumber[];
}

async function loadTierRegistry(
  requestedTier: TierNumber | "all" | null,
  isListMode: boolean,
): Promise<LoadedTierRegistry> {
  const byTier = new Map<TierNumber, readonly E2ETestCase[]>();
  const missingTiers: TierNumber[] = [];

  byTier.set(1, TIER1_TESTS);

  const optionalSpecs: ReadonlyArray<{
    tier: TierNumber;
    filename: string;
    exportName: string;
  }> = [
    { tier: 2, filename: "tier2.ts", exportName: "TIER2_TESTS" },
    { tier: 3, filename: "tier3.ts", exportName: "TIER3_TESTS" },
    { tier: 4, filename: "tier4.ts", exportName: "TIER4_TESTS" },
  ];

  const effectiveTier: TierNumber | "all" | null =
    requestedTier ?? (isListMode ? null : "all");

  for (const spec of optionalSpecs) {
    if (
      effectiveTier !== null &&
      effectiveTier !== "all" &&
      effectiveTier !== spec.tier
    ) {
      continue;
    }
    const loaded = await loadOptionalTier(spec.filename, spec.exportName);
    if (loaded === null) {
      missingTiers.push(spec.tier);
    } else {
      byTier.set(spec.tier, loaded);
    }
  }

  if (effectiveTier === "all") {
    if (missingTiers.length > 0) {
      throw new Error(
        `--tier all requested, but tier module(s) are not present yet: ${missingTiers.map((t) => `tier${t}.ts`).join(", ")}`,
      );
    }
  } else if (effectiveTier !== null && !byTier.has(effectiveTier)) {
    throw new Error(
      `--tier ${effectiveTier} requested, but scripts/e2e-suite/tier${effectiveTier}.ts does not exist yet`,
    );
  }

  return { byTier, missingTiers };
}

function validateTests(byTier: Map<TierNumber, readonly E2ETestCase[]>): E2ETestCase[] {
  const allTests: E2ETestCase[] = [];
  const seenIds = new Set<string>();

  for (const tier of [1, 2, 3, 4] as const) {
    const tests = byTier.get(tier);
    if (!tests) continue;
    for (const test of tests) {
      if (!test.id || typeof test.id !== "string") {
        throw new Error(`Invalid test case without string id in Tier ${tier}`);
      }
      if (seenIds.has(test.id)) {
        throw new Error(`Duplicate test ID detected: ${test.id}`);
      }
      seenIds.add(test.id);

      if (test.tier !== tier) {
        throw new Error(
          `Test ${test.id} declares tier=${test.tier} but was registered in Tier ${tier}`,
        );
      }
      if (!Array.isArray(test.features) || test.features.length < 1) {
        throw new Error(`Test ${test.id} must declare at least 1 FeatureId`);
      }
      for (const f of test.features) {
        if (!VALID_FEATURE_SET.has(f)) {
          throw new Error(`Test ${test.id} references invalid FeatureId "${f}"`);
        }
      }
      if (tier === 3 && new Set(test.features).size < 2) {
        throw new Error(
          `Tier 3 pairwise test ${test.id} must declare >= 2 distinct FeatureIds (got ${JSON.stringify(test.features)})`,
        );
      }
      allTests.push(test);
    }
  }

  return allTests;
}

function filterTests(
  tests: readonly E2ETestCase[],
  args: ParsedCliArgs,
): E2ETestCase[] {
  return tests.filter((test) => {
    if (args.tier !== null && args.tier !== "all" && test.tier !== args.tier) {
      return false;
    }
    if (args.features !== null) {
      const hasMatch = test.features.some((f) => args.features!.has(f));
      if (!hasMatch) return false;
    }
    if (args.filter !== null) {
      const needle = args.filter.toLowerCase();
      const haystack =
        `${test.id} ${test.title} ${test.features.join(" ")}`.toLowerCase();
      if (!haystack.includes(needle)) return false;
    }
    return true;
  });
}

function createRunnerContext(repoRoot: string): {
  ctx: E2ETestContext;
  teardown: () => Promise<void>;
} {
  const staticServers = new Map<TargetSite, Promise<ServerHandle>>();
  const previewServers = new Map<TargetSite, Promise<ServerHandle>>();
  const studioCatalogs = new Map<TargetSite, Promise<readonly StudioCatalogEntry[]>>();
  const browserManager = new BrowserManager();

  const getSiteUrl = async (site: TargetSite): Promise<string> => {
    let handlePromise = staticServers.get(site);
    if (!handlePromise) {
      const distDir = path.join(repoRoot, SITE_DIST_DIRS[site]);
      handlePromise = serveStaticSite(distDir).catch((err) => {
        staticServers.delete(site);
        throw err;
      });
      staticServers.set(site, handlePromise);
    }
    const handle = await handlePromise;
    return handle.url;
  };

  const getPreviewUrl = async (site: TargetSite): Promise<string> => {
    let handlePromise = previewServers.get(site);
    if (!handlePromise) {
      handlePromise = startPreviewServer(repoRoot, site).catch((err) => {
        previewServers.delete(site);
        throw err;
      });
      previewServers.set(site, handlePromise);
    }
    const handle = await handlePromise;
    return handle.url;
  };

  const withPage = async <T>(
    options: PageSessionOptions,
    fn: (session: TrackedPageSession) => Promise<T>,
  ): Promise<T> => {
    const site: TargetSite = options.site ?? "hub";
    const baseUrl = options.usePreview
      ? await getPreviewUrl(site)
      : await getSiteUrl(site);
    return await browserManager.withPage(baseUrl, options, fn);
  };

  const getStudioCatalog = async (
    site: TargetSite = "hub",
  ): Promise<readonly StudioCatalogEntry[]> => {
    let catalogPromise = studioCatalogs.get(site);
    if (!catalogPromise) {
      catalogPromise = withPage({ site }, async (session) => {
        return await discoverStudioCatalog(session.page, session.baseUrl);
      }).catch((err) => {
        studioCatalogs.delete(site);
        throw err;
      });
      studioCatalogs.set(site, catalogPromise);
    }
    return await catalogPromise;
  };

  const ctx: E2ETestContext = {
    repoRoot,
    getSiteUrl,
    getPreviewUrl,
    withPage,
    async withExtension<T>(
      fn: (ext: ExtensionSession) => Promise<T>,
    ): Promise<T> {
      return await withExtensionContext(repoRoot, fn);
    },
    withTempDir,
    async runCli(
      cmd: string,
      args: readonly string[],
      options?: CliRunOptions,
    ): Promise<CliRunResult> {
      return await runCli(cmd, args, {
        cwd: options?.cwd ?? repoRoot,
        timeoutMs: options?.timeoutMs,
        env: options?.env,
      });
    },
    getStudioCatalog,
  };

  let tornDown = false;
  const teardown = async (): Promise<void> => {
    if (tornDown) return;
    tornDown = true;

    const closePromises: Promise<unknown>[] = [];
    closePromises.push(browserManager.close().catch(() => undefined));

    for (const handlePromise of staticServers.values()) {
      closePromises.push(
        handlePromise
          .then((h) => h.close())
          .catch(() => undefined),
      );
    }
    for (const handlePromise of previewServers.values()) {
      closePromises.push(
        handlePromise
          .then((h) => h.close())
          .catch(() => undefined),
      );
    }

    await Promise.allSettled(closePromises);
  };

  return { ctx, teardown };
}

function buildReport(
  startedAt: Date,
  finishedAt: Date,
  selectedCount: number,
  results: TestResult[],
): SuiteReport {
  const tierMap = new Map<TierNumber, TierSummary>();
  const featureMap = new Map<FeatureId, FeatureSummary>();

  let passedCount = 0;
  let failedCount = 0;
  let erroredCount = 0;

  for (const r of results) {
    if (r.status === "PASS") passedCount++;
    else if (r.status === "FAIL") failedCount++;
    else erroredCount++;

    let ts = tierMap.get(r.tier);
    if (!ts) {
      ts = { tier: r.tier, total: 0, passed: 0, failed: 0, errored: 0 };
      tierMap.set(r.tier, ts);
    }
    ts.total++;
    if (r.status === "PASS") ts.passed++;
    else if (r.status === "FAIL") ts.failed++;
    else ts.errored++;

    for (const f of r.features) {
      let fsItem = featureMap.get(f);
      if (!fsItem) {
        fsItem = { feature: f, total: 0, passed: 0, failed: 0, errored: 0 };
        featureMap.set(f, fsItem);
      }
      fsItem.total++;
      if (r.status === "PASS") fsItem.passed++;
      else if (r.status === "FAIL") fsItem.failed++;
      else fsItem.errored++;
    }
  }

  const tiers = Array.from(tierMap.values()).sort((a, b) => a.tier - b.tier);
  const features = FEATURE_IDS.map((f) => featureMap.get(f)).filter(
    (x): x is FeatureSummary => Boolean(x),
  );

  return {
    startedAt: startedAt.toISOString(),
    finishedAt: finishedAt.toISOString(),
    durationMs: finishedAt.getTime() - startedAt.getTime(),
    selectedCount,
    passedCount,
    failedCount,
    erroredCount,
    tiers,
    features,
    results,
  };
}

function printListOutput(
  selected: readonly E2ETestCase[],
  missingTiers: readonly TierNumber[],
): void {
  for (const test of selected) {
    process.stdout.write(
      `[T${test.tier}] ${test.id} (${test.features.join(",")}) — ${test.title}\n`,
    );
  }

  const tierCounts = new Map<TierNumber, number>();
  const featureCounts = new Map<FeatureId, number>();
  for (const test of selected) {
    tierCounts.set(test.tier, (tierCounts.get(test.tier) ?? 0) + 1);
    for (const f of test.features) {
      featureCounts.set(f, (featureCounts.get(f) ?? 0) + 1);
    }
  }

  process.stdout.write("\nSummary (--list):\n");
  process.stdout.write(`  Total matched tests: ${selected.length}\n`);
  for (const t of [1, 2, 3, 4] as const) {
    const count = tierCounts.get(t) ?? 0;
    if (count > 0) {
      process.stdout.write(`  Tier ${t}: ${count}\n`);
    }
  }
  const featureLine = FEATURE_IDS.filter((f) => (featureCounts.get(f) ?? 0) > 0)
    .map((f) => `${f}:${featureCounts.get(f)}`)
    .join(" ");
  process.stdout.write(`  By feature: ${featureLine}\n`);
  if (missingTiers.length > 0) {
    process.stdout.write(
      `  Optional tier modules not yet present: ${missingTiers.map((t) => `tier${t}.ts`).join(", ")}\n`,
    );
  }
}

function printRunSummary(report: SuiteReport): void {
  process.stdout.write("\n============================================================\n");
  process.stdout.write(
    `E2E Suite Summary: ${report.passedCount}/${report.selectedCount} PASS, ${report.failedCount} FAIL, ${report.erroredCount} ERROR (${(report.durationMs / 1000).toFixed(1)}s)\n`,
  );
  process.stdout.write("============================================================\n");

  for (const ts of report.tiers) {
    process.stdout.write(
      `  Tier ${ts.tier}: ${ts.passed}/${ts.total} PASS (${ts.failed} FAIL, ${ts.errored} ERROR)\n`,
    );
  }

  process.stdout.write("\nBy Feature:\n");
  for (const fsItem of report.features) {
    process.stdout.write(
      `  ${fsItem.feature}: ${fsItem.passed}/${fsItem.total} PASS (${fsItem.failed} FAIL, ${fsItem.errored} ERROR)\n`,
    );
  }

  const nonPassing = report.results.filter((r) => r.status !== "PASS");
  if (nonPassing.length > 0) {
    process.stdout.write(`\nNon-Passing Tests (${nonPassing.length}):\n`);
    for (const r of nonPassing) {
      const firstLine = (r.error ?? "Unknown error").split("\n")[0];
      process.stdout.write(`  [${r.status}] ${r.id} (${r.features.join(",")}): ${firstLine}\n`);
    }
  }
}

async function main(): Promise<void> {
  let args: ParsedCliArgs;
  try {
    args = parseCliArgs(process.argv.slice(2));
  } catch (err) {
    process.stderr.write(`CLI error: ${(err as Error).message}\n`);
    process.exitCode = 1;
    return;
  }

  if (args.help) {
    printUsage();
    process.exitCode = 0;
    return;
  }

  let registry: LoadedTierRegistry;
  try {
    registry = await loadTierRegistry(args.tier, args.list);
  } catch (err) {
    process.stderr.write(`Tier loading error: ${(err as Error).message}\n`);
    process.exitCode = 1;
    return;
  }

  let allTests: E2ETestCase[];
  try {
    allTests = validateTests(registry.byTier);
  } catch (err) {
    process.stderr.write(`Test registry validation error: ${(err as Error).message}\n`);
    process.exitCode = 1;
    return;
  }

  const selected = filterTests(allTests, args);
  if (selected.length === 0) {
    process.stderr.write(
      "No tests matched the given CLI selection (--tier / --feature / --filter).\n",
    );
    process.exitCode = 1;
    return;
  }

  if (args.list) {
    printListOutput(selected, registry.missingTiers);
    process.exitCode = 0;
    return;
  }

  const { ctx, teardown } = createRunnerContext(REPO_ROOT);
  let interrupted = false;
  const onSignal = (sig: NodeJS.Signals): void => {
    if (interrupted) return;
    interrupted = true;
    process.stderr.write(`\nReceived ${sig}, tearing down E2E resources...\n`);
    void teardown().finally(() => {
      process.exit(130);
    });
  };
  process.once("SIGINT", onSignal);
  process.once("SIGTERM", onSignal);

  const startedAt = new Date();
  const results: TestResult[] = [];

  try {
    for (let idx = 0; idx < selected.length; idx++) {
      const test = selected[idx]!;
      const t0 = Date.now();
      let status: TestOutcomeStatus = "PASS";
      let errorMsg: string | undefined;
      let stack: string | undefined;

      try {
        await test.run(ctx);
      } catch (err) {
        const e = err instanceof Error ? err : new Error(String(err));
        status = "FAIL";
        if (
          !(e instanceof AssertionError) &&
          /ENOENT|ECONNREFUSED|EADDRINUSE|Could not locate Chromium|Page crashed|Target closed|Timeout/i.test(
            e.message,
          ) &&
          !/Expected|waitFor|selector|not found/i.test(e.message)
        ) {
          status = "ERROR";
        }
        errorMsg = e.message;
        stack = e.stack;
      }

      const durationMs = Date.now() - t0;
      results.push({
        id: test.id,
        tier: test.tier,
        features: test.features,
        title: test.title,
        status,
        durationMs,
        ...(errorMsg ? { error: errorMsg } : {}),
        ...(stack ? { stack } : {}),
      });

      const progress = `[${String(idx + 1).padStart(String(selected.length).length, " ")}/${selected.length}]`;
      const dur = `${(durationMs / 1000).toFixed(2)}s`;
      if (status === "PASS") {
        process.stdout.write(`${progress} PASS  ${test.id} (${dur}) ${test.title}\n`);
      } else {
        const reason = (errorMsg ?? "").split("\n")[0];
        process.stdout.write(`${progress} ${status.padEnd(5)} ${test.id} (${dur}) ${reason}\n`);
        if (args.failFast) {
          break;
        }
      }
    }
  } finally {
    process.off("SIGINT", onSignal);
    process.off("SIGTERM", onSignal);
    await teardown();
  }

  const finishedAt = new Date();
  const report = buildReport(startedAt, finishedAt, selected.length, results);

  if (args.jsonPath) {
    await fs.promises.writeFile(
      args.jsonPath,
      `${JSON.stringify(report, null, 2)}\n`,
      "utf8",
    );
  }

  printRunSummary(report);
  process.exitCode =
    report.selectedCount > 0 &&
    report.failedCount === 0 &&
    report.erroredCount === 0
      ? 0
      : 1;
}

main().catch((err) => {
  process.stderr.write(`Fatal E2E runner error: ${(err as Error).stack ?? String(err)}\n`);
  process.exitCode = 1;
});
