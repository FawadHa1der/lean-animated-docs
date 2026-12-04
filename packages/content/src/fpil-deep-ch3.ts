import type { ParagraphExplanation } from "@lad/core";

/**
 * Deep & wide real-life analogy animations for FPIL Interlude 1 & Ch. 3 (12 concepts, #16–#27).
 * Covers Propositions/Connectives/Tactics, Type Classes, OfNat, outParam, default_instance,
 * GetElem, BEq vs Eq, Hashable/deriving, Functor, CoeSort, and example.
 */
export const FPIL_DEEP_CH3: ParagraphExplanation[] = [
  /* =========================================================================
   * #16 — Interlude 1: Logical Connectives as Proof-Key Datatypes
   * ========================================================================= */
  {
    id: "fpil-interlude1-connectives",
    conceptTag: "Connectives as Datatypes",
    summary:
      "Logic connectives aren't mysterious math symbols — they are ordinary Lean datatypes! `A ∧ B` is a two-key vault (`And.intro`), `A ∨ B` is a choice of two doors (`Or.inl` / `Or.inr`), and `A → B` is a keysmith function!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Interlude___-Propositions___-Proofs___-and-Indexing/",
      sectionId: "connectives",
      quoteExact:
        "In particular, most of these connectives are defined like datatypes, and they have constructors.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Two-Key Vault (`∧`), Choice Doors (`∨`), & Keysmith (`→`)",
        takeaway:
          "Every logical connective is just a familiar proof-key box: `∧` packs BOTH keys together, `∨` picks the left OR right door, and `→` transforms one key into another!",
        analogy: {
          world: "Locksmith's Proof-Key Workshop",
          setting:
            "Need to unlock `A ∧ B`? Bring BOTH keys! Need `A ∨ B`? Walk through EITHER door! Need `A → B`? Build a machine that turns any `A`-key into a `B`-key!",
          icon: "lock",
          bridge: [
            { realLife: "Two-key vault (BOTH)", inLean: "`A ∧ B` (`⟨hA, hB⟩`)" },
            { realLife: "Either door opens!", inLean: "`A ∨ B` (`.inl hA` / `.inr hB`)" },
            { realLife: "Keysmith converter", inLean: "`A → B` (`fun hA => ...`)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click BOTH keys on the vault to unlock `1 + 1 = 2 ∧ \"hi\".length = 2`! Building an `And` proof is literally packing a pair `⟨proof1, proof2⟩`.",
            durationMs: 2800,
            highlightCode: "theorem both : 1 + 1 = 2 ∧ \"hi\".length = 2 :=\n  And.intro rfl rfl",
            leanCheck: "example : 1 + 1 = 2 ∧ \"hi\".length = 2 := And.intro rfl rfl",
            funTip:
              "Notice `And.intro hA hB` has the exact same angle-bracket shortcut `⟨hA, hB⟩` as regular structs and pairs!",
            visual: {
              template: "lock-and-key",
              mode: "and-vault",
              lockTitle: "TWO-KEY VAULT (∧)",
              lockExpr: "1 + 1 = 2 ∧ \"hi\".length = 2",
              keys: [
                { id: "k1", label: "rfl (left)", fitsLabel: "1 + 1 = 2", inserted: true, role: "proof" },
                { id: "k2", label: "rfl (right)", fitsLabel: "\"hi\".length = 2", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "And.intro ✓"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Toggle the Choice Doors for `∨`! Only ONE door needs to open: pick `.inl` for the left claim OR `.inr` for the right claim!",
            durationMs: 3000,
            highlightCode: "example : 2 + 2 = 5 ∨ 2 + 2 = 4 := Or.inr rfl",
            leanCheck: "example : 2 + 2 = 5 ∨ 2 + 2 = 4 := Or.inr rfl",
            visual: {
              template: "lock-and-key",
              mode: "or-door",
              lockTitle: "CHOICE DOORS (∨)",
              lockExpr: "2 + 2 = 5 ∨ 2 + 2 = 4",
              keys: [
                { id: "l", label: "Or.inl (stuck)", fitsLabel: "2 + 2 = 5", inserted: false, role: "prop" },
                { id: "r", label: "Or.inr rfl ✓", fitsLabel: "2 + 2 = 4", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "Right Door Open!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "And `A → B` (implication) is just a regular function! Hand it a proof of `A` and it forges a proof of `B`!",
            durationMs: 2800,
            highlightCode: "example (p q : Prop) : p ∧ q → q ∧ p := fun ⟨hp, hq⟩ => ⟨hq, hp⟩",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := fun ⟨hp, hq⟩ => ⟨hq, hp⟩",
            visual: {
              template: "lock-and-key",
              mode: "forge",
              lockTitle: "KEYSMITH FORGE (→)",
              lockExpr: "p ∧ q → q ∧ p",
              keys: [{ id: "f1", label: "⟨hp, hq⟩", fitsLabel: "Input proof", inserted: true, role: "proof" }],
              unlocked: true,
              forgeOutput: "⟨hq, hp⟩ : q ∧ p",
              stampText: "Swapped ✓"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Logical Connectives Are Structs (`∧`), Tagged Unions (`∨`), & Lambdas (`→`)",
        takeaway:
          "`And` is literally a 2-field `structure`, `Or` is a 2-variant enum (`inl` | `inr`), `False` is an empty `never` enum, and `→` is a lambda — same data modeling you already know!",
        analogy: {
          world: "Proofs Built From Standard Data Types",
          setting:
            "Zero special logic engine syntax: `∧` is a tuple, `∨` is a discriminated union, `→` is a function, and `False` is TypeScript's `never`!",
          icon: "lock",
          bridge: [
            { realLife: "2-field record", inLean: "`And p q` (`structure`)", familiar: "Tuple `(p, q)`" },
            { realLife: "2-case tagged union", inLean: "`Or p q` (`inl` | `inr`)", familiar: "Rust `Result` / TS union" },
            { realLife: "Empty uninhabited type", inLean: "`False` (`0` constructors)", familiar: "TS `never` / Rust `!`" }
          ]
        },
        steps: [
          {
            id: "o1",
            funTip: "Because `And` is a `structure`, you can access its proofs with dot fields `h.left` / `h.right` (or `h.1` / `h.2`)!",
            stepBadge: "1. OOP Mapping",
            caption:
              "Map familiar OOP data types directly onto Lean's logical connectives!",
            durationMs: 2800,
            highlightCode: "example (h : p ∧ q) : q := h.right",
            leanCheck: "example (p q : Prop) (h : p ∧ q) : q := h.right",
            visual: {
              template: "curry-howard",
              leftTitle: "Data Types",
              rightTitle: "Logic Connectives",
              rows: [
                { leftCode: "Prod α β", leftLabel: "Pair struct", rightCode: "And p q (∧)", rightLabel: "Both proofs", active: true },
                { leftCode: "Sum α β", leftLabel: "Tagged union", rightCode: "Or p q (∨)", rightLabel: "Either proof" },
                { leftCode: "Empty", leftLabel: "TS `never`", rightCode: "False", rightLabel: "Impossible" }
              ],
              bridgeLabel: "Same constructors & match!",
              unified: true
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Try the choice doors on `Or` — pattern matching on `h : p ∨ q` forces you to handle BOTH `.inl` and `.inr` exhaustively!",
            durationMs: 3000,
            highlightCode: "example (h : p ∨ q) : q ∨ p := match h with | .inl hp => .inr hp | .inr hq => .inl hq",
            leanCheck: "example (p q : Prop) (h : p ∨ q) : q ∨ p := match h with | .inl hp => .inr hp | .inr hq => .inl hq",
            visual: {
              template: "lock-and-key",
              mode: "or-door",
              lockTitle: "EXHAUSTIVE OR-UNION",
              lockExpr: "p ∨ q → q ∨ p",
              keys: [
                { id: "ol", label: ".inl hp ↦ .inr hp", fitsLabel: "Left branch", inserted: true, role: "proof" },
                { id: "or", label: ".inr hq ↦ .inl hq", fitsLabel: "Right branch", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "Exhaustive ✓"
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Even `Not p` (`¬p`) is just a function `p → False` (a function returning `never` proves `p` can never happen)!",
            durationMs: 2800,
            highlightCode: "example : ¬(1 = 2) := fun h => by cases h",
            leanCheck: "example : ¬(1 = 2) := fun h => by cases h",
            visual: {
              template: "bouncer-gate",
              title: "NEGATION AS `p → False`",
              gateRule: "Accepts any impossible proof and derives False",
              visitors: [
                { id: "ov1", name: "h : 1 = 2", badge: "Impossible!", pass: true, verdict: "REFUTED", reason: "`cases h` closes all 0 constructors → False!" },
                { id: "ov2", name: "h : 2 = 2", badge: "True!", pass: false, verdict: "NO REFUTE", reason: "2 = 2 holds, so `2 = 2 → False` is unprovable!" }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Propositions as Inductive ADTs in `Prop` (Curry-Howard)",
        takeaway:
          "Product (`∧`), coproduct (`∨`), initial object (`False`), terminal object (`True`), and exponential (`→`) in `Prop` mirror `Prod`, `Sum`, `Empty`, `Unit`, and `→` in `Type` identically!",
        analogy: {
          world: "Algebraic Proof Types (Prop-Level ADTs)",
          setting:
            "Every connective is an ordinary inductive/structure in `Prop`, constructed and pattern-matched just like Haskell/OCaml ADTs!",
          icon: "lock",
          bridge: [
            { realLife: "Product ADT", inLean: "`And` (`⟨a, b⟩`)", familiar: "Like `(a, b)` in `Prop`" },
            { realLife: "Coproduct ADT", inLean: "`Or` (`.inl` / `.inr`)", familiar: "Like `Either` in `Prop`" },
            { realLife: "Initial & Terminal", inLean: "`False` & `True`", familiar: "`Void` & `()` in `Prop`" }
          ]
        },
        steps: [
          {
            id: "f1",
            funTip: "Remember: matching on `Or` can build a `Prop` proof, NOT a `Type` value, because `Prop` proofs are erased at runtime!",
            stepBadge: "1. Curry-Howard Mirror",
            caption:
              "Inspect the 1-to-1 correspondence between `Type` ADTs and `Prop` connectives.",
            durationMs: 2800,
            highlightCode: "example (p q r : Prop) : (p ∨ q → r) ↔ ((p → r) ∧ (q → r))",
            leanCheck: "example (p q r : Prop) : (p ∨ q → r) ↔ ((p → r) ∧ (q → r)) :=\n  ⟨fun h => ⟨fun hp => h (.inl hp), fun hq => h (.inr hq)⟩, fun ⟨f, g⟩ h => h.elim f g⟩",
            visual: {
              template: "curry-howard",
              leftTitle: "Type (Computation)",
              rightTitle: "Prop (Proof)",
              rows: [
                { leftCode: "α × β", leftLabel: "Product", rightCode: "p ∧ q", rightLabel: "Conjunction", active: true },
                { leftCode: "α ⊕ β", leftLabel: "Coproduct", rightCode: "p ∨ q", rightLabel: "Disjunction" },
                { leftCode: "α → β", leftLabel: "Function", rightCode: "p → q", rightLabel: "Implication" }
              ],
              bridgeLabel: "Identical categorical universal properties!",
              unified: true
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Test the `and-vault` proving `True ∧ (3 = 3)` using terminal `True.intro` (`trivial`) and `rfl`!",
            durationMs: 3000,
            highlightCode: "example : True ∧ (3 = 3) := ⟨True.intro, rfl⟩",
            leanCheck: "example : True ∧ (3 = 3) := ⟨True.intro, rfl⟩",
            visual: {
              template: "lock-and-key",
              mode: "and-vault",
              lockTitle: "TERMINAL + REFLEXIVE PRODUCT",
              lockExpr: "True ∧ (3 = 3)",
              keys: [
                { id: "fk1", label: "True.intro", fitsLabel: "True", inserted: true, role: "proof" },
                { id: "fk2", label: "rfl", fitsLabel: "3 = 3", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "⟨trivial, rfl⟩ ✓"
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Notice `Or.elim` is literally `Either.either` in `Prop`!",
            durationMs: 2800,
            highlightCode: "example (h : p ∨ p) : p := h.elim id id",
            leanCheck: "example (p : Prop) (h : p ∨ p) : p := h.elim id id",
            visual: {
              template: "balance-scale",
              title: "COPRODUCT ELIMINATOR",
              leftPan: { label: "Sum.elim", expr: "α ⊕ α → α" },
              rightPan: { label: "Or.elim", expr: "p ∨ p → p" },
              initialTilt: "balanced",
              steps: [
                { id: "f3s", buttonLabel: "Compare", leftExpr: "Sum.elim id id", rightExpr: "Or.elim id id", tilt: "balanced", rule: "Same combinator!", note: "Exact same algebra in Type and Prop!" }
              ],
              stamp: "Isomorphic ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Inductive Encoding of Natural Deduction Connectives in CIC",
        takeaway:
          "Rather than hardcoding logical axioms, CIC defines `True`, `False`, `And`, `Or`, and `Exists` as standard inductive types in `Prop`, with introduction rules as constructors and elimination rules as recursors!",
        analogy: {
          world: "Minimal Inductive Logic Kernel",
          setting:
            "Every connective's natural-deduction intro/elim rule drops straight out of Lean's single inductive-type mechanism!",
          icon: "lock",
          bridge: [
            { realLife: "Intro rules", inLean: "Inductive constructors", familiar: "`And.intro`, `Or.inl`, `True.intro`" },
            { realLife: "Elim rules", inLean: "Auto recursors", familiar: "`False.elim`, `Or.elim`" },
            { realLife: "Proof irrelevance", inLean: "Definitional in `Prop`", familiar: "Distinct from Coq!" }
          ]
        },
        steps: [
          {
            id: "p1",
            funTip: "Unlike Coq (where `Prop` is NOT definitionally proof-irrelevant), in Lean any two proofs of `p ∧ q` are definitionally equal by `rfl`!",
            stepBadge: "1. Intro & Elim Rules",
            caption:
              "Inspect how constructors (`And.intro`, `Or.inl`, `Or.inr`) match natural-deduction introduction rules 1-for-1!",
            durationMs: 2800,
            highlightCode: "example (p q : Prop) (h1 h2 : p ∧ q) : h1 = h2 := rfl",
            leanCheck: "example (p q : Prop) (h1 h2 : p ∧ q) : h1 = h2 := rfl",
            visual: {
              template: "balance-scale",
              title: "DEFINITIONAL PROOF IRRELEVANCE",
              leftPan: { label: "Proof 1", expr: "h1 : p ∧ q" },
              rightPan: { label: "Proof 2", expr: "h2 : p ∧ q" },
              initialTilt: "balanced",
              steps: [
                { id: "p1s", buttonLabel: "Check rfl", leftExpr: "h1", rightExpr: "h2", tilt: "balanced", rule: "Prop irrel", note: "Any two proofs of the same Prop are equal by rfl!" }
              ],
              stamp: "rfl ✓"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Test the `or-door` eliminator proving `p ∨ q → (p → r) → (q → r) → r`.",
            durationMs: 3000,
            highlightCode: "example (h : p ∨ q) (f : p → r) (g : q → r) : r := h.elim f g",
            leanCheck: "example (p q r : Prop) (h : p ∨ q) (f : p → r) (g : q → r) : r := h.elim f g",
            visual: {
              template: "lock-and-key",
              mode: "or-door",
              lockTitle: "NATURAL DEDUCTION ∨-ELIM",
              lockExpr: "p ∨ q → r",
              keys: [
                { id: "pk1", label: "f : p → r", fitsLabel: "Left case", inserted: true, role: "proof" },
                { id: "pk2", label: "g : q → r", fitsLabel: "Right case", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "Or.elim ✓"
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Notice `False.elim` eliminates into ANY `Sort u` (singleton elimination, since `False` has 0 constructors!), whereas `Or.elim` targets ONLY `Prop`!",
            durationMs: 2800,
            highlightCode: "example (h : False) : Nat := False.elim h",
            leanCheck: "example (h : False) : Nat := False.elim h",
            visual: {
              template: "bouncer-gate",
              title: "LARGE ELIMINATION INTO Type",
              gateRule: "Prop inductive can target Type iff ≤ 1 ctor & no data fields",
              visitors: [
                { id: "pv1", name: "False.elim → Nat", badge: "0 ctors", pass: true, verdict: "ALLOWED", reason: "0 constructors leaks 0 bits — safe in Type!" },
                { id: "pv2", name: "Or.elim → Nat", badge: "2 ctors!", pass: false, verdict: "FORBIDDEN", reason: "2 erased doors cannot pick a runtime Nat!" }
              ],
              activeVisitor: 0
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #17 — Interlude 1: Tactics as Proof-Building Robots (`by decide`, `by simp`)
   * ========================================================================= */
  {
    id: "fpil-interlude1-tactics-robots",
    conceptTag: "Tactics as Proof Robots",
    summary:
      "Writing raw proof terms by hand gets tedious fast! Switching into `by ...` summons tiny tactic robots (`decide`, `simp`, `omega`) that assemble a REAL kernel-verified proof term behind the curtain!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Interlude___-Propositions___-Proofs___-and-Indexing/",
      sectionId: "tactics",
      quoteExact:
        "Proofs are normally written using tactics, rather than by providing evidence directly.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Tiny Proof-Building Robots (`by decide`, `by simp`)",
        takeaway:
          "Tactics aren't shortcuts that skip verification! When you write `by decide` or `by simp`, a tiny robot builds the exact brick-by-brick proof term and hands it to Lean's strict referee to check!",
        analogy: {
          world: "Automated Proof-Assembly Robots",
          setting:
            "Instead of snapping 50 proof bricks together by hand, tell your `by` robot what to do (`simp`, `decide`, `omega`) — and Lean's strict referee still inspects every finished brick!",
          icon: "quest",
          bridge: [
            { realLife: "Summon the robots!", inLean: "`by ...` tactic mode" },
            { realLife: "Calculator robot", inLean: "`by decide` (finite facts)" },
            { realLife: "Tidy-up robot", inLean: "`by simp` (algebraic rules)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Step through the tactic quest! Watch `by decide` automatically assemble the proof of `\"hello\".length = 5 ∧ 2 + 3 = 5` in one word!",
            durationMs: 2800,
            highlightCode: "theorem checkIt : \"hello\".length = 5 ∧ 2 + 3 = 5 := by\n  decide",
            leanCheck: "example : \"hello\".length = 5 ∧ 2 + 3 = 5 := by decide",
            funTip:
              "Tactics can NEVER cheat! Even if a tactic had a bug, Lean's tiny kernel independently verifies the final proof term it produced!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "PROOF ROBOT AT WORK (by decide)",
              scenes: [
                { id: "q1", triggerLabel: "Goal Open", focusedExpr: "⊢ \"hello\".length = 5 ∧ 2 + 3 = 5", contextItems: [{ name: "Manual", value: "Needs And.intro + rfl + rfl", visible: true }], goalOrResult: "1 open goal", note: "Wait — let a robot handle it!" },
                { id: "q2", triggerLabel: "Run `decide`", focusedExpr: "Robot builds `of_decide_eq_true rfl`!", contextItems: [{ name: "Kernel", value: "Checked & stamped!", visible: true, highlight: true }], goalOrResult: "No goals! ✓", note: "One word builds a 100% verified kernel proof!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Pick the right robot on the dial! `decide` checks concrete facts (`3 < 5`), `simp` cleans expressions with variables (`n + 0 = n`), and `omega` solves linear math (`x < y → x + 1 ≤ y`)!",
            durationMs: 3000,
            highlightCode: "example (n : Nat) : n + 0 = n := by simp\nexample (x y : Nat) (h : x < y) : x + 1 ≤ y := by omega",
            leanCheck: "example (n : Nat) : n + 0 = n := by simp\nexample (x y : Nat) (h : x < y) : x + 1 ≤ y := by omega",
            visual: {
              template: "dependent-dial",
              title: "CHOOSE YOUR PROOF ROBOT",
              signature: ":= by <tactic>",
              inputParam: "Goal Kind",
              cases: [
                { id: "r1", inputValue: "Concrete (`2 + 3 = 5`)", resultingType: "`by decide`", sampleOutput: "Proved!", note: "Evaluates decidable truth directly!", role: "value", selected: true },
                { id: "r2", inputValue: "Identities (`n + 0 = n`)", resultingType: "`by simp`", sampleOutput: "Proved!", note: "Applies library simplification rules automatically!", role: "type" },
                { id: "r3", inputValue: "Inequalities (`x < y`)", resultingType: "`by omega`", sampleOutput: "Proved!", note: "Solves integer/Nat arithmetic inequalities automatically!", role: "proof" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Curious what brick-by-brick proof your robot built? `by simp?` even prints the exact lemma names it used!",
            durationMs: 2800,
            highlightCode: "example (xs : List Nat) : (xs ++ []).length = xs.length := by simp",
            leanCheck: "example (xs : List Nat) : (xs ++ []).length = xs.length := by simp",
            visual: {
              template: "rewrite-lens",
              title: "INSIDE THE simp ROBOT",
              steps: [
                { id: "s1", actionLabel: "Goal", ruleNote: "Before `simp`", beforeExpr: "(xs ++ []).length = xs.length", focusExpr: "xs ++ []", afterExpr: "Apply List.append_nil", status: "start" },
                { id: "s2", actionLabel: "Solved", ruleNote: "Reflexivity closes it!", beforeExpr: "xs.length = xs.length", focusExpr: "rfl", afterExpr: "No goals! ✓", status: "proved", selected: true }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Code-Generating Proof Macros Checked by an Independent Verifier",
        takeaway:
          "A `by ...` block is a compile-time metaprogram that synthesizes a proof term — and Lean's tiny trusted kernel independently type-checks the output, so tactic automation can never introduce unsoundness!",
        analogy: {
          world: "Untrusted Codegen + Trusted Verifier Architecture",
          setting:
            "Like generating boilerplate code with a macro and running a rock-solid static checker on the output: high productivity with zero trust penalty!",
          icon: "quest",
          bridge: [
            { realLife: "Tactic script", inLean: "`by simp; omega`", familiar: "Proof-generating DSL" },
            { realLife: "Generated artifact", inLean: "Explicit kernel term", familiar: "Compiled AST output" },
            { realLife: "Independent verifier", inLean: "Lean kernel type-checker", familiar: "Zero trust in tactics!" }
          ]
        },
        steps: [
          {
            id: "o1",
            funTip: "Put your cursor after any tactic line in QED64 to inspect the live remaining goals in the InfoView — like stepping through a debugger for proofs!",
            stepBadge: "1. Debugger View",
            caption:
              "Step through a 2-line tactic script like stepping in an IDE debugger — watch the goal shrink until `No goals`!",
            durationMs: 2800,
            highlightCode: "example (a b : Nat) (h : a = b) : a + 1 = b + 1 := by\n  rw [h]",
            leanCheck: "example (a b : Nat) (h : a = b) : a + 1 = b + 1 := by rw [h]",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "LIVE GOAL DEBUGGER",
              scenes: [
                { id: "o1a", triggerLabel: "Line 1 (`by`)", focusedExpr: "⊢ a + 1 = b + 1", contextItems: [{ name: "h", value: "a = b", visible: true }], goalOrResult: "1 goal open", note: "InfoView shows local variables + target." },
                { id: "o1b", triggerLabel: "Line 2 (`rw [h]`)", focusedExpr: "b + 1 = b + 1 (rfl!)", contextItems: [{ name: "Status", value: "Closed automatically!", visible: true, highlight: true }], goalOrResult: "Goals accomplished! ✓", note: "Kernel verifies the generated `Eq.subst` term!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Compare direct term proofs vs tactic scripts on the ledger — both produce identically verified kernel proofs!",
            durationMs: 3000,
            highlightCode: "example (p q : Prop) : p ∧ q → q ∧ p := by intro ⟨hp, hq⟩; exact ⟨hq, hp⟩",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := by intro ⟨hp, hq⟩; exact ⟨hq, hp⟩",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "TERM PROOF VS TACTIC SCRIPT",
              items: [
                { id: "ol1", label: "Direct Term", detail: "Short for tiny proofs (`⟨hq, hp⟩`), verbose for arithmetic!", badge: "Manual" },
                { id: "ol2", label: "Tactic Script (`by`)", detail: "Interactive goal-driven steps (`simp`, `omega`, `decide`)!", badge: "Automated", active: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "`by omega` discharges array bounds inequalities (`i < n → i + 1 ≤ n`) effortlessly!",
            durationMs: 2800,
            highlightCode: "example (i n : Nat) (h : i < n) : i + 1 ≤ n := by omega",
            leanCheck: "example (i n : Nat) (h : i < n) : i + 1 ≤ n := by omega",
            visual: {
              template: "rewrite-lens",
              title: "BOUNDS DISCHARGE WITH omega",
              steps: [
                { id: "or1", actionLabel: "Goal", ruleNote: "From `i < n`", beforeExpr: "⊢ i + 1 ≤ n", focusExpr: "i < n", afterExpr: "Invoke `omega`", status: "start" },
                { id: "or2", actionLabel: "omega", ruleNote: "Synthesizes Nat proof", beforeExpr: "⊢ i + 1 ≤ n", focusExpr: "Proved!", afterExpr: "Verified by kernel ✓", status: "proved", selected: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Metaprogramming Proof Terms in `TacticM` (LCF Architecture)",
        takeaway:
          "`by tac` runs a `TacticM` monadic program that solves metavariable goals by incrementally instantiating a genuine lambda-calculus proof term checked by Lean's LCF-style kernel!",
        analogy: {
          world: "LCF-Style Metaprogramming Pipeline",
          setting:
            "Every tactic is a pure Lean function transforming a list of open metavariable goals until zero remain, leaving a normal kernel expression.",
          icon: "quest",
          bridge: [
            { realLife: "Open proof hole", inLean: "Goal metavariable `?m`", familiar: "Hole in partial proof term" },
            { realLife: "Tactic combinator", inLean: "`tac1; tac2`, `<;>`", familiar: "Monadic `TacticM` actions" },
            { realLife: "Trusted kernel", inLean: "Re-checks final `Expr`", familiar: "LCF soundness guarantee" }
          ]
        },
        steps: [
          {
            id: "f1",
            funTip: "You can mix term mode and tactic mode freely: embed `by omega` right inside a data expression like `arr[i]'(by omega)`!",
            stepBadge: "1. Metavar Pipeline",
            caption:
              "Watch `by` refine a goal metavariable step-by-step until the full proof term is completely instantiated!",
            durationMs: 2800,
            highlightCode: "def third (xs : List α) (h : xs.length > 2) : α := xs[2]'(by omega)",
            leanCheck: "def thirdF1 (xs : List α) (h : xs.length > 2) : α := xs[2]'(by omega)\nexample : thirdF1 [10, 20, 30] (by decide) = 30 := rfl",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "EMBEDDING by INSIDE DATA TERMS",
              scenes: [
                { id: "f1a", triggerLabel: "xs[2]'?h", focusedExpr: "Goal: 2 < xs.length", contextItems: [{ name: "h", value: "xs.length > 2", visible: true }], goalOrResult: "Hole inside expression!", note: "Proof obligation sits inline!" },
                { id: "f1b", triggerLabel: "by omega", focusedExpr: "Instantiates ?h automatically!", contextItems: [{ name: "Result", value: "xs[2] = 30 ✓", visible: true, highlight: true }], goalOrResult: "Erased at runtime!", note: "Zero runtime overhead, 100% bounds-safe!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect `by decide`, `by simp`, and `by omega` in the vending machine — every one emits a standard kernel proof term!",
            durationMs: 3000,
            highlightCode: "example : [1, 2, 3].length = 3 := by decide",
            leanCheck: "example : [1, 2, 3].length = 3 := by decide",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "TACTICS EMIT KERNEL TERMS",
              machineLabel: "TacticM → Expr",
              slots: [
                { id: "fs1", coinLabel: "by decide", outputLabel: "of_decide_eq_true rfl", outputType: "Proof Expr", chuteShape: "gem", note: "Reflects computable Bool to Prop!" },
                { id: "fs2", coinLabel: "by simp", outputLabel: "Eq.trans ...", outputType: "Proof Expr", chuteShape: "ticket", note: "Stitches @[simp] rewrite lemmas!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Chain tactics across all subgoals with `<;>` (`constructor <;> decide`)!",
            durationMs: 2800,
            highlightCode: "example : 2 < 5 ∧ 4 < 9 := by constructor <;> decide",
            leanCheck: "example : 2 < 5 ∧ 4 < 9 := by constructor <;> decide",
            visual: {
              template: "rewrite-lens",
              title: "COMBINATOR <;> ACROSS SUBGOALS",
              steps: [
                { id: "fr1", actionLabel: "constructor", ruleNote: "Splits `∧` into 2 goals", beforeExpr: "2 < 5 ∧ 4 < 9", focusExpr: "2 subgoals", afterExpr: "2 < 5  &  4 < 9", status: "start" },
                { id: "fr2", actionLabel: "<;> decide", ruleNote: "Runs `decide` on BOTH", beforeExpr: "2 < 5  &  4 < 9", focusExpr: "Both solved!", afterExpr: "QED ✓", status: "proved", selected: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Term/Tactic Interleaving & Lean 4's `decide` / `simp` / `omega` Core",
        takeaway:
          "Compared to Coq's `Proof ... Qed` separation, Lean 4 interleaves terms and tactics seamlessly (`by ...` anywhere an expression is expected) with fast built-in `decide`, `simp`, `omega`, and `grind`!",
        analogy: {
          world: "Seamless Term/Tactic Unification",
          setting:
            "Drop `by ...` right inside match arms, array indices, or record fields — no `Program Definition` obligations required!",
          icon: "quest",
          bridge: [
            { realLife: "Inline proof term", inLean: "`arr[i]'(by omega)`", familiar: "No Coq `Program` needed!" },
            { realLife: "Inspect generated term", inLean: "`#print myThm`", familiar: "Coq `Show Proof`" },
            { realLife: "Built-in solvers", inLean: "`decide`, `simp`, `omega`", familiar: "Zero external imports!" }
          ]
        },
        steps: [
          {
            id: "p1",
            funTip: "Use `show_term by simp` whenever you want to inspect or replace a tactic call with the exact kernel term it synthesized!",
            stepBadge: "1. Term-Tactic Blend",
            caption:
              "Step through an interleaved term + tactic proof — `by` works inside ANY subterm!",
            durationMs: 2800,
            highlightCode: "example (n : Nat) : n + 1 > 0 ∧ n + 0 = n := ⟨by omega, by simp⟩",
            leanCheck: "example (n : Nat) : n + 1 > 0 ∧ n + 0 = n := ⟨by omega, by simp⟩",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "INLINE TACTICS INSIDE TERMS",
              scenes: [
                { id: "p1a", triggerLabel: "⟨by omega, by simp⟩", focusedExpr: "Term constructor with 2 tactic slots", contextItems: [{ name: "Slot 1", value: "by omega → n + 1 > 0", visible: true, highlight: true }, { name: "Slot 2", value: "by simp → n + 0 = n", visible: true }], goalOrResult: "Both slots checked!", note: "No verbose Proof/Qed boilerplate!" },
                { id: "p1b", triggerLabel: "Kernel Term", focusedExpr: "And.intro <omega_pf> <simp_pf>", contextItems: [{ name: "Checked", value: "Pure kernel term!", visible: true, highlight: true }], goalOrResult: "QED ✓", note: "Kernel sees plain And.intro!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Check how `by simp` vs `by decide` vs `by omega` handle different proof obligations on the dial.",
            durationMs: 3000,
            highlightCode: "example (a b : Nat) : a + b = b + a := by omega",
            leanCheck: "example (a b : Nat) : a + b = b + a := by omega",
            visual: {
              template: "dependent-dial",
              title: "CORE BUILT-IN SOLVERS (INIT)",
              signature: "Zero external imports",
              inputParam: "Solver",
              cases: [
                { id: "pd1", inputValue: "by decide", resultingType: "Kernel reduction", sampleOutput: "Closed decidable Props", note: "Uses Decidable instances + kernel reduction.", role: "value", selected: true },
                { id: "pd2", inputValue: "by simp", resultingType: "Confluent rewriter", sampleOutput: "@[simp] lemma set", note: "Simplifies goals & hypotheses (`simp_all`).", role: "type" },
                { id: "pd3", inputValue: "by omega", resultingType: "Presburger arithmetic", sampleOutput: "Linear Nat / Int", note: "Built directly into Lean 4 Core!", role: "proof" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Notice `by rfl` even triggers `Eq.refl` modulo kernel βδιζη conversion!",
            durationMs: 2800,
            highlightCode: "example : (fun x => x + 1) 4 = 5 := by rfl",
            leanCheck: "example : (fun x => x + 1) 4 = 5 := by rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "Conversion Closure",
              hypotheses: [],
              tactic: { name: "rfl", active: true },
              goals: [{ expr: "(fun x => x + 1) 4 = 5", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #18 — Ch. 3: Why Type Classes? (Universal Wall Outlet vs Hardwired Cords)
   * ========================================================================= */
  {
    id: "fpil-ch3-why-type-classes",
    conceptTag: "Why Type Classes?",
    summary:
      "Without type classes, you'd need `addNat`, `addInt`, `addPos`, `addFloat` — and copy-paste `sumList` four times! A type class (`class Plus α`) is a universal wall outlet so ONE generic function works on EVERY pluggable type!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Overloading-and-Type-Classes/",
      sectionId: "type-classes",
      quoteExact:
        "Lean implements overloading using a mechanism called type classes, pioneered in Haskell",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Universal Wall Outlet (`class Plus α`) vs Hardwired Cords",
        takeaway:
          "Instead of wiring a separate wall hole for every appliance (`addNat`, `addPos`, `addFloat`), a type class defines ONE universal outlet — plug in any type with an `instance` and your generic code runs immediately!",
        analogy: {
          world: "Universal Wall Outlet",
          setting:
            "Define ONE outlet shape (`class Plus α { plus : α → α → α }`). Any type that supplies a matching plug (`instance : Plus Pos`) automatically works with every appliance built for that outlet!",
          icon: "socket",
          bridge: [
            { realLife: "Outlet specification", inLean: "`class Plus (α : Type)`" },
            { realLife: "Plug for a specific type", inLean: "`instance : Plus Nat`" },
            { realLife: "Works with ANY plugged type!", inLean: "`def double [Plus α] (x : α) := plus x x`" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Snap different types into the `Plus α` wall outlet! Every type with a matching `instance` lights up; `String` (without a `Plus` plug) safely stays unpowered until you define one!",
            durationMs: 2800,
            highlightCode:
              "class Plus (α : Type) where plus : α → α → α\nlocal instance : Plus Nat where plus := Nat.add",
            leanCheck:
              "class PlusB1 (α : Type) where\n  plus : α → α → α\nlocal instance : PlusB1 Nat := ⟨Nat.add⟩\nlocal instance : PlusB1 Int := ⟨Int.add⟩\nexample : PlusB1.plus (2 : Nat) 3 = 5 ∧ PlusB1.plus (-2 : Int) 5 = 3 := ⟨rfl, rfl⟩",
            funTip:
              "This is how `+`, `*`, `==`, `toString`, and `xs[i]` ALL work in Lean — none of them are hardcoded compiler magic!",
            visual: {
              template: "adapter-socket",
              socketName: "Plus α Outlet",
              socketSignature: "plus : α → α → α",
              callExample: "Plus.plus a b",
              adapters: [
                { id: "a1", typeName: "Nat", behavior: "Nat.add", sampleResult: "2 + 3 = 5 ✓", available: true, selected: true },
                { id: "a2", typeName: "Int", behavior: "Int.add", sampleResult: "-2 + 5 = 3 ✓", available: true },
                { id: "a3", typeName: "Bool", behavior: "No Plus Bool plug!", sampleResult: "Caught statically!", available: false }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Write ONE generic `addTwice [Plus α]` function and drop `Nat` OR your custom `Pos` into the vending machine!",
            durationMs: 3000,
            highlightCode: "def addTwice [Plus α] (x : α) : α := Plus.plus x x",
            leanCheck:
              "class PlusB2 (α : Type) where\n  plus : α → α → α\nlocal instance : PlusB2 Nat := ⟨Nat.add⟩\nlocal instance : PlusB2 String := ⟨String.append⟩\ndef addTwiceB2 [PlusB2 α] (x : α) : α := PlusB2.plus x x\nexample : addTwiceB2 (4 : Nat) = 8 ∧ addTwiceB2 \"ha\" = \"haha\" := ⟨rfl, rfl⟩",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "ONE FUNCTION, MANY TYPES",
              machineLabel: "addTwice [Plus α]",
              slots: [
                { id: "s1", coinLabel: "4 : Nat", outputLabel: "8", outputType: "Nat", chuteShape: "box", note: "Uses Plus Nat → 4 + 4 = 8!" },
                { id: "s2", coinLabel: "\"ha\" : String", outputLabel: "\"haha\"", outputType: "String", chuteShape: "ticket", note: "Uses Plus String → \"ha\" ++ \"ha\"!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Add a brand-new `instance : Plus Pos` tomorrow and EVERY existing `[Plus α]` helper automatically supports `Pos` without editing old code!",
            durationMs: 2800,
            highlightCode: "inductive Pos | one | succ (n : Pos)\nlocal instance : Plus Pos where plus := Pos.plus",
            leanCheck:
              "inductive PosB3 | one | succ (n : PosB3)\ndef PosB3.plus : PosB3 → PosB3 → PosB3 | .one, k => .succ k | .succ n, k => .succ (n.plus k)\nlocal instance : Add PosB3 := ⟨PosB3.plus⟩\nexample : (PosB3.one + PosB3.one) = .succ .one := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "new", label: "New Type `Pos`", typeBadge: "+ instance", value: "Zero edits to old code!", role: "proof", highlight: true }
              ],
              callout: "Open extensibility: add new types OR new operations anytime!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Retroactive Interfaces (Like Rust Traits & Swift Protocols) With Static Dispatch",
        takeaway:
          "Unlike Java/C# interfaces (which must be declared inside the class body and incur vtables), Lean type classes can be implemented RETROACTIVELY for any existing type with zero runtime vtable cost!",
        analogy: {
          world: "Retroactive Static Traits",
          setting:
            "Implement `Plus` for a library type you didn't write — impossible with Java `implements`, effortless with Lean `instance : Plus TheirType`!",
          icon: "socket",
          bridge: [
            { realLife: "Interface definition", inLean: "`class Plus α`", familiar: "Rust `trait Plus`" },
            { realLife: "Retroactive impl", inLean: "`instance : Plus Nat`", familiar: "Swift `extension Int: Plus`" },
            { realLife: "Static monomorph/dict", inLean: "`[Plus α]`", familiar: "Zero vtable indirection!" }
          ]
        },
        steps: [
          {
            id: "o1",
            funTip: "Notice type classes also support return-type overloading (like `OfNat` and `Inhabited.default`) — impossible in Java/C++ method overloading!",
            stepBadge: "1. OOP Contrast",
            caption:
              "Compare Java's closed `implements` vs Lean's open, retroactive `class`/`instance`!",
            durationMs: 2800,
            highlightCode: "class Printable (α : Type) where render : α → String\nlocal instance : Printable Bool := ⟨fun b => if b then \"YES\" else \"NO\"⟩",
            leanCheck:
              "class PrintableO1 (α : Type) where\n  render : α → String\nlocal instance : PrintableO1 Bool := ⟨fun b => if b then \"YES\" else \"NO\"⟩\nexample : PrintableO1.render true = \"YES\" := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / C# Interfaces",
              toLang: "Lean Type Classes",
              fromCode: "class Nat implements IPlus { ... } // can't edit stdlib!",
              toCode: "local instance : Plus Nat := ⟨Nat.add⟩ // retroactive!",
              mappings: [
                { fromTerm: "Closed at class definition", toTerm: "Retroactive `instance`", note: "Attach to existing stdlib types anytime!", active: true },
                { fromTerm: "Only dispatches on `this`", toTerm: "Multi-param & return-type dispatch", note: "Powers `default : α` & `OfNat`!" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Plug different types into the `Printable` outlet — even `Nat` and `Bool` gain `.render` retroactively!",
            durationMs: 3000,
            highlightCode: "def showPair [Printable α] [Printable β] (p : α × β) : String := ...",
            leanCheck:
              "class PrintableO2 (α : Type) where\n  render : α → String\nlocal instance : PrintableO2 Bool := ⟨fun b => if b then \"T\" else \"F\"⟩\nlocal instance : PrintableO2 String := ⟨id⟩\ndef showPairO2 [PrintableO2 α] [PrintableO2 β] (p : α × β) := PrintableO2.render p.1 ++ \":\" ++ PrintableO2.render p.2\nexample : showPairO2 (true, \"ok\") = \"T:ok\" := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "Printable α",
              socketSignature: "render : α → String",
              callExample: "Printable.render x",
              adapters: [
                { id: "oa1", typeName: "Bool", behavior: "true ↦ \"T\"", sampleResult: "\"T\"", available: true, selected: true },
                { id: "oa2", typeName: "String", behavior: "id", sampleResult: "\"ok\"", available: true },
                { id: "oa3", typeName: "Unit", behavior: "Not yet wired", sampleResult: "Compile error!", available: false }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Overloading on RETURN type (`default : α`) works seamlessly without taking any `self` argument!",
            durationMs: 2800,
            highlightCode: "example : (default : Nat) = 0 ∧ (default : Bool) = false := ⟨rfl, rfl⟩",
            leanCheck: "example : (default : Nat) = 0 ∧ (default : Bool) = false := ⟨rfl, rfl⟩",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "RETURN-TYPE OVERLOADING",
              machineLabel: "(default : α)",
              slots: [
                { id: "os1", coinLabel: ": Nat", outputLabel: "0", outputType: "Inhabited Nat", chuteShape: "box", note: "Dispatches purely on expected return type!" },
                { id: "os2", coinLabel: ": Bool", outputLabel: "false", outputType: "Inhabited Bool", chuteShape: "capsule", note: "Impossible with OOP receiver-only dispatch!" }
              ],
              activeSlot: 0
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Haskell-Style Ad-Hoc Polymorphism — Implemented as First-Class Structures",
        takeaway:
          "Lean adopts Haskell's type classes for ad-hoc polymorphism, but unifies them with dependent `structure`s: every `class` IS a `structure` and every `instance` IS a value registered in Lean's synthesis table!",
        analogy: {
          world: "Unified Structure + Dictionary Synthesis",
          setting:
            "Haskell separates `data`/`class` into two worlds; Lean makes `class` literally `structure` + automatic `[C α]` search!",
          icon: "socket",
          bridge: [
            { realLife: "Ad-hoc polymorphism", inLean: "`class Add α`", familiar: "Haskell `class Num a`" },
            { realLife: "First-class dictionary", inLean: "`instance` is a value!", familiar: "Pass explicitly with `@`" },
            { realLife: "Open world", inLean: "`local` / `scoped` instances", familiar: "Zero orphan pain!" }
          ]
        },
        steps: [
          {
            id: "f1",
            funTip: "Because a `class` is just a `structure`, you can even include PROOFS (`LawfulBEq`, `LawfulMonad`) right alongside methods inside a type class!",
            stepBadge: "1. Class = Structure",
            caption:
              "Inspect how `class Plus α` generates a standard structure constructor `Plus.mk` and projection `Plus.plus`!",
            durationMs: 2800,
            highlightCode: "class Plus (α : Type) where plus : α → α → α\n#check @Plus.mk  -- (α → α → α) → Plus α",
            leanCheck:
              "class PlusF1 (α : Type) where\n  plus : α → α → α\n#check @PlusF1.mk\nexample : (PlusF1.mk Nat.add).plus 2 3 = 5 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "Plus α (Structure!)",
              socketSignature: "Plus.mk : (α → α → α) → Plus α",
              callExample: "Plus.plus a b",
              adapters: [
                { id: "fa1", typeName: "Plus.mk Nat.add", behavior: "Auto-synthesized via [Plus Nat]", sampleResult: "2 + 3 = 5", available: true, selected: true },
                { id: "fa2", typeName: "Plus.mk Nat.mul", behavior: "Manual first-class dict!", sampleResult: "2 * 3 = 6", available: true }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Test switching between synthesized and manually passed dictionaries in the vending machine!",
            durationMs: 3000,
            highlightCode: "def combine [Plus α] (x y : α) := Plus.plus x y",
            leanCheck:
              "class PlusF2 (α : Type) where\n  plus : α → α → α\nlocal instance : PlusF2 Nat := ⟨Nat.add⟩\ndef combineF2 [PlusF2 α] (x y : α) := PlusF2.plus x y\nexample : combineF2 3 4 = 7 ∧ @combineF2 Nat ⟨Nat.mul⟩ 3 4 = 12 := ⟨rfl, rfl⟩",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "SYNTHESIZED VS EXPLICIT DICT",
              machineLabel: "combine 3 4",
              slots: [
                { id: "fs1", coinLabel: "[Plus Nat] (auto)", outputLabel: "7", outputType: "3 + 4", chuteShape: "box", note: "Synthesized automatically!" },
                { id: "fs2", coinLabel: "@combine _ ⟨mul⟩", outputLabel: "12", outputType: "3 * 4", chuteShape: "gem", note: "First-class record override!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Lean's standard `+` syntax actually desugars to `HAdd.hAdd`, which automatically falls back to `Add.add` for homogeneous types!",
            durationMs: 2800,
            highlightCode: "example (a b : Nat) : a + b = HAdd.hAdd a b := rfl",
            leanCheck: "example (a b : Nat) : a + b = HAdd.hAdd a b := rfl",
            visual: {
              template: "balance-scale",
              title: "+ DESUGARS TO HAdd",
              leftPan: { label: "Operator", expr: "a + b" },
              rightPan: { label: "Class Method", expr: "HAdd.hAdd a b" },
              initialTilt: "balanced",
              steps: [
                { id: "f3s", buttonLabel: "Check rfl", leftExpr: "HAdd.hAdd a b", rightExpr: "HAdd.hAdd a b", tilt: "balanced", rule: "Notation", note: "Zero hardcoded compiler special cases!" }
              ],
              stamp: "rfl ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Type Classes for Proof-Carrying Algebraic Structures",
        takeaway:
          "Because `class` is a dependent `structure`, Lean's type classes serve BOTH programming overloading (`Add`, `ToString`, `Monad`) AND canonical proof synthesis (`Decidable`, `LawfulBEq`, `CommRing`)!",
        analogy: {
          world: "Unified Programming + Proof-Synthesis Engine",
          setting:
            "One single mechanism replaces Coq's split between Type Classes and Canonical Structures — resolving both operations and algebraic law proofs automatically!",
          icon: "socket",
          bridge: [
            { realLife: "Data + Laws bundled", inLean: "`class CommAdd α`", familiar: "Dependent structure" },
            { realLife: "Auto law lookup", inLean: "`[CommAdd α]`", familiar: "Tabled resolution" },
            { realLife: "Zero kernel extension", inLean: "Pure elaborator feature", familiar: "Explicit args in kernel" }
          ]
        },
        steps: [
          {
            id: "p1",
            funTip: "Every `[C α]` parameter compiles to an ordinary dependent argument in the kernel — type-class synthesis adds ZERO complexity to Lean's trusted kernel!",
            stepBadge: "1. Proof-Carrying Class",
            caption:
              "Bundle BOTH an operation AND its commutativity proof inside a single `class`, then synthesize both automatically!",
            durationMs: 2800,
            highlightCode: "class CommAdd (α : Type) where\n  add : α → α → α\n  comm : ∀ x y, add x y = add y x",
            leanCheck:
              "class CommAddP1 (α : Type) where\n  add : α → α → α\n  comm : ∀ x y, add x y = add y x\nlocal instance : CommAddP1 Nat := ⟨Nat.add, Nat.add_comm⟩\nexample [c : CommAddP1 α] (x y : α) : c.add x y = c.add y x := c.comm x y",
            visual: {
              template: "adapter-socket",
              socketName: "CommAdd α",
              socketSignature: "Operation + Proof synthesized together!",
              callExample: "CommAdd.comm x y",
              adapters: [
                { id: "pa1", typeName: "Nat (+)", behavior: "Nat.add + Nat.add_comm", sampleResult: "x + y = y + x ✓", available: true, selected: true },
                { id: "pa2", typeName: "String (++)", behavior: "Not commutative!", sampleResult: "Cannot prove!", available: false }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Verify why `String.append` cannot join `CommAdd`: `\"ab\" ≠ \"ba\"` blocks constructing the `comm` field!",
            durationMs: 3000,
            highlightCode: "example : \"a\" ++ \"b\" ≠ \"b\" ++ \"a\" := by decide",
            leanCheck: "example : \"a\" ++ \"b\" ≠ \"b\" ++ \"a\" := by decide",
            visual: {
              template: "bouncer-gate",
              title: "PROOF-CARRYING CLASS GATE",
              gateRule: "Instance must supply BOTH op AND proof of comm",
              visitors: [
                { id: "pv1", name: "Nat.add", badge: "Nat.add_comm", pass: true, verdict: "VERIFIED", reason: "Proof `∀ x y, x + y = y + x` checks out!" },
                { id: "pv2", name: "String.append", badge: "\"ab\" ≠ \"ba\"", pass: false, verdict: "REFUSED", reason: "Counterexample blocks building a CommAdd instance!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Generic lemmas over `[CommAdd α]` then apply automatically to every registered instance!",
            durationMs: 2800,
            highlightCode: "theorem swap [CommAdd α] (x y : α) : CommAdd.add x y = CommAdd.add y x := CommAdd.comm x y",
            leanCheck:
              "class CommAddP3 (α : Type) where\n  add : α → α → α\n  comm : ∀ x y, add x y = add y x\nlocal instance : CommAddP3 Nat := ⟨Nat.add, Nat.add_comm⟩\nexample (a b : Nat) : CommAddP3.add a b = CommAddP3.add b a := CommAddP3.comm a b",
            visual: {
              template: "proof-board",
              scopeLabel: "Generic Algebraic Lemma",
              hypotheses: [{ name: "inst", type: "[CommAdd α]", used: true }],
              tactic: { name: "exact CommAdd.comm x y", active: true },
              goals: [{ expr: "add x y = add y x", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #19 — Ch. 3: Value-Indexed `OfNat Pos (n + 1)` (Compile-Time Number Bouncer)
   * ========================================================================= */
  {
    id: "fpil-ch3-ofnat-literals",
    conceptTag: "Compile-Time Number Bouncer",
    summary:
      "Type classes aren't limited to types! `OfNat Pos (n + 1)` takes a VALUE (`n + 1`) as its second parameter — welcoming `1`, `2`, `42` past the velvet rope while bouncing `0` at COMPILE TIME!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Overloading-and-Type-Classes/Positive-Numbers/",
      sectionId: "literal-numbers",
      quoteExact:
        "OfNat demonstrates that the arguments to type classes do not need to be types.",
      fallbackIndex: 8
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Compile-Time Number Bouncer (`OfNat Pos (n + 1)`)",
        takeaway:
          "Writing `instance : OfNat Pos (n + 1)` creates a velvet-rope bouncer for positive numbers: `1`, `7`, and `42` match `n + 1` and walk right in, while `0` gets bounced BEFORE your program ever runs!",
        analogy: {
          world: "VIP Club Velvet-Rope Bouncer (`> 0` Only!)",
          setting:
            "The sign says `OfNat Pos (n + 1)` — 'Must be at least 1!' Every positive number (`1 = 0 + 1`, `42 = 41 + 1`) passes; `0` gets politely turned away at compile time!",
          icon: "scanner",
          bridge: [
            { realLife: "Club rule 'at least 1!'", inLean: "`OfNat Pos (n + 1)`" },
            { realLife: "`7` matches `6 + 1`!", inLean: "`(7 : Pos)` compiles cleanly!" },
            { realLife: "`0` fails `n + 1`!", inLean: "`(0 : Pos)` is a compile error!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Scan different numbers at the `Pos` velvet rope! Watch `1` and `42` breeze through while `0` gets bounced cleanly!",
            durationMs: 2800,
            highlightCode:
              "inductive Pos | one | succ (n : Pos)\nlocal instance : OfNat Pos (n + 1) where ofNat := ...",
            leanCheck:
              "inductive PosN1 | one | succ (n : PosN1)\ndef natPlusOneN1 : Nat → PosN1 | 0 => .one | k + 1 => .succ (natPlusOneN1 k)\nlocal instance (n : Nat) : OfNat PosN1 (n + 1) := ⟨natPlusOneN1 n⟩\nexample : (3 : PosN1) = .succ (.succ .one) := rfl\n#guard_msgs (drop error) in #check (0 : PosN1)",
            funTip:
              "No runtime `if x == 0 throw Error` needed! Lean's bouncer catches `(0 : Pos)` right in your editor!",
            visual: {
              template: "bouncer-gate",
              title: "OfNat Pos (n + 1) VELVET ROPE",
              gateRule: "Literal must match `n + 1` (≥ 1)",
              scannerLabel: "OfNat Check",
              visitors: [
                { id: "v1", name: "(1 : Pos)", badge: "0 + 1 ✓", pass: true, verdict: "ADMITTED", reason: "Matches `n + 1` with n = 0 → Pos.one!" },
                { id: "v2", name: "(42 : Pos)", badge: "41 + 1 ✓", pass: true, verdict: "ADMITTED", reason: "Matches `n + 1` with n = 41!" },
                { id: "v3", name: "(0 : Pos)", badge: "Zero!", pass: false, verdict: "BOUNCED", reason: "0 does NOT match `n + 1` — caught at compile time!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Try dropping numbers into the `Pos` shape sorter — only `1, 2, 3, ...` fit the `n + 1` slot!",
            durationMs: 3000,
            highlightCode: "def seven : Pos := 7  -- works!\n-- def zero : Pos := 0 -- compile error!",
            leanCheck:
              "structure PosN2 where\n  val : Nat\n  ok : 0 < val\nlocal instance (n : Nat) : OfNat PosN2 (n + 1) := ⟨⟨n + 1, Nat.succ_pos n⟩⟩\nexample : (7 : PosN2).val = 7 := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "OfNat Pos (n + 1) Slot",
              slotShape: "hex",
              slotType: "Positive literals only",
              slotHint: "Click a literal to test it!",
              role: "type",
              pegs: [
                { id: "p1", label: "7 : Pos", typeName: "6 + 1", fits: true, reaction: "Snaps right in → Pos 7!", selected: true },
                { id: "p2", label: "0 : Pos", typeName: "0 ≠ n + 1", fits: false, reaction: "BONK! Zero cannot be a Pos!" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "You can even enforce an UPPER bound (`OfNat Small n` for `n < 4`) by adding a `LTNat` / `OfNat` pattern — catching out-of-range constants before running!",
            durationMs: 2800,
            highlightCode: "inductive LT4 | zero | one | two | three\n-- Only 0, 1, 2, 3 compile!",
            leanCheck:
              "inductive LT4B3 | zero | one | two | three\nlocal instance : OfNat LT4B3 0 := ⟨.zero⟩\nlocal instance : OfNat LT4B3 1 := ⟨.one⟩\nexample : (1 : LT4B3) = .one := rfl\n#guard_msgs (drop error) in #check (5 : LT4B3)",
            visual: {
              template: "adapter-socket",
              socketName: "OfNat LT4 n",
              socketSignature: "Bounded literal instances",
              callExample: "(n : LT4)",
              adapters: [
                { id: "a1", typeName: "n = 1", behavior: "LT4.one", sampleResult: ".one ✓", available: true, selected: true },
                { id: "a2", typeName: "n = 5", behavior: "Out of range!", sampleResult: "Compile error!", available: false }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compile-Time Validated Domain Literals (Zero Runtime Validation!)",
        takeaway:
          "In Java/TS, `new PositiveInt(0)` only throws an `IllegalArgumentException` at runtime. Lean's value-indexed `OfNat Pos (n + 1)` rejects `0` in the compiler!",
        analogy: {
          world: "Static Literal Guardrails",
          setting:
            "Type classes parameterized by VALUES (`n : Nat`) let domain types validate constant literals at compile time with zero runtime checks!",
          icon: "scanner",
          bridge: [
            { realLife: "Runtime guard `if (n <= 0) throw`", inLean: "`OfNat Pos (n + 1)`", familiar: "Compile-time error instead!" },
            { realLife: "Natural literal syntax", inLean: "`let x : Pos := 7`", familiar: "No `Pos.of(7)` boilerplate" },
            { realLife: "Bounded enums", inLean: "`OfNat (Fin 4) k`", familiar: "Checked at compile time" }
          ]
        },
        steps: [
          {
            id: "o1",
            funTip: "Whenever you build a validated wrapper type (`Port`, `NonZero`, `Percent`), pair it with a constrained `OfNat` instance for ergonomic, crash-proof literals!",
            stepBadge: "1. OOP Contrast",
            caption:
              "Compare runtime `throw` validation vs Lean's compile-time `OfNat Pos (n + 1)` bouncer!",
            durationMs: 2800,
            highlightCode: "def port : Pos := 8080  -- valid at compile time!\n-- def bad : Pos := 0   -- rejected BEFORE running!",
            leanCheck:
              "structure PosO1 where\n  val : Nat\n  pos : 0 < val\nlocal instance (n : Nat) : OfNat PosO1 (n + 1) := ⟨⟨n + 1, Nat.succ_pos n⟩⟩\nexample : (8080 : PosO1).val = 8080 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "COMPILE-TIME DOMAIN LITERALS",
              gateRule: "OfNat Pos (n + 1) accepts n + 1 only",
              visitors: [
                { id: "ov1", name: "8080 : Pos", badge: "8079 + 1", pass: true, verdict: "COMPILED", reason: "Validated statically — zero runtime check!" },
                { id: "ov2", name: "0 : Pos", badge: "Invalid zero", pass: false, verdict: "REJECTED", reason: "Caught in IDE instead of crashing in production!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Check how `nat_lit` avoids infinite recursion when defining `OfNat` instances.",
            durationMs: 3000,
            highlightCode: "example : (nat_lit 5) = (5 : Nat) := rfl",
            leanCheck: "example : (nat_lit 5) = (5 : Nat) := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "OfNat Pos n",
              socketSignature: "Value parameter `n : Nat`",
              callExample: "(n : Pos)",
              adapters: [
                { id: "oa1", typeName: "n = 1", behavior: "Pos.mk 1", sampleResult: "1 ✓", available: true, selected: true },
                { id: "oa2", typeName: "n = 0", behavior: "No matching pattern", sampleResult: "No instance!", available: false }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Even `HAdd Pos Nat Pos` + `OfNat Pos (n + 1)` compose cleanly so `(3 : Pos) + 2` stays a valid `Pos`!",
            durationMs: 2800,
            highlightCode: "example : ((3 : Pos) + (2 : Nat)).val = 5 := rfl",
            leanCheck:
              "structure PosO3 where\n  val : Nat\n  pos : 0 < val\nlocal instance (n : Nat) : OfNat PosO3 (n + 1) := ⟨⟨n + 1, Nat.succ_pos n⟩⟩\nlocal instance : HAdd PosO3 Nat PosO3 := ⟨fun p k => ⟨p.val + k, by have := p.pos; omega⟩⟩\nexample : ((3 : PosO3) + (2 : Nat)).val = 5 := rfl",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "COMBINING OfNat + HAdd",
              machineLabel: "(3 : Pos) + 2",
              slots: [
                { id: "os1", coinLabel: "(3 : Pos) + 2", outputLabel: "5 : Pos", outputType: "0 < 5 proved!", chuteShape: "gem", note: "Both literal AND sum stay verified positive!" }
              ],
              activeSlot: 0
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Dependent Type Classes Indexed by Values (`OfNat α (n : Nat)`)",
        takeaway:
          "Unlike Haskell's type-only classes (`Num a` with partial `fromInteger`), Lean's type classes can index on VALUES (`n : Nat`), making total literal conversion for restricted numeric domains effortless!",
        analogy: {
          world: "Value-Indexed Type Classes",
          setting:
            "Because types and values share one language in Lean, a type class can pattern-match on `n + 1` directly in its instance header!",
          icon: "scanner",
          bridge: [
            { realLife: "Value param in class", inLean: "`class OfNat α (_ : Nat)`", familiar: "Impossible in Haskell98!" },
            { realLife: "Pattern on `n + 1`", inLean: "`instance : OfNat Pos (n + 1)`", familiar: "Total — never calls `error`!" },
            { realLife: "Zero runtime tag", inLean: "Proof erased", familiar: "Fast GMP `Nat` underneath" }
          ]
        },
        steps: [
          {
            id: "f1",
            funTip: "Value-indexed classes also explain why `OfNat` can cleanly provide `0` for `AddMonoid` and `1` for `Monoid` without needing a full `Num` class!",
            stepBadge: "1. Value-Indexed Class",
            caption:
              "Compare Haskell's runtime-crashing `fromInteger 0 :: Pos` with Lean's statically total `OfNat Pos (n + 1)`!",
            durationMs: 2800,
            highlightCode: "class OfNat (α : Type u) (_ : Nat) where ofNat : α",
            leanCheck:
              "inductive PosF1 | one | succ (n : PosF1)\ndef ofNatPosF1 : Nat → PosF1 | 0 => .one | k + 1 => .succ (ofNatPosF1 k)\nlocal instance (n : Nat) : OfNat PosF1 (n + 1) := ⟨ofNatPosF1 n⟩\nexample : (2 : PosF1) = .succ .one := rfl",
            visual: {
              template: "bouncer-gate",
              title: "TOTAL LITERAL CONVERSION",
              gateRule: "Instance header pattern `n + 1` excludes 0 statically",
              visitors: [
                { id: "fv1", name: "2 : Pos", badge: "Matches 1 + 1", pass: true, verdict: "TOTAL", reason: "Produces `.succ .one` with zero partiality!" },
                { id: "fv2", name: "0 : Pos", badge: "No pattern match", pass: false, verdict: "STATIC ERR", reason: "No runtime `error \"zero\"` exception needed!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Test the shape sorter for `OfNat Pos (n + 1)` vs `OfNat Even (2 * n)`!",
            durationMs: 3000,
            highlightCode: "local instance (n : Nat) : OfNat Even (2 * n) := ...",
            leanCheck:
              "structure EvenF2 where\n  val : Nat\n  ev : val % 2 = 0\nlocal instance : OfNat EvenF2 0 := ⟨⟨0, rfl⟩⟩\nlocal instance : OfNat EvenF2 2 := ⟨⟨2, rfl⟩⟩\nexample : (0 : EvenF2).val = 0 ∧ (2 : EvenF2).val = 2 := ⟨rfl, rfl⟩",
            visual: {
              template: "shape-sorter",
              slotTitle: "Value-Indexed OfNat",
              slotShape: "diamond",
              slotType: "Pattern-matched literal",
              slotHint: "Click to see how Lean matches literal patterns!",
              role: "type",
              pegs: [
                { id: "fp1", label: "(1 : Pos)", typeName: "Matches n + 1", fits: true, reaction: "Synthesizes OfNat Pos 1!", selected: true },
                { id: "fp2", label: "(0 : Pos)", typeName: "Misses n + 1", fits: false, reaction: "BONK! Fails synthesis cleanly!" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Notice `OfNat.ofNat` takes `(n : Nat)` as a raw `nat_lit` so `(3 : Pos)` elaborates cleanly to `@OfNat.ofNat Pos 3 inst`.",
            durationMs: 2800,
            highlightCode: "@OfNat.ofNat Nat (nat_lit 3) inferInstance",
            leanCheck: "example : @OfNat.ofNat Nat (nat_lit 3) inferInstance = 3 := rfl",
            visual: {
              template: "balance-scale",
              title: "EXPLICIT @OfNat.ofNat",
              leftPan: { label: "Literal", expr: "(3 : Nat)" },
              rightPan: { label: "Elaborated", expr: "OfNat.ofNat 3" },
              initialTilt: "balanced",
              steps: [
                { id: "f3s", buttonLabel: "Check rfl", leftExpr: "3", rightExpr: "3", tilt: "balanced", rule: "Elaboration", note: "Identical terms in kernel!" }
              ],
              stamp: "rfl ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Dependent Type-Class Indexing (`n : Nat`) & `nat_lit` Elaboration",
        takeaway:
          "Because `class` is a dependent `structure`, indexing `OfNat α (n : Nat)` on a raw `nat_lit` value allows fine-grained static admissibility (e.g., `Pos`, `Fin (n + 1)`, algebraic `0`/`1`) without runtime invariants!",
        analogy: {
          world: "Dependent Class Indexing on `nat_lit`",
          setting:
            "Unifies numeric literals across `Nat`, `Int`, `Pos`, `Fin`, and rings using a single value-indexed class in Lean Core.",
          icon: "scanner",
          bridge: [
            { realLife: "Value-indexed class", inLean: "`OfNat α (n : Nat)`", familiar: "Dependent class index" },
            { realLife: "Succ-only instance", inLean: "`OfNat Pos (n + 1)`", familiar: "Excludes `0` structurally" },
            { realLife: "Proof-carrying `Fin`", inLean: "`OfNat (Fin (n + 1)) k`", familiar: "Auto-proves `k % (n+1) < n+1`" }
          ]
        },
        steps: [
          {
            id: "p1",
            funTip: "Notice why `Fin (n + 1)` (NOT `Fin n`) has `OfNat`: `Fin 0` is empty, so indexing on `n + 1` guarantees non-emptiness statically!",
            stepBadge: "1. Non-Emptiness Guard",
            caption:
              "Inspect why `Fin (n + 1)` has `OfNat` while `Fin 0` does NOT — matching `n + 1` prevents minting an inhabitant of the empty type `Fin 0`!",
            durationMs: 2800,
            highlightCode: "example : (3 : Fin 5).val = 3 := rfl\n#guard_msgs (drop error) in #check (0 : Fin 0)",
            leanCheck: "example : (3 : Fin 5).val = 3 := rfl\n#guard_msgs (drop error) in #check (0 : Fin 0)",
            visual: {
              template: "bouncer-gate",
              title: "SOUNDNESS OF OfNat (Fin (n + 1))",
              gateRule: "Requires non-empty modulus `n + 1`",
              visitors: [
                { id: "pv1", name: "(3 : Fin 5)", badge: "5 = 4 + 1", pass: true, verdict: "SOUND", reason: "3 < 5 proved automatically inside Fin 5!" },
                { id: "pv2", name: "(0 : Fin 0)", badge: "Empty type!", pass: false, verdict: "BLOCKED", reason: "Fin 0 is empty — no OfNat instance exists!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Verify how `OfNat Pos (n + 1)` builds a proof `0 < n + 1` automatically via `Nat.succ_pos n`!",
            durationMs: 3000,
            highlightCode: "local instance (n : Nat) : OfNat { k : Nat // 0 < k } (n + 1) := ⟨⟨n + 1, Nat.succ_pos n⟩⟩",
            leanCheck: "local instance (n : Nat) : OfNat { k : Nat // 0 < k } (n + 1) := ⟨⟨n + 1, Nat.succ_pos n⟩⟩\nexample : (9 : { k : Nat // 0 < k }).val = 9 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "OfNat { k // 0 < k } n",
              socketSignature: "Mints value + proof together",
              callExample: "(9 : { k // 0 < k })",
              adapters: [
                { id: "pa1", typeName: "n = 9 (8 + 1)", behavior: "⟨9, Nat.succ_pos 8⟩", sampleResult: "val = 9 + proof ✓", available: true, selected: true },
                { id: "pa2", typeName: "n = 0", behavior: "Cannot prove 0 < 0", sampleResult: "Rejected!", available: false }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Every `OfNat` literal reduces cleanly in kernel proofs (`(9 : Pos).val = 9 := rfl`).",
            durationMs: 2800,
            highlightCode: "example : (4 : Fin 3).val = 1 := rfl",
            leanCheck: "example : (4 : Fin 3).val = 1 := rfl",
            visual: {
              template: "balance-scale",
              title: "REDUCTION OF FIN LITERALS",
              leftPan: { label: "Literal", expr: "(4 : Fin 3).val" },
              rightPan: { label: "Mod 3", expr: "1" },
              initialTilt: "balanced",
              steps: [
                { id: "p3s", buttonLabel: "Check rfl", leftExpr: "1", rightExpr: "1", tilt: "balanced", rule: "4 % 3 = 1", note: "Reduces directly by rfl!" }
              ],
              stamp: "rfl ✓"
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #20 — Ch. 3: Output Parameters (`outParam γ` in `HPlus` / `HAdd`)
   * ========================================================================= */
  {
    id: "fpil-ch3-outparam-hadd",
    conceptTag: "outParam (HAdd Return Type)",
    summary:
      "Normally Lean refuses to search `HPlus Pos Nat ?γ` while `?γ` is blank! Marking `γ` as `outParam` tells Lean: 'Use inputs `(Pos, Nat)` to look up the rule, and announce `γ = Pos` automatically!'",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Overloading-and-Type-Classes/Controlling-Instance-Search/",
      sectionId: "output-parameters",
      quoteExact:
        "This problem can also be solved by declaring γ to be an output parameter.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Vending Machine That Announces Your Return Type (`outParam`)",
        takeaway:
          "Without `outParam`, `#eval addPosNat (3 : Pos) (5 : Nat)` freezes asking 'What type do you want back?!' Marking `γ : outParam Type` lets Lean read `(Pos, Nat)` and announce `Pos` immediately!",
        analogy: {
          world: "Auto-Announcing Combo Vending Machine",
          setting:
            "Drop a `Pos` coin + a `Nat` coin in the top slots — the machine immediately lights up `Output: Pos` without forcing you to write `: Pos` every time!",
          icon: "vending",
          bridge: [
            { realLife: "Coin slots `(α, β)`", inLean: "Input params of `HPlus α β γ`" },
            { realLife: "Auto-lit output display", inLean: "`γ : outParam Type`" },
            { realLife: "Zero noisy annotations!", inLean: "`(3 : Pos) + (5 : Nat)` just works!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Drop input pairs into the vending machine! Watch `outParam γ` announce the output type automatically!",
            durationMs: 2800,
            highlightCode:
              "class HPlus (α : Type) (β : Type) (γ : outParam Type) where\n  hPlus : α → β → γ",
            leanCheck:
              "structure PosH1 where\n  val : Nat\n  ok : 0 < val\nclass HPlusB1 (α β : Type) (γ : outParam Type) where\n  hPlus : α → β → γ\nlocal instance : HPlusB1 PosH1 Nat PosH1 := ⟨fun p k => ⟨p.val + k, by have := p.ok; omega⟩⟩\nexample : (HPlusB1.hPlus (PosH1.mk 3 (by decide)) (5 : Nat)).val = 8 := rfl",
            funTip:
              "Adding a positive number + a natural number is ALWAYS positive (`Pos`) — `outParam` lets Lean figure that out without you writing `: Pos`!",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "outParam AUTO-OUTPUT MACHINE",
              machineLabel: "HPlus α β (outParam γ)",
              slots: [
                { id: "s1", coinLabel: "(Pos, Nat)", outputLabel: "Pos!", outputType: "outParam γ", chuteShape: "gem", note: "Positive + Nat is guaranteed Positive!" },
                { id: "s2", coinLabel: "(Nat, Pos)", outputLabel: "Pos!", outputType: "outParam γ", chuteShape: "capsule", note: "Nat + Positive is ALSO guaranteed Positive!" },
                { id: "s3", coinLabel: "(Nat, Nat)", outputLabel: "Nat", outputType: "outParam γ", chuteShape: "box", note: "0 + 0 = 0, so stays Nat!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Turn the dial to compare WITHOUT `outParam` (stuck on `?γ`) vs WITH `outParam` (solved instantly)!",
            durationMs: 3000,
            highlightCode: "-- Without outParam: fails to synthesize `HPlus Pos Nat ?m`\n-- With outParam:    synthesizes `HPlus Pos Nat Pos` immediately!",
            leanCheck:
              "class HPlusB2 (α β : Type) (γ : outParam Type) where\n  hPlus : α → β → γ\nlocal instance : HPlusB2 Nat Int Int := ⟨fun n i => Int.ofNat n + i⟩\nexample : HPlusB2.hPlus (3 : Nat) (-1 : Int) = 2 := rfl",
            visual: {
              template: "dependent-dial",
              title: "STUCK ?γ VS outParam γ",
              signature: "HPlus Nat Int ?γ",
              inputParam: "Class Header",
              cases: [
                { id: "d1", inputValue: "Plain `γ : Type`", resultingType: "STUCK on ?γ!", sampleOutput: "Needs `: Int` hint", note: "Lean pauses search while `?γ` is blank!", role: "prop" },
                { id: "d2", inputValue: "`γ : outParam Type`", resultingType: "Int ✓", sampleOutput: "3 + (-1) = 2", note: "Lean runs search on `(Nat, Int)` and fills `?γ := Int`!", role: "proof", selected: true }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Lean's standard `HAdd`, `HMul`, `HSub`, and `HAppend` ALL use `outParam` for their result type!",
            durationMs: 2800,
            highlightCode: "example : [1, 2] ++ [3, 4] = [1, 2, 3, 4] := rfl",
            leanCheck: "example : [1, 2] ++ [3, 4] = [1, 2, 3, 4] := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "HAdd / HAppend",
              socketSignature: "Inputs determine outParam γ",
              callExample: "a + b | xs ++ ys",
              adapters: [
                { id: "a1", typeName: "HAdd Nat Nat → Nat", behavior: "Infers Nat", sampleResult: "2 + 3 = 5", available: true, selected: true },
                { id: "a2", typeName: "HAppend String String → String", behavior: "Infers String", sampleResult: "\"ab\"", available: true }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Associated Return Types (Rust `type Output` / C++ Operator Traits)",
        takeaway:
          "Without `outParam`, heterogeneous `a + b` forces callers to annotate the return type. `γ : outParam Type` works like Rust's `trait Add<Rhs> { type Output; }`, inferring the output type from the two operand types!",
        analogy: {
          world: "Associated Operator Return Type",
          setting:
            "Given operand types `(Pos, Nat)`, Lean looks up the exact return type `Pos` automatically just like Rust's `Add::Output`!",
          icon: "vending",
          bridge: [
            { realLife: "Operand types", inLean: "`α β : Type`", familiar: "Rust `Self`, `Rhs`" },
            { realLife: "Associated return type", inLean: "`γ : outParam Type`", familiar: "Rust `type Output;`" },
            { realLife: "Clean operator calls", inLean: "`p + n` without `: Pos`", familiar: "Natural math expressions" }
          ]
        },
        steps: [
          {
            id: "o1",
            funTip: "Never declare two overlapping `HAdd` instances for the SAME input pair `(α, β)` with different `γ`s — `outParam` assumes inputs uniquely determine outputs!",
            stepBadge: "1. OOP Contrast",
            caption:
              "Compare Rust's `type Output` directly with Lean's `γ : outParam Type`!",
            durationMs: 2800,
            highlightCode: "class HAdd (α : Type u) (β : Type v) (γ : outParam (Type w)) where hAdd : α → β → γ",
            leanCheck:
              "local instance : HAdd Nat String String := ⟨fun n s => toString n ++ s⟩\nexample : (4 : Nat) + \"px\" = \"4px\" := rfl",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "HETEROGENEOUS + WITH outParam",
              machineLabel: "HAdd α β → outParam γ",
              slots: [
                { id: "o1a", coinLabel: "(4 : Nat) + \"px\"", outputLabel: "\"4px\"", outputType: "String", chuteShape: "ticket", note: "Inputs (Nat, String) determine γ = String!" },
                { id: "o1b", coinLabel: "2 + 3", outputLabel: "5", outputType: "Nat", chuteShape: "box", note: "Inputs (Nat, Nat) determine γ = Nat!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Flip between missing `outParam` and `outParam` on the dial to watch search unblock!",
            durationMs: 3000,
            highlightCode: "def tag (n : Nat) := n + \"px\"  -- return type String inferred!",
            leanCheck:
              "local instance : HAdd Nat String String := ⟨fun n s => toString n ++ s⟩\ndef tagO2 (n : Nat) := n + \"px\"\nexample : tagO2 8 = \"8px\" := rfl",
            visual: {
              template: "dependent-dial",
              title: "RETURN TYPE INFERENCE",
              signature: "def tag (n : Nat) := n + \"px\"",
              inputParam: "Mode",
              cases: [
                { id: "od1", inputValue: "Without outParam", resultingType: "Fails (`?m` stuck)", sampleOutput: "Error", note: "Needs explicit `: String` on `tag`!", role: "prop" },
                { id: "od2", inputValue: "With outParam", resultingType: "String inferred ✓", sampleOutput: "\"8px\"", note: "Zero return annotation needed!", role: "proof", selected: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Even scalar-vector scaling `2 * #[1, 2, 3]` works seamlessly via `HMul`'s `outParam`!",
            durationMs: 2800,
            highlightCode: "local instance : HMul Nat (List Nat) (List Nat) := ⟨fun k xs => xs.map (k * ·)⟩",
            leanCheck:
              "local instance : HMul Nat (List Nat) (List Nat) := ⟨fun k xs => xs.map (k * ·)⟩\nexample : (2 : Nat) * [1, 2, 3] = [2, 4, 6] := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "in", label: "Inputs", typeBadge: "(Nat, List Nat)", value: "Keys", role: "type" },
                { id: "out", label: "outParam γ", typeBadge: "List Nat", value: "[2, 4, 6] ✓", role: "value", highlight: true }
              ],
              callout: "Clean domain DSLs with zero type-annotation noise!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Haskell Functional Dependencies (`α β -> γ`) via `outParam`",
        takeaway:
          "`outParam` is Lean's clean syntactic equivalent of Haskell's `FunctionalDependencies` (`class HPlus a b c | a b -> c`) — allowing synthesis to start with unresolved `?γ` and unify `γ` post-hoc!",
        analogy: {
          world: "Functional Dependency Arrow (`α β → γ`)",
          setting:
            "Declare inputs vs outputs directly in the class signature — no GHC language extensions needed!",
          icon: "vending",
          bridge: [
            { realLife: "Fundep `a b -> c`", inLean: "`γ : outParam Type`", familiar: "Haskell `FunctionalDependencies`" },
            { realLife: "Two-way fundep", inLean: "`semiOutParam`", familiar: "Uses concrete `γ` when given" },
            { realLife: "Identity wrapper", inLean: "`abbrev outParam α := α`", familiar: "Zero kernel footprint" }
          ]
        },
        steps: [
          {
            id: "f1",
            funTip: "Remember: if a caller passes a concrete `γ` that disagrees with the `outParam` result, post-hoc unification reports a crisp type mismatch!",
            stepBadge: "1. Fundep Mapping",
            caption:
              "Inspect how `(α, β) ↦ γ` acts as a compile-time function from operand types to result types!",
            durationMs: 2800,
            highlightCode: "class HPlus (α β : Type) (γ : outParam Type) where hPlus : α → β → γ",
            leanCheck:
              "class HPlusF1 (α β : Type) (γ : outParam Type) where\n  hPlus : α → β → γ\nlocal instance : HPlusF1 Nat Bool Nat := ⟨fun n b => if b then n + 1 else n⟩\nexample : HPlusF1.hPlus 5 true = 6 := rfl",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "TYPE-LEVEL FUNDEP (α, β) ↦ γ",
              machineLabel: "HPlus α β → γ",
              slots: [
                { id: "fs1", coinLabel: "(Nat, Bool)", outputLabel: "Nat", outputType: "6", chuteShape: "box", note: "Input pair uniquely selects γ = Nat!" },
                { id: "fs2", coinLabel: "(Pos, Nat)", outputLabel: "Pos", outputType: "Pos", chuteShape: "gem", note: "Input pair uniquely selects γ = Pos!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Compare `outParam` vs `semiOutParam` on the dial!",
            durationMs: 3000,
            highlightCode: "example (α : Type) : outParam α = α := rfl",
            leanCheck: "example (α : Type) : outParam α = α := rfl",
            visual: {
              template: "dependent-dial",
              title: "outParam VS semiOutParam",
              signature: "Elaborator metadata",
              inputParam: "Tag",
              cases: [
                { id: "fc1", inputValue: "outParam γ", resultingType: "Pure output", sampleOutput: "Blinds search to γ", note: "Lookup uses ONLY inputs, unifies γ afterward.", role: "type", selected: true },
                { id: "fc2", inputValue: "semiOutParam γ", resultingType: "Flexible output", sampleOutput: "Uses γ if known!", note: "Fires on `?γ`, ALSO uses concrete `γ` to disambiguate!", role: "proof" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "`outParam` is literally `abbrev outParam (α : Sort u) := α`, leaving zero trace in kernel terms!",
            durationMs: 2800,
            highlightCode: "example : outParam Nat = Nat := rfl",
            leanCheck: "example : outParam Nat = Nat := rfl",
            visual: {
              template: "balance-scale",
              title: "ZERO KERNEL OVERHEAD",
              leftPan: { label: "Tagged", expr: "outParam Nat" },
              rightPan: { label: "Kernel", expr: "Nat" },
              initialTilt: "balanced",
              steps: [
                { id: "f3s", buttonLabel: "Check rfl", leftExpr: "Nat", rightExpr: "Nat", tilt: "balanced", rule: "abbrev", note: "Purely guides MetaM synthesis!" }
              ],
              stamp: "rfl ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Controlling Synthesizer Triggering Without Polluting Kernel Types",
        takeaway:
          "`outParam` is a transparent elaborator annotation (`abbrev outParam α := α`) that allows `synthInstance` to fire on open output metavariables while keeping kernel types 100% clean!",
        analogy: {
          world: "Metavariable-Aware Synthesis Trigger",
          setting:
            "Tell `MetaM` which class indices are search keys vs synthesized outputs without changing a single bit of the kernel term.",
          icon: "vending",
          bridge: [
            { realLife: "Synthesizer directive", inLean: "`outParam`", familiar: "Coq `Hint Mode + + -`" },
            { realLife: "Kernel invisibility", inLean: "`outParam α ≡ α` (`rfl`)", familiar: "Pure elaboration hint" },
            { realLife: "Post-unification", inLean: "Unifies `γ` after lookup", familiar: "Catches output mismatches" }
          ]
        },
        steps: [
          {
            id: "p1",
            funTip: "If you come from Coq, `outParam` is Lean's crisp, built-in counterpart to `Hint Mode MyClass + + -`!",
            stepBadge: "1. Synthesis Trigger",
            caption:
              "Compare Coq's `Hint Mode` with Lean's `outParam` in the scope curtain!",
            durationMs: 2800,
            highlightCode: "example : outParam (Nat → Nat) = (Nat → Nat) := rfl",
            leanCheck: "example : outParam (Nat → Nat) = (Nat → Nat) := rfl",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "ELABORATOR DIRECTIVE VS KERNEL TYPE",
              scenes: [
                { id: "p1a", triggerLabel: "MetaM Search", focusedExpr: "HAdd Pos Nat ?γ", contextItems: [{ name: "outParam", value: "Replaces ?γ with fresh hole, searches (Pos, Nat)!", visible: true, highlight: true }], goalOrResult: "Finds HAdd Pos Nat Pos!", note: "Unblocks search cleanly." },
                { id: "p1b", triggerLabel: "Kernel Check", focusedExpr: "HAdd Pos Nat Pos", contextItems: [{ name: "outParam", value: "Transparently unfolded!", visible: true, highlight: true }], goalOrResult: "Zero metadata in proof!", note: "Kernel sees ordinary HAdd." }
              ],
              initialScene: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Verify on the bouncer gate how post-hoc unification catches an invalid expected return type (`(2 : Nat) + (3 : Nat) : Bool`)!",
            durationMs: 3000,
            highlightCode: "#guard_msgs (drop error) in example : ((2 : Nat) + (3 : Nat) : Bool) = true := rfl",
            leanCheck: "#guard_msgs (drop error) in example : ((2 : Nat) + (3 : Nat) : Bool) = true := rfl",
            visual: {
              template: "bouncer-gate",
              title: "POST-HOC OUTPUT UNIFICATION",
              gateRule: "Synthesized outParam must match goal type",
              visitors: [
                { id: "pv1", name: "(2 + 3 : Nat)", badge: "Nat = Nat", pass: true, verdict: "UNIFIED", reason: "outParam Nat matches expected Nat!" },
                { id: "pv2", name: "(2 + 3 : Bool)", badge: "Nat ≠ Bool", pass: false, verdict: "MISMATCH", reason: "Post-hoc unification catches type error!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "`GetElem` marks `elem` as `outParam`, letting Lean infer element types for `xs[i]` immediately inside theorem statements!",
            durationMs: 2800,
            highlightCode: "example (xs : Array Nat) (h : 0 < xs.size) : xs[0] = xs[0] := rfl",
            leanCheck: "example (xs : Array Nat) (h : 0 < xs.size) : xs[0] = xs[0] := rfl",
            visual: {
              template: "balance-scale",
              title: "GetElem outParam IN PROOFS",
              leftPan: { label: "xs[0]", expr: "elem = Nat (inferred)" },
              rightPan: { label: "xs[0]", expr: "Nat" },
              initialTilt: "balanced",
              steps: [
                { id: "p3s", buttonLabel: "Check rfl", leftExpr: "xs[0]", rightExpr: "xs[0]", tilt: "balanced", rule: "outParam elem", note: "Zero type annotations needed on xs[0]!" }
              ],
              stamp: "rfl ✓"
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #21 — Ch. 3: Default Instances (`@[default_instance]`)
   * ========================================================================= */
  {
    id: "fpil-ch3-default-instances",
    conceptTag: "Default Instances",
    summary:
      "Write `def add5 (n) := n + 5` without specifying `Nat` or `Int` — why doesn't `HAdd ?α ?β ?γ` freeze? Because `@[default_instance]` steps in like a chef's house special when inputs are still blank!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Overloading-and-Type-Classes/Controlling-Instance-Search/",
      sectionId: "default-instances",
      quoteExact:
        "Default instances are instances that are available for instance search even when not all their inputs are known.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Chef's House Special (`@[default_instance]`)",
        takeaway:
          "If you specify `Int`, the kitchen serves `Int`! If you leave the type blank (`def add5 n := n + 5`), Lean doesn't get stuck — the `@[default_instance]` house special steps in and serves homogeneous `Add` (`Nat`)!",
        analogy: {
          world: "Restaurant Chef's House Special",
          setting:
            "Say 'Make it spicy Int!' and the chef follows your exact order. Just say 'Surprise me!' (`n + 5`), and the `@[default_instance]` house special steps in so you aren't left staring at an error!",
          icon: "socket",
          bridge: [
            { realLife: "Specific customer order", inLean: "`(n : Int) + 5` → `Int` wins!" },
            { realLife: "Blank order ('usual?')", inLean: "`n + 5` has unknown `?α`" },
            { realLife: "Chef's house special!", inLean: "`@[default_instance]` picks `Add`/`Nat`" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Test both orders in the adapter socket! Explicit types ALWAYS win; `@[default_instance]` only wakes up when an input type is still unknown (`?m`)!",
            durationMs: 2800,
            highlightCode:
              "#check fun x => x + 5        -- Nat → Nat (default_instance!)\n#check fun (x : Int) => x + 5 -- Int → Int (explicit wins!)",
            leanCheck:
              "example : (fun x => x + 5) 2 = (7 : Nat) := rfl\nexample : (fun (x : Int) => x + 5) (-2) = 3 := rfl",
            funTip:
              "Without `@[default_instance]`, even typing `#eval 3 + 5` would fail asking whether you meant `Nat`, `Int`, or `Float`!",
            visual: {
              template: "adapter-socket",
              socketName: "HAdd ?α ?β ?γ",
              socketSignature: "House special rescues blank `?α`!",
              callExample: "x + 5",
              adapters: [
                { id: "a1", typeName: "Blank `x + 5`", behavior: "@[default_instance] → Nat", sampleResult: "Nat → Nat ✓", available: true, selected: true },
                { id: "a2", typeName: "Explicit `(x : Int) + 5`", behavior: "Normal HAdd Int wins!", sampleResult: "Int → Int ✓", available: true }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Step through how `HPlus ?α Nat ?γ` unsticks once you tag `instance [Add α] : HPlus α α α` with `@[default_instance]`!",
            durationMs: 3000,
            highlightCode: "@[default_instance]\nlocal instance [Add α] : HPlus α α α where hPlus := Add.add",
            leanCheck:
              "class HPlusD2 (α β : Type) (γ : outParam Type) where\n  hPlus : α → β → γ\n@[default_instance]\nlocal instance [Add α] : HPlusD2 α α α := ⟨Add.add⟩\nexample : HPlusD2.hPlus (3 : Nat) 4 = 7 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "HOW @[default_instance] UNSTICKS x + 5",
              steps: [
                { id: "r1", actionLabel: "Pending `?α`", ruleNote: "Normal search waits on `?α`", beforeExpr: "HAdd ?α Nat ?γ", focusExpr: "?α", afterExpr: "Try default_instance!", status: "start" },
                { id: "r2", actionLabel: "Default fires", ruleNote: "Sets `?α := Nat`, `?γ := Nat`", beforeExpr: "HAdd Nat Nat Nat", focusExpr: "Nat ✓", afterExpr: "x + 5 : Nat!", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Wait: why didn't `fun x => x + 5` stay polymorphic `[Add α]`? Because `@[default_instance]` defaults `5` to `Nat`, unifying `x : Nat` — write `{α} [Add α] [OfNat α 5]` when you truly want polymorphism!",
            durationMs: 2800,
            highlightCode: "def addOne [Add α] [OfNat α 1] (x : α) : α := x + 1",
            leanCheck:
              "def addOneB3 [Add α] [OfNat α 1] (x : α) : α := x + 1\nexample : addOneB3 (4 : Nat) = 5 ∧ addOneB3 (-4 : Int) = -3 := ⟨rfl, rfl⟩",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "DEFAULTED VS EXPLICIT POLYMORPHIC",
              machineLabel: "addOne x",
              slots: [
                { id: "v1", coinLabel: "4 : Nat", outputLabel: "5", outputType: "Nat", chuteShape: "box", note: "Works on Nat!" },
                { id: "v2", coinLabel: "-4 : Int", outputLabel: "-3", outputType: "Int", chuteShape: "capsule", note: "Works on Int too!" }
              ],
              activeSlot: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Fallback Generic Type Defaults (`@[default_instance]` Like TS `<T = number>`)",
        takeaway:
          "Think of `@[default_instance]` as a fallback type parameter default (like TypeScript `<T = number>`) that only kicks in when callers leave a numeric or operator type unconstrained!",
        analogy: {
          world: "Fallback Generic Default (`<T = Nat>`)",
          setting:
            "Whenever callers write `x + 1` with no type annotation, `@[default_instance]` fills in `Nat` cleanly instead of rejecting the expression as ambiguous.",
          icon: "socket",
          bridge: [
            { realLife: "Default generic fallback", inLean: "`@[default_instance]`", familiar: "TS `<T = number>`" },
            { realLife: "Explicit type overrides", inLean: "`(1 : Int)` / `(1 : Float)`", familiar: "Explicit `<Int>` wins" },
            { realLife: "Homogeneous `+` fallback", inLean: "`instHAdd` default", familiar: "Prefers `α + α → α`" }
          ]
        },
        steps: [
          {
            id: "o1",
            funTip: "When an overloaded expression infers `Nat` unexpectedly (e.g. `1 - 3 = 0`!), remember `@[default_instance]` defaulted to `Nat` — just annotate `: Int`!",
            stepBadge: "1. Fallback Rule",
            caption:
              "Watch `1 - 3` default to `Nat` (`0`!) vs `(1 - 3 : Int)` (`-2`!) — knowing `@[default_instance]` explains this classic Lean surprise instantly!",
            durationMs: 2800,
            highlightCode: "#eval 1 - 3          -- 0 : Nat (default_instance!)\n#eval (1 - 3 : Int)  -- -2 : Int!",
            leanCheck: "example : (1 - 3 : Nat) = 0 ∧ (1 - 3 : Int) = -2 := ⟨rfl, rfl⟩",
            visual: {
              template: "adapter-socket",
              socketName: "1 - 3 Target Type",
              socketSignature: "Blank → Nat; Annotated → Int",
              callExample: "1 - 3",
              adapters: [
                { id: "oa1", typeName: "Unannotated (`?m`)", behavior: "Default Nat (truncating sub)", sampleResult: "0 : Nat", available: true, selected: true },
                { id: "oa2", typeName: "Explicit `: Int`", behavior: "Signed Int subtraction", sampleResult: "-2 : Int ✓", available: true }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Step through how `instHAdd` tries homogeneous `Add α` automatically as a default instance.",
            durationMs: 3000,
            highlightCode: "def inc (x : Int) := x + 1  -- x : Int pulls `1` to Int too!",
            leanCheck: "def incO2 (x : Int) := x + 1\nexample : incO2 (-5) = -4 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "HOMOGENEOUS HAdd DEFAULT",
              steps: [
                { id: "or1", actionLabel: "x + 1", ruleNote: "`x : Int`, `1 : ?β`", beforeExpr: "HAdd Int ?β ?γ", focusExpr: "?β", afterExpr: "Default HAdd α α α!", status: "start" },
                { id: "or2", actionLabel: "Unified", ruleNote: "Sets `?β := Int`, `?γ := Int`", beforeExpr: "HAdd Int Int Int", focusExpr: "1 : Int ✓", afterExpr: "incO2 (-5) = -4!", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "You can even assign priorities to default instances (`@[default_instance 200]`) when defining custom numeric libraries!",
            durationMs: 2800,
            highlightCode: "@[default_instance 200] local instance : OfNat MyNum n := ...",
            leanCheck:
              "structure MyNumO3 where\n  v : Nat\nlocal instance (n : Nat) : OfNat MyNumO3 n := ⟨⟨n⟩⟩\nexample : (7 : MyNumO3).v = 7 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "d", label: "@[default_instance]", typeBadge: "Pending only", value: "Never overrides explicit types!", role: "type", highlight: true }
              ],
              callout: "Ergonomic defaults without sacrificing explicit type safety!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Extensible Type-Class Defaulting (Beyond Haskell's `default (...)`)",
        takeaway:
          "Haskell hardcodes defaulting for `Num` via `default (Integer, Double)`. Lean makes defaulting a general, library-extensible attribute `@[default_instance priority]` usable on ANY class!",
        analogy: {
          world: "General Extensible Defaulting Queue",
          setting:
            "Whenever TC synthesis encounters unresolved input metavariables, Lean consults the class's `@[default_instance]` list in priority order!",
          icon: "socket",
          bridge: [
            { realLife: "Haskell `default`", inLean: "`@[default_instance]`", familiar: "Works on ANY class, not just `Num`!" },
            { realLife: "Heterogeneous → Homog", inLean: "`instHAdd` default", familiar: "Links `HAdd` ↔ `Add`" },
            { realLife: "Priority ordering", inLean: "`@[default_instance 100]`", familiar: "Explicit precedence" }
          ]
        },
        steps: [
          {
            id: "f1",
            funTip: "Notice why `instHAdd [Add α] : HAdd α α α` has `@[default_instance]`: it makes `x + 1` infer `1 : Int` whenever `x : Int` is known!",
            stepBadge: "1. General Defaulting",
            caption:
              "Compare how normal instances wait for ground inputs while `@[default_instance]` fires on pending metavariables.",
            durationMs: 2800,
            highlightCode: "#check (3 + 4)  -- HAdd ?α ?β ?γ resolved via default_instance!",
            leanCheck: "example : (3 + 4 : Nat) = 7 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "Pending Synthesis Queue",
              socketSignature: "Normal first → Default fallback",
              callExample: "x + 1",
              adapters: [
                { id: "fa1", typeName: "Ground inputs", behavior: "Standard TC search", sampleResult: "Exact match", available: true },
                { id: "fa2", typeName: "Pending `?α`", behavior: "Fires @[default_instance]", sampleResult: "Nat / Homogeneous ✓", available: true, selected: true }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Watch `HAdd Int ?β ?γ` resolve `?β := Int` automatically via `instHAdd`'s default instance!",
            durationMs: 3000,
            highlightCode: "example (x : Int) : x + 0 = x := Int.add_zero x",
            leanCheck: "example (x : Int) : x + 0 = x := Int.add_zero x",
            visual: {
              template: "rewrite-lens",
              title: "INSTANTIATING `?β` VIA DEFAULT HAdd",
              steps: [
                { id: "fr1", actionLabel: "x + 0", ruleNote: "`x : Int`, `0 : ?β`", beforeExpr: "HAdd Int ?β ?γ", focusExpr: "instHAdd (default)", afterExpr: "Unifies `?β := Int`!", status: "start" },
                { id: "fr2", actionLabel: "Solved", ruleNote: "No `(0 : Int)` needed!", beforeExpr: "Int.add x 0 = x", focusExpr: "Int.add_zero x", afterExpr: "Proved! ✓", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Using `default_instance` with a priority lets heterogeneous overloads still win when BOTH inputs are concrete!",
            durationMs: 2800,
            highlightCode: "-- Concrete (Pos, Nat) wins over default homogeneous Add!",
            leanCheck:
              "structure PosF3 where\n  val : Nat\nlocal instance : HAdd PosF3 Nat PosF3 := ⟨fun p n => ⟨p.val + n⟩⟩\nexample : (PosF3.mk 2 + (3 : Nat)).val = 5 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "CONCRETE BEATS DEFAULT",
              gateRule: "Concrete instances always run before default fallbacks",
              visitors: [
                { id: "fv1", name: "Pos + Nat (concrete)", badge: "Both known!", pass: true, verdict: "CONCRETE", reason: "Finds HAdd Pos Nat Pos immediately!" },
                { id: "fv2", name: "Pos + ?m (pending)", badge: "Unknown ?m", pass: false, verdict: "FALLBACK", reason: "Only pending metavars consult default_instance!" }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Stabilizing Elaboration of Polymorphic Expressions & Theorems",
        takeaway:
          "Without `@[default_instance]`, polymorphic numerals and `HAdd` in theorem statements would leave unresolved metavariables `?α`; default instances resolve pending synthesis deterministically after elaboration constraints settle!",
        analogy: {
          world: "Post-Elaboration Default Resolution Phase",
          setting:
            "Elaborator postpones ambiguous `HAdd` / `OfNat` goals until all local clues arrive, then runs `@[default_instance]` only on remaining unresolved goals!",
          icon: "socket",
          bridge: [
            { realLife: "Postponed TC goal", inLean: "Waiting for clues", familiar: "Collects full context first" },
            { realLife: "Default phase", inLean: "`@[default_instance]`", familiar: "Deterministic tie-break" },
            { realLife: "Warning against clash", inLean: "Avoid competing defaults", familiar: "Keeps elaboration crisp" }
          ]
        },
        steps: [
          {
            id: "p1",
            funTip: "Watch out in proofs: `example (x : Int) : x + 0 = x` uses `instHAdd` default to pick `0 : Int` — whereas bare `0 + 0 = 0` defaults to `Nat`!",
            stepBadge: "1. Postponement Phase",
            caption:
              "Pull the scope curtain to see WHEN `@[default_instance]` fires: AFTER normal elaboration finishes collecting all constraints!",
            durationMs: 2800,
            highlightCode: "example (n : Int) : 0 + n = n := Int.zero_add n",
            leanCheck: "example (n : Int) : 0 + n = n := Int.zero_add n",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "ELABORATION PHASES FOR `0 + n`",
              scenes: [
                { id: "p1a", triggerLabel: "Phase 1 (Read `0`)", focusedExpr: "OfNat ?α 0", contextItems: [{ name: "Status", value: "Postponed — hasn't seen `n : Int` yet!", visible: true, highlight: true }], goalOrResult: "Waits patiently!", note: "Doesn't prematurely pick Nat!" },
                { id: "p1b", triggerLabel: "Phase 2 (See `n : Int`)", focusedExpr: "HAdd ?α Int ?γ → Int", contextItems: [{ name: "Solved", value: "?α := Int via instHAdd!", visible: true, highlight: true }], goalOrResult: "0 : Int ✓", note: "Defaulting waits until full statement is scanned!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Test how `0 + n` resolves to `Int` while `0 + 0` falls back to `Nat` in the adapter socket!",
            durationMs: 3000,
            highlightCode: "example : (0 + 0 : Nat) = 0 := rfl",
            leanCheck: "example : (0 + 0 : Nat) = 0 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "Default Phase Decision",
              socketSignature: "Constraints first → Defaults last",
              callExample: "0 + n vs 0 + 0",
              adapters: [
                { id: "pa1", typeName: "0 + (n : Int)", behavior: "Constraint pins Int!", sampleResult: "Int ✓", available: true, selected: true },
                { id: "pa2", typeName: "0 + 0 (no hint)", behavior: "Default Nat rescues!", sampleResult: "Nat ✓", available: true }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "In algebraic proofs over a generic ring `R`, passing `(x : R)` lets `x + 0` synthesize `OfNat R 0` cleanly!",
            durationMs: 2800,
            highlightCode: "example {R : Type} [Add R] [OfNat R 0] (x : R) : x + 0 = x + 0 := rfl",
            leanCheck: "example {R : Type} [Add R] [OfNat R 0] (x : R) : x + 0 = x + 0 := rfl",
            visual: {
              template: "balance-scale",
              title: "GENERIC RING NUMERAL RESOLUTION",
              leftPan: { label: "x + 0", expr: "OfNat R 0" },
              rightPan: { label: "x + 0", expr: "HAdd R R R" },
              initialTilt: "balanced",
              steps: [
                { id: "p3s", buttonLabel: "Check", leftExpr: "x + 0", rightExpr: "x + 0", tilt: "balanced", rule: "instHAdd default", note: "Zero `: R` needed on `0`!" }
              ],
              stamp: "Clean ✓"
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #22 — Ch. 3: Overloading Indexing (`GetElem`)
   * ========================================================================= */
  {
    id: "fpil-ch3-getelem-overload",
    conceptTag: "Overloading xs[i] (GetElem)",
    summary:
      "Square-bracket indexing `xs[i]` isn't hardcoded to `List` and `Array`! Implement `GetElem coll idx elem valid` for ANY custom container (`NonEmptyList`, `Matrix`, `Grid`) and plug straight into Lean's proof-checked `xs[i]` syntax!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Overloading-and-Type-Classes/Arrays-and-Indexing/",
      sectionId: "overloading-indexing",
      quoteExact:
        "Indexing notation for a collection type can be overloaded by defining an instance of the GetElem type class.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Custom Keycard Scanner (`idahoSpiders[2]` via `GetElem`)",
        takeaway:
          "Define `GetElem` on your own container (`NonEmptyList`) and Lean automatically upgrades it with safe `xs[i]` indexing — checking your custom in-bounds rule BEFORE your program even runs!",
        analogy: {
          world: "Custom Building Keycard Scanner",
          setting:
            "Install Lean's `GetElem` keycard scanner on ANY custom storage box (`NonEmptyList`!) — valid room numbers swipe green and open; out-of-range numbers flash red at compile time!",
          icon: "scanner",
          bridge: [
            { realLife: "Your custom storage box", inLean: "`NonEmptyList α`" },
            { realLife: "Room-number rule", inLean: "`valid : coll → idx → Prop`" },
            { realLife: "Swipe keycard `xs[i]`!", inLean: "`instance : GetElem (NonEmptyList α) Nat α ...`" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Swipe room indices at our custom `NonEmptyList` keycard scanner! Index `0` and `2` pass `inBounds`; index `9` is stopped BEFORE the program runs!",
            durationMs: 2800,
            highlightCode:
              "structure NonEmptyList (α : Type) where head : α; tail : List α\n-- Plug into `xs[i]` via `GetElem`!",
            leanCheck:
              "structure NELB1 (α : Type) where\n  head : α\n  tail : List α\nabbrev NELB1.inBounds (xs : NELB1 α) (i : Nat) : Prop := i ≤ xs.tail.length\ndef NELB1.get (xs : NELB1 α) : (i : Nat) → xs.inBounds i → α\n  | 0, _ => xs.head\n  | k + 1, h => xs.tail[k]'(by simp [NELB1.inBounds] at h; omega)\nlocal instance : GetElem (NELB1 α) Nat α NELB1.inBounds := ⟨NELB1.get⟩\ndef spidersB1 : NELB1 String := ⟨\"Banded\", [\"Wolf\", \"Jumping\"]⟩\nexample : spidersB1[0] = \"Banded\" ∧ spidersB1[2] = \"Jumping\" := ⟨rfl, rfl⟩",
            funTip:
              "Because `GetElem` is a type class, you can even use a custom index type like `Bool` (`pair[true]` = second item, `pair[false]` = first item)!",
            visual: {
              template: "bouncer-gate",
              title: "CUSTOM GetElem KEYCARD SCANNER",
              gateRule: "inBounds xs i := i ≤ xs.tail.length",
              scannerLabel: "GetElem Check",
              visitors: [
                { id: "v1", name: "spiders[0]", badge: "0 ≤ 2 ✓", pass: true, verdict: "UNLOCKED", reason: "Returns head `\"Banded\"` safely!" },
                { id: "v2", name: "spiders[2]", badge: "2 ≤ 2 ✓", pass: true, verdict: "UNLOCKED", reason: "Returns `\"Jumping\"` with 0 runtime panic!" },
                { id: "v3", name: "spiders[9]", badge: "9 ≤ 2 ✕", pass: false, verdict: "DENIED", reason: "Blocked at compile time before running!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Try plugging different containers AND index types into the `GetElem` socket — even `PPoint α` indexed by `Bool` works!",
            durationMs: 3000,
            highlightCode: "local instance : GetElem (PPoint α) Bool α (fun _ _ => True) where\n  getElem p b _ := if b then p.y else p.x",
            leanCheck:
              "structure PtG2 (α : Type) where\n  x : α\n  y : α\nlocal instance : GetElem (PtG2 α) Bool α (fun _ _ => True) := ⟨fun p b _ => if b then p.y else p.x⟩\nexample : (PtG2.mk 10 20)[false] = 10 ∧ (PtG2.mk 10 20)[true] = 20 := ⟨rfl, rfl⟩",
            visual: {
              template: "adapter-socket",
              socketName: "GetElem coll idx elem",
              socketSignature: "xs[i] works for ANY custom index!",
              callExample: "box[idx]",
              adapters: [
                { id: "a1", typeName: "Array α [Nat]", behavior: "i < arr.size", sampleResult: "arr[1] ✓", available: true },
                { id: "a2", typeName: "NonEmptyList [Nat]", behavior: "i ≤ xs.tail.length", sampleResult: "spiders[2] ✓", available: true, selected: true },
                { id: "a3", typeName: "PPoint [Bool]", behavior: "Always True!", sampleResult: "pt[false] = pt.x ✓", available: true }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Best part: once you implement `GetElem`, you ALSO get `xs[i]?` (`Option`) and `xs[i]!` (panic-on-oob) automatically when `valid` is `Decidable`!",
            durationMs: 2800,
            highlightCode: "example : [\"a\", \"b\"][5]? = none := rfl",
            leanCheck: "example : [\"a\", \"b\"][5]? = none ∧ [\"a\", \"b\"][1]? = some \"b\" := ⟨rfl, rfl⟩",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "FREE SYNTAX FROM ONE GetElem",
              machineLabel: "xs[i] family",
              slots: [
                { id: "s1", coinLabel: "xs[1]", outputLabel: "\"b\"", outputType: "Proven fast!", chuteShape: "gem", note: "Compile-time proof, zero runtime check!" },
                { id: "s2", coinLabel: "xs[5]?", outputLabel: "none", outputType: "Option String", chuteShape: "capsule", note: "Safe Option lookup automatically!" }
              ],
              activeSlot: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "C++ `operator[]` / Python `__getitem__` — With Compile-Time Bounds Contracts!",
        takeaway:
          "Overloading `xs[i]` via `GetElem` gives you clean subscript syntax like C++ `operator[]` or Python `__getitem__`, PLUS a custom compile-time validity predicate `valid xs i : Prop`!",
        analogy: {
          world: "Proof-Checked Subscript Operator (`operator[]`)",
          setting:
            "Instead of throwing `IndexOutOfRangeException` inside `operator[]`, `GetElem` requires callers to prove `valid xs i` statically!",
          icon: "scanner",
          bridge: [
            { realLife: "Subscript operator `xs[i]`", inLean: "`GetElem coll idx elem valid`", familiar: "C++ `operator[]` / C# indexer" },
            { realLife: "Custom index type", inLean: "`idx` can be `Nat`, `Bool`, `Fin`, `(Nat × Nat)`!", familiar: "Matrix `m[(r, c)]`!" },
            { realLife: "Compile-time contract", inLean: "`valid : coll → idx → Prop`", familiar: "Zero runtime bounds crash!" }
          ]
        },
        steps: [
          {
            id: "o1",
            funTip: "You can even define a 2D matrix `GetElem (Matrix m n) (Nat × Nat) Float (fun _ (r, c) => r < m ∧ c < n)` so `mat[(r, c)]` checks BOTH coordinates at compile time!",
            stepBadge: "1. OOP Contrast",
            caption:
              "Compare Python `__getitem__` (runtime `IndexError`) with Lean `GetElem` (compile-time proof of `valid`)!",
            durationMs: 2800,
            highlightCode: "class GetElem (coll : Type) (idx : Type) (elem : outParam Type) (valid : outParam (coll → idx → Prop))",
            leanCheck:
              "structure GridO1 where\n  rows : Nat\n  cols : Nat\n  atPos : Nat → Nat → Nat\nlocal instance : GetElem GridO1 (Nat × Nat) Nat (fun g p => p.1 < g.rows ∧ p.2 < g.cols) :=\n  ⟨fun g p _ => g.atPos p.1 p.2⟩\nexample : (GridO1.mk 3 3 (· + ·))[(1, 2)] = 3 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "2D MATRIX GetElem CONTRACT",
              gateRule: "r < rows ∧ c < cols checked statically!",
              visitors: [
                { id: "ov1", name: "grid[(1, 2)] (3×3)", badge: "1<3 ∧ 2<3 ✓", pass: true, verdict: "SAFE", reason: "get_elem_tactic proves both bounds automatically!" },
                { id: "ov2", name: "grid[(5, 0)] (3×3)", badge: "5 < 3 ✕", pass: false, verdict: "BLOCKED", reason: "Out-of-bounds row caught before running!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect how `outParam` on BOTH `elem` AND `valid` lets `grid[(1, 2)]` infer its return type AND proof obligation automatically!",
            durationMs: 3000,
            highlightCode: "example : #[10, 20, 30][2] = 30 := rfl",
            leanCheck: "example : #[10, 20, 30][2] = 30 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "GetElem Indexer",
              socketSignature: "(coll, idx) ↦ (elem, valid)",
              callExample: "coll[idx]",
              adapters: [
                { id: "oa1", typeName: "Grid[(Nat × Nat)]", behavior: "r < rows ∧ c < cols", sampleResult: "3 : Nat ✓", available: true, selected: true },
                { id: "oa2", typeName: "Array[Nat]", behavior: "i < arr.size", sampleResult: "30 : Nat ✓", available: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "If a dynamic index needs a runtime check, `if h : i < xs.size then xs[i] else ...` bridges runtime check → compile-time `GetElem` proof!",
            durationMs: 2800,
            highlightCode: "def safeGet (xs : Array Nat) (i : Nat) : Nat := if h : i < xs.size then xs[i] else 0",
            leanCheck: "def safeGetO3 (xs : Array Nat) (i : Nat) : Nat := if h : i < xs.size then xs[i] else 0\nexample : safeGetO3 #[4, 8] 1 = 8 := rfl",
            visual: {
              template: "dependent-dial",
              title: "DYNAMIC INDEX BRIDGE",
              signature: "if h : i < xs.size then xs[i] else 0",
              inputParam: "Runtime i",
              cases: [
                { id: "od1", inputValue: "i = 1 (size 2)", resultingType: "h : 1 < 2", sampleOutput: "xs[1] = 8", note: "Feeds `h` directly into `GetElem`!", role: "proof", selected: true },
                { id: "od2", inputValue: "i = 9 (size 2)", resultingType: "¬(9 < 2)", sampleOutput: "0 fallback", note: "Never crashes!", role: "value" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Total Proof-Indexed Subscripting via `GetElem` (Zero Partial `!!`)",
        takeaway:
          "Haskell's `(!!) :: [a] -> Int -> a` is famously partial and crashes on bad indices. Lean's `GetElem` welds a dependent proof `valid xs i` into `xs[i]` so subscripting is 100% total!",
        analogy: {
          world: "Total Subscript Type Class",
          setting:
            "Replace Haskell's crash-prone `xs !! i` with a total dependent type class whose proof obligation is discharged automatically by `get_elem_tactic`!",
          icon: "scanner",
          bridge: [
            { realLife: "Haskell partial `!!`", inLean: "Total `GetElem` `xs[i]`", familiar: "Zero `Prelude.!!` crash!" },
            { realLife: "2 `outParam`s", inLean: "`elem` AND `valid`", familiar: "Both inferred from `(coll, idx)`" },
            { realLife: "Auto tactic hook", inLean: "`by get_elem_tactic`", familiar: "Invisible for valid indices!" }
          ]
        },
        steps: [
          {
            id: "f1",
            funTip: "Write `xs[i]'h` whenever you want to supply your own proof term `h : valid xs i` explicitly instead of calling `get_elem_tactic`!",
            stepBadge: "1. Total Subscripting",
            caption:
              "Inspect `GetElem`'s 4 parameters: `(coll, idx)` are inputs; `(elem, valid)` are BOTH `outParam`s!",
            durationMs: 2800,
            highlightCode: "def getElem (xs : coll) (i : idx) (h : valid xs i) : elem",
            leanCheck:
              "structure PairF1 (α : Type) where\n  fst : α\n  snd : α\nlocal instance : GetElem (PairF1 α) Bool α (fun _ _ => True) := ⟨fun p b _ => if b then p.snd else p.fst⟩\nexample : (PairF1.mk \"L\" \"R\")[true] = \"R\" := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "GetElem (coll, idx) ↦ (elem, valid)",
              socketSignature: "Total dependent lookup",
              callExample: "xs[i]'h",
              adapters: [
                { id: "fa1", typeName: "Pair[Bool]", behavior: "valid := True", sampleResult: "\"R\" ✓", available: true, selected: true },
                { id: "fa2", typeName: "List[Nat]", behavior: "valid := i < xs.length", sampleResult: "Total! ✓", available: true }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Compare explicit proof `xs[i]'h` vs automatic `xs[i]` behind the scope curtain!",
            durationMs: 3000,
            highlightCode: "example (xs : List Nat) (h : 0 < xs.length) : xs[0] = xs[0]'h := rfl",
            leanCheck: "example (xs : List Nat) (h : 0 < xs.length) : xs[0] = xs[0]'h := rfl",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "SURFACE xs[i] VS EXPLICIT xs[i]'h",
              scenes: [
                { id: "f2a", triggerLabel: "xs[0]", focusedExpr: "Auto `by get_elem_tactic`", contextItems: [{ name: "Finds", value: "h : 0 < xs.length in context!", visible: true, highlight: true }], goalOrResult: "Clean syntax!", note: "Tactic fills the proof automatically." },
                { id: "f2b", triggerLabel: "xs[0]'h", focusedExpr: "Explicit proof term `h`", contextItems: [{ name: "Kernel", value: "Identical GetElem.getElem call!", visible: true, highlight: true }], goalOrResult: "rfl ✓", note: "Same underlying kernel call!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Even `xs[i]?` is backed by a companion class `GetElem?` (auto-derived whenever `Decidable (valid xs i)` exists)!",
            durationMs: 2800,
            highlightCode: "example : [10, 20][0]? = some 10 ∧ [10, 20][9]? = none := ⟨rfl, rfl⟩",
            leanCheck: "example : [10, 20][0]? = some 10 ∧ [10, 20][9]? = none := ⟨rfl, rfl⟩",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "TOTAL xs[i] & SAFE xs[i]?",
              machineLabel: "GetElem + GetElem?",
              slots: [
                { id: "fs1", coinLabel: "[10, 20][0]?", outputLabel: "some 10", outputType: "Option Nat", chuteShape: "capsule", note: "In bounds → some!" },
                { id: "fs2", coinLabel: "[10, 20][9]?", outputLabel: "none", outputType: "Option Nat", chuteShape: "box", note: "Out of bounds → none!" }
              ],
              activeSlot: 0
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Dependent `GetElem` + `get_elem_tactic` Proof Automation",
        takeaway:
          "`xs[i]` desugars to `GetElem.getElem xs i (by get_elem_tactic)` — and because `valid` is a `Prop` proof, two lookups with DIFFERENT bounds proofs `xs[i]'h1` and `xs[i]'h2` are definitionally equal by `rfl`!",
        analogy: {
          world: "Proof-Irrelevant Indexed Access",
          setting:
            "Proof irrelevance guarantees you NEVER get stuck trying to prove `xs[i]'h1 = xs[i]'h2` when two different bounds proofs `h1, h2` appear!",
          icon: "scanner",
          bridge: [
            { realLife: "Irrelevant bounds proof", inLean: "`xs[i]'h1 = xs[i]'h2 := rfl`", familiar: "Zero proof-cast clutter!" },
            { realLife: "Extensible tactic", inLean: "`macro_rules | `(tactic| get_elem_tactic_trivial)`", familiar: "Teach it custom bounds!" },
            { realLife: "Lawful spec", inLean: "`LawfulGetElem`", familiar: "Relates `xs[i]` & `xs[i]?`" }
          ]
        },
        steps: [
          {
            id: "p1",
            funTip: "Because `h1` and `h2` both live in `Prop`, `xs[i]'h1 = xs[i]'h2` holds by `rfl` — a huge quality-of-life win over Coq's non-irrelevant `Prop`!",
            stepBadge: "1. Proof Irrelevance Win",
            caption:
              "Verify on the balance scale that TWO DIFFERENT bounds proofs `h1` and `h2` give definitionally equal lookups `xs[i]'h1 = xs[i]'h2`!",
            durationMs: 2800,
            highlightCode: "example (xs : Array Nat) (i : Nat) (h1 h2 : i < xs.size) : xs[i]'h1 = xs[i]'h2 := rfl",
            leanCheck: "example (xs : Array Nat) (i : Nat) (h1 h2 : i < xs.size) : xs[i]'h1 = xs[i]'h2 := rfl",
            visual: {
              template: "balance-scale",
              title: "PROOF IRRELEVANCE ON xs[i]",
              leftPan: { label: "Using h1", expr: "xs[i]'h1" },
              rightPan: { label: "Using h2", expr: "xs[i]'h2" },
              initialTilt: "balanced",
              steps: [
                { id: "p1s", buttonLabel: "Check rfl", leftExpr: "xs[i]'h1", rightExpr: "xs[i]'h2", tilt: "balanced", rule: "Prop irrelevance", note: "Different bounds proofs never break equality!" }
              ],
              stamp: "rfl ✓"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Check how `LawfulGetElem` ties `xs[i]? = some (xs[i]'h)` cleanly in tactic proofs!",
            durationMs: 3000,
            highlightCode: "example (xs : Array Nat) (i : Nat) (h : i < xs.size) : xs[i]? = some xs[i] := by simp [h]",
            leanCheck: "example (xs : Array Nat) (i : Nat) (h : i < xs.size) : xs[i]? = some xs[i] := by simp [h]",
            visual: {
              template: "bouncer-gate",
              title: "LawfulGetElem CONSISTENCY",
              gateRule: "xs[i]? agrees with xs[i] whenever valid xs i holds",
              visitors: [
                { id: "pv1", name: "i < xs.size (valid)", badge: "h : i < size", pass: true, verdict: "SOME xs[i]", reason: "`simp [h]` proves `xs[i]? = some xs[i]`!" },
                { id: "pv2", name: "¬(i < xs.size)", badge: "Out of bounds", pass: false, verdict: "NONE", reason: "`simp` proves `xs[i]? = none`!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Even custom `GetElem` instances can integrate seamlessly with `simp` by marking their `getElem` reduction `@[simp]`.",
            durationMs: 2800,
            highlightCode: "example (a : Array Nat) (h : 0 < a.size) : a[0] = a.toList[0] := rfl",
            leanCheck: "example (a : Array Nat) (h : 0 < a.size) : a[0] = a.toList[0] := rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "GetElem Spec",
              hypotheses: [{ name: "h", type: "0 < a.size", used: true }],
              tactic: { name: "rfl", active: true },
              goals: [{ expr: "a[0] = a.toList[0]", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #23 — Ch. 3: Boolean Equality (`==` / `BEq`) vs Propositional Equality (`=` / `Eq`)
   * ========================================================================= */
  {
    id: "fpil-ch3-beq-vs-eq",
    conceptTag: "BEq (==) vs Eq (=)",
    summary:
      "Lean has TWO equalities for a great reason! `==` (`BEq`) is a fast runtime barcode scanner returning a `Bool` (`true`/`false`) for `if` statements; `=` (`Eq`) is a mathematical courtroom statement (`Prop`) that you PROVE!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Overloading-and-Type-Classes/Standard-Classes/",
      sectionId: "equality-and-ordering",
      quoteExact:
        "Testing equality of two values typically uses the BEq class, which is short for",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Quick Barcode Scanner (`==` → `Bool`) vs Courtroom Proof (`=` → `Prop`)",
        takeaway:
          "Use `==` (`BEq`) when your program needs a fast runtime `true`/`false` answer (`if name == \"oak\"`); use `=` (`Eq`) when writing a mathematical statement (`2 + 2 = 4`) you want Lean to PROVE!",
        analogy: {
          world: "Supermarket Barcode Scanner vs Courtroom Verdict",
          setting:
            "A barcode scanner (`==`) beeps `true` or `false` in a millisecond while running; a courtroom verdict (`=`) is a formal mathematical proof verified forever!",
          icon: "scale",
          bridge: [
            { realLife: "Fast barcode beep (`true`/`false`)", inLean: "`a == b : Bool` (`BEq`)" },
            { realLife: "Courtroom math claim", inLean: "`a = b : Prop` (`Eq`)" },
            { realLife: "Why two exist!", inLean: "Functions have `=`, NOT `==`!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Compare `==` vs `=` on the balance scale! Notice `==` runs at runtime and outputs a `Bool`, while `=` is a `Prop` that works EVEN on infinite things like functions!",
            durationMs: 2800,
            highlightCode: "#check (2 == 2)   -- Bool (runs to `true`!)\n#check (2 = 2)    -- Prop (a claim to prove!)",
            leanCheck:
              "example : (2 == 2) = true := rfl\nexample : (2 = 2) := rfl",
            funTip:
              "Easy memory trick: `==` has TWO equals signs (just like `Bool` has TWO values: `true` / `false`), while `=` is math's classic equals sign!",
            visual: {
              template: "balance-scale",
              title: "BARCODE SCANNER (==) VS COURTROOM (=)",
              leftPan: { label: "BEq (==)", expr: "2 == 2 : Bool" },
              rightPan: { label: "Eq (=)", expr: "2 = 2 : Prop" },
              initialTilt: "balanced",
              steps: [
                { id: "s1", buttonLabel: "Run vs Prove", leftExpr: "true (at runtime!)", rightExpr: "rfl (proof!)", tilt: "balanced", rule: "Two roles!", note: "`==` computes Bool; `=` states math equality!" }
              ],
              stamp: "Bool vs Prop"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Drop values into the `BEq` (`==`) shape sorter! Numbers and strings scan cleanly, while a function `Nat → Nat` can't be scanned across infinitely many inputs!",
            durationMs: 3000,
            highlightCode: "-- \"hi\" == \"hi\" works (BEq String)\n-- (fun x => x + 1) == (fun x => 1 + x) has NO BEq!",
            leanCheck:
              "example : (\"hi\" == \"hi\") = true := rfl\n#guard_msgs (drop error) in #check ((fun x : Nat => x) == (fun x => x))",
            visual: {
              template: "shape-sorter",
              slotTitle: "BEq (==) Scanner Slot",
              slotShape: "circle",
              slotType: "Computable Bool test",
              slotHint: "Click to see what `==` can scan!",
              role: "value",
              pegs: [
                { id: "p1", label: "2 == 2", typeName: "Nat (BEq)", fits: true, reaction: "Beeps `true` in O(1)!", selected: true },
                { id: "p2", label: "\"hi\" == \"bye\"", typeName: "String (BEq)", fits: true, reaction: "Beeps `false`!" },
                { id: "p3", label: "f == g (Nat → Nat)", typeName: "Infinite inputs!", fits: false, reaction: "BONK! Can't test ∞ inputs — use `=` + proof!" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Wait — why does `if x = 2 then ...` ALSO work for `Nat`? Because `Nat` has `DecidableEq`, which lets `if` run a proof-carrying test automatically!",
            durationMs: 2800,
            highlightCode: "example : (if 2 = 2 then \"yes\" else \"no\") = \"yes\" := rfl",
            leanCheck: "example : (if 2 = 2 then \"yes\" else \"no\") = \"yes\" := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "WHEN TO USE == VS =",
              items: [
                { id: "l1", label: "a == b (BEq → Bool)", detail: "Fast runtime check, custom equivalence (e.g. Float NaN)!", badge: "Runtime", active: true },
                { id: "l2", label: "a = b (Eq → Prop)", detail: "True mathematical identity — unlocks `rw` & `if h : a = b`!", badge: "Proofs" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Runtime `.equals()` (`==` / `BEq`) vs Mathematical Identity (`=` / `Eq`)",
        takeaway:
          "`BEq` (`==`) is like Java `.equals()` / Rust `PartialEq` (customizable runtime boolean test — even `Float.nan == Float.nan` is `false`!); `Eq` (`=`) is universal mathematical equality!",
        analogy: {
          world: "Rust `PartialEq` vs Mathematical `=`",
          setting:
            "Every type in Lean automatically supports `a = b : Prop` (mathematical statement), whereas only types implementing `BEq` support runnable `a == b : Bool`!",
          icon: "scale",
          bridge: [
            { realLife: "Rust `PartialEq`", inLean: "`BEq` (`==` → `Bool`)", familiar: "Customizable, e.g. `Float`" },
            { realLife: "Proof-carrying `==`", inLean: "`DecidableEq` (`=` in `if`)", familiar: "Guaranteed consistent with `=`!" },
            { realLife: "Universal equality", inLean: "`Eq` (`=` → `Prop`)", familiar: "Works on functions & proofs!" }
          ]
        },
        steps: [
          {
            id: "o1",
            funTip: "Prefer `deriving DecidableEq` over `deriving BEq` on your own structs if you plan to prove theorems about them — `DecidableEq` gives you BOTH `if a = b` AND `LawfulBEq`!",
            stepBadge: "1. OOP Contrast",
            caption:
              "Compare `BEq` (`==`, customizable like `PartialEq`) against `Eq` (`=`, true mathematical equality) on the ledger!",
            durationMs: 2800,
            highlightCode: "inductive Color | red | blue deriving BEq, DecidableEq",
            leanCheck:
              "inductive ColorO1 | red | blue deriving BEq, DecidableEq\nexample : (ColorO1.red == .red) = true ∧ (ColorO1.red = .red) := ⟨rfl, rfl⟩",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "BEq (PartialEq) VS Eq (Math)",
              items: [
                { id: "o1a", label: "BEq (`==` : Bool)", detail: "Arbitrary runtime bool fn — even allows `NaN != NaN`!", badge: "PartialEq", active: true },
                { id: "o1b", label: "Eq (`=` : Prop)", detail: "Always reflexive/symmetric/transitive; powers `rw`!", badge: "Math Eq" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Test `Float` vs `Nat` vs `Nat → Nat` on the shape sorter!",
            durationMs: 3000,
            highlightCode: "example : (3 == 3) = true ∧ (3 == 4) = false := ⟨rfl, rfl⟩",
            leanCheck: "example : (3 == 3) = true ∧ (3 == 4) = false := ⟨rfl, rfl⟩",
            visual: {
              template: "shape-sorter",
              slotTitle: "Which Types Support `==`?",
              slotShape: "pill",
              slotType: "Has BEq instance",
              slotHint: "Click each expression!",
              role: "type",
              pegs: [
                { id: "op1", label: "1.0 == 1.0 (Float)", typeName: "BEq Float", fits: true, reaction: "IEEE-754 bool compare!", selected: true },
                { id: "op2", label: "id == id (Nat → Nat)", typeName: "No BEq", fits: false, reaction: "BONK! Functions aren't runtime-comparable!" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Add `LawfulBEq` to prove your `==` agrees 100% with `=` (`(a == b) = true ↔ a = b`)!",
            durationMs: 2800,
            highlightCode: "example (a b : Nat) : (a == b) = true ↔ a = b := beq_iff_eq",
            leanCheck: "example (a b : Nat) : (a == b) = true ↔ a = b := beq_iff_eq",
            visual: {
              template: "balance-scale",
              title: "LawfulBEq BRIDGE (beq_iff_eq)",
              leftPan: { label: "Runtime Bool", expr: "(a == b) = true" },
              rightPan: { label: "Math Eq", expr: "a = b" },
              initialTilt: "balanced",
              steps: [
                { id: "o3s", buttonLabel: "beq_iff_eq", leftExpr: "(a == b) = true", rightExpr: "a = b", tilt: "balanced", rule: "LawfulBEq Nat", note: "Certifies `==` matches mathematical `=`!" }
              ],
              stamp: "Lawful ✓"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Haskell's `Eq` (`BEq`) vs Dependent Propositional Equality (`Eq`)",
        takeaway:
          "Watch out for the naming swap from Haskell! Haskell's `Eq` class (`==`) is called `BEq` in Lean; Lean's `Eq` (`=`) is the inductive Martin-Löf identity type in `Prop`!",
        analogy: {
          world: "The Crucial Haskell ↔ Lean Naming Swap",
          setting:
            "Haskell `Eq` → Lean `BEq` (`Bool`); Martin-Löf `Id` → Lean `Eq` (`Prop`); `LawfulBEq` bridges the two!",
          icon: "scale",
          bridge: [
            { realLife: "Haskell `class Eq a`", inLean: "`class BEq α` (`==`)", familiar: "Boolean equality!" },
            { realLife: "Identity type `a ≡ b`", inLean: "`inductive Eq` (`=`)", familiar: "Propositional equality!" },
            { realLife: "Bridge class", inLean: "`LawfulBEq α`", familiar: "`(a == b) = true ↔ a = b`" }
          ]
        },
        steps: [
          {
            id: "f1",
            funTip: "Whenever you see `Ord` (`compare : α → α → Ordering`), it's the exact same pattern: `Ord` is computable runtime comparison, while `<` / `≤` (`LT`/`LE`) are `Prop` relations!",
            stepBadge: "1. Naming Swap",
            caption:
              "See the Haskell ↔ Lean mapping side by side — prevents 90% of beginner FP confusion!",
            durationMs: 2800,
            highlightCode: "example : compare 2 5 = Ordering.lt := rfl",
            leanCheck: "example : compare 2 5 = Ordering.lt ∧ (2 < 5) := ⟨rfl, by decide⟩",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell",
              toLang: "Lean 4",
              fromCode: "(==) :: Eq a => a -> a -> Bool\ncompare :: Ord a => a -> a -> Ordering",
              toCode: "(==) : [BEq α] → α → α → Bool\n(=)  : α → α → Prop  -- Math Eq!",
              mappings: [
                { fromTerm: "Haskell `Eq`", toTerm: "Lean `BEq`", note: "Boolean equality (`==`)", active: true },
                { fromTerm: "(No Haskell equiv)", toTerm: "Lean `Eq` (`=`)", note: "Propositional identity type in `Prop`!" }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Verify the `LawfulBEq` bridge between `(a == b) = true` and `a = b` on the balance scale!",
            durationMs: 3000,
            highlightCode: "example [BEq α] [LawfulBEq α] (a b : α) : (a == b) = true ↔ a = b := beq_iff_eq",
            leanCheck: "example {α : Type} [BEq α] [LawfulBEq α] (a b : α) : (a == b) = true ↔ a = b := beq_iff_eq",
            visual: {
              template: "balance-scale",
              title: "BRIDGING BEq AND Eq",
              leftPan: { label: "BEq (Bool)", expr: "(a == b) = true" },
              rightPan: { label: "Eq (Prop)", expr: "a = b" },
              initialTilt: "balanced",
              steps: [
                { id: "f2s", buttonLabel: "beq_iff_eq", leftExpr: "(a == b) = true", rightExpr: "a = b", tilt: "balanced", rule: "LawfulBEq", note: "Reflects runtime `==` cleanly into `=`!" }
              ],
              stamp: "Reflected ✓"
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Notice `Float` implements `BEq` WITHOUT `LawfulBEq` (because IEEE-754 `NaN == NaN` is `false` even though `NaN = NaN` by `rfl`!)!",
            durationMs: 2800,
            highlightCode: "-- Float has `BEq`, NOT `LawfulBEq` (NaN == NaN is false!)",
            leanCheck: "example (x : Float) : x = x := rfl",
            visual: {
              template: "bouncer-gate",
              title: "LawfulBEq CHECK",
              gateRule: "Requires `∀ a, (a == a) = true` & `(a == b) = true → a = b`",
              visitors: [
                { id: "fv1", name: "Nat / String / List Nat", badge: "LawfulBEq ✓", pass: true, verdict: "LAWFUL", reason: "`==` matches mathematical `=` on every value!" },
                { id: "fv2", name: "Float (IEEE-754)", badge: "NaN == NaN is false!", pass: false, verdict: "REJECTED", reason: "Violates reflexivity `a == a = true` on NaN!" }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Boolean Reflection (`BEq` + `LawfulBEq`) vs `DecidableEq`",
        takeaway:
          "`BEq` provides fast unbundled boolean equality (with optional `LawfulBEq` reflection), whereas `DecidableEq` bundles the decision algorithm directly with proofs of `a = b` or `a ≠ b`!",
        analogy: {
          world: "Unbundled `BEq` vs Bundled `DecidableEq`",
          setting:
            "Compare Coq's `eqb` + `eqb_eq` reflection (`BEq` + `LawfulBEq`) against `eq_dec` (`DecidableEq`) — Lean cleanly supports both!",
          icon: "scale",
          bridge: [
            { realLife: "Coq `eqb`", inLean: "`BEq` (`==`)", familiar: "Unbundled bool test" },
            { realLife: "Coq `eqb_eq`", inLean: "`LawfulBEq` (`beq_iff_eq`)", familiar: "Boolean reflection!" },
            { realLife: "Coq `eq_dec`", inLean: "`DecidableEq`", familiar: "Proof-carrying `sumbool`" }
          ]
        },
        steps: [
          {
            id: "p1",
            funTip: "If your type has `DecidableEq`, Lean automatically synthesizes BOTH `BEq` (`instBEqOfDecidableEq`) AND `LawfulBEq` for free!",
            stepBadge: "1. Reflection Bridge",
            caption:
              "Inspect how `DecidableEq` automatically yields `BEq` + `LawfulBEq`, whereas `BEq` alone carries zero proof obligations!",
            durationMs: 2800,
            highlightCode: "example (a b : Nat) (h : (a == b) = true) : a = b := eq_of_beq h",
            leanCheck: "example (a b : Nat) (h : (a == b) = true) : a = b := eq_of_beq h",
            visual: {
              template: "balance-scale",
              title: "BOOLEAN REFLECTION (eq_of_beq)",
              leftPan: { label: "Bool Witness", expr: "(a == b) = true" },
              rightPan: { label: "Leibniz Eq", expr: "a = b" },
              initialTilt: "balanced",
              steps: [
                { id: "p1s", buttonLabel: "eq_of_beq", leftExpr: "(a == b) = true", rightExpr: "a = b", tilt: "balanced", rule: "LawfulBEq", note: "Turns fast bool check into kernel equality!" }
              ],
              stamp: "Reflected ✓"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Compare `BEq`, `LawfulBEq`, and `DecidableEq` on the dial!",
            durationMs: 3000,
            highlightCode: "example : LawfulBEq (List Nat) := inferInstance",
            leanCheck: "example : LawfulBEq (List Nat) := inferInstance",
            visual: {
              template: "dependent-dial",
              title: "THREE EQUALITY TIERS",
              signature: "BEq → LawfulBEq ← DecidableEq",
              inputParam: "Class",
              cases: [
                { id: "pd1", inputValue: "BEq α", resultingType: "α → α → Bool", sampleOutput: "No proofs required", note: "Supports Float or custom equivalence keys.", role: "value", selected: true },
                { id: "pd2", inputValue: "LawfulBEq α", resultingType: "beq_iff_eq", sampleOutput: "Reflects `==` ↔ `=`", note: "Rewrites `(a == b) = true` in `simp`!", role: "type" },
                { id: "pd3", inputValue: "DecidableEq α", resultingType: "∀ a b, Decidable (a = b)", sampleOutput: "Implies BOTH!", note: "Powers `if h : a = b` and `by decide`!", role: "proof" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "With `LawfulBEq`, `simp` automatically turns `(a == a)` into `true` and `(a == b) = true` into `a = b`!",
            durationMs: 2800,
            highlightCode: "example (xs : List Nat) : (xs == xs) = true := by simp",
            leanCheck: "example (xs : List Nat) : (xs == xs) = true := by simp",
            visual: {
              template: "proof-board",
              scopeLabel: "LawfulBEq simp",
              hypotheses: [{ name: "xs", type: "List Nat" }],
              tactic: { name: "simp", note: "Uses beq_self_eq_true", active: true },
              goals: [{ expr: "(xs == xs) = true", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #24 — Ch. 3: `Hashable` Contract & Automatic `deriving`
   * ========================================================================= */
  {
    id: "fpil-ch3-hashable-deriving",
    conceptTag: "Hashable & deriving",
    summary:
      "Coat-check law: if two items are equal under `==` (`BEq`), they MUST receive the exact same hash ticket (`hash a == hash b`)! Even better, `deriving BEq, Hashable, Repr` stamps consistent instances automatically!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Overloading-and-Type-Classes/Standard-Classes/",
      sectionId: "hashing",
      quoteExact:
        "If two values are considered equal according to a BEq instance for their type, then they should have the same hashes.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Coat-Check Ticket Law (`Hashable`) + Auto-Stamp Press (`deriving`)",
        takeaway:
          "If two coats count as identical (`a == b`), the coat-check machine (`hash`) MUST hang them on the SAME ticket hook — and `mixHash` + `deriving BEq, Hashable` builds it automatically with zero copy-paste!",
        analogy: {
          world: "Coat-Check Hook Machine & Auto-Stamp Press",
          setting:
            "Equal coats (`a == b`) MUST get the same hook number (`hash a == hash b`) or a hash table will lose your coat! Adding `deriving BEq, Hashable, Repr` presses matching instances automatically!",
          icon: "scale",
          bridge: [
            { realLife: "Coat-check hook number", inLean: "`hash x : UInt64` (`Hashable`)" },
            { realLife: "Equal coats ⇒ same hook!", inLean: "`a == b → hash a == hash b`" },
            { realLife: "Auto-stamp press", inLean: "`deriving BEq, Hashable, Repr`" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Check the coat-check law on the balance scale! Equal items MUST match hashes (while two DIFFERENT items are allowed to share a hook — that's just a harmless hash collision!).",
            durationMs: 2800,
            highlightCode:
              "structure Point where\n  x : Nat\n  y : Nat\n  deriving BEq, Hashable, Repr",
            leanCheck:
              "structure PtH1 where\n  x : Nat\n  y : Nat\n  deriving BEq, Hashable, Repr\nexample : (PtH1.mk 2 3 == ⟨2, 3⟩) = true ∧ hash (PtH1.mk 2 3) = hash (PtH1.mk 2 3) := ⟨rfl, rfl⟩",
            funTip:
              "Write `deriving BEq, Hashable, Repr` at the bottom of your `structure` or `inductive` and Lean writes all three boilerplate instances for you!",
            visual: {
              template: "balance-scale",
              title: "THE COAT-CHECK HASH CONTRACT",
              leftPan: { label: "If a == b", expr: "hash a" },
              rightPan: { label: "Must match!", expr: "hash b" },
              initialTilt: "balanced",
              steps: [
                { id: "h1", buttonLabel: "Same item (a == b)", leftExpr: "hash (2, 3)", rightExpr: "hash (2, 3)", tilt: "balanced", rule: "Required!", note: "Equal items MUST get identical hash hooks!" }
              ],
              stamp: "Contract ✓"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Test different custom `Hashable` designs at the coat-check bouncer! Using `mixHash` on the same fields `BEq` compares passes; hashing a field `BEq` ignores breaks the law!",
            durationMs: 3000,
            highlightCode: "local instance : Hashable Point where\n  hash p := mixHash (hash p.x) (hash p.y)",
            leanCheck:
              "structure PtH2 where\n  x : Nat\n  y : Nat\nlocal instance : Hashable PtH2 := ⟨fun p => mixHash (hash p.x) (hash p.y)⟩\nexample : hash (PtH2.mk 1 2) = mixHash (hash 1) (hash 2) := rfl",
            visual: {
              template: "bouncer-gate",
              title: "COAT-CHECK CONTRACT INSPECTOR",
              gateRule: "a == b MUST imply hash a == hash b!",
              scannerLabel: "Hash Law",
              visitors: [
                { id: "v1", name: "mixHash (hash x) (hash y)", badge: "Same fields as BEq", pass: true, verdict: "SAFE", reason: "Equal points always produce identical UInt64!" },
                { id: "v2", name: "Hash ignored timestamp!", badge: "BEq ignores time!", pass: false, verdict: "BROKEN", reason: "Two == values get different hooks → lost in HashMap!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "For recursive datatypes like trees, combine a constructor tag (`0`, `1`) with child hashes via `mixHash` — or just add `deriving Hashable`!",
            durationMs: 2800,
            highlightCode: "inductive Tree (α : Type) | leaf | node (l : Tree α) (v : α) (r : Tree α)\n  deriving BEq, Hashable",
            leanCheck:
              "inductive TreeH3 (α : Type) | leaf | node (l : TreeH3 α) (v : α) (r : TreeH3 α)\n  deriving BEq, Hashable\nexample : (TreeH3.node .leaf 5 .leaf == .node .leaf 5 .leaf) = true := rfl",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "AUTO-STAMP PRESS (deriving)",
              machineLabel: "deriving BEq, Hashable, Repr",
              slots: [
                { id: "s1", coinLabel: "structure Point", outputLabel: "3 instances!", outputType: "Zero boilerplate", chuteShape: "box", note: "Generates BEq, Hashable, and Repr cleanly!" },
                { id: "s2", coinLabel: "inductive Tree α", outputLabel: "Recursive hash!", outputType: "Uses mixHash", chuteShape: "gem", note: "Handles recursive constructors automatically!" }
              ],
              activeSlot: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Java's `equals`/`hashCode` Contract + Rust's `#[derive(PartialEq, Hash)]`",
        takeaway:
          "Every Java/C#/Rust dev knows `a.equals(b) ⇒ a.hashCode() == b.hashCode()`! Lean uses `Hashable` (`UInt64` + `mixHash`) and generates matching instances cleanly with `deriving BEq, Hashable, Repr`!",
        analogy: {
          world: "Java `equals`/`hashCode` + Rust `#[derive]`",
          setting:
            "Never hand-write mismatched `equals` and `hashCode` again — `deriving BEq, Hashable` guarantees structural consistency automatically!",
          icon: "scale",
          bridge: [
            { realLife: "Java `hashCode()`", inLean: "`Hashable.hash : α → UInt64`", familiar: "64-bit hash combining `mixHash`" },
            { realLife: "`equals` ⇒ `hashCode`", inLean: "`a == b → hash a == hash b`", familiar: "HashMap invariant!" },
            { realLife: "Rust `#[derive(...)]`", inLean: "`deriving BEq, Hashable, Repr`", familiar: "Zero manual boilerplate!" }
          ]
        },
        steps: [
          {
            id: "o1",
            funTip: "Need to derive an instance AFTER declaring a type (e.g. for an imported type)? Write standalone `deriving instance BEq, Hashable for MyType`!",
            stepBadge: "1. Contract Check",
            caption:
              "Inspect the `equals`/`hashCode` bouncer: overriding `BEq` to ignore a field (like `id` only) requires matching your `Hashable` to hash ONLY `id` too!",
            durationMs: 2800,
            highlightCode: "structure User where\n  id : Nat\n  name : String\n  deriving BEq, Hashable",
            leanCheck:
              "structure UserO1 where\n  id : Nat\n  name : String\n  deriving BEq, Hashable\nexample : hash (UserO1.mk 1 \"Ada\") = hash (UserO1.mk 1 \"Ada\") := rfl",
            visual: {
              template: "bouncer-gate",
              title: "EQUALS / HASHCODE INVARIANT",
              gateRule: "Fields hashed must be a subset of fields compared by BEq",
              visitors: [
                { id: "ov1", name: "deriving BEq, Hashable", badge: "Both check id & name", pass: true, verdict: "CONSISTENT", reason: "Auto-derived instances always agree!" },
                { id: "ov2", name: "BEq on id; Hash on name", badge: "Mismatch!", pass: false, verdict: "BUGGY", reason: "Equal users hash differently → broken HashMap lookup!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Watch `mixHash` combine multiple fields into a well-distributed `UInt64` hash.",
            durationMs: 3000,
            highlightCode: "mixHash (hash u.id) (hash u.name) : UInt64",
            leanCheck: "example : mixHash (hash 1) (hash \"a\") = mixHash (hash 1) (hash \"a\") := rfl",
            visual: {
              template: "balance-scale",
              title: "DETERMINISTIC mixHash",
              leftPan: { label: "User A", expr: "hash ⟨1, \"Ada\"⟩" },
              rightPan: { label: "User B", expr: "hash ⟨1, \"Ada\"⟩" },
              initialTilt: "balanced",
              steps: [
                { id: "o2s", buttonLabel: "Compare", leftExpr: "mixHash 1 \"Ada\"", rightExpr: "mixHash 1 \"Ada\"", tilt: "balanced", rule: "Deterministic", note: "Same fields ⇒ identical UInt64!" }
              ],
              stamp: "HashMap Safe ✓"
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Standalone `deriving instance ... for MyType` lets you attach derived instances cleanly in a separate file or section too!",
            durationMs: 2800,
            highlightCode: "structure Tag where code : Nat\nderiving instance BEq, Hashable, Repr for Tag",
            leanCheck: "structure TagO3 where\n  code : Nat\nderiving instance BEq, Hashable, Repr for TagO3\nexample : (TagO3.mk 7 == ⟨7⟩) = true := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "st", label: "deriving instance", typeBadge: "Standalone", value: "Works anywhere!", role: "type", highlight: true }
              ],
              callout: "Clean separation between data declarations and derived instances!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Extensible `deriving` Handlers & `mixHash` Combinators",
        takeaway:
          "Lean's `deriving` isn't hardcoded to a fixed list like Haskell98 — it's an extensible metaprogramming registry (`registerDerivingHandler`) supporting `BEq`, `Hashable`, `Repr`, `DecidableEq`, `Inhabited`, and custom user classes!",
        analogy: {
          world: "Extensible Metaprogrammed Deriving",
          setting:
            "Every `deriving` handler is a Lean metaprogram inspecting the inductive's constructors and emitting verified Lean code!",
          icon: "scale",
          bridge: [
            { realLife: "Hash combinator", inLean: "`mixHash : UInt64 → UInt64 → UInt64`", familiar: "Like Haskell `hashWithSalt`" },
            { realLife: "Built-in handlers", inLean: "`BEq`, `Hashable`, `Repr`, `DecidableEq`", familiar: "Haskell `deriving`" },
            { realLife: "Extensible!", inLean: "User-defined deriving handlers", familiar: "Zero GHC plugin hacks!" }
          ]
        },
        steps: [
          {
            id: "f1",
            funTip: "Whenever a parameterized type `Box α` has `deriving Hashable`, Lean automatically generates a conditional `instance [Hashable α] : Hashable (Box α)`!",
            stepBadge: "1. Conditional Deriving",
            caption:
              "Deriving `Hashable` on a polymorphic `Box α` automatically synthesizes `[Hashable α] → Hashable (Box α)`!",
            durationMs: 2800,
            highlightCode: "structure Box (α : Type) where val : α deriving BEq, Hashable",
            leanCheck:
              "structure BoxF1 (α : Type) where\n  val : α\n  deriving BEq, Hashable\nexample : (BoxF1.mk [1, 2] == ⟨[1, 2]⟩) = true := rfl",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "POLYMORPHIC DERIVING",
              machineLabel: "deriving Hashable",
              slots: [
                { id: "fs1", coinLabel: "Box α", outputLabel: "[Hashable α] → Hashable (Box α)", outputType: "Conditional!", chuteShape: "gem", note: "Automatically chains with List, Nat, String!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Check how `mixHash` distinguishes constructor tags (`0` vs `1`) so `.inl 0` and `.inr 0` don't collide!",
            durationMs: 3000,
            highlightCode: "local instance [Hashable α] [Hashable β] : Hashable (α ⊕ β) where\n  hash | .inl a => mixHash 0 (hash a) | .inr b => mixHash 1 (hash b)",
            leanCheck:
              "inductive MySumF2 (α β : Type) | left (a : α) | right (b : β)\nlocal instance [Hashable α] [Hashable β] : Hashable (MySumF2 α β) :=\n  ⟨fun | .left a => mixHash 0 (hash a) | .right b => mixHash 1 (hash b)⟩\nexample : hash (MySumF2.left (0 : Nat) : MySumF2 Nat Nat) = mixHash 0 (hash (0 : Nat)) ∧ hash (MySumF2.right (0 : Nat) : MySumF2 Nat Nat) = mixHash 1 (hash (0 : Nat)) := ⟨rfl, rfl⟩",
            visual: {
              template: "balance-scale",
              title: "CONSTRUCTOR TAG SALTING",
              leftPan: { label: "left 0", expr: "mixHash 0 (hash 0)" },
              rightPan: { label: "right 0", expr: "mixHash 1 (hash 0)" },
              initialTilt: "left",
              steps: [
                { id: "f2s", buttonLabel: "Compare tags", leftExpr: "Distinct UInt64 #1", rightExpr: "Distinct UInt64 #2", tilt: "right", rule: "Tag salt 0 ≠ 1", note: "Salting tags avoids systematic sum collisions!" }
              ],
              stamp: "Low Collisions ✓"
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Notice `deriving` emits regular Lean instances — so `Hashable` and `BEq` remain 100% transparent to proofs too!",
            durationMs: 2800,
            highlightCode: "example : hash (42 : Nat) = hash 42 := rfl",
            leanCheck: "example : hash (42 : Nat) = hash 42 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "tr", label: "Derived Code", typeBadge: "Transparent", value: "Checked by kernel like manual code!", role: "proof", highlight: true }
              ],
              callout: "Deriving never bypasses type-checking — zero trust gap!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Proving `LawfulHashable` (`a == b → hash a = hash b`) & Checked Deriving",
        takeaway:
          "Because `deriving` emits real Lean terms verified by the kernel (never unchecked macros), and `LawfulBEq` + `LawfulHashable` formalize the hash-congruence law, even hash-table correctness is machine-verifiable!",
        analogy: {
          world: "Formalized Hash-Congruence Invariant",
          setting:
            "`a == b = true → hash a = hash b` is a first-class Lean `Prop` (`LawfulHashable`) proved trivially by `congrArg hash` whenever `LawfulBEq` holds!",
          icon: "scale",
          bridge: [
            { realLife: "Hash congruence", inLean: "`a == b = true → hash a = hash b`", familiar: "Formal `HashMap` invariant" },
            { realLife: "Free from `LawfulBEq`!", inLean: "`congrArg hash (eq_of_beq h)`", familiar: "1-line universal proof!" },
            { realLife: "Kernel-checked deriving", inLean: "Zero trusted codegen", familiar: "Soundness preserved!" }
          ]
        },
        steps: [
          {
            id: "p1",
            funTip: "Whenever `LawfulBEq α` holds (`(a == b) = true → a = b`), EVERY pure `Hashable α` function automatically obeys the hash law by `congrArg hash`!",
            stepBadge: "1. Universal 1-Liner",
            caption:
              "Watch how `LawfulBEq` proves the hash-congruence law for ANY `Hashable` instance in ONE line via `congrArg hash`!",
            durationMs: 2800,
            highlightCode: "theorem hash_respects [BEq α] [LawfulBEq α] [Hashable α] {a b : α} (h : (a == b) = true) :\n  hash a = hash b := congrArg hash (eq_of_beq h)",
            leanCheck:
              "theorem hash_respectsP1 {α : Type} [BEq α] [LawfulBEq α] [Hashable α] {a b : α} (h : (a == b) = true) :\n  hash a = hash b := congrArg hash (eq_of_beq h)",
            visual: {
              template: "balance-scale",
              title: "PROVED FROM LawfulBEq IN 1 LINE",
              leftPan: { label: "a == b = true", expr: "eq_of_beq ⇒ a = b" },
              rightPan: { label: "congrArg hash", expr: "hash a = hash b" },
              initialTilt: "balanced",
              steps: [
                { id: "p1s", buttonLabel: "Apply congrArg", leftExpr: "hash a", rightExpr: "hash b", tilt: "balanced", rule: "Leibniz congruence", note: "Pure functions automatically respect `=`!" }
              ],
              stamp: "QED ✓"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Test when custom non-`Eq` `BEq` (like quotient/setoid equality on rational fractions `1/2 == 2/4`) requires a genuine manual hash-law proof!",
            durationMs: 3000,
            highlightCode: "-- If 1/2 == 2/4, hash must normalize before hashing!",
            leanCheck:
              "structure Mod2P2 where\n  val : Nat\nlocal instance : BEq Mod2P2 := ⟨fun a b => a.val % 2 == b.val % 2⟩\nlocal instance : Hashable Mod2P2 := ⟨fun a => hash (a.val % 2)⟩\nexample (a b : Mod2P2) (h : (a == b) = true) : hash a = hash b := by simp [BEq.beq, hash] at h ⊢; rw [h]",
            visual: {
              template: "bouncer-gate",
              title: "CUSTOM QUOTIENT BEq HASH CHECK",
              gateRule: "For `Mod2` (a.val % 2 == b.val % 2), hash must normalize mod 2!",
              visitors: [
                { id: "pv1", name: "hash (a.val % 2)", badge: "Normalized!", pass: true, verdict: "PROVED", reason: "2 == 4 and hash 2 = hash 0 = hash 4!" },
                { id: "pv2", name: "hash a.val (raw)", badge: "Unnormalized!", pass: false, verdict: "VIOLATES", reason: "2 == 4 yet hash 2 ≠ hash 4!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Deriving `DecidableEq` + `Hashable` gives you full `LawfulBEq` + hash congruence automatically on algebraic structs!",
            durationMs: 2800,
            highlightCode: "structure Pair where a : Nat; b : Nat deriving DecidableEq, Hashable",
            leanCheck: "structure PairP3 where\n  a : Nat\n  b : Nat\n  deriving DecidableEq, Hashable\nexample (x y : PairP3) (h : (x == y) = true) : hash x = hash y := congrArg hash (eq_of_beq h)",
            visual: {
              template: "proof-board",
              scopeLabel: "Derived Congruence",
              hypotheses: [{ name: "h", type: "(x == y) = true", used: true }],
              tactic: { name: "exact congrArg hash (eq_of_beq h)", active: true },
              goals: [{ expr: "hash x = hash y", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #25 — Ch. 3: `Functor` (`<$>` / `map`)
   * ========================================================================= */
  {
    id: "fpil-ch3-functor-map",
    conceptTag: "Functor (<$> / map)",
    summary:
      "A `Functor` is any container (`List`, `Option`, `NonEmptyList`, `Tree`) that lets you spray-paint EVERY item inside with `f <$> box` (`Functor.map`) WITHOUT changing the container's shape!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Overloading-and-Type-Classes/Standard-Classes/",
      sectionId: "Functor",
      quoteExact:
        "A polymorphic type is a functor if it has an overload for a function named map that transforms every element",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Spray-Painting Every Apple Inside a Crate (`f <$> crate`)",
        takeaway:
          "Hand `Functor.map` (`<$>`) a paintbrush function and a crate (`List`, `Option`, `Tree`): it paints EVERY element inside while keeping the crate's exact shape, length, and empty spots untouched!",
        analogy: {
          world: "Magic Crate Spray-Painter (`<$>`)",
          setting:
            "Roll a crate of apples (`[1, 2, 3]`), a gift box (`some 5`), or an empty box (`none`) through the `<$>` spray booth — contents transform, container shape NEVER changes!",
          icon: "vending",
          bridge: [
            { realLife: "Paintbrush function", inLean: "`(· * 10)`" },
            { realLife: "Spray-paint the crate!", inLean: "`(· * 10) <$> [1, 2, 3]`" },
            { realLife: "Shape stays identical!", inLean: "3 apples stay 3; `none` stays `none`!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Feed different containers into the `<$>` spray-paint machine! Watch `List`, `Option`, and `none` transform every item inside while keeping exact container shape!",
            durationMs: 2800,
            highlightCode:
              "#eval (· * 10) <$> [1, 2, 3]   -- [10, 20, 30]\n#eval (· * 10) <$> some 5      -- some 50\n#eval (· * 10) <$> none        -- none",
            leanCheck:
              "example : ((· * 10) <$> [1, 2, 3]) = [10, 20, 30] := rfl\nexample : ((· * 10) <$> some 5) = some 50 := rfl\nexample : ((· * 10) <$> (none : Option Nat)) = none := rfl",
            funTip:
              "Wait — why is `Functor` written `class Functor (f : Type → Type)`? Because `List` and `Option` are container BLUEPRINTS (waiting for an element type like `Nat`), not plain types!",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "CRATE SPRAY-PAINT BOOTH (<$>)",
              machineLabel: "(· * 10) <$> box",
              slots: [
                { id: "s1", coinLabel: "[1, 2, 3]", outputLabel: "[10, 20, 30]", outputType: "Same length 3!", chuteShape: "box", note: "Paints every item in the list!" },
                { id: "s2", coinLabel: "some 5", outputLabel: "some 50", outputType: "Still `some`!", chuteShape: "capsule", note: "Opens gift box, paints 5 → 50, re-wraps!" },
                { id: "s3", coinLabel: "none", outputLabel: "none", outputType: "Still `none`!", chuteShape: "ticket", note: "Empty box passes through cleanly!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Click inputs on the interactive pipe to transform a custom `PPoint` container via `Functor PPoint`!",
            durationMs: 3000,
            highlightCode: "local instance : Functor PPoint where map f p := ⟨f p.x, f p.y⟩\n#eval (· + 1) <$> PPoint.mk 2 5  -- ⟨3, 6⟩!",
            leanCheck:
              "structure PPointF2 (α : Type) where\n  x : α\n  y : α\nlocal instance : Functor PPointF2 where map f p := ⟨f p.x, f p.y⟩\nexample : ((· + 1) <$> PPointF2.mk 2 5) = ⟨3, 6⟩ := rfl",
            visual: {
              template: "function-pipe",
              machineName: "Functor.map (PPoint)",
              machineSignature: "(· + 1) <$> PPoint Nat",
              input: { label: "⟨2, 5⟩", type: "PPoint Nat", stage: "entering" },
              stages: [
                { label: "Paint x & y", sublabel: "⟨f x, f y⟩", active: true, role: "value" }
              ],
              output: { label: "⟨3, 6⟩", type: "PPoint Nat", visible: true, role: "value" },
              interactiveInputs: [
                { label: "⟨2, 5⟩", result: "⟨3, 6⟩", note: "Both coordinates bumped by +1!" },
                { label: "⟨0, 9⟩", result: "⟨1, 10⟩", note: "Container stays a 2D PPoint!" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Every honest `Functor` obeys 2 simple rules: painting with 'do nothing' (`id`) leaves the crate unchanged, and painting twice equals mixing both paints first!",
            durationMs: 2800,
            highlightCode: "example (xs : List Nat) : (id <$> xs) = xs := by simp [Functor.map]",
            leanCheck: "example (xs : List Nat) : (id <$> xs) = xs := by simp [Functor.map]",
            visual: {
              template: "balance-scale",
              title: "THE 2 FUNCTOR LAWS",
              leftPan: { label: "No-op Paint", expr: "id <$> xs" },
              rightPan: { label: "Unchanged", expr: "xs" },
              initialTilt: "balanced",
              steps: [
                { id: "l1", buttonLabel: "1. Identity", leftExpr: "id <$> xs", rightExpr: "xs", tilt: "balanced", rule: "id_map", note: "Never reverses or drops elements!" },
                { id: "l2", buttonLabel: "2. Fusion", leftExpr: "g <$> (f <$> xs)", rightExpr: "(g ∘ f) <$> xs", tilt: "balanced", rule: "comp_map", note: "Two passes = one fused pass!" }
              ],
              stamp: "LawfulFunctor ✓"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Unified `.map()` Across `List`, `Optional`, `Result`, & Custom Containers!",
        takeaway:
          "Java `Stream.map`, `Optional.map`, and JS `Array.map` are separate unrelated methods — Lean's `Functor` unifies ALL of them under one generic `<$>` (`Functor.map`) so you can write container-agnostic transformations!",
        analogy: {
          world: "Higher-Kinded `IMappable<F<_>>` Interface",
          setting:
            "Write ONE function `def bumpAll [Functor f] (xs : f Nat) : f Nat := (· + 1) <$> xs` and call it on `List`, `Option`, `Array`, `Except`, and your own `Tree`!",
          icon: "vending",
          bridge: [
            { realLife: "Container `.map(fn)`", inLean: "`f <$> container`", familiar: "Unified `List`/`Optional` `.map`" },
            { realLife: "Type constructor `F<_>`", inLean: "`f : Type → Type`", familiar: "Higher-kinded generic!" },
            { realLife: "One helper for ALL", inLean: "`def bumpAll [Functor f]`", familiar: "Impossible in Java/TS!" }
          ]
        },
        steps: [
          {
            id: "o1",
            funTip: "Java, C#, and TypeScript can't abstract over `F<_>` cleanly — Lean's `f : Type → Type` handles higher-kinded generics effortlessly!",
            stepBadge: "1. Higher-Kinded Power",
            caption:
              "Feed `List`, `Option`, AND `Except` into ONE single `bumpAll [Functor f]` function!",
            durationMs: 2800,
            highlightCode: "def bumpAll [Functor f] (xs : f Nat) : f Nat := (· + 1) <$> xs",
            leanCheck:
              "def bumpAllO1 [Functor f] (xs : f Nat) : f Nat := (· + 1) <$> xs\nexample : bumpAllO1 [1, 2] = [2, 3] ∧ bumpAllO1 (some 9) = some 10 := ⟨rfl, rfl⟩",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "ONE bumpAll [Functor f]",
              machineLabel: "(· + 1) <$> xs",
              slots: [
                { id: "o1a", coinLabel: "[1, 2] : List", outputLabel: "[2, 3]", outputType: "List Nat", chuteShape: "box", note: "Same function works on List!" },
                { id: "o1b", coinLabel: "some 9 : Option", outputLabel: "some 10", outputType: "Option Nat", chuteShape: "capsule", note: "Same function works on Option!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Test `Functor.mapConst` (`Functor.mapConst a box`) which replaces every element inside a container with a constant `a` while preserving shape!",
            durationMs: 3000,
            highlightCode: "example : Functor.mapConst 0 [\"a\", \"b\", \"c\"] = [0, 0, 0] := rfl",
            leanCheck: "example : Functor.mapConst 0 [\"a\", \"b\", \"c\"] = [0, 0, 0] := rfl",
            visual: {
              template: "function-pipe",
              machineName: "Functor.mapConst",
              machineSignature: "Functor.mapConst 0 [\"a\", \"b\", \"c\"]",
              input: { label: "[\"a\", \"b\", \"c\"]", type: "List String", stage: "entering" },
              stages: [{ label: "Replace values", sublabel: "Keep length = 3", active: true, role: "type" }],
              output: { label: "[0, 0, 0]", type: "List Nat", visible: true, role: "value" },
              interactiveInputs: [
                { label: "[\"a\", \"b\"]", result: "[0, 0]" },
                { label: "[]", result: "[]" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Fusion law `(g ∘ f) <$> xs = g <$> (f <$> xs)` guarantees combining two `.map` passes produces identical output in a single pass!",
            durationMs: 2800,
            highlightCode: "example (xs : List Nat) : ((· * 2) <$> ((· + 1) <$> xs)) = ((fun x => (x + 1) * 2) <$> xs) := by simp [Functor.map, Function.comp_def]",
            leanCheck: "example (xs : List Nat) : ((· * 2) <$> ((· + 1) <$> xs)) = ((fun x => (x + 1) * 2) <$> xs) := by simp [Functor.map, Function.comp_def]",
            visual: {
              template: "balance-scale",
              title: "MAP FUSION OPTIMIZATION",
              leftPan: { label: "2 Loops", expr: "g <$> (f <$> xs)" },
              rightPan: { label: "1 Fused Loop", expr: "(g ∘ f) <$> xs" },
              initialTilt: "balanced",
              steps: [
                { id: "o3s", buttonLabel: "Fuse!", leftExpr: "(g ∘ f) <$> xs", rightExpr: "(g ∘ f) <$> xs", tilt: "balanced", rule: "comp_map", note: "Mathematically equivalent!" }
              ],
              stamp: "Fused ✓"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Covariant Endofunctors (`<$>`, `mapConst`) & Structure-Preserving `LawfulFunctor`",
        takeaway:
          "Lean's `Functor` defines `map` (`<$>`) and an overridable default `mapConst`, paired with machine-checked `LawfulFunctor` (`id_map`, `comp_map`) — preventing shape-mutating bogus `Functor` instances!",
        analogy: {
          world: "Machine-Checked Endofunctor (`LawfulFunctor`)",
          setting:
            "Unlike Haskell where `fmap f xs = reverse (map f xs)` compiles silently, Lean's `LawfulFunctor` rejects any `map` that alters structure!",
          icon: "vending",
          bridge: [
            { realLife: "Haskell `fmap`", inLean: "`Functor.map` (`<$>`)", familiar: "Covariant mapping" },
            { realLife: "Default `mapConst`", inLean: "`a <$ x`", familiar: "Overrideable fast path" },
            { realLife: "Checked laws", inLean: "`LawfulFunctor f`", familiar: "`id_map` & `comp_map`" }
          ]
        },
        steps: [
          {
            id: "f1",
            funTip: "Notice why `a <$ x` is a field of `Functor` with a default `map (Function.const _ a) x`: containers like `Const` or `Proxy` can override `mapConst` to run in O(1)!",
            stepBadge: "1. Structure Preservation",
            caption:
              "Check which `Functor List` definitions pass `LawfulFunctor` at the bouncer gate!",
            durationMs: 2800,
            highlightCode: "example : LawfulFunctor Option := inferInstance",
            leanCheck: "example : LawfulFunctor Option := inferInstance\nexample : LawfulFunctor (Except String) := inferInstance",
            visual: {
              template: "bouncer-gate",
              title: "LawfulFunctor CONTRACT GATE",
              gateRule: "Must preserve identity (`id <$> x = x`) & composition",
              visitors: [
                { id: "fv1", name: "List.map", badge: "Preserves order!", pass: true, verdict: "LAWFUL", reason: "`id <$> [1, 2] = [1, 2]` — shape untouched!" },
                { id: "fv2", name: "reverse ∘ List.map", badge: "Flips order!", pass: false, verdict: "ILLEGAL", reason: "`id <$> [1, 2] = [2, 1] ≠ [1, 2]` — breaks id_map!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Run `Functor.map` across a custom `NonEmptyList` in the interactive pipe!",
            durationMs: 3000,
            highlightCode: "local instance : Functor NonEmptyList where map f xs := ⟨f xs.head, f <$> xs.tail⟩",
            leanCheck:
              "structure NELF2 (α : Type) where\n  head : α\n  tail : List α\nlocal instance : Functor NELF2 where map f xs := ⟨f xs.head, f <$> xs.tail⟩\nexample : ((· * 2) <$> NELF2.mk 3 [4, 5]) = ⟨6, [8, 10]⟩ := rfl",
            visual: {
              template: "function-pipe",
              machineName: "Functor NonEmptyList",
              machineSignature: "(· * 2) <$> NonEmptyList Nat",
              input: { label: "⟨3, [4, 5]⟩", type: "NonEmptyList", stage: "entering" },
              stages: [{ label: "Map head & tail", sublabel: "⟨f h, f <$> t⟩", active: true, role: "value" }],
              output: { label: "⟨6, [8, 10]⟩", type: "NonEmptyList", visible: true, role: "value" },
              interactiveInputs: [
                { label: "⟨3, [4, 5]⟩", result: "⟨6, [8, 10]⟩" },
                { label: "⟨1, []⟩", result: "⟨2, []⟩" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Note `Functor.map` is also universe-polymorphic (`Type u → Type v`), working seamlessly across universe levels!",
            durationMs: 2800,
            highlightCode: "#check @Functor.map",
            leanCheck: "#check @Functor.map\nexample (f g : Nat → Nat) (x : Option Nat) : (g <$> (f <$> x)) = ((g ∘ f) <$> x) := by cases x <;> rfl",
            visual: {
              template: "balance-scale",
              title: "COMPOSITION LAW ON Option",
              leftPan: { label: "Nested", expr: "g <$> (f <$> x)" },
              rightPan: { label: "Composed", expr: "(g ∘ f) <$> x" },
              initialTilt: "balanced",
              steps: [
                { id: "f3s", buttonLabel: "cases x <;> rfl", leftExpr: "(g ∘ f) <$> x", rightExpr: "(g ∘ f) <$> x", tilt: "balanced", rule: "comp_map", note: "Both none and some cases match by rfl!" }
              ],
              stamp: "Proved ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Proving `LawfulFunctor` (`id_map`, `comp_map`, `map_const`)",
        takeaway:
          "Verifying `LawfulFunctor F` requires discharging 3 clean equational obligations (`map_const`, `id_map`, `comp_map`), immediately unlocking `@[simp]` functor fusion across all proofs over `F`!",
        analogy: {
          world: "Functoriality Proof Obligations",
          setting:
            "Every `LawfulFunctor` proof turns `id <$> x` and `g <$> (f <$> x)` into automatic `simp` normal forms!",
          icon: "vending",
          bridge: [
            { realLife: "Obligation 1", inLean: "`map_const`", familiar: "Usually `rfl`" },
            { realLife: "Obligation 2", inLean: "`id_map`", familiar: "`id <$> x = x`" },
            { realLife: "Obligation 3", inLean: "`comp_map`", familiar: "`(g ∘ f) <$> x = g <$> f <$> x`" }
          ]
        },
        steps: [
          {
            id: "p1",
            funTip: "When `mapConst` uses the default implementation, `map_const := fun _ _ => rfl` closes automatically!",
            stepBadge: "1. Prove LawfulFunctor",
            caption:
              "Prove all 3 `LawfulFunctor` laws for a custom `Box α` container right inside Lean 4 Core!",
            durationMs: 2800,
            highlightCode: "local instance : LawfulFunctor Box where\n  map_const := rfl; id_map _ := rfl; comp_map _ _ _ := rfl",
            leanCheck:
              "structure BoxP1 (α : Type) where\n  val : α\nlocal instance : Functor BoxP1 where map f b := ⟨f b.val⟩\nlocal instance : LawfulFunctor BoxP1 where\n  map_const := rfl\n  id_map _ := rfl\n  comp_map _ _ _ := rfl\nexample (b : BoxP1 Nat) : (id <$> b) = b := by simp",
            visual: {
              template: "balance-scale",
              title: "ALL 3 LawfulFunctor LAWS",
              leftPan: { label: "id <$> b", expr: "⟨id b.val⟩" },
              rightPan: { label: "b", expr: "⟨b.val⟩" },
              initialTilt: "balanced",
              steps: [
                { id: "p1s", buttonLabel: "Verify Box", leftExpr: "b", rightExpr: "b", tilt: "balanced", rule: "Structure η + rfl", note: "All 3 laws hold definitionally by rfl!" }
              ],
              stamp: "LawfulFunctor ✓"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect how `LawfulFunctor` fires automatically in `by simp` for ANY lawful functor `F`!",
            durationMs: 3000,
            highlightCode: "example [Functor F] [LawfulFunctor F] (x : F Nat) : ((· + 1) <$> (id <$> x)) = ((· + 1) <$> x) := by simp",
            leanCheck: "example {F : Type → Type} [Functor F] [LawfulFunctor F] (x : F Nat) : ((· + 1) <$> (id <$> x)) = ((· + 1) <$> x) := by simp",
            visual: {
              template: "rewrite-lens",
              title: "GENERIC simp FUSION",
              steps: [
                { id: "pr1", actionLabel: "Goal", ruleNote: "Arbitrary `[LawfulFunctor F]`", beforeExpr: "(· + 1) <$> (id <$> x)", focusExpr: "id <$> x", afterExpr: "Apply id_map!", status: "start" },
                { id: "pr2", actionLabel: "by simp", ruleNote: "Normalized!", beforeExpr: "(· + 1) <$> x", focusExpr: "Matches RHS", afterExpr: "QED ✓", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Every `LawfulMonad` extends `LawfulApplicative` which extends `LawfulFunctor` — one coherent verified hierarchy!",
            durationMs: 2800,
            highlightCode: "example [Monad m] [LawfulMonad m] : LawfulFunctor m := inferInstance",
            leanCheck: "example {m : Type → Type} [Monad m] [LawfulMonad m] : LawfulFunctor m := inferInstance",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "lf", label: "LawfulFunctor", typeBadge: "Base", role: "type" },
                { id: "lm", label: "LawfulMonad", typeBadge: "Extends all!", value: "Auto-synthesizes LawfulFunctor!", role: "proof", highlight: true }
              ],
              arrows: [{ from: "lf", to: "lm" }]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #26 — Ch. 3: `CoeSort` (Using a Value Directly as a Type)
   * ========================================================================= */
  {
    id: "fpil-ch3-coesort-coedep",
    conceptTag: "CoeSort (Value as Type)",
    summary:
      "`CoeSort` lets a data value (like a `Monoid` suitcase) stand directly for a Type (`x : M` instead of `x : M.Carrier`) whenever Lean expects a `Sort` (`Type` or `Prop`)!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Overloading-and-Type-Classes/Coercions/",
      sectionId: "CoeSort",
      quoteExact:
        "The CoeSort class is just like the Coe class, with the exception that the target of the coercion must be a sort",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Calling a Club by Its Member Roster (`CoeSort`)",
        takeaway:
          "Instead of awkwardly saying 'Alice is a member of `club.Carrier`', `CoeSort` lets you say 'Alice is in `club`' (`a : M`) — Lean quietly plugs in `M.Carrier` wherever a Type is expected!",
        analogy: {
          world: "Club Name Standing for Its Member Roster",
          setting:
            "A `Monoid` is a club carrying a member type (`Carrier`), a neutral badge (`neutral`), and a combine rule (`op`). `CoeSort` lets you write `(x : M)` right in type annotations!",
          icon: "socket",
          bridge: [
            { realLife: "Club suitcase `M`", inLean: "`structure Monoid`" },
            { realLife: "Roster inside suitcase", inLean: "`M.Carrier : Type`" },
            { realLife: "Say `x : M` directly!", inLean: "`instance : CoeSort Monoid Type := ⟨Monoid.Carrier⟩`" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Step through the rewrite lens! Writing `foldMap (M : Monoid) (xs : List M) : M` looks super clean — `CoeSort` quietly fills in `M.Carrier` everywhere a Type sits!",
            durationMs: 2800,
            highlightCode:
              "structure Monoid where\n  Carrier : Type\n  neutral : Carrier\n  op : Carrier → Carrier → Carrier\nlocal instance : CoeSort Monoid Type := ⟨Monoid.Carrier⟩",
            leanCheck:
              "structure MonB1 where\n  Carrier : Type\n  neutral : Carrier\n  op : Carrier → Carrier → Carrier\nlocal instance : CoeSort MonB1 Type := ⟨MonB1.Carrier⟩\ndef foldB1 (M : MonB1) (xs : List M) : M := xs.foldl M.op M.neutral\nexample : foldB1 ⟨Nat, 0, (· + ·)⟩ [2, 3, 4] = 9 := rfl",
            funTip:
              "`Bool` ALSO has a `CoeSort Bool Prop` (coercing `b` to `b = true`), though usually `if` uses `Bool` directly!",
            visual: {
              template: "rewrite-lens",
              title: "HOW CoeSort CLEANS UP SIGNATURES",
              steps: [
                { id: "r1", actionLabel: "Without CoeSort", ruleNote: "Repetitive `.Carrier` everywhere", beforeExpr: "def fold (M : Monoid) (xs : ", focusExpr: "List M.Carrier) : M.Carrier", afterExpr: "", status: "start" },
                { id: "r2", actionLabel: "With CoeSort", ruleNote: "Auto-inserts `.Carrier` in Type slots!", beforeExpr: "def fold (M : Monoid) (xs : ", focusExpr: "List M) : M", afterExpr: " ✓", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Snap different `Monoid` clubs (`NatAdd`, `StringAppend`) into the `CoeSort` socket and watch `fold M xs` adapt automatically!",
            durationMs: 3000,
            highlightCode: "def natMulMonoid : Monoid := ⟨Nat, 1, (· * ·)⟩\n#eval fold natMulMonoid [2, 3, 4]  -- 24!",
            leanCheck:
              "structure MonB2 where\n  Carrier : Type\n  neutral : Carrier\n  op : Carrier → Carrier → Carrier\nlocal instance : CoeSort MonB2 Type := ⟨MonB2.Carrier⟩\ndef foldB2 (M : MonB2) (xs : List M) : M := xs.foldl M.op M.neutral\nexample : foldB2 ⟨Nat, 1, (· * ·)⟩ [2, 3, 4] = 24 ∧ foldB2 ⟨String, \"\", (· ++ ·)⟩ [\"a\", \"b\"] = \"ab\" := ⟨rfl, rfl⟩",
            visual: {
              template: "adapter-socket",
              socketName: "CoeSort Monoid Type",
              socketSignature: "M : Monoid ⇝ M.Carrier",
              callExample: "fold M xs",
              adapters: [
                { id: "a1", typeName: "natMulMonoid", behavior: "Carrier = Nat, neutral = 1, op = *", sampleResult: "fold [2, 3, 4] = 24 ✓", available: true, selected: true },
                { id: "a2", typeName: "strMonoid", behavior: "Carrier = String, op = ++", sampleResult: "fold [\"a\", \"b\"] = \"ab\" ✓", available: true }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Because `CoeSort` only fires in `Type`/`Prop` positions, `M.neutral` and `M.op` still access the club's own fields with zero confusion!",
            durationMs: 2800,
            highlightCode: "example (M : Monoid) : M.neutral = M.neutral := rfl",
            leanCheck:
              "structure MonB3 where\n  Carrier : Type\n  neutral : Carrier\nlocal instance : CoeSort MonB3 Type := ⟨MonB3.Carrier⟩\nexample (M : MonB3) (x : M) : x = x := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "v", label: "Value position", typeBadge: "M.neutral", value: "Stays a Monoid!", role: "value" },
                { id: "t", label: "Type position", typeBadge: "x : M", value: "Coerces to M.Carrier!", role: "type", highlight: true }
              ],
              callout: "Context tells Lean whether you mean the club OR its members!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Using a Bundled Object Directly as a Type Annotation (`x : M`)",
        takeaway:
          "OOP languages can't use a runtime object instance `M` as a type annotation `(x : M)`. Dependent types + `CoeSort` let a bundled `Monoid` object automatically project its `Carrier` type wherever a type is expected!",
        analogy: {
          world: "Object-as-Type Projection",
          setting:
            "Pass a `Monoid` value `M` to a function AND immediately write `(xs : List M) : M` — `CoeSort` supplies `M.Carrier` automatically!",
          icon: "socket",
          bridge: [
            { realLife: "Value holding a Type", inLean: "`M.Carrier : Type`", familiar: "First-class type member" },
            { realLife: "Use object as type", inLean: "`(xs : List M) : M`", familiar: "Beyond Java/TS/C#!" },
            { realLife: "Zero runtime cost", inLean: "Pure compile-time projection", familiar: "Static elaboration" }
          ]
        },
        steps: [
          {
            id: "o1",
            funTip: "Notice `Monoid : Type 1` because its field `Carrier : Type 0` stores an entire type!",
            stepBadge: "1. Beyond OOP",
            caption:
              "Watch a `Monoid` value act simultaneously as a type (`xs : List M`) AND a value (`M.op`, `M.neutral`)!",
            durationMs: 2800,
            highlightCode: "def fold (M : Monoid) (xs : List M) : M := xs.foldl M.op M.neutral",
            leanCheck:
              "structure MonO1 where\n  Carrier : Type\n  neutral : Carrier\n  op : Carrier → Carrier → Carrier\nlocal instance : CoeSort MonO1 Type := ⟨MonO1.Carrier⟩\ndef foldO1 (M : MonO1) (xs : List M) : M := xs.foldl M.op M.neutral\nexample : foldO1 ⟨Nat, 0, (· + ·)⟩ [10, 20] = 30 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "Type-Slot Coercion",
              socketSignature: "CoeSort Monoid Type",
              callExample: "(xs : List M) : M",
              adapters: [
                { id: "oa1", typeName: "List M", behavior: "Type slot → List M.Carrier", sampleResult: "List Nat ✓", available: true, selected: true },
                { id: "oa2", typeName: "M.op", behavior: "Value slot → untouched!", sampleResult: "Nat → Nat → Nat ✓", available: true }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Step through how `List M` elaborates to `List (CoeSort.coe M)` (`List M.Carrier`)!",
            durationMs: 3000,
            highlightCode: "example (M : Monoid) : List M = List M.Carrier := rfl",
            leanCheck:
              "structure MonO2 where\n  Carrier : Type\nlocal instance : CoeSort MonO2 Type := ⟨MonO2.Carrier⟩\nexample (M : MonO2) : List M = List M.Carrier := rfl",
            visual: {
              template: "rewrite-lens",
              title: "TYPE-SLOT ELABORATION",
              steps: [
                { id: "or1", actionLabel: "Surface", ruleNote: "`M` is a value, not a `Type`", beforeExpr: "List ", focusExpr: "M", afterExpr: "Summons CoeSort!", status: "start" },
                { id: "or2", actionLabel: "Coerced", ruleNote: "Inserts `M.Carrier`", beforeExpr: "List ", focusExpr: "M.Carrier", afterExpr: " ✓", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Notice `CoeSort` targets ANY `Sort u` — including `Prop` (`CoeSort Bool Prop` maps `b` to `b = true`)!",
            durationMs: 2800,
            highlightCode: "local instance : CoeSort Bool Prop := ⟨fun b => b = true⟩",
            leanCheck:
              "structure FlagO3 where\n  ok : Bool\nlocal instance : CoeSort FlagO3 Prop := ⟨fun f => f.ok = true⟩\nexample : (FlagO3.mk true : Prop) := rfl",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "CoeSort TARGETS Type OR Prop",
              machineLabel: "CoeSort α (Sort u)",
              slots: [
                { id: "os1", coinLabel: "Monoid → Type", outputLabel: "M.Carrier", outputType: "Type", chuteShape: "box", note: "Value stands for a data Type!" },
                { id: "os2", coinLabel: "Flag → Prop", outputLabel: "f.ok = true", outputType: "Prop", chuteShape: "gem", note: "Value stands for a logical Prop!" }
              ],
              activeSlot: 0
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "First-Class Modules (`Monoid`) Made Ergonomic via `CoeSort`",
        takeaway:
          "Bundled records (`structure Monoid where Carrier : Type ...`) act like OCaml first-class modules — and `CoeSort` eliminates the noisy `.Carrier` projection so first-class modules read naturally!",
        analogy: {
          world: "First-Class Module Carrier Projection",
          setting:
            "Pass different monoids for the SAME type (`natAdd`, `natMul`) as plain values without type-class newtype wrappers, while keeping `x : M` concise via `CoeSort`!",
          icon: "socket",
          bridge: [
            { realLife: "Two monoids on `Nat`", inLean: "`natAdd`, `natMul : Monoid`", familiar: "Beats Haskell `Sum`/`Product`!" },
            { realLife: "Clean carrier type", inLean: "`CoeSort Monoid Type`", familiar: "Auto `.Carrier`" },
            { realLife: "Value-dependent `CoeDep`", inLean: "`CoeDep α (a : α) β`", familiar: "Coerce specific values!" }
          ]
        },
        steps: [
          {
            id: "f1",
            funTip: "With bundled `Monoid` + `CoeSort`, you can put `natAdd` and `natMul` in the SAME `List Monoid` — impossible with unbundled type classes!",
            stepBadge: "1. Bundled vs Unbundled",
            caption:
              "Pass `natAdd` and `natMul` as plain values to `fold` without ANY Haskell `Sum`/`Product` newtypes!",
            durationMs: 2800,
            highlightCode: "def natAdd : Monoid := ⟨Nat, 0, (· + ·)⟩\ndef natMul : Monoid := ⟨Nat, 1, (· * ·)⟩",
            leanCheck:
              "structure MonF1 where\n  Carrier : Type\n  neutral : Carrier\n  op : Carrier → Carrier → Carrier\nlocal instance : CoeSort MonF1 Type := ⟨MonF1.Carrier⟩\ndef foldF1 (M : MonF1) (xs : List M) : M := xs.foldl M.op M.neutral\nabbrev natAddF1 : MonF1 := ⟨Nat, 0, (· + ·)⟩\nabbrev natMulF1 : MonF1 := ⟨Nat, 1, (· * ·)⟩\nexample : foldF1 natAddF1 [2, 3, 4] = 9 ∧ foldF1 natMulF1 [2, 3, 4] = 24 := ⟨rfl, rfl⟩",
            visual: {
              template: "adapter-socket",
              socketName: "First-Class Monoid",
              socketSignature: "Pass either Nat monoid directly!",
              callExample: "fold M [2, 3, 4]",
              adapters: [
                { id: "fa1", typeName: "natAdd", behavior: "0 & (+)", sampleResult: "9 ✓", available: true, selected: true },
                { id: "fa2", typeName: "natMul", behavior: "1 & (*)", sampleResult: "24 ✓", available: true }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Check how `CoeDep` even lets you coerce ONE specific non-empty list into a `NonEmptyList`!",
            durationMs: 3000,
            highlightCode: "local instance : CoeDep (List α) (x :: xs) (NonEmptyList α) := ⟨⟨x, xs⟩⟩",
            leanCheck:
              "structure NELF2 (α : Type) where\n  head : α\n  tail : List α\nlocal instance : CoeDep (List α) (x :: xs) (NELF2 α) := ⟨⟨x, xs⟩⟩\nexample : (([1, 2] : List Nat) : NELF2 Nat).head = 1 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "VALUE-DEPENDENT COERCION (CoeDep)",
              gateRule: "Coerces `x :: xs` to `NonEmptyList`, blocks `[]`!",
              visitors: [
                { id: "fv1", name: "[1, 2] : NonEmptyList", badge: "Matches x :: xs", pass: true, verdict: "COERCED", reason: "Synthesizes CoeDep automatically!" },
                { id: "fv2", name: "[] : NonEmptyList", badge: "Empty list!", pass: false, verdict: "REJECTED", reason: "No CoeDep instance matches `[]`!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Notice `CoeSort` is definitionally transparent (`(M : Type) = M.Carrier := rfl`).",
            durationMs: 2800,
            highlightCode: "example (M : Monoid) : (M : Type) = M.Carrier := rfl",
            leanCheck:
              "structure MonF3 where\n  Carrier : Type\nlocal instance : CoeSort MonF3 Type := ⟨MonF3.Carrier⟩\nexample (M : MonF3) : (M : Type) = M.Carrier := rfl",
            visual: {
              template: "balance-scale",
              title: "DEFINITIONAL CoeSort",
              leftPan: { label: "Coerced", expr: "↥M" },
              rightPan: { label: "Field", expr: "M.Carrier" },
              initialTilt: "balanced",
              steps: [
                { id: "f3s", buttonLabel: "Check rfl", leftExpr: "M.Carrier", rightExpr: "M.Carrier", tilt: "balanced", rule: "CoeSort.coe", note: "Zero definitional friction!" }
              ],
              stamp: "rfl ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Bundled Algebraic Carriers (`↥M`) via `CoeSort` & `CoeDep`",
        takeaway:
          "`CoeSort` replaces Coq's `>-> Sortclass` with a standard type class (pretty-printed as `↥M` in the InfoView), while `CoeDep` handles value-dependent coercions cleanly!",
        analogy: {
          world: "Mathlib Bundled Algebra Carrier (`↥M`)",
          setting:
            "Write `(x y : G)` for a bundled `Group` `G` (or `(s : Set α)` coerced to Subtype `↥s`) cleanly across formalizations!",
          icon: "socket",
          bridge: [
            { realLife: "Coq `Sortclass`", inLean: "`CoeSort` (`↥M`)", familiar: "Unified TC mechanism" },
            { realLife: "Subtype coercion", inLean: "`CoeSort (Set α) Type`", familiar: "Elements of a subset!" },
            { realLife: "Value-indexed cast", inLean: "`CoeDep`", familiar: "Partial domain coercion" }
          ]
        },
        steps: [
          {
            id: "p1",
            funTip: "When you see `↥M` in the InfoView, that up-arrow signals Lean inserted a `CoeSort.coe` projection!",
            stepBadge: "1. Bundled Carriers",
            caption:
              "Attach `CoeSort` to a bundled `SubSet α` (`α → Prop`) so `(x : S)` automatically elaborates to `{ a : α // S a }`!",
            durationMs: 2800,
            highlightCode: "def SubSet (α : Type) := α → Prop\nlocal instance : CoeSort (SubSet α) Type := ⟨fun s => { a : α // s a }⟩",
            leanCheck:
              "def SubSetP1 (α : Type) := α → Prop\nlocal instance : CoeSort (SubSetP1 α) Type := ⟨fun s => { a : α // s a }⟩\ndef evensP1 : SubSetP1 Nat := fun n => n % 2 = 0\nexample : (⟨4, rfl⟩ : evensP1).val = 4 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "SUBSET COERCED TO SUBTYPE (↥S)",
              steps: [
                { id: "pr1", actionLabel: "Surface", ruleNote: "`evens : SubSet Nat`", beforeExpr: "(x : ", focusExpr: "evens", afterExpr: ")", status: "start" },
                { id: "pr2", actionLabel: "CoeSort", ruleNote: "Elaborates to Subtype!", beforeExpr: "(x : ", focusExpr: "{ n : Nat // n % 2 = 0 }", afterExpr: ") ✓", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect `Coe`, `CoeSort`, and `CoeDep` in the adapter socket!",
            durationMs: 3000,
            highlightCode: "#check @CoeSort\n#check @CoeDep",
            leanCheck: "#check @CoeSort\n#check @CoeDep",
            visual: {
              template: "adapter-socket",
              socketName: "Lean Coercion Family",
              socketSignature: "Coe / CoeSort / CoeDep",
              callExample: "↑x | ↥S | ⇑f",
              adapters: [
                { id: "pa1", typeName: "CoeSort (↥S)", behavior: "Value → Sort u", sampleResult: "x : S ✓", available: true, selected: true },
                { id: "pa2", typeName: "CoeDep", behavior: "Specific value → β", sampleResult: "Non-empty cast ✓", available: true }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Verify that `CoeSort` leaves zero extra rewrite overhead in kernel proofs.",
            durationMs: 2800,
            highlightCode: "example (x : evens) : x.val % 2 = 0 := x.property",
            leanCheck:
              "def SubSetP3 (α : Type) := α → Prop\nlocal instance : CoeSort (SubSetP3 α) Type := ⟨fun s => { a : α // s a }⟩\ndef evensP3 : SubSetP3 Nat := fun n => n % 2 = 0\nexample (x : evensP3) : x.val % 2 = 0 := x.property",
            visual: {
              template: "proof-board",
              scopeLabel: "Subtype Property via CoeSort",
              hypotheses: [{ name: "x", type: "↥evens" }],
              tactic: { name: "exact x.property", active: true },
              goals: [{ expr: "x.val % 2 = 0", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #27 — Ch. 3: The `example` Command (Disposable Scratchpad Check)
   * ========================================================================= */
  {
    id: "fpil-ch3-example-cmd",
    conceptTag: "The example Command",
    summary:
      "Want to test a type, check a theorem, or write an inline assertion WITHOUT inventing throwaway names like `test1`, `test2`? `example` checks everything with Lean's full kernel and leaves ZERO clutter in your namespace!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Overloading-and-Type-Classes/Additional-Conveniences/",
      sectionId: "example-command",
      quoteExact:
        "To work around these issues, Lean supports the explicit indication of examples in a source file.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Disposable Scratchpad Check (`example`)",
        takeaway:
          "Use `example` just like `def` or `theorem`, EXCEPT without a name! Lean checks every type and proof strictly, then sweeps the scratchpad clean so your namespace stays clutter-free!",
        analogy: {
          world: "Self-Cleaning Whiteboard Check",
          setting:
            "Test `example : 2 + 2 = 4 := rfl` right in your file! Lean verifies it just as strictly as a named `theorem`, then erases the name so you never collide with `test1` / `test2`!",
          icon: "curtain",
          bridge: [
            { realLife: "Named filing folder", inLean: "`def` / `theorem` (stored forever)" },
            { realLife: "Self-cleaning check!", inLean: "`example` (checked, zero name stored!)" },
            { realLife: "Great for inline tests!", inLean: "`example : f 3 = 9 := rfl`" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Flip the scope curtain! `def` adds a permanent entry to your file's namespace, whereas `example` runs the exact same strict check and leaves ZERO name behind!",
            durationMs: 2800,
            highlightCode: "example (n : Nat) : n + 0 = n := rfl\nexample : [1, 2].length = 2 := rfl",
            leanCheck: "example (n : Nat) : n + 0 = n := rfl\nexample : [1, 2].length = 2 := rfl",
            funTip:
              "You can put 100 `example`s right next to each other in the same file with ZERO name collisions — they make awesome compile-time unit tests!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "def VS example IN YOUR NAMESPACE",
              scenes: [
                { id: "c1", triggerLabel: "def test1", focusedExpr: "def test1 : 2 + 2 = 4 := rfl", contextItems: [{ name: "Namespace", value: "Adds `test1` globally!", visible: true, highlight: true }], goalOrResult: "Must invent test2, test3...", note: "Pollutes autocomplete and exports!" },
                { id: "c2", triggerLabel: "example", focusedExpr: "example : 2 + 2 = 4 := rfl", contextItems: [{ name: "Namespace", value: "0 names added!", visible: true, highlight: true }], goalOrResult: "Checked & clean! ✓", note: "Full verification, zero namespace clutter!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Test what `example` accepts vs catches on the bouncer gate — broken `example`s STILL fail compilation immediately!",
            durationMs: 3000,
            highlightCode: "example : 3 * 4 = 12 := rfl\n#guard_msgs (drop error) in example : 3 * 4 = 13 := rfl",
            leanCheck: "example : 3 * 4 = 12 := rfl\n#guard_msgs (drop error) in example : 3 * 4 = 13 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "example IS STILL STRICTLY CHECKED!",
              gateRule: "Runs full kernel check, then discards name",
              visitors: [
                { id: "v1", name: "example : 3 * 4 = 12 := rfl", badge: "True!", pass: true, verdict: "PASSES", reason: "Verified by kernel and leaves zero namespace clutter!" },
                { id: "v2", name: "example : 3 * 4 = 13 := rfl", badge: "False!", pass: false, verdict: "CAUGHT", reason: "Fails compilation immediately — catches regressions!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "`example` even accepts parameters (`example (n : Nat) : n + 1 > 0 := by omega`) — identical syntax to `theorem`, minus the name!",
            durationMs: 2800,
            highlightCode: "example (n : Nat) : n + 1 > 0 := by omega",
            leanCheck: "example (n : Nat) : n + 1 > 0 := by omega",
            visual: {
              template: "rewrite-lens",
              title: "THEOREM MINUS THE NAME",
              steps: [
                { id: "r1", actionLabel: "theorem foo", ruleNote: "Needs unique name `foo`", beforeExpr: "theorem ", focusExpr: "foo", afterExpr: " (n : Nat) : n + 1 > 0 := by omega", status: "start" },
                { id: "r2", actionLabel: "example", ruleNote: "Drop the name cleanly!", beforeExpr: "", focusExpr: "example", afterExpr: " (n : Nat) : n + 1 > 0 := by omega ✓", status: "proved", selected: true }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Zero-Overhead Compile-Time Unit Tests (`example` = `static_assert`)",
        takeaway:
          "Think of `example` as C++ `static_assert` / Rust doc-tests that execute during compilation with zero exported symbols, zero binary bloat, and full type/proof checking!",
        analogy: {
          world: "Zero-Bloat `static_assert` Inline Tests",
          setting:
            "Place `example : myFn 3 = 9 := rfl` right below `def myFn` — if a refactor ever breaks `myFn`, the build fails immediately with zero test-runner setup!",
          icon: "curtain",
          bridge: [
            { realLife: "C++ `static_assert`", inLean: "`example : f 3 = 9 := rfl`", familiar: "Checked at compile time!" },
            { realLife: "No exported symbol", inLean: "Anonymous elaboration", familiar: "Zero API surface pollution" },
            { realLife: "Zero binary size", inLean: "Not emitted to object code", familiar: "0 bytes in release binary!" }
          ]
        },
        steps: [
          {
            id: "o1",
            funTip: "Pair `example : ... := rfl` right below helper functions for instant compile-time regression tests that stay in sync with your code!",
            stepBadge: "1. Static Asserts",
            caption:
              "Drop `example` right after any function definition to lock down expected outputs at compile time!",
            durationMs: 2800,
            highlightCode: "def square (n : Nat) := n * n\nexample : square 5 = 25 := rfl",
            leanCheck: "def squareO1 (n : Nat) := n * n\nexample : squareO1 5 = 25 := rfl\nexample : squareO1 0 = 0 := rfl",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "COMPILE-TIME INLINE ASSERTIONS",
              scenes: [
                { id: "o1a", triggerLabel: "Compile Time", focusedExpr: "example : square 5 = 25 := rfl", contextItems: [{ name: "Checked", value: "Fails build if square breaks!", visible: true, highlight: true }], goalOrResult: "Verified! ✓", note: "Instant regression feedback in editor & CI!" },
                { id: "o1b", triggerLabel: "Compiled Binary", focusedExpr: "0 bytes emitted!", contextItems: [{ name: "API", value: "0 exported symbols!", visible: true, highlight: true }], goalOrResult: "Zero bloat!", note: "Nothing leaked into public API or executable!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Check how `example` also verifies that expected type-class instances exist (`example : ToString MyType := inferInstance`)!",
            durationMs: 3000,
            highlightCode: "example : BEq (List Nat) := inferInstance",
            leanCheck: "example : BEq (List Nat) := inferInstance",
            visual: {
              template: "bouncer-gate",
              title: "INSTANCE REGRESSION GUARD",
              gateRule: "Verifies required type-class instances stay synthesizable",
              visitors: [
                { id: "ov1", name: "example : BEq (List Nat) := inferInstance", badge: "Found!", pass: true, verdict: "LOCKED", reason: "Guarantees future edits don't break BEq synthesis!" },
                { id: "ov2", name: "example : BEq (Nat → Nat) := inferInstance", badge: "Missing!", pass: false, verdict: "FAILED", reason: "Alerts you immediately if an instance breaks!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Every single animation snippet in this interactive book uses `example` to verify cleanly without polluting namespaces!",
            durationMs: 2800,
            highlightCode: "example (xs : List Nat) : xs.reverse.reverse = xs := by simp",
            leanCheck: "example (xs : List Nat) : xs.reverse.reverse = xs := by simp",
            visual: {
              template: "balance-scale",
              title: "PROPERTY TEST AT COMPILE TIME",
              leftPan: { label: "Expression", expr: "xs.reverse.reverse" },
              rightPan: { label: "Expected", expr: "xs" },
              initialTilt: "balanced",
              steps: [
                { id: "o3s", buttonLabel: "by simp", leftExpr: "xs", rightExpr: "xs", tilt: "balanced", rule: "List.reverse_reverse", note: "Proved for ALL lists — stronger than any finite unit test!" }
              ],
              stamp: "All Inputs ✓"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Anonymous Elaboration Checks (`example` vs `#check`)",
        takeaway:
          "Unlike `#check` (which prints to stdout and skips proving an explicit target type), `example : T := e` enforces a bidirectional expected type `T`, supports full tactic proofs, and discards the declaration from the `Environment`!",
        analogy: {
          world: "Bidirectional Anonymous Declaration",
          setting:
            "Compare `#check` (prints inferred type), `def` (saves to environment), and `example` (checks against explicit `T`, saves nothing)!",
          icon: "curtain",
          bridge: [
            { realLife: "`#check e`", inLean: "Prints type, no target check", familiar: "REPL inspection" },
            { realLife: "`example : T := e`", inLean: "Checks `e : T`, zero env pollution", familiar: "Anonymous declaration" },
            { realLife: "Supports `section` vars", inLean: "Inherits `variable`s cleanly!", familiar: "Great for docs/demos" }
          ]
        },
        steps: [
          {
            id: "f1",
            funTip: "Notice `example` even works for non-`Prop` data (`example : Nat := 2 + 2`) to type-check code snippets in documentation without exporting names!",
            stepBadge: "1. Compare Commands",
            caption:
              "Dial through `#check`, `def`/`theorem`, and `example` to pick the exact right tool!",
            durationMs: 2800,
            highlightCode: "example : List Nat := [1, 2, 3]\nexample : [1, 2, 3].sum = 6 := rfl",
            leanCheck: "example : List Nat := [1, 2, 3]\nexample : [1, 2, 3].sum = 6 := rfl",
            visual: {
              template: "dependent-dial",
              title: "#check VS def VS example",
              signature: "Declaration commands",
              inputParam: "Command",
              cases: [
                { id: "fc1", inputValue: "#check expr", resultingType: "Prints inferred type", sampleOutput: "Noisy info message", note: "Interactive inspection only.", role: "value" },
                { id: "fc2", inputValue: "def / theorem", resultingType: "Adds to Environment", sampleOutput: "Exported globally", note: "Reusable in later definitions.", role: "type" },
                { id: "fc3", inputValue: "example : T := e", resultingType: "Checks & discards!", sampleOutput: "Zero env footprint ✓", note: "Quiet when valid, loud when broken!", role: "proof", selected: true }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "See how `example` inherits section `variable`s just like `theorem`!",
            durationMs: 3000,
            highlightCode: "section\n  variable (α : Type) (x : α)\n  example : [x].length = 1 := rfl\nend",
            leanCheck: "section\n  variable (α : Type) (x : α)\n  example : [x].length = 1 := rfl\nend",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "INHERITING SECTION VARIABLES",
              scenes: [
                { id: "f2a", triggerLabel: "Inside Section", focusedExpr: "variable (α : Type) (x : α)", contextItems: [{ name: "example", value: "Auto-binds α, x!", visible: true, highlight: true }], goalOrResult: "[x].length = 1 ✓", note: "Zero repetitive binders!" },
                { id: "f2b", triggerLabel: "Environment", focusedExpr: "0 declarations added", contextItems: [{ name: "Clean", value: "Nothing exported!", visible: true, highlight: true }], goalOrResult: "Spotless namespace!", note: "Ideal for executable docs!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Combine `#guard_msgs (drop error) in example ...` to assert that invalid code MUST fail to compile!",
            durationMs: 2800,
            highlightCode: "#guard_msgs (drop error) in\nexample : (\"hi\" : Nat) := 0",
            leanCheck: "#guard_msgs (drop error) in\nexample : (\"hi\" : Nat) := 0",
            visual: {
              template: "rewrite-lens",
              title: "NEGATIVE COMPILE-TIME TESTS",
              steps: [
                { id: "fr1", actionLabel: "Invalid `example`", ruleNote: "Expected to fail!", beforeExpr: "example : (\"hi\" : Nat) := 0", focusExpr: "Type error!", afterExpr: "Caught by `#guard_msgs`!", status: "start" },
                { id: "fr2", actionLabel: "#guard_msgs", ruleNote: "Verifies failure occurs", beforeExpr: "#guard_msgs (drop error) in ...", focusExpr: "Test passes! ✓", afterExpr: "Build green!", status: "proved", selected: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Ephemeral Kernel Checks (`example`) vs Permanent `Environment` Entries",
        takeaway:
          "`example` runs the FULL elaborator + kernel type-checker without calling `addDecl` on the `Environment` — ideal for tactic regression tests, exercises, and keeping `.olean` files lean!",
        analogy: {
          world: "Full Kernel Check, Zero `.olean` Bloat",
          setting:
            "Every `example` gets checked identically to a `theorem` by the kernel, yet contributes 0 bytes to the compiled `.olean` environment!",
          icon: "curtain",
          bridge: [
            { realLife: "Full kernel check", inLean: "Identical to `theorem`", familiar: "Coq `Example` (without saving!)" },
            { realLife: "Zero `.olean` growth", inLean: "Not added to `Environment`", familiar: "Faster downstream imports" },
            { realLife: "Tactic regression tests", inLean: "`example ... := by simp`", familiar: "Zero name clashes!" }
          ]
        },
        steps: [
          {
            id: "p1",
            funTip: "Unlike Coq's `Example` (which STILL requires a name and pollutes the module namespace!), Lean's `example` is truly anonymous!",
            stepBadge: "1. Kernel Pipeline",
            caption:
              "Compare `theorem` vs `example` behind the scope curtain — identical elaboration & kernel checking, zero `.olean` storage!",
            durationMs: 2800,
            highlightCode: "example (p q : Prop) : p → q → p := fun hp _ => hp",
            leanCheck: "example (p q : Prop) : p → q → p := fun hp _ => hp",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "THEOREM VS EXAMPLE IN THE KERNEL",
              scenes: [
                { id: "p1a", triggerLabel: "Elaborate & Check", focusedExpr: "Kernel verifies proof term", contextItems: [{ name: "Soundness", value: "100% identical to theorem!", visible: true, highlight: true }], goalOrResult: "Checked!", note: "No shortcuts taken." },
                { id: "p1b", triggerLabel: "Environment Commit", focusedExpr: "Skipped for `example`!", contextItems: [{ name: ".olean size", value: "+0 bytes, 0 symbols!", visible: true, highlight: true }], goalOrResult: "Clean module! ✓", note: "Zero namespace or export cost!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Use `example` to verify tactic behavior (e.g., that a newly registered `@[simp]` lemma fires as intended) right below the lemma!",
            durationMs: 3000,
            highlightCode: "example (n : Nat) : n + 0 + 0 = n := by simp",
            leanCheck: "example (n : Nat) : n + 0 + 0 = n := by simp",
            visual: {
              template: "rewrite-lens",
              title: "INLINE @[simp] SMOKE TEST",
              steps: [
                { id: "pr1", actionLabel: "Lemma declared", ruleNote: "Verify `simp` actually fires!", beforeExpr: "n + 0 + 0 = n", focusExpr: "by simp", afterExpr: "Tested right below!", status: "start" },
                { id: "pr2", actionLabel: "Verified", ruleNote: "Catches broken simp rules", beforeExpr: "n = n", focusExpr: "rfl ✓", afterExpr: "Zero name pollution!", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Notice `example` is also the clean idiomatic way to write textbook exercises in Lean!",
            durationMs: 2800,
            highlightCode: "example (p q : Prop) : (p ∧ q) ↔ (q ∧ p) := And.comm",
            leanCheck: "example (p q : Prop) : (p ∧ q) ↔ (q ∧ p) := And.comm",
            visual: {
              template: "proof-board",
              scopeLabel: "Anonymous Verification",
              hypotheses: [{ name: "And.comm", type: "p ∧ q ↔ q ∧ p", used: true }],
              tactic: { name: "exact And.comm", active: true },
              goals: [{ expr: "(p ∧ q) ↔ (q ∧ p)", status: "solved" }]
            }
          }
        ]
      }
    }
  }
];
