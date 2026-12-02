import type { ParagraphExplanation } from "@lad/core";

export const FPIL_CH1_EXPLANATIONS: readonly ParagraphExplanation[] = [
  /* ---------------------------------------------------------------------- */
  /* 9. Expressive types: encoding strong specs in Lean's type system        */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-types-expressive",
    conceptTag: "Expressive & Dependent Types",
    summary:
      "Lean's types go far beyond basic data shapes — they can encode invariants, specifications, and proofs directly.",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Getting-to-Know-Lean/Types/",
      sectionId: "getting-to-know-types",
      quoteExact:
        "Lean's type system is unusually expressive. Types can encode strong specifications like",
      fallbackIndex: 5
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Labels That Check Behavior, Not Just Shape",
        takeaway:
          "Most languages only label a box “List of Numbers”. Lean can write a guarantee right on the label: “List of Numbers — in sorted order, with the exact same items!”",
        steps: [
          {
            id: "b1",
            caption:
              "A basic label says only what kind of thing goes in the box: `List Nat` (any list of numbers, even messy or empty).",
            durationMs: 2600,
            highlightCode: "sort : List Nat → List Nat",
            leanCheck: "#check (List.mergeSort : List Nat → List Nat)",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "basic",
                  label: "[3, 1, 2] → [3, 1, 2]",
                  typeBadge: "List Nat (shape only)",
                  role: "neutral"
                }
              ],
              callout: "A plain `List Nat` label wouldn't catch a buggy `sort` that forgets to sort!"
            }
          },
          {
            id: "b2",
            caption:
              "Lean lets you upgrade the label into a **specification**: a subtype `{ out // Sorted out ∧ Permutation xs out }`!",
            durationMs: 2800,
            highlightCode: "{ out : List Nat // out.length = xs.length }",
            leanCheck: "def preserveLen (xs : List Nat) : { ys : List Nat // ys.length = xs.length } := ⟨xs, rfl⟩",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "spec",
                  label: "[1, 2, 3]",
                  typeBadge: "List Nat + Proof Guarantee",
                  role: "proof",
                  highlight: true,
                  nested: [
                    { label: "Sorted ✓", role: "value" },
                    { label: "Same elements ✓", role: "value" }
                  ]
                }
              ],
              callout: "The compiler refuses to compile unless your code proves the guarantee!"
            }
          },
          {
            id: "b3",
            caption:
              "And you choose how strict to be — keep types simple while prototyping, then tighten them into full proofs where bugs matter most.",
            durationMs: 2600,
            highlightCode: "def nonEmpty : { xs : List Nat // xs.length > 0 } := ⟨[7], by decide⟩",
            leanCheck: "def nonEmpty : { xs : List Nat // xs.length > 0 } := ⟨[7], by decide⟩",
            visual: {
              template: "function-pipe",
              machineName: "Lean Compiler",
              machineSignature: "Code + Spec → Verified Binary",
              input: { label: "sort + proof", type: "Program", stage: "inside" },
              stages: [{ label: "Type & Proof Check", sublabel: "compile time", active: true, role: "proof" }],
              output: { label: "Guaranteed Output", type: "Verified", visible: true, role: "value" }
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Contracts & Unit Tests Promoted Into the Type Checker",
        takeaway:
          "Instead of runtime `assert`s or testing 10 sample arrays in JUnit/Jest, Lean's dependent types let the compiler mathematically verify the spec for *all* inputs.",
        steps: [
          {
            id: "o1",
            caption:
              "In Java/TS, a return type `int[] sort(int[] xs)` can't guarantee the result is actually sorted — you rely on runtime asserts or unit tests.",
            durationMs: 2800,
            highlightCode: "int[] sort(int[] xs)  vs  { ys : List Nat // Sorted ys }",
            leanCheck: "def safeHead (xs : List Nat) (h : xs ≠ []) : Nat := xs.head h",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4",
              fromCode: "function head(xs: number[]): number {\n  if (xs.length === 0) throw new Error(); // runtime!\n  return xs[0];\n}",
              toCode: "def safeHead (xs : List Nat) (h : xs ≠ []) : Nat :=\n  xs.head h  -- empty list rejected at compile time!",
              mappings: [
                { fromTerm: "runtime `if (...) throw`", toTerm: "(h : xs ≠ [])", note: "Caller proves non-empty statically", active: true },
                { fromTerm: "unit test suite", toTerm: "dependent return type", note: "Checked for ALL inputs, not just samples", active: true }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Even better: you don't pay for heavy proofs everywhere — you can use lightweight everyday types (`List Nat`, `String`) and dial up rigor selectively.",
            durationMs: 2600,
            highlightCode: "safeHead [10, 20] (by decide) = 10",
            leanCheck: "example : [10, 20].head (by decide) = 10 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "light", label: "String / Nat", typeBadge: "Everyday FP", role: "type" },
                { id: "strong", label: "{ ys // Sorted ys }", typeBadge: "Dependent Spec", role: "proof", highlight: true }
              ],
              arrows: [{ from: "light", to: "strong", label: "dial up anytime" }]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Full Dependent Types — Beyond GADTs & LiquidHaskell",
        takeaway:
          "No singleton boilerplate, no external SMT plugin needed: types depend directly on runtime values, and refinement subtypes `{ x : α // P x }` are built in.",
        steps: [
          {
            id: "f1",
            caption:
              "In Haskell, encoding length-indexed vectors or sorted-permutation invariants requires DataKinds + GADTs + Singletons or LiquidHaskell. In Lean it's native!",
            durationMs: 2800,
            highlightCode: "def head {α} (xs : List α) (h : xs ≠ []) : α := xs.head h",
            leanCheck: "def headSafe {α : Type} (xs : List α) (h : xs ≠ []) : α := xs.head h",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell / Rust",
              toLang: "Lean 4",
              fromCode: "-- Haskell: needs DataKinds + GADTs + Singletons\ndata Vec (n :: Nat) a where ...",
              toCode: "-- Lean: subtype & indexed families natively\ndef PosNat := { n : Nat // n > 0 }",
              mappings: [
                { fromTerm: "LiquidHaskell `{v:Int | v > 0}`", toTerm: "{ n : Nat // n > 0 }", note: "Native `Subtype` in Prelude", active: true },
                { fromTerm: "GADTs + TypeFamilies", toTerm: "True dependent types", note: "Values appear directly in types!", active: true }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "And Lean's `Prop` erasure means those `{ x // P x }` proof obligations vanish completely in the compiled C/native binary!",
            durationMs: 2600,
            highlightCode: "Subtype.val : { x : α // P x } → α  (zero-cost!)",
            leanCheck: "def posFive : { n : Nat // n > 0 } := ⟨5, by decide⟩\nexample : posFive.val = 5 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "sub",
                  label: "⟨5, proof⟩",
                  typeBadge: "{ n : Nat // n > 0 }",
                  role: "proof",
                  highlight: true,
                  nested: [
                    { label: "5 (kept at runtime)", role: "value" },
                    { label: "proof (erased!)", role: "neutral" }
                  ]
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Bridging Programming Ergonomics & Full Verification",
        takeaway:
          "Unlike traditional proof assistants optimized only for offline math, Lean 4 lets you write fast compiled code *and* attach intrinsic (`Subtype`) or extrinsic (`theorem`) specs in one language.",
        steps: [
          {
            id: "p1",
            caption:
              "Lean supports both styles seamlessly: intrinsic specs via `{ ys : List α // ... }` (`Subtype`, like Coq's `sig`) and extrinsic theorems about plain `def`s.",
            durationMs: 2800,
            highlightCode: "Subtype P  ≡  { x : α // P x }",
            leanCheck: "example : { n : Nat // n > 0 } := ⟨1, by decide⟩",
            visual: {
              template: "inductive-tree",
              rootLabel: "Verification Spectrum in Lean 4",
              rootType: "One Language",
              branches: [
                { ctor: "Simple Types", payload: "List Nat → List Nat", result: "Fast compiled code", role: "type" },
                { ctor: "Intrinsic Subtype", payload: "{ ys // Sorted ys }", result: "Spec bundled with value", active: true, role: "proof" },
                { ctor: "Extrinsic Theorem", payload: "theorem sort_sorted ...", result: "Separate erased proof", active: true, role: "value" }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "With Lean 4's RC-based native compiler + `Prop` erasure, verified programs execute at C-like speed without needing OCaml extraction.",
            durationMs: 2600,
            highlightCode: "def verified : { n : Nat // n > 0 } := ⟨42, by decide⟩",
            leanCheck: "def verified : { n : Nat // n > 0 } := ⟨42, by decide⟩",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq Extraction",
              toLang: "Lean 4 Compiler",
              fromCode: "Coq → Extract to OCaml → compile (separate pipeline)",
              toCode: "Lean 4 → erase Prop → native C/LLVM directly",
              mappings: [
                { fromTerm: "`sig` `{ x | P x }`", toTerm: "`Subtype` `{ x // P x }`", note: "Same concept, direct native compilation", active: true }
              ]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* 10. Currying: all functions actually expect precisely one argument      */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-fn-currying",
    conceptTag: "Currying (One Arg at a Time)",
    summary:
      "Multi-argument functions like `maximum : Nat → Nat → Nat` actually take one argument and return a specialized function waiting for the next.",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Getting-to-Know-Lean/Functions-and-Definitions/",
      sectionId: "defining-functions",
      quoteExact:
        "Behind the scenes, all functions actually expect precisely one argument. Functions like maximum that seem to take more than one argument",
      fallbackIndex: 7
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "A Machine That Builds a Custom Mini-Machine!",
        takeaway:
          "Hand `maximum` just ONE number (`5`) and it doesn't crash — it hands back a brand-new mini-machine whose job is “pick the bigger of 5 and whatever you give me next!”",
        steps: [
          {
            id: "b1",
            caption:
              "`maximum : Nat → Nat → Nat` looks like a two-slot machine, but really it has ONE input slot (`Nat`)!",
            durationMs: 2600,
            highlightCode: "maximum : Nat → (Nat → Nat)",
            leanCheck: "def myMax (n k : Nat) : Nat := if n < k then k else n\n#check myMax",
            visual: {
              template: "function-pipe",
              machineName: "maximum",
              machineSignature: "Nat → (Nat → Nat)",
              input: { label: "5", type: "Nat", stage: "before" },
              stages: [{ label: "accept 1st number", sublabel: "n = 5", active: true, role: "type" }],
              output: { label: "maxWith5", type: "Nat → Nat", visible: false, role: "type" }
            }
          },
          {
            id: "b2",
            caption:
              "Drop `5` in alone (`maximum 5`). Out pops a freshly built custom machine: `fun k => if 5 < k then k else 5`!",
            durationMs: 2800,
            highlightCode: "maximum 5  :  Nat → Nat",
            leanCheck: "def myMax2 (n k : Nat) : Nat := if n < k then k else n\n#check (myMax2 5 : Nat → Nat)",
            visual: {
              template: "function-pipe",
              machineName: "maximum",
              machineSignature: "Nat → (Nat → Nat)",
              input: { label: "5", type: "Nat", stage: "consumed" },
              stages: [{ label: "bake in n = 5", sublabel: "builds mini-machine!", active: true, role: "effect" }],
              output: { label: "maxWith5", type: "Nat → Nat", visible: true, role: "type" },
              nestedMachineNote: "You can save `maximum 5` and reuse it anywhere!"
            }
          },
          {
            id: "b3",
            caption:
              "Now drop ANY number into that `maxWith5` mini-machine — try clicking the input chips below to see it run live!",
            durationMs: 2900,
            highlightCode: "(maximum 5) 8  =  8",
            leanCheck: "def myMax3 (n k : Nat) : Nat := if n < k then k else n\nexample : (myMax3 5) 8 = 8 := rfl\nexample : (myMax3 5) 2 = 5 := rfl",
            funTip: "Tap `2`, `5`, `8`, or `42` below to feed `maxWith5` live!",
            visual: {
              template: "function-pipe",
              machineName: "maxWith5",
              machineSignature: "Nat → Nat",
              input: { label: "8", type: "Nat", stage: "consumed" },
              stages: [{ label: "if 5 < k then k else 5", sublabel: "compare with 5!", active: true, role: "value" }],
              output: { label: "8", type: "Nat", visible: true, role: "value" },
              interactiveInputs: [
                { label: "2", result: "5", note: "5 wins over 2!" },
                { label: "5", result: "5", note: "Tie — returns 5!" },
                { label: "8", result: "8", note: "8 is bigger than 5!" },
                { label: "42", result: "42", note: "42 zooms right through!" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Automatic Closure Factory (No `.bind()` Boilerplate)",
        takeaway:
          "Every Lean function is auto-curried — calling `maximum 5` is like returning a closure `(k) => Math.max(5, k)` without writing any factory wrapper!",
        steps: [
          {
            id: "o1",
            caption:
              "In JavaScript/Java, calling `Math.max(5)` gives `5` or a compiler error; to pre-fill one argument you must write `k => Math.max(5, k)` or `.bind(null, 5)`.",
            durationMs: 2800,
            highlightCode: "(n) => (k) => n < k ? k : n",
            leanCheck: "def myMaxOop (n k : Nat) : Nat := if n < k then k else n\n#check (myMaxOop 5 : Nat → Nat)",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java",
              toLang: "Lean 4",
              fromCode: "const max = (n: number) => (k: number) => n < k ? k : n;\nconst atLeast5 = max(5);\natLeast5(8); // 8",
              toCode: "def maximum (n k : Nat) : Nat := if n < k then k else n\ndef atLeast5 := maximum 5\n#eval atLeast5 8 -- 8",
              mappings: [
                { fromTerm: "(n) => (k) => ...", toTerm: "Nat → Nat → Nat", note: "Curried automatically!", active: true },
                { fromTerm: "max.bind(null, 5)", toTerm: "maximum 5", note: "Partial application for free", active: true }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "That's why passing `maximum 5` straight into `[1, 9, 3].map (maximum 5)` works cleanly with zero wrapper lambdas!",
            durationMs: 2600,
            highlightCode: "[1, 9, 3].map (max 5)  -- [5, 9, 5]",
            leanCheck: "example : [1, 9, 3].map (max 5) = [5, 9, 5] := rfl",
            visual: {
              template: "function-pipe",
              machineName: "List.map (max 5)",
              machineSignature: "List Nat → List Nat",
              input: { label: "[1, 9, 3]", type: "List Nat", stage: "inside" },
              stages: [{ label: "apply (max 5) to each", sublabel: "partially applied!", active: true, role: "type" }],
              output: { label: "[5, 9, 5]", type: "List Nat", visible: true, role: "value" }
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Classic Currying + Compiled Multi-Arity Optimization",
        takeaway:
          "Identical curried semantics to Haskell/OCaml (`→` associates right, application associates left) — AND Lean 4's compiler avoids closure allocation on saturated calls!",
        steps: [
          {
            id: "f1",
            caption:
              "Just like Haskell/ML: `a → b → c` parses as `a → (b → c)` and `f x y` parses as `(f x) y`, giving effortless partial application.",
            durationMs: 2700,
            highlightCode: "maximum 5 8  ≡  (maximum 5) 8",
            leanCheck: "example : max 5 8 = (max 5) 8 := rfl",
            visual: {
              template: "function-pipe",
              machineName: "Curried Application",
              machineSignature: "((max : Nat → (Nat → Nat)) 5) 8",
              input: { label: "5, then 8", type: "Nat, Nat", stage: "inside" },
              stages: [
                { label: "max 5", sublabel: "Nat → Nat", active: true, role: "type" },
                { label: "(max 5) 8", sublabel: "Nat", active: true, role: "value" }
              ],
              output: { label: "8", type: "Nat", visible: true, role: "value" }
            }
          },
          {
            id: "f2",
            caption:
              "Bonus for performance-minded FP devs: Lean 4 tracks declared arity in its IR, so full calls like `maximum 5 8` compile to direct C calls with zero closure overhead!",
            durationMs: 2700,
            highlightCode: "maximum 5 8  →  direct 2-arg C call at runtime",
            leanCheck: "example : [1, 9, 3].map (max 5) = [5, 9, 5] := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell / OCaml",
              toLang: "Lean 4",
              fromCode: "max :: Ord a => a -> (a -> a)\n-- partial apply: map (max 5) [1,9,3]",
              toCode: "max : Nat → (Nat → Nat)\n-- partial apply: [1,9,3].map (max 5)",
              mappings: [
                { fromTerm: "Right-assoc `->`", toTerm: "Right-assoc `→`", note: "Identical curried type grammar", active: true },
                { fromTerm: "Fast saturated calls", toTerm: "Lean 4 arity IR", note: "No intermediate closure on `max 5 8`" }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Unary Π-Types & Partial Application in Proof Terms",
        takeaway:
          "Just like Coq/Agda, multi-argument functions are nested unary Π-types — which also means you can partially apply lemmas/hypotheses to specialize proofs on the fly!",
        steps: [
          {
            id: "p1",
            caption:
              "Every `def f (x : α) (y : β) : γ` elaborates to nested unary binders `fun x => fun y => ...`, identical to Coq/Agda.",
            durationMs: 2700,
            highlightCode: "Nat → Nat → Nat  ≡  Nat → (Nat → Nat)",
            leanCheck: "example : (Nat → Nat → Nat) = (Nat → (Nat → Nat)) := rfl",
            visual: {
              template: "curry-howard",
              leftTitle: "Curried Function",
              rightTitle: "Curried Lemma",
              rows: [
                { leftCode: "max : Nat → Nat → Nat", leftLabel: "2-arg fn", rightCode: "h : P → Q → R", rightLabel: "2-hyp lemma", active: true },
                { leftCode: "max 5 : Nat → Nat", leftLabel: "Specialized fn", rightCode: "h hp : Q → R", rightLabel: "Specialized proof!", active: true }
              ],
              bridgeLabel: "Partial application specializes BOTH functions and proofs!",
              unified: true
            }
          },
          {
            id: "p2",
            caption:
              "Watch how clean that makes proofs: given `h : p → q → r` and `hp : p`, applying just ONE argument `h hp` immediately yields a proof of `q → r`!",
            durationMs: 2700,
            highlightCode: "h hp : q → r",
            leanCheck: "example (p q r : Prop) (h : p → q → r) (hp : p) : q → r := h hp",
            visual: {
              template: "proof-board",
              scopeLabel: "Partial proof application",
              hypotheses: [
                { name: "h", type: "p → (q → r)", used: true },
                { name: "hp", type: "p", used: true }
              ],
              tactic: { name: "exact h hp", note: "Feed 1st proof, get remaining implication!", active: true },
              goals: [{ expr: "q → r  ✓", status: "solved" }]
            }
          }
        ]
      }
    }
  }
];
