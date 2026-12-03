import fs from "node:fs";
import path from "node:path";
import type {
  AnalogyIconId,
  AnalogyWorldTemplateId,
  BookId,
  CoreAdvancedTemplateId,
  FeatureId,
  PersonaId,
  PlayfulDeepTemplateId,
  StudioAnalogyFrame,
  StudioStepSpec,
  TargetSite,
  TemplateId,
} from "./types.js";

export const FEATURE_IDS: readonly FeatureId[] = [
  "F01",
  "F02",
  "F03",
  "F04",
  "F05",
  "F06",
  "F07",
  "F08",
  "F09",
  "F10",
  "F11",
  "F12",
  "F13",
  "F14",
] as const;

export const FEATURE_TITLES: Readonly<Record<FeatureId, string>> = {
  F01: "Verbatim Official Verso Book Text Preservation",
  F02: "Default-On init-Only QED64 Editor & Decluttered 2-Tab Rail",
  F03: "Dual-Mode Drag-Resizer & Dense Companion Jump-Pill Strip",
  F04: "Deep & Wide Book Coverage & Post-KaTeX Paragraph Anchoring",
  F05: "4 Distinct Personas & Beginner Jargon-Free Accessibility",
  F06: "Real-Life AnalogyFrame Banner, Micro-Bridge & Step Badges",
  F07: "6 New Illustrated Interactive SVG Worlds",
  F08: "Upgraded 7 Playful & Deep Interactive Templates",
  F09: "8 Core & Advanced Templates with data-testid Parity",
  F10: "StagePlayer Motion, Controls, Auto-Pause, Reduced Motion & QED64 Sync",
  F11: "Navigation, Full-Book Search, Pager, Deep Links & Animation Studio",
  F12: "Multi-Target Deployment (dist, dist-tpil4, dist-fpil) & Isolation Integrity",
  F13: "Chrome MV3 Extension, Dark/Light Themes & Mobile 390px Responsiveness",
  F14: "CLI & Static Verification Gates",
};

export const PERSONA_IDS: readonly PersonaId[] = [
  "beginner",
  "oop",
  "fp",
  "prover",
] as const;

export const ANALOGY_ICONS: readonly AnalogyIconId[] = [
  "vending",
  "kitchen",
  "scanner",
  "parcel",
  "scale",
  "notebook",
  "dolls",
  "train",
  "lock",
  "socket",
  "domino",
  "toybox",
  "lens",
  "curtain",
  "microscope",
  "quest",
] as const;

export const CORE_ADVANCED_TEMPLATES: readonly CoreAdvancedTemplateId[] = [
  "typed-boxes",
  "function-pipe",
  "proof-board",
  "curry-howard",
  "mental-bridge",
  "inductive-tree",
  "monad-railway",
  "universe-tower",
] as const;

export const PLAYFUL_DEEP_TEMPLATES: readonly PlayfulDeepTemplateId[] = [
  "shape-sorter",
  "lock-and-key",
  "adapter-socket",
  "domino-chain",
  "dependent-dial",
  "rewrite-lens",
  "memory-lab",
] as const;

export const ANALOGY_WORLD_TEMPLATES: readonly AnalogyWorldTemplateId[] = [
  "balance-scale",
  "vending-machine",
  "bouncer-gate",
  "kitchen-assembly",
  "real-world-ledger",
  "scope-curtain",
] as const;

export const ALL_TEMPLATE_IDS: readonly TemplateId[] = [
  ...CORE_ADVANCED_TEMPLATES,
  ...PLAYFUL_DEEP_TEMPLATES,
  ...ANALOGY_WORLD_TEMPLATES,
] as const;

export const TEMPLATE_TEST_IDS: Readonly<Record<TemplateId, string>> = {
  "typed-boxes": "lad-tpl-typed-boxes",
  "function-pipe": "lad-tpl-function-pipe",
  "proof-board": "lad-tpl-proof-board",
  "curry-howard": "lad-tpl-curry-howard",
  "mental-bridge": "lad-tpl-mental-bridge",
  "inductive-tree": "lad-tpl-inductive-tree",
  "monad-railway": "lad-tpl-monad-railway",
  "universe-tower": "lad-tpl-universe-tower",
  "shape-sorter": "lad-shape-sorter",
  "lock-and-key": "lad-lock-and-key",
  "adapter-socket": "lad-adapter-socket",
  "domino-chain": "lad-domino-chain",
  "dependent-dial": "lad-dependent-dial",
  "rewrite-lens": "lad-rewrite-lens",
  "memory-lab": "lad-memory-lab",
  "balance-scale": "lad-balance-scale",
  "vending-machine": "lad-vending-machine",
  "bouncer-gate": "lad-bouncer-gate",
  "kitchen-assembly": "lad-kitchen-assembly",
  "real-world-ledger": "lad-real-world-ledger",
  "scope-curtain": "lad-scope-curtain",
};

export const MULTI_MODE_TEMPLATES = {
  "lock-and-key": [
    "single",
    "and-vault",
    "or-door",
    "exists-chest",
    "forall-gate",
    "forge",
  ],
  "memory-lab": ["refcount", "layout", "stack-order"],
  "vending-machine": ["function", "curry", "dependent"],
  "kitchen-assembly": ["recipe", "parallel-belts", "stack-vs-bowl"],
  "real-world-ledger": [
    "notebook-rc",
    "receipt-vs-board",
    "effect-layers",
    "slice-window",
  ],
  "scope-curtain": ["curtain", "tactic-quest", "ast-zoom"],
} as const;

export const TPIL4_MANIFEST_PAGE_COUNT = 13;
export const FPIL_MANIFEST_PAGE_COUNT = 71;

export const MANIFEST_REQUIRED_KEYS: readonly string[] = [
  "book",
  "title",
  "shortTitle",
  "subtitle",
  "officialRootUrl",
  "licenseName",
  "licenseUrl",
  "attribution",
  "syncedAt",
  "pageCount",
  "treeHash",
  "toc",
  "readingOrder",
  "searchIndex",
] as const;

export const PAGE_JSON_REQUIRED_KEYS: readonly string[] = [
  "book",
  "pagePath",
  "slug",
  "num",
  "title",
  "officialUrl",
  "contentHash",
  "syncedAt",
  "sections",
  "runnableSnippets",
  "snippetMeta",
  "mainHtml",
] as const;

export const TPIL4_CHAPTER_PATHS: readonly string[] = [
  "Introduction/",
  "Dependent-Type-Theory/",
  "Propositions-and-Proofs/",
  "Quantifiers-and-Equality/",
  "Tactics/",
  "Interacting-with-Lean/",
  "Inductive-Types/",
  "Induction-and-Recursion/",
  "Structures-and-Records/",
  "Type-Classes/",
  "The-Conversion-Tactic-Mode/",
  "Axioms-and-Computation/",
] as const;

export const FPIL_SUBSTANTIVE_PATHS: readonly string[] = [
  "Introduction/",
  "Getting-to-Know-Lean/Evaluating-Expressions/",
  "Getting-to-Know-Lean/Types/",
  "Getting-to-Know-Lean/Functions-and-Definitions/",
  "Getting-to-Know-Lean/Structures/",
  "Getting-to-Know-Lean/Datatypes-and-Patterns/",
  "Getting-to-Know-Lean/Polymorphism/",
  "Getting-to-Know-Lean/Characters___-Strings___-and-Slices/",
  "Getting-to-Know-Lean/Additional-Conveniences/",
  "Hello___-World___/Running-a-Program/",
  "Hello___-World___/Step-By-Step/",
  "Hello___-World___/Starting-a-Project/",
  "Hello___-World___/Worked-Example___--cat/",
  "Hello___-World___/Additional-Conveniences/",
  "Interlude___-Propositions___-Proofs___-and-Indexing/",
  "Overloading-and-Type-Classes/",
  "Overloading-and-Type-Classes/Positive-Numbers/",
  "Overloading-and-Type-Classes/Type-Classes-and-Polymorphism/",
  "Overloading-and-Type-Classes/Controlling-Instance-Search/",
  "Overloading-and-Type-Classes/Arrays-and-Indexing/",
  "Overloading-and-Type-Classes/Standard-Classes/",
  "Overloading-and-Type-Classes/Coercions/",
  "Overloading-and-Type-Classes/Additional-Conveniences/",
  "Monads/One-API___-Many-Applications/",
  "Monads/The-Monad-Type-Class/",
  "Monads/Example___-Arithmetic-in-Monads/",
  "Monads/do--Notation-for-Monads/",
  "Monads/The-IO-Monad/",
  "Monads/Additional-Conveniences/",
  "Functors___-Applicative-Functors___-and-Monads/Structures-and-Inheritance/",
  "Functors___-Applicative-Functors___-and-Monads/Applicative-Functors/",
  "Functors___-Applicative-Functors___-and-Monads/The-Applicative-Contract/",
  "Functors___-Applicative-Functors___-and-Monads/Alternatives/",
  "Functors___-Applicative-Functors___-and-Monads/Universes/",
  "Functors___-Applicative-Functors___-and-Monads/The-Complete-Definitions/",
  "Monad-Transformers/Combining-IO-and-Reader/",
  "Monad-Transformers/A-Monad-Construction-Kit/",
  "Monad-Transformers/Ordering-Monad-Transformers/",
  "Monad-Transformers/More-do-Features/",
  "Monad-Transformers/Additional-Conveniences/",
  "Programming-with-Dependent-Types/",
  "Programming-with-Dependent-Types/Indexed-Families/",
  "Programming-with-Dependent-Types/The-Universe-Design-Pattern/",
  "Programming-with-Dependent-Types/Worked-Example___-Typed-Queries/",
  "Programming-with-Dependent-Types/Indices___-Parameters___-and-Universe-Levels/",
  "Programming-with-Dependent-Types/Pitfalls-of-Programming-with-Dependent-Types/",
  "Interlude___-Tactics___-Induction___-and-Proofs/",
  "Programming___-Proving___-and-Performance/Tail-Recursion/",
  "Programming___-Proving___-and-Performance/Proving-Equivalence/",
  "Programming___-Proving___-and-Performance/Arrays-and-Termination/",
  "Programming___-Proving___-and-Performance/More-Inequalities/",
  "Programming___-Proving___-and-Performance/Bounded-Numbers/",
  "Programming___-Proving___-and-Performance/Insertion-Sort-and-Array-Mutation/",
  "Programming___-Proving___-and-Performance/Special-Types/",
] as const;

export const FPIL_NEWLY_COVERED_REPRESENTATIVE_PATHS: readonly string[] = [
  "Introduction/",
  "Getting-to-Know-Lean/Characters___-Strings___-and-Slices/",
  "Hello___-World___/Running-a-Program/",
  "Overloading-and-Type-Classes/Controlling-Instance-Search/",
  "Overloading-and-Type-Classes/Standard-Classes/",
  "Monads/Example___-Arithmetic-in-Monads/",
  "Functors___-Applicative-Functors___-and-Monads/The-Applicative-Contract/",
  "Monad-Transformers/Combining-IO-and-Reader/",
  "Monad-Transformers/More-do-Features/",
  "Programming-with-Dependent-Types/Worked-Example___-Typed-Queries/",
  "Programming___-Proving___-and-Performance/More-Inequalities/",
  "Programming___-Proving___-and-Performance/Bounded-Numbers/",
  "Programming___-Proving___-and-Performance/Special-Types/",
] as const;

export const FPIL_UNCOVERED_PATHS: readonly string[] = [
  "Acknowledgments/",
  "Getting-to-Know-Lean/Summary/",
  "Hello___-World___/Summary/",
  "Overloading-and-Type-Classes/Summary/",
  "Monads/Summary/",
  "Functors___-Applicative-Functors___-and-Monads/Summary/",
  "Monad-Transformers/Summary/",
  "Programming-with-Dependent-Types/Summary/",
  "Programming___-Proving___-and-Performance/Summary/",
  "Next-Steps/",
] as const;

export const CONTENT_TARGETS = {
  tpil4Concepts: 96,
  fpilConcepts: 95,
  totalConcepts: 191,
  totalAnimations: 764,
  bookSnippetsMin: 1350,
} as const;

export const ISOLATION_HEADERS: Readonly<Record<string, string>> = {
  "cross-origin-opener-policy": "same-origin",
  "cross-origin-embedder-policy": "require-corp",
  "cross-origin-resource-policy": "same-origin",
};

export const EXPECTED_HEADERS_TEXT = [
  "/*",
  "  Cross-Origin-Opener-Policy: same-origin",
  "  Cross-Origin-Embedder-Policy: require-corp",
  "  Cross-Origin-Resource-Policy: same-origin",
  "",
].join("\n");

export const DEDICATED_SITE_URLS: Readonly<Record<TargetSite, string>> = {
  hub: "https://lean-animated-docs.pages.dev/",
  tpil4: "https://tpil4-animated.pages.dev/",
  fpil: "https://fpil-animated.pages.dev/",
};

export const OFFICIAL_BOOK_ROOT_URLS: Readonly<Record<BookId, string>> = {
  tpil4: "https://leanprover.github.io/theorem_proving_in_lean4/",
  fpil: "https://lean-lang.org/functional_programming_in_lean/",
};

export const MV3_MANIFEST_CONTRACT = {
  manifestVersion: 3,
  requiredPermissions: ["storage", "sidePanel"] as readonly string[],
  coop: "same-origin",
  coep: "require-corp",
  hostPatterns: [
    "https://leanprover.github.io/theorem_proving_in_lean4/*",
    "https://lean-lang.org/theorem_proving_in_lean4/*",
    "https://lean-lang.org/functional_programming_in_lean/*",
    "https://leanprover.github.io/functional_programming_in_lean/*",
  ] as readonly string[],
} as const;

export const MV3_SIDEPANEL_TEST_IDS = {
  tabQed64: "sp-tab-qed64",
  tabAnimations: "sp-tab-animations",
  qed64Pane: "sp-qed64-pane",
  qed64Iframe: "sp-qed64-iframe",
  qed64Launch: "sp-qed64-launch",
} as const;

export const RESIZER_BOUNDS = {
  min: 380,
  max: 1040,
} as const;

export const DESKTOP_VIEWPORT = {
  width: 1440,
  height: 900,
} as const;

export const MOBILE_VIEWPORT = {
  width: 390,
  height: 844,
} as const;

export const MOBILE_MAX_OVERFLOW_PX = 4;

export const SITE_DIST_DIRS: Readonly<Record<TargetSite, string>> = {
  hub: "apps/web/dist",
  tpil4: "apps/web/dist-tpil4",
  fpil: "apps/web/dist-fpil",
};

export interface SyncedManifestReadingOrderItem {
  pagePath: string;
  slug: string;
  num: string;
  title: string;
}

export interface SyncedManifest {
  book: BookId;
  title: string;
  shortTitle: string;
  subtitle: string;
  officialRootUrl: string;
  licenseName: string;
  licenseUrl: string;
  attribution: string;
  syncedAt: string;
  pageCount: number;
  treeHash: string;
  toc: unknown[];
  readingOrder: SyncedManifestReadingOrderItem[];
  searchIndex: unknown[];
}

export interface SyncedPageSection {
  id: string;
  title: string;
  level: number;
}

export interface SyncedPageJson {
  book: BookId;
  pagePath: string;
  slug: string;
  num: string;
  title: string;
  officialUrl: string;
  contentHash: string;
  syncedAt: string;
  sections: SyncedPageSection[];
  runnableSnippets: Record<string, string>;
  snippetMeta: Record<string, unknown>;
  mainHtml: string;
}

export function getSyncedBookDir(repoRoot: string, book: BookId): string {
  return path.join(repoRoot, "apps/web/public/synced-books", book);
}

export function readSyncedManifest(
  repoRoot: string,
  book: BookId,
): SyncedManifest {
  const manifestPath = path.join(getSyncedBookDir(repoRoot, book), "manifest.json");
  return JSON.parse(fs.readFileSync(manifestPath, "utf8")) as SyncedManifest;
}

export function readSyncedPageJson(
  repoRoot: string,
  book: BookId,
  slug: string,
): SyncedPageJson {
  const pagePath = path.join(
    getSyncedBookDir(repoRoot, book),
    "pages",
    `${slug}.json`,
  );
  return JSON.parse(fs.readFileSync(pagePath, "utf8")) as SyncedPageJson;
}

export function listSyncedPageFiles(repoRoot: string, book: BookId): string[] {
  const pagesDir = path.join(getSyncedBookDir(repoRoot, book), "pages");
  return fs
    .readdirSync(pagesDir)
    .filter((name) => name.endsWith(".json"))
    .sort();
}

export interface StudioFixtureOptions {
  id?: string;
  book?: BookId;
  pagePath?: string;
  sectionId?: string;
  title?: string;
  caption?: string;
  analogy?: StudioAnalogyFrame;
  stepBadge?: string;
  steps?: StudioStepSpec[];
}

export function buildStudioExplanationFixture(
  options: StudioFixtureOptions = {},
): Record<string, unknown> {
  const id = options.id ?? "e2e-studio-fixture";
  const book = options.book ?? "tpil4";
  const pagePath = options.pagePath ?? "Dependent-Type-Theory/";
  const sectionId = options.sectionId ?? "simple-type-theory";
  const title = options.title ?? "E2E Live Studio Fixture";
  const caption = options.caption ?? "Every expression carries a verified type tag.";
  const steps: StudioStepSpec[] = options.steps ?? [
    {
      id: "step_one",
      caption,
      durationMs: 2400,
      highlightCode: "#check (42 : Nat)",
      leanCheck: "#check (42 : Nat)",
      funTip: "Think of types as shape-checked shipping labels.",
      ...(options.stepBadge ? { stepBadge: options.stepBadge } : {}),
      visual: {
        template: "typed-boxes",
        boxes: [
          {
            id: "v1",
            label: "42",
            typeBadge: "Nat",
            role: "value",
            highlight: true,
          },
          {
            id: "v2",
            label: "true",
            typeBadge: "Bool",
            role: "value",
            highlight: false,
          },
        ],
      },
    },
    {
      id: "step_two",
      caption: "Lean verifies every type annotation before code ever runs.",
      durationMs: 2400,
      highlightCode: "#check (true : Bool)",
      leanCheck: "#check (true : Bool)",
      funTip: "Type checking catches mismatches at compile time.",
      visual: {
        template: "typed-boxes",
        boxes: [
          {
            id: "v1",
            label: "42",
            typeBadge: "Nat",
            role: "value",
            highlight: false,
          },
          {
            id: "v2",
            label: "true",
            typeBadge: "Bool",
            role: "value",
            highlight: true,
          },
        ],
      },
    },
  ];

  const makeVariant = (personaLabel: string): Record<string, unknown> => ({
    kind: "scene",
    title: `${title} (${personaLabel})`,
    takeaway: `Takeaway for ${personaLabel}.`,
    ...(options.analogy ? { analogy: options.analogy } : {}),
    steps,
  });

  return {
    id,
    conceptTag: "E2E Fixture",
    summary: "Schema-valid explanation fixture for Studio JSON testing.",
    defaultPersona: "beginner",
    anchor: {
      book,
      pagePath,
      sectionId,
      quoteExact:
        '"Type theory" gets its name from the fact that every expression has an associated type.',
      fallbackIndex: 0,
    },
    variants: {
      beginner: {
        kind: "scene",
        title,
        takeaway: "Every value wears a checked type label.",
        ...(options.analogy ? { analogy: options.analogy } : {}),
        steps,
      },
      oop: makeVariant("OOP"),
      fp: makeVariant("FP"),
      prover: makeVariant("Prover"),
    },
  };
}
