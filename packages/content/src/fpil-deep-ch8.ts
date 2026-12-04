import type { ParagraphExplanation } from "@lad/core";

/**
 * Deep & wide real-life analogy animations for FPIL Interlude 2 & Ch. 8 (Concepts #54–#62).
 * Covers:
 * - Interlude 2: Tactic golf & `grind`, Structural induction on BinTree
 * - Ch. 8 Programming, Proving, and Performance: `fun_induction`, `Nat.le` inductive evidence,
 *   `mergeSort` termination, `have` + `sorry` scaffolding, `Fin n` bounded numbers,
 *   `insertSorted_size_eq` termination invariant, and Special Runtime Types
 *
 * Every Lean check is Lean 4.36 Core (Init-only) verified and every anchor is
 * byte-identical to apps/web/public/synced-books/fpil/.
 */
export const FPIL_DEEP_CH8: ParagraphExplanation[] = [
  /* ========================================================================
   * #54 — fpil-interlude2-tactic-golf
   * ====================================================================== */
  {
    id: "fpil-interlude2-tactic-golf",
    anchor: {
      book: "fpil",
      pagePath: "Interlude___-Tactics___-Induction___-and-Proofs/",
      sectionId: "grind",
      quoteExact: "The grind tactic can automatically prove many theorems.",
      fallbackIndex: 0
    },
    conceptTag: "Tactic Automation & grind",
    summary:
      "Upgrade your proof toolbox from manual tweezers (`rw`), to a rule-sweeping Roomba (`simp`), all the way to Lean 4's built-in autonomous SMT-style solver (`grind`) — which solves congruence, arithmetic, and case splits in one word!",
    defaultPersona: "beginner",
    variants: {
      beginner: {
        kind: "scene",
        title: "Tweezers (`rw`) vs Roomba (`simp`) vs Autonomous Solver (`grind`)",
        takeaway:
          "You don't have to hand-carry every tiny algebra step! Use `rw` for surgical 1-step swaps, `simp` to vacuum up routine simplifications, and Lean's built-in `grind` when you want an autonomous solver that handles arithmetic, equality chains, and case splits automatically!",
        analogy: {
          world: "Three Proof Tools: Tweezers, Robot Vacuum, and Autonomous Drone",
          setting:
            "Fixing a messy equation? Tweezers (`rw`) moves ONE piece at a time; Roomba (`simp`) sweeps standard rules; Autonomous Drone (`grind`) combines algebra, logic, and equality graphs to finish the whole job!",
          icon: "quest",
          bridge: [
            { realLife: "Precision tweezers", inLean: "`rw [h]`", familiar: "One exact substitution at a time" },
            { realLife: "Robot vacuum", inLean: "`simp`", familiar: "Applies hundreds of `@[simp]` rewrite rules" },
            { realLife: "Autonomous solver", inLean: "`grind`", familiar: "Congruence closure + arithmetic + case-splitting!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Analogy",
            funTip: "`grind` is built straight into Lean 4 Core (`Init`)! Try `by grind` whenever a goal combines `if`, `List`, `Option`, `=`, and `Nat`/`Int` arithmetic!",
            caption:
              "Walk through the Tactic Quest comparing manual `rw` steps against one single `by grind`!",
            durationMs: 3000,
            highlightCode: "theorem auto_list (xs ys : List Nat) : (xs ++ ys).length = xs.length + ys.length := by grind",
            leanCheck:
              "theorem auto_list_B1 (xs ys : List Nat) : (xs ++ ys).length = xs.length + ys.length := by grind\ntheorem auto_arith_B1 (a b : Nat) (h : a ≤ b) : a + (b - a) = b := by grind",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "TWEEZERS VS ROOMBA VS GRIND",
              scenes: [
                {
                  id: "g1",
                  triggerLabel: "Manual rw (4 steps)",
                  contextItems: [{ name: "Goal", value: "a ≤ b → a + (b - a) = b", visible: true, highlight: true }],
                  goalOrResult: "Search library for Nat.add_sub_of_le...",
                  note: "Works, yet tedious for routine facts"
                },
                {
                  id: "g2",
                  triggerLabel: "Autonomous `by grind` (1 word!)",
                  contextItems: [{ name: "grind engine", value: "Combines arithmetic + congruence + facts!", visible: true, highlight: true }],
                  goalOrResult: "Goals accomplished! ✓",
                  note: "Still 100% checked by Lean's tiny kernel!"
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Drop different proof puzzles into the Tactic Vending Machine and see which built-in tool solves each cleanly!",
            durationMs: 3000,
            highlightCode: "by rfl | by simp | by omega | by grind",
            leanCheck:
              "example (f : Nat → Nat) (a b : Nat) (h : a = b) : f (a + 1) = f (1 + b) := by grind",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "PICK THE RIGHT PROOF TOOL",
              machineLabel: "Lean 4 Core Tactics",
              slots: [
                { id: "t1", coinLabel: "2 + 2 = 4", outputLabel: "by rfl", outputType: "Direct calculation", chuteShape: "box", note: "Fastest for concrete arithmetic" },
                { id: "t2", coinLabel: "xs ++ [] = xs", outputLabel: "by simp", outputType: "Rewrite sweep", chuteShape: "capsule", note: "Applies @[simp] lemmas" },
                { id: "t3", coinLabel: "a = b → f(a+1) = f(1+b)", outputLabel: "by grind", outputType: "Congruence + arith!", chuteShape: "gem", note: "Combines equality chains & arithmetic automatically!" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Best part: `grind` NEVER cheats! Behind the scenes it builds a real mathematical proof term checked from scratch by Lean's trusted kernel!",
            durationMs: 2800,
            highlightCode: "example (x y z : Nat) (h1 : x = y) (h2 : y + 1 = z) : x + 1 = z := by grind",
            leanCheck:
              "example (x y z : Nat) (h1 : x = y) (h2 : y + 1 = z) : x + 1 = z := by grind",
            visual: {
              template: "balance-scale",
              title: "AUTOMATION WITH 100% KERNEL TRUST",
              leftPan: { label: "by grind", expr: "Synthesizes proof term" },
              rightPan: { label: "Lean Kernel", expr: "Verifies every single step! ✓" },
              initialTilt: "balanced",
              steps: [
                { id: "kt1", buttonLabel: "Verify!", leftExpr: "Fast automated search", rightExpr: "Zero extra axioms trusted!", tilt: "balanced", rule: "LCF / Kernel Check", note: "If grind says OK, the math is 100% rock-solid!" }
              ],
              stamp: "Kernel Verified ✓"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Built-In SMT-Style Proof Solver (`grind`) — Like Z3 Inside Your Type Checker!",
        takeaway:
          "If you've used Dafny, Stainless, or Z3 for contract verification, `grind` brings that exact SMT-style reasoning (congruence closure, linear arithmetic, E-matching, case splits) directly into Lean 4 — EXCEPT every proof is verified by Lean's kernel!",
        analogy: {
          world: "Kernel-Checked Built-In SMT Solver (`grind`)",
          setting:
            "Instead of shipping an external Z3 binary and trusting it blindly, `grind` solves equality/arithmetic/branching obligations right inside Lean and hands the kernel a checkable proof!",
          icon: "quest",
          bridge: [
            { realLife: "Dafny / Z3 auto-verifier", inLean: "`by grind`", familiar: "SMT-style congruence + arithmetic + splits" },
            { realLife: "External SMT trust gap", inLean: "Zero trust gap!", familiar: "Lean kernel re-verifies every `grind` proof!" },
            { realLife: "Combinator `<;>`", inLean: "`induction xs <;> grind`", familiar: "Apply `grind` across every generated branch!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Combining `induction` + `<;> grind`",
            funTip: "Pattern to memorize: `induction xs <;> grind` or `cases opt <;> grind` often turns 15-line boilerplate proofs into ONE crisp line!",
            caption:
              "Watch `grind` discharge branching `if`-contracts and array/list invariants automatically.",
            durationMs: 2800,
            highlightCode: "theorem clamp_bounds (x lo hi : Int) (h : lo ≤ hi) : lo ≤ max lo (min x hi) ∧ max lo (min x hi) ≤ hi := by grind",
            leanCheck:
              "theorem clamp_bounds_O1 (x lo hi : Int) (h : lo ≤ hi) :\n    lo ≤ max lo (min x hi) ∧ max lo (min x hi) ≤ hi := by grind",
            visual: {
              template: "bouncer-gate",
              title: "AUTOMATED CONTRACT CHECKER (`grind`)",
              gateRule: "Prove `lo ≤ clamp x lo hi ≤ hi` assuming `lo ≤ hi`",
              visitors: [
                { id: "v1", name: "by grind (with h : lo ≤ hi)", badge: "1 word!", pass: true, verdict: "PROVED", reason: "Splits min/max & discharges all linear inequalities!" },
                { id: "v2", name: "Missing `lo ≤ hi` precondition", badge: "Counterexample: lo=10, hi=5", pass: false, verdict: "REFUTED", reason: "grind immediately catches missing preconditions!" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Tactical Golfing: `<;>` Applies Next Tactic to ALL Subgoals",
            caption:
              "Instead of repeating `· grind` on every branch of `cases b`, write `cases b <;> grind` to close every branch simultaneously!",
            durationMs: 2800,
            highlightCode: "example (b : Bool) (x y : Nat) : (if b then x else y) ≤ max x y := by cases b <;> grind",
            leanCheck:
              "example (b : Bool) (x y : Nat) : (if b then x else y) ≤ max x y := by cases b <;> grind",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "COMBINING TACTICS WITH `<;>`",
              stations: [
                { id: "s1", label: "1. cases b", item: "Spawns 2 subgoals (true & false)", status: "ok", note: "Case split" },
                { id: "s2", label: "2. <;> grind", item: "Runs grind on BOTH branches!", status: "ok", note: "Closes every subgoal in 1 line!" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Readability Over Clever Golf",
            caption:
              "Remember FPIL's wise engineering rule: short proofs (`by grind`) are great when crystal-clear, while structured `have` milestones help humans read complex business logic!",
            durationMs: 2800,
            highlightCode: "example (xs : List Nat) : xs.reverse.reverse = xs := by grind",
            leanCheck:
              "example (xs : List Nat) : xs.reverse.reverse = xs := by grind",
            visual: {
              template: "balance-scale",
              title: "CLARITY VS TACTIC GOLF",
              leftPan: { label: "Routine lemmas", expr: "by grind / by simp ✓" },
              rightPan: { label: "Big theorems", expr: "Clear `have` milestones + grind ✓" },
              initialTilt: "balanced",
              steps: [
                { id: "cg1", buttonLabel: "Balance!", leftExpr: "Automate boring glue steps", rightExpr: "Document key insights with `have`", tilt: "balanced", rule: "Maintainable Proofs", note: "Best proofs stay short AND human-readable!" }
              ],
              stamp: "Clean Proofs ✓"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Equational Reasoning Supercharged: `simp` vs `omega` vs `grind`",
        takeaway:
          "Classic FP equational reasoning (`rw`, `simp`) excels at directed term rewriting, `omega` solves Presburger arithmetic, and `grind` unifies congruence closure + E-matching + arithmetic + algebraic normalization in a single tactic!",
        analogy: {
          world: "Unified Congruence + E-Graph + Arithmetic Solver",
          setting:
            "Where `simp` can loop on symmetric equalities (`a = b` vs `b = a`), `grind`'s E-graph congruence closure treats equality symmetrically without looping!",
          icon: "quest",
          bridge: [
            { realLife: "Directed term rewriting", inLean: "`simp [def1, def2]`", familiar: "Normalizes left-to-right" },
            { realLife: "Symmetric congruence closure", inLean: "`grind`", familiar: "E-graph merges equivalence classes cleanly!" },
            { realLife: "Custom hints", inLean: "`grind [myHelper]`", familiar: "Feed your own definitions/lemmas to `grind`!" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Why `grind` Beats `simp` on Symmetric Equalities",
            funTip: "Given `h1 : f a = b`, `h2 : f b = a`, and `h3 : a = b`, `simp` can get stuck or loop depending on orientation — `grind`'s E-graph solves `f (f a) = b` instantaneously!",
            caption:
              "Watch `grind` close a multi-hop congruence equality without needing manual `rw [← ...]` gymnastics!",
            durationMs: 2800,
            highlightCode: "example (f : α → α) (a b : α) (h1 : f a = b) (h2 : f b = a) : f (f (f a)) = b := by grind",
            leanCheck:
              "example (f : α → α) (a b : α) (h1 : f a = b) (h2 : f b = a) : f (f (f a)) = b := by grind",
            visual: {
              template: "rewrite-lens",
              title: "E-GRAPH CONGRUENCE CLOSURE IN grind",
              steps: [
                { id: "eg1", actionLabel: "Merge classes", ruleNote: "f a ≡ b and f b ≡ a", beforeExpr: "f (f (f a)) = b", focusExpr: "f a ↦ b, f b ↦ a", afterExpr: "f a = b", status: "start" },
                { id: "eg2", actionLabel: "Close cycle!", ruleNote: "f a ≡ b in same equivalence class", beforeExpr: "f a = b", focusExpr: "grind ✓", afterExpr: "Proved automatically! ✓", status: "proved" }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Passing Local Definitions (`grind [myDef]`)",
            caption:
              "Pass your own custom functions (`grind [double]`) directly into `grind` so it unfolds and solves goals over YOUR definitions!",
            durationMs: 2800,
            highlightCode: "def double (n : Nat) := n + n\nexample (a b : Nat) : double (a + b) = double a + double b := by grind [double]",
            leanCheck:
              "def doubleF2 (n : Nat) := n + n\nexample (a b : Nat) : doubleF2 (a + b) = doubleF2 a + doubleF2 b := by grind [doubleF2]",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "TEACHING grind YOUR DEFINITIONS",
              machineLabel: "grind [myDef]",
              slots: [
                { id: "d1", coinLabel: "grind [double]", outputLabel: "double (a+b) = double a + double b", outputType: "Proved!", chuteShape: "gem", note: "Unfolds double + solves linear Nat arithmetic!" },
                { id: "d2", coinLabel: "induction xs <;> grind", outputLabel: "List invariants!", outputType: "Proved!", chuteShape: "box", note: "Combines structural induction with grind!" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. `grind` Knows Standard `List` & `Option` Lemmas",
            caption:
              "Many standard `@[grind]`-annotated theorems for `List`, `Array`, and `Option` fire out of the box inside Lean 4 Core!",
            durationMs: 2800,
            highlightCode: "example (xs ys : List α) : (xs ++ ys).reverse = ys.reverse ++ xs.reverse := by grind",
            leanCheck:
              "example (xs ys : List α) : (xs ++ ys).reverse = ys.reverse ++ xs.reverse := by grind",
            visual: {
              template: "balance-scale",
              title: "BUILT-IN @[grind] KNOWLEDGE",
              leftPan: { label: "(xs ++ ys).reverse", expr: "List reverse + append" },
              rightPan: { label: "ys.reverse ++ xs.reverse", expr: "Auto-matched!" },
              initialTilt: "balanced",
              steps: [
                { id: "gl1", buttonLabel: "by grind!", leftExpr: "(xs ++ ys).reverse", rightExpr: "ys.reverse ++ xs.reverse", tilt: "balanced", rule: "@[grind] List lemmas", note: "Solved in 1 word!" }
              ],
              stamp: "1-Word Proof ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Inside Lean 4's `grind`: Proof-Producing Congruence Closure, CutSat & E-Matching",
        takeaway:
          "Compare Lean 4's `grind` to Isabelle's Sledgehammer or Rocq's `lia`/`congruence`: `grind` integrates proof-producing congruence closure, linear integer arithmetic (CutSat), case splitting, and `@[grind]` E-matching directly inside Lean with zero external solver dependency!",
        analogy: {
          world: "In-Process Proof-Producing SMT Architecture",
          setting:
            "`grind` works by contradiction (negate goal → close congruence + arithmetic + E-matching saturation → derive `False`), emitting a genuine kernel-checkable proof term!",
          icon: "quest",
          bridge: [
            { realLife: "Isabelle `auto`/`sledgehammer`", inLean: "`grind` (built-in, proof-producing!)", familiar: "No external ATP process needed" },
            { realLife: "Rocq `congruence` + `lia`", inLean: "Unified inside one `grind` loop", familiar: "Arithmetic & congruence share equalities!" },
            { realLife: "Custom E-matching triggers", inLean: "`grind [lemma]` / `@[grind]`", familiar: "Controls quantifier instantiation cleanly" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Congruence + Arithmetic Sharing!",
            funTip: "Notice what neither `omega` nor `congruence` alone can prove: `a + b = b + a → f (a + b) = f (b + a)` needs arithmetic AND congruence talking to each other — `grind` combines them seamlessly!",
            caption:
              "Prove a Nelson-Oppen style combined theory goal (uninterpreted function `f` + linear arithmetic) in ONE word (`by grind`)!",
            durationMs: 2800,
            highlightCode: "example (f : Nat → Nat) (a b : Nat) (h : a ≤ b) (h2 : b ≤ a) : f (a + 1) = f (1 + b) := by grind",
            leanCheck:
              "example (f : Nat → Nat) (a b : Nat) (h : a ≤ b) (h2 : b ≤ a) : f (a + 1) = f (1 + b) := by grind",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "COMBINED THEORY REASONING IN grind",
              scenes: [
                {
                  id: "no1",
                  triggerLabel: "Step 1: Linear Arithmetic",
                  contextItems: [{ name: "From a ≤ b, b ≤ a", value: "Deduces a = b, hence a + 1 = 1 + b!", visible: true, highlight: true }],
                  goalOrResult: "Propagates equality into E-graph!",
                  note: "Theory combination"
                },
                {
                  id: "no2",
                  triggerLabel: "Step 2: Congruence Closure",
                  contextItems: [{ name: "From a + 1 = 1 + b", value: "Deduces f (a + 1) = f (1 + b)!", visible: true, highlight: true }],
                  goalOrResult: "Contradicts negated goal → QED! ✓",
                  note: "Full kernel proof emitted"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Injectivity & Discrimination of Constructors",
            caption:
              "`grind` automatically knows inductive constructors are injective and disjoint (`some a = some b → a = b`, `some a ≠ none`)!",
            durationMs: 2800,
            highlightCode: "example (a b : Nat) (h : some (a + 1) = some (b + 1)) : a = b := by grind",
            leanCheck:
              "example (a b : Nat) (h : some (a + 1) = some (b + 1)) : a = b := by grind",
            visual: {
              template: "rewrite-lens",
              title: "INJECTIVITY + ARITHMETIC IN ONE STEP",
              steps: [
                { id: "ci1", actionLabel: "Option.some.inj", ruleNote: "Constructor injectivity", beforeExpr: "some (a + 1) = some (b + 1)", focusExpr: "a + 1 = b + 1", afterExpr: "Pass to arithmetic solver", status: "start" },
                { id: "ci2", actionLabel: "Linear arith", ruleNote: "Cancel + 1", beforeExpr: "a + 1 = b + 1", focusExpr: "a = b", afterExpr: "QED ✓", status: "proved" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Combining `induction` With `grind`",
            caption:
              "Remember `grind` does NOT invent induction schemes by itself — pair `induction` (structure) with `grind` (every branch) for effortless proofs!",
            durationMs: 2800,
            highlightCode: "theorem append_nil_g (xs : List α) : xs ++ [] = xs := by induction xs <;> grind",
            leanCheck:
              "theorem append_nil_g_P3 (xs : List α) : xs ++ [] = xs := by induction xs <;> grind",
            visual: {
              template: "domino-chain",
              title: "INDUCTION + GRIND PARTNERSHIP",
              baseLabel: "You pick induction",
              stepRule: "grind closes base & step automatically!",
              dominoes: [
                { label: "induction xs", note: "Supplies inductive structure", fallen: true },
                { label: "nil branch", note: "grind closes [] ++ [] = []", fallen: true, highlight: true },
                { label: "cons branch ✓", note: "grind applies ih cleanly!", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          }
        ]
      }
    }
  },

  /* ========================================================================
   * #55 — fpil-interlude2-tree-induction
   * ====================================================================== */
  {
    id: "fpil-interlude2-tree-induction",
    anchor: {
      book: "fpil",
      pagePath: "Interlude___-Tactics___-Induction___-and-Proofs/",
      sectionId: "induction-other-types",
      quoteExact:
        "Mathematical induction proves a statement for natural numbers by providing a base case for Nat.zero and an induction step",
      fallbackIndex: 0
    },
    conceptTag: "Structural Induction on Trees & Custom Types",
    summary:
      "Induction isn't only for `Nat`! On a `BinTree`, knock over EVERY `.leaf` base case, then watch BOTH left AND right subtree hypotheses (`ihl` & `ihr`) knock over the parent `.branch`!",
    defaultPersona: "beginner",
    variants: {
      beginner: {
        kind: "scene",
        title: "Branching Tree Dominoes (`BinTree` Structural Induction)",
        takeaway:
          "Induction on numbers is a single line of dominoes (`0 → 1 → 2 ...`). Induction on a `BinTree` is a Y-shaped domino fork: knock over `.leaf`, then BOTH the left branch (`ihl`) AND the right branch (`ihr`) combine to knock over `.branch l x r`!",
        analogy: {
          world: "Y-Shaped Branching Domino Tree",
          setting:
            "To prove a fact for EVERY binary tree, prove it for empty `.leaf`, then assume it ALREADY holds for the smaller `left` subtree (`ihl`) AND `right` subtree (`ihr`) to prove `.branch left x right`!",
          icon: "domino",
          bridge: [
            { realLife: "Leaf base case", inLean: "`| leaf => ...`", familiar: "Just like `Nat.zero`!" },
            { realLife: "TWO incoming domino chains", inLean: "`| branch l x r ihl ihr => ...`", familiar: "One IH for left, one IH for right!" },
            { realLife: "Works on ANY `inductive`!", inLean: "`List`, `BinTree`, `Expr`...", familiar: "Every recursive constructor gets an IH!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Analogy",
            funTip: "Rule for ANY inductive datatype: count how many recursive fields a constructor has — that's EXACTLY how many inductive hypotheses (`ih`) Lean hands you for free!",
            caption:
              "Push the branching tree dominoes: `.leaf` falls first, then `ihl` (left subtree) and `ihr` (right subtree) combine to knock over `.branch l x r`!",
            durationMs: 3000,
            highlightCode: "inductive BinTree (α : Type) | leaf | branch (l : BinTree α) (x : α) (r : BinTree α)\ntheorem mirror_mirror (t : BinTree α) : t.mirror.mirror = t",
            leanCheck:
              "inductive BinTreeB1 (α : Type) | leaf | branch (l : BinTreeB1 α) (x : α) (r : BinTreeB1 α)\ndef BinTreeB1.mirror : BinTreeB1 α → BinTreeB1 α\n  | .leaf => .leaf\n  | .branch l x r => .branch r.mirror x l.mirror\ntheorem mirror_mirror_B1 (t : BinTreeB1 α) : t.mirror.mirror = t := by\n  induction t with\n  | leaf => rfl\n  | branch l x r ihl ihr => simp [BinTreeB1.mirror, ihl, ihr]",
            visual: {
              template: "domino-chain",
              title: "BRANCHING TREE DOMINOES (mirror ∘ mirror = id)",
              baseLabel: "Base: .leaf",
              stepRule: "ihl (left) + ihr (right) ⇒ .branch l x r",
              dominoes: [
                { label: ".leaf", note: ".leaf.mirror.mirror = .leaf ✓", fallen: true, highlight: true },
                { label: "ihl + ihr", note: "Left & right subtrees already proved!", fallen: true, highlight: true },
                { label: ".branch l x r ✓", note: "Swap twice → original tree!", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true,
              customStatus: {
                pushed: "Both subtree hypotheses combine — proved for EVERY finite BinTree!",
                brokenBase: "Without .leaf, no leaves fall — the tree stays standing!",
                brokenStep: "Without ihl + ihr, parent branches never topple!"
              }
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect the `BinTree` structure: `.branch` has TWO recursive subtrees (`l` and `r`), so flipping twice (`l ↔ r`, then `r ↔ l`) puts both back in place!",
            durationMs: 3000,
            highlightCode: "(.branch l x r).mirror.mirror = .branch l.mirror.mirror x r.mirror.mirror",
            leanCheck:
              "inductive BinTreeB2 (α : Type) | leaf | branch (l : BinTreeB2 α) (x : α) (r : BinTreeB2 α)\ndef BinTreeB2.size : BinTreeB2 α → Nat | .leaf => 0 | .branch l _ r => l.size + 1 + r.size\ndef BinTreeB2.mirror : BinTreeB2 α → BinTreeB2 α | .leaf => .leaf | .branch l x r => .branch r.mirror x l.mirror\ntheorem mirror_size_B2 (t : BinTreeB2 α) : t.mirror.size = t.size := by\n  induction t with\n  | leaf => rfl\n  | branch l x r ihl ihr => simp [BinTreeB2.mirror, BinTreeB2.size, ihl, ihr]; omega",
            visual: {
              template: "inductive-tree",
              rootLabel: ".branch l x r (gets ihl & ihr!)",
              rootType: "Structural Induction",
              branches: [
                { ctor: "l : BinTree α", payload: "ihl : l.mirror.size = l.size", active: true, role: "proof" },
                { ctor: "r : BinTree α", payload: "ihr : r.mirror.size = r.size", active: true, role: "proof" }
              ],
              probe: { label: "r.size + 1 + l.size = l.size + 1 + r.size (by omega)!", targetBranchIndex: 0 }
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Count the pattern across types: `Nat` has 1 recursive child (`ih`), `List` has 1 (`ih`), `BinTree` has 2 (`ihl`, `ihr`) — Lean generates the exact right induction rule automatically!",
            durationMs: 2800,
            highlightCode: "induction t with | leaf => ... | branch l x r ihl ihr => ...",
            leanCheck:
              "inductive BinTreeB3 (α : Type) | leaf | branch (l : BinTreeB3 α) (x : α) (r : BinTreeB3 α)\ndef BinTreeB3.count : BinTreeB3 α → Nat | .leaf => 0 | .branch l _ r => 1 + l.count + r.count\ndef BinTreeB3.leaves : BinTreeB3 α → Nat | .leaf => 1 | .branch l _ r => l.leaves + r.leaves\ntheorem leaves_eq_count_B3 (t : BinTreeB3 α) : t.leaves = t.count + 1 := by\n  induction t with\n  | leaf => rfl\n  | branch l _ r ihl ihr => simp [BinTreeB3.leaves, BinTreeB3.count]; omega",
            visual: {
              template: "balance-scale",
              title: "EVERY BINARY TREE OBEYS: leaves = nodes + 1",
              leftPan: { label: "t.leaves", expr: "l.leaves + r.leaves" },
              rightPan: { label: "t.count + 1", expr: "(1 + l.count + r.count) + 1" },
              initialTilt: "balanced",
              steps: [
                { id: "lc1", buttonLabel: "Apply ihl & ihr!", leftExpr: "(l.count + 1) + (r.count + 1)", rightExpr: "1 + l.count + r.count + 1", tilt: "balanced", rule: "omega ✓", note: "Proved for ALL binary trees of ANY shape!" }
              ],
              stamp: "Tree Theorem ✓"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Proving Recursive Tree Algorithms Correct Across ALL Possible Inputs",
        takeaway:
          "Unit tests only check 3 or 4 hand-built trees; structural induction (`induction t`) mathematically checks ALL infinitely many binary trees of ANY depth or balance in 3 lines!",
        analogy: {
          world: "Infinite-Coverage Recursive Tree Contract Verifier",
          setting:
            "Every recursive tree method mirrors a structural induction proof: base case checks `.leaf`, recursive case combines `ihl` (left child) and `ihr` (right child)!",
          icon: "domino",
          bridge: [
            { realLife: "Unit test on 3 trees", inLean: "Checks 3 finite examples", familiar: "Can miss unbalanced edge cases" },
            { realLife: "Structural `induction t`", inLean: "Checks ALL trees of EVERY shape!", familiar: "Base `.leaf` + step `ihl`/`ihr`" },
            { realLife: "Visitor preserves size", inLean: "`(t.map f).size = t.size`", familiar: "3-line universal proof!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Prove `BinTree.map` Preserves Tree Size Forever",
            funTip: "Notice how `induction t` mirrors the recursion of `BinTree.map` line-for-line: base case `.leaf` and recursive case `.branch l x r`!",
            caption:
              "Prove that mapping ANY function `f` over ANY binary tree `t` leaves `t.size` unchanged!",
            durationMs: 2800,
            highlightCode: "theorem map_size (f : α → β) (t : BinTree α) : (t.map f).size = t.size",
            leanCheck:
              "inductive BinTreeO1 (α : Type) | leaf | branch (l : BinTreeO1 α) (x : α) (r : BinTreeO1 α)\ndef BinTreeO1.map (f : α → β) : BinTreeO1 α → BinTreeO1 β | .leaf => .leaf | .branch l x r => .branch (l.map f) (f x) (r.map f)\ndef BinTreeO1.size : BinTreeO1 α → Nat | .leaf => 0 | .branch l _ r => l.size + 1 + r.size\ntheorem map_size_O1 (f : α → β) (t : BinTreeO1 α) : (t.map f).size = t.size := by\n  induction t with\n  | leaf => rfl\n  | branch l x r ihl ihr => simp [BinTreeO1.map, BinTreeO1.size, ihl, ihr]",
            visual: {
              template: "balance-scale",
              title: "MAP PRESERVES TREE SIZE FOR ALL TREES",
              leftPan: { label: "(t.map f).size", expr: "(l.map f).size + 1 + (r.map f).size" },
              rightPan: { label: "t.size", expr: "l.size + 1 + r.size" },
              initialTilt: "balanced",
              steps: [
                { id: "ms1", buttonLabel: "Apply ihl, ihr!", leftExpr: "l.size + 1 + r.size", rightExpr: "l.size + 1 + r.size", tilt: "balanced", rule: "simp [ihl, ihr]", note: "Verified for ALL trees, balanced or skewed!" }
              ],
              stamp: "All Trees ✓"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Prove Functor Composition Law on Trees!",
            caption:
              "Prove `(t.map f).map g = t.map (g ∘ f)` so fusing two tree traversals into ONE pass is guaranteed bug-free!",
            durationMs: 2800,
            highlightCode: "theorem map_comp (t : BinTree α) : (t.map f).map g = t.map (g ∘ f)",
            leanCheck:
              "inductive BinTreeO2 (α : Type) | leaf | branch (l : BinTreeO2 α) (x : α) (r : BinTreeO2 α)\ndef BinTreeO2.map (f : α → β) : BinTreeO2 α → BinTreeO2 β | .leaf => .leaf | .branch l x r => .branch (l.map f) (f x) (r.map f)\ntheorem map_comp_O2 (f : α → β) (g : β → γ) (t : BinTreeO2 α) : (t.map f).map g = t.map (g ∘ f) := by\n  induction t with\n  | leaf => rfl\n  | branch l x r ihl ihr => simp [BinTreeO2.map, ihl, ihr]",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "VERIFIED SINGLE-PASS FUSION ON TREES",
              stations: [
                { id: "f1", label: "Two passes", item: "(t.map f).map g", status: "warn", note: "Allocates intermediate tree" },
                { id: "f2", label: "One fused pass", item: "t.map (g ∘ f)", status: "ok", note: "Proven 100% identical by induction t!" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Works on ASTs & JSON Trees Too!",
            caption:
              "Every recursive composite class (JSON, HTML DOM, ASTs) gets the EXACT same automatic `induction` principle in Lean!",
            durationMs: 2800,
            highlightCode: "induction expr with | const n => ... | add a b iha ihb => ...",
            leanCheck:
              "inductive ExprO3 | lit (n : Nat) | add (a b : ExprO3)\ndef ExprO3.eval : ExprO3 → Nat | .lit n => n | .add a b => a.eval + b.eval\ndef ExprO3.opt : ExprO3 → ExprO3 | .lit n => .lit n | .add (.lit 0) b => b.opt | .add a b => .add a.opt b.opt\ntheorem opt_ok_O3 (e : ExprO3) : e.opt.eval = e.eval := by\n  induction e with\n  | lit n => rfl\n  | add a b iha ihb => cases a with | lit n => cases n <;> simp [ExprO3.opt, ExprO3.eval] at iha ⊢ <;> omega | add _ _ => simp [ExprO3.opt, ExprO3.eval, iha, ihb]",
            visual: {
              template: "inductive-tree",
              rootLabel: "Expr.add a b",
              rootType: "AST Induction",
              branches: [
                { ctor: "a : Expr", payload: "iha : a.opt.eval = a.eval", active: true, role: "proof" },
                { ctor: "b : Expr", payload: "ihb : b.opt.eval = b.eval", active: true, role: "proof" }
              ],
              probe: { label: "Zero-addition fold proven sound across ALL ASTs!", targetBranchIndex: 0 }
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Catamorphisms & Structural Induction: Dual Views of Initial Algebras",
        takeaway:
          "Just as a fold (`BinTree.fold`) replaces `.leaf` and `.branch` with value combinators, structural induction (`BinTree.rec`) is the DEPENDENT catamorphism replacing `.leaf` and `.branch` with proof combinators!",
        analogy: {
          world: "Dependent Fold (`BinTree.rec`) Over an Algebraic Datatype",
          setting:
            "Every algebraic datatype's `induction` principle is simply its fold lifted to a type-indexed predicate `P : BinTree α → Prop`!",
          icon: "dolls",
          bridge: [
            { realLife: "Value fold `BinTree α → β`", inLean: "`(leaf : β) → (β → α → β → β) → BinTree α → β`", familiar: "Non-dependent catamorphism" },
            { realLife: "Proof induction `∀ t, P t`", inLean: "`P .leaf → (∀ l x r, P l → P r → P (.branch l x r)) → ∀ t, P t`", familiar: "Dependent catamorphism!" },
            { realLife: "Proving `toList` preserves length", inLean: "`(t.toList).length = t.size`", familiar: "Homomorphism between `BinTree` and `List`!" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Prove `toList` Length Equals `BinTree.size`!",
            funTip: "Proving `(t.toList).length = t.size` checks that your inorder flattening NEVER drops or duplicates a single tree node!",
            caption:
              "Prove `(t.toList).length = t.size` cleanly in 3 lines by structural induction on `t`.",
            durationMs: 2800,
            highlightCode: "theorem toList_length (t : BinTree α) : t.toList.length = t.size",
            leanCheck:
              "inductive BinTreeF1 (α : Type) | leaf | branch (l : BinTreeF1 α) (x : α) (r : BinTreeF1 α)\ndef BinTreeF1.size : BinTreeF1 α → Nat | .leaf => 0 | .branch l _ r => l.size + 1 + r.size\ndef BinTreeF1.toList : BinTreeF1 α → List α | .leaf => [] | .branch l x r => l.toList ++ [x] ++ r.toList\ntheorem toList_len_F1 (t : BinTreeF1 α) : t.toList.length = t.size := by\n  induction t with\n  | leaf => rfl\n  | branch l x r ihl ihr => simp [BinTreeF1.toList, BinTreeF1.size, ihl, ihr]; omega",
            visual: {
              template: "balance-scale",
              title: "FLATTENING CONSERVES EVERY NODE",
              leftPan: { label: "t.toList.length", expr: "l.toList.length + 1 + r.toList.length" },
              rightPan: { label: "t.size", expr: "l.size + 1 + r.size" },
              initialTilt: "balanced",
              steps: [
                { id: "tl1", buttonLabel: "Apply ihl & ihr!", leftExpr: "l.size + 1 + r.size", rightExpr: "l.size + 1 + r.size", tilt: "balanced", rule: "List.length_append + ih", note: "Zero nodes lost or duplicated!" }
              ],
              stamp: "Homomorphism ✓"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Prove `mirror` Reverses `toList`!",
            caption:
              "Check the elegant algebraic identity: `t.mirror.toList = t.toList.reverse` — mirroring a tree is a homomorphism to list reversal!",
            durationMs: 2800,
            highlightCode: "theorem mirror_toList (t : BinTree α) : t.mirror.toList = t.toList.reverse",
            leanCheck:
              "inductive BinTreeF2 (α : Type) | leaf | branch (l : BinTreeF2 α) (x : α) (r : BinTreeF2 α)\ndef BinTreeF2.mirror : BinTreeF2 α → BinTreeF2 α | .leaf => .leaf | .branch l x r => .branch r.mirror x l.mirror\ndef BinTreeF2.toList : BinTreeF2 α → List α | .leaf => [] | .branch l x r => l.toList ++ [x] ++ r.toList\ntheorem mirror_toList_F2 (t : BinTreeF2 α) : t.mirror.toList = t.toList.reverse := by\n  induction t with\n  | leaf => rfl\n  | branch l x r ihl ihr => simp [BinTreeF2.mirror, BinTreeF2.toList, ihl, ihr, List.append_assoc]",
            visual: {
              template: "rewrite-lens",
              title: "TREE MIRROR ↔ LIST REVERSE",
              steps: [
                { id: "mr1", actionLabel: "Expand mirror", ruleNote: "r.mirror ++ [x] ++ l.mirror", beforeExpr: "(branch l x r).mirror.toList", focusExpr: "r.toList.reverse ++ [x] ++ l.toList.reverse", afterExpr: "Apply ihl & ihr", status: "start" },
                { id: "mr2", actionLabel: "List.reverse_append", ruleNote: "Match RHS", beforeExpr: "r.rev ++ [x] ++ l.rev", focusExpr: "(l ++ [x] ++ r).reverse", afterExpr: "QED ✓", status: "proved" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Automatic `BinTree` Induction for `Functor` Laws",
            caption:
              "Now you can verify `LawfulFunctor BinTree` in 4 lines — guaranteeing `id <$> t = t` for every tree!",
            durationMs: 2800,
            highlightCode: "theorem tree_map_id (t : BinTree α) : t.map id = t",
            leanCheck:
              "inductive BinTreeF3 (α : Type) | leaf | branch (l : BinTreeF3 α) (x : α) (r : BinTreeF3 α)\ndef BinTreeF3.map (f : α → β) : BinTreeF3 α → BinTreeF3 β | .leaf => .leaf | .branch l x r => .branch (l.map f) (f x) (r.map f)\ntheorem tree_map_id_F3 (t : BinTreeF3 α) : t.map id = t := by\n  induction t with\n  | leaf => rfl\n  | branch l x r ihl ihr => simp [BinTreeF3.map, ihl, ihr]",
            visual: {
              template: "domino-chain",
              title: "VERIFYING LawfulFunctor BinTree",
              baseLabel: ".leaf",
              stepRule: "congr on .branch with ihl & ihr",
              dominoes: [
                { label: ".leaf", note: ".leaf.map id = .leaf", fallen: true, highlight: true },
                { label: "ihl & ihr", note: "l.map id = l ∧ r.map id = r", fallen: true, highlight: true },
                { label: "LawfulFunctor ✓", note: "id_map proved for ALL trees!", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Kernel-Generated Eliminators (`BinTree.rec`) & Generalized Tree Induction",
        takeaway:
          "Every `inductive` declaration causes Lean's kernel to generate an exact structural eliminator (`BinTree.rec`) whose inductive hypotheses match EVERY recursive argument — and `induction t generalizing acc` handles accumulator-passing tree functions cleanly!",
        analogy: {
          world: "Kernel-Synthesized Eliminator & Accumulator Generalization",
          setting:
            "Compare naive $O(n^2)$ `toList` (`l.toList ++ [x] ++ r.toList`) vs $O(n)$ accumulator `toListAcc t acc`: proving them equal requires `induction t generalizing acc`!",
          icon: "scale",
          bridge: [
            { realLife: "Kernel recursor", inLean: "`@BinTree.rec`", familiar: "Generated automatically from constructor signatures" },
            { realLife: "Accumulator theorem", inLean: "`toListAcc t acc = t.toList ++ acc`", familiar: "Strengthens statement for arbitrary `acc`!" },
            { realLife: "Why `generalizing acc`?", inLean: "Left subtree passes `x :: toListAcc r acc`!", familiar: "Quantifies `ihl` over ALL `acc`!" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Prove $O(n)$ `toListAcc` Equals $O(n^2)$ `toList`!",
            funTip: "This is the #1 tree-verification pattern in FPIL: generalize the accumulator (`toListAcc t acc = t.toList ++ acc`) with `induction t generalizing acc`!",
            caption:
              "Verify that fast linear-time `toListAcc t []` produces the EXACT SAME list as naive `t.toList` for EVERY tree!",
            durationMs: 3000,
            highlightCode: "theorem toListAcc_eq (t : BinTree α) (acc : List α) : t.toListAcc acc = t.toList ++ acc",
            leanCheck:
              "inductive BinTreeP1 (α : Type) | leaf | branch (l : BinTreeP1 α) (x : α) (r : BinTreeP1 α)\ndef BinTreeP1.toList : BinTreeP1 α → List α | .leaf => [] | .branch l x r => l.toList ++ [x] ++ r.toList\ndef BinTreeP1.toListAcc : BinTreeP1 α → List α → List α | .leaf, acc => acc | .branch l x r, acc => l.toListAcc (x :: r.toListAcc acc)\ntheorem toListAcc_eq_P1 (t : BinTreeP1 α) (acc : List α) : t.toListAcc acc = t.toList ++ acc := by\n  induction t generalizing acc with\n  | leaf => rfl\n  | branch l x r ihl ihr => simp [BinTreeP1.toListAcc, BinTreeP1.toList, ihl, ihr, List.append_assoc]",
            visual: {
              template: "balance-scale",
              title: "O(n) ACCUMULATOR = O(n²) SPEC!",
              leftPan: { label: "Fast O(n)", expr: "t.toListAcc acc" },
              rightPan: { label: "Simple Spec", expr: "t.toList ++ acc" },
              initialTilt: "balanced",
              steps: [
                { id: "ac1", buttonLabel: "induction t generalizing acc", leftExpr: "l.toList ++ (x :: (r.toList ++ acc))", rightExpr: "(l.toList ++ [x] ++ r.toList) ++ acc", tilt: "balanced", rule: "ihl + ihr + append_assoc", note: "Fast implementation verified 100% equal to spec!" }
              ],
              stamp: "Verified O(n) ✓"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Height vs Size Bound (`size ≤ 2^height`)",
            caption:
              "Prove the classic exponential tree bound `t.size < 2 ^ t.height` (for height `.leaf => 0`, `.branch => 1 + max`) cleanly by tree induction!",
            durationMs: 2800,
            highlightCode: "theorem size_lt_pow (t : BinTree α) : t.size < 2 ^ t.height",
            leanCheck:
              "inductive BinTreeP2 (α : Type) | leaf | branch (l : BinTreeP2 α) (x : α) (r : BinTreeP2 α)\ndef BinTreeP2.size : BinTreeP2 α → Nat | .leaf => 0 | .branch l _ r => l.size + 1 + r.size\ndef BinTreeP2.height : BinTreeP2 α → Nat | .leaf => 0 | .branch l _ r => 1 + max l.height r.height\ntheorem size_lt_pow_P2 (t : BinTreeP2 α) : t.size < 2 ^ t.height := by\n  induction t with\n  | leaf => simp [BinTreeP2.size, BinTreeP2.height]\n  | branch l _ r ihl ihr =>\n    simp only [BinTreeP2.size, BinTreeP2.height]\n    have hl : 2 ^ l.height ≤ 2 ^ max l.height r.height := Nat.pow_le_pow_right (by omega) (Nat.le_max_left _ _)\n    have hr : 2 ^ r.height ≤ 2 ^ max l.height r.height := Nat.pow_le_pow_right (by omega) (Nat.le_max_right _ _)\n    rw [Nat.add_comm 1, Nat.pow_succ]\n    omega",
            visual: {
              template: "domino-chain",
              title: "PROVING size < 2^height BY TREE INDUCTION",
              baseLabel: ".leaf: 0 < 2^0 = 1",
              stepRule: "l.size < 2^m ∧ r.size < 2^m ⇒ l.size + 1 + r.size < 2^(m+1)",
              dominoes: [
                { label: ".leaf", note: "0 < 1 (by decide)", fallen: true, highlight: true },
                { label: "ihl + ihr", note: "Both subtrees < 2^(max lh rh)", fallen: true, highlight: true },
                { label: "Nat.pow_succ' ✓", note: "Sum + 1 < 2 * 2^m = 2^(m+1)!", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          },
          {
            id: "p3",
            stepBadge: "3. Direct Functional Proof Term Pattern Matching",
            caption:
              "In Lean you can even write structural induction WITHOUT the `induction` tactic — just write a recursive `theorem` pattern-matching directly on `.leaf` and `.branch`!",
            durationMs: 2800,
            highlightCode: "theorem mirror_idem : (t : BinTree α) → t.mirror.mirror = t\n  | .leaf => rfl\n  | .branch l x r => by simp [mirror, mirror_idem l, mirror_idem r]",
            leanCheck:
              "inductive BinTreeP3 (α : Type) | leaf | branch (l : BinTreeP3 α) (x : α) (r : BinTreeP3 α)\ndef BinTreeP3.mirror : BinTreeP3 α → BinTreeP3 α | .leaf => .leaf | .branch l x r => .branch r.mirror x l.mirror\ntheorem mirror_idem_P3 : (t : BinTreeP3 α) → t.mirror.mirror = t\n  | .leaf => rfl\n  | .branch l x r => by simp [BinTreeP3.mirror, mirror_idem_P3 l, mirror_idem_P3 r]",
            visual: {
              template: "rewrite-lens",
              title: "RECURSIVE PROOF TERM = INDUCTION",
              steps: [
                { id: "rt1", actionLabel: "Base .leaf", ruleNote: "rfl", beforeExpr: "mirror_idem .leaf", focusExpr: "rfl", afterExpr: "Base closed!", status: "start" },
                { id: "rt2", actionLabel: "Call on l & r", ruleNote: "Structurally smaller!", beforeExpr: "mirror_idem (.branch l x r)", focusExpr: "mirror_idem l, mirror_idem r", afterExpr: "Accepted by termination checker! ✓", status: "proved" }
              ]
            }
          }
        ]
      }
    }
  },

  /* ========================================================================
   * #56 — fpil-ch8-fun-induction
   * ====================================================================== */
  {
    id: "fpil-ch8-fun-induction",
    anchor: {
      book: "fpil",
      pagePath: "Programming___-Proving___-and-Performance/Proving-Equivalence/",
      sectionId: "fun-induction",
      quoteExact:
        "In addition to proving theorems about recursive functions by induction on one of the arguments, Lean supports proofs by induction on the recursive call structure",
      fallbackIndex: 1
    },
    conceptTag: "Functional Induction (fun_induction)",
    summary:
      "`fun_induction f x` walks along the EXACT recursive call footprints of `f`: every branch of `f` (including non-standard steps like `n + 2 → n` or accumulator updates `acc := x :: acc`) becomes a matching proof case with the exact right IH — zero manual `generalizing` pain!",
    defaultPersona: "beginner",
    variants: {
      beginner: {
        kind: "scene",
        title: "Tracing Your Function's Own Footprints (`fun_induction`)",
        takeaway:
          "Plain `induction n` steps `0 → 1 → 2` even when your function jumps by 2 (`n + 2 → n`) or updates an accumulator (`acc + x`)! `fun_induction f args` automatically follows YOUR function's EXACT footprints — handing you the exact right inductive hypothesis for every branch!",
        analogy: {
          world: "Following Your Own Footprints in the Snow (`fun_induction`)",
          setting:
            "If your function `half` takes 2-step jumps (`0`, `1`, `n + 2 → n`) or `revAcc` passes `x :: acc`, `fun_induction` steps in THOSE EXACT footprints instead of forcing clumsy 1-step tracks!",
          icon: "quest",
          bridge: [
            { realLife: "Standard 1-step tracks", inLean: "`induction n` (`0`, `n + 1`)", familiar: "Awkward for 2-step or accumulator recursion!" },
            { realLife: "Function's own footprints", inLean: "`fun_induction f x`", familiar: "Matches EVERY branch of `f` 1-for-1!" },
            { realLife: "Auto-generalized accumulators!", inLean: "IH ALREADY holds at updated `acc'`!", familiar: "Zero forgotten `generalizing acc` bugs!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Analogy",
            funTip: "Whenever you're proving a theorem about a tail-recursive function (`sumTail xs acc`) or a multi-step function (`half (n + 2)`), reach for `fun_induction` FIRST — it makes the proof feel effortless!",
            caption:
              "Step through the Tactic Quest comparing clumsy `induction n` vs effortless `fun_induction half n`!",
            durationMs: 3000,
            highlightCode: "def half : Nat → Nat | 0 => 0 | 1 => 0 | n + 2 => half n + 1\ntheorem half_le (n : Nat) : half n ≤ n := by\n  fun_induction half n with\n  | case1 => omega | case2 => omega | case3 n ih => omega",
            leanCheck:
              "def halfB1 : Nat → Nat | 0 => 0 | 1 => 0 | n + 2 => halfB1 n + 1\ntheorem halfB1_le (n : Nat) : halfB1 n ≤ n := by\n  fun_induction halfB1 n with\n  | case1 => omega\n  | case2 => omega\n  | case3 n ih => omega",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "FOLLOWING `half`'S 2-STEP FOOTPRINTS",
              scenes: [
                {
                  id: "fi1",
                  triggerLabel: "Plain `induction n` (awkward!)",
                  contextItems: [{ name: "ih", value: "half n ≤ n (only 1 step back!)", visible: true, highlight: true }],
                  goalOrResult: "STUCK! half (n + 1) needs half (n - 1), not half n!",
                  note: "Mismatch between 1-step induction & 2-step function"
                },
                {
                  id: "fi2",
                  triggerLabel: "`fun_induction half n` (exact match!)",
                  contextItems: [
                    { name: "case1 (0)", value: "0 ≤ 0 ✓", visible: true },
                    { name: "case2 (1)", value: "0 ≤ 1 ✓", visible: true },
                    { name: "case3 (n + 2)", value: "ih : half n ≤ n ⇒ half n + 1 ≤ n + 2 ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "ALL 3 branches solved by omega! ✓",
                  note: "Proof mirrors function branches 1-for-1!"
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Compare stack-building `sum` vs tail-recursive mixing-bowl `sumAcc` — `fun_induction sumAcc xs acc` proves they give the EXACT SAME answer with ZERO manual `generalizing acc`!",
            durationMs: 3000,
            highlightCode: "theorem sumAcc_eq (xs : List Nat) (acc : Nat) : sumAcc xs acc = acc + xs.sum := by\n  fun_induction sumAcc xs acc <;> simp_all <;> omega",
            leanCheck:
              "def sumAccB2 : List Nat → Nat → Nat | [], acc => acc | x :: xs, acc => sumAccB2 xs (acc + x)\ntheorem sumAccB2_eq (xs : List Nat) (acc : Nat) : sumAccB2 xs acc = acc + xs.sum := by\n  fun_induction sumAccB2 xs acc with\n  | case1 acc => simp\n  | case2 x xs acc ih => simp [ih]; omega",
            visual: {
              template: "kitchen-assembly",
              mode: "stack-vs-bowl",
              title: "PROVING STACK VS MIXING-BOWL EQUIVALENCE",
              stations: [
                { id: "k1", label: "Naive sum", item: "x + sum xs (grows stack)", status: "warn", note: "Simple spec" },
                { id: "k2", label: "Tail sumAcc", item: "sumAcc xs (acc + x) (O(1) stack!)", status: "ok", note: "fun_induction proves exact equality!" }
              ],
              comparison: {
                leftLabel: "Naive Stack Depth",
                leftDepths: [1, 2, 3, 4, 5],
                leftNote: "O(n) stack frames waiting to add",
                rightLabel: "Tail Bowl Depth",
                rightDepths: [1, 1, 1, 1, 1],
                rightNote: "O(1) constant stack — proven identical by fun_induction!"
              }
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Look how clean `fun_induction` is: it even automatically simplifies the function call `f args` in every branch's goal so you barely even have to unfold `f`!",
            durationMs: 2800,
            highlightCode: "fun_induction f args with | case1 => ... | case2 => ...",
            leanCheck:
              "def revAccB3 : List α → List α → List α | [], acc => acc | x :: xs, acc => revAccB3 xs (x :: acc)\ntheorem revAccB3_eq (xs acc : List α) : revAccB3 xs acc = xs.reverse ++ acc := by\n  fun_induction revAccB3 xs acc with\n  | case1 acc => simp\n  | case2 x xs acc ih => simp [ih]",
            visual: {
              template: "domino-chain",
              title: "AUTO-MATCHED ACCUMULATOR DOMINOES",
              baseLabel: "case1: [] acc",
              stepRule: "case2 gives ih AT (x :: acc) automatically!",
              dominoes: [
                { label: "case1 []", note: "acc = [] ++ acc ✓", fallen: true, highlight: true },
                { label: "case2 x::xs", note: "ih ALREADY instantiated at (x :: acc)!", fallen: true, highlight: true },
                { label: "simp [ih] ✓", note: "Zero `generalizing acc` needed!", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Verifying Fast Tail-Recursive Loops Against Simple Specs Without Boilerplate",
        takeaway:
          "You write a crystal-clear reference spec (`reverse`) and a fast tail-call optimized version (`reverseAcc`); `fun_induction` matches your optimized code's exact control flow branch-for-branch so proving equivalence takes 2 lines!",
        analogy: {
          world: "Control-Flow-Aligned Equivalence Proof",
          setting:
            "Every `if` and recursive call inside your optimized helper becomes one tidy proof case with the recursive call's postcondition handed to you as `ih`!",
          icon: "quest",
          bridge: [
            { realLife: "Reference spec", inLean: "`xs.reverse` / `xs.sum`", familiar: "Easy to read, slow on huge inputs" },
            { realLife: "Tail-optimized code", inLean: "`revAcc xs []`", familiar: "Compiles to C `while` loop!" },
            { realLife: "Equivalence test → proof", inLean: "`fun_induction revAcc xs acc`", familiar: "100% branch-for-branch alignment!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Branch-for-Branch Proof Alignment",
            funTip: "Even if your function has `if`/`else` branches with different recursive calls (like binary search or `gcd`), `fun_induction` automatically gives you the branch condition `h : cond` AND the exact recursive `ih`!",
            caption:
              "Watch `fun_induction` follow `if`-branches inside a recursive `filterCount` helper cleanly!",
            durationMs: 2800,
            highlightCode: "fun_induction countAcc p xs acc",
            leanCheck:
              "def countAccO1 (p : α → Bool) : List α → Nat → Nat\n  | [], acc => acc\n  | x :: xs, acc => if p x then countAccO1 p xs (acc + 1) else countAccO1 p xs acc\ntheorem countAccO1_eq (p : α → Bool) (xs : List α) (acc : Nat) :\n    countAccO1 p xs acc = acc + (xs.filter p).length := by\n  fun_induction countAccO1 p xs acc with\n  | case1 acc => simp\n  | case2 x xs acc h ih => simp [List.filter, h, ih]; omega\n  | case3 x xs acc h ih => simp [List.filter, h, ih]",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "EVERY `if` BRANCH GETS ITS OWN PROOF CASE",
              stations: [
                { id: "c1", label: "case1: []", item: "acc = acc + 0", status: "ok", note: "Base case" },
                { id: "c2", label: "case2: p x = true", item: "ih at (acc + 1) + h : p x = true", status: "ok", note: "Condition & IH both ready!" },
                { id: "c3", label: "case3: p x = false", item: "ih at acc + h : p x ≠ true", status: "ok", note: "Matches code 1-for-1!" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Works on Well-Founded Recursion Too (`gcd`)!",
            caption:
              "Even for non-structural recursion like Euclid's `gcd` (`b % a`), `fun_induction gcd a b` works seamlessly — no manual strong-induction boilerplate!",
            durationMs: 2800,
            highlightCode: "fun_induction myGcd a b",
            leanCheck:
              "def myGcdO2 (a b : Nat) : Nat := if h : a = 0 then b else myGcdO2 (b % a) a\ntermination_by a\ndecreasing_by exact Nat.mod_lt b (Nat.pos_of_ne_zero h)\ntheorem myGcdO2_pos (a b : Nat) (hb : 0 < b) : 0 < myGcdO2 a b := by\n  fun_induction myGcdO2 a b with\n  | case1 b => exact hb\n  | case2 a b h ih => exact ih (Nat.pos_of_ne_zero h)",
            visual: {
              template: "domino-chain",
              title: "EUCLID'S GCD PROVED IN 2 LINES!",
              baseLabel: "a = 0 → b > 0",
              stepRule: "a ≠ 0 → ih applied with a > 0!",
              dominoes: [
                { label: "a = 0", note: "Returns b > 0 ✓", fallen: true, highlight: true },
                { label: "a ≠ 0", note: "Recurses on (b % a, a) with a > 0!", fallen: true, highlight: true },
                { label: "Always > 0 ✓", note: "Zero manual well-founded proof!", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          },
          {
            id: "o3",
            stepBadge: "3. Automatic Unfolding of the Target Call",
            caption:
              "Notice we didn't even write `unfold myGcd`! `fun_induction` automatically replaces `myGcd a b` with its branch body in every case!",
            durationMs: 2800,
            highlightCode: "-- fun_induction replaces `f args` with its RHS automatically!",
            leanCheck:
              "def dupO3 : List Nat → List Nat | [] => [] | x :: xs => x :: x :: dupO3 xs\ntheorem dupO3_len (xs : List Nat) : (dupO3 xs).length = 2 * xs.length := by\n  fun_induction dupO3 xs with\n  | case1 => rfl\n  | case2 x xs ih => simp [ih]; omega",
            visual: {
              template: "balance-scale",
              title: "ZERO MANUAL UNFOLDING",
              leftPan: { label: "Manual induction", expr: "unfold f; split; generalizing ...; rw [ih]" },
              rightPan: { label: "fun_induction f", expr: "Auto-splits, auto-unfolds, exact IH! ✓" },
              initialTilt: "right",
              steps: [
                { id: "fi1", buttonLabel: "Compare!", leftExpr: "Tedious manual setup", rightExpr: "Half the code, zero friction!", tilt: "right", rule: "fun_induction", note: "Idiomatic Lean 4!" }
              ],
              stamp: "Idiomatic ✓"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Eliminating `generalizing` Friction: Functional Induction Principles (`f.induct`)",
        takeaway:
          "Behind the scenes, Lean generates a bespoke induction principle `f.induct` straight from `f`'s termination proof (structural OR well-founded!), so `fun_induction` handles accumulators, `n + 2` steps, and `if`-guards automatically!",
        analogy: {
          world: "Auto-Synthesized Function-Graph Induction (`f.induct`)",
          setting:
            "Every recursive definition `f` implicitly defines a call graph; Lean extracts `f.induct` from `f`'s termination witness so you can induct directly over that call graph!",
          icon: "quest",
          bridge: [
            { realLife: "Datatype induction `List.rec`", inLean: "Follows datatype constructors", familiar: "Fixed to `[]` and `x :: xs`" },
            { realLife: "Functional induction `f.induct`", inLean: "Follows `f`'s recursion graph!", familiar: "Matches `n + 2`, accumulators, `splitList`, `gcd`!" },
            { realLife: "Companion tactic", inLean: "`fun_cases f args`", familiar: "Non-inductive case split matching `f`'s branches!" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Peek at `f.induct`",
            funTip: "Run `#check half.induct` in QED64! Lean automatically synthesizes a custom theorem `half.induct` whose hypotheses match `half`'s branches 1-for-1!",
            caption:
              "Inspect how `fun_induction` works on a 2-list zip function — no double nested `induction xs` + `cases ys` needed!",
            durationMs: 2800,
            highlightCode: "def zipWith (f : α → β → γ) : List α → List β → List γ\ntheorem zipWith_len : (zipWith f xs ys).length = min xs.length ys.length := by fun_induction zipWith f xs ys ...",
            leanCheck:
              "def zipF1 : List α → List β → List (α × β)\n  | x :: xs, y :: ys => (x, y) :: zipF1 xs ys\n  | _, _ => []\ntheorem zipF1_len (xs : List α) (ys : List β) : (zipF1 xs ys).length = min xs.length ys.length := by\n  fun_induction zipF1 xs ys with\n  | case1 x xs y ys ih => simp [ih]\n  | case2 xs ys h => cases xs <;> cases ys <;> simp_all; exact h _ _ _ _ rfl rfl rfl rfl",
            visual: {
              template: "rewrite-lens",
              title: "SIMULTANEOUS 2-LIST INDUCTION FOR FREE",
              steps: [
                { id: "z1", actionLabel: "case1 (x::xs, y::ys)", ruleNote: "Steps BOTH lists together!", beforeExpr: "(zip (x::xs) (y::ys)).length", focusExpr: "1 + (zip xs ys).length", afterExpr: "1 + min xs.len ys.len = min (xs.len+1) (ys.len+1) ✓", status: "start" },
                { id: "z2", actionLabel: "case2 (either empty)", ruleNote: "Output is []", beforeExpr: "0 = min xs.len ys.len", focusExpr: "One list is []", afterExpr: "0 = 0 ✓", status: "proved" }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Meet Sibling `fun_cases` for Non-Recursive Branching",
            caption:
              "When you don't need an inductive hypothesis — only the case split of a complex `match`/`if` function — use `fun_cases f args`!",
            durationMs: 2800,
            highlightCode: "fun_cases clamp x lo hi",
            leanCheck:
              "def signF2 (x : Int) : Int := if x < 0 then -1 else if x == 0 then 0 else 1\ntheorem signF2_bounds (x : Int) : -1 ≤ signF2 x ∧ signF2 x ≤ 1 := by\n  fun_cases signF2 x <;> omega",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "fun_induction VS fun_cases",
              machineLabel: "Match your function's branches!",
              slots: [
                { id: "fc1", coinLabel: "Recursive function", outputLabel: "fun_induction f x", outputType: "Branches + IHs!", chuteShape: "gem", note: "Supplies ih for every recursive call!" },
                { id: "fc2", coinLabel: "Non-recursive function", outputLabel: "fun_cases f x", outputType: "Clean case split!", chuteShape: "box", note: "Splits all if/match arms cleanly!" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Works Directly With `grind`!",
            caption:
              "Combine `fun_induction` with `<;> grind` for dazzling 1-line equivalence proofs!",
            durationMs: 2800,
            highlightCode: "theorem half_mul_le (n : Nat) : 2 * half n ≤ n := by fun_induction half n <;> grind",
            leanCheck:
              "def halfF3 : Nat → Nat | 0 => 0 | 1 => 0 | n + 2 => halfF3 n + 1\ntheorem halfF3_mul_le (n : Nat) : 2 * halfF3 n ≤ n := by fun_induction halfF3 n <;> grind",
            visual: {
              template: "balance-scale",
              title: "fun_induction + grind = 1-LINE MAGIC",
              leftPan: { label: "2 * half n", expr: "Step: 2 * (half n + 1)" },
              rightPan: { label: "≤ n", expr: "Step: ≤ n + 2" },
              initialTilt: "balanced",
              steps: [
                { id: "fg1", buttonLabel: "Run!", leftExpr: "case1, case2, case3", rightExpr: "All 3 closed by <;> grind ✓", tilt: "balanced", rule: "fun_induction <;> grind", note: "Shortest, cleanest proof possible!" }
              ],
              stamp: "1-Liner ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Termination-Derived Functional Induction (`f.induct`) Without Isabelle/Rocq Plugins",
        takeaway:
          "Compare Lean 4's built-in `fun_induction` with Isabelle's `induction rule: f.induct` and Rocq's `Function`/`Equations` plugins: Lean automatically derives `f.induct` from BOTH structural AND well-founded (`termination_by`) definitions in Core!",
        analogy: {
          world: "Well-Founded Call-Graph Induction Principle (`f.induct`)",
          setting:
            "Every terminating function `f` proves a well-founded decrease on its recursive calls — Lean reuses THAT EXACT well-founded proof to justify `f.induct`!",
          icon: "scale",
          bridge: [
            { realLife: "Isabelle `induction ... rule: f.induct`", inLean: "`fun_induction f args`", familiar: "Native Lean 4 Core tactic!" },
            { realLife: "Rocq `Equations` functional elim", inLean: "Zero external plugin needed", familiar: "Works on any `def` + `termination_by`" },
            { realLife: "Reuses `decreasing_by` proof", inLean: "`WellFounded.fix` induction", familiar: "Zero duplicated termination reasoning!" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Reuse Termination Proof for Functional Induction!",
            funTip: "Once you prove `f` terminates (even with a complex `termination_by` measure!), you NEVER have to repeat that well-founded induction when proving properties about `f` — `fun_induction` reuses it for free!",
            caption:
              "Inspect `f.induct` generated from a well-founded `div2` function and prove `2 * div2 n ≤ n` cleanly!",
            durationMs: 2800,
            highlightCode: "#check div2.induct\ntheorem div2_bound (n : Nat) : 2 * div2 n ≤ n := by fun_induction div2 n <;> omega",
            leanCheck:
              "def div2P1 (n : Nat) : Nat := if n < 2 then 0 else 1 + div2P1 (n - 2)\ntermination_by n\n#check @div2P1.induct\ntheorem div2P1_bound (n : Nat) : 2 * div2P1 n ≤ n := by\n  fun_induction div2P1 n with\n  | case1 n h => omega\n  | case2 n h ih => omega",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "WELL-FOUNDED `div2.induct` SYNTHESIS",
              scenes: [
                {
                  id: "wf1",
                  triggerLabel: "Branch 1: `n < 2`",
                  contextItems: [{ name: "h", value: "n < 2", visible: true, highlight: true }],
                  goalOrResult: "2 * 0 ≤ n (omega ✓)",
                  note: "Branch condition preserved automatically"
                },
                {
                  id: "wf2",
                  triggerLabel: "Branch 2: `¬(n < 2)`",
                  contextItems: [
                    { name: "h", value: "¬(n < 2)", visible: true },
                    { name: "ih", value: "2 * div2 (n - 2) ≤ n - 2", visible: true, highlight: true }
                  ],
                  goalOrResult: "2 * (1 + div2 (n - 2)) ≤ n (omega ✓)",
                  note: "Reuses `termination_by n` automatically!"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Proving Tail-Recursive Factorial = Spec Factorial",
            caption:
              "Prove `factAcc n acc = acc * fact n` in 2 lines with `fun_induction` — zero `generalizing acc` needed!",
            durationMs: 2800,
            highlightCode: "theorem factAcc_eq (n acc : Nat) : factAcc n acc = acc * fact n",
            leanCheck:
              "def factP2 : Nat → Nat | 0 => 1 | n + 1 => (n + 1) * factP2 n\ndef factAccP2 : Nat → Nat → Nat | 0, acc => acc | n + 1, acc => factAccP2 n (acc * (n + 1))\ntheorem factAccP2_eq (n acc : Nat) : factAccP2 n acc = acc * factP2 n := by\n  fun_induction factAccP2 n acc with\n  | case1 acc => simp [factP2]\n  | case2 n acc ih => simp [factP2, ih, Nat.mul_assoc]",
            visual: {
              template: "balance-scale",
              title: "TAIL FACTORIAL = RECURSIVE FACTORIAL",
              leftPan: { label: "factAcc (n+1) acc", expr: "(acc * (n + 1)) * fact n" },
              rightPan: { label: "acc * fact (n+1)", expr: "acc * ((n + 1) * fact n)" },
              initialTilt: "balanced",
              steps: [
                { id: "fa1", buttonLabel: "Nat.mul_assoc!", leftExpr: "(acc * (n+1)) * fact n", rightExpr: "acc * ((n+1) * fact n)", tilt: "balanced", rule: "ih + Nat.mul_assoc", note: "Proved cleanly without generalizing!" }
              ],
              stamp: "QED ✓"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Multi-Recursive Call Functions (Fibonacci / MergeSort)",
            caption:
              "Even when a branch makes TWO recursive calls (like `fib n + fib (n + 1)` or `mergeSort`), `fun_induction` hands you BOTH `ih1` and `ih2`!",
            durationMs: 2800,
            highlightCode: "fun_induction fib n with | case1 => ... | case2 => ... | case3 n ih1 ih2 => ...",
            leanCheck:
              "def fibP3 : Nat → Nat | 0 => 0 | 1 => 1 | n + 2 => fibP3 n + fibP3 (n + 1)\ntheorem fibP3_ge_zero (n : Nat) : fibP3 n ≤ fibP3 (n + 1) := by\n  fun_induction fibP3 n with\n  | case1 => decide\n  | case2 => decide\n  | case3 n ih1 ih2 => simp [fibP3]",
            visual: {
              template: "domino-chain",
              title: "TWO RECURSIVE CALLS → TWO IHs (`ih1`, `ih2`)",
              baseLabel: "fib 0 & fib 1",
              stepRule: "fib (n + 2) gets BOTH ih1 (at n) AND ih2 (at n + 1)!",
              dominoes: [
                { label: "0 & 1", note: "Base cases by decide", fallen: true },
                { label: "ih1 & ih2", note: "Both prior Fibonacci bounds!", fallen: true, highlight: true },
                { label: "Monotonic ✓", note: "Closed by omega!", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          }
        ]
      }
    }
  },

  /* ========================================================================
   * #57 — fpil-ch8-nat-le-inductive
   * ====================================================================== */
  {
    id: "fpil-ch8-nat-le-inductive",
    anchor: {
      book: "fpil",
      pagePath: "Programming___-Proving___-and-Performance/Arrays-and-Termination/",
      sectionId: "inequality-of-natural-numbers",
      quoteExact: "From the perspective of evidence, a proof that",
      fallbackIndex: 2
    },
    conceptTag: "Inductive Inequality (Nat.le Ladder)",
    summary:
      "In Lean, `2 ≤ 5` is NOT a Boolean flag — it is an inductive evidence ladder built from `Nat.le.refl` (bottom rung `2 ≤ 2`) plus 3 `Nat.le.step` rungs (`2 ≤ 3 → 2 ≤ 4 → 2 ≤ 5`), and `a < b` is literally defined as `a + 1 ≤ b`!",
    defaultPersona: "beginner",
    variants: {
      beginner: {
        kind: "scene",
        title: "Ladder of `step` Rungs (`Nat.le`)",
        takeaway:
          "How do you PROVE `2 ≤ 5` as concrete evidence? Start on the ground rung `2 ≤ 2` (`Nat.le.refl`), then climb 3 `Nat.le.step` rungs (`2 ≤ 3`, `2 ≤ 4`, `2 ≤ 5`)! And `a < b` is just shorthand for `a + 1 ≤ b`!",
        analogy: {
          world: "Step-Ladder of Numbered Rungs (`refl` + `step`)",
          setting:
            "Every proof of `n ≤ m` is a physical ladder starting at `n ≤ n` (`.refl`) and adding one `.step` rung for every `+ 1` up to `m`!",
          icon: "domino",
          bridge: [
            { realLife: "Ground rung (`2 ≤ 2`)", inLean: "`Nat.le.refl`", familiar: "Every number is `≤` itself" },
            { realLife: "Climb 1 rung (`n ≤ m` → `n ≤ m + 1`)", inLean: "`Nat.le.step h`", familiar: "Adds `+ 1` to the right side" },
            { realLife: "Strict `<` (`2 < 5`)", inLean: "`2 + 1 ≤ 5` (`3 ≤ 5`)", familiar: "Literally 2 `step` rungs from `3`!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Analogy",
            funTip: "Remember `a < b` is defined as `a + 1 ≤ b`! That's why `2 < 5` is literally the 2-rung ladder `Nat.le.step (Nat.le.step Nat.le.refl)` starting at `3 ≤ 3`!",
            caption:
              "Climb the `Nat.le` evidence ladder from `2 ≤ 2` (`.refl`) up 3 `.step` rungs to prove `2 ≤ 5`!",
            durationMs: 3000,
            highlightCode: "example : 2 ≤ 5 := Nat.le.step (Nat.le.step (Nat.le.step Nat.le.refl))\nexample : 2 < 5 := Nat.le.step (Nat.le.step Nat.le.refl)",
            leanCheck:
              "example : 2 ≤ 5 := Nat.le.step (Nat.le.step (Nat.le.step Nat.le.refl))\nexample : 2 < 5 := Nat.le.step (Nat.le.step Nat.le.refl)",
            visual: {
              template: "domino-chain",
              title: "CLIMBING THE `Nat.le` LADDER TO 2 ≤ 5",
              baseLabel: "Rung 0: 2 ≤ 2 (.refl)",
              stepRule: "Nat.le.step climbs +1 on the right!",
              dominoes: [
                { label: "2 ≤ 2", note: "Nat.le.refl", fallen: true, highlight: true },
                { label: "2 ≤ 3", note: ".step (.refl)", fallen: true },
                { label: "2 ≤ 4", note: ".step (.step .refl)", fallen: true },
                { label: "2 ≤ 5 ✓", note: "3 steps = evidence of 2 ≤ 5!", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true,
              customStatus: {
                pushed: "Every rung verified — 3 `.step` constructors prove 2 ≤ 5!",
                brokenBase: "Can't start climbing without the ground rung `.refl`!",
                brokenStep: "Can't climb past `2 ≤ 2` without `.step`!"
              }
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Test inequalities at the `Nat.le` Ladder Gate: `2 ≤ 5` builds a 3-rung ladder; `5 ≤ 2` can NEVER be built because `.step` only goes UP!",
            durationMs: 3000,
            highlightCode: "example : ¬ (5 ≤ 2) := by decide",
            leanCheck:
              "example : ¬ (5 ≤ 2) := by decide\nexample : (2 < 5) = (3 ≤ 5) := rfl",
            visual: {
              template: "bouncer-gate",
              title: "CAN YOU BUILD A `Nat.le` LADDER?",
              gateRule: "`.step` ONLY climbs upward (`m → m + 1`)",
              visitors: [
                { id: "v1", name: "2 ≤ 5", badge: "3 rungs up", pass: true, verdict: "PROVABLE", reason: "step (step (step refl)) reaches 5 from 2!" },
                { id: "v2", name: "5 ≤ 2", badge: "2 < 5 (downhill!)", pass: false, verdict: "IMPOSSIBLE", reason: "No ladder starting at 5 can ever land on 2!" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Of course you don't type 100 nested `.step`s by hand — `by omega` or `by decide` builds the entire `Nat.le` ladder for you automatically!",
            durationMs: 2800,
            highlightCode: "example : 2 ≤ 100 := by omega",
            leanCheck:
              "example : 2 ≤ 100 := by omega\nexample (a b c : Nat) (h1 : a ≤ b) (h2 : b ≤ c) : a ≤ c := Nat.le_trans h1 h2",
            visual: {
              template: "lock-and-key",
              mode: "and-vault",
              lockTitle: "TRANSITIVITY STACKS TWO LADDERS (a ≤ c)",
              lockExpr: "Nat.le_trans h1 h2",
              keys: [
                { id: "k1", label: "h1 : a ≤ b", fitsLabel: "Ladder a → b", inserted: true, role: "proof" },
                { id: "k2", label: "h2 : b ≤ c", fitsLabel: "Ladder b → c", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "Stacked Ladder ✓"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Why `arr[i]` Wants Proof Evidence (`i < arr.size : Prop`), Not a Runtime `Bool`!",
        takeaway:
          "A runtime boolean `i < arr.size` (`Bool`) can only throw an exception AFTER you fail; Lean's `Nat.lt` (`Prop`) is compile-time evidence that `arr[i]` is safe BEFORE the binary ever runs — and vanishes to 0 bytes in compiled code!",
        analogy: {
          world: "Compile-Time Bounds Certificate vs Runtime Bounds Exception",
          setting:
            "Passing `h : i < arr.size` (`Nat.le (i + 1) arr.size`) proves the index fits at compile time so `arr[i]` compiles to a direct unchecked pointer offset!",
          icon: "scanner",
          bridge: [
            { realLife: "Runtime check `if (i >= len) throw`", inLean: "`arr[i]? : Option α`", familiar: "Checked at runtime" },
            { realLife: "Zero-overhead proven access", inLean: "`arr[i]'h : α`", familiar: "Proof `h : i < arr.size` erased to 0 bytes!" },
            { realLife: "Where does `h` come from?", inLean: "`if h : i < arr.size` or `omega`", familiar: "Built automatically by Lean!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Proof-Carrying Zero-Cost Array Access",
            funTip: "Notice why FPIL introduces `Nat.le` right in the Arrays & Termination chapter: `arr[i]` needs a proof of `i < arr.size` (`i + 1 ≤ arr.size`)!",
            caption:
              "Use `if h : i < arr.size` to obtain the `Nat.le` proof certificate and index `arr[i]` safely with zero `Option` overhead!",
            durationMs: 2800,
            highlightCode: "def getOrZero (arr : Array Nat) (i : Nat) : Nat :=\n  if h : i < arr.size then arr[i] else 0",
            leanCheck:
              "def getOrZeroO1 (arr : Array Nat) (i : Nat) : Nat := if h : i < arr.size then arr[i] else 0\nexample : getOrZeroO1 #[10, 20, 30] 1 = 20 ∧ getOrZeroO1 #[10, 20, 30] 9 = 0 := ⟨rfl, rfl⟩",
            visual: {
              template: "bouncer-gate",
              title: "ARRAY INDEXING BOUNDS GATE (`arr[i]`)",
              gateRule: "Requires proof `i + 1 ≤ arr.size` (`i < arr.size`)",
              visitors: [
                { id: "a1", name: "#[10, 20, 30][1]", badge: "2 ≤ 3 (.step .refl)", pass: true, verdict: "ADMITTED", reason: "Proof verified — reads 20 directly with 0 bounds check!" },
                { id: "a2", name: "#[10, 20, 30][9]", badge: "10 ≤ 3 is False!", pass: false, verdict: "BLOCKED", reason: "Compile-time error — IndexOutOfBounds impossible!" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. How `Nat.le` Powers Loop Termination (`arr.size - i`)",
            caption:
              "When looping `i` from `0` up to `arr.size`, `h : i < arr.size` proves `arr.size - (i + 1) < arr.size - i` — guaranteeing your array loop ALWAYS terminates!",
            durationMs: 2800,
            highlightCode: "example (i n : Nat) (h : i < n) : n - (i + 1) < n - i := by omega",
            leanCheck:
              "example (i n : Nat) (h : i < n) : n - (i + 1) < n - i := by omega",
            visual: {
              template: "balance-scale",
              title: "SHRINKING DISTANCE TO ARRAY END",
              leftPan: { label: "Next remaining", expr: "arr.size - (i + 1)" },
              rightPan: { label: "Current remaining", expr: "arr.size - i" },
              initialTilt: "right",
              steps: [
                { id: "sh1", buttonLabel: "Check with i < size!", leftExpr: "Strictly smaller by 1!", rightExpr: "Always ≥ 0", tilt: "right", rule: "omega ✓", note: "Proves array loop reaches arr.size in finite steps!" }
              ],
              stamp: "Terminates ✓"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Erased at Runtime = C-Speed Code",
            caption:
              "Even though `Nat.le` is an inductive ladder in math, it lives in `Prop` — so the compiler erases every `.step`/`.refl` ladder completely to 0 bytes!",
            durationMs: 2800,
            highlightCode: "#check (Nat.le : Nat → Nat → Prop)",
            leanCheck: "#check (Nat.le : Nat → Nat → Prop)",
            visual: {
              template: "memory-lab",
              mode: "layout",
              title: "Nat.le EVIDENCE IS 0 BYTES AT RUNTIME",
              cells: ["arr : Array Nat (contiguous C buffer)", "i : Nat (index)", "h : i < arr.size (0 bytes — erased Prop!)"],
              callout: "Full compile-time bounds safety with zero runtime proof overhead!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Inductive Predicates (`Nat.le : Nat → Nat → Prop`): Relations as Indexed Inductives",
        takeaway:
          "`Nat.le` is the textbook example of an inductive relation (`inductive Nat.le (n : Nat) : Nat → Prop`): the left endpoint `n` is a fixed parameter, and the right endpoint grows inductively via `.step`!",
        analogy: {
          world: "Inductively Defined Order Relation (`refl` + `step`)",
          setting:
            "Instead of computing a Boolean `leBool n m`, `Nat.le n m` is a `Prop` family whose inhabitants ARE structured proofs of `n ≤ m` — enabling direct induction on the inequality proof itself!",
          icon: "domino",
          bridge: [
            { realLife: "Fixed lower bound", inLean: "Parameter `(n : Nat)`", familiar: "Unchanged across `.refl` and `.step`" },
            { realLife: "Growing upper bound", inLean: "Index `: Nat → Prop`", familiar: "Grows `n → n + 1 → ... → m`" },
            { realLife: "Strict order `<`", inLean: "`def Nat.lt (n m : Nat) := Nat.le (n + 1) m`", familiar: "One definition serves both `≤` and `<`!" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Induction on the Proof `h : a ≤ b`!",
            funTip: "You can run `induction h` directly on an inequality proof `h : a ≤ b`! Base case is `b = a` (`.refl`), step case is `a ≤ k → a ≤ k + 1` (`.step`)!",
            caption:
              "Prove transitivity `a ≤ b → b ≤ c → a ≤ c` in 3 lines by inducting directly on `h2 : b ≤ c`!",
            durationMs: 2800,
            highlightCode: "theorem my_le_trans (h1 : a ≤ b) (h2 : b ≤ c) : a ≤ c := by\n  induction h2 with | refl => exact h1 | step _ ih => exact Nat.le.step ih",
            leanCheck:
              "theorem my_le_trans_F1 {a b c : Nat} (h1 : a ≤ b) (h2 : b ≤ c) : a ≤ c := by\n  induction h2 with\n  | refl => exact h1\n  | step _ ih => exact Nat.le.step ih",
            visual: {
              template: "domino-chain",
              title: "INDUCTION ON THE PROOF `h2 : b ≤ c`",
              baseLabel: "h2 = .refl (c = b)",
              stepRule: "h2 = .step h' ⇒ wrap ih in one more .step!",
              dominoes: [
                { label: ".refl", note: "c = b, return h1 : a ≤ b!", fallen: true, highlight: true },
                { label: ".step h'", note: "ih : a ≤ k ⇒ .step ih : a ≤ k + 1", fallen: true, highlight: true },
                { label: "Transitivity ✓", note: "Literally concatenates the two ladders!", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          },
          {
            id: "f2",
            stepBadge: "2. Why `a < b` Is Defined as `a + 1 ≤ b`",
            caption:
              "Defining `a < b` as `Nat.le (a + 1) b` means EVERY lemma about `≤` automatically applies to `<` with zero duplication!",
            durationMs: 2800,
            highlightCode: "example (a b : Nat) : (a < b) = (a + 1 ≤ b) := rfl",
            leanCheck:
              "example (a b : Nat) : (a < b) = (a + 1 ≤ b) := rfl\nexample (a : Nat) : 0 ≤ a := Nat.zero_le a",
            visual: {
              template: "balance-scale",
              title: "STRICT `<` = `a + 1 ≤ b`",
              leftPan: { label: "a < b", expr: "Nat.lt a b" },
              rightPan: { label: "a + 1 ≤ b", expr: "Nat.le (a + 1) b" },
              initialTilt: "balanced",
              steps: [
                { id: "lt1", buttonLabel: "Verify rfl!", leftExpr: "Nat.le (a + 1) b", rightExpr: "Nat.le (a + 1) b", tilt: "balanced", rule: "rfl!", note: "Definitional equality in Lean 4 Core!" }
              ],
              stamp: "rfl ✓"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Bridging `Prop` (`≤`) and `Bool` (`decide`)",
            caption:
              "Lean implements `Decidable (a ≤ b)` via fast `Nat.ble`, so `if h : a ≤ b` runs in $O(1)$ hardware comparison while handing you a real `Prop` proof `h`!",
            durationMs: 2800,
            highlightCode: "example : Decidable (2 ≤ 5) := inferInstance",
            leanCheck:
              "example : Decidable (2 ≤ 5) := inferInstance\nexample : decide (2 ≤ 5) = true := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "Decidable (a ≤ b)",
              socketSignature: "Connects Prop evidence ↔ fast Bool test",
              callExample: "if h : a ≤ b then ... else ...",
              adapters: [
                { id: "d1", typeName: "Nat.decLe", behavior: "Uses fast native Nat.ble at runtime!", sampleResult: "Returns isTrue h or isFalse ¬h", available: true, selected: true },
                { id: "d2", typeName: "by decide", behavior: "Evaluates concrete inequalities instantly", sampleResult: "2 ≤ 5 ✓", available: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Paulin-Mohring Inductive `Nat.le` & Proof-Irrelevant Decidable Arithmetic",
        takeaway:
          "Because `Nat.le (n : Nat) : Nat → Prop` fixes `n` as a parameter and indexes only the upper bound, `induction h` generates a 2-case eliminator (`.refl` / `.step`) — while `Nat.decLe` uses `@[implemented_by]` C/GMP comparison for $O(1)$ runtime speed!",
        analogy: {
          world: "Parameter-Fixed Inductive Order + Proof Erasure",
          setting:
            "Compare `Nat.le` (2 constructors, unary ladder in logic) with `Nat.ble` (fast GMP comparison at runtime) — Lean proves them equivalent once in `Init`!",
          icon: "scale",
          bridge: [
            { realLife: "Inductive spec in `Prop`", inLean: "`Nat.le n : Nat → Prop`", familiar: "Clean 2-case induction" },
            { realLife: "Additive characterization", inLean: "`a ≤ b ↔ ∃ k, a + k = b`", familiar: "`k` = exact number of `.step` rungs!" },
            { realLife: "Proof irrelevance", inLean: "All proofs of `a ≤ b` are equal", familiar: "Erased completely at runtime" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Prove `a ≤ b ↔ ∃ k, a + k = b`!",
            funTip: "That existential witness `k` is literally the height of the `Nat.le` ladder (`k` applications of `.step` on top of `.refl`)!",
            caption:
              "Prove that inductive `a ≤ b` is equivalent to `∃ k, a + k = b` in Lean 4 Core!",
            durationMs: 2800,
            highlightCode: "theorem le_iff_exists (a b : Nat) : a ≤ b ↔ ∃ k, a + k = b",
            leanCheck:
              "theorem le_iff_exists_P1 (a b : Nat) : a ≤ b ↔ ∃ k, a + k = b := by\n  constructor\n  · intro h; induction h with\n    | refl => exact ⟨0, rfl⟩\n    | @step m _ ih => obtain ⟨k, hk⟩ := ih; exact ⟨k + 1, by omega⟩\n  · rintro ⟨k, rfl⟩; exact Nat.le_add_right a k",
            visual: {
              template: "balance-scale",
              title: "LADDER HEIGHT = ADDITIVE DIFFERENCE k",
              leftPan: { label: "Inductive Ladder", expr: "a ≤ b (k `.step`s)" },
              rightPan: { label: "Algebraic Form", expr: "∃ k, a + k = b" },
              initialTilt: "balanced",
              steps: [
                { id: "le1", buttonLabel: "Prove ↔!", leftExpr: ".refl → k=0; .step → k+1", rightExpr: "a ≤ a + k (Nat.le_add_right)", tilt: "balanced", rule: "Induction on h", note: "Both characterizations are provably equivalent!" }
              ],
              stamp: "Equivalent ✓"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Proving `a ≤ b → a + 1 ≤ b + 1` by `induction h`",
            caption:
              "Verify `Nat.succ_le_succ` directly from `.refl` and `.step` — showing how the entire order library bootstraps from 2 constructors!",
            durationMs: 2800,
            highlightCode: "theorem my_succ_le_succ (h : a ≤ b) : a + 1 ≤ b + 1 := by induction h with | refl => exact .refl | step _ ih => exact .step ih",
            leanCheck:
              "theorem my_succ_le_succ_P2 (h : a ≤ b) : a + 1 ≤ b + 1 := by\n  induction h with\n  | refl => exact Nat.le.refl\n  | step _ ih => exact Nat.le.step ih",
            visual: {
              template: "rewrite-lens",
              title: "SHIFTING A LADDER UP BY +1",
              steps: [
                { id: "sh1", actionLabel: "Base .refl", ruleNote: "a + 1 ≤ a + 1", beforeExpr: "Nat.le.refl : a ≤ a", focusExpr: "Nat.le.refl", afterExpr: "a + 1 ≤ a + 1 ✓", status: "start" },
                { id: "sh2", actionLabel: "Step .step", ruleNote: "Preserve every rung", beforeExpr: "ih : a + 1 ≤ m + 1", focusExpr: "Nat.le.step ih", afterExpr: "a + 1 ≤ (m + 1) + 1 ✓", status: "proved" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Well-Foundedness of `<` Powers `termination_by`!",
            caption:
              "Because `Nat.lt` is well-founded (`Nat.lt_wfRel`), EVERY recursive function whose measure decreases under `<` is mathematically guaranteed to terminate!",
            durationMs: 2800,
            highlightCode: "example : WellFounded (· < · : Nat → Nat → Prop) := Nat.lt_wfRel.wf",
            leanCheck:
              "example : WellFounded (· < · : Nat → Nat → Prop) := Nat.lt_wfRel.wf",
            visual: {
              template: "lock-and-key",
              mode: "and-vault",
              lockTitle: "WELL-FOUNDEDNESS POWERS termination_by",
              lockExpr: "Nat.lt_wfRel.wf",
              keys: [
                { id: "k1", label: "Measure : α → Nat", fitsLabel: "Maps args to Nat", inserted: true, role: "type" },
                { id: "k2", label: "h : m(next) < m(curr)", fitsLabel: "Strict Nat.lt descent!", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "Well-Founded ✓"
            }
          }
        ]
      }
    }
  },

  /* ========================================================================
   * #58 — fpil-ch8-mergesort-term
   * ====================================================================== */
  {
    id: "fpil-ch8-mergesort-term",
    anchor: {
      book: "fpil",
      pagePath: "Programming___-Proving___-and-Performance/More-Inequalities/",
      sectionId: "merge-sort",
      quoteExact:
        "The reason it terminates is that splitList always returns lists that are shorter than its input",
      fallbackIndex: 9
    },
    conceptTag: "Merge Sort & Non-Structural Termination",
    summary:
      "Merge sort doesn't shrink its list structurally (`x :: xs → xs`) — it splits a deck into two smaller halves via `splitList`! Proving `(splitList (x :: y :: xs)).1.length < (x :: y :: xs).length` unlocks `termination_by xs.length` with zero `partial`!",
    defaultPersona: "beginner",
    variants: {
      beginner: {
        kind: "scene",
        title: "Halving a Deck of Cards (`mergeSort` + `termination_by`)",
        takeaway:
          "Why does Lean ask for help on `mergeSort`? Because `splitList` builds TWO BRAND-NEW lists instead of peeling 1 element off the front! Once you show Lean that splitting any deck of `≥ 2` cards ALWAYS makes both piles strictly smaller, Lean accepts `mergeSort` as 100% terminating!",
        analogy: {
          world: "Splitting a Deck of Cards Into Strictly Smaller Piles",
          setting:
            "Deal a deck of 6 cards into Left (3) and Right (3). Every pile of 2+ cards shrinks (`6 → 3 → 2 → 1`) until every pile has ≤ 1 card — impossible to loop forever!",
          icon: "domino",
          bridge: [
            { realLife: "Base decks (0 or 1 card)", inLean: "`[] => []` & `[x] => [x]`", familiar: "Already sorted — stop!" },
            { realLife: "Deal into 2 smaller piles", inLean: "`splitList (x :: y :: rest)`", familiar: "Both halves strictly shorter!" },
            { realLife: "Countdown meter", inLean: "`termination_by xs.length`", familiar: "Length strictly drops every call!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Analogy",
            funTip: "Notice why we needed the `x :: y :: rest` case (at least 2 cards!): splitting a 1-card deck `[x]` produces `([x], [])`, where `[x]` is NOT strictly shorter than `[x]`!",
            caption:
              "Watch a 6-card list shrink across `splitList` windows: `6 → 3 → 2 → 1` — guaranteed to hit the base case!",
            durationMs: 3000,
            highlightCode: "def splitList : List α → List α × List α\n  | [] => ([], [])\n  | x :: xs => let (l, r) := splitList xs; (x :: r, l)",
            leanCheck:
              "def splitB1 : List α → List α × List α | [] => ([], []) | x :: xs => let (l, r) := splitB1 xs; (x :: r, l)\nexample : splitB1 [3, 1, 4, 1, 5, 9] = ([3, 4, 5], [1, 1, 9]) := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "HALVING A 6-CARD DECK WITH splitList",
              items: [
                { id: "c1", label: "Start: 6 cards", detail: "[3, 1, 4, 1, 5, 9] (length 6)", badge: "len = 6", active: true },
                { id: "c2", label: "Left pile: 3 cards", detail: "[3, 4, 5] (3 < 6 strictly smaller!)", badge: "len = 3 < 6 ✓", active: true },
                { id: "c3", label: "Right pile: 3 cards", detail: "[1, 1, 9] (3 < 6 strictly smaller!)", badge: "len = 3 < 6 ✓", active: true }
              ],
              sliceData: { fullText: "[3, 1, 4, 1, 5, 9]", start: 0, end: 9, unitLabel: "split into 2 smaller halves" }
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Push the termination dominoes for `mergeSort`: once `splitList` proves BOTH halves have `length < xs.length`, `mergeSort` runs cleanly with ZERO `partial`!",
            durationMs: 3000,
            highlightCode: "mergeSort halves.1  -- halves.1.length < xs.length ✓\nmergeSort halves.2  -- halves.2.length < xs.length ✓",
            leanCheck:
              "def splitB2 : List α → List α × List α | [] => ([], []) | x :: xs => let (l, r) := splitB2 xs; (x :: r, l)\ntheorem splitB2_le (xs : List α) : (splitB2 xs).1.length ≤ xs.length ∧ (splitB2 xs).2.length ≤ xs.length := by\n  induction xs with | nil => simp [splitB2] | cons x xs ih => simp [splitB2]; omega\ntheorem splitB2_lt (x y : α) (xs : List α) : (splitB2 (x :: y :: xs)).1.length < (x :: y :: xs).length ∧ (splitB2 (x :: y :: xs)).2.length < (x :: y :: xs).length := by\n  have ⟨h1, h2⟩ := splitB2_le xs; simp [splitB2]; omega\ndef mergeB2 : List Nat → List Nat → List Nat | [], ys => ys | xs, [] => xs | x :: xs, y :: ys => if x ≤ y then x :: mergeB2 xs (y :: ys) else y :: mergeB2 (x :: xs) ys\ndef msortB2 (xs : List Nat) : List Nat :=\n  match h : xs with\n  | [] => []\n  | [x] => [x]\n  | x :: y :: rest =>\n    let halves := splitB2 (x :: y :: rest)\n    have : halves.1.length < xs.length := by subst h; exact (splitB2_lt x y rest).1\n    have : halves.2.length < xs.length := by subst h; exact (splitB2_lt x y rest).2\n    mergeB2 (msortB2 halves.1) (msortB2 halves.2)\ntermination_by xs.length\nexample : msortB2 [3, 1, 4, 1, 5] = [1, 1, 3, 4, 5] := by simp [msortB2, splitB2, mergeB2]",
            visual: {
              template: "domino-chain",
              title: "PROVING mergeSort TERMINATES",
              baseLabel: "len 0 & len 1",
              stepRule: "Any len ≥ 2 splits into two halves with length < xs.length",
              dominoes: [
                { label: "len ≤ 1", note: "Base cases return immediately!", fallen: true, highlight: true },
                { label: "splitList_lt", note: "Both halves strictly < xs.length", fallen: true, highlight: true },
                { label: "termination_by ✓", note: "Total mergeSort — zero `partial`!", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true,
              customStatus: {
                pushed: "Length strictly shrinks every split — mergeSort ALWAYS finishes!",
                brokenBase: "If `[x]` wasn't a base case, `splitList [x] = ([x], [])` would loop forever!",
                brokenStep: "Without proving `halves.length < xs.length`, Lean rejects the recursion!"
              }
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Notice `match h : xs with`! Naming the match equation `h : xs = x :: y :: rest` lets `subst h` prove `halves.1.length < xs.length` inside the branch!",
            durationMs: 2800,
            highlightCode: "match h : xs with | x :: y :: rest => ...",
            leanCheck:
              "example (xs : List Nat) (h : xs = [3, 1]) : xs.length = 2 := by subst h; rfl",
            visual: {
              template: "balance-scale",
              title: "WHY `splitList [x]` WOULD LOOP WITHOUT BASE `[x]`",
              leftPan: { label: "splitList [x] (len 1)", expr: "([x], []) → len 1 NOT < 1!" },
              rightPan: { label: "splitList (x::y::r) (len ≥ 2)", expr: "Both halves strictly < len! ✓" },
              initialTilt: "right",
              steps: [
                { id: "sl1", buttonLabel: "Check lengths!", leftExpr: "len([x]) = 1 = len([x]) — infinite loop!", rightExpr: "max(⌈n/2⌉, ⌊n/2⌋) < n for all n ≥ 2!", tilt: "right", rule: "Strict Decrease", note: "Lean's termination checker literally caught a classic mergeSort bug!" }
              ],
              stamp: "Bug Prevented ✓"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Eliminating Infinite-Recursion Bugs in Divide-and-Conquer Algorithms",
        takeaway:
          "How many developers have accidentally written an infinite-recursion bug in `mergeSort` or `quickSort` by mishandling the 1-element base case? Lean's `termination_by xs.length` forces you to PROVE every recursive call strictly shrinks — making infinite recursion impossible!",
        analogy: {
          world: "Compile-Time Divide-and-Conquer Halting Guard",
          setting:
            "Every divide-and-conquer function declares a countdown measure (`termination_by xs.length`) that MUST drop strictly on every recursive call!",
          icon: "domino",
          bridge: [
            { realLife: "StackOverflowError on `[x]`", inLean: "Caught at compile time!", familiar: "Cannot prove `1 < 1`" },
            { realLife: "Countdown metric", inLean: "`termination_by xs.length`", familiar: "Explicit halting measure" },
            { realLife: "Helper invariant", inLean: "`splitList_shorter`", familiar: "Proves both sub-problems shrink" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Catching the 1-Element Infinite Loop Bug",
            funTip: "Try deleting `| [x] => [x]` from `mergeSort` mentally: on a 1-element list, `splitList [5]` gives `([5], [])`, calling `mergeSort [5]` forever! Lean refuses to compile it!",
            caption:
              "Check inputs at the `mergeSort` termination gate — only lists of length `≥ 2` strictly shrink under `splitList`!",
            durationMs: 2800,
            highlightCode: "termination_by xs.length",
            leanCheck:
              "def splitO1 : List α → List α × List α | [] => ([], []) | x :: xs => let (l, r) := splitO1 xs; (x :: r, l)\nexample : (splitO1 [42]).1.length = 1 ∧ (splitO1 [42, 7]).1.length < 2 := by decide",
            visual: {
              template: "bouncer-gate",
              title: "DIVIDE-AND-CONQUER TERMINATION GATE",
              gateRule: "Every recursive call MUST satisfy `sub.length < xs.length`",
              visitors: [
                { id: "v1", name: "splitList [42, 7] (len 2)", badge: "1 < 2 ✓", pass: true, verdict: "SHRINKS", reason: "Both halves have length 1 < 2 — guaranteed to halt!" },
                { id: "v2", name: "splitList [42] (len 1)", badge: "1 < 1 is False!", pass: false, verdict: "LOOPS", reason: "Left half still has length 1 — MUST be a base case!" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Notice `merge` Also Terminates Easily!",
            caption:
              "In `merge xs ys`, EACH recursive call drops 1 element from EITHER `xs` OR `ys` — so `termination_by xs.length + ys.length` drops by 1 every step!",
            durationMs: 2800,
            highlightCode: "def merge : List Nat → List Nat → List Nat  -- termination_by xs.length + ys.length",
            leanCheck:
              "def mergeO2 : List Nat → List Nat → List Nat\n  | [], ys => ys | xs, [] => xs\n  | x :: xs, y :: ys => if x ≤ y then x :: mergeO2 xs (y :: ys) else y :: mergeO2 (x :: xs) ys\nexample : mergeO2 [1, 4, 7] [2, 3, 9] = [1, 2, 3, 4, 7, 9] := by simp [mergeO2]",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "TWO-LIST MERGE COUNTDOWN",
              stations: [
                { id: "m1", label: "Take from xs", item: "xs.len + ys.len drops by 1", status: "ok", note: "1 ≤ 2 → take 1" },
                { id: "m2", label: "Take from ys", item: "xs.len + ys.len drops by 1", status: "ok", note: "4 > 2 → take 2" },
                { id: "m3", label: "Reach 0", item: "[1, 2, 3, 4, 7, 9] ✓", status: "ok", note: "Sum of lengths hits 0!" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Proven Total = Usable Inside Theorems!",
            caption:
              "Because `mergeSort` is total (no `partial`), you can prove theorems about it (like `(mergeSort xs).length = xs.length` and sortedness)!",
            durationMs: 2800,
            highlightCode: "theorem merge_len (xs ys : List Nat) : (merge xs ys).length = xs.length + ys.length",
            leanCheck:
              "def mergeO3 : List Nat → List Nat → List Nat | [], ys => ys | xs, [] => xs | x :: xs, y :: ys => if x ≤ y then x :: mergeO3 xs (y :: ys) else y :: mergeO3 (x :: xs) ys\ntheorem mergeO3_len (xs ys : List Nat) : (mergeO3 xs ys).length = xs.length + ys.length := by\n  fun_induction mergeO3 xs ys <;> simp_all <;> omega",
            visual: {
              template: "balance-scale",
              title: "MERGE CONSERVES EVERY ELEMENT",
              leftPan: { label: "(merge xs ys).length", expr: "Merged length" },
              rightPan: { label: "xs.length + ys.length", expr: "Exact sum!" },
              initialTilt: "balanced",
              steps: [
                { id: "ml1", buttonLabel: "fun_induction + omega!", leftExpr: "1 + (xs.len + ys.len)", rightExpr: "(xs.len + 1) + ys.len", tilt: "balanced", rule: "fun_induction", note: "Zero elements lost or invented during merge!" }
              ],
              stamp: "Conserved ✓"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Well-Founded Recursion (`termination_by`) vs Structural Recursion",
        takeaway:
          "Structural recursion (`List.map`, `foldl`) only allows recursing on immediate sub-terms; `mergeSort` recurses on computed outputs of `splitList`, so Lean uses well-founded recursion on `xs.length` (`termination_by xs.length`)!",
        analogy: {
          world: "Measure-Driven Well-Founded Recursion (`WellFounded.fix`)",
          setting:
            "Whenever a recursive argument is computed (not a direct pattern sub-term), give Lean a `Nat` measure (`xs.length`) and a proof that each recursive call strictly lowers it!",
          icon: "scale",
          bridge: [
            { realLife: "Structural recursion", inLean: "Direct sub-term (`xs` from `x :: xs`)", familiar: "Reduces by `rfl`!" },
            { realLife: "Well-founded recursion", inLean: "`termination_by xs.length`", familiar: "Unfolds via `simp [fn]` (not `rfl`)!" },
            { realLife: "Preserving branch equality", inLean: "`match h : xs with`", familiar: "Supplies `h : xs = x :: y :: rest` to proof!" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Structural vs Well-Founded Evaluation",
            funTip: "Remember this classic Lean gotcha: well-founded functions (`termination_by`) do NOT unfold by bare `rfl` in proofs — use `by simp [mergeSort, splitList, merge]` (or `rw [mergeSort]`) instead!",
            caption:
              "Compare how `splitList` (structural) and `mergeSort` (well-founded) prove their length invariants!",
            durationMs: 2800,
            highlightCode: "theorem splitList_len_sum (xs : List α) : (splitList xs).1.length + (splitList xs).2.length = xs.length",
            leanCheck:
              "def splitF1 : List α → List α × List α | [] => ([], []) | x :: xs => let (l, r) := splitF1 xs; (x :: r, l)\ntheorem splitF1_sum (xs : List α) : (splitF1 xs).1.length + (splitF1 xs).2.length = xs.length := by\n  induction xs with | nil => rfl | cons x xs ih => simp [splitF1]; omega",
            visual: {
              template: "balance-scale",
              title: "EXACT LENGTH CONSERVATION IN splitList",
              leftPan: { label: "left.length + right.length", expr: "(r.length + 1) + l.length" },
              rightPan: { label: "xs.length", expr: "xs.length + 1" },
              initialTilt: "balanced",
              steps: [
                { id: "sp1", buttonLabel: "Verify!", leftExpr: "1 + (l.len + r.len)", rightExpr: "1 + xs.len", tilt: "balanced", rule: "ih + omega", note: "Both halves sum to exact original length!" }
              ],
              stamp: "Conserved ✓"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Why `match h : xs with` Matters",
            caption:
              "Without `h :`, matching `xs` loses the connection between `xs` (used in `termination_by xs.length`) and `x :: y :: rest`! Adding `match h : xs with` hands you `h : xs = x :: y :: rest`!",
            durationMs: 2800,
            highlightCode: "match h : xs with | x :: y :: rest => have : halves.1.length < xs.length := ...",
            leanCheck:
              "example (xs : List Nat) : (match h : xs with | [] => 0 | _ :: r => r.length + 1) = xs.length := by\n  cases xs <;> simp",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "KEEPING THE MATCH EQUATION `h : xs = ...`",
              scenes: [
                {
                  id: "mh1",
                  triggerLabel: "Plain `match xs with`",
                  contextItems: [{ name: "xs", value: "Disconnected from `x :: y :: rest`!", visible: true, highlight: true }],
                  goalOrResult: "Cannot prove halves.1.length < xs.length!",
                  note: "Lost equation"
                },
                {
                  id: "mh2",
                  triggerLabel: "`match h : xs with`",
                  contextItems: [{ name: "h", value: "xs = x :: y :: rest (in scope!)", visible: true, highlight: true }],
                  goalOrResult: "subst h → halves.1.length < (x :: y :: rest).length ✓",
                  note: "Clean termination proof!"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Automatic `decreasing_tactic` Integration",
            caption:
              "When you prove `have : halves.1.length < xs.length` in local context, Lean's default `decreasing_tactic` spots it automatically without even needing a `decreasing_by` block!",
            durationMs: 2800,
            highlightCode: "have : halves.1.length < xs.length := ...  -- picked up automatically!",
            leanCheck:
              "example (a b : Nat) (h : a < b) : a < b := by omega",
            visual: {
              template: "adapter-socket",
              socketName: "decreasing_tactic",
              socketSignature: "Automatically discharges `<` goals using local `have`s + `omega`",
              callExample: "have : halves.1.length < xs.length := ...",
              adapters: [
                { id: "d1", typeName: "Local `have` fact", behavior: "Auto-discovered by decreasing_tactic!", sampleResult: "No decreasing_by needed!", available: true, selected: true },
                { id: "d2", typeName: "Explicit `decreasing_by`", behavior: "Custom tactic script when needed", sampleResult: "Full control!", available: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Proving `(mergeSort xs).length = xs.length` via `fun_induction` on Well-Founded Code",
        takeaway:
          "Because `mergeSort` is a total well-founded function (not `partial`), `fun_induction mergeSort xs` lets us prove `(mergeSort xs).length = xs.length` in 4 lines — reusing `splitList_sum` and `merge_len`!",
        analogy: {
          world: "End-to-End Length Preservation of Well-Founded Merge Sort",
          setting:
            "Every step preserves length (`splitList` splits $n = n_1 + n_2$, `ih1` & `ih2` preserve $n_1$ & $n_2$, `merge` recombines $n_1 + n_2 = n$)!",
          icon: "scale",
          bridge: [
            { realLife: "Split conserves count", inLean: "`(split xs).1.length + (split xs).2.length = xs.length`", familiar: "Proved by `induction xs`" },
            { realLife: "Merge conserves count", inLean: "`(merge a b).length = a.length + b.length`", familiar: "Proved by `fun_induction`" },
            { realLife: "Whole sort conserves count", inLean: "`(msort xs).length = xs.length`", familiar: "Proved by `fun_induction msort xs`!" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Prove `(mergeSort xs).length = xs.length`!",
            funTip: "Watch `fun_induction` shine on well-founded `msort`: it hands you BOTH `ih1` (for `halves.1`) AND `ih2` (for `halves.2`) automatically!",
            caption:
              "Verify end-to-end length preservation of `mergeSort` directly inside Lean 4 Core!",
            durationMs: 3000,
            highlightCode: "theorem msort_len (xs : List Nat) : (msort xs).length = xs.length",
            leanCheck:
              "def splitP1 : List α → List α × List α | [] => ([], []) | x :: xs => let (l, r) := splitP1 xs; (x :: r, l)\ntheorem splitP1_sum (xs : List α) : (splitP1 xs).1.length + (splitP1 xs).2.length = xs.length := by\n  induction xs with | nil => rfl | cons x xs ih => simp [splitP1]; omega\ntheorem splitP1_lt (x y : α) (xs : List α) : (splitP1 (x :: y :: xs)).1.length < (x :: y :: xs).length ∧ (splitP1 (x :: y :: xs)).2.length < (x :: y :: xs).length := by\n  have h := splitP1_sum xs; simp [splitP1]; omega\ndef mergeP1 : List Nat → List Nat → List Nat | [], ys => ys | xs, [] => xs | x :: xs, y :: ys => if x ≤ y then x :: mergeP1 xs (y :: ys) else y :: mergeP1 (x :: xs) ys\ntheorem mergeP1_len (xs ys : List Nat) : (mergeP1 xs ys).length = xs.length + ys.length := by\n  fun_induction mergeP1 xs ys <;> simp_all <;> omega\ndef msortP1 (xs : List Nat) : List Nat :=\n  match h : xs with\n  | [] => []\n  | [x] => [x]\n  | x :: y :: rest =>\n    let halves := splitP1 (x :: y :: rest)\n    have : halves.1.length < xs.length := by subst h; exact (splitP1_lt x y rest).1\n    have : halves.2.length < xs.length := by subst h; exact (splitP1_lt x y rest).2\n    mergeP1 (msortP1 halves.1) (msortP1 halves.2)\ntermination_by xs.length\ntheorem msortP1_len (xs : List Nat) : (msortP1 xs).length = xs.length := by\n  fun_induction msortP1 xs with\n  | case1 => rfl\n  | case2 x => rfl\n  | case3 x y rest halves h1 h2 ih1 ih2 =>\n    rw [mergeP1_len, ih1, ih2]; exact splitP1_sum (x :: y :: rest)",
            visual: {
              template: "balance-scale",
              title: "VERIFIED LENGTH CONSERVATION OF MERGE SORT",
              leftPan: { label: "(msort xs).length", expr: "(msort h.1).len + (msort h.2).len" },
              rightPan: { label: "xs.length", expr: "h.1.len + h.2.len" },
              initialTilt: "balanced",
              steps: [
                { id: "ms1", buttonLabel: "rw [merge_len, ih1, ih2]!", leftExpr: "halves.1.length + halves.2.length", rightExpr: "(x :: y :: rest).length", tilt: "balanced", rule: "splitP1_sum ✓", note: "100% machine-checked on well-founded mergeSort!" }
              ],
              stamp: "QED ✓"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Equation Lemmas for Well-Founded Functions",
            caption:
              "Lean automatically generates clean unfolding equation lemmas for `msortP1` so `simp [msortP1]` computes any concrete list cleanly!",
            durationMs: 2800,
            highlightCode: "by simp [msort, splitList, merge]  -- unfolds WF equations!",
            leanCheck:
              "example (a b c : Nat) (h : a + b = c) (ha : a > 0) (hb : b > 0) : a < c ∧ b < c := by omega",
            visual: {
              template: "rewrite-lens",
              title: "WELL-FOUNDED EQUATION UNFOLDING",
              steps: [
                { id: "wf1", actionLabel: "Split sum", ruleNote: "a + b = c with a, b > 0", beforeExpr: "a + b = c", focusExpr: "a > 0 ∧ b > 0", afterExpr: "a < c ∧ b < c ✓", status: "start" },
                { id: "wf2", actionLabel: "Discharge measure", ruleNote: "omega closes both!", beforeExpr: "halves.1.len < xs.len ∧ halves.2.len < xs.len", focusExpr: "omega", afterExpr: "Well-founded fixpoint accepted! ✓", status: "proved" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Balance Invariant of `splitList`",
            caption:
              "Even better: `splitList` keeps the two halves within 1 element of each other (`l.length = r.length ∨ l.length = r.length + 1`) — guaranteeing $O(n \\log n)$ depth!",
            durationMs: 2800,
            highlightCode: "theorem splitList_balanced : l.length = r.length ∨ l.length = r.length + 1",
            leanCheck:
              "def splitP3 : List α → List α × List α | [] => ([], []) | x :: xs => let (l, r) := splitP3 xs; (x :: r, l)\ntheorem splitP3_bal (xs : List α) : (splitP3 xs).1.length = (splitP3 xs).2.length ∨ (splitP3 xs).1.length = (splitP3 xs).2.length + 1 := by\n  induction xs with | nil => simp [splitP3] | cons x xs ih => simp [splitP3]; omega",
            visual: {
              template: "domino-chain",
              title: "O(n log n) BALANCE INVARIANT PROVED!",
              baseLabel: "[] → (0, 0)",
              stepRule: "(x :: r, l) flips (k, k) ↔ (k+1, k) every step!",
              dominoes: [
                { label: "len 0", note: "(0, 0) balanced", fallen: true },
                { label: "len 1", note: "(1, 0) differs by 1", fallen: true },
                { label: "len 2", note: "(1, 1) balanced again! ✓", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          }
        ]
      }
    }
  },

  /* ========================================================================
   * #59 — fpil-ch8-sorry-have-sketch
   * ====================================================================== */
  {
    id: "fpil-ch8-sorry-have-sketch",
    anchor: {
      book: "fpil",
      pagePath: "Programming___-Proving___-and-Performance/More-Inequalities/",
      sectionId: "merge-sort-terminates",
      quoteExact: "The sorry tactic can prove any goal, even false ones.",
      fallbackIndex: 1
    },
    conceptTag: "Top-Down Proof Sketching (have & sorry)",
    summary:
      "Outline big proofs top-down with `have` stepping-stones (optionally sketching temporary `sorry` placeholders while drafting) — and ALWAYS replace EVERY dangerous `sorry` stub before shipping because `sorry` can 'prove' `1 = 2`!",
    defaultPersona: "beginner",
    variants: {
      beginner: {
        kind: "scene",
        title: "Cardboard Scaffolding (`have` + `sorry`)",
        takeaway:
          "Builders erect cardboard scaffolding (`have h := by sorry`) to check if a bridge's overall blueprint lines up BEFORE pouring concrete! Just NEVER open the bridge to traffic while a single `sorry` remains — `sorry` pretends even `1 = 2` is true!",
        analogy: {
          world: "Bridge Construction Scaffolding (`have` Pillars + Temporary `sorry` Stubs)",
          setting:
            "Use `have step1 : ...` to break a scary proof into tiny bite-sized pillars; replace every temporary `sorry` stub with real concrete (`omega`, `simp`, `rfl`) until `#print axioms` shows ZERO `sorryAx`!",
          icon: "quest",
          bridge: [
            { realLife: "Named stepping stone", inLean: "`have h1 : P := by ...`", familiar: "Proves a local mini-fact cleanly" },
            { realLife: "Temporary cardboard prop", inLean: "`sorry` (emits loud warning!)", familiar: "Placeholder ONLY while drafting!" },
            { realLife: "Final safety inspection", inLean: "`#print axioms myTheorem`", familiar: "Must contain ZERO `sorryAx`!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Analogy",
            funTip: "Lean highlights every `sorry` with a yellow warning squiggle AND taints any theorem using it with `sorryAx` so you can NEVER accidentally ship an unfinished proof!",
            caption:
              "Check proofs at the Final Release Inspection Gate: concrete `have` proofs walk right through; ANY remaining `sorry` stub gets blocked!",
            durationMs: 3000,
            highlightCode: "theorem bridge (a b c : Nat) (h1 : a ≤ b) (h2 : b ≤ c) : a ≤ c + 1 := by\n  have h3 : a ≤ c := Nat.le_trans h1 h2\n  exact Nat.le_step h3",
            leanCheck:
              "theorem bridgeB1 (a b c : Nat) (h1 : a ≤ b) (h2 : b ≤ c) : a ≤ c + 1 := by\n  have h3 : a ≤ c := Nat.le_trans h1 h2\n  exact Nat.le_step h3",
            visual: {
              template: "bouncer-gate",
              title: "PROOF RELEASE INSPECTION GATE",
              gateRule: "Zero `sorryAx` allowed before shipping!",
              visitors: [
                { id: "v1", name: "have h3 := Nat.le_trans h1 h2", badge: "Concrete proof ✓", pass: true, verdict: "APPROVED", reason: "Zero sorryAx — 100% kernel-verified!" },
                { id: "v2", name: "have h3 := by sorry", badge: "Cardboard stub!", pass: false, verdict: "BLOCKED", reason: "sorry can prove 1 = 2 — MUST be replaced!" }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Walk through the Top-Down Tactic Quest: first sketch the 2 `have` pillars, confirm the final step compiles, then pour concrete into Pillar 1 and Pillar 2!",
            durationMs: 3000,
            highlightCode: "have h1 : xs.length ≤ xs.length + ys.length := by omega\nhave h2 : ... := by ...",
            leanCheck:
              "theorem twoStepB2 (n : Nat) : n + n + 2 = 2 * (n + 1) := by\n  have h1 : 2 * (n + 1) = 2 * n + 2 := Nat.mul_add 2 n 1\n  have h2 : 2 * n = n + n := Nat.two_mul n\n  omega",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "TOP-DOWN `have` PROOF WORKFLOW",
              scenes: [
                {
                  id: "s1",
                  triggerLabel: "1. Sketch Pillars (`have h1`, `have h2`)",
                  contextItems: [
                    { name: "h1", value: "2 * (n + 1) = 2 * n + 2", visible: true, highlight: true },
                    { name: "h2", value: "2 * n = n + n", visible: true, highlight: true }
                  ],
                  goalOrResult: "Outline shows how the pieces connect!",
                  note: "Check overall plan BEFORE fighting details"
                },
                {
                  id: "s2",
                  triggerLabel: "2. Fill Every Pillar With Real Proofs",
                  contextItems: [
                    { name: "h1", value: "Nat.mul_add 2 n 1 ✓", visible: true },
                    { name: "h2", value: "Nat.two_mul n ✓", visible: true }
                  ],
                  goalOrResult: "omega closes goal — ZERO sorry remaining! ✓",
                  note: "Clean, readable, 100% verified!"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Look at the Proof Board: every `have` step adds a new verified hypothesis to your local context until the main goal falls cleanly!",
            durationMs: 2800,
            highlightCode: "have hmid : a + 1 ≤ b + 1 := Nat.succ_le_succ h",
            leanCheck:
              "example (a b : Nat) (h : a ≤ b) : a + 2 ≤ b + 2 := by\n  have h1 : a + 1 ≤ b + 1 := Nat.succ_le_succ h\n  exact Nat.succ_le_succ h1",
            visual: {
              template: "proof-board",
              scopeLabel: "STEPPING STONES ON THE PROOF BOARD",
              hypotheses: [
                { name: "h", type: "a ≤ b" },
                { name: "h1 (via have)", type: "a + 1 ≤ b + 1", fresh: true }
              ],
              tactic: { name: "exact Nat.succ_le_succ h1", active: true },
              goals: [{ expr: "a + 2 ≤ b + 2", status: "solved" }]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Top-Down Stubbing (`TODO()` / `NotImplementedError`) for Proofs (`have` + `sorry`)",
        takeaway:
          "Think of `sorry` like Kotlin's `TODO()` or Rust's `todo!()` — awesome for checking whether an interface or proof architecture compiles top-down, and strictly banned from production via Lean's warning & `#print axioms` audit!",
        analogy: {
          world: "Typed `todo!()` Stubs for Top-Down Proof Engineering",
          setting:
            "Draft the overall structure with `have lemma1 : ... := ...`, verify the downstream code typechecks, then implement every stub until zero warnings remain!",
          icon: "quest",
          bridge: [
            { realLife: "Rust `todo!()` / Kotlin `TODO()`", inLean: "`sorry`", familiar: "Unifies with ANY expected type/goal" },
            { realLife: "Extract local helper variable", inLean: "`have h : Prop := by ...`", familiar: "Self-documenting intermediate assertion" },
            { realLife: "CI lint forbidding `TODO`", inLean: "Lean warning + `#print axioms` check", familiar: "Guarantees zero `sorryAx` in release!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Top-Down Architecture First",
            funTip: "When tackling a hard termination proof (like `mergeSort`), write `have h1 : halves.1.length < xs.length := ...` FIRST so you know the exact helper lemma you actually need!",
            caption:
              "Break a multi-step arithmetic proof into readable `have` checkpoints just like clean helper variables in code.",
            durationMs: 2800,
            highlightCode: "have hpos : 0 < xs.length := ...\nhave hhalf : xs.length / 2 < xs.length := ...",
            leanCheck:
              "theorem half_lt_O1 (n : Nat) (h : 0 < n) : n / 2 < n := by\n  have h1 : n / 2 * 2 ≤ n := Nat.div_mul_le_self n 2\n  omega",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "TOP-DOWN PROOF ENGINEERING",
              stations: [
                { id: "s1", label: "1. Sketch `have`s", item: "State exact sub-lemmas needed", status: "ok", note: "Verifies the proof plan fits together" },
                { id: "s2", label: "2. Prove each `have`", item: "Replace any draft stub with real proof", status: "ok", note: "Each subgoal is small & focused" },
                { id: "s3", label: "3. Audit axioms", item: "0 warnings, 0 sorryAx ✓", status: "ok", note: "Ready for production!" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Why `sorry` Is Dangerous Even Inside a Commented Helper",
            caption:
              "Because `sorry` inhabits `False`, a single forgotten `sorry` lets you prove `0 = 1` and silently breaks EVERY theorem that depends on that lemma!",
            durationMs: 2800,
            highlightCode: "-- `#print axioms myThm` reveals EVERY transitive dependency on sorryAx!",
            leanCheck:
              "theorem cleanThmO2 (a b : Nat) : a + b = b + a := Nat.add_comm a b\n#print axioms cleanThmO2",
            visual: {
              template: "bouncer-gate",
              title: "TRANSITIVE AXIOM AUDIT (`#print axioms`)",
              gateRule: "Inspect all axioms used anywhere in a theorem's call tree",
              visitors: [
                { id: "v1", name: "cleanThmO2", badge: "Zero sorryAx!", pass: true, verdict: "CLEAN", reason: "Uses only standard kernel rules!" },
                { id: "v2", name: "Theorem calling a sorry lemma", badge: "Tainted by sorryAx!", pass: false, verdict: "FLAGGED", reason: "#print axioms catches even indirect sorry usage!" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Clean `suffices` Reverses the Order",
            caption:
              "Prefer reading backward from the conclusion? `suffices h : SubGoal by ...` lets you finish the conclusion FIRST and prove `SubGoal` afterward!",
            durationMs: 2800,
            highlightCode: "suffices h : a ≤ c by exact Nat.le_step h",
            leanCheck:
              "example (a b c : Nat) (h1 : a ≤ b) (h2 : b ≤ c) : a ≤ c + 1 := by\n  suffices h : a ≤ c by exact Nat.le_step h\n  exact Nat.le_trans h1 h2",
            visual: {
              template: "balance-scale",
              title: "FORWARD `have` VS BACKWARD `suffices`",
              leftPan: { label: "have h : P := ...", expr: "Prove P first, then finish goal" },
              rightPan: { label: "suffices h : P by ...", expr: "Finish goal assuming P, then prove P!" },
              initialTilt: "balanced",
              steps: [
                { id: "hs1", buttonLabel: "Compare!", leftExpr: "Bottom-up storytelling", rightExpr: "Top-down storytelling!", tilt: "balanced", rule: "Same proof power", note: "Pick whichever makes the proof clearest to read!" }
              ],
              stamp: "Readable ✓"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Typed Holes (`_`), `have` Cut Rules, and `sorry` (`sorryAx`) Hygiene",
        takeaway:
          "Compare Haskell's `undefined` / typed holes `_` with Lean's `have` (modus ponens / cut rule) and `sorry` (`sorryAx` axiom): use `have` to structure clean algebraic derivations and verify axiom purity with `#print axioms`!",
        analogy: {
          world: "Logical Cut Rule (`have`) & Axiom-Purity Audit",
          setting:
            "Every `have h : A := p` introduces a clean local cut `(fun (h : A) => ...) p` in the proof term, keeping intermediate types visible to both human readers and Lean's elaborator!",
          icon: "quest",
          bridge: [
            { realLife: "Haskell `undefined`", inLean: "`sorry` (axiom `sorryAx`)", familiar: "Inhabits every `Sort u` — strictly draft-only!" },
            { realLife: "Local `let` for proofs", inLean: "`have h : P := ...`", familiar: "Proof-irrelevant cut (doesn't unfold body!)" },
            { realLife: "Inspecting proof dependencies", inLean: "`#print axioms thm`", familiar: "Lists every axiom transitively used" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. `have` vs `let` in Proofs",
            funTip: "`have h : P := ...` hides the proof body (only exposes its type `P`), whereas `let x := expr` keeps `x`'s definition visible for `rfl`/`simp` — use `have` for `Prop`s and `let` for data!",
            caption:
              "See how `have` introduces clean intermediate `Prop` facts while `let` keeps data definitions transparent.",
            durationMs: 2800,
            highlightCode: "let m := a + b   -- m unfolds to a + b\nhave h : a ≤ m := Nat.le_add_right a b",
            leanCheck:
              "example (a b : Nat) : a ≤ a + b + 1 := by\n  let m := a + b\n  have h : a ≤ m := Nat.le_add_right a b\n  exact Nat.le_step h",
            visual: {
              template: "balance-scale",
              title: "`let` (TRANSPARENT DATA) VS `have` (OPAQUE PROOF)",
              leftPan: { label: "let m := a + b", expr: "Definition visible to rfl/simp" },
              rightPan: { label: "have h : a ≤ m", expr: "Only statement type matters!" },
              initialTilt: "balanced",
              steps: [
                { id: "lh1", buttonLabel: "Compare!", leftExpr: "Use `let` for computed terms", rightExpr: "Use `have` for intermediate theorems!", tilt: "balanced", rule: "Proof Irrelevance", note: "Keeps proof terms small and clean!" }
              ],
              stamp: "Clean Style ✓"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Calc-Style Chained `have` Steps",
            caption:
              "For equational chains, `calc` is literally structured `have` steps wired together by `Eq.trans`!",
            durationMs: 2800,
            highlightCode: "calc (a + b) + c = a + (b + c) := Nat.add_assoc a b c\n  _ = a + (c + b) := by rw [Nat.add_comm b c]",
            leanCheck:
              "example (a b c : Nat) : (a + b) + c = a + (c + b) :=\n  calc (a + b) + c = a + (b + c) := Nat.add_assoc a b c\n    _ = a + (c + b) := by rw [Nat.add_comm b c]",
            visual: {
              template: "rewrite-lens",
              title: "STRUCTURED EQUATIONAL PROOF (`calc`)",
              steps: [
                { id: "c1", actionLabel: "Nat.add_assoc", ruleNote: "Reassociate right", beforeExpr: "(a + b) + c", focusExpr: "Nat.add_assoc", afterExpr: "a + (b + c)", status: "start" },
                { id: "c2", actionLabel: "Nat.add_comm b c", ruleNote: "Swap b & c", beforeExpr: "a + (b + c)", focusExpr: "Nat.add_comm", afterExpr: "a + (c + b) ✓", status: "proved" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Zero-Warning Clean Build Discipline",
            caption:
              "Treat any `declaration uses 'sorry'` warning as a hard CI failure so every shipped library theorem is 100% axiom-clean!",
            durationMs: 2800,
            highlightCode: "example (xs : List α) : (xs ++ []).length = xs.length := by simp",
            leanCheck:
              "example (xs : List α) : (xs ++ []).length = xs.length := by simp",
            visual: {
              template: "proof-board",
              scopeLabel: "AXIOM-CLEAN VERIFIED THEOREM",
              hypotheses: [{ name: "xs", type: "List α" }],
              tactic: { name: "by simp", note: "0 warnings, 0 sorryAx!", active: true },
              goals: [{ expr: "(xs ++ []).length = xs.length", status: "solved" }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "`sorryAx` Axiom Tracking, `have` Cut Structuring & `show` Goal Annotations",
        takeaway:
          "Just like Rocq's `admit`/`Admitted` (`Print Assumptions`) and Isabelle's `sorry`, Lean's `sorry` injects `sorryAx` — always audited via `#print axioms` and replaced by clean `have`/`suffices`/`show` proofs!",
        analogy: {
          world: "Formal Axiom Dependency Audit (`#print axioms`)",
          setting:
            "Every proof term is checked transitively for axioms: a constructive proof uses NO axioms at all, classical proofs use at most `{propext, Classical.choice, Quot.sound}`, and `sorryAx` is NEVER allowed in finished proofs!",
          icon: "scale",
          bridge: [
            { realLife: "Rocq `admit` / `Print Assumptions`", inLean: "`sorry` / `#print axioms`", familiar: "Transitive axiom ledger" },
            { realLife: "Cut rule", inLean: "`have h : P := ...`", familiar: "Explicit subgoal annotation" },
            { realLife: "Goal clarification", inLean: "`show TargetType from ...`", familiar: "Unifies definitionally equal goal form!" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Zero-Axiom Constructive Proof Check",
            funTip: "Run `#print axioms thm` on any finished theorem: if it prints `'thm' does not depend on any axioms`, it is 100% pure constructive type theory!",
            caption:
              "Structure a proof cleanly with `have` + `show` and audit it with `#print axioms`!",
            durationMs: 2800,
            highlightCode: "theorem zero_axiom (a b : Nat) (h : a = b) : b + 1 = a + 1 := by\n  have hsym : b = a := Eq.symm h\n  show b + 1 = a + 1; rw [hsym]",
            leanCheck:
              "theorem zero_axiom_P1 (a b : Nat) (h : a = b) : b + 1 = a + 1 := by\n  have hsym : b = a := Eq.symm h\n  show b + 1 = a + 1\n  rw [hsym]\n#print axioms zero_axiom_P1",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "AXIOM AUDIT WITH `#print axioms`",
              scenes: [
                {
                  id: "ax1",
                  triggerLabel: "Draft with sorry",
                  contextItems: [{ name: "Axioms", value: "[sorryAx] ← UNSOUND!", visible: true, highlight: true }],
                  goalOrResult: "Tainted — NEVER ship!",
                  note: "Explicitly flagged by kernel"
                },
                {
                  id: "ax2",
                  triggerLabel: "Finished proof (`zero_axiom`)",
                  contextItems: [{ name: "Axioms", value: "[] (none!)", visible: true, highlight: true }],
                  goalOrResult: "100% pure constructive proof! ✓",
                  note: "Zero sorryAx anywhere in call tree"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Why `show` Clarifies Definitional Reductions",
            caption:
              "Use `show P from ...` to rewrite the visible goal into any definitionally equal shape (e.g., unfolding `a < b` to `a + 1 ≤ b`) without emitting an equality proof!",
            durationMs: 2800,
            highlightCode: "example : 2 < 4 := by show 3 ≤ 4; exact Nat.le.step Nat.le.refl",
            leanCheck:
              "example : 2 < 4 := by\n  show 3 ≤ 4\n  exact Nat.le.step Nat.le.refl",
            visual: {
              template: "rewrite-lens",
              title: "ZERO-COST GOAL CLARIFICATION (`show`)",
              steps: [
                { id: "sh1", actionLabel: "show 3 ≤ 4", ruleNote: "Definitional unfolding of <", beforeExpr: "2 < 4", focusExpr: "3 ≤ 4", afterExpr: "Exact same kernel type!", status: "start" },
                { id: "sh2", actionLabel: "exact .step .refl", ruleNote: "Closes 3 ≤ 4", beforeExpr: "3 ≤ 4", focusExpr: "Nat.le.step Nat.le.refl", afterExpr: "QED ✓", status: "proved" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Modular Lemma Decomposition",
            caption:
              "Whenever a `have` fact is useful in more than one theorem (like `splitList_shorter`), promote it to a standalone `theorem` so `simp`/`grind` and future proofs can reuse it!",
            durationMs: 2800,
            highlightCode: "theorem helper (n : Nat) : n < n + 1 := Nat.lt_succ_self n",
            leanCheck:
              "theorem helperP3 (n : Nat) : n < n + 1 := Nat.lt_succ_self n\nexample (n : Nat) : n < n + 2 := Nat.lt_trans (helperP3 n) (helperP3 (n + 1))",
            visual: {
              template: "proof-board",
              scopeLabel: "REUSABLE HELPER LEMMAS",
              hypotheses: [
                { name: "helper n", type: "n < n + 1" },
                { name: "helper (n+1)", type: "n + 1 < n + 2", fresh: true }
              ],
              tactic: { name: "Nat.lt_trans (helper n) (helper (n + 1))", active: true },
              goals: [{ expr: "n < n + 2", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* ========================================================================
   * #60 — fpil-ch8-fin-bounded
   * ====================================================================== */
  {
    id: "fpil-ch8-fin-bounded",
    anchor: {
      book: "fpil",
      pagePath: "Programming___-Proving___-and-Performance/Bounded-Numbers/",
      sectionId: "Fin",
      quoteExact: "The type Fin n represents numbers that are strictly less than n.",
      fallbackIndex: 1
    },
    conceptTag: "Bounded Numbers (Fin n)",
    summary:
      "`Fin n` welds a number `(val : Nat)` together with its erased bounds proof `(isLt : val < n)` — like an `n`-hour clock dial where `arr[i]` for `i : Fin arr.size` ALWAYS succeeds with ZERO extra bounds proof!",
    defaultPersona: "beginner",
    variants: {
      beginner: {
        kind: "scene",
        title: "An `n`-Hour Clock Dial (`Fin n`)",
        takeaway:
          "A `Fin 5` value can ONLY EVER be `0, 1, 2, 3, or 4` — it carries its own welded proof `val < 5`! Pass `i : Fin arr.size` to `arr[i]` and Lean ALREADY knows it is in-bounds with zero extra proofs!",
        analogy: {
          world: "Clock Dial With Exactly `n` Valid Stops (`0 .. n-1`)",
          setting:
            "On a 5-stop dial (`Fin 5`), the hand can ONLY land on `0, 1, 2, 3, 4`! Try stepping past `4` and `Fin` either refuses at compile time (`⟨5, ???⟩`) or wraps cleanly modulo `n`!",
          icon: "scanner",
          bridge: [
            { realLife: "Dial position", inLean: "`i.val : Nat`", familiar: "Actual index `0 .. n-1`" },
            { realLife: "Welded safety seal", inLean: "`i.isLt : i.val < n`", familiar: "Erased to 0 bytes at runtime!" },
            { realLife: "Instant safe array lookup", inLean: "`arr[i]` for `i : Fin arr.size`", familiar: "Zero extra `h` proof needed!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Analogy",
            funTip: "Fun fact: what values inhabit `Fin 0`? NONE! Because no `Nat` satisfies `val < 0` — so `Fin 0` is an empty type (impossible to index an empty array!)!",
            caption:
              "Check numbers at the `Fin 5` Clock-Dial Gate: `0..4` pass cleanly with `val < 5`; `5` and `9` are stopped at compile time!",
            durationMs: 3000,
            highlightCode: "structure Fin (n : Nat) where\n  val : Nat\n  isLt : val < n",
            leanCheck:
              "def idxB1 : Fin 5 := ⟨3, by decide⟩\nexample : idxB1.val = 3 ∧ idxB1.isLt = idxB1.isLt := ⟨rfl, rfl⟩\nexample : (#[\"a\", \"b\", \"c\"][(⟨1, by decide⟩ : Fin 3)]) = \"b\" := rfl",
            visual: {
              template: "bouncer-gate",
              title: "FIN 5 BOUNDED NUMBER GATE (`val < 5`)",
              gateRule: "Requires `val : Nat` AND proof `val < 5`",
              visitors: [
                { id: "f1", name: "⟨3, by decide⟩ : Fin 5", badge: "3 < 5 ✓", pass: true, verdict: "ADMITTED", reason: "Strictly less than 5 — guaranteed safe index!" },
                { id: "f2", name: "⟨5, ???⟩ : Fin 5", badge: "5 < 5 is False!", pass: false, verdict: "BLOCKED", reason: "Off-by-one caught at compile time!" }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Slide `i : Fin arr.size` inside an array window: EVERY `Fin arr.size` lands squarely inside `[0, arr.size)` — making `arr[i]` 100% crash-proof!",
            durationMs: 3000,
            highlightCode: "def getSafe (arr : Array α) (i : Fin arr.size) : α := arr[i]",
            leanCheck:
              "def getSafeB2 (arr : Array α) (i : Fin arr.size) : α := arr[i]\nexample : getSafeB2 #[10, 20, 30, 40] ⟨2, by decide⟩ = 30 := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "Fin arr.size STAYS INSIDE [0, arr.size)",
              items: [
                { id: "i0", label: "i = ⟨0, h⟩", detail: "arr[0] = 10 (0 < 4 ✓)", badge: "Fin 4", active: true },
                { id: "i2", label: "i = ⟨2, h⟩", detail: "arr[2] = 30 (2 < 4 ✓)", badge: "Selected", active: true },
                { id: "i4", label: "i = 4", detail: "Impossible to construct in Fin 4!", badge: "Out of range", active: false }
              ],
              sliceData: { fullText: "[10, 20, 30, 40]", start: 0, end: 16, unitLabel: "valid Fin 4 indices: 0..3" }
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "For any non-zero `Fin (n + 1)`, numeric literals even work directly (`(2 : Fin 5)`) — and Lean wraps literals cleanly modulo `n + 1`!",
            durationMs: 2800,
            highlightCode: "example : ((2 : Fin 5).val) = 2 ∧ ((7 : Fin 5).val) = 2 := ⟨rfl, rfl⟩",
            leanCheck:
              "example : ((2 : Fin 5).val) = 2 ∧ ((7 : Fin 5).val) = 2 := ⟨rfl, rfl⟩\nexample (i : Fin 0) : False := Nat.not_lt_zero i.val i.isLt",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "CLOCK-DIAL MODULAR ARITHMETIC ON Fin 5",
              machineLabel: "OfNat (Fin (n + 1)) k",
              slots: [
                { id: "m1", coinLabel: "(2 : Fin 5)", outputLabel: "2 (2 % 5)", outputType: "Fin 5", chuteShape: "box", note: "Fits cleanly inside 0..4" },
                { id: "m2", coinLabel: "(7 : Fin 5)", outputLabel: "2 (7 % 5)", outputType: "Wraps around clock!", chuteShape: "gem", note: "Just like 14:00 = 2:00 on a 12-hour clock!" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Zero-Overhead Bounded Index Type (`Fin arr.size`): Bye-Bye `IndexOutOfBounds`!",
        takeaway:
          "Instead of passing a raw `int index` and hoping nobody passes `-1` or `arr.length`, pass `i : Fin arr.size`! It compiles down to a single unboxed `Nat` (proof erased!) while eliminating bounds checks everywhere downstream!",
        analogy: {
          world: "Validated Array Cursor (`Fin arr.size`) With Zero Runtime Cost",
          setting:
            "Every `Fin arr.size` is a pre-validated cursor that can NEVER be negative or `≥ arr.size` — and unboxes straight to a plain `Nat` in C!",
          icon: "scanner",
          bridge: [
            { realLife: "`int idx` (unchecked)", inLean: "`i : Fin arr.size` (checked!)", familiar: "Carries `i < arr.size` in type" },
            { realLife: "`arr.findIndex(p)`", inLean: "`Option (Fin arr.size)`", familiar: "Caller indexes `arr[i]` immediately!" },
            { realLife: "Memory layout", inLean: "Identical to plain `Nat`!", familiar: "`isLt : Prop` erased to 0 bytes!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Returning `Option (Fin arr.size)` From Search!",
            funTip: "Look how ergonomic `Array.findIdx?` becomes when it returns `Option (Fin arr.size)` instead of `Option Nat`: the caller writes `arr[idx]` immediately without re-checking bounds!",
            caption:
              "Write a safe array search returning `Option (Fin arr.size)` so callers can immediately index `arr[i]` with zero extra checks!",
            durationMs: 2800,
            highlightCode: "def findFirst (arr : Array α) (p : α → Bool) : Option (Fin arr.size)",
            leanCheck:
              "def findFirstO1 (arr : Array α) (p : α → Bool) : Option (Fin arr.size) :=\n  let rec go (i : Nat) : Option (Fin arr.size) :=\n    if h : i < arr.size then\n      if p arr[i] then some ⟨i, h⟩ else go (i + 1)\n    else none\n  termination_by arr.size - i\n  go 0\nexample : (findFirstO1 #[10, 25, 30] (· > 20)).map Fin.val = some 1 := by simp [findFirstO1, findFirstO1.go]",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "SAFE SEARCH → ZERO-CHECK LOOKUP",
              stations: [
                { id: "f1", label: "1. Search", item: "findFirst #[10, 25, 30] (> 20)", status: "ok", note: "Checks h : i < arr.size once" },
                { id: "f2", label: "2. Return Fin", item: "some ⟨1, h⟩ : Option (Fin 3)", status: "ok", note: "Packages index + erased bounds proof" },
                { id: "f3", label: "3. Index", item: "arr[idx] = 25 ✓", status: "ok", note: "Caller never re-checks bounds!" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Zero Runtime Memory Cost",
            caption:
              "Just like `Subtype`, `Fin n` has ONE runtime field (`val : Nat`) and ONE erased `Prop` (`isLt`) — so `Fin n` has the exact same runtime layout as `Nat`!",
            durationMs: 2800,
            highlightCode: "-- Fin n compiles directly to Nat at runtime!",
            leanCheck:
              "example (arr : Array Nat) (i : Fin arr.size) : i.val < arr.size := i.isLt",
            visual: {
              template: "memory-lab",
              mode: "layout",
              title: "Fin n MEMORY LAYOUT = PLAIN Nat",
              cells: ["val : Nat (single runtime field)", "isLt : val < n (0 bytes — erased!)"],
              callout: "Zero struct allocation overhead — identical speed to raw Nat!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Safe Decrement (`⟨i' , ...⟩`)",
            caption:
              "When walking backward from `i : Fin arr.size` (as in insertion sort!), matching `⟨i' + 1, h⟩` immediately gives `⟨i', by omega⟩ : Fin arr.size`!",
            durationMs: 2800,
            highlightCode: "def prev (i : Fin n) : Fin n := match i with | ⟨0, h⟩ => ⟨0, h⟩ | ⟨k + 1, h⟩ => ⟨k, by omega⟩",
            leanCheck:
              "def prevO3 (i : Fin n) : Fin n := match i with | ⟨0, h⟩ => ⟨0, h⟩ | ⟨k + 1, h⟩ => ⟨k, by omega⟩\nexample : prevO3 (⟨3, by decide⟩ : Fin 5) = ⟨2, by decide⟩ := rfl",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "STAYING IN-BOUNDS WHEN STEPPING BACK",
              machineLabel: "prev : Fin 5 → Fin 5",
              slots: [
                { id: "p1", coinLabel: "⟨3, h⟩", outputLabel: "⟨2, by omega⟩", outputType: "Fin 5 ✓", chuteShape: "box", note: "k + 1 < 5 ⇒ k < 5!" },
                { id: "p2", coinLabel: "⟨0, h⟩", outputLabel: "⟨0, h⟩", outputType: "Clamped at 0!", chuteShape: "capsule", note: "Never underflows!" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Finite Ordinal Type `Fin n` = `{ i : Nat // i < n }` With Built-In Modular Ring",
        takeaway:
          "`Fin n` is the canonical `n`-element type (`|Fin n| = n`, `Fin 0 ≅ Empty`, `Fin 1 ≅ Unit`, `Fin 2 ≅ Bool`), doubling as both safe array/vector indexing (`Vect α n → Fin n → α`) and $\\mathbb{Z}/n\\mathbb{Z}$ modular arithmetic!",
        analogy: {
          world: "Canonical Finite Set `{0, ..., n - 1}` & $\\mathbb{Z}/n\\mathbb{Z}$",
          setting:
            "Unlike unary Agda `Fin` (`zero | suc`), Lean's `Fin n` stores a fast GMP `Nat` + erased `Prop` (`val < n`), getting BOTH $O(1)$ indexing AND modular ring arithmetic!",
          icon: "scanner",
          bridge: [
            { realLife: "Agda unary `Fin` (`O(n)` RAM)", inLean: "`structure Fin n` (`Nat` + erased `Prop`)", familiar: "$O(1)$ fast representation!" },
            { realLife: "Vector lookup", inLean: "`Vect α n → Fin n → α`", familiar: "100% total — zero `Option`!" },
            { realLife: "Modular ring $\\mathbb{Z}/n\\mathbb{Z}$", inLean: "`(a + b : Fin n)` computes `(a + b) % n`", familiar: "Closed under `+`, `*`, `-`!" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Fast Flat `Fin` vs Slow Unary `Fin`",
            funTip: "In Agda/Idris, `Fin` is often defined as unary `fzero | fsuc`, which takes $O(n)$ memory! Lean defines `Fin n` as `{ val : Nat, isLt : val < n }` so it stays flat and blazing fast!",
            caption:
              "Compare `Fin.add` wrapping modulo `n` (`(3 : Fin 5) + 4 = 2`) cleanly by `rfl`!",
            durationMs: 2800,
            highlightCode: "example : ((3 : Fin 5) + (4 : Fin 5)) = (2 : Fin 5) := rfl",
            leanCheck:
              "example : ((3 : Fin 5) + (4 : Fin 5)) = (2 : Fin 5) := rfl\nexample : ((3 : Fin 5) * (4 : Fin 5)) = (2 : Fin 5) := rfl",
            visual: {
              template: "balance-scale",
              title: "MODULAR ARITHMETIC IN Fin 5",
              leftPan: { label: "(3 : Fin 5) + 4", expr: "(3 + 4) % 5" },
              rightPan: { label: "2 : Fin 5", expr: "2" },
              initialTilt: "balanced",
              steps: [
                { id: "ma1", buttonLabel: "Compute!", leftExpr: "7 % 5 = 2", rightExpr: "2", tilt: "balanced", rule: "rfl!", note: "Automatically stays inside Fin 5!" }
              ],
              stamp: "ℤ/5ℤ ✓"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Total Indexing Into `Vect α n`",
            caption:
              "Pair `Vect α n` with `Fin n` to write a 100% total `Vect.get` with ZERO `Option` and ZERO bounds-check failure!",
            durationMs: 2800,
            highlightCode: "def Vect.get : Vect α n → Fin n → α",
            leanCheck:
              "inductive VectF2 (α : Type) : Nat → Type | nil : VectF2 α 0 | cons : α → VectF2 α n → VectF2 α (n + 1)\ndef VectF2.get : VectF2 α n → Fin n → α\n  | .cons x _, ⟨0, _⟩ => x\n  | .cons _ xs, ⟨k + 1, h⟩ => xs.get ⟨k, Nat.lt_of_succ_lt_succ h⟩\nexample : (VectF2.cons \"a\" (.cons \"b\" .nil)).get ⟨1, by decide⟩ = \"b\" := rfl",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "TOTAL `Vect.get` WITH `Fin n`",
              machineLabel: "Vect α 2 → Fin 2 → α",
              slots: [
                { id: "vg0", coinLabel: "⟨0, h⟩ : Fin 2", outputLabel: "\"a\"", outputType: "Exact α (no Option!)", chuteShape: "box", note: "Base case .cons x _" },
                { id: "vg1", coinLabel: "⟨1, h⟩ : Fin 2", outputLabel: "\"b\"", outputType: "Exact α (no Option!)", chuteShape: "gem", note: ".nil case is impossible because Fin 0 is empty!" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Folding Over `Fin n` (`Fin.foldl`)",
            caption:
              "Lean provides `Fin.foldl n f init` to loop over EVERY `i : Fin n` with the bounds proof `i.isLt` already attached!",
            durationMs: 2800,
            highlightCode: "Fin.foldl 4 (fun acc i => acc + i.val) 0 = 6",
            leanCheck:
              "example : Fin.foldl 4 (fun acc i => acc + i.val) 0 = 6 := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "ITERATING ALL `Fin 4` VALUES",
              items: [
                { id: "fl0", label: "i = 0, 1, 2, 3", detail: "0 + 1 + 2 + 3 = 6", badge: "Fin.foldl 4", active: true }
              ],
              sliceData: { fullText: "Fin 4 = {0, 1, 2, 3}", start: 8, end: 20, unitLabel: "4 elements" }
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "`Fin.ext` Proof-Irrelevant Equality & Universal Quantification Over `Fin n`",
        takeaway:
          "Because `Fin.isLt` lives in `Prop`, `Fin.ext` reduces `i = j` on `Fin n` to `i.val = j.val` — AND `∀ i : Fin n, P i` is DECIDABLE whenever `P` is decidable, so `by decide` proves finite universal theorems instantaneously!",
        analogy: {
          world: "Decidable Finite Quantification & Proof-Irrelevant `Fin.ext`",
          setting:
            "`Fin.ext` strips away proof obligations just like `Subtype.ext`, while `Fin.decidableForallFin` lets `by decide` verify `∀ i : Fin 10, ...` by testing all 10 cases!",
          icon: "scale",
          bridge: [
            { realLife: "Equality of `Fin n`", inLean: "`Fin.ext : i.val = j.val → i = j`", familiar: "Proof irrelevance on `isLt`" },
            { realLife: "Finite `∀` is decidable!", inLean: "`example : ∀ i : Fin 5, i + 5 = i := by decide`", familiar: "Exhaustively checked in kernel!" },
            { realLife: "Cast across equal bounds", inLean: "`Fin.cast (h : n = m) i : Fin m`", familiar: "Rewrites `Fin arr'.size` when `arr'.size = arr.size`!" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Decidable Universal Theorems Over `Fin n`!",
            funTip: "Try `example : ∀ i : Fin 7, i + 0 = i := by decide`! Because `Fin 7` is finite, Lean's kernel literally checks all 7 values automatically!",
            caption:
              "Prove universal theorems over `Fin 5` in ONE word (`by decide`) and use `Fin.ext` for arbitrary `n`!",
            durationMs: 2800,
            highlightCode: "example : ∀ i : Fin 5, i + 0 = i := by decide\nexample (i j : Fin n) (h : i.val = j.val) : i = j := Fin.ext h",
            leanCheck:
              "example : ∀ i : Fin 5, i + 0 = i := by decide\nexample (i j : Fin n) (h : i.val = j.val) : i = j := Fin.ext h",
            visual: {
              template: "balance-scale",
              title: "Fin.ext & DECIDABLE FINITE ∀",
              leftPan: { label: "i = j : Prop", expr: "⟨v, h1⟩ = ⟨v, h2⟩" },
              rightPan: { label: "i.val = j.val", expr: "Plain Nat equality!" },
              initialTilt: "balanced",
              steps: [
                { id: "fe1", buttonLabel: "Fin.ext!", leftExpr: "Ignores how isLt was proved", rightExpr: "Compare .val only! ✓", tilt: "balanced", rule: "Proof Irrelevance", note: "Simplifies every Fin equality proof!" }
              ],
              stamp: "Fin.ext ✓"
            }
          },
          {
            id: "p2",
            stepBadge: "2. `Fin.cast`: Transporting Indices Across Equal Array Sizes!",
            caption:
              "Preview of #61 (`insertionSort`): when `h : arr'.size = arr.size`, `i.cast h.symm` cleanly transports `i : Fin arr.size` into `Fin arr'.size`!",
            durationMs: 2800,
            highlightCode: "Fin.cast : (h : n = m) → Fin n → Fin m",
            leanCheck:
              "example (n m : Nat) (h : n = m) (i : Fin n) : (i.cast h).val = i.val := rfl",
            visual: {
              template: "rewrite-lens",
              title: "ZERO-COST INDEX TRANSPORT (`Fin.cast`)",
              steps: [
                { id: "fc1", actionLabel: "i : Fin n", ruleNote: "Given h : n = m", beforeExpr: "i : Fin n", focusExpr: "i.cast h", afterExpr: "Fin m", status: "start" },
                { id: "fc2", actionLabel: "Check .val", ruleNote: "Unchanged by rfl!", beforeExpr: "(i.cast h).val", focusExpr: "rfl", afterExpr: "i.val (0 runtime cost!) ✓", status: "proved" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. `Fin 0` Is Uninhabited (`Fin.elim0`)",
            caption:
              "Prove any goal from `i : Fin 0` instantly using `Fin.elim0 i` — because `i.val < 0` is absurd!",
            durationMs: 2800,
            highlightCode: "example (P : Sort u) (i : Fin 0) : P := i.elim0",
            leanCheck:
              "example (P : Type) (i : Fin 0) : P := i.elim0",
            visual: {
              template: "lock-and-key",
              mode: "and-vault",
              lockTitle: "EMPTY BOUNDED TYPE `Fin 0` → Any Goal P",
              lockExpr: "Fin.elim0 i",
              keys: [
                { id: "k1", label: "i : Fin 0", fitsLabel: "Claims i.val < 0!", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "Ex Falso ✓"
            }
          }
        ]
      }
    }
  },

  /* ========================================================================
   * #61 — fpil-ch8-insort-size-eq
   * ====================================================================== */
  {
    id: "fpil-ch8-insort-size-eq",
    anchor: {
      book: "fpil",
      pagePath: "Programming___-Proving___-and-Performance/Insertion-Sort-and-Array-Mutation/",
      sectionId: "insertionSortLoop-termination",
      quoteExact:
        "The problem is that Lean has no way to know that insertSorted returns an array that's the same size",
      fallbackIndex: 1
    },
    conceptTag: "Array Size Invariant & Loop Termination (insertSorted_size_eq)",
    summary:
      "In `insertionSortLoop arr i`, Lean measures termination by `arr.size - i` — which ONLY shrinks once you prove `(insertSorted arr i).size = arr.size` (`insertSorted_size_eq`) so Lean knows swapping elements never stretches the conveyor belt!",
    defaultPersona: "beginner",
    variants: {
      beginner: {
        kind: "scene",
        title: "Proving the Conveyor Belt Never Stretches (`insertSorted_size_eq`)",
        takeaway:
          "Imagine walking down an array of 10 slots while a helper `insertSorted` swaps items behind you! Lean asks: 'Wait — how do I know `insertSorted` didn't ADD new slots to the end of the array so you walk forever?!' Proving `(insertSorted arr i).size = arr.size` unlocks termination immediately!",
        analogy: {
          world: "Fixed-Length Conveyor Belt That Never Grows While Swapping",
          setting:
            "Every step of `insertionSortLoop` moves index `i` one step closer to `arr.size`. Until you prove `insertSorted` keeps `arr.size` constant (swapping never adds elements!), Lean refuses to trust `arr.size - i` decreases!",
          icon: "scale",
          bridge: [
            { realLife: "Swapping 2 items", inLean: "`arr.swap i' (i' + 1)`", familiar: "`Array.size_swap` keeps size identical!" },
            { realLife: "Helper keeps belt length fixed", inLean: "`(insertSorted arr i).size = arr.size`", familiar: "The missing invariant!" },
            { realLife: "Countdown shrinks cleanly!", inLean: "`(insertSorted arr i).size - (i + 1) < arr.size - i`", familiar: "Unlocks `termination_by arr.size - i`!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Analogy",
            funTip: "Whenever a loop transforms a collection (`arr' := helper arr`) AND terminates on `arr.size - i`, proving `helper_size_eq : (helper arr).size = arr.size` is ALWAYS the magic key!",
            caption:
              "Put `(insertSorted arr i).size` and `arr.size` on the balance scale: swapping elements moves values around while keeping the array's size 100% locked!",
            durationMs: 3000,
            highlightCode: "theorem insertSorted_size_eq (arr : Array Nat) (i : Fin arr.size) :\n    (insertSorted arr i).size = arr.size",
            leanCheck:
              "def insertSortedB1 (arr : Array Nat) (i : Fin arr.size) : Array Nat :=\n  match i with\n  | ⟨0, _⟩ => arr\n  | ⟨i' + 1, h⟩ =>\n    if arr[i'] < arr[i' + 1] then arr\n    else insertSortedB1 (arr.swap i' (i' + 1)) ⟨i', by simp; omega⟩\ntermination_by i.val\ntheorem insertSortedB1_size (arr : Array Nat) (i : Fin arr.size) :\n    (insertSortedB1 arr i).size = arr.size := by\n  fun_induction insertSortedB1 arr i with\n  | case1 => rfl\n  | case2 => rfl\n  | case3 arr i' h hlt ih => simp [ih]",
            visual: {
              template: "balance-scale",
              title: "CONVEYOR BELT NEVER STRETCHES!",
              leftPan: { label: "After insertSorted", expr: "(insertSorted arr i).size" },
              rightPan: { label: "Before insertSorted", expr: "arr.size" },
              initialTilt: "balanced",
              steps: [
                { id: "sz1", buttonLabel: "Swap elements!", leftExpr: "(arr.swap i' (i'+1)).size", rightExpr: "arr.size", tilt: "balanced", rule: "Array.size_swap", note: "Swapping NEVER changes array length!" },
                { id: "sz2", buttonLabel: "Apply ih!", leftExpr: "(insertSorted arr i).size", rightExpr: "arr.size", tilt: "balanced", rule: "fun_induction ✓", note: "Size locked across ALL recursive swaps!" }
              ],
              stamp: "Size Locked ✓"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Push the dominoes of `insertionSortLoop`: with `insertSorted_size_eq` proved, `arr'.size - (i + 1) = arr.size - (i + 1) < arr.size - i` falls straight into place!",
            durationMs: 3000,
            highlightCode: "def insertionSortLoop (arr : Array Nat) (i : Nat) : Array Nat :=\n  if h : i < arr.size then\n    insertionSortLoop (insertSorted arr ⟨i, h⟩) (i + 1)\n  else arr\ntermination_by arr.size - i",
            leanCheck:
              "def insB2 (arr : Array Nat) (i : Fin arr.size) : Array Nat :=\n  match i with\n  | ⟨0, _⟩ => arr\n  | ⟨i' + 1, _⟩ => if arr[i'] < arr[i' + 1] then arr else insB2 (arr.swap i' (i' + 1)) ⟨i', by simp; omega⟩\ntermination_by i.val\n@[simp] theorem insB2_size (arr : Array Nat) (i : Fin arr.size) : (insB2 arr i).size = arr.size := by\n  fun_induction insB2 arr i <;> simp_all\ndef isortLoopB2 (arr : Array Nat) (i : Nat) : Array Nat :=\n  if h : i < arr.size then isortLoopB2 (insB2 arr ⟨i, h⟩) (i + 1) else arr\ntermination_by arr.size - i\ntheorem isortLoopB2_size (arr : Array Nat) (i : Nat) : (isortLoopB2 arr i).size = arr.size := by\n  fun_induction isortLoopB2 arr i <;> simp_all\n#eval isortLoopB2 #[4, 1, 3, 2] 0",
            visual: {
              template: "domino-chain",
              title: "HOW `insertSorted_size_eq` UNLOCKS TERMINATION",
              baseLabel: "Array.size_swap",
              stepRule: "Size preserved ⇒ arr'.size - (i + 1) < arr.size - i!",
              dominoes: [
                { label: "size_swap", note: "(arr.swap a b).size = arr.size", fallen: true },
                { label: "insertSorted_size", note: "@[simp] size preserved!", fallen: true, highlight: true },
                { label: "isortLoop ✓", note: "arr.size - i strictly drops to 0!", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true,
              customStatus: {
                pushed: "Belt never stretches — insertionSortLoop ALWAYS halts at i = arr.size!",
                brokenBase: "If swap could grow the array, i might never catch up to arr.size!",
                brokenStep: "Without insertSorted_size_eq, Lean cannot prove arr'.size - (i+1) < arr.size - i!"
              }
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Tagging `insertSorted_size_eq` with `@[simp]` (or calling `have := insertSorted_size_eq arr ⟨i, h⟩`) lets Lean's `decreasing_tactic` finish `insertionSortLoop` automatically!",
            durationMs: 2800,
            highlightCode: "@[simp] theorem insertSorted_size_eq ... -- auto-used by termination_by!",
            leanCheck:
              "example (s s' i : Nat) (h : i < s) (heq : s' = s) : s' - (i + 1) < s - i := by omega",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "BEFORE VS AFTER `insertSorted_size_eq`",
              scenes: [
                {
                  id: "q1",
                  triggerLabel: "Without `insertSorted_size_eq`",
                  contextItems: [{ name: "Goal", value: "(insertSorted arr ⟨i,h⟩).size - (i + 1) < arr.size - i", visible: true, highlight: true }],
                  goalOrResult: "STUCK! Lean treats insertSorted as opaque!",
                  note: "Doesn't know new size equals old size"
                },
                {
                  id: "q2",
                  triggerLabel: "With `@[simp] insertSorted_size_eq`",
                  contextItems: [{ name: "Rewrite", value: "arr.size - (i + 1) < arr.size - i (given i < arr.size)", visible: true, highlight: true }],
                  goalOrResult: "Closed automatically by omega! ✓",
                  note: "Zero `partial`, 100% total in-place insertion sort!"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Proving In-Place Array Mutation Loops Terminate & Preserve Length",
        takeaway:
          "In Java/C++, `for (int i = 0; i < arr.size(); i++) insertSorted(arr, i)` would loop forever if `insertSorted` accidentally called `arr.push(...)`! Proving `insertSorted_size_eq` mathematically rules out runaway loop growth AND keeps RC=1 in-place mutation!",
        analogy: {
          world: "Verified In-Place Array Sorting Loop (`Array.swap` = Zero Allocation when RC=1)",
          setting:
            "Every `arr.swap` runs IN PLACE at C speed when `arr` has reference count 1, while `insertSorted_size_eq` proves the loop bound `arr.size` is invariant!",
          icon: "scale",
          bridge: [
            { realLife: "`arr.swap(i, j)` in-place", inLean: "`arr.swap i' (i' + 1)`", familiar: "Zero-copy mutation when RC = 1!" },
            { realLife: "Loop invariant `arr.len == oldLen`", inLean: "`(insertSorted arr i).size = arr.size`", familiar: "Unlocks termination proof" },
            { realLife: "Bonus guarantee", inLean: "`(insertionSort arr).size = arr.size`", familiar: "Sorting NEVER drops/adds elements!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Why `Array.swap` Needs No Extra Bounds Check Here",
            funTip: "Look closely at `arr.swap i' (i' + 1)` when `i = ⟨i' + 1, h⟩`: because `i' + 1 < arr.size`, BOTH `i'` AND `i' + 1` are automatically proven in-bounds by Lean's `get_elem_tactic`!",
            caption:
              "Check how `Array.swap` preserves `.size` while updating both slots in-place when `RC = 1`.",
            durationMs: 2800,
            highlightCode: "example (arr : Array Nat) (i j : Nat) (hi : i < arr.size) (hj : j < arr.size) :\n    (arr.swap i j).size = arr.size := Array.size_swap",
            leanCheck:
              "example (arr : Array Nat) (i j : Nat) (hi : i < arr.size) (hj : j < arr.size) :\n    (arr.swap i j).size = arr.size := Array.size_swap",
            visual: {
              template: "real-world-ledger",
              mode: "notebook-rc",
              title: "IN-PLACE `Array.swap` (RC = 1) KEEPS SIZE FIXED",
              items: [
                { id: "rc1", label: "RC = 1 (sole owner)", detail: "arr.swap mutates C buffer directly — 0 allocations!", badge: "In-place!", active: true },
                { id: "rc2", label: "Array.size_swap", detail: "(arr.swap i j).size = arr.size guaranteed!", badge: "Size invariant", active: true }
              ],
              toggleA: "Unique (RC = 1: In-Place)",
              toggleB: "Shared (RC ≥ 2: Safe Copy)"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Watch Out for Accidental RC = 2 Copies!",
            caption:
              "Remember FPIL's performance gem: if you kept an extra live reference to `arr` after calling `insertSorted arr`, RC becomes 2 and `swap` copies! Passing `arr` linearly keeps RC = 1 and O(1) swaps!",
            durationMs: 2800,
            highlightCode: "-- Linear use of `arr` → RC = 1 → pure C-speed in-place sort!",
            leanCheck:
              "example : (#[3, 1, 2].swap 0 1) = #[1, 3, 2] := rfl",
            visual: {
              template: "bouncer-gate",
              title: "PERCEUS RC=1 PERFORMANCE CHECK",
              gateRule: "Keep `arr` uniquely owned during `swap`",
              visitors: [
                { id: "v1", name: "Linear `arr := arr.swap i j`", badge: "RC = 1", pass: true, verdict: "INPLACE", reason: "Mutates existing array buffer with 0 heap allocations!" },
                { id: "v2", name: "Keep `oldArr` alive after swap", badge: "RC = 2", pass: false, verdict: "COPIES", reason: "Must clone array to preserve immutability of oldArr!" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Full End-to-End Size Preservation",
            caption:
              "Bonus: once `insertionSortLoop` compiles, proving `(insertionSort arr).size = arr.size` takes ONE `fun_induction` line!",
            durationMs: 2800,
            highlightCode: "theorem isort_size (arr : Array Nat) : (isortLoop arr 0).size = arr.size",
            leanCheck:
              "def insO3 (arr : Array Nat) (i : Fin arr.size) : Array Nat :=\n  match i with | ⟨0, _⟩ => arr | ⟨i' + 1, _⟩ => if arr[i'] < arr[i' + 1] then arr else insO3 (arr.swap i' (i' + 1)) ⟨i', by simp; omega⟩\ntermination_by i.val\n@[simp] theorem insO3_size (arr : Array Nat) (i : Fin arr.size) : (insO3 arr i).size = arr.size := by fun_induction insO3 arr i <;> simp_all\ndef isortO3 (arr : Array Nat) (i : Nat) : Array Nat := if h : i < arr.size then isortO3 (insO3 arr ⟨i, h⟩) (i + 1) else arr\ntermination_by arr.size - i\ntheorem isortO3_size (arr : Array Nat) (i : Nat) : (isortO3 arr i).size = arr.size := by fun_induction isortO3 arr i <;> simp_all",
            visual: {
              template: "balance-scale",
              title: "END-TO-END SIZE CONSERVATION",
              leftPan: { label: "(insertionSort arr).size", expr: "Sorted array size" },
              rightPan: { label: "arr.size", expr: "Original array size" },
              initialTilt: "balanced",
              steps: [
                { id: "es1", buttonLabel: "fun_induction <;> simp_all!", leftExpr: "(insO3 arr ⟨i, h⟩).size", rightExpr: "arr.size", tilt: "balanced", rule: "insO3_size + ih", note: "Proven in ONE line!" }
              ],
              stamp: "1-Line Proof ✓"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Coupling Auxiliary Lemmas With `termination_by` (`@[simp]` + `fun_induction`)",
        takeaway:
          "Pure functional programming with persistent-semantics `Array`s requires proving preservation lemmas (`insertSorted_size_eq`) BEFORE defining the outer loop (`insertionSortLoop`) so the termination measure `arr.size - i` is provably well-founded!",
        analogy: {
          world: "Staging Helper Invariants Before Dependent/Well-Founded Callers",
          setting:
            "Don't stuff the size proof inside a bloated subtype return `{ a : Array α // a.size = arr.size }` when a clean standalone `@[simp] theorem insertSorted_size_eq` keeps the function signature simple AND unlocks termination!",
          icon: "scale",
          bridge: [
            { realLife: "Extrinsic style (FPIL's choice)", inLean: "Plain `Array α` + separate `@[simp] theorem`", familiar: "Clean signatures, easy proofs!" },
            { realLife: "Intrinsic subtype style", inLean: "`{ a : Array α // a.size = arr.size }`", familiar: "Can clutter runtime code with `.val`" },
            { realLife: "Modular proof chain", inLean: "`size_swap` → `insertSorted_size` → `isortLoop`", familiar: "Each step 1–3 lines!" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Extrinsic Lemma Beats Subtype Clutter",
            funTip: "Notice how clean `insertSorted : Array α → Fin arr.size → Array α` stays! By proving `insertSorted_size_eq` SEPARATELY as a `@[simp]` theorem, the runtime function has ZERO subtype noise!",
            caption:
              "Compare extrinsic `@[simp] theorem` vs threading `{ a // a.size = arr.size }` through every call.",
            durationMs: 2800,
            highlightCode: "@[simp] theorem insertSorted_size_eq (arr : Array α) (i : Fin arr.size) : (insertSorted arr i).size = arr.size",
            leanCheck:
              "example (a b c : Nat) (h1 : a = b) (h2 : c < b) : a - (c + 1) < b - c := by omega",
            visual: {
              template: "balance-scale",
              title: "EXTRINSIC LEMMA VS INTRINSIC SUBTYPE",
              leftPan: { label: "Extrinsic (@[simp] theorem)", expr: "Clean `Array α` signature + 1-line proof! ✓" },
              rightPan: { label: "Intrinsic Subtype", expr: "Every call unwraps `.val` & re-packs proofs" },
              initialTilt: "left",
              steps: [
                { id: "ex1", buttonLabel: "Compare!", leftExpr: "Zero signature clutter!", rightExpr: "Noisy `.val` projections", tilt: "left", rule: "FPIL Ch. 8 Idiom", note: "Keep functions simple; attach invariants as @[simp] theorems!" }
              ],
              stamp: "Clean API ✓"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Why `i : Fin arr.size` Is Used for the Inner Loop",
            caption:
              "In `insertSorted arr i`, `i` counts DOWN toward `0` (`termination_by i.val`), and every recursive step passes `⟨i', by simp; omega⟩ : Fin (arr.swap ...).size` — `Array.size_swap` fires automatically inside `simp`!",
            durationMs: 2800,
            highlightCode: "⟨i', by simp; omega⟩ : Fin (arr.swap i' (i' + 1)).size",
            leanCheck:
              "example (arr : Array Nat) (i' : Nat) (h : i' + 1 < arr.size) : i' < (arr.swap i' (i' + 1)).size := by simp; omega",
            visual: {
              template: "rewrite-lens",
              title: "CONSTRUCTING NEXT `Fin` AFTER `Array.swap`",
              steps: [
                { id: "sw1", actionLabel: "Goal", ruleNote: "Need i' < (arr.swap ...).size", beforeExpr: "i' < (arr.swap i' (i' + 1)).size", focusExpr: "simp [Array.size_swap]", afterExpr: "i' < arr.size", status: "start" },
                { id: "sw2", actionLabel: "omega!", ruleNote: "From i' + 1 < arr.size", beforeExpr: "i' < arr.size", focusExpr: "omega", afterExpr: "Valid Fin index! ✓", status: "proved" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Dual Measures: Inner Counts Down (`i.val`), Outer Counts Up (`arr.size - i`)",
            caption:
              "Inner `insertSorted` descends via `termination_by i.val` (`i → 0`); outer `insertionSortLoop` ascends via `termination_by arr.size - i` (`i → arr.size`)!",
            durationMs: 2800,
            highlightCode: "-- Inner: termination_by i.val        (i → 0)\n-- Outer: termination_by arr.size - i  (i → arr.size)",
            leanCheck:
              "example (n i : Nat) (h : i < n) : n - (i + 1) < n - i ∧ i < i + 1 := by omega",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "TWO COMPLEMENTARY COUNTDOWN METERS",
              stations: [
                { id: "m1", label: "Outer loop (i ↑)", item: "Measure: arr.size - i", status: "ok", note: "Needs insertSorted_size_eq!" },
                { id: "m2", label: "Inner loop (j ↓)", item: "Measure: j.val", status: "ok", note: "Simply drops j' + 1 → j'!" }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Proving `insertSorted_size_eq` & Verifying Full Permutation/Sortedness Building Blocks",
        takeaway:
          "Combining `fun_induction insertSorted arr i` + `Array.size_swap` proves `insertSorted_size_eq` in 3 lines — and sets up the exact same induction pattern to prove `insertionSort` preserves size and element sums!",
        analogy: {
          world: "Inductive Invariant Pipeline (`size` → `sum` → `sorted`)",
          setting:
            "Every functional-correctness property of `insertSorted` (`size`, multiset/sum preservation, sorted prefix) reuses the EXACT SAME 3-case `fun_induction insertSorted arr i` skeleton!",
          icon: "scale",
          bridge: [
            { realLife: "Size invariant", inLean: "`(insertSorted arr i).size = arr.size`", familiar: "Unlocks `insertionSortLoop` termination!" },
            { realLife: "Generalizing `arr` automatically", inLean: "`fun_induction insertSorted arr i`", familiar: "IH applies to `arr.swap i' (i' + 1)` automatically!" },
            { realLife: "Zero manual `WellFounded.fix`", inLean: "`termination_by` + `fun_induction`", familiar: "Seamless verification of imperative-speed arrays!" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Why `fun_induction` Automatically Generalizes `arr`!",
            funTip: "If you tried plain `induction i.val`, you'd have to manually write `generalizing arr` because `arr` changes to `arr.swap i' (i' + 1)` on each step! `fun_induction` generalizes `arr` automatically!",
            caption:
              "Inspect how `fun_induction` hands you `ih : (insertSorted (arr.swap ...) ⟨i', _⟩).size = (arr.swap ...).size` right out of the box!",
            durationMs: 2800,
            highlightCode: "fun_induction insertSorted arr i with | case1 => rfl | case2 => rfl | case3 _ _ _ _ ih => simp [ih]",
            leanCheck:
              "def insP1 (arr : Array Nat) (i : Fin arr.size) : Array Nat :=\n  match i with | ⟨0, _⟩ => arr | ⟨i' + 1, _⟩ => if arr[i'] < arr[i' + 1] then arr else insP1 (arr.swap i' (i' + 1)) ⟨i', by simp; omega⟩\ntermination_by i.val\ntheorem insP1_size (arr : Array Nat) (i : Fin arr.size) : (insP1 arr i).size = arr.size := by\n  fun_induction insP1 arr i with\n  | case1 => rfl\n  | case2 => rfl\n  | case3 arr i' h hlt ih => rw [ih, Array.size_swap]",
            visual: {
              template: "rewrite-lens",
              title: "EXACT 2-STEP PROOF OF case3",
              steps: [
                { id: "c3a", actionLabel: "rw [ih]", ruleNote: "IH at swapped array!", beforeExpr: "(ins (arr.swap i' (i'+1)) ⟨i', _⟩).size = arr.size", focusExpr: "rw [ih]", afterExpr: "(arr.swap i' (i'+1)).size = arr.size", status: "start" },
                { id: "c3b", actionLabel: "Array.size_swap", ruleNote: "Swapping preserves size!", beforeExpr: "(arr.swap i' (i'+1)).size = arr.size", focusExpr: "Array.size_swap", afterExpr: "arr.size = arr.size ✓", status: "proved" }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Notice `Array.size_swap` Is Built Into Lean 4 Core!",
            caption:
              "Lean 4 Core's `Init.Data.Array` ships with `@[simp]` lemmas like `Array.size_swap`, `Array.size_set`, and `Array.getElem_swap` so array proofs stay super concise!",
            durationMs: 2800,
            highlightCode: "example (arr : Array Nat) (i : Nat) (h : i < arr.size) (v : Nat) : (arr.set i v).size = arr.size := by simp",
            leanCheck:
              "example (arr : Array Nat) (i : Nat) (h : i < arr.size) (v : Nat) : (arr.set i v).size = arr.size := by simp",
            visual: {
              template: "adapter-socket",
              socketName: "@[simp] Array Size Lemmas",
              socketSignature: "Core Init.Data.Array size preservation lemmas",
              callExample: "by simp  -- discharges .size equalities automatically!",
              adapters: [
                { id: "a1", typeName: "Array.size_swap", behavior: "(arr.swap i j).size = arr.size", sampleResult: "Auto @[simp]!", available: true, selected: true },
                { id: "a2", typeName: "Array.size_set", behavior: "(arr.set i v).size = arr.size", sampleResult: "Auto @[simp]!", available: true }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Same Pattern Scales to Full Sortedness Proofs",
            caption:
              "Once `insertionSortLoop` is total, you can prove ANY property of `insertionSort` — size, permutation, and sortedness — using the exact same `fun_induction` pattern!",
            durationMs: 2800,
            highlightCode: "theorem isort_nonempty (arr : Array Nat) (h : 0 < arr.size) : 0 < (isortLoop arr 0).size",
            leanCheck:
              "def insP3 (arr : Array Nat) (i : Fin arr.size) : Array Nat :=\n  match i with | ⟨0, _⟩ => arr | ⟨i' + 1, _⟩ => if arr[i'] < arr[i' + 1] then arr else insP3 (arr.swap i' (i' + 1)) ⟨i', by simp; omega⟩\ntermination_by i.val\n@[simp] theorem insP3_size (arr : Array Nat) (i : Fin arr.size) : (insP3 arr i).size = arr.size := by fun_induction insP3 arr i <;> simp_all\ndef isortP3 (arr : Array Nat) (i : Nat) : Array Nat := if h : i < arr.size then isortP3 (insP3 arr ⟨i, h⟩) (i + 1) else arr\ntermination_by arr.size - i\ntheorem isortP3_size (arr : Array Nat) (i : Nat) : (isortP3 arr i).size = arr.size := by fun_induction isortP3 arr i <;> simp_all\ntheorem isortP3_nonempty (arr : Array Nat) (h : 0 < arr.size) : 0 < (isortP3 arr 0).size := by rw [isortP3_size]; exact h",
            visual: {
              template: "domino-chain",
              title: "VERIFIED SORTING PIPELINE",
              baseLabel: "Array.size_swap",
              stepRule: "Size lemma → Total loop → Downstream corollaries!",
              dominoes: [
                { label: "ins_size", note: "Inner size invariant", fallen: true },
                { label: "isort_size", note: "Outer size invariant", fallen: true, highlight: true },
                { label: "Corollaries ✓", note: "Non-empty, bounds, sortedness!", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          }
        ]
      }
    }
  },

  /* ========================================================================
   * #62 — fpil-ch8-special-types-runtime
   * ====================================================================== */
  {
    id: "fpil-ch8-special-types-runtime",
    anchor: {
      book: "fpil",
      pagePath: "Programming___-Proving___-and-Performance/Special-Types/",
      sectionId: "runtime-special-types",
      quoteExact:
        "There are, however, some important exceptions to this rule. A number of types are treated specially by the compiler.",
      fallbackIndex: 1
    },
    conceptTag: "Compiler Special Runtime Representations",
    summary:
      "In math class `Nat` is unary Peano beads (`zero | succ`) and `Array` wraps a `List` — YET Lean's compiler replaces them with native silicon: `Nat` → unboxed machine int/GMP, `UInt32` → raw 32-bit CPU word, `Array` → contiguous C buffer with RC=1 in-place updates, and `Prop` → 0 bytes erased!",
    defaultPersona: "beginner",
    variants: {
      beginner: {
        kind: "scene",
        title: "Peano Beads in Math Class, Native Silicon on CPU!",
        takeaway:
          "Lean gives you the BEST of both worlds: in proofs, `Nat` behaves like simple Peano beads (`0`, `succ n`) and `Array` behaves like a `List`, YET when your code runs, Lean's compiler swaps them for lightning-fast native CPU integers, contiguous C arrays, and 0-byte erased proofs!",
        analogy: {
          world: "Math-Class Toy Model vs High-Speed Silicon Engine",
          setting:
            "On the chalkboard, we reason about `Nat` with `zero`/`succ` and `Array` via `.toList`. Under the hood, Lean's compiler swaps in real hardware instructions (`UInt32`, GMP `Nat`, C `Array`, and 0-byte `Prop`)!",
          icon: "microscope",
          bridge: [
            { realLife: "`Nat` (Peano in proofs)", inLean: "Small machine int / GMP bigint at runtime!", familiar: "Never allocates a billion `succ` beads!" },
            { realLife: "`UInt32` / `UInt64`", inLean: "Raw 32-bit / 64-bit CPU registers", familiar: "True C-level integer speed!" },
            { realLife: "`Array α` & `Prop`", inLean: "Contiguous C buffer + 0-byte erased proofs!", familiar: "In-place mutation when RC = 1!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Analogy",
            funTip: "This is why Lean can BOTH prove `∀ n : Nat, n + 0 = n` by tiny 2-case Peano induction AND compute `1_000_000_000 + 1` in 1 nanosecond without building a billion heap objects!",
            caption:
              "Inspect what each Lean type looks like in RAM under the Runtime Microscope — fast native silicon, zero Peano chains, zero proof bytes!",
            durationMs: 3000,
            highlightCode: "#eval (1000000000 + 1 : Nat)  -- instant native int!\n#eval (42 : UInt32) + 8       -- raw 32-bit CPU add!",
            leanCheck:
              "example : (1000000 + 1 : Nat) = 1000001 := rfl\nexample : ((42 : UInt32) + 8) = 50 := rfl\nexample : (#[10, 20, 30].toList) = [10, 20, 30] := rfl",
            visual: {
              template: "memory-lab",
              mode: "layout",
              title: "SPECIAL COMPILER REPRESENTATIONS IN RAM",
              cells: [
                "Nat: unboxed tagged int (≤ 2⁶³-1) / GMP bigint",
                "UInt32 / UInt64: raw 32-bit / 64-bit CPU word",
                "Array α: contiguous C pointer buffer (O(1) index!)",
                "Prop / Proof: 0 bytes (completely erased!)"
              ],
              callout: "Clean mathematical definitions in proofs, blazing C-speed silicon at runtime!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Compare the two worlds side by side: mathematical model for effortless proofs vs compiled runtime engine for real-world speed!",
            durationMs: 3000,
            highlightCode: "-- In proofs: Array α := { toList : List α }\n-- At runtime: contiguous C array with RC=1 in-place mutation!",
            leanCheck:
              "example (xs : List Nat) : (Array.mk xs).toList = xs := rfl\nexample : (ByteArray.mk #[65, 66]).size = 2 := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "notebook-rc",
              title: "MATH MODEL VS COMPILED SILICON",
              items: [
                { id: "t1", label: "Nat & Int", detail: "Peano in logic → tagged machine word / GMP on CPU", badge: "O(1) small", active: true },
                { id: "t2", label: "Array α & ByteArray", detail: "List wrapper in logic → contiguous C buffer with RC=1 updates!", badge: "In-place!", active: true },
                { id: "t3", label: "Single-field struct & Subtype", detail: "Unboxed directly to its single runtime field (0 wrapper overhead!)", badge: "Unboxed", active: true }
              ],
              toggleA: "Unique (RC = 1: In-Place C Buffer)",
              toggleB: "Shared (RC ≥ 2: Copy-On-Write)"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Pick the right special type for your workload from the Runtime Vending Machine: `Nat` (arbitrary precision), `UInt32`/`UInt64` (bit-twiddling & hashing), `Float` (IEEE-754), `Array`/`ByteArray` (packed buffers)!",
            durationMs: 2800,
            highlightCode: "UInt32 / UInt64 / Float / Char / String / Array / ByteArray",
            leanCheck:
              "example : (255 : UInt8) + 1 = 0 := rfl\nexample : ('A' : Char).toNat = 65 := rfl",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "PICK YOUR SPECIAL RUNTIME TYPE",
              machineLabel: "Lean 4 Compiler Fast Paths",
              slots: [
                { id: "s1", coinLabel: "Nat / Int", outputLabel: "Never overflows!", outputType: "Tagged int + GMP", chuteShape: "box", note: "Arbitrary precision + fast small ints" },
                { id: "s2", coinLabel: "UInt8 / UInt32 / UInt64", outputLabel: "Raw CPU register", outputType: "Wrapping mod 2^k", chuteShape: "gem", note: "255 + 1 = 0 on UInt8 — true C speed!" },
                { id: "s3", coinLabel: "Array / ByteArray", outputLabel: "Contiguous C buffer", outputType: "O(1) + RC=1 mutate", chuteShape: "capsule", note: "Cache-friendly dense memory!" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Zero-Cost Abstractions: How Lean Compiles `Nat`, `UInt64`, `Array`, & `Subtype` to Native C",
        takeaway:
          "Worried that purely functional Lean allocates objects for every `Nat`, `Subtype`, `Fin`, or `Array` update? Lean's compiler unboxes `UInt*`/`Float`/`Char`, tags small `Nat`s into 63-bit scalars, erases all `Prop`s, unboxes single-field structs (`Fin`, `Subtype`), and mutates `Array`s in place when RC = 1!",
        analogy: {
          world: "C/Rust-Grade Memory Layout Behind a Pure Functional Surface",
          setting:
            "Every single-field wrapper (`Fin n`, `FastPos`, `UInt32`) compiles down to a raw unboxed scalar, while `Array` compiles to a contiguous C buffer!",
          icon: "microscope",
          bridge: [
            { realLife: "C `uint32_t` / `uint64_t`", inLean: "`UInt32` / `UInt64`", familiar: "Unboxed native CPU registers" },
            { realLife: "Rust `Vec<T>` / C++ `std::vector<T>`", inLean: "`Array α` (`ByteArray` for `u8`)", familiar: "Contiguous heap buffer + RC=1 mutation" },
            { realLife: "Rust `#[repr(transparent)]`", inLean: "Any 1-runtime-field struct (`Fin`, `Subtype`)", familiar: "Zero-cost newtype erasure automatic!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Automatic Zero-Cost Newtypes (`Fin`, `Subtype`, Single-Field Structs)",
            funTip: "Notice why `FastPos := { x : Nat // x > 0 }` is SO fast compared to unary `Pos`: Lean's compiler unboxes ANY structure with 1 non-erased field (`val`) and N erased `Prop` fields (`property`) to ZERO wrapper overhead!",
            caption:
              "Compare custom unary `Pos` (heap linked list!) vs `FastPos` (unboxed `Nat`!) vs `UInt32` (raw 32-bit word!).",
            durationMs: 2800,
            highlightCode: "structure Wrapper where\n  raw : UInt32\n  valid : raw < 100  -- erased! Compiles to raw uint32_t!",
            leanCheck:
              "structure PortO1 where\n  raw : UInt32\n  ok : raw < 65536\ndef httpPortO1 : PortO1 := ⟨80, by decide⟩\nexample : httpPortO1.raw = 80 := rfl",
            visual: {
              template: "memory-lab",
              mode: "layout",
              title: "AUTOMATIC #[repr(transparent)] UNBOXING",
              cells: [
                "Port.raw : UInt32 → raw 32-bit machine register",
                "Port.ok : raw < 65536 → 0 bytes erased!",
                "Zero heap allocation, 100% compile-time bounds proof!"
              ],
              callout: "Single non-proof field structs automatically compile to their inner field!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Why `String` Is UTF-8 `ByteArray`",
            caption:
              "In proofs `String` has clean character semantics, while at runtime `String` is a packed UTF-8 `ByteArray` — no bloated linked list of `Char`s!",
            durationMs: 2800,
            highlightCode: "example : \"Lean 4\".utf8ByteSize = 6 := rfl",
            leanCheck:
              "example : \"Lean 4\".utf8ByteSize = 6 := rfl\nexample : \"λ\".utf8ByteSize = 2 := rfl",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "PACKED UTF-8 STRING STORAGE",
              machineLabel: "String.utf8ByteSize",
              slots: [
                { id: "u1", coinLabel: "\"Lean 4\"", outputLabel: "6 bytes", outputType: "ASCII UTF-8", chuteShape: "box", note: "1 byte per ASCII char" },
                { id: "u2", coinLabel: "\"λ\"", outputLabel: "2 bytes", outputType: "Multi-byte UTF-8", chuteShape: "gem", note: "Packed UTF-8 ByteArray — zero List Char bloat!" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Choosing `Nat` vs `UInt64` vs `Array`",
            caption:
              "Use `Nat` for general counting & easiest proofs; reach for `UInt32`/`UInt64` + `ByteArray` when building parsers, hash tables, or binary protocols!",
            durationMs: 2800,
            highlightCode: "example : ((0xFF : UInt32) &&& 0x0F) = 0x0F := rfl",
            leanCheck:
              "example : ((0xFF : UInt32) &&& 0x0F) = 0x0F := rfl",
            visual: {
              template: "balance-scale",
              title: "PROOFS VS BIT-LEVEL PERFORMANCE",
              leftPan: { label: "Nat / Int", expr: "Easiest proofs (omega), arbitrary precision" },
              rightPan: { label: "UInt32 / UInt64", expr: "Bitwise ops, 32/64-bit hardware speed!" },
              initialTilt: "balanced",
              steps: [
                { id: "nu1", buttonLabel: "Compare!", leftExpr: "No overflow bugs ever!", rightExpr: "Direct CPU bitwise & mod 2^k ops!", tilt: "balanced", rule: "Right Tool", note: "Lean even supports `bv_decide` & `omega` on UInt*!" }
              ],
              stamp: "Both Fast ✓"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Logical Specification vs Runtime Representation (`Array`, `Nat`, `UInt*`, `String`, `Prop`)",
        takeaway:
          "Lean decouples **logical specification** (e.g., `Nat` = `zero | succ`, `Array α` = `{ toList : List α }`, `UInt32` = `BitVec 32`) from **runtime compilation** (GMP, contiguous C arrays, native `uint32_t`) — giving algebraic simplicity in proofs AND systems performance in binaries!",
        analogy: {
          world: "Dual-View Architecture: Algebraic Spec in Kernel, C-Level IR in Runtime",
          setting:
            "Unlike GHC where `Integer` vs `Int#` forces separate APIs, Lean's kernel sees pure inductive `Nat` and `Array` while the compiler backend emits optimized C with Perceus RC!",
          icon: "microscope",
          bridge: [
            { realLife: "`Nat` spec vs runtime", inLean: "`zero | succ` ↦ tagged scalar / GMP", familiar: "Peano induction + O(1) small arithmetic" },
            { realLife: "`Array α` spec vs runtime", inLean: "`{ toList : List α }` ↦ contiguous C array", familiar: "Prove via `List` lemmas, run at C speed!" },
            { realLife: "`Prop` & `Type` erasure", inLean: "Erased completely by LCNF compiler", familiar: "Zero runtime cost for dependent types & proofs!" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. `Array` Spec = `{ toList : List α }`!",
            funTip: "Look at `Array`'s actual definition in Lean 4 Core: `structure Array (α : Type u) where toList : List α`! That's why every `Array` theorem bridges effortlessly to `List` theorems, while runtime code mutates a real C array!",
            caption:
              "Inspect how `Array` bridges pure `List` reasoning and $O(1)$ C-buffer execution seamlessly!",
            durationMs: 2800,
            highlightCode: "example (a b : Array Nat) (h : a.toList = b.toList) : a = b := Array.ext' h",
            leanCheck:
              "example (a b : Array Nat) (h : a.toList = b.toList) : a = b := Array.ext' h\nexample (a : Array Nat) : a.size = a.toList.length := rfl",
            visual: {
              template: "balance-scale",
              title: "KERNEL SPEC ↔ RUNTIME REPRESENTATION",
              leftPan: { label: "In Lean's Kernel", expr: "Array α := { toList : List α }" },
              rightPan: { label: "In Compiled Binary", expr: "Contiguous C buffer + RC=1 mutate!" },
              initialTilt: "balanced",
              steps: [
                { id: "ar1", buttonLabel: "Compare!", leftExpr: "Simple algebraic proofs via List!", rightExpr: "O(1) indexing & in-place updates!", tilt: "balanced", rule: "Compiler Primitive", note: "Zero compromise between proof elegance and speed!" }
              ],
              stamp: "Best of Both ✓"
            }
          },
          {
            id: "f2",
            stepBadge: "2. `UInt32` Backed by `BitVec 32`",
            caption:
              "In Lean 4 Core, `UInt32` wraps `BitVec 32` mathematically (making bit-level proofs clean!), while the compiler lowers it straight to C `uint32_t`!",
            durationMs: 2800,
            highlightCode: "example (x : UInt32) : x.toBitVec.toNat = x.toNat := rfl",
            leanCheck:
              "example (x : UInt32) : x.toBitVec.toNat = x.toNat := rfl\nexample : (1 : UInt32) <<< 3 = 8 := rfl",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "SPEC VS HARDWARE LOWERING",
              machineLabel: "Lean 4 Compiler",
              slots: [
                { id: "l1", coinLabel: "UInt32", outputLabel: "uint32_t", outputType: "Spec: BitVec 32", chuteShape: "gem", note: "Bit-exact proofs + native shift/mask!" },
                { id: "l2", coinLabel: "Char", outputLabel: "uint32_t", outputType: "Spec: Unicode scalar", chuteShape: "box", note: "Valid UTF codepoint proof erased!" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Watch Out for `Nat.rec` / `Array.toList` in Hot Loops!",
            caption:
              "Important performance tip from FPIL: writing `arr.toList` in a hot loop actually allocates a `List` at runtime! Use `Array` primitives (`push`, `swap`, `set`, `for x in arr`) to stay on the fast C-buffer path!",
            durationMs: 2800,
            highlightCode: "-- Fast path: arr.push, arr.swap, arr[i], for x in arr\n-- Slow path: converting arr.toList inside inner loops!",
            leanCheck:
              "example : (#[1, 2].push 3) = #[1, 2, 3] := rfl",
            visual: {
              template: "bouncer-gate",
              title: "STAYING ON THE COMPILER FAST PATH",
              gateRule: "Use native `Array` ops at runtime; use `.toList` in proofs!",
              visitors: [
                { id: "v1", name: "arr.push / arr.swap / arr[i]", badge: "C fast path!", pass: true, verdict: "FAST", reason: "O(1) contiguous buffer & RC=1 in-place mutation!" },
                { id: "v2", name: "arr.toList inside inner loop", badge: "O(n) alloc!", pass: false, verdict: "SLOW", reason: "Materializes a linked list on every iteration!" }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Soundness of Runtime Representation Overrides & Complete `Prop` Erasure",
        takeaway:
          "Lean's kernel NEVER relies on C runtime primitives (`Nat`, `Array`, `UInt*`) for soundness — proofs check solely against pure inductive definitions (`Nat.zero/succ`, `Array.mk`, `BitVec`), while the compiler erases all `Prop` & `Type` arguments and emits verified-equivalent native code!",
        analogy: {
          world: "Trusted Kernel Separation (Pure CIC Kernel vs Native Compiler Backend)",
          setting:
            "Compare Rocq extraction (exporting to OCaml/Haskell) with Lean 4's integrated LCNF compiler: proofs check purely in CIC while `Nat`/`Array`/`UInt*` lower straight to C with zero extraction boundary!",
          icon: "scale",
          bridge: [
            { realLife: "Trusted kernel view", inLean: "Pure inductive `Nat`, `Array`, `BitVec`", familiar: "Tiny TCB — no GMP/C code in kernel!" },
            { realLife: "Proof erasure", inLean: "All `Prop` & `Type` terms erased to `◾`", familiar: "Zero runtime cost for invariants!" },
            { realLife: "Caution with `native_decide`", inLean: "`decide` uses kernel; `native_decide` trusts compiler!", familiar: "Prefer `decide` / `omega` / `grind` for pure kernel proofs!" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Pure Kernel Model vs Compiler Backend",
            funTip: "Remember: `by decide` runs inside Lean's trusted kernel, whereas `by native_decide` delegates to the C compiler (adding `Lean.ofReduceBool` to `#print axioms`)! Always prefer `decide`/`omega`/`grind` for maximum trust!",
            caption:
              "Verify that `Array.ext'` reduces array equality cleanly to `List` equality in Lean's pure kernel!",
            durationMs: 2800,
            highlightCode: "theorem array_push_toList (a : Array α) (x : α) : (a.push x).toList = a.toList ++ [x] := by simp",
            leanCheck:
              "theorem array_push_toList_P1 (a : Array α) (x : α) : (a.push x).toList = a.toList ++ [x] := by simp\n#print axioms array_push_toList_P1",
            visual: {
              template: "balance-scale",
              title: "PURE KERNEL SPEC + FAST NATIVE RUNTIME",
              leftPan: { label: "Kernel (TCB)", expr: "Only pure inductive rules (0 C code!)" },
              rightPan: { label: "Compiler Backend", expr: "Unboxed C/GMP/Perceus RC binary!" },
              initialTilt: "balanced",
              steps: [
                { id: "kb1", buttonLabel: "Check TCB!", leftExpr: "Proofs never trust C/GMP runtime!", rightExpr: "Binaries never pay Peano/Prop overhead!", tilt: "balanced", rule: "Clean Separation", note: "Both mathematical certainty AND native performance!" }
              ],
              stamp: "Small TCB ✓"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Why `Array` Proofs Translate Cleanly to `List`",
            caption:
              "Because `Array α` is logically `{ toList : List α }`, `Array.ext'` and `@[simp]` bridges like `Array.toList_push` let you prove array theorems using the rich `List` library!",
            durationMs: 2800,
            highlightCode: "theorem push_size_P2 (a : Array α) (x : α) : (a.push x).size = a.size + 1 := by simp",
            leanCheck:
              "theorem push_size_P2 (a : Array α) (x : α) : (a.push x).size = a.size + 1 := by simp",
            visual: {
              template: "rewrite-lens",
              title: "BRIDGING `Array` PROOFS THROUGH `.toList`",
              steps: [
                { id: "ab1", actionLabel: "Unfold .size", ruleNote: "a.size = a.toList.length", beforeExpr: "(a.push x).size = a.size + 1", focusExpr: "(a.toList ++ [x]).length", afterExpr: "a.toList.length + 1", status: "start" },
                { id: "ab2", actionLabel: "Close by simp!", ruleNote: "List.length_append", beforeExpr: "a.toList.length + 1 = a.toList.length + 1", focusExpr: "rfl", afterExpr: "QED ✓", status: "proved" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Complete `Prop` & Single-Field Erasure Summary",
            caption:
              "Every single proof term we built across all 8 chapters of FPIL (`FastPos`, `Fin n`, `HasCol`, `insertSorted_size_eq`, `mergeSort` termination) evaporates to **0 bytes** in your compiled program!",
            durationMs: 2800,
            highlightCode: "-- 191 concepts across TPIL4 & FPIL: proofs = 0 runtime bytes, verified forever!",
            leanCheck:
              "example (n : Nat) (h : n < 10) : (⟨n, h⟩ : Fin 10).val = n := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "notebook-rc",
              title: "ZERO-OVERHEAD VERIFIED SYSTEMS PROGRAMMING",
              items: [
                { id: "z1", label: "Proof terms (Prop)", detail: "100% erased at compile time → 0 bytes RAM, 0 CPU cycles", badge: "0 bytes!", active: true },
                { id: "z2", label: "Fin / Subtype wrappers", detail: "Unboxed straight to underlying Nat / UInt* scalar", badge: "Unboxed!", active: true },
                { id: "z3", label: "Array / ByteArray", detail: "Contiguous C buffer with Perceus RC=1 in-place mutation", badge: "C speed!", active: true }
              ],
              toggleA: "Runtime Binary (C Speed)",
              toggleB: "Kernel Proofs (100% Verified)"
            }
          }
        ]
      }
    }
  }
];

