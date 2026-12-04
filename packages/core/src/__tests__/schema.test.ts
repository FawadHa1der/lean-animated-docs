import { describe, expect, it } from "vitest";
import {
  AnalogyBridgeItemSchema,
  AnalogyFrameSchema,
  AnalogyIconSchema,
  AnimationAssetSchema,
  BalanceScaleTiltSchema,
  BalanceScaleVisualSchema,
  BouncerGateVisualSchema,
  DominoChainVisualSchema,
  KitchenAssemblyVisualSchema,
  ParagraphExplanationSchema,
  RealWorldLedgerVisualSchema,
  SceneStepSchema,
  ScopeCurtainVisualSchema,
  VendingMachineVisualSchema,
  VisualSpecSchema,
  VisualStateSchema,
  type AnalogyIcon,
  type VisualSpec,
  type VisualState
} from "../index.js";

const SAMPLE_BALANCE_SCALE: VisualState = {
  template: "balance-scale",
  title: "Reflexivity Scale",
  leftPan: { label: "Left", expr: "2 + 2", badge: "Nat" },
  rightPan: { label: "Right", expr: "4", badge: "Nat" },
  initialTilt: "balanced",
  steps: [
    {
      id: "eval",
      buttonLabel: "Simplify 2 + 2",
      leftExpr: "4",
      rightExpr: "4",
      tilt: "balanced",
      rule: "rfl",
      note: "Both pans reduce to identical value 4."
    }
  ],
  stamp: "≡ rfl"
};

const SAMPLE_VENDING_MACHINE: VisualState = {
  template: "vending-machine",
  mode: "curry",
  title: "Curried Drink Dispenser",
  machineLabel: "add : Nat → (Nat → Nat)",
  slots: [
    {
      id: "coin3",
      coinLabel: "3",
      coinType: "Nat",
      outputLabel: "add 3",
      outputType: "Nat → Nat",
      chuteShape: "mini-machine",
      note: "One coin dispenses a specialized +3 mini-machine."
    }
  ],
  activeSlot: 0,
  hint: "Click a coin slot to dispense"
};

const SAMPLE_BOUNCER_GATE: VisualState = {
  template: "bouncer-gate",
  title: "Positive Number VIP Gate",
  gateRule: "n > 0",
  scannerLabel: "Proof Scanner",
  visitors: [
    {
      id: "v5",
      name: "5",
      badge: "5 > 0 ✓",
      pass: true,
      verdict: "Admitted",
      reason: "5 carries a valid witness of 5 > 0."
    },
    {
      id: "v0",
      name: "0",
      badge: "0 > 0 ✗",
      pass: false,
      verdict: "Blocked",
      reason: "Zero cannot produce a proof of 0 > 0."
    }
  ],
  activeVisitor: 0
};

const SAMPLE_KITCHEN_ASSEMBLY: VisualState = {
  template: "kitchen-assembly",
  mode: "stack-vs-bowl",
  title: "Call Stack vs Mixing Bowl",
  stations: [
    {
      id: "s1",
      label: "Step 1",
      item: "acc = 1",
      status: "ok",
      note: "Accumulator stays in one bowl."
    },
    {
      id: "s2",
      label: "Step 2",
      item: "acc = 3",
      status: "warn",
      note: "Check overflow boundary."
    }
  ],
  comparison: {
    leftLabel: "Naive Stack",
    leftDepths: [1, 2, 3, 4],
    leftNote: "Plates pile up until base case.",
    rightLabel: "Tail-Rec Bowl",
    rightDepths: [1, 1, 1, 1],
    rightNote: "Constant O(1) depth."
  },
  interactiveStep: 0,
  hint: "Step through stations"
};

const SAMPLE_REAL_WORLD_LEDGER: VisualState = {
  template: "real-world-ledger",
  mode: "slice-window",
  title: "Zero-Copy String Slice Window",
  subtitle: "UTF-8 byte offsets over shared buffer",
  items: [
    {
      id: "i1",
      label: "Slice window",
      detail: "Points to bytes 0..5 without copying.",
      badge: "O(1)",
      active: true
    }
  ],
  sliceData: {
    fullText: "café",
    start: 0,
    end: 5,
    unitLabel: "UTF-8 bytes"
  },
  toggleA: "Slice",
  toggleB: "Copy",
  hint: "Inspect UTF-8 byte offsets"
};

const SAMPLE_SCOPE_CURTAIN: VisualState = {
  template: "scope-curtain",
  mode: "curtain",
  title: "Section Curtain",
  scenes: [
    {
      id: "outside",
      triggerLabel: "Outside section",
      contextItems: [],
      goalOrResult: "α is not in scope",
      note: "Empty context before entering the section."
    },
    {
      id: "inside",
      triggerLabel: "Inside section",
      focusedExpr: "variable (α : Type)",
      contextItems: [
        { name: "α", value: "Type", visible: true, highlight: true },
        { name: "hidden", value: "Nat", visible: false }
      ],
      goalOrResult: "def id' (x : α) := x",
      note: "Section variables open inside the curtain."
    }
  ],
  initialScene: 0,
  hint: "Open and close the curtain"
};

describe("@lad/core AnalogyFrameSchema, AnalogyBridgeItemSchema & AnalogyIconSchema", () => {
  it("accepts all 16 contract AnalogyIcon enum values and rejects unknown icons", () => {
    const allIcons: AnalogyIcon[] = [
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
    ];
    expect(AnalogyIconSchema.options).toEqual(allIcons);
    for (const icon of allIcons) {
      expect(AnalogyIconSchema.safeParse(icon).success).toBe(true);
    }
    expect(AnalogyIconSchema.safeParse("rocket").success).toBe(false);
    expect(AnalogyIconSchema.safeParse("").success).toBe(false);
  });

  it("validates minimal and full AnalogyFrame payloads", () => {
    const minimal = AnalogyFrameSchema.safeParse({
      world: "Corner Café",
      setting: "A barista follows orders written on slips."
    });
    expect(minimal.success).toBe(true);

    const oneBridge = AnalogyFrameSchema.safeParse({
      world: "Corner Café",
      setting: "Each slip is a recipe until the barista runs it.",
      icon: "kitchen",
      bridge: [{ realLife: "Order slip", inLean: "IO Unit" }]
    });
    expect(oneBridge.success).toBe(true);

    const fourBridge = AnalogyFrameSchema.safeParse({
      world: "Post Office",
      setting: "Parcels carry typed labels and stamps.",
      icon: "parcel",
      bridge: [
        { realLife: "Label", inLean: "Type", familiar: "Java interface" },
        { realLife: "Parcel", inLean: "Term", familiar: "Object instance" },
        { realLife: "Stamp", inLean: "Proof", familiar: "Unit test" },
        { realLife: "Clerk", inLean: "Type Checker" }
      ]
    });
    expect(fourBridge.success).toBe(true);
  });

  it("rejects invalid AnalogyFrame and AnalogyBridgeItem payloads", () => {
    expect(AnalogyFrameSchema.safeParse({ world: "", setting: "Valid" }).success).toBe(false);
    expect(AnalogyFrameSchema.safeParse({ world: "Valid", setting: "" }).success).toBe(false);
    expect(
      AnalogyFrameSchema.safeParse({ world: "W", setting: "S", icon: "unknown" }).success
    ).toBe(false);
    expect(
      AnalogyFrameSchema.safeParse({ world: "W", setting: "S", bridge: [] }).success
    ).toBe(false);
    expect(
      AnalogyFrameSchema.safeParse({
        world: "W",
        setting: "S",
        bridge: [
          { realLife: "a", inLean: "A" },
          { realLife: "b", inLean: "B" },
          { realLife: "c", inLean: "C" },
          { realLife: "d", inLean: "D" },
          { realLife: "e", inLean: "E" }
        ]
      }).success
    ).toBe(false);
    expect(
      AnalogyBridgeItemSchema.safeParse({ realLife: "", inLean: "Nat" }).success
    ).toBe(false);
    expect(
      AnalogyBridgeItemSchema.safeParse({ realLife: "Coin", inLean: "" }).success
    ).toBe(false);
  });
});

describe("@lad/core SceneStepSchema.stepBadge & DominoChainVisualSchema.customStatus", () => {
  it("accepts SceneStep with and without stepBadge and rejects empty stepBadge", () => {
    const baseStep = {
      id: "s1",
      caption: "Observe the scale",
      visual: SAMPLE_BALANCE_SCALE
    };
    const withoutBadge = SceneStepSchema.safeParse(baseStep);
    expect(withoutBadge.success).toBe(true);
    if (withoutBadge.success) {
      expect(withoutBadge.data.stepBadge).toBeUndefined();
    }

    const withBadge = SceneStepSchema.safeParse({
      ...baseStep,
      stepBadge: "1. Setup"
    });
    expect(withBadge.success).toBe(true);
    if (withBadge.success) {
      expect(withBadge.data.stepBadge).toBe("1. Setup");
    }

    expect(SceneStepSchema.safeParse({ ...baseStep, stepBadge: "" }).success).toBe(false);
  });

  it("accepts DominoChainVisual without, with partial, and with full customStatus", () => {
    const baseDomino = {
      template: "domino-chain" as const,
      title: "Well-Founded Countdown",
      baseLabel: "0 stops",
      stepRule: "n + 1 → n",
      dominoes: [{ label: "3" }, { label: "2" }, { label: "1" }]
    };

    expect(DominoChainVisualSchema.safeParse(baseDomino).success).toBe(true);
    expect(
      DominoChainVisualSchema.safeParse({
        ...baseDomino,
        customStatus: { pushed: "Reached 0 safely!" }
      }).success
    ).toBe(true);
    expect(
      DominoChainVisualSchema.safeParse({
        ...baseDomino,
        customStatus: {
          pushed: "Terminates at 0!",
          brokenBase: "Missing base case!",
          brokenStep: "Measure did not shrink!"
        }
      }).success
    ).toBe(true);
    expect(
      DominoChainVisualSchema.safeParse({
        ...baseDomino,
        customStatus: { pushed: 123 }
      }).success
    ).toBe(false);
  });
});

describe("@lad/core 6 new interactive visual template schemas", () => {
  it("validates BalanceScaleVisualSchema (minimal, full, and invalid cases)", () => {
    expect(BalanceScaleTiltSchema.options).toEqual(["left", "right", "balanced"]);
    expect(BalanceScaleVisualSchema.safeParse(SAMPLE_BALANCE_SCALE).success).toBe(true);

    const minimal = BalanceScaleVisualSchema.safeParse({
      template: "balance-scale",
      title: "Tilt Test",
      leftPan: { label: "L", expr: "a" },
      rightPan: { label: "R", expr: "b" },
      steps: [
        {
          id: "st1",
          buttonLabel: "Left heavy",
          leftExpr: "a + 1",
          rightExpr: "b",
          tilt: "left",
          rule: "add",
          note: "Tilts left"
        },
        {
          id: "st2",
          buttonLabel: "Right heavy",
          leftExpr: "a",
          rightExpr: "b + 1",
          tilt: "right",
          rule: "add",
          note: "Tilts right"
        }
      ]
    });
    expect(minimal.success).toBe(true);

    expect(
      BalanceScaleVisualSchema.safeParse({ ...SAMPLE_BALANCE_SCALE, steps: [] }).success
    ).toBe(false);
    expect(
      BalanceScaleVisualSchema.safeParse({ ...SAMPLE_BALANCE_SCALE, initialTilt: "flat" }).success
    ).toBe(false);
    expect(
      BalanceScaleVisualSchema.safeParse({
        ...SAMPLE_BALANCE_SCALE,
        steps: [{ ...SAMPLE_BALANCE_SCALE.steps[0], tilt: "up" }]
      }).success
    ).toBe(false);
    expect(
      BalanceScaleVisualSchema.safeParse({ ...SAMPLE_BALANCE_SCALE, title: "" }).success
    ).toBe(false);
    expect(
      BalanceScaleVisualSchema.safeParse({
        template: "balance-scale",
        title: "Missing right pan",
        leftPan: { label: "L", expr: "1" },
        steps: SAMPLE_BALANCE_SCALE.steps
      }).success
    ).toBe(false);
  });

  it("validates VendingMachineVisualSchema across all modes & chuteShapes", () => {
    expect(VendingMachineVisualSchema.safeParse(SAMPLE_VENDING_MACHINE).success).toBe(true);

    const modes = ["function", "curry", "dependent"] as const;
    const shapes = ["box", "capsule", "mini-machine", "ticket", "gem"] as const;
    for (const mode of modes) {
      for (const chuteShape of shapes) {
        const res = VendingMachineVisualSchema.safeParse({
          template: "vending-machine",
          mode,
          title: `Machine (${mode})`,
          machineLabel: "f",
          slots: [
            {
              id: "s1",
              coinLabel: "x",
              outputLabel: "f x",
              outputType: "Nat",
              chuteShape,
              note: "Dispensed"
            }
          ]
        });
        expect(res.success).toBe(true);
      }
    }

    expect(
      VendingMachineVisualSchema.safeParse({ ...SAMPLE_VENDING_MACHINE, mode: "factory" }).success
    ).toBe(false);
    expect(
      VendingMachineVisualSchema.safeParse({ ...SAMPLE_VENDING_MACHINE, slots: [] }).success
    ).toBe(false);
    expect(
      VendingMachineVisualSchema.safeParse({
        ...SAMPLE_VENDING_MACHINE,
        slots: [{ ...SAMPLE_VENDING_MACHINE.slots[0], chuteShape: "cone" }]
      }).success
    ).toBe(false);
    expect(
      VendingMachineVisualSchema.safeParse({ ...SAMPLE_VENDING_MACHINE, activeSlot: -1 }).success
    ).toBe(false);
    expect(
      VendingMachineVisualSchema.safeParse({ ...SAMPLE_VENDING_MACHINE, activeSlot: 1.5 }).success
    ).toBe(false);
  });

  it("validates BouncerGateVisualSchema (minimal, full, and invalid cases)", () => {
    expect(BouncerGateVisualSchema.safeParse(SAMPLE_BOUNCER_GATE).success).toBe(true);
    expect(
      BouncerGateVisualSchema.safeParse({
        template: "bouncer-gate",
        title: "Minimal Gate",
        gateRule: "Decidable P",
        visitors: [
          {
            id: "v1",
            name: "x",
            badge: "isTrue",
            pass: true,
            verdict: "In",
            reason: "Proof ok"
          }
        ]
      }).success
    ).toBe(true);

    expect(
      BouncerGateVisualSchema.safeParse({ ...SAMPLE_BOUNCER_GATE, visitors: [] }).success
    ).toBe(false);
    expect(
      BouncerGateVisualSchema.safeParse({ ...SAMPLE_BOUNCER_GATE, gateRule: "" }).success
    ).toBe(false);
    expect(
      BouncerGateVisualSchema.safeParse({ ...SAMPLE_BOUNCER_GATE, activeVisitor: -1 }).success
    ).toBe(false);
    expect(
      BouncerGateVisualSchema.safeParse({
        ...SAMPLE_BOUNCER_GATE,
        visitors: [{ ...SAMPLE_BOUNCER_GATE.visitors[0], pass: "yes" }]
      }).success
    ).toBe(false);
  });

  it("validates KitchenAssemblyVisualSchema across modes, statuses, and comparison", () => {
    expect(KitchenAssemblyVisualSchema.safeParse(SAMPLE_KITCHEN_ASSEMBLY).success).toBe(true);

    for (const mode of ["recipe", "parallel-belts", "stack-vs-bowl"] as const) {
      expect(
        KitchenAssemblyVisualSchema.safeParse({
          template: "kitchen-assembly",
          mode,
          title: `Kitchen ${mode}`,
          stations: [
            { id: "a", label: "Prep", item: "dough", status: "ok", note: "Good" },
            { id: "b", label: "Bake", item: "loaf", status: "warn", note: "Hot" },
            { id: "c", label: "Drop", item: "burnt", status: "fail", note: "Failed" }
          ]
        }).success
      ).toBe(true);
    }

    // Zero depth allowed in comparison
    expect(
      KitchenAssemblyVisualSchema.safeParse({
        ...SAMPLE_KITCHEN_ASSEMBLY,
        comparison: {
          ...SAMPLE_KITCHEN_ASSEMBLY.comparison!,
          leftDepths: [0, 1],
          rightDepths: [0]
        }
      }).success
    ).toBe(true);

    expect(
      KitchenAssemblyVisualSchema.safeParse({ ...SAMPLE_KITCHEN_ASSEMBLY, mode: "oven" }).success
    ).toBe(false);
    expect(
      KitchenAssemblyVisualSchema.safeParse({ ...SAMPLE_KITCHEN_ASSEMBLY, stations: [] }).success
    ).toBe(false);
    expect(
      KitchenAssemblyVisualSchema.safeParse({
        ...SAMPLE_KITCHEN_ASSEMBLY,
        stations: [{ ...SAMPLE_KITCHEN_ASSEMBLY.stations[0], status: "error" }]
      }).success
    ).toBe(false);
    expect(
      KitchenAssemblyVisualSchema.safeParse({
        ...SAMPLE_KITCHEN_ASSEMBLY,
        comparison: { ...SAMPLE_KITCHEN_ASSEMBLY.comparison!, leftDepths: [] }
      }).success
    ).toBe(false);
    expect(
      KitchenAssemblyVisualSchema.safeParse({
        ...SAMPLE_KITCHEN_ASSEMBLY,
        comparison: { ...SAMPLE_KITCHEN_ASSEMBLY.comparison!, rightDepths: [-1] }
      }).success
    ).toBe(false);
    expect(
      KitchenAssemblyVisualSchema.safeParse({
        ...SAMPLE_KITCHEN_ASSEMBLY,
        interactiveStep: -1
      }).success
    ).toBe(false);
  });

  it("validates RealWorldLedgerVisualSchema including UTF-8 byte offsets in sliceData", () => {
    expect(RealWorldLedgerVisualSchema.safeParse(SAMPLE_REAL_WORLD_LEDGER).success).toBe(true);

    // Note: "café".length is 4 (UTF-16), while UTF-8 byte end=5 > 4 — must be allowed!
    expect(SAMPLE_REAL_WORLD_LEDGER.sliceData?.fullText.length).toBe(4);
    expect(SAMPLE_REAL_WORLD_LEDGER.sliceData?.end).toBe(5);

    for (const mode of [
      "notebook-rc",
      "receipt-vs-board",
      "effect-layers",
      "slice-window"
    ] as const) {
      expect(
        RealWorldLedgerVisualSchema.safeParse({
          template: "real-world-ledger",
          mode,
          title: `Ledger ${mode}`,
          items: [{ id: "x", label: "Entry", detail: "Detail" }],
          sliceData: { fullText: "abc", start: 2, end: 2 }
        }).success
      ).toBe(true);
    }

    expect(
      RealWorldLedgerVisualSchema.safeParse({ ...SAMPLE_REAL_WORLD_LEDGER, mode: "heap" }).success
    ).toBe(false);
    expect(
      RealWorldLedgerVisualSchema.safeParse({ ...SAMPLE_REAL_WORLD_LEDGER, items: [] }).success
    ).toBe(false);
    expect(
      RealWorldLedgerVisualSchema.safeParse({
        ...SAMPLE_REAL_WORLD_LEDGER,
        sliceData: { fullText: "abc", start: -1, end: 2 }
      }).success
    ).toBe(false);
    expect(
      RealWorldLedgerVisualSchema.safeParse({
        ...SAMPLE_REAL_WORLD_LEDGER,
        sliceData: { fullText: "abc", start: 0, end: 2.5 }
      }).success
    ).toBe(false);
    expect(
      RealWorldLedgerVisualSchema.safeParse({
        ...SAMPLE_REAL_WORLD_LEDGER,
        sliceData: { fullText: "", start: 0, end: 0 }
      }).success
    ).toBe(false);
  });

  it("validates ScopeCurtainVisualSchema and explicitly accepts empty contextItems: []", () => {
    expect(ScopeCurtainVisualSchema.safeParse(SAMPLE_SCOPE_CURTAIN).success).toBe(true);

    for (const mode of ["curtain", "tactic-quest", "ast-zoom"] as const) {
      expect(
        ScopeCurtainVisualSchema.safeParse({
          template: "scope-curtain",
          mode,
          title: `Scope ${mode}`,
          scenes: [
            {
              id: "empty-ctx",
              triggerLabel: "Before intro",
              contextItems: [],
              goalOrResult: "∀ x, x = x",
              note: "Context starts empty."
            }
          ]
        }).success
      ).toBe(true);
    }

    expect(
      ScopeCurtainVisualSchema.safeParse({ ...SAMPLE_SCOPE_CURTAIN, mode: "spotlight" }).success
    ).toBe(false);
    expect(
      ScopeCurtainVisualSchema.safeParse({ ...SAMPLE_SCOPE_CURTAIN, scenes: [] }).success
    ).toBe(false);
    expect(
      ScopeCurtainVisualSchema.safeParse({ ...SAMPLE_SCOPE_CURTAIN, initialScene: -1 }).success
    ).toBe(false);
    expect(
      ScopeCurtainVisualSchema.safeParse({
        ...SAMPLE_SCOPE_CURTAIN,
        scenes: [
          {
            id: "bad-vis",
            triggerLabel: "Bad",
            contextItems: [{ name: "x", value: "Nat", visible: "yes" }],
            goalOrResult: "Nat",
            note: "Invalid visible type"
          }
        ]
      }).success
    ).toBe(false);
    expect(
      ScopeCurtainVisualSchema.safeParse({
        ...SAMPLE_SCOPE_CURTAIN,
        scenes: [
          {
            id: "empty-goal",
            triggerLabel: "Bad",
            contextItems: [],
            goalOrResult: "",
            note: "Empty goal"
          }
        ]
      }).success
    ).toBe(false);
  });
});

describe("@lad/core VisualStateSchema / VisualSpecSchema 21-template union", () => {
  it("exposes all 21 templates and aliases VisualSpecSchema to VisualStateSchema", () => {
    expect(VisualStateSchema.options.length).toBe(21);
    expect(VisualSpecSchema).toBe(VisualStateSchema);

    const newSamples: VisualSpec[] = [
      SAMPLE_BALANCE_SCALE,
      SAMPLE_VENDING_MACHINE,
      SAMPLE_BOUNCER_GATE,
      SAMPLE_KITCHEN_ASSEMBLY,
      SAMPLE_REAL_WORLD_LEDGER,
      SAMPLE_SCOPE_CURTAIN
    ];
    for (const sample of newSamples) {
      const a = VisualStateSchema.safeParse(sample);
      const b = VisualSpecSchema.safeParse(sample);
      expect(a.success).toBe(true);
      expect(b.success).toBe(true);
      if (a.success) {
        expect(a.data.template).toBe(sample.template);
      }
    }

    expect(
      VisualStateSchema.safeParse({ template: "unknown-world", title: "Nope" }).success
    ).toBe(false);
  });
});

describe("@lad/core backward compatibility of AnimationAssetSchema & ParagraphExplanationSchema", () => {
  it("parses legacy scene assets without analogy, stepBadge, or customStatus", () => {
    const legacyExplanation = {
      id: "legacy-demo",
      anchor: {
        book: "tpil4",
        pagePath: "Dependent-Type-Theory/",
        sectionId: "simple-type-theory",
        quoteExact: "Every expression in Lean has a type.",
        fallbackIndex: 0
      },
      conceptTag: "Types",
      summary: "Every expression carries a type.",
      variants: {
        beginner: {
          kind: "scene",
          title: "Legacy Scene",
          takeaway: "Types check shapes before running.",
          steps: [
            {
              id: "b1",
              caption: "A typed box.",
              visual: {
                template: "typed-boxes",
                boxes: [{ id: "x", label: "5", typeBadge: "Nat" }]
              }
            },
            {
              id: "b2",
              caption: "Legacy dominoes.",
              visual: {
                template: "domino-chain",
                title: "Induction",
                baseLabel: "0",
                stepRule: "n → n+1",
                dominoes: [{ label: "0" }, { label: "1" }, { label: "2" }]
              }
            }
          ]
        }
      }
    };

    const parsed = ParagraphExplanationSchema.safeParse(legacyExplanation);
    expect(parsed.success).toBe(true);
    if (parsed.success && parsed.data.variants.beginner?.kind === "scene") {
      expect(parsed.data.variants.beginner.analogy).toBeUndefined();
      expect(parsed.data.variants.beginner.steps[0]?.stepBadge).toBeUndefined();
    }
  });

  it("parses enriched scene assets with analogy, stepBadge, and new SVG world templates", () => {
    const enrichedScene = {
      kind: "scene",
      title: "Equivalence as a Balance Scale",
      takeaway: "Reflexivity balances expressions that compute to the same normal form.",
      analogy: {
        world: "Apothecary Balance Scale",
        setting: "Two pans stay level whenever both hold equal weights.",
        icon: "scale",
        bridge: [
          { realLife: "Left & Right pans", inLean: "a = b", familiar: "assertEquals" },
          { realLife: "Level beam stamp", inLean: "rfl" }
        ]
      },
      steps: [
        {
          id: "s1",
          stepBadge: "1. Weigh",
          caption: "Place 2 + 2 and 4 on opposite pans.",
          visual: SAMPLE_BALANCE_SCALE
        },
        {
          id: "s2",
          stepBadge: "2. Dispense",
          caption: "Try currying on the vending machine.",
          visual: SAMPLE_VENDING_MACHINE
        }
      ]
    };

    const parsed = AnimationAssetSchema.safeParse(enrichedScene);
    expect(parsed.success).toBe(true);
    if (parsed.success && parsed.data.kind === "scene") {
      expect(parsed.data.analogy?.icon).toBe("scale");
      expect(parsed.data.steps[0]?.stepBadge).toBe("1. Weigh");
    }
  });

  it("keeps non-scene AnimationAssetSchema kinds (video, lottie, gif) intact", () => {
    expect(
      AnimationAssetSchema.safeParse({
        kind: "video",
        title: "Demo",
        takeaway: "Video takeaway",
        src: "https://example.com/demo.mp4"
      }).success
    ).toBe(true);
    expect(
      AnimationAssetSchema.safeParse({
        kind: "lottie",
        title: "Lottie",
        takeaway: "Lottie takeaway",
        src: "https://example.com/anim.json"
      }).success
    ).toBe(true);
    expect(
      AnimationAssetSchema.safeParse({
        kind: "gif",
        title: "GIF",
        takeaway: "GIF takeaway",
        src: "https://example.com/anim.gif",
        alt: "Animated diagram"
      }).success
    ).toBe(true);
  });
});
