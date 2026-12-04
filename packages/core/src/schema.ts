import { z } from "zod";

export const PersonaIdSchema = z.enum(["beginner", "oop", "fp", "prover"]);
export type PersonaId = z.infer<typeof PersonaIdSchema>;

export const BookIdSchema = z.enum(["tpil4", "fpil"]);
export type BookId = z.infer<typeof BookIdSchema>;

export const TriggerModeSchema = z.enum(["hover-pin", "scroll-spy", "click-only"]);
export type TriggerMode = z.infer<typeof TriggerModeSchema>;

export const SemanticRoleSchema = z.enum([
  "type",
  "value",
  "prop",
  "proof",
  "effect",
  "neutral"
]);
export type SemanticRole = z.infer<typeof SemanticRoleSchema>;

/* ---------- 1. Typed Boxes ---------- */
export const TypedBoxItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  typeBadge: z.string(),
  value: z.string().optional(),
  role: SemanticRoleSchema.default("type"),
  highlight: z.boolean().optional(),
  muted: z.boolean().optional(),
  nested: z
    .array(
      z.object({
        label: z.string(),
        typeBadge: z.string().optional(),
        role: SemanticRoleSchema.default("value")
      })
    )
    .optional()
});

export const TypedBoxesVisualSchema = z.object({
  template: z.literal("typed-boxes"),
  boxes: z.array(TypedBoxItemSchema).min(1),
  arrows: z
    .array(
      z.object({
        from: z.string(),
        to: z.string(),
        label: z.string().optional(),
        dashed: z.boolean().optional()
      })
    )
    .optional(),
  callout: z.string().optional()
});

/* ---------- 2. Function Pipe ---------- */
export const FunctionPipeVisualSchema = z.object({
  template: z.literal("function-pipe"),
  machineName: z.string(),
  machineSignature: z.string(),
  input: z.object({
    label: z.string(),
    type: z.string(),
    stage: z.enum(["before", "entering", "inside", "consumed"])
  }),
  stages: z
    .array(
      z.object({
        label: z.string(),
        sublabel: z.string().optional(),
        active: z.boolean().optional(),
        role: SemanticRoleSchema.default("type")
      })
    )
    .min(1),
  output: z.object({
    label: z.string(),
    type: z.string(),
    visible: z.boolean(),
    role: SemanticRoleSchema.default("value")
  }),
  nestedMachineNote: z.string().optional(),
  interactiveInputs: z
    .array(
      z.object({
        label: z.string(),
        result: z.string(),
        note: z.string().optional()
      })
    )
    .optional()
});

/* ---------- 3. Proof Board (Paperproof-inspired) ---------- */
export const ProofBoardVisualSchema = z.object({
  template: z.literal("proof-board"),
  scopeLabel: z.string().optional(),
  hypotheses: z.array(
    z.object({
      name: z.string(),
      type: z.string(),
      fresh: z.boolean().optional(),
      used: z.boolean().optional(),
      dim: z.boolean().optional()
    })
  ),
  tactic: z
    .object({
      name: z.string(),
      note: z.string().optional(),
      active: z.boolean().optional()
    })
    .optional(),
  goals: z
    .array(
      z.object({
        expr: z.string(),
        status: z.enum(["open", "transforming", "solved"])
      })
    )
    .min(1)
});

/* ---------- 4. Curry-Howard Mirror ---------- */
export const CurryHowardVisualSchema = z.object({
  template: z.literal("curry-howard"),
  leftTitle: z.string(),
  rightTitle: z.string(),
  rows: z
    .array(
      z.object({
        leftCode: z.string(),
        leftLabel: z.string(),
        rightCode: z.string(),
        rightLabel: z.string(),
        active: z.boolean().optional()
      })
    )
    .min(1),
  bridgeLabel: z.string(),
  unified: z.boolean().optional()
});

/* ---------- 5. Mental Model Bridge ---------- */
export const MentalBridgeVisualSchema = z.object({
  template: z.literal("mental-bridge"),
  fromLang: z.string(),
  toLang: z.string().default("Lean 4"),
  fromCode: z.string(),
  toCode: z.string(),
  mappings: z
    .array(
      z.object({
        fromTerm: z.string(),
        toTerm: z.string(),
        note: z.string(),
        active: z.boolean().optional()
      })
    )
    .min(1),
  insightBanner: z.string().optional()
});

/* ---------- 6. Inductive Tree / Constructor Sorter ---------- */
export const InductiveTreeVisualSchema = z.object({
  template: z.literal("inductive-tree"),
  rootLabel: z.string(),
  rootType: z.string(),
  probe: z
    .object({
      label: z.string(),
      targetBranchIndex: z.number().int().min(0).optional()
    })
    .optional(),
  branches: z
    .array(
      z.object({
        ctor: z.string(),
        payload: z.string(),
        result: z.string().optional(),
        active: z.boolean().optional(),
        role: SemanticRoleSchema.default("value")
      })
    )
    .min(2)
});

/* ---------- 7. Monad Railway ---------- */
export const MonadRailwayVisualSchema = z.object({
  template: z.literal("monad-railway"),
  monadName: z.string(),
  happyLabel: z.string().default("Value Track"),
  bypassLabel: z.string().default("Short-Circuit Track"),
  stations: z
    .array(
      z.object({
        label: z.string(),
        op: z.string(),
        status: z.enum(["idle", "active", "pass", "short-circuit"])
      })
    )
    .min(2),
  token: z.object({
    label: z.string(),
    track: z.enum(["happy", "bypass"]),
    atStation: z.number().int().min(0)
  }),
  interactiveDetourAt: z.number().int().min(0).optional(),
  detourLabel: z.string().optional()
});

/* ---------- 8. Universe Tower ---------- */
export const UniverseTowerVisualSchema = z.object({
  template: z.literal("universe-tower"),
  levels: z
    .array(
      z.object({
        name: z.string(),
        subtitle: z.string(),
        items: z.array(z.string()).min(1),
        active: z.boolean().optional(),
        highlightItem: z.string().optional(),
        role: SemanticRoleSchema.optional()
      })
    )
    .min(2),
  elevator: z
    .object({
      term: z.string(),
      levelIndex: z.number().int().min(0),
      relationNote: z.string()
    })
    .optional()
});

/* ---------- 9. Shape Sorter (Playable Type-Checking Toy Box) ---------- */
export const ShapeSorterVisualSchema = z.object({
  template: z.literal("shape-sorter"),
  slotTitle: z.string(),
  slotShape: z.enum(["circle", "pill", "diamond", "hex", "carton"]).default("circle"),
  slotType: z.string(),
  slotHint: z.string(),
  role: SemanticRoleSchema.default("type"),
  pegs: z
    .array(
      z.object({
        id: z.string(),
        label: z.string(),
        typeName: z.string(),
        fits: z.boolean(),
        reaction: z.string(),
        selected: z.boolean().optional()
      })
    )
    .min(2)
    .max(5),
  cartonSlots: z.array(z.string()).optional(),
  promptHint: z.string().optional()
});

/* ---------- 10. Lock & Key (Propositions as Locks, Proofs as Keys) ---------- */
export const LockAndKeyVisualSchema = z.object({
  template: z.literal("lock-and-key"),
  mode: z
    .enum(["single", "and-vault", "or-door", "forge", "exists-chest", "forall-gate"])
    .default("single"),
  lockTitle: z.string(),
  lockExpr: z.string(),
  keys: z
    .array(
      z.object({
        id: z.string(),
        label: z.string(),
        fitsLabel: z.string(),
        inserted: z.boolean().optional(),
        role: SemanticRoleSchema.default("proof")
      })
    )
    .min(1)
    .max(3),
  unlocked: z.boolean(),
  stampText: z.string().optional(),
  witnessValue: z.string().optional(),
  visitors: z.array(z.string()).optional(),
  forgeOutput: z.string().optional(),
  funCaption: z.string().optional()
});

/* ---------- 11. Adapter Socket (Playable Type-Class Synthesizer) ---------- */
export const AdapterSocketVisualSchema = z.object({
  template: z.literal("adapter-socket"),
  socketName: z.string(),
  socketSignature: z.string(),
  callExample: z.string(),
  adapters: z
    .array(
      z.object({
        id: z.string(),
        typeName: z.string(),
        instanceName: z.string().optional(),
        behavior: z.string(),
        sampleResult: z.string(),
        available: z.boolean().default(true),
        selected: z.boolean().optional()
      })
    )
    .min(2)
    .max(5),
  promptHint: z.string().optional()
});

/* ---------- 12. Domino Chain (Playable Induction & Termination) ---------- */
export const DominoChainVisualSchema = z.object({
  template: z.literal("domino-chain"),
  title: z.string(),
  baseLabel: z.string(),
  stepRule: z.string(),
  dominoes: z
    .array(
      z.object({
        label: z.string(),
        note: z.string().optional(),
        fallen: z.boolean().optional(),
        highlight: z.boolean().optional()
      })
    )
    .min(3)
    .max(6),
  baseProved: z.boolean().default(true),
  stepProved: z.boolean().default(true),
  interactive: z.boolean().default(true),
  customStatus: z
    .object({
      pushed: z.string().optional(),
      brokenBase: z.string().optional(),
      brokenStep: z.string().optional()
    })
    .optional()
});
export type DominoChainVisual = z.infer<typeof DominoChainVisualSchema>;

/* ---------- 13. Dependent Dial (Playable Value-to-Type Morph) ---------- */
export const DependentDialVisualSchema = z.object({
  template: z.literal("dependent-dial"),
  title: z.string(),
  signature: z.string(),
  inputParam: z.string(),
  promptHint: z.string().optional(),
  cases: z
    .array(
      z.object({
        id: z.string(),
        inputValue: z.string(),
        inputBadge: z.string().optional(),
        resultingType: z.string(),
        sampleOutput: z.string(),
        note: z.string(),
        role: SemanticRoleSchema.default("type"),
        selected: z.boolean().optional()
      })
    )
    .min(2)
    .max(5)
});

/* ---------- 14. Rewrite Lens (Playable rw / simp / calc / Equality Stepper) ---------- */
export const RewriteLensVisualSchema = z.object({
  template: z.literal("rewrite-lens"),
  title: z.string(),
  goalBadge: z.string().optional(),
  promptHint: z.string().optional(),
  steps: z
    .array(
      z.object({
        id: z.string(),
        actionLabel: z.string(),
        ruleNote: z.string(),
        beforeExpr: z.string(),
        focusExpr: z.string(),
        afterExpr: z.string().default(""),
        status: z.enum(["start", "rewriting", "stuck", "proved"]).default("rewriting"),
        selected: z.boolean().optional()
      })
    )
    .min(2)
    .max(5)
});

/* ---------- 15. Memory & Effect Lab (RC In-Place, Array vs List, Transformer Order) ---------- */
export const MemoryLabVisualSchema = z.object({
  template: z.literal("memory-lab"),
  mode: z.enum(["refcount", "layout", "stack-order"]),
  title: z.string(),
  promptHint: z.string().optional(),
  cells: z.array(z.string()).optional(),
  mutateIndex: z.number().int().min(0).optional(),
  mutateValue: z.string().optional(),
  defaultShared: z.boolean().optional(),
  targetIndex: z.number().int().min(0).optional(),
  initialState: z.string().optional(),
  updatedState: z.string().optional(),
  successValue: z.string().optional(),
  errorLabel: z.string().optional(),
  defaultError: z.boolean().optional(),
  callout: z.string().optional()
});

/* ---------- Analogy Framing (Real-Life World & Micro-Bridge) ---------- */
export const AnalogyIconSchema = z.enum([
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
  "quest"
]);
export type AnalogyIcon = z.infer<typeof AnalogyIconSchema>;

export const AnalogyBridgeItemSchema = z.object({
  realLife: z.string().min(1),
  inLean: z.string().min(1),
  familiar: z.string().optional()
});
export type AnalogyBridgeItem = z.infer<typeof AnalogyBridgeItemSchema>;

export const AnalogyFrameSchema = z.object({
  world: z.string().min(1),
  setting: z.string().min(1),
  icon: AnalogyIconSchema.optional(),
  bridge: z.array(AnalogyBridgeItemSchema).min(1).max(4).optional()
});
export type AnalogyFrame = z.infer<typeof AnalogyFrameSchema>;

/* ---------- 16. Balance Scale (Equality, rfl, calc, simp, Laws) ---------- */
export const BalanceScaleTiltSchema = z.enum(["left", "right", "balanced"]);
export type BalanceScaleTilt = z.infer<typeof BalanceScaleTiltSchema>;

export const BalanceScaleVisualSchema = z.object({
  template: z.literal("balance-scale"),
  title: z.string().min(1),
  leftPan: z.object({
    label: z.string().min(1),
    expr: z.string().min(1),
    badge: z.string().optional()
  }),
  rightPan: z.object({
    label: z.string().min(1),
    expr: z.string().min(1),
    badge: z.string().optional()
  }),
  initialTilt: BalanceScaleTiltSchema.optional(),
  steps: z
    .array(
      z.object({
        id: z.string().min(1),
        buttonLabel: z.string().min(1),
        leftExpr: z.string().min(1),
        rightExpr: z.string().min(1),
        tilt: BalanceScaleTiltSchema,
        rule: z.string().min(1),
        note: z.string().min(1)
      })
    )
    .min(1),
  stamp: z.string().optional()
});
export type BalanceScaleVisual = z.infer<typeof BalanceScaleVisualSchema>;

/* ---------- 17. Vending Machine (Functions, Currying, Dependent Returns) ---------- */
export const VendingMachineVisualSchema = z.object({
  template: z.literal("vending-machine"),
  mode: z.enum(["function", "curry", "dependent"]),
  title: z.string().min(1),
  machineLabel: z.string().min(1),
  slots: z
    .array(
      z.object({
        id: z.string().min(1),
        coinLabel: z.string().min(1),
        coinType: z.string().optional(),
        outputLabel: z.string().min(1),
        outputType: z.string().min(1),
        chuteShape: z
          .enum(["box", "capsule", "mini-machine", "ticket", "gem"])
          .optional(),
        note: z.string().min(1)
      })
    )
    .min(1),
  activeSlot: z.number().int().min(0).optional(),
  hint: z.string().optional()
});
export type VendingMachineVisual = z.infer<typeof VendingMachineVisualSchema>;

/* ---------- 18. Bouncer Gate (Subtypes, Bounds, Decidable, ∀ / ¬) ---------- */
export const BouncerGateVisualSchema = z.object({
  template: z.literal("bouncer-gate"),
  title: z.string().min(1),
  gateRule: z.string().min(1),
  scannerLabel: z.string().optional(),
  visitors: z
    .array(
      z.object({
        id: z.string().min(1),
        name: z.string().min(1),
        badge: z.string().min(1),
        pass: z.boolean(),
        verdict: z.string().min(1),
        reason: z.string().min(1)
      })
    )
    .min(1),
  activeVisitor: z.number().int().min(0).optional()
});
export type BouncerGateVisual = z.infer<typeof BouncerGateVisualSchema>;

/* ---------- 19. Kitchen Assembly (do-Recipe, Parallel Belts, Stack vs Bowl) ---------- */
export const KitchenAssemblyVisualSchema = z.object({
  template: z.literal("kitchen-assembly"),
  mode: z.enum(["recipe", "parallel-belts", "stack-vs-bowl"]),
  title: z.string().min(1),
  stations: z
    .array(
      z.object({
        id: z.string().min(1),
        label: z.string().min(1),
        item: z.string().min(1),
        status: z.enum(["ok", "warn", "fail"]),
        note: z.string().min(1)
      })
    )
    .min(1),
  comparison: z
    .object({
      leftLabel: z.string().min(1),
      leftDepths: z.array(z.number().min(0)).min(1),
      leftNote: z.string().min(1),
      rightLabel: z.string().min(1),
      rightDepths: z.array(z.number().min(0)).min(1),
      rightNote: z.string().min(1)
    })
    .optional(),
  interactiveStep: z.number().int().min(0).optional(),
  hint: z.string().optional()
});
export type KitchenAssemblyVisual = z.infer<typeof KitchenAssemblyVisualSchema>;

/* ---------- 20. Real-World Ledger (Notebook RC, Receipt vs Board, Effects, Slices) ---------- */
export const RealWorldLedgerVisualSchema = z.object({
  template: z.literal("real-world-ledger"),
  mode: z.enum(["notebook-rc", "receipt-vs-board", "effect-layers", "slice-window"]),
  title: z.string().min(1),
  subtitle: z.string().optional(),
  items: z
    .array(
      z.object({
        id: z.string().min(1),
        label: z.string().min(1),
        detail: z.string().min(1),
        badge: z.string().optional(),
        active: z.boolean().optional()
      })
    )
    .min(1),
  sliceData: z
    .object({
      fullText: z.string().min(1),
      start: z.number().int().min(0),
      end: z.number().int().min(0),
      unitLabel: z.string().optional()
    })
    .optional(),
  toggleA: z.string().optional(),
  toggleB: z.string().optional(),
  hint: z.string().optional()
});
export type RealWorldLedgerVisual = z.infer<typeof RealWorldLedgerVisualSchema>;

/* ---------- 21. Scope Curtain (Sections/Namespaces, Tactic Quest, conv AST Zoom) ---------- */
export const ScopeCurtainVisualSchema = z.object({
  template: z.literal("scope-curtain"),
  mode: z.enum(["curtain", "tactic-quest", "ast-zoom"]),
  title: z.string().min(1),
  scenes: z
    .array(
      z.object({
        id: z.string().min(1),
        triggerLabel: z.string().min(1),
        focusedExpr: z.string().optional(),
        contextItems: z.array(
          z.object({
            name: z.string().min(1),
            value: z.string().min(1),
            visible: z.boolean(),
            highlight: z.boolean().optional()
          })
        ),
        goalOrResult: z.string().min(1),
        note: z.string().min(1)
      })
    )
    .min(1),
  initialScene: z.number().int().min(0).optional(),
  hint: z.string().optional()
});
export type ScopeCurtainVisual = z.infer<typeof ScopeCurtainVisualSchema>;

export const VisualStateSchema = z.discriminatedUnion("template", [
  TypedBoxesVisualSchema,
  FunctionPipeVisualSchema,
  ProofBoardVisualSchema,
  CurryHowardVisualSchema,
  MentalBridgeVisualSchema,
  InductiveTreeVisualSchema,
  MonadRailwayVisualSchema,
  UniverseTowerVisualSchema,
  ShapeSorterVisualSchema,
  LockAndKeyVisualSchema,
  AdapterSocketVisualSchema,
  DominoChainVisualSchema,
  DependentDialVisualSchema,
  RewriteLensVisualSchema,
  MemoryLabVisualSchema,
  BalanceScaleVisualSchema,
  VendingMachineVisualSchema,
  BouncerGateVisualSchema,
  KitchenAssemblyVisualSchema,
  RealWorldLedgerVisualSchema,
  ScopeCurtainVisualSchema
]);
export type VisualState = z.infer<typeof VisualStateSchema>;
export const VisualSpecSchema: typeof VisualStateSchema = VisualStateSchema;
export type VisualSpec = VisualState;
export type VisualTemplateId = VisualState["template"];

export const SceneStepSchema = z.object({
  id: z.string().min(1),
  caption: z.string().min(1),
  durationMs: z.number().int().min(800).max(12000).default(2800),
  highlightCode: z.string().optional(),
  leanCheck: z.string().optional(),
  funTip: z.string().optional(),
  stepBadge: z.string().min(1).optional(),
  visual: VisualStateSchema
});
export type SceneStep = z.infer<typeof SceneStepSchema>;

export const AnimationAssetSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("scene"),
    title: z.string().min(1),
    takeaway: z.string().min(1),
    analogy: AnalogyFrameSchema.optional(),
    steps: z.array(SceneStepSchema).min(2).max(8)
  }),
  z.object({
    kind: z.literal("video"),
    title: z.string().min(1),
    takeaway: z.string().min(1),
    src: z.string().url(),
    poster: z.string().url().optional()
  }),
  z.object({
    kind: z.literal("lottie"),
    title: z.string().min(1),
    takeaway: z.string().min(1),
    src: z.string().url()
  }),
  z.object({
    kind: z.literal("gif"),
    title: z.string().min(1),
    takeaway: z.string().min(1),
    src: z.string().url(),
    alt: z.string().min(1)
  })
]);
export type AnimationAsset = z.infer<typeof AnimationAssetSchema>;

export const ParagraphAnchorSchema = z.object({
  book: BookIdSchema,
  pagePath: z.string().min(1),
  sectionId: z.string().min(1),
  quoteExact: z.string().min(15),
  quotePrefix: z.string().optional(),
  fallbackIndex: z.number().int().min(0)
});
export type ParagraphAnchor = z.infer<typeof ParagraphAnchorSchema>;

export const ParagraphExplanationSchema = z.object({
  id: z.string().min(1),
  anchor: ParagraphAnchorSchema,
  conceptTag: z.string().min(1),
  summary: z.string().min(1),
  defaultPersona: PersonaIdSchema.default("beginner"),
  variants: z.object({
    beginner: AnimationAssetSchema.optional(),
    oop: AnimationAssetSchema.optional(),
    fp: AnimationAssetSchema.optional(),
    prover: AnimationAssetSchema.optional()
  })
});
export type ParagraphExplanation = z.infer<typeof ParagraphExplanationSchema>;

export interface BookPageMeta {
  book: BookId;
  pagePath: string;
  title: string;
  chapterLabel: string;
  officialUrl: string;
  licenseName: string;
  licenseUrl: string;
  attribution: string;
}

export interface TocHeading {
  id: string;
  title: string;
  level: number;
}

export interface BookTocNode {
  pagePath: string;
  slug: string;
  num: string;
  title: string;
  officialUrl: string;
  contentHash: string;
  sections: TocHeading[];
  children: BookTocNode[];
}

export interface BookSearchEntry {
  pagePath: string;
  slug: string;
  sectionId: string;
  pageTitle: string;
  sectionTitle: string;
  num: string;
  excerpt: string;
}

export interface BookManifest {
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
  toc: BookTocNode[];
  readingOrder: Array<{
    pagePath: string;
    slug: string;
    num: string;
    title: string;
  }>;
  searchIndex: BookSearchEntry[];
}

export type RunnableSnippetStatus =
  | "verified"
  | "expected-error"
  | "non-runnable";

export interface RunnableSnippetMeta {
  status: RunnableSnippetStatus;
  /** True when earlier page/chapter declarations or Lean Core helpers were prepended. */
  hasContext?: boolean;
  /** Set when a bare expression was wrapped in `#eval` or `#check` to run standalone. */
  wrapped?: "eval" | "check";
}

export interface SyncedBookPage {
  book: BookId;
  pagePath: string;
  slug: string;
  num: string;
  title: string;
  officialUrl: string;
  contentHash: string;
  syncedAt: string;
  sections: TocHeading[];
  runnableSnippets: Record<string, string>;
  snippetMeta?: Record<string, RunnableSnippetMeta>;
  mainHtml: string;
}
