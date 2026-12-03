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
        title: "A Smart Security Gate & Shape-Shifting Dispenser!",
        takeaway:
          "Ordinary types only say “this box holds numbers”. Lean's types can guard exact guarantees (“sorted with the same items!”) AND even change the return box shape based on the input value!",
        analogy: {
          world: "Airport Quality Gate & Shape-Shifting Vending Machine",
          setting:
            "Imagine a factory inspector who checks that every outgoing crate is neatly sorted — plus a magic dispenser whose output slot morphs depending on which button you press!",
          icon: "scanner",
          bridge: [
            { realLife: "Inspector's checklist", inLean: "{ ys // Sorted ys }" },
            { realLife: "Input changes chute", inLean: "(b : Bool) → if b then Nat else String" },
            { realLife: "Simple everyday box", inLean: "List Nat" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Quality-Control Gate",
            caption:
              "A plain `List Nat` label lets messy lists sneak out of a buggy `sort`. Upgrade the label to a guarantee (`{ ys // ... }`) and Lean's bouncer gate stops bad outputs before your code runs!",
            durationMs: 3100,
            highlightCode:
              "def isSorted : List Nat → Bool\n  | [] => true | [_] => true\n  | a :: b :: xs => if a ≤ b then isSorted (b :: xs) else false\ndef sortedList : { ys : List Nat // isSorted ys = true } := ⟨[1, 2, 3], rfl⟩",
            leanCheck:
              "def isSortedB : List Nat → Bool\n  | [] => true | [_] => true\n  | a :: b :: xs => if a ≤ b then isSortedB (b :: xs) else false\ndef sortedListB : { ys : List Nat // isSortedB ys = true } := ⟨[1, 2, 3], rfl⟩\nexample : sortedListB.val = [1, 2, 3] ∧ isSortedB [3, 1, 2] = false := ⟨rfl, rfl⟩",
            funTip:
              "Tap the 4 lists below! Notice how `[3, 1, 2]` and `[1, 2]` bonk right off the quality-control gate.",
            visual: {
              template: "bouncer-gate",
              title: "Sort Guarantee Gate",
              gateRule: "Output must be sorted AND keep every item from `[3, 1, 2]`!",
              scannerLabel: "Spec Scanner",
              visitors: [
                {
                  id: "sorted",
                  name: "[1, 2, 3]",
                  badge: "Sorted + Same",
                  pass: true,
                  verdict: "Verified!",
                  reason: "In order AND keeps all 3 original numbers — gate swings wide open!"
                },
                {
                  id: "messy",
                  name: "[3, 1, 2]",
                  badge: "Unsorted!",
                  pass: false,
                  verdict: "Out of Order",
                  reason: "Plain `List Nat` wouldn't notice, but a spec type catches `3 > 1` at compile time!"
                },
                {
                  id: "dropped",
                  name: "[1, 2]",
                  badge: "Lost item 3!",
                  pass: false,
                  verdict: "Missing Item",
                  reason: "Sorted, yes — but it dropped `3`, so the permutation rule blocks it!"
                },
                {
                  id: "empty",
                  name: "[] for []",
                  badge: "Empty Match",
                  pass: true,
                  verdict: "Empty OK",
                  reason: "An empty input sorted into `[]` keeps all 0 items in order!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Value Picks Return Type",
            caption:
              "Lean's types are so flexible that the **value** you pass in can literally pick what **type** comes back — drop `true` for a `Nat`, or `false` for a `String`!",
            durationMs: 3100,
            highlightCode:
              "def natOrStr : (b : Bool) → if b then Nat else String\n  | true  => (42 : Nat)\n  | false => \"hi\"",
            leanCheck:
              "def natOrStrB : (b : Bool) → if b then Nat else String\n  | true => (42 : Nat)\n  | false => \"hi\"\nexample : natOrStrB true = (42 : Nat) ∧ natOrStrB false = \"hi\" := ⟨rfl, rfl⟩",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "Value-Driven Return Slot",
              machineLabel: "natOrStr Dispenser",
              slots: [
                {
                  id: "t",
                  coinLabel: "true",
                  coinType: "Bool",
                  outputLabel: "42",
                  outputType: "Nat",
                  chuteShape: "gem",
                  note: "Dropping `true` morphs the exit chute into a **`Nat`** gem!"
                },
                {
                  id: "f",
                  coinLabel: "false",
                  coinType: "Bool",
                  outputLabel: "\"hi\"",
                  outputType: "String",
                  chuteShape: "ticket",
                  note: "Dropping `false` morphs the SAME function's exit chute into a **`String`** ticket!"
                }
              ],
              activeSlot: 0,
              hint: "Click `true` and `false` to watch the chute shape morph between `Nat` and `String`!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Dial Up Strictness",
            caption:
              "Best part: you don't need heavy specs everywhere! Start with simple everyday boxes like `List Nat`, then tighten to `{ xs // xs.length > 0 }` wherever bugs hurt most.",
            durationMs: 2800,
            highlightCode:
              "def nonEmpty : { xs : List Nat // xs.length > 0 } := ⟨[7], by decide⟩",
            leanCheck:
              "def nonEmptyB : { xs : List Nat // xs.length > 0 } := ⟨[7], by decide⟩\nexample : nonEmptyB.val = [7] := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "Non-Empty Box",
              slotShape: "hex",
              slotType: "xs.length > 0",
              slotHint: "Must hold at least 1 number!",
              role: "proof",
              pegs: [
                {
                  id: "one",
                  label: "[7]",
                  typeName: "len = 1 > 0",
                  fits: true,
                  reaction: "Click! Has 1 item — passes the non-empty guarantee!",
                  selected: true
                },
                {
                  id: "two",
                  label: "[3, 9]",
                  typeName: "len = 2 > 0",
                  fits: true,
                  reaction: "Click! Has 2 items — fits smoothly!"
                },
                {
                  id: "nil",
                  label: "[]",
                  typeName: "len = 0",
                  fits: false,
                  reaction: "Bonk! Empty list fails `xs.length > 0` before the app ever runs!"
                }
              ],
              promptHint: "Try fitting lists into the non-empty guarantee slot:"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Contracts & Unit Tests Promoted Into the Type Checker",
        takeaway:
          "Instead of runtime `assert`s or testing 10 sample arrays in JUnit/Jest, Lean's dependent types let the compiler mathematically verify your contract for **all** inputs.",
        analogy: {
          world: "Zero-Runtime-Cost API Contract Gate",
          setting:
            "Imagine moving every defensive `if (xs.isEmpty()) throw` check and JUnit property test out of runtime and straight into the compiler's front gate.",
          icon: "scanner",
          bridge: [
            { realLife: "Entry precondition gate", inLean: "(h : xs ≠ [])", familiar: "if (!xs.length) throw" },
            { realLife: "Postcondition badge", inLean: "{ ys // Sorted ys }", familiar: "JUnit / Jest assert" },
            { realLife: "Value-driven return", inLean: "if b then Nat else String", familiar: "TS conditional types" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Compile-Time Guard",
            caption:
              "In Java or TypeScript, `int[] sort(int[] xs)` can't guarantee the result is sorted or non-empty. Lean enforces preconditions like `xs ≠ []` at the call site before execution!",
            durationMs: 3000,
            highlightCode:
              "def safeHead (xs : List Nat) (h : xs ≠ []) : Nat := xs.head h",
            leanCheck:
              "def safeHeadO (xs : List Nat) (h : xs ≠ []) : Nat := xs.head h\nexample : safeHeadO [10, 20] (by decide) = 10 := rfl",
            funTip:
              "Click the callers below! Passing `[]` isn't a runtime exception — it won't even compile.",
            visual: {
              template: "bouncer-gate",
              title: "safeHead Precondition Gate",
              gateRule: "Caller must supply proof `xs ≠ []` at compile time",
              scannerLabel: "Contract Gate",
              visitors: [
                {
                  id: "ok",
                  name: "[10, 20]",
                  badge: "by decide ✓",
                  pass: true,
                  verdict: "Compiled!",
                  reason: "Lean verifies `[10, 20] ≠ []` statically — zero runtime null/empty check!"
                },
                {
                  id: "empty",
                  name: "[]",
                  badge: "No proof!",
                  pass: false,
                  verdict: "Compile Error",
                  reason: "Cannot prove `[] ≠ []` — bug caught in the editor instead of production!"
                },
                {
                  id: "single",
                  name: "[42]",
                  badge: "by decide ✓",
                  pass: true,
                  verdict: "Safe Head 42",
                  reason: "Single-element list proves `xs ≠ []` effortlessly!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Value-Driven Return",
            caption:
              "Even beyond preconditions, a function's **return type** can branch on a runtime argument value — like TypeScript conditional types, except checked soundly at runtime too!",
            durationMs: 2900,
            highlightCode:
              "def natOrStr : (b : Bool) → if b then Nat else String\n  | true => (7 : Nat) | false => \"ok\"",
            leanCheck:
              "def natOrStrO : (b : Bool) → if b then Nat else String\n  | true => (7 : Nat)\n  | false => \"ok\"\nexample : natOrStrO true = (7 : Nat) ∧ natOrStrO false = \"ok\" := ⟨rfl, rfl⟩",
            visual: {
              template: "dependent-dial",
              title: "Value Selects Return Type",
              signature: "natOrStr (b : Bool) → if b then Nat else String",
              inputParam: "b : Bool",
              promptHint: "Turn the dial to change the runtime argument `b`:",
              cases: [
                {
                  id: "cTrue",
                  inputValue: "true",
                  inputBadge: "Bool",
                  resultingType: "Nat",
                  sampleOutput: "7",
                  note: "When `b = true`, callers receive a genuine `Nat` — no downcast!",
                  role: "value",
                  selected: true
                },
                {
                  id: "cFalse",
                  inputValue: "false",
                  inputBadge: "Bool",
                  resultingType: "String",
                  sampleOutput: "\"ok\"",
                  note: "When `b = false`, the SAME function returns a genuine `String`!",
                  role: "type"
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Gradual Rigor",
            caption:
              "You choose where to dial up verification: write fast everyday `List Nat` code first, then promote critical invariants into `{ xs // xs.length > 0 }` subtypes.",
            durationMs: 2800,
            highlightCode:
              "def nonEmpty : { xs : List Nat // xs.length > 0 } := ⟨[10, 20], by decide⟩",
            leanCheck:
              "def nonEmptyO : { xs : List Nat // xs.length > 0 } := ⟨[10, 20], by decide⟩\nexample : nonEmptyO.val.length = 2 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4",
              fromCode:
                "function head(xs: number[]): number {\n  if (xs.length === 0) throw new Error(); // runtime!\n  return xs[0];\n}",
              toCode:
                "def safeHead (xs : List Nat) (h : xs ≠ []) : Nat :=\n  xs.head h  -- empty list rejected at compile time!",
              mappings: [
                {
                  fromTerm: "runtime `if (...) throw`",
                  toTerm: "(h : xs ≠ [])",
                  note: "Caller proves non-empty statically",
                  active: true
                },
                {
                  fromTerm: "unit test suite",
                  toTerm: "dependent return type",
                  note: "Checked for ALL inputs, not just samples",
                  active: true
                }
              ],
              insightBanner: "Simple types for speed, dependent specs where bugs matter most!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Full Dependent Types — Beyond GADTs & LiquidHaskell",
        takeaway:
          "No singleton boilerplate, no external SMT plugin needed: types depend directly on values, refinement subtypes `{ x : α // P x }` are built in, and proofs erase at runtime!",
        analogy: {
          world: "Native Refinement & Dependent-Return Lab",
          setting:
            "Instead of bolting LiquidHaskell or DataKinds+Singletons onto a separate type language, Lean puts terms, types, and erased proofs in one uniform workshop.",
          icon: "lens",
          bridge: [
            { realLife: "Built-in refinement gate", inLean: "{ n : Nat // n > 0 }", familiar: "LiquidHaskell {v | v > 0}" },
            { realLife: "Term inside return type", inLean: "(b : Bool) → if b then ...", familiar: "GADTs + Singletons" },
            { realLife: "Zero-byte erased tag", inLean: "Subtype.val", familiar: "newtype erasure" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Native Refinement Gate",
            caption:
              "Refinement subtypes like `{ n : Nat // n > 0 }` live directly in Lean's Prelude — no external SMT solver annotations or pragma comments needed!",
            durationMs: 2900,
            highlightCode:
              "def posFive : { n : Nat // n > 0 } := ⟨5, by decide⟩",
            leanCheck:
              "def posFiveF : { n : Nat // n > 0 } := ⟨5, by decide⟩\nexample : posFiveF.val = 5 := rfl",
            funTip:
              "Test `5`, `42`, and `0` at the subtype gate — proofs are just ordinary Lean terms!",
            visual: {
              template: "bouncer-gate",
              title: "Prelude Subtype Gate",
              gateRule: "Requires `n : Nat` paired with witness `n > 0`",
              scannerLabel: "Subtype Check",
              visitors: [
                {
                  id: "v5",
                  name: "⟨5, decide⟩",
                  badge: "5 > 0 ✓",
                  pass: true,
                  verdict: "Admitted!",
                  reason: "Constructs `{ n : Nat // n > 0 }` natively with zero compiler plugins!"
                },
                {
                  id: "v0",
                  name: "0 : Nat",
                  badge: "0 > 0 FALSE",
                  pass: false,
                  verdict: "Unprovable",
                  reason: "No proof term inhabits `0 > 0`, so `0` is barred statically!"
                },
                {
                  id: "v42",
                  name: "⟨42, decide⟩",
                  badge: "42 > 0 ✓",
                  pass: true,
                  verdict: "Valid PosNat",
                  reason: "`by decide` closes concrete arithmetic refinements automatically."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. No Singletons Needed",
            caption:
              "Because values appear directly inside types, a function can compute its own return type from a plain `Bool` without promoting booleans via `DataKinds` or `SBool`!",
            durationMs: 2900,
            highlightCode:
              "def depChoice : (b : Bool) → if b then Nat else String\n  | true => (99 : Nat) | false => \"fp\"",
            leanCheck:
              "def depChoiceF : (b : Bool) → if b then Nat else String\n  | true => (99 : Nat)\n  | false => \"fp\"\nexample : depChoiceF false = \"fp\" := rfl",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "Direct Term-in-Type Return",
              machineLabel: "depChoice",
              slots: [
                {
                  id: "t",
                  coinLabel: "true",
                  coinType: "Bool",
                  outputLabel: "99",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "Plain runtime `true` reduces `if true then Nat else String` to `Nat`!"
                },
                {
                  id: "f",
                  coinLabel: "false",
                  coinType: "Bool",
                  outputLabel: "\"fp\"",
                  outputType: "String",
                  chuteShape: "capsule",
                  note: "Plain runtime `false` reduces the codomain straight to `String`!"
                }
              ],
              activeSlot: 1,
              hint: "Switch coins — zero `SingI` or `TypeFamilies` machinery!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Zero-Cost Prop Erasure",
            caption:
              "And at compile time, Lean's `Prop` erasure strips away the proof component of `{ x // P x }` — leaving bare unboxed data in the generated C binary!",
            durationMs: 2800,
            highlightCode:
              "def headSafe {α : Type} (xs : List α) (h : xs ≠ []) : α := xs.head h",
            leanCheck:
              "def headSafeF {α : Type} (xs : List α) (h : xs ≠ []) : α := xs.head h\nexample : headSafeF [4, 5] (by decide) = 4 := rfl",
            visual: {
              template: "balance-scale",
              title: "Runtime Cost After Prop Erasure",
              leftPan: { label: "Source Subtype", expr: "⟨5, proof⟩", badge: "Compile Time" },
              rightPan: { label: "Compiled C", expr: "5 (raw Nat)", badge: "Runtime" },
              initialTilt: "balanced",
              stamp: "0-Cost Erase",
              steps: [
                {
                  id: "s1",
                  buttonLabel: "Check Proof",
                  leftExpr: "⟨5, 5 > 0⟩",
                  rightExpr: "Verified ✓",
                  tilt: "balanced",
                  rule: "Type checker",
                  note: "Kernel verifies `5 > 0` statically before code generation."
                },
                {
                  id: "s2",
                  buttonLabel: "Erase Prop",
                  leftExpr: "Subtype.val 5",
                  rightExpr: "5 : Nat",
                  tilt: "balanced",
                  rule: "Prop erasure",
                  note: "Proof field vanishes completely — identical runtime layout to `Nat`!"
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
          "Unlike proof assistants focused only on offline math, Lean 4 lets you write fast native code **and** attach intrinsic (`Subtype`) or extrinsic (`theorem`) specs in one language.",
        analogy: {
          world: "Single-Language Program & Proof Foundry",
          setting:
            "Instead of proving in one tool and extracting to OCaml, Lean compiles verified functions straight to C while letting you choose lightweight types, intrinsic subtypes, or extrinsic theorems.",
          icon: "scale",
          bridge: [
            { realLife: "Bundled spec pair", inLean: "Subtype P", familiar: "Coq sig { x | P x }" },
            { realLife: "Value-dependent Π", inLean: "(b : Bool) → NatOrStr b", familiar: "Large elimination" },
            { realLife: "Direct native C", inLean: "Prop erasure", familiar: "Coq OCaml extraction" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Verification Spectrum",
            caption:
              "Lean supports every point on the rigor spectrum seamlessly: plain `List Nat → List Nat`, intrinsic `Subtype` (`{ ys // ... }`, like Coq `sig`), or extrinsic `theorem`s.",
            durationMs: 2900,
            highlightCode:
              "def keepLen (xs : List Nat) : { ys : List Nat // ys.length = xs.length } := ⟨xs, rfl⟩",
            leanCheck:
              "def keepLenP (xs : List Nat) : { ys : List Nat // ys.length = xs.length } := ⟨xs, rfl⟩\nexample : (keepLenP [1, 2]).val.length = 2 := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "Verification Spectrum in Lean 4",
              rootType: "Click Any Branch",
              probe: { label: "Choose Rigor", targetBranchIndex: 1 },
              branches: [
                { ctor: "Simple Types", payload: "List Nat → List Nat", result: "Fast everyday code", role: "type" },
                { ctor: "Intrinsic Subtype", payload: "{ ys // Sorted ys }", result: "Spec bundled with value", active: true, role: "proof" },
                { ctor: "Extrinsic Theorem", payload: "theorem sort_sorted", result: "Separate erased proof", active: true, role: "value" }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Large Elimination",
            caption:
              "Large elimination lets terms like `b : Bool` compute types (`NatOrStr b : Type`), powering value-dependent return types directly in Dependent Type Theory.",
            durationMs: 2900,
            highlightCode:
              "abbrev NatOrStr : Bool → Type | true => Nat | false => String\ndef pick : (b : Bool) → NatOrStr b | true => 1 | false => \"qed\"",
            leanCheck:
              "abbrev NatOrStrP : Bool → Type | true => Nat | false => String\ndef pickP : (b : Bool) → NatOrStrP b | true => 1 | false => \"qed\"\nexample : pickP true = 1 := rfl",
            funTip:
              "Spin the dial to inspect how large elimination computes the codomain `NatOrStr b`!",
            visual: {
              template: "dependent-dial",
              title: "Dependent Codomain via Large Elimination",
              signature: "pick : (b : Bool) → NatOrStr b",
              inputParam: "b : Bool",
              promptHint: "Select `b` to compute `NatOrStr b`:",
              cases: [
                {
                  id: "bt",
                  inputValue: "true",
                  inputBadge: "Bool",
                  resultingType: "Nat",
                  sampleOutput: "1",
                  note: "`NatOrStr true` reduces definitionally to `Nat`.",
                  role: "proof",
                  selected: true
                },
                {
                  id: "bf",
                  inputValue: "false",
                  inputBadge: "Bool",
                  resultingType: "String",
                  sampleOutput: "\"qed\"",
                  note: "`NatOrStr false` reduces definitionally to `String`.",
                  role: "type"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Direct Native Codegen",
            caption:
              "Once the kernel approves the witness `⟨42, by decide⟩`, Lean 4 erases `Prop` and compiles straight to native C/LLVM with RC reuse — zero extraction glue!",
            durationMs: 2800,
            highlightCode:
              "def verified : { n : Nat // n > 0 } := ⟨42, by decide⟩",
            leanCheck:
              "def verifiedP : { n : Nat // n > 0 } := ⟨42, by decide⟩\nexample : verifiedP.val = 42 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Kernel Gate → Native C Pipeline",
              gateRule: "Kernel checks `Prop` witness; codegen erases it cleanly",
              scannerLabel: "Kernel Gate",
              visitors: [
                {
                  id: "v42",
                  name: "⟨42, decide⟩",
                  badge: "Prop verified",
                  pass: true,
                  verdict: "Emit Native C",
                  reason: "Kernel accepts proof `42 > 0`, then compiler emits bare `42`!"
                },
                {
                  id: "vbad",
                  name: "⟨0, ?_⟩",
                  badge: "Missing proof",
                  pass: false,
                  verdict: "Kernel Reject",
                  reason: "No closed proof term for `0 > 0` — rejected before codegen!"
                }
              ],
              activeVisitor: 0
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
          "Hand `maximum` just ONE number (`5`) and it doesn't break — it dispenses a brand-new custom mini-machine waiting for the second number!",
        analogy: {
          world: "The Mini-Machine Vending Machine",
          setting:
            "Imagine a vending machine where dropping in one coin doesn't drop candy yet — instead, it dispenses a custom pocket gadget pre-loaded with your first choice!",
          icon: "vending",
          bridge: [
            { realLife: "First coin dropped in", inLean: "maximum 5" },
            { realLife: "Custom pocket gadget", inLean: "Nat → Nat" },
            { realLife: "Second coin gives answer", inLean: "(maximum 5) 8 = 8" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Drop 1 Coin, Get a Machine",
            caption:
              "Every Lean function really has **ONE** coin slot! Click a coin below to watch `maximum 3` or `spaceBetween \"Hello \"` dispense a custom mini-machine!",
            durationMs: 3100,
            highlightCode:
              "#check maximum 3          -- Nat → Nat\n#check spaceBetween \"Hello \"  -- String → String",
            leanCheck:
              "def myMaxB1 (n k : Nat) : Nat := if n < k then k else n\ndef spaceBetweenB (a b : String) : String := a ++ b\n#check (myMaxB1 3 : Nat → Nat)\n#check (spaceBetweenB \"Hello \" : String → String)\nexample : (spaceBetweenB \"Hello \") \"Lean\" = \"Hello Lean\" := rfl",
            visual: {
              template: "vending-machine",
              mode: "curry",
              title: "Currying Dispenser (1 Input → Mini-Machine!)",
              machineLabel: "1-Slot Factory",
              slots: [
                {
                  id: "m3",
                  coinLabel: "3",
                  coinType: "Nat",
                  outputLabel: "maxWith3",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "`maximum 3` pops out a mini-machine waiting for ONE more `Nat`!"
                },
                {
                  id: "m5",
                  coinLabel: "5",
                  coinType: "Nat",
                  outputLabel: "maxWith5",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "`maximum 5` remembers `5` inside and compares any next number against it!"
                },
                {
                  id: "sp",
                  coinLabel: "\"Hi \"",
                  coinType: "String",
                  outputLabel: "greetFn",
                  outputType: "Str → Str",
                  chuteShape: "mini-machine",
                  note: "`spaceBetween \"Hello \"` pops out a custom greeting mini-machine!"
                }
              ],
              activeSlot: 0,
              hint: "Click a coin to dispense its specialized mini-machine!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Feed the Mini-Machine",
            caption:
              "Now feed ANY second number into that `maxWith5` mini-machine — tap `2`, `5`, `8`, or `42` below to watch it run live!",
            durationMs: 3000,
            highlightCode: "(maximum 5) 8  =  8\n(maximum 5) 2  =  5",
            leanCheck:
              "def myMaxB2 (n k : Nat) : Nat := if n < k then k else n\nexample : (myMaxB2 5) 8 = 8 ∧ (myMaxB2 5) 2 = 5 := ⟨rfl, rfl⟩",
            funTip:
              "Named after mathematician Haskell Curry — feeding just the first input is called partial application!",
            visual: {
              template: "function-pipe",
              machineName: "maxWith5",
              machineSignature: "Nat → Nat",
              input: { label: "8", type: "Nat", stage: "consumed" },
              stages: [
                { label: "if 5 < k then k else 5", sublabel: "compare with 5!", active: true, role: "value" }
              ],
              output: { label: "8", type: "Nat", visible: true, role: "value" },
              interactiveInputs: [
                { label: "2", result: "5", note: "5 wins over 2!" },
                { label: "5", result: "5", note: "Tie — returns 5!" },
                { label: "8", result: "8", note: "8 is bigger than 5!" },
                { label: "42", result: "42", note: "42 zooms right through!" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Arrows Group Right",
            caption:
              "That's why arrows group to the **right**: `Nat → Nat → Nat` means `Nat → (Nat → Nat)` — take one `Nat`, hand back a mini-machine!",
            durationMs: 2800,
            highlightCode:
              "Nat → Nat → Nat   =   Nat → (Nat → Nat)\nmaximum 5 8       =   (maximum 5) 8",
            leanCheck:
              "example : (Nat → Nat → Nat) = (Nat → (Nat → Nat)) := rfl\ndef myMaxB3 (a b : Nat) : Nat := if a < b then b else a\nexample : myMaxB3 5 8 = (myMaxB3 5) 8 := rfl",
            visual: {
              template: "balance-scale",
              title: "Right-Grouping Arrow Scale",
              leftPan: { label: "Shorthand", expr: "Nat → Nat → Nat", badge: "What we write" },
              rightPan: { label: "True Shape", expr: "Nat → (Nat→Nat)", badge: "What it means" },
              initialTilt: "balanced",
              stamp: "Identical!",
              steps: [
                {
                  id: "c1",
                  buttonLabel: "Group Right",
                  leftExpr: "Nat → Nat → Nat",
                  rightExpr: "Nat → (Nat→Nat)",
                  tilt: "balanced",
                  rule: "Right-assoc →",
                  note: "Arrows always nest from the right — 1 input in, mini-machine out!"
                },
                {
                  id: "c2",
                  buttonLabel: "Call Both",
                  leftExpr: "maximum 5 8",
                  rightExpr: "(maximum 5) 8",
                  tilt: "balanced",
                  rule: "Left-assoc call",
                  note: "Passing 2 inputs feeds `5` first, then feeds `8` to the mini-machine!"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Automatic Closure Factory (No `.bind()` Boilerplate)",
        takeaway:
          "Every Lean function is auto-curried — calling `maximum 5` returns a closure `(k) => Math.max(5, k)` without writing any factory wrapper or `.bind()`!",
        analogy: {
          world: "Zero-Boilerplate Closure Vending Machine",
          setting:
            "Instead of manually writing `(n) => (k) => ...` or calling `.bind(null, 5)` in JavaScript, Lean turns every multi-parameter function into a closure factory automatically.",
          icon: "vending",
          bridge: [
            { realLife: "Pre-configured mini-machine", inLean: "maximum 5", familiar: "max.bind(null, 5)" },
            { realLife: "Callback passed to map", inLean: "xs.map (max 5)", familiar: "xs.map(k => Math.max(5, k))" },
            { realLife: "Nested factory type", inLean: "Nat → (Nat → Nat)", familiar: "(n: number) => (k: number) => number" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Auto-Closure Dispenser",
            caption:
              "In JS or Java, calling `Math.max(5)` doesn't build a reusable clamp function unless you wrap a lambda. In Lean, supplying one argument immediately mints a closure!",
            durationMs: 3000,
            highlightCode:
              "def myMax (n k : Nat) : Nat := if n < k then k else n\n#check (myMax 5 : Nat → Nat)",
            leanCheck:
              "def myMaxO (n k : Nat) : Nat := if n < k then k else n\n#check (myMaxO 5 : Nat → Nat)",
            funTip:
              "Click any first argument below — no `.bind()` or wrapper arrow function required!",
            visual: {
              template: "vending-machine",
              mode: "curry",
              title: "Automatic Closure Dispenser",
              machineLabel: "Auto-Curry Factory",
              slots: [
                {
                  id: "c5",
                  coinLabel: "5",
                  coinType: "1st arg",
                  outputLabel: "max 5",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "Equivalent to JS `k => Math.max(5, k)` — minted for free!"
                },
                {
                  id: "c10",
                  coinLabel: "10",
                  coinType: "1st arg",
                  outputLabel: "max 10",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "A fresh clamp-at-10 closure ready for `.map`!"
                },
                {
                  id: "cs",
                  coinLabel: "\"Hi \"",
                  coinType: "1st arg",
                  outputLabel: "append \"Hi \"",
                  outputType: "Str → Str",
                  chuteShape: "mini-machine",
                  note: "Works on strings and every other type too!"
                }
              ],
              activeSlot: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Plug Straight Into .map",
            caption:
              "Pass `(max 5)` directly into `List.map` with zero wrapper lambdas — tap sample arrays below to see `(max 5)` clamp every element!",
            durationMs: 2900,
            highlightCode: "[1, 9, 3].map (max 5)  -- [5, 9, 5]",
            leanCheck: "example : [1, 9, 3].map (max 5) = [5, 9, 5] := rfl",
            visual: {
              template: "function-pipe",
              machineName: "List.map (max 5)",
              machineSignature: "List Nat → List Nat",
              input: { label: "[1, 9, 3]", type: "List Nat", stage: "consumed" },
              stages: [
                { label: "apply (max 5) to each", sublabel: "partially applied!", active: true, role: "type" }
              ],
              output: { label: "[5, 9, 5]", type: "List Nat", visible: true, role: "value" },
              interactiveInputs: [
                { label: "[1, 9, 3]", result: "[5, 9, 5]", note: "1 and 3 clamp up to 5; 9 stays 9!" },
                { label: "[0, 4, 7]", result: "[5, 5, 7]", note: "Every element below 5 lifts to 5!" },
                { label: "[6, 12]", result: "[6, 12]", note: "Already ≥ 5 — unchanged!" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. JS .bind vs Lean",
            caption:
              "Compare TypeScript's manual closure factory against Lean's built-in currying — one signature gives both normal calls and partial application.",
            durationMs: 2700,
            highlightCode:
              "def addTen : Nat → Nat := (· + 10)\nexample : [1, 2, 3].map addTen = [11, 12, 13] := rfl",
            leanCheck:
              "def addTenO : Nat → Nat := (· + 10)\nexample : [1, 2, 3].map addTenO = [11, 12, 13] := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java",
              toLang: "Lean 4",
              fromCode:
                "const max = (n: number) => (k: number) => n < k ? k : n;\nconst atLeast5 = max(5);\natLeast5(8); // 8",
              toCode:
                "def maximum (n k : Nat) : Nat := if n < k then k else n\ndef atLeast5 := maximum 5\n#eval atLeast5 8 -- 8",
              mappings: [
                { fromTerm: "(n) => (k) => ...", toTerm: "Nat → Nat → Nat", note: "Curried automatically!", active: true },
                { fromTerm: "max.bind(null, 5)", toTerm: "maximum 5", note: "Partial application for free", active: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Classic Currying + Compiled Multi-Arity Optimization",
        takeaway:
          "Identical curried semantics to Haskell/OCaml (`→` associates right, application associates left) — AND Lean 4's compiler avoids closure allocation on saturated calls!",
        analogy: {
          world: "Curried Dispenser With Arity-Aware C Fast Path",
          setting:
            "At the type level it is pure ML/Haskell currying (`a → (b → c)`), while under the hood Lean's IR compiles saturated calls straight into direct multi-arg C calls.",
          icon: "vending",
          bridge: [
            { realLife: "1-arg partial dispenser", inLean: "max 5 : Nat → Nat", familiar: "Haskell PAP / closure" },
            { realLife: "Right-grouped signature", inLean: "Nat → (Nat → Nat)", familiar: "a -> (b -> c)" },
            { realLife: "Direct saturated call", inLean: "max 5 8", familiar: "OCaml / GHC arity opt" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Right-Assoc Arrows",
            caption:
              "Just like Haskell and OCaml, `a → b → c` parses as `a → (b → c)` — feeding one argument cleanly dispenses a residual function.",
            durationMs: 2900,
            highlightCode:
              "def myMax (n k : Nat) : Nat := if n < k then k else n\n#check (myMax 5 : Nat → Nat)",
            leanCheck:
              "def maxF (n k : Nat) : Nat := if n < k then k else n\n#check (maxF 5 : Nat → Nat)",
            visual: {
              template: "vending-machine",
              mode: "curry",
              title: "ML-Style Partial Application",
              machineLabel: "Curried Arrow",
              slots: [
                {
                  id: "f5",
                  coinLabel: "5",
                  coinType: "Nat",
                  outputLabel: "myMax 5",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "Partial application builds a closure only when under-saturated."
                },
                {
                  id: "f9",
                  coinLabel: "9",
                  coinType: "Nat",
                  outputLabel: "myMax 9",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "Composable directly with `List.map`, `Option.map`, or `∘`!"
                }
              ],
              activeSlot: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Left-Assoc Application",
            caption:
              "Application associates to the **left**: `max 5 8` and `(max 5) 8` are definitionally equal (`rfl`)!",
            durationMs: 2800,
            highlightCode: "example : max 5 8 = (max 5) 8 := rfl",
            leanCheck: "example : max 5 8 = (max 5) 8 := rfl",
            funTip:
              "Click both steps on the scale — `→` groups right while function calls group left!",
            visual: {
              template: "balance-scale",
              title: "Curried Application Equality",
              leftPan: { label: "Flat Syntax", expr: "max 5 8", badge: "Saturated" },
              rightPan: { label: "Parenthesized", expr: "(max 5) 8", badge: "Curried" },
              initialTilt: "balanced",
              stamp: "≡ rfl",
              steps: [
                {
                  id: "a1",
                  buttonLabel: "Parse App",
                  leftExpr: "max 5 8",
                  rightExpr: "(max 5) 8",
                  tilt: "balanced",
                  rule: "Left-assoc",
                  note: "Application always nests from the left — identical AST!"
                },
                {
                  id: "a2",
                  buttonLabel: "Reduce Both",
                  leftExpr: "8",
                  rightExpr: "8",
                  tilt: "balanced",
                  rule: "β-reduction",
                  note: "Both reduce definitionally to `8` by `rfl`!"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Fast Saturated IR",
            caption:
              "Lean 4 tracks declared arity in its compiler IR, so saturated calls like `max 5 8` compile to direct 2-arg C calls with zero intermediate closure allocation!",
            durationMs: 2700,
            highlightCode: "[1, 9, 3].map (max 5) = [5, 9, 5]",
            leanCheck: "example : [1, 9, 3].map (max 5) = [5, 9, 5] := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell / OCaml",
              toLang: "Lean 4",
              fromCode:
                "max :: Ord a => a -> (a -> a)\n-- partial apply: map (max 5) [1,9,3]",
              toCode:
                "max : Nat → (Nat → Nat)\n-- partial apply: [1,9,3].map (max 5)",
              mappings: [
                { fromTerm: "Right-assoc `->`", toTerm: "Right-assoc `→`", note: "Identical curried type grammar", active: true },
                { fromTerm: "Fast saturated calls", toTerm: "Lean 4 arity IR", note: "No intermediate closure on `max 5 8`", active: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Unary Π-Types & Partial Application in Proof Terms",
        takeaway:
          "Just like Coq and Agda, multi-argument functions are nested unary Π-types — so you can partially apply lemmas and hypotheses to specialize proofs on the fly!",
        analogy: {
          world: "Nested Π-Type & Lemma Specializer",
          setting:
            "Because implications `P → Q → R` are literally unary function types `P → (Q → R)`, feeding one hypothesis `hp : P` dispenses a specialized proof of `Q → R`.",
          icon: "scale",
          bridge: [
            { realLife: "Right-nested arrow", inLean: "Nat → (Nat → Nat)", familiar: "Coq / Agda ∀ nesting" },
            { realLife: "Feed 1 hypothesis", inLean: "h hp : q → r", familiar: "Modus ponens / specialize" },
            { realLife: "Full application", inLean: "(h hp) hq : r", familiar: "Left-assoc proof term" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Unary Π-Type Equality",
            caption:
              "Every `def f (x : α) (y : β) : γ` elaborates to nested unary binders `fun x => fun y => ...`, so `Nat → Nat → Nat` and `Nat → (Nat → Nat)` are definitionally identical.",
            durationMs: 2800,
            highlightCode:
              "example : (Nat → Nat → Nat) = (Nat → (Nat → Nat)) := rfl",
            leanCheck:
              "example : (Nat → Nat → Nat) = (Nat → (Nat → Nat)) := rfl",
            visual: {
              template: "balance-scale",
              title: "Definitional Right-Associativity",
              leftPan: { label: "Unparenthesized", expr: "Nat → Nat → Nat", badge: "Surface" },
              rightPan: { label: "Kernel Π-Type", expr: "Nat → (Nat→Nat)", badge: "Core" },
              initialTilt: "balanced",
              stamp: "≡ rfl",
              steps: [
                {
                  id: "p1a",
                  buttonLabel: "Type Level",
                  leftExpr: "Nat → Nat → Nat",
                  rightExpr: "Nat → (Nat→Nat)",
                  tilt: "balanced",
                  rule: "Parser",
                  note: "Identical kernel `Expr.forallE` tree — closed by `rfl`."
                },
                {
                  id: "p1b",
                  buttonLabel: "Prop Level",
                  leftExpr: "P → Q → R",
                  rightExpr: "P → (Q → R)",
                  tilt: "balanced",
                  rule: "Curry-Howard",
                  note: "Multi-premise lemmas follow the exact same unary Π nesting!"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Specialize Proofs Live",
            caption:
              "Feed one proof `hp : p` into a two-hypothesis lemma `h : p → q → r` and it dispenses a specialized proof `h hp : q → r` immediately!",
            durationMs: 2900,
            highlightCode:
              "example (p q r : Prop) (h : p → q → r) (hp : p) : q → r := h hp",
            leanCheck:
              "example (p q r : Prop) (h : p → q → r) (hp : p) : q → r := h hp",
            funTip:
              "Click `hp` then `hp hq` in the Lemma Dispenser — partial proof application works just like `max 5`!",
            visual: {
              template: "vending-machine",
              mode: "curry",
              title: "Partial Lemma Application",
              machineLabel: "h : p → (q → r)",
              slots: [
                {
                  id: "hp",
                  coinLabel: "hp",
                  coinType: "p",
                  outputLabel: "h hp",
                  outputType: "q → r",
                  chuteShape: "mini-machine",
                  note: "Supplying `hp : p` dispenses a specialized lemma `q → r`!"
                },
                {
                  id: "hq",
                  coinLabel: "hp hq",
                  coinType: "p, q",
                  outputLabel: "(h hp) hq",
                  outputType: "r",
                  chuteShape: "gem",
                  note: "Supplying `hq : q` next completes the proof term of `r`!"
                }
              ],
              activeSlot: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. Functions = Proofs",
            caption:
              "Under Curry-Howard, partial application of `max 5` and partial instantiation of `h hp` are the **exact same** λ-calculus rule!",
            durationMs: 2700,
            highlightCode:
              "example (p q r : Prop) (h : p → q → r) (hp : p) (hq : q) : r := (h hp) hq",
            leanCheck:
              "example (p q r : Prop) (h : p → q → r) (hp : p) (hq : q) : r := (h hp) hq",
            visual: {
              template: "curry-howard",
              leftTitle: "Curried Function",
              rightTitle: "Curried Lemma",
              rows: [
                {
                  leftCode: "max : Nat → Nat → Nat",
                  leftLabel: "2-arg fn",
                  rightCode: "h : p → q → r",
                  rightLabel: "2-hyp lemma",
                  active: true
                },
                {
                  leftCode: "max 5 : Nat → Nat",
                  leftLabel: "Specialized fn",
                  rightCode: "h hp : q → r",
                  rightLabel: "Specialized proof!",
                  active: true
                }
              ],
              bridgeLabel: "Partial application specializes BOTH programs and proofs!",
              unified: true
            }
          }
        ]
      }
    }
  }
];
