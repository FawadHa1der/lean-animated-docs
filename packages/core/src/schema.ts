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
  nestedMachineNote: z.string().optional()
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
  })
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

export const VisualStateSchema = z.discriminatedUnion("template", [
  TypedBoxesVisualSchema,
  FunctionPipeVisualSchema,
  ProofBoardVisualSchema,
  CurryHowardVisualSchema,
  MentalBridgeVisualSchema,
  InductiveTreeVisualSchema,
  MonadRailwayVisualSchema,
  UniverseTowerVisualSchema
]);
export type VisualState = z.infer<typeof VisualStateSchema>;
export type VisualTemplateId = VisualState["template"];

export const SceneStepSchema = z.object({
  id: z.string().min(1),
  caption: z.string().min(1),
  durationMs: z.number().int().min(800).max(12000).default(2800),
  highlightCode: z.string().optional(),
  leanCheck: z.string().optional(),
  visual: VisualStateSchema
});
export type SceneStep = z.infer<typeof SceneStepSchema>;

export const AnimationAssetSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("scene"),
    title: z.string().min(1),
    takeaway: z.string().min(1),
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
