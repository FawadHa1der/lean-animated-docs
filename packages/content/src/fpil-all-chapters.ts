import type { ParagraphExplanation } from "@lad/core";

export const FPIL_ALL_CHAPTERS_EXPLANATIONS: readonly ParagraphExplanation[] = [
  /* ---------------------------------------------------------------------- */
  /* Ch. 1.1: Evaluating Expressions — Simplify Like Algebra (#eval)        */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-eval-algebra-machine",
    conceptTag: "Expression Evaluation (`#eval`)",
    summary:
      "Lean evaluates programs just like simplifying math expressions — no hidden variable mutation, just clean input-to-output reduction.",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Getting-to-Know-Lean/Evaluating-Expressions/",
      sectionId: "evaluating",
      quoteExact:
        "In Lean, however, programs work the same way as mathematical expressions. Once given a value, variables cannot be reassigned.",
      fallbackIndex: 2
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "No Sneaky Mutations — Just Pure Simplifying!",
        takeaway:
          "In Lean, running `#eval` works like simplifying math step by step! Click different expressions below to feed `#eval` live!",
        steps: [
          {
            id: "b1",
            caption:
              "Try clicking any expression chip below! `#eval` simplifies `1 + 2 * 5` or `String.append` straight to its clean final answer — with zero sneaky side effects!",
            durationMs: 3000,
            highlightCode: "#eval 1 + 2 * 5   -- 11",
            leanCheck: "example : 1 + 2 * 5 = 11 := rfl",
            funTip: "Tap the expression chips below to watch `#eval` simplify them live!",
            visual: {
              template: "function-pipe",
              machineName: "#eval",
              machineSignature: "Expression → Final Value",
              input: { label: "1 + 2 * 5", type: "Nat", stage: "consumed" },
              stages: [
                { label: "simplify inner", sublabel: "2 * 5 → 10", active: false, role: "type" },
                { label: "simplify outer", sublabel: "1 + 10 → 11", active: true, role: "value" }
              ],
              output: { label: "11", type: "Nat", visible: true, role: "value" },
              interactiveInputs: [
                { label: "1 + 2 * 5", result: "11", note: "2*5 = 10, then 1+10 = 11!" },
                { label: "String.append \"Hi \" \"Lean\"", result: "\"Hi Lean\"", note: "Glues two strings cleanly!" },
                { label: "if 3 < 5 then \"yes\" else \"no\"", result: "\"yes\"", note: "`if` is an expression that returns a value!" }
              ]
            }
          },
          {
            id: "b2",
            caption:
              "Notice `if ... then ... else ...` is ALSO a math expression, not a statement — it always hands back a value!",
            durationMs: 2600,
            highlightCode: "String.append \"it is \" (if 1 > 2 then \"yes\" else \"no\")",
            leanCheck: "example : String.append \"it is \" (if 1 > 2 then \"yes\" else \"no\") = \"it is no\" := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "e1", label: "if 1 > 2 then \"yes\" else \"no\"", typeBadge: "Reduces to \"no\"", role: "type" },
                { id: "e2", label: "\"it is no\"", typeBadge: "String", role: "value", highlight: true }
              ],
              arrows: [{ from: "e1", to: "e2", label: "String.append" }]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Everything Is `const` + Ternary `?:` Everywhere",
        takeaway:
          "Think of Lean as having only `const` bindings and ternary expressions (`cond ? a : b`) — no `x++`, no void statements, and zero parentheses needed for function calls!",
        steps: [
          {
            id: "o1",
            caption:
              "Function calls use spaces (`String.append \"A\" \"B\"`) instead of commas and parentheses (`append(\"A\", \"B\")`).",
            durationMs: 2800,
            highlightCode: "String.append \"Hello, \" \"Lean!\"",
            leanCheck: "example : String.append \"Hello, \" \"Lean!\" = \"Hello, Lean!\" := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "JavaScript / Python",
              toLang: "Lean 4",
              fromCode: "append(\"A\", 1 > 2 ? \"yes\" : \"no\")",
              toCode: "String.append \"A\" (if 1 > 2 then \"yes\" else \"no\")",
              mappings: [
                { fromTerm: "f(a, b)", toTerm: "f a b", note: "Space-separated application!", active: true },
                { fromTerm: "c ? a : b", toTerm: "if c then a else b", note: "Expression returning a value", active: true }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Because variables never mutate, you can safely substitute equals for equals anywhere in your code!",
            durationMs: 2500,
            highlightCode: "let x := 2 + 3; x * x   -- always 25!",
            leanCheck: "example : (let x := 2 + 3; x * x) = 25 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "x", label: "x = 5 (immutable)", typeBadge: "Nat", role: "value", highlight: true }
              ],
              callout: "Referential transparency makes testing & proving effortless!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Strict (Call-by-Value) Pure Functional Core",
        takeaway:
          "Unlike Haskell's lazy evaluation, Lean 4 is strict by default with Perceus reference counting — giving predictable performance while staying 100% pure!",
        steps: [
          {
            id: "f1",
            caption:
              "Juxtaposition is left-associative function application (`f a b = (f a) b`), just like Haskell/OCaml — with strict evaluation at runtime.",
            durationMs: 2700,
            highlightCode: "#eval String.append \"great \" (String.append \"oak \" \"tree\")",
            leanCheck: "example : String.append \"great \" (String.append \"oak \" \"tree\") = \"great oak tree\" := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell",
              toLang: "Lean 4",
              fromCode: "Strict vs Lazy: Haskell is call-by-need",
              toCode: "Lean 4 is strict (CBV) with Perceus RC reuse!",
              mappings: [
                { fromTerm: "ghci> expr", toTerm: "#eval expr", note: "Inline evaluation right in editor", active: true }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Notice `if c then a else b` still evaluates lazily in its chosen branch (via `ite` / `dite`).",
            durationMs: 2500,
            highlightCode: "if true then 1 else 2   -- evaluates only `1`",
            leanCheck: "example : (if true then 1 else 2) = 1 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "i", label: "if true then 1 else 2", typeBadge: "1 : Nat", role: "value", highlight: true }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "`#eval` (Compiled VM) vs `#reduce` (Kernel Reduction)",
        takeaway:
          "`#eval` runs compiled bytecode/native code fast (and can execute `IO`), while `#reduce` applies kernel definitional reduction.",
        steps: [
          {
            id: "p1",
            caption:
              "Remember: `#eval` uses the fast runtime evaluator (GMP `Nat`, C primitives), whereas kernel `rfl` checks definitional equality.",
            durationMs: 2700,
            highlightCode: "example : 1 + 2 * 5 = 11 := rfl",
            leanCheck: "example : 1 + 2 * 5 = 11 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "ev", label: "#eval", typeBadge: "Fast VM / IO", role: "effect" },
                { id: "rd", label: "rfl / #reduce", typeBadge: "Kernel DefEq", role: "proof", highlight: true }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "For purely computational checks on concrete inputs, `decide` and `rfl` let you turn evaluation into instant kernel proofs!",
            durationMs: 2500,
            highlightCode: "example : 2 ^ 10 = 1024 := rfl",
            leanCheck: "example : 2 ^ 10 = 1024 := rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "Proof by computation",
              hypotheses: [],
              tactic: { name: "rfl", active: true },
              goals: [{ expr: "2 ^ 10 = 1024 ✓", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 1.4: Structures — Nominal Brand-New Types                          */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-structures-nominal-box",
    conceptTag: "Nominal `structure` Types",
    summary:
      "Every `structure` creates a distinct, sealed type — even if two structures have identical fields (`Point` vs `Size`), Lean refuses to mix them up!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Getting-to-Know-Lean/Structures/",
      sectionId: "structures",
      quoteExact:
        "Defining a structure introduces a completely new type to Lean that can't be reduced to any other type.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "No Accidental Mix-Ups (`Point` ≠ `Size`)!",
        takeaway:
          "Even when `Point` and `Size` both hold two numbers, Lean treats them as totally different shapes so you can never accidentally pass a screen size where a map coordinate is expected!",
        steps: [
          {
            id: "b1",
            caption:
              "Try clicking the pegs below! Even though `Size` ALSO has two `Nat`s, it BONKS off the `Point` slot because its blueprint name is different!",
            durationMs: 3000,
            highlightCode: "structure Point where\n  x : Nat\n  y : Nat\nstructure Size where\n  w : Nat\n  h : Nat",
            leanCheck: "structure Point where\n  x : Nat\n  y : Nat\nstructure Size where\n  w : Nat\n  h : Nat\ndef origin : Point := { x := 0, y := 0 }",
            funTip: "Tap `Point`, `Size`, and `(3, 4)` below to see Lean stop accidental mix-ups!",
            visual: {
              template: "shape-sorter",
              slotTitle: "Point Slot",
              slotShape: "diamond",
              slotType: "Point",
              slotHint: "Only values stamped `Point` fit!",
              role: "type",
              pegs: [
                {
                  id: "pt",
                  label: "{ x := 3, y := 4 }",
                  typeName: "Point",
                  fits: true,
                  reaction: "Click! Exact `Point` blueprint — fits smoothly!",
                  selected: true
                },
                {
                  id: "sz",
                  label: "Size.mk 3 4",
                  typeName: "Size",
                  fits: false,
                  reaction: "Bonk! Same 2 numbers, WRONG blueprint (`Size` ≠ `Point`)!"
                },
                {
                  id: "tup",
                  label: "(3, 4)",
                  typeName: "Nat × Nat",
                  fits: false,
                  reaction: "Bonk! Plain tuple isn't a `Point` unless explicitly converted!"
                }
              ],
              promptHint: "Click a value to test nominal structure safety:"
            }
          },
          {
            id: "b2",
            caption:
              "Access fields with `p.x` and `p.y`, or update one field cleanly with `{ p with x := 9 }`!",
            durationMs: 2600,
            highlightCode: "def zeroX (p : Point) : Point := { p with x := 0 }",
            leanCheck: "structure Pt where\n  x : Nat\n  y : Nat\ndef zeroX (p : Pt) : Pt := { p with x := 0 }\nexample : (zeroX ⟨5, 9⟩).y = 9 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "p",
                  label: "zeroX ⟨5, 9⟩",
                  typeBadge: "Point",
                  role: "value",
                  highlight: true,
                  nested: [
                    { label: "x = 0", role: "effect" },
                    { label: "y = 9", role: "value" }
                  ]
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Nominal Typing (Like Java/Rust, Unlike TypeScript)",
        takeaway:
          "Unlike TypeScript's structural interfaces (where `{x, y}` matches anything with `x` and `y`), Lean structures are **nominal** — preventing unit/domain bugs at zero cost!",
        steps: [
          {
            id: "o1",
            caption:
              "In TypeScript, `Meters` and `Seconds` with `{ val: number }` accidentally interchange. In Lean, distinct `structure`s NEVER collide!",
            durationMs: 2800,
            highlightCode: "structure Meters where val : Nat\nstructure Seconds where val : Nat",
            leanCheck: "structure Meters where val : Nat\nstructure Seconds where val : Nat\n#check Meters.mk 10",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript (Structural)",
              toLang: "Lean 4 (Nominal `structure`)",
              fromCode: "type Meters = { val: number };\ntype Seconds = { val: number };\nconst m: Meters = { val: 5 } as Seconds; // mixes!",
              toCode: "structure Meters where val : Nat\nstructure Seconds where val : Nat\n-- Meters and Seconds can NEVER be confused!",
              mappings: [
                { fromTerm: "Branded type hack", toTerm: "`structure`", note: "Built-in nominal safety!", active: true }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "And `{ p with x := 0 }` gives clean copy-on-update syntax without mutating shared references.",
            durationMs: 2500,
            highlightCode: "{ p with x := 0 }",
            leanCheck: "structure M where v : Nat\nexample : ({ M.mk 1 with v := 2 }).v = 2 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "m", label: "{ p with v := 2 }", typeBadge: "Immutable Copy", role: "value", highlight: true }]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Nominal Newtypes & Records Without Projection Clashes",
        takeaway:
          "Unlike Haskell's global record field namespace, Lean namespaces every structure's projections (`Point.x`, `Rect.x`) and supports `p.x` dot-syntax cleanly!",
        steps: [
          {
            id: "f1",
            caption:
              "Two structures in the same file can BOTH have a field named `x` with zero name collision — Lean resolves `p.x` by `p`'s type!",
            durationMs: 2700,
            highlightCode: "structure A where x : Nat\nstructure B where x : String",
            leanCheck: "structure A where x : Nat\nstructure B where x : String\nexample : (A.mk 1).x = 1 ∧ (B.mk \"hi\").x = \"hi\" := ⟨rfl, rfl⟩",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "a", label: "a.x", typeBadge: "A.x : Nat", role: "type" },
                { id: "b", label: "b.x", typeBadge: "B.x : String", role: "value", highlight: true }
              ],
              callout: "No `DuplicateRecordFields` headaches — ever!"
            }
          },
          {
            id: "f2",
            caption:
              "Anonymous constructors `⟨a, b⟩` work whenever the target `structure` type is known from context.",
            durationMs: 2500,
            highlightCode: "def p : Point := ⟨3, 4⟩",
            leanCheck: "structure PtF where\n  x : Nat\n  y : Nat\ndef p : PtF := ⟨3, 4⟩",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "pt", label: "⟨3, 4⟩ : PtF", typeBadge: "Anonymous ctor", role: "type", highlight: true }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Generative Nominality + Definitional η",
        takeaway:
          "Each `structure` introduces a distinct nominal inductive type with primitive projections and definitional η (`⟨s.1, s.2⟩ ≡ s`).",
        steps: [
          {
            id: "p1",
            caption:
              "Nominality guarantees type abstraction while structure η keeps equational reasoning effortless.",
            durationMs: 2600,
            highlightCode: "example (p : Point) : Point.mk p.x p.y = p := rfl",
            leanCheck: "structure PtP where\n  x : Nat\n  y : Nat\nexample (p : PtP) : PtP.mk p.x p.y = p := rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "Structure η",
              hypotheses: [{ name: "p", type: "PtP", used: true }],
              tactic: { name: "rfl", active: true },
              goals: [{ expr: "⟨p.x, p.y⟩ = p ✓", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "Custom constructor names (`mk ::` or `point ::`) can be declared right inside `structure ... where`.",
            durationMs: 2500,
            highlightCode: "structure Pt where point ::\n  x : Nat\n  y : Nat",
            leanCheck: "structure PtC where point ::\n  x : Nat\n  y : Nat\n#check PtC.point 1 2",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "c", label: "PtC.point 1 2", typeBadge: "Custom Constructor", role: "type", highlight: true }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 1.5: Datatypes and Patterns — Sum Types & Pattern Matching         */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-datatypes-pattern-sorter",
    conceptTag: "Datatypes & Pattern Matching",
    summary:
      "Sum types (`inductive`) model choices (“this OR that”), and `match` sorts every possible constructor with 100% compiler-checked exhaustiveness.",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Getting-to-Know-Lean/Datatypes-and-Patterns/",
      sectionId: "datatypes-and-patterns",
      quoteExact:
        "Datatypes that allow choices are called sum types and datatypes that can include instances of themselves are called recursive datatypes.",
      fallbackIndex: 2
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Coin-Sorter Machine (`match`)!",
        takeaway:
          "A `structure` holds Field A **AND** Field B; an `inductive` sum type holds Choice A **OR** Choice B — and `match` routes every single choice to its own chute!",
        steps: [
          {
            id: "b1",
            caption:
              "Drop a `Nat` into `isZero`: `match` checks which constructor built it — `Nat.zero` drops into chute 1 (`true`), while `Nat.succ k` drops into chute 2 (`false`)!",
            durationMs: 2900,
            highlightCode: "def isZero (n : Nat) : Bool :=\n  match n with\n  | Nat.zero => true\n  | Nat.succ _ => false",
            leanCheck: "def isZero (n : Nat) : Bool :=\n  match n with\n  | Nat.zero => true\n  | Nat.succ _ => false\nexample : isZero 0 = true ∧ isZero 5 = false := ⟨rfl, rfl⟩",
            funTip: "Forget a branch in `match` and Lean immediately reminds you which case is missing!",
            visual: {
              template: "inductive-tree",
              rootLabel: "match n with",
              rootType: "Exhaustive Coin Sorter",
              probe: { label: "n = Nat.succ 4 (5)", targetBranchIndex: 1 },
              branches: [
                { ctor: "| Nat.zero", payload: "0", result: "=> true", role: "type" },
                { ctor: "| Nat.succ k", payload: "k = 4", result: "=> false", active: true, role: "value" }
              ]
            }
          },
          {
            id: "b2",
            caption:
              "And because `Nat.succ k` unwraps `k`, computing `pred` (subtract 1 safely, clamped at `0`) never underflows!",
            durationMs: 2700,
            highlightCode: "def pred : Nat → Nat | 0 => 0 | k + 1 => k",
            leanCheck: "def predSafe : Nat → Nat | 0 => 0 | k + 1 => k\nexample : predSafe 0 = 0 ∧ predSafe 5 = 4 := ⟨rfl, rfl⟩",
            visual: {
              template: "function-pipe",
              machineName: "pred",
              machineSignature: "Nat → Nat",
              input: { label: "5", type: "Nat.succ 4", stage: "consumed" },
              stages: [{ label: "unwrap `Nat.succ k`", sublabel: "k = 4", active: true, role: "value" }],
              output: { label: "4", type: "Nat", visible: true, role: "value" },
              interactiveInputs: [
                { label: "0", result: "0", note: "Hits `| 0 => 0` — never negative!" },
                { label: "1", result: "0", note: "Unwraps `succ 0` → 0!" },
                { label: "5", result: "4", note: "Unwraps `succ 4` → 4!" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Exhaustive `switch` With Destructuring Built In",
        takeaway:
          "Instead of `null` checks or brittle `if/else` chains, `match` destructures every variant cleanly and refuses to compile if you forget a case.",
        steps: [
          {
            id: "o1",
            caption:
              "Every constructor (`Option.none` vs `Option.some x`) carries only the data that makes sense for that branch!",
            durationMs: 2700,
            highlightCode: "match opt with\n| none => 0\n| some x => x + 1",
            leanCheck: "def incOrZero (o : Option Nat) : Nat := match o with | none => 0 | some x => x + 1\nexample : incOrZero (some 4) = 5 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TS",
              toLang: "Lean 4 `match`",
              fromCode: "if (x !== null) return x + 1; else return 0;",
              toCode: "match opt with\n| none => 0\n| some x => x + 1",
              mappings: [
                { fromTerm: "Null check", toTerm: "Option match", note: "Impossible to forget `none`!", active: true }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Recursive functions like `even` or `plus` shrink structurally on `k + 1` → `k`, guaranteeing termination!",
            durationMs: 2500,
            highlightCode: "def even : Nat → Bool | 0 => true | k + 1 => !(even k)",
            leanCheck: "def even : Nat → Bool | 0 => true | k + 1 => !(even k)\nexample : even 4 = true := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "even n",
              rootType: "Recursive Pattern Match",
              branches: [
                { ctor: "| 0", payload: "base", result: "true", role: "type" },
                { ctor: "| k + 1", payload: "smaller k", result: "!(even k)", active: true, role: "value" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Sum Types + Total Pattern Matching (No Incomplete Warnings)",
        takeaway:
          "Missing a pattern branch in Lean is a hard compile error (not a warning!), and structural recursion is checked automatically.",
        steps: [
          {
            id: "f1",
            caption:
              "Lean supports `n + 1` patterns natively (sugar for `Nat.succ n`) and dot-prefix constructor shorthands (`.zero`, `.succ`).",
            durationMs: 2700,
            highlightCode: "def plus (n k : Nat) : Nat := match k with | 0 => n | k' + 1 => (plus n k') + 1",
            leanCheck: "def plus (n : Nat) : Nat → Nat | 0 => n | k' + 1 => (plus n k') + 1\nexample : plus 3 2 = 5 := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "plus 3 k",
              rootType: "Total Recursion",
              branches: [
                { ctor: "| 0", payload: "base", result: "3", role: "type" },
                { ctor: "| k' + 1", payload: "k' < k", result: "(plus 3 k') + 1", active: true, role: "value" }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "And `Nat` is compiled to arbitrary-precision GMP integers at runtime even though its logical spec is Peano `zero`/`succ`!",
            durationMs: 2500,
            highlightCode: "example : Nat.succ 99 = 100 := rfl",
            leanCheck: "example : Nat.succ 99 = 100 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "l", label: "Logical Spec: zero / succ", typeBadge: "Clean Proofs", role: "proof" },
                { id: "r", label: "Runtime: GMP BigInt", typeBadge: "O(1) Speed!", role: "value", highlight: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Total Elimination & Exhaustiveness Checking",
        takeaway:
          "Because every `match` compiles to `.casesOn` / `.rec` with total exhaustiveness, partial matches can never sneak undefined behavior into proofs.",
        steps: [
          {
            id: "p1",
            caption:
              "Pattern-matching definitions automatically emit equation lemmas so `simp [isZero]` and `rfl` reduce cleanly.",
            durationMs: 2600,
            highlightCode: "def isZeroP : Nat → Bool | 0 => true | _ + 1 => false",
            leanCheck: "def isZeroP : Nat → Bool | 0 => true | _ + 1 => false\nexample (n : Nat) : isZeroP (n + 1) = false := rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "Definitional reduction on constructor",
              hypotheses: [],
              tactic: { name: "rfl", active: true },
              goals: [{ expr: "isZeroP (n + 1) = false ✓", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "Dependent matching refines types in each branch automatically (supporting indexed families later in Ch. 8!).",
            durationMs: 2500,
            highlightCode: "example (b : Bool) : (if b then true else true) = true := by cases b <;> rfl",
            leanCheck: "example (b : Bool) : (if b then true else true) = true := by cases b <;> rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "cases b",
              rootType: "Exhaustive Split",
              branches: [
                { ctor: "false", payload: "true = true", result: "rfl ✓", active: true, role: "proof" },
                { ctor: "true", payload: "true = true", result: "rfl ✓", active: true, role: "proof" }
              ]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 1.6: Polymorphism — One Cookie-Cutter Mold for Any Type            */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-polymorphism-mold",
    conceptTag: "Polymorphism (`α : Type`)",
    summary:
      "Polymorphic types and functions take types themselves as arguments (`PPoint α`, `List α`), letting one clean definition work for every type!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Getting-to-Know-Lean/Polymorphism/",
      sectionId: "polymorphism",
      quoteExact:
        "In functional programming, the term polymorphism typically refers to datatypes and definitions that take types as arguments.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "One Cookie-Cutter Mold, Any Ingredient (`List α`)!",
        takeaway:
          "Instead of writing `NatList`, `StringList`, and `BoolList` separately, write ONE `List α` mold — plug in ANY ingredient type `α` and Lean fills `{α}` in for you automatically!",
        steps: [
          {
            id: "b1",
            caption:
              "Click different types below! `PPoint α` is ONE blueprint mold that instantly stamps out `PPoint Nat`, `PPoint String`, or `PPoint Bool`!",
            durationMs: 2900,
            highlightCode: "structure PPoint (α : Type) where\n  x : α\n  y : α",
            leanCheck: "structure PPoint (α : Type) where\n  x : α\n  y : α\ndef natOrigin : PPoint Nat := { x := 0, y := 0 }",
            funTip: "Tap the ingredient types below to stamp different boxes from ONE `PPoint α` mold!",
            visual: {
              template: "function-pipe",
              machineName: "PPoint",
              machineSignature: "Type → Type",
              input: { label: "Nat", type: "Type", stage: "consumed" },
              stages: [{ label: "stamp blueprint", sublabel: "x : α, y : α", active: true, role: "type" }],
              output: { label: "PPoint Nat", type: "Type", visible: true, role: "type" },
              interactiveInputs: [
                { label: "Nat", result: "{ x := 0, y := 0 } : PPoint Nat", note: "Whole-number point!" },
                { label: "Float", result: "{ x := 1.5, y := 2.0 } : PPoint Float", note: "Decimal point!" },
                { label: "String", result: "{ x := \"A\", y := \"B\" } : PPoint String", note: "Even works on text!" }
              ]
            }
          },
          {
            id: "b2",
            caption:
              "Curly braces `{α : Type}` make Lean infer the type automatically — just write `head? [1, 2, 3]` and Lean figures out `α = Nat`!",
            durationMs: 2700,
            highlightCode: "def first? {α : Type} : List α → Option α\n  | [] => none | x :: _ => some x",
            leanCheck: "def first? {α : Type} : List α → Option α | [] => none | x :: _ => some x\nexample : first? [1, 2] = some 1 ∧ first? [\"hi\"] = some \"hi\" := ⟨rfl, rfl⟩",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "n", label: "first? [1, 2]", typeBadge: "infers α = Nat → some 1", role: "value", highlight: true },
                { id: "s", label: "first? [\"hi\"]", typeBadge: "infers α = String → some \"hi\"", role: "type" }
              ],
              callout: "Write `first?` ONCE — works on every list type forever!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Generics (`<T>`) With Automatic Type Inference",
        takeaway:
          "Lean's `(α : Type)` is `<T>`, and curly braces `{α : Type}` let callers omit `<T>` just like TypeScript/Rust generic inference — with NO type erasure quirks!",
        steps: [
          {
            id: "o1",
            caption:
              "In OOP “polymorphism” often means subclassing; in Lean it means parametric generics (`PPoint α`, `List α`, `Option α`).",
            durationMs: 2800,
            highlightCode: "def replaceX {α : Type} (p : PPoint α) (newX : α) : PPoint α := { p with x := newX }",
            leanCheck: "structure PP (α : Type) where\n  x : α\n  y : α\ndef replaceX {α : Type} (p : PP α) (newX : α) : PP α := { p with x := newX }\nexample : (replaceX (PP.mk 1 2) 9).x = 9 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java Generics",
              toLang: "Lean 4 Polymorphism",
              fromCode: "function replaceX<T>(p: PPoint<T>, newX: T): PPoint<T>",
              toCode: "def replaceX {α : Type} (p : PPoint α) (newX : α) : PPoint α",
              mappings: [
                { fromTerm: "<T>", toTerm: "{α : Type}", note: "Inferred automatically at call sites!", active: true },
                { fromTerm: "List<T> / T?", toTerm: "List α / Option α", note: "Built-in polymorphic types" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "And `Sum α β` (`α ⊕ β`), `Prod α β` (`α × β`), `Option α`, and `Unit` are all plain polymorphic inductives!",
            durationMs: 2500,
            highlightCode: "example : (Sum.inl 5 : Nat ⊕ String) = Sum.inl 5 := rfl",
            leanCheck: "example : (Sum.inl 5 : Nat ⊕ String) = Sum.inl 5 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "p", label: "α × β", typeBadge: "Pair (AND)", role: "type" },
                { id: "s", label: "α ⊕ β", typeBadge: "Either (OR)", role: "value", highlight: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Explicit Types as Ordinary First-Class Arguments",
        takeaway:
          "Because types ARE expressions in Lean, parametric polymorphism is just ordinary dependent function abstraction `(α : Type) → ...` — with `{α}` marking implicit inference!",
        steps: [
          {
            id: "f1",
            caption:
              "Unlike Haskell's separate kind/type worlds, `PPoint : Type → Type` is literally a function from `Type` to `Type`!",
            durationMs: 2700,
            highlightCode: "#check (List : Type → Type)",
            leanCheck: "#check (List : Type → Type)",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "f", label: "List : Type → Type", typeBadge: "Type-level function!", role: "type", highlight: true }
              ],
              callout: "No separate type-lambda syntax needed — one uniform function language!"
            }
          },
          {
            id: "f2",
            caption:
              "Even `Option.some` and `List.nil` take `{α : Type}` implicitly, and you can supply `(α := Nat)` when the list is empty (`([] : List Nat)`).",
            durationMs: 2500,
            highlightCode: "example : ([] : List Nat).length = 0 := rfl",
            leanCheck: "example : ([] : List Nat).length = 0 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "e", label: "([] : List Nat)", typeBadge: "Annotated empty list", role: "value", highlight: true }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Universe-Polymorphic Π-Abstraction",
        takeaway:
          "Polymorphic definitions are universe-polymorphic dependent functions `{α : Type u} → ...`, unifying System F and dependent types.",
        steps: [
          {
            id: "p1",
            caption:
              "Lean's standard `List.{u}`, `Option.{u}`, and `Prod.{u, v}` work across every universe level `Type u` automatically.",
            durationMs: 2600,
            highlightCode: "#check @Option.map",
            leanCheck: "#check @Option.map",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Type (u + 1)", subtitle: "Holds Type u", items: ["List : Type u → Type u"], role: "type" },
                { name: "Type u", subtitle: "Any level u!", items: ["α", "List α", "Option α"], active: true, highlightItem: "List α", role: "value" }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "Notice `List.length_append` is proved once polymorphically for ALL `{α : Type u}`!",
            durationMs: 2500,
            highlightCode: "example (xs ys : List α) : (xs ++ ys).length = xs.length + ys.length := List.length_append",
            leanCheck: "example (α : Type) (xs ys : List α) : (xs ++ ys).length = xs.length + ys.length := List.length_append",
            visual: {
              template: "proof-board",
              scopeLabel: "Polymorphic theorem",
              hypotheses: [{ name: "xs, ys", type: "List α", used: true }],
              tactic: { name: "List.length_append", active: true },
              goals: [{ expr: "(xs ++ ys).length = xs.length + ys.length ✓", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 2.2: Hello, World! Step By Step — IO Actions & ←                   */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-io-step-by-step",
    conceptTag: "IO Actions & `←`",
    summary:
      "An `IO α` value is a recipe card describing real-world interaction; inside `do`, `let x ← action` runs that recipe step and binds its real-world result `x`.",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Hello___-World___/Step-By-Step/",
      sectionId: "stdio",
      quoteExact:
        "To execute a let statement that uses a ←, start by evaluating the expression to the right of the arrow",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Recipe Cards vs Cooking in the Kitchen (`IO` & `←`)",
        takeaway:
          "Pure Lean code writes recipe cards (`IO String`) without touching the world; inside `do`, the arrow `←` hands a recipe card to Lean's kitchen to actually run it and bring back the result!",
        steps: [
          {
            id: "b1",
            caption:
              "`IO.getStdin` doesn't grab input immediately — it's a recipe card! The `←` arrow tells the `do` kitchen: “run this step NOW and hand me `stdin`!”",
            durationMs: 2900,
            highlightCode: "let stdin ← IO.getStdin\nlet stdout ← IO.getStdout\nstdout.putStrLn \"Hello!\"",
            leanCheck: "def greet : IO Unit := do\n  let stdout ← IO.getStdout\n  stdout.putStrLn \"Hello!\"",
            funTip: "Think `:=` for pure math values, `←` for running an `IO` action!",
            visual: {
              template: "monad-railway",
              monadName: "IO Kitchen Pipeline",
              happyLabel: "Real-World Effect Track (ok)",
              bypassLabel: "IO Error Track (throw)",
              stations: [
                { label: "getStdin", op: "← handle", status: "pass" },
                { label: "getLine", op: "← \"Alice\"", status: "active" },
                { label: "putStrLn", op: "print!", status: "idle" }
              ],
              token: { label: "\"Alice\"", track: "happy", atStation: 1 },
              interactiveDetourAt: 1,
              detourLabel: "IO.Error"
            }
          },
          {
            id: "b2",
            caption:
              "Notice the difference: `let line := input.trim` uses `:=` (pure string math!), while `let input ← stdin.getLine` uses `←` (real-world I/O!).",
            durationMs: 2800,
            highlightCode: "let input ← stdin.getLine   -- runs IO!\nlet name := input.trim      -- pure value!",
            leanCheck: "def demoIO : IO String := do\n  let name := \"Lean\".toUpper\n  pure s!\"Hi, {name}!\"",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "io", label: "let x ← action", typeBadge: "Runs IO α → gives α", role: "effect", highlight: true },
                { id: "pure", label: "let y := expr", typeBadge: "Pure calculation", role: "value" }
              ],
              callout: "Seeing `←` tells you at a glance EVERY line that talks to the outside world!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "`let x ← act` Works Just Like `const x = await act`!",
        takeaway:
          "If you know `async`/`await`, you ALREADY know `do`/`←`: an `IO α` is a lazy `Promise<α>` recipe, and `←` awaits its execution inside `do`!",
        steps: [
          {
            id: "o1",
            caption:
              "Just like `await` unwraps `Promise<String>` into `String` inside `async`, `←` unwraps `IO String` into `String` inside `do`!",
            durationMs: 2800,
            highlightCode: "def main : IO Unit := do\n  let stdin ← IO.getStdin\n  let line ← stdin.getLine\n  IO.println line",
            leanCheck: "def greetOop : IO Unit := do\n  let msg := \"Hello\"\n  IO.println msg",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript async/await",
              toLang: "Lean 4 `do` / `IO`",
              fromCode: "async function main(): Promise<void> {\n  const line = await readLine();\n  console.log(line);\n}",
              toCode: "def main : IO Unit := do\n  let line ← stdin.getLine\n  IO.println line",
              mappings: [
                { fromTerm: "Promise<T>", toTerm: "IO T", note: "Description of effectful step", active: true },
                { fromTerm: "await expr", toTerm: "← expr", note: "Executes step & binds result", active: true }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Crucial bonus: creating an `IO` value does NOT run it yet — you can store actions in a `List (IO Unit)` and execute them when you choose!",
            durationMs: 2600,
            highlightCode: "def actions : List (IO Unit) := [IO.println \"A\", IO.println \"B\"]",
            leanCheck: "def actions : List (IO Unit) := [IO.println \"A\", IO.println \"B\"]",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "a", label: "actions : List (IO Unit)", typeBadge: "First-class recipes!", role: "effect", highlight: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "First-Class `IO` Actions + Nested `←` Lifting",
        takeaway:
          "Just like Haskell's `IO`, Lean separates pure evaluation from effect execution — plus Lean lets you inline `←` directly inside expressions (`IO.println (← stdin.getLine)`)!",
        steps: [
          {
            id: "f1",
            caption:
              "Lean's `do` block even supports nested `←` expressions so you don't need temporary names for every intermediate bind!",
            durationMs: 2700,
            highlightCode: "IO.println s!\"You typed: {(← stdin.getLine).trim}\"",
            leanCheck: "def nestedDemo (getName : IO String) : IO Unit := do\n  IO.println s!\"Hi {(← getName)}\"",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell `do`",
              toLang: "Lean 4 `do`",
              fromCode: "line <- getLine\nputStrLn (trim line)",
              toCode: "IO.println (← stdin.getLine).trim",
              mappings: [
                { fromTerm: "x <- act", toTerm: "let x ← act (or inline `←`!)", note: "Nested `←` lifts automatically!", active: true }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Under the hood, `IO α` is `EIO IO.Error α` — a real-world state token threaded linearly through compiled C code!",
            durationMs: 2500,
            highlightCode: "#check (IO : Type → Type)",
            leanCheck: "#check (IO : Type → Type)",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "io", label: "IO α = RealWorld → EStateM.Result IO.Error RealWorld α", typeBadge: "Linear World Token", role: "effect", highlight: true }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "World-Token `EStateM` Semantics of `IO`",
        takeaway:
          "Lean models `IO` cleanly inside pure type theory as `EStateM IO.Error IO.RealWorld`, preserving logical soundness even in programs with full OS effects.",
        steps: [
          {
            id: "p1",
            caption:
              "Because `IO.RealWorld` is an opaque linear token, pure theorems can never forge or inspect OS state — soundness stays 100% intact!",
            durationMs: 2700,
            highlightCode: "#check @IO.println",
            leanCheck: "#check @IO.println",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "pure", label: "Pure Core & Prop", typeBadge: "Sound Logic", role: "proof" },
                { id: "io", label: "IO α (EStateM RealWorld)", typeBadge: "Contained Effects", role: "effect", highlight: true }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "The `do` elaborator desugars `let x ← m` straight into `Bind.bind` (`>>=`), keeping `IO` completely compatible with polymorphic monad code.",
            durationMs: 2500,
            highlightCode: "def pureVal : IO Nat := pure 42",
            leanCheck: "def pureVal : IO Nat := pure 42",
            visual: {
              template: "monad-railway",
              monadName: "EStateM IO.Error RealWorld",
              happyLabel: "ok a world'",
              bypassLabel: "error e world'",
              stations: [
                { label: "pure 42", op: "ok 42 w", status: "pass" },
                { label: "bind", op: "thread w'", status: "active" }
              ],
              token: { label: "42", track: "happy", atStation: 1 }
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Interlude 1: Propositions, Proofs, and Indexing — Safe xs[i]!          */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-interlude-safe-indexing",
    conceptTag: "Compile-Time Bounds Proofs (`xs[i]`)",
    summary:
      "Indexing `xs[2]` in Lean secretly requires a mathematical proof that `2 < xs.length` — eliminating `IndexOutOfBoundsException` forever!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Interlude___-Propositions___-Proofs___-and-Indexing/",
      sectionId: "props-proofs-indexing",
      quoteExact:
        "However, attempting to extract the fourth element results in a compile-time error, rather than a run-time error:",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Zero Crashes Forever: The Secret Ticket Inside `xs[i]`!",
        takeaway:
          "Whenever you write `critters[2]`, Lean secretly checks a math key proving `2 < 3` BEFORE your program runs — so out-of-bounds crashes literally cannot happen!",
        steps: [
          {
            id: "b1",
            caption:
              "`critters` has 3 animals (indices `0, 1, 2`). Writing `critters[2]` automatically builds the proof key `2 < 3` and unlocks `\"owl\"`!",
            durationMs: 2800,
            highlightCode: "def critters := [\"hedgehog\", \"deer\", \"owl\"]\n#eval critters[2]   -- ✓ \"owl\" (2 < 3 proved!)",
            leanCheck: "def critters := [\"hedgehog\", \"deer\", \"owl\"]\nexample : critters[2] = \"owl\" := rfl",
            funTip: "Need a safe fallback when the index might be too big? Use `critters[3]?` — it returns `none`!",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "Bounds Lock: critters[2]",
              lockExpr: "2 < critters.length (3)",
              keys: [
                { id: "k1", label: "by decide : 2 < 3", fitsLabel: "Auto-proved!", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "SAFE → \"owl\" ✓",
              funCaption: "Lean automatically minted the proof `2 < 3` at compile time!"
            }
          },
          {
            id: "b2",
            caption:
              "Try `critters[3]`? Because `3 < 3` is FALSE, no proof key exists — Lean locks the door at COMPILE TIME instead of crashing your user's app!",
            durationMs: 2800,
            highlightCode: "critters[3]    -- ✕ Compile error: failed to prove 3 < 3!\ncritters[3]?   -- ✓ none (Option String)",
            leanCheck: "def critters2 := [\"hedgehog\", \"deer\", \"owl\"]\nexample : critters2[3]? = none := rfl",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "Bounds Lock: critters[3]",
              lockExpr: "3 < 3 (IMPOSSIBLE!)",
              keys: [
                { id: "k1", label: "no key exists!", fitsLabel: "Blocked at compile time!", inserted: false, role: "effect" }
              ],
              unlocked: false,
              funCaption: "Zero runtime IndexOutOfBounds crashes — caught before shipping!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Goodbye `ArrayIndexOutOfBoundsException` & Panics!",
        takeaway:
          "Java throws at runtime, Rust panics at runtime, C++ causes UB — Lean demands a compile-time `i < xs.length` proof (auto-discharged by `get_elem_tactic`), or `xs[i]?` for `Option`!",
        steps: [
          {
            id: "o1",
            caption:
              "Three clean choices in Lean: `xs[i]` (proven in bounds!), `xs[i]?` (returns `Option`), or `xs[i]!` (explicit panic if you opt in).",
            durationMs: 2800,
            highlightCode: "xs[i]   -- proven safe!\nxs[i]?  -- Option α",
            leanCheck: "def arr := #[10, 20, 30]\nexample : arr[1] = 20 ∧ arr[9]? = none := ⟨rfl, rfl⟩",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / Rust",
              toLang: "Lean 4 Indexing",
              fromCode: "arr[3]  // runtime crash / panic!",
              toCode: "arr[2]  // compile-time proof 2 < 3 (erased!)\narr[3]? // safe Option.none",
              mappings: [
                { fromTerm: "Runtime bounds check", toTerm: "Erased `i < arr.size` proof", note: "Zero crash AND zero runtime cost!", active: true }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Even better: your own functions can accept `(h : xs.length > 2)` so callers prove the invariant once up front!",
            durationMs: 2600,
            highlightCode: "def third (xs : List α) (ok : xs.length > 2) : α := xs[2]",
            leanCheck: "def third (xs : List α) (ok : xs.length > 2) : α := xs[2]\nexample : third [10, 20, 30] (by decide) = 30 := rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "Inside `third`",
              hypotheses: [{ name: "ok", type: "xs.length > 2", used: true }],
              tactic: { name: "get_elem_tactic", note: "Auto-uses `ok`!", active: true },
              goals: [{ expr: "2 < xs.length ✓", status: "solved" }]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Total Indexing via `GetElem` + Auto-Param Tactics",
        takeaway:
          "Lean's `xs[i]` syntax desugars to `GetElem.getElem xs i (by get_elem_tactic)`, replacing partial `head`/`!!` functions with total, erased proofs!",
        steps: [
          {
            id: "f1",
            caption:
              "No more partial Haskell `xs !! 3` exceptions! Every `xs[i]` takes an implicit `Prop` evidence argument synthesized automatically when provable.",
            durationMs: 2700,
            highlightCode: "GetElem.getElem xs 2 (by decide)",
            leanCheck: "example : [\"a\", \"b\", \"c\"][2] = \"c\" := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "xs", label: "xs[2]", typeBadge: "desugars to getElem xs 2 proof", role: "proof", highlight: true }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "And `by decide` / `by omega` automatically prove arithmetic inequalities about `List.length` and `Array.size`!",
            durationMs: 2500,
            highlightCode: "example : 2 < [\"a\", \"b\", \"c\"].length := by decide",
            leanCheck: "example : 2 < [\"a\", \"b\", \"c\"].length := by decide",
            visual: {
              template: "proof-board",
              scopeLabel: "Decidable bounds check",
              hypotheses: [],
              tactic: { name: "decide", active: true },
              goals: [{ expr: "2 < 3 ✓", status: "solved" }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Auto-Param Proof Obligations in `GetElem`",
        takeaway:
          "`xs[i]` demonstrates Lean's `autoParam` idiom (`valid : valid xs i := by get_elem_tactic`), making proof-carrying code feel as ergonomic as unverified languages.",
        steps: [
          {
            id: "p1",
            caption:
              "You can pass a custom proof explicitly with `xs[i]'h` whenever `get_elem_tactic` needs a non-trivial lemma.",
            durationMs: 2700,
            highlightCode: "def thirdP (xs : List α) (h : 2 < xs.length) : α := xs[2]'h",
            leanCheck: "def thirdP (xs : List α) (h : 2 < xs.length) : α := xs[2]'h",
            visual: {
              template: "proof-board",
              scopeLabel: "Explicit proof witness `xs[2]'h`",
              hypotheses: [{ name: "h", type: "2 < xs.length", used: true }],
              tactic: { name: "xs[2]'h", active: true },
              goals: [{ expr: "α (verified in-bounds) ✓", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "Because the validity proof lives in `Prop`, it is completely erased during compilation!",
            durationMs: 2500,
            highlightCode: "example (xs : Array Nat) (h : 0 < xs.size) : Nat := xs[0]'h",
            leanCheck: "example (xs : Array Nat) (h : 0 < xs.size) : Nat := xs[0]'h",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "e", label: "xs[0]'h", typeBadge: "Zero-overhead verified access", role: "proof", highlight: true }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 4.1: Overloading & Type Classes — Positive Numbers (AdapterSocket) */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-typeclasses-pos-adapters",
    conceptTag: "Overloading (`Add`, `OfNat`)",
    summary:
      "Custom types like `Pos` don't automatically support `+` or literals like `1` — registering `instance : Add Pos` and `OfNat` snaps them straight into Lean's standard operators!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Overloading-and-Type-Classes/Positive-Numbers/",
      sectionId: "positive-numbers",
      quoteExact:
        "Each of these error messages begins with failed to synthesize. This indicates that the error is due to an overloaded operation",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Teaching Lean's `+` Operator About Your Brand-New Type (`Pos`)!",
        takeaway:
          "When you see `failed to synthesize Add Pos`, Lean is simply saying: “I checked the adapter shelf and didn't find a `+` plug for `Pos` yet!” Add ONE `instance`, and `+` works everywhere!",
        steps: [
          {
            id: "b1",
            caption:
              "Click the types on the shelf below! `Nat` and `Int` already have `+` plugs — but our brand-new `Pos` (positive numbers ≥ 1) doesn't until we build its `instance`!",
            durationMs: 3100,
            highlightCode: "inductive Pos : Type where | one | succ : Pos → Pos\n-- Pos.one + Pos.one  → failed to synthesize Add Pos!",
            leanCheck: "inductive Pos where | one | succ : Pos → Pos\ndef Pos.plus : Pos → Pos → Pos | .one, k => .succ k | .succ n, k => .succ (n.plus k)",
            funTip: "Tap `Pos (before instance)` vs `Pos (after instance)` below!",
            visual: {
              template: "adapter-socket",
              socketName: "+  ([Add α])",
              socketSignature: "add : α → α → α",
              callExample: "a + b",
              adapters: [
                {
                  id: "nat",
                  typeName: "Nat",
                  instanceName: "instAddNat",
                  behavior: "Built-in whole-number addition",
                  sampleResult: "3 + 4 = 7",
                  available: true
                },
                {
                  id: "posBefore",
                  typeName: "Pos (before instance)",
                  behavior: "No adapter on the shelf yet!",
                  sampleResult: "failed to synthesize HAdd Pos Pos Pos",
                  available: false,
                  selected: true
                },
                {
                  id: "posAfter",
                  typeName: "Pos (with instance!)",
                  instanceName: "instance : Add Pos",
                  behavior: "Wired to `Pos.plus`!",
                  sampleResult: "Pos.one + Pos.one = Pos.succ .one (2!)",
                  available: true
                }
              ],
              promptHint: "Click to compare `Pos` before and after registering `instance : Add Pos`:"
            }
          },
          {
            id: "b2",
            caption:
              "Snap `instance : Add Pos` AND `instance : OfNat Pos (n + 1)` onto the shelf — now even `1 + 2 : Pos` compiles cleanly, while `0 : Pos` is STILL rejected!",
            durationMs: 2900,
            highlightCode: "instance : Add Pos where add := Pos.plus\n-- Now `(1 : Pos) + 2` works, and `(0 : Pos)` is rejected!",
            leanCheck: "inductive Pos2 where | one | succ : Pos2 → Pos2\ndef Pos2.plus : Pos2 → Pos2 → Pos2 | .one, k => .succ k | .succ n, k => .succ (n.plus k)\ninstance : Add Pos2 where add := Pos2.plus\ninstance : OfNat Pos2 (n + 1) where ofNat := let rec f : Nat → Pos2 | 0 => .one | k + 1 => .succ (f k); f n\nexample : (1 : Pos2) + 1 = 2 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "Literal  ([OfNat Pos n])",
              socketSignature: "ofNat : Pos",
              callExample: "(n : Pos)",
              adapters: [
                {
                  id: "lit1",
                  typeName: "1, 2, 3, ... (n + 1)",
                  instanceName: "OfNat Pos (n + 1)",
                  behavior: "Every positive literal matches `n + 1`!",
                  sampleResult: "(2 : Pos) = Pos.succ .one",
                  available: true,
                  selected: true
                },
                {
                  id: "lit0",
                  typeName: "0 (Zero!)",
                  behavior: "0 does NOT match `n + 1` — blocked by design!",
                  sampleResult: "failed to synthesize OfNat Pos 0 ✓",
                  available: false
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Operator Overloading + Compile-Time Literal Validation!",
        takeaway:
          "Lean's `+` (`Add`) and number literals (`OfNat α n`) are type classes — letting you even reject `0 : Pos` at compile time via pattern matching on `n + 1`!",
        steps: [
          {
            id: "o1",
            caption:
              "Unlike C++/Python operator overloading, `OfNat Pos (n + 1)` even inspects the literal value at compile time, allowing `1`, `2`, `42` while rejecting `0`!",
            durationMs: 2800,
            highlightCode: "instance : OfNat Pos (n + 1) where ...",
            leanCheck: "inductive PosO where | one | succ : PosO → PosO\ninstance : OfNat PosO (n + 1) where ofNat := let rec f : Nat → PosO | 0 => .one | k + 1 => .succ (f k); f n\n#check (42 : PosO)",
            visual: {
              template: "mental-bridge",
              fromLang: "Python / C++",
              toLang: "Lean 4 `Add` & `OfNat`",
              fromCode: "def __add__(self, other): ... # runtime only\nPos(0) # throws at runtime!",
              toCode: "instance : Add Pos where add := Pos.plus\ninstance : OfNat Pos (n + 1) where ...\n-- (0 : Pos) fails at COMPILE TIME!",
              mappings: [
                { fromTerm: "`__add__` / `operator+`", toTerm: "`instance : Add Pos`", note: "Type-class driven overloading", active: true },
                { fromTerm: "Runtime guard `n > 0`", toTerm: "`OfNat Pos (n + 1)`", note: "Zero rejected at compile time!", active: true }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "And implementing `ToString Pos` plugs `Pos` straight into `IO.println` and `s!\"count = {p}\"` interpolation!",
            durationMs: 2500,
            highlightCode: "instance : ToString Pos where toString p := toString p.toNat",
            leanCheck: "inductive PosS where | one | succ : PosS → PosS\ndef PosS.toNat : PosS → Nat | .one => 1 | .succ k => k.toNat + 1\ninstance : ToString PosS where toString p := toString p.toNat\nexample : toString (PosS.succ .one) = \"2\" := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "ts", label: "toString (Pos.succ .one)", typeBadge: "\"2\"", role: "value", highlight: true }]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Type-Indexed `OfNat` vs Haskell `Num` + Heterogeneous `HAdd`",
        takeaway:
          "Unlike Haskell's monolithic `Num` (where `fromInteger 0` can't reject `0` at compile time!), Lean's `OfNat α (n : Nat)` indexes on the literal itself, and `+` uses heterogeneous `HAdd`!",
        steps: [
          {
            id: "f1",
            caption:
              "Indexing `OfNat` by `(n : Nat)` lets you accept ONLY `n + 1` — impossible with Haskell's `fromInteger :: Integer -> a`!",
            durationMs: 2800,
            highlightCode: "class OfNat (α : Type u) (_ : Nat) where ofNat : α",
            leanCheck: "#check @OfNat.ofNat",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell `Num`",
              toLang: "Lean 4 `Add` + `OfNat`",
              fromCode: "fromInteger :: Integer -> Pos -- can't statically ban 0!",
              toCode: "instance : OfNat Pos (n + 1) -- statically bans 0!",
              mappings: [
                { fromTerm: "Monolithic `Num`", toTerm: "Fine-grained `Add`, `Mul`, `OfNat`", note: "Only implement ops that actually exist!", active: true }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Similarly, `Add α` automatically feeds into `HAdd α α α`, while `HAdd` also supports mixed-type `+` like `Pos + Nat → Pos`!",
            durationMs: 2500,
            highlightCode: "#check @HAdd.hAdd",
            leanCheck: "#check @HAdd.hAdd",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "h", label: "HAdd α β γ", typeBadge: "Heterogeneous `+`!", role: "type", highlight: true }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Fine-Grained Operator Classes & Synthesized Coercions",
        takeaway:
          "Separating `Add`, `Mul`, `Zero`, `One`, and `OfNat α n` avoids forcing unnatural operations onto semigroups, positive naturals, or matrices.",
        steps: [
          {
            id: "p1",
            caption:
              "`Add Pos` cleanly captures a semigroup without pretending `0 : Pos` exists.",
            durationMs: 2600,
            highlightCode: "#check @Add.add",
            leanCheck: "#check @Add.add",
            visual: {
              template: "adapter-socket",
              socketName: "HAdd α β γ",
              socketSignature: "hAdd : α → β → γ",
              callExample: "x + y",
              adapters: [
                { id: "a", typeName: "Add α → HAdd α α α", instanceName: "instHAdd", behavior: "Default homogeneous bridge", sampleResult: "x + y : α", available: true, selected: true },
                { id: "b", typeName: "Custom HAdd Pos Nat Pos", instanceName: "custom", behavior: "Mixed-type addition!", sampleResult: "p + 0 : Pos", available: true }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "`default_instance` guides Lean when choosing `Nat` for unannotated literals like `2 + 3`.",
            durationMs: 2500,
            highlightCode: "example : 2 + 3 = 5 := rfl",
            leanCheck: "example : 2 + 3 = 5 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "d", label: "default_instance : OfNat Nat n", typeBadge: "Avoids ambiguous literals", role: "proof", highlight: true }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 5.3: do-Notation for Monads — Clean Lines Become >>=               */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-monad-do-desugar",
    conceptTag: "`do`-Notation Desugaring",
    summary:
      "Every `do` block is pure syntactic sugar: `let x ← e1; e2` translates mechanically into `e1 >>= fun x => e2` for ANY monad (`Option`, `Except`, `State`, `IO`)!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Monads/do--Notation-for-Monads/",
      sectionId: "monad-do-notation",
      quoteExact:
        "The second translation is used when the first statement of the do is a let with an arrow, binding a local variable.",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "`do` Notation: Friendly Checklist on Top, `>>=` Railway Underneath!",
        takeaway:
          "You never have to write nested `>>= fun x => ...` by hand! Write clean top-to-bottom `do` lines and Lean rewires them onto the `>>=` railway automatically!",
        steps: [
          {
            id: "b1",
            caption:
              "Write clean step-by-step lines inside `do` for `Option` — flip the switch below to see how `none` short-circuits out of the whole `do` block instantly!",
            durationMs: 3000,
            highlightCode: "def firstThird (xs : List Nat) : Option Nat := do\n  let a ← xs[0]?\n  let c ← xs[2]?\n  pure (a + c)",
            leanCheck: "def firstThird (xs : List Nat) : Option Nat := do\n  let a ← xs[0]?\n  let c ← xs[2]?\n  pure (a + c)\nexample : firstThird [10, 20, 30] = some 40 ∧ firstThird [10] = none := ⟨rfl, rfl⟩",
            funTip: "Click “⚡ Test Failure” below to see `let c ← xs[2]?` short-circuit the `do` block!",
            visual: {
              template: "monad-railway",
              monadName: "do-block (Option)",
              happyLabel: "Keep going (some)",
              bypassLabel: "Early exit (none)",
              stations: [
                { label: "let a ← xs[0]?", op: "a = 10", status: "pass" },
                { label: "let c ← xs[2]?", op: "c = 30", status: "pass" },
                { label: "pure (a + c)", op: "some 40", status: "active" }
              ],
              token: { label: "40", track: "happy", atStation: 2 },
              interactiveDetourAt: 1,
              detourLabel: "none"
            }
          },
          {
            id: "b2",
            caption:
              "Even cleaner: with Lean's inline `←`, that entire 3-line `do` block shrinks to ONE sunny line: `pure ((← xs[0]?) + (← xs[2]?))`!",
            durationMs: 2700,
            highlightCode: "def firstThirdShort (xs : List Nat) : Option Nat := do\n  pure ((← xs[0]?) + (← xs[2]?))",
            leanCheck: "def firstThirdShort (xs : List Nat) : Option Nat := do\n  pure ((← xs[0]?) + (← xs[2]?))\nexample : firstThirdShort [10, 20, 30] = some 40 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "d", label: "do let a ← e1; e2", typeBadge: "Clean `do` Syntax", role: "type" },
                { id: "b", label: "e1 >>= fun a => e2", typeBadge: "Exact Same Meaning!", role: "value", highlight: true }
              ],
              arrows: [{ from: "d", to: "b", label: "desugars to" }]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "One `do` Syntax Works for `Option`, `Except`, `State`, AND `IO`!",
        takeaway:
          "Instead of separate syntax for `?.`, `try/catch`, and `async/await`, Lean's `do` works identically across EVERY `Monad` — and even supports local `let mut` and `for` loops!",
        steps: [
          {
            id: "o1",
            caption:
              "Every `let x ← expr` line becomes `expr >>= fun x => ...`, giving you clean early-return ergonomics for ANY custom monad!",
            durationMs: 2800,
            highlightCode: "let a ← xs[0]?\nlet c ← xs[2]?\npure (a + c)",
            leanCheck: "def sumTwo (xs : List Nat) : Option Nat := do\n  let a ← xs[0]?\n  let b ← xs[1]?\n  return a + b\nexample : sumTwo [4, 6] = some 10 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Rust `?` / JS `await`",
              toLang: "Lean 4 `do`",
              fromCode: "let a = xs.get(0)?;\nlet c = xs.get(2)?;\nSome(a + c)",
              toCode: "do\n  let a ← xs[0]?\n  let c ← xs[2]?\n  pure (a + c)",
              mappings: [
                { fromTerm: "`?` operator", toTerm: "`let a ← ...`", note: "Works for Option, Except, State, IO, & your own monads!", active: true }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Inside `do`, `return x` calls `pure x` (lifting the value and exiting the block cleanly).",
            durationMs: 2500,
            highlightCode: "return a + c   -- calls pure (a + c)",
            leanCheck: "example : (do return 5 : Option Nat) = some 5 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "r", label: "return x", typeBadge: "pure x", role: "value", highlight: true }]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Mechanical Desugaring + Local Mutable Loops",
        takeaway:
          "Lean's `do` generalizes Haskell's `do`: standard `let x ← e; k` desugars to `e >>= fun x => k`, while `let mut` / `for` desugar into `StateT` / `ForIn`!",
        steps: [
          {
            id: "f1",
            caption:
              "Notice `do` works polymorphically over any `[Monad m]` — zero boilerplate to switch from `Option` to `Except String`!",
            durationMs: 2700,
            highlightCode: "def addM [Monad m] (mx my : m Nat) : m Nat := do\n  pure ((← mx) + (← my))",
            leanCheck: "def addM [Monad m] (mx my : m Nat) : m Nat := do\n  pure ((← mx) + (← my))\nexample : addM (some 3) (some 4) = some 7 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell `do`",
              toLang: "Lean 4 `do`",
              fromCode: "x <- mx; y <- my; pure (x + y)",
              toCode: "pure ((← mx) + (← my))",
              mappings: [
                { fromTerm: "Explicit binds", toTerm: "Nested `←` lifting", note: "Left-to-right desugaring to `>>=`!", active: true }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Even `do` statements without a variable (`e1; e2`) desugar to `e1 >>= fun () => e2`.",
            durationMs: 2500,
            highlightCode: "e1; e2   ≡   e1 >>= fun () => e2",
            leanCheck: "example : (do let _ ← some (); pure 7) = some 7 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "s", label: "e1; e2", typeBadge: "e1 >>= fun () => e2", role: "type", highlight: true }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Lawful Monad Proofs Over `do` Blocks",
        takeaway:
          "Because `do` desugars transparently to `pure` and `>>=`, `simp [Bind.bind, Option.bind]` reduces monadic programs directly in proofs!",
        steps: [
          {
            id: "p1",
            caption:
              "Desugared `do` blocks are ordinary kernel terms — making equational proofs over monadic code completely straightforward!",
            durationMs: 2700,
            highlightCode: "example (x : Nat) : (do let y ← some x; pure (y + 1)) = some (x + 1) := rfl",
            leanCheck: "example (x : Nat) : (do let y ← some x; pure (y + 1)) = some (x + 1) := rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "Left identity in `do`",
              hypotheses: [],
              tactic: { name: "rfl", note: "Desugars to `some (x + 1)`!", active: true },
              goals: [{ expr: "(do let y ← some x; pure (y + 1)) = some (x + 1) ✓", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "`LawfulMonad` laws (`pure_bind`, `bind_pure`, `bind_assoc`) justify refactoring any `do` block safely.",
            durationMs: 2500,
            highlightCode: "example (mx : Option Nat) : (mx >>= pure) = mx := by cases mx <;> rfl",
            leanCheck: "example (mx : Option Nat) : (mx >>= pure) = mx := by cases mx <;> rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "Right identity law",
              hypotheses: [],
              tactic: { name: "cases mx <;> rfl", active: true },
              goals: [{ expr: "mx >>= pure = mx ✓", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 6.2: Applicative Functors — Wrapped Function Application (<*>)     */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-applicative-seq",
    conceptTag: "Applicative Functors (`<*>`)",
    summary:
      "`Applicative` sits between `Functor` and `Monad`: `pure` wraps a value, and `seq` (`<*>`) applies a wrapped function to a wrapped argument — short-circuiting cleanly!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Functors___-Applicative-Functors___-and-Monads/Applicative-Functors/",
      sectionId: "applicative",
      quoteExact:
        "An applicative functor is a functor that has two additional operations available: pure and seq.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Opening Two Gift Boxes Together (`<*>`)!",
        takeaway:
          "Got a function inside a box (`some (+ 10)`) AND a number inside a box (`some 5`)? `<*>` opens BOTH boxes together and wraps the answer (`some 15`) — or stays `none` if EITHER box is empty!",
        steps: [
          {
            id: "b1",
            caption:
              "Flip the live switch below! When BOTH boxes hold treasures (`some (· + 10)` and `some 5`), `<*>` combines them into `some 15`. If the function box is `none`, it skips computing the argument completely!",
            durationMs: 3000,
            highlightCode: "some (· + 10) <*> some 5   =   some 15",
            leanCheck: "example : (some (· + 10) <*> some 5) = some 15 := rfl\nexample : ((none : Option (Nat → Nat)) <*> some 5) = none := rfl",
            funTip: "Tap “⚡ Test Failure” below to see `<*>` short-circuit when the function box is `none`!",
            visual: {
              template: "monad-railway",
              monadName: "Applicative Option (<*>)",
              happyLabel: "Both Boxes Full (some)",
              bypassLabel: "Empty Box (none)",
              stations: [
                { label: "pure (· + 10)", op: "boxed fn", status: "pass" },
                { label: "<*> some 5", op: "apply!", status: "pass" },
                { label: "result", op: "some 15", status: "active" }
              ],
              token: { label: "15", track: "happy", atStation: 2 },
              interactiveDetourAt: 0,
              detourLabel: "none (arg skipped!)"
            }
          },
          {
            id: "b2",
            caption:
              "Chain `<$>` and `<*>` to feed MULTIPLE boxed inputs into an ordinary multi-argument function like `Nat.add`!",
            durationMs: 2700,
            highlightCode: "Nat.add <$> some 10 <*> some 5   =   some 15",
            leanCheck: "example : (Nat.add <$> some 10 <*> some 5) = some 15 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "a", label: "some 10", typeBadge: "Option Nat", role: "value" },
                { id: "b", label: "some 5", typeBadge: "Option Nat", role: "value" },
                { id: "c", label: "some 15", typeBadge: "Nat.add <$> a <*> b", role: "proof", highlight: true }
              ],
              arrows: [{ from: "a", to: "c" }, { from: "b", to: "c" }]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Combining Independent Validations (No Dependent Branching)",
        takeaway:
          "Unlike `Monad` (where step 2 can depend on step 1's *value*), `Applicative` combines independent wrapped computations — enabling validators that collect ALL form errors at once!",
        steps: [
          {
            id: "o1",
            caption:
              "With `Monad`, validating name + age stops at the first error. With an `Applicative` `Validate` type, you can collect EVERY field error together!",
            durationMs: 2800,
            highlightCode: "User.mk <$> checkName rawName <*> checkAge rawAge",
            leanCheck: "structure User where\n  name : String\n  age : Nat\nexample : (User.mk <$> some \"Ada\" <*> some 36) = some ⟨\"Ada\", 36⟩ := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Form Validation (OOP)",
              toLang: "Lean 4 Applicative",
              fromCode: "const errors = [...checkName(n), ...checkAge(a)];\nif (!errors.length) return new User(n, a);",
              toCode: "User.mk <$> checkName n <*> checkAge a",
              mappings: [
                { fromTerm: "Map constructor over field 1", toTerm: "User.mk <$> field1", note: "Produces wrapped partial constructor!", active: true },
                { fromTerm: "Combine with field 2", toTerm: "<*> field2", note: "Works for Option, Except, AND error-accumulating Validate!", active: true }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Notice `seq` takes a thunk `Unit → f α` so strict Lean still short-circuits when `Option` is `none`!",
            durationMs: 2500,
            highlightCode: "Seq.seq : f (α → β) → (Unit → f α) → f β",
            leanCheck: "#check @Seq.seq",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "t", label: "Unit → f α", typeBadge: "Lazy thunk in strict Lean!", role: "effect", highlight: true }]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Strict-Friendly `Seq` Thunks + The Functor → Applicative → Monad Ladder",
        takeaway:
          "Every `Monad` is an `Applicative`, and every `Applicative` is a `Functor` — with Lean passing a `Unit → f α` thunk to `Seq.seq` for short-circuiting in a strict language!",
        steps: [
          {
            id: "f1",
            caption:
              "In strict Lean, `seq` wraps its second argument in `fun () => ...` automatically behind `<*>`, preserving short-circuiting for `Option`/`Except`!",
            durationMs: 2800,
            highlightCode: "f <*> x   ≡   Seq.seq f (fun () => x)",
            leanCheck: "example : (Nat.mul <$> some 6 <*> some 7) = some 42 := rfl",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Functor (`<$>`)", subtitle: "Map 1-arg pure fn", items: ["map : (α → β) → f α → f β"], role: "type" },
                { name: "Applicative (`<*>`)", subtitle: "Apply wrapped fn + independent effects", items: ["pure", "seq (thunked!)"], active: true, highlightItem: "seq (thunked!)", role: "effect" },
                { name: "Monad (`>>=`)", subtitle: "Dynamic data-dependent branching", items: ["bind : m α → (α → m β) → m β"], role: "proof" }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Non-monadic applicatives like `Validate` (accumulating all errors in a `NonEmptyList`) prove `Applicative` is strictly more general than `Monad`!",
            durationMs: 2500,
            highlightCode: "example : ((· + ·) <$> Except.ok 10 <*> Except.ok 5 : Except String Nat) = Except.ok 15 := rfl",
            leanCheck: "example : ((· + ·) <$> Except.ok 10 <*> Except.ok 5 : Except String Nat) = Except.ok 15 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "c", label: "(· + ·) <$> Except.ok 10 <*> Except.ok 5", typeBadge: "Except.ok 15", role: "value", highlight: true }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "The 4 `LawfulApplicative` Laws",
        takeaway:
          "`LawfulApplicative` verifies identity, homomorphism, interchange, and composition (`pure (· ∘ ·) <*> u <*> v <*> w = u <*> (v <*> w)`).",
        steps: [
          {
            id: "p1",
            caption:
              "Homomorphism guarantees `pure f <*> pure x = pure (f x)` — wrapping and applying agrees with applying then wrapping.",
            durationMs: 2600,
            highlightCode: "example (f : Nat → Nat) (x : Nat) : (pure f <*> pure x : Option Nat) = pure (f x) := rfl",
            leanCheck: "example (f : Nat → Nat) (x : Nat) : (pure f <*> pure x : Option Nat) = pure (f x) := rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "Applicative homomorphism",
              hypotheses: [],
              tactic: { name: "rfl", active: true },
              goals: [{ expr: "pure f <*> pure x = pure (f x) ✓", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "Identity (`pure id <*> v = v`) follows in one line for `Option` by case split!",
            durationMs: 2500,
            highlightCode: "example (v : Option Nat) : (pure id <*> v) = v := by cases v <;> rfl",
            leanCheck: "example (v : Option Nat) : (pure id <*> v) = v := by cases v <;> rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "Applicative identity",
              hypotheses: [],
              tactic: { name: "cases v <;> rfl", active: true },
              goals: [{ expr: "pure id <*> v = v ✓", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 7.2: Monad Transformers — Stacking Powers Like Nesting Dolls       */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-monad-transformers-stack",
    conceptTag: "Monad Transformers (`OptionT`, `ReaderT`, `StateT`)",
    summary:
      "Monad transformers let you stack effects (config + state + errors + IO) like LEGO layers, using `MonadLift` to automatically ride the elevator from inner layers up!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Monad-Transformers/A-Monad-Construction-Kit/",
      sectionId: "Functional-Programming-in-Lean--Monad-Transformers--A-Monad-Construction-Kit",
      quoteExact:
        "A MonadLift instance that translates actions of type m α into actions of type T m α, for arbitrary monads m.",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Stacking Superpowers Like a Layer Cake (`ReaderT`, `StateT`, `OptionT`)!",
        takeaway:
          "Need Config (`ReaderT`) **AND** Errors (`ExceptT`) **AND** `IO` in one function? Stack transformers like a layer cake — and `MonadLift` gives inner actions an automatic elevator up to the top!",
        steps: [
          {
            id: "b1",
            caption:
              "Think of a transformer stack as floors of a tower: `IO` at the base, `StateT` in the middle, `ReaderT` on top — each floor adds ONE extra superpower!",
            durationMs: 2900,
            highlightCode: "abbrev App := ReaderT Config (StateT Nat IO)",
            leanCheck: "abbrev App := ReaderT String (StateT Nat Id)\ndef runApp : App String := do\n  let cfg ← read\n  modify (· + 1)\n  pure s!\"{cfg}:{← get}\"\nexample : (runApp.run \"v1\" |>.run 0).1 = \"v1:1\" := rfl",
            funTip: "Every transformer has 3 pieces: Wrapper `T m α`, `Monad (T m)`, and Elevator `MonadLift m (T m)`!",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Top: ReaderT Config", subtitle: "Read-only settings (`read`)", items: ["cfg ← read"], active: true, highlightItem: "cfg ← read", role: "type" },
                { name: "Mid: StateT Nat", subtitle: "Mutable counter (`get` / `modify`)", items: ["modify (· + 1)"], role: "value" },
                { name: "Base: IO (or Id)", subtitle: "Real-world actions", items: ["IO.println"], role: "effect" }
              ],
              elevator: { term: "MonadLift (↑)", levelIndex: 0, relationNote: "Auto-lifts lower actions to the top floor!" }
            }
          },
          {
            id: "b2",
            caption:
              "Because of `MonadLift`, you don't manually unwrap layers — Lean automatically inserts the elevator ride from `StateT` or `IO` right up into `App`!",
            durationMs: 2700,
            highlightCode: "def step : OptionT (StateM Nat) Nat := do\n  modify (· + 1)   -- auto-lifted from StateM!\n  get",
            leanCheck: "def step : OptionT (StateM Nat) Nat := do\n  modify (· + 1)\n  get\nexample : (step.run.run 5).1 = some 6 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "m", label: "m α (inner floor)", typeBadge: "Base Action", role: "effect" },
                { id: "t", label: "T m α (top floor)", typeBadge: "Auto-Lifted via MonadLift!", role: "proof", highlight: true }
              ],
              arrows: [{ from: "m", to: "t", label: "liftM / automatic" }]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Composable Middleware / Dependency Layers Without Global State",
        takeaway:
          "`ReaderT Config (ExceptT Err IO)` is like a typed middleware stack: config injection (`read`), structured exceptions (`throw`), and I/O — all explicit in the return type!",
        steps: [
          {
            id: "o1",
            caption:
              "Peel each layer cleanly at the boundary with `.run`: `action.run cfg` peels `ReaderT`, `.run initState` peels `StateT`!",
            durationMs: 2800,
            highlightCode: "abbrev MyM := ReaderT String (ExceptT String Id)",
            leanCheck: "abbrev MyM := ReaderT String (ExceptT String Id)\ndef checkCfg : MyM Nat := do\n  let c ← read\n  if c == \"\" then throw \"empty\" else pure c.length\nexample : (checkCfg.run \"hi\").run = Except.ok 2 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "OOP Context + Exceptions",
              toLang: "Lean 4 Transformer Stack",
              fromCode: "class Service { Config cfg; int count; } // hidden mutable state",
              toCode: "abbrev App := ReaderT Config (StateT Nat (ExceptT Err IO))",
              mappings: [
                { fromTerm: "Injected readonly config", toTerm: "ReaderT Config", note: "Access via `read`", active: true },
                { fromTerm: "Typed exceptions", toTerm: "ExceptT Err", note: "Access via `throw` / `tryCatch`", active: true }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Order matters! `ExceptT Err (StateM S)` keeps state changes on error, whereas `StateT S (Except Err)` rolls back state automatically on error!",
            durationMs: 2600,
            highlightCode: "StateT S (Except E)  ≠  ExceptT E (StateM S)",
            leanCheck: "example : ((do modify (· + 1); throw \"err\" : StateT Nat (Except String) Unit).run 0) = Except.error \"err\" := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "r", label: "StateT S (Except E)", typeBadge: "Rolls back state on error!", role: "proof", highlight: true },
                { id: "k", label: "ExceptT E (StateM S)", typeBadge: "Preserves state on error", role: "effect" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "MTL-Style Stacks With Automatic Transitive `MonadLiftT`",
        takeaway:
          "Lean's `MonadLiftT` computes the transitive closure of `MonadLift` automatically — so you almost never need manual `lift . lift . lift` like in Haskell!",
        steps: [
          {
            id: "f1",
            caption:
              "Because Lean has built-in coercion synthesis via `MonadLiftT`, an `IO` call inside a 4-layer transformer stack lifts automatically!",
            durationMs: 2700,
            highlightCode: "class MonadLift (m : Type u → Type v) (n : Type u → Type w) where\n  monadLift : {α : Type u} → m α → n α",
            leanCheck: "#check @MonadLift.monadLift\n#check @MonadLiftT.monadLift",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell `mtl` / `transformers`",
              toLang: "Lean 4 `MonadLiftT`",
              fromCode: "lift . lift . lift $ putStrLn \"hi\"",
              toCode: "IO.println \"hi\"   -- transitive MonadLiftT auto-inserted!",
              mappings: [
                { fromTerm: "Manual `lift . lift`", toTerm: "Automatic `MonadLiftT`", note: "Zero lifting noise!", active: true }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Lean's own compiler (`MetaM`, `TacticM`, `ElabM`) is built on this exact `ReaderT` + `StateRefT` + `EIO` architecture!",
            durationMs: 2500,
            highlightCode: "example : (OptionT.mk (pure (some 9)) : OptionT Id Nat).run = some 9 := rfl",
            leanCheck: "example : (OptionT.mk (pure (some 9)) : OptionT Id Nat).run = some 9 := rfl",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "OptionT", subtitle: "Short-circuit failure", items: ["m (Option α)"], role: "type" },
                { name: "Id", subtitle: "Identity base monad", items: ["Id α = α"], active: true, highlightItem: "Id α = α", role: "value" }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Effect Algebra via `T (m : Type u → Type v)` + `Id`",
        takeaway:
          "Setting the base monad to `Id` turns every transformer (`StateT`, `ExceptT`, `ReaderT`) into its standalone counterpart (`StateM`, `Except`, `ReaderM`).",
        steps: [
          {
            id: "p1",
            caption:
              "Notice `StateM σ α` is literally `StateT σ Id α` — one implementation, zero duplicated code or lemmas!",
            durationMs: 2700,
            highlightCode: "example : (StateM Nat Nat) = (StateT Nat Id Nat) := rfl",
            leanCheck: "example : (StateM Nat Nat) = (StateT Nat Id Nat) := rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "Definitional identity",
              hypotheses: [],
              tactic: { name: "rfl", active: true },
              goals: [{ expr: "StateM σ α = StateT σ Id α ✓", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "All standard transformers satisfy the monad morphism laws: `lift (pure x) = pure x` and `lift (m >>= f) = lift m >>= (lift ∘ f)`.",
            durationMs: 2500,
            highlightCode: "example : (OptionT.lift (pure 3 : Id Nat)).run = some 3 := rfl",
            leanCheck: "example : (OptionT.lift (pure 3 : Id Nat)).run = some 3 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "ml", label: "lift (pure x) = pure x", typeBadge: "Monad Morphism Law", role: "proof", highlight: true }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 8.1: Indexed Families — The Exact-Size Egg Carton (Vect String 3)! */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-dependent-vect-carton",
    conceptTag: "Indexed Families (`Vect α n`)",
    summary:
      "An indexed family like `Vect α n` bakes the exact length `n` directly into the type — like a 3-egg carton that refuses 2 eggs or 4 eggs at compile time!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Programming-with-Dependent-Types/Indexed-Families/",
      sectionId: "indexed-families",
      quoteExact:
        "The type of a vector of three Strings includes the fact that it contains three Strings:",
      fallbackIndex: 2
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Exact-Size Egg Carton (`Vect String 3`)!",
        takeaway:
          "A plain `List String` is an elastic bag (could be empty, could hold 100 items). `Vect String 3` is a rigid 3-slot egg carton — click the lists below to watch Lean check the EXACT slot count!",
        steps: [
          {
            id: "b1",
            caption:
              "Try clicking each peg below! Only a vector with **EXACTLY 3** items snaps into the `Vect String 3` carton — 2 items or 4 items BONK right off before your code even runs!",
            durationMs: 3200,
            highlightCode: "inductive Vect (α : Type) : Nat → Type where\n  | nil : Vect α 0\n  | cons : α → Vect α n → Vect α (n + 1)",
            leanCheck: "inductive Vect (α : Type) : Nat → Type where\n  | nil : Vect α 0\n  | cons : α → Vect α n → Vect α (n + 1)\ndef critters3 : Vect String 3 := .cons \"fox\" (.cons \"owl\" (.cons \"deer\" .nil))",
            funTip: "Tap the 2-item, 3-item, and 4-item vectors below to test the 3-slot egg carton!",
            visual: {
              template: "shape-sorter",
              slotTitle: "3-Slot Egg Carton",
              slotShape: "carton",
              slotType: "Vect String 3",
              slotHint: "Must hold EXACTLY 3 Strings — no more, no fewer!",
              role: "proof",
              cartonSlots: ["slot 0", "slot 1", "slot 2"],
              pegs: [
                {
                  id: "v3",
                  label: "[\"fox\", \"owl\", \"deer\"]",
                  typeName: "Vect String 3",
                  fits: true,
                  reaction: "Click! Exactly 3 items — fills all 3 carton slots cleanly!",
                  selected: true
                },
                {
                  id: "v2",
                  label: "[\"fox\", \"owl\"]",
                  typeName: "Vect String 2",
                  fits: false,
                  reaction: "Bonk! Only 2 items — slot 2 would be empty! Rejected at compile time!"
                },
                {
                  id: "v4",
                  label: "[\"fox\", \"owl\", \"deer\", \"bear\"]",
                  typeName: "Vect String 4",
                  fits: false,
                  reaction: "Bonk! 4 items overflow a 3-slot carton! Rejected at compile time!"
                },
                {
                  id: "v0",
                  label: "[] (nil)",
                  typeName: "Vect String 0",
                  fits: false,
                  reaction: "Bonk! Empty vector has length 0, not 3!"
                }
              ],
              promptHint: "Try fitting different-length vectors into the `Vect String 3` carton:"
            }
          },
          {
            id: "b2",
            caption:
              "Bonus superpower: `Vect.head : Vect α (n + 1) → α` NEVER needs an empty-list case! Lean KNOWS `nil` (length `0`) can't match `n + 1`!",
            durationMs: 2800,
            highlightCode: "def Vect.head : Vect α (n + 1) → α\n  | .cons x _ => x   -- no `nil` case needed!",
            leanCheck: "inductive Vect2 (α : Type) : Nat → Type where | nil : Vect2 α 0 | cons : α → Vect2 α n → Vect2 α (n + 1)\ndef Vect2.head : Vect2 α (n + 1) → α | .cons x _ => x\nexample : (Vect2.cons \"fox\" .nil).head = \"fox\" := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "Vect.head (xs : Vect α (n + 1))",
              rootType: "Impossible Cases Auto-Eliminated!",
              probe: { label: "Vect String 3", targetBranchIndex: 0 },
              branches: [
                { ctor: "| .cons x _", payload: "length n + 1 ≥ 1", result: "=> x (always safe!)", active: true, role: "proof" },
                { ctor: ".nil (length 0)", payload: "0 ≠ n + 1", result: "IMPOSSIBLE — omitted!", role: "neutral" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Fixed-Length Arrays Where `zip` Guarantees Matching Lengths!",
        takeaway:
          "Think of Rust's const-generic `[T; N]`, except `N` can be ANY runtime variable or expression (`n + m`), so `zip : Vect α n → Vect β n → Vect (α × β) n` never silently truncates!",
        steps: [
          {
            id: "o1",
            caption:
              "With `Vect`, `append` even tracks exact arithmetic in its signature: `Vect α n → Vect α k → Vect α (n + k)`!",
            durationMs: 2800,
            highlightCode: "def Vect.zip : Vect α n → Vect β n → Vect (α × β) n\n  | .nil, .nil => .nil\n  | .cons x xs, .cons y ys => .cons (x, y) (xs.zip ys)",
            leanCheck: "inductive VectO (α : Type) : Nat → Type where | nil : VectO α 0 | cons : α → VectO α n → VectO α (n + 1)\ndef VectO.zip : VectO α n → VectO β n → VectO (α × β) n\n  | .nil, .nil => .nil\n  | .cons x xs, .cons y ys => .cons (x, y) (xs.zip ys)",
            visual: {
              template: "mental-bridge",
              fromLang: "Python / Rust",
              toLang: "Lean 4 `Vect α n`",
              fromCode: "zip(xs, ys) // silently drops extras if len differs!",
              toCode: "Vect.zip : Vect α n → Vect β n → Vect (α × β) n\n-- mismatched lengths won't even compile!",
              mappings: [
                { fromTerm: "Runtime length check", toTerm: "Shared index `n`", note: "Both vectors MUST have length `n`!", active: true }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Parameters before `:` (`α : Type`) stay fixed across every constructor; indices after `:` (`Nat`) can vary per constructor (`0` vs `n + 1`)!",
            durationMs: 2600,
            highlightCode: "inductive Vect (α : Type) : Nat → Type",
            leanCheck: "inductive VectP (α : Type) : Nat → Type where | nil : VectP α 0 | cons : α → VectP α n → VectP α (n + 1)",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "p", label: "(α : Type)", typeBadge: "Parameter (fixed)", role: "type" },
                { id: "i", label: ": Nat → Type", typeBadge: "Index (varies: 0 vs n+1!)", role: "proof", highlight: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "True Indexed Families Without GADTs + Singletons Hacks",
        takeaway:
          "In Haskell, length-indexed vectors require `DataKinds`, `GADTs`, `TypeFamilies`, and `Singletons`. In Lean, `Vect` is just a plain 3-line `inductive`!",
        steps: [
          {
            id: "f1",
            caption:
              "Dependent pattern matching refines the index `n` across simultaneous arguments — in `zip`, matching `xs` as `.nil` forces `ys` to ALSO be `.nil`!",
            durationMs: 2800,
            highlightCode: "def zip : Vect α n → Vect β n → Vect (α × β) n\n  | .nil, .nil => .nil\n  | .cons x xs, .cons y ys => .cons (x, y) (zip xs ys)",
            leanCheck: "inductive VectF (α : Type) : Nat → Type where | nil : VectF α 0 | cons : α → VectF α n → VectF α (n + 1)\ndef VectF.head : VectF α (n + 1) → α | .cons x _ => x",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell GADTs",
              toLang: "Lean 4 Indexed Family",
              fromCode: "data Vec (n :: Nat) a where ... -- needs DataKinds + Singletons!",
              toCode: "inductive Vect (α : Type) : Nat → Type where\n  | nil : Vect α 0\n  | cons : α → Vect α n → Vect α (n + 1)",
              mappings: [
                { fromTerm: "Refuted GADT branch", toTerm: "Omitted automatically", note: "Unification refutes `0 = n + 1`!", active: true }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Every value (`n : Nat`) lives directly in the type with zero promotion boilerplate!",
            durationMs: 2500,
            highlightCode: "Vect String 3 : Type",
            leanCheck: "inductive VectF2 (α : Type) : Nat → Type where | nil : VectF2 α 0 | cons : α → VectF2 α n → VectF2 α (n + 1)\n#check VectF2 String 3",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "v", label: "Vect String 3", typeBadge: "Value `3` directly inside Type!", role: "proof", highlight: true }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Parameters vs Indices & Dependent Case Unification",
        takeaway:
          "Keeping `α` as a parameter and `n : Nat` as an index gives optimal kernel recursors while enabling K-like dependent unification in pattern matches.",
        steps: [
          {
            id: "p1",
            caption:
              "When matching on `Vect α (n + 1)`, Lean's equation compiler discharges the `.nil` case via `Nat.noConfusion` automatically!",
            durationMs: 2700,
            highlightCode: "def Vect.head : Vect α (n + 1) → α | .cons x _ => x",
            leanCheck: "inductive VectPr (α : Type) : Nat → Type where | nil : VectPr α 0 | cons : α → VectPr α n → VectPr α (n + 1)\ndef VectPr.head : VectPr α (n + 1) → α | .cons x _ => x",
            visual: {
              template: "proof-board",
              scopeLabel: "Impossible branch eliminated",
              hypotheses: [{ name: "h", type: "0 = n + 1", used: true }],
              tactic: { name: "nomatch h", note: "Discharged automatically!", active: true },
              goals: [{ expr: "Empty case refuted ✓", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "Tip from FPIL Ch. 8: use `Vect` when intrinsic invariants shine, and `{ xs : Array α // xs.size = n }` (`Vector`) when you want O(1) array runtime!",
            durationMs: 2500,
            highlightCode: "#check @Array.size",
            leanCheck: "#check @Array.size",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "v", label: "Vect α n", typeBadge: "Intrinsic Inductive", role: "type" },
                { id: "a", label: "{ a : Array α // a.size = n }", typeBadge: "Fast Runtime + Erased Proof!", role: "proof", highlight: true }
              ]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Interlude 2: Tactics, Induction, and Proofs — Recursion = Induction!   */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-interlude-induction-dominoes",
    conceptTag: "Recursion = Induction!",
    summary:
      "Writing a recursive function on `Nat` and proving a theorem by mathematical induction are the EXACT same domino pattern — one builds values, one builds proofs!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Interlude___-Tactics___-Induction___-and-Proofs/",
      sectionId: "recursion-vs-induction",
      quoteExact:
        "Mathematical induction is a proof technique where a statement is proven for all natural numbers in two steps:",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Plot Twist: Recursion and Induction Are Twins!",
        takeaway:
          "If you can write a recursive function (`| 0 => ... | k + 1 => ...`), you ALREADY know mathematical induction! Push the dominoes below to see `induction n` knock down EVERY case!",
        steps: [
          {
            id: "b1",
            caption:
              "Push the dominoes below! Step 1 proves `n = 0` (Base Case). Step 2 assumes `n = k` already fell (`ih`) and shows `k + 1` falls too!",
            durationMs: 3200,
            highlightCode: "theorem plusR_zero (k : Nat) : k = k + 0 := by\n  induction k with\n  | zero => rfl\n  | succ n ih => rfl",
            leanCheck: "theorem plus_zero_left (k : Nat) : 0 + k = k := by\n  induction k with\n  | zero => rfl\n  | succ n ih => exact congrArg (· + 1) ih",
            funTip: "Try clicking ▶ Push Base, Break Base, and Break Step below!",
            visual: {
              template: "domino-chain",
              title: "`induction k` = Recursive Proof Dominoes!",
              baseLabel: "case zero: 0 + 0 = 0 (rfl)",
              stepRule: "case succ n ih: 0 + n = n  ⇒  0 + (n+1) = n+1",
              dominoes: [
                { label: "k = 0", note: "rfl ✓", fallen: false, highlight: true },
                { label: "k = 1", note: "uses ih(0)", fallen: false },
                { label: "k = 2", note: "uses ih(1)", fallen: false },
                { label: "k = 3", note: "uses ih(2)", fallen: false },
                { label: "ALL k!", note: "QED ✓", fallen: false }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          },
          {
            id: "b2",
            caption:
              "And `simp` + `induction` often collapses the whole domino proof into ONE gleaming line: `by induction k <;> simp`!",
            durationMs: 2700,
            highlightCode: "theorem zero_add_short (k : Nat) : 0 + k = k := by\n  induction k <;> simp",
            leanCheck: "theorem zero_add_short (k : Nat) : 0 + k = k := by\n  induction k <;> simp",
            visual: {
              template: "curry-howard",
              leftTitle: "Recursive Function",
              rightTitle: "Inductive Proof",
              rows: [
                { leftCode: "| 0 => baseVal", leftLabel: "Base output", rightCode: "| zero => baseProof", rightLabel: "Base domino", active: true },
                { leftCode: "| k+1 => step (f k)", leftLabel: "Recursive call", rightCode: "| succ k ih => step ih", rightLabel: "Inductive hypothesis!", active: true }
              ],
              bridgeLabel: "Identical structure under Curry-Howard!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Interactive `induction` + `simp` Replaces Manual Boilerplate",
        takeaway:
          "Writing proofs by hand with `congrArg` works, but `induction k with | zero => ... | succ n ih => rw [..., ih]` lets Lean manage the goals interactively!",
        steps: [
          {
            id: "o1",
            caption:
              "The `ih` variable in `| cons x xs ih =>` is literally the result of the recursive call on `xs` — handed to you for free!",
            durationMs: 2800,
            highlightCode: "theorem append_nil (xs : List α) : xs ++ [] = xs := by\n  induction xs with\n  | nil => rfl\n  | cons x xs ih => rw [List.cons_append, ih]",
            leanCheck: "theorem append_nil (α : Type) (xs : List α) : xs ++ [] = xs := by\n  induction xs with\n  | nil => rfl\n  | cons x xs ih => rw [List.cons_append, ih]",
            visual: {
              template: "proof-board",
              scopeLabel: "Inductive step on `List α`",
              hypotheses: [{ name: "ih", type: "xs ++ [] = xs", fresh: true, used: true }],
              tactic: { name: "simp [ih]", note: "Rewrites tail using `ih`!", active: true },
              goals: [{ expr: "(x :: xs) ++ [] = x :: xs ✓", status: "solved" }]
            }
          },
          {
            id: "o2",
            caption:
              "Induction works on ANY inductive datatype — `Nat`, `List`, `Tree`, your own ASTs!",
            durationMs: 2500,
            highlightCode: "induction xs <;> simp [*]",
            leanCheck: "example (α : Type) (xs : List α) : xs ++ [] = xs := by induction xs <;> simp [*]",
            visual: {
              template: "domino-chain",
              title: "List Induction Dominoes",
              baseLabel: "[] ++ [] = []",
              stepRule: "xs ++ [] = xs ⇒ (x :: xs) ++ [] = x :: xs",
              dominoes: [
                { label: "[]", fallen: true },
                { label: "[c]", fallen: true },
                { label: "[b, c]", fallen: true },
                { label: "[a, b, c]", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Tactic `induction` = Synthesizing Structural Catamorphisms",
        takeaway:
          "Structural recursion (`foldr`) and structural induction (`induction xs`) are both instances of the same datatype eliminator (`List.rec`).",
        steps: [
          {
            id: "f1",
            caption:
              "Compare `List.foldr` (computing a value along a list) with `induction xs` (computing a proof along a list) — exact same recursion scheme!",
            durationMs: 2800,
            highlightCode: "theorem len_append (xs ys : List α) : (xs ++ ys).length = xs.length + ys.length := by\n  induction xs with\n  | nil => simp\n  | cons x xs ih => simp [ih, Nat.add_assoc, Nat.add_comm]",
            leanCheck: "theorem len_append (α : Type) (xs ys : List α) : (xs ++ ys).length = xs.length + ys.length := by\n  induction xs with\n  | nil => simp\n  | cons x xs ih => simp [ih, Nat.succ_add]",
            visual: {
              template: "curry-howard",
              leftTitle: "Catamorphism (Data)",
              rightTitle: "Induction (Proof)",
              rows: [
                { leftCode: "List.rec z f xs", leftLabel: "Fold to β", rightCode: "List.rec base step xs", rightLabel: "Prove ∀ xs, P xs", active: true }
              ],
              bridgeLabel: "One universal property!"
            }
          },
          {
            id: "f2",
            caption:
              "Combine `<;>` with `simp [*]` to discharge both base and inductive goals in a single crisp pipeline.",
            durationMs: 2500,
            highlightCode: "by induction xs <;> simp [Nat.succ_add, *]",
            leanCheck: "example (α : Type) (xs ys : List α) : (xs ++ ys).length = xs.length + ys.length := by induction xs <;> simp [Nat.succ_add, *]",
            visual: {
              template: "proof-board",
              scopeLabel: "One-line tactic proof",
              hypotheses: [],
              tactic: { name: "induction xs <;> simp [Nat.succ_add, *]", active: true },
              goals: [{ expr: "(xs ++ ys).length = xs.length + ys.length ✓", status: "solved" }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Generalizing Accumulators (`induction xs generalizing acc`)",
        takeaway:
          "When proving properties of tail-recursive or multi-argument functions, use `generalizing` so the induction hypothesis quantifies over ALL accumulator values!",
        steps: [
          {
            id: "p1",
            caption:
              "Without `generalizing acc`, `ih` is stuck at one fixed `acc` and fails on `acc + x` — adding `generalizing acc` makes `ih : ∀ acc, ...`!",
            durationMs: 2800,
            highlightCode: "induction xs generalizing acc with\n| nil => simp\n| cons x xs ih => simp [ih]",
            leanCheck: "def sumAcc : List Nat → Nat → Nat | [], a => a | x :: xs, a => sumAcc xs (a + x)\ntheorem sumAcc_eq (xs : List Nat) (a : Nat) : sumAcc xs a = a + xs.sum := by\n  induction xs generalizing a with\n  | nil => simp [sumAcc]\n  | cons x xs ih => simp [sumAcc, ih, Nat.add_assoc]",
            visual: {
              template: "proof-board",
              scopeLabel: "Strengthened IH via `generalizing a`",
              hypotheses: [{ name: "ih", type: "∀ a, sumAcc xs a = a + xs.sum", fresh: true, used: true }],
              tactic: { name: "simp [sumAcc, ih, Nat.add_assoc]", active: true },
              goals: [{ expr: "sumAcc (x :: xs) a = a + (x :: xs).sum ✓", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "Generalizing before induction is the #1 skill connecting FPIL's Interlude 2 directly to Ch. 9's tail-recursion proofs!",
            durationMs: 2500,
            highlightCode: "example (xs : List Nat) : sumAcc xs 0 = xs.sum := by simp [sumAcc_eq]",
            leanCheck: "def sumAcc2 : List Nat → Nat → Nat | [], a => a | x :: xs, a => sumAcc2 xs (a + x)\ntheorem sumAcc2_eq (xs : List Nat) (a : Nat) : sumAcc2 xs a = a + xs.sum := by\n  induction xs generalizing a with\n  | nil => simp [sumAcc2]\n  | cons x xs ih => simp [sumAcc2, ih, Nat.add_assoc]\nexample (xs : List Nat) : sumAcc2 xs 0 = xs.sum := by simp [sumAcc2_eq]",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "g", label: "induction xs generalizing a", typeBadge: "Universal IH!", role: "proof", highlight: true }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 9.1: Programming, Proving, and Performance — Tail Recursion        */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-perf-tail-recursion",
    conceptTag: "Tail Recursion & Zero Stack Growth",
    summary:
      "Passing a running accumulator in tail position lets Lean compile recursion into a blazing-fast O(1)-stack loop — AND we can prove it matches the simple spec!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Programming___-Proving___-and-Performance/Tail-Recursion/",
      sectionId: "tail-recursion",
      quoteExact:
        "Tail-call elimination is not just merely an optional optimization. Its presence is a fundamental part of being able to write efficient functional",
      fallbackIndex: 2
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Tower of Plates vs Passing a Single Baton (Tail Recursion)!",
        takeaway:
          "Normal recursion stacks up unfinished `+` work like a wobbling tower of plates (`1 + (2 + (3 + ...))`). Tail recursion updates ONE running score baton (`acc`) and hands it straight forward — O(1) memory, zero stack overflow!",
        steps: [
          {
            id: "b1",
            caption:
              "Naive `sum [1, 2, 3]` piles up waiting additions (`1 + (2 + (3 + 0))`) — on a million-item list, that stack explodes!",
            durationMs: 2800,
            highlightCode: "sum [1, 2, 3] → 1 + (2 + (3 + 0))   -- Stack grows O(n)!",
            leanCheck: "def naiveSum : List Nat → Nat | [] => 0 | x :: xs => x + naiveSum xs\nexample : naiveSum [1, 2, 3] = 6 := rfl",
            funTip: "Rule of thumb: if the recursive call is the VERY LAST thing (no waiting `+` outside it!), Lean compiles it into a super-fast loop!",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Frame 3 (waiting)", subtitle: "1 + ?", items: ["holds `1 +` on stack"], role: "effect" },
                { name: "Frame 2 (waiting)", subtitle: "2 + ?", items: ["holds `2 +` on stack"], role: "effect" },
                { name: "Frame 1 (active)", subtitle: "3 + 0", items: ["stack depth = n!"], active: true, highlightItem: "stack depth = n!", role: "type" }
              ]
            }
          },
          {
            id: "b2",
            caption:
              "Tail-recursive `sumTail` carries the running total `acc` right into the next call! Try clicking inputs below to watch the single O(1) baton update!",
            durationMs: 3000,
            highlightCode: "def sumTail (acc : Nat) : List Nat → Nat\n  | [] => acc\n  | x :: xs => sumTail (x + acc) xs   -- Tail call = O(1) loop!",
            leanCheck: "def sumTail (acc : Nat) : List Nat → Nat | [] => acc | x :: xs => sumTail (x + acc) xs\nexample : sumTail 0 [1, 2, 3] = 6 := rfl",
            visual: {
              template: "function-pipe",
              machineName: "sumTail (O(1) Loop!)",
              machineSignature: "acc → List Nat → Nat",
              input: { label: "acc=0, [1, 2, 3]", type: "1 Stack Frame", stage: "consumed" },
              stages: [
                { label: "acc ← 0 + 1 = 1", sublabel: "tail jump!", active: false, role: "type" },
                { label: "acc ← 1 + 2 = 3", sublabel: "tail jump!", active: false, role: "type" },
                { label: "acc ← 3 + 3 = 6", sublabel: "reuses SAME frame!", active: true, role: "value" }
              ],
              output: { label: "6", type: "Nat (O(1) stack!)", visible: true, role: "value" },
              interactiveInputs: [
                { label: "[1, 2, 3]", result: "6", note: "0 → 1 → 3 → 6 in 1 frame!" },
                { label: "[10, 20, 30]", result: "60", note: "0 → 10 → 30 → 60 in 1 frame!" },
                { label: "[]", result: "0", note: "Returns acc immediately!" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Tail Recursion Compiles Directly to a C `while` Loop!",
        takeaway:
          "Lean's compiler eliminates tail calls into a plain `while` loop with O(1) stack — AND lets you formally prove your fast loop equals the dead-simple spec!",
        steps: [
          {
            id: "o1",
            caption:
              "Write the crystal-clear recursive spec (`naiveSum`) AND the O(1)-stack tail version (`sumTail`), then prove `sumTail 0 xs = naiveSum xs`!",
            durationMs: 2800,
            highlightCode: "theorem sum_fast_eq (xs : List Nat) : sumTail 0 xs = naiveSum xs",
            leanCheck: "def sSpec : List Nat → Nat | [] => 0 | x :: xs => x + sSpec xs\ndef sFast (a : Nat) : List Nat → Nat | [] => a | x :: xs => sFast (a + x) xs\ntheorem sFast_gen (xs : List Nat) (a : Nat) : sFast a xs = a + sSpec xs := by\n  induction xs generalizing a with\n  | nil => simp [sFast, sSpec]\n  | cons x xs ih => simp [sFast, sSpec, ih, Nat.add_assoc]\ntheorem sFast_eq (xs : List Nat) : sFast 0 xs = sSpec xs := by simp [sFast_gen]",
            visual: {
              template: "mental-bridge",
              fromLang: "C / Java `while` Loop",
              toLang: "Lean 4 Tail Recursion + Proof",
              fromCode: "long acc = 0;\nfor (long x : xs) acc += x; // fast, unverified",
              toCode: "def sFast (a : Nat) : List Nat → Nat\n  | [] => a | x :: xs => sFast (a + x) xs\n-- Compiles to the SAME loop + PROVED == sSpec!",
              mappings: [
                { fromTerm: "Mutable `acc`", toTerm: "Accumulator arg `a`", note: "Compiled to O(1) register jump!", active: true },
                { fromTerm: "Hope loop is bug-free", toTerm: "`theorem sFast_eq`", note: "Formally proved equal to naive spec!", active: true }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Bonus: `@[csimp]` lets Lean even rewrite calls to the simple spec into your proven-equal fast implementation at compile time!",
            durationMs: 2500,
            highlightCode: "theorem fast_matches_spec : sFast 0 xs = sSpec xs",
            leanCheck: "example : [1, 2, 3].foldl (· + ·) 0 = 6 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "sp", label: "sSpec (Easy to reason about)", typeBadge: "Spec", role: "type" },
                { id: "fa", label: "sFast (O(1) stack C loop)", typeBadge: "Verified Fast Impl!", role: "proof", highlight: true }
              ],
              arrows: [{ from: "sp", to: "fa", label: "proved equal!" }]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Accumulator Passing + Formal Equivalence Proofs",
        takeaway:
          "Because Lean is strict, accumulator-passing tail recursion (`foldl`-style) avoids stack blow-up — and `induction xs generalizing acc` proves equivalence to the structural spec!",
        steps: [
          {
            id: "f1",
            caption:
              "Just like `reverse` with an accumulator runs in O(n) time and O(1) stack instead of quadratic `xs.reverse ++ [x]`!",
            durationMs: 2800,
            highlightCode: "def revAcc (acc : List α) : List α → List α\n  | [] => acc | x :: xs => revAcc (x :: acc) xs",
            leanCheck: "def revAcc (acc : List α) : List α → List α | [] => acc | x :: xs => revAcc (x :: acc) xs\nexample : revAcc [] [1, 2, 3] = [3, 2, 1] := rfl",
            visual: {
              template: "function-pipe",
              machineName: "revAcc",
              machineSignature: "O(n) time · O(1) stack",
              input: { label: "[1, 2, 3]", type: "List Nat", stage: "consumed" },
              stages: [
                { label: "push 1 → [1]", active: false, role: "type" },
                { label: "push 2 → [2, 1]", active: false, role: "type" },
                { label: "push 3 → [3, 2, 1]", active: true, role: "value" }
              ],
              output: { label: "[3, 2, 1]", type: "List Nat", visible: true, role: "value" }
            }
          },
          {
            id: "f2",
            caption:
              "Combined with Perceus reference-count reuse, unique lists/arrays are even updated IN PLACE with zero allocations!",
            durationMs: 2500,
            highlightCode: "example : [1, 2, 3].reverse = [3, 2, 1] := rfl",
            leanCheck: "example : [1, 2, 3].reverse = [3, 2, 1] := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [{ id: "p", label: "Tail Call + Perceus RC Reuse", typeBadge: "Pure code = C-speed!", role: "proof", highlight: true }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Verified Optimization via Strengthened Invariant + `@[csimp]`",
        takeaway:
          "Proving `fast a xs = a + spec xs` by `induction xs generalizing a` lets you reason purely against `spec` while executing `fast` in compiled code!",
        steps: [
          {
            id: "p1",
            caption:
              "Generalizing `a` exposes the exact loop invariant `fast a xs = a + spec xs`, which `simp` closes immediately on both `nil` and `cons`!",
            durationMs: 2800,
            highlightCode: "theorem fast_inv (xs : List Nat) (a : Nat) : fast a xs = a + spec xs := by\n  induction xs generalizing a <;> simp [fast, spec, Nat.add_assoc, *]",
            leanCheck: "def specP : List Nat → Nat | [] => 0 | x :: xs => x + specP xs\ndef fastP (a : Nat) : List Nat → Nat | [] => a | x :: xs => fastP (a + x) xs\ntheorem fastP_inv (xs : List Nat) (a : Nat) : fastP a xs = a + specP xs := by\n  induction xs generalizing a <;> simp [fastP, specP, Nat.add_assoc, *]",
            visual: {
              template: "proof-board",
              scopeLabel: "Loop invariant verified!",
              hypotheses: [{ name: "ih", type: "∀ a, fastP a xs = a + specP xs", used: true }],
              tactic: { name: "simp [fastP, specP, Nat.add_assoc, *]", active: true },
              goals: [{ expr: "fastP a (x :: xs) = a + specP (x :: xs) ✓", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "Instantiating `a := 0` recovers `fast 0 xs = spec xs` — giving you clean algebraic proofs AND zero-stack runtime execution!",
            durationMs: 2500,
            highlightCode: "example (xs : List Nat) : fastP 0 xs = specP xs := by simp [fastP_inv]",
            leanCheck: "def specP2 : List Nat → Nat | [] => 0 | x :: xs => x + specP2 xs\ndef fastP2 (a : Nat) : List Nat → Nat | [] => a | x :: xs => fastP2 (a + x) xs\ntheorem fastP2_inv (xs : List Nat) (a : Nat) : fastP2 a xs = a + specP2 xs := by\n  induction xs generalizing a <;> simp [fastP2, specP2, Nat.add_assoc, *]\nexample (xs : List Nat) : fastP2 0 xs = specP2 xs := by simp [fastP2_inv]",
            visual: {
              template: "proof-board",
              scopeLabel: "Verified equivalence!",
              hypotheses: [{ name: "fastP2_inv", type: "∀ a, fastP2 a xs = a + specP2 xs", used: true }],
              tactic: { name: "simp [fastP2_inv]", active: true },
              goals: [{ expr: "fastP2 0 xs = specP2 xs ✓", status: "solved" }]
            }
          }
        ]
      }
    }
  }
];
