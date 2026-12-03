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
          "In Lean, running `#eval` works like simplifying math step by step! Once a name gets a value, it never secretly changes — so swapping equals for equals ALWAYS gives the same answer!",
        analogy: {
          world: "The Honest Pocket Calculator & Math Balance",
          setting:
            "Picture a pocket calculator where numbers never secretly overwrite themselves behind your back: `2 * 5` always simplifies to `10`, no matter where you put it!",
          icon: "scale",
          bridge: [
            { realLife: "Press '=' to simplify", inLean: "#eval 1 + 2 * 5" },
            { realLife: "Swap equal pieces freely", inLean: "1 + (2 * 5) = 1 + 10" },
            { realLife: "Choice that hands back answer", inLean: "if c then a else b" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Feed the #eval Machine",
            caption:
              "Try clicking any expression chip below! `#eval` simplifies `1 + 2 * 5`, `String.append`, or an `if` expression straight to its clean final answer — with zero sneaky side effects!",
            durationMs: 3000,
            highlightCode: "#eval 1 + 2 * 5   -- 11",
            leanCheck: "example : 1 + 2 * 5 = 11 := rfl",
            funTip:
              "Tap the 3 expression chips below to watch `#eval` simplify each one live!",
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
                { label: "1 + 2 * 5", result: "11", note: "2 * 5 = 10, then 1 + 10 = 11!" },
                { label: "String.append \"Hi \" \"Lean\"", result: "\"Hi Lean\"", note: "Glues two strings cleanly!" },
                { label: "if 3 < 5 then \"yes\" else \"no\"", result: "\"yes\"", note: "`if` is an expression that returns a value!" }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Swap Equals, Stay Balanced",
            caption:
              "Because variables can never be reassigned, replacing `2 * 5` with `10` keeps the whole program perfectly balanced — zero hidden surprises!",
            durationMs: 2900,
            highlightCode: "let x := 2 * 5\n1 + x   -- same as 1 + 10 = 11!",
            leanCheck: "example : (let x := 2 * 5; 1 + x) = 1 + 10 := rfl",
            visual: {
              template: "balance-scale",
              title: "Replacing Equals Keeps Results Identical",
              leftPan: { label: "Original", expr: "1 + (2 * 5)", badge: "Expression" },
              rightPan: { label: "Substituted", expr: "1 + 10", badge: "Equal Swap" },
              initialTilt: "balanced",
              stamp: "Same Value!",
              steps: [
                {
                  id: "e1",
                  buttonLabel: "Swap 2*5 → 10",
                  leftExpr: "1 + (2 * 5)",
                  rightExpr: "1 + 10",
                  tilt: "balanced",
                  rule: "Equals-for-equals",
                  note: "Since `2 * 5` has no side effects, swapping in `10` NEVER changes the answer!"
                },
                {
                  id: "e2",
                  buttonLabel: "Finish Adding",
                  leftExpr: "11",
                  rightExpr: "11",
                  tilt: "balanced",
                  rule: "Pure math",
                  note: "Both sides land on `11` — every single time you run them!"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Even if Returns a Value",
            caption:
              "Notice `if ... then ... else ...` is ALSO a math expression, not a separate command — slide the lens below to watch it shrink right inside `String.append`!",
            durationMs: 2800,
            highlightCode:
              "String.append \"it is \" (if 1 > 2 then \"yes\" else \"no\")",
            leanCheck:
              "example : String.append \"it is \" (if 1 > 2 then \"yes\" else \"no\") = \"it is no\" := rfl",
            visual: {
              template: "rewrite-lens",
              title: "Step-by-Step Pure Simplifying",
              goalBadge: "Goal: \"it is no\"",
              steps: [
                {
                  id: "r1",
                  actionLabel: "1. Check 1 > 2",
                  ruleNote: "`1 > 2` evaluates to `false`, so `if` picks the `else` branch!",
                  beforeExpr: "String.append \"it is \" (",
                  focusExpr: "if 1 > 2 then \"yes\" else \"no\"",
                  afterExpr: ")",
                  status: "start",
                  selected: true
                },
                {
                  id: "r2",
                  actionLabel: "2. Keep \"no\"",
                  ruleNote: "The whole `if` expression turns directly into the string `\"no\"`!",
                  beforeExpr: "String.append \"it is \" ",
                  focusExpr: "\"no\"",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "r3",
                  actionLabel: "3. Glue Strings",
                  ruleNote: "`String.append` combines both pieces into `\"it is no\"`!",
                  beforeExpr: "",
                  focusExpr: "\"it is no\"",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Everything Is `const` + Ternary `?:` Everywhere",
        takeaway:
          "Think of Lean as having only `const` bindings and ternary expressions (`cond ? a : b`) — no `x++`, no void statements, and safe equals-for-equals refactoring anywhere!",
        analogy: {
          world: "Immutable Receipt vs Mutable Whiteboard",
          setting:
            "Imperative code scribbles over variables on a shared whiteboard; Lean prints an immutable receipt where every `let` binding stays `const` forever.",
          icon: "notebook",
          bridge: [
            { realLife: "Permanent receipt line", inLean: "let x := 2 + 3", familiar: "const x = 2 + 3" },
            { realLife: "Inline choice expression", inLean: "if c then a else b", familiar: "c ? a : b" },
            { realLife: "Space-separated call", inLean: "String.append a b", familiar: "append(a, b)" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Receipt vs Whiteboard",
            caption:
              "Toggle between Lean's immutable receipt and an imperative whiteboard below: without `x++` or hidden mutation, `let x := 2 + 3; x * x` is guaranteed to equal `25`!",
            durationMs: 2900,
            highlightCode: "let x := 2 + 3; x * x   -- always 25!",
            leanCheck: "example : (let x := 2 + 3; x * x) = 25 := rfl",
            funTip:
              "Flip the toggle below — immutable bindings mean you can inline or extract any variable safely!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Immutable Receipt vs Mutable Whiteboard",
              subtitle: "Why Lean expressions never surprise you mid-function",
              toggleA: "Lean Pure Expr",
              toggleB: "Mutable Board",
              items: [
                {
                  id: "i1",
                  label: "let x := 2 + 3",
                  detail: "Binds `x` permanently to `5` — never overwritten later!",
                  badge: "const",
                  active: true
                },
                {
                  id: "i2",
                  label: "x * x = 25",
                  detail: "Reading `x` twice always sees the exact same `5`.",
                  badge: "pure"
                },
                {
                  id: "i3",
                  label: "0 side effects",
                  detail: "No hidden I/O or global mutation sneaks into math expressions!",
                  badge: "safe"
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Space-Separated Calls",
            caption:
              "Function calls use spaces (`String.append \"A\" \"B\"`) instead of commas and parentheses (`append(\"A\", \"B\")`), and `if` works like a clean ternary expression.",
            durationMs: 2800,
            highlightCode: "String.append \"Hello, \" \"Lean!\"",
            leanCheck:
              "example : String.append \"Hello, \" \"Lean!\" = \"Hello, Lean!\" := rfl",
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
            id: "o3",
            stepBadge: "3. Safe Refactoring Scale",
            caption:
              "Referential transparency means replacing `double (2 + 3)` with `double 5` is a guaranteed behavior-preserving refactor — zero hidden state changes!",
            durationMs: 2700,
            highlightCode:
              "def double (n : Nat) : Nat := n + n\nexample : double (2 + 3) = double 5 := rfl",
            leanCheck:
              "def doubleO (n : Nat) : Nat := n + n\nexample : doubleO (2 + 3) = doubleO 5 := rfl",
            visual: {
              template: "balance-scale",
              title: "Referential Transparency Check",
              leftPan: { label: "Before Refactor", expr: "double (2 + 3)", badge: "Inline Expr" },
              rightPan: { label: "After Refactor", expr: "double 5", badge: "Extracted Val" },
              initialTilt: "balanced",
              stamp: "Ref Transp!",
              steps: [
                {
                  id: "s1",
                  buttonLabel: "Inline 2 + 3",
                  leftExpr: "double (2 + 3)",
                  rightExpr: "double 5",
                  tilt: "balanced",
                  rule: "Pure substitution",
                  note: "Because `2 + 3` cannot mutate anything, both expressions are identical!"
                },
                {
                  id: "s2",
                  buttonLabel: "Evaluate",
                  leftExpr: "10",
                  rightExpr: "10",
                  tilt: "balanced",
                  rule: "rfl ✓",
                  note: "Both evaluate straight to `10` with zero side-effect differences!"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Strict (Call-by-Value) Pure Functional Core",
        takeaway:
          "Unlike Haskell's lazy call-by-need, Lean 4 is strict by default with Perceus reference counting — evaluating inner arguments first while staying 100% pure!",
        analogy: {
          world: "Strict Call-by-Value Reduction Microscope",
          setting:
            "Every function call reduces its arguments eagerly before entering the body (like OCaml), while `if`/`then`/`else` still evaluates only the chosen branch.",
          icon: "lens",
          bridge: [
            { realLife: "Reduce inner arg first", inLean: "String.append a (String.append b c)", familiar: "OCaml CBV vs Haskell lazy" },
            { realLife: "Inline REPL evaluator", inLean: "#eval expr", familiar: "ghci> / utop" },
            { realLife: "Lazy-branch conditional", inLean: "if c then a else b", familiar: "Short-circuiting if" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Strict Inner-First Steps",
            caption:
              "Juxtaposition is left-associative function application (`f a b = (f a) b`), and strict evaluation reduces nested arguments like `(String.append \"oak \" \"tree\")` first!",
            durationMs: 2900,
            highlightCode:
              "#eval String.append \"great \" (String.append \"oak \" \"tree\")",
            leanCheck:
              "example : String.append \"great \" (String.append \"oak \" \"tree\") = \"great oak tree\" := rfl",
            funTip:
              "Step the microscope lens below — inner arguments finish before the outer call runs, preventing space leaks!",
            visual: {
              template: "rewrite-lens",
              title: "Strict Call-by-Value Reduction",
              goalBadge: "CBV Order",
              steps: [
                {
                  id: "cbv1",
                  actionLabel: "1. Inner Arg",
                  ruleNote: "Under strict CBV, the parenthesized argument evaluates first!",
                  beforeExpr: "String.append \"great \" (",
                  focusExpr: "String.append \"oak \" \"tree\"",
                  afterExpr: ")",
                  status: "start",
                  selected: true
                },
                {
                  id: "cbv2",
                  actionLabel: "2. Outer Call",
                  ruleNote: "Now the outer `String.append` receives two ready `String` values!",
                  beforeExpr: "",
                  focusExpr: "String.append \"great \" \"oak tree\"",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "cbv3",
                  actionLabel: "3. Final Value",
                  ruleNote: "No thunks left behind — straight to `\"great oak tree\"`!",
                  beforeExpr: "",
                  focusExpr: "\"great oak tree\"",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Lazy-Branching if",
            caption:
              "Even in a strict language, `if c then a else b` evaluates ONLY the selected branch — test `true` vs `false` in the dispenser below!",
            durationMs: 2800,
            highlightCode:
              "example : (if true then 1 else 2) = 1 ∧ (if false then 1 else 2) = 2 := ⟨rfl, rfl⟩",
            leanCheck:
              "example : (if true then 1 else 2) = 1 ∧ (if false then 1 else 2) = 2 := ⟨rfl, rfl⟩",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "Chosen-Branch Evaluation in if",
              machineLabel: "if-then-else",
              slots: [
                {
                  id: "bt",
                  coinLabel: "true",
                  coinType: "Bool",
                  outputLabel: "1",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "Evaluates ONLY the `then` branch (`1`) — never touches `else`!"
                },
                {
                  id: "bf",
                  coinLabel: "false",
                  coinType: "Bool",
                  outputLabel: "2",
                  outputType: "Nat",
                  chuteShape: "capsule",
                  note: "Evaluates ONLY the `else` branch (`2`) — never touches `then`!"
                }
              ],
              activeSlot: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. GHCi vs Lean #eval",
            caption:
              "Pure functional semantics + strict evaluation + Perceus reference counting give predictable memory usage without sacrificing equational reasoning!",
            durationMs: 2700,
            highlightCode:
              "def sq (x : Nat) : Nat := x * x\nexample : sq (1 + 2) = 9 := rfl",
            leanCheck:
              "def sqF (x : Nat) : Nat := x * x\nexample : sqF (1 + 2) = 9 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell",
              toLang: "Lean 4",
              fromCode: "Strict vs Lazy: Haskell is call-by-need",
              toCode: "Lean 4 is strict (CBV) with Perceus RC reuse!",
              mappings: [
                { fromTerm: "ghci> expr", toTerm: "#eval expr", note: "Inline evaluation right in editor", active: true },
                { fromTerm: "BangPatterns / seq", toTerm: "Strict by default", note: "Predictable runtime without thunk leaks!", active: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "`#eval` (Compiled VM) vs `#reduce` (Kernel Reduction)",
        takeaway:
          "`#eval` runs compiled bytecode/native code fast (and can execute `IO`), while `rfl` / `#reduce` execute trusted kernel definitional reduction.",
        analogy: {
          world: "Two Evaluators: Speed-Track VM vs Trusted Kernel Scale",
          setting:
            "Think of `#eval` as your rapid prototype runner (GMP `Nat`, C primitives, `IO`), while kernel reduction (`rfl`, `decide`) is the sealed courtroom scale checking proofs.",
          icon: "scale",
          bridge: [
            { realLife: "Fast prototype runner", inLean: "#eval expr", familiar: "Coq Eval vm_compute / OCaml" },
            { realLife: "Trusted proof scale", inLean: "rfl / #reduce", familiar: "Coq Eval cbv / kernel DefEq" },
            { realLife: "Decidable reflection", inLean: "by decide", familiar: "Bool reflection" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. VM vs Kernel Scale",
            caption:
              "`#eval` uses the fast runtime evaluator (GMP bigints + C primitives), while `rfl` checks definitional equality directly inside Lean's trusted kernel!",
            durationMs: 2900,
            highlightCode: "example : 1 + 2 * 5 = 11 := rfl",
            leanCheck: "example : 1 + 2 * 5 = 11 := rfl",
            funTip:
              "Click both equations on the scale — concrete `Nat` arithmetic closes by kernel `rfl`!",
            visual: {
              template: "balance-scale",
              title: "Kernel Definitional Equality",
              leftPan: { label: "LHS Term", expr: "1 + 2 * 5", badge: "Kernel Red" },
              rightPan: { label: "Normal Form", expr: "11", badge: "Nat Literal" },
              initialTilt: "balanced",
              stamp: "≡ rfl",
              steps: [
                {
                  id: "k1",
                  buttonLabel: "Reduce 1+2*5",
                  leftExpr: "1 + 2 * 5",
                  rightExpr: "11",
                  tilt: "balanced",
                  rule: "Kernel Nat",
                  note: "Kernel has built-in `Nat` reduction so `1 + 2 * 5 = 11` closes by `rfl`!"
                },
                {
                  id: "k2",
                  buttonLabel: "Reduce 2^10",
                  leftExpr: "2 ^ 10",
                  rightExpr: "1024",
                  tilt: "balanced",
                  rule: "Kernel Nat",
                  note: "Even `2 ^ 10 = 1024` reduces cleanly inside the kernel without unfolding Peano!"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Kernel Gate vs VM",
            caption:
              "Test what the trusted kernel allows vs what belongs in `#eval`: pure terms pass `rfl` and `decide`, while `IO` actions stay cleanly outside the kernel!",
            durationMs: 2800,
            highlightCode: "example : 2 ^ 10 = 1024 := by decide",
            leanCheck: "example : 2 ^ 10 = 1024 := by decide",
            visual: {
              template: "bouncer-gate",
              title: "Kernel Soundness Gate",
              gateRule: "Only pure terminating terms enter kernel proofs (`rfl` / `decide`)",
              scannerLabel: "Kernel vs VM",
              visitors: [
                {
                  id: "krfl",
                  name: "rfl (1+2*5=11)",
                  badge: "Pure DefEq",
                  pass: true,
                  verdict: "Kernel Proved",
                  reason: "Pure definitional equality verified directly inside the kernel!"
                },
                {
                  id: "kdec",
                  name: "decide (2^10)",
                  badge: "Decidable",
                  pass: true,
                  verdict: "Decided OK",
                  reason: "`by decide` builds a verified kernel proof for concrete decidable props!"
                },
                {
                  id: "kio",
                  name: "IO.println",
                  badge: "OS Effect",
                  pass: false,
                  verdict: "VM Only (#eval)",
                  reason: "Side-effecting `IO` runs in `#eval` or compiled binaries — never in kernel proofs!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. Proof by Computation",
            caption:
              "For purely computational checks on concrete inputs, `rfl` and `decide` turn evaluation directly into zero-effort kernel proofs.",
            durationMs: 2600,
            highlightCode: "example : 2 ^ 10 = 1024 := rfl",
            leanCheck: "example : 2 ^ 10 = 1024 := rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "Proof by computation",
              hypotheses: [],
              tactic: { name: "rfl", note: "Kernel reduces both sides to 1024!", active: true },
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
      "Every `structure` creates a distinct, sealed type — even if two structures have identical fields (like Cartesian vs polar coordinates), Lean refuses to mix them up!",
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
        title: "Customs-Stamped Boxes: No Accidental Mix-Ups!",
        takeaway:
          "Even when `Cartesian` (x, y) and `Polar` (radius, angle) BOTH hold two numbers, each `structure` gets its own unique stamp — so Lean refuses to mix them up!",
        analogy: {
          world: "Customs-Stamped Shipping Parcels (Cartesian vs Polar)",
          setting:
            "Two shipping crates might both hold two numbers inside, yet a crate stamped `Cartesian` will NEVER accidentally slip into a slot expecting `Polar`!",
          icon: "parcel",
          bridge: [
            { realLife: "Unique box stamp", inLean: "structure Cartesian" },
            { realLife: "Different stamp, same size", inLean: "Cartesian ≠ Polar" },
            { realLife: "Copy parcel, change 1 item", inLean: "{ p with x := 0 }" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Stamp Checks the Name",
            caption:
              "Try clicking the pegs below! Even though `Polar` ALSO holds two numbers, it BONKS off the `Cartesian` slot because its `structure` stamp is completely different!",
            durationMs: 3100,
            highlightCode:
              "structure Cartesian where\n  x : Nat\n  y : Nat\nstructure Polar where\n  r : Nat\n  deg : Nat",
            leanCheck:
              "structure CartesianB where\n  x : Nat\n  y : Nat\nstructure PolarB where\n  r : Nat\n  deg : Nat\ndef originB : CartesianB := { x := 0, y := 0 }",
            funTip:
              "Tap `Cartesian`, `Polar`, and `(3, 4)` below — same two numbers, totally distinct types!",
            visual: {
              template: "shape-sorter",
              slotTitle: "Cartesian Slot",
              slotShape: "diamond",
              slotType: "Cartesian",
              slotHint: "Only parcels stamped `Cartesian` fit!",
              role: "type",
              pegs: [
                {
                  id: "cart",
                  label: "{x:=3, y:=4}",
                  typeName: "Cartesian",
                  fits: true,
                  reaction: "Click! Exact `Cartesian` stamp — slides right into the map slot!",
                  selected: true
                },
                {
                  id: "pol",
                  label: "Polar.mk 5 53",
                  typeName: "Polar",
                  fits: false,
                  reaction: "Bonk! Also 2 numbers, WRONG stamp (`Polar` ≠ `Cartesian`)!"
                },
                {
                  id: "tup",
                  label: "(3, 4)",
                  typeName: "Nat × Nat",
                  fits: false,
                  reaction: "Bonk! A plain unmarked pair isn't a `Cartesian` parcel!"
                }
              ],
              promptHint: "Click a parcel to test Lean's stamped `structure` safety:"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Customs Gate Stops Mix-Ups",
            caption:
              "Think how many real-world map or unit bugs disappear when a function expects `Cartesian` and the compiler itself bounces `Polar` or `Size` at the gate!",
            durationMs: 2900,
            highlightCode:
              "structure Point where\n  x : Nat\n  y : Nat\nexample : (Point.mk 3 4).x = 3 := rfl",
            leanCheck:
              "structure PointB2 where\n  x : Nat\n  y : Nat\nexample : (PointB2.mk 3 4).x = 3 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Coordinate Customs Gate",
              gateRule: "Requires `Cartesian (x, y)` — rejects `Polar` & `Size`!",
              scannerLabel: "Stamp Scanner",
              visitors: [
                {
                  id: "cOk",
                  name: "Cartesian 3 4",
                  badge: "Stamp: Cart",
                  pass: true,
                  verdict: "Cleared!",
                  reason: "Matches `Cartesian` exactly — safe to plot on an x/y grid!"
                },
                {
                  id: "pNo",
                  name: "Polar 5 53",
                  badge: "Stamp: Polar",
                  pass: false,
                  verdict: "Wrong Coords",
                  reason: "Plotting angle `53°` as a `y` coordinate would be a silent bug — blocked!"
                },
                {
                  id: "sNo",
                  name: "Size 3 4",
                  badge: "Stamp: Size",
                  pass: false,
                  verdict: "Not a Point",
                  reason: "Width & height are NOT map coordinates — stopped at compile time!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b3",
            stepBadge: "3. Copy-Update One Field",
            caption:
              "Need to change just `x`? Write `{ p with x := 0 }` — slide the lens below to see Lean build a fresh parcel while keeping `y = 9` untouched!",
            durationMs: 2800,
            highlightCode: "def zeroX (p : Pt) : Pt := { p with x := 0 }",
            leanCheck:
              "structure PtB3 where\n  x : Nat\n  y : Nat\ndef zeroXB (p : PtB3) : PtB3 := { p with x := 0 }\nexample : (zeroXB ⟨5, 9⟩).y = 9 ∧ (zeroXB ⟨5, 9⟩).x = 0 := ⟨rfl, rfl⟩",
            visual: {
              template: "rewrite-lens",
              title: "Updating One Field Cleanly",
              goalBadge: "Original stays safe!",
              steps: [
                {
                  id: "u1",
                  actionLabel: "1. Start Parcel",
                  ruleNote: "We start with `p = { x := 5, y := 9 }`.",
                  beforeExpr: "zeroX ",
                  focusExpr: "{ x := 5, y := 9 }",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "u2",
                  actionLabel: "2. Replace x",
                  ruleNote: "`{ p with x := 0 }` copies `y := 9` automatically and sets `x := 0`!",
                  beforeExpr: "{ ",
                  focusExpr: "x := 0",
                  afterExpr: ", y := 9 }",
                  status: "rewriting"
                },
                {
                  id: "u3",
                  actionLabel: "3. Fresh Parcel",
                  ruleNote: "Returns `{ x := 0, y := 9 }` without mutating `p`!",
                  beforeExpr: "",
                  focusExpr: "{ x := 0, y := 9 }",
                  afterExpr: "",
                  status: "proved"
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
          "Unlike TypeScript's structural interfaces (where `{ val: number }` matches anything), Lean `structure`s are **nominal** — stopping unit and domain mix-ups at zero runtime cost!",
        analogy: {
          world: "Zero-Cost Branded Value Objects",
          setting:
            "Every `structure` acts like a sealed nominal class (Java/Rust struct) rather than a duck-typed TypeScript interface — preventing `Meters` from slipping into `Seconds`.",
          icon: "parcel",
          bridge: [
            { realLife: "Sealed unit wrapper", inLean: "structure Meters", familiar: "TS branded type / Rust struct" },
            { realLife: "Compile-time unit guard", inLean: "Meters ≠ Seconds", familiar: "Nominal class typing" },
            { realLife: "Immutable copy-update", inLean: "{ m with v := 2 }", familiar: "C# with / JS { ...m, v: 2 }" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Nominal Unit Guard",
            caption:
              "In TypeScript, `Meters` and `Seconds` with `{ val: number }` interchange silently. In Lean, distinct `structure`s NEVER collide — test the unit scanner below!",
            durationMs: 3000,
            highlightCode:
              "structure Meters where val : Nat\nstructure Seconds where val : Nat",
            leanCheck:
              "structure MetersO where val : Nat\nstructure SecondsO where val : Nat\n#check MetersO.mk 10",
            funTip:
              "Click `Meters`, `Seconds`, and raw `10` below — Lean stops Mars-orbiter unit bugs before compiling!",
            visual: {
              template: "bouncer-gate",
              title: "Nominal Unit Safety Gate",
              gateRule: "API expects `Meters` — identical fields in `Seconds` do NOT match!",
              scannerLabel: "Unit Checker",
              visitors: [
                {
                  id: "mOk",
                  name: "Meters.mk 10",
                  badge: "Type: Meters",
                  pass: true,
                  verdict: "Unit Match!",
                  reason: "Nominal type `Meters` matches the parameter signature!"
                },
                {
                  id: "sNo",
                  name: "Seconds.mk 10",
                  badge: "Type: Seconds",
                  pass: false,
                  verdict: "Type Mismatch",
                  reason: "Same `{ val : Nat }` layout, totally distinct nominal type — rejected!"
                },
                {
                  id: "nNo",
                  name: "10 : Nat",
                  badge: "Raw Number",
                  pass: false,
                  verdict: "Unwrapped Nat",
                  reason: "Raw integers cannot impersonate `Meters` without `Meters.mk`!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Structural vs Nominal",
            caption:
              "No TypeScript `__brand` symbol hacks needed: defining `structure Cartesian` vs `structure Polar` gives airtight nominal separation in 2 lines.",
            durationMs: 2800,
            highlightCode:
              "structure Cart where\n  x : Nat\n  y : Nat\nstructure Pol where\n  r : Nat\n  a : Nat",
            leanCheck:
              "structure CartO where\n  x : Nat\n  y : Nat\nstructure PolO where\n  r : Nat\n  a : Nat\nexample : (CartO.mk 3 4).y = 4 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript (Structural)",
              toLang: "Lean 4 (Nominal `structure`)",
              fromCode:
                "type Meters = { val: number };\ntype Seconds = { val: number };\nconst m: Meters = { val: 5 } as Seconds; // mixes!",
              toCode:
                "structure Meters where val : Nat\nstructure Seconds where val : Nat\n-- Meters and Seconds can NEVER be confused!",
              mappings: [
                { fromTerm: "Branded type hack", toTerm: "`structure`", note: "Built-in nominal safety!", active: true },
                { fromTerm: "{ ...obj, v: 2 }", toTerm: "{ obj with v := 2 }", note: "Type-checked immutable update", active: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Immutable Copy Update",
            caption:
              "`{ m with v := 2 }` works like C#'s `with` expression or JS object spread — producing a fresh value without mutating any shared reference.",
            durationMs: 2600,
            highlightCode:
              "structure M where v : Nat\nexample : ({ M.mk 1 with v := 2 }).v = 2 := rfl",
            leanCheck:
              "structure MO where v : Nat\nexample : ({ MO.mk 1 with v := 2 }).v = 2 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "Copy-on-Update Field Access",
              goalBadge: "Immutable Update",
              steps: [
                {
                  id: "mo1",
                  actionLabel: "1. Update Expr",
                  ruleNote: "Creates a new `M` record overriding only `v`.",
                  beforeExpr: "(",
                  focusExpr: "{ M.mk 1 with v := 2 }",
                  afterExpr: ").v",
                  status: "start",
                  selected: true
                },
                {
                  id: "mo2",
                  actionLabel: "2. Project .v",
                  ruleNote: "Projects the updated `v` field cleanly → `2`!",
                  beforeExpr: "",
                  focusExpr: "2",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Nominal Newtypes & Records Without Projection Clashes",
        takeaway:
          "Unlike Haskell's global record field namespace, Lean namespaces every structure's projections (`A.x`, `B.x`) and resolves `p.x` by type cleanly!",
        analogy: {
          world: "Namespaced Record Workshop (Zero Field Clashes)",
          setting:
            "Every `structure` creates both a fresh nominal type AND its own projection namespace — so `a.x` and `b.x` coexist in the same file with zero `DuplicateRecordFields` drama.",
          icon: "toybox",
          bridge: [
            { realLife: "Scoped field accessor", inLean: "a.x / b.x", familiar: "Haskell OverloadedRecordDot" },
            { realLife: "Nominal single-ctor type", inLean: "structure Cart", familiar: "Haskell newtype / data" },
            { realLife: "Expected-type tuple ctor", inLean: "⟨3, 4⟩", familiar: "Anonymous record ctor" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Zero Field Name Clashes",
            caption:
              "Two structures in the SAME file can both define field `x` with different types (`Nat` vs `String`) — click both coins below to watch `.x` dispatch by type!",
            durationMs: 2900,
            highlightCode:
              "structure A where x : Nat\nstructure B where x : String",
            leanCheck:
              "structure AF where x : Nat\nstructure BF where x : String\nexample : (AF.mk 1).x = 1 ∧ (BF.mk \"hi\").x = \"hi\" := ⟨rfl, rfl⟩",
            funTip:
              "Click `a : A` and `b : B` below — Lean routes `.x` to `A.x` or `B.x` automatically!",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "Type-Directed Dot Projection (.x)",
              machineLabel: "Field Projector .x",
              slots: [
                {
                  id: "fa",
                  coinLabel: "a : A",
                  coinType: "A.mk 1",
                  outputLabel: "1",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "Resolves `a.x` directly to `A.x a : Nat` — zero clash with `B.x`!"
                },
                {
                  id: "fb",
                  coinLabel: "b : B",
                  coinType: "B.mk \"hi\"",
                  outputLabel: "\"hi\"",
                  outputType: "String",
                  chuteShape: "ticket",
                  note: "Resolves `b.x` directly to `B.x b : String` in the exact same scope!"
                }
              ],
              activeSlot: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Generative Nominality",
            caption:
              "Even with identical fields, `Cart` and `Pol` never unify — test fitting both into a `Cart` slot below!",
            durationMs: 2800,
            highlightCode:
              "structure Cart where\n  x : Nat\n  y : Nat\nstructure Pol where\n  r : Nat\n  deg : Nat\ndef pCart : Cart := ⟨3, 4⟩",
            leanCheck:
              "structure CartF where\n  x : Nat\n  y : Nat\nstructure PolF where\n  r : Nat\n  deg : Nat\ndef pCartF : CartF := ⟨3, 4⟩",
            visual: {
              template: "shape-sorter",
              slotTitle: "Nominal Record Slot",
              slotShape: "pill",
              slotType: "Cart",
              slotHint: "Only `Cart` values unify here!",
              role: "type",
              pegs: [
                {
                  id: "fc1",
                  label: "⟨3, 4⟩",
                  typeName: "Cart",
                  fits: true,
                  reaction: "Fits! Expected type `Cart` elaborates `⟨3, 4⟩` as `Cart.mk 3 4`!",
                  selected: true
                },
                {
                  id: "fc2",
                  label: "Pol.mk 3 4",
                  typeName: "Pol",
                  fits: false,
                  reaction: "Rejected! Distinct nominal type — cannot reduce to `Cart`!"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Anonymous Constructors",
            caption:
              "Whenever the target structure type is known from context, angle brackets `⟨3, 4⟩` construct it concisely without repeating `PtF.mk`.",
            durationMs: 2500,
            highlightCode:
              "structure PtF where\n  x : Nat\n  y : Nat\nexample : (⟨3, 4⟩ : PtF).x = 3 := rfl",
            leanCheck:
              "structure PtF3 where\n  x : Nat\n  y : Nat\nexample : (⟨3, 4⟩ : PtF3).x = 3 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "pt", label: "⟨3, 4⟩ : PtF", typeBadge: "Anonymous ctor", role: "type", highlight: true },
                { id: "pr", label: "PtF.x = 3", typeBadge: "Primitive projection", role: "value" }
              ],
              arrows: [{ from: "pt", to: "pr", label: ".x" }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Generative Nominality + Definitional η",
        takeaway:
          "Each `structure` introduces a distinct nominal inductive type with primitive projections and definitional η (`⟨p.x, p.y⟩ ≡ p`) checked by `rfl`!",
        analogy: {
          world: "Generative Record & Definitional η Scale",
          setting:
            "Structures give you strict generative abstraction (distinct types never conflate) paired with effortless kernel η-reduction whenever you rebuild a value from its fields.",
          icon: "scale",
          bridge: [
            { realLife: "Rebuild from fields", inLean: "PtP.mk p.x p.y = p", familiar: "Coq Primitive Projections η" },
            { realLife: "Distinct nominal types", inLean: "PtA ≠ PtB", familiar: "Generative Record" },
            { realLife: "Named constructor", inLean: "structure Pt where point ::", familiar: "Custom Record ctor" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Definitional η Scale",
            caption:
              "Re-wrapping any structure's projections (`PtP.mk p.x p.y`) equals `p` **definitionally** (`rfl`) — zero `cases p` boilerplate needed!",
            durationMs: 2900,
            highlightCode:
              "structure PtP where\n  x : Nat\n  y : Nat\nexample (p : PtP) : PtP.mk p.x p.y = p := rfl",
            leanCheck:
              "structure PtP where\n  x : Nat\n  y : Nat\nexample (p : PtP) : PtP.mk p.x p.y = p := rfl",
            funTip:
              "Click both steps on the scale — structure η fires automatically inside Lean's kernel!",
            visual: {
              template: "balance-scale",
              title: "Structure Definitional η",
              leftPan: { label: "Reconstructed", expr: "PtP.mk p.x p.y", badge: "Projections" },
              rightPan: { label: "Original", expr: "p", badge: "PtP" },
              initialTilt: "balanced",
              stamp: "≡ rfl (η)",
              steps: [
                {
                  id: "eta1",
                  buttonLabel: "Unpack & Pack",
                  leftExpr: "⟨p.x, p.y⟩",
                  rightExpr: "p",
                  tilt: "balanced",
                  rule: "Structure η",
                  note: "No `cases p` required — kernel η equates `⟨p.x, p.y⟩` and `p` directly!"
                },
                {
                  id: "eta2",
                  buttonLabel: "Verify rfl",
                  leftExpr: "p",
                  rightExpr: "p",
                  tilt: "balanced",
                  rule: "DefEq (rfl)",
                  note: "Closes immediately with `rfl` even for an abstract variable `p`!"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Generative Isolation",
            caption:
              "Even with identical signatures, `PtA` and `PtB` are distinct inductive constants in the environment — the unifier never equates them.",
            durationMs: 2800,
            highlightCode:
              "structure PtA where\n  x : Nat\n  y : Nat\nstructure PtB where\n  x : Nat\n  y : Nat",
            leanCheck:
              "structure PtAP where\n  x : Nat\n  y : Nat\nstructure PtBP where\n  x : Nat\n  y : Nat\nexample (a : PtAP) : a = ⟨a.x, a.y⟩ := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Kernel Unifier Gate",
              gateRule: "Type `PtA` unifies ONLY with `PtA`, never `PtB`",
              scannerLabel: "Type Unifier",
              visitors: [
                {
                  id: "ua",
                  name: "a : PtA",
                  badge: "PtA ≡ PtA",
                  pass: true,
                  verdict: "Unified!",
                  reason: "Matches `PtA` definitionally (including `⟨a.x, a.y⟩`)."
                },
                {
                  id: "ub",
                  name: "b : PtB",
                  badge: "PtB ≠ PtA",
                  pass: false,
                  verdict: "Distinct Const",
                  reason: "Different inductive constant — kernel rejects structural conflation!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. Custom Constructor Names",
            caption:
              "Declare custom constructor names (`point ::`) right inside `structure ... where` — and definitional η still holds effortlessly!",
            durationMs: 2600,
            highlightCode:
              "structure PtC where point ::\n  x : Nat\n  y : Nat\nexample (p : PtC) : PtC.point p.x p.y = p := rfl",
            leanCheck:
              "structure PtCP where point ::\n  x : Nat\n  y : Nat\nexample (p : PtCP) : PtCP.point p.x p.y = p := rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "Custom ctor + Structure η",
              hypotheses: [{ name: "p", type: "PtC", used: true }],
              tactic: { name: "rfl", note: "Works identically with custom `point ::`!", active: true },
              goals: [{ expr: "PtC.point p.x p.y = p ✓", status: "solved" }]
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
      "Sum types (`inductive`) model choices (“this OR that”), recursive types nest inside themselves, and `match` sorts every case with 100% compiler-checked exhaustiveness.",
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
        title: "Coin-Sorter & Nesting Russian Dolls (`inductive` & `match`)!",
        takeaway:
          "A `structure` holds Field A **AND** Field B. An `inductive` type offers choices (A **OR** B) AND can nest smaller copies inside itself like Russian dolls — and `match` sorts every single case!",
        analogy: {
          world: "Coin-Sorter Machine & Nesting Russian Dolls",
          setting:
            "Every number is either `zero` (the tiniest solid doll) or `succ k` (a bigger doll wrapping a smaller number `k` inside). `match` opens the doll and routes it down the right chute!",
          icon: "dolls",
          bridge: [
            { realLife: "Choices + nesting dolls", inLean: "inductive Nat" },
            { realLife: "Open doll & sort chutes", inLean: "match n with | ..." },
            { realLife: "No missing chute allowed", inLean: "Exhaustive match" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Sort Every Choice",
            caption:
              "Drop a `Nat` into `isZero`: `match` checks which choice built it — `Nat.zero` drops into chute 1 (`true`), while `Nat.succ k` drops into chute 2 (`false`)! Click either branch below!",
            durationMs: 3000,
            highlightCode:
              "def isZero (n : Nat) : Bool :=\n  match n with\n  | Nat.zero => true\n  | Nat.succ _ => false",
            leanCheck:
              "def isZeroB (n : Nat) : Bool :=\n  match n with\n  | Nat.zero => true\n  | Nat.succ _ => false\nexample : isZeroB 0 = true ∧ isZeroB 5 = false := ⟨rfl, rfl⟩",
            funTip:
              "Click the two branches below — `Nat` is a choice (`zero` OR `succ`) AND nests inside itself!",
            visual: {
              template: "inductive-tree",
              rootLabel: "match n with",
              rootType: "Exhaustive Coin Sorter",
              probe: { label: "n = Nat.succ 4 (5)", targetBranchIndex: 1 },
              branches: [
                { ctor: "| Nat.zero", payload: "0 (smallest doll)", result: "=> true", role: "type" },
                { ctor: "| Nat.succ k", payload: "wraps k = 4", result: "=> false", active: true, role: "value" }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Peel One Doll Safely",
            caption:
              "Because `Nat.succ k` unwraps the smaller number `k` inside, `pred` (subtract 1, stopping cleanly at `0`) never crashes or goes negative! Tap `0`, `1`, or `5` below!",
            durationMs: 2900,
            highlightCode: "def pred : Nat → Nat | 0 => 0 | k + 1 => k",
            leanCheck:
              "def predSafeB : Nat → Nat | 0 => 0 | k + 1 => k\nexample : predSafeB 0 = 0 ∧ predSafeB 5 = 4 := ⟨rfl, rfl⟩",
            visual: {
              template: "function-pipe",
              machineName: "pred",
              machineSignature: "Nat → Nat",
              input: { label: "5", type: "Nat.succ 4", stage: "consumed" },
              stages: [
                { label: "unwrap Nat.succ k", sublabel: "k = 4", active: true, role: "value" }
              ],
              output: { label: "4", type: "Nat", visible: true, role: "value" },
              interactiveInputs: [
                { label: "0", result: "0", note: "Hits `| 0 => 0` — never negative!" },
                { label: "1", result: "0", note: "Unwraps `succ 0` → 0!" },
                { label: "5", result: "4", note: "Unwraps `succ 4` → 4!" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. No Forgotten Chutes!",
            caption:
              "Forget even ONE branch in `match` and Lean's exhaustiveness gate stops you immediately — telling you the exact missing case!",
            durationMs: 2800,
            highlightCode:
              "def flip : Bool → Bool\n  | true => false\n  | false => true",
            leanCheck:
              "def flipB : Bool → Bool | true => false | false => true\nexample : flipB true = false ∧ flipB false = true := ⟨rfl, rfl⟩",
            visual: {
              template: "bouncer-gate",
              title: "Exhaustiveness Gate",
              gateRule: "Every constructor choice (`true` & `false`) MUST have a chute!",
              scannerLabel: "Match Checker",
              visitors: [
                {
                  id: "allB",
                  name: "true + false",
                  badge: "2 / 2 Cases",
                  pass: true,
                  verdict: "Complete!",
                  reason: "Both `Bool` choices handled — guaranteed never to crash!"
                },
                {
                  id: "missB",
                  name: "only true",
                  badge: "Missing false!",
                  pass: false,
                  verdict: "Incomplete Match",
                  reason: "Compile error: `missing cases: false` — caught before running!"
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Exhaustive `switch` With Destructuring Built In",
        takeaway:
          "Instead of `null` checks or brittle `if`/`else` ladders, `match` destructures tagged variants cleanly, forbids forgotten cases, and checks recursive termination!",
        analogy: {
          world: "Exhaustive Sealed-Union Switch Gate",
          setting:
            "Like Java sealed classes or TypeScript discriminated unions, except `match` is always exhaustive, extracts fields directly in patterns, and verifies recursive calls shrink!",
          icon: "scanner",
          bridge: [
            { realLife: "Tagged choice union", inLean: "inductive Option α", familiar: "Java sealed / TS union" },
            { realLife: "Destructuring switch", inLean: "match opt with | ...", familiar: "switch + instanceof" },
            { realLife: "Compiler completeness guard", inLean: "Missing cases error", familiar: "default: throw" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Exhaustiveness Gate",
            caption:
              "Every variant (`none` vs `some x`) carries only the data valid for that case — and forgetting `none` is an instant compile error! Test both matches below!",
            durationMs: 2900,
            highlightCode:
              "def incOrZero (o : Option Nat) : Nat :=\n  match o with | none => 0 | some x => x + 1",
            leanCheck:
              "def incOrZeroO (o : Option Nat) : Nat := match o with | none => 0 | some x => x + 1\nexample : incOrZeroO (some 4) = 5 ∧ incOrZeroO none = 0 := ⟨rfl, rfl⟩",
            funTip:
              "Click the incomplete match below — no more `NullPointerException` hiding behind a forgotten `else`!",
            visual: {
              template: "bouncer-gate",
              title: "Exhaustive Pattern-Match Gate",
              gateRule: "All `Option` constructors (`none` AND `some x`) must be handled",
              scannerLabel: "Exhaustive Check",
              visitors: [
                {
                  id: "optAll",
                  name: "none + some x",
                  badge: "Total Match",
                  pass: true,
                  verdict: "Null-Safe!",
                  reason: "Both empty and present branches handled cleanly!"
                },
                {
                  id: "optMiss",
                  name: "only some x",
                  badge: "Forgot none!",
                  pass: false,
                  verdict: "Incomplete",
                  reason: "Compiler blocks build until you explicitly handle `none`!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Destructure Cleanly",
            caption:
              "No manual `if (x !== null)` narrowing needed — `| some x =>` unpacks `x` directly into scope in one line.",
            durationMs: 2700,
            highlightCode:
              "def labelOpt : Option Nat → String | none => \"empty\" | some _ => \"full\"",
            leanCheck:
              "def labelOptO : Option Nat → String | none => \"empty\" | some _ => \"full\"\nexample : labelOptO none = \"empty\" := rfl",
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
            id: "o3",
            stepBadge: "3. Structural Termination",
            caption:
              "Recursive functions like `even` peel `k + 1` down to the smaller `k`, letting Lean guarantee the recursion always terminates!",
            durationMs: 2700,
            highlightCode: "def even : Nat → Bool | 0 => true | k + 1 => !(even k)",
            leanCheck:
              "def evenO : Nat → Bool | 0 => true | k + 1 => !(evenO k)\nexample : evenO 4 = true ∧ evenO 3 = false := ⟨rfl, rfl⟩",
            visual: {
              template: "inductive-tree",
              rootLabel: "even n",
              rootType: "Recursive Pattern Match",
              probe: { label: "Shrink k+1 → k", targetBranchIndex: 1 },
              branches: [
                { ctor: "| 0", payload: "base case", result: "true", role: "type" },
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
          "Missing a pattern branch in Lean is a hard compile error (never a warning!), structural recursion is verified automatically, and Peano `Nat` compiles to GMP bigints!",
        analogy: {
          world: "Total ADTs With Peano-Spec & GMP-Runtime",
          setting:
            "You write clean Peano `0` / `k' + 1` recursive definitions like textbook ML/Haskell, while Lean enforces totality AND compiles `Nat` straight to arbitrary-precision GMP math.",
          icon: "dolls",
          bridge: [
            { realLife: "Recursive sum ADT", inLean: "inductive Nat", familiar: "Haskell data / OCaml type" },
            { realLife: "Hard totality check", inLean: "Total match", familiar: "-Werror=incomplete-patterns" },
            { realLife: "Spec vs fast runtime", inLean: "Nat → GMP", familiar: "Peano vs Integer" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Structural Recursion Tree",
            caption:
              "Lean supports `k' + 1` patterns natively (sugar for `Nat.succ k'`) and dot-prefix shorthands (`.zero`, `.succ`) — click each branch of `plus` below!",
            durationMs: 2900,
            highlightCode:
              "def plus (n : Nat) : Nat → Nat\n  | 0 => n | k' + 1 => (plus n k') + 1",
            leanCheck:
              "def plusF (n : Nat) : Nat → Nat | 0 => n | k' + 1 => (plusF n k') + 1\nexample : plusF 3 2 = 5 := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "plus 3 k",
              rootType: "Total Structural Recursion",
              probe: { label: "k' < k+1", targetBranchIndex: 1 },
              branches: [
                { ctor: "| 0", payload: "base", result: "3", role: "type" },
                { ctor: "| k' + 1", payload: "smaller k'", result: "(plus 3 k') + 1", active: true, role: "value" }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Peano Spec vs GMP Speed",
            caption:
              "Flip the toggle below! Logically `Nat` is a 2-constructor inductive (`zero` / `succ`), yet at runtime Lean represents it as an unboxed word or GMP bigint!",
            durationMs: 2900,
            highlightCode: "example : Nat.succ 99 = 100 := rfl",
            leanCheck: "example : Nat.succ 99 = 100 := rfl",
            funTip:
              "Toggle between Logical Spec and GMP Runtime — clean induction proofs WITHOUT unary slowdown!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Nat: Peano Logic Meets GMP Runtime",
              toggleA: "Peano Spec",
              toggleB: "GMP BigInt",
              items: [
                {
                  id: "n0",
                  label: "0 = Nat.zero",
                  detail: "Pattern-matches cleanly as the inductive base case.",
                  badge: "base",
                  active: true
                },
                {
                  id: "ns",
                  label: "k + 1 = succ k",
                  detail: "Supports structural recursion & mathematical induction.",
                  badge: "step"
                },
                {
                  id: "ng",
                  label: "succ 99 = 100",
                  detail: "Compiled to O(1) machine-word / GMP arithmetic at runtime!",
                  badge: "fast"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Hard Exhaustiveness Error",
            caption:
              "Incomplete matches aren't optional lint warnings — Lean rejects non-exhaustive functions immediately so partial crashes never leak into pure FP code.",
            durationMs: 2700,
            highlightCode:
              "def depth : List Nat → Nat | [] => 0 | _ :: xs => 1 + depth xs",
            leanCheck:
              "def depthF : List Nat → Nat | [] => 0 | _ :: xs => 1 + depthF xs\nexample : depthF [10, 20, 30] = 3 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Totality & Termination Gate",
              gateRule: "Every `List` match must cover `[]` and `x :: xs` and shrink structurally",
              scannerLabel: "Totality Gate",
              visitors: [
                {
                  id: "tot",
                  name: "[] + x :: xs",
                  badge: "Total & Shrink",
                  pass: true,
                  verdict: "Total Fn!",
                  reason: "Covers both constructors and recurses strictly on smaller tail `xs`!"
                },
                {
                  id: "part",
                  name: "only x :: xs",
                  badge: "Partial Match",
                  pass: false,
                  verdict: "Missing []",
                  reason: "Hard compile error — Lean rejects partial pattern matches!"
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Total Elimination & Exhaustiveness Checking",
        takeaway:
          "Because every `match` compiles to `.casesOn` / `.rec` with total exhaustiveness and automatic equation lemmas, pattern-matching definitions reduce cleanly in proofs!",
        analogy: {
          world: "Eliminator Scale & Case-Split Quest",
          setting:
            "Every `inductive` generates a sound eliminator (`rec` / `casesOn`), equation lemmas for constructor reduction, and clean `cases` splits in tactic proofs.",
          icon: "quest",
          bridge: [
            { realLife: "Constructor reduction", inLean: "isZero (n + 1) = false", familiar: "Coq ι-reduction" },
            { realLife: "Exhaustive case split", inLean: "cases b <;> rfl", familiar: "destruct b; reflexivity" },
            { realLife: "Generated eliminator", inLean: "Nat.rec / casesOn", familiar: "Inductive recursor" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Constructor Reduction",
            caption:
              "Pattern-matching definitions automatically emit equation lemmas and reduce definitionally (`rfl`) on constructors — click both cases on the scale!",
            durationMs: 2800,
            highlightCode:
              "def isZeroP : Nat → Bool | 0 => true | _ + 1 => false\nexample (n : Nat) : isZeroP (n + 1) = false := rfl",
            leanCheck:
              "def isZeroP : Nat → Bool | 0 => true | _ + 1 => false\nexample (n : Nat) : isZeroP (n + 1) = false := rfl",
            funTip:
              "Click both buttons below — notice `isZeroP (n + 1) = false` closes by `rfl` even for symbolic `n`!",
            visual: {
              template: "balance-scale",
              title: "Definitional ι-Reduction",
              leftPan: { label: "Applied Fn", expr: "isZeroP (n + 1)", badge: "Constructor" },
              rightPan: { label: "Branch RHS", expr: "false", badge: "Reduced" },
              initialTilt: "balanced",
              stamp: "≡ rfl",
              steps: [
                {
                  id: "ir1",
                  buttonLabel: "n = 0",
                  leftExpr: "isZeroP 0",
                  rightExpr: "true",
                  tilt: "balanced",
                  rule: "Eq Lemma 1",
                  note: "Matches `| 0 => true` definitionally!"
                },
                {
                  id: "ir2",
                  buttonLabel: "n + 1",
                  leftExpr: "isZeroP (n + 1)",
                  rightExpr: "false",
                  tilt: "balanced",
                  rule: "Eq Lemma 2",
                  note: "Matches `| _ + 1 => false` even for arbitrary `n : Nat`!"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Exhaustive Case Split",
            caption:
              "In tactic mode, `cases b` uses the exact same inductive eliminator to split every constructor branch cleanly.",
            durationMs: 2700,
            highlightCode:
              "example (b : Bool) : (if b then true else true) = true := by cases b <;> rfl",
            leanCheck:
              "example (b : Bool) : (if b then true else true) = true := by cases b <;> rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "cases b",
              rootType: "Exhaustive Eliminator Split",
              probe: { label: "Split Bool", targetBranchIndex: 0 },
              branches: [
                { ctor: "false", payload: "true = true", result: "rfl ✓", active: true, role: "proof" },
                { ctor: "true", payload: "true = true", result: "rfl ✓", active: true, role: "proof" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Tactic Case Quest",
            caption:
              "Step through the proof quest for `(!(!b)) = b` below — watch `cases b` instantiate `b` to `false` then `true` so `rfl` finishes both subgoals!",
            durationMs: 2800,
            highlightCode: "example (b : Bool) : (!(!b)) = b := by cases b <;> rfl",
            leanCheck: "example (b : Bool) : (!(!b)) = b := by cases b <;> rfl",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "Case Analysis Proof Quest",
              scenes: [
                {
                  id: "q1",
                  triggerLabel: "Start Goal",
                  contextItems: [{ name: "b", value: "Bool", visible: true, highlight: true }],
                  goalOrResult: "(!(!b)) = b",
                  note: "Symbolic `b` is stuck — `rfl` cannot reduce `!b` yet!"
                },
                {
                  id: "q2",
                  triggerLabel: "case false",
                  contextItems: [{ name: "b", value: "false", visible: true, highlight: true }],
                  goalOrResult: "(!(!false)) = false",
                  note: "Reduces to `false = false` → solved by `rfl`!"
                },
                {
                  id: "q3",
                  triggerLabel: "case true",
                  contextItems: [{ name: "b", value: "true", visible: true, highlight: true }],
                  goalOrResult: "(!(!true)) = true",
                  note: "Reduces to `true = true` → solved by `rfl`! All cases complete!"
                }
              ],
              initialScene: 0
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
        title: "One Cookie-Cutter Mold, Any Ingredient (`PPoint α`)!",
        takeaway:
          "Instead of writing `NatPoint`, `FloatPoint`, and `StringPoint` separately, write ONE `PPoint α` blueprint mold — plug in ANY ingredient type `α` and Lean stamps out the exact box for you!",
        analogy: {
          world: "The Cookie-Cutter Blueprint Dispenser",
          setting:
            "Drop a type coin (`Nat`, `Float`, or `String`) into one reusable `PPoint α` cookie-cutter machine — out pops a tailored coordinate box for that exact ingredient!",
          icon: "vending",
          bridge: [
            { realLife: "Blank ingredient slot", inLean: "(α : Type)" },
            { realLife: "Reusable cookie mold", inLean: "PPoint α" },
            { realLife: "Auto-guessed ingredient", inLean: "{α : Type}" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Plug a Type Into the Mold",
            caption:
              "Click `Nat`, `Float`, or `Str` below! `PPoint α` takes a **type** as its input coin and stamps out `PPoint Nat`, `PPoint Float`, or `PPoint String` from ONE blueprint!",
            durationMs: 3100,
            highlightCode:
              "structure PPoint (α : Type) where\n  x : α\n  y : α\ndef natOrigin : PPoint Nat := { x := 0, y := 0 }",
            leanCheck:
              "structure PPointB (α : Type) where\n  x : α\n  y : α\ndef natOriginB : PPointB Nat := { x := 0, y := 0 }\ndef strOriginB : PPointB String := { x := \"A\", y := \"B\" }",
            funTip:
              "Tap the 3 type coins below — ONE `PPoint α` definition replaces dozens of copy-pasted boxes!",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "Polymorphic Cookie-Cutter Dispenser",
              machineLabel: "PPoint α Mold",
              slots: [
                {
                  id: "mn",
                  coinLabel: "Nat",
                  coinType: "Type",
                  outputLabel: "{0, 0}",
                  outputType: "PPoint Nat",
                  chuteShape: "box",
                  note: "Stamps out a whole-number point: `{ x := 0, y := 0 } : PPoint Nat`!"
                },
                {
                  id: "mf",
                  coinLabel: "Float",
                  coinType: "Type",
                  outputLabel: "{1.5, 2.0}",
                  outputType: "PPoint Flt",
                  chuteShape: "capsule",
                  note: "Stamps out a decimal point: `{ x := 1.5, y := 2.0 } : PPoint Float`!"
                },
                {
                  id: "ms",
                  coinLabel: "Str",
                  coinType: "Type",
                  outputLabel: "{\"A\",\"B\"}",
                  outputType: "PPoint Str",
                  chuteShape: "ticket",
                  note: "Even stamps out text points: `{ x := \"A\", y := \"B\" } : PPoint String`!"
                }
              ],
              activeSlot: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. One Function, Any List",
            caption:
              "Functions take type arguments too! Write `first?` ONCE and feed it numbers OR words — click the chips below to try!",
            durationMs: 2900,
            highlightCode:
              "def first? {α : Type} : List α → Option α\n  | [] => none | x :: _ => some x",
            leanCheck:
              "def firstB? {α : Type} : List α → Option α | [] => none | x :: _ => some x\nexample : firstB? [1, 2] = some 1 ∧ firstB? [\"hi\"] = some \"hi\" := ⟨rfl, rfl⟩",
            visual: {
              template: "function-pipe",
              machineName: "first?",
              machineSignature: "{α : Type} → List α → Option α",
              input: { label: "[1, 2]", type: "List Nat", stage: "consumed" },
              stages: [
                { label: "peek head", sublabel: "auto-guesses α!", active: true, role: "value" }
              ],
              output: { label: "some 1", type: "Option Nat", visible: true, role: "value" },
              interactiveInputs: [
                { label: "[1, 2]", result: "some 1", note: "Lean guesses `α = Nat` automatically!" },
                { label: "[\"hi\"]", result: "some \"hi\"", note: "Lean guesses `α = String` automatically!" },
                { label: "([] : List Nat)", result: "none", note: "Empty list safely gives `none`!" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Curly Braces Guess α",
            caption:
              "Putting `{α : Type}` in curly braces tells Lean: “figure out `α` from the input so I don't have to repeat it!” Spin the dial to watch `{α}` fill itself in!",
            durationMs: 2800,
            highlightCode:
              "def pairSame {α : Type} (x : α) : α × α := (x, x)",
            leanCheck:
              "def pairSameB {α : Type} (x : α) : α × α := (x, x)\nexample : pairSameB 7 = (7, 7) ∧ pairSameB \"ok\" = (\"ok\", \"ok\") := ⟨rfl, rfl⟩",
            visual: {
              template: "dependent-dial",
              title: "Auto-Inferred Type Argument {α}",
              signature: "pairSame {α : Type} (x : α) : α × α",
              inputParam: "α : Type",
              cases: [
                {
                  id: "d1",
                  inputValue: "Nat",
                  inputBadge: "from 7",
                  resultingType: "Nat × Nat",
                  sampleOutput: "(7, 7)",
                  note: "You just write `pairSame 7` — Lean fills in `α = Nat` silently!",
                  role: "value",
                  selected: true
                },
                {
                  id: "d2",
                  inputValue: "String",
                  inputBadge: "from \"ok\"",
                  resultingType: "String × String",
                  sampleOutput: "(\"ok\", \"ok\")",
                  note: "You write `pairSame \"ok\"` — Lean fills in `α = String` silently!",
                  role: "type"
                },
                {
                  id: "d3",
                  inputValue: "Bool",
                  inputBadge: "from true",
                  resultingType: "Bool × Bool",
                  sampleOutput: "(true, true)",
                  note: "Same 1-line function works on `Bool` and any custom type you invent!",
                  role: "proof"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Generics (`<T>`) With Automatic Type Inference",
        takeaway:
          "In OOP “polymorphism” often means subclass overriding; in Lean it means parametric generics `(α : Type)` — like `<T>` in TypeScript/Rust, with `{α}` inferred cleanly!",
        analogy: {
          world: "Reified Generic Blueprint Dial (No Subclass Trees)",
          setting:
            "Instead of subclass inheritance hierarchies, Lean parameterizes structs and functions directly over a type variable `α` — just like `<T>` generics without Java's type erasure quirks.",
          icon: "vending",
          bridge: [
            { realLife: "Generic type parameter", inLean: "(α : Type)", familiar: "Java / TS <T>" },
            { realLife: "Inferred type param", inLean: "{α : Type}", familiar: "Inferred generic arg" },
            { realLife: "Standard generic combos", inLean: "α × β / α ⊕ β", familiar: "Tuple / Either<A, B>" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Dial Any Type Parameter",
            caption:
              "Turn the dial on `PPoint (α : Type)` below — substituting `α` instantiates `replaceX` for `Nat`, `String`, or any user-defined structure!",
            durationMs: 2900,
            highlightCode:
              "def replaceX {α : Type} (p : PPoint α) (newX : α) : PPoint α :=\n  { p with x := newX }",
            leanCheck:
              "structure PPO (α : Type) where\n  x : α\n  y : α\ndef replaceXO {α : Type} (p : PPO α) (newX : α) : PPO α := { p with x := newX }\nexample : (replaceXO (PPO.mk 1 2) 9).x = 9 := rfl",
            funTip:
              "Spin the dial — notice Lean needs zero subclass inheritance to reuse `replaceX` across every type!",
            visual: {
              template: "dependent-dial",
              title: "Parametric Generics Dial",
              signature: "PPoint (α : Type) : Type",
              inputParam: "α (like <T>)",
              cases: [
                {
                  id: "on",
                  inputValue: "Nat",
                  inputBadge: "<Nat>",
                  resultingType: "PPoint Nat",
                  sampleOutput: "⟨9, 2⟩",
                  note: "`replaceX (PPoint.mk 1 2) 9` infers `α = Nat` automatically!",
                  role: "value",
                  selected: true
                },
                {
                  id: "os",
                  inputValue: "String",
                  inputBadge: "<String>",
                  resultingType: "PPoint String",
                  sampleOutput: "⟨\"hi\", \"!\"⟩",
                  note: "Works identically on strings with zero code duplication!",
                  role: "type"
                },
                {
                  id: "ob",
                  inputValue: "Bool",
                  inputBadge: "<Bool>",
                  resultingType: "PPoint Bool",
                  sampleOutput: "⟨true, false⟩",
                  note: "Even primitive types work without Java boxing wrappers (`Integer`)!",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Generics Bridge",
            caption:
              "Compare TypeScript's `<T>` generics with Lean's curly-brace `{α : Type}` — callers omit `<T>` while keeping 100% static checking.",
            durationMs: 2800,
            highlightCode:
              "def swap {α β : Type} (p : α × β) : β × α := (p.2, p.1)",
            leanCheck:
              "def swapO {α β : Type} (p : α × β) : β × α := (p.2, p.1)\nexample : swapO (1, \"a\") = (\"a\", 1) := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java Generics",
              toLang: "Lean 4 Polymorphism",
              fromCode: "function replaceX<T>(p: PPoint<T>, newX: T): PPoint<T>",
              toCode: "def replaceX {α : Type} (p : PPoint α) (newX : α) : PPoint α",
              mappings: [
                { fromTerm: "<T>", toTerm: "{α : Type}", note: "Inferred automatically at call sites!", active: true },
                { fromTerm: "List<T> / T?", toTerm: "List α / Option α", note: "Built-in polymorphic types", active: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Built-In Generic Shapes",
            caption:
              "Pairs (`α × β`), tagged sums (`α ⊕ β`), and optionals (`Option α`) are all ordinary polymorphic datatypes built with this exact mechanism!",
            durationMs: 2700,
            highlightCode: "example : (Sum.inl 5 : Nat ⊕ String) = Sum.inl 5 := rfl",
            leanCheck: "example : (Sum.inl 5 : Nat ⊕ String) = Sum.inl 5 := rfl",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "Standard Polymorphic Combinators",
              machineLabel: "Prelude Generics",
              slots: [
                {
                  id: "pr",
                  coinLabel: "×",
                  coinType: "Prod",
                  outputLabel: "(5, \"a\")",
                  outputType: "Nat × Str",
                  chuteShape: "box",
                  note: "Holds BOTH `α` and `β` together!"
                },
                {
                  id: "sm",
                  coinLabel: "⊕",
                  coinType: "Sum",
                  outputLabel: "inl 5",
                  outputType: "Nat ⊕ Str",
                  chuteShape: "capsule",
                  note: "Holds EITHER `α` (`inl`) OR `β` (`inr`)!"
                },
                {
                  id: "op",
                  coinLabel: "?",
                  coinType: "Option",
                  outputLabel: "some 5",
                  outputType: "Option Nat",
                  chuteShape: "ticket",
                  note: "Explicit nullable without `null` bugs!"
                }
              ],
              activeSlot: 1
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Explicit Types as Ordinary First-Class Arguments",
        takeaway:
          "Because types ARE expressions in Lean, parametric polymorphism is ordinary dependent function abstraction `(α : Type) → ...` — with `{α}` marking implicit inference and `@` for explicit supply!",
        analogy: {
          world: "First-Class Type-Level Function Dispenser",
          setting:
            "Forget separate term/type/kind grammars: `List : Type → Type` is literally a function taking a type and returning a type, using the exact same application syntax!",
          icon: "vending",
          bridge: [
            { realLife: "Type-level function", inLean: "List : Type → Type", familiar: "Haskell kind * -> *" },
            { realLife: "Implicit type arg", inLean: "{α : Type}", familiar: "forall a. constraint" },
            { realLife: "Explicit type supply", inLean: "@List.nil String", familiar: "TypeApplications @String" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Type → Type Is a Function",
            caption:
              "Unlike Haskell's separate kind world, `List : Type → Type` is literally an ordinary function! Click any type coin below to apply `List` to it!",
            durationMs: 2900,
            highlightCode:
              "#check (List : Type → Type)\nexample : ([1, 2] : List Nat).length = 2 := rfl",
            leanCheck:
              "#check (List : Type → Type)\nexample : ([1, 2] : List Nat).length = 2 := rfl",
            funTip:
              "Click `Nat`, `Str`, and `Bool` — passing a type to `List` uses the exact same function application as `f x`!",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "Types as Ordinary Arguments",
              machineLabel: "List : Type → Type",
              slots: [
                {
                  id: "ln",
                  coinLabel: "Nat",
                  coinType: "Type",
                  outputLabel: "[1, 2]",
                  outputType: "List Nat",
                  chuteShape: "box",
                  note: "Applying `List` to `Nat` yields the type `List Nat`!"
                },
                {
                  id: "ls",
                  coinLabel: "Str",
                  coinType: "Type",
                  outputLabel: "[\"a\"]",
                  outputType: "List Str",
                  chuteShape: "ticket",
                  note: "Applying `List` to `String` yields `List String`!"
                },
                {
                  id: "lb",
                  coinLabel: "Bool",
                  coinType: "Type",
                  outputLabel: "[true]",
                  outputType: "List Bool",
                  chuteShape: "gem",
                  note: "One uniform λ-calculus handles values, types, and type constructors!"
                }
              ],
              activeSlot: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Implicit vs Explicit Supply",
            caption:
              "When no argument pins down `α` (like an empty list `[]`), annotate `([] : List Nat)` or prefix `@` (`@List.nil String`) — spin the dial to compare!",
            durationMs: 2800,
            highlightCode:
              "example : ([] : List Nat).length = 0 ∧ (@List.nil String).length = 0 := ⟨rfl, rfl⟩",
            leanCheck:
              "example : ([] : List Nat).length = 0 ∧ (@List.nil String).length = 0 := ⟨rfl, rfl⟩",
            visual: {
              template: "dependent-dial",
              title: "Supplying Implicit {α}",
              signature: "List.nil {α : Type} : List α",
              inputParam: "Supply style",
              cases: [
                {
                  id: "s1",
                  inputValue: "Inferred",
                  inputBadge: "[1, 2]",
                  resultingType: "List Nat",
                  sampleOutput: "α = Nat",
                  note: "Element `1` lets Lean infer `{α}` automatically!",
                  role: "value",
                  selected: true
                },
                {
                  id: "s2",
                  inputValue: "Annotate",
                  inputBadge: "([] : ...)",
                  resultingType: "List Nat",
                  sampleOutput: "[] : List Nat",
                  note: "Expected-type annotation pins down `α` on an empty list!",
                  role: "type"
                },
                {
                  id: "s3",
                  inputValue: "@Arg",
                  inputBadge: "@List.nil",
                  resultingType: "List String",
                  sampleOutput: "@List.nil Str",
                  note: "`@` turns implicit `{α}` explicit, like Haskell's `TypeApplications`!",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Uniform Lambda Language",
            caption:
              "Polymorphic functions like `id {α : Type} (x : α) : α` use the exact same arrow notation as monomorphic functions — zero separate `forall` keyword needed!",
            durationMs: 2600,
            highlightCode:
              "def idF {α : Type} (x : α) : α := x\nexample : idF 42 = 42 ∧ idF \"fp\" = \"fp\" := ⟨rfl, rfl⟩",
            leanCheck:
              "def idF {α : Type} (x : α) : α := x\nexample : idF 42 = 42 ∧ idF \"fp\" = \"fp\" := ⟨rfl, rfl⟩",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "f", label: "List : Type → Type", typeBadge: "Type constructor", role: "type", highlight: true },
                { id: "i", label: "idF : {α : Type} → α → α", typeBadge: "Polymorphic fn", role: "value" }
              ],
              callout: "No separate kind language — one uniform dependent λ-calculus!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Universe-Polymorphic Π-Abstraction",
        takeaway:
          "Polymorphic definitions are universe-polymorphic dependent functions `{α : Type u} → ...`, unifying System F and dependent types across every universe level `u`!",
        analogy: {
          world: "Universe-Polymorphic Π-Abstraction Tower",
          setting:
            "Standard containers (`List.{u}`, `Option.{u}`) and theorems (`List.length_append`) work identically on any floor `Type u` of the universe hierarchy.",
          icon: "scale",
          bridge: [
            { realLife: "Any universe floor u", inLean: "{α : Type u}", familiar: "Agda Set ℓ / Coq Universe" },
            { realLife: "Polymorphic lemma", inLean: "List.length_append", familiar: "∀ {α}, length (xs++ys)" },
            { realLife: "Explicit universe inst", inLean: "@Option.map.{u, v}", familiar: "Universe polymorphism" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Any Universe Level u",
            caption:
              "Lean's `List.{u}`, `Option.{u}`, and `Prod.{u, v}` live polymorphically across EVERY universe `Type u` — click any floor of the tower below!",
            durationMs: 2800,
            highlightCode: "#check @Option.map\nexample : Option.map List (some Nat) = some (List Nat) := rfl",
            leanCheck: "#check @Option.map\nexample : Option.map List (some Nat) = some (List Nat) := rfl",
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
            stepBadge: "2. Prove Once for All α",
            caption:
              "Because `List.length_append` abstracts over `{α : Type u}`, ONE proof verifies `(xs ++ ys).length = xs.length + ys.length` for every type at every universe!",
            durationMs: 2900,
            highlightCode:
              "example (α : Type) (xs ys : List α) :\n  (xs ++ ys).length = xs.length + ys.length := List.length_append",
            leanCheck:
              "example (α : Type) (xs ys : List α) : (xs ++ ys).length = xs.length + ys.length := List.length_append",
            funTip:
              "Click both buttons on the scale — one polymorphic proof serves `List Nat`, `List String`, and `List (Type)` alike!",
            visual: {
              template: "balance-scale",
              title: "Polymorphic Theorem Balance",
              leftPan: { label: "Appended Len", expr: "(xs ++ ys).len", badge: "Any α : Type u" },
              rightPan: { label: "Sum of Lens", expr: "xs.len + ys.len", badge: "Nat" },
              initialTilt: "balanced",
              stamp: "∀ α : Type u",
              steps: [
                {
                  id: "pl1",
                  buttonLabel: "For List Nat",
                  leftExpr: "([1]++[2]).len",
                  rightExpr: "1 + 1",
                  tilt: "balanced",
                  rule: "α := Nat",
                  note: "Instantiates `List.length_append` at `α = Nat` automatically!"
                },
                {
                  id: "pl2",
                  buttonLabel: "For Any α",
                  leftExpr: "(xs ++ ys).len",
                  rightExpr: "xs.len + ys.len",
                  tilt: "balanced",
                  rule: "Polymorphic Π",
                  note: "Proved once universally over `{α : Type u}`!"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Instantiating {α} Silently",
            caption:
              "`@Option.map.{u, v}` spans two independent universe levels `u` and `v`, inferring both type parameters and levels silently at call sites!",
            durationMs: 2700,
            highlightCode:
              "example : Option.map (· + 1) (some 4) = some 5 := rfl",
            leanCheck:
              "example : Option.map (· + 1) (some 4) = some 5 := rfl",
            visual: {
              template: "dependent-dial",
              title: "Universe-Polymorphic Option.map",
              signature: "Option.map : (α → β) → Option α → Option β",
              inputParam: "α → β",
              cases: [
                {
                  id: "pm1",
                  inputValue: "Nat→Nat",
                  inputBadge: "u=0, v=0",
                  resultingType: "Option Nat",
                  sampleOutput: "some 5",
                  note: "Maps `(· + 1)` over `some 4` at `Type 0`.",
                  role: "value",
                  selected: true
                },
                {
                  id: "pm2",
                  inputValue: "Type u",
                  inputBadge: "u=1, v=1",
                  resultingType: "Option Type",
                  sampleOutput: "some (List α)",
                  note: "Same `Option.map` lifts seamlessly to `Type 1`!",
                  role: "proof"
                }
              ]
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
      "An `IO α` value is a recipe card describing real-world interaction; inside `do`, `let x ← action` evaluates the card, runs it, and binds its result `x`.",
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
          "Pure Lean code writes recipe cards (`IO String`) without touching the outside world; inside `do`, the arrow `←` hands a recipe card to Lean's kitchen to cook NOW and hand back the real result!",
        analogy: {
          world: "Recipe Cards on Paper vs Cooking in the Kitchen",
          setting:
            "Writing `IO.getStdin` only picks up a recipe card! Putting `let stdin ← IO.getStdin` inside a `do` block hands that card to the chef to execute right now and hand you the result.",
          icon: "kitchen",
          bridge: [
            { realLife: "Printed recipe card", inLean: "IO.getStdin : IO Stream" },
            { realLife: "Chef cooks card NOW", inLean: "let stdin ← IO.getStdin" },
            { realLife: "Pure math on paper", inLean: "let name := raw.toUpper" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Two-Step Kitchen Arrow ←",
            caption:
              "Watch how `let stdin ← IO.getStdin` runs in 3 crisp kitchen stations: (1) look up the recipe card on the right, (2) cook it for real, (3) hand the real handle to `stdin`!",
            durationMs: 3100,
            highlightCode:
              "def greet : IO Unit := do\n  let stdout ← IO.getStdout\n  stdout.putStrLn \"Hello!\"",
            leanCheck:
              "def greetB : IO Unit := do\n  let stdout ← IO.getStdout\n  stdout.putStrLn \"Hello!\"",
            funTip:
              "Click each kitchen station below — first Lean grabs the recipe card (`IO`), THEN `←` cooks it!",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "How let stdin ← IO.getStdin Executes",
              stations: [
                {
                  id: "st1",
                  label: "1. Read Card",
                  item: "IO.getStdin",
                  status: "ok",
                  note: "First, evaluate the right side of `←`: this looks up the built-in `IO` recipe card!"
                },
                {
                  id: "st2",
                  label: "2. Cook ←",
                  item: "Run IO!",
                  status: "ok",
                  note: "Next, execute that `IO` action in the real world to obtain the live input stream!"
                },
                {
                  id: "st3",
                  label: "3. Bind Name",
                  item: "stdin ready",
                  status: "ok",
                  note: "Finally, attach the name `stdin` to that stream for the rest of the `do` block!"
                }
              ],
              interactiveStep: 0,
              hint: "Click through all 3 stations to trace the exact `←` execution order!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Kitchen ← vs Pure Math :=",
            caption:
              "Flip the toggle below! Seeing `←` vs `:=` lets you spot at a single glance which lines talk to the outside world and which lines are pure math!",
            durationMs: 2900,
            highlightCode:
              "let name := \"Lean\".toUpper   -- pure math (:=)\npure s!\"Hi, {name}!\"        -- wrapped result",
            leanCheck:
              "def demoIOB : IO String := do\n  let name := \"Lean\".toUpper\n  pure s!\"Hi, {name}!\"",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Cooking (←) vs Pure Math (:=)",
              toggleA: "let x ← (Cook!)",
              toggleB: "let y := (Math)",
              items: [
                {
                  id: "io1",
                  label: "s ← getStdin",
                  detail: "`←` runs a real-world `IO` recipe and unwraps its result!",
                  badge: "IO",
                  active: true
                },
                {
                  id: "io2",
                  label: "n := s.toUpper",
                  detail: "`:=` runs pure string math — never touches files or screens!",
                  badge: "Pure"
                },
                {
                  id: "io3",
                  label: "putStrLn n",
                  detail: "Final `IO` recipe prints the finished greeting to the terminal!",
                  badge: "IO"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Live IO Kitchen Railway",
            caption:
              "Inside `do`, each `←` station runs in sequence — click “⚡ Test Failure” below to see how an `IO.Error` safely exits the railway!",
            durationMs: 2900,
            highlightCode:
              "def echoName (getName : IO String) : IO String := do\n  let raw ← getName\n  let clean := raw.toUpper\n  pure s!\"Hello, {clean}!\"",
            leanCheck:
              "def echoNameB (getName : IO String) : IO String := do\n  let raw ← getName\n  let clean := raw.toUpper\n  pure s!\"Hello, {clean}!\"",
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
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "`let x ← act` Works Just Like `const x = await act`!",
        takeaway:
          "If you know `async`/`await`, you ALREADY know `do`/`←`: an `IO α` is a lazy `Promise<α>` recipe, and `←` evaluates and awaits it inside `do`!",
        analogy: {
          world: "Lazy Promise Recipes & `await`-Style Execution",
          setting:
            "Unlike JavaScript promises that start firing the instant you construct them, Lean `IO α` values stay inert until `←` runs them inside `do` — giving you full control!",
          icon: "kitchen",
          bridge: [
            { realLife: "Inert action recipe", inLean: "IO String", familiar: "Lazy () => Promise<string>" },
            { realLife: "Evaluate & execute step", inLean: "let s ← act", familiar: "const s = await act()" },
            { realLife: "Queue recipes without running", inLean: "List (IO Unit)", familiar: "Task / Runnable list" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Evaluate Card, Then Await",
            caption:
              "Step through the 3 kitchen stages of `let x ← act` below: Lean evaluates the RHS expression to get an `IO` descriptor, runs it, then binds `x` for the remaining lines!",
            durationMs: 2900,
            highlightCode:
              "def greetOop : IO Unit := do\n  let msg := \"Hello\"\n  IO.println msg",
            leanCheck:
              "def greetOop : IO Unit := do\n  let msg := \"Hello\"\n  IO.println msg",
            funTip:
              "Click through the 3 stages — unlike JS `fetch()`, building an `IO` value does NOT trigger the effect until `←` runs it!",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "Two-Phase let x ← act Execution",
              stations: [
                { id: "os1", label: "Eval RHS", item: "IO action", status: "ok", note: "Computes the `IO α` value (still inert — no OS call yet!)." },
                { id: "os2", label: "Run ←", item: "OS syscall", status: "ok", note: "Executes the primitive `IO` action, just like `await`!" },
                { id: "os3", label: "Bind var", item: "x in scope", status: "ok", note: "Binds the unwrapped `α` value for the rest of the `do` block!" }
              ],
              interactiveStep: 1
            }
          },
          {
            id: "o2",
            stepBadge: "2. async/await Bridge",
            caption:
              "Compare TypeScript `async`/`await` with Lean `do`/`←` — plus you can store `IO` values in a `List (IO Unit)` without firing them prematurely!",
            durationMs: 2800,
            highlightCode:
              "def actions : List (IO Unit) := [IO.println \"A\", IO.println \"B\"]",
            leanCheck:
              "def actionsO : List (IO Unit) := [IO.println \"A\", IO.println \"B\"]",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript async/await",
              toLang: "Lean 4 `do` / `IO`",
              fromCode:
                "async function main(): Promise<void> {\n  const line = await readLine();\n  console.log(line);\n}",
              toCode:
                "def main : IO Unit := do\n  let line ← stdin.getLine\n  IO.println line",
              mappings: [
                { fromTerm: "() => Promise<T>", toTerm: "IO T", note: "Inert description of effectful step", active: true },
                { fromTerm: "await expr()", toTerm: "← expr", note: "Executes step & binds result", active: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Sequential IO Error Track",
            caption:
              "If an `IO` action throws an `IO.Error` (like EOF or missing file), `do` short-circuits onto the error track cleanly — test flipping the switch below!",
            durationMs: 2800,
            highlightCode:
              "def runPair (a b : IO String) : IO String := do\n  let x ← a; let y ← b; pure (x ++ \" \" ++ y)",
            leanCheck:
              "def runPairO (a b : IO String) : IO String := do\n  let x ← a\n  let y ← b\n  pure (x ++ \" \" ++ y)",
            visual: {
              template: "monad-railway",
              monadName: "IO Exception Track",
              happyLabel: "IO Success (ok)",
              bypassLabel: "IO.Error (throw)",
              stations: [
                { label: "let x ← a", op: "await a", status: "pass" },
                { label: "let y ← b", op: "await b", status: "pass" },
                { label: "pure x+y", op: "return", status: "active" }
              ],
              token: { label: "x ++ y", track: "happy", atStation: 2 },
              interactiveDetourAt: 1,
              detourLabel: "IO.Error"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "First-Class `IO` Actions + Nested `←` Lifting",
        takeaway:
          "Just like Haskell's `IO`, Lean separates pure evaluation from effect execution — plus Lean lets you inline `←` directly inside expressions (`IO.println s!\"Hi {(← getName)}\"`)!",
        analogy: {
          world: "First-Class IO Recipes With Auto-Hoisted `←`",
          setting:
            "Actions are ordinary values evaluated first and executed sequentially, with Lean's `do` elaborator hoisting nested `←` sub-expressions automatically.",
          icon: "kitchen",
          bridge: [
            { realLife: "First-class effect value", inLean: "IO α", familiar: "Haskell IO a" },
            { realLife: "Inline auto-hoist bind", inLean: "(← getName)", familiar: "No temp var vs Haskell <-" },
            { realLife: "Under-the-hood world token", inLean: "EIO IO.Error α", familiar: "GHC RealWorld State#" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Inline ← Auto-Hoisting",
            caption:
              "Lean's `do` notation lifts nested `(← getName)` expressions automatically — slide the rewrite lens below to watch Lean hoist it into a clean `let` bind!",
            durationMs: 2900,
            highlightCode:
              "def nestedDemo (getName : IO String) : IO Unit := do\n  IO.println s!\"Hi {(← getName)}\"",
            leanCheck:
              "def nestedDemoF (getName : IO String) : IO Unit := do\n  IO.println s!\"Hi {(← getName)}\"",
            funTip:
              "Step the lens below — zero temporary variable names needed for quick nested `IO` calls!",
            visual: {
              template: "rewrite-lens",
              title: "Nested ← Elaboration",
              goalBadge: "Auto-Hoist",
              steps: [
                {
                  id: "nh1",
                  actionLabel: "1. Nested ←",
                  ruleNote: "Inline `(← getName)` sits right inside string interpolation!",
                  beforeExpr: "IO.println s!\"Hi {",
                  focusExpr: "← getName",
                  afterExpr: "}\"",
                  status: "start",
                  selected: true
                },
                {
                  id: "nh2",
                  actionLabel: "2. Hoist Bind",
                  ruleNote: "Lean hoists `let __x ← getName` before `IO.println` automatically!",
                  beforeExpr: "let __x ← getName; ",
                  focusExpr: "IO.println s!\"Hi {__x}\"",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Two-Phase Action Pipeline",
            caption:
              "Just like GHC's `RealWorld` token, evaluating the RHS yields an `IO` description, and executing `←` threads the linear world state through C code!",
            durationMs: 2800,
            highlightCode: "#check (IO : Type → Type)\nexample : (IO : Type → Type) = (EIO IO.Error : Type → Type) := rfl",
            leanCheck: "#check (IO : Type → Type)\nexample : (IO : Type → Type) = (EIO IO.Error : Type → Type) := rfl",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "Evaluating vs Executing IO Actions",
              stations: [
                { id: "fk1", label: "Build IO", item: "pure eval", status: "ok", note: "Pure CBV evaluation constructs the `IO α` closure." },
                { id: "fk2", label: "Bind ←", item: ">>= run", status: "ok", note: "Threads `IO.RealWorld` linearly to execute the effect." },
                { id: "fk3", label: "Next Step", item: "continue", status: "ok", note: "Passes unwrapped `α` and updated world token onward!" }
              ],
              interactiveStep: 1
            }
          },
          {
            id: "f3",
            stepBadge: "3. Haskell vs Lean do",
            caption:
              "Compare Haskell `<-` against Lean's `let x ←` and inline `(← act)` — identical purity with far less binding boilerplate!",
            durationMs: 2700,
            highlightCode:
              "def seqActions (a b : IO Unit) : IO Unit := do\n  a\n  b",
            leanCheck:
              "def seqActionsF (a b : IO Unit) : IO Unit := do\n  a\n  b",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell `do`",
              toLang: "Lean 4 `do`",
              fromCode: "line <- getLine\nputStrLn line",
              toCode: "IO.println (← stdin.getLine)",
              mappings: [
                { fromTerm: "x <- act", toTerm: "let x ← act (or inline `←`!)", note: "Nested `←` lifts automatically!", active: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "World-Token `EStateM` Semantics of `IO`",
        takeaway:
          "Lean models `IO` inside pure type theory as `EStateM IO.Error IO.RealWorld`, isolating OS side effects behind an opaque linear token so logical soundness stays 100% intact!",
        analogy: {
          world: "Sealed Soundness Wall & World-Token `EStateM`",
          setting:
            "Pure `Prop` proofs live safely behind a soundness gate where `IO.RealWorld` can never be forged, while compiled binaries execute `IO` actions via `EStateM`.",
          icon: "curtain",
          bridge: [
            { realLife: "Opaque world token", inLean: "IO.RealWorld", familiar: "Linear state token" },
            { realLife: "Exception + state monad", inLean: "EStateM IO.Error RealWorld", familiar: "Pure semantics of IO" },
            { realLife: "Sound logic barrier", inLean: "Pure Prop vs IO", familiar: "Logical consistency" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Soundness Wall: Pure vs IO",
            caption:
              "Because `IO.RealWorld` has no public constructor, pure proofs can NEVER forge an OS token or smuggle side effects into `Prop` — test the gate below!",
            durationMs: 2900,
            highlightCode: "#check @IO.println\nexample : (do let _ ← IO.println \"hi\"; pure 42 : IO Nat) = (IO.println \"hi\" >>= fun _ => pure 42) := rfl",
            leanCheck: "#check @IO.println\nexample : (do let _ ← IO.println \"hi\"; pure 42 : IO Nat) = (IO.println \"hi\" >>= fun _ => pure 42) := rfl",
            funTip:
              "Click the 3 visitors below — `IO` stays strictly typed so Lean remains both a fast systems language AND a sound theorem prover!",
            visual: {
              template: "bouncer-gate",
              title: "Pure Logic vs IO Boundary",
              gateRule: "Pure kernel proofs cannot forge or unpack `IO.RealWorld`",
              scannerLabel: "Pure Kernel Gate",
              visitors: [
                {
                  id: "pp",
                  name: "pure 42 : Nat",
                  badge: "Pure Value",
                  pass: true,
                  verdict: "Sound Pure",
                  reason: "Ordinary pure term — freely reasoned about in kernel theorems!"
                },
                {
                  id: "pio",
                  name: "IO.println",
                  badge: "Wrapped IO",
                  pass: true,
                  verdict: "Typed Effect",
                  reason: "Safely encapsulated in `IO Unit` — cannot execute inside pure code!"
                },
                {
                  id: "pforge",
                  name: "RealWorld.mk",
                  badge: "Forged Token",
                  pass: false,
                  verdict: "Blocked Opaque",
                  reason: "No constructor exists — impossible to run `IO` inside a pure proof!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Threading the World Token",
            caption:
              "`do` desugars `let x ← m` straight into `Bind.bind`, threading the opaque world token cleanly from station to station (or branching on `IO.Error`)!",
            durationMs: 2800,
            highlightCode: "def pureVal : IO Nat := pure 42",
            leanCheck: "def pureValP : IO Nat := pure 42",
            visual: {
              template: "monad-railway",
              monadName: "EStateM IO.Error RealWorld",
              happyLabel: "ok a world'",
              bypassLabel: "error e world'",
              stations: [
                { label: "pure 42", op: "ok 42 w0", status: "pass" },
                { label: "bind step", op: "thread w1", status: "pass" },
                { label: "result", op: "ok a w2", status: "active" }
              ],
              token: { label: "42, w2", track: "happy", atStation: 2 },
              interactiveDetourAt: 1,
              detourLabel: "error e w1"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Pure Core vs Compiled IO",
            caption:
              "Toggle between the pure logic side and the compiled `EStateM` side below — same language, zero soundness leaks!",
            durationMs: 2600,
            highlightCode:
              "def bindVal : IO Nat := (pure 40 : IO Nat) >>= fun n => pure (n + 2)",
            leanCheck:
              "def bindValP : IO Nat := (pure 40 : IO Nat) >>= fun n => pure (n + 2)",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Pure Kernel vs EStateM Runtime",
              toggleA: "Pure Prop/Type",
              toggleB: "EStateM World",
              items: [
                { id: "w1", label: "Sound theorems", detail: "Pure code has zero side effects — `Prop` stays consistent.", badge: "Logic", active: true },
                { id: "w2", label: "Opaque token", detail: "`IO.RealWorld` is erased to zero bytes in compiled C.", badge: "0-cost" },
                { id: "w3", label: "Compiled C IO", detail: "`main : IO Unit` executes native OS calls directly!", badge: "Native" }
              ]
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
          "Whenever you write `woodlandCritters[2]`, Lean secretly checks a proof ticket showing `2 < 3` BEFORE your program runs — so out-of-bounds crashes literally cannot happen!",
        analogy: {
          world: "The Forest Club's Ticket Scanner & Bounds Padlock",
          setting:
            "Our 3 woodland critters live in booths `0` (hedgehog), `1` (deer), and `2` (snail). Before handing you booth `i`, Lean's bouncer checks your secret math ticket `i < 3`!",
          icon: "lock",
          bridge: [
            { realLife: "Booth number check", inLean: "2 < critters.length" },
            { realLife: "Safe lookup with ticket", inLean: "critters[2]" },
            { realLife: "Safe maybe-empty desk", inLean: "critters[3]? = none" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Test Indices at the Gate",
            caption:
              "`woodlandCritters` has 3 animals (`0`, `1`, `2`). Click each index below: `0` and `2` glide right in, while `3` gets bounced at **compile time** before your app ever ships!",
            durationMs: 3100,
            highlightCode:
              "def critters := [\"hedgehog\", \"deer\", \"snail\"]\n#eval critters[0]   -- \"hedgehog\"\n#eval critters[2]   -- \"snail\"",
            leanCheck:
              "def crittersB1 := [\"hedgehog\", \"deer\", \"snail\"]\nexample : crittersB1[0] = \"hedgehog\" ∧ crittersB1[2] = \"snail\" := ⟨rfl, rfl⟩",
            funTip:
              "Try clicking `critters[3]` below! Lean catches out-of-bounds bugs while you write code, never on a user's screen.",
            visual: {
              template: "bouncer-gate",
              title: "Woodland Critters Bounds Gate",
              gateRule: "Index `i` must satisfy `i < 3` (only booths 0, 1, 2 exist!)",
              scannerLabel: "Bounds Scanner",
              visitors: [
                {
                  id: "i0",
                  name: "critters[0]",
                  badge: "0 < 3 ✓",
                  pass: true,
                  verdict: "Hedgehog!",
                  reason: "Ticket `0 < 3` checks out — booth 0 hands you `\"hedgehog\"`!"
                },
                {
                  id: "i2",
                  name: "critters[2]",
                  badge: "2 < 3 ✓",
                  pass: true,
                  verdict: "Snail!",
                  reason: "Ticket `2 < 3` checks out — booth 2 hands you `\"snail\"`!"
                },
                {
                  id: "i3",
                  name: "critters[3]",
                  badge: "3 < 3 FALSE",
                  pass: false,
                  verdict: "Out of Bounds",
                  reason: "There is NO 4th critter! Compile-time error stops the crash immediately!"
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "b2",
            stepBadge: "2. The Secret Proof Key",
            caption:
              "Behind the scenes, writing `critters[2]` automatically mints the proof key `2 < 3` and unlocks `\"snail\"` — click the key below to inspect!",
            durationMs: 2900,
            highlightCode:
              "def critters := [\"hedgehog\", \"deer\", \"snail\"]\nexample : critters[2] = \"snail\" := rfl",
            leanCheck:
              "def crittersB2 := [\"hedgehog\", \"deer\", \"snail\"]\nexample : crittersB2[2] = \"snail\" := rfl",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "Bounds Lock: critters[2]",
              lockExpr: "2 < critters.length (3)",
              keys: [
                { id: "k1", label: "by decide : 2 < 3", fitsLabel: "Auto-proved!", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "SAFE → \"snail\" ✓",
              funCaption: "Lean automatically minted the proof `2 < 3` at compile time!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Safe Fallback Desk: xs[3]?",
            caption:
              "What if the index comes from user input and MIGHT be too big? Switch to `critters[3]?` — it safely returns `none` instead of demanding a proof that doesn't exist!",
            durationMs: 2800,
            highlightCode:
              "critters[3]    -- ✕ Compile error: failed to prove 3 < 3!\ncritters[3]?   -- ✓ none (Option String)",
            leanCheck:
              "def crittersB3 := [\"hedgehog\", \"deer\", \"snail\"]\nexample : crittersB3[3]? = none := rfl",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "Bounds Lock: critters[3]",
              lockExpr: "3 < 3 (IMPOSSIBLE!)",
              keys: [
                { id: "k1", label: "no key exists!", fitsLabel: "Blocked at compile time!", inserted: false, role: "effect" }
              ],
              unlocked: false,
              funCaption: "Use `critters[3]?` when an index might be missing — returns `none` safely!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Goodbye `ArrayIndexOutOfBoundsException` & Panics!",
        takeaway:
          "Java throws at runtime, Rust panics at runtime, C++ triggers UB — Lean demands a compile-time `i < xs.length` proof (auto-discharged), or `xs[i]?` for `Option`!",
        analogy: {
          world: "Compile-Time Bounds Scanner Replacing Runtime Crashes",
          setting:
            "Instead of discovering `IndexOutOfBoundsException` in production logs at 3 AM, Lean's static scanner verifies every `arr[i]` before compilation finishes.",
          icon: "scanner",
          bridge: [
            { realLife: "Verified array access", inLean: "arr[1]", familiar: "Bounds-checked arr[1]" },
            { realLife: "Safe optional access", inLean: "arr[9]? = none", familiar: "Rust .get(9) / Option" },
            { realLife: "Caller-supplied proof", inLean: "(ok : xs.length > 2)", familiar: "Precondition contract" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Zero-Crash Bounds Gate",
            caption:
              "Lean offers three clear choices: `arr[i]` (proven safe at compile time!), `arr[i]?` (returns `Option`), or `arr[i]!` (explicit panic if you opt in). Test indices below!",
            durationMs: 3000,
            highlightCode:
              "def arr := #[10, 20, 30]\nexample : arr[1] = 20 ∧ arr[9]? = none := ⟨rfl, rfl⟩",
            leanCheck:
              "def arrO := #[10, 20, 30]\nexample : arrO[1] = 20 ∧ arrO[9]? = none := ⟨rfl, rfl⟩",
            funTip:
              "Click `arr[3]` below — zero runtime bounds-check overhead AND zero crashes!",
            visual: {
              template: "bouncer-gate",
              title: "Static Array Bounds Gate",
              gateRule: "Requires compile-time proof `i < arr.size` (`arr.size = 3`)",
              scannerLabel: "Static Bounds",
              visitors: [
                {
                  id: "a1",
                  name: "arr[1]",
                  badge: "1 < 3 proved",
                  pass: true,
                  verdict: "Returns 20",
                  reason: "Proved in bounds at compile time — proof erased at runtime!"
                },
                {
                  id: "a2",
                  name: "arr[2]",
                  badge: "2 < 3 proved",
                  pass: true,
                  verdict: "Returns 30",
                  reason: "Last valid slot verified statically with zero runtime panic!"
                },
                {
                  id: "a3",
                  name: "arr[3]",
                  badge: "3 < 3 FALSE",
                  pass: false,
                  verdict: "Compile Error",
                  reason: "No `IndexOutOfBoundsException` at runtime — rejected right in the IDE!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Java / Rust vs Lean",
            caption:
              "Compare runtime bounds exceptions and panics with Lean's erased compile-time proofs and `Option`-returning `arr[i]?`.",
            durationMs: 2800,
            highlightCode:
              "example : #[\"hedgehog\", \"deer\", \"snail\"][2] = \"snail\" := rfl",
            leanCheck:
              "example : #[\"hedgehog\", \"deer\", \"snail\"][2] = \"snail\" := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / Rust",
              toLang: "Lean 4 Indexing",
              fromCode: "arr[3]  // runtime crash / panic!",
              toCode: "arr[2]  // compile-time proof 2 < 3 (erased!)\narr[3]? // safe Option.none",
              mappings: [
                { fromTerm: "Runtime bounds check", toTerm: "Erased `i < arr.size` proof", note: "Zero crash AND zero runtime cost!", active: true },
                { fromTerm: "Rust `arr.get(i)`", toTerm: "`arr[i]?`", note: "Returns `Option` safely!", active: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Caller Supplies the Ticket",
            caption:
              "Your own functions can accept `(ok : xs.length > 2)` — Lean's indexing tactic spots `ok` in scope and unlocks `xs[2]` automatically!",
            durationMs: 2800,
            highlightCode:
              "def third (xs : List α) (ok : xs.length > 2) : α := xs[2]",
            leanCheck:
              "def thirdO (xs : List α) (ok : xs.length > 2) : α := xs[2]\nexample : thirdO [10, 20, 30] (by decide) = 30 := rfl",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "Inside `third xs ok`",
              lockExpr: "2 < xs.length",
              keys: [
                { id: "kok", label: "ok : xs.length > 2", fitsLabel: "Auto-found in context!", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "xs[2] SAFE ✓",
              funCaption: "`get_elem_tactic` finds `ok` in scope and unlocks `xs[2]` automatically!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Total Indexing via `GetElem` + Auto-Param Tactics",
        takeaway:
          "Lean's `xs[i]` desugars to `GetElem.getElem xs i (by get_elem_tactic)`, replacing partial Haskell `!!`/`head` traps with total, erased compile-time proofs!",
        analogy: {
          world: "Total `GetElem` Desugaring Lens & Proof Key",
          setting:
            "Every bracket index `xs[i]` expands to a total `GetElem` call carrying an implicit decidable proof — banishing Haskell's partial `!!` exception forever.",
          icon: "lock",
          bridge: [
            { realLife: "Total bracket sugar", inLean: "xs[2]", familiar: "Replaces partial Haskell !!" },
            { realLife: "Auto-filled proof arg", inLean: "by get_elem_tactic", familiar: "Implicit evidence" },
            { realLife: "Safe Maybe lookup", inLean: "xs[3]?", familiar: "Safe lookup -> Maybe a" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Desugar xs[i] Under Lens",
            caption:
              "Slide the lens below to see what `xs[2]` really elaborates to: a total `GetElem.getElem` call with an auto-synthesized proof of `2 < 3`!",
            durationMs: 2900,
            highlightCode:
              "example : [\"hedgehog\", \"deer\", \"snail\"][2] = \"snail\" := rfl",
            leanCheck:
              "example : [\"hedgehog\", \"deer\", \"snail\"][2] = \"snail\" := rfl",
            funTip:
              "Step through the lens — no partial `head` or `!!` runtime bottoms anywhere!",
            visual: {
              template: "rewrite-lens",
              title: "How xs[2] Desugars to GetElem",
              goalBadge: "Total Indexing",
              steps: [
                {
                  id: "ge1",
                  actionLabel: "1. Surface Sugar",
                  ruleNote: "Clean bracket notation looks just like any language!",
                  beforeExpr: "",
                  focusExpr: "critters[2]",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "ge2",
                  actionLabel: "2. GetElem Call",
                  ruleNote: "Elaborates to `GetElem.getElem` with auto-param `get_elem_tactic`!",
                  beforeExpr: "GetElem.getElem critters 2 ",
                  focusExpr: "(by get_elem_tactic)",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "ge3",
                  actionLabel: "3. Total Value",
                  ruleNote: "Evaluates cleanly to `\"snail\"` with proof erased!",
                  beforeExpr: "",
                  focusExpr: "\"snail\"",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Total Access Gate",
            caption:
              "When the index is out of range, `xs[3]` fails statically while `xs[3]?` remains a clean total function returning `Option`!",
            durationMs: 2800,
            highlightCode: "example : [\"a\", \"b\", \"c\"][3]? = none := rfl",
            leanCheck: "example : [\"a\", \"b\", \"c\"][3]? = none := rfl",
            visual: {
              template: "bouncer-gate",
              title: "GetElem Totality Gate",
              gateRule: "`GetElem` requires a proof of `valid xs i` (or use `xs[i]?`)",
              scannerLabel: "GetElem Proof",
              visitors: [
                {
                  id: "gf1",
                  name: "abc[2]",
                  badge: "2 < 3 ✓",
                  pass: true,
                  verdict: "Total \"c\"",
                  reason: "`get_elem_tactic` proves `2 < 3` automatically!"
                },
                {
                  id: "gf2",
                  name: "abc[3]?",
                  badge: "Option α",
                  pass: true,
                  verdict: "Safe none",
                  reason: "`xs[3]?` never needs a proof and safely returns `none`!"
                },
                {
                  id: "gf3",
                  name: "abc[3]",
                  badge: "3 < 3 FALSE",
                  pass: false,
                  verdict: "No Bottom!",
                  reason: "Refuses to create a partial `!!` exception — compile error!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. Decidable Proof Key",
            caption:
              "Because `<` on `Nat` is `Decidable`, `by decide` (and `omega`) discharge concrete and linear bounds proofs effortlessly!",
            durationMs: 2600,
            highlightCode: "example : 2 < [\"a\", \"b\", \"c\"].length := by decide",
            leanCheck: "example : 2 < [\"a\", \"b\", \"c\"].length := by decide",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "Decidable Inequality",
              lockExpr: "2 < [\"a\", \"b\", \"c\"].length",
              keys: [
                { id: "fd", label: "by decide", fitsLabel: "Decides 2 < 3 = true!", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "PROVED ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Auto-Param Proof Obligations in `GetElem`",
        takeaway:
          "`xs[i]` showcases Lean's `autoParam` pattern (`valid : valid xs i := by get_elem_tactic`) plus explicit witness syntax `xs[i]'h` — all completely erased at runtime!",
        analogy: {
          world: "Erased `autoParam` Witness Vault",
          setting:
            "`GetElem` pairs ergonomic auto-discharged obligations with explicit `xs[i]'h` witness passing whenever you need a custom lemma — with 0-byte `Prop` erasure.",
          icon: "lock",
          bridge: [
            { realLife: "Auto-discharged witness", inLean: "xs[i]", familiar: "autoParam get_elem_tactic" },
            { realLife: "Explicit proof witness", inLean: "xs[2]'h", familiar: "Coq nth_error / Program" },
            { realLife: "Zero-cost Prop witness", inLean: "h : 0 < xs.size", familiar: "Proof irrelevance & erasure" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Explicit Witness xs[i]'h",
            caption:
              "When `get_elem_tactic` needs a custom theorem, supply your proof term directly with `xs[2]'h` — click the witness key below!",
            durationMs: 2900,
            highlightCode:
              "def thirdP (xs : List α) (h : 2 < xs.length) : α := xs[2]'h",
            leanCheck:
              "def thirdP (xs : List α) (h : 2 < xs.length) : α := xs[2]'h\nexample : thirdP [1, 2, 3] (by decide) = 3 := rfl",
            funTip:
              "Tick-syntax `xs[i]'h` lets you hand any custom `Prop` proof straight to `GetElem.getElem`!",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "GetElem Witness Obligation",
              lockExpr: "2 < xs.length",
              keys: [
                { id: "ph", label: "h : 2 < xs.length", fitsLabel: "Passed via xs[2]'h", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "xs[2]'h ✓"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Auto vs Custom Proof",
            caption:
              "Test how `get_elem_tactic` handles concrete bounds, local hypotheses `h`, and unprovable indices at the gate below!",
            durationMs: 2800,
            highlightCode:
              "example (xs : List Nat) (h : 0 < xs.length) : Nat := xs[0]'h",
            leanCheck:
              "example (xs : List Nat) (h : 0 < xs.length) : Nat := xs[0]'h",
            visual: {
              template: "bouncer-gate",
              title: "get_elem_tactic Proof Gate",
              gateRule: "Discharges `i < xs.length` via `omega`/`assumption` or explicit `'h`",
              scannerLabel: "get_elem_tactic",
              visitors: [
                {
                  id: "gp1",
                  name: "auto: 2 < 3",
                  badge: "autoParam",
                  pass: true,
                  verdict: "Auto-Closed",
                  reason: "`get_elem_tactic` closes concrete arithmetic silently!"
                },
                {
                  id: "gp2",
                  name: "xs[0]'h",
                  badge: "Explicit h",
                  pass: true,
                  verdict: "Witness OK",
                  reason: "Explicit `h : 0 < xs.length` satisfies `GetElem` directly!"
                },
                {
                  id: "gp3",
                  name: "xs[3] (len 3)",
                  badge: "Unprovable",
                  pass: false,
                  verdict: "Goal Failed",
                  reason: "Fails to synthesize proof of `3 < 3` — soundness preserved!"
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "p3",
            stepBadge: "3. Zero Runtime Overhead",
            caption:
              "Because `h : 0 < xs.size` lives in `Prop`, Lean erases the proof during compilation — verified `Array` access compiles to a direct unchecked read!",
            durationMs: 2700,
            highlightCode:
              "example (xs : Array Nat) (h : 0 < xs.size) : Nat := xs[0]'h",
            leanCheck:
              "example (xs : Array Nat) (h : 0 < xs.size) : Nat := xs[0]'h",
            visual: {
              template: "balance-scale",
              title: "Erased Proof = Zero Runtime Cost",
              leftPan: { label: "Verified Source", expr: "xs[0]'h", badge: "Carries Prop" },
              rightPan: { label: "Compiled C", expr: "xs.data[0]", badge: "No Check!" },
              initialTilt: "balanced",
              stamp: "Prop Erased!",
              steps: [
                {
                  id: "er1",
                  buttonLabel: "Kernel Check",
                  leftExpr: "h : 0 < xs.size",
                  rightExpr: "Bounds Safe ✓",
                  tilt: "balanced",
                  rule: "Type Check",
                  note: "Kernel verifies `0 < xs.size` statically."
                },
                {
                  id: "er2",
                  buttonLabel: "Erase & Emit",
                  leftExpr: "xs[0]'h",
                  rightExpr: "Direct Read",
                  tilt: "balanced",
                  rule: "Prop Erasure",
                  note: "Proof disappears completely in compiled C — speed AND safety!"
                }
              ]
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
          "When you see `failed to synthesize Add Pos`, Lean is simply saying: “I checked the adapter shelf and didn't find a `+` plug for `Pos` yet!” Snap ONE `instance` onto the shelf, and `+` works everywhere!",
        analogy: {
          world: "The Wall-Outlet Adapter Shelf (`Add` & `OfNat`)",
          setting:
            "Every operator like `+` is a wall socket on Lean's workbench. Built-in numbers already have travel plugs on the shelf — for your custom `Pos` numbers, you simply snap on a new plug!",
          icon: "socket",
          bridge: [
            { realLife: "Wall socket for `+`", inLean: "class Add α" },
            { realLife: "Snap-on plug for Pos", inLean: "instance : Add Pos" },
            { realLife: "Zero blocked at door", inLean: "OfNat Pos (n + 1)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Plug Pos Into the + Socket",
            caption:
              "Click the adapters on the shelf below! `Nat` already has a `+` plug, while our brand-new `Pos` (positive numbers ≥ 1) says `failed to synthesize` until we snap its `instance` onto the shelf!",
            durationMs: 3100,
            highlightCode:
              "inductive Pos where | one | succ : Pos → Pos\ndef Pos.plus : Pos → Pos → Pos\n  | .one, k => .succ k | .succ n, k => .succ (n.plus k)",
            leanCheck:
              "inductive PosB1 where | one | succ : PosB1 → PosB1\ndef PosB1.plus : PosB1 → PosB1 → PosB1 | .one, k => .succ k | .succ n, k => .succ (n.plus k)\nexample : PosB1.one.plus .one = .succ .one := rfl",
            funTip:
              "Tap `Pos (no +)` vs `Pos (wired!)` below — `failed to synthesize` just means a plug isn't on the shelf yet!",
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
                  typeName: "Pos (no +)",
                  behavior: "No adapter on the shelf yet!",
                  sampleResult: "failed to synthesize HAdd Pos Pos Pos",
                  available: false,
                  selected: true
                },
                {
                  id: "posAfter",
                  typeName: "Pos (wired!)",
                  instanceName: "instance : Add Pos",
                  behavior: "Wired straight to `Pos.plus`!",
                  sampleResult: "Pos.one + Pos.one = Pos.succ .one (2!)",
                  available: true
                }
              ],
              promptHint: "Click to compare `Pos` before and after registering `instance : Add Pos`:"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Teach Lean Number Literals",
            caption:
              "Snap `instance : Add Pos` AND `instance : OfNat Pos (n + 1)` onto the shelf — now even `(1 : Pos) + 1 = 2` works smoothly!",
            durationMs: 2900,
            highlightCode:
              "instance : Add Pos where add := Pos.plus\ninstance : OfNat Pos (n + 1) where ofNat := ...",
            leanCheck:
              "inductive PosB2 where | one | succ : PosB2 → PosB2\ndef PosB2.plus : PosB2 → PosB2 → PosB2 | .one, k => .succ k | .succ n, k => .succ (n.plus k)\nlocal instance : Add PosB2 where add := PosB2.plus\nlocal instance : OfNat PosB2 (n + 1) where ofNat := let rec f : Nat → PosB2 | 0 => .one | k + 1 => .succ (f k); f n\nexample : (1 : PosB2) + 1 = 2 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "OfNat Pos n",
              socketSignature: "ofNat : Pos",
              callExample: "(n : Pos)",
              adapters: [
                {
                  id: "lit1",
                  typeName: "n + 1 (≥ 1)",
                  instanceName: "OfNat Pos (n + 1)",
                  behavior: "Every positive numeral matches `n + 1`!",
                  sampleResult: "(2 : Pos) = Pos.succ .one",
                  available: true,
                  selected: true
                },
                {
                  id: "lit0",
                  typeName: "0 (Zero)",
                  behavior: "0 does NOT match `n + 1` — blocked by design!",
                  sampleResult: "failed to synthesize OfNat Pos 0 ✓",
                  available: false
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Zero Bounced at the Door!",
            caption:
              "Test literals `1`, `3`, and `0` at the `OfNat Pos` gate below — because the adapter matches `n + 1`, Lean catches accidental `0 : Pos` BEFORE your program runs!",
            durationMs: 2800,
            highlightCode:
              "example : (3 : Pos) = Pos.succ (.succ .one) := rfl\n-- (0 : Pos)  → failed to synthesize OfNat Pos 0!",
            leanCheck:
              "inductive PosB3 where | one | succ : PosB3 → PosB3\nlocal instance : OfNat PosB3 (n + 1) where ofNat := let rec f : Nat → PosB3 | 0 => .one | k + 1 => .succ (f k); f n\nexample : (3 : PosB3) = PosB3.succ (.succ .one) := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Positive Number Literal Gate",
              gateRule: "Instance `OfNat Pos (n + 1)` accepts ONLY numbers ≥ 1!",
              scannerLabel: "OfNat Pos Gate",
              visitors: [
                {
                  id: "p1",
                  name: "(1 : Pos)",
                  badge: "0 + 1 ✓",
                  pass: true,
                  verdict: "Pos.one!",
                  reason: "Matches `n + 1` with `n = 0` → builds `Pos.one`!"
                },
                {
                  id: "p3",
                  name: "(3 : Pos)",
                  badge: "2 + 1 ✓",
                  pass: true,
                  verdict: "Pos 3 OK",
                  reason: "Matches `n + 1` with `n = 2` → builds `Pos.succ (.succ .one)`!"
                },
                {
                  id: "p0",
                  name: "(0 : Pos)",
                  badge: "Not n + 1!",
                  pass: false,
                  verdict: "No OfNat 0",
                  reason: "Cannot match `0` against `n + 1` — `failed to synthesize` keeps `Pos` strictly positive!"
                }
              ],
              activeVisitor: 2
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Operator Overloading + Compile-Time Literal Validation!",
        takeaway:
          "Lean's `+` (`Add`), `toString` (`ToString`), and number literals (`OfNat α n`) are type classes — letting you reject `(0 : Pos)` at **compile time** instead of throwing in a constructor!",
        analogy: {
          world: "Compile-Time Operator & Literal Plugin Rack",
          setting:
            "Like C++ `operator+` or Python `__add__`, except Lean resolves plugins via type-class synthesis and even lets `OfNat Pos (n + 1)` validate literal values before compiling!",
          icon: "socket",
          bridge: [
            { realLife: "Operator `+` plugin", inLean: "instance : Add Pos", familiar: "Python __add__ / C++ operator+" },
            { realLife: "Compile-time literal guard", inLean: "OfNat Pos (n + 1)", familiar: "Runtime Pos(0) throw" },
            { realLife: "String formatting plugin", inLean: "instance : ToString Pos", familiar: "Java toString()" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Literal Guard Gate",
            caption:
              "Unlike C++ or Python where `Pos(0)` throws at runtime, `OfNat Pos (n + 1)` inspects the literal number at compile time — allowing `1` and `42` while blocking `0`!",
            durationMs: 2900,
            highlightCode:
              "instance : OfNat Pos (n + 1) where ...\n#check (42 : Pos)",
            leanCheck:
              "inductive PosO1 where | one | succ : PosO1 → PosO1\nlocal instance : OfNat PosO1 (n + 1) where ofNat := let rec f : Nat → PosO1 | 0 => .one | k + 1 => .succ (f k); f n\n#check (42 : PosO1)",
            funTip:
              "Click `(0 : Pos)` below — Lean turns a runtime `IllegalArgumentException` into a compile-time error!",
            visual: {
              template: "bouncer-gate",
              title: "Compile-Time Literal Validation",
              gateRule: "`OfNat Pos (n + 1)` requires literal `≥ 1`",
              scannerLabel: "OfNat Checker",
              visitors: [
                {
                  id: "ol42",
                  name: "(42 : Pos)",
                  badge: "41 + 1 ✓",
                  pass: true,
                  verdict: "Synthesized!",
                  reason: "Matches `n + 1` cleanly — compiles straight to `Pos`!"
                },
                {
                  id: "ol0",
                  name: "(0 : Pos)",
                  badge: "0 ≠ n + 1",
                  pass: false,
                  verdict: "Synth Failed",
                  reason: "`failed to synthesize OfNat Pos 0` — zero blocked before runtime!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Plug In + and toString",
            caption:
              "Implementing `ToString Pos` plugs `Pos` straight into `IO.println` and `s!\"count = {p}\"` interpolation — click the plugins on the rack below!",
            durationMs: 2900,
            highlightCode:
              "instance : ToString Pos where toString p := toString p.toNat\nexample : toString (Pos.succ .one) = \"2\" := rfl",
            leanCheck:
              "inductive PosO2 where | one | succ : PosO2 → PosO2\ndef PosO2.toNat : PosO2 → Nat | .one => 1 | .succ k => k.toNat + 1\nlocal instance : ToString PosO2 where toString p := toString p.toNat\nexample : toString (PosO2.succ .one) = \"2\" := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "Pos Plugins",
              socketSignature: "Typeclass instances for custom `Pos`",
              callExample: "toString p",
              adapters: [
                {
                  id: "opAdd",
                  typeName: "Add Pos",
                  instanceName: "Pos.plus",
                  behavior: "Enables `p + q` operator",
                  sampleResult: "Pos.one + Pos.one = 2",
                  available: true
                },
                {
                  id: "opStr",
                  typeName: "ToString Pos",
                  instanceName: "toString p.toNat",
                  behavior: "Enables `IO.println` & `s!\"{p}\"`",
                  sampleResult: "toString (Pos.succ .one) = \"2\"",
                  available: true,
                  selected: true
                },
                {
                  id: "opSub",
                  typeName: "Sub Pos",
                  behavior: "Not implemented (`1 - 1` isn't positive!)",
                  sampleResult: "failed to synthesize HSub Pos Pos Pos",
                  available: false
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Runtime Guard vs OfNat",
            caption:
              "Compare Python's runtime `__add__` / constructor checks against Lean's type-class synthesis — every missing operator names the exact class you need to implement.",
            durationMs: 2700,
            highlightCode:
              "local instance : Add Pos where add := Pos.plus\nexample : Pos.one + Pos.one = Pos.succ .one := rfl",
            leanCheck:
              "inductive PosO3 where | one | succ : PosO3 → PosO3\ndef PosO3.plus : PosO3 → PosO3 → PosO3 | .one, k => .succ k | .succ n, k => .succ (n.plus k)\nlocal instance : Add PosO3 where add := PosO3.plus\nexample : PosO3.one + PosO3.one = PosO3.succ .one := rfl",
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
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Type-Indexed `OfNat` vs Haskell `Num` + Heterogeneous `HAdd`",
        takeaway:
          "Unlike Haskell's monolithic `Num` (where `fromInteger 0` can't statically reject `0`!), Lean indexes `OfNat α (n : Nat)` on the literal itself AND supports heterogeneous `HAdd α β γ`!",
        analogy: {
          world: "Fine-Grained Modular Operator Sockets",
          setting:
            "No forced `negate` or `fromInteger 0` stubs like Haskell `Num`: Lean separates `Add`, `Mul`, `OfNat α n`, and mixed-type `HAdd α β γ` into crisp individual sockets.",
          icon: "socket",
          bridge: [
            { realLife: "Literal-indexed socket", inLean: "OfNat Pos (n + 1)", familiar: "Haskell fromInteger (partial!)" },
            { realLife: "Mixed-type `+` socket", inLean: "HAdd Pos Nat Pos", familiar: "Haskell (+) :: a -> a -> a" },
            { realLife: "Granular math classes", inLean: "Add / Mul / OfNat", familiar: "Monolithic Haskell Num" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Type-Indexed OfNat Gate",
            caption:
              "Indexing `class OfNat (α : Type u) (_ : Nat)` by the literal `n` itself lets `OfNat Pos (n + 1)` statically reject `0` — impossible with Haskell's `fromInteger :: Integer -> a`!",
            durationMs: 2900,
            highlightCode:
              "class OfNat (α : Type u) (_ : Nat) where ofNat : α\n#check (7 : Pos)",
            leanCheck:
              "#check @OfNat.ofNat\ninductive PosF1 where | one | succ : PosF1 → PosF1\nlocal instance : OfNat PosF1 (n + 1) where ofNat := let rec f : Nat → PosF1 | 0 => .one | k + 1 => .succ (f k); f n\n#check (7 : PosF1)",
            funTip:
              "Test `OfNat Pos 7` vs `OfNat Pos 0` — dependent typeclass indexing bans invalid literals at compile time!",
            visual: {
              template: "bouncer-gate",
              title: "Type-Indexed OfNat Synthesis",
              gateRule: "Resolves `OfNat Pos n` only when `n` unifies with `_ + 1`",
              scannerLabel: "OfNat α n",
              visitors: [
                {
                  id: "fn1",
                  name: "OfNat Pos 1",
                  badge: "n = 0 + 1",
                  pass: true,
                  verdict: "Instance Found",
                  reason: "Synthesizes `Pos.one` cleanly!"
                },
                {
                  id: "fn7",
                  name: "OfNat Pos 7",
                  badge: "n = 6 + 1",
                  pass: true,
                  verdict: "Valid 7 : Pos",
                  reason: "Synthesizes `7 : Pos` with zero partial `error` calls!"
                },
                {
                  id: "fn0",
                  name: "OfNat Pos 0",
                  badge: "No match!",
                  pass: false,
                  verdict: "Failed Synth",
                  reason: "No `OfNat Pos 0` instance — total safety unlike Haskell `fromInteger 0`!"
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "f2",
            stepBadge: "2. Heterogeneous HAdd Socket",
            caption:
              "While `Add α` auto-bridges into `HAdd α α α`, you can ALSO plug in mixed-type addition like `HAdd Pos Nat Pos` (`Pos.one + 2 : Pos`)!",
            durationMs: 2900,
            highlightCode:
              "instance : HAdd Pos Nat Pos where hAdd := Pos.addNat\nexample : Pos.one + (2 : Nat) = .succ (.succ .one) := rfl",
            leanCheck:
              "#check @HAdd.hAdd\ninductive PosF2 where | one | succ : PosF2 → PosF2\ndef PosF2.addNat : PosF2 → Nat → PosF2 | p, 0 => p | p, k + 1 => .succ (p.addNat k)\nlocal instance : HAdd PosF2 Nat PosF2 where hAdd := PosF2.addNat\nexample : PosF2.one + (2 : Nat) = .succ (.succ .one) := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "HAdd α β γ",
              socketSignature: "hAdd : α → β → γ",
              callExample: "a + b",
              adapters: [
                {
                  id: "ha1",
                  typeName: "Pos + Pos",
                  instanceName: "Add Pos → HAdd",
                  behavior: "Homogeneous positive sum",
                  sampleResult: "Pos + Pos → Pos",
                  available: true
                },
                {
                  id: "ha2",
                  typeName: "Pos + Nat",
                  instanceName: "HAdd Pos Nat Pos",
                  behavior: "Mixed-type addition always stays positive!",
                  sampleResult: "Pos.one + (2 : Nat) = 3 : Pos",
                  available: true,
                  selected: true
                },
                {
                  id: "ha3",
                  typeName: "Pos + String",
                  behavior: "Nonsense mix — no instance registered!",
                  sampleResult: "failed to synthesize HAdd Pos String _",
                  available: false
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Haskell Num vs Lean",
            caption:
              "Fine-grained classes mean semigroups (`Pos`), matrices, and strings never have to fake unimplemented `abs`, `signum`, or `fromInteger 0` methods.",
            durationMs: 2600,
            highlightCode: "example : (2 : Nat) + (3 : Nat) = 5 := rfl",
            leanCheck: "example : (2 : Nat) + (3 : Nat) = 5 := rfl",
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
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Fine-Grained Operator Classes & Default Instances",
        takeaway:
          "Splitting `Add`, `Mul`, `HAdd`, and `OfNat α n` lets algebraic types like `Pos` stay faithful semigroups while `default_instance` disambiguates unannotated numerals like `2 + 3`!",
        analogy: {
          world: "Algebraic Typeclass Synthesis & Default-Instance Scale",
          setting:
            "Every operator elaborates through typeclass search (`HAdd`, `OfNat`), keeping algebraic hierarchies clean without forcing fake zero elements on positive numbers.",
          icon: "socket",
          bridge: [
            { realLife: "Heterogeneous bridge", inLean: "HAdd α β γ", familiar: "Coq canonical / MathComp" },
            { realLife: "Faithful semigroup", inLean: "Add Pos (no Zero)", familiar: "Algebraic class split" },
            { realLife: "Ambiguity resolver", inLean: "default_instance", familiar: "Default numeral elaboration" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Homogeneous & Mixed HAdd",
            caption:
              "`Add α` automatically feeds into `HAdd α α α` via `instHAdd`, while custom mixed-type instances like `HAdd Pos Nat Pos` plug into the exact same `+` notation!",
            durationMs: 2800,
            highlightCode: "#check @Add.add\n#check @HAdd.hAdd\nexample : HAdd.hAdd (2 : Nat) 3 = 5 := rfl",
            leanCheck: "#check @Add.add\n#check @HAdd.hAdd\nexample : HAdd.hAdd (2 : Nat) 3 = 5 := rfl",
            funTip:
              "Click all 3 adapters below — notice how `failed to synthesize` pinpoints the exact missing class!",
            visual: {
              template: "adapter-socket",
              socketName: "HAdd α β γ",
              socketSignature: "hAdd : α → β → γ",
              callExample: "x + y",
              adapters: [
                {
                  id: "pa",
                  typeName: "Add α → HAdd",
                  instanceName: "instHAdd",
                  behavior: "Default homogeneous bridge",
                  sampleResult: "x + y : α",
                  available: true,
                  selected: true
                },
                {
                  id: "pb",
                  typeName: "HAdd Pos Nat",
                  instanceName: "custom mixed",
                  behavior: "Mixed-type addition returning `Pos`!",
                  sampleResult: "p + 0 : Pos",
                  available: true
                },
                {
                  id: "pc",
                  typeName: "Zero Pos",
                  behavior: "Intentionally absent — `Pos` is a semigroup, not a monoid!",
                  sampleResult: "failed to synthesize Zero Pos",
                  available: false
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Semigroup Without Fake Zero",
            caption:
              "Because `Add Pos` never requires `Zero Pos`, equational lemmas like `Pos.one + p = Pos.succ p` hold directly by `rfl`!",
            durationMs: 2800,
            highlightCode:
              "example (p : Pos) : Pos.one + p = Pos.succ p := rfl",
            leanCheck:
              "inductive PosP2 where | one | succ : PosP2 → PosP2\ndef PosP2.plus : PosP2 → PosP2 → PosP2 | .one, k => .succ k | .succ n, k => .succ (n.plus k)\nlocal instance : Add PosP2 where add := PosP2.plus\nexample (p : PosP2) : PosP2.one + p = PosP2.succ p := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Algebraic Class Synthesis Gate",
              gateRule: "Synthesizes only classes mathematically valid for `Pos`",
              scannerLabel: "Class Synthesis",
              visitors: [
                {
                  id: "sa",
                  name: "Add Pos",
                  badge: "Semigroup ✓",
                  pass: true,
                  verdict: "Instance Found",
                  reason: "`Pos.plus` satisfies `Add Pos` cleanly!"
                },
                {
                  id: "s1",
                  name: "OfNat Pos 1",
                  badge: "0 + 1 ✓",
                  pass: true,
                  verdict: "Pos.one OK",
                  reason: "Positive numerals synthesize cleanly via `OfNat Pos (n + 1)`!"
                },
                {
                  id: "s0",
                  name: "OfNat Pos 0",
                  badge: "No 0 in Pos",
                  pass: false,
                  verdict: "Synthesis Failed",
                  reason: "No fake zero element pollutes the positive numbers!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. Default Instance Resolution",
            caption:
              "When an expression like `2 + 3` has no expected type annotation, Lean's `@[default_instance]` on `OfNat Nat n` picks `Nat` cleanly instead of leaving metavariables unsolved!",
            durationMs: 2700,
            highlightCode: "example : 2 + 3 = 5 := rfl",
            leanCheck: "example : 2 + 3 = 5 := rfl",
            visual: {
              template: "balance-scale",
              title: "Default Numeral Elaboration",
              leftPan: { label: "Unannotated", expr: "2 + 3", badge: "OfNat ?α" },
              rightPan: { label: "Defaulted Nat", expr: "5 : Nat", badge: "default_instance" },
              initialTilt: "balanced",
              stamp: "Default Nat",
              steps: [
                {
                  id: "df1",
                  buttonLabel: "Resolve ?α",
                  leftExpr: "(2 : ?α) + 3",
                  rightExpr: "(2 : Nat) + 3",
                  tilt: "balanced",
                  rule: "default_instance",
                  note: "`OfNat Nat n` fills the unconstrained type metavariable `?α := Nat`!"
                },
                {
                  id: "df2",
                  buttonLabel: "Reduce",
                  leftExpr: "2 + 3",
                  rightExpr: "5",
                  tilt: "balanced",
                  rule: "rfl ✓",
                  note: "Evaluates cleanly to `5 : Nat` without manual annotations!"
                }
              ]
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
      "Every `do` block is pure syntactic sugar: `let x ← e1; rest` translates mechanically into `e1 >>= fun x => do rest` for ANY monad (`Option`, `Except`, `State`, `IO`)!",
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
          "You never have to write deeply nested `>>= fun x => ...` by hand! Write clean top-to-bottom `do` lines and Lean rewires every `let x ← e1` onto the `>>=` railway automatically!",
        analogy: {
          world: "Friendly Kitchen Checklist Translated to Railway Couplers",
          setting:
            "On top, `do` reads like a tidy 3-step recipe checklist. Underneath, Lean mechanically translates each `let x ← step` line into `step >>= fun x => ...`!",
          icon: "kitchen",
          bridge: [
            { realLife: "Tidy top-to-bottom line", inLean: "let a ← xs[0]?" },
            { realLife: "Hidden coupler underneath", inLean: "xs[0]? >>= fun a => ..." },
            { realLife: "Wrap final dish", inLean: "pure (a + c)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Friendly Checklist on Top",
            caption:
              "Inside `do`, you read straight down: grab item `0` (`a`), grab item `2` (`c`), and add them (`pure (a + c)`)! Click each station below to step through `[10, 20, 30]`!",
            durationMs: 3000,
            highlightCode:
              "def firstThird (xs : List Nat) : Option Nat := do\n  let a ← xs[0]?\n  let c ← xs[2]?\n  pure (a + c)",
            leanCheck:
              "def firstThirdB1 (xs : List Nat) : Option Nat := do\n  let a ← xs[0]?\n  let c ← xs[2]?\n  pure (a + c)\nexample : firstThirdB1 [10, 20, 30] = some 40 := rfl",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "Top-to-Bottom do Checklist",
              stations: [
                { id: "d1", label: "let a ←", item: "xs[0]? = 10", status: "ok", note: "Pulls `10` out of `some 10` and names it `a`!" },
                { id: "d2", label: "let c ←", item: "xs[2]? = 30", status: "ok", note: "Pulls `30` out of `some 30` and names it `c`!" },
                { id: "d3", label: "pure a+c", item: "some 40!", status: "ok", note: "Wraps `10 + 30 = 40` back into `some 40`!" }
              ],
              interactiveStep: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Peek Under the Hood",
            caption:
              "Slide the lens below! Lean translates EACH `let x ← E₁; rest` line mechanically into `E₁ >>= fun x => ...` — zero magic, exact same meaning!",
            durationMs: 3000,
            highlightCode:
              "xs[0]? >>= fun a =>\n  xs[2]? >>= fun c =>\n    pure (a + c)",
            leanCheck:
              "def firstThirdDesugB (xs : List Nat) : Option Nat :=\n  xs[0]? >>= fun a => xs[2]? >>= fun c => pure (a + c)\nexample : firstThirdDesugB [10, 20, 30] = some 40 ∧ firstThirdDesugB [10] = none := ⟨rfl, rfl⟩",
            funTip:
              "Click steps 1, 2, 3 on the lens below — every `let x ← E` simply becomes `E >>= fun x =>`!",
            visual: {
              template: "rewrite-lens",
              title: "Mechanical do → >>= Translation",
              goalBadge: "Exact Sugar",
              steps: [
                {
                  id: "ds1",
                  actionLabel: "1. Surface do",
                  ruleNote: "Start with clean `do` lines: `let a ← xs[0]?; let c ← xs[2]?; pure (a + c)`.",
                  beforeExpr: "do ",
                  focusExpr: "let a ← xs[0]?",
                  afterExpr: "; let c ← xs[2]?; pure (a + c)",
                  status: "start",
                  selected: true
                },
                {
                  id: "ds2",
                  actionLabel: "2. Unwrap 1st ←",
                  ruleNote: "Rule 2 turns `let a ← xs[0]?` into `xs[0]? >>= fun a => do ...`!",
                  beforeExpr: "xs[0]? >>= fun a => do ",
                  focusExpr: "let c ← xs[2]?",
                  afterExpr: "; pure (a + c)",
                  status: "rewriting"
                },
                {
                  id: "ds3",
                  actionLabel: "3. Unwrap 2nd ←",
                  ruleNote: "Rule 2 turns `let c ← xs[2]?` into `xs[2]? >>= fun c => pure (a + c)`!",
                  beforeExpr: "xs[0]? >>= fun a => ",
                  focusExpr: "xs[2]? >>= fun c => pure (a + c)",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Short-Circuit on the Railway",
            caption:
              "And because it translates to `>>=`, if `xs[2]?` is `none`, the whole `do` block exits right away! Flip “⚡ Test Failure” below — or shrink all 3 lines to `pure ((← xs[0]?) + (← xs[2]?))`!",
            durationMs: 2900,
            highlightCode:
              "def firstThirdShort (xs : List Nat) : Option Nat := do\n  pure ((← xs[0]?) + (← xs[2]?))",
            leanCheck:
              "def firstThirdShortB (xs : List Nat) : Option Nat := do\n  pure ((← xs[0]?) + (← xs[2]?))\nexample : firstThirdShortB [10, 20, 30] = some 40 ∧ firstThirdShortB [10] = none := ⟨rfl, rfl⟩",
            visual: {
              template: "monad-railway",
              monadName: "do-block (Option)",
              happyLabel: "Keep going (some)",
              bypassLabel: "Early exit (none)",
              stations: [
                { label: "let a ← [0]?", op: "a = 10", status: "pass" },
                { label: "let c ← [2]?", op: "c = 30", status: "pass" },
                { label: "pure a + c", op: "some 40", status: "active" }
              ],
              token: { label: "40", track: "happy", atStation: 2 },
              interactiveDetourAt: 1,
              detourLabel: "none"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "One `do` Syntax Works for `Option`, `Except`, `State`, AND `IO`!",
        takeaway:
          "Instead of separate syntax for `?.`, Rust `?`, `try/catch`, and `async/await`, Lean's `do` desugars `let x ← e` into `e >>= fun x => ...` for EVERY `Monad`!",
        analogy: {
          world: "Unified Syntax Desugaring Lens (Like Rust `?` + JS `await`)",
          setting:
            "Every `let x ← e` line expands mechanically into a callback chain `e >>= fun x => ...`, giving you clean early-return syntax across nullables, errors, state, and async I/O!",
          icon: "lens",
          bridge: [
            { realLife: "Early-return unwrap", inLean: "let a ← xs[0]?", familiar: "Rust xs.get(0)? / await" },
            { realLife: "Callback chain underneath", inLean: "xs[0]? >>= fun a => ...", familiar: ".flatMap(a => ...) / .then(a => ...)" },
            { realLife: "Return wrapped answer", inLean: "return a + b", familiar: "pure (a + b)" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Watch do Desugar Live",
            caption:
              "Slide the lens below to watch `do let a ← xs[0]?; let b ← xs[1]?; return a + b` rewrite into nested `>>=` callbacks automatically!",
            durationMs: 2900,
            highlightCode:
              "def sumTwo (xs : List Nat) : Option Nat := do\n  let a ← xs[0]?\n  let b ← xs[1]?\n  return a + b",
            leanCheck:
              "def sumTwoO (xs : List Nat) : Option Nat := do\n  let a ← xs[0]?\n  let b ← xs[1]?\n  return a + b\nexample : sumTwoO [4, 6] = some 10 ∧ sumTwoO [4] = none := ⟨rfl, rfl⟩",
            funTip:
              "Click steps 1–3 below — `do` eliminates callback pyramids just like `async`/`await`, except for ALL monads!",
            visual: {
              template: "rewrite-lens",
              title: "Callback-Pyramid Eliminator (do)",
              goalBadge: "Zero Nesting",
              steps: [
                {
                  id: "od1",
                  actionLabel: "1. Imperative do",
                  ruleNote: "Looks like clean top-to-bottom Rust `?` / JS `await` code!",
                  beforeExpr: "do ",
                  focusExpr: "let a ← xs[0]?",
                  afterExpr: "; let b ← xs[1]?; return a + b",
                  status: "start",
                  selected: true
                },
                {
                  id: "od2",
                  actionLabel: "2. Desugar a",
                  ruleNote: "Rewrites first arrow bind into `xs[0]? >>= fun a => ...`.",
                  beforeExpr: "xs[0]? >>= fun a => ",
                  focusExpr: "let b ← xs[1]?",
                  afterExpr: "; pure (a + b)",
                  status: "rewriting"
                },
                {
                  id: "od3",
                  actionLabel: "3. Full Chain",
                  ruleNote: "And `return a + b` becomes `pure (a + b)` cleanly!",
                  beforeExpr: "xs[0]? >>= fun a => ",
                  focusExpr: "xs[1]? >>= fun b => pure (a + b)",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Rust ? / JS await Bridge",
            caption:
              "Where Rust limits `?` to `Option`/`Result` and JS limits `await` to `Promise`, Lean's `do` + `return` works for every `Monad` — including your own custom types!",
            durationMs: 2800,
            highlightCode: "example : (do return 5 : Option Nat) = some 5 := rfl",
            leanCheck: "example : (do return 5 : Option Nat) = some 5 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Rust `?` / JS `await`",
              toLang: "Lean 4 `do`",
              fromCode: "let a = xs.get(0)?;\nlet c = xs.get(2)?;\nSome(a + c)",
              toCode: "do\n  let a ← xs[0]?\n  let c ← xs[2]?\n  pure (a + c)",
              mappings: [
                { fromTerm: "`?` operator", toTerm: "`let a ← ...`", note: "Works for Option, Except, State, IO, & your own monads!", active: true },
                { fromTerm: "`return x`", toTerm: "`return x` (`pure x`)", note: "Lifts value and exits `do` cleanly!", active: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Same do, Any Effect",
            caption:
              "Write `addAny` ONCE with `do` and plug in `Option`, `Except`, `StateM`, or `IO` — click the adapters below!",
            durationMs: 2700,
            highlightCode:
              "def addAny [Monad m] (mx my : m Nat) : m Nat := do\n  let x ← mx; let y ← my; pure (x + y)",
            leanCheck:
              "def addAnyO [Monad m] (mx my : m Nat) : m Nat := do\n  let x ← mx\n  let y ← my\n  pure (x + y)\nexample : addAnyO (some 4) (some 6) = some 10 ∧ addAnyO (Except.ok 4 : Except String Nat) (Except.ok 6) = Except.ok 10 := ⟨rfl, rfl⟩",
            visual: {
              template: "adapter-socket",
              socketName: "do let x ←",
              socketSignature: "One syntax for every [Monad m]",
              callExample: "addAny mx my",
              adapters: [
                {
                  id: "doOpt",
                  typeName: "Option",
                  instanceName: "Nullable early-exit",
                  behavior: "Short-circuits on `none`",
                  sampleResult: "addAny (some 4) (some 6) = some 10",
                  available: true,
                  selected: true
                },
                {
                  id: "doExc",
                  typeName: "Except Str",
                  instanceName: "Typed try/catch",
                  behavior: "Propagates first typed error",
                  sampleResult: "addAny (ok 4) (ok 6) = ok 10",
                  available: true
                },
                {
                  id: "doIO",
                  typeName: "IO",
                  instanceName: "Sequential await",
                  behavior: "Sequences OS/async actions",
                  sampleResult: "runs mx, then my, returns sum",
                  available: true
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Mechanical AST Desugaring + Nested `←` Lifting",
        takeaway:
          "Lean's `do` extends Haskell's `do`: `let x ← E₁; rest` desugars mechanically to `E₁ >>= fun x => do rest`, while nested `(← mx)` auto-lifts left to right!",
        analogy: {
          world: "AST Desugaring Microscope (`do` → `>>=`)",
          setting:
            "Zoom into Lean's `do` elaborator: arrow bindings become `Bind.bind`, bare expressions become `>>= fun () =>`, and inline `(← mx)` hoists before the enclosing call.",
          icon: "microscope",
          bridge: [
            { realLife: "Arrow bind AST rule", inLean: "let x ← E₁; rest", familiar: "Haskell x <- e1; rest" },
            { realLife: "Inline hoist sugar", inLean: "pure ((← mx) + (← my))", familiar: "No temp vars vs Haskell" },
            { realLife: "Unit-discard statement", inLean: "e1; e2", familiar: "Haskell e1 >> e2" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Zoom Into AST Expansion",
            caption:
              "Click through the 3 AST zoom scenes below to watch `do` lower inline `←` and `let x ←` straight into `>>=`!",
            durationMs: 2900,
            highlightCode:
              "def addM [Monad m] (mx my : m Nat) : m Nat := do\n  pure ((← mx) + (← my))",
            leanCheck:
              "def addMF [Monad m] (mx my : m Nat) : m Nat := do\n  pure ((← mx) + (← my))\nexample : addMF (some 3) (some 4) = some 7 := rfl",
            funTip:
              "Click all 3 scenes in the AST zoom below — nested `(← mx)` lifts left-to-right deterministically!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "AST Zoom: do Elaboration",
              scenes: [
                {
                  id: "az1",
                  triggerLabel: "1. Inline ←",
                  focusedExpr: "(← mx) + (← my)",
                  contextItems: [
                    { name: "mx", value: "m Nat", visible: true, highlight: true },
                    { name: "my", value: "m Nat", visible: true }
                  ],
                  goalOrResult: "pure ((← mx) + (← my))",
                  note: "Two inline `←` lifts appear inside one `pure` argument!"
                },
                {
                  id: "az2",
                  triggerLabel: "2. Hoist let ←",
                  focusedExpr: "let x ← mx",
                  contextItems: [
                    { name: "x", value: "Nat (bound)", visible: true, highlight: true },
                    { name: "y", value: "Nat (bound)", visible: true, highlight: true }
                  ],
                  goalOrResult: "do let x ← mx; let y ← my; pure (x+y)",
                  note: "Left-to-right lifting turns inline arrows into explicit `let ←` statements!"
                },
                {
                  id: "az3",
                  triggerLabel: "3. Core >>=",
                  focusedExpr: "mx >>= fun x =>",
                  contextItems: [
                    { name: "Bind.bind", value: ">>=", visible: true, highlight: true },
                    { name: "Pure.pure", value: "pure (x+y)", visible: true }
                  ],
                  goalOrResult: "mx >>= fun x => my >>= fun y => pure (x+y)",
                  note: "Rule 2 lowers each `let ←` straight into nested `>>=` lambdas!"
                }
              ],
              initialScene: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Unit-Discard Translation",
            caption:
              "Even a statement without a name (`e1; e2`) follows the same mechanical rule: `e1 >>= fun () => e2` (Haskell's `>>`)!",
            durationMs: 2800,
            highlightCode:
              "example : (do let _ ← some (); pure 7) = some 7 := rfl",
            leanCheck:
              "example : (do let _ ← some (); pure 7) = some 7 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "Sequencing Without Binding (e1; e2)",
              goalBadge: "Same Bind Rule",
              steps: [
                {
                  id: "sq1",
                  actionLabel: "1. Bare Stmt",
                  ruleNote: "A `do` line returning `m Unit` discards its trivial `()` result.",
                  beforeExpr: "do ",
                  focusExpr: "some (); pure 7",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "sq2",
                  actionLabel: "2. Bind ()",
                  ruleNote: "Desugars to `some () >>= fun () => pure 7` → `some 7`!",
                  beforeExpr: "some () >>= ",
                  focusExpr: "fun () => pure 7",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Definitional Equivalence",
            caption:
              "Because `do` is purely a syntax macro, `(do let a ← xs[0]?; pure (a + 1))` and `(xs[0]? >>= fun a => pure (a + 1))` are definitionally equal by `rfl`!",
            durationMs: 2700,
            highlightCode:
              "example (xs : List Nat) :\n  (do let a ← xs[0]?; pure (a + 1)) = (xs[0]? >>= fun a => pure (a + 1)) := rfl",
            leanCheck:
              "example (xs : List Nat) : (do let a ← xs[0]?; pure (a + 1)) = (xs[0]? >>= fun a => pure (a + 1)) := rfl",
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
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Lawful Monad Proofs Over `do` Blocks",
        takeaway:
          "Because `do` desugars transparently into kernel `pure` and `>>=` terms, `rfl` and `LawfulMonad` laws (`pure_bind`, `bind_pure`, `bind_assoc`) reason directly over `do` blocks!",
        analogy: {
          world: "Transparent Kernel Desugaring & Monad-Law Scale",
          setting:
            "The kernel never even sees `do` — it sees plain `Bind.bind` and `Pure.pure`, so equational proofs and refactoring laws apply directly to monadic programs.",
          icon: "scale",
          bridge: [
            { realLife: "Syntax vanishes in kernel", inLean: "(do let y ← mx; f y) = (mx >>= f)", familiar: "Definitional macro expansion" },
            { realLife: "Left-identity law", inLean: "pure_bind", familiar: "do { y ← pure x; ... } = ..." },
            { realLife: "Right-identity law", inLean: "bind_pure", familiar: "do { y ← mx; pure y } = mx" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Left Identity in do",
            caption:
              "Click through the scale below: `(do let y ← some x; pure (y + 1))` elaborates to `some x >>= fun y => pure (y + 1)` and reduces to `some (x + 1)` by pure `rfl`!",
            durationMs: 2900,
            highlightCode:
              "example (x : Nat) :\n  (do let y ← some x; pure (y + 1)) = some (x + 1) := rfl",
            leanCheck:
              "example (x : Nat) : (do let y ← some x; pure (y + 1)) = some (x + 1) := rfl",
            funTip:
              "Click both steps on the scale — kernel `rfl` proves left identity straight through `do` syntax!",
            visual: {
              template: "balance-scale",
              title: "Left Identity Through do",
              leftPan: { label: "do Block", expr: "do y←some x;..", badge: "Surface" },
              rightPan: { label: "Reduced", expr: "some (x + 1)", badge: "Normal Form" },
              initialTilt: "balanced",
              stamp: "≡ rfl",
              steps: [
                {
                  id: "dp1",
                  buttonLabel: "Desugar do",
                  leftExpr: "some x >>= ...",
                  rightExpr: "pure (x + 1)",
                  tilt: "balanced",
                  rule: "do → >>=",
                  note: "Macro expansion turns `let y ← some x` straight into `Option.bind`!"
                },
                {
                  id: "dp2",
                  buttonLabel: "Reduce Option",
                  leftExpr: "some (x + 1)",
                  rightExpr: "some (x + 1)",
                  tilt: "balanced",
                  rule: "rfl ✓",
                  note: "Closes definitionally without even invoking `simp`!"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Desugar Under the Lens",
            caption:
              "For ANY `mx : Option Nat` and `f`, `(do let y ← mx; f y) = (mx >>= f)` holds by `rfl` — the kernel literally receives `mx >>= f`!",
            durationMs: 2800,
            highlightCode:
              "example (mx : Option Nat) (f : Nat → Option Nat) :\n  (do let y ← mx; f y) = (mx >>= f) := rfl",
            leanCheck:
              "example (mx : Option Nat) (f : Nat → Option Nat) : (do let y ← mx; f y) = (mx >>= f) := rfl",
            visual: {
              template: "rewrite-lens",
              title: "Kernel Term Behind do",
              goalBadge: "Definitional rfl",
              steps: [
                {
                  id: "kl1",
                  actionLabel: "1. Surface do",
                  ruleNote: "User writes readable `do` notation in theorem statement.",
                  beforeExpr: "",
                  focusExpr: "do let y ← mx; f y",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "kl2",
                  actionLabel: "2. Kernel Term",
                  ruleNote: "Elaborates identically to `mx >>= f` — proved equal by `rfl`!",
                  beforeExpr: "",
                  focusExpr: "mx >>= fun y => f y",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Right Identity Law",
            caption:
              "`LawfulMonad` laws justify refactoring any `do` block: removing a redundant `let y ← mx; pure y` preserves semantics identically!",
            durationMs: 2700,
            highlightCode:
              "example (mx : Option Nat) : (do let y ← mx; pure y) = mx := by cases mx <;> rfl",
            leanCheck:
              "example (mx : Option Nat) : (do let y ← mx; pure y) = mx := by cases mx <;> rfl",
            visual: {
              template: "balance-scale",
              title: "Right Identity Refactoring Law",
              leftPan: { label: "Redundant do", expr: "do y←mx; pure y", badge: "mx >>= pure" },
              rightPan: { label: "Simplified", expr: "mx", badge: "Option Nat" },
              initialTilt: "balanced",
              stamp: "bind_pure",
              steps: [
                {
                  id: "ri1",
                  buttonLabel: "mx = none",
                  leftExpr: "none >>= pure",
                  rightExpr: "none",
                  tilt: "balanced",
                  rule: "case none",
                  note: "Both sides evaluate to `none`!"
                },
                {
                  id: "ri2",
                  buttonLabel: "mx = some v",
                  leftExpr: "pure v",
                  rightExpr: "some v",
                  tilt: "balanced",
                  rule: "case some",
                  note: "Both sides equal `some v` — proved for all `mx`!"
                }
              ]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 6.2: Applicative Functors — Parallel Independent Lanes (<*>)       */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-applicative-seq",
    conceptTag: "Applicative Functors (`<*>`)",
    summary:
      "`Applicative` sits between `Functor` and `Monad`: `pure` wraps a value, and `seq` (`<*>`) combines independent wrapped functions and arguments — with a lazy `Unit →` gate for clean short-circuiting!",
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
        title: "Twin Kitchen Assembly Belts (`<*>`): Combine Two Boxes!",
        takeaway:
          "Got a **function** inside one box (`some (· + 10)`) AND a **number** inside a separate box (`some 5`)? `<*>` runs them on independent parallel belts and combines the result (`some 15`) — without opening box 2 if box 1 is empty!",
        analogy: {
          world: "Twin Parallel Kitchen Assembly Belts",
          setting:
            "Imagine two independent conveyor belts rolling toward one mixing tray: Belt 1 carries a boxed recipe (`some (· + 10)`), and Belt 2 carries a boxed ingredient (`some 5`). They meet at `<*>`!",
          icon: "kitchen",
          bridge: [
            { realLife: "Wrap item in clean box", inLean: "pure x" },
            { realLife: "Combine two parallel belts", inLean: "boxFn <*> boxArg" },
            { realLife: "Skip Belt 2 if Belt 1 empty", inLean: "Unit → f α" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Two Independent Belts",
            caption:
              "Unlike a single train where Step 2 depends on Step 1's output, `<*>` brings TWO separate boxes together at the Combine Tray! Click each belt below!",
            durationMs: 3100,
            highlightCode: "some (· + 10) <*> some 5   =   some 15",
            leanCheck: "example : (some (· + 10) <*> some 5) = some 15 := rfl",
            funTip:
              "Tap Belt 1 and Belt 2 below — both arrive independently at the Combine Tray to produce `some 15`!",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "Twin Parallel Belts Meeting at <*>",
              stations: [
                {
                  id: "pb1",
                  label: "Recipe",
                  item: "some (+ 10)",
                  status: "ok",
                  note: "Belt 1 brings the boxed function `some (· + 10)`!"
                },
                {
                  id: "pb2",
                  label: "Input",
                  item: "some 5",
                  status: "ok",
                  note: "Belt 2 brings the boxed ingredient `some 5` independently!"
                },
                {
                  id: "pb3",
                  label: "Tray",
                  item: "some 15!",
                  status: "ok",
                  note: "`<*>` opens both boxes together and wraps `5 + 10 = 15` into `some 15`!"
                }
              ],
              interactiveStep: 0,
              hint: "Click any parallel belt to inspect how `<*>` combines boxed functions and inputs!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Lazy Gate Saves Work",
            caption:
              "Notice `seq` puts a tiny lazy curtain (`Unit →`) in front of Box 2! Test the gate below: if Box 1 is `none`, Lean never wastes effort computing Box 2!",
            durationMs: 3000,
            highlightCode:
              "(none : Option (Nat → Nat)) <*> some 5   =   none",
            leanCheck:
              "example : ((none : Option (Nat → Nat)) <*> some 5) = none := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Lazy Unit → Curtain Before Box 2",
              gateRule: "Box 2 runs ONLY when Box 1 actually contains a function!",
              scannerLabel: "Lazy Unit→ Gate",
              visitors: [
                {
                  id: "la",
                  name: "some (+ 10)",
                  badge: "Has Fn ✓",
                  pass: true,
                  verdict: "Run Box 2!",
                  reason: "Box 1 has a real function, so Lean opens Box 2 (`some 5`) → `some 15`!"
                },
                {
                  id: "lb",
                  name: "none",
                  badge: "Empty Box!",
                  pass: false,
                  verdict: "Skip Box 2",
                  reason: "No function to run! The `Unit →` gate returns `none` right away without touching Box 2!"
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "b3",
            stepBadge: "3. Chain Multiple Boxes",
            caption:
              "Pair `<$>` with `<*>` to feed MULTIPLE independent boxed inputs into an everyday 2-argument function like `Nat.add`!",
            durationMs: 2800,
            highlightCode: "Nat.add <$> some 10 <*> some 5   =   some 15",
            leanCheck: "example : (Nat.add <$> some 10 <*> some 5) = some 15 := rfl",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "Feeding Two Boxes Into Nat.add",
              stations: [
                { id: "c1", label: "Op", item: "Nat.add", status: "ok", note: "Starts with plain two-input addition `Nat.add`!" },
                { id: "c2", label: "Box A", item: "some 10", status: "ok", note: "`Nat.add <$> some 10` makes boxed `some (10 + ·)`!" },
                { id: "c3", label: "Box B", item: "some 5", status: "ok", note: "`<*> some 5` completes the dish → `some 15`!" }
              ],
              interactiveStep: 2
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Combining Independent Validations (No Dependent Branching)",
        takeaway:
          "Unlike `Monad` (where Step 2 can branch on Step 1's value), `Applicative` combines **independent** wrapped fields — letting validators run every lane and collect ALL form errors at once!",
        analogy: {
          world: "Parallel Form-Validation Kitchen Lanes",
          setting:
            "Validating a user form's Name, Age, and Email shouldn't hide the Age error just because Name failed — parallel `Applicative` belts inspect every independent field together!",
          icon: "kitchen",
          bridge: [
            { realLife: "Parallel field checks", inLean: "User.mk <$> f1 <*> f2", familiar: "Collect all form errors" },
            { realLife: "Lazy skip guard", inLean: "Unit → f α", familiar: "Short-circuit thunk () => ..." },
            { realLife: "Wrap constructor", inLean: "pure / <$>", familiar: "Map partial constructor" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Independent Field Lanes",
            caption:
              "Click each validation belt below! Because `name` and `age` don't depend on each other, `User.mk <$> checkName n <*> checkAge a` expresses parallel independent validation cleanly!",
            durationMs: 3000,
            highlightCode:
              "structure User where name : String; age : Nat\nUser.mk <$> some \"Ada\" <*> some 36  -- some ⟨\"Ada\", 36⟩",
            leanCheck:
              "structure UserO where\n  name : String\n  age : Nat\nexample : (UserO.mk <$> some \"Ada\" <*> some 36) = some ⟨\"Ada\", 36⟩ := rfl",
            funTip:
              "Click all 3 lanes — `Applicative` lets error-accumulating types like `Validate` report EVERY bad field in one pass!",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "Independent Form-Validation Lanes",
              stations: [
                { id: "v1", label: "Name", item: "\"Ada\"", status: "ok", note: "Lane 1 validates `name` completely independently!" },
                { id: "v2", label: "Age", item: "36", status: "ok", note: "Lane 2 validates `age` without needing Lane 1's value!" },
                { id: "v3", label: "Email", item: "bad@", status: "fail", note: "In `Validate`, ALL failing lanes are collected together at the Combine Tray!" }
              ],
              interactiveStep: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Lazy Thunk Gate (Unit →)",
            caption:
              "For types like `Option` that DO want short-circuiting, Lean passes the 2nd argument as a zero-arg callback `Unit → f α` so `seq` only invokes it when needed!",
            durationMs: 2900,
            highlightCode:
              "Seq.seq : f (α → β) → (Unit → f α) → f β",
            leanCheck:
              "#check @Seq.seq\nexample : ((none : Option (Nat → Nat)) <*> some 36) = none := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Seq.seq Thunk Invocation Gate",
              gateRule: "`Option.seq` calls `arg ()` ONLY if the left side is `some f`",
              scannerLabel: "Seq.seq Gate",
              visitors: [
                {
                  id: "sq1",
                  name: "some User.mk",
                  badge: "Function OK",
                  pass: true,
                  verdict: "Invoke Thunk",
                  reason: "Calls `arg ()` to evaluate the 2nd field and apply `User.mk`!"
                },
                {
                  id: "sq2",
                  name: "none",
                  badge: "Empty Fn",
                  pass: false,
                  verdict: "Short-Circuit",
                  reason: "Skips calling `arg ()` completely — saves wasted work in strict Lean!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Validator Bridge",
            caption:
              "Compare manual JavaScript error-array plumbing against Lean's concise `User.mk <$> checkName n <*> checkAge a`!",
            durationMs: 2700,
            highlightCode:
              "example : (Prod.mk <$> (none : Option String) <*> some 36) = none := rfl",
            leanCheck:
              "example : (Prod.mk <$> (none : Option String) <*> some 36) = none := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Form Validation (OOP)",
              toLang: "Lean 4 Applicative",
              fromCode:
                "const errors = [...checkName(n), ...checkAge(a)];\nif (!errors.length) return new User(n, a);",
              toCode: "User.mk <$> checkName n <*> checkAge a",
              mappings: [
                { fromTerm: "Map constructor over field 1", toTerm: "User.mk <$> field1", note: "Produces wrapped partial constructor!", active: true },
                { fromTerm: "Combine with field 2", toTerm: "<*> field2", note: "Works for Option, Except, AND error-accumulating Validate!", active: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Strict-Friendly `Seq` Thunks & Independent Parallel Effects",
        takeaway:
          "Every `Monad` is an `Applicative` (and every `Applicative` a `Functor`), with Lean wrapping the RHS of `<*>` in a `Unit → f α` thunk so strict CBV still short-circuits cleanly!",
        analogy: {
          world: "Parallel Effect Belts With CBV Thunk Guard",
          setting:
            "Unlike lazy Haskell where `<*>` gets short-circuiting for free, strict Lean desugars `f <*> x` to `Seq.seq f (fun () => x)` — giving you both parallel `Validate` AND short-circuiting `Option`!",
          icon: "kitchen",
          bridge: [
            { realLife: "Independent parallel lanes", inLean: "Nat.mul <$> a <*> b", familiar: "Haskell liftA2 / <*>" },
            { realLife: "Strict CBV thunk sugar", inLean: "Seq.seq f (fun () => x)", familiar: "Lazy arg in Haskell <*>" },
            { realLife: "Non-monadic validator", inLean: "Applicative Validate", familiar: "Data.Validation" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Parallel Independent Lanes",
            caption:
              "In `Nat.mul <$> some 6 <*> some 7`, neither wrapped operand inspects the other's value — click each lane below to see independent applicative structure!",
            durationMs: 2900,
            highlightCode: "Nat.mul <$> some 6 <*> some 7   =   some 42",
            leanCheck: "example : (Nat.mul <$> some 6 <*> some 7) = some 42 := rfl",
            funTip:
              "Click the lanes below — static applicative structure is strictly weaker (and therefore more general!) than `Monad`!",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "Static Independent Applicative Structure",
              stations: [
                { id: "fa1", label: "Pure Op", item: "Nat.mul", status: "ok", note: "Pure 2-arg function lifted via `<$>`!" },
                { id: "fa2", label: "Lane 1", item: "some 6", status: "ok", note: "Independent wrapped operand 1!" },
                { id: "fa3", label: "Lane 2", item: "some 7", status: "ok", note: "Independent wrapped operand 2 → combines to `some 42`!" }
              ],
              interactiveStep: 1
            }
          },
          {
            id: "f2",
            stepBadge: "2. Strict Unit → Thunk",
            caption:
              "Slide the lens below! Lean's `<*>` notation automatically wraps its second argument in `fun () => ...` so `Seq.seq` controls whether `x` is ever evaluated!",
            durationMs: 2800,
            highlightCode:
              "f <*> x   ≡   Seq.seq f (fun () => x)",
            leanCheck:
              "example : Seq.seq (some (· + 1)) (fun () => some 41) = some 42 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "CBV-Friendly <*> Thunk Expansion",
              goalBadge: "Strict Short-Circuit",
              steps: [
                {
                  id: "th1",
                  actionLabel: "1. Surface <*>",
                  ruleNote: "Looks identical to Haskell's `f <*> x`!",
                  beforeExpr: "some (· + 1) ",
                  focusExpr: "<*> some 41",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "th2",
                  actionLabel: "2. Wrap Thunk",
                  ruleNote: "Notation inserts `fun () => ...` automatically for CBV short-circuiting!",
                  beforeExpr: "Seq.seq (some (· + 1)) ",
                  focusExpr: "(fun () => some 41)",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Swappable Applicatives",
            caption:
              "Plug `Option`, `Except`, error-accumulating `Validate`, or `Id` into `[Applicative f]` — notice `Validate` is a valid `Applicative` even though it CANNOT be a lawful `Monad`!",
            durationMs: 2800,
            highlightCode:
              "((· + ·) <$> Except.ok 10 <*> Except.ok 5 : Except String Nat) = Except.ok 15",
            leanCheck:
              "example : ((· + ·) <$> Except.ok 10 <*> Except.ok 5 : Except String Nat) = Except.ok 15 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "Applicative f",
              socketSignature: "pure & Seq.seq",
              callExample: "g <$> a <*> b",
              adapters: [
                {
                  id: "apOpt",
                  typeName: "Option",
                  instanceName: "Applicative Option",
                  behavior: "Short-circuits via `Unit →` thunk",
                  sampleResult: "some 15",
                  available: true
                },
                {
                  id: "apExc",
                  typeName: "Except Str",
                  instanceName: "Applicative Except",
                  behavior: "Propagates first error cleanly",
                  sampleResult: "Except.ok 15",
                  available: true,
                  selected: true
                },
                {
                  id: "apVal",
                  typeName: "Validate",
                  instanceName: "Applicative ONLY!",
                  behavior: "Evaluates BOTH lanes & concatenates ALL errors!",
                  sampleResult: "Collects every error (no Monad!)",
                  available: true
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "The 4 `LawfulApplicative` Laws",
        takeaway:
          "`LawfulApplicative` formalizes identity, homomorphism (`pure f <*> pure x = pure (f x)`), interchange, and composition (`pure Function.comp <*> u <*> v <*> w = u <*> (v <*> w)`).",
        analogy: {
          world: "The `LawfulApplicative` Algebraic Balance Scale",
          setting:
            "Every lawful `Applicative` keeps four equational laws in balance — homomorphism, identity, interchange, and composition — verifiable directly in Lean's kernel.",
          icon: "scale",
          bridge: [
            { realLife: "Wrap-apply = apply-wrap", inLean: "pure f <*> pure x = pure (f x)", familiar: "Homomorphism law" },
            { realLife: "No-op identity wrapper", inLean: "pure id <*> v = v", familiar: "Identity law" },
            { realLife: "Associative composition", inLean: "pure (· ∘ ·) <*> u <*> v <*> w", familiar: "Composition law" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Homomorphism Balance",
            caption:
              "Homomorphism guarantees `pure f <*> pure x = pure (f x)` — applying inside `pure` agrees definitionally with applying outside and wrapping once!",
            durationMs: 2800,
            highlightCode:
              "example (f : Nat → Nat) (x : Nat) :\n  (pure f <*> pure x : Option Nat) = pure (f x) := rfl",
            leanCheck:
              "example (f : Nat → Nat) (x : Nat) : (pure f <*> pure x : Option Nat) = pure (f x) := rfl",
            funTip:
              "Click both buttons on the scale — `Option`'s homomorphism holds by pure `rfl`!",
            visual: {
              template: "balance-scale",
              title: "Applicative Homomorphism Law",
              leftPan: { label: "Wrapped Apply", expr: "pure f<*>pure x", badge: "Option Nat" },
              rightPan: { label: "Apply Then Wrap", expr: "pure (f x)", badge: "Option Nat" },
              initialTilt: "balanced",
              stamp: "≡ rfl",
              steps: [
                {
                  id: "ah1",
                  buttonLabel: "Unfold pure",
                  leftExpr: "some f<*>some x",
                  rightExpr: "some (f x)",
                  tilt: "balanced",
                  rule: "Option.seq",
                  note: "`some f <*> some x` evaluates directly to `some (f x)`!"
                },
                {
                  id: "ah2",
                  buttonLabel: "Close rfl",
                  leftExpr: "some (f x)",
                  rightExpr: "some (f x)",
                  tilt: "balanced",
                  rule: "DefEq (rfl)",
                  note: "Kernel closes `seq_pure` immediately for `Option`!"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Identity Law",
            caption:
              "Identity (`pure id <*> v = v`) follows in one line for `Option` by splitting `v` into `none` and `some x`!",
            durationMs: 2800,
            highlightCode:
              "example (v : Option Nat) : (pure id <*> v) = v := by cases v <;> rfl",
            leanCheck:
              "example (v : Option Nat) : (pure id <*> v) = v := by cases v <;> rfl",
            visual: {
              template: "balance-scale",
              title: "Applicative Identity Law",
              leftPan: { label: "Apply pure id", expr: "pure id <*> v", badge: "LHS" },
              rightPan: { label: "Original v", expr: "v", badge: "RHS" },
              initialTilt: "balanced",
              stamp: "LawfulApp",
              steps: [
                {
                  id: "ai1",
                  buttonLabel: "v = none",
                  leftExpr: "some id<*>none",
                  rightExpr: "none",
                  tilt: "balanced",
                  rule: "case none",
                  note: "Both sides reduce to `none`!"
                },
                {
                  id: "ai2",
                  buttonLabel: "v = some a",
                  leftExpr: "some (id a)",
                  rightExpr: "some a",
                  tilt: "balanced",
                  rule: "case some",
                  note: "`id a ≡ a`, so both sides equal `some a`!"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Composition Over 3 Lanes",
            caption:
              "Composition (`pure Function.comp <*> u <*> v <*> w = u <*> (v <*> w)`) ensures nested parallel lanes re-associate without changing behavior!",
            durationMs: 2800,
            highlightCode:
              "example (u v : Option (Nat → Nat)) (w : Option Nat) :\n  (pure Function.comp <*> u <*> v <*> w) = (u <*> (v <*> w)) := by\n  cases u <;> cases v <;> cases w <;> rfl",
            leanCheck:
              "example (u : Option (Nat → Nat)) (v : Option (Nat → Nat)) (w : Option Nat) : (pure Function.comp <*> u <*> v <*> w) = (u <*> (v <*> w)) := by cases u <;> cases v <;> cases w <;> rfl",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "Applicative Composition Over 3 Lanes",
              stations: [
                { id: "cp1", label: "Lane u", item: "Option (β→γ)", status: "ok", note: "Outer wrapped function `u`!" },
                { id: "cp2", label: "Lane v", item: "Option (α→β)", status: "ok", note: "Middle wrapped function `v`!" },
                { id: "cp3", label: "Lane w", item: "Option α", status: "ok", note: "Wrapped input `w` — `u <*> (v <*> w)` matches `pure (·∘·) <*> u <*> v <*> w`!" }
              ],
              interactiveStep: 0
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 7.2: Monad Transformers — Peelable Effect Layers + MonadLift       */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-monad-transformers-stack",
    conceptTag: "Monad Transformers (`OptionT`, `ReaderT`, `StateT`)",
    summary:
      "Monad transformers let you stack effects (config + state + errors + IO) like peelable cake layers, using `MonadLift` to automatically ride the elevator from inner layers up!",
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
        title: "Stacking Superpowers Like a Peelable Layer Cake!",
        takeaway:
          "Need Settings (`ReaderT`) **AND** a Running Score (`StateT`) **AND** Real-World Actions (`IO`) together? Stack transformers like cake layers — and `MonadLift` gives lower-layer actions an automatic elevator to the top!",
        analogy: {
          world: "The Three-Tier Superpower Cake & Automatic Elevator",
          setting:
            "Start with a solid base layer (`Id` or `IO`), stack a running-score layer (`StateT`), and top it with a read-only settings layer (`ReaderT`). `MonadLift` rides actions straight up from any lower tier!",
          icon: "kitchen",
          bridge: [
            { realLife: "Bottom cake base", inLean: "Id / IO" },
            { realLife: "Added superpower tier", inLean: "StateT / ReaderT / OptionT" },
            { realLife: "Auto-elevator up a tier", inLean: "MonadLift m (T m)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Peel Each Layer of the Cake",
            caption:
              "Click any tier of the layer cake below! Starting from the wide bottom base (`Id`), each transformer wraps ONE extra superpower on top without tangling them together!",
            durationMs: 3100,
            highlightCode:
              "abbrev App := ReaderT String (StateT Nat Id)\ndef runApp : App String := do\n  let cfg ← read; modify (· + 1); pure s!\"{cfg}:{← get}\"",
            leanCheck:
              "abbrev AppB1 := ReaderT String (StateT Nat Id)\ndef runAppB1 : AppB1 String := do\n  let cfg ← read\n  modify (· + 1)\n  pure s!\"{cfg}:{← get}\"\nexample : (runAppB1.run \"v1\" |>.run 0).1 = \"v1:1\" := rfl",
            funTip:
              "Click all 3 cake tiers below! Every transformer needs 3 parts: wrapper `T m`, its chaining rule, and the `MonadLift` elevator!",
            visual: {
              template: "real-world-ledger",
              mode: "effect-layers",
              title: "Peelable Transformer Layer Cake",
              subtitle: "Click any tier from bottom base to top icing to inspect its superpower!",
              items: [
                {
                  id: "base",
                  label: "Id / IO Base",
                  badge: "Core",
                  detail: "Widest foundation layer — either pure Id or real-world IO actions!"
                },
                {
                  id: "state",
                  label: "StateT Nat",
                  badge: "Score",
                  detail: "Middle tier adds a running counter you can inspect (get) and bump (modify)!"
                },
                {
                  id: "reader",
                  label: "ReaderT String",
                  badge: "Settings",
                  detail: "Top tier adds shared read-only settings (read) visible everywhere inside!",
                  active: true
                }
              ],
              hint: "Click any cake tier to lift and inspect it!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Ride the MonadLift Elevator",
            caption:
              "Because of `MonadLift`, an inner action like `modify (· + 1)` automatically rides the elevator up into `OptionT (StateM Nat)` — click each elevator adapter below!",
            durationMs: 2900,
            highlightCode:
              "def step : OptionT (StateM Nat) Nat := do\n  modify (· + 1)   -- auto-lifted from StateM!\n  get",
            leanCheck:
              "def stepB2 : OptionT (StateM Nat) Nat := do\n  modify (· + 1)\n  get\nexample : (stepB2.run.run 5).1 = some 6 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "MonadLift ↑",
              socketSignature: "monadLift : m α → T m α",
              callExample: "liftM act",
              adapters: [
                {
                  id: "el1",
                  typeName: "State→OptT",
                  instanceName: "MonadLift (StateM Nat)",
                  behavior: "Lifts `modify` / `get` right up into `OptionT`!",
                  sampleResult: "(step.run.run 5).1 = some 6",
                  available: true,
                  selected: true
                },
                {
                  id: "el2",
                  typeName: "IO → App",
                  instanceName: "Auto-lifted IO",
                  behavior: "Lets `IO.println` run inside `ReaderT Config IO`!",
                  sampleResult: "prints cleanly without manual wrapping",
                  available: true
                },
                {
                  id: "el3",
                  typeName: "Id → OptionT",
                  instanceName: "OptionT.lift",
                  behavior: "Wraps a pure base step into `some x`!",
                  sampleResult: "some 3",
                  available: true
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Unwrap Layers Top-Down",
            caption:
              "When you're ready to run the program, call `.run` once per layer from top to bottom — peeling off Settings first, then Score, down to the answer `\"v1:1\"`!",
            durationMs: 2800,
            highlightCode:
              "(runApp.run \"v1\" |>.run 0).1  -- \"v1:1\"",
            leanCheck:
              "abbrev AppB3 := ReaderT String (StateT Nat Id)\ndef runAppB3 : AppB3 String := do\n  let tag ← read\n  modify (· + 1)\n  let n ← get\n  pure s!\"{tag}:{n}\"\nexample : (runAppB3.run \"v1\" |>.run 0).1 = \"v1:1\" := rfl",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "Peeling Each Layer With .run",
              stations: [
                { id: "r1", label: ".run \"v1\"", item: "Peel ReaderT", status: "ok", note: "Supplies config `\"v1\"` to peel the top `ReaderT` layer!" },
                { id: "r2", label: ".run 0", item: "Peel StateT", status: "ok", note: "Supplies starting score `0` to peel the `StateT` layer!" },
                { id: "r3", label: "Answer", item: "\"v1:1\"", status: "ok", note: "Returns the final string `\"v1:1\"` and updated count `1`!" }
              ],
              interactiveStep: 2
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Composable Middleware Layers & Transaction Rollback Order",
        takeaway:
          "`ReaderT Config (StateT Nat (ExceptT Err IO))` is a typed middleware stack: DI config (`read`), state (`get`/`modify`), and typed exceptions (`throw`) — AND layer order controls rollback vs commit on error!",
        analogy: {
          world: "Typed Middleware Stack & Transaction Rollback Lab",
          setting:
            "Each transformer layer wraps the next like Express/Spring middleware, while flipping `StateT` above vs below `ExceptT` switches between atomic rollback and kept state on error!",
          icon: "notebook",
          bridge: [
            { realLife: "Middleware stack layer", inLean: "ReaderT / ExceptT / StateT", familiar: "DI + Exception middleware" },
            { realLife: "Peel layer at boundary", inLean: ".run cfg", familiar: "Container / handler invoke" },
            { realLife: "Stack order = rollback!", inLean: "StateT S (Except E)", familiar: "DB transaction rollback" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Inspect Middleware Layers",
            caption:
              "Click each middleware tier below! Every capability (`Config`, `State`, `Errors`, `IO`) is explicit right in the return type — zero hidden singletons or thread-locals!",
            durationMs: 3000,
            highlightCode:
              "abbrev MyM := ReaderT String (ExceptT String Id)\ndef checkCfg : MyM Nat := do\n  let c ← read; if c == \"\" then throw \"empty\" else pure c.length",
            leanCheck:
              "abbrev MyMO := ReaderT String (ExceptT String Id)\ndef checkCfgO : MyMO Nat := do\n  let c ← read\n  if c == \"\" then throw \"empty\" else pure c.length\nexample : (checkCfgO.run \"hi\").run = Except.ok 2 := rfl",
            funTip:
              "Click all 4 middleware layers below — peeling `.run` at `main` wires every dependency cleanly!",
            visual: {
              template: "real-world-ledger",
              mode: "effect-layers",
              title: "Typed Middleware Transformer Stack",
              subtitle: "Click any middleware tier from bottom runtime to outer DI config:",
              items: [
                { id: "m0", label: "Id / IO", badge: "Runtime", detail: "Bottom base monad executing pure values or OS I/O." },
                { id: "m1", label: "ExceptT Err", badge: "Errors", detail: "Structured typed exceptions (throw / tryCatch)!" },
                { id: "m2", label: "StateT Nat", badge: "State", detail: "Explicit scoped state (get / modify) — zero globals!" },
                { id: "m3", label: "ReaderT Cfg", badge: "Config", detail: "Read-only injected configuration (read)!", active: true }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Order Matters: Rollback vs Keep",
            caption:
              "Toggle “✓ Run Cleanly” vs “⚡ Trigger Error” below! Putting `StateT` outside `Except` rolls back state on error, whereas `ExceptT` outside `StateM` preserves the updated count!",
            durationMs: 3100,
            highlightCode:
              "StateT Nat (Except String)  ≠  ExceptT String (StateM Nat)",
            leanCheck:
              "example : ((do modify (· + 1); throw \"err\" : StateT Nat (Except String) Unit).run 0) = Except.error \"err\" := rfl\nexample : ((do modify (· + 1); throw \"err\" : ExceptT String (StateM Nat) Unit).run.run 0) = (Except.error \"err\", 1) := rfl",
            visual: {
              template: "memory-lab",
              mode: "stack-order",
              title: "Layer Order: Rollback vs Keep State on Error",
              initialState: "count = 0",
              updatedState: "count = 1",
              successValue: "ok ()",
              errorLabel: "error \"err\"",
              defaultError: true,
              callout: "Flip between Clean Run and Error to see why transformer stacking order changes semantics!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. DI + Exceptions Bridge",
            caption:
              "Compare a mutable OOP `Service` class against a pure Lean transformer stack — every effect is explicit, testable with `Id`, and composed via `.run`!",
            durationMs: 2800,
            highlightCode:
              "abbrev Service := ReaderT String (StateT Nat (ExceptT String Id))\n((handle.run \"req\").run 0).run  -- Except.ok (\"req#1\", 1)",
            leanCheck:
              "abbrev ServiceO := ReaderT String (StateT Nat (ExceptT String Id))\ndef handleO : ServiceO String := do\n  modify (· + 1)\n  pure s!\"{← read}#{← get}\"\nexample : ((handleO.run \"req\").run 0).run = Except.ok (\"req#1\", 1) := rfl",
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
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "MTL-Style Stacks With Automatic Transitive `MonadLiftT`",
        takeaway:
          "Lean's `MonadLiftT` computes the transitive closure of `MonadLift` automatically via coercion synthesis — eliminating Haskell's tedious `lift . lift . lift` boilerplate!",
        analogy: {
          world: "Peelable MTL Stack With Auto-Transitive `MonadLiftT`",
          setting:
            "Every layer obeys the standard `transformers` algebra (`OptionT m α = m (Option α)`), while Lean's `MonadLiftT` climbs any number of floors automatically!",
          icon: "socket",
          bridge: [
            { realLife: "Peelable monad tier", inLean: "OptionT / StateT / ReaderT", familiar: "Haskell transformers" },
            { realLife: "1-step lift morphism", inLean: "MonadLift m (T m)", familiar: "Control.Monad.Trans.lift" },
            { realLife: "Auto multi-hop lift", inLean: "MonadLiftT m n", familiar: "Replaces lift . lift . lift" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Inspect the Transformer Stack",
            caption:
              "Click through the 4 stacked tiers below — notice Lean's own compiler (`MetaM`, `TacticM`, `ElabM`) uses this exact `ReaderT` + `StateT` + `OptionT`/`EIO` architecture!",
            durationMs: 2900,
            highlightCode:
              "example : (OptionT.mk (pure (some 9)) : OptionT Id Nat).run = some 9 := rfl",
            leanCheck:
              "example : (OptionT.mk (pure (some 9)) : OptionT Id Nat).run = some 9 := rfl",
            funTip:
              "Click any tier in the stack — every transformer `T` wraps an arbitrary inner monad `m`!",
            visual: {
              template: "real-world-ledger",
              mode: "effect-layers",
              title: "Composing ReaderT + StateT + OptionT Over Id",
              subtitle: "Click any transformer layer to see its underlying representation:",
              items: [
                { id: "fl0", label: "Id", badge: "Base", detail: "Id α = α — pure identity foundation with zero effects." },
                { id: "fl1", label: "OptionT Id", badge: "Maybe", detail: "OptionT m α := m (Option α) — short-circuiting failure!" },
                { id: "fl2", label: "StateT Nat", badge: "State", detail: "StateT σ m α := σ → m (α × σ) — strict threaded state!" },
                { id: "fl3", label: "ReaderT Str", badge: "Env", detail: "ReaderT ρ m α := ρ → m α — immutable environment!", active: true }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Auto-Transitive MonadLiftT",
            caption:
              "`MonadLift` defines ONE hop (`m → T m`), and `MonadLiftT` chains hops transitively at compile time — click the adapters below!",
            durationMs: 2900,
            highlightCode:
              "#check @MonadLift.monadLift\n#check @MonadLiftT.monadLift\nexample : (MonadLiftT.monadLift (pure 7 : Id Nat) : OptionT Id Nat).run = some 7 := rfl",
            leanCheck:
              "#check @MonadLift.monadLift\n#check @MonadLiftT.monadLift\nexample : (MonadLiftT.monadLift (pure 7 : Id Nat) : OptionT Id Nat).run = some 7 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "MonadLiftT",
              socketSignature: "monadLift : m α → n α (transitive!)",
              callExample: "monadLift m",
              adapters: [
                {
                  id: "ml1",
                  typeName: "1-hop m→T m",
                  instanceName: "MonadLift m (T m)",
                  behavior: "Single-layer transformer lift",
                  sampleResult: "OptionT.lift act",
                  available: true
                },
                {
                  id: "ml2",
                  typeName: "2-hop St→App",
                  instanceName: "Transitive MonadLiftT",
                  behavior: "Auto-chains `StateM` through `OptionT` into `ReaderT`!",
                  sampleResult: "modify (· + 10) works directly!",
                  available: true,
                  selected: true
                },
                {
                  id: "ml3",
                  typeName: "IO → MetaM",
                  instanceName: "Compiler stack lift",
                  behavior: "Lifts `IO` cleanly into deep `MetaM`/`TacticM` stacks!",
                  sampleResult: "zero `lift . lift . lift` noise!",
                  available: true
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Zero Manual lift Chains",
            caption:
              "Watch `modify (· + 10)` work directly inside `ReaderT String (OptionT (StateM Nat))` with zero explicit `lift` calls!",
            durationMs: 2700,
            highlightCode:
              "def lifted : ReaderT String (OptionT (StateM Nat)) Nat := do\n  modify (· + 10); get",
            leanCheck:
              "def liftedF : ReaderT String (OptionT (StateM Nat)) Nat := do\n  modify (· + 10)\n  get\nexample : ((liftedF.run \"cfg\").run.run 2) = (some 12, 12) := rfl",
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
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Effect Algebra via `T (m : Type u → Type v)` + Morphism Laws",
        takeaway:
          "Instantiating any transformer over `Id` yields its standalone monad (`StateM σ = StateT σ Id`), and every lawful `MonadLift` obeys the monad morphism laws!",
        analogy: {
          world: "Effect Algebra Stack & Monad-Morphism Scale",
          setting:
            "Every transformer `T` maps monads to monads over base `Id`, paired with a `MonadLift` morphism preserving `pure` and `>>=`.",
          icon: "scale",
          bridge: [
            { realLife: "Unit base monad", inLean: "StateM σ = StateT σ Id", familiar: "Identity functor base" },
            { realLife: "Preserves pure", inLean: "lift (pure x) = pure x", familiar: "Monad morphism law 1" },
            { realLife: "Preserves bind", inLean: "lift (m >>= f) = lift m >>= ...", familiar: "Monad morphism law 2" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Layering Over Base Id",
            caption:
              "Click each algebraic layer below! Because `StateM Nat` is literally `StateT Nat Id` (definitionally equal by `rfl`), Lean avoids duplicating code and lemmas!",
            durationMs: 2900,
            highlightCode:
              "example : (StateM Nat Nat) = (StateT Nat Id Nat) := rfl",
            leanCheck:
              "example : (StateM Nat Nat) = (StateT Nat Id Nat) := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "effect-layers",
              title: "Algebraic Transformer Layers Over Id",
              subtitle: "Click each layer to inspect its definitional collapse over `Id`:",
              items: [
                { id: "pl0", label: "Id α = α", badge: "Unit", detail: "Trivial base monad — setting m := Id recovers standalone monads!" },
                { id: "pl1", label: "StateT σ Id", badge: "= StateM", detail: "Definitionally identical to StateM σ — zero duplicated definitions!", active: true },
                { id: "pl2", label: "OptionT m", badge: "m (Opt α)", detail: "Adds partiality cleanly with lawful OptionT.lift morphism!" }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Monad Morphism Balance",
            caption:
              "A valid `MonadLift` must be a **monad morphism**: preserving `pure` (`lift (pure x) = pure x`) and `>>=` (`lift (m >>= f) = lift m >>= lift ∘ f`)!",
            durationMs: 2900,
            highlightCode:
              "example : (OptionT.lift (pure 3 : Id Nat)).run = some 3 := rfl",
            leanCheck:
              "example : (OptionT.lift (pure 3 : Id Nat)).run = some 3 := rfl",
            funTip:
              "Click both morphism checks on the scale — preserving `pure` and `>>=` keeps `do`-block refactoring sound!",
            visual: {
              template: "balance-scale",
              title: "MonadLift Morphism Law",
              leftPan: { label: "Lift Pure", expr: "lift (pure x)", badge: "T m α" },
              rightPan: { label: "Pure in T m", expr: "pure x", badge: "T m α" },
              initialTilt: "balanced",
              stamp: "Morphism ✓",
              steps: [
                {
                  id: "mm1",
                  buttonLabel: "Preserve pure",
                  leftExpr: "OptionT.lift 3",
                  rightExpr: "pure 3 : OptT",
                  tilt: "balanced",
                  rule: "Morphism Law 1",
                  note: "Both unwrap via `.run` to `some 3` — verified by `rfl`!"
                },
                {
                  id: "mm2",
                  buttonLabel: "Preserve >>=",
                  leftExpr: "lift (m >>= f)",
                  rightExpr: "lift m >>= ...",
                  tilt: "balanced",
                  rule: "Morphism Law 2",
                  note: "Lifting commutes with sequencing so lifted sub-blocks compose lawfully!"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Definitional Verification",
            caption:
              "Watch `OptionT.lift (pure x : Id Nat)` equal `(pure x : OptionT Id Nat)` after `.run` — proved directly by `rfl` for all `x : Nat`!",
            durationMs: 2700,
            highlightCode:
              "example (x : Nat) : (OptionT.lift (pure x : Id Nat)).run = (pure x : OptionT Id Nat).run := rfl",
            leanCheck:
              "example (x : Nat) : (OptionT.lift (pure x : Id Nat)).run = (pure x : OptionT Id Nat).run := rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "MonadLift preserves `pure`",
              hypotheses: [{ name: "x", type: "Nat", used: true }],
              tactic: { name: "rfl", note: "Both reduce to `some x`!", active: true },
              goals: [{ expr: "(OptionT.lift (pure x)).run = (pure x).run ✓", status: "solved" }]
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
          "A plain `List String` is a stretchy bag (could hold 0 or 100 items). `Vect String 3` is a rigid **3-slot egg carton** — click the vectors below to watch Lean check the EXACT slot count!",
        analogy: {
          world: "The Exact-Size Egg Carton (`Vect String 3`)",
          setting:
            "A 3-egg carton has exactly 3 molded cups: 3 items snap right in, while 2 items leave an empty cup and 4 items spill over — caught BEFORE your program even runs!",
          icon: "toybox",
          bridge: [
            { realLife: "Rigid 3-cup egg carton", inLean: "Vect String 3" },
            { realLife: "Empty 0-cup carton", inLean: "Vect.nil : Vect α 0" },
            { realLife: "Add 1 egg → n + 1 cups", inLean: "Vect.cons x xs" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Test the 3-Slot Egg Carton",
            caption:
              "Try clicking each peg below! Only a vector with **EXACTLY 3** strings snaps into the `Vect String 3` carton — 2 items, 4 items, or 0 items BONK right off before your code runs!",
            durationMs: 3200,
            highlightCode:
              "inductive Vect (α : Type) : Nat → Type where\n  | nil : Vect α 0\n  | cons : α → Vect α n → Vect α (n + 1)",
            leanCheck:
              "inductive VectB1 (α : Type) : Nat → Type where\n  | nil : VectB1 α 0\n  | cons : α → VectB1 α n → VectB1 α (n + 1)\ndef critters3B : VectB1 String 3 := .cons \"fox\" (.cons \"owl\" (.cons \"deer\" .nil))",
            funTip:
              "Tap the 2-item, 3-item, 4-item, and empty pegs below to test the exact 3-slot egg carton!",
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
                  label: "3 items",
                  typeName: "Vect String 3",
                  fits: true,
                  reaction: "Click! `[\"fox\", \"owl\", \"deer\"]` fills all 3 carton slots cleanly!",
                  selected: true
                },
                {
                  id: "v2",
                  label: "2 items",
                  typeName: "Vect String 2",
                  fits: false,
                  reaction: "Bonk! Only 2 items — slot 2 would be empty! Rejected at compile time!"
                },
                {
                  id: "v4",
                  label: "4 items",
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
            stepBadge: "2. Dial Any Carton Size n",
            caption:
              "Turn the size dial `n` below! Each number `0`, `1`, `2`, `3` picks a brand-new carton size (`Vect String n`) built by stacking `.cons` one egg at a time!",
            durationMs: 2900,
            highlightCode:
              "Vect.nil : Vect String 0\nVect.cons \"egg\" .nil : Vect String 1",
            leanCheck:
              "inductive VectB2 (α : Type) : Nat → Type where | nil : VectB2 α 0 | cons : α → VectB2 α n → VectB2 α (n + 1)\n#check (VectB2.nil : VectB2 String 0)\n#check (VectB2.cons \"egg\" .nil : VectB2 String 1)",
            visual: {
              template: "dependent-dial",
              title: "Dial Any Egg-Carton Size n",
              signature: "Vect String (n : Nat) : Type",
              inputParam: "length n",
              cases: [
                {
                  id: "n0",
                  inputValue: "0",
                  inputBadge: "nil",
                  resultingType: "Vect String 0",
                  sampleOutput: ".nil",
                  note: "Zero-cup carton — only `.nil` can live here!",
                  role: "neutral"
                },
                {
                  id: "n1",
                  inputValue: "1",
                  inputBadge: "1 egg",
                  resultingType: "Vect String 1",
                  sampleOutput: ".cons \"a\" .nil",
                  note: "One-cup carton — guaranteed non-empty!",
                  role: "type"
                },
                {
                  id: "n3",
                  inputValue: "3",
                  inputBadge: "3 eggs",
                  resultingType: "Vect String 3",
                  sampleOutput: "3 strings",
                  note: "Three-cup carton — exact length `3` baked into the type!",
                  role: "proof",
                  selected: true
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Empty Carton Impossible!",
            caption:
              "Superpower unlocked: `Vect.head : Vect α (n + 1) → α` NEVER needs an empty `.nil` branch! Lean KNOWS a `0`-cup carton can never match `n + 1`!",
            durationMs: 2800,
            highlightCode:
              "def Vect.head : Vect α (n + 1) → α\n  | .cons x _ => x   -- no `nil` case needed!",
            leanCheck:
              "inductive VectB3 (α : Type) : Nat → Type where | nil : VectB3 α 0 | cons : α → VectB3 α n → VectB3 α (n + 1)\ndef VectB3.head : VectB3 α (n + 1) → α | .cons x _ => x\nexample : (VectB3.cons \"fox\" .nil).head = \"fox\" := rfl",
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
          "Think of Rust's const-generic `[T; N]`, except `N` can be ANY runtime variable or expression (`n + k`), so `Vect.zip` can NEVER silently truncate mismatched arrays!",
        analogy: {
          world: "Length-Locked Parallel Arrays (`Vect.zip` Guard)",
          setting:
            "Python's `zip` silently drops extra elements when two lists disagree in length. Sharing one index `n` across both inputs in `Vect.zip` locks both lengths together at compile time!",
          icon: "parcel",
          bridge: [
            { realLife: "Length-stamped array", inLean: "Vect α n", familiar: "Rust [T; N] const generics" },
            { realLife: "Matched-length zip", inLean: "Vect α n → Vect β n → ...", familiar: "Python zip (silently drops!)" },
            { realLife: "Fixed vs varying slot", inLean: "(α : Type) : Nat → Type", familiar: "Generic param vs length index" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Dial Matching Zip Lengths",
            caption:
              "Spin the dial for `n` below! Because BOTH inputs to `Vect.zip` share the exact same `n`, calling `zip` with lengths `3` and `2` won't even compile!",
            durationMs: 3000,
            highlightCode:
              "def Vect.zip : Vect α n → Vect β n → Vect (α × β) n\n  | .nil, .nil => .nil\n  | .cons x xs, .cons y ys => .cons (x, y) (xs.zip ys)",
            leanCheck:
              "inductive VectO1 (α : Type) : Nat → Type where | nil : VectO1 α 0 | cons : α → VectO1 α n → VectO1 α (n + 1)\ndef VectO1.zip : VectO1 α n → VectO1 β n → VectO1 (α × β) n\n  | .nil, .nil => .nil\n  | .cons x xs, .cons y ys => .cons (x, y) (xs.zip ys)",
            funTip:
              "Turn the dial — notice you don't even write `(.nil, .cons ..)` cases because Lean knows both lengths equal `n`!",
            visual: {
              template: "dependent-dial",
              title: "Shared Length Index n in Vect.zip",
              signature: "Vect.zip : Vect α n → Vect β n → Vect (α × β) n",
              inputParam: "shared n",
              cases: [
                {
                  id: "z0",
                  inputValue: "n = 0",
                  inputBadge: "Empty",
                  resultingType: "Vect (α×β) 0",
                  sampleOutput: ".nil",
                  note: "Both inputs MUST be `.nil` — mixed `(.nil, .cons)` is impossible!",
                  role: "neutral"
                },
                {
                  id: "z1",
                  inputValue: "n = 1",
                  inputBadge: "1 pair",
                  resultingType: "Vect (α×β) 1",
                  sampleOutput: ".cons (1, \"a\")",
                  note: "Pairs element 0 cleanly and guarantees output length 1!",
                  role: "value",
                  selected: true
                },
                {
                  id: "z3",
                  inputValue: "n = 3",
                  inputBadge: "3 pairs",
                  resultingType: "Vect (α×β) 3",
                  sampleOutput: "3 exact pairs",
                  note: "Zero silent truncation and zero runtime length checks!",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Zip Length Bouncer",
            caption:
              "Test pairs of vectors at the `Vect.zip` gate below — matching lengths sail through while mismatched lengths bounce at compile time!",
            durationMs: 2800,
            highlightCode:
              "example : Vect.zip (.cons 1 .nil) (.cons \"a\" .nil) = .cons (1, \"a\") .nil := rfl",
            leanCheck:
              "inductive VectO2 (α : Type) : Nat → Type where | nil : VectO2 α 0 | cons : α → VectO2 α n → VectO2 α (n + 1)\ndef VectO2.zip : VectO2 α n → VectO2 β n → VectO2 (α × β) n | .nil, .nil => .nil | .cons x xs, .cons y ys => .cons (x, y) (xs.zip ys)\nexample : VectO2.zip (.cons 1 .nil) (.cons \"a\" .nil) = .cons (1, \"a\") .nil := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Vect.zip Compile-Time Length Gate",
              gateRule: "Both arguments must share the EXACT same index `n`!",
              scannerLabel: "Vect.zip Gate",
              visitors: [
                {
                  id: "zpOk",
                  name: "len 3 + len 3",
                  badge: "3 = 3 ✓",
                  pass: true,
                  verdict: "Zipped Safely",
                  reason: "Shared `n = 3` unifies cleanly — returns `Vect (α × β) 3`!"
                },
                {
                  id: "zpNo",
                  name: "len 3 + len 2",
                  badge: "3 ≠ 2!",
                  pass: false,
                  verdict: "Length Clash",
                  reason: "Compile error instead of silently dropping the 3rd element!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. Python zip vs Lean Vect.zip",
            caption:
              "Parameters before `:` (`α : Type`) stay fixed across every constructor; indices after `:` (`Nat`) vary per constructor (`0` vs `n + 1`)!",
            durationMs: 2700,
            highlightCode: "inductive Vect (α : Type) : Nat → Type",
            leanCheck:
              "inductive VectO3 (α : Type) : Nat → Type where | nil : VectO3 α 0 | cons : α → VectO3 α n → VectO3 α (n + 1)\n#check (VectO3.cons \"a\" (.cons \"b\" .nil) : VectO3 String 2)",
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
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "True Indexed Families Without GADTs + Singletons Hacks",
        takeaway:
          "In Haskell, length-indexed vectors require `DataKinds`, `GADTs`, `TypeFamilies`, and `Singletons`. In Lean, `Vect` is a plain 3-line `inductive` where values live directly inside types!",
        analogy: {
          world: "3-Line Native Indexed Family Lab",
          setting:
            "Zero type-level promotion or singleton proxies: ordinary runtime `Nat` values sit right inside `Vect String 3`, and dependent pattern matching refines `n` automatically!",
          icon: "toybox",
          bridge: [
            { realLife: "Plain value inside type", inLean: "Vect String 3", familiar: "Haskell DataKinds 'S ('S ('S 'Z))" },
            { realLife: "Auto-refuted branch", inLean: "Vect.head | .cons x _", familiar: "Refuted GADT case" },
            { realLife: "Length-preserving map", inLean: "Vect.map : Vect α n → Vect β n", familiar: "Indexed functor" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Value Directly Inside Type",
            caption:
              "Turn the dial below: ordinary `Nat` values `0`, `1`, `2`, `3` index `Vect String n` directly — zero `DataKinds` tick-marks or `SNat` singletons!",
            durationMs: 2900,
            highlightCode:
              "inductive Vect (α : Type) : Nat → Type where\n  | nil : Vect α 0\n  | cons : α → Vect α n → Vect α (n + 1)\n#check Vect String 3",
            leanCheck:
              "inductive VectF1 (α : Type) : Nat → Type where | nil : VectF1 α 0 | cons : α → VectF1 α n → VectF1 α (n + 1)\n#check VectF1 String 3",
            funTip:
              "Spin `n` below — no `TypeFamilies` or `Singletons` library required to put `Nat` in a type!",
            visual: {
              template: "dependent-dial",
              title: "Native Term-Level Index n : Nat",
              signature: "Vect (α : Type) : Nat → Type",
              inputParam: "n : Nat",
              cases: [
                {
                  id: "fv0",
                  inputValue: "0",
                  inputBadge: "Nat",
                  resultingType: "Vect String 0",
                  sampleOutput: ".nil",
                  note: "Constructor `.nil` produces index `0` directly!",
                  role: "neutral"
                },
                {
                  id: "fv2",
                  inputValue: "2",
                  inputBadge: "Nat",
                  resultingType: "Vect String 2",
                  sampleOutput: ".cons \"a\" ...",
                  note: "Every `.cons` increments the index `n → n + 1`!",
                  role: "type"
                },
                {
                  id: "fv3",
                  inputValue: "3",
                  inputBadge: "Nat",
                  resultingType: "Vect String 3",
                  sampleOutput: "3 Strings",
                  note: "Plain runtime `3 : Nat` lives straight inside the type!",
                  role: "proof",
                  selected: true
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Refuted Branch Gate",
            caption:
              "When matching `Vect α (n + 1)` in `Vect.head`, index unification automatically refutes `.nil` (`0 = n + 1`) so you only write the `.cons` branch!",
            durationMs: 2800,
            highlightCode:
              "def Vect.head : Vect α (n + 1) → α | .cons x _ => x",
            leanCheck:
              "inductive VectF2 (α : Type) : Nat → Type where | nil : VectF2 α 0 | cons : α → VectF2 α n → VectF2 α (n + 1)\ndef VectF2.head : VectF2 α (n + 1) → α | .cons x _ => x\nexample : (VectF2.cons 99 .nil).head = 99 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Dependent Index Unification Gate",
              gateRule: "Target type is `Vect α (n + 1)` — constructor index must unify with `n + 1`",
              scannerLabel: "Index Unifier",
              visitors: [
                {
                  id: "uc",
                  name: ".cons x xs",
                  badge: "k + 1 = n + 1",
                  pass: true,
                  verdict: "Branch Active",
                  reason: "Unifies `k = n` cleanly — returns `x` totally!"
                },
                {
                  id: "un",
                  name: ".nil",
                  badge: "0 = n + 1!",
                  pass: false,
                  verdict: "Refuted Auto",
                  reason: "Unification refutes `0 = n + 1` automatically — branch omitted!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. Haskell GADT vs Lean",
            caption:
              "Even `Vect.map` proves in its type signature (`Vect α n → Vect β n`) that mapping NEVER changes vector length!",
            durationMs: 2700,
            highlightCode:
              "def Vect.map (f : α → β) : Vect α n → Vect β n\n  | .nil => .nil | .cons x xs => .cons (f x) (xs.map f)",
            leanCheck:
              "inductive VectF3 (α : Type) : Nat → Type where | nil : VectF3 α 0 | cons : α → VectF3 α n → VectF3 α (n + 1)\ndef VectF3.map (f : α → β) : VectF3 α n → VectF3 β n | .nil => .nil | .cons x xs => .cons (f x) (xs.map f)\nexample : (VectF3.cons 2 .nil).map (· * 3) = .cons 6 .nil := rfl",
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
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Parameters vs Indices & Dependent Case Unification",
        takeaway:
          "Keeping `α` as a parameter and `n : Nat` as an index yields clean kernel recursors and automatic `Nat.noConfusion` refutation — while `{ a : Array α // a.size = n }` gives O(1) runtime!",
        analogy: {
          world: "Parameter-vs-Index Unifier & Intrinsic vs Array Ledger",
          setting:
            "Parameters stay constant across every constructor while indices vary per constructor, letting the equation compiler discharge impossible cases via `noConfusion`.",
          icon: "scale",
          bridge: [
            { realLife: "Auto-refuted impossible case", inLean: "Nat.noConfusion", familiar: "Coq discriminate / Agda absurd" },
            { realLife: "Fixed param vs varying index", inLean: "(α : Type) : Nat → Type", familiar: "Inductive family signature" },
            { realLife: "Intrinsic vs extrinsic array", inLean: "{ a : Array α // a.size = n }", familiar: "Fast Vector representation" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Index Unification Gate",
            caption:
              "When matching `Vect α (n + 1)`, Lean's equation compiler discharges `.nil` automatically via `Nat.noConfusion` (`0 ≠ n + 1`) — test both constructors below!",
            durationMs: 2800,
            highlightCode:
              "def Vect.head : Vect α (n + 1) → α | .cons x _ => x",
            leanCheck:
              "inductive VectP1 (α : Type) : Nat → Type where | nil : VectP1 α 0 | cons : α → VectP1 α n → VectP1 α (n + 1)\ndef VectP1.head : VectP1 α (n + 1) → α | .cons x _ => x",
            funTip:
              "Click `.nil` below — Lean eliminates `0 = n + 1` behind the scenes without you writing a single `nomatch`!",
            visual: {
              template: "bouncer-gate",
              title: "Equation Compiler noConfusion Gate",
              gateRule: "Unifies constructor index against target `n + 1`",
              scannerLabel: "noConfusion",
              visitors: [
                {
                  id: "nc1",
                  name: ".cons x xs",
                  badge: "k+1 = n+1 ✓",
                  pass: true,
                  verdict: "Kept Branch",
                  reason: "Injectivity gives `k = n` cleanly for the `.cons` arm!"
                },
                {
                  id: "nc0",
                  name: ".nil",
                  badge: "0 = n+1 ⊥",
                  pass: false,
                  verdict: "Discharged ⊥",
                  reason: "`Nat.noConfusion` refutes `0 = n + 1` automatically!"
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "p2",
            stepBadge: "2. Parameter vs Index Dial",
            caption:
              "Spin the index `n` while keeping parameter `α` fixed — notice how `Vect.tail : Vect α (n + 1) → Vect α n` tracks the exact decremented index!",
            durationMs: 2800,
            highlightCode:
              "def Vect.tail : Vect α (n + 1) → Vect α n | .cons _ xs => xs",
            leanCheck:
              "inductive VectP2 (α : Type) : Nat → Type where | nil : VectP2 α 0 | cons : α → VectP2 α n → VectP2 α (n + 1)\ndef VectP2.tail : VectP2 α (n + 1) → VectP2 α n | .cons _ xs => xs\nexample : (VectP2.cons 1 (.cons 2 .nil)).tail = .cons 2 .nil := rfl",
            visual: {
              template: "dependent-dial",
              title: "Parameter α Fixed · Index n Varies",
              signature: "Vect.tail : Vect α (n + 1) → Vect α n",
              inputParam: "input n+1",
              cases: [
                {
                  id: "t1",
                  inputValue: "len 1",
                  inputBadge: "0 + 1",
                  resultingType: "Vect Nat 0",
                  sampleOutput: ".nil",
                  note: "`tail` of a 1-element vector has type `Vect Nat 0`!",
                  role: "type"
                },
                {
                  id: "t2",
                  inputValue: "len 2",
                  inputBadge: "1 + 1",
                  resultingType: "Vect Nat 1",
                  sampleOutput: ".cons 2 .nil",
                  note: "`tail` of `[1, 2]` has exact type `Vect Nat 1`!",
                  role: "proof",
                  selected: true
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Intrinsic Vect vs Fast Vector",
            caption:
              "FPIL engineering tip: toggle below to compare linked `Vect α n` (gorgeous structural proofs) against `{ a : Array α // a.size = n }` (O(1) array runtime + erased size proof)!",
            durationMs: 2800,
            highlightCode:
              "example : { a : Array Nat // a.size = 3 } := ⟨#[1, 2, 3], rfl⟩",
            leanCheck:
              "#check @Array.size\nexample : { a : Array Nat // a.size = 3 } := ⟨#[1, 2, 3], rfl⟩",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Choosing Vect α n vs Array Subtype",
              toggleA: "Vect α n",
              toggleB: "Array Subtype",
              items: [
                { id: "vs1", label: "Linked cons", detail: "`Vect` shines for structural recursion & dependent matching.", badge: "Inductive", active: true },
                { id: "vs2", label: "O(1) Array", detail: "`{ a : Array α // a.size = n }` gives contiguous C arrays!", badge: "Fast" },
                { id: "vs3", label: "Erased size eq", detail: "Proof `a.size = n` lives in `Prop` and vanishes at runtime!", badge: "0-cost" }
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
          "If you can write a recursive function (`| 0 => ... | n + 1 => ...`), you ALREADY know mathematical induction! Tip domino `0` AND prove every domino knocks over the next — and ALL infinitely many fall!",
        analogy: {
          world: "The Infinite Domino Chain (`induction k`)",
          setting:
            "To topple an endless row of numbered dominoes (`0, 1, 2, 3, ...`), you only need TWO checks: push domino `0` (Base Case), and verify every domino `n` tips domino `n + 1` (Step)!",
          icon: "domino",
          bridge: [
            { realLife: "Push domino 0", inLean: "| zero => rfl" },
            { realLife: "Domino n tips n + 1", inLean: "| succ n ih => ..." },
            { realLife: "Fact that domino n fell", inLean: "ih (induction hypothesis)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Push the First Domino!",
            caption:
              "Try clicking “▶ Push Base”, “Break Base”, and “Break Step” below! Step 1 proves `k = 0` (`0 + 0 = 0`). Step 2 assumes `0 + n = n` (`ih`) and shows `0 + (n + 1) = n + 1`!",
            durationMs: 3200,
            highlightCode:
              "theorem plus_zero_left (k : Nat) : 0 + k = k := by\n  induction k with\n  | zero => rfl\n  | succ n ih => rw [Nat.add_succ, ih]",
            leanCheck:
              "theorem plus_zero_leftB (k : Nat) : 0 + k = k := by\n  induction k with\n  | zero => rfl\n  | succ n ih => rw [Nat.add_succ, ih]",
            funTip:
              "Try breaking Base vs breaking Step below — you need BOTH to knock down every number forever!",
            visual: {
              template: "domino-chain",
              title: "induction k = Proof Dominoes!",
              baseLabel: "case zero: 0 + 0 = 0 (rfl)",
              stepRule: "case succ n ih: 0 + n = n ⇒ 0 + (n + 1) = n + 1",
              dominoes: [
                { label: "0", note: "rfl ✓", fallen: false, highlight: true },
                { label: "1", note: "uses ih(0)", fallen: false },
                { label: "2", note: "uses ih(1)", fallen: false },
                { label: "3", note: "uses ih(2)", fallen: false },
                { label: "ALL", note: "Proved ∀ k!", fallen: false }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          },
          {
            id: "b2",
            stepBadge: "2. Recursion & Induction = Twins",
            caption:
              "Look side by side: a recursive function builds an answer from `0` up to `k + 1`, and an inductive proof builds a **proof** from `0` up to `k + 1` using the EXACT same blueprint!",
            durationMs: 2900,
            highlightCode:
              "def countUp : Nat → Nat | 0 => 0 | k + 1 => countUp k + 1\ntheorem countUp_eq (k : Nat) : countUp k = k := by\n  induction k with | zero => rfl | succ n ih => simp [countUp, ih]",
            leanCheck:
              "def countUpB : Nat → Nat | 0 => 0 | k + 1 => countUpB k + 1\ntheorem countUpB_eq (k : Nat) : countUpB k = k := by\n  induction k with\n  | zero => rfl\n  | succ n ih => simp [countUpB, ih]",
            visual: {
              template: "curry-howard",
              leftTitle: "Recursive Function",
              rightTitle: "Inductive Proof",
              rows: [
                { leftCode: "| 0 => baseVal", leftLabel: "Base output", rightCode: "| zero => baseProof", rightLabel: "Base domino", active: true },
                { leftCode: "| k+1 => step (f k)", leftLabel: "Recursive call", rightCode: "| succ k ih => step ih", rightLabel: "Previous domino fell!", active: true }
              ],
              bridgeLabel: "Exact same two-step pattern — one builds values, one builds proofs!",
              unified: true
            }
          },
          {
            id: "b3",
            stepBadge: "3. Watch One Line Tip Them All",
            caption:
              "Once you see the domino pattern, Lean's `induction k <;> simp` tips BOTH base and step in ONE gleaming line — click the scale below to trace both cases!",
            durationMs: 2800,
            highlightCode:
              "theorem zero_add_short (k : Nat) : 0 + k = k := by\n  induction k <;> simp",
            leanCheck:
              "theorem zero_add_shortB (k : Nat) : 0 + k = k := by\n  induction k <;> simp",
            visual: {
              template: "balance-scale",
              title: "Both Domino Cases Balanced!",
              leftPan: { label: "LHS", expr: "0 + k", badge: "Induction" },
              rightPan: { label: "RHS", expr: "k", badge: "Target" },
              initialTilt: "balanced",
              stamp: "QED ∀ k",
              steps: [
                {
                  id: "id1",
                  buttonLabel: "Base (k = 0)",
                  leftExpr: "0 + 0",
                  rightExpr: "0",
                  tilt: "balanced",
                  rule: "rfl ✓",
                  note: "Domino `0` falls immediately because `0 + 0 = 0`!"
                },
                {
                  id: "id2",
                  buttonLabel: "Step (n + 1)",
                  leftExpr: "(0 + n) + 1",
                  rightExpr: "n + 1",
                  tilt: "balanced",
                  rule: "Use ih!",
                  note: "Swap `0 + n` for `n` using `ih` — both pans match `n + 1`!"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Interactive `induction` + `simp` Replaces Testing Every Case",
        takeaway:
          "Unit tests only check a handful of sample inputs; `induction xs` proves your invariant holds for EVERY possible list length — and hands you the recursive result `ih` for free!",
        analogy: {
          world: "Automated Proof Dominoes for Lists & Trees",
          setting:
            "Instead of writing 50 unit tests hoping `xs ++ [] == xs` holds for every list, `induction xs` proves the empty list `[]` and shows adding one head `x :: xs` preserves the rule!",
          icon: "domino",
          bridge: [
            { realLife: "Empty list base case", inLean: "| nil => rfl", familiar: "Base test assertEquals([], [])" },
            { realLife: "Recursive step with ih", inLean: "| cons x xs ih =>", familiar: "Loop invariant step" },
            { realLife: "One-line automation", inLean: "induction xs <;> simp [*]", familiar: "Proves ALL lengths at once" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Push List Dominoes",
            caption:
              "Induction works on ANY recursive datatype (`Nat`, `List`, `Tree`, ASTs)! Push the list dominoes below to prove `xs ++ [] = xs` for EVERY list ever constructed!",
            durationMs: 3000,
            highlightCode:
              "theorem append_nil (xs : List α) : xs ++ [] = xs := by\n  induction xs with\n  | nil => rfl\n  | cons x xs ih => rw [List.cons_append, ih]",
            leanCheck:
              "theorem append_nilO (α : Type) (xs : List α) : xs ++ [] = xs := by\n  induction xs with\n  | nil => rfl\n  | cons x xs ih => rw [List.cons_append, ih]",
            funTip:
              "Click “▶ Push Base” below — `[]` tips `[c]`, which tips `[b, c]`, proving ALL list lengths without sampling!",
            visual: {
              template: "domino-chain",
              title: "List Induction Dominoes (xs ++ [] = xs)",
              baseLabel: "case nil: [] ++ [] = [] (rfl)",
              stepRule: "case cons x xs ih: xs ++ [] = xs ⇒ (x :: xs) ++ [] = x :: xs",
              dominoes: [
                { label: "[]", note: "rfl ✓", fallen: false, highlight: true },
                { label: "[c]", note: "uses []", fallen: false },
                { label: "[b,c]", note: "uses [c]", fallen: false },
                { label: "[a..c]", note: "ALL lists!", fallen: false }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true,
              customStatus: {
                pushed: "Base ([]) + cons step proved — `xs ++ [] = xs` holds for ALL lists!",
                brokenBase: "Base case `[]` missing — the list chain never starts!",
                brokenStep: "Cons step broken — knowing `xs` can't prove `x :: xs`!"
              }
            }
          },
          {
            id: "o2",
            stepBadge: "2. Rewrite With Free ih",
            caption:
              "The `ih` variable in `| cons x xs ih =>` is literally the proved result on the smaller tail `xs` — slide the lens below to watch `rw [List.cons_append, ih]` finish the step!",
            durationMs: 2800,
            highlightCode:
              "rw [List.cons_append, ih]",
            leanCheck:
              "example (α : Type) (x : α) (xs : List α) (ih : xs ++ [] = xs) : (x :: xs) ++ [] = x :: xs := by rw [List.cons_append, ih]",
            visual: {
              template: "rewrite-lens",
              title: "Rewriting the Tail Using ih",
              goalBadge: "Goal: x :: xs",
              steps: [
                {
                  id: "rw1",
                  actionLabel: "1. Pull Out x",
                  ruleNote: "`List.cons_append` pulls head `x` out in front of `(xs ++ [])`!",
                  beforeExpr: "",
                  focusExpr: "(x :: xs) ++ []",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "rw2",
                  actionLabel: "2. Apply ih",
                  ruleNote: "`ih` says `xs ++ [] = xs` — substitute it right inside!",
                  beforeExpr: "x :: (",
                  focusExpr: "xs ++ []",
                  afterExpr: ")",
                  status: "rewriting"
                },
                {
                  id: "rw3",
                  actionLabel: "3. Solved!",
                  ruleNote: "Both sides are now `x :: xs` — QED!",
                  beforeExpr: "",
                  focusExpr: "x :: xs",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. One-Line Automation",
            caption:
              "Combine `induction xs` with `<;> simp [*]` to discharge BOTH `nil` and `cons` subgoals in one crisp line!",
            durationMs: 2600,
            highlightCode: "induction xs <;> simp [*]",
            leanCheck:
              "example (α : Type) (xs : List α) : xs ++ [] = xs := by induction xs <;> simp [*]",
            visual: {
              template: "proof-board",
              scopeLabel: "One-line list induction",
              hypotheses: [{ name: "ih", type: "xs ++ [] = xs", fresh: true, used: true }],
              tactic: { name: "induction xs <;> simp [*]", note: "Closes both nil and cons automatically!", active: true },
              goals: [{ expr: "xs ++ [] = xs ✓", status: "solved" }]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Tactic `induction` = Synthesizing Structural Catamorphisms",
        takeaway:
          "Structural recursion (`foldr`) and structural induction (`induction xs`) are both instances of the exact same universal datatype eliminator (`List.rec`)!",
        analogy: {
          world: "Structural Catamorphism (`foldr`) Meets `induction`",
          setting:
            "Folding a list to compute a `β` value (`List.foldr`) and inducting on a list to prove `∀ xs, P xs` (`induction xs`) run the exact same `List.rec` domino algebra!",
          icon: "domino",
          bridge: [
            { realLife: "Structural fold on data", inLean: "List.foldr f z xs", familiar: "Catamorphism / foldr" },
            { realLife: "Structural induction proof", inLean: "induction xs with ...", familiar: "Dependent List.rec" },
            { realLife: "Tactic combinator", inLean: "induction xs <;> simp [*]", familiar: "Apply to all subgoals" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. List-Length Dominoes",
            caption:
              "Push the dominoes for `len_append` below: proving `(xs ++ ys).length = xs.length + ys.length` folds a proof along `xs` just like `foldr` folds a value!",
            durationMs: 2900,
            highlightCode:
              "theorem len_append (xs ys : List α) : (xs ++ ys).length = xs.length + ys.length := by\n  induction xs with\n  | nil => simp\n  | cons x xs ih => simp [ih, Nat.succ_add]",
            leanCheck:
              "theorem len_appendF (α : Type) (xs ys : List α) : (xs ++ ys).length = xs.length + ys.length := by\n  induction xs with\n  | nil => simp\n  | cons x xs ih => simp [ih, Nat.succ_add]",
            funTip:
              "Click “▶ Push Base” below — `induction xs` is literally a dependently-typed `foldr` over `List α`!",
            visual: {
              template: "domino-chain",
              title: "Structural Induction as Catamorphism",
              baseLabel: "case nil: ([] ++ ys).length = 0 + ys.length",
              stepRule: "case cons: ih ⇒ ((x :: xs) ++ ys).length = (x :: xs).length + ys.length",
              dominoes: [
                { label: "[]", note: "base simp", fallen: false, highlight: true },
                { label: "[x]", note: "step 1", fallen: false },
                { label: "[x,y]", note: "step 2", fallen: false },
                { label: "xs", note: "∀ xs, ys!", fallen: false }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true,
              customStatus: {
                pushed: "Base (`[]`) + structural step proved — holds for ALL lists `xs` and `ys`!",
                brokenBase: "Missing `[]` base algebra — fold cannot start!",
                brokenStep: "Missing `cons` algebra — cannot propagate length sum!"
              }
            }
          },
          {
            id: "f2",
            stepBadge: "2. One Universal Eliminator",
            caption:
              "Compare `List.foldr` (folding to a constant type `β`) with `induction xs` (folding to a dependent proposition `P xs`) — one single `List.rec` under Curry-Howard!",
            durationMs: 2800,
            highlightCode: "example : [1, 2, 3].foldr (· + ·) 0 = 6 := rfl",
            leanCheck: "example : [1, 2, 3].foldr (· + ·) 0 = 6 := rfl",
            visual: {
              template: "curry-howard",
              leftTitle: "Catamorphism (Data)",
              rightTitle: "Induction (Proof)",
              rows: [
                {
                  leftCode: "List.rec z f xs",
                  leftLabel: "Fold to β",
                  rightCode: "List.rec base step xs",
                  rightLabel: "Prove ∀ xs, P xs",
                  active: true
                }
              ],
              bridgeLabel: "One universal eliminator for data AND proofs!",
              unified: true
            }
          },
          {
            id: "f3",
            stepBadge: "3. Balance the Length Step",
            caption:
              "Click through the algebraic balance of the `cons` step — `<;> simp [Nat.succ_add, *]` closes both base and step cleanly!",
            durationMs: 2700,
            highlightCode:
              "example (α : Type) (xs ys : List α) : (xs ++ ys).length = xs.length + ys.length := by\n  induction xs <;> simp [Nat.succ_add, *]",
            leanCheck:
              "example (α : Type) (xs ys : List α) : (xs ++ ys).length = xs.length + ys.length := by induction xs <;> simp [Nat.succ_add, *]",
            visual: {
              template: "balance-scale",
              title: "Cons Step Length Balance",
              leftPan: { label: "LHS", expr: "len(x::xs++ys)", badge: "Cons" },
              rightPan: { label: "RHS", expr: "(|xs|+1)+|ys|", badge: "Sum" },
              initialTilt: "balanced",
              stamp: "simp [ih]",
              steps: [
                {
                  id: "fl1",
                  buttonLabel: "Unfold len",
                  leftExpr: "len(xs++ys)+1",
                  rightExpr: "(|xs|+|ys|)+1",
                  tilt: "balanced",
                  rule: "Nat.succ_add",
                  note: "Both sides pull `+ 1` to the outside!"
                },
                {
                  id: "fl2",
                  buttonLabel: "Rewrite ih",
                  leftExpr: "(|xs|+|ys|)+1",
                  rightExpr: "(|xs|+|ys|)+1",
                  tilt: "balanced",
                  rule: "ih ✓",
                  note: "Substitutes `(xs ++ ys).length` via `ih` — QED!"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Generalizing Accumulators (`induction xs generalizing a`)",
        takeaway:
          "When proving properties of tail-recursive accumulators, `induction xs generalizing a` universally quantifies `a` in `ih` (`∀ a, ...`) so `ih` applies to the updated accumulator `a + x`!",
        analogy: {
          world: "Widening the Induction Hypothesis (`generalizing a`)",
          setting:
            "Without `generalizing a`, your quest inventory pins `ih` to one stale value `a` and gets stuck on `a + x`. Adding `generalizing a` upgrades `ih` to work for EVERY `a`!",
          icon: "quest",
          bridge: [
            { realLife: "Pinned stale IH (stuck!)", inLean: "induction xs", familiar: "Forgetting revert a in Coq" },
            { realLife: "Universally quantified IH", inLean: "induction xs generalizing a", familiar: "Coq generalize dependent a" },
            { realLife: "Specialize final goal", inLean: "sumAcc xs 0 = xs.sum", familiar: "Instantiate a := 0" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Stuck vs Widened IH Quest",
            caption:
              "Click through the 3 quest scenes below! Watch why plain `induction xs` gets stuck when the recursive call changes `a` to `a + x`, and how `generalizing a` unlocks the proof!",
            durationMs: 3100,
            highlightCode:
              "theorem sumAcc_eq (xs : List Nat) (a : Nat) : sumAcc xs a = a + xs.sum := by\n  induction xs generalizing a with\n  | nil => simp [sumAcc]\n  | cons x xs ih => simp [sumAcc, ih, Nat.add_assoc]",
            leanCheck:
              "def sumAccP1 : List Nat → Nat → Nat | [], a => a | x :: xs, a => sumAccP1 xs (a + x)\ntheorem sumAccP1_eq (xs : List Nat) (a : Nat) : sumAccP1 xs a = a + xs.sum := by\n  induction xs generalizing a with\n  | nil => simp [sumAccP1]\n  | cons x xs ih => simp [sumAccP1, ih, Nat.add_assoc]",
            funTip:
              "Click all 3 scenes in the Tactic Quest — `generalizing a` is the #1 technique connecting Interlude 2 to Ch. 9 tail-recursion proofs!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "Why generalizing a Unlocks Accumulator Proofs",
              scenes: [
                {
                  id: "gq1",
                  triggerLabel: "1. Stuck IH",
                  contextItems: [
                    { name: "a", value: "fixed Nat", visible: true },
                    { name: "ih", value: "sumAcc xs a = a+s", visible: true, highlight: true }
                  ],
                  goalOrResult: "sumAcc xs (a+x) = a + (x+xs.sum)",
                  note: "STUCK! `ih : sumAcc xs a = a + xs.sum` only talks about `a`, NOT the updated accumulator `a + x`!"
                },
                {
                  id: "gq2",
                  triggerLabel: "2. generalizing a",
                  contextItems: [
                    { name: "a", value: "Nat", visible: true },
                    { name: "ih", value: "∀a, sumAcc = a+s", visible: true, highlight: true }
                  ],
                  goalOrResult: "ih (a + x) matches!",
                  note: "`generalizing a` puts `∀ a, sumAcc xs a = a + xs.sum` inside `ih` so we can instantiate it at `a + x`!"
                },
                {
                  id: "gq3",
                  triggerLabel: "3. simp Closes!",
                  contextItems: [
                    { name: "ih (a+x)", value: "(a+x) + xs.sum", visible: true, highlight: true },
                    { name: "add_assoc", value: "re-associates", visible: true }
                  ],
                  goalOrResult: "QED ✓",
                  note: "`simp [sumAcc, ih, Nat.add_assoc]` finishes the proof cleanly!"
                }
              ],
              initialScene: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Push the Generalized Chain",
            caption:
              "With `generalizing a`, each domino proves the invariant for ALL accumulator values `a` simultaneously!",
            durationMs: 2800,
            highlightCode:
              "induction xs generalizing a <;> simp [sumAcc, Nat.add_assoc, *]",
            leanCheck:
              "def sumAccP2 : List Nat → Nat → Nat | [], a => a | x :: xs, a => sumAccP2 xs (a + x)\ntheorem sumAccP2_eq (xs : List Nat) (a : Nat) : sumAccP2 xs a = a + xs.sum := by\n  induction xs generalizing a <;> simp [sumAccP2, Nat.add_assoc, *]",
            visual: {
              template: "domino-chain",
              title: "Generalized List-Accumulator Dominoes",
              baseLabel: "case nil: ∀ a, sumAcc [] a = a + 0",
              stepRule: "case cons: (∀ a, P xs a) ⇒ ∀ a, P (x :: xs) a",
              dominoes: [
                { label: "[]", note: "∀ a ✓", fallen: false, highlight: true },
                { label: "[x]", note: "uses a+x", fallen: false },
                { label: "[x,y]", note: "uses a+x+y", fallen: false },
                { label: "∀ a", note: "ALL xs, a!", fallen: false }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true,
              customStatus: {
                pushed: "Base (`[]`) + generalized step (`∀ a`) proved — holds for every list and every accumulator!",
                brokenBase: "Base `[]` missing — accumulator invariant never anchored!",
                brokenStep: "Without `generalizing a`, step cannot bridge `a` to `a + x`!"
              }
            }
          },
          {
            id: "p3",
            stepBadge: "3. Instantiate a := 0",
            caption:
              "Finally, instantiate the generalized theorem at `a := 0` to recover the exact top-level result `sumAcc xs 0 = xs.sum`!",
            durationMs: 2700,
            highlightCode:
              "example (xs : List Nat) : sumAcc xs 0 = xs.sum := by simp [sumAcc_eq]",
            leanCheck:
              "def sumAccP3 : List Nat → Nat → Nat | [], a => a | x :: xs, a => sumAccP3 xs (a + x)\ntheorem sumAccP3_eq (xs : List Nat) (a : Nat) : sumAccP3 xs a = a + xs.sum := by\n  induction xs generalizing a <;> simp [sumAccP3, Nat.add_assoc, *]\nexample (xs : List Nat) : sumAccP3 xs 0 = xs.sum := by simp [sumAccP3_eq]",
            visual: {
              template: "balance-scale",
              title: "Recovering the Base Accumulator (a := 0)",
              leftPan: { label: "Tail Sum", expr: "sumAcc xs 0", badge: "a = 0" },
              rightPan: { label: "Spec Sum", expr: "xs.sum", badge: "List.sum" },
              initialTilt: "balanced",
              stamp: "QED",
              steps: [
                {
                  id: "z1",
                  buttonLabel: "Apply sumAcc_eq",
                  leftExpr: "0 + xs.sum",
                  rightExpr: "xs.sum",
                  tilt: "balanced",
                  rule: "sumAcc_eq xs 0",
                  note: "Instantiates the generalized lemma at `a := 0`!"
                },
                {
                  id: "z2",
                  buttonLabel: "Simplify 0 +",
                  leftExpr: "xs.sum",
                  rightExpr: "xs.sum",
                  tilt: "balanced",
                  rule: "Nat.zero_add",
                  note: "Closes cleanly — verified for all `xs : List Nat`!"
                }
              ]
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
      "Passing a running accumulator in tail position lets Lean reliably eliminate tail calls into a blazing-fast single-frame loop — AND we can prove it matches the simple spec!",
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
        title: "Wobbling Plate Tower vs One Reusable Mixing Bowl!",
        takeaway:
          "Normal recursion piles up unfinished `+` chores like a wobbling tower of plates (`1 + (2 + (3 + ...))`). Tail recursion stirs everything into ONE reusable mixing bowl (`acc`) — zero stack growth, never overflows!",
        analogy: {
          world: "Wobbling Plate Tower vs One Reusable Mixing Bowl",
          setting:
            "Every time a function leaves extra work waiting AFTER a recursive call (`x + naiveSum xs`), the kitchen stacks another dirty plate. Make the recursive call the VERY LAST step, and the chef reuses ONE mixing bowl forever!",
          icon: "kitchen",
          bridge: [
            { realLife: "Waiting work stacks plates", inLean: "x + naiveSum xs" },
            { realLife: "Stir into one reusable bowl", inLean: "sumTail (x + acc) xs" },
            { realLife: "Last step = zero new plates", inLean: "Tail-call elimination" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Plate Tower vs One Bowl",
            caption:
              "Click through the steps below! Watch `naiveSum` stack a wobbling tower of waiting `+` plates (`1 → 2 → 3 → 4 → 5`), while `sumTail` reuses **1 Bowl** the entire time!",
            durationMs: 3200,
            highlightCode:
              "naiveSum [1, 2, 3, 4] → 1 + (2 + (3 + (4 + 0)))\nsumTail 0 [1, 2, 3, 4] → reuses 1 single bowl!",
            leanCheck:
              "def naiveSumB : List Nat → Nat | [] => 0 | x :: xs => x + naiveSumB xs\ndef sumTailB1 (acc : Nat) : List Nat → Nat | [] => acc | x :: xs => sumTailB1 (x + acc) xs\nexample : sumTailB1 0 [1, 2, 3, 4] = naiveSumB [1, 2, 3, 4] ∧ naiveSumB [1, 2, 3, 4] = 10 := ⟨rfl, rfl⟩",
            funTip:
              "Tap “Step →” below to watch the red plate tower wobble while the green mixing bowl stays calm at depth 1!",
            visual: {
              template: "kitchen-assembly",
              mode: "stack-vs-bowl",
              title: "Wobbling Plate Tower vs 1 Reusable Mixing Bowl",
              stations: [
                { id: "ts1", label: "Item 1", item: "acc = 1", status: "ok", note: "Naive holds `1 + ?` on plate 1; tail stirs `1` straight into the bowl!" },
                { id: "ts2", label: "Item 2", item: "acc = 3", status: "ok", note: "Naive stacks plate 2 (`2 + ?`); tail updates the SAME bowl to `3`!" },
                { id: "ts3", label: "Item 3", item: "acc = 6", status: "ok", note: "Naive stacks plate 3 (`3 + ?`); tail updates the SAME bowl to `6`!" },
                { id: "ts4", label: "Item 4", item: "acc = 10", status: "ok", note: "Naive wobbles at 4 plates deep; tail STILL uses just 1 bowl!" },
                { id: "ts5", label: "Done []", item: "return 10", status: "ok", note: "On a million items, the plate tower crashes — the single bowl finishes smoothly!" }
              ],
              comparison: {
                leftLabel: "Wobbling Plates",
                leftDepths: [1, 2, 3, 4, 5],
                leftNote: "Waiting `x + ...` piles up a brand-new plate for every single item!",
                rightLabel: "One Mixing Bowl",
                rightDepths: [1, 1, 1, 1, 1],
                rightNote: "Tail call stirs into `acc` first — reuses 1 bowl forever!"
              },
              interactiveStep: 3,
              hint: "Click any step or “Step →” to compare stack growth live!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Spot a True Tail Call!",
            caption:
              "To trust tail-call elimination, you must **reliably spot** when a call is truly last! Test 3 functions at the spotter gate below — any waiting `+` outside breaks it!",
            durationMs: 3000,
            highlightCode:
              "def revAcc (acc : List Nat) : List Nat → List Nat\n  | [] => acc | x :: xs => revAcc (x :: acc) xs  -- TRUE tail call!",
            leanCheck:
              "def revAccB (acc : List Nat) : List Nat → List Nat | [] => acc | x :: xs => revAccB (x :: acc) xs\nexample : revAccB [] [1, 2, 3] = [3, 2, 1] := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Spot the Tail-Recursive Calls!",
              gateRule: "Nothing may wait AFTER the recursive call finishes!",
              scannerLabel: "Tail-Call Spotter",
              visitors: [
                {
                  id: "tc1",
                  name: "sumTail a' xs",
                  badge: "Very Last Op ✓",
                  pass: true,
                  verdict: "Loops in 1 Bowl!",
                  reason: "Addition happens BEFORE the call — Lean turns this straight into a fast loop!"
                },
                {
                  id: "tc2",
                  name: "x + naiveSum",
                  badge: "x + Waits!",
                  pass: false,
                  verdict: "Grows Plate Stack",
                  reason: "`x +` has to wait on the stack until `naiveSum xs` returns!"
                },
                {
                  id: "tc3",
                  name: "revAcc a' xs",
                  badge: "Very Last Op ✓",
                  pass: true,
                  verdict: "1-Frame Reversal",
                  reason: "Builds `x :: acc` first, then jumps straight to `revAcc` with constant stack!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b3",
            stepBadge: "3. Feed the Single Bowl Live",
            caption:
              "Click different lists below to watch `sumTail` stir each number straight into `acc` inside ONE single frame!",
            durationMs: 2900,
            highlightCode:
              "def sumTail (acc : Nat) : List Nat → Nat\n  | [] => acc\n  | x :: xs => sumTail (x + acc) xs",
            leanCheck:
              "def sumTailB (acc : Nat) : List Nat → Nat | [] => acc | x :: xs => sumTailB (x + acc) xs\nexample : sumTailB 0 [1, 2, 3] = 6 ∧ sumTailB 0 [10, 20, 30] = 60 := ⟨rfl, rfl⟩",
            visual: {
              template: "function-pipe",
              machineName: "sumTail (1 Bowl!)",
              machineSignature: "acc → List Nat → Nat",
              input: { label: "acc=0, [1, 2, 3]", type: "1 Frame", stage: "consumed" },
              stages: [
                { label: "acc ← 0 + 1 = 1", sublabel: "tail jump!", active: false, role: "type" },
                { label: "acc ← 1 + 2 = 3", sublabel: "tail jump!", active: false, role: "type" },
                { label: "acc ← 3 + 3 = 6", sublabel: "reuses SAME bowl!", active: true, role: "value" }
              ],
              output: { label: "6", type: "Nat (1 frame!)", visible: true, role: "value" },
              interactiveInputs: [
                { label: "[1, 2, 3]", result: "6", note: "0 → 1 → 3 → 6 in 1 single frame!" },
                { label: "[10, 20, 30]", result: "60", note: "0 → 10 → 30 → 60 in 1 single frame!" },
                { label: "[]", result: "0", note: "Returns `acc` immediately!" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Tail Recursion Compiles Directly to a C `while` Loop!",
        takeaway:
          "Lean reliably compiles every tail-recursive function into an O(1)-stack `while` loop — AND lets you formally prove your fast loop equals the dead-simple spec!",
        analogy: {
          world: "Call-Stack Overflow vs Compiled C `while`-Loop Kitchen",
          setting:
            "In Java/Python deep recursion blows the call stack; in Lean, placing the recursive call in tail position compiles directly to a register-updating `while` loop!",
          icon: "kitchen",
          bridge: [
            { realLife: "Blowing call stack", inLean: "x + sSpec xs", familiar: "StackOverflowError" },
            { realLife: "Single loop register", inLean: "sFast (a + x) xs", familiar: "C / Java while loop" },
            { realLife: "Proved loop matches spec", inLean: "theorem sFast_eq", familiar: "Verified optimization" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Stack Frames vs 1 Register",
            caption:
              "Step through `[1, 2, 3, 4]` below! Watch non-tail `sSpec` push 4 stack frames while tail-recursive `sFast` overwrites ONE register just like a C `while` loop!",
            durationMs: 3000,
            highlightCode:
              "def sSpec : List Nat → Nat | [] => 0 | x :: xs => x + sSpec xs\ndef sFast (a : Nat) : List Nat → Nat | [] => a | x :: xs => sFast (a + x) xs",
            leanCheck:
              "def sSpecO : List Nat → Nat | [] => 0 | x :: xs => x + sSpecO xs\ndef sFastO (a : Nat) : List Nat → Nat | [] => a | x :: xs => sFastO (a + x) xs\nexample : sFastO 0 [1, 2, 3, 4] = sSpecO [1, 2, 3, 4] := rfl",
            funTip:
              "Click “Step →” below — Lean guarantees tail-call elimination so functional code runs at C `while`-loop speed!",
            visual: {
              template: "kitchen-assembly",
              mode: "stack-vs-bowl",
              title: "Call-Stack Frames vs Compiled while Loop",
              stations: [
                { id: "os1", label: "x = 1", item: "a = 1", status: "ok", note: "Non-tail pushes frame 1; tail updates register `a = 1` and jumps!" },
                { id: "os2", label: "x = 2", item: "a = 3", status: "ok", note: "Non-tail pushes frame 2; tail updates `a = 3` in same frame!" },
                { id: "os3", label: "x = 3", item: "a = 6", status: "ok", note: "Non-tail pushes frame 3; tail updates `a = 6` in same frame!" },
                { id: "os4", label: "x = 4", item: "a = 10", status: "ok", note: "O(n) stack frames vs O(1) constant stack!" }
              ],
              comparison: {
                leftLabel: "Call Stack Frames",
                leftDepths: [1, 2, 3, 4],
                leftNote: "Grows O(n) frames — risks `StackOverflowError` on huge lists!",
                rightLabel: "C while-Loop Var",
                rightDepths: [1, 1, 1, 1],
                rightNote: "Compiles to a plain `goto` / `while` loop in O(1) stack!"
              },
              interactiveStep: 3
            }
          },
          {
            id: "o2",
            stepBadge: "2. Tail-Position Verifier",
            caption:
              "Lean's TCO is reliable because tail position is syntactically crystal clear — test which functions compile to `while` loops at the gate below!",
            durationMs: 2800,
            highlightCode:
              "def countTail (acc : Nat) : List Nat → Nat\n  | [] => acc | _ :: xs => countTail (acc + 1) xs",
            leanCheck:
              "def countTailO (acc : Nat) : List Nat → Nat | [] => acc | _ :: xs => countTailO (acc + 1) xs\nexample : countTailO 0 [10, 20, 30] = 3 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Compiler Tail-Call Elimination Gate",
              gateRule: "Direct return of recursive call → compiles to O(1) `while` jump",
              scannerLabel: "TCO Checker",
              visitors: [
                {
                  id: "to1",
                  name: "countTail a'",
                  badge: "Tail Position",
                  pass: true,
                  verdict: "Compiled Loop",
                  reason: "Replaces current stack frame in place — identical to `while (xs)`!"
                },
                {
                  id: "to2",
                  name: "1 + count xs",
                  badge: "Outer + 1",
                  pass: false,
                  verdict: "Pushes Frame",
                  reason: "Must save return address to execute `1 +` after returning!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. Loop = Proved Spec",
            caption:
              "Best of both worlds: write the crystal-clear spec (`sSpec`) AND the fast tail loop (`sFast`), then formally prove `sFast 0 xs = sSpec xs`!",
            durationMs: 2800,
            highlightCode:
              "theorem sFast_eq (xs : List Nat) : sFast 0 xs = sSpec xs := by simp [sFast_gen]",
            leanCheck:
              "def sSpecO3 : List Nat → Nat | [] => 0 | x :: xs => x + sSpecO3 xs\ndef sFastO3 (a : Nat) : List Nat → Nat | [] => a | x :: xs => sFastO3 (a + x) xs\ntheorem sFastO3_gen (xs : List Nat) (a : Nat) : sFastO3 a xs = a + sSpecO3 xs := by\n  induction xs generalizing a with\n  | nil => simp [sFastO3, sSpecO3]\n  | cons x xs ih => simp [sFastO3, sSpecO3, ih, Nat.add_assoc]\ntheorem sFastO3_eq (xs : List Nat) : sFastO3 0 xs = sSpecO3 xs := by simp [sFastO3_gen]",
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
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Strict Accumulators + Perceus In-Place Reuse",
        takeaway:
          "In strict Lean, accumulator-passing tail recursion (`revAcc`, `foldl`) turns O(n²)/O(n)-stack code into O(n)-time, O(1)-stack loops — amplified by Perceus RC in-place updates!",
        analogy: {
          world: "Strict Accumulator Bowl + Perceus Reuse Bench",
          setting:
            "Without laziness hiding stack frames on the heap, reliable TCO (`revAcc (x :: acc) xs`) is essential for linear-time functional code — and unique RC = 1 values update in place!",
          icon: "kitchen",
          bridge: [
            { realLife: "Linear O(1)-stack bowl", inLean: "revAcc (x :: acc) xs", familiar: "OCaml / Scheme TCO" },
            { realLife: "Strict left fold", inLean: "xs.foldl (· + ·) 0", familiar: "Haskell foldl'" },
            { realLife: "Unique RC in-place reuse", inLean: "Perceus RC = 1", familiar: "Functional-but-in-place" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Quadratic Stack vs O(1) Bowl",
            caption:
              "Step through reversing `[1, 2, 3, 4]` below: naive `xs.reverse ++ [x]` stacks frames AND copies quadratic tails, while tail-recursive `revAcc (x :: acc) xs` runs in O(n) time and 1 frame!",
            durationMs: 3000,
            highlightCode:
              "def revAcc (acc : List α) : List α → List α\n  | [] => acc | x :: xs => revAcc (x :: acc) xs",
            leanCheck:
              "def revAccF (acc : List α) : List α → List α | [] => acc | x :: xs => revAccF (x :: acc) xs\nexample : revAccF [] [1, 2, 3] = [3, 2, 1] := rfl",
            funTip:
              "Step through below — notice how `revAcc` builds the reversed list directly on the way down with zero stack unwinding!",
            visual: {
              template: "kitchen-assembly",
              mode: "stack-vs-bowl",
              title: "Naive reverse ++ [x] vs Tail revAcc",
              stations: [
                { id: "fr1", label: "x = 1", item: "[1]", status: "ok", note: "Pushes `1` onto `acc` in O(1) and tail-jumps!" },
                { id: "fr2", label: "x = 2", item: "[2, 1]", status: "ok", note: "Pushes `2` onto `acc` — still 1 stack frame!" },
                { id: "fr3", label: "x = 3", item: "[3, 2, 1]", status: "ok", note: "Pushes `3` onto `acc` — linear time, constant stack!" },
                { id: "fr4", label: "x = 4", item: "[4,3,2,1]", status: "ok", note: "Done in 4 cons cells instead of quadratic `++` copies!" }
              ],
              comparison: {
                leftLabel: "xs.reverse ++ [x]",
                leftDepths: [1, 2, 3, 4],
                leftNote: "O(n) call stack AND O(n²) repeated list copies!",
                rightLabel: "revAcc (x::acc)",
                rightDepths: [1, 1, 1, 1],
                rightNote: "O(n) time and O(1) stack via reliable tail-call elimination!"
              },
              interactiveStep: 2
            }
          },
          {
            id: "f2",
            stepBadge: "2. Tail-Call Eligibility Gate",
            caption:
              "Because constructors like `x :: ...` run AFTER the recursive call, `x :: map f xs` is NOT a tail call (whereas `revAcc` and `foldl` ARE) — test both below!",
            durationMs: 2800,
            highlightCode:
              "example : [1, 2, 3].foldl (· + ·) 0 = 6 := rfl",
            leanCheck:
              "example : [1, 2, 3].foldl (· + ·) 0 = 6 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Strict FP Tail-Position Gate",
              gateRule: "Recursive call must be the outermost expression (no enclosing `::` or `+`)",
              scannerLabel: "Tail Position",
              visitors: [
                {
                  id: "fp1",
                  name: "revAcc a' xs",
                  badge: "Tail Jump ✓",
                  pass: true,
                  verdict: "Eliminated!",
                  reason: "Outermost call is `revAcc` itself — guaranteed O(1) stack!"
                },
                {
                  id: "fp2",
                  name: "f x :: map xs",
                  badge: "Outer :: !",
                  pass: false,
                  verdict: "Grows Stack",
                  reason: "Enclosing `::` runs after `map f xs` returns (not tail position)!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. Perceus RC Reuse Lab",
            caption:
              "Pair tail-call elimination with Lean's Perceus reference counting: toggle `RC = 1` vs `RC = 2` below to see how unique arrays/lists even mutate IN PLACE!",
            durationMs: 2900,
            highlightCode: "example : [1, 2, 3].reverse = [3, 2, 1] := rfl",
            leanCheck: "example : [1, 2, 3].reverse = [3, 2, 1] := rfl",
            visual: {
              template: "memory-lab",
              mode: "refcount",
              title: "Perceus RC = 1 Reuse + Tail Calls",
              cells: ["1", "2", "3", "4"],
              mutateIndex: 1,
              mutateValue: "99",
              defaultShared: false,
              callout: "Tail recursion eliminates stack growth AND RC = 1 eliminates heap allocations!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Verified Optimization via Strengthened Invariant + `@[csimp]`",
        takeaway:
          "Proving `fast a xs = a + spec xs` by `induction xs generalizing a` lets you write effortless proofs against `spec` while executing `fast` at O(1)-stack speed via `@[csimp]`!",
        analogy: {
          world: "Loop-Invariant Balance Scale & `@[csimp]` Swap",
          setting:
            "Keep `spec` ultra-simple for algebraic proofs, write `fast` in tail position for O(1)-stack execution, and balance both via a strengthened invariant `fast a xs = a + spec xs`!",
          icon: "scale",
          bridge: [
            { realLife: "Loop invariant balance", inLean: "fast a xs = a + spec xs", familiar: "Strengthened IH" },
            { realLife: "Easy spec vs O(1) loop", inLean: "spec vs fast", familiar: "Verified refinement" },
            { realLife: "Compiler verified swap", inLean: "@[csimp]", familiar: "Codegen replacement lemma" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Strengthened Invariant Scale",
            caption:
              "Generalizing `a` exposes the exact loop invariant `fast a xs = a + spec xs` — click through the inductive step on the balance scale below!",
            durationMs: 3000,
            highlightCode:
              "theorem fast_inv (xs : List Nat) (a : Nat) : fast a xs = a + spec xs := by\n  induction xs generalizing a <;> simp [fast, spec, Nat.add_assoc, *]",
            leanCheck:
              "def specP1 : List Nat → Nat | [] => 0 | x :: xs => x + specP1 xs\ndef fastP1 (a : Nat) : List Nat → Nat | [] => a | x :: xs => fastP1 (a + x) xs\ntheorem fastP1_inv (xs : List Nat) (a : Nat) : fastP1 a xs = a + specP1 xs := by\n  induction xs generalizing a <;> simp [fastP1, specP1, Nat.add_assoc, *]",
            funTip:
              "Click both steps on the scale — notice `Nat.add_assoc` bridges `(a + x) + spec xs` to `a + (x + spec xs)`!",
            visual: {
              template: "balance-scale",
              title: "Strengthened Loop Invariant Balance",
              leftPan: { label: "Tail Fast", expr: "fast a (x::xs)", badge: "O(1) Stack" },
              rightPan: { label: "Spec Sum", expr: "a+spec (x::xs)", badge: "Easy Spec" },
              initialTilt: "balanced",
              stamp: "∀ a, Inv ✓",
              steps: [
                {
                  id: "ti1",
                  buttonLabel: "Unfold + IH",
                  leftExpr: "(a + x)+spec xs",
                  rightExpr: "a + (x+spec xs)",
                  tilt: "balanced",
                  rule: "ih (a + x)",
                  note: "Unfolds `fast` to `fast (a + x) xs`, then rewrites using generalized `ih`!"
                },
                {
                  id: "ti2",
                  buttonLabel: "Nat.add_assoc",
                  leftExpr: "a + (x+spec xs)",
                  rightExpr: "a + (x+spec xs)",
                  tilt: "balanced",
                  rule: "add_assoc ✓",
                  note: "Associativity balances both pans identically — QED!"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Spec Depth vs Compiled Loop",
            caption:
              "Step through below! You reason mathematically over the clean recursive `spec`, while compiled code swaps in the O(1)-stack tail loop!",
            durationMs: 2800,
            highlightCode:
              "example : [1, 2, 3, 4].foldl (· + ·) 0 = [1, 2, 3, 4].sum := rfl",
            leanCheck:
              "example : [1, 2, 3, 4].foldl (· + ·) 0 = [1, 2, 3, 4].sum := rfl",
            visual: {
              template: "kitchen-assembly",
              mode: "stack-vs-bowl",
              title: "Proof-Friendly Spec vs @[csimp] Fast Loop",
              stations: [
                { id: "ps1", label: "Step 1", item: "inv holds", status: "ok", note: "Spec unfolds structurally; fast loop updates accumulator `a`!" },
                { id: "ps2", label: "Step 2", item: "inv holds", status: "ok", note: "`fast_inv` guarantees identical semantics at every step!" },
                { id: "ps3", label: "Step 3", item: "inv holds", status: "ok", note: "Proofs stay simple on `spec`; runtime stays O(1) stack on `fast`!" },
                { id: "ps4", label: "Step 4", item: "QED + O(1)", status: "ok", note: "Zero tension between clean specs and C-speed execution!" }
              ],
              comparison: {
                leftLabel: "Spec (Easy Proof)",
                leftDepths: [1, 2, 3, 4],
                leftNote: "Trivial structural equations for `simp` and proofs!",
                rightLabel: "Fast (@[csimp])",
                rightDepths: [1, 1, 1, 1],
                rightNote: "O(1)-stack compiled loop proved extensionally equal!"
              },
              interactiveStep: 3
            }
          },
          {
            id: "p3",
            stepBadge: "3. Recover Base Equivalence",
            caption:
              "Setting `a := 0` yields `fast 0 xs = spec xs` — the exact theorem shape `@[csimp]` needs to transparently upgrade compiled calls!",
            durationMs: 2700,
            highlightCode:
              "example (xs : List Nat) : fast 0 xs = spec xs := by simp [fast_inv]",
            leanCheck:
              "def specP3 : List Nat → Nat | [] => 0 | x :: xs => x + specP3 xs\ndef fastP3 (a : Nat) : List Nat → Nat | [] => a | x :: xs => fastP3 (a + x) xs\ntheorem fastP3_inv (xs : List Nat) (a : Nat) : fastP3 a xs = a + specP3 xs := by\n  induction xs generalizing a <;> simp [fastP3, specP3, Nat.add_assoc, *]\nexample (xs : List Nat) : fastP3 0 xs = specP3 xs := by simp [fastP3_inv]",
            visual: {
              template: "balance-scale",
              title: "Top-Level Spec = Fast Equivalence",
              leftPan: { label: "Fast Impl", expr: "fast 0 xs", badge: "O(1) Loop" },
              rightPan: { label: "Simple Spec", expr: "spec xs", badge: "Proof Target" },
              initialTilt: "balanced",
              stamp: "csimp Ready",
              steps: [
                {
                  id: "cs1",
                  buttonLabel: "Use fast_inv",
                  leftExpr: "0 + spec xs",
                  rightExpr: "spec xs",
                  tilt: "balanced",
                  rule: "fast_inv xs 0",
                  note: "Specializes the strengthened invariant at `a := 0`!"
                },
                {
                  id: "cs2",
                  buttonLabel: "Eliminate 0 +",
                  leftExpr: "spec xs",
                  rightExpr: "spec xs",
                  tilt: "balanced",
                  rule: "Nat.zero_add",
                  note: "Proves `fast 0 = spec` — safe for `@[csimp]` replacement!"
                }
              ]
            }
          }
        ]
      }
    }
  }
];
