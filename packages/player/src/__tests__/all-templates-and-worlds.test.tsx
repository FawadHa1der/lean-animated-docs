import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  VisualStateSchema,
  type PersonaId,
  type VisualState,
  type VisualTemplateId
} from "@lad/core";
import { VisualRenderer } from "../index.js";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

interface MountedView {
  container: HTMLDivElement;
  root: Root;
  rerender: (node: React.ReactElement) => void;
}

const mountedViews: MountedView[] = [];

function mount(node: React.ReactElement): MountedView {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(node);
  });
  const handle: MountedView = {
    container,
    root,
    rerender: (nextNode) => {
      act(() => {
        root.render(nextNode);
      });
    }
  };
  mountedViews.push(handle);
  return handle;
}

function clickEl(el: Element): void {
  act(() => {
    if (el instanceof HTMLElement) {
      el.click();
    } else {
      el.dispatchEvent(
        new MouseEvent("click", { bubbles: true, cancelable: true })
      );
    }
  });
}

function findSmilNodes(root: ParentNode): Element[] {
  return Array.from(root.querySelectorAll("*")).filter((el) =>
    /^(animate|animatemotion|animatetransform)$/i.test(el.tagName)
  );
}

afterEach(() => {
  while (mountedViews.length > 0) {
    const view = mountedViews.pop()!;
    act(() => {
      view.root.unmount();
    });
    view.container.remove();
  }
  vi.restoreAllMocks();
});

function parseVisual(input: unknown): VisualState {
  return VisualStateSchema.parse(input);
}

/* ---------- Canonical Zod-validated fixtures for all 21 templates ---------- */

const BALANCE_SCALE_VISUAL = parseVisual({
  template: "balance-scale",
  title: "Balancing `a + 0 = a`",
  leftPan: { label: "Left side", expr: "a + 0", badge: "Start" },
  rightPan: { label: "Right side", expr: "a", badge: "Target" },
  initialTilt: "left",
  stamp: "≡ rfl",
  steps: [
    {
      id: "add_zero",
      buttonLabel: "Apply Nat.add_zero",
      leftExpr: "a",
      rightExpr: "a",
      tilt: "balanced",
      rule: "Nat.add_zero",
      note: "Both pans reduce to identical `a`, leveling the beam."
    },
    {
      id: "overload_right",
      buttonLabel: "Add +1 on right",
      leftExpr: "a",
      rightExpr: "a + 1",
      tilt: "right",
      rule: "Imbalanced",
      note: "Adding weight only on the right tilts the scale right."
    }
  ]
});

const VENDING_FUNCTION_VISUAL = parseVisual({
  template: "vending-machine",
  mode: "function",
  title: "Doubler Dispenser",
  machineLabel: "double : Nat → Nat",
  activeSlot: 0,
  hint: "Drop any coin to dispense its doubled value.",
  slots: [
    {
      id: "s3",
      coinLabel: "3",
      coinType: "Nat",
      outputLabel: "6",
      outputType: "Nat",
      chuteShape: "box",
      note: "Coin 3 dispenses 6."
    },
    {
      id: "s7",
      coinLabel: "7",
      coinType: "Nat",
      outputLabel: "14",
      outputType: "Nat",
      chuteShape: "capsule",
      note: "Coin 7 dispenses 14."
    }
  ]
});

const VENDING_CURRY_VISUAL = parseVisual({
  template: "vending-machine",
  mode: "curry",
  title: "Curried Adder Machine",
  machineLabel: "add : Nat → (Nat → Nat)",
  slots: [
    {
      id: "c5",
      coinLabel: "5",
      coinType: "Nat",
      outputLabel: "add 5",
      outputType: "Nat → Nat",
      note: "Drops a mini-machine waiting for the second number."
    },
    {
      id: "c10",
      coinLabel: "10",
      coinType: "Nat",
      outputLabel: "add 10",
      outputType: "Nat → Nat",
      chuteShape: "ticket",
      note: "Custom ticket chute for add 10."
    }
  ]
});

const VENDING_DEPENDENT_VISUAL = parseVisual({
  template: "vending-machine",
  mode: "dependent",
  title: "Morphing Chute Machine",
  machineLabel: "pick : (b : Bool) → if b then Nat else String",
  slots: [
    {
      id: "dt",
      coinLabel: "true",
      coinType: "Bool",
      outputLabel: "42",
      outputType: "Nat",
      note: "Default gem chute for dependent mode."
    },
    {
      id: "df",
      coinLabel: "false",
      coinType: "Bool",
      outputLabel: "\"hi\"",
      outputType: "String",
      chuteShape: "mini-machine",
      note: "Explicit mini-machine chute."
    }
  ]
});

const BOUNCER_GATE_VISUAL = parseVisual({
  template: "bouncer-gate",
  title: "Positive Number VIP Gate",
  gateRule: "n > 0",
  activeVisitor: 0,
  visitors: [
    {
      id: "v5",
      name: "5",
      badge: "5 > 0 ✓",
      pass: true,
      verdict: "Welcome in!",
      reason: "5 satisfies the proof predicate n > 0."
    },
    {
      id: "v0",
      name: "0",
      badge: "0 > 0 ?",
      pass: false,
      verdict: "Bounced at the rope!",
      reason: "Zero cannot produce a proof of 0 > 0."
    }
  ]
});

const KITCHEN_RECIPE_VISUAL = parseVisual({
  template: "kitchen-assembly",
  mode: "recipe",
  title: "Option do-Notation Kitchen",
  interactiveStep: 0,
  stations: [
    {
      id: "chop",
      label: "Chop Onions",
      item: "diced",
      status: "ok",
      note: "Fresh onions prepared."
    },
    {
      id: "sauce",
      label: "Find Saffron",
      item: "none",
      status: "fail",
      note: "Pantry empty — recipe halts here!"
    },
    {
      id: "plate",
      label: "Plate Dish",
      item: "skipped",
      status: "ok",
      note: "Never reached because the prior station failed."
    }
  ]
});

const KITCHEN_PARALLEL_VISUAL = parseVisual({
  template: "kitchen-assembly",
  mode: "parallel-belts",
  title: "Validate Parallel Prep Lanes",
  stations: [
    {
      id: "name",
      label: "Check Name",
      item: "\"Ada\"",
      status: "ok",
      note: "Name is non-empty."
    },
    {
      id: "age",
      label: "Check Age",
      item: "-5",
      status: "fail",
      note: "Age must be non-negative."
    },
    {
      id: "zip",
      label: "Check Zip",
      item: "000",
      status: "warn",
      note: "Short postal code warning."
    }
  ]
});

const KITCHEN_STACK_VS_BOWL_VISUAL = parseVisual({
  template: "kitchen-assembly",
  mode: "stack-vs-bowl",
  title: "Naive Recursion vs Tail-Recursive Bowl",
  stations: [
    {
      id: "st1",
      label: "Step 1",
      item: "xs = [1..12]",
      status: "ok",
      note: "Initial call."
    },
    {
      id: "st2",
      label: "Step 2",
      item: "xs = [2..12]",
      status: "warn",
      note: "Stack keeps piling plates while bowl stays constant."
    }
  ],
  comparison: {
    leftLabel: "Stacked Plates (Naive)",
    leftDepths: [1, 5, 12],
    leftNote: "Each recursive call adds another pending frame.",
    rightLabel: "One Mixing Bowl (Tail-Rec)",
    rightDepths: [1, 1, 1],
    rightNote: "Accumulator reuses the exact same single bowl."
  }
});

const LEDGER_NOTEBOOK_RC_VISUAL = parseVisual({
  template: "real-world-ledger",
  mode: "notebook-rc",
  title: "Shared Notebook Reuse",
  subtitle: "When nobody else holds a bookmark, edit the page directly.",
  items: [
    {
      id: "i1",
      label: "Page 1",
      detail: "Solo owner updates line 2 in place.",
      badge: "1 bookmark",
      active: true
    },
    {
      id: "i2",
      label: "Page 2",
      detail: "Second reader triggers a safe photocopy.",
      badge: "2 bookmarks"
    }
  ]
});

const LEDGER_RECEIPT_VISUAL = parseVisual({
  template: "real-world-ledger",
  mode: "receipt-vs-board",
  title: "Layer Order Matters on Failure",
  items: [
    {
      id: "r1",
      label: "Checkout Receipt",
      detail: "Error voids the whole receipt — state rolls back.",
      badge: "Rollback",
      active: true
    },
    {
      id: "r2",
      label: "Dry-Erase Board",
      detail: "Error stops the job, but notes on the board remain.",
      badge: "Keep Log"
    }
  ]
});

const LEDGER_EFFECT_LAYERS_VISUAL = parseVisual({
  template: "real-world-ledger",
  mode: "effect-layers",
  title: "Peelable Effect Cake",
  items: [
    {
      id: "e1",
      label: "Config Frosting",
      detail: "Read-only environment layer.",
      badge: "Reader"
    },
    {
      id: "e2",
      label: "Error Sponge",
      detail: "Short-circuit failure layer.",
      badge: "Except",
      active: true
    },
    {
      id: "e3",
      label: "Notebook Base",
      detail: "Threaded state layer.",
      badge: "State"
    }
  ]
});

const LEDGER_SLICE_WINDOW_VISUAL = parseVisual({
  template: "real-world-ledger",
  mode: "slice-window",
  title: "UTF-8 Bookmark Window",
  items: [
    {
      id: "sl1",
      label: "Zero-copy slice",
      detail: "Moves two bookmarks instead of copying text.",
      active: true
    }
  ],
  sliceData: {
    fullText: "café🚀!",
    start: 3,
    end: 9,
    unitLabel: "UTF-8 bytes"
  }
});

const SCOPE_CURTAIN_VISUAL = parseVisual({
  template: "scope-curtain",
  mode: "curtain",
  title: "Section Variable Scope",
  initialScene: 0,
  scenes: [
    {
      id: "closed",
      triggerLabel: "Before section",
      contextItems: [
        { name: "α", value: "Type", visible: false },
        { name: "x", value: "α", visible: false }
      ],
      goalOrResult: "Outside section",
      note: "Curtains closed: section variables are not in scope."
    },
    {
      id: "partial",
      triggerLabel: "Inside section",
      contextItems: [
        { name: "α", value: "Type", visible: true, highlight: true },
        { name: "secret", value: "Nat", visible: false }
      ],
      goalOrResult: "α is available",
      note: "Only active section variables peek through the curtain."
    },
    {
      id: "open",
      triggerLabel: "Open all",
      contextItems: [
        { name: "α", value: "Type", visible: true, highlight: true },
        { name: "x", value: "α", visible: true }
      ],
      goalOrResult: "All variables visible",
      note: "Curtains fully drawn open."
    },
    {
      id: "empty",
      triggerLabel: "Empty stage",
      contextItems: [],
      goalOrResult: "Empty context",
      note: "No local declarations at all."
    }
  ]
});

const SCOPE_TACTIC_QUEST_VISUAL = parseVisual({
  template: "scope-curtain",
  mode: "tactic-quest",
  title: "Tactic Quest Inventory",
  scenes: [
    {
      id: "q1",
      triggerLabel: "intro h",
      contextItems: [
        { name: "h", value: "p ∧ q", visible: true, highlight: true },
        { name: "old", value: "r", visible: false }
      ],
      goalOrResult: "⊢ q ∧ p",
      note: "Hypothesis h enters active inventory."
    }
  ]
});

const SCOPE_AST_ZOOM_VISUAL = parseVisual({
  template: "scope-curtain",
  mode: "ast-zoom",
  title: "conv Magnifying Lens",
  scenes: [
    {
      id: "z1",
      triggerLabel: "lhs; arg 2",
      focusedExpr: "a + 0",
      contextItems: [
        { name: "focus", value: "a + 0", visible: true, highlight: true }
      ],
      goalOrResult: "a + (a + 0) = a + a",
      note: "Zoomed straight onto the inner `a + 0` subterm."
    }
  ]
});

/* ---------- Canonical fixtures for the other 15 templates ---------- */

const ALL_21_FIXTURES: ReadonlyArray<{
  template: VisualTemplateId;
  expectedTestId: string;
  visual: VisualState;
  hasSmilWhenEnabled: boolean;
}> = [
  {
    template: "typed-boxes",
    expectedTestId: "lad-tpl-typed-boxes",
    hasSmilWhenEnabled: true,
    visual: parseVisual({
      template: "typed-boxes",
      boxes: [
        { id: "n", label: "42", typeBadge: "Nat", role: "value", highlight: true },
        { id: "t", label: "Nat", typeBadge: "Type", role: "type" }
      ],
      arrows: [{ from: "n", to: "t", label: "has type" }]
    })
  },
  {
    template: "function-pipe",
    expectedTestId: "lad-tpl-function-pipe",
    hasSmilWhenEnabled: true,
    visual: parseVisual({
      template: "function-pipe",
      machineName: "succ",
      machineSignature: "Nat → Nat",
      input: { label: "4", type: "Nat", stage: "entering" },
      stages: [{ label: "+ 1", active: true, role: "type" }],
      output: { label: "5", type: "Nat", visible: true, role: "value" },
      interactiveInputs: [
        { label: "0", result: "1", note: "0 + 1 = 1" },
        { label: "9", result: "10", note: "9 + 1 = 10" }
      ]
    })
  },
  {
    template: "proof-board",
    expectedTestId: "lad-tpl-proof-board",
    hasSmilWhenEnabled: false,
    visual: parseVisual({
      template: "proof-board",
      hypotheses: [{ name: "hp", type: "p", fresh: true }],
      tactic: { name: "exact hp", active: true },
      goals: [{ expr: "p", status: "solved" }]
    })
  },
  {
    template: "curry-howard",
    expectedTestId: "lad-tpl-curry-howard",
    hasSmilWhenEnabled: false,
    visual: parseVisual({
      template: "curry-howard",
      leftTitle: "Programs",
      rightTitle: "Proofs",
      rows: [
        {
          leftCode: "α → β",
          leftLabel: "Function",
          rightCode: "P → Q",
          rightLabel: "Implication",
          active: true
        }
      ],
      bridgeLabel: "Same lambda calculus",
      unified: true
    })
  },
  {
    template: "mental-bridge",
    expectedTestId: "lad-tpl-mental-bridge",
    hasSmilWhenEnabled: false,
    visual: parseVisual({
      template: "mental-bridge",
      fromLang: "TypeScript",
      toLang: "Lean 4",
      fromCode: "const f = (x: number) => x + 1;",
      toCode: "def f (x : Nat) : Nat := x + 1",
      mappings: [
        { fromTerm: "number", toTerm: "Nat", note: "Non-negative integers", active: true }
      ]
    })
  },
  {
    template: "inductive-tree",
    expectedTestId: "lad-tpl-inductive-tree",
    hasSmilWhenEnabled: true,
    visual: parseVisual({
      template: "inductive-tree",
      rootLabel: "Nat",
      rootType: "Type",
      probe: { label: "Nat.succ 2", targetBranchIndex: 1 },
      branches: [
        { ctor: "zero", payload: "Nat", result: "0", role: "value" },
        { ctor: "succ", payload: "Nat → Nat", result: "n + 1", active: true, role: "type" }
      ]
    })
  },
  {
    template: "monad-railway",
    expectedTestId: "lad-tpl-monad-railway",
    hasSmilWhenEnabled: true,
    visual: parseVisual({
      template: "monad-railway",
      monadName: "Option",
      stations: [
        { label: "Parse", op: "toNat?", status: "pass" },
        { label: "Lookup", op: "get?", status: "short-circuit" },
        { label: "Format", op: "toString", status: "idle" }
      ],
      token: { label: "none", track: "bypass", atStation: 1 },
      interactiveDetourAt: 1
    })
  },
  {
    template: "universe-tower",
    expectedTestId: "lad-tpl-universe-tower",
    hasSmilWhenEnabled: false,
    visual: parseVisual({
      template: "universe-tower",
      levels: [
        { name: "Type 0", subtitle: "Everyday types", items: ["Nat", "Bool"], active: true },
        { name: "Type 1", subtitle: "Types of types", items: ["Type 0"] }
      ]
    })
  },
  {
    template: "shape-sorter",
    expectedTestId: "lad-shape-sorter",
    hasSmilWhenEnabled: false,
    visual: parseVisual({
      template: "shape-sorter",
      slotTitle: "Nat Slot",
      slotShape: "circle",
      slotType: "Nat",
      slotHint: "Whole numbers >= 0",
      pegs: [
        { id: "p1", label: "42", typeName: "Nat", fits: true, reaction: "Fits!", selected: true },
        { id: "p2", label: "true", typeName: "Bool", fits: false, reaction: "Bonk!" }
      ]
    })
  },
  {
    template: "lock-and-key",
    expectedTestId: "lad-lock-and-key",
    hasSmilWhenEnabled: false,
    visual: parseVisual({
      template: "lock-and-key",
      mode: "single",
      lockTitle: "Goal P",
      lockExpr: "p : Prop",
      keys: [{ id: "k1", label: "hp", fitsLabel: "hp : p", inserted: true }],
      unlocked: true
    })
  },
  {
    template: "adapter-socket",
    expectedTestId: "lad-adapter-socket",
    hasSmilWhenEnabled: false,
    visual: parseVisual({
      template: "adapter-socket",
      socketName: "Add α",
      socketSignature: "add : α → α → α",
      callExample: "x + y",
      adapters: [
        {
          id: "nat",
          typeName: "Nat",
          instanceName: "instAddNat",
          behavior: "Adds natural numbers",
          sampleResult: "5",
          available: true,
          selected: true
        },
        {
          id: "bool",
          typeName: "Bool",
          behavior: "Missing",
          sampleResult: "Error",
          available: false
        }
      ]
    })
  },
  {
    template: "domino-chain",
    expectedTestId: "lad-domino-chain",
    hasSmilWhenEnabled: false,
    visual: parseVisual({
      template: "domino-chain",
      title: "Nat Induction",
      baseLabel: "P 0",
      stepRule: "P n → P (n + 1)",
      dominoes: [
        { label: "0", fallen: true },
        { label: "1", fallen: true },
        { label: "2", fallen: true }
      ]
    })
  },
  {
    template: "dependent-dial",
    expectedTestId: "lad-dependent-dial",
    hasSmilWhenEnabled: true,
    visual: parseVisual({
      template: "dependent-dial",
      title: "Bool-Indexed Type",
      signature: "(b : Bool) → if b then Nat else String",
      inputParam: "b",
      cases: [
        {
          id: "c_true",
          inputValue: "true",
          resultingType: "Nat",
          sampleOutput: "42",
          note: "True selects Nat",
          selected: true
        },
        {
          id: "c_false",
          inputValue: "false",
          resultingType: "String",
          sampleOutput: "\"ok\"",
          note: "False selects String"
        }
      ]
    })
  },
  {
    template: "rewrite-lens",
    expectedTestId: "lad-rewrite-lens",
    hasSmilWhenEnabled: false,
    visual: parseVisual({
      template: "rewrite-lens",
      title: "rw [h]",
      steps: [
        {
          id: "rw0",
          actionLabel: "Start",
          ruleNote: "Goal before rewrite",
          beforeExpr: "a + ",
          focusExpr: "b",
          afterExpr: " = a + c",
          status: "start",
          selected: true
        },
        {
          id: "rw1",
          actionLabel: "rw [h]",
          ruleNote: "Replace b with c",
          beforeExpr: "a + ",
          focusExpr: "c",
          afterExpr: " = a + c",
          status: "proved"
        }
      ]
    })
  },
  {
    template: "memory-lab",
    expectedTestId: "lad-memory-lab",
    hasSmilWhenEnabled: false,
    visual: parseVisual({
      template: "memory-lab",
      mode: "refcount",
      title: "Reference Count Lab",
      cells: ["10", "20", "30"],
      mutateIndex: 1,
      mutateValue: "99"
    })
  },
  {
    template: "balance-scale",
    expectedTestId: "lad-balance-scale",
    hasSmilWhenEnabled: false, // becomes true once balanced (tested separately too)
    visual: BALANCE_SCALE_VISUAL
  },
  {
    template: "vending-machine",
    expectedTestId: "lad-vending-machine",
    hasSmilWhenEnabled: true,
    visual: VENDING_FUNCTION_VISUAL
  },
  {
    template: "bouncer-gate",
    expectedTestId: "lad-bouncer-gate",
    hasSmilWhenEnabled: true,
    visual: BOUNCER_GATE_VISUAL
  },
  {
    template: "kitchen-assembly",
    expectedTestId: "lad-kitchen-assembly",
    hasSmilWhenEnabled: true,
    visual: KITCHEN_PARALLEL_VISUAL
  },
  {
    template: "real-world-ledger",
    expectedTestId: "lad-real-world-ledger",
    hasSmilWhenEnabled: true,
    visual: LEDGER_NOTEBOOK_RC_VISUAL
  },
  {
    template: "scope-curtain",
    expectedTestId: "lad-scope-curtain",
    hasSmilWhenEnabled: true,
    visual: SCOPE_CURTAIN_VISUAL
  }
];

describe("All 21 Visual Templates — Parity & Exact data-testid Registry", () => {
  it("covers all 21 VisualStateSchema union templates with exact root data-testid attributes", () => {
    expect(ALL_21_FIXTURES).toHaveLength(21);
    const schemaTemplates = new Set(
      VisualStateSchema.options.map((opt) => opt.shape.template.value)
    );
    const fixtureTemplates = new Set(ALL_21_FIXTURES.map((f) => f.template));
    expect(fixtureTemplates).toEqual(schemaTemplates);

    for (const entry of ALL_21_FIXTURES) {
      const { container } = mount(
        <VisualRenderer visual={entry.visual} persona="beginner" />
      );
      const rootEl = container.querySelector(
        `[data-testid="${entry.expectedTestId}"]`
      );
      expect(
        rootEl,
        `Template "${entry.template}" must render [data-testid="${entry.expectedTestId}"]`
      ).not.toBeNull();
    }
  });
});

describe("Six Illustrated Real-Life SVG Worlds — Deep Interactive Behavior", () => {
  it("BalanceScale tilts, levels beam to 0deg on step click with balanced stamp, and resets cleanly", () => {
    const onInteract = vi.fn();
    const { container } = mount(
      <VisualRenderer
        visual={BALANCE_SCALE_VISUAL}
        persona="beginner"
        onInteract={onInteract}
      />
    );

    const root = container.querySelector('[data-testid="lad-balance-scale"]')!;
    expect(root.getAttribute("data-tilt")).toBe("left");
    const beam = container.querySelector<SVGGElement>(".lad-bs-beam-g")!;
    expect(beam.style.transform).toContain("rotate(-10deg)");
    const pans = Array.from(container.querySelectorAll<SVGGElement>(".lad-bs-pan-g"));
    expect(pans).toHaveLength(2);
    expect(pans[0]!.style.transform).toContain("rotate(10deg)");

    const status = container.querySelector('[data-testid="lad-bs-status"]')!;
    expect(status.classList.contains("is-warn")).toBe(true);
    expect(container.querySelector(".lad-bs-celebrate")).toBeNull();
    expect(container.querySelector(".lad-world-stamp-chip")).toBeNull();

    const stepBtns = Array.from(
      container.querySelectorAll<HTMLButtonElement>(
        '[role="group"][aria-label="Balance scale steps"] button.lad-world-btn'
      )
    );
    expect(stepBtns).toHaveLength(2);
    clickEl(stepBtns[0]!);

    expect(onInteract).toHaveBeenCalledTimes(1);
    expect(root.getAttribute("data-tilt")).toBe("balanced");
    expect(beam.style.transform).toContain("rotate(0deg)");
    expect(status.classList.contains("is-ok")).toBe(true);
    expect(status.textContent).toContain("≡ rfl");
    expect(container.querySelector(".lad-bs-celebrate")).not.toBeNull();
    expect(container.querySelector(".lad-world-stamp-chip")?.textContent).toContain("≡ rfl");
    expect(container.querySelector(".lad-world-rule-chip")?.textContent).toContain("Nat.add_zero");
    expect(findSmilNodes(container).length).toBeGreaterThan(0);

    // Clicking "↺ Initial" resets back to tilted state
    const resetBtn = Array.from(
      container.querySelectorAll<HTMLButtonElement>("button.lad-world-btn.is-subtle")
    ).find((b) => b.textContent?.includes("Initial"));
    expect(resetBtn).toBeDefined();
    clickEl(resetBtn!);

    expect(onInteract).toHaveBeenCalledTimes(2);
    expect(root.getAttribute("data-tilt")).toBe("left");
    expect(container.querySelector(".lad-bs-celebrate")).toBeNull();
  });

  it("VendingMachine supports all 3 modes, all 5 chuteShapes, and interactive coin slot dispensing", () => {
    const onInteract = vi.fn();

    // 1. function mode (box & capsule)
    const fnView = mount(
      <VisualRenderer
        visual={VENDING_FUNCTION_VISUAL}
        onInteract={onInteract}
      />
    );
    const fnRoot = fnView.container.querySelector('[data-testid="lad-vending-machine"]')!;
    expect(fnRoot.getAttribute("data-mode")).toBe("function");
    expect(fnView.container.textContent).toContain("Function Dispenser");
    expect(fnView.container.querySelector('[data-chute-shape="box"]')).not.toBeNull();

    const prizeBefore = fnView.container.querySelector(".lad-vm-prize-drop");
    const slotBtns = Array.from(
      fnView.container.querySelectorAll<HTMLButtonElement>(
        '[role="group"][aria-label="Insert coin slot"] button.lad-world-btn'
      )
    );
    expect(slotBtns).toHaveLength(2);
    expect(slotBtns[0]!.getAttribute("aria-pressed")).toBe("true");

    clickEl(slotBtns[1]!);
    expect(onInteract).toHaveBeenCalledTimes(1);
    expect(slotBtns[1]!.getAttribute("aria-pressed")).toBe("true");
    expect(fnView.container.querySelector('[data-chute-shape="capsule"]')).not.toBeNull();
    expect(fnView.container.querySelector(".lad-world-banner")?.textContent).toContain("14");
    expect(fnView.container.querySelector(".lad-world-banner-text")?.textContent).toContain(
      "Coin 7 dispenses 14."
    );
    // Root node preserved while prize drop remounts via dispenseNonce
    expect(fnView.container.querySelector('[data-testid="lad-vending-machine"]')).toBe(fnRoot);
    expect(fnView.container.querySelector(".lad-vm-prize-drop")).not.toBe(prizeBefore);

    // 2. curry mode (default mini-machine & explicit ticket)
    const curryView = mount(<VisualRenderer visual={VENDING_CURRY_VISUAL} />);
    expect(curryView.container.textContent).toContain("Curried · Returns Mini-Machine");
    expect(curryView.container.querySelector('[data-chute-shape="mini-machine"]')).not.toBeNull();
    const curryBtns = curryView.container.querySelectorAll<HTMLButtonElement>(
      '[role="group"][aria-label="Insert coin slot"] button.lad-world-btn'
    );
    clickEl(curryBtns[1]!);
    expect(curryView.container.querySelector('[data-chute-shape="ticket"]')).not.toBeNull();

    // 3. dependent mode (default gem & explicit mini-machine)
    const depView = mount(<VisualRenderer visual={VENDING_DEPENDENT_VISUAL} />);
    expect(depView.container.textContent).toContain("Dependent · Coin Morphs Chute");
    expect(depView.container.querySelector('[data-chute-shape="gem"]')).not.toBeNull();
  });

  it("BouncerGate switches pass vs reject verdict, moves barrier arm, and calls onInteract", () => {
    const onInteract = vi.fn();
    const { container } = mount(
      <VisualRenderer visual={BOUNCER_GATE_VISUAL} onInteract={onInteract} />
    );

    const root = container.querySelector('[data-testid="lad-bouncer-gate"]')!;
    expect(root.getAttribute("data-verdict")).toBe("pass");
    expect(container.textContent).toContain("Proof Scanner");
    expect(container.querySelector(".lad-world-rule-expr")?.textContent).toContain("n > 0");
    expect(container.querySelector<SVGGElement>(".lad-bg-arm-g")!.style.transform).toContain(
      "rotate(66deg)"
    );
    expect(container.querySelector(".lad-bg-visitor-pass")).not.toBeNull();
    expect(container.querySelector(".lad-bg-card-pass.is-ok")).not.toBeNull();

    const visitorBtns = container.querySelectorAll<HTMLButtonElement>(
      '[role="group"][aria-label="Choose a visitor to scan"] button.lad-world-btn'
    );
    expect(visitorBtns).toHaveLength(2);
    clickEl(visitorBtns[1]!);

    expect(onInteract).toHaveBeenCalledTimes(1);
    expect(root.getAttribute("data-verdict")).toBe("reject");
    expect(container.querySelector<SVGGElement>(".lad-bg-arm-g")!.style.transform).toContain(
      "rotate(0deg)"
    );
    expect(container.querySelector(".lad-bg-visitor-bonk")).not.toBeNull();
    expect(container.querySelector(".lad-bg-card-bonk.is-fail")).not.toBeNull();
    expect(container.querySelector(".lad-world-verdict")?.textContent).toContain(
      "Bounced at the rope!"
    );
  });

  it("KitchenAssembly exercises recipe halting, parallel-belts combine tray, and stack-vs-bowl depth comparison", () => {
    const onInteract = vi.fn();

    // 1. recipe mode with fail station halting downstream station
    const recipeView = mount(
      <VisualRenderer visual={KITCHEN_RECIPE_VISUAL} onInteract={onInteract} />
    );
    expect(
      recipeView.container
        .querySelector('[data-testid="lad-kitchen-assembly"]')
        ?.getAttribute("data-mode")
    ).toBe("recipe");
    expect(recipeView.container.textContent).toContain("HALTED");
    expect(recipeView.container.textContent).toContain('Belt halts after "Find Saffron" fails');
    const haltedCard = Array.from(recipeView.container.querySelectorAll("g")).find(
      (g) => g.getAttribute("opacity") === "0.45"
    );
    expect(haltedCard).toBeDefined();

    const stepNextBtn = Array.from(
      recipeView.container.querySelectorAll<HTMLButtonElement>(
        "button.lad-world-btn.is-subtle"
      )
    ).find((b) => b.textContent?.includes("Step"));
    expect(stepNextBtn).toBeDefined();
    clickEl(stepNextBtn!);
    expect(onInteract).toHaveBeenCalledTimes(1);
    expect(recipeView.container.querySelector(".lad-world-banner-text")?.textContent).toContain(
      "Pantry empty"
    );

    // 2. parallel-belts mode
    const parallelView = mount(<VisualRenderer visual={KITCHEN_PARALLEL_VISUAL} />);
    expect(parallelView.container.textContent).toContain("COMBINE TRAY");
    expect(parallelView.container.textContent).toContain("All lanes ran!");
    expect(parallelView.container.textContent).toContain("1 ok");
    expect(parallelView.container.textContent).toContain("1 err");

    // 3. stack-vs-bowl mode with comparison deeper than stations array (depth 12 > 8 cap)
    const bowlView = mount(
      <VisualRenderer visual={KITCHEN_STACK_VS_BOWL_VISUAL} onInteract={onInteract} />
    );
    expect(bowlView.container.querySelector(".lad-world-compare-card.is-fail")).not.toBeNull();
    expect(bowlView.container.querySelector(".lad-world-compare-card.is-ok")).not.toBeNull();
    expect(bowlView.container.textContent).toContain("1 Bowl Reused!");

    const depthBtns = bowlView.container.querySelectorAll<HTMLButtonElement>(
      '[role="group"][aria-label="Stack growth steps"] button.lad-world-btn'
    );
    expect(depthBtns).toHaveLength(3);
    clickEl(depthBtns[2]!); // Depth #3 -> leftDepth = 12
    expect(onInteract).toHaveBeenCalledTimes(2);
    expect(bowlView.container.textContent).toContain("×12");
  });

  it("RealWorldLedger runs all 4 modes jargon-free and steps UTF-8 surrogate-pair slices safely", () => {
    const onInteract = vi.fn();
    const jargonPattern = /0x[0-9a-f]{2,}|\bheap\b|\bmalloc\b/i;

    // 1. notebook-rc
    const rcView = mount(
      <VisualRenderer visual={LEDGER_NOTEBOOK_RC_VISUAL} onInteract={onInteract} />
    );
    expect(rcView.container.textContent).not.toMatch(jargonPattern);
    const rcBtns = rcView.container.querySelectorAll<HTMLButtonElement>(
      ".lad-world-toggle-bar button.lad-world-toggle-btn"
    );
    expect(rcBtns).toHaveLength(2);
    clickEl(rcBtns[1]!);
    expect(onInteract).toHaveBeenCalledTimes(1);
    const photocopy = rcView.container.querySelector<SVGGElement>(".lad-rwl-photocopy")!;
    expect(photocopy.style.opacity).toBe("1");
    expect(photocopy.style.transform).toContain("translateX(132px)");

    // 2. receipt-vs-board (toggle button + SVG panel click)
    const rvbView = mount(
      <VisualRenderer visual={LEDGER_RECEIPT_VISUAL} onInteract={onInteract} />
    );
    expect(rvbView.container.textContent).not.toMatch(jargonPattern);
    const svgPanels = rvbView.container.querySelectorAll(".lad-rwl-panel");
    expect(svgPanels.length).toBeGreaterThanOrEqual(2);
    clickEl(svgPanels[1]!);
    expect(onInteract).toHaveBeenCalledTimes(2);

    // 3. effect-layers (SVG layer click + button click)
    const layersView = mount(
      <VisualRenderer visual={LEDGER_EFFECT_LAYERS_VISUAL} onInteract={onInteract} />
    );
    expect(layersView.container.textContent).not.toMatch(jargonPattern);
    const svgLayers = layersView.container.querySelectorAll(".lad-rwl-layer-g");
    expect(svgLayers).toHaveLength(3);
    clickEl(svgLayers[0]!);
    expect(onInteract).toHaveBeenCalledTimes(3);
    expect(layersView.container.querySelector(".lad-world-banner-text")?.textContent).toContain(
      "Read-only environment layer."
    );

    // 4. slice-window with UTF-8 multi-byte "café🚀!" (c=0..1, a=1..2, f=2..3, é=3..5, 🚀=5..9, !=9..10)
    const sliceView = mount(
      <VisualRenderer visual={LEDGER_SLICE_WINDOW_VISUAL} onInteract={onInteract} />
    );
    expect(sliceView.container.textContent).not.toMatch(jargonPattern);
    expect(sliceView.container.querySelector('[data-testid="lad-rwl-slice-controls"]')).not.toBeNull();

    const charCells = Array.from(
      sliceView.container.querySelectorAll<HTMLButtonElement>(".lad-world-char-cell")
    );
    // 6 Unicode code points: c, a, f, é, 🚀, !
    expect(charCells).toHaveLength(6);
    expect(charCells[3]!.textContent).toContain("é");
    expect(charCells[3]!.textContent).toContain("3..5");
    expect(charCells[4]!.textContent).toContain("🚀");
    expect(charCells[4]!.textContent).toContain("5..9");

    const readout = () =>
      sliceView.container.querySelector(".lad-world-slice-readout")?.textContent ?? "";
    expect(readout()).toContain("[3, 9)");
    expect(readout()).toContain('"é🚀"');

    // Move start right -> snaps from byte 3 to byte 5 (past full 2-byte 'é')
    const startRight = sliceView.container.querySelector<HTMLButtonElement>(
      'button[aria-label="Move slice start right"]'
    )!;
    clickEl(startRight);
    expect(onInteract).toHaveBeenCalledTimes(4);
    expect(readout()).toContain("[5, 9)");
    expect(readout()).toContain('"🚀"');

    // Move end right -> snaps from byte 9 to byte 10 (includes '!')
    const endRight = sliceView.container.querySelector<HTMLButtonElement>(
      'button[aria-label="Move slice end right"]'
    )!;
    clickEl(endRight);
    expect(onInteract).toHaveBeenCalledTimes(5);
    expect(readout()).toContain("[5, 10)");
    expect(readout()).toContain('"🚀!"');

    // Move end left -> back to byte 9 without splitting surrogate pair
    const endLeft = sliceView.container.querySelector<HTMLButtonElement>(
      'button[aria-label="Move slice end left"]'
    )!;
    clickEl(endLeft);
    expect(readout()).toContain("[5, 9)");
    expect(readout()).toContain('"🚀"');
  });

  it("ScopeCurtain exercises curtain drapes, hidden group, empty scope, tactic-quest, and ast-zoom", () => {
    const onInteract = vi.fn();
    const { container } = mount(
      <VisualRenderer visual={SCOPE_CURTAIN_VISUAL} onInteract={onInteract} />
    );

    const drapes = () =>
      Array.from(container.querySelectorAll<SVGGElement>(".lad-sc-drape"));
    // Scene 0: all hidden -> drape offset 4px
    expect(drapes()[0]!.style.transform).toContain("translateX(-4px)");
    expect(container.querySelector('[data-testid="lad-sc-hidden-group"]')).not.toBeNull();
    expect(container.querySelectorAll(".lad-world-scope-chip.is-hidden")).toHaveLength(2);

    const sceneBtns = container.querySelectorAll<HTMLButtonElement>(
      '[role="group"][aria-label="Choose a scope scene"] button.lad-world-btn'
    );
    expect(sceneBtns).toHaveLength(4);

    // Scene 1: partial (1 visible highlight + 1 hidden) -> drape offset 100px
    clickEl(sceneBtns[1]!);
    expect(onInteract).toHaveBeenCalledTimes(1);
    expect(drapes()[0]!.style.transform).toContain("translateX(-100px)");
    expect(container.querySelector(".lad-world-scope-chip.is-visible.is-highlight")).not.toBeNull();
    expect(container.querySelector('[data-testid="lad-sc-hidden-group"]')).not.toBeNull();

    // Scene 2: all visible -> drape offset 146px, no hidden group
    clickEl(sceneBtns[2]!);
    expect(drapes()[0]!.style.transform).toContain("translateX(-146px)");
    expect(container.querySelector('[data-testid="lad-sc-hidden-group"]')).toBeNull();

    // Scene 3: empty context -> stage clear message
    clickEl(sceneBtns[3]!);
    expect(container.textContent).toContain("Stage clear — nothing in local scope");

    // tactic-quest mode
    const questView = mount(<VisualRenderer visual={SCOPE_TACTIC_QUEST_VISUAL} />);
    expect(questView.container.textContent).toContain("CURRENT QUEST GOAL");
    expect(questView.container.textContent).toContain("ACTIVE INVENTORY (1)");
    expect(questView.container.textContent).toContain("1 tucked away");

    // ast-zoom mode with focusedExpr
    const astView = mount(<VisualRenderer visual={SCOPE_AST_ZOOM_VISUAL} />);
    const focusedPill = astView.container.querySelector('[data-testid="lad-sc-focused-expr"]');
    expect(focusedPill).not.toBeNull();
    expect(focusedPill!.textContent).toContain("a + 0");
  });
});

describe("Exhaustive reducedMotion SMIL Guard & Multi-Instance SVG <defs> Uniqueness", () => {
  const EXHAUSTIVE_SMIL_CASES: ReadonlyArray<{
    label: string;
    visual: VisualState;
    persona?: PersonaId;
    expectSmilWhenEnabled: boolean;
    triggerState?: (container: HTMLElement) => void;
  }> = [
    ...ALL_21_FIXTURES.map((f) => ({
      label: `${f.template} (default)`,
      visual: f.visual,
      expectSmilWhenEnabled: f.hasSmilWhenEnabled
    })),
    {
      label: "balance-scale (balanced celebration)",
      visual: BALANCE_SCALE_VISUAL,
      expectSmilWhenEnabled: true,
      triggerState: (c) => {
        const btn = c.querySelector<HTMLButtonElement>(
          '[role="group"][aria-label="Balance scale steps"] button.lad-world-btn'
        );
        if (btn) clickEl(btn);
      }
    },
    {
      label: "vending-machine (curry)",
      visual: VENDING_CURRY_VISUAL,
      expectSmilWhenEnabled: true
    },
    {
      label: "vending-machine (dependent)",
      visual: VENDING_DEPENDENT_VISUAL,
      expectSmilWhenEnabled: true
    },
    {
      label: "kitchen-assembly (recipe active belt)",
      visual: parseVisual({
        template: "kitchen-assembly",
        mode: "recipe",
        title: "Healthy Recipe Belt",
        stations: [
          { id: "a", label: "Prep", item: "ok", status: "ok", note: "done" },
          { id: "b", label: "Cook", item: "ok", status: "ok", note: "done" }
        ]
      }),
      expectSmilWhenEnabled: true
    },
    {
      label: "kitchen-assembly (stack-vs-bowl)",
      visual: KITCHEN_STACK_VS_BOWL_VISUAL,
      expectSmilWhenEnabled: true
    },
    {
      label: "real-world-ledger (effect-layers)",
      visual: LEDGER_EFFECT_LAYERS_VISUAL,
      expectSmilWhenEnabled: true
    },
    {
      label: "real-world-ledger (receipt-vs-board)",
      visual: LEDGER_RECEIPT_VISUAL,
      expectSmilWhenEnabled: false
    },
    {
      label: "real-world-ledger (slice-window)",
      visual: LEDGER_SLICE_WINDOW_VISUAL,
      expectSmilWhenEnabled: false
    },
    {
      label: "scope-curtain (tactic-quest)",
      visual: SCOPE_TACTIC_QUEST_VISUAL,
      expectSmilWhenEnabled: true
    },
    {
      label: "scope-curtain (ast-zoom)",
      visual: SCOPE_AST_ZOOM_VISUAL,
      expectSmilWhenEnabled: true
    },
    {
      label: "universe-tower (paradox active)",
      visual: ALL_21_FIXTURES.find((f) => f.template === "universe-tower")!.visual,
      expectSmilWhenEnabled: true,
      triggerState: (c) => {
        const btn = c.querySelector<HTMLButtonElement>("button.lad-tower-paradox-btn");
        if (btn) clickEl(btn);
      }
    }
  ];

  it("emits SMIL when reducedMotion=false (positive control) and suppresses 100% of SMIL tags when reducedMotion=true across all 21 templates & modes", () => {
    let smilBearingCount = 0;

    for (const testCase of EXHAUSTIVE_SMIL_CASES) {
      // Positive control: reducedMotion={false}
      const enabledView = mount(
        <VisualRenderer
          visual={testCase.visual}
          persona={testCase.persona ?? "beginner"}
          reducedMotion={false}
        />
      );
      testCase.triggerState?.(enabledView.container);
      const enabledSmil = findSmilNodes(enabledView.container);
      if (testCase.expectSmilWhenEnabled) {
        expect(
          enabledSmil.length,
          `Positive control failed: "${testCase.label}" should emit SMIL when reducedMotion=false`
        ).toBeGreaterThan(0);
        smilBearingCount++;
      }

      // Reduced-motion check: reducedMotion={true}
      const reducedView = mount(
        <VisualRenderer
          visual={testCase.visual}
          persona={testCase.persona ?? "beginner"}
          reducedMotion={true}
        />
      );
      testCase.triggerState?.(reducedView.container);
      const reducedSmil = findSmilNodes(reducedView.container);
      expect(
        reducedSmil,
        `"${testCase.label}" leaked SMIL nodes under reducedMotion=true`
      ).toHaveLength(0);

      // Verify static SVG remains intact whenever enabled view had SVG
      if (enabledView.container.querySelectorAll("svg").length > 0) {
        expect(reducedView.container.querySelectorAll("svg").length).toBeGreaterThan(0);
      }
    }

    // Ensure our positive control actually covered a broad set of SMIL templates
    expect(smilBearingCount).toBeGreaterThanOrEqual(15);
  });

  it("keeps SVG <defs> IDs collision-free when mounting multiple instances of the same templates side by side", () => {
    const svgTemplates: VisualState[] = [
      BALANCE_SCALE_VISUAL,
      VENDING_FUNCTION_VISUAL,
      BOUNCER_GATE_VISUAL,
      KITCHEN_RECIPE_VISUAL,
      LEDGER_NOTEBOOK_RC_VISUAL,
      SCOPE_CURTAIN_VISUAL,
      ALL_21_FIXTURES.find((f) => f.template === "monad-railway")!.visual,
      ALL_21_FIXTURES.find((f) => f.template === "shape-sorter")!.visual,
      ALL_21_FIXTURES.find((f) => f.template === "lock-and-key")!.visual,
      ALL_21_FIXTURES.find((f) => f.template === "adapter-socket")!.visual,
      ALL_21_FIXTURES.find((f) => f.template === "dependent-dial")!.visual,
      ALL_21_FIXTURES.find((f) => f.template === "rewrite-lens")!.visual
    ];

    const { container } = mount(
      <div>
        {svgTemplates.map((visual, idx) => (
          <React.Fragment key={`pair-${idx}`}>
            <VisualRenderer visual={visual} persona="beginner" />
            <VisualRenderer visual={visual} persona="fp" />
          </React.Fragment>
        ))}
      </div>
    );

    const defsIds = Array.from(container.querySelectorAll("defs [id]")).map(
      (el) => el.getAttribute("id")!
    );
    expect(defsIds.length).toBeGreaterThan(20);
    const uniqueIds = new Set(defsIds);
    expect(uniqueIds.size).toBe(defsIds.length);
  });
});
