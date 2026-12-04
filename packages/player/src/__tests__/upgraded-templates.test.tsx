import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { VisualStateSchema, type PersonaId, type VisualState } from "@lad/core";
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

function parseVisual(input: unknown): VisualState {
  return VisualStateSchema.parse(input);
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

describe("Playful Templates — ShapeSorter, LockAndKey (6 modes), AdapterSocket, DominoChain", () => {
  it("ShapeSorter toggles .is-fit / .is-bonk on peg click, replays SVG on click, and renders cartonSlots", () => {
    const onInteract = vi.fn();
    const visual = parseVisual({
      template: "shape-sorter",
      slotTitle: "Nat Carton",
      slotShape: "carton",
      slotType: "Nat",
      slotHint: "Only whole numbers fit this carton",
      cartonSlots: ["0", "1", "42"],
      pegs: [
        {
          id: "ok",
          label: "10 ^ 50",
          typeName: "Nat",
          fits: true,
          reaction: "Clean drop into Nat!",
          selected: true
        },
        {
          id: "bad",
          label: "true",
          typeName: "Bool",
          fits: false,
          reaction: "Bool bounces off Nat!"
        }
      ]
    });

    const { container } = mount(
      <VisualRenderer visual={visual} onInteract={onInteract} />
    );

    expect(container.querySelector('[data-testid="lad-shape-sorter"]')).not.toBeNull();
    expect(container.querySelectorAll(".lad-carton-row .lad-carton-cell")).toHaveLength(3);
    expect(container.querySelector(".lad-sorter-slot.is-fit")).not.toBeNull();
    expect(container.querySelector(".lad-sorter-reaction.is-fit")?.textContent).toContain(
      "✓ Fits!"
    );
    expect(container.querySelector(".lad-ss-sparkles")).not.toBeNull();
    expect(container.querySelector(".lad-ss-bonk-sparks")).toBeNull();

    const pegBtns = container.querySelectorAll<HTMLButtonElement>(
      '[role="group"][aria-label="Test values"] button.lad-peg-btn'
    );
    expect(pegBtns).toHaveLength(2);
    expect(pegBtns[0]!.classList.contains("is-fit")).toBe(true);

    // Click rejecting peg
    clickEl(pegBtns[1]!);
    expect(onInteract).toHaveBeenCalledTimes(1);
    expect(pegBtns[1]!.classList.contains("is-bonk")).toBe(true);
    expect(pegBtns[1]!.getAttribute("aria-pressed")).toBe("true");
    expect(container.querySelector(".lad-sorter-slot.is-bonk")).not.toBeNull();
    expect(container.querySelector(".lad-sorter-reaction.is-bonk")?.textContent).toContain(
      "✕ Bonk!"
    );
    expect(container.querySelector(".lad-ss-bonk-sparks")).not.toBeNull();
    expect(container.querySelector(".lad-ss-sparkles")).toBeNull();

    // Clicking the toy-box SVG replays motion and fires onInteract
    const motionBefore = container.querySelector(".lad-ss-peg-motion");
    const svg = container.querySelector('svg.lad-sorter-svg[role="button"]')!;
    clickEl(svg);
    expect(onInteract).toHaveBeenCalledTimes(2);
    expect(container.querySelector(".lad-ss-peg-motion")).not.toBe(motionBefore);
  });

  it("LockAndKey exercises all 6 modes including blocked single, 2-key and-vault, and or-door sticky-lit fix", () => {
    const onInteract = vi.fn();

    // 1a. single (toggleable)
    const singleView = mount(
      <VisualRenderer
        visual={parseVisual({
          template: "lock-and-key",
          mode: "single",
          lockTitle: "Prop Lock",
          lockExpr: "p : Prop",
          keys: [{ id: "k1", label: "hp", fitsLabel: "hp : p", inserted: false }],
          unlocked: false
        })}
        onInteract={onInteract}
      />
    );
    expect(singleView.container.querySelector(".lad-padlock-card.is-unlocked")).toBeNull();
    clickEl(singleView.container.querySelector("button.lad-key-chip")!);
    expect(singleView.container.querySelector(".lad-padlock-card.is-unlocked")).not.toBeNull();
    expect(onInteract).toHaveBeenCalledTimes(1);

    // 1b. single impossible/blocked stays locked
    const blockedView = mount(
      <VisualRenderer
        visual={parseVisual({
          template: "lock-and-key",
          mode: "single",
          lockTitle: "False Lock",
          lockExpr: "False",
          keys: [
            {
              id: "k_none",
              label: "No key",
              fitsLabel: "Impossible to construct",
              inserted: false,
              role: "effect"
            }
          ],
          unlocked: false
        })}
        onInteract={onInteract}
      />
    );
    clickEl(blockedView.container.querySelector("button.lad-key-chip")!);
    expect(blockedView.container.querySelector(".lad-padlock-card.is-unlocked")).toBeNull();
    expect(blockedView.container.textContent).toContain("Blocked");
    expect(blockedView.container.querySelector('[data-state="blocked"]')).not.toBeNull();

    // 2. and-vault: requires BOTH keys + "↺ Reset Vault"
    const vaultView = mount(
      <VisualRenderer
        visual={parseVisual({
          template: "lock-and-key",
          mode: "and-vault",
          lockTitle: "Conjunction Vault",
          lockExpr: "p ∧ q",
          keys: [
            { id: "kp", label: "hp", fitsLabel: "hp : p", inserted: false },
            { id: "kq", label: "hq", fitsLabel: "hq : q", inserted: false }
          ],
          unlocked: false
        })}
        onInteract={onInteract}
      />
    );
    const vaultKeys = vaultView.container.querySelectorAll<HTMLButtonElement>("button.lad-key-chip");
    expect(vaultKeys).toHaveLength(2);
    clickEl(vaultKeys[0]!);
    expect(vaultView.container.querySelector(".lad-padlock-card.is-unlocked")).toBeNull();
    expect(vaultView.container.textContent).toContain("Locked — 1/2 keys seated");

    clickEl(vaultKeys[1]!);
    expect(vaultView.container.querySelector(".lad-padlock-card.is-unlocked")).not.toBeNull();
    expect(vaultView.container.textContent).toContain("ALL 2/2 KEYS SEATED");

    const resetVaultBtn = Array.from(
      vaultView.container.querySelectorAll<HTMLButtonElement>("button")
    ).find((b) => b.textContent?.includes("Reset Vault"));
    expect(resetVaultBtn).toBeDefined();
    clickEl(resetVaultBtn!);
    expect(vaultView.container.querySelector(".lad-padlock-card.is-unlocked")).toBeNull();

    // 3. or-door sticky-lit bug fix: even when BOTH keys start inserted: true, strictly 1 has .is-inserted
    const orDoorView = mount(
      <VisualRenderer
        visual={parseVisual({
          template: "lock-and-key",
          mode: "or-door",
          lockTitle: "Disjunction Double Door",
          lockExpr: "p ∨ q",
          keys: [
            { id: "left", label: "Or.inl hp", fitsLabel: "Left door", inserted: true },
            { id: "right", label: "Or.inr hq", fitsLabel: "Right door", inserted: true }
          ],
          unlocked: true
        })}
        onInteract={onInteract}
      />
    );
    const orKeys = orDoorView.container.querySelectorAll<HTMLButtonElement>("button.lad-key-chip");
    expect(orDoorView.container.querySelectorAll("button.lad-key-chip.is-inserted")).toHaveLength(1);
    expect(orKeys[0]!.classList.contains("is-inserted")).toBe(true);
    expect(orKeys[1]!.classList.contains("is-inserted")).toBe(false);

    clickEl(orKeys[1]!);
    expect(orDoorView.container.querySelectorAll("button.lad-key-chip.is-inserted")).toHaveLength(1);
    expect(orKeys[0]!.classList.contains("is-inserted")).toBe(false);
    expect(orKeys[1]!.classList.contains("is-inserted")).toBe(true);
    expect(orDoorView.container.querySelector('[data-state="door-1"]')).not.toBeNull();

    // 4. forge mode
    const forgeView = mount(
      <VisualRenderer
        visual={parseVisual({
          template: "lock-and-key",
          mode: "forge",
          lockTitle: "Implication Key Forge",
          lockExpr: "p → q",
          keys: [{ id: "f1", label: "hp", fitsLabel: "Input proof", inserted: false }],
          unlocked: false,
          forgeOutput: "hq : q"
        })}
        onInteract={onInteract}
      />
    );
    const strikeBtn = Array.from(
      forgeView.container.querySelectorAll<HTMLButtonElement>("button")
    ).find((b) => b.textContent?.includes("Strike Anvil"));
    expect(strikeBtn).toBeDefined();
    clickEl(strikeBtn!);
    expect(forgeView.container.querySelector(".lad-padlock-card.is-unlocked")).not.toBeNull();
    expect(forgeView.container.textContent).toContain("hq : q");

    // 5. exists-chest mode
    const chestView = mount(
      <VisualRenderer
        visual={parseVisual({
          template: "lock-and-key",
          mode: "exists-chest",
          lockTitle: "Existential Witness Chest",
          lockExpr: "∃ n, n > 3",
          keys: [{ id: "w1", label: "⟨5, h⟩", fitsLabel: "Witness + proof", inserted: false }],
          unlocked: false,
          witnessValue: "n = 5"
        })}
        onInteract={onInteract}
      />
    );
    clickEl(chestView.container.querySelector("button.lad-key-chip")!);
    expect(chestView.container.querySelector(".lad-padlock-card.is-unlocked")).not.toBeNull();
    expect(chestView.container.textContent).toContain("n = 5");

    // 6. forall-gate mode
    const forallView = mount(
      <VisualRenderer
        visual={parseVisual({
          template: "lock-and-key",
          mode: "forall-gate",
          lockTitle: "Universal Gate",
          lockExpr: "∀ n : Nat, n + 0 = n",
          keys: [{ id: "fa", label: "Nat.add_zero", fitsLabel: "Works for any n", inserted: true }],
          unlocked: true,
          visitors: ["0", "7", "999"]
        })}
        onInteract={onInteract}
      />
    );
    const visitorChips = forallView.container.querySelectorAll<HTMLButtonElement>(
      ".lad-visitor-bar button.lad-mini-chip"
    );
    expect(visitorChips).toHaveLength(3);
    clickEl(visitorChips[2]!);
    expect(forallView.container.querySelector(".lad-visitor-verdict")?.textContent).toContain(
      "Gate works for 999!"
    );
    expect(forallView.container.querySelector('[data-state="visitor-999"]')).not.toBeNull();
  });

  it("AdapterSocket switches .is-powered vs .is-missing and renders full untruncated callExample", () => {
    const onInteract = vi.fn();
    const longCall = "#eval ToString.toString (List.range 5 |>.map (· * 2))";
    const visual = parseVisual({
      template: "adapter-socket",
      socketName: "ToString α",
      socketSignature: "toString : α → String",
      callExample: longCall,
      adapters: [
        {
          id: "list-nat",
          typeName: "List Nat",
          instanceName: "instToStringList",
          behavior: "Formats every element in brackets",
          sampleResult: "\"[0, 2, 4, 6, 8]\"",
          available: true,
          selected: true
        },
        {
          id: "fn",
          typeName: "Nat → Nat",
          behavior: "No printer",
          sampleResult: "Error",
          available: false
        }
      ]
    });

    const { container } = mount(
      <VisualRenderer visual={visual} onInteract={onInteract} />
    );

    expect(container.querySelector("code.lad-socket-call-code")?.textContent).toBe(longCall);
    expect(container.querySelector(".lad-socket-result.is-powered")?.textContent).toContain(
      "[0, 2, 4, 6, 8]"
    );
    expect(container.querySelector(".lad-as-sparks")).toBeNull();

    const adapterBtns = container.querySelectorAll<HTMLButtonElement>(
      '[role="group"][aria-label="Type class instances"] button.lad-peg-btn'
    );
    clickEl(adapterBtns[1]!);
    expect(onInteract).toHaveBeenCalledTimes(1);
    expect(container.querySelector(".lad-socket-result.is-missing")?.textContent).toContain(
      "No instance on the shelf for Nat → Nat yet!"
    );
    expect(container.querySelector(".lad-as-sparks")).not.toBeNull();

    clickEl(container.querySelector('svg.lad-socket-svg[role="button"]')!);
    expect(onInteract).toHaveBeenCalledTimes(2);
  });

  it("DominoChain honors customStatus verbatim, renders .lad-domino-gap on Break Step, and opens clickable domino inspector", () => {
    const onInteract = vi.fn();
    const visual = parseVisual({
      template: "domino-chain",
      title: "Well-Founded Countdown",
      baseLabel: "n = 0 stops",
      stepRule: "Strict drop n → n - 1",
      dominoes: [
        { label: "0", note: "Base floor", fallen: true },
        { label: "1", note: "Drops to 0", fallen: true },
        { label: "2", note: "Drops to 1", fallen: true },
        { label: "3", note: "Drops to 2", fallen: true }
      ],
      customStatus: {
        pushed: "Every countdown reaches 0 cleanly!",
        brokenBase: "Floor missing — recursion has nowhere to land!",
        brokenStep: "Step fails to shrink — infinite loop hazard!"
      }
    });

    const { container } = mount(
      <VisualRenderer visual={visual} onInteract={onInteract} reducedMotion={true} />
    );

    const statusText = () =>
      container.querySelector(".lad-domino-footer .lad-domino-status")?.textContent ?? "";

    expect(statusText()).toContain("Every countdown reaches 0 cleanly!");

    // Check transitionDelay is 0ms under reducedMotion=true
    const firstTile = container.querySelector<HTMLElement>(".lad-domino-tile")!;
    expect(firstTile.style.transitionDelay).toBe("0ms");

    const simBtns = Array.from(
      container.querySelectorAll<HTMLButtonElement>(".lad-domino-btns button.lad-mini-chip")
    );
    const breakBaseBtn = simBtns.find((b) => b.textContent?.includes("Break Base"))!;
    const breakStepBtn = simBtns.find((b) => b.textContent?.includes("Break Step"))!;
    const pushBtn = simBtns.find((b) => b.textContent?.includes("Push Base"))!;

    clickEl(breakBaseBtn);
    expect(statusText()).toContain("Floor missing — recursion has nowhere to land!");
    expect(container.querySelectorAll(".lad-domino-tile.is-fallen")).toHaveLength(0);

    clickEl(breakStepBtn);
    expect(statusText()).toContain("Step fails to shrink — infinite loop hazard!");
    expect(container.querySelectorAll(".lad-domino-tile.is-fallen")).toHaveLength(1);
    expect(container.querySelector(".lad-domino-gap")?.textContent).toContain("gap");

    clickEl(pushBtn);
    expect(statusText()).toContain("Every countdown reaches 0 cleanly!");
    expect(container.querySelectorAll(".lad-domino-tile.is-fallen")).toHaveLength(4);

    // Clicking an individual domino opens .lad-domino-inspect without mutating .lad-domino-status
    const dominoBtns = container.querySelectorAll<HTMLButtonElement>("button.lad-domino-btn");
    clickEl(dominoBtns[2]!);
    const inspect = container.querySelector('.lad-domino-inspect[role="region"]');
    expect(inspect).not.toBeNull();
    expect(inspect!.textContent).toContain("Step Link: 1 → 2");
    expect(inspect!.textContent).toContain("✓ Toppled");
    expect(statusText()).toContain("Every countdown reaches 0 cleanly!");

    // Clicking same domino toggles inspector closed
    clickEl(dominoBtns[2]!);
    expect(container.querySelector(".lad-domino-inspect")).toBeNull();
    expect(onInteract.mock.calls.length).toBeGreaterThanOrEqual(5);
  });
});

describe("Deep Concept Templates — DependentDial, RewriteLens, MemoryLab", () => {
  it("DependentDial updates rotary SVG needle, supports SVG notch clicks, and maps false → exact String", () => {
    const onInteract = vi.fn();
    const fullSig = "def natOrString : (b : Bool) → if b then Nat else String";
    const visual = parseVisual({
      template: "dependent-dial",
      title: "Return Type Depends on Value",
      signature: fullSig,
      inputParam: "b",
      cases: [
        {
          id: "t",
          inputValue: "true",
          resultingType: "Nat",
          sampleOutput: "42",
          note: "Returns a natural number",
          selected: true
        },
        {
          id: "f",
          inputValue: "false",
          resultingType: "String",
          sampleOutput: "\"hello\"",
          note: "Returns a String"
        }
      ]
    });

    const { container } = mount(
      <VisualRenderer visual={visual} onInteract={onInteract} />
    );

    expect(container.querySelector(".lad-dial-sig")?.textContent).toBe(fullSig);
    expect(container.querySelector("strong.lad-dial-type-val")?.textContent).toBe("Nat");
    const needleBefore = container
      .querySelector('[data-state^="angle-"]')
      ?.getAttribute("data-state");

    const pills = container.querySelectorAll<HTMLButtonElement>("button.lad-dial-pill");
    expect(pills).toHaveLength(2);
    clickEl(pills[1]!);

    expect(onInteract).toHaveBeenCalledTimes(1);
    expect(container.querySelector("strong.lad-dial-type-val")?.textContent).toBe("String");
    expect(
      container.querySelector('[data-state^="angle-"]')?.getAttribute("data-state")
    ).not.toBe(needleBefore);
    expect(container.querySelector('[data-state="shape-1"]')).not.toBeNull();

    // Clicking SVG rotary detent notch switches back to case 0
    const notches = container.querySelectorAll('g.lad-dial-notch[role="button"]');
    expect(notches).toHaveLength(2);
    clickEl(notches[0]!);
    expect(onInteract).toHaveBeenCalledTimes(2);
    expect(container.querySelector("strong.lad-dial-type-val")?.textContent).toBe("Nat");
  });

  it("RewriteLens advances via step pills and clickable SVG lens through stuck and proved states", () => {
    const onInteract = vi.fn();
    const visual = parseVisual({
      template: "rewrite-lens",
      title: "Equational Rewriting",
      steps: [
        {
          id: "s0",
          actionLabel: "Start",
          ruleNote: "Initial goal",
          beforeExpr: "",
          focusExpr: "a + b",
          afterExpr: " = b + a",
          status: "start",
          selected: true
        },
        {
          id: "s1",
          actionLabel: "Wrong lemma",
          ruleNote: "Doesn't match focus",
          beforeExpr: "",
          focusExpr: "a + b",
          afterExpr: " = b + a",
          status: "stuck"
        },
        {
          id: "s2",
          actionLabel: "rw [Nat.add_comm]",
          ruleNote: "Both sides match!",
          beforeExpr: "",
          focusExpr: "b + a",
          afterExpr: " = b + a",
          status: "proved"
        }
      ]
    });

    const { container } = mount(
      <VisualRenderer visual={visual} onInteract={onInteract} />
    );

    expect(container.querySelector(".lad-rw-lens.is-start")).not.toBeNull();
    const svg = container.querySelector('svg.lad-rw-svg[role="button"]')!;

    // Clicking SVG advances step 0 -> step 1 (stuck)
    clickEl(svg);
    expect(onInteract).toHaveBeenCalledTimes(1);
    expect(container.querySelector(".lad-rw-lens.is-stuck")).not.toBeNull();
    expect(container.querySelector(".lad-rw-status-pill")?.textContent).toContain("STUCK");

    // Clicking SVG advances step 1 -> step 2 (proved)
    clickEl(svg);
    expect(onInteract).toHaveBeenCalledTimes(2);
    expect(container.querySelector(".lad-rw-lens.is-proved")).not.toBeNull();
    expect(container.querySelector(".lad-rw-status-pill")?.textContent).toContain("QED");
    expect(container.querySelector("mark.lad-rw-focus.is-proved")?.textContent).toBe("b + a");

    // Clicking step pill 0 jumps back to start
    const pills = container.querySelectorAll<HTMLButtonElement>("button.lad-rw-pill");
    clickEl(pills[0]!);
    expect(container.querySelector(".lad-rw-lens.is-start")).not.toBeNull();
  });

  it("MemoryLab hides hex & monad-transformer jargon for beginner while preserving technical labels for oop/fp/prover", () => {
    const onInteract = vi.fn();

    // Mode 1: refcount
    const rcVisual = parseVisual({
      template: "memory-lab",
      mode: "refcount",
      title: "Perceus Reference Counting Lab",
      cells: ["10", "20", "30"],
      mutateIndex: 1,
      mutateValue: "99"
    });

    const begRc = mount(
      <VisualRenderer visual={rcVisual} persona="beginner" onInteract={onInteract} />
    );
    expect(begRc.container.textContent).toContain("SMART NOTEBOOK REUSE LAB");
    expect(begRc.container.textContent).toContain("Your Notebook");
    expect(begRc.container.textContent).toContain("Original Page");
    expect(begRc.container.textContent).not.toContain("Heap 0x7F00");
    expect(begRc.container.textContent).not.toContain("New Copy 0x8A20");
    expect(begRc.container.querySelector(".lad-mem-block.is-inplace")).not.toBeNull();
    expect(begRc.container.querySelector(".lad-mem-block.is-cloned")).toBeNull();

    const rcToggleBtns = begRc.container.querySelectorAll<HTMLButtonElement>(
      ".lad-mem-toggle button.lad-mini-chip"
    );
    clickEl(rcToggleBtns[1]!);
    expect(onInteract).toHaveBeenCalledTimes(1);
    expect(begRc.container.querySelector(".lad-mem-block.is-cloned")).not.toBeNull();
    expect(begRc.container.textContent).toContain("Friend's Bookmark");
    expect(begRc.container.textContent).toContain("Fresh Copy");
    expect(begRc.container.textContent).not.toContain("0x8A20");

    for (const techPersona of ["oop", "fp", "prover"] as PersonaId[]) {
      const techRc = mount(
        <VisualRenderer visual={rcVisual} persona={techPersona} />
      );
      expect(techRc.container.textContent).toContain("Heap 0x7F00");
      const btns = techRc.container.querySelectorAll<HTMLButtonElement>(
        ".lad-mem-toggle button.lad-mini-chip"
      );
      clickEl(btns[1]!);
      expect(techRc.container.textContent).toContain("New Copy 0x8A20");
    }

    // Mode 2: layout (DOM identity + focus stability + slot-0 vertical arrival arrow)
    const layoutVisual = parseVisual({
      template: "memory-lab",
      mode: "layout",
      title: "List vs Array Lookup",
      cells: ["A", "B", "C", "D"],
      targetIndex: 2
    });

    const begLayout = mount(
      <VisualRenderer visual={layoutVisual} persona="beginner" onInteract={onInteract} />
    );
    expect(begLayout.container.textContent).toContain("Clue Chain (List)");
    expect(begLayout.container.textContent).toContain("Numbered Lockers (Array)");
    expect(begLayout.container.textContent).not.toContain("O(n)");
    expect(begLayout.container.textContent).not.toContain("O(1)");

    const oopLayout = mount(
      <VisualRenderer visual={layoutVisual} persona="oop" onInteract={onInteract} />
    );
    expect(oopLayout.container.textContent).toContain("List α (Linked Nodes)");
    expect(oopLayout.container.textContent).toContain("Array α (Contiguous Strip)");
    expect(oopLayout.container.textContent).toContain("O(1)");

    const cellBtns = oopLayout.container.querySelectorAll<HTMLButtonElement>(
      "button.lad-mem-cell-btn"
    );
    expect(cellBtns.length).toBeGreaterThanOrEqual(4);
    const slot0Btn = cellBtns[0]!;
    slot0Btn.focus();
    expect(document.activeElement).toBe(slot0Btn);
    clickEl(slot0Btn);
    // Exact button node preserved & focus retained
    expect(slot0Btn.isConnected).toBe(true);
    expect(oopLayout.container.querySelectorAll("button.lad-mem-cell-btn")[0]).toBe(slot0Btn);
    expect(document.activeElement).toBe(slot0Btn);
    // Slot 0 renders vertical arrival line + polyline chevron
    const arrivalLine = oopLayout.container.querySelector('svg line[y1="45"][y2="35"]');
    expect(arrivalLine).not.toBeNull();
    expect(oopLayout.container.querySelector("svg polyline")).not.toBeNull();

    // Mode 3: stack-order
    const stackVisual = parseVisual({
      template: "memory-lab",
      mode: "stack-order",
      title: "Monad Transformer Stack Order",
      initialState: "count = 0",
      updatedState: "count = 1",
      successValue: "ok",
      errorLabel: "boom"
    });

    const begStack = mount(
      <VisualRenderer visual={stackVisual} persona="beginner" onInteract={onInteract} />
    );
    expect(begStack.container.textContent).toContain("UNDO VS KEEP-LOG LAYER LAB");
    expect(begStack.container.textContent).toContain("All-or-Nothing Receipt");
    expect(begStack.container.textContent).toContain("Keep-the-Log Whiteboard");
    expect(begStack.container.textContent).not.toContain("StateT σ (Except ε)");
    expect(begStack.container.textContent).not.toContain("ExceptT ε (StateM σ)");
    expect(begStack.container.querySelectorAll(".lad-stack-card.is-clean")).toHaveLength(2);

    const errBtn = begStack.container.querySelectorAll<HTMLButtonElement>(
      ".lad-mem-toggle button.lad-mini-chip"
    )[1]!;
    clickEl(errBtn);
    expect(begStack.container.querySelector(".lad-stack-card.is-rollback")).not.toBeNull();
    expect(begStack.container.querySelector(".lad-stack-card.is-keepstate")).not.toBeNull();

    for (const techPersona of ["oop", "fp", "prover"] as PersonaId[]) {
      const techStack = mount(
        <VisualRenderer visual={stackVisual} persona={techPersona} />
      );
      expect(techStack.container.textContent).toContain("StateT σ (Except ε)");
      expect(techStack.container.textContent).toContain("ExceptT ε (StateM σ)");
    }
  });
});

describe("Core & Advanced Templates — MonadRailway, UniverseTower, InductiveTree, FunctionPipe, TypedBoxes, ProofBoard, CurryHoward, MentalBridge", () => {
  it("MonadRailway supports happy/fail toggle, click-any-station via SVG and HTML chips, downstream opacity, and initial ARIA parity", () => {
    const onInteract = vi.fn();
    const visual = parseVisual({
      template: "monad-railway",
      monadName: "Except String",
      stations: [
        { label: "Read", op: "readInput", status: "pass" },
        { label: "Parse", op: "parseNum", status: "short-circuit" },
        { label: "Divide", op: "safeDiv", status: "idle" },
        { label: "Save", op: "saveOut", status: "idle" }
      ],
      token: { label: "42", track: "happy", atStation: 0 },
      interactiveDetourAt: 1
    });

    const { container } = mount(
      <VisualRenderer visual={visual} onInteract={onInteract} />
    );

    // Initial happy-track short-circuit ARIA parity: token is on happy track, so no station chip is aria-pressed="true"
    const htmlChips = container.querySelectorAll<HTMLButtonElement>(
      '[role="group"][aria-label="Simulate failure at any station"] button.lad-mini-chip'
    );
    expect(htmlChips).toHaveLength(4);
    for (const chip of htmlChips) {
      expect(chip.getAttribute("aria-pressed")).toBe("false");
    }
    expect(container.querySelector(".lad-rail-pill.is-happy")).not.toBeNull();

    // Click station 1 via SVG <g.lad-rail-station-hit> -> diverts and skips 2 downstream stops
    const svgHits = container.querySelectorAll('g.lad-rail-station-hit[role="button"]');
    expect(svgHits).toHaveLength(4);
    clickEl(svgHits[1]!);

    expect(onInteract).toHaveBeenCalledTimes(1);
    expect(container.querySelector(".lad-rail-pill.is-bypass")).not.toBeNull();
    expect(svgHits[1]!.getAttribute("aria-pressed")).toBe("true");
    expect(htmlChips[1]!.getAttribute("aria-pressed")).toBe("true");
    expect(container.querySelector(".lad-rail-readout")?.textContent).toContain(
      "Diverted at Parse — skipping 2 downstream"
    );
    const skippedNodes = Array.from(container.querySelectorAll("g")).filter(
      (g) => g.getAttribute("opacity") === "0.44"
    );
    expect(skippedNodes.length).toBeGreaterThanOrEqual(2);
    expect(container.textContent).toContain("zzz skipped");

    // Clicking station 0 via HTML chip moves failure to station 0 (skips 3 stops)
    clickEl(htmlChips[0]!);
    expect(container.querySelector(".lad-rail-readout")?.textContent).toContain(
      "Diverted at Read — skipping 3 downstream"
    );

    // Clicking same tripped station 0 restores happy path
    clickEl(htmlChips[0]!);
    expect(container.querySelector(".lad-rail-pill.is-happy")).not.toBeNull();

    // Top happy/fail toggle button also works
    const toggleBtn = container.querySelector<HTMLButtonElement>(
      ".lad-rail-legend-actions button.lad-mini-chip"
    )!;
    expect(toggleBtn.textContent).toContain("Test Failure");
    clickEl(toggleBtn);
    expect(container.querySelector(".lad-rail-pill.is-bypass")).not.toBeNull();
    expect(toggleBtn.textContent).toContain("Test Happy Path");
  });

  it("UniverseTower inspects clickable floors and triggers Russell's Paradox alarm", () => {
    const onInteract = vi.fn();
    const visual = parseVisual({
      template: "universe-tower",
      levels: [
        { name: "Prop", subtitle: "Sort 0 · Proofs", items: ["p ∧ q", "True"] },
        { name: "Type 0", subtitle: "Sort 1 · Data types", items: ["Nat", "String"], active: true },
        { name: "Type 1", subtitle: "Sort 2 · Type families", items: ["Type 0"] }
      ]
    });

    const { container } = mount(
      <VisualRenderer visual={visual} onInteract={onInteract} />
    );

    const floorBtns = container.querySelectorAll<HTMLButtonElement>(
      '[role="group"][aria-label="Tower levels"] button.lad-tower-floor'
    );
    expect(floorBtns).toHaveLength(3);

    // Click a floor to open inspector
    clickEl(floorBtns[0]!);
    expect(onInteract).toHaveBeenCalledTimes(1);
    const inspector = container.querySelector('.lad-tower-inspector[role="region"]');
    expect(inspector).not.toBeNull();
    expect(inspector!.textContent).toContain("Floor F");

    // Click Russell's Paradox button
    const paradoxBtn = container.querySelector<HTMLButtonElement>("button.lad-tower-paradox-btn")!;
    expect(paradoxBtn.textContent).toContain("Try Type : Type!");
    clickEl(paradoxBtn);
    expect(onInteract).toHaveBeenCalledTimes(2);
    expect(paradoxBtn.getAttribute("aria-pressed")).toBe("true");

    const alarm = container.querySelector(
      '.lad-tower-paradox-panel[role="alert"][data-state="paradox-alarm"]'
    );
    expect(alarm).not.toBeNull();
    expect(alarm!.textContent).toContain("Russell's / Girard's Paradox");
    expect(alarm!.querySelector("svg.lad-tower-paradox-svg")).not.toBeNull();

    // Clicking a floor dismisses paradox alarm
    clickEl(floorBtns[1]!);
    expect(container.querySelector('[data-state="paradox-alarm"]')).toBeNull();
    expect(container.querySelector('.lad-tower-inspector[role="region"]')).not.toBeNull();
  });

  it("InductiveTree classifies Base, Recursive, and Eliminated branches and handles interactive vs static probe", () => {
    const onInteract = vi.fn();
    const visualWithTarget = parseVisual({
      template: "inductive-tree",
      rootLabel: "List α",
      rootType: "Type",
      probe: { label: "xs = a :: tail", targetBranchIndex: 1 },
      branches: [
        { ctor: "nil", payload: "empty", result: "0", role: "value" },
        { ctor: "cons", payload: "head :: tail", result: "1 + len tail", active: true, role: "type" },
        { ctor: "impossible", payload: "absurd / empty", result: "False.elim", role: "effect" }
      ]
    });

    const { container, rerender } = mount(
      <VisualRenderer visual={visualWithTarget} onInteract={onInteract} />
    );

    const probeBtn = container.querySelector<HTMLButtonElement>("button.lad-tree-probe-btn");
    expect(probeBtn).not.toBeNull();
    clickEl(probeBtn!);
    expect(onInteract).toHaveBeenCalledTimes(1);
    expect(container.querySelector(".lad-tree-inspector")?.textContent).toContain("Recursive Step");

    const branchBtns = container.querySelectorAll<HTMLButtonElement>(
      '[role="group"][aria-label="Constructor branches"] button.lad-tree-branch'
    );
    expect(branchBtns).toHaveLength(3);

    clickEl(branchBtns[0]!);
    expect(container.querySelector(".lad-tree-inspector")?.textContent).toContain("Base / Leaf Case");

    clickEl(branchBtns[2]!);
    expect(container.querySelector(".lad-tree-inspector")?.textContent).toContain("Eliminated Case");

    // Clicking same branch closes inspector
    clickEl(branchBtns[2]!);
    expect(container.querySelector(".lad-tree-inspector")).toBeNull();

    // Probe without targetBranchIndex renders static span instead of button
    const staticProbeVisual = parseVisual({
      ...visualWithTarget,
      probe: { label: "static probe" }
    });
    rerender(<VisualRenderer visual={staticProbeVisual} onInteract={onInteract} />);
    expect(container.querySelector("button.lad-tree-probe-btn")).toBeNull();
    expect(container.querySelector("span.lad-tree-probe")?.textContent).toContain("static probe");
  });

  it("FunctionPipe updates output on interactive input chips, drops spinning class on reducedMotion, and resets on step sync", () => {
    const onInteract = vi.fn();
    const step0 = parseVisual({
      template: "function-pipe",
      machineName: "double",
      machineSignature: "Nat → Nat",
      input: { label: "3", type: "Nat", stage: "entering" },
      stages: [{ label: "× 2", active: true, role: "type" }],
      output: { label: "6", type: "Nat", visible: true, role: "value" },
      interactiveInputs: [
        { label: "5", result: "10", note: "Doubling 5 produces 10." },
        { label: "11", result: "22", note: "Doubling 11 produces 22." }
      ]
    });
    const step1 = parseVisual({
      ...step0,
      input: { label: "4", type: "Nat", stage: "inside" },
      output: { label: "8", type: "Nat", visible: true, role: "value" }
    });

    const { container, rerender } = mount(
      <VisualRenderer visual={step0} onInteract={onInteract} reducedMotion={false} />
    );

    expect(container.querySelector(".lad-gear-ico.is-spinning")).not.toBeNull();
    const chips = container.querySelectorAll<HTMLButtonElement>(
      ".lad-visitor-bar button.lad-mini-chip"
    );
    expect(chips).toHaveLength(2);
    clickEl(chips[1]!);

    expect(onInteract).toHaveBeenCalledTimes(1);
    const tokenVals = Array.from(container.querySelectorAll(".lad-pipe-token-val")).map(
      (n) => n.textContent
    );
    expect(tokenVals).toContain("11");
    expect(tokenVals).toContain("22");
    expect(container.querySelector(".lad-visitor-verdict")?.textContent).toContain(
      "Doubling 11 produces 22."
    );

    // Updating visual prop syncs/resets picked input and respects reducedMotion=true
    rerender(<VisualRenderer visual={step1} onInteract={onInteract} reducedMotion={true} />);
    expect(container.querySelector(".lad-gear-ico.is-spinning")).toBeNull();
    expect(container.querySelector(".lad-visitor-verdict")).toBeNull();
    expect(
      Array.from(container.querySelectorAll(".lad-pipe-token-val")).map((n) => n.textContent)
    ).toContain("8");
  });

  it("TypedBoxes distinguishes solid SMIL arrows vs dashed static arrows", () => {
    const solidView = mount(
      <VisualRenderer
        visual={parseVisual({
          template: "typed-boxes",
          boxes: [
            { id: "a", label: "x", typeBadge: "Nat", role: "value", highlight: true },
            { id: "b", label: "y", typeBadge: "Nat", role: "type", muted: true }
          ],
          arrows: [{ from: "a", to: "b", label: "maps", dashed: false }]
        })}
        reducedMotion={false}
      />
    );
    expect(solidView.container.querySelector(".lad-tbox.is-highlight")).not.toBeNull();
    expect(solidView.container.querySelector(".lad-tbox.is-muted")).not.toBeNull();
    expect(findSmilNodes(solidView.container).length).toBeGreaterThan(0);

    const dashedView = mount(
      <VisualRenderer
        visual={parseVisual({
          template: "typed-boxes",
          boxes: [
            { id: "a", label: "x", typeBadge: "Nat", role: "value" },
            { id: "b", label: "y", typeBadge: "Nat", role: "type" }
          ],
          arrows: [{ from: "a", to: "b", label: "implicit", dashed: true }]
        })}
        reducedMotion={false}
      />
    );
    expect(dashedView.container.querySelector(".lad-flow-line-dashed")).not.toBeNull();
    expect(findSmilNodes(dashedView.container)).toHaveLength(0);
  });

  it("ProofBoard, CurryHoward, and MentalBridge render semantic states and rich markdown without raw backticks", () => {
    // ProofBoard (.is-fresh vs .is-used)
    const pbView = mount(
      <VisualRenderer
        visual={parseVisual({
          template: "proof-board",
          hypotheses: [
            { name: "hp", type: "p", fresh: true },
            { name: "hq", type: "q", used: true }
          ],
          tactic: { name: "exact ⟨hp, hq⟩", active: true },
          goals: [
            { expr: "p ∧ q", status: "solved" },
            { expr: "r", status: "open" }
          ]
        })}
      />
    );
    expect(pbView.container.querySelector(".lad-hyp-chip.is-fresh .lad-hyp-fresh-tag")?.textContent).toBe(
      "new"
    );
    expect(pbView.container.querySelector(".lad-hyp-chip.is-used .lad-hyp-used-tag")?.textContent).toContain(
      "used"
    );
    expect(pbView.container.querySelector(".lad-goal-box.is-solved")).not.toBeNull();
    expect(pbView.container.querySelector(".lad-goal-box.is-open")).not.toBeNull();

    // CurryHoward (unified vs non-unified)
    const chUnified = mount(
      <VisualRenderer
        visual={parseVisual({
          template: "curry-howard",
          leftTitle: "Types",
          rightTitle: "Props",
          rows: [
            { leftCode: "α × β", leftLabel: "Pair", rightCode: "P ∧ Q", rightLabel: "And" }
          ],
          bridgeLabel: "Identical",
          unified: true
        })}
      />
    );
    expect(chUnified.container.querySelector(".lad-ch-cols.is-unified")).not.toBeNull();
    expect(chUnified.container.querySelector(".lad-ch-same-pill")?.textContent).toContain("SAME");

    const chSeparate = mount(
      <VisualRenderer
        visual={parseVisual({
          template: "curry-howard",
          leftTitle: "Types",
          rightTitle: "Props",
          rows: [
            { leftCode: "α × β", leftLabel: "Pair", rightCode: "P ∧ Q", rightLabel: "And" }
          ],
          bridgeLabel: "Analogous",
          unified: false
        })}
      />
    );
    expect(chSeparate.container.querySelector(".lad-ch-match-pill")?.textContent).toBe("matches");

    // MentalBridge (rich markdown vs plain code terms)
    const mbView = mount(
      <VisualRenderer
        visual={parseVisual({
          template: "mental-bridge",
          fromLang: "Python",
          toLang: "Lean 4",
          fromCode: "x: int = 1",
          toCode: "def x : Nat := 1",
          mappings: [
            {
              fromTerm: "plain_ident",
              toTerm: "Nat",
              note: "Plain code mapping"
            },
            {
              fromTerm: "Use `None` or **Optional**",
              toTerm: "Use `Option α` (**total**)",
              note: "Rich markdown mapping",
              active: true
            }
          ]
        })}
      />
    );
    expect(mbView.container.querySelector("code.lad-mb-from")?.textContent).toBe("plain_ident");
    expect(mbView.container.querySelector("code.lad-mb-to")?.textContent).toBe("Nat");
    const richFrom = mbView.container.querySelector("span.lad-mb-from.is-rich")!;
    const richTo = mbView.container.querySelector("span.lad-mb-to.is-rich")!;
    expect(richFrom.querySelector("code")?.textContent).toBe("None");
    expect(richFrom.querySelector("strong")?.textContent).toBe("Optional");
    expect(richTo.querySelector("code")?.textContent).toBe("Option α");
    expect(richTo.querySelector("strong")?.textContent).toBe("total");
    expect(richFrom.textContent).not.toContain("`");
    expect(richTo.textContent).not.toContain("`");
  });
});
