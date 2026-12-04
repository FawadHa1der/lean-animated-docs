import type { ParagraphExplanation } from "@lad/core";

/**
 * Deep & wide real-life analogy animations for TPIL4 Ch. 9–12 (18 concepts, #47–#64).
 * Covers Structures & Records, Type Classes, Conversion Tactic Mode, and Axioms & Computation.
 */
export const TPIL4_DEEP_CH9_12: ParagraphExplanation[] = [
  /* =========================================================================
   * #47 — Ch. 9: Dot Notation & Smart Receiver Dispatch
   * ========================================================================= */
  {
    id: "tpil4-struct-dot-notation-dispatch",
    conceptTag: "Dot Notation Dispatch",
    summary:
      "Writing `p.smul 3` or `xs.map f` asks Lean's usher to look up `Point.smul` and slide `p` into the FIRST parameter slot expecting a `Point` — even if it is not the first argument!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Structures-and-Records/",
      sectionId: "declaring-structures",
      quoteExact:
        "More generally, given an expression p.foo x y z where p : Point, Lean will insert p at the first argument to Point.foo of type Point.",
      fallbackIndex: 8
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Smart Seating Usher (Dot Notation)",
        takeaway:
          "When you write `p.smul 3`, Lean looks in `Point`'s folder and seats `p` into the first empty chair expecting a `Point` — even if `3` sits in front!",
        analogy: {
          world: "Theater Seating Usher",
          setting:
            "Walk up with your ticket `p` and say `.smul 3`. The usher checks the `Point` seating chart and slides `p` into the first seat labeled `Point`, not blindly into seat #1!",
          icon: "vending",
          bridge: [
            { realLife: "Saying `p.smul 3` at the door", inLean: "Dot notation on `p : Point`" },
            { realLife: "First chair labeled `Point`", inLean: "`Point.smul 3 p`" },
            { realLife: "Works on lists too!", inLean: "`xs.map f` → `List.map f xs`" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Reading from left to right feels natural: start with `p`, then scale it by `3` (`p.smul 3`). Lean's usher quietly rewrites it to `Point.smul 3 p`!",
            durationMs: 2800,
            highlightCode:
              "def Point.smul (n : Nat) (p : Point) : Point :=\n  { x := n * p.x, y := n * p.y }\n#eval p.smul 3",
            leanCheck:
              "structure PtB1 where\n  x : Nat\n  y : Nat\ndef PtB1.smul (n : Nat) (p : PtB1) : PtB1 := { x := n * p.x, y := n * p.y }\nexample : (PtB1.mk 2 3).smul 4 = PtB1.mk 8 12 := rfl",
            funTip:
              "Dot notation works for ANY function living in the type's namespace — you don't even have to put `p` as the first parameter!",
            visual: {
              template: "rewrite-lens",
              title: "USHER SEATS p INTO THE FIRST POINT CHAIR",
              goalBadge: "p : Point",
              steps: [
                {
                  id: "u1",
                  actionLabel: "Dot Call",
                  ruleNote: "Start with value `p` on the left",
                  beforeExpr: "p.smul 3",
                  focusExpr: "p.smul",
                  afterExpr: "Look up Point.smul",
                  status: "start"
                },
                {
                  id: "u2",
                  actionLabel: "Find Seat",
                  ruleNote: "Arg 1 is Nat (`3`), Arg 2 is Point (`p`!)",
                  beforeExpr: "Point.smul (n : Nat) (p : Point)",
                  focusExpr: "(p : Point)",
                  afterExpr: "Point.smul 3 p",
                  status: "proved",
                  selected: true
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Try different dot calls in the vending machine! Whether the receiver belongs in slot #1 (`p.x`) or slot #2 (`xs.map f`), the usher always finds the matching seat.",
            durationMs: 3000,
            highlightCode: "[1, 2, 3].map (· + 10)  -- List.map (· + 10) [1, 2, 3]",
            leanCheck:
              "example : [1, 2, 3].map (· + 10) = [11, 12, 13] := rfl\nexample : [1, 2, 3].length = 3 := rfl",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "DOT-NOTATION USHER MACHINE",
              machineLabel: "e.foo args ⇝ T.foo",
              slots: [
                {
                  id: "s1",
                  coinLabel: "p.smul 3",
                  coinType: "Point",
                  outputLabel: "Point.smul 3 p",
                  outputType: "Slot #2!",
                  chuteShape: "ticket",
                  note: "Skips `(n : Nat)` and seats `p` in chair #2!"
                },
                {
                  id: "s2",
                  coinLabel: "xs.map f",
                  coinType: "List α",
                  outputLabel: "List.map f xs",
                  outputType: "Slot #2!",
                  chuteShape: "capsule",
                  note: "Even built-in `List.map` takes `f` first and `xs` second!"
                },
                {
                  id: "s3",
                  coinLabel: "xs.length",
                  coinType: "List α",
                  outputLabel: "List.length xs",
                  outputType: "Slot #1!",
                  chuteShape: "box",
                  note: "Zero extra args: seats `xs` right in chair #1!"
                }
              ],
              activeSlot: 0
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Chain multiple steps cleanly left-to-right! Because each dot returns a new value, `p.smul 2 |>.add q` reads like a plain English recipe.",
            durationMs: 2800,
            highlightCode: "def Point.add (p q : Point) : Point := ⟨p.x + q.x, p.y + q.y⟩\n#eval (p.smul 2).add q",
            leanCheck:
              "structure PtB3 where\n  x : Nat\n  y : Nat\ndef PtB3.smul (n : Nat) (p : PtB3) : PtB3 := ⟨n * p.x, n * p.y⟩\ndef PtB3.add (p q : PtB3) : PtB3 := ⟨p.x + q.x, p.y + q.y⟩\nexample : ((PtB3.mk 1 2).smul 3).add ⟨4, 5⟩ = ⟨7, 11⟩ := rfl",
            visual: {
              template: "function-pipe",
              machineName: "Fluent Dot Chain",
              machineSignature: "Point → Point → Point",
              input: { label: "(1, 2)", type: "Point", stage: "entering" },
              stages: [
                { label: ".smul 3", sublabel: "Point.smul 3 p", active: true, role: "type" },
                { label: ".add ⟨4, 5⟩", sublabel: "Point.add _ q", active: true, role: "value" }
              ],
              output: { label: "(7, 11)", type: "Point", visible: true, role: "value" },
              interactiveInputs: [
                { label: "(1, 2)", result: "(7, 11)", note: "(3, 6) + (4, 5) = (7, 11)" },
                { label: "(0, 5)", result: "(4, 20)", note: "(0, 15) + (4, 5) = (4, 20)" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Extension Methods on Steroids — Zero Vtable, Any Parameter Position",
        takeaway:
          "Unlike `this` in Java/C++/Python (always arg #0 and tied to class bodies), Lean's dot notation works on ANY function in `T`'s namespace and inserts the receiver at the first parameter of type `T`.",
        analogy: {
          world: "Static Extension Methods Without Subclassing",
          setting:
            "Add fluent `.smul(3)` or `.filter(p)` to any type in its namespace — statically resolved at compile time with zero virtual dispatch!",
          icon: "vending",
          bridge: [
            { realLife: "Fluent method chaining", inLean: "`xs.map f |>.filter p`", familiar: "C# LINQ / Kotlin ext fn" },
            { realLife: "Flexible receiver slot", inLean: "`p.smul 3` → `Point.smul 3 p`", familiar: "Python `self` locked to #0" },
            { realLife: "Zero runtime vtable", inLean: "Static namespace lookup", familiar: "C++ UFCS / Rust inherent fn" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. OOP Contrast",
            caption:
              "In Java or Python, `self` MUST be parameter #0 and declared inside the class. In Lean, any `def Point.smul (n : Nat) (p : Point)` automatically gains `p.smul n` syntax!",
            durationMs: 2800,
            highlightCode: "def Point.smul (n : Nat) (p : Point) : Point := ⟨n * p.x, n * p.y⟩\n#eval p.smul 3",
            leanCheck:
              "structure PtO1 where\n  x : Nat\n  y : Nat\ndef PtO1.smul (n : Nat) (p : PtO1) : PtO1 := ⟨n * p.x, n * p.y⟩\nexample : (PtO1.mk 2 5).smul 3 = ⟨6, 15⟩ := rfl",
            funTip:
              "You can even add new dot-methods to built-in types like `List` or `Nat` later in your own file just by defining `def List.myHelper`!",
            visual: {
              template: "mental-bridge",
              fromLang: "C# / Python",
              toLang: "Lean 4",
              fromCode: "class Point { smul(self, n) { ... } }",
              toCode: "def Point.smul (n : Nat) (p : Point) := ...\np.smul 3",
              mappings: [
                { fromTerm: "Inside class body", toTerm: "Any fn in `Point.*`", note: "Open for extension anywhere!", active: true },
                { fromTerm: "`self` fixed at arg 0", toTerm: "First param of type `Point`", note: "`Point.smul 3 p` works seamlessly!" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Click each fluent call to see how Lean's static resolver desugars receiver placement with zero object overhead.",
            durationMs: 3000,
            highlightCode: "[1, 2, 3, 4].filter (· % 2 == 0)",
            leanCheck: "example : [1, 2, 3, 4].filter (· % 2 == 0) = [2, 4] := rfl",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "STATIC FLUENT RESOLVER",
              machineLabel: "UFCS Dispatch",
              slots: [
                {
                  id: "o2a",
                  coinLabel: "p.smul 3",
                  outputLabel: "Point.smul 3 p",
                  outputType: "Static call",
                  chuteShape: "ticket",
                  note: "Inserted at 2nd parameter (`p : Point`)."
                },
                {
                  id: "o2b",
                  coinLabel: "xs.filter p",
                  outputLabel: "List.filter p xs",
                  outputType: "Static call",
                  chuteShape: "capsule",
                  note: "No wrapper Stream object allocated!"
                }
              ],
              activeSlot: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Even field projections (`p.x`, `p.1`) use the exact same dot mechanism: `p.x` is literally `Point.x p`.",
            durationMs: 2800,
            highlightCode: "#check (Point.x : Point → Nat)",
            leanCheck:
              "structure PtO3 where\n  x : Nat\n  y : Nat\nexample (p : PtO3) : p.x = PtO3.x p := rfl",
            visual: {
              template: "rewrite-lens",
              title: "FIELDS ARE JUST NAMESPACE FUNCTIONS",
              steps: [
                { id: "r1", actionLabel: "Field", ruleNote: "Dot field syntax", beforeExpr: "p.x", focusExpr: ".x", afterExpr: "Point.x p", status: "start" },
                { id: "r2", actionLabel: "Method", ruleNote: "Same mechanism!", beforeExpr: "p.smul 3", focusExpr: ".smul 3", afterExpr: "Point.smul 3 p", status: "proved", selected: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Generalized Projection (UFCS) Without Type-Class Boilerplate",
        takeaway:
          "Generalized field notation (`e.f a b`) resolves `f` inside the head type constructor's namespace and inserts `e` at the first explicit parameter matching that type — pure static sugar.",
        analogy: {
          world: "Type-Directed Namespace Pipe",
          setting:
            "Read pipelines left-to-right without Haskell's record-field name collisions or manual `Data.List.map` qualifiers.",
          icon: "vending",
          bridge: [
            { realLife: "Scoped field accessor", inLean: "`Point.x` vs `Rect.x`", familiar: "No Haskell field clashes!" },
            { realLife: "First matching parameter", inLean: "`xs.map f` → `List.map f xs`", familiar: "Data-last FP APIs work!" },
            { realLife: "Pure static sugar", inLean: "Elaborator-only rewrite", familiar: "Zero dictionary passing" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. FP Design",
            caption:
              "FP libraries famously put the collection LAST (`List.map f xs`) to support currying — Lean's dot rule inspects types so BOTH `List.map f` currying AND `xs.map f` chaining work together!",
            durationMs: 2800,
            highlightCode: "def List.map (f : α → β) : List α → List β\n#eval [1, 2].map (· * 2)",
            leanCheck: "example : [1, 2].map (· * 2) = [2, 4] := rfl",
            funTip:
              "Unlike Haskell's `OverloadedRecordDot`, Lean's dot notation works uniformly on functions, projections, inductives, AND proofs!",
            visual: {
              template: "rewrite-lens",
              title: "CURRYING + DOT NOTATION HARMONY",
              steps: [
                { id: "f1a", actionLabel: "Data-last", ruleNote: "Currying stays clean", beforeExpr: "List.map (· * 2)", focusExpr: "List α → List β", afterExpr: "Partial application works!", status: "start" },
                { id: "f1b", actionLabel: "Dot sugar", ruleNote: "Inserts `xs` at 1st `List` slot", beforeExpr: "xs.map (· * 2)", focusExpr: "xs", afterExpr: "List.map (· * 2) xs", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Test how Lean picks the receiver's head type constructor (`Option`, `List`, `Prod`) to resolve `.foo` cleanly without name clashes.",
            durationMs: 3000,
            highlightCode: "(some 3).map (· + 1)  -- Option.map",
            leanCheck:
              "example : (some 3).map (· + 1) = some 4 := rfl\nexample : (1, \"a\").swap = (\"a\", 1) := rfl",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "HEAD-TYPE NAMESPACE LOOKUP",
              machineLabel: "T.foo insertion",
              slots: [
                { id: "fs1", coinLabel: "(some 3).map f", outputLabel: "Option.map f (some 3)", outputType: "Option Nat", chuteShape: "capsule", note: "Head type is `Option`, so resolves `Option.map`!" },
                { id: "fs2", coinLabel: "(1, \"a\").swap", outputLabel: "Prod.swap (1, \"a\")", outputType: "String × Nat", chuteShape: "gem", note: "Head type is `Prod`, resolves `Prod.swap`!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Even `Point.add` with two `Point` parameters always fills the FIRST `Point` slot — leaving `q` cleanly for the second!",
            durationMs: 2800,
            highlightCode: "def Point.sub (p q : Point) := (p.x - q.x, p.y - q.y)\n#eval p.sub q -- Point.sub p q",
            leanCheck:
              "structure PtF3 where\n  x : Nat\n  y : Nat\ndef PtF3.sub (p q : PtF3) : Nat × Nat := (p.x - q.x, p.y - q.y)\nexample : (PtF3.mk 9 5).sub ⟨4, 2⟩ = (5, 3) := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "p", label: "p", typeBadge: "1st Point slot", value: "⟨9, 5⟩", role: "type", highlight: true },
                { id: "q", label: "q", typeBadge: "2nd Point slot", value: "⟨4, 2⟩", role: "value" }
              ],
              callout: "Receiver fills the FIRST explicit parameter of matching type."
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Uniform Projection Across Structures, Inductives, and Proofs",
        takeaway:
          "Because `And`, `Eq`, and `Iff` are just inductive/structure types in `Prop`, dot notation makes proof terms razor-sharp: `h.left`, `h.symm`, `h.trans h₂`, `h.mp`.",
        analogy: {
          world: "Proof-Term Chaining Shorthand",
          setting:
            "Turn verbose `Eq.trans (Eq.symm h1) h2` into readable `h1.symm.trans h2` via the exact same structure projection rule.",
          icon: "lens",
          bridge: [
            { realLife: "Flip an equality", inLean: "`h.symm` → `Eq.symm h`", familiar: "Coq `eq_sym h`" },
            { realLife: "Chain equalities", inLean: "`h1.trans h2` → `Eq.trans h1 h2`", familiar: "Coq `eq_trans`" },
            { realLife: "Unpack conjunction", inLean: "`h.1` / `h.left`", familiar: "Structure projection" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Proof Terms",
            caption:
              "Watch verbose prefix proof terms collapse into crisp left-to-right chains via generalized projection.",
            durationMs: 2800,
            highlightCode: "example (h1 : a = b) (h2 : a = c) : b = c := h1.symm.trans h2",
            leanCheck: "example {α : Type} {a b c : α} (h1 : a = b) (h2 : a = c) : b = c := h1.symm.trans h2",
            funTip:
              "Dot notation even looks through `abbrev` aliases and parent structures (inheritance!) to find lemmas in ancestor namespaces.",
            visual: {
              template: "rewrite-lens",
              title: "PROOF CHAIN DESUGARING",
              steps: [
                { id: "pr1", actionLabel: "Surface", ruleNote: "Left-to-right proof", beforeExpr: "h1.symm.trans h2", focusExpr: ".symm", afterExpr: "(Eq.symm h1).trans h2", status: "start" },
                { id: "pr2", actionLabel: "Kernel Term", ruleNote: "Standard `Eq.trans`", beforeExpr: "(Eq.symm h1).trans h2", focusExpr: ".trans h2", afterExpr: "Eq.trans (Eq.symm h1) h2", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Click each `Prop` connective proof to inspect what kernel lemma dot notation resolves automatically.",
            durationMs: 3000,
            highlightCode: "example (h : p ∧ q) : q ∧ p := ⟨h.right, h.left⟩",
            leanCheck:
              "example (p q : Prop) (h : p ∧ q) : q ∧ p := ⟨h.right, h.left⟩\nexample (p q : Prop) (h : p ↔ q) (hp : p) : q := h.mp hp",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "PROP PROOF DOT DISPATCH",
              machineLabel: "h.lemma",
              slots: [
                { id: "ps1", coinLabel: "h.symm", coinType: "Eq a b", outputLabel: "Eq.symm h", outputType: "b = a", chuteShape: "gem", note: "Head type is `Eq`!" },
                { id: "ps2", coinLabel: "h.mp hp", coinType: "Iff p q", outputLabel: "Iff.mp h hp", outputType: "q", chuteShape: "ticket", note: "Head type is `Iff`!" },
                { id: "ps3", coinLabel: "h.left", coinType: "And p q", outputLabel: "And.left h", outputType: "p", chuteShape: "box", note: "Structure projection of `And`!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "In the kernel there is ZERO special dot AST — `h1.symm.trans h2` elaborates to the exact same `Eq.trans (Eq.symm h1) h2` term.",
            durationMs: 2800,
            highlightCode: "example (h1 : a = b) (h2 : b = c) : h1.trans h2 = Eq.trans h1 h2 := rfl",
            leanCheck:
              "example {α : Type} {a b c : α} (h1 : a = b) (h2 : b = c) : h1.trans h2 = Eq.trans h1 h2 := rfl",
            visual: {
              template: "balance-scale",
              title: "DEFINITIONAL IDENTITY OF DOT SUGAR",
              leftPan: { label: "Dot Syntax", expr: "h1.trans h2" },
              rightPan: { label: "Kernel Term", expr: "Eq.trans h1 h2" },
              initialTilt: "balanced",
              steps: [
                { id: "bs1", buttonLabel: "Check rfl", leftExpr: "h1.trans h2", rightExpr: "Eq.trans h1 h2", tilt: "balanced", rule: "Elaboration", note: "Identical kernel expressions — proved by rfl!" }
              ],
              stamp: "rfl ✓"
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #48 — Ch. 9: Default Field Values & Multi-Source Record Update
   * ========================================================================= */
  {
    id: "tpil4-struct-default-and-multi-with",
    conceptTag: "Defaults & Multi-with",
    summary:
      "Record literals accept named fields in any order, fill omitted fields from defaults, and `{ s1, s2 with z := 9 }` copies missing fields from `s1` first, then falls back to `s2`!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Structures-and-Records/",
      sectionId: "objects",
      quoteExact:
        "Record update is another common operation which amounts to creating a new record object by modifying the value of one or more fields in an old one.",
      fallbackIndex: 4
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Form-Filler Pulling From Multiple ID Cards",
        takeaway:
          "Writing `{ card1, card2 with z := 9 }` builds a brand-new record by using your explicit `z := 9`, copying remaining fields from `card1` first, and falling back to `card2` — leaving both originals untouched!",
        analogy: {
          world: "Smart Auto-Fill Form Desk",
          setting:
            "Hand the clerk two old ID cards plus one sticky note (`z := 9`). The clerk fills your new form cleanly without scratching out either old card!",
          icon: "notebook",
          bridge: [
            { realLife: "Your handwritten sticky note", inLean: "`with z := 9`" },
            { realLife: "First ID card checked first", inLean: "`s1` in `{ s1, s2 with ... }`" },
            { realLife: "Backup card for leftovers", inLean: "`s2` fallback fields" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Pick a scenario on the dial! Whether you leave defaults blank, tweak one field (`{ p with x := 5 }`), or merge two cards, originals stay 100% immutable.",
            durationMs: 2800,
            highlightCode:
              "structure Point where\n  x : Nat := 0\n  y : Nat := 0\n#eval { ({ x := 1, y := 2 } : Point) with x := 9 }",
            leanCheck:
              "structure PtU1 where\n  x : Nat := 0\n  y : Nat := 0\nexample : ({ ({ x := 1, y := 2 } : PtU1) with x := 9 }) = ⟨9, 2⟩ := rfl",
            funTip:
              "In Lean's `{ s1, s2 with ... }`, the LEFTMOST source `s1` wins on shared fields — the opposite of JavaScript's `{ ...s1, ...s2 }`!",
            visual: {
              template: "dependent-dial",
              title: "AUTO-FILL RECORD FORM",
              signature: "{ s1, s2 with overrides }",
              inputParam: "Form Mode",
              cases: [
                {
                  id: "d1",
                  inputValue: "Defaults `{}`",
                  resultingType: "x := 0, y := 0",
                  sampleOutput: "⟨0, 0⟩",
                  note: "Omitted fields grab their blueprint default values!",
                  role: "type",
                  selected: true
                },
                {
                  id: "d2",
                  inputValue: "Single `{ p with x := 9 }`",
                  resultingType: "x := 9, y := p.y",
                  sampleOutput: "⟨9, 2⟩",
                  note: "Copies `y` from `p`, overrides only `x`!",
                  role: "value"
                },
                {
                  id: "d3",
                  inputValue: "Multi `{ s1, s2 with z := 9 }`",
                  resultingType: "s1 first, then s2",
                  sampleOutput: "⟨s1.x, s2.y, 9⟩",
                  note: "Pulls missing fields left-to-right from `s1`, then `s2`!",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Compare the original card and the newly filled receipt on the ledger! Updating a record NEVER mutates the old one.",
            durationMs: 3000,
            highlightCode: "def p1 : Point := { y := 2, x := 1 }\ndef p2 : Point := { p1 with x := 9 }",
            leanCheck:
              "structure PtU2 where\n  x : Nat := 0\n  y : Nat := 0\ndef p1B2 : PtU2 := { y := 2, x := 1 }\ndef p2B2 : PtU2 := { p1B2 with x := 9 }\nexample : p1B2.x = 1 ∧ p2B2.x = 9 := ⟨rfl, rfl⟩",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "IMMUTABLE COPY VS OLD ID CARD",
              toggleA: "Old Card p1",
              toggleB: "New Copy p2",
              items: [
                { id: "i1", label: "p1 (untouched!)", detail: "x := 1, y := 2 still intact!", badge: "Original", active: true },
                { id: "i2", label: "p2 ({ p1 with x := 9 })", detail: "x := 9, y := 2 freshly minted!", badge: "New Copy" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Even two DIFFERENT record shapes (`Pt2D` and `Label`) can feed a bigger 3-field record using `{ p, lbl with z := 9 }`!",
            durationMs: 2800,
            highlightCode: "def full : Pt3D := { p2d, meta with z := 9 }",
            leanCheck:
              "structure A3B where\n  x : Nat\n  y : Nat\nstructure B3B where\n  y : Nat\n  tag : String\nstructure C3B where\n  x : Nat\n  y : Nat\n  tag : String\n  z : Nat\nexample : ({ ({ x := 1, y := 2 } : A3B), ({ y := 99, tag := \"hi\" } : B3B) with z := 9 } : C3B) = ⟨1, 2, \"hi\", 9⟩ := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "s1", label: "s1 : A", typeBadge: "Checked 1st", value: "x:=1, y:=2", role: "type", highlight: true },
                { id: "s2", label: "s2 : B", typeBadge: "Fallback", value: "tag:=\"hi\"", role: "value" },
                { id: "out", label: "Result : C", typeBadge: "z := 9", value: "⟨1, 2, \"hi\", 9⟩", role: "proof", highlight: true }
              ],
              callout: "s1.y = 2 beats s2.y = 99 because s1 is listed first!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Like TypeScript Object Spread — Watch the Left-First Precedence!",
        takeaway:
          "Lean's `{ s1, s2 with z := 9 }` mirrors `{ ...s2, ...s1, z: 9 }` in TS or C# `with`-expressions, EXCEPT Lean resolves sources LEFT-to-RIGHT (`s1` beats `s2`) and type-checks every field at compile time.",
        analogy: {
          world: "Type-Safe Immutable Spread Operator",
          setting:
            "Order-independent named initializers, default field values, and multi-source functional copy — with ZERO runtime reflection.",
          icon: "notebook",
          bridge: [
            { realLife: "Named init any order", inLean: "`{ y := 2, x := 1 }`", familiar: "C#/Kotlin named args" },
            { realLife: "Default property values", inLean: "`x : Nat := 0`", familiar: "TS/Python dataclass defaults" },
            { realLife: "Leftmost source wins!", inLean: "`{ s1, s2 with z := 9 }`", familiar: "TS `{ ...s2, ...s1, z: 9 }`" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. OOP Contrast",
            caption:
              "Spot the crucial gotcha coming from JS/TS: in `{ ...a, ...b }`, RIGHTMOST `b` wins. In Lean `{ a, b with ... }`, LEFTMOST `a` wins, while explicit `with` fields always beat both!",
            durationMs: 2800,
            highlightCode: "let merged : Config := { overrides, defaults with port := 8080 }",
            leanCheck:
              "structure CfgO1 where\n  host : String := \"localhost\"\n  port : Nat := 80\nexample : ({ ({ host := \"api\" } : CfgO1), ({ host := \"db\", port := 5432 } : CfgO1) with port := 8080 } : CfgO1) = ⟨\"api\", 8080⟩ := rfl",
            funTip:
              "Put your higher-priority config FIRST in `{ userCfg, defaultCfg with ... }` — it reads naturally as 'prefer userCfg, fall back to defaultCfg'!",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript",
              toLang: "Lean 4",
              fromCode: "{ ...defaults, ...user, port: 8080 }",
              toCode: "{ user, defaults with port := 8080 }",
              mappings: [
                { fromTerm: "Rightmost spread wins", toTerm: "Leftmost source wins", note: "`user` overrides `defaults`!", active: true },
                { fromTerm: "Trailing `port: 8080`", toTerm: "`with port := 8080`", note: "Explicit fields always win!" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Dial through default initialization, single-record copy, and multi-source merging.",
            durationMs: 3000,
            highlightCode: "structure Cfg where host : String := \"localhost\"; port : Nat := 80",
            leanCheck:
              "structure CfgO2 where\n  host : String := \"localhost\"\n  port : Nat := 80\nexample : ({} : CfgO2) = ⟨\"localhost\", 80⟩ := rfl",
            visual: {
              template: "dependent-dial",
              title: "CONFIG PRECEDENCE DIAL",
              signature: "Cfg update",
              inputParam: "Literal",
              cases: [
                { id: "co1", inputValue: "{}", resultingType: "Defaults only", sampleOutput: "localhost:80", note: "Both fields take struct defaults.", role: "type", selected: true },
                { id: "co2", inputValue: "{ user, def with port := 443 }", resultingType: "user.host + 443", sampleOutput: "api:443", note: "Explicit `with` > 1st source > 2nd source > default!", role: "value" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Default values can even depend on earlier fields of the same structure (`y : Nat := x + 1`), checked strictly at compile time!",
            durationMs: 2800,
            highlightCode: "structure Range where\n  lo : Nat := 0\n  hi : Nat := lo + 10",
            leanCheck:
              "structure RangeO3 where\n  lo : Nat := 0\n  hi : Nat := lo + 10\nexample : ({ lo := 5 } : RangeO3) = ⟨5, 15⟩ := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "DEPENDENT DEFAULT EVALUATION",
              items: [
                { id: "r1", label: "{ lo := 5 }", detail: "hi auto-computes lo + 10 = 15!", badge: "Computed", active: true },
                { id: "r2", label: "{}", detail: "lo := 0, hi := 0 + 10 = 10!", badge: "Both Default" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Functional Record Update With Multi-Source Field Resolution",
        takeaway:
          "Record update `{ s1, s2 with ... }` elaborates purely to a constructor call projecting missing fields from the first matching source — supporting heterogeneous source types too!",
        analogy: {
          world: "Heterogeneous Record Builder",
          setting:
            "Unlike Haskell's `{ r | x = 9 }` (single source, same type), Lean lets multiple differently-typed records contribute matching field names cleanly.",
          icon: "notebook",
          bridge: [
            { realLife: "Single-record copy", inLean: "`{ r with x := 9 }`", familiar: "Haskell `r { x = 9 }`" },
            { realLife: "Cross-type field pull", inLean: "`{ r2d, meta with z := 9 }`", familiar: "Beyond Haskell/OCaml!" },
            { realLife: "Dependent defaults", inLean: "`hi : Nat := lo + 1`", familiar: "Telescope defaults" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Pure Sugar",
            caption:
              "Every `{ s with x := 9 }` elaborates directly to `Point.mk 9 s.y` — zero lens library needed for flat functional updates!",
            durationMs: 2800,
            highlightCode: "{ p with x := 9 }  -- elaborates to Point.mk 9 p.y",
            leanCheck:
              "structure PtF1 where\n  x : Nat\n  y : Nat\nexample (p : PtF1) : ({ p with x := 9 }) = PtF1.mk 9 p.y := rfl",
            funTip:
              "Because `{ p with x := 9 }` is definitionally equal (`rfl`) to `Point.mk 9 p.y`, proofs unfold record updates effortlessly!",
            visual: {
              template: "balance-scale",
              title: "RECORD UPDATE ELABORATION",
              leftPan: { label: "Update Syntax", expr: "{ p with x := 9 }" },
              rightPan: { label: "Constructor", expr: "Point.mk 9 p.y" },
              initialTilt: "balanced",
              steps: [
                { id: "f1b", buttonLabel: "Verify rfl", leftExpr: "{ p with x := 9 }", rightExpr: "Point.mk 9 p.y", tilt: "balanced", rule: "Elaboration", note: "Definitionally identical — rfl!" }
              ],
              stamp: "rfl ✓"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect how precedence resolves when `s1` and `s2` share field names.",
            durationMs: 3000,
            highlightCode: "{ s1, s2 with z := 9 }",
            leanCheck:
              "structure LeftF2 where\n  x : Nat\n  y : Nat\nstructure RightF2 where\n  y : Nat\n  w : Nat\nstructure BothF2 where\n  x : Nat\n  y : Nat\n  w : Nat\n  z : Nat\nexample (a : LeftF2) (b : RightF2) : ({ a, b with z := 9 } : BothF2) = ⟨a.x, a.y, b.w, 9⟩ := rfl",
            visual: {
              template: "dependent-dial",
              title: "SOURCE RESOLUTION ORDER",
              signature: "{ a, b with z := 9 }",
              inputParam: "Field",
              cases: [
                { id: "fd1", inputValue: "x", resultingType: "a.x", sampleOutput: "From a", note: "Found in first source `a`.", role: "type", selected: true },
                { id: "fd2", inputValue: "y", resultingType: "a.y (beats b.y!)", sampleOutput: "From a", note: "Left-to-right precedence picks `a.y`.", role: "value" },
                { id: "fd3", inputValue: "w", resultingType: "b.w", sampleOutput: "From b", note: "Not in `a`, so falls back to `b.w`.", role: "proof" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Default field values are stored as hidden `Struct.field._default` definitions — so `{}` stays 100% pure and inspectable.",
            durationMs: 2800,
            highlightCode: "structure Opts where\n  retries : Nat := 3\n  timeout : Nat := 30",
            leanCheck:
              "structure OptsF3 where\n  retries : Nat := 3\n  timeout : Nat := 30\nexample : ({ retries := 5 } : OptsF3) = ⟨5, 30⟩ := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "DEFAULT FIELD RECEIPT",
              items: [
                { id: "d1", label: "retries := 5", detail: "Explicit override wins", badge: "Explicit", active: true },
                { id: "d2", label: "timeout := 30", detail: "Filled from Opts.timeout._default", badge: "Default" }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Ergonomic Algebraic Bundle Assembly via Multi-Source `with`",
        takeaway:
          "Multi-source `{ g, m with ... }` lets mathematicians assemble rich algebraic structures (`Ring` from `AddGroup` + `Monoid`) cleanly while preserving definitional field equalities.",
        analogy: {
          world: "Algebraic Bundle Merger",
          setting:
            "Combine two proven algebraic structures (`AddOp` + `MulOp`) plus the distributivity proof in one crisp record literal.",
          icon: "notebook",
          bridge: [
            { realLife: "Combine existing proofs", inLean: "`{ addS, mulS with distrib := h }`", familiar: "Mathlib bundle assembly" },
            { realLife: "Auto-proved default fields", inLean: "`inv_law := by simp`", familiar: "Auto-param / tactic defaults" },
            { realLife: "Definitionally clean", inLean: "`rfl` on projections", familiar: "Zero opaque wrappers" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Algebraic Bundles",
            caption:
              "Build a combined algebraic record directly from two smaller records plus the new connecting axiom!",
            durationMs: 2800,
            highlightCode: "def mkSemi (a : HasAdd α) (m : HasMul α) (hd : ...) : Semi α :=\n  { a, m with distrib := hd }",
            leanCheck:
              "structure AddOpP1 (α : Type) where add : α → α → α\nstructure MulOpP1 (α : Type) where mul : α → α → α\nstructure SemiP1 (α : Type) where\n  add : α → α → α\n  mul : α → α → α\n  zero : α\nexample : ({ ({ add := (· + ·) } : AddOpP1 Nat), ({ mul := (· * ·) } : MulOpP1 Nat) with zero := 0 } : SemiP1 Nat).add 2 3 = 5 := rfl",
            funTip:
              "You can even give a proof field a tactic default like `comm : ... := by omega` using autoparameters, so callers omit trivial proofs!",
            visual: {
              template: "dependent-dial",
              title: "ALGEBRAIC BUNDLE MERGE",
              signature: "{ addS, mulS with zero := 0 }",
              inputParam: "Bundle Field",
              cases: [
                { id: "pb1", inputValue: "add", resultingType: "addS.add", sampleOutput: "Nat.add", note: "Copied definitionally from `addS`.", role: "type", selected: true },
                { id: "pb2", inputValue: "mul", resultingType: "mulS.mul", sampleOutput: "Nat.mul", note: "Copied definitionally from `mulS`.", role: "value" },
                { id: "pb3", inputValue: "zero", resultingType: "0", sampleOutput: "Explicit", note: "Supplied after `with`.", role: "proof" }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Watch an autoparameter proof field (`:= by decide`) automatically discharge when omitted!",
            durationMs: 3000,
            highlightCode: "structure PosNat where\n  val : Nat\n  pos : 0 < val := by decide",
            leanCheck:
              "structure PosNatP2 where\n  val : Nat\n  pos : 0 < val := by decide\nexample : ({ val := 7 } : PosNatP2).val = 7 := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "AUTOPARAMETER PROOF DEFAULT",
              items: [
                { id: "ap1", label: "val := 7", detail: "User provides the data", badge: "Input", active: true },
                { id: "ap2", label: "pos := by decide", detail: "Lean auto-proves 0 < 7!", badge: "Auto-Proved" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Because `{ s1, s2 with ... }` unfolds directly to the flat constructor, projection equations hold by `rfl`.",
            durationMs: 2800,
            highlightCode: "example (p : Point) : ({ p with y := 0 }).x = p.x := rfl",
            leanCheck:
              "structure PtP3 where\n  x : Nat\n  y : Nat\nexample (p : PtP3) : ({ p with y := 0 }).x = p.x := rfl",
            visual: {
              template: "balance-scale",
              title: "PROJECTION REDUCTION",
              leftPan: { label: "Updated Field", expr: "({ p with y := 0 }).x" },
              rightPan: { label: "Original", expr: "p.x" },
              initialTilt: "balanced",
              steps: [
                { id: "p3s", buttonLabel: "Reduce", leftExpr: "p.x", rightExpr: "p.x", tilt: "balanced", rule: "ι-reduction", note: "Unchanged field reduces directly to p.x!" }
              ],
              stamp: "rfl ✓"
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #49 — Ch. 9: Multiple Structure Inheritance (Diamond-Safe `extends`)
   * ========================================================================= */
  {
    id: "tpil4-struct-multiple-inheritance",
    conceptTag: "Diamond-Safe extends",
    summary:
      "When `ColorLabelPoint` extends BOTH `ColorPoint` and `LabelPoint` (both extending `Point`), Lean merges the shared `Point` foundation cleanly once — zero duplicated fields!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Structures-and-Records/",
      sectionId: "inheritance",
      quoteExact:
        "In the next example, we define a structure using multiple inheritance, and then define an object using objects of the parent structures.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Merging Two House Blueprints on One Foundation",
        takeaway:
          "Combine a Colored Point blueprint and a Labeled Point blueprint — both share the same `(x, y)` foundation, so Lean builds ONE `(x, y)` base plus `color` and `label`, never double-counting!",
        analogy: {
          world: "Shared House Blueprint Merger",
          setting:
            "Blueprint A adds a paint color to a house foundation; Blueprint B adds a nameplate to the same foundation. Merge them with `extends A, B` and you get ONE foundation with both features!",
          icon: "curtain",
          bridge: [
            { realLife: "Shared house foundation `(x, y)`", inLean: "Base `structure Point`" },
            { realLife: "Merge two add-on blueprints", inLean: "`extends ColorPt, LabelPt`" },
            { realLife: "Auto-built parent views", inLean: "`.toColorPt` & `.toLabelPt`" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Pull back the curtain to see how Lean deduplicates the diamond! Both parents carry `Point`, yet the merged record keeps ONE `x` and ONE `y`.",
            durationMs: 2800,
            highlightCode:
              "structure ColorPt extends Point where color : String\nstructure LabelPt extends Point where label : String\nstructure FancyPt extends ColorPt, LabelPt",
            leanCheck:
              "structure PtI1 where\n  x : Nat\n  y : Nat\nstructure ColI1 extends PtI1 where color : String\nstructure LblI1 extends PtI1 where label : String\nstructure FancyI1 extends ColI1, LblI1\nexample : ({ x := 1, y := 2, color := \"red\", label := \"A\" } : FancyI1).toLblI1.x = 1 := rfl",
            funTip:
              "Both `f.toColorPt.toPoint` AND `f.toLabelPt.toPoint` point to the EXACT same `(x, y)` — Lean even proves them equal by `rfl`!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "DIAMOND BLUEPRINT DEDUPLICATION",
              scenes: [
                {
                  id: "sc1",
                  triggerLabel: "Two Parents",
                  focusedExpr: "ColorPt + LabelPt",
                  contextItems: [
                    { name: "ColorPt", value: "Point(x,y) + color", visible: true },
                    { name: "LabelPt", value: "Point(x,y) + label", visible: true }
                  ],
                  goalOrResult: "Both need Point(x, y)",
                  note: "Naively gluing them would make TWO copies of (x, y)!"
                },
                {
                  id: "sc2",
                  triggerLabel: "Lean Merge",
                  focusedExpr: "extends ColorPt, LabelPt",
                  contextItems: [
                    { name: "One Point", value: "x, y stored ONCE!", visible: true, highlight: true },
                    { name: "Extras", value: "color + label", visible: true, highlight: true }
                  ],
                  goalOrResult: "Zero duplicate fields!",
                  note: "Lean automatically merges the shared Point foundation!"
                }
              ],
              initialScene: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Check the bouncer gate when building a `FancyPt` from two parent objects `{ cp, lp with }`: matching `(x, y)` passes cleanly, while missing a required field gets caught before running!",
            durationMs: 3000,
            highlightCode: "def f : FancyPt := { cp, lp with }",
            leanCheck:
              "structure PtI2 where\n  x : Nat\n  y : Nat\nstructure ColI2 extends PtI2 where color : String\nstructure LblI2 extends PtI2 where label : String\nstructure FancyI2 extends ColI2, LblI2\nexample (c : ColI2) (l : LblI2) : ({ c, l with } : FancyI2).label = l.label := rfl",
            visual: {
              template: "bouncer-gate",
              title: "MERGED BLUEPRINT INSPECTOR",
              gateRule: "All fields filled, shared base unified",
              scannerLabel: "Structure Check",
              visitors: [
                { id: "v1", name: "{ cp, lp with }", badge: "All 4 fields", pass: true, verdict: "BUILT", reason: "Grabs x, y, color from cp and label from lp!" },
                { id: "v2", name: "{ x:=1, y:=2, color:=\"red\" }", badge: "No label!", pass: false, verdict: "MISSING FIELD", reason: "Lean stops you: field `label` was forgotten!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Read the child as EITHER parent anytime using the auto-generated `.toColorPt` and `.toLabelPt` views — both agree on `x` by `rfl`!",
            durationMs: 2800,
            highlightCode: "example (f : FancyPt) : f.toColorPt.toPoint = f.toLabelPt.toPoint := rfl",
            leanCheck:
              "structure PtI3 where\n  x : Nat\n  y : Nat\nstructure ColI3 extends PtI3 where color : String\nstructure LblI3 extends PtI3 where label : String\nstructure FancyI3 extends ColI3, LblI3\nexample (f : FancyI3) : f.toColI3.toPtI3 = f.toLblI3.toPtI3 := rfl",
            visual: {
              template: "balance-scale",
              title: "BOTH DIAMOND PATHS EQUAL!",
              leftPan: { label: "Left Path", expr: "f.toColorPt.x" },
              rightPan: { label: "Right Path", expr: "f.toLabelPt.x" },
              initialTilt: "balanced",
              steps: [
                { id: "d3", buttonLabel: "Verify Diamond", leftExpr: "f.x", rightExpr: "f.x", tilt: "balanced", rule: "Diamond rfl", note: "Both paths read the exact same field!" }
              ],
              stamp: "rfl ✓"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "C++'s Dreaded Diamond Problem — Solved Automatically With Zero Vtables",
        takeaway:
          "Java bans multi-class inheritance and C++ needs `virtual` base pointers to survive diamonds; Lean's `extends A, B` deduplicates shared ancestor fields statically with zero vtable overhead.",
        analogy: {
          world: "Zero-Vtable Virtual Inheritance",
          setting:
            "Store parent A directly, add only the NEW fields from parent B, and synthesize `toB` as an inline pure function — solving the diamond cleanly.",
          icon: "curtain",
          bridge: [
            { realLife: "Shared base class", inLean: "Deduplicated `toBase`", familiar: "C++ `virtual public Base`" },
            { realLife: "Upcast to parent", inLean: "`obj.toParentB`", familiar: "Zero-cost static upcast" },
            { realLife: "No ambiguity error!", inLean: "`obj.x` always unambiguous", familiar: "No C++ diamond clash!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. OOP Contrast",
            caption:
              "In C++, inheriting `Base` twice duplicates `Base::x` unless you pay for `virtual` vtable indirection. Lean merges identical ancestor fields automatically at compile time!",
            durationMs: 2800,
            highlightCode: "structure C extends A, B\n#check @C.toA\n#check @C.toB",
            leanCheck:
              "structure BaseO1 where id : Nat\nstructure LeftO1 extends BaseO1 where a : Nat\nstructure RightO1 extends BaseO1 where b : Nat\nstructure BothO1 extends LeftO1, RightO1\nexample (x : BothO1) : x.toLeftO1.id = x.toRightO1.id := rfl",
            funTip:
              "Lean stores `toLeftO1` as a subobject and synthesizes `def toRightO1` from `toLeftO1.toBaseO1` + `b` — zero duplicated bytes in memory!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "MEMORY LAYOUT OF extends A, B",
              scenes: [
                {
                  id: "mo1",
                  triggerLabel: "C++ Non-Virtual",
                  focusedExpr: "A::Base + B::Base",
                  contextItems: [{ name: "Duplicate!", value: "Two copies of id!", visible: true, highlight: true }],
                  goalOrResult: "Ambiguous x.id!",
                  note: "Compiler rejects x.id without disambiguation."
                },
                {
                  id: "mo2",
                  triggerLabel: "Lean Layout",
                  focusedExpr: "toA + B's extra fields",
                  contextItems: [
                    { name: "Stored", value: "toA (contains Base) + b", visible: true, highlight: true },
                    { name: "Synthesized", value: "def toB := ⟨toA.toBase, b⟩", visible: true }
                  ],
                  goalOrResult: "Zero duplication, zero vtable!",
                  note: "Both paths reduce to the exact same Base!"
                }
              ],
              initialScene: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect which constructions pass Lean's structure checker when merging parents.",
            durationMs: 3000,
            highlightCode: "def c : Both := { leftObj, rightObj with }",
            leanCheck:
              "structure BaseO2 where id : Nat\nstructure LeftO2 extends BaseO2 where a : Nat\nstructure RightO2 extends BaseO2 where b : Nat\nstructure BothO2 extends LeftO2, RightO2\nexample : ({ ({ id := 1, a := 2 } : LeftO2), ({ id := 9, b := 3 } : RightO2) with } : BothO2).id = 1 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "CONSTRUCTOR MERGE CHECK",
              gateRule: "Leftmost parent supplies shared Base",
              visitors: [
                { id: "ov1", name: "{ leftObj, rightObj with }", badge: "id:=1, a:=2, b:=3", pass: true, verdict: "MERGED", reason: "Cleanly merges shared Base from leftObj + b from rightObj!" },
                { id: "ov2", name: "{ a := 2, b := 3 }", badge: "No id!", pass: false, verdict: "INCOMPLETE", reason: "Shared Base field `id` must still be provided!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Direct field access `c.id`, `c.a`, `c.b` works flatly without ever writing `c.toLeft.toBase.id`.",
            durationMs: 2800,
            highlightCode: "#eval c.id + c.a + c.b",
            leanCheck:
              "structure BaseO3 where id : Nat\nstructure LeftO3 extends BaseO3 where a : Nat\nstructure RightO3 extends BaseO3 where b : Nat\nstructure BothO3 extends LeftO3, RightO3\nexample : ({ id := 1, a := 2, b := 3 } : BothO3).id + ({ id := 1, a := 2, b := 3 } : BothO3).b = 4 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "f1", label: "c.id", typeBadge: "Base", value: "1", role: "type", highlight: true },
                { id: "f2", label: "c.a", typeBadge: "Left", value: "2", role: "value" },
                { id: "f3", label: "c.b", typeBadge: "Right", value: "3", role: "proof" }
              ],
              callout: "Flat ergonomic access on top of diamond-safe projections."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Compositional Record Subtyping & Auto-Generated Projections",
        takeaway:
          "Structure `extends` gives algebraic data records compositional subtyping via auto-generated `toParent` projections — powering Lean's entire `Functor → Applicative → Monad` hierarchy!",
        analogy: {
          world: "Modular Record Composition",
          setting:
            "Every type class in Lean IS a `structure`, so `extends` is literally how `Monad` inherits `Applicative` and `Bind` without diamond clashes.",
          icon: "curtain",
          bridge: [
            { realLife: "Record composition", inLean: "`structure C extends A, B`", familiar: "Scala traits / Haskell superclasses" },
            { realLife: "Parent projection", inLean: "`C.toA`, `C.toB`", familiar: "Explicit coercion witnesses" },
            { realLife: "Shared ancestor", inLean: "Merged once in kernel", familiar: "Powers `Applicative` + `Bind`" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. FP Hierarchy",
            caption:
              "Peek behind `Monad`: it extends `Applicative` and `Bind` (which both relate to `Functor`) using the exact same diamond-safe `structure ... extends` mechanism!",
            durationMs: 2800,
            highlightCode: "structure Named where name : String\nstructure Aged extends Named where age : Nat",
            leanCheck:
              "structure NamedF1 where name : String\nstructure AgedF1 extends NamedF1 where age : Nat\nstructure StaffF1 extends NamedF1 where role : String\nstructure MemberF1 extends AgedF1, StaffF1\nexample (m : MemberF1) : m.toAgedF1.name = m.toStaffF1.name := rfl",
            funTip:
              "Passing a child to a function expecting a parent is one dot away (`greet m.toNamed`), with zero runtime wrapping!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "COMPOSITIONAL PROJECTIONS",
              scenes: [
                {
                  id: "fp1",
                  triggerLabel: "Member Fields",
                  focusedExpr: "Member extends Aged, Staff",
                  contextItems: [
                    { name: "toAged", value: "Stored subobject", visible: true, highlight: true },
                    { name: "role", value: "New field from Staff", visible: true }
                  ],
                  goalOrResult: "Minimal product layout",
                  note: "Only genuinely new fields are added!"
                },
                {
                  id: "fp2",
                  triggerLabel: "toStaff Projection",
                  focusedExpr: "def toStaff m := ⟨m.toNamed, m.role⟩",
                  contextItems: [{ name: "Coherence", value: "m.toAged.toNamed ≡ m.toStaff.toNamed", visible: true, highlight: true }],
                  goalOrResult: "Definitional rfl!",
                  note: "Diamond coherence holds automatically!"
                }
              ],
              initialScene: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "See how overriding a default field in a child structure cleanly specializes the parent blueprint.",
            durationMs: 3000,
            highlightCode: "structure Base where tag : String := \"base\"\nstructure Sub extends Base where tag := \"sub\"",
            leanCheck:
              "structure BaseF2 where tag : String := \"base\"\nstructure SubF2 extends BaseF2 where tag := \"sub\"\nexample : ({} : SubF2).tag = \"sub\" := rfl",
            visual: {
              template: "dependent-dial",
              title: "CHILD DEFAULT OVERRIDE",
              signature: "extends Base where tag := ...",
              inputParam: "Record",
              cases: [
                { id: "f2a", inputValue: "({} : Base)", resultingType: "Base", sampleOutput: "\"base\"", note: "Uses parent default.", role: "type", selected: true },
                { id: "f2b", inputValue: "({} : Sub)", resultingType: "Sub", sampleOutput: "\"sub\"", note: "Child overrides default cleanly!", role: "value" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Verify both projections agree definitionally (`rfl`) on any diamond-inherited structure.",
            durationMs: 2800,
            highlightCode: "example (m : Member) : m.toAged.toNamed = m.toStaff.toNamed := rfl",
            leanCheck:
              "structure NamedF3 where name : String\nstructure AgedF3 extends NamedF3 where age : Nat\nstructure StaffF3 extends NamedF3 where role : String\nstructure MemberF3 extends AgedF3, StaffF3\nexample (m : MemberF3) : m.toAgedF3.toNamedF3 = m.toStaffF3.toNamedF3 := rfl",
            visual: {
              template: "balance-scale",
              title: "DIAMOND COHERENCE",
              leftPan: { label: "Via Aged", expr: "m.toAged.toNamed" },
              rightPan: { label: "Via Staff", expr: "m.toStaff.toNamed" },
              initialTilt: "balanced",
              steps: [
                { id: "f3s", buttonLabel: "Check rfl", leftExpr: "m.toNamed", rightExpr: "m.toNamed", tilt: "balanced", rule: "Subobject η", note: "Both collapse to the same subobject!" }
              ],
              stamp: "rfl ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Diamond-Safe Algebraic Hierarchies With Definitional Coherence (`rfl`)",
        takeaway:
          "Lean 4's new-style subobject inheritance ensures that in algebraic diamonds (e.g. `Semigroup → Monoid` & `CommSemigroup → CommMonoid`), both paths to `Mul` are definitionally equal (`rfl`)!",
        analogy: {
          world: "Diamond-Safe Mathlib Hierarchy",
          setting:
            "Without definitional diamond coherence, `a * b` from `Monoid` vs `CommSemigroup` wouldn't unify! Lean's `extends` guarantees `rfl` coherence automatically.",
          icon: "curtain",
          bridge: [
            { realLife: "Two paths to `Mul`", inLean: "`toMonoid.toMul = toComm.toMul`", familiar: "Solves Coq/Lean 3 diamond woes!" },
            { realLife: "Definitional equality", inLean: "Proved by `rfl`", familiar: "Kernel η on structures" },
            { realLife: "Custom parent renaming", inLean: "`extends A as leftA`", familiar: "Disambiguate projection names" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Algebraic Diamond",
            caption:
              "Inspect the classic algebraic diamond: `CommMonoid` extends both `Monoid` and `CommMagma` over a shared `Magma`.",
            durationMs: 2800,
            highlightCode:
              "structure Magma (α) where op : α → α → α\nstructure CommMonoid (α) extends Monoid α, CommMagma α",
            leanCheck:
              "structure MagmaP1 (α : Type) where op : α → α → α\nstructure UnitalP1 (α : Type) extends MagmaP1 α where e : α\nstructure CommP1 (α : Type) extends MagmaP1 α where comm : ∀ x y, op x y = op y x\nstructure CMonP1 (α : Type) extends UnitalP1 α, CommP1 α\nexample (m : CMonP1 α) : m.toUnitalP1.toMagmaP1 = m.toCommP1.toMagmaP1 := rfl",
            funTip:
              "Structure η-equivalence in Lean 4 means `{ op := m.op } = m` definitionally, making synthesized parent projections (`toComm`) match stored ones (`toUnital`) by `rfl`!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "DEFINITIONAL ALGEBRAIC DIAMOND",
              scenes: [
                {
                  id: "pr1",
                  triggerLabel: "Diamond Paths",
                  focusedExpr: "Unital ∩ Comm = Magma",
                  contextItems: [
                    { name: "Path 1", value: "m.toUnital.toMagma", visible: true, highlight: true },
                    { name: "Path 2", value: "m.toComm.toMagma", visible: true, highlight: true }
                  ],
                  goalOrResult: "Same `op` required for rw!",
                  note: "Any mismatch breaks rewriting across lemmas!"
                },
                {
                  id: "pr2",
                  triggerLabel: "Lean Kernel η",
                  focusedExpr: "Path 1 ≡ Path 2 (rfl!)",
                  contextItems: [{ name: "Kernel Proof", value: "Zero transport casts needed!", visible: true, highlight: true }],
                  goalOrResult: "rfl ✓",
                  note: "Both paths unfold to the exact same Magma subobject!"
                }
              ],
              initialScene: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Test the coherence scale: both diamond paths balance instantly with zero rewrite steps.",
            durationMs: 3000,
            highlightCode: "example (m : CMon α) : m.toUnital.op = m.toComm.op := rfl",
            leanCheck:
              "structure MagmaP2 (α : Type) where op : α → α → α\nstructure UnitalP2 (α : Type) extends MagmaP2 α where e : α\nstructure CommP2 (α : Type) extends MagmaP2 α where comm : ∀ x y, op x y = op y x\nstructure CMonP2 (α : Type) extends UnitalP2 α, CommP2 α\nexample (m : CMonP2 α) : m.toUnitalP2.op = m.toCommP2.op := rfl",
            visual: {
              template: "balance-scale",
              title: "ALGEBRAIC DIAMOND SCALE",
              leftPan: { label: "Via Unital", expr: "m.toUnital.op" },
              rightPan: { label: "Via Comm", expr: "m.toComm.op" },
              initialTilt: "balanced",
              steps: [
                { id: "pm1", buttonLabel: "Check rfl", leftExpr: "m.op", rightExpr: "m.op", tilt: "balanced", rule: "Structure η", note: "Definitionally identical operations!" }
              ],
              stamp: "Diamond Safe ✓"
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Constructing a `CMon Nat` requires supplying `op` ONLY ONCE, along with `e` and `comm`.",
            durationMs: 2800,
            highlightCode: "def natAddCMon : CMon Nat := { op := (· + ·), e := 0, comm := Nat.add_comm }",
            leanCheck:
              "structure MagmaP3 (α : Type) where op : α → α → α\nstructure UnitalP3 (α : Type) extends MagmaP3 α where e : α\nstructure CommP3 (α : Type) extends MagmaP3 α where comm : ∀ x y, op x y = op y x\nstructure CMonP3 (α : Type) extends UnitalP3 α, CommP3 α\ndef natAddP3 : CMonP3 Nat := { op := (· + ·), e := 0, comm := Nat.add_comm }\nexample : natAddP3.op 2 3 = 5 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "BUNDLE VERIFIER",
              gateRule: "Single op + unit + comm proof",
              visitors: [
                { id: "p3v1", name: "natAddCMon", badge: "Nat.add_comm", pass: true, verdict: "VERIFIED", reason: "Shared op verified once for both parents!" },
                { id: "p3v2", name: "natSubCMon", badge: "Not comm!", pass: false, verdict: "REJECTED", reason: "Cannot prove x - y = y - x!" }
              ],
              activeVisitor: 0
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #50 — Ch. 10: Chaining Type-Class Instances (Prolog-Style Synthesis)
   * ========================================================================= */
  {
    id: "tpil4-tc-chaining-prolog",
    conceptTag: "Chaining Instances",
    summary:
      "Type-class instances can depend on OTHER instances! Give Lean `Inhabited Nat`, `Inhabited Bool`, and a pair splitter `Inhabited (α × β)` — and it auto-wires arbitrarily nested types like `Nat × (Bool × Nat)`!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Type-Classes/",
      sectionId: "chaining-instances",
      quoteExact:
        "What makes type class inference powerful is that one can chain instances. That is, an instance declaration can in turn depend on an implicit instance of a type class.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Daisy-Chained Power Strips (Auto-Wiring Nested Types!)",
        takeaway:
          "You don't need a custom plug for `Nat × Bool`! Lean snaps a Pair Splitter onto the wall, plugs `Nat` (`0`) into the left outlet and `Bool` (`false`) into the right, and delivers `(0, false)` automatically!",
        analogy: {
          world: "Daisy-Chained Power Strip Wall",
          setting:
            "Need power for a pair of gadgets? Plug a two-way splitter (`Inhabited (α × β)`) into the wall and snap each gadget's own plug into it!",
          icon: "socket",
          bridge: [
            { realLife: "Single-gadget plugs", inLean: "`Inhabited Nat`, `Inhabited Bool`" },
            { realLife: "2-way power splitter", inLean: "`[Inhabited α] [Inhabited β] → Inhabited (α × β)`" },
            { realLife: "Auto-wired combo!", inLean: "`(default : Nat × Bool) = (0, false)`" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click different types into the `Inhabited` outlet! Even nested pairs like `(Nat × Bool) × String` light up immediately by chaining splitters.",
            durationMs: 2800,
            highlightCode: "#eval (default : Nat × Bool)  -- (0, false)",
            leanCheck:
              "example : (default : Nat × Bool) = (0, false) := rfl\nexample : (default : (Nat × Bool) × String) = ((0, false), \"\") := rfl",
            funTip:
              "Lean chains instances arbitrarily deep — `Nat × (Bool × (String × List Nat))` works with ZERO extra code from you!",
            visual: {
              template: "adapter-socket",
              socketName: "Inhabited α",
              socketSignature: "default : α",
              callExample: "(default : T)",
              adapters: [
                { id: "a1", typeName: "Nat", behavior: "Direct plug → 0", sampleResult: "0", available: true },
                { id: "a2", typeName: "Nat × Bool", behavior: "Pair splitter → (Nat, Bool)", sampleResult: "(0, false)", available: true, selected: true },
                { id: "a3", typeName: "Nat → Bool", behavior: "Fn splitter → fun _ => false", sampleResult: "fun _ => false", available: true },
                { id: "a4", typeName: "Empty", behavior: "No plug exists!", sampleResult: "Compile error!", available: false }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect the recursive wiring tree! Asking for `Inhabited (Nat × Bool)` splits into two smaller goals that solve themselves.",
            durationMs: 3000,
            highlightCode: "instance [Inhabited α] [Inhabited β] : Inhabited (α × β) where\n  default := (default, default)",
            leanCheck:
              "structure PairB2 (α β : Type) where\n  fst : α\n  snd : β\nlocal instance [Inhabited α] [Inhabited β] : Inhabited (PairB2 α β) := ⟨⟨default, default⟩⟩\nexample : (default : PairB2 Nat Bool) = ⟨0, false⟩ := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "Inhabited (Nat × Bool)",
              rootType: "Pair Splitter Rule",
              probe: { label: "Auto-chain", targetBranchIndex: 0 },
              branches: [
                { ctor: "Inhabited Nat", payload: "default = 0", result: "Found!", active: true, role: "value" },
                { ctor: "Inhabited Bool", payload: "default = false", result: "Found!", role: "proof" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Ask Lean to hand you the assembled plug explicitly anytime with `inferInstance`!",
            durationMs: 2800,
            highlightCode: "#check (inferInstance : Inhabited (Nat × Bool))",
            leanCheck: "example : (inferInstance : Inhabited (Nat × Bool)).default = (0, false) := rfl",
            visual: {
              template: "function-pipe",
              machineName: "inferInstance",
              machineSignature: "Search → Inhabited (Nat × Bool)",
              input: { label: "Nat × Bool", type: "Goal", stage: "entering" },
              stages: [
                { label: "instInhabitedProd", sublabel: "Splits into Nat & Bool", active: true, role: "type" },
                { label: "0 & false", sublabel: "Combines into (0, false)", active: true, role: "value" }
              ],
              output: { label: "(0, false)", type: "default", visible: true, role: "value" },
              interactiveInputs: [
                { label: "Nat × Bool", result: "(0, false)" },
                { label: "Bool × String", result: "(false, \"\")" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Recursive Compile-Time Dependency Injection Graph",
        takeaway:
          "Register `Serializer<A>`, `Serializer<B>`, and generic `Serializer<Pair<A, B>>` once — Lean's compiler resolves arbitrarily deep nested dependency graphs statically with zero runtime reflection!",
        analogy: {
          world: "Static Compile-Time DI Container",
          setting:
            "Like Spring/Dagger or Rust `impl<A: Default, B: Default> Default for (A, B)`, except verified completely before your binary ever boots.",
          icon: "socket",
          bridge: [
            { realLife: "Leaf DI providers", inLean: "`Inhabited Nat`, `Inhabited Bool`", familiar: "Concrete bindings" },
            { realLife: "Generic factory provider", inLean: "`instance [Inhabited α] [Inhabited β] : ...`", familiar: "Rust blanket `impl`" },
            { realLife: "Zero runtime container", inLean: "Inlined at compile time", familiar: "Zero reflection cost" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Compile-Time DI",
            caption:
              "Plug nested generic types into the socket — Lean synthesizes the entire `BEq` or `Inhabited` provider tree statically!",
            durationMs: 2800,
            highlightCode: "#eval ([(1, true), (2, false)] == [(1, true), (2, false)])",
            leanCheck: "example : ([(1, true), (2, false)] == [(1, true), (2, false)]) = true := rfl",
            funTip:
              "Missing a leaf binding (like `Inhabited Empty`) is a COMPILE error, never a runtime `NoSuchBeanDefinitionException`!",
            visual: {
              template: "adapter-socket",
              socketName: "BEq T",
              socketSignature: "(==) : T → T → Bool",
              callExample: "xs == ys",
              adapters: [
                { id: "oa1", typeName: "List (Nat × Bool)", behavior: "BEq List ← BEq Prod ← Nat, Bool", sampleResult: "true", available: true, selected: true },
                { id: "oa2", typeName: "Option String", behavior: "BEq Option ← BEq String", sampleResult: "true", available: true },
                { id: "oa3", typeName: "Nat → Nat", behavior: "No BEq for functions!", sampleResult: "Compile error!", available: false }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Trace the 3-level DI resolution tree for `BEq (List (Nat × Bool))`.",
            durationMs: 3000,
            highlightCode: "#check (inferInstance : BEq (List (Nat × Bool)))",
            leanCheck: "example : (inferInstance : BEq (List (Nat × Bool))).beq [(1, true)] [(1, true)] = true := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "BEq (List (Nat × Bool))",
              rootType: "3-hop DI graph",
              probe: { label: "instBEqList", targetBranchIndex: 0 },
              branches: [
                { ctor: "instBEqProd", payload: "Needs Nat & Bool", result: "Found both!", active: true, role: "type" },
                { ctor: "Leaf plugs", payload: "BEq Nat + BEq Bool", result: "Wired statically!", role: "value" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Write one generic `Box` instance and every nested `Box (Box Nat)` gets wired automatically!",
            durationMs: 2800,
            highlightCode: "local instance [Inhabited α] : Inhabited (Box α) := ⟨⟨default⟩⟩",
            leanCheck:
              "structure BoxO3 (α : Type) where val : α\nlocal instance [Inhabited α] : Inhabited (BoxO3 α) := ⟨⟨default⟩⟩\nexample : (default : BoxO3 (BoxO3 Nat)).val.val = 0 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "b1", label: "Box (Box Nat)", typeBadge: "2 hops", value: "⟨⟨0⟩⟩", role: "value", highlight: true }
              ],
              callout: "One conditional instance handles arbitrary nesting depth!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Conditional Instances & Tabled Backward Chaining",
        takeaway:
          "Conditional instances (`[Inhabited α] [Inhabited β] → Inhabited (α × β)`) act as Horn clauses solved by Lean's tabled Prolog-like synthesizer — and `inferInstance` triggers synthesis anywhere.",
        analogy: {
          world: "Tabled Horn-Clause Solver",
          setting:
            "Every `instance [C α] : C (F α)` is a Prolog rule `C(F α) :- C(α)`; Lean memoizes subgoals so diamonds stay fast.",
          icon: "socket",
          bridge: [
            { realLife: "Conditional rule", inLean: "`instance [C α] : C (List α)`", familiar: "Haskell `C a => C [a]`" },
            { realLife: "Explicit dictionary pull", inLean: "`inferInstance`", familiar: "Type-class dictionary witness" },
            { realLife: "Copy across `def` alias", inLean: "`inferInstanceAs`", familiar: "Haskell `GeneralizedNewtypeDeriving`" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Horn Clauses",
            caption:
              "Even function spaces `α → β` are `Inhabited` whenever the codomain `β` is `Inhabited` (`fun _ => default`) — click to inspect the rules!",
            durationMs: 2800,
            highlightCode: "example : (default : String → Nat) \"hi\" = 0 := rfl",
            leanCheck: "example : (default : String → Nat) \"hi\" = 0 := rfl",
            funTip:
              "Notice `Inhabited (α → β)` only needs `[Inhabited β]`, NOT `[Inhabited α]` — even `Empty → Nat` has a default function!",
            visual: {
              template: "adapter-socket",
              socketName: "Inhabited (α → β)",
              socketSignature: "[Inhabited β] → Inhabited (α → β)",
              callExample: "(default : α → β)",
              adapters: [
                { id: "fa1", typeName: "Empty → Nat", behavior: "Needs only Inhabited Nat!", sampleResult: "fun _ => 0", available: true, selected: true },
                { id: "fa2", typeName: "Nat → Empty", behavior: "No Inhabited Empty!", sampleResult: "Fails cleanly!", available: false }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "When you wrap a type with `def Score := Nat`, `inferInstanceAs (Add Nat)` explicitly transfers the underlying dictionary!",
            durationMs: 3000,
            highlightCode: "def Score := Nat\nlocal instance : Add Score := inferInstanceAs (Add Nat)",
            leanCheck:
              "def ScoreF2 := Nat\nlocal instance : Add ScoreF2 := inferInstanceAs (Add Nat)\nexample (a b : ScoreF2) : a + b = Nat.add a b := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "inferInstanceAs (Add Nat)",
              rootType: "Dictionary Transfer",
              probe: { label: "Add Score", targetBranchIndex: 0 },
              branches: [
                { ctor: "Add Nat", payload: "Synthesized via Nat", result: "Reused for Score!", active: true, role: "type" },
                { ctor: "Zero boilerplate", payload: "No manual match", result: "Clean newtype!", role: "value" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Chaining works identically for `Repr`, `ToString`, `BEq`, `DecidableEq`, and `Inhabited`.",
            durationMs: 2800,
            highlightCode: "#eval toString (1, true)",
            leanCheck: "#eval toString (1, true)\nexample : toString true = \"true\" := rfl",
            visual: {
              template: "rewrite-lens",
              title: "CHAINED ToString SYNTHESIS",
              steps: [
                { id: "f3a", actionLabel: "Goal", ruleNote: "Need ToString (Nat × Bool)", beforeExpr: "toString (1, true)", focusExpr: "Nat × Bool", afterExpr: "Split to Nat & Bool", status: "start" },
                { id: "f3b", actionLabel: "Synthesized", ruleNote: "Both leaves found", beforeExpr: "instToStringProd", focusExpr: "\"1\", \"true\"", afterExpr: "\"(1, true)\"", status: "proved", selected: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Tabled Resolution (SLG) for Diamond-Safe Algebraic Synthesis",
        takeaway:
          "Lean 4 uses tabled type-class resolution (SLG) so chaining across algebraic diamonds (`CommRing → Ring → AddGroup`) memoizes subgoals instead of exploding exponentially!",
        analogy: {
          world: "Memoized Proof-Search Cache",
          setting:
            "Every synthesized instance is an explicit proof/structure term cached by table so repeated diamond subgoals resolve in O(1).",
          icon: "socket",
          bridge: [
            { realLife: "Tabled subgoal cache", inLean: "SLG tabling in MetaM", familiar: "Beats Coq exponential backtracking!" },
            { realLife: "Manual trigger", inLean: "`inferInstance`", familiar: "Coq `typeclasses eauto`" },
            { realLife: "Unfold-transfer", inLean: "`inferInstanceAs T`", familiar: "Explicit definitional bridge" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Tabled Search",
            caption:
              "Explore how chained `Decidable` instances synthesize decidability proofs for compound propositions automatically!",
            durationMs: 2800,
            highlightCode: "#check (inferInstance : Decidable ((2 + 2 = 4) ∧ (3 < 5)))",
            leanCheck: "example : (2 + 2 = 4) ∧ (3 < 5) := by decide",
            funTip:
              "`by decide` is powered directly by chained `Decidable` instances (`instDecidableAnd`, `instDecidableOr`, `instDecidableNot`, `Nat.decEq`)!",
            visual: {
              template: "inductive-tree",
              rootLabel: "Decidable ((2+2=4) ∧ (3<5))",
              rootType: "Chained Proof Search",
              probe: { label: "instDecidableAnd", targetBranchIndex: 0 },
              branches: [
                { ctor: "Decidable (2+2=4)", payload: "Nat.decEq", result: "isTrue rfl", active: true, role: "proof" },
                { ctor: "Decidable (3<5)", payload: "Nat.decLt", result: "isTrue ...", role: "proof" }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Click different compound goals into the `Decidable` socket to see which chains resolve vs fail cleanly.",
            durationMs: 3000,
            highlightCode: "example : ¬(10 < 3) ∨ (1 = 1) := by decide",
            leanCheck: "example : ¬(10 < 3) ∨ (1 = 1) := by decide",
            visual: {
              template: "adapter-socket",
              socketName: "Decidable P",
              socketSignature: "Synthesizes decision procedure",
              callExample: "by decide",
              adapters: [
                { id: "pa1", typeName: "2+2=4 ∧ 3<5", behavior: "And ← decEq, decLt", sampleResult: "isTrue!", available: true, selected: true },
                { id: "pa2", typeName: "¬(10 < 3)", behavior: "Not ← decLt", sampleResult: "isTrue!", available: true },
                { id: "pa3", typeName: "∀ n : Nat, P n", behavior: "Unbounded ∀ undecidable", sampleResult: "Needs proof!", available: false }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Even `Nonempty (α × β)` chains automatically from `[Nonempty α]` and `[Nonempty β]` inside `Prop`!",
            durationMs: 2800,
            highlightCode: "example [Nonempty α] [Nonempty β] : Nonempty (α × β) := inferInstance",
            leanCheck: "example {α β : Type} [Nonempty α] [Nonempty β] : Nonempty (α × β) := inferInstance",
            visual: {
              template: "proof-board",
              scopeLabel: "Chained Prop Instance",
              hypotheses: [
                { name: "hα", type: "[Nonempty α]", used: true },
                { name: "hβ", type: "[Nonempty β]", used: true }
              ],
              tactic: { name: "inferInstance", note: "Chains instNonemptyProd", active: true },
              goals: [{ expr: "Nonempty (α × β)", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #51 — Ch. 10: Polymorphic Numerals (`OfNat`)
   * ========================================================================= */
  {
    id: "tpil4-tc-numerals-ofnat",
    conceptTag: "Polymorphic Numerals (OfNat)",
    summary:
      "Writing `2` is NOT hardcoded to `Nat`! Lean elaborates `2` via `OfNat α 2`, minting a `Nat`, `Int`, `Float`, or your own custom type — and you can even accept ONLY specific numbers!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Type-Classes/",
      sectionId: "numerals",
      quoteExact:
        "Numerals are polymorphic in Lean. You can use a numeral (e.g., 2) to denote an element of any type that implements the type class OfNat.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "One Number Stamp (`2`), Many Currencies (`OfNat`)",
        takeaway:
          "Typing `2` is like pressing a universal `2` stamp! Depending on what wallet is open (`Nat`, `Int`, `Float`, or `Pos`), `OfNat` mints a `2` in THAT exact currency!",
        analogy: {
          world: "Multi-Currency Coin Mint",
          setting:
            "Press the `2` button on the minting machine: pick `Nat` coins, `Int` bills, `Float` tokens, or your own custom `Money` type — the same `2` works everywhere!",
          icon: "vending",
          bridge: [
            { realLife: "Universal `2` button", inLean: "Literal `2` → `OfNat.ofNat 2`" },
            { realLife: "Wallet currency type", inLean: "`(2 : Nat)`, `(2 : Int)`, `(2 : Float)`" },
            { realLife: "Positive-only mint!", inLean: "`OfNat Pos (n + 1)` blocks `0`!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Press the `2` button for different wallets! Every type with an `OfNat` plug turns the exact same `2` into its own value.",
            durationMs: 2800,
            highlightCode: "#check (2 : Nat)\n#check (2 : Int)\n#check (2 : Float)",
            leanCheck:
              "example : (2 : Nat) + 3 = 5 := rfl\nexample : (2 : Int) - 5 = -3 := rfl\n#check (2 : Float)",
            funTip:
              "Because `OfNat α n` knows the EXACT number `n` at compile time, you can allow `(1 : Pos)` and `(2 : Pos)` while REJECTING `(0 : Pos)` before running!",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "MULTI-CURRENCY NUMBER MINT",
              machineLabel: "OfNat α 2",
              slots: [
                { id: "m1", coinLabel: "(2 : Nat)", outputLabel: "2", outputType: "Nat", chuteShape: "box", note: "Mints natural number 2!" },
                { id: "m2", coinLabel: "(2 : Int)", outputLabel: "+2", outputType: "Int", chuteShape: "capsule", note: "Mints signed integer 2!" },
                { id: "m3", coinLabel: "(2 : Float)", outputLabel: "2.0", outputType: "Float", chuteShape: "gem", note: "Mints floating-point 2.0!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Plug different literals into `Pos` (positive numbers `1, 2, 3, ...`)! Notice `OfNat Pos (n + 1)` lets `1` and `42` pass while rejecting `0` at compile time!",
            durationMs: 3000,
            highlightCode: "local instance : OfNat Pos (n + 1) where ofNat := Pos.ofSucc n",
            leanCheck:
              "structure PosB2 where\n  val : Nat\n  pos : 0 < val\nlocal instance (n : Nat) : OfNat PosB2 (n + 1) := ⟨⟨n + 1, Nat.succ_pos n⟩⟩\nexample : (3 : PosB2).val = 3 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "OfNat Pos n",
              socketSignature: "Pattern (n + 1) only!",
              callExample: "(k : Pos)",
              adapters: [
                { id: "p1", typeName: "Literal 1", behavior: "Matches 0 + 1", sampleResult: "Pos 1 ✓", available: true, selected: true },
                { id: "p2", typeName: "Literal 42", behavior: "Matches 41 + 1", sampleResult: "Pos 42 ✓", available: true },
                { id: "p3", typeName: "Literal 0", behavior: "Does NOT match n + 1!", sampleResult: "Blocked at compile time!", available: false }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Inside your own `OfNat` definition, write `nat_lit 2` if you ever want the raw primitive `Nat` without triggering `OfNat` again.",
            durationMs: 2800,
            highlightCode: "example : nat_lit 2 = (2 : Nat) := rfl",
            leanCheck: "example : nat_lit 2 = (2 : Nat) := rfl",
            visual: {
              template: "balance-scale",
              title: "RAW LITERAL VS OVERLOADED LITERAL",
              leftPan: { label: "Raw Literal", expr: "nat_lit 2" },
              rightPan: { label: "OfNat Nat 2", expr: "(2 : Nat)" },
              initialTilt: "balanced",
              steps: [
                { id: "n1", buttonLabel: "Compare", leftExpr: "2", rightExpr: "2", tilt: "balanced", rule: "OfNat.ofNat", note: "Both reduce to the exact same Nat!" }
              ],
              stamp: "rfl ✓"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Value-Indexed Numeric Literals (Beyond Swift's `ExpressibleByIntegerLiteral`)",
        takeaway:
          "Swift and C++ overload integer literals by type only; Lean's `OfNat α (n : Nat)` indexes on the literal VALUE itself — letting you statically forbid `0` or out-of-range literals!",
        analogy: {
          world: "Compile-Time Validated Numeric Literals",
          setting:
            "Imagine `Port` or `NonZero` accepting `8080` and rejecting `0` or `99999` directly as a compile error with ZERO runtime validation.",
          icon: "vending",
          bridge: [
            { realLife: "Polymorphic literal", inLean: "`(2 : T)` → `OfNat.ofNat 2`", familiar: "Swift `ExpressibleByIntegerLiteral`" },
            { realLife: "Value-specific overload", inLean: "`OfNat Pos (n + 1)`", familiar: "Rejects `0` at compile time!" },
            { realLife: "Custom numeric wrapper", inLean: "`local instance : OfNat Cents n`", familiar: "Zero-cost domain literals" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Domain Literals",
            caption:
              "Give a `Cents` struct an `OfNat` instance and you can write `let price : Cents := 500` directly!",
            durationMs: 2800,
            highlightCode: "structure Cents where amt : Nat\nlocal instance (n : Nat) : OfNat Cents n := ⟨⟨n⟩⟩",
            leanCheck:
              "structure CentsO1 where amt : Nat\nlocal instance (n : Nat) : OfNat CentsO1 n := ⟨⟨n⟩⟩\nexample : (500 : CentsO1).amt = 500 := rfl",
            funTip:
              "Want a type that supports ONLY `0` and `1` (like a bit)? Declare `OfNat Bit 0` and `OfNat Bit 1` — then `(2 : Bit)` is a compile error!",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "DOMAIN LITERAL VALIDATOR",
              machineLabel: "OfNat Bit n",
              slots: [
                { id: "bo1", coinLabel: "(0 : Bit)", outputLabel: "Bit.zero", outputType: "Valid ✓", chuteShape: "box", note: "OfNat Bit 0 exists!" },
                { id: "bo2", coinLabel: "(1 : Bit)", outputLabel: "Bit.one", outputType: "Valid ✓", chuteShape: "capsule", note: "OfNat Bit 1 exists!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Test the `Bit` socket — `0` and `1` snap right in, while `2` has no instance and fails at compile time!",
            durationMs: 3000,
            highlightCode: "inductive Bit | zero | one\nlocal instance : OfNat Bit 0 := ⟨.zero⟩\nlocal instance : OfNat Bit 1 := ⟨.one⟩",
            leanCheck:
              "inductive BitO2 | zero | one\nlocal instance : OfNat BitO2 0 := ⟨.zero⟩\nlocal instance : OfNat BitO2 1 := ⟨.one⟩\nexample : (1 : BitO2) = .one := rfl\n#guard_msgs (drop error) in #check (2 : BitO2)",
            visual: {
              template: "adapter-socket",
              socketName: "OfNat Bit n",
              socketSignature: "Only 0 and 1!",
              callExample: "(n : Bit)",
              adapters: [
                { id: "o2a", typeName: "n = 0", behavior: "Bit.zero", sampleResult: ".zero ✓", available: true },
                { id: "o2b", typeName: "n = 1", behavior: "Bit.one", sampleResult: ".one ✓", available: true, selected: true },
                { id: "o2c", typeName: "n = 2", behavior: "No instance!", sampleResult: "Compile error!", available: false }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Even `Fin (n + 1)` uses `OfNat` to wrap literals modulo `n + 1` cleanly!",
            durationMs: 2800,
            highlightCode: "example : (5 : Fin 4).val = 1 := rfl",
            leanCheck: "example : (5 : Fin 4).val = 1 := rfl",
            visual: {
              template: "dependent-dial",
              title: "MODULAR FIN LITERALS",
              signature: "(k : Fin 4)",
              inputParam: "Literal",
              cases: [
                { id: "fo1", inputValue: "(2 : Fin 4)", resultingType: "Fin 4", sampleOutput: "val = 2", note: "2 mod 4 = 2.", role: "value", selected: true },
                { id: "fo2", inputValue: "(5 : Fin 4)", resultingType: "Fin 4", sampleOutput: "val = 1", note: "5 mod 4 = 1 automatically!", role: "type" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Value-Indexed `OfNat α (n : Nat)` vs Haskell's `Num.fromInteger`",
        takeaway:
          "Haskell's `fromInteger :: Integer -> a` must accept EVERY integer (failing only at runtime for non-positives); Lean's `class OfNat α (n : Nat)` indexes on the raw `nat_lit`, catching invalid literals statically!",
        analogy: {
          world: "Dependent Literal Dispatch",
          setting:
            "Type classes in Lean aren't restricted to types — indexing `OfNat` on `(n : Nat)` lets the type checker inspect the literal itself!",
          icon: "vending",
          bridge: [
            { realLife: "Raw literal param", inLean: "`class OfNat α (n : Nat)`", familiar: "Beats Haskell `fromInteger`" },
            { realLife: "Strict subsets of ℕ", inLean: "`OfNat Pos (n + 1)`", familiar: "No partial `error \"zero\"`!" },
            { realLife: "Built-in `Zero`/`One`", inLean: "`OfNat α 0` & `OfNat α 1`", familiar: "Monoid/Ring identities" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Value-Indexed Class",
            caption:
              "Look at `OfNat`'s signature: `n : Nat` is a VALUE parameter inside a type class! That's why `(0 : Pos)` is rejected at type-checking time instead of throwing a runtime exception.",
            durationMs: 2800,
            highlightCode: "class OfNat (α : Type u) (_ : Nat) where\n  ofNat : α",
            leanCheck:
              "inductive MyPosF1 | one | succ (p : MyPosF1)\nlocal instance : OfNat MyPosF1 1 := ⟨.one⟩\nlocal instance [OfNat MyPosF1 n] : OfNat MyPosF1 (n + 1) := ⟨.succ (OfNat.ofNat n)⟩\nexample : (2 : MyPosF1) = .succ .one := rfl",
            funTip:
              "Because `OfNat` takes `n : Nat`, you can even chain recursive instances like `OfNat MyPos 1` + `[OfNat MyPos n] → OfNat MyPos (n + 1)`!",
            visual: {
              template: "adapter-socket",
              socketName: "OfNat MyPos n",
              socketSignature: "Recursive value-indexed class!",
              callExample: "(n : MyPos)",
              adapters: [
                { id: "fp1", typeName: "n = 1", behavior: "Base instance → .one", sampleResult: ".one", available: true },
                { id: "fp2", typeName: "n = 3", behavior: "Chains 3 → 2 → 1!", sampleResult: ".succ (.succ .one)", available: true, selected: true },
                { id: "fp3", typeName: "n = 0", behavior: "No matching clause", sampleResult: "Static error!", available: false }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Watch how `(2 : T)` elaborates to `@OfNat.ofNat T (nat_lit 2) inst` across different target types.",
            durationMs: 3000,
            highlightCode: "@OfNat.ofNat Int (nat_lit 2) inferInstance",
            leanCheck: "example : @OfNat.ofNat Int (nat_lit 2) inferInstance = (2 : Int) := rfl",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "ELABORATION OF LITERAL 2",
              machineLabel: "@OfNat.ofNat T 2",
              slots: [
                { id: "fs1", coinLabel: "T = Nat", outputLabel: "2", outputType: "instOfNatNat", chuteShape: "box", note: "Default instance picks Nat when T is unknown!" },
                { id: "fs2", coinLabel: "T = Int", outputLabel: "Int.ofNat 2", outputType: "instOfNat", chuteShape: "capsule", note: "Mints Int directly without extra cast!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "When no type annotation is given (`#check 2`), `instOfNatNat` carries `@[default_instance]` so Lean defaults cleanly to `Nat`.",
            durationMs: 2800,
            highlightCode: "#check 2  -- 2 : Nat (via default_instance)",
            leanCheck: "example : (2 : _) + (3 : Nat) = 5 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "DEFAULTING ANNOTATIONS",
              steps: [
                { id: "rf1", actionLabel: "Bare `2`", ruleNote: "Expected type is `?m`", beforeExpr: "OfNat ?m 2", focusExpr: "?m", afterExpr: "default_instance → Nat", status: "start" },
                { id: "rf2", actionLabel: "Resolved", ruleNote: "Instantiates `?m := Nat`", beforeExpr: "OfNat Nat 2", focusExpr: "Nat", afterExpr: "(2 : Nat)", status: "proved", selected: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Unified Algebraic Numerals (`0`, `1`, `n`) via `@OfNat.ofNat`",
        takeaway:
          "Elaborating `(n : R)` to `@OfNat.ofNat R (nat_lit n) inst` unifies additive identity (`OfNat R 0`), multiplicative identity (`OfNat R 1`), and arbitrary numerals across rings, `ZMod`, and `Nat`!",
        analogy: {
          world: "Algebraic Constant Dispatcher",
          setting:
            "One mechanism (`OfNat`) covers `0` in `AddMonoid`, `1` in `Monoid`, and all `n` in `Semiring` — keeping simp normal forms clean.",
          icon: "vending",
          bridge: [
            { realLife: "Additive zero", inLean: "`OfNat R 0`", familiar: "Zero-overhead `0 : R`" },
            { realLife: "Multiplicative one", inLean: "`OfNat R 1`", familiar: "Unifies `1` across monoids" },
            { realLife: "Kernel primitive", inLean: "`nat_lit n`", familiar: "Kernel `Expr.lit (.natVal n)`" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Kernel Literal",
            caption:
              "In Lean's kernel, `nat_lit 2` is a raw `Expr.lit (.natVal 2)` — while surface `2` wraps it in `@OfNat.ofNat α (nat_lit 2) inst` so algebraic laws work uniformly.",
            durationMs: 2800,
            highlightCode: "example (n : Nat) : @OfNat.ofNat Nat 0 inferInstance + n = n := Nat.zero_add n",
            leanCheck: "example (n : Nat) : @OfNat.ofNat Nat 0 inferInstance + n = n := Nat.zero_add n",
            funTip:
              "When proving over a custom numeric type `R`, marking `OfNat.ofNat` unfolding lemmas `@[simp]` keeps numerals normalizing smoothly!",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "ALGEBRAIC NUMERAL DISPATCH",
              machineLabel: "OfNat R (nat_lit n)",
              slots: [
                { id: "ps1", coinLabel: "0 : AddMonoid", outputLabel: "OfNat R 0", outputType: "Identity e", chuteShape: "box", note: "Only `0` is needed for an additive monoid!" },
                { id: "ps2", coinLabel: "1 : Monoid", outputLabel: "OfNat R 1", outputType: "Unit 1", chuteShape: "gem", note: "Only `1` is needed for a multiplicative monoid!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Test which algebraic structures accept `0`, `1`, and `2` cleanly.",
            durationMs: 3000,
            highlightCode: "structure OnlyZero where\nlocal instance : OfNat OnlyZero 0 := ⟨⟨⟩⟩",
            leanCheck:
              "structure OnlyZeroP2 where\nlocal instance : OfNat OnlyZeroP2 0 := ⟨⟨⟩⟩\nexample : (0 : OnlyZeroP2) = ⟨⟩ := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "OfNat OnlyZero n",
              socketSignature: "Singleton identity 0",
              callExample: "(n : OnlyZero)",
              adapters: [
                { id: "pp1", typeName: "n = 0", behavior: "OfNat OnlyZero 0", sampleResult: "⟨⟩ ✓", available: true, selected: true },
                { id: "pp2", typeName: "n = 1", behavior: "No multiplicative unit!", sampleResult: "Type error!", available: false }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "In `Fin (n + 1)`, `OfNat` synthesizes both the value `k % (n + 1)` AND the bounds proof `k % (n + 1) < n + 1` automatically!",
            durationMs: 2800,
            highlightCode: "example : (7 : Fin 5).val = 2 ∧ (7 : Fin 5).isLt := ⟨rfl, (7 : Fin 5).isLt⟩",
            leanCheck: "example : (7 : Fin 5).val = 2 := rfl",
            visual: {
              template: "balance-scale",
              title: "FIN NUMERAL REDUCTION",
              leftPan: { label: "OfNat (Fin 5) 7", expr: "(7 : Fin 5).val" },
              rightPan: { label: "Reduced", expr: "7 % 5 = 2" },
              initialTilt: "balanced",
              steps: [
                { id: "p3b", buttonLabel: "Reduce", leftExpr: "2", rightExpr: "2", tilt: "balanced", rule: "rfl", note: "Fin literal reduces cleanly with built-in proof!" }
              ],
              stamp: "rfl ✓"
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #52 — Ch. 10: Output Parameters (`outParam`)
   * ========================================================================= */
  {
    id: "tpil4-tc-output-parameters",
    conceptTag: "Output Parameters (outParam)",
    summary:
      "Normally type-class search pauses if ANY argument is still unknown (`?m`). Marking `γ` as `outParam` tells Lean: 'Use inputs `(α, β)` to look up the rule, and READ OFF the output type `γ` automatically!'",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Type-Classes/",
      sectionId: "output-parameters",
      quoteExact:
        "When a type class has multiple parameters, you can mark some of them as output parameters. Lean will start type class synthesizer even when these parameters have missing parts.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Vending Machine Lookup Chart (`outParam`)",
        takeaway:
          "Without `outParam`, Lean stalls on `2 * #[1, 2]` asking 'Wait, what type will the answer be?!' Marking `γ` as `outParam` lets Lean look up `(Nat, Array Nat)` on the chart and READ OFF `Array Nat` immediately!",
        analogy: {
          world: "Two-Button Combo Vending Chart",
          setting:
            "Press ingredient A (`Nat`) + ingredient B (`Array Nat`) — the chart immediately lights up the output slot (`Array Nat`) without forcing you to guess the answer type first!",
          icon: "vending",
          bridge: [
            { realLife: "Input buttons `(α, β)`", inLean: "Input params of `HMul α β γ`" },
            { realLife: "Auto-lit result slot `γ`", inLean: "`γ : outParam Type`" },
            { realLife: "No stalling on `?m`!", inLean: "Search runs immediately!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Press an input pair `(α, β)` in the machine! Watch `outParam γ` light up the exact return type automatically.",
            durationMs: 2800,
            highlightCode:
              "class HMul (α : Type u) (β : Type v) (γ : outParam (Type w)) where\n  hMul : α → β → γ",
            leanCheck:
              "local instance : HMul Nat (Array Nat) (Array Nat) := ⟨fun k xs => xs.map (k * ·)⟩\nexample : (2 : Nat) * #[3, 4] = #[6, 8] := by simp [HMul.hMul]",
            funTip:
              "Lean's built-in `+`, `*`, and indexing `xs[i]` ALL use `outParam` so you can mix types (`2 * #[3, 4]`) without noisy type annotations!",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "outParam COMBO LOOKUP MACHINE",
              machineLabel: "HMul α β (outParam γ)",
              slots: [
                { id: "s1", coinLabel: "Nat × Array Nat", outputLabel: "Array Nat", outputType: "outParam γ", chuteShape: "box", note: "2 * #[3, 4] immediately knows output is Array Nat!" },
                { id: "s2", coinLabel: "Nat × Nat", outputLabel: "Nat", outputType: "outParam γ", chuteShape: "capsule", note: "2 * 3 immediately knows output is Nat!" },
                { id: "s3", coinLabel: "Int × Int", outputLabel: "Int", outputType: "outParam γ", chuteShape: "gem", note: "(-2) * 3 immediately knows output is Int!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Flip the dial between WITHOUT `outParam` (stuck waiting for `?m`!) and WITH `outParam` (instantly solved!).",
            durationMs: 3000,
            highlightCode: "local instance : HMul Nat (List Nat) (List Nat) := ⟨fun k xs => xs.map (k * ·)⟩",
            leanCheck:
              "local instance : HMul Nat (List Nat) (List Nat) := ⟨fun k xs => xs.map (k * ·)⟩\nexample : (3 : Nat) * [1, 2] = [3, 6] := rfl",
            visual: {
              template: "dependent-dial",
              title: "STUCK VS UNLOCKED SEARCH",
              signature: "HMul Nat (List Nat) ?m",
              inputParam: "Parameter Mode",
              cases: [
                { id: "m1", inputValue: "Normal `γ : Type`", resultingType: "STUCK on ?m!", sampleOutput: "Waiting...", note: "Synthesizer refuses to start while ?m is unknown!", role: "prop" },
                { id: "m2", inputValue: "`γ : outParam Type`", resultingType: "List Nat ✓", sampleOutput: "[3, 6]", note: "Ignores ?m to start search, then fills ?m := List Nat!", role: "proof", selected: true }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Even multi-step chains like `2 * (3 * [1, 2])` resolve cleanly because each `outParam` feeds the next input!",
            durationMs: 2800,
            highlightCode: "#eval (2 : Nat) * ((3 : Nat) * [1, 2])  -- [6, 12]",
            leanCheck:
              "local instance : HMul Nat (List Nat) (List Nat) := ⟨fun k xs => xs.map (k * ·)⟩\nexample : (2 : Nat) * ((3 : Nat) * [1, 2]) = [6, 12] := rfl",
            visual: {
              template: "function-pipe",
              machineName: "Chained outParam",
              machineSignature: "Nat → (Nat → List Nat) → List Nat",
              input: { label: "[1, 2]", type: "List Nat", stage: "entering" },
              stages: [
                { label: "3 * [1, 2]", sublabel: "outParam → List Nat", active: true, role: "type" },
                { label: "2 * [3, 6]", sublabel: "outParam → List Nat", active: true, role: "value" }
              ],
              output: { label: "[6, 12]", type: "List Nat", visible: true, role: "value" },
              interactiveInputs: [
                { label: "[1, 2]", result: "[6, 12]" },
                { label: "[5]", result: "[30]" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Type-Trait Return Lookup (Like Rust `type Output` / C++ `decltype`)",
        takeaway:
          "Marking `γ : outParam Type` works just like Rust's associated `type Output` on `trait Mul<Rhs>`: the inputs `(Self, Rhs)` uniquely determine the return type without caller annotations!",
        analogy: {
          world: "Associated Type Trait Lookup",
          setting:
            "When you write `scalar * vec`, the compiler looks up `Mul<Nat, Vec>::Output` instead of demanding `let v: Vec = scalar * vec`.",
          icon: "vending",
          bridge: [
            { realLife: "Input trait params", inLean: "`α β : Type`", familiar: "Rust `Self`, `Rhs`" },
            { realLife: "Associated output type", inLean: "`γ : outParam Type`", familiar: "Rust `type Output;`" },
            { realLife: "Heterogeneous `*`", inLean: "`HMul Nat (Array Nat) (Array Nat)`", familiar: "C++ operator* overload" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Trait Comparison",
            caption:
              "Compare Rust's `trait Mul<Rhs> { type Output; }` with Lean's `class HMul (α β : Type) (γ : outParam Type)` — same superpower, zero boilerplate!",
            durationMs: 2800,
            highlightCode: "class Scale (s v : Type) (out : outParam Type) where\n  scale : s → v → out",
            leanCheck:
              "class ScaleO1 (s v : Type) (out : outParam Type) where scale : s → v → out\nlocal instance : ScaleO1 Nat (Nat × Nat) (Nat × Nat) := ⟨fun k (x, y) => (k * x, k * y)⟩\nexample : ScaleO1.scale 3 (2, 4) = (6, 12) := rfl",
            funTip:
              "Lean ALSO has `semiOutParam` — like `outParam`, except if the caller DOES specify `γ`, Lean uses it to guide search too!",
            visual: {
              template: "mental-bridge",
              fromLang: "Rust Traits",
              toLang: "Lean 4",
              fromCode: "trait Mul<Rhs> { type Output; fn mul(self, r: Rhs) -> Self::Output; }",
              toCode: "class HMul (α β : Type) (γ : outParam Type) where hMul : α → β → γ",
              mappings: [
                { fromTerm: "`Self`, `Rhs`", toTerm: "Input params `α β`", note: "Drive instance lookup", active: true },
                { fromTerm: "`type Output;`", toTerm: "`γ : outParam Type`", note: "Synthesized automatically!" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Test scalar × vector scaling in the lookup machine — `outParam` fills the return type on every combo.",
            durationMs: 3000,
            highlightCode: "Scale.scale 4 (1, 5)  -- outParam infers Nat × Nat",
            leanCheck:
              "class ScaleO2 (s v : Type) (out : outParam Type) where scale : s → v → out\nlocal instance : ScaleO2 Nat (Nat × Nat) (Nat × Nat) := ⟨fun k (x, y) => (k * x, k * y)⟩\nexample : ScaleO2.scale 4 (1, 5) = (4, 20) := rfl",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "ASSOCIATED OUTPUT LOOKUP",
              machineLabel: "Scale s v → out",
              slots: [
                { id: "os1", coinLabel: "(Nat, Vec2)", outputLabel: "Vec2", outputType: "outParam", chuteShape: "box", note: "Scalar × Vec2 → Vec2!" },
                { id: "os2", coinLabel: "(Nat, Array Nat)", outputLabel: "Array Nat", outputType: "outParam", chuteShape: "capsule", note: "Scalar × Array → Array!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Even `GetElem coll idx elem valid` marks `elem` as `outParam` so `xs[0]` knows its element type right away!",
            durationMs: 2800,
            highlightCode: "example : #[10, 20][1] = 20 := rfl",
            leanCheck: "example : #[10, 20][1] = 20 := rfl",
            visual: {
              template: "dependent-dial",
              title: "GetElem outParam IN ACTION",
              signature: "xs[i] : elem",
              inputParam: "Collection",
              cases: [
                { id: "ge1", inputValue: "#[10, 20][1]", resultingType: "Nat (outParam)", sampleOutput: "20", note: "Array Nat → elem = Nat.", role: "value", selected: true },
                { id: "ge2", inputValue: "[\"a\", \"b\"][0]", resultingType: "String (outParam)", sampleOutput: "\"a\"", note: "List String → elem = String.", role: "type" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Functional Dependencies (`α β -> γ`) & Associated Types via `outParam`",
        takeaway:
          "Lean's `outParam` directly corresponds to Haskell's `FunctionalDependencies` (`α β -> γ`) / `TypeFamilies`: synthesis ignores metavariables in `outParam` positions, runs on inputs, and unifies outputs afterward.",
        analogy: {
          world: "Functional Dependency Arrow (`α β → γ`)",
          setting:
            "Tell the type-class solver which parameters are keys (inputs) and which are determined values (`outParam`s).",
          icon: "vending",
          bridge: [
            { realLife: "Key columns", inLean: "Input params `α β`", familiar: "Haskell Fundep LHS" },
            { realLife: "Determined column", inLean: "`γ : outParam Type`", familiar: "Haskell `α β -> γ`" },
            { realLife: "Two-way hint", inLean: "`semiOutParam`", familiar: "Bidirectional unification" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Fundeps in Lean",
            caption:
              "Without `outParam`, multi-parameter type classes stall whenever the return type is an unresolved `?m`. `outParam` turns `(α, β)` into a deterministic lookup key for `γ`!",
            durationMs: 2800,
            highlightCode: "class Combine (α β : Type) (γ : outParam Type) where\n  combine : α → β → γ",
            leanCheck:
              "class CombineF1 (α β : Type) (γ : outParam Type) where combine : α → β → γ\nlocal instance : CombineF1 String Nat String := ⟨fun s n => s ++ toString n⟩\nexample : CombineF1.combine \"v\" 4 = \"v4\" := rfl",
            funTip:
              "Keep `outParam` instances non-overlapping on their INPUT parameters `(α, β)` — otherwise synthesis may commit to one `γ` before seeing the expected result type!",
            visual: {
              template: "dependent-dial",
              title: "FUNDEP VS NO-FUNDEP",
              signature: "Combine String Nat ?γ",
              inputParam: "Annotation",
              cases: [
                { id: "fp1", inputValue: "No outParam", resultingType: "Stuck on ?γ", sampleOutput: "Cannot synthesize", note: "Waits forever for ?γ to be known.", role: "prop" },
                { id: "fp2", inputValue: "outParam γ", resultingType: "String", sampleOutput: "\"v4\"", note: "Fires on (String, Nat) and solves ?γ := String!", role: "proof", selected: true }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Try different input pairs in `Combine` and see how each uniquely determines its `outParam`.",
            durationMs: 3000,
            highlightCode: "Combine.combine \"v\" 4  -- \"v4\" : String",
            leanCheck:
              "class CombineF2 (α β : Type) (γ : outParam Type) where combine : α → β → γ\nlocal instance : CombineF2 String Nat String := ⟨fun s n => s ++ toString n⟩\nlocal instance : CombineF2 Nat Nat Nat := ⟨(· + ·)⟩\nexample : CombineF2.combine 2 3 = 5 := rfl",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "FUNDEP TABLE (α, β) ↦ γ",
              machineLabel: "Combine α β → γ",
              slots: [
                { id: "f2a", coinLabel: "(String, Nat)", outputLabel: "String", outputType: "\"v4\"", chuteShape: "ticket", note: "Input key (String, Nat) maps to String!" },
                { id: "f2b", coinLabel: "(Nat, Nat)", outputLabel: "Nat", outputType: "5", chuteShape: "box", note: "Input key (Nat, Nat) maps to Nat!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "`HAdd`, `HMul`, `HAppend`, and `CoeFun` all rely on `outParam` under the hood.",
            durationMs: 2800,
            highlightCode: "example : [1, 2] ++ [3] = [1, 2, 3] := rfl",
            leanCheck: "example : [1, 2] ++ [3] = [1, 2, 3] := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "a", label: "HAppend α β γ", typeBadge: "γ : outParam", value: "List Nat", role: "type", highlight: true }
              ],
              callout: "Heterogeneous operators stay ergonomic thanks to outParam!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Controlling TC Goal Firing (`outParam` vs `semiOutParam`)",
        takeaway:
          "Lean's synthesizer only fires when non-output parameters are metavariable-free; `outParam` is ignored during lookup and unified post-hoc, whereas `semiOutParam` participates when already known!",
        analogy: {
          world: "Metavariable Firing Gate",
          setting:
            "Control exactly when Lean's type-class oracle wakes up vs waits for more unification constraints.",
          icon: "vending",
          bridge: [
            { realLife: "Required keys", inLean: "Normal params", familiar: "Must be ground to fire" },
            { realLife: "Post-hoc unified", inLean: "`outParam`", familiar: "Ignored during lookup" },
            { realLife: "Bidirectional key", inLean: "`semiOutParam`", familiar: "Used if known, flexible if `?m`" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Firing Semantics",
            caption:
              "Compare the three parameter modes on the dial: normal (blocks on `?m`), `outParam` (blinds lookup to `γ`, unifies after), and `semiOutParam` (uses `γ` when concrete!).",
            durationMs: 2800,
            highlightCode: "class MyRel (α : Type) (β : semiOutParam Type) where cast : α → β",
            leanCheck:
              "class MyRelP1 (α : Type) (β : semiOutParam Type) where cast : α → β\nlocal instance : MyRelP1 Nat Int := ⟨Int.ofNat⟩\nexample : MyRelP1.cast (3 : Nat) = (3 : Int) := rfl",
            funTip:
              "`outParam` is an identity `abbrev outParam (α : Sort u) : Sort u := α`, so it leaves ZERO trace in kernel proof terms!",
            visual: {
              template: "dependent-dial",
              title: "TC PARAMETER FIRING MODES",
              signature: "synthInstance firing rule",
              inputParam: "Mode",
              cases: [
                { id: "pm1", inputValue: "Normal param", resultingType: "Sticks on ?m", sampleOutput: "Deferred", note: "Waits until argument has no metavars.", role: "prop" },
                { id: "pm2", inputValue: "outParam", resultingType: "Fires & outputs", sampleOutput: "Post-unified", note: "Ignores incoming value, unifies result afterward.", role: "type", selected: true },
                { id: "pm3", inputValue: "semiOutParam", resultingType: "Fires + constrains", sampleOutput: "Bidirectional", note: "Fires on ?m, ALSO matches when concrete!", role: "proof" }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Verify that `outParam` is completely transparent in the kernel (`outParam α = α` by `rfl`).",
            durationMs: 3000,
            highlightCode: "example (α : Type) : outParam α = α := rfl",
            leanCheck: "example (α : Type) : outParam α = α := rfl",
            visual: {
              template: "balance-scale",
              title: "KERNEL TRANSPARENCY OF outParam",
              leftPan: { label: "Elaborator Tag", expr: "outParam α" },
              rightPan: { label: "Kernel Type", expr: "α" },
              initialTilt: "balanced",
              steps: [
                { id: "ps2", buttonLabel: "Unfold", leftExpr: "α", rightExpr: "α", tilt: "balanced", rule: "abbrev rfl", note: "Pure elaborator metadata — invisible to the kernel!" }
              ],
              stamp: "rfl ✓"
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "When `outParam` synthesizes `Int` but the goal demands `String`, post-hoc unification immediately reports a crisp type mismatch instead of silent coercion.",
            durationMs: 2800,
            highlightCode: "#guard_msgs (drop error) in\nexample : ((2 : Nat) + (3 : Nat) : String) = \"5\" := rfl",
            leanCheck: "#guard_msgs (drop error) in\nexample : ((2 : Nat) + (3 : Nat) : String) = \"5\" := rfl",
            visual: {
              template: "bouncer-gate",
              title: "POST-HOC UNIFICATION CHECK",
              gateRule: "Synthesized outParam must unify with goal",
              visitors: [
                { id: "pv1", name: "(2 + 3 : Nat)", badge: "Nat = Nat", pass: true, verdict: "UNIFIED", reason: "outParam Nat matches expected Nat!" },
                { id: "pv2", name: "(2 + 3 : String)", badge: "Nat ≠ String", pass: false, verdict: "MISMATCH", reason: "Post-hoc unification catches Nat vs String!" }
              ],
              activeVisitor: 0
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #53 — Ch. 10: Default, Local & Scoped Instances
   * ========================================================================= */
  {
    id: "tpil4-tc-default-local-scoped",
    conceptTag: "Default / Local / Scoped Instances",
    summary:
      "`@[default_instance]` acts as a friendly tie-breaker when types are left blank (`2 + 2` defaults to `Nat`), while `local instance` stays inside one section and `scoped instance` turns on only when you `open scoped`!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Type-Classes/",
      sectionId: "default-instances",
      quoteExact:
        "By tagging the instance above with the attribute [default_instance], we are instructing Lean to use this instance on pending type class synthesis problems.",
      fallbackIndex: 2
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "House-Default Coffee & Room-Only Plugs (`default`, `local`, `scoped`)",
        takeaway:
          "Order 'a coffee' without picking a roast and the café serves its `@[default_instance]` house blend (`Nat`)! Plus `local` plugs stay in one room and `scoped` plugs activate only when you flip that namespace's switch!",
        analogy: {
          world: "Café House Blend & Room-Scoped Switches",
          setting:
            "House default breaks ties when you leave details blank; room-only (`local`) and switch-activated (`scoped`) plugs keep different libraries from clashing!",
          icon: "curtain",
          bridge: [
            { realLife: "House default roast", inLean: "`@[default_instance]` (e.g. `Nat`)" },
            { realLife: "Plug only for THIS room", inLean: "`local instance` (ends at `end`)" },
            { realLife: "Opt-in room switch", inLean: "`scoped instance` + `open scoped`" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Flip the scope curtain! Watch a `local instance` vanish when the section closes, and a `scoped instance` turn on ONLY after `open scoped`!",
            durationMs: 2800,
            highlightCode:
              "namespace Fancy\n  scoped instance : ToString Bool := ⟨fun b => if b then \"YES\" else \"NO\"⟩\nend Fancy\nopen scoped Fancy",
            leanCheck:
              "namespace FancyB1\n  structure Flag where\n  v : Bool\n  scoped instance : ToString Flag := ⟨fun f => if f.v then \"YES\" else \"NO\"⟩\nend FancyB1\nopen scoped FancyB1 in\nexample : toString (FancyB1.Flag.mk true) = \"YES\" := rfl",
            funTip:
              "Ever noticed how `open scoped Classical` unlocks classical `if` statements without breaking constructive code outside? That's `scoped instance` in action!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "LOCAL VS SCOPED PLUG SWITCHES",
              scenes: [
                {
                  id: "c1",
                  triggerLabel: "Outside Namespace",
                  focusedExpr: "Fancy.Flag",
                  contextItems: [{ name: "scoped ToString", value: "OFF (dormant)", visible: false }],
                  goalOrResult: "Zero global pollution!",
                  note: "Dormant until you explicitly opt in."
                },
                {
                  id: "c2",
                  triggerLabel: "open scoped Fancy",
                  focusedExpr: "toString flag",
                  contextItems: [{ name: "scoped ToString", value: "ACTIVE! → \"YES\"", visible: true, highlight: true }],
                  goalOrResult: "\"YES\" ✓",
                  note: "Turned on cleanly only where you asked!"
                }
              ],
              initialScene: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Test the `@[default_instance]` tie-breaker socket! When a type is specified (`Int`), Lean obeys you; when left blank (`2 + 2`), the house default picks `Nat`!",
            durationMs: 3000,
            highlightCode: "#check 2 + 2          -- Nat (default_instance!)\n#check (2 + 2 : Int)  -- Int (explicit wins!)",
            leanCheck:
              "example : (2 + 2 : Int) = 4 := rfl\nexample : 2 + 2 = (4 : Nat) := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "OfNat ?m 2",
              socketSignature: "Explicit wins; default breaks ties",
              callExample: "2 + 2",
              adapters: [
                { id: "d1", typeName: "Blank `?m`", behavior: "@[default_instance] → Nat", sampleResult: "4 : Nat", available: true, selected: true },
                { id: "d2", typeName: "Explicit Int", behavior: "Normal Int plug wins!", sampleResult: "4 : Int", available: true }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Use `local instance` inside a `section ... end` block whenever you want a custom helper plug that disappears automatically at `end`!",
            durationMs: 2800,
            highlightCode: "section\n  local instance : Inhabited Tag := ⟨⟨\"temp\"⟩⟩\n  #eval (default : Tag)\nend",
            leanCheck:
              "structure TagB3 where s : String\nsection\n  local instance : Inhabited TagB3 := ⟨⟨\"temp\"⟩⟩\n  example : (default : TagB3).s = \"temp\" := rfl\nend",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "in", label: "Inside section", typeBadge: "local instance", value: "Active ✓", role: "proof", highlight: true },
                { id: "out", label: "After end", typeBadge: "Cleaned up", value: "Gone!", role: "neutral", muted: true }
              ],
              callout: "Clean room scoping prevents accidental global conflicts!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Default Generic Fallback & Modular Opt-In DI Scopes",
        takeaway:
          "`@[default_instance]` supplies a fallback when generic type arguments are unconstrained; `local` restricts a DI binding to the current block/file, and `scoped` makes it an opt-in module feature!",
        analogy: {
          world: "Scoped DI Modules (No Global Singletons)",
          setting:
            "Avoid global orphan-instance collisions across large codebases by keeping specialized adapters `local` or `scoped`.",
          icon: "curtain",
          bridge: [
            { realLife: "Default generic type", inLean: "`@[default_instance]`", familiar: "TS `<T = number>` default" },
            { realLife: "File/block-private DI", inLean: "`local instance`", familiar: "Module-private binding" },
            { realLife: "Opt-in feature module", inLean: "`scoped instance`", familiar: "Explicit `open scoped`" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Modular Scoping",
            caption:
              "Toggle the three DI visibility levels on the scope curtain to see where each instance is reachable.",
            durationMs: 2800,
            highlightCode: "section\n  local instance : Add Box := ...\nend",
            leanCheck:
              "structure BoxO1 where v : Nat\nsection\n  local instance : Add BoxO1 := ⟨fun a b => ⟨a.v + b.v⟩⟩\n  example : (BoxO1.mk 2 + ⟨3⟩).v = 5 := rfl\nend",
            funTip:
              "Unlike C#/Rust global trait coherence limits, Lean lets two modules define different `scoped instance`s on the same type and opt into whichever one a file needs!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "INSTANCE VISIBILITY SCOPES",
              scenes: [
                {
                  id: "o1a",
                  triggerLabel: "local instance",
                  focusedExpr: "section ... end",
                  contextItems: [{ name: "Scope", value: "Current section/file ONLY", visible: true, highlight: true }],
                  goalOrResult: "Never exported to importers",
                  note: "Perfect for file-internal helpers!"
                },
                {
                  id: "o1b",
                  triggerLabel: "scoped instance",
                  focusedExpr: "open scoped Mod",
                  contextItems: [{ name: "Scope", value: "Opt-in via open scoped", visible: true, highlight: true }],
                  goalOrResult: "Conflict-free library features",
                  note: "Importers activate it only when wanted!"
                }
              ],
              initialScene: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Test how `@[default_instance]` breaks ties ONLY when synthesis is stuck on metavariables.",
            durationMs: 3000,
            highlightCode: "def f (x : Int) := x + 1  -- explicit Int beats Nat default!",
            leanCheck:
              "def fO2 (x : Int) : Int := x + 1\nexample : fO2 (-3) = -2 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "HAdd ?α ?β ?γ",
              socketSignature: "Default runs ONLY when stuck",
              callExample: "x + 1",
              adapters: [
                { id: "oo1", typeName: "x : Int", behavior: "Concrete Int → HAdd Int", sampleResult: "-2 : Int", available: true, selected: true },
                { id: "oo2", typeName: "No hint (1 + 2)", behavior: "Pending ?m → default Nat", sampleResult: "3 : Nat", available: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "You can even open a scoped instance for ONE single command with `open scoped MyMod in ...`!",
            durationMs: 2800,
            highlightCode: "open scoped MyMod in\nexample : ... := rfl",
            leanCheck:
              "namespace MyModO3\n  structure Tok where\n  n : Nat\n  scoped instance : Add Tok := ⟨fun a b => ⟨a.n + b.n⟩⟩\nend MyModO3\nopen scoped MyModO3 in\nexample : (MyModO3.Tok.mk 4 + ⟨6⟩).n = 10 := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "ONE-LINE SCOPED ACTIVATION",
              items: [
                { id: "ol1", label: "open scoped MyMod in ...", detail: "Active for next declaration only!", badge: "Surgical", active: true },
                { id: "ol2", label: "Next line", detail: "Automatically deactivated again!", badge: "Clean" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Solving Haskell's Defaulting & Orphan-Instance Hazards Cleanly",
        takeaway:
          "Haskell's hardcoded `default (Integer, Double)` and global-only instances cause orphan clashes; Lean solves both with extensible `@[default_instance priority]`, `local`, and `scoped` instances!",
        analogy: {
          world: "Extensible Defaulting & Scoped Type Classes",
          setting:
            "Control instance priority and lexical visibility directly in the language instead of fighting global coherence.",
          icon: "curtain",
          bridge: [
            { realLife: "Extensible defaulting", inLean: "`@[default_instance 100]`", familiar: "Beats Haskell `default (...)`" },
            { realLife: "No orphan leaks", inLean: "`local` / `scoped instance`", familiar: "Lexical coherence!" },
            { realLife: "One-shot activation", inLean: "`open scoped Ns in ...`", familiar: "Zero namespace spill" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Extensible Defaults",
            caption:
              "Any library can register a `@[default_instance priority]` fallback — higher priorities try first when synthesis pauses on metavariables.",
            durationMs: 2800,
            highlightCode: "@[default_instance 100] instance : OfNat Nat n := ...",
            leanCheck: "example : (fun x => x + 1) 4 = (5 : Nat) := rfl",
            funTip:
              "`@[default_instance 100]` for `OfNat Nat` is why `fun x => x + 1` infers `Nat → Nat` instead of getting stuck on `HAdd ?α ?β ?γ`!",
            visual: {
              template: "adapter-socket",
              socketName: "Default Priority Queue",
              socketSignature: "Runs on pending metavars",
              callExample: "fun x => x + 1",
              adapters: [
                { id: "fp1", typeName: "OfNat Nat (prio 100)", behavior: "Resolves ?α := Nat", sampleResult: "Nat → Nat", available: true, selected: true },
                { id: "fp2", typeName: "Explicit (x : Int)", behavior: "No metavar → skips default!", sampleResult: "Int → Int", available: true }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Toggle the scope curtain to see `scoped instance` vs `local instance` lifecycles.",
            durationMs: 3000,
            highlightCode: "namespace AltOrd\n  scoped instance : Ord Nat := ...\nend AltOrd",
            leanCheck:
              "namespace AltOrdF2\n  structure RevNat where\n  val : Nat\n  scoped instance : Ord RevNat := ⟨fun a b => compare b.val a.val⟩\nend AltOrdF2\nopen scoped AltOrdF2 in\nexample : compare (AltOrdF2.RevNat.mk 1) ⟨5⟩ = .gt := rfl",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "ALTERNATE ORDERING WITHOUT NEWTYPE PAIN",
              scenes: [
                { id: "fs1", triggerLabel: "Standard Scope", focusedExpr: "compare 1 5", contextItems: [{ name: "AltOrd", value: "Closed", visible: false }], goalOrResult: ".lt (normal)", note: "Default ordering untouched." },
                { id: "fs2", triggerLabel: "open scoped AltOrd", focusedExpr: "compare ⟨1⟩ ⟨5⟩", contextItems: [{ name: "AltOrd", value: "Reversed!", visible: true, highlight: true }], goalOrResult: ".gt (reversed!)", note: "Alternate dictionary activated cleanly!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Remember `local instance` is strictly file/section-local and NEVER exported, even if another file imports your module.",
            durationMs: 2800,
            highlightCode: "section\n  local instance : Inhabited Unit := ⟨()⟩\nend",
            leanCheck: "section\n  structure LocF3 where\n  n : Nat\n  local instance : Inhabited LocF3 := ⟨⟨42⟩⟩\n  example : (default : LocF3).n = 42 := rfl\nend",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "l", label: "local", typeBadge: "Private", value: "Section/file only", role: "type", highlight: true },
                { id: "s", label: "scoped", typeBadge: "Opt-in", value: "Needs open scoped", role: "value" },
                { id: "g", label: "global", typeBadge: "Exported", value: "Always active", role: "proof" }
              ],
              callout: "Three clean visibility tiers replace global orphan chaos."
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Controlling Classical & Mathlib Search via `open scoped`",
        takeaway:
          "Keeping heavy or noncomputable instances like `Classical.propDecidable` low-priority or `scoped` (`open scoped Classical`) prevents them from hijacking computable search or slowing synthesis!",
        analogy: {
          world: "Surgical Classical Scope Curtain",
          setting:
            "Keep constructive `Decidable` fast everywhere, and pull open `Classical` ONLY in pure proof sections via `open scoped Classical`.",
          icon: "curtain",
          bridge: [
            { realLife: "Opt-in classical oracle", inLean: "`open scoped Classical`", familiar: "Scoping `propDecidable`" },
            { realLife: "Prevent search pollution", inLean: "`local instance` in proof section", familiar: "Coq `Local Instance`" },
            { realLife: "Default tie-breaking", inLean: "`@[default_instance]`", familiar: "Numeric literal stability" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Classical Scope",
            caption:
              "Toggle the scope curtain between constructive mode (only computable `Decidable`) and `open scoped Classical` (every `Prop` gets `propDecidable`, marking definitions `noncomputable`).",
            durationMs: 2800,
            highlightCode: "open scoped Classical in\nnoncomputable def pick (p : Prop) : Nat := if p then 1 else 0",
            leanCheck:
              "open scoped Classical in\nnoncomputable def pickP1 (p : Prop) : Nat := if p then 1 else 0\nexample : pickP1 True = 1 := by simp [pickP1]",
            funTip:
              "Inside `open scoped Classical in ...`, computable decidables like `2 < 5` STILL win because `Classical.propDecidable` has `low` priority (`10`)!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "CONSTRUCTIVE VS CLASSICAL SCOPE",
              scenes: [
                { id: "ps1", triggerLabel: "Default (Constructive)", focusedExpr: "if p then 1 else 0", contextItems: [{ name: "propDecidable", value: "Not active", visible: false }], goalOrResult: "Requires [Decidable p]", note: "Protects runnable code from accidental noncomputability!" },
                { id: "ps2", triggerLabel: "open scoped Classical", focusedExpr: "noncomputable if p ...", contextItems: [{ name: "propDecidable", value: "Active (low prio)", visible: true, highlight: true }], goalOrResult: "Works for ANY Prop p!", note: "Unlocks classical branching cleanly in proofs!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Check how `local instance` keeps a temporary helper instance strictly inside one theorem's section.",
            durationMs: 3000,
            highlightCode: "section\n  local instance : Inhabited α := ⟨a⟩\n  ...\nend",
            leanCheck:
              "section\n  variable {α : Type} (a : α)\n  example : Nonempty α := ⟨a⟩\nend",
            visual: {
              template: "adapter-socket",
              socketName: "Section-Local Context",
              socketSignature: "Scoped strictly to section",
              callExample: "local instance",
              adapters: [
                { id: "p2a", typeName: "Inside section", behavior: "Synthesized automatically", sampleResult: "Available ✓", available: true, selected: true },
                { id: "p2b", typeName: "After `end`", behavior: "Dropped cleanly", sampleResult: "No global leak!", available: false }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Verify that `2 < 5` still computes by `rfl` even inside `open scoped Classical` thanks to low priority!",
            durationMs: 2800,
            highlightCode: "open scoped Classical in\nexample : (if 2 < 5 then 10 else 0) = 10 := rfl",
            leanCheck: "open scoped Classical in\nexample : (if 2 < 5 then 10 else 0) = 10 := rfl",
            visual: {
              template: "balance-scale",
              title: "COMPUTABLE STILL WINS PRIORITY",
              leftPan: { label: "if 2 < 5 ...", expr: "Nat.decLt (prio 1000)" },
              rightPan: { label: "Result", expr: "10" },
              initialTilt: "balanced",
              steps: [
                { id: "p3s", buttonLabel: "Check rfl", leftExpr: "10", rightExpr: "10", tilt: "balanced", rule: "Priority 1000 > 10", note: "Computable Nat.decLt beats Classical.propDecidable!" }
              ],
              stamp: "Computable ✓"
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #54 — Ch. 10: `Decidable` Propositions (Computable Bridge)
   * ========================================================================= */
  {
    id: "tpil4-tc-decidable-bridge",
    conceptTag: "Decidable vs p ∨ ¬p",
    summary:
      "A proof of `p ∨ ¬p` lives in erased `Prop`, so a program cannot branch on it! `Decidable p` lives in runnable `Type` — measuring `isTrue hp` or `isFalse hnp` to power BOTH `if h : p` AND `by decide`!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Type-Classes/",
      sectionId: "decidable-propositions",
      quoteExact:
        "Logically speaking, having an element t : Decidable p is stronger than having an element t' : p ∨ ¬p; it enables us to define values of an arbitrary type depending on the truth value of p.",
      fallbackIndex: 2
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Working Thermometer (`Decidable`) vs Armchair Philosopher (`p ∨ ¬p`)",
        takeaway:
          "A philosopher says 'Either it's freezing or it isn't!' — true, yet useless to turn on a heater! A `Decidable` thermometer actually MEASURES yes/no with a proof, powering both `if` AND one-word `by decide` proofs!",
        analogy: {
          world: "Digital Thermometer vs Armchair Philosopher",
          setting:
            "Knowing 'either yes or no' (`p ∨ ¬p`) doesn't tell a computer WHICH branch to run! `Decidable p` actually runs a measurement and hands you a proof tag!",
          icon: "scanner",
          bridge: [
            { realLife: "Armchair 'either way!'", inLean: "`p ∨ ¬p : Prop` (erased!)" },
            { realLife: "Digital thermometer", inLean: "`Decidable p : Type` (runnable!)" },
            { realLife: "Thermostat switch + proof", inLean: "`if h : p then ...` & `by decide`" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Compare the philosopher's sticky note (`p ∨ ¬p`) against the working thermometer (`Decidable p`) on the ledger!",
            durationMs: 2800,
            highlightCode:
              "inductive Decidable (p : Prop) : Type where\n  | isFalse (h : ¬p) : Decidable p\n  | isTrue  (h : p)  : Decidable p",
            leanCheck:
              "example : (if 3 < 7 then \"warm\" else \"cold\") = \"warm\" := rfl\nexample : 3 < 7 ∧ 2 + 2 = 4 := by decide",
            funTip:
              "Whenever `if` works in a Lean program (`if x < 10 then ...`), Lean quietly summoned a `Decidable` thermometer behind the scenes!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "PHILOSOPHER VS THERMOMETER",
              toggleA: "p ∨ ¬p (Prop)",
              toggleB: "Decidable p (Type)",
              items: [
                { id: "d1", label: "p ∨ ¬p (Armchair)", detail: "True, but erased — CANNOT drive a runnable if!", badge: "Prop (0 bits)" },
                { id: "d2", label: "Decidable p (Thermometer)", detail: "Computes isTrue hp / isFalse hnp — runs if AND by decide!", badge: "Type (Runnable!)", active: true }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Turn the dial to test `Decidable` on different claims! Watch `isTrue` / `isFalse` carry BOTH the yes/no decision AND its mathematical certificate!",
            durationMs: 3000,
            highlightCode: "def safeHead (xs : List Nat) : Nat :=\n  if h : xs ≠ [] then xs.head h else 0",
            leanCheck:
              "def safeHeadB2 (xs : List Nat) : Nat := if h : xs ≠ [] then xs.head h else 0\nexample : safeHeadB2 [9, 4] = 9 ∧ safeHeadB2 [] = 0 := ⟨rfl, rfl⟩",
            visual: {
              template: "dependent-dial",
              title: "THERMOMETER READING + PROOF TAG",
              signature: "if h : p then ... else ...",
              inputParam: "Claim p",
              cases: [
                { id: "db1", inputValue: "3 < 7", resultingType: "isTrue hp", sampleOutput: "then branch + hp : 3 < 7", note: "Runs `then` and hands you the proof `hp`!", role: "proof", selected: true },
                { id: "db2", inputValue: "9 < 2", resultingType: "isFalse hnp", sampleOutput: "else branch + hnp : ¬(9 < 2)", note: "Runs `else` and hands you the disproof `hnp`!", role: "value" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Write `by decide` to let Lean run the `Decidable` thermometer at compile time and turn a computation directly into a verified proof!",
            durationMs: 2800,
            highlightCode: "theorem checkMath : (12 * 12 = 144) ∧ (7 < 10) := by decide",
            leanCheck: "theorem checkMathB3 : (12 * 12 = 144) ∧ (7 < 10) := by decide",
            visual: {
              template: "balance-scale",
              title: "COMPUTATION REFLECTED INTO PROOF",
              leftPan: { label: "Decidable Runner", expr: "decide (12*12=144)" },
              rightPan: { label: "Certificate", expr: "isTrue proof" },
              initialTilt: "balanced",
              steps: [
                { id: "b3s", buttonLabel: "Run decide", leftExpr: "true", rightExpr: "Proof ✓", tilt: "balanced", rule: "of_decide_eq_true", note: "One word proves finite decidable facts!" }
              ],
              stamp: "by decide ✓"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Type Narrowing With Proof Certificates (`if h : p then ...`)",
        takeaway:
          "In Lean, `if (p)` requires a `[Decidable p]` algorithm returning `isTrue`/`isFalse` — and dependent `if h : p` hands you the mathematical proof `h : p` in the `then` branch and `h : ¬p` in `else`, like TypeScript narrowing backed by proofs!",
        analogy: {
          world: "Proof-Carrying Type Guards",
          setting:
            "TypeScript's `if (i < arr.length)` narrows types heuristically; Lean's `if h : i < arr.size` gives you an actual proof object `h` that unlocks `arr[i]` safely!",
          icon: "scanner",
          bridge: [
            { realLife: "Boolean condition + proof", inLean: "`[Decidable p]`", familiar: "Proof-carrying predicate" },
            { realLife: "Narrowed `then` branch", inLean: "`if h : i < a.size then a[i]`", familiar: "TS type guard with proof!" },
            { realLife: "Compile-time test", inLean: "`by decide`", familiar: "Zero-cost static assert" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Narrowing With Proof",
            caption:
              "Writing `if h : i < xs.size then xs[i] else 0` runs ONE boolean check at runtime AND supplies the compile-time bounds proof `h` to `xs[i]`!",
            durationMs: 2800,
            highlightCode: "def getOr0 (xs : Array Nat) (i : Nat) : Nat :=\n  if h : i < xs.size then xs[i] else 0",
            leanCheck:
              "def getOr0O1 (xs : Array Nat) (i : Nat) : Nat := if h : i < xs.size then xs[i] else 0\nexample : getOr0O1 #[10, 20] 1 = 20 ∧ getOr0O1 #[10, 20] 5 = 0 := ⟨rfl, rfl⟩",
            funTip:
              "At runtime, the proof `h` is completely erased to 0 bytes — you get C-speed branching AND mathematical bounds safety!",
            visual: {
              template: "dependent-dial",
              title: "DEPENDENT if h : i < xs.size",
              signature: "dite (i < xs.size)",
              inputParam: "Index i",
              cases: [
                { id: "oo1", inputValue: "i = 1 (size 2)", resultingType: "h : 1 < 2", sampleOutput: "xs[1] = 20", note: "`h` automatically satisfies xs[1]'s bounds check!", role: "proof", selected: true },
                { id: "oo2", inputValue: "i = 5 (size 2)", resultingType: "h : ¬(5 < 2)", sampleOutput: "0 (safe fallback)", note: "No panic, no out-of-bounds crash!", role: "value" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Compare erased `Prop` vs runnable `Decidable` on the ledger.",
            durationMs: 3000,
            highlightCode: "#eval decide (10 < 20)  -- true : Bool",
            leanCheck: "example : decide (10 < 20) = true := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "RUNTIME BOOLEAN VS ERASED PROP",
              items: [
                { id: "or1", label: "decide p : Bool", detail: "Extracts a real runtime Bool from [Decidable p]!", badge: "Runnable", active: true },
                { id: "or2", label: "Classical.em p : p ∨ ¬p", detail: "Pure Prop — erased, cannot run on CPU!", badge: "Non-computable" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Add `deriving DecidableEq` to your own structs and enums so `if a = b` and `by decide` work out of the box!",
            durationMs: 2800,
            highlightCode: "inductive Status | ok | err deriving DecidableEq",
            leanCheck:
              "inductive StatusO3 | ok | err deriving DecidableEq\nexample : (if StatusO3.ok = .ok then 1 else 0) = 1 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "DecidableEq Status",
              socketSignature: "Auto-derived via deriving",
              callExample: "if a = b",
              adapters: [
                { id: "oa1", typeName: "Status (derived)", behavior: "Compares tags + proves =/≠", sampleResult: "isTrue rfl", available: true, selected: true },
                { id: "oa2", typeName: "Fn (Nat → Nat)", behavior: "Infinite domain!", sampleResult: "Not decidable!", available: false }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Escaping Proof Erasure: `Decidable p : Type` vs `p ∨ ¬p : Prop`",
        takeaway:
          "Because `Decidable p` lives in `Type` (not `Prop`), it survives proof erasure — enabling computational `ite`/`dite` AND boolean reflection (`decide p = true ↔ p`)!",
        analogy: {
          world: "Data-Level Evidence Sum (`Type`)",
          setting:
            "A tagged union in `Type` carrying a proof inside each tag (`isTrue hp` / `isFalse hnp`) bridges computation and logic cleanly.",
          icon: "scanner",
          bridge: [
            { realLife: "Erased logic sum", inLean: "`Or p (¬p) : Prop`", familiar: "Cannot eliminate into `Type`" },
            { realLife: "Data-level evidence sum", inLean: "`Decidable p : Type`", familiar: "Haskell `Bool` + proof tag" },
            { realLife: "Boolean reflection", inLean: "`decide_eq_true_iff`", familiar: "Reflect `Bool` ↔ `Prop`" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Sort Separation",
            caption:
              "Why can't you pattern-match on `Or` (`p ∨ ¬p`) to return a `Nat`? Because `Or` has 2 constructors in `Prop` (erased!). `Decidable` puts those 2 constructors in `Type`, keeping the 1 runtime bit!",
            durationMs: 2800,
            highlightCode: "def toBit (p : Prop) [Decidable p] : Nat := if p then 1 else 0",
            leanCheck:
              "def toBitF1 (p : Prop) [Decidable p] : Nat := if p then 1 else 0\nexample : toBitF1 (2 = 2) = 1 ∧ toBitF1 (2 = 3) = 0 := ⟨rfl, rfl⟩",
            funTip:
              "At runtime, `Decidable p` compiles down to a single 1-byte `Bool` tag because both proof payloads (`hp` and `hnp`) are erased!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "PROP ERASURE VS TYPE TAG",
              items: [
                { id: "fr1", label: "Or p (¬p) : Prop", detail: "0 bits at runtime → large elimination blocked!", badge: "Prop" },
                { id: "fr2", label: "Decidable p : Type", detail: "1 runtime tag bit + erased proof payload!", badge: "Type", active: true }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Dial through `ite` vs `dite` to see how both compile through `[Decidable p]`.",
            durationMs: 3000,
            highlightCode: "example (p : Prop) [Decidable p] : (decide p = true) ↔ p := decide_eq_true_iff",
            leanCheck: "example (p : Prop) [Decidable p] : (decide p = true) ↔ p := decide_eq_true_iff",
            visual: {
              template: "dependent-dial",
              title: "ite, dite, AND decide",
              signature: "[Decidable p] combinators",
              inputParam: "Combinator",
              cases: [
                { id: "fc1", inputValue: "ite p a b", resultingType: "α", sampleOutput: "if p then a else b", note: "Branches don't need the proof term.", role: "value", selected: true },
                { id: "fc2", inputValue: "dite p f g", resultingType: "α", sampleOutput: "if h : p then f h else g h", note: "Supplies `h : p` / `h : ¬p` to each branch!", role: "proof" },
                { id: "fc3", inputValue: "decide p", resultingType: "Bool", sampleOutput: "true / false", note: "Reflects `Prop` into `Bool` via `decide_eq_true_iff`!", role: "type" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Custom predicates compose cleanly: `Decidable` automatically lifts across `∧`, `∨`, `¬`, and `→`!",
            durationMs: 2800,
            highlightCode: "def isEven (n : Nat) : Prop := n % 2 = 0\nlocal instance (n : Nat) : Decidable (isEven n) := inferInstanceAs (Decidable (n % 2 = 0))",
            leanCheck:
              "def isEvenF3 (n : Nat) : Prop := n % 2 = 0\nlocal instance (n : Nat) : Decidable (isEvenF3 n) := inferInstanceAs (Decidable (n % 2 = 0))\nexample : isEvenF3 8 ∧ ¬isEvenF3 7 := by decide",
            visual: {
              template: "balance-scale",
              title: "REFLECTION EQUIVALENCE",
              leftPan: { label: "Bool World", expr: "decide (isEven 8) = true" },
              rightPan: { label: "Prop World", expr: "isEven 8" },
              initialTilt: "balanced",
              steps: [
                { id: "f3s", buttonLabel: "Reflect", leftExpr: "true = true", rightExpr: "8 % 2 = 0", tilt: "balanced", rule: "of_decide_eq_true", note: "Decidable connects Bool & Prop seamlessly!" }
              ],
              stamp: "Reflected ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Type-Class Automated `sumbool` + Classical Fallback",
        takeaway:
          "Lean's `Decidable p` is Coq's `{p} + {~p}` (`sumbool`) supercharged with type-class synthesis — plus low-priority `Classical.propDecidable` bridges constructive and classical proofs effortlessly!",
        analogy: {
          world: "Automated `sumbool` With Classical Fallback",
          setting:
            "Constructive decidable instances resolve first (high priority, computable); `Classical.propDecidable` sits at priority 10 as a classical fallback.",
          icon: "scanner",
          bridge: [
            { realLife: "Coq `{p} + {~p}`", inLean: "`Decidable p : Type`", familiar: "Automated via `[Decidable p]`" },
            { realLife: "Reflection tactic", inLean: "`by decide`", familiar: "Proof by kernel reduction" },
            { realLife: "Classical bridge", inLean: "`Classical.propDecidable`", familiar: "Low priority (`10`)" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Constructive vs Classical",
            caption:
              "Compare computable `Decidable` against `Classical.propDecidable` on the ledger — notice both implement the exact same type class!",
            durationMs: 2800,
            highlightCode: "#check @Classical.propDecidable\n#check @Nat.decLt",
            leanCheck:
              "#check @Classical.propDecidable\nexample : (if 4 < 9 then 1 else 0) = 1 := rfl",
            funTip:
              "Because `if` is polymorphic over `[Decidable p]`, the SAME lemmas (`if_pos`, `if_neg`, `split_ifs`) work identically for computable AND classical `if` expressions!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "TWO IMPLEMENTATIONS OF Decidable",
              items: [
                { id: "pp1", label: "Nat.decLt (computable)", detail: "Runs by rfl & compiles to fast machine code!", badge: "Prio 1000", active: true },
                { id: "pp2", label: "Classical.propDecidable", detail: "Uses Classical.choice — works for any Prop, noncomputable!", badge: "Prio 10" }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Switch between `if_pos` and `if_neg` to see how `ite` simplifies in tactic proofs using any `[Decidable p]`.",
            durationMs: 3000,
            highlightCode: "example (p : Prop) [Decidable p] (hp : p) : (if p then 1 else 2) = 1 := if_pos hp",
            leanCheck:
              "example (p : Prop) [Decidable p] (hp : p) : (if p then 1 else 2) = 1 := if_pos hp\nexample (p : Prop) [Decidable p] (hnp : ¬p) : (if p then 1 else 2) = 2 := if_neg hnp",
            visual: {
              template: "dependent-dial",
              title: "SIMPLIFYING ite WITH if_pos / if_neg",
              signature: "if p then 1 else 2",
              inputParam: "Hypothesis",
              cases: [
                { id: "pr1", inputValue: "hp : p", resultingType: "if_pos hp", sampleOutput: "= 1", note: "Reduces to the `then` branch regardless of which Decidable instance was used!", role: "proof", selected: true },
                { id: "pr2", inputValue: "hnp : ¬p", resultingType: "if_neg hnp", sampleOutput: "= 2", note: "Reduces to the `else` branch cleanly!", role: "value" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Because `Decidable` is a subsingleton (any two `Decidable p` instances are equal!), `if` lemmas never get stuck on mismatched instances!",
            durationMs: 2800,
            highlightCode: "example (p : Prop) (d1 d2 : Decidable p) : d1 = d2 := Subsingleton.elim d1 d2",
            leanCheck: "example (p : Prop) (d1 d2 : Decidable p) : d1 = d2 := Subsingleton.elim d1 d2",
            visual: {
              template: "balance-scale",
              title: "SUBSINGLETON COHERENCE OF Decidable",
              leftPan: { label: "Instance 1", expr: "d1 : Decidable p" },
              rightPan: { label: "Instance 2", expr: "d2 : Decidable p" },
              initialTilt: "balanced",
              steps: [
                { id: "p3d", buttonLabel: "Subsingleton.elim", leftExpr: "d1", rightExpr: "d2", tilt: "balanced", rule: "Proof irrelevance", note: "Impossible for one to be isTrue and the other isFalse!" }
              ],
              stamp: "Unique ✓"
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #55 — Ch. 10: Managing Type-Class Inference (Priority & Tracing)
   * ========================================================================= */
  {
    id: "tpil4-tc-managing-inference-priority",
    conceptTag: "TC Priority & Tracing",
    summary:
      "Lean searches type-class instances like a stack of cards (most recent first!), respects explicit `(priority := high/low)` stickers, and lets you watch every step with `set_option trace.Meta.synthInstance true`!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Type-Classes/",
      sectionId: "managing-type-class-inference",
      quoteExact:
        "As noted above, the type class instances in a given context represent a Prolog-like program, which gives rise to a backtracking search.",
      fallbackIndex: 8
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Stack of Cards + VIP Priority Stickers & Search Tracer",
        takeaway:
          "Lean flips through your adapter deck from the TOP card down (most recent first). Stick `(priority := high)` on your favorite plug to jump it to the front — and turn on tracing to watch Lean think!",
        analogy: {
          world: "Adapter Card Deck With VIP Stickers",
          setting:
            "Normally the newest card sits on top of the stack. Want an older card tried first? Slap a VIP `high` priority sticker on it!",
          icon: "socket",
          bridge: [
            { realLife: "Newest card on top", inLean: "LIFO default order" },
            { realLife: "VIP jump-the-line sticker", inLean: "`instance (priority := high)`" },
            { realLife: "X-ray search goggles", inLean: "`trace.Meta.synthInstance`" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Compare priorities in the adapter socket! Higher priority number ALWAYS gets tried before lower priority — even if declared earlier!",
            durationMs: 2800,
            highlightCode:
              "local instance (priority := high) : Inhabited Tag := ⟨⟨\"VIP\"⟩⟩\nlocal instance (priority := low)  : Inhabited Tag := ⟨⟨\"backup\"⟩⟩",
            leanCheck:
              "structure TagP1 where s : String\nlocal instance (priority := high) : Inhabited TagP1 := ⟨⟨\"VIP\"⟩⟩\nlocal instance (priority := low) : Inhabited TagP1 := ⟨⟨\"backup\"⟩⟩\nexample : (default : TagP1).s = \"VIP\" := rfl",
            funTip:
              "Default priority is `1000`; `low` is `100`, `high` is `10000` — or pick any exact number like `(priority := 500)`!",
            visual: {
              template: "adapter-socket",
              socketName: "Inhabited Tag",
              socketSignature: "Highest priority card wins!",
              callExample: "(default : Tag)",
              adapters: [
                { id: "a1", typeName: "VIP (priority := high)", behavior: "Number 10000 → tried FIRST!", sampleResult: "\"VIP\" ✓", available: true, selected: true },
                { id: "a2", typeName: "Normal (default)", behavior: "Number 1000 → tried 2nd", sampleResult: "\"normal\"", available: true },
                { id: "a3", typeName: "Backup (priority := low)", behavior: "Number 100 → fallback only", sampleResult: "\"backup\"", available: true }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Watch the bouncer gate explain a classic trap: `def MyNat := Nat` hides `Nat`'s plugs behind a wall, while `abbrev MyNat := Nat` keeps the wall see-through!",
            durationMs: 3000,
            highlightCode: "abbrev OpenNat := Nat   -- sees Inhabited Nat!\ndef    ClosedNat := Nat -- hides Inhabited Nat!",
            leanCheck:
              "abbrev OpenNatB2 := Nat\ndef ClosedNatB2 := Nat\nexample : (default : OpenNatB2) = 0 := rfl\n#guard_msgs (drop error) in #check (default : ClosedNatB2)",
            visual: {
              template: "bouncer-gate",
              title: "TRANSPARENCY WALL FOR TYPE CLASSES",
              gateRule: "Synthesizer only unfolds `abbrev`, NOT `def`!",
              scannerLabel: "Reducibility",
              visitors: [
                { id: "v1", name: "abbrev OpenNat := Nat", badge: "Transparent", pass: true, verdict: "FOUND", reason: "Synthesizer peeks through abbrev and finds Inhabited Nat!" },
                { id: "v2", name: "def ClosedNat := Nat", badge: "Opaque to TC", pass: false, verdict: "HIDDEN", reason: "Synthesizer stops at def — use abbrev or inferInstanceAs!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Turn on `set_option trace.Meta.synthInstance true in ...` for one line whenever an instance search puzzles you — Lean prints every card it tried!",
            durationMs: 2800,
            highlightCode: "set_option trace.Meta.synthInstance true in\n#check (inferInstance : Inhabited (Nat × Bool))",
            leanCheck:
              "set_option trace.Meta.synthInstance false in\nexample : (inferInstance : Inhabited (Nat × Bool)).default = (0, false) := rfl",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "ONE-LINE SEARCH TRACER",
              scenes: [
                { id: "t1", triggerLabel: "Trace OFF", focusedExpr: "inferInstance", contextItems: [{ name: "InfoView", value: "Quiet", visible: false }], goalOrResult: "(0, false)", note: "Normal clean output." },
                { id: "t2", triggerLabel: "trace.Meta.synthInstance", focusedExpr: "Step-by-step log", contextItems: [{ name: "Try 1", value: "instInhabitedProd ✓", visible: true, highlight: true }, { name: "Leaves", value: "Nat ✓, Bool ✓", visible: true }], goalOrResult: "Full Prolog trace!", note: "See every branch tried and where search stalled!" }
              ],
              initialScene: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Debugging Compile-Time DI: Precedence, `abbrev` vs `def`, & Tracing",
        takeaway:
          "Debug stuck DI synthesis with three tools: explicit `(priority := ...)` ordering, knowing `def` creates an opaque alias (use `abbrev` to inherit instances), and `trace.Meta.synthInstance` logs!",
        analogy: {
          world: "DI Resolver Debugger",
          setting:
            "When two bindings match or a type alias hides an interface, priority numbers and trace logs pinpoint the exact resolution path.",
          icon: "socket",
          bridge: [
            { realLife: "Binding precedence", inLean: "`(priority := high/low)`", familiar: "DI `@Primary` / `@Order`" },
            { realLife: "Type alias vs newtype", inLean: "`abbrev` vs `def`", familiar: "TS `type` vs Rust newtype" },
            { realLife: "DI resolution trace", inLean: "`trace.Meta.synthInstance`", familiar: "Spring debug bean report" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Alias Trap",
            caption:
              "Coming from TypeScript `type UserId = number`, remember Lean's `def UserId := Nat` is a NEWTYPE to type classes (hides `Add`!) while `abbrev UserId := Nat` is a transparent alias!",
            durationMs: 2800,
            highlightCode: "abbrev UserId := Nat  -- inherits Add, BEq, OfNat!\ndef    OpaqueId := Nat -- isolated newtype!",
            leanCheck:
              "abbrev UserIdO1 := Nat\ndef OpaqueIdO1 := Nat\nexample : (1 : UserIdO1) + 2 = 3 := rfl\n#guard_msgs (drop error) in #check (1 : OpaqueIdO1)",
            funTip:
              "Want the safety of `def UserId := Nat` (so you can't accidentally add a `UserId` to a `Price`) PLUS `BEq`? Keep `def` and add ONLY `local instance : BEq UserId := inferInstanceAs (BEq Nat)`!",
            visual: {
              template: "bouncer-gate",
              title: "TYPE ALIAS VS NEWTYPE GATE",
              gateRule: "Inherit Nat instances automatically?",
              visitors: [
                { id: "ov1", name: "abbrev UserId := Nat", badge: "Transparent alias", pass: true, verdict: "INHERITS", reason: "Automatically inherits Add, BEq, OfNat from Nat!" },
                { id: "ov2", name: "def OpaqueId := Nat", badge: "Isolated newtype", pass: false, verdict: "ISOLATED", reason: "Blocks accidental arithmetic unless you opt in!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Click different priority levels to see how tie-breaking works when two instances apply.",
            durationMs: 3000,
            highlightCode: "local instance (priority := low) : ToString Mode := ⟨fun _ => \"fallback\"⟩",
            leanCheck:
              "structure ModeO2 where k : Nat\nlocal instance (priority := low) : ToString ModeO2 := ⟨fun _ => \"low\"⟩\nlocal instance (priority := high) : ToString ModeO2 := ⟨fun _ => \"high\"⟩\nexample : toString (ModeO2.mk 1) = \"high\" := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "ToString Mode",
              socketSignature: "Explicit priority beats declaration order",
              callExample: "toString m",
              adapters: [
                { id: "oa1", typeName: "priority := high", behavior: "10000", sampleResult: "\"high\" ✓", available: true, selected: true },
                { id: "oa2", typeName: "priority := low", behavior: "100", sampleResult: "\"low\"", available: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "If a huge instance search hits the safety cap, tune `synthInstance.maxHeartbeats` locally with `set_option ... in`.",
            durationMs: 2800,
            highlightCode: "set_option synthInstance.maxHeartbeats 40000 in\n#check (inferInstance : Inhabited (Nat × Nat))",
            leanCheck:
              "set_option synthInstance.maxHeartbeats 40000 in\nexample : (inferInstance : Inhabited (Nat × Nat)).default = (0, 0) := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "hb", label: "maxHeartbeats", typeBadge: "Safety cap", value: "Prevents infinite loops", role: "type", highlight: true }
              ],
              callout: "Always scope `set_option ... in` to the single command that needs it!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Controlling Backtracking Search Order, Reducibility & Heartbeats",
        takeaway:
          "Instance synthesis is Prolog-style backtracking over `@[reducible]` (`abbrev`) definitions — control search with explicit numeric priorities, `maxSize`, `maxHeartbeats`, and `trace.Meta.synthInstance`!",
        analogy: {
          world: "Priority-Ordered Prolog Engine",
          setting:
            "Every instance carries an integer priority (default `1000`), and the synthesizer only unfolds `@[reducible]` definitions during head matching.",
          icon: "socket",
          bridge: [
            { realLife: "Priority ordering", inLean: "`(priority := 500)`", familiar: "Beats Haskell `OVERLAPPABLE`" },
            { realLife: "Reducibility barrier", inLean: "`abbrev` vs `def`", familiar: "Fast discrimination tree index" },
            { realLife: "Trace search tree", inLean: "`trace.Meta.synthInstance`", familiar: "Inspect failed unifications" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Priority Numbers",
            caption:
              "Instead of Haskell's coarse `OVERLAPPING`/`OVERLAPPABLE` pragmas, Lean gives every instance a clean numeric priority (`low = 100`, `default = 1000`, `high = 10000`).",
            durationMs: 2800,
            highlightCode: "local instance (priority := 2000) : Inhabited Box := ⟨⟨99⟩⟩",
            leanCheck:
              "structure BoxF1 where n : Nat\nlocal instance (priority := 1000) : Inhabited BoxF1 := ⟨⟨1⟩⟩\nlocal instance (priority := 2000) : Inhabited BoxF1 := ⟨⟨99⟩⟩\nexample : (default : BoxF1).n = 99 := rfl",
            funTip:
              "Equal-priority instances are tried in LIFO order (most recently declared first) — give explicit priorities whenever two instances overlap!",
            visual: {
              template: "adapter-socket",
              socketName: "Numeric Priority",
              socketSignature: "2000 > 1000 > 100",
              callExample: "default : Box",
              adapters: [
                { id: "fa1", typeName: "prio 2000", behavior: "Tried 1st", sampleResult: "⟨99⟩ ✓", available: true, selected: true },
                { id: "fa2", typeName: "prio 1000", behavior: "Tried 2nd", sampleResult: "⟨1⟩", available: true }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Check how `@[reducible]` (`abbrev`) vs semireducible (`def`) affects discrimination-tree lookup.",
            durationMs: 3000,
            highlightCode: "abbrev SetA (α : Type) := α → Prop\ndef    SetD (α : Type) := α → Prop",
            leanCheck:
              "abbrev SetAF2 (α : Type) := α → Prop\ndef SetDF2 (α : Type) := α → Prop\nexample : (default : SetAF2 Nat) 0 = True := rfl",
            visual: {
              template: "bouncer-gate",
              title: "DISCRIMINATION TREE INDEXING",
              gateRule: "Unfolds @[reducible] only",
              visitors: [
                { id: "fv1", name: "abbrev SetA α := α → Prop", badge: "@[reducible]", pass: true, verdict: "UNFOLDED", reason: "Index sees `α → Prop` and finds Inhabited!" },
                { id: "fv2", name: "def SetD α := α → Prop", badge: "Semireducible", pass: false, verdict: "OPAQUE", reason: "Index keys on `SetD`, shielding internal repr!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Use `inferInstanceAs` to bridge an opaque `def` to its underlying type cleanly without leaking full transparency.",
            durationMs: 2800,
            highlightCode: "local instance : Inhabited (SetD α) := inferInstanceAs (Inhabited (α → Prop))",
            leanCheck:
              "def SetDF3 (α : Type) := α → Prop\nlocal instance : Inhabited (SetDF3 Nat) := inferInstanceAs (Inhabited (Nat → Prop))\nexample : (inferInstance : Inhabited (SetDF3 Nat)).default 0 = True := rfl",
            visual: {
              template: "rewrite-lens",
              title: "EXPLICIT BRIDGE VIA inferInstanceAs",
              steps: [
                { id: "fr1", actionLabel: "Opaque def", ruleNote: "Blocked directly", beforeExpr: "Inhabited (SetD Nat)", focusExpr: "SetD", afterExpr: "inferInstanceAs (Nat → Prop)", status: "start" },
                { id: "fr2", actionLabel: "Bridged", ruleNote: "Transfers safely!", beforeExpr: "Inhabited (Nat → Prop)", focusExpr: "fun _ => False", afterExpr: "Active on SetD!", status: "proved", selected: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Operational Tuning of Lean 4's Tabled TC Synthesizer",
        takeaway:
          "Understanding `priority`, `synthInstance.maxHeartbeats`, `synthInstance.maxSize`, and `@[reducible]` keeps large algebraic developments fast and deterministic!",
        analogy: {
          world: "Tabled Synthesizer Control Panel",
          setting:
            "Prevent runaway backtracking in deep math hierarchies by keeping coercions/fallbacks `low` priority and diagnosing slow goals with `trace.Meta.synthInstance`.",
          icon: "socket",
          bridge: [
            { realLife: "Low-priority fallback", inLean: "`(priority := low)`", familiar: "Coq `Hint ... | 100`" },
            { realLife: "Term-depth budget", inLean: "`synthInstance.maxSize`", familiar: "Prevents cyclic blowup" },
            { realLife: "Definitional boundary", inLean: "`abbrev` vs `def`", familiar: "Fast TC key indexing" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Fallback Hygiene",
            caption:
              "Always give broad blanket instances (like `Classical.propDecidable` or generic coercions) `low` priority so specific fast instances match first!",
            durationMs: 2800,
            highlightCode: "local instance (priority := low) : Inhabited (Wrap α) := ...",
            leanCheck:
              "structure WrapP1 (α : Type) where val : α\nlocal instance (priority := low) [Inhabited α] : Inhabited (WrapP1 α) := ⟨⟨default⟩⟩\nlocal instance : Inhabited (WrapP1 Nat) := ⟨⟨7⟩⟩\nexample : (default : WrapP1 Nat).val = 7 := rfl",
            funTip:
              "Specific `Wrap Nat` (prio `1000`) wins over generic `[Inhabited α] → Wrap α` (prio `100`) — clean specialization with zero ambiguity!",
            visual: {
              template: "adapter-socket",
              socketName: "Specialization Order",
              socketSignature: "Specific (1000) > Generic (100)",
              callExample: "default : Wrap Nat",
              adapters: [
                { id: "pp1", typeName: "Wrap Nat (1000)", behavior: "Specialized override", sampleResult: "⟨7⟩ ✓", available: true, selected: true },
                { id: "pp2", typeName: "Wrap α (low=100)", behavior: "Generic fallback for Bool, etc.", sampleResult: "⟨default⟩", available: true }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Check the reducibility gate for `Set α := α → Prop`: `def` intentionally blocks `Set` from inheriting arbitrary function-space instances!",
            durationMs: 3000,
            highlightCode: "def MySet (α : Type) := α → Prop",
            leanCheck:
              "def MySetP2 (α : Type) := α → Prop\nlocal instance : EmptyCollection (MySetP2 α) := ⟨fun _ => False⟩\nexample : ((∅ : MySetP2 Nat) 0) = False := rfl",
            visual: {
              template: "bouncer-gate",
              title: "WHY Set USES def, NOT abbrev",
              gateRule: "Prevent unwanted function instances on sets",
              visitors: [
                { id: "pv1", name: "EmptyCollection (MySet α)", badge: "Explicit Set API", pass: true, verdict: "CLEAN", reason: "Only intentional set instances fire!" },
                { id: "pv2", name: "Random (α → Prop) inst", badge: "Leaked fn inst", pass: false, verdict: "BLOCKED", reason: "def barrier keeps TC search tidy & fast!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Use `synthInstance.maxSize` and `maxHeartbeats` locally with `set_option ... in` when tuning deep algebraic chains.",
            durationMs: 2800,
            highlightCode: "set_option synthInstance.maxSize 128 in\nexample : (default : Nat × Bool) = (0, false) := rfl",
            leanCheck:
              "set_option synthInstance.maxSize 128 in\nexample : (default : Nat × Bool) = (0, false) := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "DIAGNOSTIC OPTIONS",
              items: [
                { id: "po1", label: "trace.Meta.synthInstance", detail: "Prints full tabled search log", badge: "Debug", active: true },
                { id: "po2", label: "synthInstance.maxSize", detail: "Caps synthesized term size", badge: "Guard" }
              ]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #56 — Ch. 10: `CoeSort` & `CoeFun` (Struct-as-Type & Struct-as-Callable)
   * ========================================================================= */
  {
    id: "tpil4-tc-coesort-coefun",
    conceptTag: "CoeSort & CoeFun",
    summary:
      "Tired of writing `a : S.carrier` and `f.fn x`? `CoeSort` lets a structure (`Semigroup`) act directly as a Type (`a : S`), and `CoeFun` lets a structure (`Morphism`) be called directly like a function (`f x`)!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Type-Classes/",
      sectionId: "coercions-using-type-classes",
      quoteExact:
        "If we declare this function to be a coercion, then whenever we have a semigroup S : Semigroup, we can write a : S instead of a : S.carrier",
      fallbackIndex: 15
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Two Magic Disguises: Suitcase-as-Type (`CoeSort`) & Box-as-Machine (`CoeFun`)",
        takeaway:
          "`CoeSort` lets a packed suitcase `S` pose directly as a Type (`a : S` instead of `a : S.carrier`), while `CoeFun` lets a data box `f` run directly like a function (`f 5` instead of `f.run 5`)!",
        analogy: {
          world: "Two Smart Disguise Adapters",
          setting:
            "Snap on `CoeSort` when a bundle needs to sit in a Type slot (`a : S`), and snap on `CoeFun` when a bundle needs to be called like a machine (`f x`)!",
          icon: "socket",
          bridge: [
            { realLife: "Value → Value adapter", inLean: "`Coe α β` (`Nat → Int`)" },
            { realLife: "Suitcase poses as a Type", inLean: "`CoeSort` (`a : S` → `a : S.carrier`)" },
            { realLife: "Box runs as a Function", inLean: "`CoeFun` (`f x` → `f.mor x`)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click through the 3 coercion adapters! Each one quietly inserts a tiny unwrap step ONLY when the surrounding slot demands a value, a Type, or a function.",
            durationMs: 2800,
            highlightCode:
              "structure Semigroup where\n  carrier : Type\n  mul : carrier → carrier → carrier\nlocal instance : CoeSort Semigroup Type := ⟨fun s => s.carrier⟩",
            leanCheck:
              "structure SemiB1 where\n  carrier : Type\n  mul : carrier → carrier → carrier\nlocal instance : CoeSort SemiB1 Type := ⟨fun s => s.carrier⟩\ndef dupB1 (S : SemiB1) (a : S) : S := S.mul a a\nexample : dupB1 ⟨Nat, (· + ·)⟩ 4 = 8 := rfl",
            funTip:
              "Notice `def dup (S : Semigroup) (a : S) : S`! You didn't write `.carrier` once — `CoeSort` quietly inserted `S.carrier` everywhere a Type was needed!",
            visual: {
              template: "adapter-socket",
              socketName: "Coercion Trio",
              socketSignature: "Coe / CoeSort / CoeFun",
              callExample: "Auto-unwrap by slot!",
              adapters: [
                { id: "c1", typeName: "Coe (Value → Value)", behavior: "Nat ⇝ Int", sampleResult: "(3 : Int)", available: true },
                { id: "c2", typeName: "CoeSort (Value → Type)", behavior: "S ⇝ S.carrier", sampleResult: "a : S ✓", available: true, selected: true },
                { id: "c3", typeName: "CoeFun (Value → Fn)", behavior: "f ⇝ f.mor", sampleResult: "f 5 = 10 ✓", available: true }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Drop inputs into a callable `Adder` box powered by `CoeFun`! You can BOTH inspect its data (`add5.offset = 5`) AND call it (`add5 3 = 8`)!",
            durationMs: 3000,
            highlightCode:
              "structure Adder where offset : Nat\nlocal instance : CoeFun Adder (fun _ => Nat → Nat) := ⟨fun a x => x + a.offset⟩",
            leanCheck:
              "structure AdderB2 where offset : Nat\nlocal instance : CoeFun AdderB2 (fun _ => Nat → Nat) := ⟨fun a x => x + a.offset⟩\nexample : (AdderB2.mk 5) 3 = 8 ∧ (AdderB2.mk 5).offset = 5 := ⟨rfl, rfl⟩",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "CALLABLE DATA BOX (CoeFun)",
              machineLabel: "add5 : Adder",
              slots: [
                { id: "v1", coinLabel: "add5 3", outputLabel: "8", outputType: "CoeFun call!", chuteShape: "capsule", note: "Runs `3 + 5 = 8` like a normal function!" },
                { id: "v2", coinLabel: "add5 10", outputLabel: "15", outputType: "CoeFun call!", chuteShape: "box", note: "Runs `10 + 5 = 15`!" },
                { id: "v3", coinLabel: "add5.offset", outputLabel: "5", outputType: "Data field!", chuteShape: "ticket", note: "Still a real inspectable record!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Combine BOTH `CoeSort` and `CoeFun` on a `Morphism S1 S2` — then `f (S1.mul a b)` reads just like clean textbook math!",
            durationMs: 2800,
            highlightCode: "structure Morph (S1 S2 : Semi) where fn : S1 → S2\n-- Now call `f a` directly!",
            leanCheck:
              "structure SemiB3 where\n  carrier : Type\n  mul : carrier → carrier → carrier\nlocal instance : CoeSort SemiB3 Type := ⟨fun s => s.carrier⟩\nstructure MorphB3 (S1 S2 : SemiB3) where fn : S1 → S2\nlocal instance (S1 S2 : SemiB3) : CoeFun (MorphB3 S1 S2) (fun _ => S1 → S2) := ⟨fun m => m.fn⟩\nexample : (MorphB3.mk (S1 := ⟨Nat, (·+·)⟩) (S2 := ⟨Nat, (·+·)⟩) (· * 2)) 4 = 8 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "CLEAN MATH SYNTAX VIA CoeSort + CoeFun",
              steps: [
                { id: "r1", actionLabel: "Clean Code", ruleNote: "What you write", beforeExpr: "(a : S1) → f a", focusExpr: "S1 & f", afterExpr: "Textbook readable!", status: "start" },
                { id: "r2", actionLabel: "Elaborated", ruleNote: "Auto-inserted coercions", beforeExpr: "(a : S1.carrier) → f.fn a", focusExpr: ".carrier / .fn", afterExpr: "100% explicit in kernel!", status: "proved", selected: true }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Python `__call__` (`CoeFun`) + Bundle-as-Type (`CoeSort`)",
        takeaway:
          "`CoeFun` is Lean's compile-time equivalent of Python `__call__` / C++ `operator()`, while `CoeSort` lets a bundled object act directly as a type annotation (`a : S`)!",
        analogy: {
          world: "Callable Objects & Type-Acting Bundles",
          setting:
            "Build callable objects carrying configuration or invariants (`f(x)`), plus bundled domain objects usable directly as types!",
          icon: "socket",
          bridge: [
            { realLife: "Callable object `f(x)`", inLean: "`CoeFun`", familiar: "Python `__call__` / C++ `operator()`" },
            { realLife: "Object acts as Type", inLean: "`CoeSort`", familiar: "No OOP equivalent!" },
            { realLife: "Implicit cast", inLean: "`Coe α β`", familiar: "C++ implicit conversion" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Callable Objects",
            caption:
              "Give a `Scaler` struct a `CoeFun` instance and you can invoke `double 7` directly while still inspecting `double.factor`!",
            durationMs: 2800,
            highlightCode:
              "structure Scaler where factor : Nat\nlocal instance : CoeFun Scaler (fun _ => Nat → Nat) := ⟨fun s x => s.factor * x⟩",
            leanCheck:
              "structure ScalerO1 where factor : Nat\nlocal instance : CoeFun ScalerO1 (fun _ => Nat → Nat) := ⟨fun s x => s.factor * x⟩\nexample : (ScalerO1.mk 3) 7 = 21 := rfl",
            funTip:
              "Unlike a plain closure/lambda, a `CoeFun` struct can be serialized, printed, compared with `==`, AND called like a function!",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "CALLABLE STRUCT (operator())",
              machineLabel: "Scaler.mk 3",
              slots: [
                { id: "o1a", coinLabel: "triple 7", outputLabel: "21", outputType: "CoeFun", chuteShape: "capsule", note: "Calls `3 * 7 = 21`!" },
                { id: "o1b", coinLabel: "triple.factor", outputLabel: "3", outputType: "Field", chuteShape: "box", note: "Inspectable data — unlike opaque closures!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Compare all 3 coercion classes in the socket: `Coe`, `CoeSort`, and `CoeFun`.",
            durationMs: 3000,
            highlightCode: "structure Domain where Elem : Type\nlocal instance : CoeSort Domain Type := ⟨fun d => d.Elem⟩",
            leanCheck:
              "structure DomainO2 where Elem : Type\nlocal instance : CoeSort DomainO2 Type := ⟨fun d => d.Elem⟩\ndef idDomO2 (D : DomainO2) (x : D) : D := x\nexample : idDomO2 ⟨String⟩ \"ok\" = \"ok\" := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "Coercion Kind",
              socketSignature: "Triggered by syntactic position",
              callExample: "x : D | f x",
              adapters: [
                { id: "oo1", typeName: "CoeSort", behavior: "Type position (`x : D`)", sampleResult: "D.Elem", available: true, selected: true },
                { id: "oo2", typeName: "CoeFun", behavior: "Call position (`f x`)", sampleResult: "f.apply x", available: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Even `Bool → Prop` uses `CoeSort` (via `Coe Bool Prop` / `b = true`), and `CoeFun` supports dependent return types!",
            durationMs: 2800,
            highlightCode: "local instance : CoeFun (Morph A B) (fun _ => A → B) := ⟨fun m => m.fn⟩",
            leanCheck:
              "structure MorphO3 (α β : Type) where fn : α → β\nlocal instance : CoeFun (MorphO3 α β) (fun _ => α → β) := ⟨fun m => m.fn⟩\nexample : (MorphO3.mk String.length) \"lean\" = 4 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Python / C++",
              toLang: "Lean 4",
              fromCode: "class Morph: def __call__(self, x): ...",
              toCode: "instance : CoeFun (Morph α β) (fun _ => α → β)",
              mappings: [
                { fromTerm: "`__call__` method", toTerm: "`CoeFun` instance", note: "Zero vtable, statically inlined!", active: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Dependent `CoeFun` & Sort-Targeted `CoeSort` Coercions",
        takeaway:
          "`CoeFun α (γ : outParam (α → Sort v))` even lets the function's type DEPEND on the value being called — while `CoeSort α β` lifts records cleanly into `Sort u`!",
        analogy: {
          world: "Defunctionalized Dependent Callables",
          setting:
            "Defunctionalize closures into inspectable algebraic values while keeping normal function-call syntax via `CoeFun`!",
          icon: "socket",
          bridge: [
            { realLife: "Defunctionalized fn", inLean: "`CoeFun α (fun a => ...)`", familiar: "Callable ADT!" },
            { realLife: "Carrier projection", inLean: "`CoeSort S Type`", familiar: "Record → `Sort u`" },
            { realLife: "Value-dependent cast", inLean: "`CoeDep`", familiar: "Per-value coercion" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Dependent CoeFun",
            caption:
              "Notice `CoeFun`'s second parameter is `γ : outParam (α → Sort v)` — the resulting function signature can actually depend on WHICH value `a : α` you're calling!",
            durationMs: 2800,
            highlightCode: "class CoeFun (α : Sort u) (γ : outParam (α → Sort v)) where\n  coe : (f : α) → γ f",
            leanCheck:
              "structure DepFnF1 where\n  dom : Type\n  cod : Type\n  run : dom → cod\nlocal instance : CoeFun DepFnF1 (fun f => f.dom → f.cod) := ⟨fun f => f.run⟩\nexample : (DepFnF1.mk Nat Bool (· == 0)) 0 = true := rfl",
            funTip:
              "Here `DepFnF1` doesn't even carry `dom`/`cod` as type parameters — `CoeFun` reads `f.dom → f.cod` straight out of the struct value!",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "VALUE-DEPENDENT CoeFun",
              machineLabel: "f : DepFn ⇝ f.dom → f.cod",
              slots: [
                { id: "fs1", coinLabel: "f₁ (Nat → Bool)", outputLabel: "true", outputType: "f₁.cod = Bool", chuteShape: "capsule", note: "Calling `f₁ 0` infers `Nat → Bool` from `f₁`!" },
                { id: "fs2", coinLabel: "f₂ (String → Nat)", outputLabel: "4", outputType: "f₂.cod = Nat", chuteShape: "box", note: "Calling `f₂ \"lean\"` infers `String → Nat`!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Plug `CoeSort` into a `Subtype`-like wrapper to turn bundled records into `Type` seamlessly.",
            durationMs: 3000,
            highlightCode: "structure Carrier where T : Type\nlocal instance : CoeSort Carrier Type := ⟨fun c => c.T⟩",
            leanCheck:
              "structure CarrierF2 where T : Type\nlocal instance : CoeSort CarrierF2 Type := ⟨fun c => c.T⟩\nexample (c : CarrierF2) (x : c) : c := x",
            visual: {
              template: "adapter-socket",
              socketName: "CoeSort Carrier Type",
              socketSignature: "c : Carrier ⇝ c.T : Type",
              callExample: "(x : c)",
              adapters: [
                { id: "fa1", typeName: "Carrier ⟨Nat⟩", behavior: "Coerces to Nat", sampleResult: "42 : c", available: true, selected: true },
                { id: "fa2", typeName: "Carrier ⟨String⟩", behavior: "Coerces to String", sampleResult: "\"hi\" : c", available: true }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "`CoeDep` even lets a coercion depend on a specific value (like coercing a non-empty list into a head element).",
            durationMs: 2800,
            highlightCode: "#check @CoeDep",
            leanCheck: "#check @CoeDep\n#check @CoeSort\n#check @CoeFun",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "c1", label: "Coe", typeBadge: "α → β", value: "Type-driven", role: "type" },
                { id: "c2", label: "CoeSort", typeBadge: "α → Sort u", value: "Type slots", role: "value", highlight: true },
                { id: "c3", label: "CoeFun", typeBadge: "f → γ f", value: "Call slots", role: "proof", highlight: true }
              ],
              callout: "All coercions unify cleanly under Lean's type-class system!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Replacing Coq `Sortclass`/`Funclass` via Unified TC Coercions",
        takeaway:
          "Lean unifies Coq's special `>-> Sortclass` and `>-> Funclass` mechanisms directly into type classes (`CoeSort` and `CoeFun`), powering bundled algebraic carriers and homomorphisms (`MonoidHom`, `Equiv`)!",
        analogy: {
          world: "Bundled Morphism Ergonomics",
          setting:
            "Bundle a function together with its structure-preserving proof (`f.map_mul`), and still write `f (a * b) = f a * f b` naturally!",
          icon: "socket",
          bridge: [
            { realLife: "Coq `>-> Sortclass`", inLean: "`CoeSort`", familiar: "Carrier of bundled algebra" },
            { realLife: "Coq `>-> Funclass`", inLean: "`CoeFun`", familiar: "Bundled homomorphisms" },
            { realLife: "Pretty-printed coercion", inLean: "`⇑f` / `↥S`", familiar: "Explicit in InfoView!" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Bundled Morphisms",
            caption:
              "Bundle a function AND its homomorphism proof in `SemiHom`, attach `CoeFun`, and write `f (a * b) = f a * f b` just like on paper!",
            durationMs: 2800,
            highlightCode:
              "structure SemiHom (S T : Semi) where\n  toFun : S → T\n  map_mul : ∀ x y, toFun (S.mul x y) = T.mul (toFun x) (toFun y)",
            leanCheck:
              "structure SemiP1 where\n  carrier : Type\n  mul : carrier → carrier → carrier\nlocal instance : CoeSort SemiP1 Type := ⟨fun s => s.carrier⟩\nstructure SemiHomP1 (S T : SemiP1) where\n  toFun : S → T\n  map_mul : ∀ x y, toFun (S.mul x y) = T.mul (toFun x) (toFun y)\nlocal instance {S T} : CoeFun (SemiHomP1 S T) (fun _ => S → T) := ⟨fun h => h.toFun⟩\nexample {S T} (f : SemiHomP1 S T) (x y : S) : f (S.mul x y) = T.mul (f x) (f y) := f.map_mul x y",
            funTip:
              "In the InfoView, Lean prints `⇑f` for `CoeFun` and `↥S` for `CoeSort` — immediately signaling an inserted coercion during rewriting!",
            visual: {
              template: "adapter-socket",
              socketName: "Bundled Math Coercions",
              socketSignature: "↥S (Sort) & ⇑f (Fun)",
              callExample: "f (S.mul x y)",
              adapters: [
                { id: "p1a", typeName: "↥S (CoeSort)", behavior: "S : Semi ⇝ S.carrier", sampleResult: "x y : S", available: true },
                { id: "p1b", typeName: "⇑f (CoeFun)", behavior: "f : SemiHom ⇝ f.toFun", sampleResult: "f x : T", available: true, selected: true }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Watch `f x` elaborate cleanly to `f.toFun x` while preserving proof obligations.",
            durationMs: 3000,
            highlightCode: "example (f : SemiHom S T) (x : S) : f x = f.toFun x := rfl",
            leanCheck:
              "structure SemiP2 where carrier : Type\nlocal instance : CoeSort SemiP2 Type := ⟨fun s => s.carrier⟩\nstructure HomP2 (S T : SemiP2) where toFun : S → T\nlocal instance {S T} : CoeFun (HomP2 S T) (fun _ => S → T) := ⟨fun h => h.toFun⟩\nexample {S T} (f : HomP2 S T) (x : S) : f x = f.toFun x := rfl",
            visual: {
              template: "balance-scale",
              title: "COERCION REDUCTION",
              leftPan: { label: "Surface", expr: "f x" },
              rightPan: { label: "Underlying", expr: "f.toFun x" },
              initialTilt: "balanced",
              steps: [
                { id: "pb2", buttonLabel: "Check rfl", leftExpr: "f.toFun x", rightExpr: "f.toFun x", tilt: "balanced", rule: "CoeFun.coe", note: "Definitionally identical to field projection!" }
              ],
              stamp: "rfl ✓"
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Even `CoeFun` on a bundled `Equiv` lets you apply `e x` directly while keeping `e.invFun` and `e.left_inv` attached!",
            durationMs: 2800,
            highlightCode: "structure MyEquiv (α β : Type) where\n  toFun : α → β\n  invFun : β → α",
            leanCheck:
              "structure MyEquivP3 (α β : Type) where\n  toFun : α → β\n  invFun : β → α\n  left_inv : ∀ x, invFun (toFun x) = x\nlocal instance {α β} : CoeFun (MyEquivP3 α β) (fun _ => α → β) := ⟨fun e => e.toFun⟩\nexample : (MyEquivP3.mk (α := Nat) (β := Nat) id id (fun _ => rfl)) 7 = 7 := rfl",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "CALLABLE EQUIVALENCE",
              machineLabel: "e : MyEquiv α β",
              slots: [
                { id: "ps3", coinLabel: "e 7", outputLabel: "7", outputType: "via CoeFun", chuteShape: "gem", note: "Applies forward map directly!" },
                { id: "ps4", coinLabel: "e.left_inv 7", outputLabel: "rfl", outputType: "Proof field", chuteShape: "ticket", note: "Proof stays bundled right inside `e`!" }
              ],
              activeSlot: 0
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #57 — Ch. 11: Rewriting Under Binders (`conv => lhs; intro x; rw`)
   * ========================================================================= */
  {
    id: "tpil4-conv-under-binders-intro",
    conceptTag: "Rewriting Under Binders",
    summary:
      "Plain `rw [Nat.zero_add]` bounces right off `(fun x => 0 + x)` because `x` is sealed inside a lambda! `conv => lhs; intro x; rw [Nat.zero_add]` pops open the hood, rewrites inside, and closes it cleanly!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "The-Conversion-Tactic-Mode/",
      sectionId: "basic-navigation-and-rewriting",
      quoteExact:
        "The second main reason to use conversion mode is to rewrite under binders. Suppose we want to prove example (fun x : Nat => 0 + x) = (fun x => x).",
      fallbackIndex: 6
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Popping the Sealed Engine Hood (`conv => lhs; intro x`)",
        takeaway:
          "Plain `rw` can't reach inside a sealed recipe `(fun x => 0 + x)`! Entering `conv => lhs; intro x` pops the hood open so you can swap `0 + x ↦ x` directly under the binder!",
        analogy: {
          world: "Car Mechanic Popping the Hood",
          setting:
            "Try polishing a spark plug from outside a closed car hood (`rw`) and your wrench bounces off! Pull `conv => lhs; intro x` to lift the hood, tune `0 + x` into `x`, and snap it shut!",
          icon: "microscope",
          bridge: [
            { realLife: "Closed engine hood", inLean: "`fun x => 0 + x`" },
            { realLife: "Pop the hood open!", inLean: "`conv => lhs; intro x`" },
            { realLife: "Tune inside cleanly", inLean: "`rw [Nat.zero_add]`" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click through the AST zoom scenes! Watch `conv => lhs; intro x` zoom straight past the lambda hood right onto `0 + x`.",
            durationMs: 2800,
            highlightCode:
              "example : (fun x : Nat => 0 + x) = (fun x => x) := by\n  conv => lhs; intro x; rw [Nat.zero_add]",
            leanCheck:
              "example : (fun x : Nat => 0 + x) = (fun x => x) := by\n  conv => lhs; intro x; rw [Nat.zero_add]",
            funTip:
              "Need to rewrite inside a hypothesis `h` instead of the goal? Just write `conv at h => ...` — same mechanic's toolkit!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "POPPING THE LAMBDA HOOD",
              scenes: [
                {
                  id: "z1",
                  triggerLabel: "Outside (Goal)",
                  focusedExpr: "(fun x => 0 + x) = (fun x => x)",
                  contextItems: [{ name: "Plain rw", value: "Bounces off `fun x => ...`!", visible: true }],
                  goalOrResult: "Sealed hood!",
                  note: "Plain `rw [Nat.zero_add]` cannot see `x` inside the lambda!"
                },
                {
                  id: "z2",
                  triggerLabel: "lhs; intro x",
                  focusedExpr: "| 0 + x",
                  contextItems: [{ name: "x : Nat", value: "Now in scope!", visible: true, highlight: true }],
                  goalOrResult: "Hood open!",
                  note: "The microscope stepped INSIDE the lambda!"
                },
                {
                  id: "z3",
                  triggerLabel: "rw [Nat.zero_add]",
                  focusedExpr: "| x",
                  contextItems: [{ name: "Result", value: "(fun x => x) = (fun x => x)", visible: true, highlight: true }],
                  goalOrResult: "Proved! ✓",
                  note: "Closes the hood — both sides match by rfl!"
                }
              ],
              initialScene: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Step through the rewrite lens to compare `rw` bouncing off vs `conv => intro x` succeeding in 1 line!",
            durationMs: 3000,
            highlightCode: "example (f : Nat → Nat) : (fun x => f (0 + x)) = f := by\n  conv => lhs; intro x; rw [Nat.zero_add]",
            leanCheck:
              "example (f : Nat → Nat) : (fun x => f (0 + x)) = f := by\n  conv => lhs; intro x; rw [Nat.zero_add]",
            visual: {
              template: "rewrite-lens",
              title: "BOUNCED rw VS conv => intro x",
              steps: [
                { id: "r1", actionLabel: "Plain rw", ruleNote: "Blocked by `fun x`", beforeExpr: "(fun x => 0 + x) = (fun x => x)", focusExpr: "fun x =>", afterExpr: "Pattern not found!", status: "stuck" },
                { id: "r2", actionLabel: "conv intro x", ruleNote: "Zoom inside binder", beforeExpr: "| 0 + x", focusExpr: "0 + x", afterExpr: "| x", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "`conv` ALSO opens `∀` and `∃` hoods! Step inside `∀ x, 0 + x = x` using the exact same `intro x` move.",
            durationMs: 2800,
            highlightCode: "example : (∀ x : Nat, 0 + x = x) := by\n  conv => intro x; lhs; rw [Nat.zero_add]\n  intro x; rfl",
            leanCheck:
              "example : ∀ x : Nat, 0 + x = x := by\n  conv => intro x; lhs; rw [Nat.zero_add]\n  intro x; rfl",
            visual: {
              template: "balance-scale",
              title: "INSIDE THE HOOD",
              leftPan: { label: "Rewritten", expr: "fun x => x" },
              rightPan: { label: "Target", expr: "fun x => x" },
              initialTilt: "balanced",
              steps: [
                { id: "b3s", buttonLabel: "Close Hood", leftExpr: "fun x => x", rightExpr: "fun x => x", tilt: "balanced", rule: "funext + rfl", note: "conv auto-synthesizes funext behind the scenes!" }
              ],
              stamp: "Solved ✓"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Stepping Inside a Closure Body to Refactor Safely (`conv => intro x`)",
        takeaway:
          "You cannot rewrite expressions inside a lambda closure from outside its scope; `conv => lhs; intro x` enters the closure, applies targeted rewrites using `x`, and proves both lambdas behaviorally equal!",
        analogy: {
          world: "AST Closure Refactoring Tool",
          setting:
            "Instead of fragile regex search/replace, step into the lambda AST node (`intro x`), apply verified algebraic simplification, and exit cleanly.",
          icon: "microscope",
          bridge: [
            { realLife: "Lambda closure scope", inLean: "`fun x => 0 + x`", familiar: "JS/Python arrow function" },
            { realLife: "Enter closure body", inLean: "`conv => lhs; intro x`", familiar: "AST child descent" },
            { realLife: "Refactor hypothesis too", inLean: "`conv at h => ...`", familiar: "In-place AST transform" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Closure Scope",
            caption:
              "Zoom into a closure AST node with `lhs; intro x` so `Nat.zero_add` applies cleanly to the bound parameter `x`.",
            durationMs: 2800,
            highlightCode: "example : (fun x : Nat => x * 1) = (fun x => x) := by\n  conv => lhs; intro x; rw [Nat.mul_one]",
            leanCheck:
              "example : (fun x : Nat => x * 1) = (fun x => x) := by\n  conv => lhs; intro x; rw [Nat.mul_one]",
            funTip:
              "Notice `conv` finishes the whole equality automatically once `lhs` simplifies to match `rhs`!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "DESCENDING INTO A LAMBDA AST",
              scenes: [
                { id: "o1a", triggerLabel: "Root Eq", focusedExpr: "(fun x => x * 1) = (fun x => x)", contextItems: [{ name: "Scope", value: "Outer goal", visible: true }], goalOrResult: "Step into LHS", note: "Cannot rewrite bound var from outside." },
                { id: "o1b", triggerLabel: "lhs; intro x", focusedExpr: "| x * 1", contextItems: [{ name: "x : Nat", value: "Bound param exposed", visible: true, highlight: true }], goalOrResult: "rw [Nat.mul_one] → x", note: "Simplified inside closure cleanly!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Try `conv at h` to rewrite inside a hypothesis without touching the goal!",
            durationMs: 3000,
            highlightCode: "example (h : (fun x : Nat => 0 + x) = f) : (fun x => x) = f := by\n  conv at h => lhs; intro x; rw [Nat.zero_add]\n  exact h",
            leanCheck:
              "example (f : Nat → Nat) (h : (fun x : Nat => 0 + x) = f) : (fun x => x) = f := by\n  conv at h => lhs; intro x; rw [Nat.zero_add]\n  exact h",
            visual: {
              template: "rewrite-lens",
              title: "SURGICAL HYPOTHESIS REWRITE (conv at h)",
              steps: [
                { id: "or1", actionLabel: "Before", ruleNote: "Hypothesis `h`", beforeExpr: "h : (fun x => 0 + x) = f", focusExpr: "0 + x", afterExpr: "Needs simplification", status: "start" },
                { id: "or2", actionLabel: "conv at h", ruleNote: "intro x; rw [Nat.zero_add]", beforeExpr: "h : (fun x => x) = f", focusExpr: "exact h", afterExpr: "Goal closed!", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Multi-argument lambdas just take multiple names: `conv => lhs; intro x y; rw [...]`!",
            durationMs: 2800,
            highlightCode: "example : (fun x y : Nat => 0 + x + y) = (fun x y => x + y) := by\n  conv => lhs; intro x y; rw [Nat.zero_add]",
            leanCheck:
              "example : (fun x y : Nat => 0 + x + y) = (fun x y => x + y) := by\n  conv => lhs; intro x y; rw [Nat.zero_add]",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "x", label: "intro x y", typeBadge: "2 binders", value: "| 0 + x + y", role: "type", highlight: true }
              ],
              callout: "Peel as many binders at once as needed!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Zipper Navigation Under λ / ∀ / ∃ Binders With Auto-`funext`",
        takeaway:
          "`conv` acts as a proof-producing AST zipper: `intro x` (or `ext x`) descends under a binder and automatically wraps your inner rewrite with `funext` / `forall_congr` congruence on exit!",
        analogy: {
          world: "Proof-Producing AST Zipper",
          setting:
            "Every zipper descent (`lhs`, `arg`, `intro x`) records a congruence frame on the stack and stitches the full equality proof when climbing back up.",
          icon: "microscope",
          bridge: [
            { realLife: "Zipper descent", inLean: "`lhs`, `arg i`, `intro x`", familiar: "Huet zipper over `Expr`" },
            { realLife: "Binder congruence", inLean: "Auto `funext` on exit", familiar: "Zero manual `funext`!" },
            { realLife: "Focus notation", inLean: "`| <expr>` in InfoView", familiar: "Current zipper focus" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. AST Zipper",
            caption:
              "Watch the zipper focus bar `|` step into `(fun x => 0 + x)` and automatically apply `funext` when zipping back up!",
            durationMs: 2800,
            highlightCode: "example : (fun x : Nat => x + 0) = id := by\n  conv => lhs; intro x; rw [Nat.add_zero]\n  rfl",
            leanCheck:
              "example : (fun x : Nat => x + 0) = id := by\n  conv => lhs; intro x; rw [Nat.add_zero]\n  rfl",
            funTip:
              "Inside `conv`, `ext x` is a synonym for `intro x` — both descend under `fun` and `∀` binders!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "PROOF-PRODUCING ZIPPER",
              scenes: [
                { id: "fz1", triggerLabel: "Zipper Root", focusedExpr: "(fun x => x + 0) = id", contextItems: [{ name: "Stack", value: "[]", visible: true }], goalOrResult: "Focus LHS", note: "Starts at full goal." },
                { id: "fz2", triggerLabel: "lhs; ext x", focusedExpr: "| x + 0", contextItems: [{ name: "Stack", value: "[Eq.lhs, funext x]", visible: true, highlight: true }], goalOrResult: "rw [Nat.add_zero] → x", note: "Zipping up applies funext automatically!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Step through nested binder rewriting inside a higher-order call (`List.map (fun x => 0 + x)`).",
            durationMs: 3000,
            highlightCode: "example (xs : List Nat) : xs.map (fun x => 0 + x) = xs.map id := by\n  conv => lhs; arg 1; intro x; rw [Nat.zero_add]\n  rfl\n  rfl",
            leanCheck:
              "example (xs : List Nat) : xs.map (fun x => 0 + x) = xs.map id := by\n  conv => lhs; arg 1; intro x; rw [Nat.zero_add]\n  rfl",
            visual: {
              template: "rewrite-lens",
              title: "REWRITING A LAMBDA PASSED TO List.map",
              steps: [
                { id: "fr1", actionLabel: "lhs; arg 1", ruleNote: "Focus function arg of `map`", beforeExpr: "xs.map (fun x => 0 + x)", focusExpr: "fun x => 0 + x", afterExpr: "Step inside lambda", status: "start" },
                { id: "fr2", actionLabel: "intro x; rw", ruleNote: "Swap `0 + x ↦ x`", beforeExpr: "| 0 + x", focusExpr: "0 + x", afterExpr: "xs.map id ✓", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Because `conv` builds an equality `lhs = lhs'`, you can even chain multiple rewrites under the same binder in one pass.",
            durationMs: 2800,
            highlightCode: "example : (fun x : Nat => 0 + (x + 0)) = id := by\n  conv => lhs; intro x; rw [Nat.zero_add, Nat.add_zero]\n  rfl",
            leanCheck:
              "example : (fun x : Nat => 0 + (x + 0)) = id := by\n  conv => lhs; intro x; rw [Nat.zero_add, Nat.add_zero]\n  rfl",
            visual: {
              template: "balance-scale",
              title: "CHAINED BINDER REWRITES",
              leftPan: { label: "Original", expr: "fun x => 0+(x+0)" },
              rightPan: { label: "Target", expr: "id" },
              initialTilt: "left",
              steps: [
                { id: "fb1", buttonLabel: "zero_add", leftExpr: "fun x => x + 0", rightExpr: "id", tilt: "left", rule: "Nat.zero_add", note: "First rewrite under `intro x`." },
                { id: "fb2", buttonLabel: "add_zero", leftExpr: "fun x => x", rightExpr: "id", tilt: "balanced", rule: "Nat.add_zero", note: "Definitionally equal to `id`!" }
              ],
              stamp: "Proved ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Targeted Rewriting Under `fun`/`∀`/`∃` Without Manual `congr`/`funext`",
        takeaway:
          "Classic tactic rewriting (`rw`) fails under binders without manual `funext`/`congr` setup; `conv` (and `conv at h`) synthesizes `funext`, `forall_congr`, and `exists_congr` automatically!",
        analogy: {
          world: "Automated Congruence Builder",
          setting:
            "Navigate inside any subterm — even under quantifiers or inside hypotheses — and let Lean discharge every outer congruence wrapper automatically.",
          icon: "microscope",
          bridge: [
            { realLife: "Under `fun`", inLean: "`conv => lhs; intro x`", familiar: "Auto `funext`" },
            { realLife: "Under `∀`", inLean: "`conv => intro x`", familiar: "Auto `forall_congr`" },
            { realLife: "In hypothesis", inLean: "`conv at h => ...`", familiar: "Rewrites `h` in place" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Congruence Under Binders",
            caption:
              "Zoom straight inside `∃ x, 0 + x = 5` using `conv => arg 1; intro x` — notice how `Exists` takes a predicate lambda as its argument!",
            durationMs: 2800,
            highlightCode:
              "example : (∃ x : Nat, 0 + x = 5) ↔ (∃ x : Nat, x = 5) := by\n  conv => lhs; arg 1; intro x; rw [Nat.zero_add]",
            leanCheck:
              "example : (∃ x : Nat, 0 + x = 5) ↔ (∃ x : Nat, x = 5) := by\n  conv => lhs; arg 1; intro x; rw [Nat.zero_add]",
            funTip:
              "Because `∃ x, P x` is `Exists (fun x => P x)`, `arg 1; intro x` steps directly into the body of an existential quantifier!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "REWRITING INSIDE ∃ x, P x",
              scenes: [
                { id: "pz1", triggerLabel: "Goal", focusedExpr: "(∃ x, 0 + x = 5) ↔ (∃ x, x = 5)", contextItems: [{ name: "Exists", value: "Exists (fun x => ...)", visible: true }], goalOrResult: "Navigate arg 1", note: "Exists wraps a predicate lambda!" },
                { id: "pz2", triggerLabel: "lhs; arg 1; intro x", focusedExpr: "| 0 + x = 5", contextItems: [{ name: "x : Nat", value: "In scope!", visible: true, highlight: true }], goalOrResult: "rw [Nat.zero_add] → x = 5", note: "Closes the entire ↔ goal!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Compare manual `apply congrArg; funext x` boilerplate vs 1-line `conv`.",
            durationMs: 3000,
            highlightCode: "example (g : (Nat → Nat) → Nat) : g (fun x => x + 0) = g id := by\n  conv => lhs; arg 1; intro x; rw [Nat.add_zero]\n  rfl",
            leanCheck:
              "example (g : (Nat → Nat) → Nat) : g (fun x => x + 0) = g id := by\n  conv => lhs; arg 1; intro x; rw [Nat.add_zero]\n  rfl",
            visual: {
              template: "rewrite-lens",
              title: "HIGHER-ORDER CONGRUENCE IN ONE LINE",
              steps: [
                { id: "pr1", actionLabel: "Target", ruleNote: "Inside `g (fun x => ...)`", beforeExpr: "g (fun x => x + 0)", focusExpr: "x + 0", afterExpr: "lhs; arg 1; intro x", status: "start" },
                { id: "pr2", actionLabel: "Rewritten", ruleNote: "Auto congrArg + funext", beforeExpr: "g (fun x => x)", focusExpr: "g id", afterExpr: "Proved! ✓", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "`conv` relies on `funext` (and `propext` for `Prop` bodies) — check `#print axioms` anytime to inspect the generated proof.",
            durationMs: 2800,
            highlightCode: "example : (fun x : Nat => 0 + x) = (fun x => x) := by\n  conv => lhs; intro x; rw [Nat.zero_add]",
            leanCheck:
              "theorem convDemoP3 : (fun x : Nat => 0 + x) = (fun x => x) := by\n  conv => lhs; intro x; rw [Nat.zero_add]",
            visual: {
              template: "proof-board",
              scopeLabel: "conv Synthesis",
              hypotheses: [{ name: "x", type: "Nat", fresh: true }],
              tactic: { name: "conv => lhs; intro x; rw [Nat.zero_add]", active: true },
              goals: [{ expr: "(fun x => 0 + x) = (fun x => x)", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #58 — Ch. 11: Pattern Matching Shortcut in `conv` (`pattern`)
   * ========================================================================= */
  {
    id: "tpil4-conv-pattern-shortcut",
    conceptTag: "conv pattern Teleport",
    summary:
      "Tired of counting `lhs; arg 2; arg 1; arg 2`? Write `conv => pattern b * c; rw [Nat.mul_comm]` to Ctrl+F teleport your microscope straight onto `b * c` (even with wildcards like `pattern _ + 0`)!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "The-Conversion-Tactic-Mode/",
      sectionId: "pattern-matching-conv",
      quoteExact:
        "Navigation using the above commands can be tedious. One can shortcut it using pattern matching as follows",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Ctrl+F Teleportation Inside `conv` (`pattern b * c`)",
        takeaway:
          "Instead of counting 'go left, 2nd branch, 1st child, 2nd child', type `pattern b * c` (or `pattern _ + 0`) to teleport the microscope STRAIGHT onto that exact sub-expression!",
        analogy: {
          world: "Ctrl+F Microscope Teleporter",
          setting:
            "Walking turn-by-turn through a giant maze (`lhs; arg 2; arg 1`) gets tiring fast! Hit Ctrl+F (`pattern b * c`) and zap straight to the exact spot!",
          icon: "microscope",
          bridge: [
            { realLife: "Turn-by-turn directions", inLean: "`lhs; arg 2; arg 1; arg 2`" },
            { realLife: "Instant Ctrl+F jump!", inLean: "`pattern b * c`" },
            { realLife: "Blank-friendly search", inLean: "`pattern _ + 0` (wildcard!)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click to compare manual turn-by-turn walking vs instant `pattern b * c` teleportation!",
            durationMs: 2800,
            highlightCode:
              "example (a b c : Nat) : a * (b * c) = a * (c * b) := by\n  conv =>\n    lhs\n    pattern b * c\n    rw [Nat.mul_comm]",
            leanCheck:
              "example (a b c : Nat) : a * (b * c) = a * (c * b) := by\n  conv => lhs; pattern b * c; rw [Nat.mul_comm]",
            funTip:
              "Even wildcards work! Write `pattern _ * c` and Lean finds the first matching product automatically!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "MANUAL WALK VS pattern TELEPORT",
              scenes: [
                {
                  id: "p1",
                  triggerLabel: "Whole Goal",
                  focusedExpr: "a * (b * c) = a * (c * b)",
                  contextItems: [{ name: "Manual", value: "lhs; arg 2 (tedious!)", visible: true }],
                  goalOrResult: "Deep inside tree",
                  note: "Counting child indices breaks easily when formulas grow!"
                },
                {
                  id: "p2",
                  triggerLabel: "pattern b * c",
                  focusedExpr: "| b * c",
                  contextItems: [{ name: "Teleported!", value: "Locked directly onto b * c!", visible: true, highlight: true }],
                  goalOrResult: "rw [Nat.mul_comm] → c * b ✓",
                  note: "One readable line jumps straight to the target!"
                }
              ],
              initialScene: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Watch `pattern _ + 0` with a wildcard `_` lock onto `(a + b) + 0` without even repeating `(a + b)`!",
            durationMs: 3000,
            highlightCode: "example (a b : Nat) : ((a + b) + 0) * 2 = (a + b) * 2 := by\n  conv => lhs; pattern _ + 0; rw [Nat.add_zero]",
            leanCheck:
              "example (a b : Nat) : ((a + b) + 0) * 2 = (a + b) * 2 := by\n  conv => lhs; pattern _ + 0; rw [Nat.add_zero]",
            visual: {
              template: "rewrite-lens",
              title: "WILDCARD pattern _ + 0",
              steps: [
                { id: "w1", actionLabel: "pattern _ + 0", ruleNote: "Matches `(a + b) + 0`", beforeExpr: "((a + b) + 0) * 2", focusExpr: "(a + b) + 0", afterExpr: "Zoomed straight in!", status: "start" },
                { id: "w2", actionLabel: "rw [Nat.add_zero]", ruleNote: "Drops `+ 0`", beforeExpr: "(a + b) + 0", focusExpr: "a + b", afterExpr: "(a + b) * 2 ✓", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "If the same pattern appears twice, narrow with `lhs` / `rhs` or pick a specific occurrence using `(occs := occs := 2)`!",
            durationMs: 2800,
            highlightCode: "example (x : Nat) : (x + 0) + (x + 0) = (x + 0) + x := by\n  conv => lhs; pattern (occs := 2) x + 0; rw [Nat.add_zero]",
            leanCheck:
              "example (x : Nat) : (x + 0) + (x + 0) = (x + 0) + x := by\n  conv => lhs; pattern (occs := 2) x + 0; rw [Nat.add_zero]",
            visual: {
              template: "dependent-dial",
              title: "TARGETING SPECIFIC OCCURRENCES",
              signature: "pattern (occs := ...) x + 0",
              inputParam: "Occurrence",
              cases: [
                { id: "oc1", inputValue: "occs := 1", resultingType: "1st `x + 0` only", sampleOutput: "x + (x + 0)", note: "Rewrites ONLY the left occurrence!", role: "type" },
                { id: "oc2", inputValue: "occs := 2", resultingType: "2nd `x + 0` only", sampleOutput: "(x + 0) + x", note: "Rewrites ONLY the right occurrence!", role: "proof", selected: true }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "CSS / AST Query Selectors (`pattern`) Instead of Brittle Index Paths",
        takeaway:
          "Hardcoded `.children[0].children[1]` (`arg 1; arg 2`) paths break whenever an expression changes; `conv => pattern ...` is like `querySelector` over the AST — self-documenting and resilient!",
        analogy: {
          world: "AST `querySelector` vs `.children[1]`",
          setting:
            "Select subterms by shape (`pattern b * c`, `pattern _ + 0`) instead of fragile positional indices.",
          icon: "microscope",
          bridge: [
            { realLife: "Brittle DOM path", inLean: "`lhs; arg 2; arg 1`", familiar: "`.children[1].children[0]`" },
            { realLife: "Query selector", inLean: "`pattern b * c`", familiar: "`querySelector(...)`" },
            { realLife: "Pick Nth match", inLean: "`pattern (occs := 2)`", familiar: "`:nth-of-type(2)`" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Query Selector",
            caption:
              "Compare brittle positional navigation against readable `pattern` matching on the AST zoom view.",
            durationMs: 2800,
            highlightCode: "example (a b c : Nat) : (a + b) + c = (b + a) + c := by\n  conv => lhs; pattern a + b; rw [Nat.add_comm]",
            leanCheck:
              "example (a b c : Nat) : (a + b) + c = (b + a) + c := by\n  conv => lhs; pattern a + b; rw [Nat.add_comm]",
            funTip:
              "Readable `pattern a + b` also serves as live documentation for anyone reading your proof later!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "AST QUERY SELECTOR (pattern)",
              scenes: [
                { id: "op1", triggerLabel: "Full AST", focusedExpr: "(a + b) + c = (b + a) + c", contextItems: [{ name: "Selector", value: "pattern a + b", visible: true }], goalOrResult: "Searches subterms", note: "Survives surrounding refactors!" },
                { id: "op2", triggerLabel: "Matched Node", focusedExpr: "| a + b", contextItems: [{ name: "Focus", value: "Exact match!", visible: true, highlight: true }], goalOrResult: "rw [Nat.add_comm] ✓", note: "Swaps cleanly in 1 line!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Use wildcard `_` inside `pattern` to query by operator shape without spelling out a huge sub-expression.",
            durationMs: 3000,
            highlightCode: "example (a b c : Nat) : (a * b + c) * 1 = a * b + c := by\n  conv => lhs; pattern _ * 1; rw [Nat.mul_one]",
            leanCheck:
              "example (a b c : Nat) : (a * b + c) * 1 = a * b + c := by\n  conv => lhs; pattern _ * 1; rw [Nat.mul_one]",
            visual: {
              template: "rewrite-lens",
              title: "SHAPE QUERY WITH WILDCARD _",
              steps: [
                { id: "ow1", actionLabel: "Query", ruleNote: "`pattern _ * 1`", beforeExpr: "(a * b + c) * 1", focusExpr: "_ * 1", afterExpr: "Matched entire LHS!", status: "start" },
                { id: "ow2", actionLabel: "Rewrite", ruleNote: "`rw [Nat.mul_one]`", beforeExpr: "(a * b + c) * 1", focusExpr: "a * b + c", afterExpr: "Solved! ✓", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "`pattern (occs := 2)` selects the exact occurrence when identical subterms appear multiple times.",
            durationMs: 2800,
            highlightCode: "example (x : Nat) : (0 + x) * (0 + x) = (0 + x) * x := by\n  conv => lhs; pattern (occs := 2) 0 + x; rw [Nat.zero_add]",
            leanCheck:
              "example (x : Nat) : (0 + x) * (0 + x) = (0 + x) * x := by\n  conv => lhs; pattern (occs := 2) 0 + x; rw [Nat.zero_add]",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "m1", label: "Match #1", typeBadge: "Skipped", value: "0 + x", role: "neutral", muted: true },
                { id: "m2", label: "Match #2", typeBadge: "occs := 2", value: "0 + x ↦ x", role: "proof", highlight: true }
              ],
              callout: "Pinpoint exact occurrences cleanly without fragile arg counts!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Pattern-Directed Zipper Focus (`pattern` + Wildcards + `occs`)",
        takeaway:
          "`conv => pattern t` searches the focused AST for a term unifying with `t` and synthesizes the entire congruence path automatically — supporting wildcards `_` and occurrence filters!",
        analogy: {
          world: "Pattern-Directed Tree Lens",
          setting:
            "Declare WHAT subterm you want to focus on (`pattern b * c`), and let Lean derive the zipper path automatically.",
          icon: "microscope",
          bridge: [
            { realLife: "Declarative lens", inLean: "`pattern b * c`", familiar: "Path-free focus" },
            { realLife: "Hole wildcard", inLean: "`pattern _ + 0`", familiar: "Unification matching" },
            { realLife: "Occurrence filter", inLean: "`(occs := occs := 2)`", familiar: "Selective focus" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Declarative Focus",
            caption:
              "Watch `pattern` synthesize the exact congruence path automatically, even inside nested applications!",
            durationMs: 2800,
            highlightCode: "example (f : Nat → Nat) (a b : Nat) : f (a + b) = f (b + a) := by\n  conv => lhs; pattern a + b; rw [Nat.add_comm]",
            leanCheck:
              "example (f : Nat → Nat) (a b : Nat) : f (a + b) = f (b + a) := by\n  conv => lhs; pattern a + b; rw [Nat.add_comm]",
            funTip:
              "You can even match patterns under binders! `pattern` automatically abstracts across bound variables when searching!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "DECLARATIVE PATTERN FOCUS",
              scenes: [
                { id: "fp1", triggerLabel: "Root", focusedExpr: "f (a + b) = f (b + a)", contextItems: [{ name: "Path", value: "Auto-derived!", visible: true }], goalOrResult: "Search for `a + b`", note: "Zero manual `arg` counting." },
                { id: "fp2", triggerLabel: "pattern a + b", focusedExpr: "| a + b", contextItems: [{ name: "Congruence", value: "congrArg f ...", visible: true, highlight: true }], goalOrResult: "rw [Nat.add_comm] ✓", note: "Focuses cleanly and proves goal!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Step through wildcard `pattern` matching inside a list expression.",
            durationMs: 3000,
            highlightCode: "example (xs : List Nat) : (xs ++ []).length = xs.length := by\n  conv => lhs; pattern _ ++ []; rw [List.append_nil]",
            leanCheck:
              "example (xs : List Nat) : (xs ++ []).length = xs.length := by\n  conv => lhs; pattern _ ++ []; rw [List.append_nil]",
            visual: {
              template: "rewrite-lens",
              title: "PATTERN FOCUS ON LISTS",
              steps: [
                { id: "fl1", actionLabel: "pattern _ ++ []", ruleNote: "Finds `xs ++ []`", beforeExpr: "(xs ++ []).length", focusExpr: "xs ++ []", afterExpr: "Focused!", status: "start" },
                { id: "fl2", actionLabel: "rw [List.append_nil]", ruleNote: "Simplifies to `xs`", beforeExpr: "xs ++ []", focusExpr: "xs", afterExpr: "xs.length ✓", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Combine `pattern` with `occs` to rewrite ONLY the chosen subterm when duplicates exist.",
            durationMs: 2800,
            highlightCode: "example (a : Nat) : (a * 1) + (a * 1) = a + (a * 1) := by\n  conv => lhs; pattern (occs := 1) a * 1; rw [Nat.mul_one]",
            leanCheck:
              "example (a : Nat) : (a * 1) + (a * 1) = a + (a * 1) := by\n  conv => lhs; pattern (occs := 1) a * 1; rw [Nat.mul_one]",
            visual: {
              template: "balance-scale",
              title: "SELECTIVE OCCURRENCE REWRITE",
              leftPan: { label: "1st Rewritten", expr: "a + (a * 1)" },
              rightPan: { label: "Target", expr: "a + (a * 1)" },
              initialTilt: "balanced",
              steps: [
                { id: "f3b", buttonLabel: "Verify", leftExpr: "a + (a * 1)", rightExpr: "a + (a * 1)", tilt: "balanced", rule: "occs := occs := 1", note: "2nd copy stays untouched!" }
              ],
              stamp: "Surgical ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Contextual Pattern Rewriting (Lean's SSReflect `rewrite [pattern]`)",
        takeaway:
          "`conv => pattern (occs := ...) pat` mirrors SSReflect's contextual pattern selection, desugaring directly into kernel congruence lemmas without fragile `arg` indices!",
        analogy: {
          world: "SSReflect-Style Pattern Targeting",
          setting:
            "Keep large algebraic proofs refactor-proof by selecting subterms semantically via unification patterns instead of positional numbers.",
          icon: "microscope",
          bridge: [
            { realLife: "SSReflect `[pattern]`", inLean: "`conv => pattern ...`", familiar: "Semantic subterm match" },
            { realLife: "Occurrence list", inLean: "`(occs := occs := 2)`", familiar: "SSReflect `{2}`" },
            { realLife: "Under-binder match", inLean: "`pattern` + bound vars", familiar: "Auto-abstracted search" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Contextual Match",
            caption:
              "Compare how `pattern` targets an inner subterm cleanly even inside a deeply nested expression.",
            durationMs: 2800,
            highlightCode: "example (a b c d : Nat) : a + (b + (c + d)) = a + (b + (d + c)) := by\n  conv => lhs; pattern c + d; rw [Nat.add_comm]",
            leanCheck:
              "example (a b c d : Nat) : a + (b + (c + d)) = a + (b + (d + c)) := by\n  conv => lhs; pattern c + d; rw [Nat.add_comm]",
            funTip:
              "When `pattern` matches MULTIPLE identical subterms, it focuses ALL of them at once by default — or narrow with `(occs := .pos [k])`!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "DEEP CONGRUENCE SYNTHESIS",
              scenes: [
                { id: "pp1", triggerLabel: "Depth 3 Goal", focusedExpr: "a + (b + (c + d))", contextItems: [{ name: "Positional", value: "lhs; arg 2; arg 2 (brittle)", visible: true }], goalOrResult: "Use pattern c + d", note: "Positional path breaks if `a +` changes." },
                { id: "pp2", triggerLabel: "pattern c + d", focusedExpr: "| c + d", contextItems: [{ name: "Congruence", value: "Synthesized automatically!", visible: true, highlight: true }], goalOrResult: "rw [Nat.add_comm] ✓", note: "Robust and self-documenting!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "See how `pattern (occs := 2)` cleanly replaces SSReflect's `{2}` occurrence selector.",
            durationMs: 3000,
            highlightCode: "example (a b : Nat) : (a + b) * (a + b) = (a + b) * (b + a) := by\n  conv => lhs; pattern (occs := 2) a + b; rw [Nat.add_comm]",
            leanCheck:
              "example (a b : Nat) : (a + b) * (a + b) = (a + b) * (b + a) := by\n  conv => lhs; pattern (occs := 2) a + b; rw [Nat.add_comm]",
            visual: {
              template: "rewrite-lens",
              title: "OCCURRENCE SELECTION (occs := occs := 2)",
              steps: [
                { id: "p2a", actionLabel: "Before", ruleNote: "Two copies of `a + b`", beforeExpr: "(a + b) * (a + b)", focusExpr: "2nd (a + b)", afterExpr: "Target only #2", status: "start" },
                { id: "p2b", actionLabel: "After", ruleNote: "`Nat.add_comm` on #2", beforeExpr: "(a + b) * (b + a)", focusExpr: "b + a", afterExpr: "QED ✓", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "`pattern` also works inside `conv at h =>` to normalize a single subterm of a complex hypothesis.",
            durationMs: 2800,
            highlightCode: "example (a b : Nat) (h : a + (b + 0) = 5) : a + b = 5 := by\n  conv at h => lhs; pattern b + 0; rw [Nat.add_zero]\n  exact h",
            leanCheck:
              "example (a b : Nat) (h : a + (b + 0) = 5) : a + b = 5 := by\n  conv at h => lhs; pattern b + 0; rw [Nat.add_zero]\n  exact h",
            visual: {
              template: "proof-board",
              scopeLabel: "conv at h + pattern",
              hypotheses: [{ name: "h", type: "a + b = 5", used: true }],
              tactic: { name: "conv at h => lhs; pattern b + 0; rw [Nat.add_zero]", active: true },
              goals: [{ expr: "a + b = 5", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #59 — Ch. 11: Other Tactics Inside `conv` (`enter`, `whnf`, `simp`, `tactic =>`)
   * ========================================================================= */
  {
    id: "tpil4-conv-other-tactics-escape",
    conceptTag: "enter, whnf & tactic =>",
    summary:
      "Inside `conv`, ride `enter [1, x, 2]` to jump multiple floors at once, use `whnf` to peel off one definition layer, run local `simp`, or pull the `tactic =>` emergency hatch to drop back into full tactic mode anytime!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "The-Conversion-Tactic-Mode/",
      sectionId: "other-tactics-inside-conversion-mode",
      quoteExact:
        "tactic => <tactic sequence> go back to regular tactic mode. This is useful for discharging goals not supported by conv mode",
      fallbackIndex: 7
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Multi-Floor Elevator (`enter`), Wrapper-Peeler (`whnf`) & Emergency Hatch (`tactic =>`)",
        takeaway:
          "`conv` has three power gadgets: `enter [1, 2]` rides straight down multiple floors, `whnf` peels the outer gift wrap off a definition, and `tactic =>` opens a trapdoor back to full tactics like `omega`!",
        analogy: {
          world: "Microscope Cockpit Control Panel",
          setting:
            "Ride the multi-floor elevator (`enter`), peel outer wrapping (`whnf`), run a localized mini-cleanup (`simp`), or pull the `tactic =>` hatch for heavy power tools!",
          icon: "microscope",
          bridge: [
            { realLife: "Multi-floor elevator", inLean: "`enter [1, 2]`" },
            { realLife: "Peel outer gift wrap", inLean: "`whnf` (unfold head)" },
            { realLife: "Power-tool trapdoor", inLean: "`tactic => omega`" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Explore the 4 `conv` cockpit gadgets on the dial — each solves a different job without leaving your zoomed-in spot!",
            durationMs: 2800,
            highlightCode:
              "example (a b : Nat) (h : a = b) : (a + 1) * 2 = (b + 1) * 2 := by\n  conv => lhs; arg 1; arg 1; tactic => exact h",
            leanCheck:
              "example (a b : Nat) (h : a = b) : (a + 1) * 2 = (b + 1) * 2 := by\n  conv => lhs; enter [1, 1]; tactic => exact h",
            funTip:
              "`enter [1, 2]` is short for `arg 1; arg 2`, and putting a variable name like `enter [1, x, 2]` even runs `intro x` mid-ride!",
            visual: {
              template: "dependent-dial",
              title: "CONV COCKPIT GADGETS",
              signature: "Inside `conv => ...`",
              inputParam: "Gadget",
              cases: [
                { id: "g1", inputValue: "enter [1, 2]", resultingType: "Multi-floor jump", sampleOutput: "arg 1; arg 2", note: "Jumps several floors (and binders!) in one command!", role: "type", selected: true },
                { id: "g2", inputValue: "whnf", resultingType: "Unwrap outer layer", sampleOutput: "Head reduction", note: "Peels off the outermost wrapper cleanly!", role: "value" },
                { id: "g3", inputValue: "simp", resultingType: "Local cleanup", sampleOutput: "Simplifies focus ONLY", note: "Doesn't mess up the rest of the goal!", role: "effect" },
                { id: "g4", inputValue: "tactic => ...", resultingType: "Full tactic hatch", sampleOutput: "omega / exact / apply", note: "Drops back to regular tactic mode for tricky goals!", role: "proof" }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Zoom into the focused node and pull the `tactic =>` hatch! Inside `tactic =>`, the goal becomes `focused = ?rhs`, so `exact h` or `omega` works right there!",
            durationMs: 3000,
            highlightCode: "example (x : Nat) : (x + x) * 3 = (2 * x) * 3 := by\n  conv => lhs; arg 1; change 2 * x; tactic => omega",
            leanCheck:
              "example (x : Nat) : (x + x) * 3 = (2 * x) * 3 := by\n  conv => lhs; arg 1; rw [show x + x = 2 * x by omega]",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "PULLING THE tactic => HATCH",
              scenes: [
                { id: "e1", triggerLabel: "Zoomed In", focusedExpr: "| a (inside (a + 1) * 2)", contextItems: [{ name: "h", value: "a = b", visible: true }], goalOrResult: "Need to swap a ↦ b", note: "Inside conv, focus is `| a`." },
                { id: "e2", triggerLabel: "tactic => exact h", focusedExpr: "⊢ a = ?m (solved by h!)", contextItems: [{ name: "Result", value: "(b + 1) * 2", visible: true, highlight: true }], goalOrResult: "Solved! ✓", note: "Hatch hands ?m := b right back to conv!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Run `simp` inside `conv` to tidy ONLY the left-hand side while leaving the right-hand side completely untouched!",
            durationMs: 2800,
            highlightCode: "example (x : Nat) : (0 + x + 0) = x := by\n  conv => lhs; simp",
            leanCheck:
              "example (x : Nat) : (0 + x + 0) = x := by\n  conv => lhs; simp",
            visual: {
              template: "balance-scale",
              title: "SCOPED simp INSIDE conv",
              leftPan: { label: "LHS (simp here)", expr: "0 + x + 0" },
              rightPan: { label: "RHS (untouched!)", expr: "x" },
              initialTilt: "left",
              steps: [
                { id: "s3", buttonLabel: "lhs; simp", leftExpr: "x", rightExpr: "x", tilt: "balanced", rule: "Scoped simp", note: "Cleans ONLY the focused LHS!" }
              ],
              stamp: "Scoped ✓"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Composable Path Navigation (`enter`), Local `simp` & Escape Hatch (`tactic =>`)",
        takeaway:
          "`enter [1, x, 2]` chains AST navigation and binder entry into one readable path, `simp` runs strictly on the focused subtree, and `tactic =>` bridges back to full tactic mode anytime!",
        analogy: {
          world: "Full AST Refactoring Toolkit",
          setting:
            "Combine path chaining (`enter`), head evaluation (`whnf`), scoped simplification (`simp`), and an escape hatch (`tactic =>`) inside one clean block.",
          icon: "microscope",
          bridge: [
            { realLife: "Chained AST path", inLean: "`enter [1, x, 2]`", familiar: "JSONPath / XPath chain" },
            { realLife: "Scoped auto-refactor", inLean: "`conv => lhs; simp`", familiar: "Subtree-only rewrite" },
            { realLife: "Custom escape hatch", inLean: "`tactic => ...`", familiar: "Raw hook back to main API" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Path Chaining",
            caption:
              "Replace three separate navigation lines with one clean `enter [1, x]` path!",
            durationMs: 2800,
            highlightCode: "example : (fun x : Nat => 0 + x) = id := by\n  conv => lhs; enter [x]; rw [Nat.zero_add]\n  rfl",
            leanCheck:
              "example : (fun x : Nat => 0 + x) = id := by\n  conv => lhs; enter [x]; rw [Nat.zero_add]\n  rfl",
            funTip:
              "Debug any `conv` path live by dropping `trace_state` inside `conv =>` — Lean prints the exact focused subterm at that step!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "CHAINED enter NAVIGATION",
              scenes: [
                { id: "oe1", triggerLabel: "Root", focusedExpr: "(fun x => 0 + x) = id", contextItems: [{ name: "Path", value: "enter [1, x]", visible: true }], goalOrResult: "1 command descends 2 levels", note: "1 = LHS, x = intro x!" },
                { id: "oe2", triggerLabel: "Focused", focusedExpr: "| 0 + x", contextItems: [{ name: "x : Nat", value: "In scope!", visible: true, highlight: true }], goalOrResult: "rw [Nat.zero_add] ✓", note: "Clean, concise navigation!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Switch between `enter`, `whnf`, `simp`, and `tactic =>` to see when each shines.",
            durationMs: 3000,
            highlightCode: "def dbl (n : Nat) := n + n\nexample : dbl 3 = 3 + 3 := by conv => lhs; whnf",
            leanCheck:
              "def dblO2 (n : Nat) := n + n\nexample : dblO2 3 = 3 + 3 := by conv => lhs; whnf",
            visual: {
              template: "dependent-dial",
              title: "CONV POWER COMMANDS",
              signature: "conv => ...",
              inputParam: "Command",
              cases: [
                { id: "od1", inputValue: "whnf", resultingType: "Weak-head unfold", sampleOutput: "dbl 3 ↦ 3 + 3", note: "Unfolds outermost head definition!", role: "type", selected: true },
                { id: "od2", inputValue: "tactic => exact h", resultingType: "Full tactic goal", sampleOutput: "⊢ lhs = ?rhs", note: "Bridges directly to any standard tactic!", role: "proof" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Use `apply` directly inside `conv` as shorthand for `tactic => apply ...`!",
            durationMs: 2800,
            highlightCode: "example (a b : Nat) (h : a = b) : a + 1 = b + 1 := by\n  conv => lhs; arg 1; apply h",
            leanCheck:
              "example (a b : Nat) (h : a = b) : a + 1 = b + 1 := by\n  conv => lhs; arg 1; apply h",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "ap", label: "apply h", typeBadge: "conv sugar", value: "tactic => apply h", role: "proof", highlight: true }
              ],
              callout: "Built-in shorthand keeps conv blocks crisp and readable!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Full `conv` Combinator Suite: `enter`, `whnf`, Scoped `simp` & `TacticM` Bridge",
        takeaway:
          "`conv` provides a complete algebraic toolkit over `Expr`: path combinator `enter`, weak-head normal form `whnf`, localized `simp`, `change`, and `tactic =>` bridging seamlessly back to `TacticM`!",
        analogy: {
          world: "Focused Term-Reduction Monads",
          setting:
            "Control exact reduction (`whnf` / `dsimp`) and simplification strictly at the zipper focus, escalating to `TacticM` whenever needed.",
          icon: "microscope",
          bridge: [
            { realLife: "Path combinator", inLean: "`enter [1, x, 2]`", familiar: "Composed lenses" },
            { realLife: "Weak-head normal form", inLean: "`whnf`", familiar: "Lazy outermost evaluation" },
            { realLife: "Escape to `TacticM`", inLean: "`tactic => ...`", familiar: "Monad lift back to full prover" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Controlled Reduction",
            caption:
              "`whnf` reduces ONLY the outermost head constructor/beta-redex at the focus — avoiding full `simp` blowups!",
            durationMs: 2800,
            highlightCode: "example : (fun x => x + 1) 4 = 4 + 1 := by\n  conv => lhs; whnf",
            leanCheck:
              "example : (fun x => x + 1) 4 = 4 + 1 := by\n  conv => lhs; whnf",
            funTip:
              "`dsimp` inside `conv` performs definitional simplification (beta/iota/zeta/projection) without generating any `Eq.trans` proof steps!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "CONTROLLED WHNF REDUCTION",
              scenes: [
                { id: "fw1", triggerLabel: "Before whnf", focusedExpr: "| (fun x => x + 1) 4", contextItems: [{ name: "Redex", value: "Outer β-redex", visible: true }], goalOrResult: "Run whnf", note: "Stops right at head normal form." },
                { id: "fw2", triggerLabel: "After whnf", focusedExpr: "| 4 + 1", contextItems: [{ name: "Status", value: "Matches RHS!", visible: true, highlight: true }], goalOrResult: "Solved! ✓", note: "Precise, predictable reduction!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect the full `conv` combinator suite on the dial.",
            durationMs: 3000,
            highlightCode: "example (a b : Nat) (h : a = b) : (a + 2) * 3 = (b + 2) * 3 := by\n  conv => lhs; enter [1, 1]; tactic => exact h",
            leanCheck:
              "example (a b : Nat) (h : a = b) : (a + 2) * 3 = (b + 2) * 3 := by\n  conv => lhs; enter [1, 1]; tactic => exact h",
            visual: {
              template: "dependent-dial",
              title: "CONV COMBINATOR SUITE",
              signature: "ConvM operations",
              inputParam: "Combinator",
              cases: [
                { id: "fc1", inputValue: "enter [1, 1]", resultingType: "Path lens", sampleOutput: "Focuses `a`", note: "Composes `arg` and `intro` cleanly.", role: "type", selected: true },
                { id: "fc2", inputValue: "tactic => exact h", resultingType: "ConvM → TacticM", sampleOutput: "Replaces `a` with `b`", note: "Closes `⊢ a = ?rhs` in regular tactic mode!", role: "proof" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "`change` inside `conv` replaces the focused term with any definitionally equal form before rewriting.",
            durationMs: 2800,
            highlightCode: "example (n : Nat) : (fun x => x) n + 0 = n := by\n  conv => lhs; change n + 0; rw [Nat.add_zero]",
            leanCheck:
              "example (n : Nat) : (fun x => x) n + 0 = n := by\n  conv => lhs; change n + 0; rw [Nat.add_zero]",
            visual: {
              template: "balance-scale",
              title: "DEFINITIONAL change INSIDE conv",
              leftPan: { label: "Focused", expr: "(fun x => x) n + 0" },
              rightPan: { label: "Changed", expr: "n + 0" },
              initialTilt: "balanced",
              steps: [
                { id: "f3c", buttonLabel: "change n + 0", leftExpr: "n + 0", rightExpr: "n + 0", tilt: "balanced", rule: "β-equiv", note: "Now `rw [Nat.add_zero]` fires cleanly!" }
              ],
              stamp: "Clean ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Discharging Custom `conv` Subgoals via `tactic =>` & `apply`",
        takeaway:
          "Whenever a focused `conv` goal `| e` needs arbitrary proof reasoning (transitivity, `omega`, custom lemmas), `tactic =>` exposes the underlying metavariable goal `⊢ e = ?rhs` in full `TacticM`!",
        analogy: {
          world: "Metavariable Goal Bridge (`| e` → `⊢ e = ?rhs`)",
          setting:
            "Every `conv` state is secretly a regular equality goal `⊢ e = ?rhs`! `tactic =>` simply removes the `conv` mask so any tactic can instantiate `?rhs`.",
          icon: "microscope",
          bridge: [
            { realLife: "Hidden `conv` goal", inLean: "`| e` IS `⊢ e = ?rhs`", familiar: "Schematic RHS metavariable" },
            { realLife: "Unmask to tactic mode", inLean: "`tactic => ...`", familiar: "Full `TacticM` access" },
            { realLife: "Inspect focus live", inLean: "`trace_state`", familiar: "Zero-side-effect debug" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Under the Hood",
            caption:
              "Unmask `conv`: `| e` is literally an ordinary goal `⊢ e = ?rhs` with an unsolved RHS metavariable! Pulling `tactic =>` lets any tactic solve it and instantiate `?rhs`!",
            durationMs: 2800,
            highlightCode: "example (a b c : Nat) (h : a + b = c) : (a + b) * 4 = c * 4 := by\n  conv => lhs; arg 1; tactic => exact h",
            leanCheck:
              "example (a b c : Nat) (h : a + b = c) : (a + b) * 4 = c * 4 := by\n  conv => lhs; arg 1; tactic => exact h",
            funTip:
              "After `tactic =>` finishes, whatever value `?rhs` was unified with becomes the NEW rewritten term in the enclosing expression!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "HOW conv ENCODES | e AS ⊢ e = ?rhs",
              scenes: [
                { id: "pp1", triggerLabel: "conv View", focusedExpr: "| a + b", contextItems: [{ name: "Secret Goal", value: "⊢ a + b = ?rhs", visible: true }], goalOrResult: "Awaiting rewrite", note: "conv hides `?rhs` for readability." },
                { id: "pp2", triggerLabel: "tactic => exact h", focusedExpr: "h : a + b = c", contextItems: [{ name: "Instantiates", value: "?rhs := c!", visible: true, highlight: true }], goalOrResult: "c * 4 = c * 4 ✓", note: "Instantiating ?rhs propagates upward!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Test `enter`, `whnf`, and `tactic =>` on the dial to see how each manipulates `⊢ e = ?rhs`.",
            durationMs: 3000,
            highlightCode: "example (n : Nat) (h : n = 3) : n + 1 = 4 := by\n  conv => lhs; enter [1]; tactic => exact h",
            leanCheck:
              "example (n : Nat) (h : n = 3) : n + 1 = 4 := by\n  conv => lhs; enter [1]; tactic => exact h",
            visual: {
              template: "dependent-dial",
              title: "HOW EACH COMMAND ACTS ON ⊢ e = ?rhs",
              signature: "e = ?rhs",
              inputParam: "Command",
              cases: [
                { id: "pd1", inputValue: "enter [1]", resultingType: "congrArg", sampleOutput: "Focuses 1st arg", note: "Applies congruence and focuses child goal.", role: "type", selected: true },
                { id: "pd2", inputValue: "whnf", resultingType: "Def-eq step", sampleOutput: "Replaces e with whnf e", note: "Zero proof term cost (definitional)!", role: "value" },
                { id: "pd3", inputValue: "tactic => exact h", resultingType: "Solves ?rhs", sampleOutput: "Closes focus directly", note: "Discharges goal via any TacticM proof!", role: "proof" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Note `rfl` is automatically tried when `conv` exits if the remaining goal becomes reflexive (`c * 4 = c * 4`).",
            durationMs: 2800,
            highlightCode: "example (a b : Nat) (h : a = b) : (a + 1) = (b + 1) := by\n  conv => lhs; arg 1; exact h",
            leanCheck:
              "example (a b : Nat) (h : a = b) : a + 1 = b + 1 := by\n  conv => lhs; arg 1; tactic => exact h",
            visual: {
              template: "proof-board",
              scopeLabel: "tactic => Bridge",
              hypotheses: [{ name: "h", type: "a = b", used: true }],
              tactic: { name: "conv => lhs; arg 1; tactic => exact h", active: true },
              goals: [{ expr: "a + 1 = b + 1", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #60 — Ch. 12: Propositional Extensionality (`propext`)
   * ========================================================================= */
  {
    id: "tpil4-axioms-propext",
    conceptTag: "Propositional Extensionality",
    summary:
      "Without `propext`, knowing two statements always agree (`a ↔ b`) does NOT let you swap `a` for `b` inside an arbitrary predicate `P a`! Axiom `propext : (a ↔ b) → a = b` upgrades agreement into TRUE equality!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Axioms-and-Computation/",
      sectionId: "propositional-extensionality",
      quoteExact:
        "It asserts that when two propositions imply one another, they are actually equal.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Upgrading 'Always Agree' (`a ↔ b`) Into 'Literally Identical' (`a = b`)",
        takeaway:
          "Two statements that always say yes/no together (`a ↔ b`) behave identically — `propext` officially upgrades `a ↔ b` into true `a = b`, unlocking `rw` inside ANY surrounding container `P a`!",
        analogy: {
          world: "Official Identical-Twins Stamp (`propext`)",
          setting:
            "Knowing two claims always agree (`a ↔ b`) isn't quite enough to swap them inside a sealed box `P a`. `propext` stamps `a = b` so you can substitute them ANYWHERE!",
          icon: "scale",
          bridge: [
            { realLife: "Always agree yes/no", inLean: "`a ↔ b` (`Iff`)" },
            { realLife: "Literally the same thing!", inLean: "`a = b` (`Eq`)" },
            { realLife: "The upgrade stamp", inLean: "`axiom propext : (a ↔ b) → a = b`" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click the balance scale! Watch `propext` upgrade `a ↔ b` ('same truth') directly into `a = b` ('interchangeable everywhere')!",
            durationMs: 2800,
            highlightCode: "theorem thm (a b : Prop) (h : a ↔ b) : a = b := propext h",
            leanCheck:
              "example (a b : Prop) (h : a ↔ b) : a = b := propext h\nexample (a b : Prop) (P : Prop → Prop) (h : a ↔ b) (hpa : P a) : P b := propext h ▸ hpa",
            funTip:
              "Lean only adds THREE axioms to its pure core logic: `propext`, `Quot.sound`, and `Classical.choice`! Everything else is proved from them!",
            visual: {
              template: "balance-scale",
              title: "UPGRADING a ↔ b INTO a = b",
              leftPan: { label: "Claim a", expr: "a : Prop" },
              rightPan: { label: "Claim b", expr: "b : Prop" },
              initialTilt: "left",
              steps: [
                { id: "s1", buttonLabel: "Given a ↔ b", leftExpr: "a (same truth)", rightExpr: "b (same truth)", tilt: "left", rule: "Iff only", note: "Agree on truth, but not yet Eq!" },
                { id: "s2", buttonLabel: "Apply propext!", leftExpr: "a", rightExpr: "b", tilt: "balanced", rule: "propext h", note: "Officially EQUAL: a = b! Swap inside any P!" }
              ],
              stamp: "a = b ✓"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Watch `rw [h]` swap `a` for `b` directly inside an arbitrary mystery box `P a` — `rw` automatically calls `propext` behind the scenes!",
            durationMs: 3000,
            highlightCode: "example (P : Prop → Prop) (h : a ↔ b) (ha : P a) : P b := by\n  rw [← h]; exact ha",
            leanCheck:
              "example (a b : Prop) (P : Prop → Prop) (h : a ↔ b) (ha : P a) : P b := by\n  rw [← propext h]; exact ha",
            visual: {
              template: "rewrite-lens",
              title: "SWAPPING INSIDE ANY CONTEXT P a",
              steps: [
                { id: "r1", actionLabel: "Before", ruleNote: "Have `h : a ↔ b` and `P a`", beforeExpr: "P a", focusExpr: "a", afterExpr: "Call `propext h : a = b`", status: "start" },
                { id: "r2", actionLabel: "After propext", ruleNote: "Substitutes `a ↦ b`!", beforeExpr: "P b", focusExpr: "b", afterExpr: "Proved! ✓", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Every true proposition equals `True` (`(a : Prop) → a → a = True`) and every false one equals `False` — thanks to `propext`!",
            durationMs: 2800,
            highlightCode: "example (a : Prop) (h : a) : a = True := propext ⟨fun _ => trivial, fun _ => h⟩",
            leanCheck:
              "example (a : Prop) (h : a) : a = True := propext ⟨fun _ => trivial, fun _ => h⟩\nexample (a : Prop) (h : ¬a) : a = False := propext ⟨h, False.elim⟩",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "t", label: "Any True Prop", typeBadge: "= True", value: "propext!", role: "proof", highlight: true },
                { id: "f", label: "Any False Prop", typeBadge: "= False", value: "propext!", role: "prop", highlight: true }
              ],
              callout: "With propext, propositions collapse cleanly to truth values!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Substituting Equivalent Boolean Specs Inside Any Generic `P<A>`",
        takeaway:
          "Without `propext`, logical equivalence (`a ↔ b`) doesn't imply generic substitutability (`P<A>` → `P<B>`); `propext` declares equivalent specs literally equal so generic rewriting works everywhere!",
        analogy: {
          world: "Truth-Table Identity Axiom",
          setting:
            "If two boolean specs always evaluate identically (`a ↔ b`), `propext` lets the type checker treat them as the exact same `Prop` object inside any generic container `P`.",
          icon: "scale",
          bridge: [
            { realLife: "Same truth table", inLean: "`a ↔ b`", familiar: "Logical equivalence" },
            { realLife: "Generic substitution", inLean: "`P a → P b`", familiar: "Works for ANY `P : Prop → Prop`" },
            { realLife: "Zero runtime cost", inLean: "`Prop` erased at compile time", familiar: "Pure compile-time axiom" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Why It Matters",
            caption:
              "Even for simple `a ∧ b` vs `b ∧ a`, proving `P (a ∧ b) → P (b ∧ a)` for an arbitrary `P : Prop → Prop` REQUIRES `propext`!",
            durationMs: 2800,
            highlightCode: "example (P : Prop → Prop) (h : P (a ∧ b)) : P (b ∧ a) :=\n  propext and_comm ▸ h",
            leanCheck:
              "example (a b : Prop) (P : Prop → Prop) (h : P (a ∧ b)) : P (b ∧ a) :=\n  propext And.comm ▸ h",
            funTip:
              "Because `Prop` is erased at runtime, `propext` NEVER breaks code generation or slows down your compiled binary!",
            visual: {
              template: "balance-scale",
              title: "EXTENSIONAL SPEC EQUALITY",
              leftPan: { label: "LHS", expr: "a ∧ b" },
              rightPan: { label: "RHS", expr: "b ∧ a" },
              initialTilt: "left",
              steps: [
                { id: "os1", buttonLabel: "And.comm (↔)", leftExpr: "a ∧ b", rightExpr: "b ∧ a", tilt: "left", rule: "a ∧ b ↔ b ∧ a", note: "Equivalent, not yet equal." },
                { id: "os2", buttonLabel: "propext", leftExpr: "a ∧ b", rightExpr: "b ∧ a", tilt: "balanced", rule: "propext And.comm", note: "Literally equal — `▸` transports P!" }
              ],
              stamp: "Eq ✓"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Step through rewriting `a ∧ b` to `b ∧ a` inside `P` via `propext`.",
            durationMs: 3000,
            highlightCode: "example (a b : Prop) : (a ∧ b) = (b ∧ a) := propext And.comm",
            leanCheck: "example (a b : Prop) : (a ∧ b) = (b ∧ a) := propext And.comm",
            visual: {
              template: "rewrite-lens",
              title: "GENERIC CONTEXT SUBSTITUTION",
              steps: [
                { id: "or1", actionLabel: "Before", ruleNote: "Arbitrary `P`", beforeExpr: "P (a ∧ b)", focusExpr: "a ∧ b", afterExpr: "Needs `Eq`, not just `Iff`", status: "start" },
                { id: "or2", actionLabel: "propext And.comm", ruleNote: "Upgrades `↔` → `=`", beforeExpr: "P (b ∧ a)", focusExpr: "b ∧ a", afterExpr: "Substituted! ✓", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Together with `funext`, `propext` gives set extensionality: two sets (`α → Prop`) with the same elements are EQUAL!",
            durationMs: 2800,
            highlightCode: "example (s t : α → Prop) (h : ∀ x, s x ↔ t x) : s = t :=\n  funext fun x => propext (h x)",
            leanCheck:
              "example {α : Type} (s t : α → Prop) (h : ∀ x, s x ↔ t x) : s = t :=\n  funext fun x => propext (h x)",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "se", label: "Set Extensionality", typeBadge: "funext + propext", value: "(∀ x, s x ↔ t x) → s = t", role: "proof", highlight: true }
              ],
              callout: "Two predicates agreeing on every x are literally equal sets!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Axiom `propext : (a ↔ b) → a = b` & Extensional Predicates",
        takeaway:
          "In intensional type theory, `Iff` (`a ↔ b`) is strictly weaker than Leibniz equality (`a = b`). `propext` bridges them cleanly — unlocking `Eq.subst`, `rw` across `↔`, and extensional `Set α := α → Prop`!",
        analogy: {
          world: "Extensional Collapse of `Prop`",
          setting:
            "Every proposition is identified purely by whether it is inhabited or empty — making `Prop` behave like a 2-element extensional truth lattice.",
          icon: "scale",
          bridge: [
            { realLife: "Intensional `Iff`", inLean: "`(a → b) ∧ (b → a)`", familiar: "Bi-implication" },
            { realLife: "Leibniz equality", inLean: "`a = b` via `propext`", familiar: "Unlocks `Eq.subst`" },
            { realLife: "Set equality", inLean: "`funext + propext`", familiar: "Extensional `α → Prop`" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Intensional Gap",
            caption:
              "Balance `a ↔ b` vs `a = b`: without `propext`, `Eq.subst` cannot transport across `Iff`!",
            durationMs: 2800,
            highlightCode: "axiom propext {a b : Prop} : (a ↔ b) → a = b",
            leanCheck:
              "example {a b : Prop} (h : a ↔ b) : a = b := propext h\nexample (p : Prop) : (p ∧ True) = p := propext ⟨fun h => h.1, fun h => ⟨h, trivial⟩⟩",
            funTip:
              "`propext` pairs harmoniously with Lean's built-in proof irrelevance (`∀ (h₁ h₂ : p), h₁ = h₂`) — together they make `Prop` a true univalent 0/1-proposition universe!",
            visual: {
              template: "balance-scale",
              title: "FROM Iff TO LEIBNIZ EQUALITY",
              leftPan: { label: "LHS", expr: "p ∧ True" },
              rightPan: { label: "RHS", expr: "p" },
              initialTilt: "left",
              steps: [
                { id: "fs1", buttonLabel: "and_true", leftExpr: "p ∧ True", rightExpr: "p", tilt: "left", rule: "p ∧ True ↔ p", note: "Bi-implication only." },
                { id: "fs2", buttonLabel: "propext", leftExpr: "p ∧ True", rightExpr: "p", tilt: "balanced", rule: "propext (and_true p)", note: "Genuine `Eq` in Prop!" }
              ],
              stamp: "Leibniz Eq ✓"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Watch `propext` + `funext` prove two predicates with the same extension equal.",
            durationMs: 3000,
            highlightCode: "example : (fun n : Nat => n = 0 ∧ True) = (fun n => n = 0) :=\n  funext fun n => propext ⟨fun h => h.1, fun h => ⟨h, trivial⟩⟩",
            leanCheck:
              "example : (fun n : Nat => n = 0 ∧ True) = (fun n => n = 0) :=\n  funext fun n => propext ⟨fun h => h.1, fun h => ⟨h, trivial⟩⟩",
            visual: {
              template: "rewrite-lens",
              title: "PREDICATE EXTENSIONALITY",
              steps: [
                { id: "fr1", actionLabel: "funext n", ruleNote: "Reduce to pointwise `Eq`", beforeExpr: "(fun n => n=0 ∧ True) = (fun n => n=0)", focusExpr: "n = 0 ∧ True = (n = 0)", afterExpr: "Apply propext!", status: "start" },
                { id: "fr2", actionLabel: "propext", ruleNote: "Reduce `Eq` to `Iff`", beforeExpr: "n = 0 ∧ True ↔ n = 0", focusExpr: "and_true", afterExpr: "Proved! ✓", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Notice `propext` implies `Prop` has no intensional 'syntax inspector' — you can NEVER write a function distinguishing `True ∧ True` from `True`!",
            durationMs: 2800,
            highlightCode: "example : (True ∧ True) = True := propext ⟨fun _ => trivial, fun _ => ⟨trivial, trivial⟩⟩",
            leanCheck:
              "example : (True ∧ True) = True := propext ⟨fun _ => trivial, fun _ => ⟨trivial, trivial⟩⟩",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "tt", label: "True ∧ True", typeBadge: "= True", value: "Indistinguishable!", role: "proof", highlight: true }
              ],
              callout: "Soundness guarantees no Lean function can tell equivalent Props apart!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "One of Lean's 3 Standard Axioms: `propext` + Proof Irrelevance",
        takeaway:
          "`propext` is axiom #1 of Lean's tiny 3-axiom foundation (`propext`, `Quot.sound`, `Classical.choice`) — consistent with definitional proof irrelevance and enabling `Set` extensionality cleanly without Coq's setoid-rewriting machinery!",
        analogy: {
          world: "Lean's 3-Axiom Foundation Pillar #1",
          setting:
            "Instead of Coq's `Proper`/`Morphisms` setoid-rewriting boilerplate for `↔`, `propext` turns `↔` directly into `=` so ordinary `Eq.subst` works everywhere!",
          icon: "scale",
          bridge: [
            { realLife: "Coq `setoid_rewrite`", inLean: "`rw` via `propext`", familiar: "Zero `Proper` boilerplate!" },
            { realLife: "3-axiom foundation", inLean: "`propext` + `Quot.sound` + `choice`", familiar: "Inspect via `#print axioms`" },
            { realLife: "Univalence on `Prop`", inLean: "`(a ↔ b) ≃ (a = b)`", familiar: "Propositional univalence" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. No Setoid Boilerplate",
            caption:
              "In Coq, rewriting by `↔` inside an arbitrary `P : Prop → Prop` fails unless you register `Proper (iff ==> iff) P`. In Lean, `propext` makes EVERY `P` respect `↔` automatically!",
            durationMs: 2800,
            highlightCode: "theorem subst_iff {a b : Prop} (P : Prop → Prop) (h : a ↔ b) : P a → P b :=\n  fun ha => propext h ▸ ha",
            leanCheck:
              "theorem subst_iffP1 {a b : Prop} (P : Prop → Prop) (h : a ↔ b) : P a → P b :=\n  fun ha => propext h ▸ ha",
            funTip:
              "Check which axioms any theorem uses at any time with `#print axioms myTheorem` — pure `propext` proofs never touch `Classical.choice`!",
            visual: {
              template: "balance-scale",
              title: "PROPOSITIONAL UNIVALENCE",
              leftPan: { label: "Equivalence", expr: "a ↔ b" },
              rightPan: { label: "Identity", expr: "a = b" },
              initialTilt: "balanced",
              steps: [
                { id: "ps1", buttonLabel: "propext (→)", leftExpr: "a ↔ b", rightExpr: "a = b", tilt: "balanced", rule: "propext", note: "Forward direction via axiom propext!" },
                { id: "ps2", buttonLabel: "Eq.to_iff (←)", leftExpr: "a = b", rightExpr: "a ↔ b", tilt: "balanced", rule: "Eq.rec", note: "Backward direction is provable in pure CIC!" }
              ],
              stamp: "(a ↔ b) ↔ (a = b) ✓"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Watch `propext` + `Quot.sound` (which proves `funext`!) deliver full set extensionality without touching `Classical.choice`!",
            durationMs: 3000,
            highlightCode: "theorem set_ext {α} {s t : α → Prop} (h : ∀ x, s x ↔ t x) : s = t :=\n  funext fun x => propext (h x)",
            leanCheck:
              "theorem set_extP2 {α : Type} {s t : α → Prop} (h : ∀ x, s x ↔ t x) : s = t :=\n  funext fun x => propext (h x)",
            visual: {
              template: "rewrite-lens",
              title: "CHOICE-FREE SET EXTENSIONALITY",
              steps: [
                { id: "pr1", actionLabel: "funext", ruleNote: "Uses `Quot.sound` only", beforeExpr: "s = t", focusExpr: "∀ x, s x = t x", afterExpr: "Pointwise Prop Eq", status: "start" },
                { id: "pr2", actionLabel: "propext", ruleNote: "Uses `propext` only", beforeExpr: "s x = t x", focusExpr: "s x ↔ t x", afterExpr: "Zero Classical.choice!", status: "proved", selected: true }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Notice `propext` is completely independent of `Classical.em`: intuitionistic logic + `propext` is strictly weaker than classical logic!",
            durationMs: 2800,
            highlightCode: "example (p q : Prop) : (p ∨ q) = (q ∨ p) := propext Or.comm",
            leanCheck: "example (p q : Prop) : (p ∨ q) = (q ∨ p) := propext Or.comm",
            visual: {
              template: "proof-board",
              scopeLabel: "Constructive + propext",
              hypotheses: [{ name: "Or.comm", type: "p ∨ q ↔ q ∨ p", used: true }],
              tactic: { name: "exact propext Or.comm", active: true },
              goals: [{ expr: "(p ∨ q) = (q ∨ p)", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #61 — Ch. 12: Function Extensionality (`funext`) & Stuck Casts vs VM Erasure
   * ========================================================================= */
  {
    id: "tpil4-axioms-funext-and-casts",
    conceptTag: "funext & Cast Erasure",
    summary:
      "Two programs giving the SAME output on every input (`fun x => x + 0` vs `fun x => 0 + x`) are proved EQUAL by `funext`! Twist: a `funext`-powered cast freezes `#reduce`, yet the compiled VM erases proofs and prints `0` instantly!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Axioms-and-Computation/",
      sectionId: "function-extensionality",
      quoteExact:
        "It is certainly the case that two computer programs can compute the same answer for every input despite the fact that they are syntactically quite different.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Black-Box Taste Test (`funext`) & Proof-Erased Fast VM!",
        takeaway:
          "Recipe A (`x + 0`) and Recipe B (`0 + x`) look different on paper, yet produce the EXACT same dish for every input — so `funext` says `A = B`! And because the runtime erases proofs, casts cost ZERO speed!",
        analogy: {
          world: "Blind Taste Test + Fast Kitchen VM",
          setting:
            "If two smoothie blenders always output the exact same flavor for every fruit (`∀ x, f x = g x`), `funext` declares the blenders EQUAL (`f = g`)!",
          icon: "scale",
          bridge: [
            { realLife: "Same output for every input", inLean: "`∀ x, f x = g x`" },
            { realLife: "Blenders declared equal!", inLean: "`funext` → `f = g`" },
            { realLife: "VM ignores paper proofs", inLean: "`#eval` runs fast; `#reduce` stalls on axiom casts!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click the balance scale! `fun x => x + 0` and `fun x => 0 + x` are written differently, yet `funext` proves them EQUAL by testing every `x`!",
            durationMs: 2800,
            highlightCode:
              "example : (fun x : Nat => x + 0) = (fun x => 0 + x) := by\n  funext x\n  rw [Nat.add_zero, Nat.zero_add]",
            leanCheck:
              "example : (fun x : Nat => x + 0) = (fun x => 0 + x) := by\n  funext x\n  rw [Nat.add_zero, Nat.zero_add]",
            funTip:
              "Mind-blowing secret: `funext` isn't even a separate axiom in Lean — Lean PROVES `funext` as a theorem from `Quot.sound`!",
            visual: {
              template: "balance-scale",
              title: "BLACK-BOX TASTE TEST (funext)",
              leftPan: { label: "Recipe A", expr: "fun x => x + 0" },
              rightPan: { label: "Recipe B", expr: "fun x => 0 + x" },
              initialTilt: "left",
              steps: [
                { id: "s1", buttonLabel: "Compare syntax", leftExpr: "x + 0", rightExpr: "0 + x", tilt: "left", rule: "Different code!", note: "rfl fails because `0 + x` doesn't simplify on variable x!" },
                { id: "s2", buttonLabel: "Apply funext x", leftExpr: "x", rightExpr: "x", tilt: "balanced", rule: "∀ x, f x = g x", note: "Same output on EVERY x ⇒ functions are EQUAL!" }
              ],
              stamp: "f = g ✓"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Compare `#reduce` (kernel symbol-cruncher) vs `#eval` (real compiled VM) on a `funext`-casted value! `#reduce` gets stuck on the axiom proof, while `#eval` erases the proof and prints `0` immediately!",
            durationMs: 3000,
            highlightCode:
              "def val : Nat := Eq.rec (motive := fun _ _ => Nat) 0 (funext fun x => Nat.zero_add x)\n#eval val  -- prints 0 instantly!",
            leanCheck:
              "def valB2 : Nat := Eq.rec (motive := fun _ _ => Nat) (0 : Nat) (funext fun x : Nat => Nat.zero_add x)\n#eval valB2",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "KERNEL #reduce VS COMPILED #eval",
              toggleA: "#reduce (Kernel)",
              toggleB: "#eval (VM)",
              items: [
                { id: "r1", label: "#reduce val", detail: "STUCK! Kernel cannot evaluate `Quot.sound` axiom inside Eq.rec!", badge: "Blocked" },
                { id: "r2", label: "#eval val", detail: "Prints `0` instantly! Compiler erases all Prop casts to 0 ops!", badge: "Fast = 0!", active: true }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Even `ext x` (or `funext x y`) handles multi-argument functions in one clean step!",
            durationMs: 2800,
            highlightCode: "example : (fun x y : Nat => x + y) = (fun x y => y + x) := by\n  funext x y; exact Nat.add_comm x y",
            leanCheck:
              "example : (fun x y : Nat => x + y) = (fun x y => y + x) := by\n  funext x y; exact Nat.add_comm x y",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "fe", label: "funext x y", typeBadge: "2 inputs", value: "x + y = y + x", role: "proof", highlight: true }
              ],
              callout: "Same output for every (x, y) pair ⇒ equal functions!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Behavioral Equality (Same I/O Contract) + Zero-Cost Proof Erasure",
        takeaway:
          "In OOP, two closures are almost never `===` even if they behave identically; `funext` makes behavioral equality real `=`, and Lean's compiler erases `Prop` casts so `funext` has ZERO runtime cost!",
        analogy: {
          world: "Behavioral I/O Contract Equality",
          setting:
            "Two functions passing identical outputs for all inputs are literally `=` in proofs, while compiled machine code erases every proof-based cast completely!",
          icon: "scale",
          bridge: [
            { realLife: "Reference identity", inLean: "Syntactic `rfl`", familiar: "JS `f === g`" },
            { realLife: "Same I/O contract", inLean: "`funext` (`∀ x, f x = g x`)", familiar: "Behavioral equality!" },
            { realLife: "Zero runtime overhead", inLean: "Proof casts erased in `#eval`", familiar: "Zero-cost cast!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Behavioral Equality",
            caption:
              "Prove two differently implemented functions (`x * 2` vs `x + x`) literally equal using `funext`!",
            durationMs: 2800,
            highlightCode: "example : (fun x : Nat => x * 2) = (fun x => x + x) := by\n  funext x; omega",
            leanCheck:
              "example : (fun x : Nat => x * 2) = (fun x => x + x) := by\n  funext x; omega",
            funTip:
              "Unlike JS/Java where `x => x * 2` and `x => x + x` are forever unequal objects, Lean lets you substitute one for the other anywhere inside proofs!",
            visual: {
              template: "balance-scale",
              title: "TWO IMPLEMENTATIONS, ONE CONTRACT",
              leftPan: { label: "Impl A", expr: "fun x => x * 2" },
              rightPan: { label: "Impl B", expr: "fun x => x + x" },
              initialTilt: "left",
              steps: [
                { id: "oo1", buttonLabel: "funext x; omega", leftExpr: "x * 2", rightExpr: "x + x", tilt: "balanced", rule: "funext", note: "Proven behaviorally identical for all x : Nat!" }
              ],
              stamp: "Equal ✓"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Toggle between symbolic kernel evaluation (`#reduce`) and compiled native execution (`#eval`) on a proof cast.",
            durationMs: 3000,
            highlightCode: "def castZero : Nat := cast (congrArg (fun _ => Nat) (funext fun x : Nat => Nat.zero_add x)) 0",
            leanCheck:
              "def castZeroO2 : Nat := cast (congrArg (fun _ => Nat) (funext fun x : Nat => Nat.zero_add x)) 0\n#eval castZeroO2",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "SYMBOLIC REDUCER VS NATIVE RUNTIME",
              items: [
                { id: "ol1", label: "#reduce (Kernel)", detail: "Stuck on axiom cast — cannot reduce `cast h 0`!", badge: "Symbolic" },
                { id: "ol2", label: "#eval (Compiled)", detail: "Erases `h`, returns `0` in 0 extra CPU instructions!", badge: "Zero-Cost!", active: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "You can still prove `castZero = 0` propositionally via `cast_eq` — even though `rfl` can't reduce the axiom!",
            durationMs: 2800,
            highlightCode: "example (h : Nat = Nat) : cast h (0 : Nat) = 0 := cast_eq h 0",
            leanCheck: "example (h : Nat = Nat) : cast h (0 : Nat) = 0 := cast_eq h 0",
            visual: {
              template: "rewrite-lens",
              title: "UNSTICKING A CAST IN PROOFS",
              steps: [
                { id: "or1", actionLabel: "Stuck Term", ruleNote: "`rfl` blocked on `h`", beforeExpr: "cast h 0 = 0", focusExpr: "cast h", afterExpr: "Apply `cast_eq`!", status: "start" },
                { id: "or2", actionLabel: "cast_eq h 0", ruleNote: "Proof irrelevance ⇒ `h = rfl`", beforeExpr: "0 = 0", focusExpr: "rfl", afterExpr: "Proved! ✓", status: "proved", selected: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "`funext` Is Proved From `Quot.sound` — & Why Axioms Block Canonicity",
        takeaway:
          "Surprisingly, Lean does NOT take `funext` as an extra axiom — it PROVES `funext` from `Quot.sound`! Because `Quot.sound` has no computation rule on `Eq.rec`, axiom casts block `#reduce` canonicity while compiled `#eval` erases them cleanly!",
        analogy: {
          world: "Quotient-Derived `funext` & Canonicity Boundary",
          setting:
            "Understand why kernel `#reduce` freezes on `Quot.sound` casts while the compiled runtime erases `Prop` proofs completely.",
          icon: "scale",
          bridge: [
            { realLife: "Derived from `Quot.sound`", inLean: "`theorem funext` (NOT axiom!)", familiar: "Quotient trick!" },
            { realLife: "Broken `#reduce` canonicity", inLean: "`Eq.rec` stuck on `Quot.sound`", familiar: "Intensional CIC trade-off" },
            { realLife: "Preserved `#eval` speed", inLean: "Proof erasure in compiler", familiar: "Zero runtime cast" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Derived Theorem",
            caption:
              "Check how `funext` works on dependent functions `(x : α) → β x` too — not just simple arrows `α → β`!",
            durationMs: 2800,
            highlightCode: "theorem funext {α} {β : α → Sort u} {f g : (x : α) → β x} (h : ∀ x, f x = g x) : f = g",
            leanCheck:
              "example {α : Type} {β : α → Type} (f g : (x : α) → β x) (h : ∀ x, f x = g x) : f = g := funext h",
            funTip:
              "How does `Quot.sound` prove `funext`? Quotient functions by pointwise equality `f ~ g := ∀ x, f x = g x`, lift evaluation `eval (mk f) x := f x`, and apply `congrArg`!",
            visual: {
              template: "balance-scale",
              title: "DEPENDENT FUNCTION EXTENSIONALITY",
              leftPan: { label: "Pointwise", expr: "∀ x, f x = g x" },
              rightPan: { label: "Function Eq", expr: "f = g" },
              initialTilt: "balanced",
              steps: [
                { id: "ff1", buttonLabel: "Quot.sound trick", leftExpr: "∀ x, f x = g x", rightExpr: "f = g", tilt: "balanced", rule: "funext", note: "Derived purely from Quot.sound — no extra axiom!" }
              ],
              stamp: "Theorem ✓"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Compare kernel canonicity (`#reduce`) vs VM erasure (`#eval`) on the ledger.",
            durationMs: 3000,
            highlightCode: "#check @funext",
            leanCheck:
              "example : (fun x : Nat => x + 1) = (fun x => 1 + x) := funext fun x => Nat.add_comm x 1",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "CANONICITY VS EXTRACTION",
              items: [
                { id: "fl1", label: "Kernel (#reduce)", detail: "Neutral `Eq.rec ... (Quot.sound ...)` won't compute to a numeral!", badge: "Stuck" },
                { id: "fl2", label: "Compiler (#eval)", detail: "Erases `Eq.rec` completely → returns raw value immediately!", badge: "Erased!", active: true }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Use `congrFun` to go in the opposite direction: from `f = g` back to `f x = g x`!",
            durationMs: 2800,
            highlightCode: "example (h : f = g) (x : α) : f x = g x := congrFun h x",
            leanCheck: "example {α β : Type} {f g : α → β} (h : f = g) (x : α) : f x = g x := congrFun h x",
            visual: {
              template: "rewrite-lens",
              title: "TWO-WAY BRIDGE: funext ↔ congrFun",
              steps: [
                { id: "fr1", actionLabel: "funext", ruleNote: "Pointwise → Global", beforeExpr: "∀ x, f x = g x", focusExpr: "funext", afterExpr: "f = g", status: "start" },
                { id: "fr2", actionLabel: "congrFun", ruleNote: "Global → Pointwise", beforeExpr: "f = g", focusExpr: "congrFun h x", afterExpr: "f x = g x", status: "proved", selected: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "CIC + `Quot.sound`-Derived `funext` vs Cubical / Observational Type Theory",
        takeaway:
          "Lean gets `funext` for free from `Quot.sound` while keeping its kernel tiny — trading kernel canonicity on axiom casts for erased zero-cost VM execution (contrast with Cubical Agda / OTT)!",
        analogy: {
          world: "Type-Theory Design Trade-Off Matrix",
          setting:
            "Lean keeps the kernel fast and simple (intensional CIC + 3 axioms) and relies on compiler erasure rather than cubical transport rules.",
          icon: "scale",
          bridge: [
            { realLife: "Quotient proof of `funext`", inLean: "`Quot.lift` of `eval`", familiar: "No separate `funext` axiom" },
            { realLife: "Stuck `#reduce` cast", inLean: "Open `Quot.sound` in `Eq.rec`", familiar: "Cubical Agda computes it!" },
            { realLife: "Fast codegen", inLean: "Proof erasure in IR", familiar: "Zero-cost compiled binaries" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Quotient Derivation",
            caption:
              "See the clever 5-line derivation of `funext` purely from `Quot`: define `Eqv f g := ∀ x, f x = g x`, lift `eval (mk f) x := f x`, and apply `congrArg` to `Quot.sound h`!",
            durationMs: 2800,
            highlightCode:
              "def extfunApp (q : Quot (fun f g : α → β => ∀ x, f x = g x)) (x : α) : β :=\n  Quot.lift (fun f => f x) (fun _ _ h => h x) q",
            leanCheck:
              "def myFunextP1 {α β : Type} {f g : α → β} (h : ∀ x, f x = g x) : f = g :=\n  let r (f g : α → β) := ∀ x, f x = g x\n  let app (q : Quot r) (x : α) : β := Quot.lift (fun f => f x) (fun _ _ h => h x) q\n  congrArg app (Quot.sound h)",
            funTip:
              "That 4-line `myFunextP1` actually compiles and proves `funext` from scratch using ONLY `Quot.lift`, `Quot.sound`, and `congrArg`!",
            visual: {
              template: "balance-scale",
              title: "4-LINE PROOF OF funext FROM Quot.sound",
              leftPan: { label: "app (Quot.mk f)", expr: "fun x => f x ≡ f" },
              rightPan: { label: "app (Quot.mk g)", expr: "fun x => g x ≡ g" },
              initialTilt: "balanced",
              steps: [
                { id: "ps1", buttonLabel: "Quot.sound h", leftExpr: "Quot.mk f", rightExpr: "Quot.mk g", tilt: "balanced", rule: "Quot.sound", note: "Quotients equate f and g!" },
                { id: "ps2", buttonLabel: "congrArg app", leftExpr: "f", rightExpr: "g", tilt: "balanced", rule: "η + Quot.lift", note: "app (mk f) is definitionally f — yields f = g!" }
              ],
              stamp: "Derived ✓"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Compare Lean's CIC + `Quot` architecture against Cubical / OTT on the ledger.",
            durationMs: 3000,
            highlightCode: "example (h : (fun x : Nat => x + 0) = id) : (fun x : Nat => x + 0) 5 = id 5 := congrFun h 5",
            leanCheck: "example (h : (fun x : Nat => x + 0) = id) : (fun x : Nat => x + 0) 5 = id 5 := congrFun h 5",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "LEAN CIC VS CUBICAL TYPE THEORY",
              items: [
                { id: "pl1", label: "Lean 4 (CIC + Quot)", detail: "Tiny fast kernel; axiom casts stall `#reduce`, erased in `#eval`!", badge: "Lean 4", active: true },
                { id: "pl2", label: "Cubical Agda", detail: "Interval paths compute `funext` casts, at higher kernel complexity.", badge: "Cubical" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Proof irrelevance ensures `cast_eq` still cleans up any `Nat = Nat` transport in tactic proofs immediately!",
            durationMs: 2800,
            highlightCode: "example (h : Nat = Nat) (n : Nat) : cast h n = n := cast_eq h n",
            leanCheck: "example (h : Nat = Nat) (n : Nat) : cast h n = n := cast_eq h n",
            visual: {
              template: "proof-board",
              scopeLabel: "UIP via Proof Irrelevance",
              hypotheses: [{ name: "h", type: "Nat = Nat", used: true }],
              tactic: { name: "exact cast_eq h n", active: true },
              goals: [{ expr: "cast h n = n", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #62 — Ch. 12: Setoids & Unordered Pairs via `Quotient`
   * ========================================================================= */
  {
    id: "tpil4-axioms-setoid-unordered-pair",
    conceptTag: "Setoid & Unordered Pairs",
    summary:
      "Put two marbles in an ordered tray `(a, b)` and left ≠ right. Shake them in a `Quotient` pouch (`UProd α`) where `(a, b) ≈ (b, a)`: now `{a, b} = {b, a}` is REAL equality, and `Quotient.lift` admits order-blind functions (`mem`) while blocking order-sensitive ones (`first`)!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Axioms-and-Computation/",
      sectionId: "quotients",
      quoteExact:
        "To illustrate the use of quotients, let us define the type of unordered pairs of elements of a type α as a quotient of the type α × α.",
      fallbackIndex: 12
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Shaking a Two-Marble Pouch (`{a, b} = {b, a}` via `Quotient`)",
        takeaway:
          "Drop `(red, blue)` into a Quotient velvet pouch where swapping order counts as the SAME pair! Now `{red, blue} = {blue, red}`, and the bouncer (`Quotient.lift`) only lets order-blind questions (`is x inside?`) peek inside!",
        analogy: {
          world: "Velvet Marble Pouch & Bouncer Gate",
          setting:
            "Once two marbles are shaken in a pouch, you can ask 'Is red inside?' (same answer either way!) — you CANNOT ask 'Which marble was dropped first?'!",
          icon: "scanner",
          bridge: [
            { realLife: "Ordered tray `(a, b)`", inLean: "`α × α`" },
            { realLife: "Same-marbles rule `≈`", inLean: "`Setoid (α × α)`" },
            { realLife: "Shaken pouch `{a, b}`", inLean: "`Quotient` + `Quotient.lift`" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Test different questions at the Quotient bouncer gate! `mem` ('is `x` in the pouch?') gives the same answer for `(a, b)` and `(b, a)` so it passes; `first` depends on order and gets BLOCKED!",
            durationMs: 2800,
            highlightCode:
              "def eqv (p₁ p₂ : α × α) : Prop :=\n  (p₁.1 = p₂.1 ∧ p₁.2 = p₂.2) ∨ (p₁.1 = p₂.2 ∧ p₁.2 = p₂.1)",
            leanCheck:
              "def uEqvB1 {α : Type} (p q : α × α) : Prop := (p.1 = q.1 ∧ p.2 = q.2) ∨ (p.1 = q.2 ∧ p.2 = q.1)\nlocal instance {α : Type} : Setoid (α × α) where\n  r := uEqvB1\n  iseqv := ⟨fun _ => .inl ⟨rfl, rfl⟩, fun h => h.elim (fun ⟨h1, h2⟩ => .inl ⟨h1.symm, h2.symm⟩) (fun ⟨h1, h2⟩ => .inr ⟨h2.symm, h1.symm⟩), by intro ⟨a1, a2⟩ ⟨b1, b2⟩ ⟨c1, c2⟩ h1 h2; rcases h1 with ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩ <;> rcases h2 with ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩ <;> simp [uEqvB1]⟩\nexample (a b : Nat) : Quotient.mk' (a, b) = Quotient.mk' (b, a) := Quotient.sound (.inr ⟨rfl, rfl⟩)",
            funTip:
              "The `Setoid` + `Quotient` pattern is how mathematicians construct integers (`Int`), rational numbers (`ℚ`), real numbers (`ℝ`), and finite multisets in Lean!",
            visual: {
              template: "bouncer-gate",
              title: "QUOTIENT.LIFT RESPECTS-ORDER GATE",
              gateRule: "Must give SAME answer on (a, b) and (b, a)!",
              scannerLabel: "Well-Defined?",
              visitors: [
                { id: "v1", name: "mem x (a, b)", badge: "x = a ∨ x = b", pass: true, verdict: "LIFTED", reason: "(x = a ∨ x = b) = (x = b ∨ x = a) — order-blind!" },
                { id: "v2", name: "sum (a, b)", badge: "a + b = b + a", pass: true, verdict: "LIFTED", reason: "Addition is commutative — safe on pouch!" },
                { id: "v3", name: "first (a, b)", badge: "a ≠ b!", pass: false, verdict: "BLOCKED", reason: "first (1, 2) = 1 ≠ 2 = first (2, 1) — breaks soundness!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Try dropping different operations into the Unordered Pouch shape sorter — only order-blind functions snap into `Quotient.lift`!",
            durationMs: 3000,
            highlightCode: "def uSum : UProd Nat → Nat := Quotient.lift (fun p => p.1 + p.2) ...",
            leanCheck:
              "def uEqvB2 (p q : Nat × Nat) : Prop := (p.1 = q.1 ∧ p.2 = q.2) ∨ (p.1 = q.2 ∧ p.2 = q.1)\nlocal instance : Setoid (Nat × Nat) where\n  r := uEqvB2\n  iseqv := ⟨fun _ => .inl ⟨rfl, rfl⟩, fun h => h.elim (fun ⟨h1, h2⟩ => .inl ⟨h1.symm, h2.symm⟩) (fun ⟨h1, h2⟩ => .inr ⟨h2.symm, h1.symm⟩), by intro ⟨a1, a2⟩ ⟨b1, b2⟩ ⟨c1, c2⟩ h1 h2; rcases h1 with ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩ <;> rcases h2 with ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩ <;> simp [uEqvB2]⟩\ndef uSumB2 : Quotient (inferInstance : Setoid (Nat × Nat)) → Nat :=\n  Quotient.lift (fun p => p.1 + p.2) (by intro ⟨a1, a2⟩ ⟨b1, b2⟩ h; rcases h with ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩; rfl; exact Nat.add_comm _ _)\nexample : uSumB2 (Quotient.mk _ (2, 5)) = 7 := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "Quotient.lift Pouch Slot",
              slotShape: "diamond",
              slotType: "Respects (a, b) ≈ (b, a)",
              slotHint: "Click an operation to test if it fits!",
              role: "proof",
              pegs: [
                { id: "p1", label: "a + b", typeName: "Commutative", fits: true, reaction: "Fits! 2 + 5 = 5 + 2!", selected: true },
                { id: "p2", label: "max a b", typeName: "Symmetric", fits: true, reaction: "Fits! max 2 5 = max 5 2!" },
                { id: "p3", label: "a - b", typeName: "Order-dependent", fits: false, reaction: "BONK! 5 - 2 ≠ 2 - 5!" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "`Quotient.sound` turns `(a, b) ≈ (b, a)` into `⟦(a, b)⟧ = ⟦(b, a)⟧`, AND `Quotient.exact` goes backwards — proving equivalence back from equality!",
            durationMs: 2800,
            highlightCode: "example (a b : Nat) : ⟦(a, b)⟧ = ⟦(b, a)⟧ := Quotient.sound (.inr ⟨rfl, rfl⟩)",
            leanCheck:
              "def uEqvB3 (p q : Nat × Nat) : Prop := (p.1 = q.1 ∧ p.2 = q.2) ∨ (p.1 = q.2 ∧ p.2 = q.1)\nlocal instance : Setoid (Nat × Nat) where\n  r := uEqvB3\n  iseqv := ⟨fun _ => .inl ⟨rfl, rfl⟩, fun h => h.elim (fun ⟨h1, h2⟩ => .inl ⟨h1.symm, h2.symm⟩) (fun ⟨h1, h2⟩ => .inr ⟨h2.symm, h1.symm⟩), by intro ⟨a1, a2⟩ ⟨b1, b2⟩ ⟨c1, c2⟩ h1 h2; rcases h1 with ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩ <;> rcases h2 with ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩ <;> simp [uEqvB3]⟩\nexample (p q : Nat × Nat) (h : Quotient.mk (inferInstance : Setoid (Nat × Nat)) p = Quotient.mk _ q) : p ≈ q := Quotient.exact h",
            visual: {
              template: "balance-scale",
              title: "TWO-WAY QUOTIENT BRIDGE",
              leftPan: { label: "Setoid Relation", expr: "(a, b) ≈ (b, a)" },
              rightPan: { label: "True Equality", expr: "{a, b} = {b, a}" },
              initialTilt: "balanced",
              steps: [
                { id: "q1", buttonLabel: "Quotient.sound", leftExpr: "(a, b) ≈ (b, a)", rightExpr: "{a, b} = {b, a}", tilt: "balanced", rule: "Forward (→)", note: "Turns equivalence into true equality!" },
                { id: "q2", buttonLabel: "Quotient.exact", leftExpr: "{a, b} = {b, a}", rightExpr: "(a, b) ≈ (b, a)", tilt: "balanced", rule: "Backward (←)", note: "Recovers equivalence from equality!" }
              ],
              stamp: "sound ↔ exact ✓"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Building a Canonical Unordered Type Where `.equals()` Is Real `=`",
        takeaway:
          "In Java/Python, `equals()` is an honor-system method that can easily break invariants (`hashCode` mismatch); Lean's `Setoid` + `Quotient.lift` forces EVERY method on `UProd` to prove it respects `≈` at compile time!",
        analogy: {
          world: "Verified Canonical Value Object",
          setting:
            "Instead of hoping callers never inspect internal ordering of a `Set`/`UnorderedPair`, `Quotient` seals the representation so ONLY invariant-respecting methods can even compile!",
          icon: "scanner",
          bridge: [
            { realLife: "Custom `equals()` contract", inLean: "`Setoid` (`Equivalence r`)", familiar: "Refl + Symm + Trans proved!" },
            { realLife: "Sealed canonical type", inLean: "`Quotient s`", familiar: "Private internal order" },
            { realLife: "Compile-time method gate", inLean: "`Quotient.lift`", familiar: "Blocks representation leaks!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Verified Encapsulation",
            caption:
              "Watch `Quotient.lift` enforce encapsulation mathematically: `contains` passes because it's order-independent, while `getFirst` is statically impossible!",
            durationMs: 2800,
            highlightCode: "def mem (x : α) : UProd α → Prop :=\n  Quotient.lift (fun p => x = p.1 ∨ x = p.2) mem_respects",
            leanCheck:
              "def uEqvO1 {α : Type} (p q : α × α) : Prop := (p.1 = q.1 ∧ p.2 = q.2) ∨ (p.1 = q.2 ∧ p.2 = q.1)\nlocal instance {α : Type} : Setoid (α × α) where\n  r := uEqvO1\n  iseqv := ⟨fun _ => .inl ⟨rfl, rfl⟩, fun h => h.elim (fun ⟨h1, h2⟩ => .inl ⟨h1.symm, h2.symm⟩) (fun ⟨h1, h2⟩ => .inr ⟨h2.symm, h1.symm⟩), by intro ⟨a1, a2⟩ ⟨b1, b2⟩ ⟨c1, c2⟩ h1 h2; rcases h1 with ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩ <;> rcases h2 with ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩ <;> simp [uEqvO1]⟩\ndef memO1 {α : Type} (x : α) : Quotient (inferInstance : Setoid (α × α)) → Prop :=\n  Quotient.lift (fun p => x = p.1 ∨ x = p.2) (by intro ⟨a1, a2⟩ ⟨b1, b2⟩ h; rcases h with ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩; rfl; exact propext Or.comm)\nexample : memO1 2 (Quotient.mk _ (1, 2)) := .inr rfl",
            funTip:
              "At runtime, `Quotient.mk'` has ZERO overhead — it's represented identically to the underlying pair `(a, b)` with all proofs erased!",
            visual: {
              template: "bouncer-gate",
              title: "ENCAPSULATION PROOF GATE",
              gateRule: "Method must prove `a ≈ b → f a = f b`",
              visitors: [
                { id: "ov1", name: "contains(x)", badge: "Or.comm + propext", pass: true, verdict: "APPROVED", reason: "Proved invariant under pair swap!" },
                { id: "ov2", name: "getFirst()", badge: "Leaks order!", pass: false, verdict: "DENIED", reason: "Impossible to prove a = b for arbitrary pairs!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Test which methods can legally be exposed on an unordered pair via the shape sorter.",
            durationMs: 3000,
            highlightCode: "def prodVal : UProd Nat → Nat := Quotient.lift (fun p => p.1 * p.2) ...",
            leanCheck:
              "def uEqvO2 (p q : Nat × Nat) : Prop := (p.1 = q.1 ∧ p.2 = q.2) ∨ (p.1 = q.2 ∧ p.2 = q.1)\nlocal instance : Setoid (Nat × Nat) where\n  r := uEqvO2\n  iseqv := ⟨fun _ => .inl ⟨rfl, rfl⟩, fun h => h.elim (fun ⟨h1, h2⟩ => .inl ⟨h1.symm, h2.symm⟩) (fun ⟨h1, h2⟩ => .inr ⟨h2.symm, h1.symm⟩), by intro ⟨a1, a2⟩ ⟨b1, b2⟩ ⟨c1, c2⟩ h1 h2; rcases h1 with ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩ <;> rcases h2 with ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩ <;> simp [uEqvO2]⟩\ndef prodO2 : Quotient (inferInstance : Setoid (Nat × Nat)) → Nat :=\n  Quotient.lift (fun p => p.1 * p.2) (by intro ⟨a1, a2⟩ ⟨b1, b2⟩ h; rcases h with ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩; rfl; exact Nat.mul_comm _ _)\nexample : prodO2 (Quotient.mk _ (3, 4)) = 12 := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "UProd Public API Slot",
              slotShape: "hex",
              slotType: "Swap-invariant method",
              slotHint: "Click to check if the method compiles!",
              role: "proof",
              pegs: [
                { id: "op1", label: "p.1 * p.2", typeName: "Nat.mul_comm", fits: true, reaction: "Compiles! Order-blind product!", selected: true },
                { id: "op2", label: "p.1 / p.2", typeName: "Non-symmetric", fits: false, reaction: "BONK! 6/2 ≠ 2/6 — rejected!" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Computing `uSum ⟦(2, 5)⟧` still reduces directly by `rfl` thanks to `Quot.lift`'s built-in computation rule!",
            durationMs: 2800,
            highlightCode: "Quotient.lift f h ⟦x⟧  ≡  f x   -- definitional rfl!",
            leanCheck:
              "example {α β : Type} [s : Setoid α] (f : α → β) (h : ∀ a b, a ≈ b → f a = f b) (x : α) :\n    Quotient.lift f h (Quotient.mk _ x) = f x := rfl",
            visual: {
              template: "balance-scale",
              title: "ZERO-COST COMPUTATION RULE",
              leftPan: { label: "Lifted Call", expr: "lift f h ⟦x⟧" },
              rightPan: { label: "Direct Call", expr: "f x" },
              initialTilt: "balanced",
              steps: [
                { id: "o3s", buttonLabel: "Check rfl", leftExpr: "f x", rightExpr: "f x", tilt: "balanced", rule: "Quot.lift β", note: "Reduces directly to f x with zero wrapper overhead!" }
              ],
              stamp: "rfl ✓"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Idiomatic `Setoid` + `Quotient.mk'` + `Quotient.lift` + `Quotient.exact`",
        takeaway:
          "Wrap an equivalence relation in a `Setoid` instance, build canonical values with `⟦x⟧` (`Quotient.mk'`), define total operations via `Quotient.lift`, and invert `Quotient.sound` cleanly via `Quotient.exact`!",
        analogy: {
          world: "Quotient Type API Pipeline",
          setting:
            "Genuine quotient types (impossible in Haskell/OCaml without losing real `=`!) built natively into Lean's kernel.",
          icon: "scanner",
          bridge: [
            { realLife: "Equivalence class", inLean: "`Setoid α` (`≈`)", familiar: "Verified refl/symm/trans" },
            { realLife: "Quotient intro", inLean: "`⟦(a, b)⟧` (`Quotient.mk'`)", familiar: "Canonical representative" },
            { realLife: "Quotient elim", inLean: "`Quotient.lift` & `Quotient.ind`", familiar: "Well-defined morphisms" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Setoid Pipeline",
            caption:
              "Check which functions pass `Quotient.lift` on unordered pairs — every lifted map MUST prove `a ≈ b → f a = f b`!",
            durationMs: 2800,
            highlightCode: "def UProd (α : Type) := Quotient (uProdSetoid α)",
            leanCheck:
              "def uEqvF1 {α : Type} (p q : α × α) : Prop := (p.1 = q.1 ∧ p.2 = q.2) ∨ (p.1 = q.2 ∧ p.2 = q.1)\nlocal instance {α : Type} : Setoid (α × α) where\n  r := uEqvF1\n  iseqv := ⟨fun _ => .inl ⟨rfl, rfl⟩, fun h => h.elim (fun ⟨h1, h2⟩ => .inl ⟨h1.symm, h2.symm⟩) (fun ⟨h1, h2⟩ => .inr ⟨h2.symm, h1.symm⟩), by intro ⟨a1, a2⟩ ⟨b1, b2⟩ ⟨c1, c2⟩ h1 h2; rcases h1 with ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩ <;> rcases h2 with ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩ <;> simp [uEqvF1]⟩\nexample {α : Type} (a b : α) : Quotient.mk (inferInstance : Setoid (α × α)) (a, b) = Quotient.mk _ (b, a) := Quotient.sound (Or.inr ⟨rfl, rfl⟩)",
            funTip:
              "`Quotient` is built right on top of primitive `Quot` — requiring a proved `Equivalence` (`Setoid`) unlocks `Quotient.exact` (`⟦a⟧ = ⟦b⟧ → a ≈ b`), which general `Quot` does not have!",
            visual: {
              template: "bouncer-gate",
              title: "QUOTIENT UNIVERSAL PROPERTY",
              gateRule: "Morphism factors through UProd iff it respects ≈",
              visitors: [
                { id: "fv1", name: "mem x", badge: "Respects ≈ ✓", pass: true, verdict: "FACTORS", reason: "Unique morphism UProd α → Prop!" },
                { id: "fv2", name: "Prod.fst", badge: "Violates ≈", pass: false, verdict: "FAILS", reason: "Does not respect (a, b) ≈ (b, a)!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Use `Quotient.ind` to prove properties of ALL unordered pairs by checking an arbitrary representative `⟦(a, b)⟧`!",
            durationMs: 3000,
            highlightCode: "example (u : UProd α) : ∃ a b, u = ⟦(a, b)⟧ := Quotient.ind (fun ⟨a, b⟩ => ⟨a, b, rfl⟩) u",
            leanCheck:
              "example {α : Type} [s : Setoid α] (q : Quotient s) : ∃ x, q = Quotient.mk s x :=\n  Quotient.ind (motive := fun q => ∃ x, q = Quotient.mk s x) (fun x => ⟨x, rfl⟩) q",
            visual: {
              template: "shape-sorter",
              slotTitle: "Quotient Eliminators",
              slotShape: "pill",
              slotType: "Data vs Prop elimination",
              slotHint: "Compare lift (data) vs ind (Prop)!",
              role: "proof",
              pegs: [
                { id: "fp1", label: "Quotient.ind", typeName: "Target in Prop", fits: true, reaction: "Zero side condition needed — proof irrelevance!", selected: true },
                { id: "fp2", label: "Quotient.lift", typeName: "Target in Type", fits: true, reaction: "Requires `∀ a b, a ≈ b → f a = f b`!" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "And `Quotient.liftOn₂` lifts binary functions (like adding two rationals or unioning two pairs) cleanly in one call!",
            durationMs: 2800,
            highlightCode: "#check @Quotient.lift₂\n#check @Quotient.exact",
            leanCheck: "#check @Quotient.lift₂\n#check @Quotient.exact\n#check @Quotient.ind₂",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "q1", label: "Quotient.sound", typeBadge: "≈ → =", value: "Intro eq", role: "type", highlight: true },
                { id: "q2", label: "Quotient.exact", typeBadge: "= → ≈", value: "Invert eq", role: "proof", highlight: true }
              ],
              callout: "Together they give `⟦a⟧ = ⟦b⟧ ↔ a ≈ b` (`Quotient.eq`)!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Full `Setoid`-to-`Quotient` Pipeline Yielding Genuine Leibniz Equality",
        takeaway:
          "Unlike Coq's setoid hell (carrying `≈` everywhere manually), Lean's kernel `Quot` + `Setoid` yields genuine Leibniz equality `{a, b} = {b, a}` with `Quotient.sound`, `Quotient.exact`, `Quotient.lift₂`, and `Quotient.ind₂`!",
        analogy: {
          world: "Effective Kernel Quotients",
          setting:
            "`Quotient.exact` (proved from `propext` + `Quot.lift`!) proves Lean's quotients are effective: `⟦a⟧ = ⟦b⟧ ↔ a ≈ b`!",
          icon: "scanner",
          bridge: [
            { realLife: "Coq setoids", inLean: "Kernel `Quotient` (`=`!)", familiar: "Real Leibniz `Eq`, not `≈`" },
            { realLife: "Effectiveness", inLean: "`Quotient.exact`", familiar: "Proved via `Quot.lift` + `propext`" },
            { realLife: "Binary lifting", inLean: "`Quotient.lift₂` / `ind₂`", familiar: "Clean ℚ / ℝ arithmetic" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Effective Quotients",
            caption:
              "Verify the exactness biconditional `Quotient.eq : ⟦a⟧ = ⟦b⟧ ↔ a ≈ b` — why Lean's `Setoid` quotients are effective without extra axioms!",
            durationMs: 2800,
            highlightCode: "example [Setoid α] (a b : α) : (⟦a⟧ = ⟦b⟧) ↔ a ≈ b := Quotient.eq",
            leanCheck: "example {α : Type} [s : Setoid α] (a b : α) : (Quotient.mk s a = Quotient.mk s b) ↔ a ≈ b := ⟨Quotient.exact, Quotient.sound⟩",
            funTip:
              "How is `Quotient.exact` proved without adding a new axiom? Lift the `Prop`-valued function `fun y => a ≈ y` using `propext` + symmetry + transitivity, then transport `a ≈ a` along `⟦a⟧ = ⟦b⟧`!",
            visual: {
              template: "balance-scale",
              title: "EFFECTIVENESS (Quotient.eq)",
              leftPan: { label: "Leibniz Eq", expr: "⟦a⟧ = ⟦b⟧" },
              rightPan: { label: "Setoid Rel", expr: "a ≈ b" },
              initialTilt: "balanced",
              steps: [
                { id: "pe1", buttonLabel: "Quotient.exact", leftExpr: "⟦a⟧ = ⟦b⟧", rightExpr: "a ≈ b", tilt: "balanced", rule: "Lift (a ≈ ·) + propext", note: "Proved purely from Quot.lift + propext!" }
              ],
              stamp: "Effective ✓"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Check the well-definedness gate for `Quotient.lift` vs `Quotient.ind`!",
            durationMs: 3000,
            highlightCode: "example [Setoid α] (P : Quotient _ → Prop) (h : ∀ a, P ⟦a⟧) (q) : P q := Quotient.ind h q",
            leanCheck: "example {α : Type} [Setoid α] (P : Quotient (inferInstance : Setoid α) → Prop) (h : ∀ a, P (Quotient.mk _ a)) (q) : P q := Quotient.ind h q",
            visual: {
              template: "bouncer-gate",
              title: "ELIMINATION SIDE CONDITIONS",
              gateRule: "Type target needs respect proof; Prop target is free!",
              visitors: [
                { id: "pv1", name: "Quotient.ind (→ Prop)", badge: "Proof irrelevant", pass: true, verdict: "FREE", reason: "Proof irrelevance discharges compatibility automatically!" },
                { id: "pv2", name: "Unproved map (→ Type)", badge: "Missing resp", pass: false, verdict: "REFUSED", reason: "Data maps MUST supply `∀ a b, a ≈ b → f a = f b`!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "With `Quotient.mk'`, `rw` works directly on unordered pairs `{a, b}` without ever defining custom `Proper` morphisms!",
            durationMs: 2800,
            highlightCode: "example [Setoid α] (P : Quotient _ → Prop) (h : a ≈ b) (ha : P ⟦a⟧) : P ⟦b⟧ :=\n  Quotient.sound h ▸ ha",
            leanCheck:
              "example {α : Type} [Setoid α] {a b : α} (P : Quotient (inferInstance : Setoid α) → Prop) (h : a ≈ b) (ha : P (Quotient.mk _ a)) : P (Quotient.mk _ b) :=\n  Quotient.sound h ▸ ha",
            visual: {
              template: "proof-board",
              scopeLabel: "Direct Leibniz Transport",
              hypotheses: [
                { name: "h", type: "a ≈ b", used: true },
                { name: "ha", type: "P ⟦a⟧", used: true }
              ],
              tactic: { name: "exact Quotient.sound h ▸ ha", active: true },
              goals: [{ expr: "P ⟦b⟧", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #63 — Ch. 12: Axiom of Choice (`Classical.choice`) & `noncomputable`
   * ========================================================================= */
  {
    id: "tpil4-axioms-choice-noncomputable",
    conceptTag: "Choice & noncomputable",
    summary:
      "`Inhabited α` hands you an actual runnable spare key (`default : α`); `Nonempty α` is just a blinking motion sensor saying 'someone is inside!' `Classical.choice` pulls an element from that sensor — awesome for math, impossible for a CPU, so Lean stamps `noncomputable`!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Axioms-and-Computation/",
      sectionId: "choice",
      quoteExact:
        "Given only the assertion h that α is nonempty, choice h magically produces an element of α. Of course, this blocks any meaningful computation",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Motion Sensor (`Nonempty`) vs Spare Key (`Inhabited`) + `noncomputable`",
        takeaway:
          "`Inhabited α` gives your CPU a real spare key (`0`, `false`) it can run! `Nonempty α` is just a blinking motion sensor saying 'not empty!' `Classical.choice` magically grabs an item from that light — great for math proofs, so Lean tags it `noncomputable` to protect runnable programs!",
        analogy: {
          world: "Motion Sensor vs Spare Key",
          setting:
            "A blinking green light (`Nonempty`) tells you the room isn't empty, NOT who is inside! `Classical.choice` teleports an occupant out for math reasoning — and stamps `noncomputable` so your CPU never tries to run magic!",
          icon: "lock",
          bridge: [
            { realLife: "Real spare key in hand", inLean: "`Inhabited α : Type` (runnable!)" },
            { realLife: "Blinking motion sensor", inLean: "`Nonempty α : Prop` (erased!)" },
            { realLife: "Magic math teleport", inLean: "`Classical.choice` → `noncomputable`" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Compare the Spare Key (`Inhabited`) against the Motion Sensor + Choice (`Nonempty` + `Classical.choice`) on the ledger!",
            durationMs: 2800,
            highlightCode:
              "noncomputable def magicPick {α : Type} (h : Nonempty α) : α :=\n  Classical.choice h",
            leanCheck:
              "noncomputable def magicPickB1 {α : Type} (h : Nonempty α) : α := Classical.choice h\nexample : (default : Nat) = 0 := rfl",
            funTip:
              "Of Lean's 3 axioms (`propext`, `Quot.sound`, `Classical.choice`), ONLY `Classical.choice` blocks code generation — that's why Lean explicitly asks you to write `noncomputable`!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "SPARE KEY VS MOTION SENSOR",
              toggleA: "Inhabited α (Key)",
              toggleB: "Nonempty α (Sensor)",
              items: [
                { id: "c1", label: "Inhabited α (Spare Key)", detail: "Stores actual value `default : α` — runs on CPU!", badge: "Computable", active: true },
                { id: "c2", label: "Nonempty α + Choice", detail: "Erased Prop sensor — math oracle only, needs `noncomputable`!", badge: "noncomputable" }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Turn the dial between `Inhabited`, `Classical.choice`, and `Classical.choose` (extracting a witness from `∃ x, P x`)!",
            durationMs: 3000,
            highlightCode:
              "noncomputable def witness (h : ∃ n : Nat, n > 5) : Nat :=\n  Classical.choose h",
            leanCheck:
              "noncomputable def witnessB2 (h : ∃ n : Nat, n > 5) : Nat := Classical.choose h\nexample (h : ∃ n : Nat, n > 5) : witnessB2 h > 5 := Classical.choose_spec h",
            visual: {
              template: "dependent-dial",
              title: "THREE WAYS TO GET A VALUE",
              signature: "Computable vs Classical Oracle",
              inputParam: "Source",
              cases: [
                { id: "d1", inputValue: "Inhabited α", resultingType: "default : α", sampleOutput: "Runs with #eval!", note: "Concrete value ready for your CPU!", role: "value", selected: true },
                { id: "d2", inputValue: "Classical.choice", resultingType: "Nonempty α → α", sampleOutput: "noncomputable", note: "Math-only teleport out of an erased Prop!", role: "prop" },
                { id: "d3", inputValue: "Classical.choose", resultingType: "(∃ x, P x) → α", sampleOutput: "+ choose_spec : P (choose h)", note: "Picks a math witness satisfying P (also noncomputable)!", role: "proof" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Watch the safety guardrail: if you forget `noncomputable` on a definition calling `Classical.choice`, Lean stops you immediately so broken code never ships!",
            durationMs: 2800,
            highlightCode: "#guard_msgs (drop error) in\ndef oops (h : Nonempty Nat) : Nat := Classical.choice h",
            leanCheck: "#guard_msgs (drop error) in\ndef oopsB3 (h : Nonempty Nat) : Nat := Classical.choice h",
            visual: {
              template: "bouncer-gate",
              title: "CODE-GENERATOR SAFETY GUARDRAIL",
              gateRule: "Calls to Classical.choice require `noncomputable`",
              visitors: [
                { id: "v1", name: "noncomputable def f", badge: "Tagged honestly", pass: true, verdict: "ALLOWED", reason: "Safe for mathematical definitions & proofs!" },
                { id: "v2", name: "def oops := choice h", badge: "Missing tag!", pass: false, verdict: "STOPPED", reason: "Compiler refuses to emit machine code for an axiom!" }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compiler Firewall: Why `noncomputable def` Protects Production Binaries",
        takeaway:
          "`noncomputable` is a compiler-enforced taint tag: any data function that depends on `Classical.choice` / `Classical.choose` cannot be invoked from runnable `main` — guaranteeing your executable never calls an uncomputable mathematical oracle!",
        analogy: {
          world: "Compile-Time Runnable vs Spec Firewall",
          setting:
            "Like separating executable code from mathematical specifications: proofs can freely call `Classical.choose`, while compiled binaries stay 100% computable!",
          icon: "lock",
          bridge: [
            { realLife: "Executable default", inLean: "`Inhabited α`", familiar: "Runnable factory `Default()`" },
            { realLife: "Spec-only witness", inLean: "`Classical.choose h`", familiar: "Non-executable math oracle" },
            { realLife: "Taint firewall", inLean: "`noncomputable def`", familiar: "Blocks `#eval` / `main` calls!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Spec vs Runtime",
            caption:
              "Compare runnable `Inhabited` vs spec-only `noncomputable` on the ledger!",
            durationMs: 2800,
            highlightCode: "noncomputable def pickRoot (h : ∃ x : Nat, x * x = 9) : Nat := Classical.choose h",
            leanCheck:
              "noncomputable def pickRootO1 (h : ∃ x : Nat, x * x = 9) : Nat := Classical.choose h\nexample (h : ∃ x : Nat, x * x = 9) : pickRootO1 h * pickRootO1 h = 9 := Classical.choose_spec h",
            funTip:
              "Notice `theorem`s NEVER need `noncomputable` because proofs live in `Prop` and are completely erased before compilation!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "EXECUTABLE VS SPEC-ONLY FIREWALL",
              items: [
                { id: "ol1", label: "Computable def", detail: "Compiles to C/LLVM binary — safe in `main` & `#eval`!", badge: "Runnable", active: true },
                { id: "ol2", label: "noncomputable def", detail: "Valid for math specs/proofs — blocked from `main`!", badge: "Spec Only" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect how `Classical.choose` + `Classical.choose_spec` work together as a pair in math specifications.",
            durationMs: 3000,
            highlightCode: "let x := Classical.choose h\nhave hx : P x := Classical.choose_spec h",
            leanCheck:
              "example (P : Nat → Prop) (h : ∃ x, P x) : P (Classical.choose h) := Classical.choose_spec h",
            visual: {
              template: "dependent-dial",
              title: "CHOOSE + CHOOSE_SPEC PAIR",
              signature: "From h : ∃ x, P x",
              inputParam: "Helper",
              cases: [
                { id: "od1", inputValue: "Classical.choose h", resultingType: "α (data)", sampleOutput: "The witness `x`", note: "Extracts an element from `∃ x, P x` (noncomputable).", role: "type", selected: true },
                { id: "od2", inputValue: "Classical.choose_spec h", resultingType: "P (choose h)", sampleOutput: "Proof `P x`!", note: "Certifies that the chosen element satisfies `P`!", role: "proof" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Remember: if you want a RUNNABLE witness, use a Sigma type `{ x : Nat // P x }` (`Subtype`) instead of erased `∃ x, P x`!",
            durationMs: 2800,
            highlightCode: "def realWitness : { n : Nat // n > 5 } := ⟨7, by decide⟩\n#eval realWitness.val  -- 7 (100% computable!)",
            leanCheck:
              "def realWitnessO3 : { n : Nat // n > 5 } := ⟨7, by decide⟩\nexample : realWitnessO3.val = 7 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "s", label: "{ x // P x }", typeBadge: "Type (Computable!)", value: "x = 7 runnable!", role: "value", highlight: true },
                { id: "e", label: "∃ x, P x", typeBadge: "Prop (Erased)", value: "Needs noncomputable", role: "prop" }
              ],
              callout: "Carry data in Type (`Subtype`/`Sigma`) whenever your program needs to run it!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Crossing the `Prop → Type` Erasure Barrier (`choice` & `indefiniteDescription`)",
        takeaway:
          "Ordinarily, Lean forbids extracting data from erased `Prop` (`Nonempty α`, `∃ x, P x`). `Classical.choice` explicitly crosses `Prop → Type`, yielding `Classical.indefiniteDescription`, `choose`, and Hilbert's `epsilon` — at the cost of `noncomputable`!",
        analogy: {
          world: "One-Way Erasure Barrier Bridge",
          setting:
            "Everything inside `Prop` has zero runtime representation; crossing from `Nonempty α : Prop` back to `α : Type` is a pure mathematical axiom.",
          icon: "lock",
          bridge: [
            { realLife: "Erased witness", inLean: "`Nonempty α : Prop`", familiar: "Truncated `∥α∥`" },
            { realLife: "Axiomatic un-truncation", inLean: "`Classical.choice : Nonempty α → α`", familiar: "Breaks extraction!" },
            { realLife: "Choice on `∃`", inLean: "`Classical.indefiniteDescription`", familiar: "`(∃ x, P x) → { x // P x }`" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Erasure Barrier",
            caption:
              "Inspect `Nonempty α` (propositional truncation `∥α∥` in `Prop`) vs `Inhabited α` (pointed type in `Type`).",
            durationMs: 2800,
            highlightCode: "axiom Classical.choice {α : Sort u} : Nonempty α → α",
            leanCheck:
              "example {α : Type} [Inhabited α] : Nonempty α := ⟨default⟩\nnoncomputable example {α : Type} (h : Nonempty α) : Inhabited α := ⟨Classical.choice h⟩",
            funTip:
              "`Inhabited α → Nonempty α` is 100% computable (just forget which element you had!), whereas the reverse `Nonempty α → Inhabited α` requires `Classical.choice`!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "ASYMMETRY OF TRUNCATION",
              items: [
                { id: "fl1", label: "Inhabited α → Nonempty α", detail: "Forget the witness — 100% constructive & computable!", badge: "Computable", active: true },
                { id: "fl2", label: "Nonempty α → Inhabited α", detail: "Conjure a witness out of thin air — requires Classical.choice!", badge: "noncomputable" }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Turn the dial to see how `Classical.indefiniteDescription` upgrades `∃ x, P x` into a noncomputable `{ x // P x }`!",
            durationMs: 3000,
            highlightCode: "noncomputable def toSub {P : α → Prop} (h : ∃ x, P x) : { x // P x } :=\n  Classical.indefiniteDescription P h",
            leanCheck:
              "noncomputable def toSubF2 {α : Type} {P : α → Prop} (h : ∃ x, P x) : { x // P x } :=\n  Classical.indefiniteDescription P h",
            visual: {
              template: "dependent-dial",
              title: "CLASSICAL CHOICE COMBINATORS",
              signature: "Derived from Classical.choice",
              inputParam: "Combinator",
              cases: [
                { id: "fd1", inputValue: "indefiniteDescription", resultingType: "(∃ x, P x) → { x // P x }", sampleOutput: "⟨x, hx⟩", note: "Converts erased `∃` into noncomputable `Subtype`!", role: "type", selected: true },
                { id: "fd2", inputValue: "Classical.epsilon", resultingType: "[Nonempty α] → (α → Prop) → α", sampleOutput: "Hilbert's ε", note: "Picks a satisfying x if one exists, else any element!", role: "proof" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Because `Classical.choice` works on ANY `Nonempty` type, it even builds a global well-defined left-inverse for any injective function!",
            durationMs: 2800,
            highlightCode: "#check @Classical.epsilon\n#check @Classical.epsilon_spec",
            leanCheck: "#check @Classical.epsilon\n#check @Classical.epsilon_spec",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "ep", label: "Hilbert ε", typeBadge: "Classical.epsilon", value: "Total selector on Nonempty α", role: "proof", highlight: true }
              ],
              callout: "Built cleanly on top of a single axiom: Classical.choice!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "`Nonempty`, `Inhabited`, `Classical.choice` & Code-Generation Boundary",
        takeaway:
          "Of Lean's 3 axioms (`propext`, `Quot.sound`, `Classical.choice`), ONLY `Classical.choice` prevents code generation because it violates `Prop` erasure — cleanly isolated by the compiler's `noncomputable` checker!",
        analogy: {
          world: "Axiom #3: Constructive Extraction Boundary",
          setting:
            "Compare with Coq's `IndefiniteDescription` / Isabelle's Hilbert `SOME`: Lean's `Classical.choice : Nonempty α → α` is strong choice on `Sort u`, cleanly separated from executable code.",
          icon: "lock",
          bridge: [
            { realLife: "Pointed type", inLean: "`Inhabited α : Type u`", familiar: "Executable default" },
            { realLife: "Propositional truncation", inLean: "`Nonempty α : Prop`", familiar: "Coq `inhabited` vs `nonempty`" },
            { realLife: "Strong choice axiom", inLean: "`Classical.choice`", familiar: "Isabelle `SOME` / Coq `Epsilon`" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. The 3-Axiom Audit",
            caption:
              "Inspect Lean's 3 axioms on the ledger: why `propext` and `Quot.sound` live purely in `Prop` (computable-friendly), while `Classical.choice` crosses into `Sort u` (`noncomputable`)!",
            durationMs: 2800,
            highlightCode: "noncomputable def chooseInh {α : Type} (h : Nonempty α) : α := Classical.choice h",
            leanCheck:
              "noncomputable def chooseInhP1 {α : Type} (h : Nonempty α) : α := Classical.choice h",
            funTip:
              "Even in `Prop`, a theorem using `Classical.choice` (via `Classical.em` or `by_contra`) stays completely erased — ZERO `noncomputable` keyword needed on `theorem`!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "LEAN'S 3 STANDARD AXIOMS",
              items: [
                { id: "pl1", label: "propext & Quot.sound", detail: "Return values in `Prop` (Eq) — erased, never block codegen!", badge: "Prop-valued", active: true },
                { id: "pl2", label: "Classical.choice", detail: "Returns value in `Sort u` — ONLY axiom requiring `noncomputable`!", badge: "Sort u" }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Dial through `Classical.choice`, `Classical.indefiniteDescription`, and `Classical.choose` to see how each derives from the one primitive axiom.",
            durationMs: 3000,
            highlightCode: "example (P : Nat → Prop) (h : ∃ x, P x) : ∃ x, P x := ⟨Classical.choose h, Classical.choose_spec h⟩",
            leanCheck: "example (P : Nat → Prop) (h : ∃ x, P x) : ∃ x, P x := ⟨Classical.choose h, Classical.choose_spec h⟩",
            visual: {
              template: "dependent-dial",
              title: "CHOICE HIERARCHY IN INIT",
              signature: "Derived from Classical.choice",
              inputParam: "Principle",
              cases: [
                { id: "pd1", inputValue: "Classical.choice", resultingType: "Nonempty α → α", sampleOutput: "Primitive axiom", note: "Single axiom in Lean Core.", role: "prop", selected: true },
                { id: "pd2", inputValue: "indefiniteDescription", resultingType: "(∃ x, P x) → { x // P x }", sampleOutput: "Theorem!", note: "Applies choice to `Nonempty { x // P x }`!", role: "type" },
                { id: "pd3", inputValue: "Classical.em", resultingType: "p ∨ ¬p", sampleOutput: "Diaconescu theorem!", note: "Even Excluded Middle is derived from choice!", role: "proof" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Notice `Nonempty { x // P x }` follows from `∃ x, P x` purely inside `Prop` (eliminating `Exists` into `Nonempty`), and THEN `Classical.choice` lifts it to `{ x // P x }`!",
            durationMs: 2800,
            highlightCode: "noncomputable def myIndef {P : α → Prop} (h : ∃ x, P x) : { x // P x } :=\n  Classical.choice (let ⟨x, hx⟩ := h; ⟨⟨x, hx⟩⟩)",
            leanCheck:
              "noncomputable def myIndefP3 {α : Type} {P : α → Prop} (h : ∃ x, P x) : { x // P x } :=\n  Classical.choice (let ⟨x, hx⟩ := h; ⟨⟨x, hx⟩⟩)",
            visual: {
              template: "proof-board",
              scopeLabel: "Deriving Indefinite Description",
              hypotheses: [{ name: "h", type: "∃ x, P x", used: true }],
              tactic: { name: "Classical.choice (let ⟨x, hx⟩ := h; ⟨⟨x, hx⟩⟩)", active: true },
              goals: [{ expr: "{ x // P x }", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* =========================================================================
   * #64 — Ch. 12: Diaconescu's Theorem (`Choice ⇒ Excluded Middle`)
   * ========================================================================= */
  {
    id: "tpil4-axioms-diaconescu-em",
    conceptTag: "Diaconescu's Theorem (Choice ⇒ EM)",
    summary:
      "Surprise twist: Lean does NOT even declare Excluded Middle (`p ∨ ¬p`) as an axiom! Diaconescu's theorem PROVES `p ∨ ¬p` in ~20 lines using two clever buckets `U` & `V` plus `Classical.choice`, `propext`, and `funext`!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Axioms-and-Computation/",
      sectionId: "the-law-of-the-excluded-middle",
      quoteExact:
        "Diaconescu's theorem states that the axiom of choice is sufficient to derive the law of excluded middle.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Two-Bucket Magic Trick (How Choice Proves `p ∨ ¬p`!)",
        takeaway:
          "Put `True` in Bucket U, `False` in Bucket V, and IF `p` holds, pour BOTH into BOTH buckets so `U = V`! Now let Choice grab one item `u ∈ U` and `v ∈ V`: either `u = v` (proving `p`!) or `u ≠ v` (proving `¬p`!)!",
        analogy: {
          world: "The Merging Two-Bucket Magic Trick",
          setting:
            "Bucket U holds `True` (plus everything if `p` is true). Bucket V holds `False` (plus everything if `p` is true). Watch what happens when you flip `p`!",
          icon: "scale",
          bridge: [
            { realLife: "Bucket U & Bucket V", inLean: "`U x := x = True ∨ p`, `V x := x = False ∨ p`" },
            { realLife: "If `p` is true, buckets MERGE!", inLean: "`p → U = V` (via `funext` + `propext`)" },
            { realLife: "Compare two picked items", inLean: "`u = v → p` OR `u ≠ v → ¬p`!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Flip the dial between `p` holds vs `p` fails! Watch the two buckets MERGE into one identical bucket when `p` is true, and split apart into `{True}` vs `{False}` when `p` is false!",
            durationMs: 2800,
            highlightCode:
              "let U (x : Prop) := x = True ∨ p\nlet V (x : Prop) := x = False ∨ p\n-- Choice picks u ∈ U and v ∈ V!",
            leanCheck:
              "example (p : Prop) : p ∨ ¬p := Classical.em p",
            funTip:
              "Wait — why can we check `u = v` vs `u ≠ v`? Actually `u` and `v` are propositions (`U u` gives `u = True ∨ p`, `V v` gives `v = False ∨ p`), so case-splitting those two `Or`s immediately splits into `p` OR `(u = True ∧ v = False)` ⇒ `u ≠ v` ⇒ `¬p`!",
            visual: {
              template: "dependent-dial",
              title: "DIACONESCU'S TWO BUCKETS",
              signature: "U x := (x=True ∨ p), V x := (x=False ∨ p)",
              inputParam: "Mystery Claim p",
              cases: [
                {
                  id: "m1",
                  inputValue: "Suppose `p` holds",
                  resultingType: "U = V (MERGED!)",
                  sampleOutput: "choose U = choose V",
                  note: "Both buckets become ALL propositions — so Choice MUST pick the exact same item (`u = v`)!",
                  role: "proof",
                  selected: true
                },
                {
                  id: "m2",
                  inputValue: "Suppose `u ≠ v`",
                  resultingType: "U ≠ V ⇒ ¬p!",
                  sampleOutput: "Proves ¬p!",
                  note: "Since `p` would force `u = v`, seeing `u ≠ v` immediately proves `¬p`!",
                  role: "prop"
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Step the balance scale through Diaconescu's punchline: when `p` holds, `funext` + `propext` make `U = V`, so `choose U = choose V`!",
            durationMs: 3000,
            highlightCode: "have hUV : p → U = V := fun hp => funext fun x => propext ⟨fun _ => .inr hp, fun _ => .inr hp⟩",
            leanCheck:
              "theorem diaconescuB2 (p : Prop) : p ∨ ¬p := by\n  let U (x : Prop) := x = True ∨ p\n  let V (x : Prop) := x = False ∨ p\n  have exU : ∃ x, U x := ⟨True, .inl rfl⟩\n  have exV : ∃ x, V x := ⟨False, .inl rfl⟩\n  let u := Classical.choose exU\n  let v := Classical.choose exV\n  have hu : U u := Classical.choose_spec exU\n  have hv : V v := Classical.choose_spec exV\n  have hne : u ≠ v → ¬p := fun hneq hp => by\n    have hUV : U = V := funext fun x => propext ⟨fun _ => .inr hp, fun _ => .inr hp⟩\n    exact hneq (by dsimp [u, v]; congr)\n  rcases hu with huEq | hp\n  · rcases hv with hvEq | hp\n    · exact .inr (hne (fun h => (huEq.symm.trans (h.trans hvEq)) ▸ trivial))\n    · exact .inl hp\n  · exact .inl hp",
            visual: {
              template: "balance-scale",
              title: "THE MERGING BUCKET PUNCHLINE",
              leftPan: { label: "Bucket U", expr: "U x := x=True ∨ p" },
              rightPan: { label: "Bucket V", expr: "V x := x=False ∨ p" },
              initialTilt: "left",
              steps: [
                { id: "ds1", buttonLabel: "Assume hp : p", leftExpr: "Always True!", rightExpr: "Always True!", tilt: "balanced", rule: "funext + propext", note: "Both buckets become identical: U = V!" },
                { id: "ds2", buttonLabel: "Compare u & v", leftExpr: "choose U", rightExpr: "choose V", tilt: "balanced", rule: "congr", note: "So if u ≠ v, `p` is IMPOSSIBLE ⇒ ¬p!" }
              ],
              stamp: "p ∨ ¬p ✓"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Every classical tool (`Classical.em`, `by_contra`, `Classical.propDecidable`) flows directly out of this one beautiful 15-line proof!",
            durationMs: 2800,
            highlightCode: "example (p : Prop) : ¬¬p → p := Classical.byContradiction",
            leanCheck: "example (p : Prop) : ¬¬p → p := fun h => (Classical.em p).elim id (fun hnp => absurd hnp h)",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "ax", label: "3 Axioms", typeBadge: "choice + propext + Quot", value: "No 4th axiom!", role: "type", highlight: true },
                { id: "em", label: "Classical.em", typeBadge: "Derived Theorem", value: "p ∨ ¬p!", role: "proof", highlight: true }
              ],
              callout: "Excluded Middle is a THEOREM, not an extra axiom in Lean!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Surprising Architecture: Excluded Middle Is a 15-Line Theorem, Not an Axiom!",
        takeaway:
          "Lean's core keeps its trusted axiom list ultra-minimal (3 axioms): Excluded Middle (`Classical.em`), `by_contra`, and `Classical.propDecidable` are all derived theorems via Diaconescu's trick!",
        analogy: {
          world: "Minimal Trusted Kernel Architecture",
          setting:
            "Just like deriving a whole standard library from 3 core primitives, Lean derives classical logic (`em`, `propDecidable`) directly from `choice` + `propext` + `Quot.sound`!",
          icon: "scale",
          bridge: [
            { realLife: "3 core primitives", inLean: "`choice` + `propext` + `Quot.sound`", familiar: "Minimal TCB!" },
            { realLife: "Derived library feature", inLean: "`theorem Classical.em`", familiar: "Not a 4th axiom!" },
            { realLife: "Unlocks classical `if`", inLean: "`Classical.propDecidable`", familiar: "Built from `em` + `choice`" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Minimal TCB",
            caption:
              "Flip the dial to see how `U` and `V` force either `p` or `¬p` using ONLY `choice`, `propext`, and `funext`!",
            durationMs: 2800,
            highlightCode: "#check @Classical.em\n#check @Classical.byContradiction",
            leanCheck:
              "example (p q : Prop) : (p → q) → (¬p ∨ q) := fun h => (Classical.em p).elim (fun hp => .inr (h hp)) .inl",
            funTip:
              "Because `Classical.em` is a theorem, Lean's trusted kernel stays smaller and easier to audit — fewer axioms means smaller attack surface!",
            visual: {
              template: "dependent-dial",
              title: "DIACONESCU CASE SPLIT",
              signature: "U u ∧ V v",
              inputParam: "Branch",
              cases: [
                { id: "od1", inputValue: "Either right branch", resultingType: "hp : p", sampleOutput: "Or.inl hp", note: "If either `U u` or `V v` came from `.inr hp`, we already have `p`!", role: "proof", selected: true },
                { id: "od2", inputValue: "Both left branches", resultingType: "u = True ∧ v = False", sampleOutput: "u ≠ v ⇒ ¬p!", note: "Since `True ≠ False`, `p` can't hold (else `U = V` ⇒ `u = v`)!", role: "prop" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Walk the balance scale showing why `p` forces `U = V`, which contradicts `u = True` and `v = False`!",
            durationMs: 3000,
            highlightCode: "example (p : Prop) (h : ¬¬p) : p := by\n  cases Classical.em p with\n  | inl hp => exact hp\n  | inr hnp => exact absurd hnp h",
            leanCheck:
              "example (p : Prop) (h : ¬¬p) : p := by\n  cases Classical.em p with\n  | inl hp => exact hp\n  | inr hnp => exact absurd hnp h",
            visual: {
              template: "balance-scale",
              title: "WHY u = True AND v = False IMPLIES ¬p",
              leftPan: { label: "If p held", expr: "U = V ⇒ u = v" },
              rightPan: { label: "Observed", expr: "u = True ≠ False = v" },
              initialTilt: "left",
              steps: [
                { id: "os1", buttonLabel: "Combine!", leftExpr: "True = False", rightExpr: "False!", tilt: "balanced", rule: "Contradiction ⇒ ¬p", note: "Closes the second half of `p ∨ ¬p`!" }
              ],
              stamp: "¬p Proved ✓"
            }
          },
          {
            id: "o3",
            stepBadge: "3. In Lean 4",
            caption:
              "Once `Classical.em` is proved, `Classical.propDecidable` immediately follows by combining `em` with `Classical.choice`!",
            durationMs: 2800,
            highlightCode: "noncomputable def myPropDec (p : Prop) : Decidable p :=\n  Classical.choice ((Classical.em p).elim (fun h => ⟨.isTrue h⟩) (fun h => ⟨.isFalse h⟩))",
            leanCheck:
              "noncomputable def myPropDecO3 (p : Prop) : Decidable p :=\n  Classical.choice ((Classical.em p).elim (fun h => ⟨.isTrue h⟩) (fun h => ⟨.isFalse h⟩))",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "c1", label: "Classical.em", typeBadge: "p ∨ ¬p", value: "Prop", role: "prop" },
                { id: "c2", label: "propDecidable", typeBadge: "Decidable p", value: "via choice!", role: "proof", highlight: true }
              ],
              callout: "3 axioms power ALL of classical mathematics in Lean!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Diaconescu's Construction (`U x := x = True ∨ p`, `V x := x = False ∨ p`)",
        takeaway:
          "Define two inhabited predicates `U` (`True ∨ p`) and `V` (`False ∨ p`) on `Prop`. `Classical.choose` picks `u ∈ U`, `v ∈ V`; if `p` holds then `U = V` by `funext`+`propext` forcing `u = v`, whereas `u = True ∧ v = False` gives `u ≠ v` ⇒ `¬p`!",
        analogy: {
          world: "Predicate-Collapse Choice Proof",
          setting:
            "Every single one of Lean's 3 axioms (`Classical.choice`, `propext`, `Quot.sound` via `funext`) plays a starring role in this gem of type theory!",
          icon: "scale",
          bridge: [
            { realLife: "Predicate collapse", inLean: "`p → U = V`", familiar: "Needs `funext` + `propext`!" },
            { realLife: "Extensional choice", inLean: "`U = V → choose U = choose V`", familiar: "Choice respects `=`!" },
            { realLife: "Derived `em`", inLean: "`Classical.em : p ∨ ¬p`", familiar: "Zero extra axioms!" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. All 3 Axioms Unite",
            caption:
              "Step the balance scale to see how `funext`, `propext`, and `Classical.choice` snap together like clockwork!",
            durationMs: 2800,
            highlightCode:
              "let U (x : Prop) := x = True ∨ p\nlet V (x : Prop) := x = False ∨ p\n-- U = V when p holds!",
            leanCheck:
              "example (p : Prop) (hp : p) : (fun x : Prop => x = True ∨ p) = (fun x : Prop => x = False ∨ p) :=\n  funext fun _ => propext ⟨fun _ => .inr hp, fun _ => .inr hp⟩",
            funTip:
              "Notice `choose` MUST be extensional (`U = V → choose U = choose V`) purely by Leibniz's law (`congrArg`) — that's why `choice` + `propext` + `funext` implies `em`!",
            visual: {
              template: "balance-scale",
              title: "THREE AXIOMS IN HARMONY",
              leftPan: { label: "U", expr: "fun x => x=True ∨ p" },
              rightPan: { label: "V", expr: "fun x => x=False ∨ p" },
              initialTilt: "left",
              steps: [
                { id: "fs1", buttonLabel: "funext + propext", leftExpr: "U", rightExpr: "V", tilt: "balanced", rule: "Given hp : p", note: "U and V become literally equal predicates!" },
                { id: "fs2", buttonLabel: "congrArg choose", leftExpr: "u = choose U", rightExpr: "v = choose V", tilt: "balanced", rule: "Leibniz Eq", note: "Same predicate ⇒ same chosen witness u = v!" }
              ],
              stamp: "u = v ✓"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Trace the 4 cases of `(u = True ∨ p)` × `(v = False ∨ p)` on the dial — 3 give `p` directly, and the 4th proves `¬p`!",
            durationMs: 3000,
            highlightCode: "example (h : True = False) : False := h ▸ trivial",
            leanCheck: "example (h : True = False) : False := h ▸ trivial",
            visual: {
              template: "dependent-dial",
              title: "FOUR-CELL CASE TABLE",
              signature: "(u = True ∨ p) × (v = False ∨ p)",
              inputParam: "Cell",
              cases: [
                { id: "fc1", inputValue: "p from U or V", resultingType: "p", sampleOutput: "Or.inl hp", note: "3 of 4 cases already hand us `hp : p`!", role: "proof", selected: true },
                { id: "fc2", inputValue: "u = True ∧ v = False", resultingType: "u ≠ v → ¬p", sampleOutput: "Or.inr hnp", note: "Assuming `hp : p` gives `True = u = v = False` — absurd!", role: "prop" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. In Lean 4",
            caption:
              "Bonus consequence of `Classical.em`: every injective function `f : α → β` on a nonempty domain has a classical left-inverse!",
            durationMs: 2800,
            highlightCode: "noncomputable def invFun [Inhabited α] (f : α → β) (y : β) : α :=\n  open scoped Classical in if h : ∃ x, f x = y then Classical.choose h else default",
            leanCheck:
              "noncomputable def invFunF3 {α β : Type} [Inhabited α] (f : α → β) (y : β) : α :=\n  open scoped Classical in if h : ∃ x, f x = y then Classical.choose h else default",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "inv", label: "invFun f", typeBadge: "Left inverse", value: "Uses em + choose!", role: "proof", highlight: true }
              ],
              callout: "Unlocks standard classical constructions throughout math!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Diaconescu's Landmark Theorem: `Choice + propext + Quot.sound ⊢ em`",
        takeaway:
          "A cornerstone of constructive type theory (Diaconescu 1975): adding extensional Choice (`Classical.choice` + `propext` + `funext`) to intuitionistic CIC inevitably derives Excluded Middle (`Classical.em`)!",
        analogy: {
          world: "Constructive Logic Landmark (1975)",
          setting:
            "You cannot keep logic purely intuitionistic once you accept BOTH extensionality (`propext` + `funext`) AND Choice (`Classical.choice`) — they derive `p ∨ ¬p`!",
          icon: "scale",
          bridge: [
            { realLife: "Diaconescu (1975)", inLean: "`Classical.em` proved in `Init`", familiar: "Topos theory classic!" },
            { realLife: "Extensionality needed", inLean: "`propext` + `funext`", familiar: "Intensional choice alone ⊬ EM" },
            { realLife: "Classical decidability", inLean: "`Classical.propDecidable`", familiar: "Follows from `em` + `choice`" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Complete Proof",
            caption:
              "Verify the entire self-contained Diaconescu derivation right inside Lean 4.36 `Init` — watch `propext`, `funext`, and `Classical.choose` work together!",
            durationMs: 2800,
            highlightCode:
              "theorem diaconescu (p : Prop) : p ∨ ¬p := by\n  let U x := x = True ∨ p; let V x := x = False ∨ p\n  -- p → U = V → choose U = choose V",
            leanCheck:
              "theorem diaconescuP1 (p : Prop) : p ∨ ¬p := by\n  let U : Prop → Prop := fun x => x = True ∨ p\n  let V : Prop → Prop := fun x => x = False ∨ p\n  have exU : ∃ x, U x := ⟨True, .inl rfl⟩\n  have exV : ∃ x, V x := ⟨False, .inl rfl⟩\n  let u := Classical.choose exU\n  let v := Classical.choose exV\n  have hu : U u := Classical.choose_spec exU\n  have hv : V v := Classical.choose_spec exV\n  have hne : u ≠ v → ¬p := fun hneq hp => by\n    have hUV : U = V := funext fun _ => propext ⟨fun _ => .inr hp, fun _ => .inr hp⟩\n    exact hneq (by dsimp [u, v]; congr)\n  rcases hu with huEq | hp\n  · rcases hv with hvEq | hp\n    · exact .inr (hne (fun h => (huEq.symm.trans (h.trans hvEq)) ▸ trivial))\n    · exact .inl hp\n  · exact .inl hp",
            funTip:
              "Notice `Classical.choose` in `U = V` needs `congr` (proof irrelevance for `exU` and `exV` once `U = V`!) — Lean's definitional proof irrelevance makes `congr` close it in 1 step!",
            visual: {
              template: "balance-scale",
              title: "DIACONESCU'S EQUATIONAL CORE",
              leftPan: { label: "U = V (from p)", expr: "funext + propext" },
              rightPan: { label: "u = v (from congr)", expr: "Proof Irrelevance!" },
              initialTilt: "balanced",
              steps: [
                { id: "dp1", buttonLabel: "U = V", leftExpr: "U", rightExpr: "V", tilt: "balanced", rule: "funext + propext", note: "Both predicates collapse to `fun _ => True`." },
                { id: "dp2", buttonLabel: "congr on choose", leftExpr: "choose exU", rightExpr: "choose exV", tilt: "balanced", rule: "Proof irrelevance", note: "Existence proofs unify once U = V ⇒ u = v!" }
              ],
              stamp: "Choice ⊢ EM ✓"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect the dependency diamond on the dial: remove ANY one of the 3 ingredients (`choice`, `propext`, `funext`) and Diaconescu's proof no longer goes through!",
            durationMs: 3000,
            highlightCode: "#check @Classical.em\n#check @Classical.propDecidable",
            leanCheck:
              "example (p : Prop) : (¬¬p ↔ p) := ⟨Classical.byContradiction, fun hp hnp => hnp hp⟩",
            visual: {
              template: "dependent-dial",
              title: "WHY ALL 3 INGREDIENTS MATTER",
              signature: "Diaconescu Dependencies",
              inputParam: "Ingredient",
              cases: [
                { id: "pp1", inputValue: "Classical.choice", resultingType: "Picks u ∈ U, v ∈ V", sampleOutput: "Required!", note: "Extracts concrete Prop elements `u` and `v`.", role: "prop", selected: true },
                { id: "pp2", inputValue: "propext + funext", resultingType: "Proves U = V", sampleOutput: "Required!", note: "Turns pointwise `U x ↔ V x` into `U = V`!", role: "type" },
                { id: "pp3", inputValue: "Proof irrelevance", resultingType: "exU ≍ exV", sampleOutput: "Built into Lean!", note: "Ensures `choose exU = choose exV` when `U = V`!", role: "proof" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. In Lean 4",
            caption:
              "Verify classic De Morgan & Peirce's Law directly from `Classical.em`!",
            durationMs: 2800,
            highlightCode: "theorem peirce (p q : Prop) : ((p → q) → p) → p := by\n  intro h; cases Classical.em p with | inl hp => exact hp | inr hnp => exact h (fun hp => absurd hp hnp)",
            leanCheck:
              "theorem peirceP3 (p q : Prop) : ((p → q) → p) → p := by\n  intro h; cases Classical.em p with | inl hp => exact hp | inr hnp => exact h (fun hp => absurd hp hnp)",
            visual: {
              template: "proof-board",
              scopeLabel: "Peirce's Law from Diaconescu",
              hypotheses: [{ name: "h", type: "(p → q) → p", used: true }],
              tactic: { name: "cases Classical.em p", active: true },
              goals: [{ expr: "p", status: "solved" }]
            }
          }
        ]
      }
    }
  }
];

