import type { BrowserContext, Page } from "playwright-core";

export type TierNumber = 1 | 2 | 3 | 4;

export type FeatureId =
  | "F01"
  | "F02"
  | "F03"
  | "F04"
  | "F05"
  | "F06"
  | "F07"
  | "F08"
  | "F09"
  | "F10"
  | "F11"
  | "F12"
  | "F13"
  | "F14";

export type TargetSite = "hub" | "tpil4" | "fpil";

export type BookId = "tpil4" | "fpil";

export type PersonaId = "beginner" | "oop" | "fp" | "prover";

export type AnalogyIconId =
  | "vending"
  | "kitchen"
  | "scanner"
  | "parcel"
  | "scale"
  | "notebook"
  | "dolls"
  | "train"
  | "lock"
  | "socket"
  | "domino"
  | "toybox"
  | "lens"
  | "curtain"
  | "microscope"
  | "quest";

export type CoreAdvancedTemplateId =
  | "typed-boxes"
  | "function-pipe"
  | "proof-board"
  | "curry-howard"
  | "mental-bridge"
  | "inductive-tree"
  | "monad-railway"
  | "universe-tower";

export type PlayfulDeepTemplateId =
  | "shape-sorter"
  | "lock-and-key"
  | "adapter-socket"
  | "domino-chain"
  | "dependent-dial"
  | "rewrite-lens"
  | "memory-lab";

export type AnalogyWorldTemplateId =
  | "balance-scale"
  | "vending-machine"
  | "bouncer-gate"
  | "kitchen-assembly"
  | "real-world-ledger"
  | "scope-curtain";

export type TemplateId =
  | CoreAdvancedTemplateId
  | PlayfulDeepTemplateId
  | AnalogyWorldTemplateId;

export interface PageSessionOptions {
  site?: TargetSite;
  usePreview?: boolean;
  viewport?: { width: number; height: number };
  deviceScaleFactor?: number;
  colorScheme?: "light" | "dark" | "no-preference";
  reducedMotion?: "reduce" | "no-preference";
  initialLocalStorage?: Record<string, string>;
  ignoreUpstreamQed64Noise?: boolean;
}

export interface FailedRequestRecord {
  url: string;
  status: number;
  method: string;
}

export interface TrackedPageSession {
  readonly page: Page;
  readonly context: BrowserContext;
  readonly baseUrl: string;
  readonly consoleErrors: string[];
  readonly pageErrors: string[];
  readonly sameOriginFailedRequests: FailedRequestRecord[];
  readonly mathlibRequests: string[];
  goto(
    relativeUrl: string,
    waitUntil?: "load" | "domcontentloaded" | "networkidle",
  ): Promise<void>;
  resetErrors(): void;
  assertZeroErrors(label?: string): void;
  assertZeroMathlibRequests(label?: string): void;
}

export interface ExtensionSession {
  readonly context: BrowserContext;
  readonly extId: string;
  readonly sidepanelUrl: string;
  readonly popupUrl: string;
  openSidepanel(options?: { stubEmbed?: boolean }): Promise<Page>;
}

export interface StudioBridgeItem {
  realLife: string;
  inLean: string;
  familiar?: string;
}

export interface StudioAnalogyFrame {
  world: string;
  setting: string;
  icon?: string;
  bridge?: StudioBridgeItem[];
}

export interface StudioStepSpec {
  id: string;
  caption: string;
  durationMs?: number;
  highlightCode?: string;
  leanCheck?: string;
  funTip?: string;
  stepBadge?: string;
  visual: Record<string, unknown> & { template: string };
}

export interface StudioVariantSpec {
  kind?: string;
  title: string;
  takeaway?: string;
  analogy?: StudioAnalogyFrame;
  steps: StudioStepSpec[];
}

export interface StudioCatalogEntry {
  readonly id: string;
  readonly conceptTag: string;
  readonly summary: string;
  readonly defaultPersona: PersonaId;
  readonly book: BookId;
  readonly pagePath: string;
  readonly sectionId?: string;
  readonly variants: Partial<Record<PersonaId, StudioVariantSpec>>;
  readonly raw: Record<string, unknown>;
}

export interface CliRunOptions {
  cwd?: string;
  timeoutMs?: number;
  env?: Record<string, string | undefined>;
}

export interface CliRunResult {
  exitCode: number | null;
  signal: NodeJS.Signals | null;
  stdout: string;
  stderr: string;
  durationMs: number;
  timedOut: boolean;
}

export interface E2ETestContext {
  readonly repoRoot: string;
  /** Returns base URL of ephemeral port-0 static server for target site (lazy-started, shared per run). */
  getSiteUrl(site: TargetSite): Promise<string>;
  /** Returns base URL of real read-only `vite preview` server (for Pages Functions / proxy contract tests). */
  getPreviewUrl(site: TargetSite): Promise<string>;
  /** Opens a fresh isolated Playwright page with error/network tracking & automatic cleanup after the test. */
  withPage<T>(
    options: PageSessionOptions,
    fn: (session: TrackedPageSession) => Promise<T>,
  ): Promise<T>;
  /** Launches unpacked MV3 extension in isolated persistent Chromium context cleaned up in finally. */
  withExtension<T>(fn: (ext: ExtensionSession) => Promise<T>): Promise<T>;
  /** Creates a chmod-0700 mktemp directory in os.tmpdir() and removes it in finally. */
  withTempDir<T>(prefix: string, fn: (dir: string) => Promise<T>): Promise<T>;
  /** Runs a bounded CLI command in repoRoot without modifying tracked files. */
  runCli(
    cmd: string,
    args: readonly string[],
    options?: CliRunOptions,
  ): Promise<CliRunResult>;
  /** Discovers all shipped concepts dynamically via the public Studio UI JSON editor (cached per site). */
  getStudioCatalog(site?: TargetSite): Promise<readonly StudioCatalogEntry[]>;
}

export interface E2ETestCase {
  readonly id: string;
  readonly tier: TierNumber;
  readonly features: readonly FeatureId[];
  readonly title: string;
  readonly run: (ctx: E2ETestContext) => Promise<void>;
}

export type TestOutcomeStatus = "PASS" | "FAIL" | "ERROR";

export interface TestResult {
  id: string;
  tier: TierNumber;
  features: readonly FeatureId[];
  title: string;
  status: TestOutcomeStatus;
  durationMs: number;
  error?: string;
  stack?: string;
}

export interface TierSummary {
  tier: TierNumber;
  total: number;
  passed: number;
  failed: number;
  errored: number;
}

export interface FeatureSummary {
  feature: FeatureId;
  total: number;
  passed: number;
  failed: number;
  errored: number;
}

export interface SuiteReport {
  startedAt: string;
  finishedAt: string;
  durationMs: number;
  selectedCount: number;
  passedCount: number;
  failedCount: number;
  erroredCount: number;
  tiers: TierSummary[];
  features: FeatureSummary[];
  results: TestResult[];
}
