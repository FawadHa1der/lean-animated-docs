import type { ParagraphExplanation } from "@lad/core";

/**
 * 16 high-density FPIL concepts deeply upgraded with real-life analogy frames,
 * 3-step arcs with step badges, 4-persona funTips, and interactive SVG worlds.
 */
export const FPIL_DENSE_CONCEPTS: readonly ParagraphExplanation[] = [
  {
    "id": "fpil-dense-type-inference",
    "conceptTag": "Type Inference & ?m",
    "summary": "Lean fills in missing types like a detective solving Sudoku — when two clues are missing at once, it prints `?m` (a metavariable) asking you for one concrete type annotation!",
    "defaultPersona": "beginner",
    "anchor": {
      "book": "fpil",
      "pagePath": "Getting-to-Know-Lean/Additional-Conveniences/",
      "sectionId": "type-inference",
      "quoteExact": "In general, messages that say something like “failed to infer” or that mention metavariables",
      "fallbackIndex": 1
    },
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Solving Sudoku Clues (`?m` Metavariables)",
        "takeaway": "A metavariable (`?m.12`) isn't scary — it's literally a blank Sudoku square waiting for ONE type hint like `([] : List Nat)`!",
        "steps": [
          {
            "id": "b1",
            "caption": "Click each expression below to see when Lean can deduce the blank `?m` box vs when it asks you for a hint!",
            "durationMs": 2900,
            "highlightCode": "def emptyNats : List Nat := []   -- hint solves ?m := Nat!",
            "leanCheck": "def emptyNats : List Nat := []\nexample : emptyNats.length = 0 := rfl",
            "funTip": "See `?m` in an error? Give Lean ONE type annotation (`: Nat`, `: List String`) and watch it vanish!",
            "visual": {
              "template": "dependent-dial",
              "title": "TYPE DETECTIVE CLUE BOARD",
              "signature": "[] : List ?m",
              "inputParam": "What you write",
              "promptHint": "Click each expression to see if Lean solves `?m`!",
              "cases": [
                {
                  "id": "ti-1",
                  "inputValue": "[1, 2, 3]",
                  "inputBadge": "clues inside",
                  "resultingType": "List Nat ✓",
                  "sampleOutput": "?m solved → Nat!",
                  "note": "Numbers inside give Lean enough clues to solve `?m := Nat`!",
                  "role": "value",
                  "selected": true
                },
                {
                  "id": "ti-2",
                  "inputValue": "[]",
                  "inputBadge": "no clues!",
                  "resultingType": "List ?m (Stuck!)",
                  "sampleOutput": "failed to infer metavariable ?m",
                  "note": "An empty list could hold numbers, strings, or cats — Lean won't guess blindly!",
                  "role": "effect"
                },
                {
                  "id": "ti-3",
                  "inputValue": "([] : List String)",
                  "inputBadge": "1 hint",
                  "resultingType": "List String ✓",
                  "sampleOutput": "?m solved → String!",
                  "note": "Adding ONE `: List String` hint solves the blank square instantly!",
                  "role": "type"
                }
              ]
            },
            "stepBadge": "1. Everyday Picture"
          },
          {
            "id": "b2",
            "caption": "Lean propagates your hint everywhere automatically — even function parameter types like `fun x => x + 1`!",
            "durationMs": 2700,
            "highlightCode": "def addOne := fun x => x + 1  -- `+ 1` implies `x : Nat`!",
            "leanCheck": "def addOneInf := fun x => x + 1\nexample : addOneInf 4 = 5 := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "PROPAGATING TYPE CLUES",
              "steps": [
                {
                  "id": "ti-s1",
                  "actionLabel": "fun x => x + 1",
                  "ruleNote": "Initially `x : ?m` is unknown.",
                  "beforeExpr": "fun (x : ",
                  "focusExpr": "?m",
                  "afterExpr": ") => x + 1",
                  "status": "start",
                  "selected": true
                },
                {
                  "id": "ti-s2",
                  "actionLabel": "See `+ 1`",
                  "ruleNote": "Default literal `1 : Nat` unifies `?m =?= Nat`!",
                  "beforeExpr": "fun (x : ",
                  "focusExpr": "Nat",
                  "afterExpr": ") => x + 1 ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "2. Play With Clues"
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Test the bouncer gate! Expressions with enough clues pass immediately, while a totally blank `[]` gets paused cleanly until you add ONE hint!",
            "durationMs": 2800,
            "highlightCode": "#check ([] : List Nat)  -- solved!\n#check [\"oak\"]          -- solved from \"oak\"!",
            "leanCheck": "#guard_msgs (drop error) in def badEmptyB3 := []\nexample : ([] : List Nat).isEmpty = true := rfl",
            "visual": {
              "template": "bouncer-gate",
              "title": "CLUE CHECKER GATE",
              "gateRule": "Every `?m` blank must have a concrete clue",
              "scannerLabel": "Infer Check",
              "visitors": [
                {
                  "id": "v1",
                  "name": "[\"oak\", \"pine\"]",
                  "badge": "String clues",
                  "pass": true,
                  "verdict": "SOLVED",
                  "reason": "Lean deduces List String immediately!"
                },
                {
                  "id": "v2",
                  "name": "def xs := []",
                  "badge": "Zero clues!",
                  "pass": false,
                  "verdict": "STUCK ?m",
                  "reason": "Empty list could be any type — add `: List Nat`!"
                }
              ],
              "activeVisitor": 0
            }
          }
        ],
        "analogy": {
          "world": "Sudoku Type Detective",
          "setting": "Lean fills in missing types from nearby clues — when a square like `[]` has zero clues, Lean draws `?m` and asks you for ONE concrete hint!",
          "icon": "lens",
          "bridge": [
            {
              "realLife": "Blank Sudoku square",
              "inLean": "Metavariable `?m`"
            },
            {
              "realLife": "Neighboring number clues",
              "inLean": "`[1, 2, 3]` → `List Nat`"
            },
            {
              "realLife": "Giving one hint",
              "inLean": "`([] : List String)`"
            }
          ]
        }
      },
      "oop": {
        "kind": "scene",
        "title": "Like `var` / `auto` Inference When `[]` Has No Element Type",
        "takeaway": "Just as TypeScript flags `const xs = []` (`never[]` / implicit `any`) and C# rejects `var xs = new();`, Lean prints `?m` whenever bidirectional inference lacks a concrete type anchor.",
        "steps": [
          {
            "id": "o1",
            "caption": "Adding a return type annotation on `def` gives Lean's bidirectional checker the target type top-down!",
            "durationMs": 2800,
            "highlightCode": "def emptyStrings : List String := []",
            "leanCheck": "def emptyStringsOop : List String := []\nexample : emptyStringsOop = [] := rfl",
            "visual": {
              "template": "mental-bridge",
              "fromLang": "TypeScript / C#",
              "toLang": "Lean 4 Inference",
              "fromCode": "const xs = []; // ambiguous!\nconst xs: string[] = []; // crystal clear!",
              "toCode": "def xs := []              -- error: ?m\ndef xs : List String := [] -- solved!",
              "mappings": [
                {
                  "fromTerm": "Cannot infer type argument",
                  "toTerm": "metavariable ?m",
                  "note": "Unsolved unification placeholder",
                  "active": true
                },
                {
                  "fromTerm": ": string[] annotation",
                  "toTerm": ": List String",
                  "note": "Anchors bidirectional inference top-down"
                }
              ]
            },
            "stepBadge": "1. OOP Contrast",
            "funTip": "Annotating the return type on `def` flows DOWN into `[]`, `none`, and numeric literals automatically!"
          },
          {
            "id": "o2",
            "caption": "Test how bidirectional clues solve `?m` cleanly.",
            "durationMs": 2600,
            "highlightCode": "def double (x : Nat) := x * 2",
            "leanCheck": "def doubleOop (x : Nat) := x * 2\nexample : doubleOop 6 = 12 := rfl",
            "visual": {
              "template": "dependent-dial",
              "title": "BIDIRECTIONAL TYPE CLUES",
              "signature": "def f := expr",
              "inputParam": "Annotation",
              "cases": [
                {
                  "id": "oi-1",
                  "inputValue": "def f x := x",
                  "resultingType": "Ambiguous `?m → ?m`",
                  "sampleOutput": "Needs parameter type",
                  "note": "No clue about what `x` is!",
                  "role": "effect",
                  "selected": true
                },
                {
                  "id": "oi-2",
                  "inputValue": "def f (x : Nat) := x + 2",
                  "resultingType": "Nat → Nat ✓",
                  "sampleOutput": "Return type inferred!",
                  "note": "Input type `Nat` propagates to return type automatically.",
                  "role": "value"
                }
              ]
            },
            "stepBadge": "2. Play With It"
          },
          {
            "id": "o3",
            "stepBadge": "3. In Lean 4",
            "caption": "Watch top-down expected types unlock overloaded `none` and `[]` with zero redundant inner annotations!",
            "durationMs": 2800,
            "highlightCode": "def maybePort : Option Nat := none  -- top-down type solves `?m`!",
            "leanCheck": "def maybePortO3 : Option Nat := none\nexample : maybePortO3.isNone = true := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "function",
              "title": "TOP-DOWN TYPE ANCHOR",
              "machineLabel": "Expected Type Flow",
              "slots": [
                {
                  "id": "s1",
                  "coinLabel": ": Option Nat",
                  "outputLabel": "none : Option Nat",
                  "outputType": "Solved ✓",
                  "chuteShape": "capsule",
                  "note": "Return annotation flows down into `none`!"
                },
                {
                  "id": "s2",
                  "coinLabel": ": Array Int",
                  "outputLabel": "#[] : Array Int",
                  "outputType": "Solved ✓",
                  "chuteShape": "box",
                  "note": "No need to repeat `: Int` inside `#[]`!"
                }
              ],
              "activeSlot": 0
            }
          }
        ],
        "analogy": {
          "world": "Bidirectional `var` / `auto` Inference",
          "setting": "Like TypeScript flagging `const xs = []` or C# rejecting `var xs = new()`, Lean prints `?m` whenever neither side anchors the element type.",
          "icon": "lens",
          "bridge": [
            {
              "realLife": "Unconstrained `[]`",
              "inLean": "`?m` metavariable",
              "familiar": "TS `never[]` / C# `var` error"
            },
            {
              "realLife": "Return-type anchor",
              "inLean": "`def xs : List String := []`",
              "familiar": "Top-down type flow"
            },
            {
              "realLife": "Argument-type anchor",
              "inLean": "`def f (x : Nat) := x * 2`",
              "familiar": "Bottom-up inference"
            }
          ]
        }
      },
      "fp": {
        "kind": "scene",
        "title": "Bidirectional Elaboration vs Hindley-Milner Principal Types",
        "takeaway": "Unlike Haskell's HM inference (which invents `forall a. [a]`), Lean uses dependent bidirectional elaboration: top-level declarations expect explicit polymorphism `{α : Type}` rather than silently leaving unsolved metavariables `?m`.",
        "steps": [
          {
            "id": "f1",
            "caption": "Dependent types make full HM inference undecidable — so Lean propagates expected types DOWN and synthesizes types UP, flagging unsolved `?m` loudly.",
            "durationMs": 2900,
            "highlightCode": "def id' {α : Type} (x : α) : α := x",
            "leanCheck": "def idFp {α : Type} (x : α) : α := x\nexample : idFp true = true := rfl",
            "visual": {
              "template": "mental-bridge",
              "fromLang": "Haskell (Hindley-Milner)",
              "toLang": "Lean 4 Bidirectional",
              "fromCode": "empty = []  -- inferred :: [a]\nid' x = x   -- inferred :: a -> a",
              "toCode": "def empty {α} : List α := []\ndef id' {α} (x : α) : α := x",
              "mappings": [
                {
                  "fromTerm": "Auto-generalized `a`",
                  "toTerm": "Explicit `{α}` (or autoImplicit)",
                  "note": "Clear signatures avoid accidental polymorphism",
                  "active": true
                },
                {
                  "fromTerm": "Ambiguous type var",
                  "toTerm": "Unsolved metavariable `?m`",
                  "note": "Supply expected type or `@f T`"
                }
              ]
            },
            "stepBadge": "1. HM vs Bidirectional",
            "funTip": "Whenever overloaded `pure x` or `0` stalls on `?m`, put ONE expected-type annotation on the outside — bidirectional checking propagates it inward!"
          },
          {
            "id": "f2",
            "caption": "Expected types flow top-down into overloaded literals (`0`, `[]`, `pure`) so type-class synthesis knows which instance to pick!",
            "durationMs": 2600,
            "highlightCode": "def zeroInt : Int := 0  -- selects OfNat Int 0!",
            "leanCheck": "def zeroIntFp : Int := 0\nexample : zeroIntFp = 0 := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "bi-1",
                  "label": "Expected: Int",
                  "typeBadge": "Top-down",
                  "value": "Flows into `0`",
                  "role": "type"
                },
                {
                  "id": "bi-2",
                  "label": "OfNat Int 0",
                  "typeBadge": "Synthesized",
                  "value": "Int.ofNat 0 ✓",
                  "role": "value",
                  "highlight": true
                }
              ],
              "arrows": [
                {
                  "from": "bi-1",
                  "to": "bi-2",
                  "label": "guides TC search"
                }
              ]
            },
            "stepBadge": "2. Type-Class Flow"
          },
          {
            "id": "f3",
            "stepBadge": "3. Play With It",
            "caption": "Feed different outer type annotations into `pure 42` in the vending machine — watch expected types steer `Pure` synthesis cleanly!",
            "durationMs": 2800,
            "highlightCode": "(pure 42 : Option Nat)  -- some 42\n(pure 42 : Except String Nat) -- .ok 42",
            "leanCheck": "example : (pure 42 : Option Nat) = some 42 := rfl\nexample : (pure 42 : Except String Nat) = .ok 42 := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "BIDIRECTIONAL pure 42",
              "machineLabel": "Expected M → Pure M",
              "slots": [
                {
                  "id": "fs1",
                  "coinLabel": ": Option Nat",
                  "outputLabel": "some 42",
                  "outputType": "Pure Option",
                  "chuteShape": "capsule",
                  "note": "Top-down Option selects instPureOption!"
                },
                {
                  "id": "fs2",
                  "coinLabel": ": Except String Nat",
                  "outputLabel": "Except.ok 42",
                  "outputType": "Pure Except",
                  "chuteShape": "box",
                  "note": "Top-down Except selects instPureExcept!"
                }
              ],
              "activeSlot": 0
            }
          }
        ],
        "analogy": {
          "world": "Bidirectional Dependent Elaboration",
          "setting": "Full Hindley-Milner inference is undecidable with dependent types — Lean flows expected types down and synthesizes terms up, catching unsolved `?m` loudly.",
          "icon": "lens",
          "bridge": [
            {
              "realLife": "Expected type ↓",
              "inLean": "Checking mode",
              "familiar": "Bidirectional type checking"
            },
            {
              "realLife": "Inferred type ↑",
              "inLean": "Synthesis mode",
              "familiar": "Bottom-up elaboration"
            },
            {
              "realLife": "Explicit poly",
              "inLean": "`def empty {α} : List α := []`",
              "familiar": "Beats accidental HM poly"
            }
          ]
        }
      },
      "prover": {
        "kind": "scene",
        "title": "Elaboration Metavariables (`?m`) & Delayed Constraint Solving",
        "takeaway": "Metavariables (`?m`) represent unresolved unification holes during Lean 4 elaboration (just like Coq evars `?x`). Postponed constraints must all resolve before the kernel receives the term.",
        "steps": [
          {
            "id": "p1",
            "caption": "Lean's kernel NEVER sees `?m` — every metavariable must be assigned by unification or tactic synthesis before checking succeeds.",
            "durationMs": 2800,
            "highlightCode": "example : ([] : List Nat).isEmpty = true := rfl",
            "leanCheck": "example : ([] : List Nat).isEmpty = true := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "EVAR / METAVARIABLE RESOLUTION",
              "steps": [
                {
                  "id": "pi-1",
                  "actionLabel": "Elaborate `[]`",
                  "ruleNote": "Creates metavariable `?u` and `?α : Type ?u`.",
                  "beforeExpr": "@List.nil ",
                  "focusExpr": "?α",
                  "afterExpr": "",
                  "status": "start",
                  "selected": true
                },
                {
                  "id": "pi-2",
                  "actionLabel": "Unify w/ `: List Nat`",
                  "ruleNote": "Assigns `?α := Nat`, `?u := 0` before kernel typecheck!",
                  "beforeExpr": "@List.nil ",
                  "focusExpr": "Nat",
                  "afterExpr": " ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "1. Evar Resolution",
            "funTip": "Type `_` intentionally when you WANT Lean to synthesize a term (or tell you the expected type in an error message)!"
          },
          {
            "id": "p2",
            "caption": "Using `(_ : TargetType)` or explicit `@const T` pins stubborn metavariables cleanly.",
            "durationMs": 2600,
            "highlightCode": "example : (@List.nil Nat).length = 0 := rfl",
            "leanCheck": "example : (@List.nil Nat).length = 0 := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "pm-1",
                  "label": "?m unsolved",
                  "typeBadge": "Elaborator",
                  "value": "Postponed constraint",
                  "role": "effect"
                },
                {
                  "id": "pm-2",
                  "label": "Kernel Term",
                  "typeBadge": "0 metavars",
                  "value": "100% closed & explicit",
                  "role": "proof",
                  "highlight": true
                }
              ],
              "arrows": [
                {
                  "from": "pm-1",
                  "to": "pm-2",
                  "label": "unify / annotate"
                }
              ]
            },
            "stepBadge": "2. Kernel Boundary"
          },
          {
            "id": "p3",
            "stepBadge": "3. Play With It",
            "caption": "Inspect the scope curtain comparing the elaborator's working state (`?u`, `?α`) against the final zero-metavariable kernel term!",
            "durationMs": 2800,
            "highlightCode": "example : @List.length Nat [] = 0 := rfl",
            "leanCheck": "example : @List.length Nat [] = 0 := rfl",
            "visual": {
              "template": "scope-curtain",
              "mode": "curtain",
              "title": "ELABORATOR VS KERNEL VIEW",
              "scenes": [
                {
                  "id": "sc1",
                  "triggerLabel": "Elaborator",
                  "focusedExpr": "@List.nil.{?u} ?α",
                  "contextItems": [
                    {
                      "name": "?α",
                      "value": "Waiting for constraint",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Postponed",
                  "note": "Holes stay open while surrounding constraints gather."
                },
                {
                  "id": "sc2",
                  "triggerLabel": "Kernel",
                  "focusedExpr": "@List.nil.{0} Nat",
                  "contextItems": [
                    {
                      "name": "Closed",
                      "value": "0 metavars!",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Verified ✓",
                  "note": "Kernel checks only completely instantiated terms!"
                }
              ],
              "initialScene": 0
            }
          }
        ],
        "analogy": {
          "world": "Elaborator Metavariables vs Pure Kernel",
          "setting": "Metavariables (`?m`) exist ONLY during elaboration (like Coq evars `?x`); the kernel only ever receives 100% closed terms with zero holes.",
          "icon": "lens",
          "bridge": [
            {
              "realLife": "Unification hole",
              "inLean": "`?m` metavariable",
              "familiar": "Coq evar `?x`"
            },
            {
              "realLife": "Delayed constraint",
              "inLean": "Postponed TC / unify",
              "familiar": "Elaborator queue"
            },
            {
              "realLife": "Closed kernel term",
              "inLean": "0 metavariables",
              "familiar": "Kernel invariant"
            }
          ]
        }
      }
    }
  },
  {
    "id": "fpil-dense-nested-actions",
    "conceptTag": "Nested ← Actions",
    "summary": "Writing `(← getNumA)` inside an `if` lifts `getNumA` ABOVE the `if` inside the enclosing `do` block — so its side effects ALWAYS run before the `if` even checks the condition!",
    "defaultPersona": "beginner",
    "anchor": {
      "book": "fpil",
      "pagePath": "Hello___-World___/Additional-Conveniences/",
      "sectionId": "nested-actions",
      "quoteExact": "It is important to remember, however, that nested actions are only a shorter notation for IO actions",
      "fallbackIndex": 0
    },
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "The Sneaky Elevator: `(← action)` Rides UP Before `if`!",
        "takeaway": "Nested `←` is a shortcut that HOISTS the action to the top of the current statement! If you put `(← getB)` in an `else` branch WITHOUT its own `do`, it runs EVEN WHEN the `if` was true!",
        "steps": [
          {
            "id": "b1",
            "caption": "Click each step to watch Lean hoist `(← getB)` UP above the `if` — surprising! Putting `do` inside `else` keeps it on the right floor!",
            "durationMs": 3100,
            "highlightCode": "-- Hoisted! Runs BOTH getA AND getB:\nif (← getA) == 5 then pure 0 else (← getB)\n-- Safe! Wrap branch in `do`:\nif (← getA) == 5 then pure 0 else do getB",
            "leanCheck": "def demoNested (a b : Option Nat) : Option Nat := do\n  if (← a) == 5 then pure 0 else b\nexample : demoNested (some 5) none = some 0 := rfl",
            "funTip": "Rule of thumb: `(← ...)` lifts to the nearest surrounding `do` block!",
            "visual": {
              "template": "rewrite-lens",
              "title": "HOW LEAN HOISTS NESTED `←`",
              "goalBadge": "Nearest enclosing `do`!",
              "promptHint": "Click to see where `(← getB)` actually executes!",
              "steps": [
                {
                  "id": "na0",
                  "actionLabel": "You wrote",
                  "ruleNote": "Looks like `getB` only runs in the `else` branch...",
                  "beforeExpr": "if (← getA) == 5 then pure 0 else ",
                  "focusExpr": "pure (← getB)",
                  "afterExpr": "",
                  "status": "start",
                  "selected": true
                },
                {
                  "id": "na1",
                  "actionLabel": "Lean hoists ↑!",
                  "ruleNote": "Surprise! No `do` inside `else`, so BOTH `getA` and `getB` run BEFORE `if`!",
                  "beforeExpr": "let a ← getA; ",
                  "focusExpr": "let b ← getB;",
                  "afterExpr": " if a == 5 then pure 0 else pure b",
                  "status": "stuck"
                },
                {
                  "id": "na2",
                  "actionLabel": "Fix: `else do`",
                  "ruleNote": "Adding `else do` stops the elevator — `getB` ONLY runs if `a ≠ 5`!",
                  "beforeExpr": "let a ← getA; if a == 5 then pure 0 else ",
                  "focusExpr": "do getB",
                  "afterExpr": " ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "1. Everyday Picture"
          },
          {
            "id": "b2",
            "caption": "Watch the railway! Without `else do`, even when `a == 5`, a failing `getB` (`none`) would derail the whole computation!",
            "durationMs": 2800,
            "highlightCode": "def safe (a b : Option Nat) : Option Nat := do\n  if (← a) == 5 then pure 0 else do b",
            "leanCheck": "def safeBranch (a b : Option Nat) : Option Nat := do\n  if (← a) == 5 then pure 0 else do b\nexample : safeBranch (some 5) none = some 0 := rfl",
            "visual": {
              "template": "monad-railway",
              "monadName": "do-block Hoisting",
              "happyLabel": "Short-circuit (else do)",
              "bypassLabel": "Hoisted (runs getB!)",
              "stations": [
                {
                  "label": "getA → 5",
                  "op": "a == 5 is true!",
                  "status": "pass"
                },
                {
                  "label": "Skip getB?",
                  "op": "else do stops hoisting",
                  "status": "active"
                },
                {
                  "label": "Return 0",
                  "op": "pure 0 ✓",
                  "status": "pass"
                }
              ],
              "token": {
                "label": "some 0",
                "track": "happy",
                "atStation": 2
              },
              "interactiveDetourAt": 1,
              "detourLabel": "Hoist (← getB)!"
            },
            "stepBadge": "2. Railway Trap"
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "See the hoisting bug LIVE in Lean! Without `else do`, passing `none` in the UNTAKEN `else` branch still crashes the result to `none` — with `else do`, it returns `some 0`!",
            "durationMs": 2900,
            "highlightCode": "-- Hoisted: `none` in else kills `some 5`!\n-- Safe: `else do` returns `some 0`!",
            "leanCheck": "def hoistedB3 (a b : Option Nat) : Option Nat := do\n  let x ← a; let y ← b; if x == 5 then pure 0 else pure y\ndef guardedB3 (a b : Option Nat) : Option Nat := do\n  if (← a) == 5 then pure 0 else do pure (← b)\nexample : hoistedB3 (some 5) none = none ∧ guardedB3 (some 5) none = some 0 := ⟨rfl, rfl⟩",
            "visual": {
              "template": "scope-curtain",
              "mode": "curtain",
              "title": "HOISTED VS GUARDED BY else do",
              "scenes": [
                {
                  "id": "h1",
                  "triggerLabel": "No `else do`",
                  "focusedExpr": "hoisted (some 5) none",
                  "contextItems": [
                    {
                      "name": "Order",
                      "value": "a ← some 5; b ← none; if...",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "= none (TRAP!)",
                  "note": "b ran BEFORE the `if` even saw `a == 5`!"
                },
                {
                  "id": "h2",
                  "triggerLabel": "With `else do`",
                  "focusedExpr": "guarded (some 5) none",
                  "contextItems": [
                    {
                      "name": "Order",
                      "value": "a ← some 5; if a==5 then pure 0",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "= some 0 ✓",
                  "note": "`else do` traps `← b` strictly inside the else branch!"
                }
              ],
              "initialScene": 0
            }
          }
        ],
        "analogy": {
          "world": "The Sneaky Elevator (`←` Hoisting)",
          "setting": "Writing `(← getB)` rides an elevator UP to the nearest `do` ceiling — even jumping ABOVE an `if`! Adding `else do` puts a ceiling inside `else` to stop the elevator!",
          "icon": "train",
          "bridge": [
            {
              "realLife": "Sneaky elevator ride ↑",
              "inLean": "`(← act)` hoists to nearest `do`"
            },
            {
              "realLife": "Runs before `if` checks!",
              "inLean": "`else pure (← getB)` runs early!"
            },
            {
              "realLife": "Stop-floor ceiling",
              "inLean": "`else do pure (← getB)`"
            }
          ]
        }
      },
      "oop": {
        "kind": "scene",
        "title": "Unlike JS `await` Inside `else`: Lean `←` Hoists to Enclosing `do`!",
        "takeaway": "In JS/C#, `if (await a() === 5) return 0; else return await b();` skips `b()` lazily. In Lean, `(← b)` hoists to the nearest `do`, so always write `else do` (or avoid `←` when returning an action directly)!",
        "steps": [
          {
            "id": "o1",
            "caption": "Spot the critical difference between JS `await` and Lean `(← ...)` inside conditional branches!",
            "durationMs": 2900,
            "highlightCode": "-- In Lean: `else b` or `else do pure (← b)` keeps b lazy!",
            "leanCheck": "def oopNested (a b : Option Nat) : Option Nat := do\n  let x ← a\n  if x == 5 then pure 0 else b\nexample : oopNested (some 5) none = some 0 := rfl",
            "visual": {
              "template": "mental-bridge",
              "fromLang": "JavaScript `async/await`",
              "toLang": "Lean 4 Nested `(← ...)`",
              "fromCode": "if ((await a) === 5) return 0;\nelse return await b; // b skipped if a===5",
              "toCode": "if (← a) == 5 then pure 0\nelse do pure (← b) -- `do` traps the hoist!",
              "mappings": [
                {
                  "fromTerm": "await inside else",
                  "toTerm": "else do ... (← b)",
                  "note": "Inner `do` scopes hoisting to that branch",
                  "active": true
                },
                {
                  "fromTerm": "Unscoped (← b)",
                  "toTerm": "Hoisted BEFORE `if`!",
                  "note": "Runs eagerly before the condition is even tested!"
                }
              ]
            },
            "stepBadge": "1. JS/C# Gotcha",
            "funTip": "Whenever you put `(← ...)` inside an `if`, `else`, or `match` arm, wrap that arm with `do` so side effects stay lazy!"
          },
          {
            "id": "o2",
            "caption": "Step through the desugaring to verify why `else do` prevents premature side effects.",
            "durationMs": 2600,
            "highlightCode": "if (← a) == 5 then pure 0 else b",
            "leanCheck": "example : (do if (← some 5) == 5 then pure 0 else (none : Option Nat)) = some 0 := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "DESUGARING CHECK",
              "steps": [
                {
                  "id": "on1",
                  "actionLabel": "Hoisted bug",
                  "ruleNote": "`(← b)` climbs out of `else`!",
                  "beforeExpr": "let x ← a; ",
                  "focusExpr": "let y ← b; ",
                  "afterExpr": "if x == 5 then pure 0 else pure y",
                  "status": "stuck",
                  "selected": true
                },
                {
                  "id": "on2",
                  "actionLabel": "Clean fix",
                  "ruleNote": "No `←` needed when returning `b` directly, or add `else do`!",
                  "beforeExpr": "let x ← a; if x == 5 then pure 0 else ",
                  "focusExpr": "b",
                  "afterExpr": " ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "2. Desugaring Trace"
          },
          {
            "id": "o3",
            "stepBadge": "3. Play With It",
            "caption": "Compare the execution order on the kitchen assembly line: hoisted vs `else do`!",
            "durationMs": 2800,
            "highlightCode": "def safeApi (ok : Option Bool) (fallback : Option Nat) : Option Nat := do\n  if (← ok) then pure 200 else do fallback",
            "leanCheck": "def safeApiO3 (ok : Option Bool) (fb : Option Nat) : Option Nat := do\n  if (← ok) then pure 200 else do fb\nexample : safeApiO3 (some true) none = some 200 := rfl",
            "visual": {
              "template": "kitchen-assembly",
              "mode": "recipe",
              "title": "SAFE else do EXECUTION ORDER",
              "stations": [
                {
                  "id": "s1",
                  "label": "Run ok",
                  "item": "some true",
                  "status": "ok",
                  "note": "Evaluates condition action first!"
                },
                {
                  "id": "s2",
                  "label": "Check if",
                  "item": "true ✓",
                  "status": "ok",
                  "note": "Takes then-branch immediately!"
                },
                {
                  "id": "s3",
                  "label": "Skip else",
                  "item": "fb untouched",
                  "status": "ok",
                  "note": "`else do` prevents fb from running!"
                }
              ],
              "interactiveStep": 0
            }
          }
        ],
        "analogy": {
          "world": "JS `await` Lazy Branch vs Lean `←` Eager Hoist",
          "setting": "In JS/C#, `if (await a) return 0; else return await b;` skips `b` when `a` is true. In Lean, `(← b)` hoists ABOVE the `if` unless wrapped in `else do`!",
          "icon": "train",
          "bridge": [
            {
              "realLife": "JS lazy `await` in `else`",
              "inLean": "Needs `else do` in Lean!",
              "familiar": "Crucial OOP gotcha!"
            },
            {
              "realLife": "Hoisted expression",
              "inLean": "`(← b)` lifts to outer `do`",
              "familiar": "Runs unconditionally!"
            },
            {
              "realLife": "Explicit scope barrier",
              "inLean": "`else do ...`",
              "familiar": "Matches JS/C# short-circuit"
            }
          ]
        }
      },
      "fp": {
        "kind": "scene",
        "title": "Syntax-Directed Lift to the Nearest Enclosing `do` Binder",
        "takeaway": "Nested `(← act)` is a pure macro transform: it generates a fresh `let __x ← act` right before the enclosing statement in the nearest `do` block — completely independent of control flow unless you open a fresh `do`!",
        "steps": [
          {
            "id": "f1",
            "caption": "In Haskell you must manually write `x <- act; f x`. Lean's `(← act)` macro automates this lifting — and knowing its exact hoisting scope prevents subtle effect bugs!",
            "durationMs": 2900,
            "highlightCode": "do pure ((← some 2) + (← some 3))  -- desugars to two `>>=` binds!",
            "leanCheck": "example : (do pure ((← some 2) + (← some 3))) = some 5 := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "LEFT-TO-RIGHT MACRO LIFTING",
              "steps": [
                {
                  "id": "fn1",
                  "actionLabel": "Nested sugar",
                  "ruleNote": "Two nested monadic effects inside `+`.",
                  "beforeExpr": "do pure (",
                  "focusExpr": "(← some 2) + (← some 3)",
                  "afterExpr": ")",
                  "status": "start",
                  "selected": true
                },
                {
                  "id": "fn2",
                  "actionLabel": "Macro expansion",
                  "ruleNote": "Lifts left-to-right into standard `bind` (`>>=`) calls!",
                  "beforeExpr": "some 2 >>= fun x => some 3 >>= fun y => ",
                  "focusExpr": "pure (x + y)",
                  "afterExpr": " ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "1. Macro Lift",
            "funTip": "Nested `←` lets you skip `liftM` / `liftA2` ceremony for linear pipelines while `do` inside branches gives full control over laziness!"
          },
          {
            "id": "f2",
            "caption": "Each `do` block creates a hoisting barrier — effects never cross a `do` boundary.",
            "durationMs": 2600,
            "highlightCode": "example : (do if (← some true) then pure 1 else do pure (← none)) = some 1 := rfl",
            "leanCheck": "example : (do if (← some true) then pure 1 else do pure (← (none : Option Nat))) = some 1 := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "nb-1",
                  "label": "Outer `do`",
                  "typeBadge": "Hoist target",
                  "value": "Lifts `(← cond)` here",
                  "role": "type"
                },
                {
                  "id": "nb-2",
                  "label": "Branch `else do`",
                  "typeBadge": "Barrier!",
                  "value": "Traps `(← fallback)` inside branch!",
                  "role": "value",
                  "highlight": true
                }
              ],
              "arrows": [
                {
                  "from": "nb-1",
                  "to": "nb-2",
                  "label": "only if false"
                }
              ]
            },
            "stepBadge": "2. Hoisting Barrier"
          },
          {
            "id": "f3",
            "stepBadge": "3. Play With It",
            "caption": "Check which expressions hoist vs stay lazy inside `do` at the bouncer gate!",
            "durationMs": 2800,
            "highlightCode": "example : (do pure ((← some 2) * (← some 4))) = some 8 := rfl",
            "leanCheck": "example : (do pure ((← some 2) * (← some 4))) = some 8 := rfl",
            "visual": {
              "template": "bouncer-gate",
              "title": "LAZY-BRANCH SAFETY CHECK",
              "gateRule": "Does `else` skip `getB` when `a == 5`?",
              "visitors": [
                {
                  "id": "fv1",
                  "name": "else do pure (← getB)",
                  "badge": "Inner `do`",
                  "pass": true,
                  "verdict": "LAZY",
                  "reason": "Inner `do` catches the lift — skips getB when a == 5!"
                },
                {
                  "id": "fv2",
                  "name": "else pure (← getB)",
                  "badge": "No inner `do`",
                  "pass": false,
                  "verdict": "HOISTED",
                  "reason": "Lifts above `if` — executes getB unconditionally!"
                }
              ],
              "activeVisitor": 0
            }
          }
        ],
        "analogy": {
          "world": "Syntax-Directed Left-to-Right `do` Macro Lift",
          "setting": "Lean desugars nested `(← e)` left-to-right to the nearest enclosing `do` block — unlike Haskell where every `<-` must be bound manually on its own line.",
          "icon": "train",
          "bridge": [
            {
              "realLife": "Inline bind sugar",
              "inLean": "`pure ((← a) + (← b))`",
              "familiar": "Replaces Haskell `liftA2`"
            },
            {
              "realLife": "Nearest `do` ceiling",
              "inLean": "Macro lift target",
              "familiar": "Lexical hoisting boundary"
            },
            {
              "realLife": "Branch barrier",
              "inLean": "`else do` / `| p => do`",
              "familiar": "Creates fresh inner `do`"
            }
          ]
        }
      },
      "prover": {
        "kind": "scene",
        "title": "Elaborator `do`-Lifting Semantics & Equational Reasoning",
        "takeaway": "Because `(← e)` elaborates to a hoisted `Bind.bind` in the nearest `do`, proving properties about `do` programs requires noticing whether an action was hoisted before a `match`/`if`.",
        "steps": [
          {
            "id": "p1",
            "caption": "Check the exact kernel term: `do if (← some 5) == 5 then pure 0 else none` reduces by `rfl` to `some 0` ONLY because `none` was not wrapped in `←`!",
            "durationMs": 2800,
            "highlightCode": "example : (do if (← some 5) == 5 then pure 0 else (none : Option Nat)) = some 0 := rfl",
            "leanCheck": "example : (do if (← some 5) == 5 then pure 0 else (none : Option Nat)) = some 0 := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "KERNEL TERM OF `do` LIFTING",
              "steps": [
                {
                  "id": "pn1",
                  "actionLabel": "Without `←` on else",
                  "ruleNote": "`none` stays inside the `else` branch.",
                  "beforeExpr": "some 5 >>= fun a => if a == 5 then pure 0 else ",
                  "focusExpr": "none",
                  "afterExpr": "",
                  "status": "proved",
                  "selected": true
                },
                {
                  "id": "pn2",
                  "actionLabel": "With `←` on else",
                  "ruleNote": "`none` hoists BEFORE `if` → entire term evaluates to `none`!",
                  "beforeExpr": "some 5 >>= fun a => ",
                  "focusExpr": "none >>= fun b => ...",
                  "afterExpr": " = none!",
                  "status": "stuck"
                }
              ]
            },
            "stepBadge": "1. Elaboration Semantics",
            "funTip": "Hover over a `do` block or use `set_option pp.notation false` to inspect the exact `Bind.bind` chain Lean's elaborator generated!"
          },
          {
            "id": "p2",
            "caption": "Scoping every branch effect with `else do` keeps the elaborated term strictly aligned with the branch semantics.",
            "durationMs": 2600,
            "highlightCode": "example : (do if (← some 5) == 5 then pure 0 else do pure (← (none : Option Nat))) = some 0 := rfl",
            "leanCheck": "example : (do if (← some 5) == 5 then pure 0 else do pure (← (none : Option Nat))) = some 0 := rfl",
            "visual": {
              "template": "proof-board",
              "scopeLabel": "Branch-scoped evaluation",
              "hypotheses": [
                {
                  "name": "a",
                  "type": "Nat := 5"
                }
              ],
              "tactic": {
                "name": "rfl",
                "note": "True branch executes; `else do` is never entered",
                "active": true
              },
              "goals": [
                {
                  "expr": "some 0 = some 0",
                  "status": "solved"
                }
              ]
            },
            "stepBadge": "2. Equational Proof"
          },
          {
            "id": "p3",
            "stepBadge": "3. Play With It",
            "caption": "Compare the two elaborated terms on the balance scale — notice `hoisted` and `guarded` are NOT equal when `b = none`!",
            "durationMs": 2800,
            "highlightCode": "example : (some 5 >>= fun a => if a == 5 then pure 0 else none) = some 0 := rfl",
            "leanCheck": "example : (some 5 >>= fun a => if a == 5 then pure 0 else (none : Option Nat)) = some 0 := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "ELABORATED BIND ORDER MATTERS",
              "leftPan": {
                "label": "Hoisted",
                "expr": "a >>= b >>= if..."
              },
              "rightPan": {
                "label": "Guarded",
                "expr": "a >>= if... else b"
              },
              "initialTilt": "left",
              "steps": [
                {
                  "id": "ps1",
                  "buttonLabel": "Test (some 5, none)",
                  "leftExpr": "none",
                  "rightExpr": "some 0",
                  "tilt": "right",
                  "rule": "Option.bind",
                  "note": "Different semantics! `else do` changes the kernel term!"
                }
              ],
              "stamp": "Not Equal!"
            }
          }
        ],
        "analogy": {
          "world": "Elaborated `Bind.bind` Evaluation Order",
          "setting": "In proofs about `do` blocks, knowing the exact elaborated `Bind.bind` nesting explains why `rfl` / `simp` unfolds hoisted vs guarded actions differently!",
          "icon": "train",
          "bridge": [
            {
              "realLife": "Hoisted term",
              "inLean": "`a >>= fun x => b >>= ...`",
              "familiar": "Both binds outer!"
            },
            {
              "realLife": "Guarded term",
              "inLean": "`a >>= fun x => if x then ... else b`",
              "familiar": "`b` strictly inside `else`!"
            },
            {
              "realLife": "Proof impact",
              "inLean": "Changes `rfl` & `simp` behavior",
              "familiar": "Exact equational model"
            }
          ]
        }
      }
    }
  },
  {
    "id": "fpil-dense-instance-implicits",
    "conceptTag": "Recursive Instances [Add α]",
    "summary": "Square brackets `[Add α]` ask Lean to synthesize an instance automatically — and instances can call OTHER instances recursively (`Add (PPoint Nat)` automatically finds `Add Nat`!).",
    "defaultPersona": "beginner",
    "anchor": {
      "book": "fpil",
      "pagePath": "Overloading-and-Type-Classes/Type-Classes-and-Polymorphism/",
      "sectionId": "defining-polymorphic-functions-with-instance-implicits",
      "quoteExact": "Specifications of required instances in square brackets are called instance implicits.",
      "fallbackIndex": 0
    },
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Power Strips Plugging Into Power Strips (`[Add α]`!)",
        "takeaway": "Teach Lean ONCE how to add two `PPoint α`s whenever `α` itself can be added (`[Add α]`). Now `PPoint Nat`, `PPoint Float`, AND `PPoint (PPoint Nat)` ALL get `+` for free!",
        "steps": [
          {
            "id": "b1",
            "caption": "Click each point type below! Lean snaps `Add (PPoint α)` into the wall socket, then automatically hunts down the inner `Add α` adapter too!",
            "durationMs": 3000,
            "highlightCode": "structure PPoint (α : Type) where\n  x : α\n  y : α\ninstance [Add α] : Add (PPoint α) where\n  add p q := { x := p.x + q.x, y := p.y + q.y }",
            "leanCheck": "structure PPointD (α : Type) where\n  x : α\n  y : α\nlocal instance [Add α] : Add (PPointD α) where\n  add p q := { x := p.x + q.x, y := p.y + q.y }\nexample : (PPointD.mk 1 2 + PPointD.mk 3 4).x = 4 := rfl",
            "funTip": "Square brackets `[Add α]` mean: “Hey Lean, go find the `Add α` adapter on the shelf for me!”",
            "visual": {
              "template": "adapter-socket",
              "socketName": "Add (PPoint α)",
              "socketSignature": "[Add α] → Add (PPoint α)",
              "callExample": "p1 + p2",
              "promptHint": "Click a type to watch Lean chain instances recursively!",
              "adapters": [
                {
                  "id": "ii-nat",
                  "typeName": "PPoint Nat",
                  "instanceName": "Add (PPoint) ← Add Nat",
                  "behavior": "Finds Add PPoint, then Add Nat!",
                  "sampleResult": "{1,2} + {3,4} = {4,6} ✓",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "ii-nest",
                  "typeName": "PPoint (PPoint Nat)",
                  "instanceName": "3-hop chain!",
                  "behavior": "Add PPoint ← Add PPoint ← Add Nat",
                  "sampleResult": "Nested points add too! ✓",
                  "available": true
                },
                {
                  "id": "ii-str",
                  "typeName": "PPoint String",
                  "behavior": "Found Add PPoint, but NO Add String!",
                  "sampleResult": "Failed to synthesize Add String",
                  "available": false
                }
              ]
            },
            "stepBadge": "1. Everyday Picture"
          },
          {
            "id": "b2",
            "caption": "Behind the scenes, `[Add α]` is literally a hidden record of functions passed automatically by Lean!",
            "durationMs": 2700,
            "highlightCode": "def sumList [Add α] [OfNat α 0] : List α → α\n  | [] => 0\n  | x :: xs => x + sumList xs",
            "leanCheck": "def sumListD [Add α] [OfNat α 0] : List α → α\n  | [] => 0\n  | x :: xs => x + sumListD xs\nexample : sumListD [1, 2, 3] = 6 := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "r1",
                  "label": "Need: Add (PPoint Nat)",
                  "typeBadge": "Goal",
                  "role": "type"
                },
                {
                  "id": "r2",
                  "label": "Apply: [Add α] → Add (PPoint α)",
                  "typeBadge": "Subgoal: Add Nat",
                  "role": "prop",
                  "highlight": true
                },
                {
                  "id": "r3",
                  "label": "Found: instAddNat ✓",
                  "typeBadge": "Solved!",
                  "role": "value"
                }
              ],
              "arrows": [
                {
                  "from": "r1",
                  "to": "r2",
                  "label": "match"
                },
                {
                  "from": "r2",
                  "to": "r3",
                  "label": "search α = Nat"
                }
              ]
            },
            "stepBadge": "2. Polymorphic Reuse"
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Watch Lean chain TWO Point power strips automatically to add `PPoint (PPoint Nat)` with zero extra instances!",
            "durationMs": 2800,
            "highlightCode": "def nested : PPoint (PPoint Nat) := ⟨⟨1, 2⟩, ⟨3, 4⟩⟩\n#eval (nested + nested).x.x  -- 2!",
            "leanCheck": "structure PPointB3 (α : Type) where\n  x : α\n  y : α\nlocal instance [Add α] : Add (PPointB3 α) where add p q := ⟨p.x + q.x, p.y + q.y⟩\ndef nestedB3 : PPointB3 (PPointB3 Nat) := ⟨⟨1, 2⟩, ⟨3, 4⟩⟩\nexample : (nestedB3 + nestedB3).x.y = 4 := rfl",
            "visual": {
              "template": "inductive-tree",
              "rootLabel": "Add (PPoint (PPoint Nat))",
              "rootType": "3-Hop Auto-Chain",
              "probe": {
                "label": "Outer PPoint",
                "targetBranchIndex": 0
              },
              "branches": [
                {
                  "ctor": "Add (PPoint Nat)",
                  "payload": "Middle strip",
                  "result": "Calls Add Nat!",
                  "active": true,
                  "role": "type"
                },
                {
                  "ctor": "Add Nat",
                  "payload": "Wall outlet",
                  "result": "x + y = 4 ✓",
                  "role": "value"
                }
              ]
            }
          }
        ],
        "analogy": {
          "world": "Power Strips Plugging Into Power Strips",
          "setting": "Ask Lean to add two `PPoint (PPoint Nat)`s — Lean plugs a Point power strip into another Point power strip into `Nat`'s wall outlet automatically!",
          "icon": "socket",
          "bridge": [
            {
              "realLife": "Square-bracket outlet",
              "inLean": "`[Add α]` instance implicit"
            },
            {
              "realLife": "Power strip adapter",
              "inLean": "`instance [Add α] : Add (PPoint α)`"
            },
            {
              "realLife": "Auto-chained outlets!",
              "inLean": "`PPoint (PPoint Nat)` adds cleanly!"
            }
          ]
        }
      },
      "oop": {
        "kind": "scene",
        "title": "Compile-Time Dependency Injection (`where T : IAdd<T>`)",
        "takeaway": "`[Add α]` is like a C#/Rust trait constraint (`impl<T: Add> Add for Point<T>`) where the compiler automatically constructs and injects the vtable dictionary at every call site!",
        "steps": [
          {
            "id": "o1",
            "caption": "Instead of manually passing a `Comparator<T>` or `Adder<T>` object to every method, Lean injects the `[Add α]` struct silently!",
            "durationMs": 2800,
            "highlightCode": "instance [Add α] : Add (PPoint α) where\n  add p q := ⟨p.x + q.x, p.y + q.y⟩",
            "leanCheck": "structure PtOop (α : Type) where\n  x : α\n  y : α\nlocal instance [Add α] : Add (PtOop α) where\n  add p q := ⟨p.x + q.x, p.y + q.y⟩\nexample : (PtOop.mk 2 5 + PtOop.mk 1 1).y = 6 := rfl",
            "visual": {
              "template": "mental-bridge",
              "fromLang": "Rust Traits / Java DI",
              "toLang": "Lean `[Add α]`",
              "fromCode": "impl<T: Add<Output=T>> Add for Point<T> {\n  fn add(self, o: Self) -> Self { ... }\n}",
              "toCode": "instance [Add α] : Add (PPoint α) where\n  add p q := { x := p.x + q.x, y := p.y + q.y }",
              "mappings": [
                {
                  "fromTerm": "where T: Add",
                  "toTerm": "[Add α]",
                  "note": "Implicitly synthesized dictionary argument",
                  "active": true
                },
                {
                  "fromTerm": "Recursive impl",
                  "toTerm": "Prolog-style TC search",
                  "note": "Chains arbitrarily deep (e.g. `PPoint (PPoint Nat)`)"
                }
              ]
            },
            "stepBadge": "1. OOP Contrast",
            "funTip": "Unlike Java/C# where you must modify a class to implement an interface, Lean lets you add `[Add α]` instances to EXISTING types later!"
          },
          {
            "id": "o2",
            "caption": "Try plugging different point types into the `Add (PPoint α)` socket!",
            "durationMs": 2600,
            "highlightCode": "#eval (PPoint.mk 1 2 + PPoint.mk 3 4).x",
            "leanCheck": "structure PtOop2 (α : Type) where\n  x : α\n  y : α\nlocal instance [Add α] : Add (PtOop2 α) := ⟨fun p q => ⟨p.x + q.x, p.y + q.y⟩⟩\nexample : (PtOop2.mk 1 2 + PtOop2.mk 3 4).x = 4 := rfl",
            "visual": {
              "template": "adapter-socket",
              "socketName": "DI Container",
              "socketSignature": "[Add α] → Add (PPoint α)",
              "callExample": "p1 + p2",
              "adapters": [
                {
                  "id": "oi-n",
                  "typeName": "PPoint Nat",
                  "instanceName": "Auto-injected",
                  "behavior": "Resolves instAddNat",
                  "sampleResult": "Compiles ✓",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "oi-s",
                  "typeName": "PPoint String",
                  "behavior": "Missing Add String dependency",
                  "sampleResult": "Compile error!",
                  "available": false
                }
              ]
            },
            "stepBadge": "2. Recursive Socket"
          },
          {
            "id": "o3",
            "stepBadge": "3. In Lean 4",
            "caption": "Plug any type supporting `[Add α]` into a single generic `doubleVal` helper — works for `Nat`, `Int`, AND `PPoint Nat`!",
            "durationMs": 2800,
            "highlightCode": "def doubleVal [Add α] (x : α) : α := x + x\n#eval doubleVal (PPoint.mk 3 4)  -- ⟨6, 8⟩!",
            "leanCheck": "structure PtO3 (α : Type) where\n  x : α\n  y : α\nlocal instance [Add α] : Add (PtO3 α) := ⟨fun p q => ⟨p.x + q.x, p.y + q.y⟩⟩\ndef doubleValO3 [Add α] (x : α) : α := x + x\nexample : (doubleValO3 (PtO3.mk 3 4)).x = 6 := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "function",
              "title": "GENERIC doubleVal [Add α]",
              "machineLabel": "x ↦ x + x",
              "slots": [
                {
                  "id": "o3a",
                  "coinLabel": "5 : Nat",
                  "outputLabel": "10",
                  "outputType": "Add Nat",
                  "chuteShape": "box",
                  "note": "Injects Nat.add statically!"
                },
                {
                  "id": "o3b",
                  "coinLabel": "⟨3, 4⟩ : Point",
                  "outputLabel": "⟨6, 8⟩",
                  "outputType": "Add (Point Nat)",
                  "chuteShape": "capsule",
                  "note": "Chains Point + Nat statically!"
                }
              ],
              "activeSlot": 0
            }
          }
        ],
        "analogy": {
          "world": "Compile-Time Dependency Injection (`where T : IAdd<T>`)",
          "setting": "Like Rust blanket `impl<T: Add> Add for Point<T>` or compile-time DI: Lean wires arbitrarily nested type graphs with zero runtime container!",
          "icon": "socket",
          "bridge": [
            {
              "realLife": "Generic interface constraint",
              "inLean": "`[Add α]`",
              "familiar": "C# `where T : IAdd<T>`"
            },
            {
              "realLife": "Recursive blanket impl",
              "inLean": "`instance [Add α] : Add (Point α)`",
              "familiar": "Rust blanket `impl`"
            },
            {
              "realLife": "Zero runtime DI lookup",
              "inLean": "Inlined statically",
              "familiar": "Zero vtable overhead"
            }
          ]
        }
      },
      "fp": {
        "kind": "scene",
        "title": "Dictionary-Passing Style With Tabled Resolution",
        "takeaway": "Just like Haskell's `instance Add a => Add (PPoint a)`, Lean synthesizes a concrete structure value (`Add.mk ...`) at compile time using tabled type-class resolution!",
        "steps": [
          {
            "id": "f1",
            "caption": "Every `class` is literally a `structure`, and every `instance` is a value of that structure passed via `[...]` parameters!",
            "durationMs": 2800,
            "highlightCode": "def addTwice [Add α] (x : α) : α := x + x",
            "leanCheck": "def addTwiceFp [Add α] (x : α) : α := x + x\nexample : addTwiceFp 21 = 42 := rfl",
            "visual": {
              "template": "adapter-socket",
              "socketName": "Dictionary Synthesis",
              "socketSignature": "class Add α := structure",
              "callExample": "addTwice p",
              "adapters": [
                {
                  "id": "fi-1",
                  "typeName": "Nat",
                  "instanceName": "instAddNat",
                  "behavior": "Passes { add := Nat.add }",
                  "sampleResult": "addTwice 21 = 42",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "fi-2",
                  "typeName": "PPoint Nat",
                  "instanceName": "instAddPPoint instAddNat",
                  "behavior": "Builds composed record",
                  "sampleResult": "addTwice ⟨1,2⟩ = ⟨2,4⟩",
                  "available": true
                }
              ]
            },
            "stepBadge": "1. Dictionary Passing",
            "funTip": "Because instances are ordinary first-class values, passing a custom non-global dictionary via `@fn _ myInst` takes zero newtype boilerplate!"
          },
          {
            "id": "f2",
            "caption": "Because instances are ordinary values, you can inspect or override them directly with `@addTwice Nat instAddNat`!",
            "durationMs": 2600,
            "highlightCode": "example : @addTwice Nat inferInstance 5 = 10 := rfl",
            "leanCheck": "def addTwiceFp2 [Add α] (x : α) : α := x + x\nexample : @addTwiceFp2 Nat inferInstance 5 = 10 := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "fdi-1",
                  "label": "[Add α]",
                  "typeBadge": "Instance implicit",
                  "value": "Passed as explicit arg in kernel",
                  "role": "type"
                },
                {
                  "id": "fdi-2",
                  "label": "inferInstance",
                  "typeBadge": "Triggers search",
                  "value": "Returns the synthesized record!",
                  "role": "value",
                  "highlight": true
                }
              ]
            },
            "stepBadge": "2. Explicit `@` Override"
          },
          {
            "id": "f3",
            "stepBadge": "3. Play With It",
            "caption": "Compare synthesized `Add Nat` (`+`) vs passing an explicit custom `Add` dictionary (`⟨(· * ·)⟩`) via `@addTwice`!",
            "durationMs": 2800,
            "highlightCode": "@addTwice Nat ⟨(· * ·)⟩ 5  -- 25 instead of 10!",
            "leanCheck": "def addTwiceF3 [Add α] (x : α) : α := x + x\nexample : @addTwiceF3 Nat ⟨(· * ·)⟩ 5 = 25 := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "FIRST-CLASS DICTIONARY OVERRIDE",
              "machineLabel": "@addTwice Nat dict 5",
              "slots": [
                {
                  "id": "f3a",
                  "coinLabel": "inferInstance (+)",
                  "outputLabel": "10",
                  "outputType": "5 + 5",
                  "chuteShape": "box",
                  "note": "Standard Add Nat dictionary!"
                },
                {
                  "id": "f3b",
                  "coinLabel": "⟨(· * ·)⟩",
                  "outputLabel": "25",
                  "outputType": "5 * 5",
                  "chuteShape": "gem",
                  "note": "Custom dictionary passed directly via `@`!"
                }
              ],
              "activeSlot": 0
            }
          }
        ],
        "analogy": {
          "world": "First-Class Dictionary-Passing Style",
          "setting": "Type classes in Lean are literally `structure` records passed implicitly by `[C α]` — and you can override them explicitly anytime with `@fn T customDict`!",
          "icon": "socket",
          "bridge": [
            {
              "realLife": "Class = structure",
              "inLean": "`class Add α`",
              "familiar": "Explicit dictionary record"
            },
            {
              "realLife": "Instance implicit",
              "inLean": "`[Add α]`",
              "familiar": "Haskell `Add a =>`"
            },
            {
              "realLife": "Manual dict override",
              "inLean": "`@addTwice Nat myDict`",
              "familiar": "First-class records!"
            }
          ]
        }
      },
      "prover": {
        "kind": "scene",
        "title": "Tabled Type-Class Resolution & Diamond Safety",
        "takeaway": "Lean 4 uses tabled resolution (SLG) for `[...]` instance implicits — avoiding exponential backtracking on deep algebraic hierarchies while passing explicit records to the kernel.",
        "steps": [
          {
            "id": "p1",
            "caption": "Instance search builds a concrete kernel term (`instAddPPoint instAddNat`) that is fully verifiable without trusting the search procedure.",
            "durationMs": 2800,
            "highlightCode": "example : (inferInstance : Add Nat).add 2 3 = 5 := rfl",
            "leanCheck": "example : (inferInstance : Add Nat).add 2 3 = 5 := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "SYNTHESIS TO KERNEL TERM",
              "steps": [
                {
                  "id": "pii-1",
                  "actionLabel": "Surface `p + q`",
                  "ruleNote": "Elaborator needs `Add (PPoint Nat)`.",
                  "beforeExpr": "@Add.add (PPoint Nat) ",
                  "focusExpr": "?inst",
                  "afterExpr": " p q",
                  "status": "start",
                  "selected": true
                },
                {
                  "id": "pii-2",
                  "actionLabel": "Tabled search",
                  "ruleNote": "Synthesizes `instAddPPoint instAddNat` cleanly!",
                  "beforeExpr": "@Add.add _ ",
                  "focusExpr": "(instAddPPoint instAddNat)",
                  "afterExpr": " p q ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "1. Kernel Term",
            "funTip": "Because synthesized instances are explicit terms in the kernel, theorems generic over `[Add α]` automatically apply to every chained type!"
          },
          {
            "id": "p2",
            "caption": "Recursive search depth is bounded (`synthInstance.maxHeartbeats`) to guarantee elaboration terminates.",
            "durationMs": 2600,
            "highlightCode": "example : (inferInstance : BEq (List Nat)).beq [1] [1] = true := rfl",
            "leanCheck": "example : (inferInstance : BEq (List Nat)).beq [1] [1] = true := rfl",
            "visual": {
              "template": "adapter-socket",
              "socketName": "Tabled TC Cache",
              "socketSignature": "BEq (List Nat)",
              "callExample": "[1] == [1]",
              "adapters": [
                {
                  "id": "pi-1",
                  "typeName": "List Nat",
                  "instanceName": "instBEqList instBEqNat",
                  "behavior": "Caches subgoal `BEq Nat`",
                  "sampleResult": "true ✓",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "pi-2",
                  "typeName": "List (Nat → Nat)",
                  "behavior": "No BEq for functions",
                  "sampleResult": "Fails fast!",
                  "available": false
                }
              ]
            },
            "stepBadge": "2. Chained Synthesis"
          },
          {
            "id": "p3",
            "stepBadge": "3. Play With It",
            "caption": "Inspect the scope curtain comparing surface `p + q` against the fully elaborated kernel dictionary tree!",
            "durationMs": 2800,
            "highlightCode": "example : @HAdd.hAdd Nat Nat Nat inferInstance 2 3 = 5 := rfl",
            "leanCheck": "example : @HAdd.hAdd Nat Nat Nat inferInstance 2 3 = 5 := rfl",
            "visual": {
              "template": "scope-curtain",
              "mode": "curtain",
              "title": "SURFACE SYNTAX VS KERNEL DICTIONARY",
              "scenes": [
                {
                  "id": "ps1",
                  "triggerLabel": "Surface",
                  "focusedExpr": "2 + 3",
                  "contextItems": [
                    {
                      "name": "Hidden",
                      "value": "Synthesizing HAdd Nat...",
                      "visible": true
                    }
                  ],
                  "goalOrResult": "Clean notation",
                  "note": "Compact user syntax."
                },
                {
                  "id": "ps2",
                  "triggerLabel": "Kernel Term",
                  "focusedExpr": "@HAdd.hAdd Nat Nat Nat instHAdd 2 3",
                  "contextItems": [
                    {
                      "name": "Explicit",
                      "value": "instHAdd (instAddNat)",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "5 (rfl) ✓",
                  "note": "Kernel checks completely explicit dictionary terms!"
                }
              ],
              "initialScene": 0
            }
          }
        ],
        "analogy": {
          "world": "Tabled SLG Resolution & Explicit Kernel Dictionaries",
          "setting": "Synthesis happens in `MetaM` via SLG tabling, while the kernel sees explicit dictionary arguments (`instAddPPoint instAddNat`) with zero hidden magic!",
          "icon": "socket",
          "bridge": [
            {
              "realLife": "Memoized subgoals",
              "inLean": "Tabled SLG synthesis",
              "familiar": "No diamond blowup"
            },
            {
              "realLife": "Kernel proof term",
              "inLean": "Explicit `inst` arg",
              "familiar": "Auditable via `@`"
            },
            {
              "realLife": "Timeout safety",
              "inLean": "`maxHeartbeats`",
              "familiar": "Guaranteed termination"
            }
          ]
        }
      }
    }
  },
  {
    "id": "fpil-dense-arrays-layout",
    "conceptTag": "Array vs List Memory",
    "summary": "`List α` is a chain of scattered pointers (`O(n)` index lookup); `Array α` (`#[...]`) packs elements side-by-side in contiguous RAM (`O(1)` instant jump!)",
    "defaultPersona": "beginner",
    "anchor": {
      "book": "fpil",
      "pagePath": "Overloading-and-Type-Classes/Arrays-and-Indexing/",
      "sectionId": "array-indexing",
      "quoteExact": "For instance, Lean arrays are much more efficient than linked lists for most purposes.",
      "fallbackIndex": 0
    },
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Treasure Hunt Clues (`List`) vs Numbered Lockers (`Array`)",
        "takeaway": "To reach item #2 in a `List`, Lean has to hop node → node → node. In an `Array`, every locker sits side-by-side so Lean jumps straight to `[2]` in ONE step!",
        "steps": [
          {
            "id": "b1",
            "caption": "Compare how `List` vs `Array` finds index `[2]` (`\"pine\"`)! Click the Lookup button to toggle the memory path!",
            "durationMs": 3000,
            "highlightCode": "def trees : Array String := #[\"oak\", \"birch\", \"pine\", \"fir\"]\n#eval trees[2]  -- instant O(1) jump → \"pine\"!",
            "leanCheck": "def treesArr : Array String := #[\"oak\", \"birch\", \"pine\", \"fir\"]\nexample : treesArr[2] = \"pine\" := rfl",
            "funTip": "Notice the `#` prefix! `[...]` is a linked `List`, while `#[...]` is a fast contiguous `Array`!",
            "visual": {
              "template": "memory-lab",
              "mode": "layout",
              "title": "LIST VS ARRAY MEMORY LAB",
              "cells": [
                "\"oak\"",
                "\"birch\"",
                "\"pine\"",
                "\"fir\""
              ],
              "targetIndex": 2,
              "callout": "Array jumps straight to `base + 2` in O(1); List follows pointers one-by-one in O(n)!"
            },
            "stepBadge": "1. Everyday Picture"
          },
          {
            "id": "b2",
            "caption": "And `trees[2]` is STILL 100% bounds-checked at compile time — Lean proves `2 < trees.size` before letting you index!",
            "durationMs": 2700,
            "highlightCode": "example : trees.size = 4 := rfl\nexample : trees[2] = \"pine\" := rfl",
            "leanCheck": "def treesArr2 : Array String := #[\"oak\", \"birch\", \"pine\", \"fir\"]\nexample : treesArr2.size = 4 := rfl",
            "visual": {
              "template": "shape-sorter",
              "slotTitle": "trees[i] Bounds Gate",
              "slotShape": "pill",
              "slotType": "i < 4 (compile-time proof)",
              "slotHint": "Click an index to see if Lean accepts it!",
              "role": "type",
              "pegs": [
                {
                  "id": "ar-2",
                  "label": "trees[2]",
                  "typeName": "2 < 4 ✓",
                  "fits": true,
                  "reaction": "O(1) direct jump → \"pine\"!",
                  "selected": true
                },
                {
                  "id": "ar-9",
                  "label": "trees[9]",
                  "typeName": "9 < 4 ✕",
                  "fits": false,
                  "reaction": "Blocked at compile time — zero out-of-bounds crash!"
                }
              ]
            },
            "stepBadge": "2. Bounds Gate"
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Need to pick between `List` and `Array`? Check the ledger! Use `List` for adding at the front (`x :: xs`) and `Array` (`#[...]`) for fast random access & updates!",
            "durationMs": 2800,
            "highlightCode": "example : (#[10, 20].push 30).size = 3 := rfl",
            "leanCheck": "example : (#[10, 20].push 30).size = 3 := rfl",
            "visual": {
              "template": "real-world-ledger",
              "mode": "receipt-vs-board",
              "title": "WHEN TO PICK LIST VS ARRAY",
              "toggleA": "List [...]",
              "toggleB": "Array #[...]",
              "items": [
                {
                  "id": "l1",
                  "label": "List (Linked clues)",
                  "detail": "O(1) prepend `x :: xs`, great for recursive proofs & sharing tails!",
                  "badge": "Linked"
                },
                {
                  "id": "l2",
                  "label": "Array (Numbered lockers)",
                  "detail": "O(1) index `xs[i]` & `push`, cache-friendly & mutates in-place!",
                  "badge": "Contiguous",
                  "active": true
                }
              ]
            }
          }
        ],
        "analogy": {
          "world": "Treasure Hunt Clues (`List`) vs Numbered Lockers (`Array`)",
          "setting": "A `List` hides each clue pointing to the next spot (`O(n)` hops); an `Array` (`#[...]`) lines up numbered lockers side-by-side so `trees[2]` jumps straight there in `O(1)`!",
          "icon": "notebook",
          "bridge": [
            {
              "realLife": "Clue-to-clue chain",
              "inLean": "`List α` (`[a, b, c]`, O(n))"
            },
            {
              "realLife": "Side-by-side lockers",
              "inLean": "`Array α` (`#[a, b, c]`, O(1))"
            },
            {
              "realLife": "Safe locker key",
              "inLean": "`trees[2]` (compile-time proof!)"
            }
          ]
        }
      },
      "oop": {
        "kind": "scene",
        "title": "`Array α` = `std::vector` / `ArrayList` With Compile-Time Bounds Safety",
        "takeaway": "Use `#[...]` (`Array α`) as your default workhorse collection (like `Vec<T>` / `ArrayList<T>`) for cache locality & O(1) indexing; save `List α` for recursive head-consing & proofs!",
        "steps": [
          {
            "id": "o1",
            "caption": "Inspect the exact RAM layout difference between `List` (linked nodes) and `Array` (contiguous dynamic array).",
            "durationMs": 2900,
            "highlightCode": "def nums : Array Nat := #[10, 20, 30, 40]\nexample : nums[3] = 40 := rfl",
            "leanCheck": "def numsArrOop : Array Nat := #[10, 20, 30, 40]\nexample : numsArrOop[3] = 40 := rfl",
            "visual": {
              "template": "memory-lab",
              "mode": "layout",
              "title": "CACHE LOCALITY: LINKED VS CONTIGUOUS",
              "cells": [
                "10",
                "20",
                "30",
                "40"
              ],
              "targetIndex": 3,
              "callout": "Contiguous memory avoids pointer chasing and plays nicely with CPU L1 cache!"
            },
            "stepBadge": "1. Memory Layout",
            "funTip": "Need a nullable lookup without supplying a proof? Write `xs[i]?` (returns `Option α`) or `xs[i]!` (panics if out-of-bounds)!"
          },
          {
            "id": "o2",
            "caption": "Both `List` and `Array` share the exact same `xs[i]` indexing syntax via the `GetElem` type class!",
            "durationMs": 2600,
            "highlightCode": "example : #[10, 20, 30][1] = [10, 20, 30][1] := rfl",
            "leanCheck": "example : #[10, 20, 30][1] = [10, 20, 30][1] := rfl",
            "visual": {
              "template": "adapter-socket",
              "socketName": "GetElem (xs[i])",
              "socketSignature": "xs[i] with proof i < size",
              "callExample": "collection[1]",
              "adapters": [
                {
                  "id": "ge-a",
                  "typeName": "Array Nat",
                  "instanceName": "O(1) array read",
                  "behavior": "Direct offset lookup",
                  "sampleResult": "20 (instant!)",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "ge-l",
                  "typeName": "List Nat",
                  "instanceName": "O(n) walk",
                  "behavior": "Traverses cons cells",
                  "sampleResult": "20 (linear)",
                  "available": true
                }
              ]
            },
            "stepBadge": "2. Unified `GetElem`"
          },
          {
            "id": "o3",
            "stepBadge": "3. Safe Variants",
            "caption": "Compare the three indexing operators on the dial: `xs[i]` (proven), `xs[i]?` (`Option`), and `xs[i]` with `if h : i < xs.size`!",
            "durationMs": 2800,
            "highlightCode": "example : #[10, 20][5]? = none := rfl",
            "leanCheck": "example : #[10, 20][5]? = none ∧ #[10, 20][1]? = some 20 := ⟨rfl, rfl⟩",
            "visual": {
              "template": "dependent-dial",
              "title": "LEAN INDEXING VARIANTS",
              "signature": "xs[i] vs xs[i]?",
              "inputParam": "Syntax",
              "cases": [
                {
                  "id": "v1",
                  "inputValue": "xs[1]",
                  "resultingType": "Nat (needs 1 < size)",
                  "sampleOutput": "20 (0 runtime check!)",
                  "note": "Fastest: proof erased at runtime!",
                  "role": "proof",
                  "selected": true
                },
                {
                  "id": "v2",
                  "inputValue": "xs[5]?",
                  "resultingType": "Option Nat",
                  "sampleOutput": "none (never panics!)",
                  "note": "Safe runtime bounds check returning Option!",
                  "role": "value"
                }
              ]
            }
          }
        ],
        "analogy": {
          "world": "`std::vector` / `ArrayList` With Compile-Time Bounds Safety",
          "setting": "`Array α` packs elements contiguously for L1 cache speed just like `std::vector<T>`, while Lean's `GetElem` proves `i < xs.size` statically!",
          "icon": "notebook",
          "bridge": [
            {
              "realLife": "Contiguous dynamic array",
              "inLean": "`Array α` (`#[...]`)",
              "familiar": "C++ `std::vector` / Rust `Vec`"
            },
            {
              "realLife": "Singly linked list",
              "inLean": "`List α` (`[...]`)",
              "familiar": "Pointer-chasing nodes"
            },
            {
              "realLife": "Zero-panic `xs[i]`",
              "inLean": "`GetElem` bounds proof",
              "familiar": "No `IndexOutOfBounds`!"
            }
          ]
        }
      },
      "fp": {
        "kind": "scene",
        "title": "Pure Value Semantics, Contiguous Runtime Representation",
        "takeaway": "In Lean's logic, `Array α` is simply a wrapper around `List α` (`Array.mk toList`), so reasoning stays purely functional — while the C runtime compiles `Array α` to a contiguous dynamic buffer with O(1) reads!",
        "steps": [
          {
            "id": "f1",
            "caption": "Pure FP code gets O(1) indexed access (and O(1) in-place updates when unshared!) without abandoning immutable semantics!",
            "durationMs": 2900,
            "highlightCode": "def arr := #[1, 2, 3, 4]\nexample : arr.toList = [1, 2, 3, 4] := rfl",
            "leanCheck": "example : (#[1, 2, 3, 4]).toList = [1, 2, 3, 4] := rfl",
            "visual": {
              "template": "memory-lab",
              "mode": "layout",
              "title": "LOGICAL MODEL VS RUNTIME LAYOUT",
              "cells": [
                "1",
                "2",
                "3",
                "4"
              ],
              "targetIndex": 2,
              "callout": "Logically a `List` wrapper; at runtime a packed C array!"
            },
            "stepBadge": "1. Contiguous Layout",
            "funTip": "You can convert seamlessly between `arr.toList` and `xs.toArray`, reasoning over `List` lemmas while running fast `Array` loops!"
          },
          {
            "id": "f2",
            "caption": "Use `List` when sharing tails (`x :: xs`) across branches; use `Array` for random access, loops, and bulk numeric work.",
            "durationMs": 2600,
            "highlightCode": "example : (#[10, 20].push 30) = #[10, 20, 30] := rfl",
            "leanCheck": "example : (#[10, 20].push 30) = #[10, 20, 30] := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "la-1",
                  "label": "List α",
                  "typeBadge": "O(1) prepend",
                  "value": "Structural tail sharing (`x :: xs`)",
                  "role": "type"
                },
                {
                  "id": "la-2",
                  "label": "Array α",
                  "typeBadge": "O(1) index & push",
                  "value": "Contiguous RAM + RC mutation!",
                  "role": "value",
                  "highlight": true
                }
              ]
            },
            "stepBadge": "2. Pure Value API"
          },
          {
            "id": "f3",
            "stepBadge": "3. Play With It",
            "caption": "Check `Array` vs `List` equality via `toList` on the balance scale!",
            "durationMs": 2800,
            "highlightCode": "example (xs : List Nat) : xs.toArray.toList = xs := rfl",
            "leanCheck": "example (xs : List Nat) : xs.toArray.toList = xs := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "LOGICAL ROUND-TRIP",
              "leftPan": {
                "label": "Array View",
                "expr": "xs.toArray.toList"
              },
              "rightPan": {
                "label": "List View",
                "expr": "xs"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "f3s",
                  "buttonLabel": "Check rfl",
                  "leftExpr": "xs",
                  "rightExpr": "xs",
                  "tilt": "balanced",
                  "rule": "Array.mk",
                  "note": "Logically an Array IS its toList — rfl!"
                }
              ],
              "stamp": "rfl ✓"
            }
          }
        ],
        "analogy": {
          "world": "Pure Value Semantics Over Contiguous C Buffers",
          "setting": "Logically `structure Array α where toList : List α`, yet the compiler implements `Array` as a contiguous dynamic C array — giving pure FP semantics with C speed!",
          "icon": "notebook",
          "bridge": [
            {
              "realLife": "Logical model",
              "inLean": "`Array.mk (toList : List α)`",
              "familiar": "Easy list-based proofs"
            },
            {
              "realLife": "Runtime representation",
              "inLean": "Contiguous C buffer",
              "familiar": "O(1) random access"
            },
            {
              "realLife": "Tail sharing vs lookup",
              "inLean": "`List` vs `Array`",
              "familiar": "Persistent vs packed"
            }
          ]
        }
      },
      "prover": {
        "kind": "scene",
        "title": "Logical Specification (`Array.toList`) + Runtime Fast Path",
        "takeaway": "In the kernel, `structure Array (α : Type u) where toList : List α`. The compiler replaces `Array` primitives via `@[extern]` C implementations while proofs reduce cleanly via `toList`!",
        "steps": [
          {
            "id": "p1",
            "caption": "You get the best of both worlds: simple inductive proofs over `toList`, AND O(1) contiguous memory execution at runtime!",
            "durationMs": 2800,
            "highlightCode": "example (a : Array Nat) : a.size = a.toList.length := rfl",
            "leanCheck": "example (a : Array Nat) : a.size = a.toList.length := rfl",
            "visual": {
              "template": "memory-lab",
              "mode": "layout",
              "title": "KERNEL MODEL vs RUNTIME BUFFER",
              "cells": [
                "a[0]",
                "a[1]",
                "a[2]",
                "a[3]"
              ],
              "targetIndex": 2,
              "callout": "Proofs use `a.toList`; compiled binaries use O(1) C array indexing!"
            },
            "stepBadge": "1. Logical vs Runtime",
            "funTip": "`get_elem_tactic` automatically runs `omega` + size lemmas whenever you write `a[i]` inside a proof or function!"
          },
          {
            "id": "p2",
            "caption": "`a[i]` takes an implicit proof `i < a.size` (discharged automatically by `get_elem_tactic` / `omega`)!",
            "durationMs": 2600,
            "highlightCode": "example (a : Array Nat) (h : 0 < a.size) : Nat := a[0]",
            "leanCheck": "example (a : Array Nat) (h : 0 < a.size) : Nat := a[0]",
            "visual": {
              "template": "proof-board",
              "scopeLabel": "GetElem proof obligation",
              "hypotheses": [
                {
                  "name": "a",
                  "type": "Array Nat"
                },
                {
                  "name": "h",
                  "type": "0 < a.size",
                  "used": true
                }
              ],
              "tactic": {
                "name": "get_elem_tactic",
                "note": "Discharges `0 < a.size` using `h`!",
                "active": true
              },
              "goals": [
                {
                  "expr": "0 < a.size",
                  "status": "solved"
                }
              ]
            },
            "stepBadge": "2. Bounds Proof"
          },
          {
            "id": "p3",
            "stepBadge": "3. Play With It",
            "caption": "Inspect the bouncer gate for `a[i]` — `get_elem_tactic` accepts proven indices automatically and rejects unproven ones statically!",
            "durationMs": 2800,
            "highlightCode": "example (a : Array Nat) (i : Nat) (h : i + 1 < a.size) : Nat := a[i]",
            "leanCheck": "example (a : Array Nat) (i : Nat) (h : i + 1 < a.size) : Nat := a[i]",
            "visual": {
              "template": "bouncer-gate",
              "title": "get_elem_tactic AUTO-PROVER",
              "gateRule": "Requires proof of `i < a.size`",
              "visitors": [
                {
                  "id": "pv1",
                  "name": "a[i] with h : i + 1 < a.size",
                  "badge": "omega solves!",
                  "pass": true,
                  "verdict": "PROVED",
                  "reason": "get_elem_tactic derives i < a.size automatically!"
                },
                {
                  "id": "pv2",
                  "name": "a[i] with no bound",
                  "badge": "Unbounded i",
                  "pass": false,
                  "verdict": "BLOCKED",
                  "reason": "Cannot prove i < a.size without hypothesis!"
                }
              ],
              "activeVisitor": 0
            }
          }
        ],
        "analogy": {
          "world": "Logical Specification + `@[extern]` C Fast Path",
          "setting": "Lean defines `Array` logically via `toList` so theorems stay simple, while replacing runtime primitives via `@[extern]` C routines with identical pure semantics!",
          "icon": "notebook",
          "bridge": [
            {
              "realLife": "Logical spec",
              "inLean": "`arr.size = arr.toList.length`",
              "familiar": "Definitional `rfl`"
            },
            {
              "realLife": "Auto bounds tactic",
              "inLean": "`get_elem_tactic` (`omega`)",
              "familiar": "Discharges `i < a.size`"
            },
            {
              "realLife": "Refined runtime",
              "inLean": "`@[extern]` C buffer",
              "familiar": "Verified performance"
            }
          ]
        }
      }
    }
  },
  {
    "id": "fpil-dense-chaining-coercions",
    "conceptTag": "Chaining Coercions",
    "summary": "Define `Coe Pos Nat` once, and Lean AUTOMATICALLY chains it with the built-in `Coe Nat Int` to get `Pos → Int` — without ever looping on cycles!",
    "defaultPersona": "beginner",
    "anchor": {
      "book": "fpil",
      "pagePath": "Overloading-and-Type-Classes/Coercions/",
      "sectionId": "chaining-coercions",
      "quoteExact": "When searching for coercions, Lean will attempt to assemble a coercion out of a chain of smaller coercions.",
      "fallbackIndex": 0
    },
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Snapping Travel Adapters Together (`Pos → Nat → Int`!)",
        "takeaway": "You don't need to build a converter for every pair of types! Give Lean `Pos → Nat`, and it snaps onto the existing `Nat → Int` plug automatically — and detects loops so it never gets stuck!",
        "steps": [
          {
            "id": "b1",
            "caption": "Click through the adapter chain! `Pos` snaps into `Nat`, and `Nat` snaps straight into `Int`!",
            "durationMs": 2900,
            "highlightCode": "structure MyPos where\n  val : Nat\ninstance : Coe MyPos Nat where coe p := p.val\ndef asInt (p : MyPos) : Int := p  -- chains Pos → Nat → Int!",
            "leanCheck": "structure MyPosC where\n  val : Nat\nlocal instance : Coe MyPosC Nat where coe p := p.val\ndef posAsInt (p : MyPosC) : Int := p\nexample : posAsInt ⟨3⟩ = 3 := rfl",
            "funTip": "Even if `A → B` AND `B → A` both exist, Lean tracks visited types so it NEVER enters an infinite loop!",
            "visual": {
              "template": "rewrite-lens",
              "title": "AUTO-CHAINING COERCION ADAPTERS",
              "goalBadge": "MyPos → Int",
              "promptHint": "Click each hop to watch Lean assemble the chain!",
              "steps": [
                {
                  "id": "cc0",
                  "actionLabel": "Start: p : MyPos",
                  "ruleNote": "Slot expects `Int`, but we have `p : MyPos`.",
                  "beforeExpr": "",
                  "focusExpr": "p : MyPos",
                  "afterExpr": "  (needs Int)",
                  "status": "start",
                  "selected": true
                },
                {
                  "id": "cc1",
                  "actionLabel": "Hop 1: Coe MyPos Nat",
                  "ruleNote": "Applies our custom `MyPos → Nat` adapter.",
                  "beforeExpr": "Coe.coe ",
                  "focusExpr": "(p : Nat)",
                  "afterExpr": "",
                  "status": "rewriting"
                },
                {
                  "id": "cc2",
                  "actionLabel": "Hop 2: Coe Nat Int",
                  "ruleNote": "Chains built-in `Nat → Int` adapter → `Int` achieved!",
                  "beforeExpr": "Int.ofNat ",
                  "focusExpr": "(p.val) : Int",
                  "afterExpr": " ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "1. Everyday Picture"
          },
          {
            "id": "b2",
            "caption": "And what about circular adapters (`A ↔ B`)? Lean's searcher remembers visited nodes and stops safely!",
            "durationMs": 2600,
            "highlightCode": "-- Circular Coe A B + Coe B A compiles safely with zero hang!",
            "leanCheck": "inductive CycleA | a\ninductive CycleB | b\nlocal instance : Coe CycleA CycleB where coe _ := .b\nlocal instance : Coe CycleB CycleA where coe _ := .a\nexample : (CycleA.a : CycleB) = .b := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "cy-a",
                  "label": "CycleA",
                  "typeBadge": "Visited ✓",
                  "role": "type"
                },
                {
                  "id": "cy-b",
                  "label": "CycleB",
                  "typeBadge": "Visited ✓",
                  "role": "value",
                  "highlight": true
                }
              ],
              "arrows": [
                {
                  "from": "cy-a",
                  "to": "cy-b",
                  "label": "Coe A B"
                },
                {
                  "from": "cy-b",
                  "to": "cy-a",
                  "label": "cycle pruned!",
                  "dashed": true
                }
              ],
              "callout": "Tabled search detects cycles automatically — zero compiler hangs!"
            },
            "stepBadge": "2. Cycle Protection"
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Test the adapter socket to see which coercion chains snap together automatically vs stop cleanly!",
            "durationMs": 2800,
            "highlightCode": "def n : Int := MyPos.mk 9  -- chains MyPos → Nat → Int!",
            "leanCheck": "structure MyPosB3 where\n  val : Nat\nlocal instance : Coe MyPosB3 Nat where coe p := p.val\nexample : (MyPosB3.mk 9 : Int) = 9 := rfl",
            "visual": {
              "template": "adapter-socket",
              "socketName": "Chained Coercion (CoeTC)",
              "socketSignature": "Pos → Nat → Int",
              "callExample": "(p : Target)",
              "adapters": [
                {
                  "id": "a1",
                  "typeName": "MyPos → Nat",
                  "behavior": "1 hop (direct Coe)",
                  "sampleResult": "9 : Nat",
                  "available": true
                },
                {
                  "id": "a2",
                  "typeName": "MyPos → Int",
                  "behavior": "2 hops (Pos → Nat → Int!)",
                  "sampleResult": "9 : Int ✓",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "a3",
                  "typeName": "MyPos → String",
                  "behavior": "No chain exists!",
                  "sampleResult": "Clean error!",
                  "available": false
                }
              ]
            }
          }
        ],
        "analogy": {
          "world": "Snapping Travel Plug Adapters Together",
          "setting": "Snap a `Pos → Nat` travel adapter onto the built-in `Nat → Int` adapter and Lean automatically routes `Pos → Int` — while refusing to spin in circles on `A ↔ B` loops!",
          "icon": "socket",
          "bridge": [
            {
              "realLife": "One travel adapter",
              "inLean": "`Coe MyPos Nat`"
            },
            {
              "realLife": "Auto-snapped chain!",
              "inLean": "`MyPos → Nat → Int`"
            },
            {
              "realLife": "Loop-proof safety!",
              "inLean": "`A ↔ B` never hangs!"
            }
          ]
        }
      },
      "oop": {
        "kind": "scene",
        "title": "Transitive `From`/`Into` Chains With Automatic Cycle Protection",
        "takeaway": "Unlike C++ (which limits you to 1 user-defined conversion) or Rust (which requires explicit `.into()` at every step), Lean automatically composes multi-hop `Coe` chains safely!",
        "steps": [
          {
            "id": "o1",
            "caption": "Define `Coe Pos Nat` once and get `Pos → Int` for free via transitive synthesis (`CoeTC`).",
            "durationMs": 2800,
            "highlightCode": "def posAsInt (p : MyPos) : Int := p",
            "leanCheck": "structure MyPosOop where\n  val : Nat\nlocal instance : Coe MyPosOop Nat where coe p := p.val\nexample : (MyPosOop.mk 5 : Int) = 5 := rfl",
            "visual": {
              "template": "mental-bridge",
              "fromLang": "C++ / Rust Conversions",
              "toLang": "Lean `Coe` Chaining",
              "fromCode": "// C++: only 1 user-defined conversion allowed!\n// Rust: must write `Nat::from(p).into()`",
              "toCode": "instance : Coe Pos Nat where ...\ndef x : Int := myPos -- chains Pos → Nat → Int!",
              "mappings": [
                {
                  "fromTerm": "Multi-hop `.into().into()`",
                  "toTerm": "Automatic `CoeTC` chain",
                  "note": "Lean stitches converters end-to-end",
                  "active": true
                },
                {
                  "fromTerm": "Ambiguous cycle risk",
                  "toTerm": "Cycle-safe tabled search",
                  "note": "Circular `A ↔ B` never diverges"
                }
              ]
            },
            "stepBadge": "1. OOP Contrast",
            "funTip": "Always register single-hop `Coe` instances — Lean synthesizes transitive `CoeTC` chains for you automatically!"
          },
          {
            "id": "o2",
            "caption": "Watch the two hops combine cleanly into one elaborated expression.",
            "durationMs": 2500,
            "highlightCode": "example : (MyPos.mk 5 : Int) = 5 := rfl",
            "leanCheck": "example : ((5 : Nat) : Int) = 5 := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "oc-p",
                  "label": "Pos",
                  "typeBadge": "Start",
                  "role": "type"
                },
                {
                  "id": "oc-n",
                  "label": "Nat",
                  "typeBadge": "Bridge",
                  "role": "prop"
                },
                {
                  "id": "oc-i",
                  "label": "Int ✓",
                  "typeBadge": "Target",
                  "role": "value",
                  "highlight": true
                }
              ],
              "arrows": [
                {
                  "from": "oc-p",
                  "to": "oc-n",
                  "label": "Coe Pos Nat"
                },
                {
                  "from": "oc-n",
                  "to": "oc-i",
                  "label": "Coe Nat Int"
                }
              ]
            },
            "stepBadge": "2. Multi-Hop Path"
          },
          {
            "id": "o3",
            "stepBadge": "3. Play With It",
            "caption": "Test a 2-hop chain (`MyPos → Nat → Int`) in the adapter socket!",
            "durationMs": 2800,
            "highlightCode": "example : (MyPos.mk 5 : Int) + (-2 : Int) = 3 := rfl",
            "leanCheck": "structure MyPosO3 where\n  val : Nat\nlocal instance : Coe MyPosO3 Nat where coe p := p.val\nexample : (MyPosO3.mk 5 : Int) + (-2 : Int) = 3 := rfl",
            "visual": {
              "template": "adapter-socket",
              "socketName": "Multi-Hop Target",
              "socketSignature": "CoeTC MyPos Target",
              "callExample": "(MyPos.mk 5 : T)",
              "adapters": [
                {
                  "id": "oa1",
                  "typeName": "Nat (1 hop)",
                  "behavior": "MyPos.val",
                  "sampleResult": "5 : Nat",
                  "available": true
                },
                {
                  "id": "oa2",
                  "typeName": "Int (2 hops)",
                  "behavior": "Int.ofNat ∘ MyPos.val",
                  "sampleResult": "5 : Int ✓",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "oa3",
                  "typeName": "Bool (0 paths)",
                  "behavior": "No coercion path",
                  "sampleResult": "Compile error!",
                  "available": false
                }
              ]
            }
          }
        ],
        "analogy": {
          "world": "Transitive `From`/`Into` Without Manual `.into().into()`",
          "setting": "C++ caps implicit conversions at 1 user step and Rust requires manual `.into().into()`; Lean's `CoeTC` chains multi-hop coercions safely with cycle detection!",
          "icon": "socket",
          "bridge": [
            {
              "realLife": "Single user conversion",
              "inLean": "`Coe A B`",
              "familiar": "C++ `operator B()`"
            },
            {
              "realLife": "Multi-hop chain",
              "inLean": "`CoeTC A C`",
              "familiar": "Auto `.into().into()`!"
            },
            {
              "realLife": "Cycle termination",
              "inLean": "Tabled search guard",
              "familiar": "Never infinite-loops!"
            }
          ]
        }
      },
      "fp": {
        "kind": "scene",
        "title": "Transitive Closure (`CoeTC`) Over `Coe` Morphisms",
        "takeaway": "Lean automatically computes the transitive closure `CoeTC` of all registered `Coe` instances using tabled type-class resolution — composing morphisms without looping on isomorphisms (`A ↔ B`)!",
        "steps": [
          {
            "id": "f1",
            "caption": "`Coe` defines single edges in the conversion graph; `CoeTC` finds paths automatically!",
            "durationMs": 2800,
            "highlightCode": "example (p : MyPos) : Int := p  -- elaborates to ↑↑p",
            "leanCheck": "structure MyPosFp where\n  val : Nat\nlocal instance : Coe MyPosFp Nat where coe p := p.val\nexample : (MyPosFp.mk 8 : Int) = 8 := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "TRANSITIVE CLOSURE `CoeTC`",
              "steps": [
                {
                  "id": "fc-1",
                  "actionLabel": "p : MyPos",
                  "ruleNote": "Need `CoeTC MyPos Int`.",
                  "beforeExpr": "",
                  "focusExpr": "p",
                  "afterExpr": " : Int?",
                  "status": "start",
                  "selected": true
                },
                {
                  "id": "fc-2",
                  "actionLabel": "Compose edges",
                  "ruleNote": "`CoeTC.step` composes `Coe MyPos Nat` then `Coe Nat Int`!",
                  "beforeExpr": "Int.ofNat (",
                  "focusExpr": "p.val",
                  "afterExpr": ") : Int ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "1. Transitive Closure",
            "funTip": "Define `Coe` (never directly `CoeTC`) for individual edges so Lean's transitive closure stays clean and cycle-free!"
          },
          {
            "id": "f2",
            "caption": "Isomorphic types (`Coe A B` and `Coe B A`) work harmoniously because tabled resolution prunes cycles.",
            "durationMs": 2500,
            "highlightCode": "instance : Coe A B ...; instance : Coe B A ...",
            "leanCheck": "inductive CycAFp2 | a\ninductive CycBFp2 | b\nlocal instance : Coe CycAFp2 CycBFp2 := ⟨fun _ => .b⟩\nlocal instance : Coe CycBFp2 CycAFp2 := ⟨fun _ => .a⟩\nexample : (CycAFp2.a : CycBFp2) = .b := rfl",
            "visual": {
              "template": "adapter-socket",
              "socketName": "CoeTC Path Finder",
              "socketSignature": "Transitive Coe graph",
              "callExample": "(p : Int)",
              "adapters": [
                {
                  "id": "fch-1",
                  "typeName": "Pos → Nat → Int",
                  "instanceName": "2-hop chain",
                  "behavior": "Int.ofNat (Pos.toNat p)",
                  "sampleResult": "Found automatically ✓",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "fch-2",
                  "typeName": "A → B → A",
                  "instanceName": "Cycle guarded",
                  "behavior": "Tabling prevents infinite loop",
                  "sampleResult": "Terminates safely ✓",
                  "available": true
                }
              ]
            },
            "stepBadge": "2. Cycle Safety"
          },
          {
            "id": "f3",
            "stepBadge": "3. Play With It",
            "caption": "Verify that even when `IsoA ↔ IsoB` have mutual coercions, Lean searches cleanly without diverging!",
            "durationMs": 2800,
            "highlightCode": "local instance : Coe IsoA IsoB := ⟨...⟩\nlocal instance : Coe IsoB IsoA := ⟨...⟩",
            "leanCheck": "inductive IsoAF3 | a\ninductive IsoBF3 | b\nlocal instance : Coe IsoAF3 IsoBF3 := ⟨fun _ => .b⟩\nlocal instance : Coe IsoBF3 IsoAF3 := ⟨fun _ => .a⟩\nexample : (IsoAF3.a : IsoBF3) = .b ∧ (IsoBF3.b : IsoAF3) = .a := ⟨rfl, rfl⟩",
            "visual": {
              "template": "bouncer-gate",
              "title": "CYCLE-SAFE COERCION SEARCH",
              "gateRule": "Tabled search prunes already-visited nodes",
              "visitors": [
                {
                  "id": "fv1",
                  "name": "IsoA → IsoB (mutual)",
                  "badge": "1-hop path",
                  "pass": true,
                  "verdict": "FOUND",
                  "reason": "Finds direct edge immediately without looping!"
                },
                {
                  "id": "fv2",
                  "name": "IsoA → String (via cycle)",
                  "badge": "Visited A, B",
                  "pass": false,
                  "verdict": "TERMINATED",
                  "reason": "Detects A ↔ B cycle and fails cleanly in ms!"
                }
              ],
              "activeVisitor": 0
            }
          }
        ],
        "analogy": {
          "world": "Transitive Closure (`CoeTC`) Over Coercion Graph Edges",
          "setting": "Each `Coe α β` declares one directed edge; `CoeTC` computes the tabled transitive closure while pruning cycles on isomorphisms (`A ↔ B`)!",
          "icon": "socket",
          "bridge": [
            {
              "realLife": "Graph edge",
              "inLean": "`Coe α β`",
              "familiar": "Single morphism"
            },
            {
              "realLife": "Transitive path",
              "inLean": "`CoeTC α γ`",
              "familiar": "Category composition"
            },
            {
              "realLife": "Cycle pruning",
              "inLean": "SLG tabling",
              "familiar": "Safe mutual coercions!"
            }
          ]
        }
      },
      "prover": {
        "kind": "scene",
        "title": "Transitive `CoeTC` & Tabling Cycle Termination",
        "takeaway": "Lean layers `Coe` → `CoeTC` (transitive closure) → `CoeT`, relying on tabled type-class resolution so symmetric coercions (`Coe A B`, `Coe B A`) never cause divergence.",
        "steps": [
          {
            "id": "p1",
            "caption": "Inspect how `CoeTC` chains `Coe` steps into explicit nested coercions (`↑↑p`) visible in proof states.",
            "durationMs": 2800,
            "highlightCode": "example (p : MyPos) : (p : Int) = Int.ofNat p.val := rfl",
            "leanCheck": "structure MyPosPr where\n  val : Nat\nlocal instance : Coe MyPosPr Nat where coe p := p.val\nexample (p : MyPosPr) : (p : Int) = Int.ofNat p.val := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "ELABORATED CHAIN = `rfl`",
              "steps": [
                {
                  "id": "pc-1",
                  "actionLabel": "(p : Int)",
                  "ruleNote": "Synthesizes `CoeTC MyPos Int`.",
                  "beforeExpr": "",
                  "focusExpr": "(p : Int)",
                  "afterExpr": "",
                  "status": "start",
                  "selected": true
                },
                {
                  "id": "pc-2",
                  "actionLabel": "Expanded term",
                  "ruleNote": "Definitionally equal to `Int.ofNat p.val`!",
                  "beforeExpr": "",
                  "focusExpr": "Int.ofNat p.val",
                  "afterExpr": " ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "1. Chained `CoeTC`",
            "funTip": "Hover over `↑` in the InfoView anytime to see the EXACT chained coercion functions Lean inserted!"
          },
          {
            "id": "p2",
            "caption": "Remember: keep coercion graphs coherent (if two paths `A → B → D` and `A → C → D` exist, they should agree propositionally!).",
            "durationMs": 2600,
            "highlightCode": "-- Coherent diamond: both paths produce the same value in D",
            "leanCheck": "example (n : Nat) : Int.ofNat n = (n : Int) := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "pc-a",
                  "label": "Coe α β",
                  "typeBadge": "Single edge",
                  "role": "type"
                },
                {
                  "id": "pc-b",
                  "label": "CoeTC α γ",
                  "typeBadge": "Transitive path",
                  "value": "Cycle-safe via SLG tabling",
                  "role": "proof",
                  "highlight": true
                }
              ],
              "arrows": [
                {
                  "from": "pc-a",
                  "to": "pc-b",
                  "label": "closure"
                }
              ]
            },
            "stepBadge": "2. Kernel Expansion"
          },
          {
            "id": "p3",
            "stepBadge": "3. Play With It",
            "caption": "Balance the surface chained coercion `(p : Int)` against its explicit 2-hop kernel composition `Int.ofNat p.val`!",
            "durationMs": 2800,
            "highlightCode": "example (p : MyPos) : (p : Int) = Int.ofNat p.val := rfl",
            "leanCheck": "structure MyPosP3 where\n  val : Nat\nlocal instance : Coe MyPosP3 Nat := ⟨fun p => p.val⟩\nexample (p : MyPosP3) : (p : Int) = Int.ofNat p.val := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "CHAINED COERCION EXPANSION",
              "leftPan": {
                "label": "Surface",
                "expr": "(p : Int)"
              },
              "rightPan": {
                "label": "Kernel",
                "expr": "Int.ofNat p.val"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "ps1",
                  "buttonLabel": "Check rfl",
                  "leftExpr": "Int.ofNat p.val",
                  "rightExpr": "Int.ofNat p.val",
                  "tilt": "balanced",
                  "rule": "CoeTC.trans",
                  "note": "Both hops compose definitionally!"
                }
              ],
              "stamp": "rfl ✓"
            }
          }
        ],
        "analogy": {
          "world": "Tabled `Coe → CoeTC → CoeT` Hierarchy",
          "setting": "Lean decomposes coercions into `Coe` (step), `CoeTC` (transitive closure), and `CoeT` (final hook) — all elaborated explicitly with `↑` in the InfoView!",
          "icon": "socket",
          "bridge": [
            {
              "realLife": "Explicit kernel term",
              "inLean": "`↑p` (`CoeT.coe p`)",
              "familiar": "Visible in InfoView"
            },
            {
              "realLife": "Simp normal form",
              "inLean": "`@[coe]` + `norm_cast`",
              "familiar": "Clean arithmetic proofs"
            },
            {
              "realLife": "Coherence care",
              "inLean": "Keep diamond paths equal",
              "familiar": "Avoid conflicting `Coe`"
            }
          ]
        }
      }
    }
  },
  {
    "id": "fpil-dense-coefun",
    "conceptTag": "Callable Structs (CoeFun)",
    "summary": "`CoeFun` turns an ordinary data structure (like `Adder { howMuch := 5 }`) into something you can CALL like a function (`add5 3 = 8`), even letting the function signature depend on the struct's value!",
    "defaultPersona": "beginner",
    "anchor": {
      "book": "fpil",
      "pagePath": "Overloading-and-Type-Classes/Coercions/",
      "sectionId": "CoeFun",
      "quoteExact": "A type class called CoeFun can transform values from non-function types to function types.",
      "fallbackIndex": 1
    },
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Data Boxes That Can Be Called Like Functions (`add5 3 = 8`!)",
        "takeaway": "Sometimes you want a value you can BOTH inspect (`add5.howMuch = 5`) AND call like a function (`add5 3 = 8`). `CoeFun` gives any `structure` a callable superpower!",
        "steps": [
          {
            "id": "b1",
            "caption": "Watch `Adder { howMuch := 5 }` act like a normal data box AND a live `+5` machine at the same time!",
            "durationMs": 2900,
            "highlightCode": "structure Adder where\n  howMuch : Nat\ninstance : CoeFun Adder (fun _ => Nat → Nat) where\n  coe a := (· + a.howMuch)\ndef add5 : Adder := ⟨5⟩\n#eval add5 3  -- 8!",
            "leanCheck": "structure AdderD where\n  howMuch : Nat\nlocal instance : CoeFun AdderD (fun _ => Nat → Nat) where\n  coe a := (· + a.howMuch)\ndef add5D : AdderD := ⟨5⟩\nexample : add5D 3 = 8 := rfl",
            "funTip": "With a plain `fun x => x + 5`, you can't inspect the `5` inside — with `Adder` + `CoeFun`, you can BOTH inspect `add5.howMuch` AND call `add5 3`!",
            "visual": {
              "template": "function-pipe",
              "machineName": "add5 : Adder (via CoeFun)",
              "machineSignature": "Adder ⇝ (Nat → Nat)",
              "input": {
                "label": "3",
                "type": "Nat",
                "stage": "entering"
              },
              "stages": [
                {
                  "label": "CoeFun unwraps add5",
                  "sublabel": "Reads add5.howMuch = 5",
                  "active": true,
                  "role": "type"
                },
                {
                  "label": "Computes 3 + 5",
                  "sublabel": "Runs (· + 5)",
                  "active": true,
                  "role": "value"
                }
              ],
              "output": {
                "label": "8",
                "type": "Nat",
                "visible": true,
                "role": "value"
              },
              "interactiveInputs": [
                {
                  "label": "3",
                  "result": "8",
                  "note": "add5 3 = 3 + 5 = 8!"
                },
                {
                  "label": "10",
                  "result": "15",
                  "note": "add5 10 = 10 + 5 = 15!"
                },
                {
                  "label": "0",
                  "result": "5",
                  "note": "add5 0 = 0 + 5 = 5!"
                }
              ]
            },
            "stepBadge": "1. Everyday Picture"
          },
          {
            "id": "b2",
            "caption": "Notice the second parameter `(fun _ => Nat → Nat)` — because it's a FUNCTION of the value, different structs can even morph into DIFFERENT function types!",
            "durationMs": 2800,
            "highlightCode": "instance : CoeFun Adder (fun _ => Nat → Nat) where ...",
            "leanCheck": "example : (fun x : Nat => x + 5) 3 = 8 := rfl",
            "visual": {
              "template": "dependent-dial",
              "title": "COEFUN COMPUTES THE FUNCTION TYPE!",
              "signature": "CoeFun α (γ : α → Type)",
              "inputParam": "Struct value",
              "cases": [
                {
                  "id": "cf-1",
                  "inputValue": "add5 : Adder",
                  "resultingType": "Nat → Nat",
                  "sampleOutput": "add5 3 ⟹ 8",
                  "note": "All `Adder`s coerce to `Nat → Nat` AND keep `.howMuch` readable!",
                  "role": "value",
                  "selected": true
                },
                {
                  "id": "cf-2",
                  "inputValue": "DepFunctor (tag := str)",
                  "resultingType": "String → String",
                  "sampleOutput": "f \"hi\" ⟹ \"hi!\"",
                  "note": "Because `γ` takes the value itself, the callable type can even depend on fields!",
                  "role": "type"
                }
              ]
            },
            "stepBadge": "2. Dependent Type"
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Drop coins into the `add5` vending machine — both calling it (`add5 10 = 15`) and inspecting it (`add5.howMuch = 5`) work side by side!",
            "durationMs": 2800,
            "highlightCode": "example : add5 10 = 15 ∧ add5.howMuch = 5 := ⟨rfl, rfl⟩",
            "leanCheck": "structure AdderB3 where\n  howMuch : Nat\nlocal instance : CoeFun AdderB3 (fun _ => Nat → Nat) := ⟨fun a x => x + a.howMuch⟩\nexample : (AdderB3.mk 5) 10 = 15 ∧ (AdderB3.mk 5).howMuch = 5 := ⟨rfl, rfl⟩",
            "visual": {
              "template": "vending-machine",
              "mode": "function",
              "title": "CALLABLE & INSPECTABLE BOX",
              "machineLabel": "add5 : Adder",
              "slots": [
                {
                  "id": "v1",
                  "coinLabel": "add5 10",
                  "outputLabel": "15",
                  "outputType": "CoeFun call",
                  "chuteShape": "capsule",
                  "note": "Acts like a normal `+ 5` function!"
                },
                {
                  "id": "v2",
                  "coinLabel": "add5.howMuch",
                  "outputLabel": "5",
                  "outputType": "Data field",
                  "chuteShape": "box",
                  "note": "Still a regular inspectable structure!"
                }
              ],
              "activeSlot": 0
            }
          }
        ],
        "analogy": {
          "world": "Data Boxes That Also Run Like Machines",
          "setting": "A plain function hides its settings inside a black box; with `CoeFun`, `add5` is BOTH a readable box (`add5.howMuch = 5`) AND a runnable `+5` machine (`add5 3 = 8`)!",
          "icon": "vending",
          "bridge": [
            {
              "realLife": "Readable label on box",
              "inLean": "`add5.howMuch = 5`"
            },
            {
              "realLife": "Run box like a machine!",
              "inLean": "`add5 3 = 8` via `CoeFun`"
            },
            {
              "realLife": "Dependent output type",
              "inLean": "`CoeFun α (fun a => ...)`"
            }
          ]
        }
      },
      "oop": {
        "kind": "scene",
        "title": "Lean's Version of Python `__call__` / C++ `operator()` / Kotlin `invoke`!",
        "takeaway": "Functor objects in C++ (`operator()`) and callable classes in Python (`__call__`) bundle inspectable fields + call syntax. `CoeFun` gives Lean the exact same superpower — with dependent return types!",
        "steps": [
          {
            "id": "o1",
            "caption": "Compare Python's `__call__` or C++'s `operator()` directly with Lean's `CoeFun`!",
            "durationMs": 2800,
            "highlightCode": "instance : CoeFun Adder (fun _ => Nat → Nat) where\n  coe a := (· + a.howMuch)",
            "leanCheck": "structure AdderOop where\n  howMuch : Nat\nlocal instance : CoeFun AdderOop (fun _ => Nat → Nat) where coe a := (· + a.howMuch)\nexample : (AdderOop.mk 7) 2 = 9 := rfl",
            "visual": {
              "template": "mental-bridge",
              "fromLang": "Python / C++ Callable Object",
              "toLang": "Lean 4 `CoeFun`",
              "fromCode": "class Adder:\n  def __init__(self, n): self.howMuch = n\n  def __call__(self, x): return x + self.howMuch",
              "toCode": "structure Adder where howMuch : Nat\ninstance : CoeFun Adder (fun _ => Nat → Nat) where\n  coe a := (· + a.howMuch)",
              "mappings": [
                {
                  "fromTerm": "def __call__(self, x)",
                  "toTerm": "instance : CoeFun Adder ...",
                  "note": "Makes `add5 3` invoke `.coe add5 3`",
                  "active": true
                },
                {
                  "fromTerm": "add5.howMuch",
                  "toTerm": "add5.howMuch",
                  "note": "Data fields remain 100% inspectable!"
                }
              ]
            },
            "stepBadge": "1. OOP Contrast",
            "funTip": "Unlike plain lambdas, callable `CoeFun` structs can derive `BEq`, `Repr`, and serialize cleanly to JSON!"
          },
          {
            "id": "o2",
            "caption": "Test calling `add5` with interactive inputs!",
            "durationMs": 2500,
            "highlightCode": "example : (Adder.mk 5) 10 = 15 := rfl",
            "leanCheck": "structure AdderOop2 where\n  howMuch : Nat\nlocal instance : CoeFun AdderOop2 (fun _ => Nat → Nat) := ⟨fun a x => x + a.howMuch⟩\nexample : (AdderOop2.mk 5) 10 = 15 := rfl",
            "visual": {
              "template": "function-pipe",
              "machineName": "Adder.mk 5",
              "machineSignature": "operator()(x : Nat) : Nat",
              "input": {
                "label": "10",
                "type": "Nat",
                "stage": "entering"
              },
              "stages": [
                {
                  "label": "x + self.howMuch",
                  "sublabel": "10 + 5",
                  "active": true,
                  "role": "value"
                }
              ],
              "output": {
                "label": "15",
                "type": "Nat",
                "visible": true,
                "role": "value"
              },
              "interactiveInputs": [
                {
                  "label": "10",
                  "result": "15"
                },
                {
                  "label": "20",
                  "result": "25"
                }
              ]
            },
            "stepBadge": "2. Play With It"
          },
          {
            "id": "o3",
            "stepBadge": "3. In Lean 4",
            "caption": "Because `Adder` is plain data, you can even derive `BEq` to compare two callable `Adder`s for equality (`add5 == Adder.mk 5`)!",
            "durationMs": 2800,
            "highlightCode": "structure Adder where howMuch : Nat deriving BEq\n#eval (Adder.mk 5 == Adder.mk 5)  -- true!",
            "leanCheck": "structure AdderO3 where\n  howMuch : Nat\n  deriving BEq\nlocal instance : CoeFun AdderO3 (fun _ => Nat → Nat) := ⟨fun a x => x + a.howMuch⟩\nexample : (AdderO3.mk 5 == AdderO3.mk 5) = true ∧ (AdderO3.mk 5) 4 = 9 := ⟨rfl, rfl⟩",
            "visual": {
              "template": "real-world-ledger",
              "mode": "receipt-vs-board",
              "title": "LAMBDA VS CALLABLE STRUCT",
              "items": [
                {
                  "id": "o3a",
                  "label": "fun x => x + 5",
                  "detail": "Opaque closure — cannot inspect or compare with `==`!",
                  "badge": "Opaque"
                },
                {
                  "id": "o3b",
                  "label": "Adder.mk 5 + CoeFun",
                  "detail": "Callable AND supports `.howMuch` + `deriving BEq`!",
                  "badge": "Inspectable",
                  "active": true
                }
              ]
            }
          }
        ],
        "analogy": {
          "world": "Python `__call__` / C++ `operator()` With Dependent Signatures",
          "setting": "Bundle configuration fields and call syntax into one zero-cost struct — just like C++ functor objects, plus compile-time dependent signatures!",
          "icon": "vending",
          "bridge": [
            {
              "realLife": "Callable object",
              "inLean": "`CoeFun Adder ...`",
              "familiar": "Python `__call__` / Kotlin `invoke`"
            },
            {
              "realLife": "Inspectable fields",
              "inLean": "`add5.howMuch`",
              "familiar": "Regular struct properties"
            },
            {
              "realLife": "Zero vtable",
              "inLean": "Static `CoeFun.coe`",
              "familiar": "C++ inlined `operator()`"
            }
          ]
        }
      },
      "fp": {
        "kind": "scene",
        "title": "Defunctionalization Made Ergonomic (`CoeFun α γ`)",
        "takeaway": "Defunctionalizing closures into inspectable/serializable data normally ruins call-site ergonomics (`apply adder 3`). `CoeFun` lets you keep inspectable data AND direct application syntax `adder 3`!",
        "steps": [
          {
            "id": "f1",
            "caption": "Notice `CoeFun`'s second parameter `γ : α → Sort v` is an `outParam`: Lean computes the target Pi-type from the data value itself!",
            "durationMs": 2900,
            "highlightCode": "class CoeFun (α : Sort u) (γ : outParam (α → Sort v)) where\n  coe : (f : α) → γ f",
            "leanCheck": "structure Affine where\n  m : Nat\n  b : Nat\nlocal instance : CoeFun Affine (fun _ => Nat → Nat) where coe f x := f.m * x + f.b\nexample : (Affine.mk 2 3) 4 = 11 := rfl",
            "visual": {
              "template": "dependent-dial",
              "title": "DEPENDENT `outParam` γ : α → Type",
              "signature": "coe : (f : α) → γ f",
              "inputParam": "Defunctionalized value",
              "cases": [
                {
                  "id": "fcf-1",
                  "inputValue": "Affine.mk 2 3",
                  "resultingType": "Nat → Nat",
                  "sampleOutput": "(Affine.mk 2 3) 4 = 11",
                  "note": "Inspectable slope/intercept AND callable like an ordinary function!",
                  "role": "value",
                  "selected": true
                },
                {
                  "id": "fcf-2",
                  "inputValue": "Hom A B (morphism)",
                  "resultingType": "A → B",
                  "sampleOutput": "hom x : B",
                  "note": "Bundled homomorphisms (`MonoidHom`, `ContinuousMap`) use `CoeFun` everywhere in Lean!",
                  "role": "type"
                }
              ]
            },
            "stepBadge": "1. Dependent `outParam`",
            "funTip": "Defunctionalization + `CoeFun` lets you differentiate, optimize, or pretty-print symbolic functions AND evaluate them with normal call syntax!"
          },
          {
            "id": "f2",
            "caption": "Whenever Lean sees `f x` where `f` isn't a function, it automatically tries `CoeFun`!",
            "durationMs": 2500,
            "highlightCode": "example : (Affine.mk 3 1) 5 = 16 := rfl",
            "leanCheck": "structure AffineF2 where\n  m : Nat\n  b : Nat\nlocal instance : CoeFun AffineF2 (fun _ => Nat → Nat) := ⟨fun f x => f.m * x + f.b⟩\nexample : (AffineF2.mk 3 1) 5 = 16 := rfl",
            "visual": {
              "template": "adapter-socket",
              "socketName": "Call Position (`f x`)",
              "socketSignature": "CoeFun α γ",
              "callExample": "affine 5",
              "adapters": [
                {
                  "id": "cf-a",
                  "typeName": "Affine",
                  "instanceName": "CoeFun Affine",
                  "behavior": "x ↦ f.m * x + f.b",
                  "sampleResult": "16 ✓",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "cf-b",
                  "typeName": "Nat",
                  "behavior": "Not callable",
                  "sampleResult": "Function expected!",
                  "available": false
                }
              ]
            },
            "stepBadge": "2. Call-Position Socket"
          },
          {
            "id": "f3",
            "stepBadge": "3. In Lean 4",
            "caption": "See a truly value-dependent `CoeFun` where `γ f` picks `Nat → Nat` or `String → String` based on a field of `f`!",
            "durationMs": 2800,
            "highlightCode": "structure TypedOp where T : Type; run : T → T\nlocal instance : CoeFun TypedOp (fun o => o.T → o.T) := ⟨fun o => o.run⟩",
            "leanCheck": "structure TypedOpF3 where\n  T : Type\n  run : T → T\nlocal instance : CoeFun TypedOpF3 (fun o => o.T → o.T) := ⟨fun o => o.run⟩\nexample : (TypedOpF3.mk Nat (· * 2)) 6 = 12 := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "DEPENDENT γ f SIGNATURES",
              "machineLabel": "o : TypedOp ⇝ o.T → o.T",
              "slots": [
                {
                  "id": "f3a",
                  "coinLabel": "T := Nat",
                  "outputLabel": "12",
                  "outputType": "Nat → Nat",
                  "chuteShape": "box",
                  "note": "o.T determines the exact call type!"
                },
                {
                  "id": "f3b",
                  "coinLabel": "T := Bool",
                  "outputLabel": "false",
                  "outputType": "Bool → Bool",
                  "chuteShape": "capsule",
                  "note": "Same struct type, different callable arrow!"
                }
              ],
              "activeSlot": 0
            }
          }
        ],
        "analogy": {
          "world": "Ergonomic Defunctionalization via Dependent `CoeFun`",
          "setting": "Represent functions as first-class AST data (`Affine { m, b }`) while keeping direct function-application syntax `f x` via `CoeFun α (γ : outParam (α → Sort v))`!",
          "icon": "vending",
          "bridge": [
            {
              "realLife": "Defunctionalized ADT",
              "inLean": "`structure Affine`",
              "familiar": "Inspectable closure data"
            },
            {
              "realLife": "Direct call syntax",
              "inLean": "`f 4 = 11`",
              "familiar": "No verbose `apply f 4`"
            },
            {
              "realLife": "Dependent `outParam`",
              "inLean": "`γ : α → Sort v`",
              "familiar": "Signature depends on `f`!"
            }
          ]
        }
      },
      "prover": {
        "kind": "scene",
        "title": "Bundled Morphisms (`Equiv`, `Hom`) via `CoeFun`",
        "takeaway": "In formalized math, functions bundled with proofs (like bijections `α ≃ β` or group homomorphisms) stay readable as `f x` thanks to `CoeFun` (similar to Coq's `Funclass` coercion)!",
        "steps": [
          {
            "id": "p1",
            "caption": "Bundle a function + its proof of injectivity into a structure, attach `CoeFun`, and apply it directly as `f x` in both code and theorems!",
            "durationMs": 2900,
            "highlightCode": "structure InjFun (α β : Type) where\n  toFun : α → β\n  inj : ∀ x y, toFun x = toFun y → x = y\ninstance : CoeFun (InjFun α β) (fun _ => α → β) where coe := InjFun.toFun",
            "leanCheck": "structure InjFun (α β : Type) where\n  toFun : α → β\n  inj : ∀ x y, toFun x = toFun y → x = y\nlocal instance : CoeFun (InjFun α β) (fun _ => α → β) where coe := InjFun.toFun\ndef idInj : InjFun Nat Nat := ⟨id, fun _ _ h => h⟩\nexample : idInj 4 = 4 := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "bh-1",
                  "label": "f : InjFun α β",
                  "typeBadge": "Bundled Morphism",
                  "role": "proof",
                  "nested": [
                    {
                      "label": "toFun : α → β",
                      "typeBadge": "carrier fn",
                      "role": "type"
                    },
                    {
                      "label": "inj : ∀ x y, ...",
                      "typeBadge": "proof field",
                      "role": "proof"
                    }
                  ]
                },
                {
                  "id": "bh-2",
                  "label": "f x",
                  "typeBadge": "Via CoeFun",
                  "value": "Elaborates to `f.toFun x`!",
                  "role": "value",
                  "highlight": true
                }
              ],
              "arrows": [
                {
                  "from": "bh-1",
                  "to": "bh-2",
                  "label": "CoeFun.coe"
                }
              ]
            },
            "stepBadge": "1. Bundled Morphisms",
            "funTip": "Attach `@[simp]` lemmas relating `⇑(f.comp g) x = f (g x)` so `simp` handles bundled morphisms effortlessly!"
          },
          {
            "id": "p2",
            "caption": "Because `γ : α → Sort v` can depend on `f`, `CoeFun` even handles dependent bundled maps cleanly!",
            "durationMs": 2500,
            "highlightCode": "example : idInj 9 = 9 := rfl",
            "leanCheck": "structure InjFunP2 (α β : Type) where\n  toFun : α → β\n  inj : ∀ x y, toFun x = toFun y → x = y\nlocal instance : CoeFun (InjFunP2 α β) (fun _ => α → β) := ⟨InjFunP2.toFun⟩\ndef idInjP2 : InjFunP2 Nat Nat := ⟨id, fun _ _ h => h⟩\nexample : idInjP2 9 = 9 := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "BUNDLED APPLICATION ELABORATION",
              "steps": [
                {
                  "id": "pcf-1",
                  "actionLabel": "Surface `f 9`",
                  "ruleNote": "`f` is a structure, not a raw arrow.",
                  "beforeExpr": "",
                  "focusExpr": "idInj 9",
                  "afterExpr": "",
                  "status": "start",
                  "selected": true
                },
                {
                  "id": "pcf-2",
                  "actionLabel": "CoeFun.coe",
                  "ruleNote": "Elaborates to `idInj.toFun 9 = 9`!",
                  "beforeExpr": "",
                  "focusExpr": "idInj.toFun 9 = 9",
                  "afterExpr": " ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "2. Elaboration Lens"
          },
          {
            "id": "p3",
            "stepBadge": "3. Play With It",
            "caption": "Verify on the balance scale that calling a bundled `InjFun` is definitionally equal (`rfl`) to calling `.toFun`!",
            "durationMs": 2800,
            "highlightCode": "example (f : InjFun α β) (x : α) : f x = f.toFun x := rfl",
            "leanCheck": "structure InjFunP3 (α β : Type) where\n  toFun : α → β\n  inj : ∀ x y, toFun x = toFun y → x = y\nlocal instance : CoeFun (InjFunP3 α β) (fun _ => α → β) := ⟨InjFunP3.toFun⟩\nexample (f : InjFunP3 α β) (x : α) : f x = f.toFun x := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "DEFINITIONAL COEFUN UNFOLD",
              "leftPan": {
                "label": "Surface",
                "expr": "⇑f x"
              },
              "rightPan": {
                "label": "Projection",
                "expr": "f.toFun x"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "p3s",
                  "buttonLabel": "Check rfl",
                  "leftExpr": "f.toFun x",
                  "rightExpr": "f.toFun x",
                  "tilt": "balanced",
                  "rule": "CoeFun.coe",
                  "note": "Definitionally equal — rfl!"
                }
              ],
              "stamp": "rfl ✓"
            }
          }
        ],
        "analogy": {
          "world": "Bundled Proof-Carrying Morphisms (`Equiv`, `Hom`)",
          "setting": "Attach `CoeFun` to structures bundling `toFun` + algebraic/injectivity proofs so `f x` reads cleanly like paper math (replacing Coq's `Funclass`)!",
          "icon": "vending",
          "bridge": [
            {
              "realLife": "Bundled map + proof",
              "inLean": "`InjFun α β`",
              "familiar": "Coq `>-> Funclass`"
            },
            {
              "realLife": "InfoView glyph",
              "inLean": "`⇑f x`",
              "familiar": "Marks `CoeFun.coe`"
            },
            {
              "realLife": "Definitional unwrap",
              "inLean": "`f x = f.toFun x := rfl`",
              "familiar": "Zero rewrite friction"
            }
          ]
        }
      }
    }
  },
  {
    "id": "fpil-dense-monad-pattern",
    "conceptTag": "One Monad API, 4 Effects",
    "summary": "Missing values (`Option`), rich errors (`Except`), audit logs (`WithLog`), and threaded counters (`State`) look totally different — yet ALL FOUR are literally the SAME two functions: `pure` + `andThen` (`>>=`)!",
    "defaultPersona": "beginner",
    "anchor": {
      "book": "fpil",
      "pagePath": "Monads/One-API___-Many-Applications/",
      "sectionId": "monad-as-design-pattern",
      "quoteExact": "This style of API is called a monad. While the idea of monads is derived from a branch of mathematics",
      "fallbackIndex": 0
    },
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "One Universal Plug (`>>=`), Four Totally Different Effects!",
        "takeaway": "You don't need category theory to understand a Monad! It's just ONE shared plumbing pipe (`andThen` / `>>=`) that swaps its secret hidden cargo: null-checks, error messages, log entries, or state counters!",
        "steps": [
          {
            "id": "b1",
            "caption": "Click each effect below! Notice how EVERY SINGLE ONE uses the exact same `pure` + `>>=` socket while carrying different hidden luggage!",
            "durationMs": 3100,
            "highlightCode": "-- Same `andThen` shape for ALL four:\n-- Option:  stops on `none`\n-- Except:  stops with error message\n-- WithLog: appends to log list\n-- State:   threads state `s` forward!",
            "leanCheck": "example : (some 2 >>= fun x => some (x + 3)) = some 5 := rfl\nexample : (Except.ok 2 >>= fun x => Except.ok (x + 3) : Except String Nat) = Except.ok 5 := rfl",
            "funTip": "Write ONE helper function using `Monad`, and it instantly works with `Option`, `Except`, `State`, AND `IO`!",
            "visual": {
              "template": "adapter-socket",
              "socketName": "Monad API (pure & >>=)",
              "socketSignature": "m α → (α → m β) → m β",
              "callExample": "step1 >>= step2",
              "promptHint": "Click all 4 monads to see what `>>=` does behind the scenes!",
              "adapters": [
                {
                  "id": "m-opt",
                  "typeName": "Option",
                  "instanceName": "Null safety",
                  "behavior": "Stops immediately on `none`",
                  "sampleResult": "some 2 >>= (+3) ⟹ some 5",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "m-exc",
                  "typeName": "Except ε",
                  "instanceName": "Error messages",
                  "behavior": "Propagates `error msg` cleanly",
                  "sampleResult": "error \"div 0\" skips rest",
                  "available": true
                },
                {
                  "id": "m-log",
                  "typeName": "WithLog",
                  "instanceName": "Audit log",
                  "behavior": "Concatenates log entries `log1 ++ log2`",
                  "sampleResult": "([\"step1\", \"step2\"], 5)",
                  "available": true
                },
                {
                  "id": "m-st",
                  "typeName": "State σ",
                  "instanceName": "Hidden counter",
                  "behavior": "Passes updated state `s'` to step2",
                  "sampleResult": "s=0 → s=1 → (node, s=2)",
                  "available": true
                }
              ]
            },
            "stepBadge": "1. Everyday Picture"
          },
          {
            "id": "b2",
            "caption": "Even a running counter in pure Lean is just a function that takes the old scoreboard in and hands back `(answer, newScoreboard)`!",
            "durationMs": 2800,
            "highlightCode": "def State (σ α : Type) := σ → (α × σ)\ndef get : State σ σ := fun s => (s, s)",
            "leanCheck": "def MyState (σ α : Type) := σ → (α × σ)\ndef myGet {σ : Type} : MyState σ σ := fun s => (s, s)\nexample : myGet 7 = (7, 7) := rfl",
            "visual": {
              "template": "function-pipe",
              "machineName": "Pure State Threader",
              "machineSignature": "s₀ ↦ (result, s₁)",
              "input": {
                "label": "s₀ = 0",
                "type": "Old State",
                "stage": "entering"
              },
              "stages": [
                {
                  "label": "step1 (labels node 0)",
                  "sublabel": "s: 0 → 1",
                  "active": true,
                  "role": "type"
                },
                {
                  "label": "step2 (labels node 1)",
                  "sublabel": "s: 1 → 2",
                  "active": true,
                  "role": "value"
                }
              ],
              "output": {
                "label": "(tree, s=2)",
                "type": "Result × New State",
                "visible": true,
                "role": "value"
              },
              "interactiveInputs": [
                {
                  "label": "s₀ = 0",
                  "result": "(tree, s=2)",
                  "note": "Threads scoreboard 0 → 1 → 2 cleanly!"
                },
                {
                  "label": "s₀ = 10",
                  "result": "(tree, s=12)",
                  "note": "Threads scoreboard 10 → 11 → 12 cleanly!"
                }
              ]
            },
            "stepBadge": "2. Scoreboard Threading"
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Compare all 4 cargos on the ledger — once you learn `do` + `←`, you automatically know how to write ALL FOUR!",
            "durationMs": 2800,
            "highlightCode": "def addM [Monad m] (a b : m Nat) : m Nat := do\n  pure ((← a) + (← b))",
            "leanCheck": "def addMB3 [Monad m] (a b : m Nat) : m Nat := do pure ((← a) + (← b))\nexample : addMB3 (some 3) (some 4) = some 7 ∧ addMB3 (Except.ok 3 : Except String Nat) (.ok 4) = .ok 7 := ⟨rfl, rfl⟩",
            "visual": {
              "template": "real-world-ledger",
              "mode": "effect-layers",
              "title": "ONE do-RECIPE, 4 EFFECT CARGOS",
              "items": [
                {
                  "id": "e1",
                  "label": "Option",
                  "detail": "Stops cleanly on `none`!",
                  "badge": "Maybe",
                  "active": true
                },
                {
                  "id": "e2",
                  "label": "Except String",
                  "detail": "Stops with a helpful error message!",
                  "badge": "Errors"
                },
                {
                  "id": "e3",
                  "label": "WithLog / State",
                  "detail": "Threads receipts or scoreboard silently!",
                  "badge": "Context"
                }
              ]
            }
          }
        ],
        "analogy": {
          "world": "One Universal Pipe (`>>=`), Four Secret Cargos",
          "setting": "Missing values (`Option`), rich error messages (`Except`), receipt logs (`WithLog`), and passing a scoreboard (`State`) ALL plug into the EXACT same `pure` + `andThen` pipe!",
          "icon": "socket",
          "bridge": [
            {
              "realLife": "Drop value into pipe",
              "inLean": "`pure x`"
            },
            {
              "realLife": "Connect next station",
              "inLean": "`andThen` (`>>=`)"
            },
            {
              "realLife": "4 swappable cargos!",
              "inLean": "`Option`, `Except`, `WithLog`, `State`"
            }
          ]
        }
      },
      "oop": {
        "kind": "scene",
        "title": "One Interface Unifying `?.`, `try/catch`, Logger, and Mutable Fields",
        "takeaway": "OOP languages bake null-chaining (`?.`), exceptions (`try/catch`), and mutable state into 4 separate language features. Lean encodes ALL FOUR as one composable `Monad` interface!",
        "steps": [
          {
            "id": "o1",
            "caption": "See how four distinct OOP features collapse into one clean library pattern (`Monad`).",
            "durationMs": 2800,
            "highlightCode": "-- Option = ?.  |  Except = try/catch  |  State = mutable var",
            "leanCheck": "example : (some 10 >>= fun x => if x > 0 then some (x / 2) else none) = some 5 := rfl",
            "visual": {
              "template": "mental-bridge",
              "fromLang": "4 Built-In OOP Features",
              "toLang": "1 Lean `Monad` Pattern",
              "fromCode": "x?.foo()?.bar();        // null safety\ntry { f(); g(); }       // exceptions\nlog.push(x); count++;   // logging + state",
              "toCode": "do let a ← step1; step2 a\n-- Works for Option, Except, WithLog, AND State!",
              "mappings": [
                {
                  "fromTerm": "?. optional chaining",
                  "toTerm": "Option Monad",
                  "note": "Short-circuits on `none`",
                  "active": true
                },
                {
                  "fromTerm": "try / throw",
                  "toTerm": "Except ε Monad",
                  "note": "Short-circuits with typed error `ε`"
                },
                {
                  "fromTerm": "this.counter++",
                  "toTerm": "StateM σ Monad",
                  "note": "Threads state purely without global mutation!"
                }
              ]
            },
            "stepBadge": "1. OOP Contrast",
            "funTip": "Write your business logic once against `[Monad m]` and run the EXACT same function against `Option`, `Except`, or a test mock monad!"
          },
          {
            "id": "o2",
            "caption": "Click through the 4 adapters sharing the exact same `>>=` interface.",
            "durationMs": 2500,
            "highlightCode": "example : (Except.ok 3 >>= fun x => pure (x * 2) : Except String Nat) = .ok 6 := rfl",
            "leanCheck": "example : (Except.ok 3 >>= fun x => pure (x * 2) : Except String Nat) = .ok 6 := rfl",
            "visual": {
              "template": "adapter-socket",
              "socketName": "Unified Effect Interface",
              "socketSignature": "Monad m",
              "callExample": "do let x ← a; b x",
              "adapters": [
                {
                  "id": "om-1",
                  "typeName": "Option",
                  "instanceName": "Null-safe",
                  "behavior": "Stops on none",
                  "sampleResult": "some 6",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "om-2",
                  "typeName": "Except String",
                  "instanceName": "Exceptions",
                  "behavior": "Carries error string",
                  "sampleResult": "ok 6",
                  "available": true
                },
                {
                  "id": "om-3",
                  "typeName": "StateM Nat",
                  "instanceName": "State",
                  "behavior": "Threads Nat counter",
                  "sampleResult": "(6, s+1)",
                  "available": true
                }
              ]
            },
            "stepBadge": "2. Swappable Adapters"
          },
          {
            "id": "o3",
            "stepBadge": "3. In Lean 4",
            "caption": "Feed the exact same polymorphic `pairM` function into `Option` vs `Except` in the vending machine!",
            "durationMs": 2800,
            "highlightCode": "def pairM [Monad m] (a : m α) (b : m β) : m (α × β) := do pure (← a, ← b)",
            "leanCheck": "def pairMO3 [Monad m] (a : m α) (b : m β) : m (α × β) := do pure (← a, ← b)\nexample : pairMO3 (some 1) (some 2) = some (1, 2) := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "POLYMORPHIC [Monad m] FUNCTION",
              "machineLabel": "pairM a b",
              "slots": [
                {
                  "id": "o3a",
                  "coinLabel": "Option",
                  "outputLabel": "some (1, 2)",
                  "outputType": "Option (Nat × Nat)",
                  "chuteShape": "capsule",
                  "note": "Short-circuits on `none`!"
                },
                {
                  "id": "o3b",
                  "coinLabel": "Except",
                  "outputLabel": "ok (1, 2)",
                  "outputType": "Except String ...",
                  "chuteShape": "box",
                  "note": "Propagates error string!"
                }
              ],
              "activeSlot": 0
            }
          }
        ],
        "analogy": {
          "world": "One Interface Unifying `?.`, `try/catch`, Logger, and State",
          "setting": "Instead of 4 separate hardwired language keywords, Lean expresses optional chaining, error propagation, logging, and state threading with ONE `Monad` interface!",
          "icon": "socket",
          "bridge": [
            {
              "realLife": "Null chaining `?.`",
              "inLean": "`Option` Monad",
              "familiar": "JS/C# `?.`"
            },
            {
              "realLife": "Error propagation",
              "inLean": "`Except ε` Monad",
              "familiar": "Rust `?` / `Result`"
            },
            {
              "realLife": "Shared `do` syntax",
              "inLean": "Polymorphic `[Monad m]`",
              "familiar": "One async/await for ALL effects!"
            }
          ]
        }
      },
      "fp": {
        "kind": "scene",
        "title": "Factoring Out Effect Plumbing Into `pure` + `bind` (`>>=`)",
        "takeaway": "Recognizing the repeated shape `m α → (α → m β) → m β` across `Option`, `Except`, `Writer` (`WithLog`), and `State` lets you write generic traversals (`mapM`, `foldM`) once for every monad!",
        "steps": [
          {
            "id": "f1",
            "caption": "All four types hide their effect plumbing inside `>>=`, leaving business logic completely effect-polymorphic.",
            "durationMs": 2800,
            "highlightCode": "def mapM [Monad m] (f : α → m β) : List α → m (List β)\n  | [] => pure []\n  | x :: xs => do pure ((← f x) :: (← mapM f xs))",
            "leanCheck": "def myMapM [Monad m] (f : α → m β) : List α → m (List β)\n  | [] => pure []\n  | x :: xs => do pure ((← f x) :: (← myMapM f xs))\nexample : myMapM (fun n => if n > 0 then some (n * 2) else none) [1, 2] = some [2, 4] := rfl",
            "visual": {
              "template": "adapter-socket",
              "socketName": "Polymorphic `mapM`",
              "socketSignature": "[Monad m] → (α → m β) → List α → m (List β)",
              "callExample": "mapM f [1, 2, 3]",
              "adapters": [
                {
                  "id": "fm-1",
                  "typeName": "Option",
                  "instanceName": "Fail-fast",
                  "behavior": "All succeed or `none`",
                  "sampleResult": "some [2, 4]",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "fm-2",
                  "typeName": "Except String",
                  "instanceName": "First error",
                  "behavior": "Returns first error message",
                  "sampleResult": "ok [2, 4]",
                  "available": true
                },
                {
                  "id": "fm-3",
                  "typeName": "StateM Nat",
                  "instanceName": "Numbering",
                  "behavior": "Numbers elements 0, 1, 2...",
                  "sampleResult": "([0, 1], 2)",
                  "available": true
                }
              ]
            },
            "stepBadge": "1. Polymorphic `mapM`",
            "funTip": "Check `Id` monad when you want to run a `[Monad m]` helper like `mapM` with ZERO effects — `Id.run` unwraps it at zero cost!"
          },
          {
            "id": "f2",
            "caption": "Try detouring the `Option` railway to see how `mapM` short-circuits immediately on failure!",
            "durationMs": 2600,
            "highlightCode": "example : myMapM (fun n => if n > 0 then some n else none) [1, 0, 2] = none := rfl",
            "leanCheck": "def myMapM2 [Monad m] (f : α → m β) : List α → m (List β)\n  | [] => pure []\n  | x :: xs => do pure ((← f x) :: (← myMapM2 f xs))\nexample : myMapM2 (fun n => if n > 0 then some n else none) [1, 0, 2] = none := rfl",
            "visual": {
              "template": "monad-railway",
              "monadName": "mapM in Option",
              "happyLabel": "All Valid",
              "bypassLabel": "Short-Circuit `none`",
              "stations": [
                {
                  "label": "f 1",
                  "op": "some 1",
                  "status": "pass"
                },
                {
                  "label": "f 0",
                  "op": "none!",
                  "status": "short-circuit"
                },
                {
                  "label": "f 2",
                  "op": "skipped!",
                  "status": "idle"
                }
              ],
              "token": {
                "label": "none",
                "track": "bypass",
                "atStation": 1
              },
              "interactiveDetourAt": 1,
              "detourLabel": "Test 0 → none"
            },
            "stepBadge": "2. Railway Detour"
          },
          {
            "id": "f3",
            "stepBadge": "3. In Lean 4",
            "caption": "Run Lean's built-in `List.mapM` across BOTH `Option` and `Id` — same single library function, two totally different effects!",
            "durationMs": 2800,
            "highlightCode": "#eval [2, 4].mapM (fun n => some (n / 2))  -- some [1, 2]",
            "leanCheck": "example : [2, 4].mapM (fun n => some (n / 2)) = some [1, 2] := rfl\nexample : Id.run ([2, 4].mapM (fun n => pure (n + 1))) = [3, 5] := rfl",
            "visual": {
              "template": "real-world-ledger",
              "mode": "effect-layers",
              "title": "ONE List.mapM, MANY MONADS",
              "items": [
                {
                  "id": "f3a",
                  "label": "m = Option",
                  "detail": "Returns `some [1, 2]` or short-circuits to `none`!",
                  "badge": "Partial",
                  "active": true
                },
                {
                  "id": "f3b",
                  "label": "m = Id",
                  "detail": "Pure map with zero effect overhead (`[3, 5]`)!",
                  "badge": "Pure"
                }
              ]
            }
          }
        ],
        "analogy": {
          "world": "Effect-Polymorphic Plumbing (`pure` + `>>=`)",
          "setting": "Factoring effect sequencing into `Monad` lets combinators like `mapM`, `filterM`, and `forM` work identically across every effect type!",
          "icon": "socket",
          "bridge": [
            {
              "realLife": "Single effect API",
              "inLean": "`pure` + `bind` (`>>=`)",
              "familiar": "Haskell `Monad`"
            },
            {
              "realLife": "Generic traversal",
              "inLean": "`List.mapM`",
              "familiar": "Works for ANY `m`"
            },
            {
              "realLife": "Railway short-circuit",
              "inLean": "`none` / `.error e`",
              "familiar": "Fail-fast sequencing"
            }
          ]
        }
      },
      "prover": {
        "kind": "scene",
        "title": "Shared Algebraic Interface + Verifiable Effect Specifications",
        "takeaway": "Abstracting `Option`, `Except`, `WithLog`, and `State` behind `Monad` allows proving generic lemmas once over any `[Monad m] [LawfulMonad m]`!",
        "steps": [
          {
            "id": "p1",
            "caption": "Every monad instance implements `pure` and `bind`, while `LawfulMonad` attaches the three equational laws as proof fields.",
            "durationMs": 2800,
            "highlightCode": "example [Monad m] [LawfulMonad m] (x : α) (f : α → m β) : (pure x >>= f) = f x := pure_bind x f",
            "leanCheck": "example [Monad m] [LawfulMonad m] (x : α) (f : α → m β) : (pure x >>= f) = f x := pure_bind x f",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "pmn-1",
                  "label": "Monad m",
                  "typeBadge": "Operations",
                  "value": "pure + bind (>>=)",
                  "role": "type"
                },
                {
                  "id": "pmn-2",
                  "label": "LawfulMonad m",
                  "typeBadge": "Proof Contract",
                  "value": "pure_bind, bind_pure, bind_assoc",
                  "role": "proof",
                  "highlight": true
                }
              ],
              "arrows": [
                {
                  "from": "pmn-1",
                  "to": "pmn-2",
                  "label": "verified by"
                }
              ]
            },
            "stepBadge": "1. Shared Interface",
            "funTip": "With `[LawfulMonad m]`, `simp` automatically rewrites `pure x >>= f`, `x >>= pure`, and nested binds across ANY lawful monad!"
          },
          {
            "id": "p2",
            "caption": "Because `Option`, `Except`, and `StateM` all satisfy `LawfulMonad`, equational rewrites work uniformly across all of them!",
            "durationMs": 2600,
            "highlightCode": "example (x : Option Nat) : (x >>= pure) = x := bind_pure x",
            "leanCheck": "example (x : Option Nat) : (x >>= pure) = x := bind_pure x",
            "visual": {
              "template": "proof-board",
              "scopeLabel": "Generic LawfulMonad lemma",
              "hypotheses": [
                {
                  "name": "x",
                  "type": "Option Nat"
                }
              ],
              "tactic": {
                "name": "exact bind_pure x",
                "note": "Works for EVERY LawfulMonad!",
                "active": true
              },
              "goals": [
                {
                  "expr": "(x >>= pure) = x",
                  "status": "solved"
                }
              ]
            },
            "stepBadge": "2. Generic Proof"
          },
          {
            "id": "p3",
            "stepBadge": "3. Play With It",
            "caption": "Step the balance scale to simplify `do let a ← pure x; pure a` generically for ANY `[LawfulMonad m]`!",
            "durationMs": 2800,
            "highlightCode": "example [Monad m] [LawfulMonad m] (x : α) : (do let a ← pure x; pure a) = (pure x : m α) := by simp",
            "leanCheck": "example {m : Type → Type} [Monad m] [LawfulMonad m] {α : Type} (x : α) : (pure x >>= pure) = (pure x : m α) := by simp",
            "visual": {
              "template": "balance-scale",
              "title": "GENERIC LAWFUL SIMPLIFICATION",
              "leftPan": {
                "label": "Wrapped",
                "expr": "pure x >>= pure"
              },
              "rightPan": {
                "label": "Reduced",
                "expr": "pure x"
              },
              "initialTilt": "left",
              "steps": [
                {
                  "id": "p3s",
                  "buttonLabel": "Apply pure_bind",
                  "leftExpr": "pure x",
                  "rightExpr": "pure x",
                  "tilt": "balanced",
                  "rule": "LawfulMonad",
                  "note": "Holds universally for Option, Except, StateM, ..."
                }
              ],
              "stamp": "Universal ✓"
            }
          }
        ],
        "analogy": {
          "world": "Algebraic Effect Abstraction + `[LawfulMonad m]`",
          "setting": "Proving a lemma once for `[Monad m] [LawfulMonad m]` verifies it simultaneously for `Option`, `Except`, `StateM`, `ReaderT`, and every future lawful monad!",
          "icon": "socket",
          "bridge": [
            {
              "realLife": "Computational interface",
              "inLean": "`[Monad m]`",
              "familiar": "Operations `pure`, `bind`"
            },
            {
              "realLife": "Equational contract",
              "inLean": "`[LawfulMonad m]`",
              "familiar": "`pure_bind`, `bind_pure`, `bind_assoc`"
            },
            {
              "realLife": "Universal proofs",
              "inLean": "Prove once for all `m`!",
              "familiar": "Parametric verification"
            }
          ]
        }
      }
    }
  },
  {
    "id": "fpil-dense-monad-contract",
    "conceptTag": "The 3 Monad Laws",
    "summary": "Every valid `Monad` must obey 3 common-sense refactoring laws: `pure` does nothing on the left, `pure` does nothing on the right, and re-grouping nested `do` blocks never changes the answer!",
    "defaultPersona": "beginner",
    "anchor": {
      "book": "fpil",
      "pagePath": "Monads/The-Monad-Type-Class/",
      "sectionId": "monad-contract",
      "quoteExact": "Just as every pair of instances of BEq and Hashable should ensure that any two equal values have the same hash",
      "fallbackIndex": 0
    },
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "The 3 No-Surprises Rules of `do` Blocks!",
        "takeaway": "The Monad Laws just guarantee `do` blocks behave like normal code: (1) wrapping then unwrapping changes nothing, (2) unwrapping then re-wrapping changes nothing, and (3) moving curly braces doesn't change the order of steps!",
        "steps": [
          {
            "id": "b1",
            "caption": "Click through all 3 Monad Laws below! Every single law is just a “safe code refactoring” guarantee!",
            "durationMs": 3100,
            "highlightCode": "-- Law 1: bind (pure v) f  =  f v\n-- Law 2: bind v pure      =  v\n-- Law 3: (v >>= f) >>= g  =  v >>= (fun x => f x >>= g)",
            "leanCheck": "example (v : Nat) (f : Nat → Option Nat) : (pure v >>= f) = f v := rfl\nexample (v : Option Nat) : (v >>= pure) = v := by cases v <;> rfl",
            "funTip": "Think of `pure` like adding `+ 0` — it's a harmless do-nothing step!",
            "visual": {
              "template": "rewrite-lens",
              "title": "THE 3 MONAD CONTRACT LAWS",
              "goalBadge": "Safe `do` Refactoring",
              "promptHint": "Click each law to see what it guarantees!",
              "steps": [
                {
                  "id": "ml1",
                  "actionLabel": "1. Left Identity",
                  "ruleNote": "Wrapping `v` in `pure` and immediately feeding it to `f` is identical to just calling `f v`!",
                  "beforeExpr": "pure v >>= f  =  ",
                  "focusExpr": "f v",
                  "afterExpr": " ✓",
                  "status": "proved",
                  "selected": true
                },
                {
                  "id": "ml2",
                  "actionLabel": "2. Right Identity",
                  "ruleNote": "Unwrapping `v` and immediately re-wrapping with `pure` leaves `v` completely unchanged!",
                  "beforeExpr": "v >>= pure  =  ",
                  "focusExpr": "v",
                  "afterExpr": " ✓",
                  "status": "proved"
                },
                {
                  "id": "ml3",
                  "actionLabel": "3. Associativity",
                  "ruleNote": "Extracting a sub-block into a helper function NEVER changes what the program does!",
                  "beforeExpr": "(v >>= f) >>= g  =  ",
                  "focusExpr": "v >>= (fun x => f x >>= g)",
                  "afterExpr": " ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "1. Everyday Picture"
          },
          {
            "id": "b2",
            "caption": "Because Lean has real proofs, you can PROVE your `Option` monad obeys all 3 laws — not just hope!",
            "durationMs": 2700,
            "highlightCode": "theorem opt_bind_assoc (v : Option α) (f : α → Option β) (g : β → Option γ) :\n    (v >>= f) >>= g = v >>= (fun x => f x >>= g) := by\n  cases v <;> rfl",
            "leanCheck": "theorem opt_bind_assoc (v : Option α) (f : α → Option β) (g : β → Option γ) : (v >>= f) >>= g = v >>= (fun x => f x >>= g) := by cases v <;> rfl",
            "visual": {
              "template": "lock-and-key",
              "mode": "and-vault",
              "lockTitle": "LawfulMonad Contract",
              "lockExpr": "3 Laws Verified",
              "keys": [
                {
                  "id": "mk1",
                  "label": "pure_bind",
                  "fitsLabel": "pure v >>= f = f v",
                  "inserted": true,
                  "role": "proof"
                },
                {
                  "id": "mk2",
                  "label": "bind_pure",
                  "fitsLabel": "v >>= pure = v",
                  "inserted": true,
                  "role": "proof"
                },
                {
                  "id": "mk3",
                  "label": "bind_assoc",
                  "fitsLabel": "(v >>= f) >>= g = ...",
                  "inserted": true,
                  "role": "value"
                }
              ],
              "unlocked": true,
              "stampText": "CONTRACT PROVED ✓"
            },
            "stepBadge": "2. Three-Key Vault"
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Test all 3 monad laws on the balance scale — every single one balances perfectly for `Option`!",
            "durationMs": 2800,
            "highlightCode": "example (v : Option Nat) : (v >>= pure) = v := by cases v <;> rfl",
            "leanCheck": "example (v : Option Nat) : (v >>= pure) = v := by cases v <;> rfl",
            "visual": {
              "template": "balance-scale",
              "title": "THE 3 MONAD LAWS SCALE",
              "leftPan": {
                "label": "Before Refactor",
                "expr": "pure v >>= f"
              },
              "rightPan": {
                "label": "After Refactor",
                "expr": "f v"
              },
              "initialTilt": "left",
              "steps": [
                {
                  "id": "l1",
                  "buttonLabel": "1. Left Id",
                  "leftExpr": "pure v >>= f",
                  "rightExpr": "f v",
                  "tilt": "balanced",
                  "rule": "pure_bind",
                  "note": "`pure` at the start is a no-op!"
                },
                {
                  "id": "l2",
                  "buttonLabel": "2. Right Id",
                  "leftExpr": "v >>= pure",
                  "rightExpr": "v",
                  "tilt": "balanced",
                  "rule": "bind_pure",
                  "note": "`pure` at the end is a no-op!"
                },
                {
                  "id": "l3",
                  "buttonLabel": "3. Assoc",
                  "leftExpr": "(v >>= f) >>= g",
                  "rightExpr": "v >>= (f >=> g)",
                  "tilt": "balanced",
                  "rule": "bind_assoc",
                  "note": "Re-grouping nested `do` blocks keeps identical behavior!"
                }
              ],
              "stamp": "LawfulMonad ✓"
            }
          }
        ],
        "analogy": {
          "world": "The 3 No-Surprises Rules of `do` Blocks",
          "setting": "Just like `+ 0` never changes a number and `(a + b) + c = a + (b + c)`, a good monad obeys 3 common-sense rules so tidying up `do` code NEVER changes what it does!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "Left `+ 0` rule",
              "inLean": "`pure v >>= f = f v`"
            },
            {
              "realLife": "Right `+ 0` rule",
              "inLean": "`v >>= pure = v`"
            },
            {
              "realLife": "Re-grouping rule",
              "inLean": "`(v >>= f) >>= g = v >>= (fun x => f x >>= g)`"
            }
          ]
        }
      },
      "oop": {
        "kind": "scene",
        "title": "Extract-Method Refactoring Safety (Like `Promise.resolve` Rules)",
        "takeaway": "If you extract lines 1–2 of an `async` function into a helper function, you expect identical behavior! The 3 Monad Laws formalize that exact Extract-Method & Inline-Variable guarantee.",
        "steps": [
          {
            "id": "o1",
            "caption": "Every law corresponds directly to an everyday IDE refactor that MUST preserve program behavior.",
            "durationMs": 2800,
            "highlightCode": "example (v : Option Nat) : (do let x ← v; pure x) = v := by cases v <;> rfl",
            "leanCheck": "example (v : Option Nat) : (do let x ← v; pure x) = v := by cases v <;> rfl",
            "visual": {
              "template": "mental-bridge",
              "fromLang": "IDE Refactorings",
              "toLang": "The 3 Monad Laws",
              "fromCode": "const x = 5; return f(x);  === return f(5);\nconst x = await v; return x; === return v;\n// Extracting sub-blocks preserves order!",
              "toCode": "pure v >>= f   = f v          -- Inline const\nv >>= pure     = v            -- Drop redundant bind\n(v >>= f) >>= g = v >>= (f >=> g) -- Extract helper!",
              "mappings": [
                {
                  "fromTerm": "Inline trivial variable",
                  "toTerm": "Left / Right Identity",
                  "note": "`pure` has zero sneaky side effects!",
                  "active": true
                },
                {
                  "fromTerm": "Extract Method",
                  "toTerm": "Associativity",
                  "note": "Grouping steps into sub-blocks never alters behavior"
                }
              ]
            },
            "stepBadge": "1. IDE Refactorings",
            "funTip": "If a custom monad violates one of the 3 laws, extracting a helper function could silently change your program's output!"
          },
          {
            "id": "o2",
            "caption": "Click through all 3 laws to inspect their exact equations.",
            "durationMs": 2500,
            "highlightCode": "example (v : Nat) (f : Nat → Option Nat) : (pure v >>= f) = f v := rfl",
            "leanCheck": "example (v : Nat) (f : Nat → Option Nat) : (pure v >>= f) = f v := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "REFACTORING CONTRACT",
              "steps": [
                {
                  "id": "oml1",
                  "actionLabel": "Inline `pure`",
                  "ruleNote": "`pure v >>= f = f v`.",
                  "beforeExpr": "pure v >>= f  ⟹  ",
                  "focusExpr": "f v",
                  "afterExpr": " ✓",
                  "status": "proved",
                  "selected": true
                },
                {
                  "id": "oml2",
                  "actionLabel": "Drop `pure`",
                  "ruleNote": "`v >>= pure = v`.",
                  "beforeExpr": "v >>= pure  ⟹  ",
                  "focusExpr": "v",
                  "afterExpr": " ✓",
                  "status": "proved"
                },
                {
                  "id": "oml3",
                  "actionLabel": "Re-group",
                  "ruleNote": "Associativity guarantees Extract Method is safe!",
                  "beforeExpr": "(v >>= f) >>= g  ⟹  ",
                  "focusExpr": "v >>= (fun x => f x >>= g)",
                  "afterExpr": " ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "2. Law Stepper"
          },
          {
            "id": "o3",
            "stepBadge": "3. Play With It",
            "caption": "Test the balance scale on `Extract Method` (`bind_assoc`) — refactoring nested `do` helpers stays 100% equivalent!",
            "durationMs": 2800,
            "highlightCode": "example (v : Except String Nat) (f g : Nat → Except String Nat) :\n  ((v >>= f) >>= g) = (v >>= fun x => f x >>= g) := by cases v <;> rfl",
            "leanCheck": "example (v : Except String Nat) (f g : Nat → Except String Nat) : ((v >>= f) >>= g) = (v >>= fun x => f x >>= g) := by cases v <;> rfl",
            "visual": {
              "template": "balance-scale",
              "title": "EXTRACT-METHOD SAFETY (bind_assoc)",
              "leftPan": {
                "label": "Nested Helper",
                "expr": "(v >>= f) >>= g"
              },
              "rightPan": {
                "label": "Flat Pipeline",
                "expr": "v >>= (fun x => f x >>= g)"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "o3s",
                  "buttonLabel": "Verify Except",
                  "leftExpr": "(v >>= f) >>= g",
                  "rightExpr": "v >>= (fun x => f x >>= g)",
                  "tilt": "balanced",
                  "rule": "cases v <;> rfl",
                  "note": "Both fail or succeed identically!"
                }
              ],
              "stamp": "Refactor-Safe ✓"
            }
          }
        ],
        "analogy": {
          "world": "Safe Extract-Method & Inline-Variable Refactorings",
          "setting": "The 3 monad laws are literally the mathematical guarantee that IDE refactorings (`Inline Variable`, `Extract Method`) inside `do`/`async` blocks never alter behavior!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "Inline constant `await`",
              "inLean": "`pure v >>= f = f v`",
              "familiar": "Inline `Promise.resolve(v)`"
            },
            {
              "realLife": "Drop redundant `return x`",
              "inLean": "`do let x ← v; pure x = v`",
              "familiar": "Simplify `return await v`"
            },
            {
              "realLife": "Extract helper method",
              "inLean": "`bind_assoc`",
              "familiar": "Flatten nested blocks"
            }
          ]
        }
      },
      "fp": {
        "kind": "scene",
        "title": "Kleisli Category Identity & Associativity (Verified by Lean!)",
        "takeaway": "Haskell documents the Monad Laws in comments; Lean checks them inside `LawfulMonad`! In Kleisli form (`>=>`), they literally say `pure` is identity and `>=>` is associative.",
        "steps": [
          {
            "id": "f1",
            "caption": "Write Kleisli arrows `f : α → m β` and `g : β → m γ`: the 3 monad laws are just `pure >=> f = f`, `f >=> pure = f`, and `(f >=> g) >=> h = f >=> (g >=> h)`!",
            "durationMs": 2900,
            "highlightCode": "-- In Kleisli composition (>=>):\n-- pure >=> f = f\n-- f >=> pure = f\n-- (f >=> g) >=> h = f >=> (g >=> h)",
            "leanCheck": "example (v : Option Nat) (f : Nat → Option Nat) (g : Nat → Option Nat) : ((v >>= f) >>= g) = (v >>= fun x => f x >>= g) := bind_assoc v f g",
            "visual": {
              "template": "rewrite-lens",
              "title": "KLEISLI CATEGORY LAWS",
              "steps": [
                {
                  "id": "fml1",
                  "actionLabel": "Left id",
                  "ruleNote": "`pure` is left unit of Kleisli composition.",
                  "beforeExpr": "pure >=> f  =  ",
                  "focusExpr": "f",
                  "afterExpr": " ✓",
                  "status": "proved",
                  "selected": true
                },
                {
                  "id": "fml2",
                  "actionLabel": "Right id",
                  "ruleNote": "`pure` is right unit of Kleisli composition.",
                  "beforeExpr": "f >=> pure  =  ",
                  "focusExpr": "f",
                  "afterExpr": " ✓",
                  "status": "proved"
                },
                {
                  "id": "fml3",
                  "actionLabel": "Assoc",
                  "ruleNote": "Kleisli composition is associative!",
                  "beforeExpr": "(f >=> g) >=> h  =  ",
                  "focusExpr": "f >=> (g >=> h)",
                  "afterExpr": " ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "1. Kleisli Laws",
            "funTip": "Wait: why is `LawfulMonad` a separate class from `Monad`? So you can still run programs quickly before proving laws, then opt into `LawfulMonad` for verified equational reasoning!"
          },
          {
            "id": "f2",
            "caption": "Unlike Haskell, Lean enforces the contract with machine-checked proofs via `LawfulMonad`!",
            "durationMs": 2600,
            "highlightCode": "#check (inferInstance : LawfulMonad Option)",
            "leanCheck": "example : LawfulMonad Option := inferInstance",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "fmc-1",
                  "label": "Haskell Monad",
                  "typeBadge": "Honor system",
                  "value": "Laws live in comments",
                  "role": "neutral"
                },
                {
                  "id": "fmc-2",
                  "label": "Lean LawfulMonad",
                  "typeBadge": "Kernel-checked ✓",
                  "value": "Laws are theorem fields!",
                  "role": "proof",
                  "highlight": true
                }
              ],
              "arrows": [
                {
                  "from": "fmc-1",
                  "to": "fmc-2",
                  "label": "upgrade"
                }
              ]
            },
            "stepBadge": "2. Verified `Option`"
          },
          {
            "id": "f3",
            "stepBadge": "3. Play With It",
            "caption": "Check which monad implementations pass Lean's `LawfulMonad` gate vs fail a law!",
            "durationMs": 2800,
            "highlightCode": "example : LawfulMonad Option := inferInstance",
            "leanCheck": "example : LawfulMonad Option := inferInstance\nexample : LawfulMonad (StateM Nat) := inferInstance",
            "visual": {
              "template": "bouncer-gate",
              "title": "LawfulMonad CERTIFICATION GATE",
              "gateRule": "Must prove left-id, right-id, and associativity",
              "visitors": [
                {
                  "id": "fv1",
                  "name": "Option / Except / StateM",
                  "badge": "All 3 laws proved",
                  "pass": true,
                  "verdict": "LAWFUL",
                  "reason": "Built-in LawfulMonad instances ready for simp!"
                },
                {
                  "id": "fv2",
                  "name": "Buggy bind (drops pure)",
                  "badge": "Fails pure_bind!",
                  "pass": false,
                  "verdict": "REJECTED",
                  "reason": "Cannot prove all three equations!"
                }
              ],
              "activeVisitor": 0
            }
          }
        ],
        "analogy": {
          "world": "Kleisli Category Laws — Checked by the Compiler!",
          "setting": "In Haskell the monad laws live in documentation comments; in Lean, `LawfulMonad m` lets the compiler actually VERIFY Kleisli identity and associativity!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "Kleisli identity",
              "inLean": "`pure >=> f = f` & `f >=> pure = f`",
              "familiar": "Category identity"
            },
            {
              "realLife": "Kleisli associativity",
              "inLean": "`(f >=> g) >=> h = f >=> (g >=> h)`",
              "familiar": "Category assoc"
            },
            {
              "realLife": "Machine-checked!",
              "inLean": "`class LawfulMonad m`",
              "familiar": "Not honor-system comments!"
            }
          ]
        }
      },
      "prover": {
        "kind": "scene",
        "title": "Formalizing the Monad Contract via `LawfulMonad`",
        "takeaway": "Lean separates computational instances (`Monad`) from equational proofs (`LawfulMonad`), providing `@[simp]` lemmas (`pure_bind`, `bind_pure`, `bind_assoc`) for automated monadic verification!",
        "steps": [
          {
            "id": "p1",
            "caption": "With `[LawfulMonad m]`, `simp` automatically rewrites monadic goals using `pure_bind`, `bind_pure`, and `bind_assoc`!",
            "durationMs": 2800,
            "highlightCode": "example [Monad m] [LawfulMonad m] (x : α) (f : α → m β) :\n    (do let a ← pure x; let b ← f a; pure b) = f x := by simp",
            "leanCheck": "example [Monad m] [LawfulMonad m] (x : α) (f : α → m β) : (do let a ← pure x; let b ← f a; pure b) = f x := by simp",
            "visual": {
              "template": "proof-board",
              "scopeLabel": "LawfulMonad `@[simp]` automation",
              "hypotheses": [
                {
                  "name": "inst",
                  "type": "LawfulMonad m",
                  "used": true
                },
                {
                  "name": "f",
                  "type": "α → m β"
                }
              ],
              "tactic": {
                "name": "simp (pure_bind + bind_pure)",
                "note": "Collapses nested `do` block to `f x`!",
                "active": true
              },
              "goals": [
                {
                  "expr": "(do let a ← pure x; let b ← f a; pure b) = f x",
                  "status": "solved"
                }
              ]
            },
            "stepBadge": "1. `simp` Automation",
            "funTip": "`LawfulMonad` also enforces coherence with `Functor` and `Applicative` (`map_eq_pure_bind`, `seq_eq_bind_map`), preventing subtle `Validate`-style mismatches!"
          },
          {
            "id": "p2",
            "caption": "Verify each of the 3 contract fields in `LawfulMonad`.",
            "durationMs": 2500,
            "highlightCode": "example : LawfulMonad (Except String) := inferInstance",
            "leanCheck": "example : LawfulMonad (Except String) := inferInstance",
            "visual": {
              "template": "lock-and-key",
              "mode": "and-vault",
              "lockTitle": "LawfulMonad (Except String)",
              "lockExpr": "3 Axioms Discharged",
              "keys": [
                {
                  "id": "pmk1",
                  "label": "pure_bind",
                  "fitsLabel": "rfl",
                  "inserted": true,
                  "role": "proof"
                },
                {
                  "id": "pmk2",
                  "label": "bind_pure",
                  "fitsLabel": "cases x <;> rfl",
                  "inserted": true,
                  "role": "proof"
                },
                {
                  "id": "pmk3",
                  "label": "bind_assoc",
                  "fitsLabel": "cases x <;> rfl",
                  "inserted": true,
                  "role": "proof"
                }
              ],
              "unlocked": true,
              "stampText": "LAWFUL INSTANCE ✓"
            },
            "stepBadge": "2. Three-Key Vault"
          },
          {
            "id": "p3",
            "stepBadge": "3. Play With It",
            "caption": "Step through `simp` normalizing a triple-nested monadic bind automatically via `LawfulMonad`!",
            "durationMs": 2800,
            "highlightCode": "example [Monad m] [LawfulMonad m] (x : α) (f g : α → m α) :\n  ((pure x >>= f) >>= g) = (f x >>= g) := by simp",
            "leanCheck": "example {m : Type → Type} [Monad m] [LawfulMonad m] {α : Type} (x : α) (f g : α → m α) : ((pure x >>= f) >>= g) = (f x >>= g) := by simp",
            "visual": {
              "template": "balance-scale",
              "title": "AUTOMATIC LawfulMonad NORMALIZATION",
              "leftPan": {
                "label": "Goal LHS",
                "expr": "(pure x >>= f) >>= g"
              },
              "rightPan": {
                "label": "Normal Form",
                "expr": "f x >>= g"
              },
              "initialTilt": "left",
              "steps": [
                {
                  "id": "p3s",
                  "buttonLabel": "Run by simp",
                  "leftExpr": "f x >>= g",
                  "rightExpr": "f x >>= g",
                  "tilt": "balanced",
                  "rule": "pure_bind",
                  "note": "One-word `simp` normalizes any lawful monad!"
                }
              ],
              "stamp": "by simp ✓"
            }
          }
        ],
        "analogy": {
          "world": "Equational `LawfulMonad` Contract & `@[simp]` Automation",
          "setting": "Separating computational `Monad` from propositional `LawfulMonad` keeps execution clean while registering `pure_bind`, `bind_pure`, and `bind_assoc` as `@[simp]` normalizers!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "Computable ops",
              "inLean": "`Monad m`",
              "familiar": "Runtime dictionary"
            },
            {
              "realLife": "Equational proofs",
              "inLean": "`LawfulMonad m`",
              "familiar": "Erased `Prop` class"
            },
            {
              "realLife": "Normalizer",
              "inLean": "`by simp` uses laws",
              "familiar": "Rewrites any lawful `m`"
            }
          ]
        }
      }
    }
  },
  {
    "id": "fpil-dense-multiple-inheritance",
    "conceptTag": "Diamond-Safe Inheritance",
    "summary": "When `MonstrousAssistant` extends BOTH `Monster` and `Helper` (which BOTH extend `MythicalCreature`), Lean automatically deduplicates the shared `large` parent field — ZERO C++ diamond problem!",
    "defaultPersona": "beginner",
    "anchor": {
      "book": "fpil",
      "pagePath": "Functors___-Applicative-Functors___-and-Monads/Structures-and-Inheritance/",
      "sectionId": "multiple-structure-inheritance",
      "quoteExact": "A value of this structure type must fill in all of the fields from both parent structures:",
      "fallbackIndex": 3
    },
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Combining Superpowers Without Duplicate Fields (The Diamond Solved!)",
        "takeaway": "`Monster` has `large` + `vulnerability`. `Helper` has `large` + `assistance`. When `MonstrousAssistant` extends BOTH, Lean keeps ONE shared `large` field so they can never disagree!",
        "steps": [
          {
            "id": "b1",
            "caption": "Look at the diamond! Both parents share `MythicalCreature.large`, and Lean merges them cleanly into ONE single `large` field on `MonstrousAssistant`!",
            "durationMs": 3000,
            "highlightCode": "structure Creature where\n  large : Bool\nstructure Monster extends Creature where\n  weakness : String\nstructure Helper extends Creature where\n  task : String\nstructure Troll extends Monster, Helper",
            "leanCheck": "structure CreatureD where\n  large : Bool\nstructure MonsterD extends CreatureD where\n  weakness : String\nstructure HelperD extends CreatureD where\n  task : String\nstructure TrollD extends MonsterD, HelperD\ndef domesticTroll : TrollD := { large := true, weakness := \"sunlight\", task := \"plow\" }\nexample : domesticTroll.large = true := rfl",
            "funTip": "This exact diamond trick is how `Monad` inherits `Functor` through BOTH `Applicative` AND `Bind` cleanly!",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "d-top",
                  "label": "Creature",
                  "typeBadge": "Shared Parent",
                  "value": "large : Bool (ONE copy!)",
                  "role": "type",
                  "highlight": true
                },
                {
                  "id": "d-l",
                  "label": "Monster",
                  "typeBadge": "extends Creature",
                  "value": "+ weakness : String",
                  "role": "effect"
                },
                {
                  "id": "d-r",
                  "label": "Helper",
                  "typeBadge": "extends Creature",
                  "value": "+ task : String",
                  "role": "value"
                },
                {
                  "id": "d-bot",
                  "label": "MonstrousAssistant",
                  "typeBadge": "extends Monster, Helper",
                  "role": "proof",
                  "highlight": true,
                  "nested": [
                    {
                      "label": "large : Bool",
                      "typeBadge": "deduplicated!",
                      "role": "type"
                    },
                    {
                      "label": "weakness",
                      "role": "effect"
                    },
                    {
                      "label": "task",
                      "role": "value"
                    }
                  ]
                }
              ],
              "arrows": [
                {
                  "from": "d-top",
                  "to": "d-l"
                },
                {
                  "from": "d-top",
                  "to": "d-r"
                },
                {
                  "from": "d-l",
                  "to": "d-bot"
                },
                {
                  "from": "d-r",
                  "to": "d-bot"
                }
              ],
              "callout": "Only ONE `large` field exists — impossible for Monster.large ≠ Helper.large!"
            },
            "stepBadge": "1. Everyday Picture"
          },
          {
            "id": "b2",
            "caption": "Under the hood, Lean embeds `toMonster` directly and builds `toHelper` on the fly by reusing `toMonster.toCreature`!",
            "durationMs": 2800,
            "highlightCode": "example : domesticTroll.toMonster.large = domesticTroll.toHelper.large := rfl",
            "leanCheck": "structure CreatureD2 where\n  large : Bool\nstructure MonsterD2 extends CreatureD2 where\n  weakness : String\nstructure HelperD2 extends CreatureD2 where\n  task : String\nstructure TrollD2 extends MonsterD2, HelperD2\nexample (t : TrollD2) : t.toMonsterD2.large = t.toHelperD2.large := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "DEFINITIONAL DIAMOND COHERENCE",
              "steps": [
                {
                  "id": "di1",
                  "actionLabel": "Two paths",
                  "ruleNote": "Read `.large` via Monster vs via Helper.",
                  "beforeExpr": "t.toMonster.large  =?=  ",
                  "focusExpr": "t.toHelper.large",
                  "afterExpr": "",
                  "status": "start",
                  "selected": true
                },
                {
                  "id": "di2",
                  "actionLabel": "rfl ✓!",
                  "ruleNote": "Both point to the EXACT SAME field — equal by `rfl`!",
                  "beforeExpr": "",
                  "focusExpr": "t.large = t.large",
                  "afterExpr": " ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "2. Same-Field Proof"
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Pull the scope curtain to see how Lean stores `toMonster` once and builds `toHelper` dynamically from the exact same `large` field!",
            "durationMs": 2800,
            "highlightCode": "#eval domesticTroll.toHelper.large  -- true (shared!)",
            "leanCheck": "structure CreatureB3 where\n  large : Bool\nstructure MonsterB3 extends CreatureB3 where\n  weakness : String\nstructure HelperB3 extends CreatureB3 where\n  task : String\nstructure TrollB3 extends MonsterB3, HelperB3\nexample : ({ large := true, weakness := \"sun\", task := \"plow\" } : TrollB3).toHelperB3.large = true := rfl",
            "visual": {
              "template": "scope-curtain",
              "mode": "curtain",
              "title": "INSIDE MonstrousAssistant",
              "scenes": [
                {
                  "id": "t1",
                  "triggerLabel": "Stored Fields",
                  "focusedExpr": "toMonster + task",
                  "contextItems": [
                    {
                      "name": "large",
                      "value": "Stored ONCE inside toMonster!",
                      "visible": true,
                      "highlight": true
                    },
                    {
                      "name": "task",
                      "value": "Only new field from Helper",
                      "visible": true
                    }
                  ],
                  "goalOrResult": "3 fields total (not 4!)",
                  "note": "Zero duplicated `large` field!"
                },
                {
                  "id": "t2",
                  "triggerLabel": "toHelper View",
                  "focusedExpr": "⟨toMonster.toCreature, task⟩",
                  "contextItems": [
                    {
                      "name": "Coherence",
                      "value": "toMonster.large ≡ toHelper.large",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Equal by rfl! ✓",
                  "note": "Both parent views ALWAYS agree!"
                }
              ],
              "initialScene": 0
            }
          }
        ],
        "analogy": {
          "world": "Combining Monster + Helper Without Two `large` Fields",
          "setting": "FPIL's domestic troll inherits from BOTH `Monster` and `Helper` (which both extend `MythicalCreature`). Lean merges the shared `large` field once so both halves ALWAYS agree!",
          "icon": "curtain",
          "bridge": [
            {
              "realLife": "Shared ancestor card",
              "inLean": "`MythicalCreature.large`"
            },
            {
              "realLife": "Two parent traits",
              "inLean": "`extends Monster, Helper`"
            },
            {
              "realLife": "Zero duplicates!",
              "inLean": "ONE shared `large` field!"
            }
          ]
        }
      },
      "oop": {
        "kind": "scene",
        "title": "No Diamond Problem — Automatic Shared Base Subobject!",
        "takeaway": "Java bans multiple class inheritance to dodge the diamond problem, and C++ makes you remember `virtual` inheritance. Lean deduplicates shared ancestor structures automatically — with zero runtime vtable overhead!",
        "steps": [
          {
            "id": "o1",
            "caption": "Compare C++ virtual inheritance with Lean's built-in diamond deduplication.",
            "durationMs": 2800,
            "highlightCode": "structure MonstrousAssistant extends Monster, Helper",
            "leanCheck": "structure BaseOop where\n  id : Nat\nstructure LeftOop extends BaseOop where\n  l : Nat\nstructure RightOop extends BaseOop where\n  r : Nat\nstructure DiamondOop extends LeftOop, RightOop\nexample (d : DiamondOop) : d.toLeftOop.id = d.toRightOop.id := rfl",
            "visual": {
              "template": "mental-bridge",
              "fromLang": "Java / C++ Inheritance",
              "toLang": "Lean `structure ... extends`",
              "fromCode": "// Java: class C extends A, B -> FORBIDDEN!\n// C++: must write `virtual public Base`!",
              "toCode": "structure Diamond extends Left, Right\n-- Base fields stored ONCE automatically!",
              "mappings": [
                {
                  "fromTerm": "Duplicate Base copies",
                  "toTerm": "Single merged ancestor",
                  "note": "`d.toLeft.id = d.toRight.id` by `rfl`!",
                  "active": true
                },
                {
                  "fromTerm": "Runtime vtable dispatch",
                  "toTerm": "Flat zero-cost projections",
                  "note": "Pure value composition, zero virtual pointers"
                }
              ]
            },
            "stepBadge": "1. OOP Contrast",
            "funTip": "In Lean, `structure`s are pure value types — diamond inheritance compiles to flat records with zero heap indirection or virtual tables!"
          },
          {
            "id": "o2",
            "caption": "Every parent projection (`toLeft`, `toRight`) works automatically while sharing the exact same `Base`!",
            "durationMs": 2500,
            "highlightCode": "example (d : Diamond) : d.toLeft.id = d.toRight.id := rfl",
            "leanCheck": "structure BaseOop2 where\n  id : Nat\nstructure LeftOop2 extends BaseOop2 where\n  l : Nat\nstructure RightOop2 extends BaseOop2 where\n  r : Nat\nstructure DiamondOop2 extends LeftOop2, RightOop2\nexample (d : DiamondOop2) : d.toLeftOop2.id = d.toRightOop2.id := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "od-1",
                  "label": "d.toLeft",
                  "typeBadge": "Stored subobject",
                  "value": "{ id, l }",
                  "role": "type"
                },
                {
                  "id": "od-2",
                  "label": "d.toRight",
                  "typeBadge": "Computed view",
                  "value": "{ toBase := d.toLeft.toBase, r }",
                  "role": "value",
                  "highlight": true
                }
              ],
              "arrows": [
                {
                  "from": "od-1",
                  "to": "od-2",
                  "label": "shares Base!"
                }
              ]
            },
            "stepBadge": "2. Shared Subobject"
          },
          {
            "id": "o3",
            "stepBadge": "3. Play With It",
            "caption": "Compare C++ non-virtual duplication vs Lean's deduplicated layout behind the scope curtain!",
            "durationMs": 2800,
            "highlightCode": "def d : Diamond := { id := 7, l := 1, r := 2 }\nexample : d.toLeft.id = d.toRight.id := rfl",
            "leanCheck": "structure BaseO3 where\n  id : Nat\nstructure LeftO3 extends BaseO3 where\n  l : Nat\nstructure RightO3 extends BaseO3 where\n  r : Nat\nstructure DiamondO3 extends LeftO3, RightO3\nexample : ({ id := 7, l := 1, r := 2 } : DiamondO3).toRightO3.id = 7 := rfl",
            "visual": {
              "template": "scope-curtain",
              "mode": "curtain",
              "title": "ZERO-VTABLE DIAMOND LAYOUT",
              "scenes": [
                {
                  "id": "o1",
                  "triggerLabel": "C++ Naive",
                  "focusedExpr": "Left::id vs Right::id",
                  "contextItems": [
                    {
                      "name": "Conflict",
                      "value": "Two copies of id!",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Ambiguous member!",
                  "note": "Requires virtual base pointers to fix."
                },
                {
                  "id": "o2",
                  "triggerLabel": "Lean 4",
                  "focusedExpr": "Single id + l + r",
                  "contextItems": [
                    {
                      "name": "Flat",
                      "value": "d.toLeft.id = d.toRight.id",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Zero vtable, rfl ✓",
                  "note": "Deduplicated automatically at compile time!"
                }
              ],
              "initialScene": 0
            }
          }
        ],
        "analogy": {
          "world": "Diamond-Free Multiple Inheritance With Zero Vtables",
          "setting": "Java bans multi-class `extends` and C++ requires `virtual` base pointers; Lean merges shared ancestor subobjects statically at zero runtime cost!",
          "icon": "curtain",
          "bridge": [
            {
              "realLife": "C++ `virtual` base",
              "inLean": "Automatic diamond merge",
              "familiar": "Zero vtable pointer!"
            },
            {
              "realLife": "Upcast to parent A/B",
              "inLean": "`.toLeft` / `.toRight`",
              "familiar": "Static projections"
            },
            {
              "realLife": "Unambiguous field",
              "inLean": "`d.id` always unique",
              "familiar": "No diamond compile error!"
            }
          ]
        }
      },
      "fp": {
        "kind": "scene",
        "title": "How Lean Builds `Functor → Applicative → Monad` Diamond Hierarchies",
        "takeaway": "Because type classes ARE structures in Lean, diamond-safe `extends` lets `Applicative` inherit from `Functor`, `Pure`, `Seq`, `SeqLeft`, `SeqRight` with default field definitions and ZERO duplicate `Functor` dictionaries!",
        "steps": [
          {
            "id": "f1",
            "caption": "A single `Monad` instance can omit `map` and `seq` — structure default fields synthesize them from `pure` and `bind` while keeping one coherent `Functor`!",
            "durationMs": 2900,
            "highlightCode": "-- class Applicative f extends Functor f, Pure f, Seq f ...\n-- class Monad m extends Applicative m, Bind m",
            "leanCheck": "example : (Functor.map (· + 1) (some 4)) = some 5 := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "tc-f",
                  "label": "Functor m",
                  "typeBadge": "map",
                  "role": "type"
                },
                {
                  "id": "tc-a",
                  "label": "Applicative m",
                  "typeBadge": "extends Functor, Pure, Seq",
                  "role": "prop"
                },
                {
                  "id": "tc-m",
                  "label": "Monad m",
                  "typeBadge": "extends Applicative, Bind",
                  "value": "Defaults fill map & seq from bind!",
                  "role": "value",
                  "highlight": true
                }
              ],
              "arrows": [
                {
                  "from": "tc-f",
                  "to": "tc-a"
                },
                {
                  "from": "tc-a",
                  "to": "tc-m"
                }
              ],
              "callout": "Type classes are literally structures — same `extends` + default fields!"
            },
            "stepBadge": "1. Type-Class Diamond",
            "funTip": "When defining a `Monad` instance, you only need to supply `pure` and `bind` — structure default fields automatically fill `map`, `seq`, `seqLeft`, and `seqRight`!"
          },
          {
            "id": "f2",
            "caption": "Inspect how default field values can still be overridden for faster custom implementations!",
            "durationMs": 2600,
            "highlightCode": "structure Greeter where\n  name : String\n  msg : String := \"Hi, \" ++ name",
            "leanCheck": "structure GreeterFp where\n  name : String\n  msg : String := \"Hi, \" ++ name\nexample : ({ name := \"Lean\" } : GreeterFp).msg = \"Hi, Lean\" := rfl",
            "visual": {
              "template": "dependent-dial",
              "title": "STRUCTURE DEFAULT FIELDS",
              "signature": "msg : String := \"Hi, \" ++ name",
              "inputParam": "Override choice",
              "cases": [
                {
                  "id": "sd-1",
                  "inputValue": "Use default",
                  "resultingType": "msg := \"Hi, \" ++ name",
                  "sampleOutput": "\"Hi, Lean\"",
                  "note": "Auto-derived from earlier fields (just like `Monad`'s default `map`)!",
                  "role": "value",
                  "selected": true
                },
                {
                  "id": "sd-2",
                  "inputValue": "Custom override",
                  "resultingType": "msg := \"Welcome!\"",
                  "sampleOutput": "\"Welcome!\"",
                  "note": "Supply your own faster version anytime — defaults never lock you in!",
                  "role": "type"
                }
              ]
            },
            "stepBadge": "2. Default Field Dial"
          },
          {
            "id": "f3",
            "stepBadge": "3. In Lean 4",
            "caption": "Check the balance scale: a `Monad`'s default `map` is definitionally coherent across its `Applicative` and `Functor` superclasses!",
            "durationMs": 2800,
            "highlightCode": "example : (· + 1) <$> [1, 2] = [2, 3] := rfl",
            "leanCheck": "example : ((· + 1) <$> [1, 2]) = [2, 3] := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "ONE COHERENT FUNCTOR DICTIONARY",
              "leftPan": {
                "label": "Via Applicative",
                "expr": "Monad.toFunctor"
              },
              "rightPan": {
                "label": "Direct Functor",
                "expr": "Functor.map"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "f3s",
                  "buttonLabel": "Verify",
                  "leftExpr": "(· + 1) <$> [1, 2]",
                  "rightExpr": "[2, 3]",
                  "tilt": "balanced",
                  "rule": "Diamond coherence",
                  "note": "Single deduplicated Functor dictionary!"
                }
              ],
              "stamp": "Coherent ✓"
            }
          }
        ],
        "analogy": {
          "world": "Structure-Backed Type-Class Diamonds (`Functor → Monad`)",
          "setting": "Because Lean type classes ARE structures, `Monad extends Applicative, Bind` gets diamond deduplication AND default method synthesis (`map` from `pure` + `bind`) for free!",
          "icon": "curtain",
          "bridge": [
            {
              "realLife": "Type class = record",
              "inLean": "`class Monad extends ...`",
              "familiar": "Diamond-safe superclasses"
            },
            {
              "realLife": "Default method impl",
              "inLean": "`map f x := x >>= (pure ∘ f)`",
              "familiar": "Structure field default"
            },
            {
              "realLife": "Override anytime",
              "inLean": "Custom fast `map`",
              "familiar": "Never locked in!"
            }
          ]
        }
      },
      "prover": {
        "kind": "scene",
        "title": "Old-Style Flat vs New-Style Subobject Diamond Projections",
        "takeaway": "Lean 4 automatically embeds the first parent as a subobject and synthesizes subsequent diamond parents via `def toParent` reusing shared ancestors — guaranteeing definitional equality (`rfl`) across diamond paths!",
        "steps": [
          {
            "id": "p1",
            "caption": "Definitional diamond coherence (`d.toLeft.toBase = d.toRight.toBase` by `rfl`) is essential for algebraic hierarchies (`Ring` inheriting `AddCommGroup` & `Monoid`)!",
            "durationMs": 2800,
            "highlightCode": "structure Magma (α : Type) where\n  op : α → α → α\nstructure LeftId (α : Type) extends Magma α\nstructure RightId (α : Type) extends Magma α\nstructure BothId (α : Type) extends LeftId α, RightId α\nexample (b : BothId α) : b.toLeftId.toMagma = b.toRightId.toMagma := rfl",
            "leanCheck": "structure MagmaP (α : Type) where\n  op : α → α → α\nstructure LeftIdP (α : Type) extends MagmaP α\nstructure RightIdP (α : Type) extends MagmaP α\nstructure BothIdP (α : Type) extends LeftIdP α, RightIdP α\nexample (b : BothIdP α) : b.toLeftIdP.toMagmaP = b.toRightIdP.toMagmaP := rfl",
            "visual": {
              "template": "proof-board",
              "scopeLabel": "Algebraic diamond check",
              "hypotheses": [
                {
                  "name": "b",
                  "type": "BothId α"
                }
              ],
              "tactic": {
                "name": "rfl",
                "note": "Both paths reduce to the exact same `Magma` field!",
                "active": true
              },
              "goals": [
                {
                  "expr": "b.toLeftId.toMagma = b.toRightId.toMagma",
                  "status": "solved"
                }
              ]
            },
            "stepBadge": "1. Algebraic Diamond",
            "funTip": "Without definitional diamond coherence (`rfl`), rewriting an equation across two algebraic paths (`Monoid` vs `AddGroup`) would fail to unify!"
          },
          {
            "id": "p2",
            "caption": "Unlike Mathlib's old flat-structure workaround, Lean 4's automatic diamond projection synthesis scales cleanly to deep hierarchies.",
            "durationMs": 2500,
            "highlightCode": "-- Zero duplicate ancestor fields, 100% definitional coherence!",
            "leanCheck": "structure MagmaP2 (α : Type) where\n  op : α → α → α\nstructure LeftIdP2 (α : Type) extends MagmaP2 α\nstructure RightIdP2 (α : Type) extends MagmaP2 α\nstructure BothIdP2 (α : Type) extends LeftIdP2 α, RightIdP2 α\nexample (b : BothIdP2 α) : b.toLeftIdP2.toMagmaP2 = b.toRightIdP2.toMagmaP2 := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "dp-1",
                  "label": "toLeftId",
                  "typeBadge": "Direct field",
                  "value": "Stores Magma once",
                  "role": "type"
                },
                {
                  "id": "dp-2",
                  "label": "toRightId",
                  "typeBadge": "Synthesized def",
                  "value": "Reuses `toLeftId.toMagma`!",
                  "role": "proof",
                  "highlight": true
                }
              ],
              "arrows": [
                {
                  "from": "dp-1",
                  "to": "dp-2",
                  "label": "rfl-equal"
                }
              ]
            },
            "stepBadge": "2. Subobject Layout"
          },
          {
            "id": "p3",
            "stepBadge": "3. Play With It",
            "caption": "Test the balance scale proving both diamond paths in `BothId α` reduce to the exact same `Magma` by `rfl`!",
            "durationMs": 2800,
            "highlightCode": "example (b : BothId α) : b.toLeftId.op = b.toRightId.op := rfl",
            "leanCheck": "structure MagmaP3 (α : Type) where\n  op : α → α → α\nstructure LeftIdP3 (α : Type) extends MagmaP3 α\nstructure RightIdP3 (α : Type) extends MagmaP3 α\nstructure BothIdP3 (α : Type) extends LeftIdP3 α, RightIdP3 α\nexample (b : BothIdP3 α) : b.toLeftIdP3.op = b.toRightIdP3.op := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "DEFINITIONAL ALGEBRAIC DIAMOND",
              "leftPan": {
                "label": "Left Path",
                "expr": "b.toLeftId.op"
              },
              "rightPan": {
                "label": "Right Path",
                "expr": "b.toRightId.op"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "p3s",
                  "buttonLabel": "Check rfl",
                  "leftExpr": "b.op",
                  "rightExpr": "b.op",
                  "tilt": "balanced",
                  "rule": "Structure η",
                  "note": "Both unfold definitionally to the exact same `op`!"
                }
              ],
              "stamp": "rfl ✓"
            }
          }
        ],
        "analogy": {
          "world": "Definitional Diamond Coherence via Subobject Projections",
          "setting": "Lean embeds the first parent directly and synthesizes subsequent diamond parents via `def toParent` — guaranteeing `b.toLeft.toBase = b.toRight.toBase` by `rfl`!",
          "icon": "curtain",
          "bridge": [
            {
              "realLife": "Stored 1st parent",
              "inLean": "`toLeftId` field",
              "familiar": "Subobject layout"
            },
            {
              "realLife": "Synthesized 2nd parent",
              "inLean": "`def toRightId`",
              "familiar": "Reuses shared `Magma`"
            },
            {
              "realLife": "Definitional `rfl`",
              "inLean": "Zero transport casts!",
              "familiar": "Mathlib backbone!"
            }
          ]
        }
      }
    }
  },
  {
    "id": "fpil-dense-alternative",
    "conceptTag": "Alternative (<|> Fallback)",
    "summary": "`Alternative` gives any container a “Plan A `<|>` Plan B” fallback switch (and an empty failure `failure`): if Plan A succeeds, use it; if Plan A fails, automatically try Plan B!",
    "defaultPersona": "beginner",
    "anchor": {
      "book": "fpil",
      "pagePath": "Functors___-Applicative-Functors___-and-Monads/Alternatives/",
      "sectionId": "Alternative",
      "quoteExact": "The Alternative class describes applicative functors that have additional operators for failure and recovery:",
      "fallbackIndex": 1
    },
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "The Plan A `<|>` Plan B Backup Generator!",
        "takeaway": "Read `planA <|> planB` out loud as “Try `planA` first; if it fails (`none`), immediately switch to `planB`!” — with zero nested `match` boilerplate!",
        "steps": [
          {
            "id": "b1",
            "caption": "Click different Plan A values on the dial! Whenever Plan A fails (`none`), `<|>` smoothly falls back to Plan B (`some 99`)!",
            "durationMs": 3000,
            "highlightCode": "#eval (some 7 <|> some 99)   -- some 7 (Plan A won!)\n#eval (none   <|> some 99)   -- some 99 (Plan B saved us!)",
            "leanCheck": "example : (some 7 <|> some 99) = some 7 := rfl\nexample : ((none : Option Nat) <|> some 99) = some 99 := rfl",
            "funTip": "Chain as many backups as you want: `cache <|> localDb <|> remoteApi <|> defaultVal`!",
            "visual": {
              "template": "dependent-dial",
              "title": "ALTERNATIVE FALLBACK SWITCH (`<|>`)",
              "signature": "planA <|> some 99",
              "inputParam": "Plan A result",
              "promptHint": "Click Plan A = `some 7` vs `none` to test `<|>`!",
              "cases": [
                {
                  "id": "al-ok",
                  "inputValue": "some 7",
                  "inputBadge": "Plan A succeeds!",
                  "resultingType": "Result: some 7 ✓",
                  "sampleOutput": "Plan B skipped (lazy!)",
                  "note": "Plan A worked, so `<|>` returns `some 7` without even running Plan B!",
                  "role": "value",
                  "selected": true
                },
                {
                  "id": "al-no",
                  "inputValue": "none",
                  "inputBadge": "Plan A fails!",
                  "resultingType": "Result: some 99 (Fallback!)",
                  "sampleOutput": "Switches to Plan B!",
                  "note": "Plan A failed (`none`), so `<|>` seamlessly switches to Plan B (`some 99`)!",
                  "role": "prop"
                }
              ]
            },
            "stepBadge": "1. Everyday Picture"
          },
          {
            "id": "b2",
            "caption": "Notice `orElse` takes `Unit → f α` for Plan B — so Plan B isn't even computed unless Plan A actually fails!",
            "durationMs": 2700,
            "highlightCode": "class Alternative (f : Type → Type) extends Applicative f where\n  failure : f α\n  orElse : f α → (Unit → f α) → f α",
            "leanCheck": "example : ((none : Option Nat) <|> none <|> some 42) = some 42 := rfl",
            "visual": {
              "template": "monad-railway",
              "monadName": "Option `<|>` Fallback Chain",
              "happyLabel": "First Success Wins",
              "bypassLabel": "Fallback to Next",
              "stations": [
                {
                  "label": "Plan A",
                  "op": "none (fail)",
                  "status": "short-circuit"
                },
                {
                  "label": "Plan B",
                  "op": "some 42 ✓",
                  "status": "pass"
                },
                {
                  "label": "Plan C",
                  "op": "skipped!",
                  "status": "idle"
                }
              ],
              "token": {
                "label": "some 42",
                "track": "happy",
                "atStation": 1
              }
            },
            "stepBadge": "2. Fallback Chain"
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Step through the kitchen fallback recipe: try Cache (`none`), fall back to Local DB (`some 3000`), and skip Remote API completely!",
            "durationMs": 2800,
            "highlightCode": "def pick : Option Nat := none <|> some 3000 <|> some 8080  -- some 3000!",
            "leanCheck": "example : (none <|> some 3000 <|> some 8080 : Option Nat) = some 3000 := rfl",
            "visual": {
              "template": "kitchen-assembly",
              "mode": "recipe",
              "title": "BACKUP GENERATOR FALLBACK CHAIN",
              "stations": [
                {
                  "id": "s1",
                  "label": "Cache",
                  "item": "none",
                  "status": "fail",
                  "note": "Empty — switches to Plan B!"
                },
                {
                  "id": "s2",
                  "label": "Local DB",
                  "item": "some 3000",
                  "status": "ok",
                  "note": "Success! Stops right here!"
                },
                {
                  "id": "s3",
                  "label": "Default",
                  "item": "Skipped!",
                  "status": "ok",
                  "note": "Never even evaluated because Plan B worked!"
                }
              ],
              "interactiveStep": 0
            }
          }
        ],
        "analogy": {
          "world": "Plan A `<|>` Plan B Backup Generator",
          "setting": "Plug in your primary power (`cache`), backup generator (`localDb`), and emergency default (`8080`) with `<|>` — Lean stops at the FIRST working source and doesn't even start the backups!",
          "icon": "train",
          "bridge": [
            {
              "realLife": "Plan A or else Plan B",
              "inLean": "`a <|> b` (`OrElse`)"
            },
            {
              "realLife": "Empty / no power",
              "inLean": "`failure` (e.g. `none`)"
            },
            {
              "realLife": "Backup stays OFF if A works!",
              "inLean": "Lazy `Unit → f α` thunk!"
            }
          ]
        }
      },
      "oop": {
        "kind": "scene",
        "title": "Generalized Null-Coalescing (`a ?? b`) For Any Effect Type!",
        "takeaway": "JavaScript/C# `a ?? b` only works on `null`/`undefined`. Lean's `<|>` (`Alternative` + `OrElse`) brings lazy `??` fallback chaining to `Option`, validators, parsers, and backtracking search!",
        "steps": [
          {
            "id": "o1",
            "caption": "Just like `??` evaluates the right-hand side lazily only if the left side is null, Lean's `orElse` passes `Unit → f α` so fallbacks stay lazy!",
            "durationMs": 2800,
            "highlightCode": "def pickPort (env cli : Option Nat) : Option Nat := cli <|> env <|> some 8080",
            "leanCheck": "def pickPort (env cli : Option Nat) : Option Nat := cli <|> env <|> some 8080\nexample : pickPort (some 3000) none = some 3000 := rfl\nexample : pickPort none none = some 8080 := rfl",
            "visual": {
              "template": "mental-bridge",
              "fromLang": "JS / C# `??` Operator",
              "toLang": "Lean 4 `Alternative` (`<|>`)",
              "fromCode": "const port = cli ?? env ?? 8080;\n// Only works for null/undefined!",
              "toCode": "def port := cli <|> env <|> some 8080\n-- Works for Option, Parsers, Validators, List!",
              "mappings": [
                {
                  "fromTerm": "a ?? b (lazy RHS)",
                  "toTerm": "a <|> b (`Unit → f α`)",
                  "note": "Right side thunked — only runs if `a` fails!",
                  "active": true
                },
                {
                  "fromTerm": "null / empty failure",
                  "toTerm": "failure : f α",
                  "note": "Identity element for `<|>` (`failure <|> b = b`)"
                }
              ]
            },
            "stepBadge": "1. OOP Contrast",
            "funTip": "Inside `do` blocks with `Option`, `guard (n > 0)` uses `Alternative.failure` to bail out cleanly like an early validation check!"
          },
          {
            "id": "o2",
            "caption": "Test different `cli` / `env` fallback scenarios on the dial!",
            "durationMs": 2600,
            "highlightCode": "example : pickPort (some 3000) none = some 3000 := rfl",
            "leanCheck": "example : (none <|> some 3000 <|> some 8080) = some 3000 := rfl",
            "visual": {
              "template": "dependent-dial",
              "title": "CONFIG FALLBACK CHAIN",
              "signature": "cli <|> env <|> some 8080",
              "inputParam": "(cli, env)",
              "cases": [
                {
                  "id": "oa-1",
                  "inputValue": "(some 9000, some 3000)",
                  "resultingType": "some 9000",
                  "sampleOutput": "CLI wins immediately",
                  "note": "Short-circuits before inspecting `env` or `8080`.",
                  "role": "value",
                  "selected": true
                },
                {
                  "id": "oa-2",
                  "inputValue": "(none, some 3000)",
                  "resultingType": "some 3000",
                  "sampleOutput": "Falls back to env",
                  "note": "`none` triggers the second branch.",
                  "role": "type"
                },
                {
                  "id": "oa-3",
                  "inputValue": "(none, none)",
                  "resultingType": "some 8080",
                  "sampleOutput": "Uses default 8080",
                  "note": "Both failed, so final default catches cleanly.",
                  "role": "prop"
                }
              ]
            },
            "stepBadge": "2. Play With It"
          },
          {
            "id": "o3",
            "stepBadge": "3. In Lean 4",
            "caption": "Check `guard` at the bouncer gate — passing checks continue with `some ()`, while failing checks bail out to `none`!",
            "durationMs": 2800,
            "highlightCode": "def positive (n : Nat) : Option Nat := do guard (n > 0); pure n",
            "leanCheck": "def positiveO3 (n : Nat) : Option Nat := do guard (n > 0); pure n\nexample : positiveO3 5 = some 5 ∧ positiveO3 0 = none := ⟨rfl, rfl⟩",
            "visual": {
              "template": "bouncer-gate",
              "title": "guard (n > 0) IN Option",
              "gateRule": "n > 0 continues; else returns `failure` (none)",
              "visitors": [
                {
                  "id": "v1",
                  "name": "n = 5",
                  "badge": "5 > 0 ✓",
                  "pass": true,
                  "verdict": "PASSES",
                  "reason": "guard succeeds with pure () → returns some 5!"
                },
                {
                  "id": "v2",
                  "name": "n = 0",
                  "badge": "0 > 0 ✕",
                  "pass": false,
                  "verdict": "NONE",
                  "reason": "guard returns failure = none immediately!"
                }
              ],
              "activeVisitor": 0
            }
          }
        ],
        "analogy": {
          "world": "Null-Coalescing (`a ?? b`) Generalized to ANY Effect",
          "setting": "Just like `cliPort ?? envPort ?? 8080` in JS/C#, Lean's `<|>` chains fallbacks cleanly across `Option`, parsers, and validators!",
          "icon": "train",
          "bridge": [
            {
              "realLife": "Null-coalescing `??`",
              "inLean": "`a <|> b`",
              "familiar": "JS/C#/Swift `??`"
            },
            {
              "realLife": "Short-circuiting RHS",
              "inLean": "`fun () => b`",
              "familiar": "Lazy right-hand side"
            },
            {
              "realLife": "Beyond nullables!",
              "inLean": "Parsers & `Validate` too",
              "familiar": "Generic `Alternative`"
            }
          ]
        }
      },
      "fp": {
        "kind": "scene",
        "title": "Monoid on Applicative Functors — With Strictness-Safe Thunked `orElse`!",
        "takeaway": "Unlike Haskell's lazy `(<|>) :: f a -> f a -> f a`, Lean is strict — so `Alternative.orElse` takes `Unit → f α` to prevent evaluating expensive fallback branches eagerly!",
        "steps": [
          {
            "id": "f1",
            "caption": "The `guard : Bool → f Unit` combinator drops right out of `Alternative` (`if b then pure () else failure`), powering clean backtracking & validation!",
            "durationMs": 2900,
            "highlightCode": "def onlyEven (n : Nat) : Option Nat := do\n  guard (n % 2 == 0)\n  pure n",
            "leanCheck": "def onlyEvenAlt (n : Nat) : Option Nat := do\n  guard (n % 2 == 0)\n  pure n\nexample : onlyEvenAlt 4 = some 4 := rfl\nexample : onlyEvenAlt 3 = none := rfl",
            "visual": {
              "template": "adapter-socket",
              "socketName": "Alternative (`<|>`)",
              "socketSignature": "failure + orElse (Unit → f α)",
              "callExample": "a <|> b",
              "adapters": [
                {
                  "id": "fa-1",
                  "typeName": "Option",
                  "instanceName": "First `some`",
                  "behavior": "Keeps first success",
                  "sampleResult": "none <|> some 5 = some 5",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "fa-2",
                  "typeName": "Validate ε",
                  "instanceName": "Accumulate errors",
                  "behavior": "Keeps first `ok` OR merges both error lists!",
                  "sampleResult": "errors (e1 ++ e2)",
                  "available": true
                },
                {
                  "id": "fa-3",
                  "typeName": "List (nondet)",
                  "instanceName": "Combine choices",
                  "behavior": "Concatenates candidate streams",
                  "sampleResult": "[1, 2] <|> [3] = [1, 2, 3]",
                  "available": true
                }
              ]
            },
            "stepBadge": "1. Strict Thunking",
            "funTip": "The `<|>` operator macro automatically wraps the RHS in `fun () => b`, so you get Haskell-like lazy fallback syntax in a strict language!"
          },
          {
            "id": "f2",
            "caption": "Every `Alternative f` automatically supplies an `OrElse (f α)` instance so the `<|>` notation works out of the box!",
            "durationMs": 2500,
            "highlightCode": "example : ((none : Option Nat) <|> some 3 <|> some 4) = some 3 := rfl",
            "leanCheck": "example : ((none : Option Nat) <|> some 3 <|> some 4) = some 3 := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "fa-b1",
                  "label": "Alternative f",
                  "typeBadge": "failure + orElse",
                  "value": "Thunked `Unit → f α`",
                  "role": "type"
                },
                {
                  "id": "fa-b2",
                  "label": "OrElse (f α)",
                  "typeBadge": "Auto-derived!",
                  "value": "Unlocks `a <|> b` syntax!",
                  "role": "value",
                  "highlight": true
                }
              ],
              "arrows": [
                {
                  "from": "fa-b1",
                  "to": "fa-b2",
                  "label": "blanket instance"
                }
              ]
            },
            "stepBadge": "2. `Alternative` Hierarchy"
          },
          {
            "id": "f3",
            "stepBadge": "3. Play With It",
            "caption": "See how `a <|> b` elaborates to `OrElse.orElse a (fun () => b)` behind the scope curtain!",
            "durationMs": 2800,
            "highlightCode": "example : (some 1 <|> none) = OrElse.orElse (some 1) (fun () => none) := rfl",
            "leanCheck": "example : (some 1 <|> (none : Option Nat)) = OrElse.orElse (some 1) (fun () => none) := rfl",
            "visual": {
              "template": "scope-curtain",
              "mode": "curtain",
              "title": "AUTOMATIC LAZY THUNK IN <|>",
              "scenes": [
                {
                  "id": "f1",
                  "triggerLabel": "What You Write",
                  "focusedExpr": "planA <|> planB",
                  "contextItems": [
                    {
                      "name": "Clean",
                      "value": "Looks eager like Haskell",
                      "visible": true
                    }
                  ],
                  "goalOrResult": "Easy syntax",
                  "note": "No manual `fun () =>` clutter!"
                },
                {
                  "id": "f2",
                  "triggerLabel": "Elaborated",
                  "focusedExpr": "OrElse.orElse planA (fun () => planB)",
                  "contextItems": [
                    {
                      "name": "Thunked!",
                      "value": "planB only called if planA fails!",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Safe in strict Lean! ✓",
                  "note": "Prevents eager divergence on recursive parsers!"
                }
              ],
              "initialScene": 0
            }
          }
        ],
        "analogy": {
          "world": "Strictness-Safe Monoid on Applicatives (`Unit → f α`)",
          "setting": "Because Lean is strict (call-by-value), `OrElse.orElse` thunks its second argument as `Unit → f α` — preventing infinite recursion in recursive-descent parsers!",
          "icon": "train",
          "bridge": [
            {
              "realLife": "Applicative monoid",
              "inLean": "`Alternative f` (`failure`, `orElse`)",
              "familiar": "Haskell `Alternative`"
            },
            {
              "realLife": "Strictness thunk!",
              "inLean": "`orElse : f α → (Unit → f α) → f α`",
              "familiar": "Crucial in strict Lean!"
            },
            {
              "realLife": "Filter combinator",
              "inLean": "`guard p`",
              "familiar": "Uses `pure ()` / `failure`"
            }
          ]
        }
      },
      "prover": {
        "kind": "scene",
        "title": "Strict Thunking in `OrElse` & `Alternative` Equational Laws",
        "takeaway": "Because `a <|> b` elaborates to `OrElse.orElse a (fun () => b)`, Lean avoids strict evaluation of `b` while preserving monoidal laws (`failure <|> x = x`, `x <|> failure = x`, associativity).",
        "steps": [
          {
            "id": "p1",
            "caption": "Verify the left/right identity and associativity of `<|>` on `Option` directly by `cases` + `rfl`!",
            "durationMs": 2800,
            "highlightCode": "example (x y z : Option α) : ((x <|> y) <|> z) = (x <|> (y <|> z)) := by\n  cases x <;> rfl",
            "leanCheck": "example (x y z : Option α) : ((x <|> y) <|> z) = (x <|> (y <|> z)) := by cases x <;> rfl",
            "visual": {
              "template": "proof-board",
              "scopeLabel": "Option `<|>` associativity",
              "hypotheses": [
                {
                  "name": "x, y, z",
                  "type": "Option α"
                }
              ],
              "tactic": {
                "name": "cases x <;> rfl",
                "note": "Holds in 2 tiny cases: `none` and `some a`!",
                "active": true
              },
              "goals": [
                {
                  "expr": "((x <|> y) <|> z) = (x <|> (y <|> z))",
                  "status": "solved"
                }
              ]
            },
            "stepBadge": "1. Associativity Proof",
            "funTip": "Notice `none <|> x = x` holds by `rfl`, while `x <|> none = x` needs `cases x <;> rfl` because `Option.orElse` matches on its FIRST argument!"
          },
          {
            "id": "p2",
            "caption": "Even `guard` reduces cleanly in proofs when the boolean predicate simplifies!",
            "durationMs": 2500,
            "highlightCode": "example : (guard true : Option Unit) = some () := rfl",
            "leanCheck": "example : (guard true : Option Unit) = some () := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "THUNKED `<|>` ELABORATION",
              "steps": [
                {
                  "id": "pa-1",
                  "actionLabel": "Surface `a <|> b`",
                  "ruleNote": "Macro wraps `b` in a thunk `fun () => b`.",
                  "beforeExpr": "OrElse.orElse a ",
                  "focusExpr": "(fun () => b)",
                  "afterExpr": "",
                  "status": "start",
                  "selected": true
                },
                {
                  "id": "pa-2",
                  "actionLabel": "When `a = some v`",
                  "ruleNote": "Returns `some v` — thunk is NEVER forced!",
                  "beforeExpr": "",
                  "focusExpr": "some v",
                  "afterExpr": " ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "2. `guard` Reduction"
          },
          {
            "id": "p3",
            "stepBadge": "3. Play With It",
            "caption": "Check both identity laws of `<|>` on `Option` on the balance scale!",
            "durationMs": 2800,
            "highlightCode": "example (x : Option Nat) : (none <|> x) = x ∧ (x <|> none) = x := ⟨rfl, by cases x <;> rfl⟩",
            "leanCheck": "example (x : Option Nat) : (none <|> x) = x ∧ (x <|> none) = x := ⟨rfl, by cases x <;> rfl⟩",
            "visual": {
              "template": "balance-scale",
              "title": "ALTERNATIVE IDENTITY LAWS",
              "leftPan": {
                "label": "Left Id",
                "expr": "none <|> x"
              },
              "rightPan": {
                "label": "Target",
                "expr": "x"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "p1",
                  "buttonLabel": "none <|> x",
                  "leftExpr": "x",
                  "rightExpr": "x",
                  "tilt": "balanced",
                  "rule": "rfl",
                  "note": "Reduces immediately by rfl!"
                },
                {
                  "id": "p2",
                  "buttonLabel": "x <|> none",
                  "leftExpr": "x <|> none",
                  "rightExpr": "x",
                  "tilt": "balanced",
                  "rule": "cases x <;> rfl",
                  "note": "Splits x into none / some a!"
                }
              ],
              "stamp": "Monoid ✓"
            }
          }
        ],
        "analogy": {
          "world": "Associativity & Identity Laws of `OrElse` / `Alternative`",
          "setting": "Unfolding `a <|> b` to `OrElse.orElse a (fun () => b)` lets `cases x <;> rfl` prove monoid laws (`failure <|> x = x`, `x <|> failure = x`, associativity) in 1 line!",
          "icon": "train",
          "bridge": [
            {
              "realLife": "Left identity",
              "inLean": "`none <|> x = x`",
              "familiar": "Definitional `rfl`"
            },
            {
              "realLife": "Right identity",
              "inLean": "`x <|> none = x`",
              "familiar": "`cases x <;> rfl`"
            },
            {
              "realLife": "Associativity",
              "inLean": "`(x <|> y) <|> z = x <|> (y <|> z)`",
              "familiar": "Monoid on `Option α`"
            }
          ]
        }
      }
    }
  },
  {
    "id": "fpil-dense-transformer-order",
    "conceptTag": "Transformer Stack Order",
    "summary": "Stacking `StateT` on top of `Except` gives **database-style rollback** on error; flipping to `ExceptT` on top of `StateM` **keeps partial state changes** when an error fires!",
    "defaultPersona": "beginner",
    "anchor": {
      "book": "fpil",
      "pagePath": "Monad-Transformers/Ordering-Monad-Transformers/",
      "sectionId": "monad-transformer-order",
      "quoteExact": "When composing a monad from a stack of monad transformers, it's important to be aware that the order",
      "fallbackIndex": 0
    },
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Bank Rollback vs Scratchpad: Why Stack Order Flips Everything!",
        "takeaway": "Click **`⚡ Trigger Error`** below! When everything succeeds, both stacks look identical — but the moment an error fires, `StateT (Except)` erases partial state (rollback!) while `ExceptT (StateM)` keeps every change made so far!",
        "steps": [
          {
            "id": "b1",
            "caption": "Click **`✓ Run Cleanly`** vs **`⚡ Trigger Error`**! Watch the two stacks split completely when an error occurs!",
            "durationMs": 3200,
            "highlightCode": "abbrev M1 := StateT Nat (Except String)  -- Rollback on error!\nabbrev M2 := ExceptT String (StateM Nat) -- Keep state on error!",
            "leanCheck": "abbrev M1 := StateT Nat (Except String)\nabbrev M2 := ExceptT String (StateM Nat)\ndef prog1 : M1 Unit := do modify (· + 3); throw \"boom\"\ndef prog2 : M2 Unit := do modify (· + 3); throw \"boom\"\nexample : prog1.run 0 = Except.error \"boom\" := rfl\nexample : (prog2.run).run 0 = (Except.error \"boom\", 3) := rfl",
            "funTip": "Remember by unfolding the return type! `StateT (Except)` returns `Except ε (α × σ)` (error swallows state!), while `ExceptT (StateM)` returns `(Except ε α) × σ` (state survives outside!)!",
            "visual": {
              "template": "memory-lab",
              "mode": "stack-order",
              "title": "MONAD TRANSFORMER ORDER LAB",
              "initialState": "count = 0",
              "updatedState": "count = 3",
              "successValue": "ok ()",
              "errorLabel": "error \"boom\"",
              "defaultError": true,
              "callout": "Look at the types: `Except ε (α × σ)` drops σ on error; `(Except ε α) × σ` keeps σ!"
            },
            "stepBadge": "1. Interactive Lab"
          },
          {
            "id": "b2",
            "caption": "Peel back the wrapper types to see WHY! It's literally just where the pair `(..., σ)` sits relative to `Except`!",
            "durationMs": 2800,
            "highlightCode": "-- StateT σ (Except ε) α  ≡  σ → Except ε (α × σ)\n-- ExceptT ε (StateM σ) α ≡  σ → (Except ε α) × σ",
            "leanCheck": "example : (Except.error \"boom\" : Except String (Unit × Nat)) = .error \"boom\" := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "st-1",
                  "label": "Except ε (α × σ)",
                  "typeBadge": "StateT inside Except",
                  "value": "Error hides BOTH α and σ!",
                  "role": "effect",
                  "highlight": true
                },
                {
                  "id": "st-2",
                  "label": "(Except ε α) × σ",
                  "typeBadge": "Except inside State",
                  "value": "σ sits OUTSIDE — always returned!",
                  "role": "prop",
                  "highlight": true
                }
              ],
              "callout": "Same two ingredients, different nesting = totally different error semantics!"
            },
            "stepBadge": "2. Peel the Types"
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Inspect the effect layers on the ledger! The OUTER layer always controls what survives when the INNER layer fails.",
            "durationMs": 2800,
            "highlightCode": "-- M1: Except wraps (value, state) → error erases state!\n-- M2: State wraps (Except value)  → state survives error!",
            "leanCheck": "example : ((do modify (· + 5); throw \"oops\" : StateT Nat (Except String) Unit).run 10) = .error \"oops\" := rfl",
            "visual": {
              "template": "real-world-ledger",
              "mode": "effect-layers",
              "title": "OUTER LAYER DECIDES WHAT SURVIVES",
              "items": [
                {
                  "id": "l1",
                  "label": "StateT σ (Except ε)",
                  "detail": "Returns `Except ε (α × σ)` — error drops σ (rollback)!",
                  "badge": "Rollback",
                  "active": true
                },
                {
                  "id": "l2",
                  "label": "ExceptT ε (StateM σ)",
                  "detail": "Returns `(Except ε α) × σ` — σ sits outside, always kept!",
                  "badge": "Keep State"
                }
              ]
            }
          }
        ],
        "analogy": {
          "world": "Bank Rollback (`StateT (Except)`) vs Scratchpad (`ExceptT (StateM)`)",
          "setting": "Stacking State on top of Except works like a bank transaction (error rolls back the balance!); flipping them works like a paper scratchpad (notes stay even if you stop with an error)!",
          "icon": "notebook",
          "bridge": [
            {
              "realLife": "Bank transaction rollback",
              "inLean": "`StateT Nat (Except String)`"
            },
            {
              "realLife": "Scratchpad keeps notes",
              "inLean": "`ExceptT String (StateM Nat)`"
            },
            {
              "realLife": "Same `do` code!",
              "inLean": "Flipping 2 names flips behavior!"
            }
          ]
        }
      },
      "oop": {
        "kind": "scene",
        "title": "Database Transaction Rollback (`M1`) vs Java `try/catch` (`M2`)",
        "takeaway": "Java/Python/JS ALWAYS behave like `ExceptT (StateM)` (mutated fields stay dirty after `throw`). Lean lets you pick transactional rollback (`StateT (Except)`) simply by flipping two type names!",
        "steps": [
          {
            "id": "o1",
            "caption": "Toggle **`⚡ Trigger Error`** to compare DB-transaction semantics vs imperative `try/catch`!",
            "durationMs": 3000,
            "highlightCode": "abbrev TxMonad  := StateT Nat (Except String)\nabbrev TryCatch := ExceptT String (StateM Nat)",
            "leanCheck": "def txStep : StateT Nat (Except String) Unit := do modify (· + 3); throw \"err\"\ndef tcStep : ExceptT String (StateM Nat) Unit := do modify (· + 3); throw \"err\"\nexample : txStep.run 0 = .error \"err\" := rfl\nexample : (tcStep.run).run 0 = (.error \"err\", 3) := rfl",
            "visual": {
              "template": "memory-lab",
              "mode": "stack-order",
              "title": "TRANSACTION ROLLBACK VS IMPERATIVE TRY/CATCH",
              "initialState": "balance = 0",
              "updatedState": "balance = 3",
              "successValue": "ok ()",
              "errorLabel": "throw \"err\"",
              "defaultError": true,
              "callout": "Most OOP languages force `M2` (dirty state on throw); Lean gives you `M1` rollback for free!"
            },
            "stepBadge": "1. Interactive Lab",
            "funTip": "Programming against `[MonadState Nat m] [MonadExcept String m]` lets you run the EXACT same code transactionally OR with partial-state logging!"
          },
          {
            "id": "o2",
            "caption": "Notice that BOTH monads support the EXACT same `modify` and `throw` code via `[MonadState]` + `[MonadExcept]`!",
            "durationMs": 2600,
            "highlightCode": "def work [Monad m] [MonadState Nat m] [MonadExcept String m] : m Unit :=\n  do modify (· + 3); throw \"err\"",
            "leanCheck": "def workOop [Monad m] [MonadState Nat m] [MonadExcept String m] : m Unit := do modify (· + 3); throw \"err\"\nexample : (workOop : StateT Nat (Except String) Unit).run 0 = .error \"err\" := rfl",
            "visual": {
              "template": "mental-bridge",
              "fromLang": "Manual Rollback Boilerplate",
              "toLang": "Lean Transformer Ordering",
              "fromCode": "const snap = state; try { state += 3; throw 'err'; }\ncatch { state = snap; } // manual!",
              "toCode": "StateT Nat (Except String) -- auto rollback!\nExceptT String (StateM Nat) -- keep state!",
              "mappings": [
                {
                  "fromTerm": "DB Transaction",
                  "toTerm": "StateT σ (Except ε)",
                  "note": "State inside Except → automatic rollback",
                  "active": true
                },
                {
                  "fromTerm": "Imperative throw",
                  "toTerm": "ExceptT ε (StateM σ)",
                  "note": "Except inside State → keeps updates"
                }
              ]
            },
            "stepBadge": "2. OOP Contrast"
          },
          {
            "id": "o3",
            "stepBadge": "3. Polymorphic Run",
            "caption": "Run the exact same polymorphic `work` function on BOTH stacks — watch the return value flip!",
            "durationMs": 2800,
            "highlightCode": "def work [Monad m] [MonadState Nat m] [MonadExcept String m] : m Unit := do\n  modify (· + 3); throw \"boom\"",
            "leanCheck": "def workO3 [Monad m] [MonadState Nat m] [MonadExcept String m] : m Unit := do modify (· + 3); throw \"boom\"\nexample : (workO3 : StateT Nat (Except String) Unit).run 0 = .error \"boom\" := rfl\nexample : ((workO3 : ExceptT String (StateM Nat) Unit).run).run 0 = (.error \"boom\", 3) := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "ONE SERVICE, TWO TRANSACTION POLICIES",
              "machineLabel": "work.run 0",
              "slots": [
                {
                  "id": "o3a",
                  "coinLabel": "StateT (Except)",
                  "outputLabel": "error \"boom\"",
                  "outputType": "Rolled back!",
                  "chuteShape": "box",
                  "note": "Partial `+3` discarded automatically!"
                },
                {
                  "id": "o3b",
                  "coinLabel": "ExceptT (StateM)",
                  "outputLabel": "(error, 3)",
                  "outputType": "State kept!",
                  "chuteShape": "capsule",
                  "note": "Partial `+3` preserved for diagnostics!"
                }
              ],
              "activeSlot": 0
            }
          }
        ],
        "analogy": {
          "world": "Database Transaction Rollback vs Imperative `try/catch`",
          "setting": "Java/Python `try/catch` always leaves mutated fields dirty (`M2`); Lean lets you choose atomic rollback (`M1`) vs dirty state (`M2`) just by ordering the type stack!",
          "icon": "notebook",
          "bridge": [
            {
              "realLife": "SQL `ROLLBACK` on error",
              "inLean": "`StateT σ (Except ε)`",
              "familiar": "Atomic transaction!"
            },
            {
              "realLife": "Dirty `try/catch` fields",
              "inLean": "`ExceptT ε (StateM σ)`",
              "familiar": "Java/C# default behavior"
            },
            {
              "realLife": "One polymorphic service",
              "inLean": "`[MonadState] [MonadExcept]`",
              "familiar": "Swap policy via type!"
            }
          ]
        }
      },
      "fp": {
        "kind": "scene",
        "title": "Non-Commuting Monad Transformers (`StateT` ∘ `ExceptT` ≠ `ExceptT` ∘ `StateT`)",
        "takeaway": "Two `StateT`s commute (swapping them gives an isomorphic type `(α × σ1) × σ2 ≅ (α × σ2) × σ1`), whereas `StateT` and `ExceptT` do NOT commute because `×` does not distribute invisibly past `Sum` (`Except`)!",
        "steps": [
          {
            "id": "f1",
            "caption": "Toggle between success and error to witness non-commutativity live!",
            "durationMs": 3000,
            "highlightCode": "-- StateT σ (Except ε) α  =  σ → Except ε (α × σ)\n-- ExceptT ε (StateM σ) α =  σ → Except ε α × σ",
            "leanCheck": "def f1 : StateT Nat (Except String) Nat := do set 3; throw \"fail\"\ndef f2 : ExceptT String (StateM Nat) Nat := do set 3; throw \"fail\"\nexample : f1.run 0 = .error \"fail\" := rfl\nexample : (f2.run).run 0 = (.error \"fail\", 3) := rfl",
            "visual": {
              "template": "memory-lab",
              "mode": "stack-order",
              "title": "NON-COMMUTING TRANSFORMERS",
              "initialState": "s = 0",
              "updatedState": "s = 3",
              "successValue": "ok ()",
              "errorLabel": "error \"fail\"",
              "defaultError": true,
              "callout": "Algebraically: `E + (A × S)` (rollback) ≠ `(E + A) × S` (retain state)!"
            },
            "stepBadge": "1. Interactive Lab",
            "funTip": "Rule of thumb: `ReaderT` commutes with almost everything (`StateT`, `ExceptT`), whereas `StateT` and `ExceptT` NEVER commute!"
          },
          {
            "id": "f2",
            "caption": "By contrast, `ReaderT` and `StateT` DO commute because `ρ → σ → (α × σ)` is isomorphic to `σ → ρ → (α × σ)`!",
            "durationMs": 2600,
            "highlightCode": "-- Commutes: StateT σ₁ (StateT σ₂ m) ≅ StateT σ₂ (StateT σ₁ m)",
            "leanCheck": "example : (StateT.run (do modify (· + 1) : StateM Nat Unit) 0).2 = 1 := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "cm-y",
                  "label": "StateT + ReaderT",
                  "typeBadge": "Commutes ✓",
                  "value": "Order doesn't change meaning",
                  "role": "value"
                },
                {
                  "id": "cm-n",
                  "label": "StateT + ExceptT",
                  "typeBadge": "Order Matters!",
                  "value": "Rollback vs Keep State!",
                  "role": "effect",
                  "highlight": true
                }
              ]
            },
            "stepBadge": "2. Algebraic Types"
          },
          {
            "id": "f3",
            "stepBadge": "3. Play With It",
            "caption": "Compare the two algebraic return types on the balance scale — `E + (A × S)` vs `(E + A) × S` are non-isomorphic!",
            "durationMs": 2800,
            "highlightCode": "-- E + (A × S) ≠ (E + A) × S when E is inhabited!",
            "leanCheck": "example : (StateT.run (do modify (· + 1); pure \"ok\" : StateT Nat (Except String) String) 0) = .ok (\"ok\", 1) := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "NON-COMMUTING TYPE ALGEBRA",
              "leftPan": {
                "label": "StateT (Except)",
                "expr": "E + (A × S)"
              },
              "rightPan": {
                "label": "ExceptT (StateM)",
                "expr": "(E + A) × S"
              },
              "initialTilt": "right",
              "steps": [
                {
                  "id": "f3s",
                  "buttonLabel": "Compare on Error",
                  "leftExpr": "Just E (no S!)",
                  "rightExpr": "(E, S) (keeps S!)",
                  "tilt": "right",
                  "rule": "Non-commuting",
                  "note": "Extra S witness on error makes RHS strictly richer!"
                }
              ],
              "stamp": "Order Matters!"
            }
          }
        ],
        "analogy": {
          "world": "Non-Commuting Transformers (`E + (A × S) ≠ (E + A) × S`)",
          "setting": "Algebraic type expansion tells the whole story instantly: `StateT` distributes inside `Except` differently from `ExceptT` inside `StateM`!",
          "icon": "notebook",
          "bridge": [
            {
              "realLife": "Sum over Product",
              "inLean": "`Except ε (α × σ)`",
              "familiar": "`E + (A × S)`"
            },
            {
              "realLife": "Product over Sum",
              "inLean": "`(Except ε α) × σ`",
              "familiar": "`(E + A) × S`"
            },
            {
              "realLife": "Commuting pair",
              "inLean": "`ReaderT` & `StateT`",
              "familiar": "Read-only env commutes!"
            }
          ]
        }
      },
      "prover": {
        "kind": "scene",
        "title": "Unfolding Monad Transformer Types for Algebraic Verification",
        "takeaway": "Because `StateT σ m α := σ → m (α × σ)` and `ExceptT ε m α := m (Except ε α)` are transparent `def`s, unfolding them reveals immediately whether state is preserved or discarded on `throw`!",
        "steps": [
          {
            "id": "p1",
            "caption": "Run both unfolded stacks in Lean — `rfl` immediately verifies that `M1` discards `3` while `M2` returns `(error, 3)`!",
            "durationMs": 2900,
            "highlightCode": "example : (do modify (· + 3); throw \"boom\" : StateT Nat (Except String) Unit).run 0 = .error \"boom\" := rfl",
            "leanCheck": "example : (do modify (· + 3); throw \"boom\" : StateT Nat (Except String) Unit).run 0 = .error \"boom\" := rfl\nexample : ((do modify (· + 3); throw \"boom\" : ExceptT String (StateM Nat) Unit).run).run 0 = (.error \"boom\", 3) := rfl",
            "visual": {
              "template": "memory-lab",
              "mode": "stack-order",
              "title": "UNFOLDED RETURN TYPES",
              "initialState": "0",
              "updatedState": "3",
              "successValue": "ok ()",
              "errorLabel": "error \"boom\"",
              "defaultError": true,
              "callout": "Proofs unfold `StateT.run` / `ExceptT.run` directly to pure functions!"
            },
            "stepBadge": "1. Interactive Lab",
            "funTip": "Use `abbrev` (not `def`) for your transformer stack alias (`abbrev AppM := StateT Nat (Except String)`) so `MonadState` and `MonadExcept` instances synthesize automatically!"
          },
          {
            "id": "p2",
            "caption": "Choosing the right stack order eliminates entire classes of invariant bugs (like corrupted state after failure) by construction!",
            "durationMs": 2500,
            "highlightCode": "-- Invariant: M1 NEVER exposes half-updated state on error!",
            "leanCheck": "example : (Except.error \"e\" : Except String (Nat × Nat)).isOk = false := rfl",
            "visual": {
              "template": "proof-board",
              "scopeLabel": "Semantic verification",
              "hypotheses": [
                {
                  "name": "M1",
                  "type": "StateT Nat (Except String)"
                }
              ],
              "tactic": {
                "name": "rfl",
                "note": "Unfolds directly to `Except.error \"boom\"`",
                "active": true
              },
              "goals": [
                {
                  "expr": "prog1.run 0 = Except.error \"boom\"",
                  "status": "solved"
                }
              ]
            },
            "stepBadge": "2. Unfolding Proof"
          },
          {
            "id": "p3",
            "stepBadge": "3. Play With It",
            "caption": "Verify on the scope curtain why `abbrev AppM` works with `MonadState` while `def AppM` hides the transformer instances!",
            "durationMs": 2800,
            "highlightCode": "abbrev AppM := StateT Nat (Except String)  -- instances visible!",
            "leanCheck": "abbrev AppMP3 := StateT Nat (Except String)\nexample : (do set 9; get : AppMP3 Nat).run 0 = .ok (9, 9) := rfl",
            "visual": {
              "template": "scope-curtain",
              "mode": "curtain",
              "title": "WHY STACK ALIASES USE abbrev",
              "scenes": [
                {
                  "id": "p1",
                  "triggerLabel": "abbrev AppM",
                  "focusedExpr": "StateT Nat (Except String)",
                  "contextItems": [
                    {
                      "name": "Instances",
                      "value": "Monad, MonadState, MonadExcept ✓",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Works immediately!",
                  "note": "Synthesizer unfolds abbrev automatically."
                },
                {
                  "id": "p2",
                  "triggerLabel": "def AppM",
                  "focusedExpr": "Opaque alias",
                  "contextItems": [
                    {
                      "name": "Instances",
                      "value": "Hidden unless deriving!",
                      "visible": false
                    }
                  ],
                  "goalOrResult": "Needs deriving!",
                  "note": "Use abbrev or explicit deriving for stack types!"
                }
              ],
              "initialScene": 0
            }
          }
        ],
        "analogy": {
          "world": "Transparent Transformer Definitions for `rfl` Verification",
          "setting": "Because `StateT` and `ExceptT` are transparent definitions (`σ → m (α × σ)` and `m (Except ε α)`), unfolding both stacks lets `rfl` verify transactional specs directly!",
          "icon": "notebook",
          "bridge": [
            {
              "realLife": "Transparent `StateT`",
              "inLean": "`σ → m (α × σ)`",
              "familiar": "Unfolds by `rfl`"
            },
            {
              "realLife": "Transparent `ExceptT`",
              "inLean": "`m (Except ε α)`",
              "familiar": "Zero opaque wrapper"
            },
            {
              "realLife": "Spec verification",
              "inLean": "Prove rollback vs preserve",
              "familiar": "Direct equational proofs"
            }
          ]
        }
      }
    }
  },
  {
    "id": "fpil-dense-universe-pattern",
    "conceptTag": "Universe Design Pattern",
    "summary": "You can't pattern-match on an arbitrary Lean `Type` directly — so the Universe Pattern creates a small data enum of **codes** (`nat`, `bool`, `pair`) plus a decoder `asType : Code → Type` so you CAN match on types!",
    "defaultPersona": "beginner",
    "anchor": {
      "book": "fpil",
      "pagePath": "Programming-with-Dependent-Types/The-Universe-Design-Pattern/",
      "sectionId": "universe-pattern",
      "quoteExact": "Defining a custom universe makes it possible to carve out a closed collection of types",
      "fallbackIndex": 2
    },
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Menu Codes That Decode Into Real Lean Types!",
        "takeaway": "You can't open up a generic `α : Type` to see if it's a `Nat` or `Bool`. Instead, build a menu of codes (`inductive Code | nat | bool | pair`) and a decoder `Code.asType` — click each code to watch it decode!",
        "steps": [
          {
            "id": "b1",
            "caption": "Click each menu code (`nat`, `bool`, `pair nat bool`) on the dial! Our tiny data enum decodes into REAL Lean types!",
            "durationMs": 3100,
            "highlightCode": "inductive Code | nat | bool | pair (a b : Code)\nabbrev Code.asType : Code → Type\n  | .nat => Nat | .bool => Bool | .pair a b => a.asType × b.asType",
            "leanCheck": "inductive CodeU | nat | bool | pair (a b : CodeU)\nabbrev CodeU.asType : CodeU → Type\n  | .nat => Nat | .bool => Bool | .pair a b => a.asType × b.asType\ndef defaultVal : (c : CodeU) → c.asType\n  | .nat => 0 | .bool => false | .pair a b => (defaultVal a, defaultVal b)\nexample : defaultVal (.pair .nat .bool) = (0, false) := rfl",
            "funTip": "Once types have data codes, you can write generic serializers, database schemas, and equality checkers just by pattern matching on `Code`!",
            "visual": {
              "template": "dependent-dial",
              "title": "UNIVERSE DECODER (`Code → Type`)",
              "signature": "Code.asType : Code → Type",
              "inputParam": "Menu Code",
              "promptHint": "Click any code to decode it into a real Lean type!",
              "cases": [
                {
                  "id": "u-nat",
                  "inputValue": "Code.nat",
                  "inputBadge": "data code",
                  "resultingType": "Nat",
                  "sampleOutput": "defaultVal .nat ⟹ 0",
                  "note": "Pattern matching sees `.nat` and knows the return type MUST be `Nat`!",
                  "role": "type",
                  "selected": true
                },
                {
                  "id": "u-bool",
                  "inputValue": "Code.bool",
                  "inputBadge": "data code",
                  "resultingType": "Bool",
                  "sampleOutput": "defaultVal .bool ⟹ false",
                  "note": "Pattern matching sees `.bool` and narrows the return type to `Bool`!",
                  "role": "value"
                },
                {
                  "id": "u-pair",
                  "inputValue": "Code.pair .nat .bool",
                  "inputBadge": "recursive!",
                  "resultingType": "Nat × Bool",
                  "sampleOutput": "defaultVal (.pair .nat .bool) ⟹ (0, false)",
                  "note": "Even recursive compound codes decode into nested Lean tuple types!",
                  "role": "proof"
                }
              ]
            },
            "stepBadge": "1. Everyday Picture"
          },
          {
            "id": "b2",
            "caption": "Compare open Type Classes (anyone can add a new type later) vs closed Universes (you can inspect EVERY allowed type with `match`)!",
            "durationMs": 2800,
            "highlightCode": "def describe : (c : Code) → c.asType → String\n  | .nat, n => toString n | .bool, b => toString b | ...",
            "leanCheck": "inductive CodeU2 | nat | bool\nabbrev CodeU2.asType : CodeU2 → Type | .nat => Nat | .bool => Bool\ndef isZero : (c : CodeU2) → c.asType → Bool | .nat, n => n == 0 | .bool, b => !b\nexample : isZero .nat 0 = true := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "up-tc",
                  "label": "Type Classes",
                  "typeBadge": "Open World",
                  "value": "Anyone can add new types later",
                  "role": "type"
                },
                {
                  "id": "up-uv",
                  "label": "Universe Pattern",
                  "typeBadge": "Closed World",
                  "value": "Inspect & pattern-match every type!",
                  "role": "value",
                  "highlight": true
                }
              ],
              "callout": "Need extensibility? Use Type Classes. Need reflection/schemas/closed tables? Use a Universe!"
            },
            "stepBadge": "2. Open vs Closed"
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Drop a menu code into the vending machine — watch `Code.asType` morph the output slot into `Nat`, `Bool`, or `Nat × Bool`!",
            "durationMs": 2800,
            "highlightCode": "example : defaultVal .bool = false := rfl",
            "leanCheck": "inductive CodeB3 | nat | bool\nabbrev CodeB3.asType : CodeB3 → Type | .nat => Nat | .bool => Bool\ndef zeroB3 : (c : CodeB3) → c.asType | .nat => 0 | .bool => false\nexample : zeroB3 .bool = false ∧ zeroB3 .nat = 0 := ⟨rfl, rfl⟩",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "MENU CODE TYPE DECODER",
              "machineLabel": "c ↦ (val : c.asType)",
              "slots": [
                {
                  "id": "v1",
                  "coinLabel": "Code.nat",
                  "outputLabel": "0",
                  "outputType": "Nat",
                  "chuteShape": "box",
                  "note": "Decodes .nat → Nat and returns 0!"
                },
                {
                  "id": "v2",
                  "coinLabel": "Code.bool",
                  "outputLabel": "false",
                  "outputType": "Bool",
                  "chuteShape": "capsule",
                  "note": "Decodes .bool → Bool and returns false!"
                }
              ],
              "activeSlot": 0
            }
          }
        ],
        "analogy": {
          "world": "Menu Codes That Decode Into Real Lean Types",
          "setting": "You can't open up a mystery `Type` directly — so build a menu of codes (`Code.nat`, `.bool`, `.pair`) and a decoder `Code.asType` that turns every menu number into a REAL Lean type!",
          "icon": "vending",
          "bridge": [
            {
              "realLife": "Restaurant menu code",
              "inLean": "`inductive Code | nat | bool | pair`"
            },
            {
              "realLife": "Kitchen decoder",
              "inLean": "`Code.asType : Code → Type`"
            },
            {
              "realLife": "Match on types!",
              "inLean": "`def defaultVal : (c : Code) → c.asType`"
            }
          ]
        }
      },
      "oop": {
        "kind": "scene",
        "title": "Type-Safe Runtime Schema Reflection (Zero Unsafe Casts!)",
        "takeaway": "In TypeScript/Java, reflecting on a database column schema (`ColType.INT | ColType.BOOL`) returns `Object`/`any` and requires casts. Lean's Universe Pattern decodes a schema enum directly into the EXACT static type!",
        "steps": [
          {
            "id": "o1",
            "caption": "Think of `Code` as a JSON/SQL Schema AST, and `Code.asType` as the compile-time decoder mapping each schema node to its exact value type!",
            "durationMs": 2900,
            "highlightCode": "inductive ColType | int | str | bool\nabbrev ColType.asType : ColType → Type | .int => Int | .str => String | .bool => Bool",
            "leanCheck": "inductive ColType | int | str | bool\nabbrev ColType.asType : ColType → Type | .int => Int | .str => String | .bool => Bool\ndef zeroCol : (c : ColType) → c.asType | .int => 0 | .str => \"\" | .bool => false\nexample : zeroCol .str = \"\" := rfl",
            "visual": {
              "template": "mental-bridge",
              "fromLang": "Java / TS Schema Reflection",
              "toLang": "Lean Universe Pattern",
              "fromCode": "enum ColType { INT, STR }\nfunction defaultVal(c: ColType): any { ... }",
              "toCode": "def defaultVal : (c : ColType) → c.asType\n  | .int => 0 | .str => \"\"  -- 100% typed!",
              "mappings": [
                {
                  "fromTerm": "enum ColType",
                  "toTerm": "inductive Code : Type",
                  "note": "Closed runtime description of allowed types",
                  "active": true
                },
                {
                  "fromTerm": "unsafe `any` / `Object`",
                  "toTerm": "c.asType (dependent return)",
                  "note": "Compiler refines return type in each branch!"
                }
              ]
            },
            "stepBadge": "1. OOP Contrast",
            "funTip": "This exact Universe Pattern is how FPIL Ch. 7 builds a 100% compile-time type-checked SQL query engine in pure Lean!"
          },
          {
            "id": "o2",
            "caption": "Click each schema code on the dial to watch `c.asType` produce the exact strongly-typed Lean value!",
            "durationMs": 2600,
            "highlightCode": "example : zeroCol .int = 0 := rfl",
            "leanCheck": "inductive ColTypeO2 | int | str\nabbrev ColTypeO2.asType : ColTypeO2 → Type | .int => Int | .str => String\ndef zeroColO2 : (c : ColTypeO2) → c.asType | .int => 0 | .str => \"\"\nexample : zeroColO2 .int = 0 := rfl",
            "visual": {
              "template": "dependent-dial",
              "title": "SCHEMA-DRIVEN TYPING",
              "signature": "zeroCol : (c : ColType) → c.asType",
              "inputParam": "Column Schema",
              "cases": [
                {
                  "id": "ou-i",
                  "inputValue": "ColType.int",
                  "resultingType": "Int",
                  "sampleOutput": "0 : Int",
                  "note": "No boxing, no casting!",
                  "role": "type",
                  "selected": true
                },
                {
                  "id": "ou-s",
                  "inputValue": "ColType.str",
                  "resultingType": "String",
                  "sampleOutput": "\"\" : String",
                  "note": "Exhaustive match guarantees every column type is handled.",
                  "role": "value"
                }
              ]
            },
            "stepBadge": "2. Schema Dial"
          },
          {
            "id": "o3",
            "stepBadge": "3. In Lean 4",
            "caption": "Serialize any column value cleanly to `String` without a single runtime `instanceof` check or unsafe cast!",
            "durationMs": 2800,
            "highlightCode": "def showCol : (c : ColType) → c.asType → String\n  | .int, n => toString n | .str, s => s | .bool, b => toString b",
            "leanCheck": "inductive ColO3 | int | str | bool\nabbrev ColO3.asType : ColO3 → Type | .int => Int | .str => String | .bool => Bool\ndef showColO3 : (c : ColO3) → c.asType → String | .int, n => toString n | .str, s => s | .bool, b => toString b\nexample : showColO3 .str \"ok\" = \"ok\" ∧ showColO3 .bool true = \"true\" := ⟨rfl, rfl⟩",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "CAST-FREE SCHEMA SERIALIZER",
              "machineLabel": "showCol c (v : c.asType)",
              "slots": [
                {
                  "id": "o3a",
                  "coinLabel": "(.str, \"ok\")",
                  "outputLabel": "\"ok\"",
                  "outputType": "String",
                  "chuteShape": "ticket",
                  "note": "Zero cast needed — Lean knows v : String!"
                },
                {
                  "id": "o3b",
                  "coinLabel": "(.bool, true)",
                  "outputLabel": "\"true\"",
                  "outputType": "String",
                  "chuteShape": "capsule",
                  "note": "Exhaustively verified for all schema types!"
                }
              ],
              "activeSlot": 0
            }
          }
        ],
        "analogy": {
          "world": "Type-Safe Schema Reflection Without `Object` / `any` Casts",
          "setting": "Represent a database or JSON schema as a closed enum (`ColType`), decode it via `asType`, and eliminate unsafe reflection casts completely!",
          "icon": "vending",
          "bridge": [
            {
              "realLife": "Column schema enum",
              "inLean": "`inductive ColType`",
              "familiar": "JSON/SQL schema AST"
            },
            {
              "realLife": "Zero unsafe casts",
              "inLean": "`(c : ColType) → c.asType`",
              "familiar": "Replaces `any` / `Object`!"
            },
            {
              "realLife": "Exhaustive reflection",
              "inLean": "Pattern match on `c`",
              "familiar": "Compiler checks every type!"
            }
          ]
        }
      },
      "fp": {
        "kind": "scene",
        "title": "Universes à la Tarski: Datatype-Generic Programming in Pure Lean",
        "takeaway": "Because parametricity prevents inspecting arbitrary `α : Type`, a Tarski universe `(U : Type, El : U → Type)` gives you intensional type analysis — powering generic serialization, finite function equality, and typed SQL schemas!",
        "steps": [
          {
            "id": "f1",
            "caption": "Even equality of FUNCTIONS (`(f g : a.asType → b.asType)`) becomes decidable when `a` lives in a closed universe of FINITE types!",
            "durationMs": 3000,
            "highlightCode": "inductive Finite | unit | bool | pair (a b : Finite)\nabbrev Finite.asType : Finite → Type\n  | .unit => Unit | .bool => Bool | .pair a b => a.asType × b.asType",
            "leanCheck": "inductive FiniteFp | unit | bool | pair (a b : FiniteFp)\nabbrev FiniteFp.asType : FiniteFp → Type | .unit => Unit | .bool => Bool | .pair a b => a.asType × b.asType\ndef card : FiniteFp → Nat | .unit => 1 | .bool => 2 | .pair a b => card a * card b\nexample : card (.pair .bool .bool) = 4 := rfl",
            "visual": {
              "template": "dependent-dial",
              "title": "TARSKI UNIVERSE OF FINITE TYPES",
              "signature": "(U : Finite, El : Finite → Type)",
              "inputParam": "Code u : Finite",
              "cases": [
                {
                  "id": "fu-u",
                  "inputValue": ".unit",
                  "resultingType": "Unit (1 element)",
                  "sampleOutput": "()",
                  "note": "Closed enumeration: only `()` exists!",
                  "role": "type",
                  "selected": true
                },
                {
                  "id": "fu-b",
                  "inputValue": ".bool",
                  "resultingType": "Bool (2 elements)",
                  "sampleOutput": "true, false",
                  "note": "Can enumerate ALL inputs to compare functions extensionality!",
                  "role": "value"
                },
                {
                  "id": "fu-p",
                  "inputValue": ".pair .bool .bool",
                  "resultingType": "Bool × Bool (4 elements)",
                  "sampleOutput": "(false,false) .. (true,true)",
                  "note": "Impossible with open type classes — trivial with a Tarski universe!",
                  "role": "proof"
                }
              ]
            },
            "stepBadge": "1. Finite Universe",
            "funTip": "Always make `asType` an `abbrev` (or `@[reducible]`) so type-class synthesis sees through `c.asType` into `Nat`, `Bool`, and `Prod` automatically!"
          },
          {
            "id": "f2",
            "caption": "Notice why `Code.asType` doesn't need `Type 1` — `Code : Type` lives in `Type 0` while `Code.asType : Code → Type` decodes codes into `Type 0`!",
            "durationMs": 2600,
            "highlightCode": "#check (Finite.asType : Finite → Type)",
            "leanCheck": "inductive MiniU | nat | bool\nabbrev MiniU.el : MiniU → Type | .nat => Nat | .bool => Bool\n#check (MiniU.el : MiniU → Type)",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "tu-1",
                  "label": "U : Type 0",
                  "typeBadge": "Small codes",
                  "value": "Inductive AST of types",
                  "role": "type"
                },
                {
                  "id": "tu-2",
                  "label": "El : U → Type 0",
                  "typeBadge": "Decoding fn",
                  "value": "Refines types on `match`!",
                  "role": "value",
                  "highlight": true
                }
              ],
              "arrows": [
                {
                  "from": "tu-1",
                  "to": "tu-2",
                  "label": "decodes"
                }
              ]
            },
            "stepBadge": "2. Universe Level"
          },
          {
            "id": "f3",
            "stepBadge": "3. Play With It",
            "caption": "Check the universe tower: `Finite : Type 0` stays small even though `Finite.asType` maps into `Type 0`!",
            "durationMs": 2800,
            "highlightCode": "#check (Finite : Type 0)\n#check (Finite.asType : Finite → Type 0)",
            "leanCheck": "inductive FinF3 | unit | bool\nabbrev FinF3.el : FinF3 → Type | .unit => Unit | .bool => Bool\ndef enumF3 : (c : FinF3) → List c.el | .unit => [()] | .bool => [false, true]\nexample : (enumF3 .bool).length = 2 := rfl",
            "visual": {
              "template": "universe-tower",
              "levels": [
                {
                  "name": "Type 0 (Values)",
                  "subtitle": "Codes & Decoded Types",
                  "items": [
                    "Finite : Type 0",
                    "Unit, Bool : Type 0"
                  ],
                  "active": true,
                  "highlightItem": "Finite : Type 0",
                  "role": "type"
                },
                {
                  "name": "Type 1",
                  "subtitle": "Holds Type 0",
                  "items": [
                    "Finite → Type 0"
                  ],
                  "role": "value"
                }
              ],
              "elevator": {
                "term": "Finite : Type 0",
                "levelIndex": 0,
                "relationNote": "Codes stay small in Type 0 — zero paradox!"
              }
            }
          }
        ],
        "analogy": {
          "world": "Tarski Universe `(U : Type, El : U → Type)` for Generic Programming",
          "setting": "Parametricity forbids inspecting arbitrary `Type`; carving out a closed Tarski universe `(Finite, asType)` enables datatype-generic serialization and decidable function equality!",
          "icon": "vending",
          "bridge": [
            {
              "realLife": "Code datatype `U`",
              "inLean": "`inductive Finite : Type`",
              "familiar": "Haskell `GHC.Generics` rep"
            },
            {
              "realLife": "Interpreter `El`",
              "inLean": "`Finite.asType : Finite → Type`",
              "familiar": "Tarski decoding fn"
            },
            {
              "realLife": "Closed reflection",
              "inLean": "Cardinality & `BEq (A → B)`",
              "familiar": "Impossible for open `Type`!"
            }
          ]
        }
      },
      "prover": {
        "kind": "scene",
        "title": "Tarski Universes (`U : Type`, `El : U → Type`) & Induction-Recursion",
        "takeaway": "Since Lean has no Type-case eliminator on `Type u`, encoding a closed family via a Tarski universe `(U, El)` restores induction over type structure without breaking parametricity or universe consistency!",
        "steps": [
          {
            "id": "p1",
            "caption": "Pattern matching on `c : U` refines `El c` definitionally in each branch — enabling structural induction over an entire closed class of types!",
            "durationMs": 2900,
            "highlightCode": "def eqCode : (c : Code) → c.asType → c.asType → Bool\n  | .nat, a, b => a == b\n  | .bool, a, b => a == b",
            "leanCheck": "inductive CodeP | nat | bool\nabbrev CodeP.asType : CodeP → Type | .nat => Nat | .bool => Bool\ndef eqCode : (c : CodeP) → c.asType → c.asType → Bool | .nat, a, b => a == b | .bool, a, b => a == b\nexample : eqCode .nat 3 3 = true := rfl",
            "visual": {
              "template": "dependent-dial",
              "title": "TARSKI INTERPRETATION `El`",
              "signature": "∀ (c : U), El c → El c → Bool",
              "inputParam": "Code c : U",
              "cases": [
                {
                  "id": "pu-n",
                  "inputValue": "c = .nat",
                  "resultingType": "El .nat ≡ Nat",
                  "sampleOutput": "a == b on Nat",
                  "note": "Branch refines `El c` definitionally to `Nat`.",
                  "role": "proof",
                  "selected": true
                },
                {
                  "id": "pu-b",
                  "inputValue": "c = .bool",
                  "resultingType": "El .bool ≡ Bool",
                  "sampleOutput": "a == b on Bool",
                  "note": "Branch refines `El c` definitionally to `Bool`.",
                  "role": "value"
                }
              ]
            },
            "stepBadge": "1. Tarski Interpretation",
            "funTip": "Mark `Code.asType` as `abbrev` so `El .nat` reduces definitionally to `Nat` during `cases c` proofs!"
          },
          {
            "id": "p2",
            "caption": "For proofs, `U` lets you quantify over “all representable schemas” and prove metatheorems by ordinary `induction c`!",
            "durationMs": 2500,
            "highlightCode": "theorem eqCode_refl (c : Code) (x : c.asType) : eqCode c x x = true := by cases c <;> simp [eqCode]",
            "leanCheck": "inductive CodeP2 | nat | bool\nabbrev CodeP2.asType : CodeP2 → Type | .nat => Nat | .bool => Bool\ndef eqCode2 : (c : CodeP2) → c.asType → c.asType → Bool | .nat, a, b => a == b | .bool, a, b => a == b\ntheorem eqCode2_refl (c : CodeP2) (x : c.asType) : eqCode2 c x x = true := by cases c <;> simp [eqCode2]",
            "visual": {
              "template": "proof-board",
              "scopeLabel": "Induction over Tarski universe",
              "hypotheses": [
                {
                  "name": "c",
                  "type": "Code"
                }
              ],
              "tactic": {
                "name": "cases c <;> simp [eqCode]",
                "note": "Proves reflexivity for EVERY type in the universe!",
                "active": true
              },
              "goals": [
                {
                  "expr": "eqCode c x x = true",
                  "status": "solved"
                }
              ]
            },
            "stepBadge": "2. Induction Over Codes"
          },
          {
            "id": "p3",
            "stepBadge": "3. Play With It",
            "caption": "Check `eqCode` on the balance scale — `cases c` refines `El c` definitionally in each arm!",
            "durationMs": 2800,
            "highlightCode": "theorem eqCode_symm (c : Code) (x y : c.asType) : eqCode c x y = eqCode c y x",
            "leanCheck": "inductive CodeP3 | nat | bool\nabbrev CodeP3.asType : CodeP3 → Type | .nat => Nat | .bool => Bool\ndef eqCodeP3 : (c : CodeP3) → c.asType → c.asType → Bool | .nat, a, b => a == b | .bool, a, b => a == b\ntheorem eqCodeP3_symm (c : CodeP3) (x y : c.asType) : eqCodeP3 c x y = eqCodeP3 c y x := by cases c <;> simp [eqCodeP3, BEq.beq, eq_comm]",
            "visual": {
              "template": "balance-scale",
              "title": "GENERIC SYMMETRY OVER ALL U",
              "leftPan": {
                "label": "LHS",
                "expr": "eqCode c x y"
              },
              "rightPan": {
                "label": "RHS",
                "expr": "eqCode c y x"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "p3s",
                  "buttonLabel": "cases c",
                  "leftExpr": "x == y",
                  "rightExpr": "y == x",
                  "tilt": "balanced",
                  "rule": "Structural induction",
                  "note": "One proof covers every type decoded by `U`!"
                }
              ],
              "stamp": "∀ c : U ✓"
            }
          }
        ],
        "analogy": {
          "world": "Tarski Universes & Structural Induction Over Type Families",
          "setting": "Without a `Type`-case eliminator, encoding closed families as `(U, El)` lets you prove metatheorems over all representable types by plain `induction c`!",
          "icon": "vending",
          "bridge": [
            {
              "realLife": "No `Type`-case in CIC",
              "inLean": "Preserves parametricity",
              "familiar": "Consistency guard"
            },
            {
              "realLife": "Tarski pair `(U, El)`",
              "inLean": "`(Code, Code.asType)`",
              "familiar": "Martin-Löf Tarski universe"
            },
            {
              "realLife": "Metatheorem proof",
              "inLean": "`induction c` over codes",
              "familiar": "Proves for ALL types in `U`!"
            }
          ]
        }
      }
    }
  },
  {
    "id": "fpil-dense-def-vs-prop-eq",
    "conceptTag": "Definitional vs Propositional =",
    "summary": "Why does `0 + k = k` work automatically (`rfl`) with `plusL`, yet GET STUCK with `plusR 0 k`? Because Lean's automatic equality ONLY unfolds definitions — when a variable `k` blocks pattern matching, you need a **propositional proof** (`induction k`)!",
    "defaultPersona": "beginner",
    "anchor": {
      "book": "fpil",
      "pagePath": "Programming-with-Dependent-Types/Pitfalls-of-Programming-with-Dependent-Types/",
      "sectionId": "propositional-equality",
      "quoteExact": "Propositional equality is the mathematical statement that two expressions are equal.",
      "fallbackIndex": 0
    },
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Automatic Calculator (`rfl`) vs Stuck Variable (`plusR 0 k`!)",
        "takeaway": "Definitional equality is what Lean's built-in calculator simplifies automatically (`plusL 0 k → k`). When `plusR 0 k` waits to look inside the unknown mystery box `k`, the calculator gets STUCK — so you write a short proof (`▶` transport) to unstick it!",
        "steps": [
          {
            "id": "b1",
            "caption": "Click each step below to see WHY `plusL 0 k` reduces instantly while `plusR 0 k` hits a brick wall!",
            "durationMs": 3200,
            "highlightCode": "def plusL : Nat → Nat → Nat | 0, k => k | n+1, k => plusL n k + 1\ndef plusR : Nat → Nat → Nat | n, 0 => n | n, k+1 => plusR n k + 1\nexample (k : Nat) : plusL 0 k = k := rfl   -- Instant!\n-- example (k : Nat) : plusR 0 k = k := rfl -- STUCK on unknown `k`!",
            "leanCheck": "def plusLD : Nat → Nat → Nat | 0, k => k | n+1, k => plusLD n k + 1\ndef plusRD : Nat → Nat → Nat | n, 0 => n | n, k+1 => plusRD n k + 1\nexample (k : Nat) : plusLD 0 k = k := rfl\ntheorem plusRD_zero (k : Nat) : plusRD 0 k = k := by induction k with | zero => rfl | succ k ih => simp [plusRD, ih]",
            "funTip": "Rule of thumb: Lean ONLY reduces a function when the argument it pattern-matches on is a concrete constructor (`0` or `n + 1`), NEVER a mystery variable `k`!",
            "visual": {
              "template": "rewrite-lens",
              "title": "WHY `plusR 0 k` GETS STUCK!",
              "goalBadge": "Definitional vs Propositional",
              "promptHint": "Click to compare `plusL 0 k` vs `plusR 0 k`!",
              "steps": [
                {
                  "id": "eq1",
                  "actionLabel": "plusL 0 k",
                  "ruleNote": "`plusL` matches its 1st arg (`0` — concrete!). Immediately simplifies to `k` by `rfl`!",
                  "beforeExpr": "plusL ",
                  "focusExpr": "0",
                  "afterExpr": " k  ⟹  k ✓ (Definitional!)",
                  "status": "proved",
                  "selected": true
                },
                {
                  "id": "eq2",
                  "actionLabel": "plusR 0 k",
                  "ruleNote": "`plusR` matches its 2nd arg (`k` — unknown variable!). Calculator is STUCK — `rfl` fails!",
                  "beforeExpr": "plusR 0 ",
                  "focusExpr": "k (mystery!)",
                  "afterExpr": "  ✕ cannot unfold!",
                  "status": "stuck"
                },
                {
                  "id": "eq3",
                  "actionLabel": "Unstick w/ proof",
                  "ruleNote": "Propositional equality (`induction k`) proves `plusR 0 k = k` for ALL `k`, and `▶` rewrites the type!",
                  "beforeExpr": "theorem plusR_zero : ",
                  "focusExpr": "plusR 0 k = k",
                  "afterExpr": " ✓ (Propositional!)",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "1. Everyday Picture"
          },
          {
            "id": "b2",
            "caption": "Once proved propositionally (`h : k = plusR 0 k`), the `▶` (rewrite triangle) safely converts `Vect α k` into `Vect α (plusR 0 k)`!",
            "durationMs": 2800,
            "highlightCode": "-- `h ▶ ys` transports `ys : Vect α k` across `h : k = plusR 0 k`!",
            "leanCheck": "example (k : Nat) (h : k = 0 + k) : 0 + k = k := h.symm",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "dp-d",
                  "label": "Definitional (`rfl`)",
                  "typeBadge": "Automatic",
                  "value": "Lean unfolds concrete patterns itself",
                  "role": "value"
                },
                {
                  "id": "dp-p",
                  "label": "Propositional (`=`)",
                  "typeBadge": "Proof needed",
                  "value": "You prove it (`induction`, `rw`), then use `▶`!",
                  "role": "prop",
                  "highlight": true
                }
              ],
              "callout": "Every definitional equality is automatically propositional — NOT vice versa!"
            },
            "stepBadge": "2. Two Equalities"
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Test `plusL 0 k = k` vs `plusR 0 k = k` on the balance scale! Watch why `rfl` works immediately on one and needs `induction k` on the other!",
            "durationMs": 2800,
            "highlightCode": "example (k : Nat) : k + 0 = k := rfl\nexample (k : Nat) : 0 + k = k := Nat.zero_add k",
            "leanCheck": "example (k : Nat) : k + 0 = k := rfl\nexample (k : Nat) : 0 + k = k := Nat.zero_add k",
            "visual": {
              "template": "balance-scale",
              "title": "WHY k + 0 IS rfl BUT 0 + k NEEDS A PROOF",
              "leftPan": {
                "label": "k + 0",
                "expr": "Recurses on 2nd arg (0!)"
              },
              "rightPan": {
                "label": "0 + k",
                "expr": "Stuck on variable k!"
              },
              "initialTilt": "left",
              "steps": [
                {
                  "id": "b3a",
                  "buttonLabel": "Try rfl on k + 0",
                  "leftExpr": "k = k",
                  "rightExpr": "0 + k = k (stuck)",
                  "tilt": "left",
                  "rule": "Nat.add matches 2nd arg",
                  "note": "k + 0 reduces to k immediately by rfl!"
                },
                {
                  "id": "b3b",
                  "buttonLabel": "Prove 0 + k = k",
                  "leftExpr": "k = k",
                  "rightExpr": "k = k ✓",
                  "tilt": "balanced",
                  "rule": "Nat.zero_add k",
                  "note": "Induction proves 0 + k = k for every k!"
                }
              ],
              "stamp": "Both Equal ✓"
            }
          }
        ],
        "analogy": {
          "world": "Automatic Calculator (`rfl`) vs Stuck Mystery Box (`k`)",
          "setting": "Lean's built-in `rfl` calculator crushes `0 + k` automatically ONLY if `plus` inspects its first argument! When `plusR 0 k` gets stuck on mystery box `k`, a mathematical proof (`induction k`) unsticks it!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "Built-in calculator",
              "inLean": "Definitional equality (`rfl`)"
            },
            {
              "realLife": "Stuck on mystery box `k`",
              "inLean": "`plusR 0 k` needs `k`'s shape"
            },
            {
              "realLife": "Mathematical proof!",
              "inLean": "Propositional `Eq` + `▸` rewrite!"
            }
          ]
        }
      },
      "oop": {
        "kind": "scene",
        "title": "Compile-Time Constant Folding vs Runtime/Proven Equivalence",
        "takeaway": "Definitional equality is what the compiler's constant folder sees automatically (`0 + k` → `k`). Propositional equality is a mathematical theorem you prove when the compiler can't fold an unknown variable `k`!",
        "steps": [
          {
            "id": "o1",
            "caption": "Because `plusR` branches on its SECOND parameter `k`, calling `plusR(0, k)` can't be constant-folded when `k` is an unknown variable!",
            "durationMs": 2900,
            "highlightCode": "theorem plusR_zero (k : Nat) : plusR 0 k = k := by\n  induction k with | zero => rfl | succ k ih => simp [plusR, ih]",
            "leanCheck": "def plusROop : Nat → Nat → Nat | n, 0 => n | n, k+1 => plusROop n k + 1\ntheorem plusROop_zero (k : Nat) : plusROop 0 k = k := by induction k with | zero => rfl | succ k ih => simp [plusROop, ih]",
            "visual": {
              "template": "rewrite-lens",
              "title": "COMPILER FOLDING VS FORMAL PROOF",
              "steps": [
                {
                  "id": "oe1",
                  "actionLabel": "plusL(0, k)",
                  "ruleNote": "1st arg is constant `0` → folds directly to `k`!",
                  "beforeExpr": "",
                  "focusExpr": "plusL 0 k ≡ k",
                  "afterExpr": " ✓",
                  "status": "proved",
                  "selected": true
                },
                {
                  "id": "oe2",
                  "actionLabel": "plusR(0, k)",
                  "ruleNote": "2nd arg `k` is symbolic → compiler refuses to fold!",
                  "beforeExpr": "plusR 0 ",
                  "focusExpr": "k (blocked)",
                  "afterExpr": "",
                  "status": "stuck"
                },
                {
                  "id": "oe3",
                  "actionLabel": "Prove `plusR 0 k = k`",
                  "ruleNote": "Propositional theorem unlocks `Vect` length cast!",
                  "beforeExpr": "",
                  "focusExpr": "plusR 0 k = k",
                  "afterExpr": " ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "1. Constant Folder vs Proof",
            "funTip": "In production Lean code, prefer unindexed `Array α` + runtime/propositional bounds over length-indexed `Vect α (n + 0)` so you never fight `▸` casts!"
          },
          {
            "id": "o2",
            "caption": "This is why idiomatic Lean prefers `Array` + explicit bounds proofs over length-indexed `Vect` when performance & clean APIs matter!",
            "durationMs": 2600,
            "highlightCode": "-- Subtype / Array + bounds proof avoids fighting definitional equality!",
            "leanCheck": "example (k : Nat) : 0 + k = k := Nat.zero_add k",
            "visual": {
              "template": "mental-bridge",
              "fromLang": "Length-Indexed `Vect α (plusR n k)`",
              "toLang": "Idiomatic `Array α` + Proof",
              "fromCode": "// Couples callers to HOW addition recurses!\n// Needs `▶` transports everywhere",
              "toCode": "xs : Array α\nh  : xs.size = n + k\n-- Rewrites freely with `omega` / `simp`!",
              "mappings": [
                {
                  "fromTerm": "Definitional coupling",
                  "toTerm": "Propositional invariant",
                  "note": "Decouples API from function implementation details",
                  "active": true
                }
              ]
            },
            "stepBadge": "2. OOP Contrast"
          },
          {
            "id": "o3",
            "stepBadge": "3. Play With It",
            "caption": "Check the bouncer gate for which equalities `rfl` accepts automatically vs which need a propositional proof!",
            "durationMs": 2800,
            "highlightCode": "example : 2 + 3 = 5 := rfl\nexample (n : Nat) : 0 + n = n := Nat.zero_add n",
            "leanCheck": "example : 2 + 3 = 5 := rfl\nexample (n : Nat) : 0 + n = n := Nat.zero_add n",
            "visual": {
              "template": "bouncer-gate",
              "title": "WHAT rfl ACCEPTS AUTOMATICALLY",
              "gateRule": "Accepts ONLY terms reducing identically without induction",
              "visitors": [
                {
                  "id": "ov1",
                  "name": "k + 0 = k",
                  "badge": "Unfolds to k",
                  "pass": true,
                  "verdict": "RFL OK",
                  "reason": "Matches 2nd arg `0` immediately!"
                },
                {
                  "id": "ov2",
                  "name": "0 + k = k",
                  "badge": "Stuck on var k",
                  "pass": false,
                  "verdict": "NEEDS PROOF",
                  "reason": "Use `Nat.zero_add k` or `omega`!"
                }
              ],
              "activeVisitor": 0
            }
          }
        ],
        "analogy": {
          "world": "Compile-Time Constant Folding vs Proven Symbolic Equivalence",
          "setting": "`rfl` is like a compiler's constant folder (free & automatic, but stuck on unknown runtime variables); propositional `Eq` proves symbolic identities (`0 + k == k`)!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "Constant folding",
              "inLean": "Definitional `rfl`",
              "familiar": "Automatic at compile time"
            },
            {
              "realLife": "Symbolic identity",
              "inLean": "Propositional `Eq` (`induction`)",
              "familiar": "Proven for all `k`"
            },
            {
              "realLife": "Practical tip!",
              "inLean": "`Array` + `Prop` beats `Vect`",
              "familiar": "Avoid type-index casts!"
            }
          ]
        }
      },
      "fp": {
        "kind": "scene",
        "title": "Intensional Type Theory: Judgmental (`≡`) vs Propositional (`=`) Equality",
        "takeaway": "In intensional type theory, conversion checking (`≡`) must be decidable, so it only reduces stuck-free terms (`plusL 0 k ≡ k`). Proving `plusR 0 k = k` requires induction and explicit `Eq.rec` (`▶`) transport!",
        "steps": [
          {
            "id": "f1",
            "caption": "Neutral terms like `plusR 0 k` (blocked on free variable `k`) don't reduce in the kernel — that's the classic dependent-type “green slime” pitfall!",
            "durationMs": 2900,
            "highlightCode": "-- `plusL 0 k` reduces; `plusR 0 k` is a stuck neutral term!",
            "leanCheck": "def plusLFp : Nat → Nat → Nat | 0, k => k | n+1, k => plusLFp n k + 1\ndef plusRFp : Nat → Nat → Nat | n, 0 => n | n, k+1 => plusRFp n k + 1\nexample (k : Nat) : plusLFp 0 k = k := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "REDUCIBLE VS STUCK NEUTRAL TERM",
              "steps": [
                {
                  "id": "fe1",
                  "actionLabel": "plusL 0 k",
                  "ruleNote": "Head constructor `0` triggers ι-reduction → `k`!",
                  "beforeExpr": "plusL ",
                  "focusExpr": "0",
                  "afterExpr": " k ⇝ k ✓",
                  "status": "proved",
                  "selected": true
                },
                {
                  "id": "fe2",
                  "actionLabel": "plusR 0 k",
                  "ruleNote": "Blocked on neutral variable `k` — no ι-redex fires!",
                  "beforeExpr": "plusR 0 ",
                  "focusExpr": "k",
                  "afterExpr": " (neutral stuck term)",
                  "status": "stuck"
                },
                {
                  "id": "fe3",
                  "actionLabel": "Transport `h ▶ v`",
                  "ruleNote": "Propositional `h : k = plusR 0 k` transports via `Eq.rec`!",
                  "beforeExpr": "",
                  "focusExpr": "h ▶ ys : Vect α (plusR 0 k)",
                  "afterExpr": " ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "1. Stuck Neutral Terms",
            "funTip": "Because Lean's `Nat.add` recurses on its SECOND argument, `n + 0 = n` and `n + (m + 1) = (n + m) + 1` are BOTH definitional (`rfl`)!"
          },
          {
            "id": "f2",
            "caption": "Notice `Nat.add` in Lean recurses on its SECOND argument (`plusR`) so `n + 0 = n` is `rfl`, while `0 + n = n` requires `Nat.zero_add`!",
            "durationMs": 2600,
            "highlightCode": "example (n : Nat) : n + 0 = n := rfl\nexample (n : Nat) : 0 + n = n := Nat.zero_add n",
            "leanCheck": "example (n : Nat) : n + 0 = n := rfl\nexample (n : Nat) : 0 + n = n := Nat.zero_add n",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "fe-r",
                  "label": "n + 0 = n",
                  "typeBadge": "Definitional (`rfl`)",
                  "value": "Nat.add recurses on 2nd arg!",
                  "role": "value",
                  "highlight": true
                },
                {
                  "id": "fe-l",
                  "label": "0 + n = n",
                  "typeBadge": "Propositional",
                  "value": "Requires `Nat.zero_add n`!",
                  "role": "prop"
                }
              ]
            },
            "stepBadge": "2. Recursion Direction"
          },
          {
            "id": "f3",
            "stepBadge": "3. Play With It",
            "caption": "Compare `n + 0 = n` (`rfl`) vs `0 + n = n` (`Nat.zero_add`) on the balance scale!",
            "durationMs": 2800,
            "highlightCode": "example (n m : Nat) : n + (m + 1) = (n + m) + 1 := rfl",
            "leanCheck": "example (n m : Nat) : n + (m + 1) = (n + m) + 1 := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "DEFINITIONAL VS PROPOSITIONAL",
              "leftPan": {
                "label": "2nd Arg Matched",
                "expr": "n + (m + 1)"
              },
              "rightPan": {
                "label": "Reduced",
                "expr": "(n + m) + 1"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "f3s",
                  "buttonLabel": "Check rfl",
                  "leftExpr": "(n + m).succ",
                  "rightExpr": "(n + m).succ",
                  "tilt": "balanced",
                  "rule": "ι-reduction",
                  "note": "Because Nat.add matches its 2nd arg!"
                }
              ],
              "stamp": "rfl ✓"
            }
          }
        ],
        "analogy": {
          "world": "Intensional Type Theory: Judgmental (`≡`) vs Propositional (`=`)",
          "setting": "Stuck neutral terms ('green slime' like `0 + k` inside a `Vect` index) block definitional unification — understand which argument `Nat.add` recurses on to avoid fighting casts!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "Judgmental `≡`",
              "inLean": "Kernel βδιζη conversion",
              "familiar": "Decidable `rfl`"
            },
            {
              "realLife": "Propositional `=`",
              "inLean": "`Eq` inductive family",
              "familiar": "Requires `rw` / `▸`"
            },
            {
              "realLife": "Green slime",
              "inLean": "Stuck fn in type index",
              "familiar": "Use `Array` + `Prop`!"
            }
          ]
        }
      },
      "prover": {
        "kind": "scene",
        "title": "Conversion (`≡`, Decidable) vs `Eq` (`=`, Arbitrary Proofs) & Transport",
        "takeaway": "Because Lean is intensional (unlike extensional type theory), the kernel conversion rule only checks βδιζη-equivalence. Any equality requiring induction (`plusR 0 k = k`) lives in `Eq` and requires explicit `Eq.rec` / `cast` / `▶`.",
        "steps": [
          {
            "id": "p1",
            "caption": "Step through the conversion failure on `plusR 0 k` and how `induction k` resolves it propositionally.",
            "durationMs": 2800,
            "highlightCode": "theorem plusR_zero_left (k : Nat) : k = plusR 0 k := by\n  induction k with\n  | zero => rfl\n  | succ k ih => simp [plusR, ← ih]",
            "leanCheck": "def plusRPr : Nat → Nat → Nat | n, 0 => n | n, k+1 => plusRPr n k + 1\ntheorem plusRPr_zero_left (k : Nat) : k = plusRPr 0 k := by induction k with | zero => rfl | succ k ih => simp [plusRPr, ← ih]",
            "visual": {
              "template": "rewrite-lens",
              "title": "INTENSIONAL CONVERSION BOUNDARY",
              "steps": [
                {
                  "id": "pe1",
                  "actionLabel": "Conversion check",
                  "ruleNote": "Kernel cannot reduce `plusR 0 k` when `k` is free.",
                  "beforeExpr": "k ≡ ",
                  "focusExpr": "plusR 0 k",
                  "afterExpr": "  ✕ (not convertible!)",
                  "status": "stuck",
                  "selected": true
                },
                {
                  "id": "pe2",
                  "actionLabel": "Propositional `Eq`",
                  "ruleNote": "`induction k` discharges `Eq k (plusR 0 k)` cleanly.",
                  "beforeExpr": "Eq k ",
                  "focusExpr": "(plusR 0 k)",
                  "afterExpr": " ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "1. Conversion vs `Eq`",
            "funTip": "Whenever a type index needs a propositional rewrite (`Vect α (0 + n)` → `Vect α n`), `▸` (`Eq.ndrec`) transports the value along `Nat.zero_add n`!"
          },
          {
            "id": "p2",
            "caption": "Avoid carrying `Eq.rec` transports through indices by preferring unindexed types (`Array`/`List`) paired with separate `Prop` invariants.",
            "durationMs": 2500,
            "highlightCode": "example (n : Nat) : n + 0 = n := rfl",
            "leanCheck": "example (n : Nat) : n + 0 = n := rfl",
            "visual": {
              "template": "proof-board",
              "scopeLabel": "Induction step for `plusR 0 k`",
              "hypotheses": [
                {
                  "name": "ih",
                  "type": "k = plusR 0 k",
                  "used": true
                }
              ],
              "tactic": {
                "name": "simp [plusR, ← ih]",
                "note": "Unfolds `plusR 0 (k+1)` → `plusR 0 k + 1`!",
                "active": true
              },
              "goals": [
                {
                  "expr": "k + 1 = plusR 0 (k + 1)",
                  "status": "solved"
                }
              ]
            },
            "stepBadge": "2. Transport Cost"
          },
          {
            "id": "p3",
            "stepBadge": "3. Play With It",
            "caption": "Watch `Nat.zero_add n ▸ v` transport a length-indexed vector across a propositional equality on the balance scale!",
            "durationMs": 2800,
            "highlightCode": "def fixLen (v : Fin (0 + n)) : Fin n := Nat.zero_add n ▸ v",
            "leanCheck": "def fixLenP3 {n : Nat} (v : Fin (0 + n)) : Fin n := Nat.zero_add n ▸ v\nexample : (fixLenP3 (n := 5) ⟨2, by decide⟩).val = 2 := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "PROPOSITIONAL TRANSPORT (▸)",
              "leftPan": {
                "label": "Before ▸",
                "expr": "Fin (0 + n)"
              },
              "rightPan": {
                "label": "After ▸",
                "expr": "Fin n"
              },
              "initialTilt": "left",
              "steps": [
                {
                  "id": "p3s",
                  "buttonLabel": "Nat.zero_add n ▸ v",
                  "leftExpr": "Fin n",
                  "rightExpr": "Fin n",
                  "tilt": "balanced",
                  "rule": "Eq.ndrec",
                  "note": "Explicit proof bridges the definitional gap!"
                }
              ],
              "stamp": "Transported ✓"
            }
          }
        ],
        "analogy": {
          "world": "Conversion Boundary (`≡`) vs Explicit `Eq.rec` / `▸` Transport",
          "setting": "Decidable type-checking demands keeping conversion (`≡`) computable, leaving general equalities to explicit `Eq` transport (`▸` / `cast`)!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "Kernel conversion `≡`",
              "inLean": "βδιζη + structure η",
              "familiar": "Automatic in typecheck"
            },
            {
              "realLife": "Explicit transport",
              "inLean": "`h ▸ v` (`Eq.rec`)",
              "familiar": "Coq `eq_rect`"
            },
            {
              "realLife": "Transport avoidance",
              "inLean": "Extrinsic `Prop` invariants",
              "familiar": "Clean proofs!"
            }
          ]
        }
      }
    }
  },
  {
    "id": "fpil-dense-generalize-accum",
    "conceptTag": "Generalize the Accumulator",
    "summary": "Trying to prove `sum xs = sumHelper 0 xs` directly gets stuck because the induction hypothesis is FROZEN at `0`, while the recursive call changes the accumulator to `0 + x`! Putting `∀ n,` AFTER the colon makes the IH work for ANY starting total!",
    "defaultPersona": "beginner",
    "anchor": {
      "book": "fpil",
      "pagePath": "Programming___-Proving___-and-Performance/Proving-Equivalence/",
      "sectionId": "proving-sum-equal-again",
      "quoteExact": "In this statement, it's very important that n is part of the type that's after the colon.",
      "fallbackIndex": 2
    },
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Why Proving a BIGGER Statement (`∀ n`) Is Actually EASIER!",
        "takeaway": "If your helper rule only works when the running scoreboard starts at `0`, you get stuck the second the first number `x` raises the score from `0` to `x`! Generalize to “works for ANY starting score `n`” and the proof clicks instantly!",
        "steps": [
          {
            "id": "b1",
            "caption": "Click through the stuck attempt vs the magic `∀ n,` breakthrough!",
            "durationMs": 3200,
            "highlightCode": "-- STUCK: IH locked to n = 0, but goal needs n = 0 + x!\n-- MAGIC: Put `∀ n,` after the colon so IH works for EVERY n!\ntheorem sum_helper_eq (xs : List Nat) :\n    ∀ n, n + sum xs = sumHelper n xs",
            "leanCheck": "def ntSum : List Nat → Nat | [] => 0 | x :: xs => x + ntSum xs\ndef tSumH (soFar : Nat) : List Nat → Nat | [] => soFar | x :: xs => tSumH (x + soFar) xs\ntheorem sum_helper_eq (xs : List Nat) : ∀ n, n + ntSum xs = tSumH n xs := by\n  induction xs with\n  | nil => intro n; simp [ntSum, tSumH]\n  | cons x xs ih => intro n; simp [ntSum, tSumH, ← ih (x + n)]; omega",
            "funTip": "Proving a MORE general theorem gives you a STRONGER induction hypothesis — the #1 secret weapon of theorem proving!",
            "visual": {
              "template": "rewrite-lens",
              "title": "FROZEN `0` VS GENERALIZED `∀ n`",
              "goalBadge": "Tail-Rec Proof Secret",
              "promptHint": "Click to see why `∀ n,` unsticks the induction hypothesis!",
              "steps": [
                {
                  "id": "ga1",
                  "actionLabel": "Attempt 1: fixed 0",
                  "ruleNote": "IH ONLY knows `sum xs = sumHelper 0 xs`, but the goal has `sumHelper x xs` — MISMATCH!",
                  "beforeExpr": "Goal: x + sum xs = sumHelper ",
                  "focusExpr": "x (not 0!)",
                  "afterExpr": " xs  ✕ IH useless!",
                  "status": "stuck",
                  "selected": true
                },
                {
                  "id": "ga2",
                  "actionLabel": "Move `∀ n` after :",
                  "ruleNote": "Now IH says: `∀ n, n + sum xs = sumHelper n xs` — we can plug in `n := x + soFar`!",
                  "beforeExpr": "IH works for ANY n: ",
                  "focusExpr": "ih (x + n)",
                  "afterExpr": " matches goal!",
                  "status": "rewriting"
                },
                {
                  "id": "ga3",
                  "actionLabel": "Set n = 0 at end!",
                  "ruleNote": "Plug `n = 0` into the stronger theorem → `sum xs = sumHelper 0 xs` proved!",
                  "beforeExpr": "0 + sum xs = sumHelper 0 xs  ⟹  ",
                  "focusExpr": "sum xs = tailSum xs",
                  "afterExpr": " ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "1. Everyday Picture"
          },
          {
            "id": "b2",
            "caption": "Every domino now passes ANY scoreboard value `n` cleanly to the next domino (`x + n`)!",
            "durationMs": 2700,
            "highlightCode": "theorem tail_sum_eq (xs : List Nat) : ntSum xs = tSumH 0 xs := by\n  simpa using sum_helper_eq xs 0",
            "leanCheck": "def ntSum2 : List Nat → Nat | [] => 0 | x :: xs => x + ntSum2 xs\ndef tSumH2 (soFar : Nat) : List Nat → Nat | [] => soFar | x :: xs => tSumH2 (x + soFar) xs\ntheorem sum_h2 (xs : List Nat) : ∀ n, n + ntSum2 xs = tSumH2 n xs := by induction xs with | nil => intro n; simp [ntSum2, tSumH2] | cons x xs ih => intro n; simp [ntSum2, tSumH2, ← ih (x + n)]; omega\ntheorem tail_eq2 (xs : List Nat) : ntSum2 xs = tSumH2 0 xs := by simpa using sum_h2 xs 0",
            "visual": {
              "template": "proof-board",
              "scopeLabel": "Generalized IH (`∀ n`)",
              "hypotheses": [
                {
                  "name": "ih",
                  "type": "∀ n, n + sum xs = sumHelper n xs",
                  "fresh": true,
                  "used": true
                }
              ],
              "tactic": {
                "name": "specialize ih (x + n)",
                "note": "Instantiates `n` to the updated accumulator!",
                "active": true
              },
              "goals": [
                {
                  "expr": "n + (x + sum xs) = sumHelper (x + n) xs",
                  "status": "solved"
                }
              ]
            },
            "stepBadge": "2. Plug n = 0"
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Flip the scope curtain! See why freezing `n = 0` fails on the recursive call (`acc = x`), while generalizing `∀ n` solves it in one clean step!",
            "durationMs": 2800,
            "highlightCode": "theorem sum_eq (xs : List Nat) : ∀ n, sumHelper n xs = n + xs.sum := by\n  induction xs with ... -- IH works for ANY n!",
            "leanCheck": "def sumHB3 : Nat → List Nat → Nat | acc, [] => acc | acc, x :: xs => sumHB3 (acc + x) xs\ntheorem sumHB3_eq (xs : List Nat) (n : Nat) : sumHB3 n xs = n + xs.sum := by\n  induction xs generalizing n with\n  | nil => simp [sumHB3]\n  | cons x xs ih => simp [sumHB3, ih]; omega",
            "visual": {
              "template": "scope-curtain",
              "mode": "tactic-quest",
              "title": "FROZEN n = 0 VS GENERALIZED ∀ n",
              "scenes": [
                {
                  "id": "s1",
                  "triggerLabel": "Frozen at 0",
                  "focusedExpr": "ih : sumH 0 xs = xs.sum",
                  "contextItems": [
                    {
                      "name": "Need",
                      "value": "sumH (0 + x) xs!",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "STUCK! 0 ≠ 0 + x!",
                  "note": "IH only knows about starting at 0!"
                },
                {
                  "id": "s2",
                  "triggerLabel": "generalizing n",
                  "focusedExpr": "ih : ∀ n, sumH n xs = n + xs.sum",
                  "contextItems": [
                    {
                      "name": "Plug n := n + x",
                      "value": "sumH (n + x) xs = (n + x) + xs.sum",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Solved by omega! ✓",
                  "note": "Generalizing makes the IH strong enough to fit!"
                }
              ],
              "initialScene": 0
            }
          }
        ],
        "analogy": {
          "world": "Why a Scoreboard Working From ANY Score (`∀ n`) Is Easier to Prove!",
          "setting": "If your proof only talks about starting at score `0`, the next step starts at `0 + x` and gets STUCK! Proving it works from ANY starting score `n` lets every step line up effortlessly!",
          "icon": "domino",
          "bridge": [
            {
              "realLife": "Frozen starting score `0`",
              "inLean": "Before `:` — IH gets stuck!"
            },
            {
              "realLife": "ANY starting score `n`",
              "inLean": "`∀ n,` AFTER `:` (or `generalizing n`)!"
            },
            {
              "realLife": "Plug `n = 0` at the end!",
              "inLean": "Instantiates your original goal!"
            }
          ]
        }
      },
      "oop": {
        "kind": "scene",
        "title": "Strengthening a Loop Invariant So It Survives Every Iteration",
        "takeaway": "Just like proving a `for` loop needs an invariant holding for ANY current `acc` (not just the initial `acc = 0`), moving `∀ n,` after the colon makes your induction hypothesis survive accumulator updates!",
        "steps": [
          {
            "id": "o1",
            "caption": "An invariant that only mentions `acc == 0` breaks on iteration #1 (`acc += x`). State the invariant for ANY `acc`: `acc + sum(rest) == loop(acc, rest)`!",
            "durationMs": 2900,
            "highlightCode": "-- Loop invariant: for ANY `acc`, `acc + sum(xs) == sumHelper(acc, xs)`",
            "leanCheck": "example (n x s : Nat) : n + (x + s) = (x + n) + s := by omega",
            "visual": {
              "template": "mental-bridge",
              "fromLang": "Loop Invariant Thinking",
              "toLang": "Lean `∀ n` After Colon",
              "fromCode": "// Weak: only true BEFORE iteration 1 (acc == 0)\n// Strong: true AT EVERY iteration for ANY acc!",
              "toCode": "theorem inv (xs : List Nat) :\n  ∀ acc, acc + sum xs = sumHelper acc xs",
              "mappings": [
                {
                  "fromTerm": "Parameter BEFORE `:`",
                  "toTerm": "Fixed constant across IH",
                  "note": "Too weak when loop mutates `acc`!",
                  "active": true
                },
                {
                  "fromTerm": "`∀ acc` AFTER `:`",
                  "toTerm": "Generalized loop invariant",
                  "note": "IH applies to `acc + x` on the next step!"
                }
              ]
            },
            "stepBadge": "1. Loop Invariant",
            "funTip": "Whenever a tail-recursive loop carries a changing accumulator, ALWAYS put `generalizing acc` on your `induction` tactic!"
          },
          {
            "id": "o2",
            "caption": "Compare the frozen vs generalized IH step-by-step.",
            "durationMs": 2600,
            "highlightCode": "induction xs generalizing n  -- Lean's shorthand!",
            "leanCheck": "def ntSumO : List Nat → Nat | [] => 0 | x :: xs => x + ntSumO xs\ndef tSumO (n : Nat) : List Nat → Nat | [] => n | x :: xs => tSumO (x + n) xs\ntheorem eqO (n : Nat) (xs : List Nat) : n + ntSumO xs = tSumO n xs := by induction xs generalizing n with | nil => simp [ntSumO, tSumO] | cons x xs ih => simp [ntSumO, tSumO, ← ih (x + n)]; omega",
            "visual": {
              "template": "rewrite-lens",
              "title": "LOOP INVARIANT GENERALIZATION",
              "steps": [
                {
                  "id": "og1",
                  "actionLabel": "Before colon `(n : Nat)`",
                  "ruleNote": "`n` stays fixed — IH can't handle `x + n`!",
                  "beforeExpr": "ih : n + sum xs = sumHelper ",
                  "focusExpr": "n (fixed!)",
                  "afterExpr": " xs",
                  "status": "stuck",
                  "selected": true
                },
                {
                  "id": "og2",
                  "actionLabel": "`generalizing n` / `∀ n`",
                  "ruleNote": "IH quantifies over EVERY `n`, matching `x + n` cleanly!",
                  "beforeExpr": "ih : ∀ n, n + sum xs = sumHelper ",
                  "focusExpr": "(x + n)",
                  "afterExpr": " xs ✓",
                  "status": "proved"
                }
              ]
            },
            "stepBadge": "2. Generalizing `n`"
          },
          {
            "id": "o3",
            "stepBadge": "3. Play With It",
            "caption": "Step the kitchen bowl-vs-stack comparison showing how the loop invariant tracks the running bowl total!",
            "durationMs": 2800,
            "highlightCode": "-- Iteration 0: acc = 0, rest = [2, 3]\n-- Iteration 1: acc = 2, rest = [3]\n-- Iteration 2: acc = 5, rest = []",
            "leanCheck": "def accSumO3 : Nat → List Nat → Nat | a, [] => a | a, x :: xs => accSumO3 (a + x) xs\nexample : accSumO3 0 [2, 3] = 5 := rfl",
            "visual": {
              "template": "kitchen-assembly",
              "mode": "recipe",
              "title": "LOOP INVARIANT ACROSS ITERATIONS",
              "stations": [
                {
                  "id": "i0",
                  "label": "Start",
                  "item": "acc=0, [2,3]",
                  "status": "ok",
                  "note": "0 + (2 + 3) = 5!"
                },
                {
                  "id": "i1",
                  "label": "Iter 1",
                  "item": "acc=2, [3]",
                  "status": "ok",
                  "note": "2 + (3) = 5 — invariant holds!"
                },
                {
                  "id": "i2",
                  "label": "Done",
                  "item": "acc=5, []",
                  "status": "ok",
                  "note": "5 + 0 = 5 — exact match!"
                }
              ],
              "interactiveStep": 0
            }
          }
        ],
        "analogy": {
          "world": "Strengthening a `for`-Loop Invariant So It Survives Every Iteration",
          "setting": "An invariant that only holds when `acc == 0` breaks on iteration #2! Stating `sumHelper(acc, rest) == acc + sum(rest)` for ANY `acc` is literally a classic loop invariant!",
          "icon": "domino",
          "bridge": [
            {
              "realLife": "Loop accumulator `acc`",
              "inLean": "Tail-rec parameter `n`",
              "familiar": "`for (x of xs) acc += x`"
            },
            {
              "realLife": "Loop invariant",
              "inLean": "`∀ n, sumH n xs = n + sum xs`",
              "familiar": "Holds on EVERY iteration!"
            },
            {
              "realLife": "Initial entry",
              "inLean": "Plug `n := 0` at the end",
              "familiar": "Precondition `acc = 0`"
            }
          ]
        }
      },
      "fp": {
        "kind": "scene",
        "title": "Strengthening the Induction Hypothesis for Accumulator-Passing Style",
        "takeaway": "Whenever a recursive function threads an accumulator (`foldl`, tail-rec `sum`/`reverse`), the recursive call changes the accumulator — so ALWAYS universally quantify the accumulator (`∀ acc, ...` or `induction xs generalizing acc`)!",
        "steps": [
          {
            "id": "f1",
            "caption": "Before the colon = fixed parameter throughout induction; after the colon (`∀ n,`) = re-instantiable on every recursive step!",
            "durationMs": 2900,
            "highlightCode": "theorem rev_helper (xs : List α) : ∀ acc, xs.reverse ++ acc = revHelper acc xs",
            "leanCheck": "def revH (acc : List α) : List α → List α | [] => acc | x :: xs => revH (x :: acc) xs\ntheorem revH_eq (xs : List α) : ∀ acc, xs.reverse ++ acc = revH acc xs := by\n  induction xs with\n  | nil => intro acc; simp [revH]\n  | cons x xs ih => intro acc; simp [revH, ← ih (x :: acc)]",
            "visual": {
              "template": "dependent-dial",
              "title": "BEFORE COLON VS AFTER COLON",
              "signature": "(n : Nat) vs ∀ (n : Nat),",
              "inputParam": "Where `n` sits",
              "cases": [
                {
                  "id": "fg-b",
                  "inputValue": "Before `:` (fixed)",
                  "resultingType": "IH: n + sum xs = sumH n xs",
                  "sampleOutput": "Stuck when step calls `sumH (x + n)`!",
                  "note": "`n` is a fixed constant in the IH — cannot substitute `x + n`!",
                  "role": "effect",
                  "selected": true
                },
                {
                  "id": "fg-a",
                  "inputValue": "After `:` (`∀ n,`)",
                  "resultingType": "IH: ∀ n, n + sum xs = sumH n xs",
                  "sampleOutput": "Call `ih (x + n)` → solved! ✓",
                  "note": "Quantifying `n` in the motive strengthens the IH so every recursive step matches!",
                  "role": "value"
                }
              ]
            },
            "stepBadge": "1. Before vs After `:`",
            "funTip": "Equivalently, `fun_induction sumHelper n xs` generalizes changing accumulators AUTOMATICALLY!"
          },
          {
            "id": "f2",
            "caption": "The exact same pattern proves tail-recursive `reverse`, `sum`, `factorial`, and `foldl` equivalences!",
            "durationMs": 2500,
            "highlightCode": "induction xs generalizing acc",
            "leanCheck": "example (xs : List Nat) : xs.reverse ++ [] = xs.reverse := by simp",
            "visual": {
              "template": "proof-board",
              "scopeLabel": "`induction xs generalizing acc`",
              "hypotheses": [
                {
                  "name": "ih",
                  "type": "∀ acc, xs.reverse ++ acc = revH acc xs",
                  "fresh": true
                }
              ],
              "tactic": {
                "name": "simp [revH, ← ih (x :: acc)]",
                "note": "Closes cons step in 1 line!",
                "active": true
              },
              "goals": [
                {
                  "expr": "(x :: xs).reverse ++ acc = revH acc (x :: xs)",
                  "status": "solved"
                }
              ]
            },
            "stepBadge": "2. Generalizing Proof"
          },
          {
            "id": "f3",
            "stepBadge": "3. Play With It",
            "caption": "Walk the tactic-quest curtain proving tail-recursive `revH acc xs = xs.reverse ++ acc` cleanly!",
            "durationMs": 2800,
            "highlightCode": "theorem revH_eq (xs acc : List α) : revH acc xs = xs.reverse ++ acc := by\n  induction xs generalizing acc <;> simp [revH, *]",
            "leanCheck": "def revHF3 : List α → List α → List α | acc, [] => acc | acc, x :: xs => revHF3 (x :: acc) xs\ntheorem revHF3_eq (xs acc : List α) : revHF3 acc xs = xs.reverse ++ acc := by\n  induction xs generalizing acc with\n  | nil => simp [revHF3]\n  | cons x xs ih => simp [revHF3, ih]",
            "visual": {
              "template": "scope-curtain",
              "mode": "tactic-quest",
              "title": "TAIL-REC REVERSE WITH generalizing acc",
              "scenes": [
                {
                  "id": "f1",
                  "triggerLabel": "Goal",
                  "focusedExpr": "revH acc (x :: xs) = (x :: xs).reverse ++ acc",
                  "contextItems": [
                    {
                      "name": "ih",
                      "value": "∀ acc, revH acc xs = xs.reverse ++ acc",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Instantiate at `x :: acc`!",
                  "note": "Universal acc lets IH match `revH (x :: acc) xs`!"
                },
                {
                  "id": "f2",
                  "triggerLabel": "simp [revH, ih]",
                  "focusedExpr": "xs.reverse ++ x :: acc = xs.reverse ++ [x] ++ acc",
                  "contextItems": [
                    {
                      "name": "Result",
                      "value": "List.append_assoc closes it!",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Proved! ✓",
                  "note": "Clean 2-line proof!"
                }
              ],
              "initialScene": 0
            }
          }
        ],
        "analogy": {
          "world": "Strengthening the IH for Accumulator-Passing Style (`foldl`)",
          "setting": "Any accumulator (`sumHelper`, tail-recursive `reverse`, `foldl`) changes on every recursive call — quantifying `∀ acc` AFTER `:` keeps the IH re-instantiable at `acc'`!",
          "icon": "domino",
          "bridge": [
            {
              "realLife": "Before `:` (fixed)",
              "inLean": "`(n : Nat)` locked in IH",
              "familiar": "Cannot re-instantiate"
            },
            {
              "realLife": "After `:` (universally quant)",
              "inLean": "`∀ n,` or `generalizing n`",
              "familiar": "Re-instantiate at `n + x`!"
            },
            {
              "realLife": "Classic FP pattern",
              "inLean": "`revH acc xs = xs.reverse ++ acc`",
              "familiar": "Applies to all `foldl`s!"
            }
          ]
        }
      },
      "prover": {
        "kind": "scene",
        "title": "Induction Motive Generalization (`∀ n,` / `induction xs generalizing n`)",
        "takeaway": "Putting `∀ n,` in the goal (or using `induction xs generalizing n`, like Coq's `revert n; induction xs`) moves `n` into the induction motive `fun xs => ∀ n, P n xs` so the IH is universally quantified!",
        "steps": [
          {
            "id": "p1",
            "caption": "Inspect the generated `List.rec` motive: without `∀ n`, the motive fixes `n`; with `∀ n`, the motive is `fun xs => ∀ n, ...`!",
            "durationMs": 2800,
            "highlightCode": "induction xs generalizing n",
            "leanCheck": "def s1 : List Nat → Nat | [] => 0 | x :: xs => x + s1 xs\ndef s2 (n : Nat) : List Nat → Nat | [] => n | x :: xs => s2 (x + n) xs\ntheorem s_eq (n : Nat) (xs : List Nat) : n + s1 xs = s2 n xs := by induction xs generalizing n with | nil => simp [s1, s2] | cons x xs ih => simp [s1, s2, ← ih (x + n)]; omega",
            "visual": {
              "template": "dependent-dial",
              "title": "INDUCTION MOTIVE `motive : List Nat → Prop`",
              "signature": "List.rec (motive := ...)",
              "inputParam": "Tactic",
              "cases": [
                {
                  "id": "pg-1",
                  "inputValue": "induction xs",
                  "resultingType": "motive xs := n + sum xs = sumH n xs",
                  "sampleOutput": "IH fixed at free var `n` — FAILS",
                  "note": "Cannot instantiate `ih` at `x + n`.",
                  "role": "effect",
                  "selected": true
                },
                {
                  "id": "pg-2",
                  "inputValue": "induction xs generalizing n",
                  "resultingType": "motive xs := ∀ n, n + sum xs = sumH n xs",
                  "sampleOutput": "IH polymorphic in `n` — QED!",
                  "note": "Equivalent to `revert n; induction xs` in Coq/Rocq!",
                  "role": "proof"
                }
              ]
            },
            "stepBadge": "1. Motive Comparison",
            "funTip": "In Lean 4.36, `fun_induction sumHelper n xs` handles accumulator generalization automatically without even typing `generalizing`!"
          },
          {
            "id": "p2",
            "caption": "Even cleaner: Lean 4's `fun_induction` automatically follows the recursive call graph of `sumHelper` itself!",
            "durationMs": 2500,
            "highlightCode": "-- `induction xs generalizing n` or `fun_induction` handles accumulators cleanly!",
            "leanCheck": "example (a b c : Nat) : a + (b + c) = (b + a) + c := by omega",
            "visual": {
              "template": "proof-board",
              "scopeLabel": "Generalized IH instantiation",
              "hypotheses": [
                {
                  "name": "ih",
                  "type": "∀ n, n + s1 xs = s2 n xs",
                  "used": true
                }
              ],
              "tactic": {
                "name": "rw [← ih (x + n)]; omega",
                "note": "Closes step via arithmetic!",
                "active": true
              },
              "goals": [
                {
                  "expr": "n + (x + s1 xs) = s2 (x + n) xs",
                  "status": "solved"
                }
              ]
            },
            "stepBadge": "2. Proof Board"
          },
          {
            "id": "p3",
            "stepBadge": "3. Play With It",
            "caption": "Compare manual `induction xs generalizing n` against 1-line `fun_induction` on the tactic-quest curtain!",
            "durationMs": 2800,
            "highlightCode": "theorem s_eq (xs : List Nat) (n : Nat) : sumH n xs = n + xs.sum := by\n  fun_induction sumH n xs <;> simp_all <;> omega",
            "leanCheck": "def sumHP3 : Nat → List Nat → Nat | n, [] => n | n, x :: xs => sumHP3 (n + x) xs\ntheorem sumHP3_eq (xs : List Nat) (n : Nat) : sumHP3 n xs = n + xs.sum := by\n  fun_induction sumHP3 n xs <;> simp_all <;> omega",
            "visual": {
              "template": "scope-curtain",
              "mode": "tactic-quest",
              "title": "fun_induction AUTO-GENERALIZES n",
              "scenes": [
                {
                  "id": "p1",
                  "triggerLabel": "Manual",
                  "focusedExpr": "induction xs generalizing n",
                  "contextItems": [
                    {
                      "name": "Motive",
                      "value": "Must remember `generalizing n`!",
                      "visible": true
                    }
                  ],
                  "goalOrResult": "Works cleanly",
                  "note": "Standard Coq/Lean pattern."
                },
                {
                  "id": "p2",
                  "triggerLabel": "fun_induction",
                  "focusedExpr": "fun_induction sumH n xs",
                  "contextItems": [
                    {
                      "name": "Auto IH",
                      "value": "ih : sumH (n + x) xs = (n + x) + xs.sum",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "1-liner! ✓",
                  "note": "Follows sumH's exact call footprint automatically!"
                }
              ],
              "initialScene": 0
            }
          }
        ],
        "analogy": {
          "world": "Induction Motive Generalization (`revert n; induction xs`)",
          "setting": "Choosing the right motive `fun xs => ∀ n, P n xs` (via `∀ n,` after `:` or `induction xs generalizing n`) is identical to Coq's `revert n; induction xs`!",
          "icon": "domino",
          "bridge": [
            {
              "realLife": "Weak motive",
              "inLean": "`fun xs => P 0 xs`",
              "familiar": "Coq un-reverted var"
            },
            {
              "realLife": "Generalized motive",
              "inLean": "`induction xs generalizing n`",
              "familiar": "Coq `revert n; induction xs`"
            },
            {
              "realLife": "Automated alternative",
              "inLean": "`fun_induction f n xs`",
              "familiar": "Auto-generalizes args!"
            }
          ]
        }
      }
    }
  },
  {
    "id": "fpil-dense-upward-termination",
    "conceptTag": "Upward-Loop Termination",
    "summary": "How can a loop where `i` counts UP (`0 → 1 → 2 → 3 → 4`) be proved to terminate? Look at the **remaining distance** `arr.size - i`: while `i` climbs UP, `arr.size - i` shrinks DOWN (`4 → 3 → 2 → 1 → 0`)!",
    "defaultPersona": "beginner",
    "anchor": {
      "book": "fpil",
      "pagePath": "Programming___-Proving___-and-Performance/Arrays-and-Termination/",
      "sectionId": "proving-termination",
      "quoteExact": "Lean accepts the modified program, even though the recursive call is not made on an argument to one of the input constructors.",
      "fallbackIndex": 3
    },
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Climbing UP Still Shrinks the Distance to the Finish Line!",
        "takeaway": "Wait: `i` is getting BIGGER (`0 → 1 → 2 → 3`) — how does Lean know it won't count forever?! Because the **remaining steps** `arr.size - i` shrink (`4 → 3 → 2 → 1 → 0`) down to zero!",
        "steps": [
          {
            "id": "b1",
            "caption": "Click ▶ Push Base! Even though `i` climbs `0 → 1 → 2 → 3 → 4`, watch the remaining distance `4 - i` count DOWN to `0`!",
            "durationMs": 3100,
            "highlightCode": "def mapHelper (f : α → β) (arr : Array α) (i : Nat) (acc : Array β) : Array β :=\n  if h : i < arr.size then\n    mapHelper f arr (i + 1) (acc.push (f arr[i]))\n  else acc\ntermination_by arr.size - i",
            "leanCheck": "def myArrayMapH (f : α → β) (arr : Array α) (i : Nat) (acc : Array β) : Array β :=\n  if h : i < arr.size then myArrayMapH f arr (i + 1) (acc.push (f arr[i])) else acc\ntermination_by arr.size - i\n#eval myArrayMapH (· + 1) #[10, 20, 30] 0 #[]",
            "funTip": "Notice `if h : i < arr.size` does DOUBLE DUTY: it proves `arr[i]` is in-bounds AND proves `arr.size - (i + 1) < arr.size - i`!",
            "visual": {
              "template": "domino-chain",
              "title": "DISTANCE TO FINISH LINE (`arr.size - i`, size = 4)",
              "baseLabel": "i = 4 (0 left!)",
              "stepRule": "size - (i+1) < size - i",
              "dominoes": [
                {
                  "label": "left = 0",
                  "note": "i = 4 stop!",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "left = 1",
                  "note": "i = 3 → 4",
                  "fallen": true
                },
                {
                  "label": "left = 2",
                  "note": "i = 2 → 3",
                  "fallen": true
                },
                {
                  "label": "left = 3",
                  "note": "i = 1 → 2",
                  "fallen": true
                },
                {
                  "label": "left = 4",
                  "note": "i = 0 → 1",
                  "fallen": true
                }
              ],
              "baseProved": true,
              "stepProved": true,
              "interactive": true
            },
            "stepBadge": "1. Everyday Picture"
          },
          {
            "id": "b2",
            "caption": "And `if h : i < arr.size` hands Lean the proof `h` right inside the `then` branch — so BOTH `arr[i]` AND termination succeed with zero extra work!",
            "durationMs": 2800,
            "highlightCode": "if h : i < arr.size then ... arr[i] ...  -- `h` proves bounds + termination!",
            "leanCheck": "example (i n : Nat) (h : i < n) : n - (i + 1) < n - i := by omega",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "ut-1",
                  "label": "h : i < arr.size",
                  "typeBadge": "Dependent `if`",
                  "role": "proof",
                  "highlight": true
                },
                {
                  "id": "ut-2",
                  "label": "arr[i] safe ✓",
                  "typeBadge": "Bounds proof",
                  "value": "No panic possible!",
                  "role": "value"
                },
                {
                  "id": "ut-3",
                  "label": "size - (i+1) < size - i",
                  "typeBadge": "Termination ✓",
                  "value": "Loop MUST finish!",
                  "role": "type"
                }
              ],
              "arrows": [
                {
                  "from": "ut-1",
                  "to": "ut-2",
                  "label": "proves"
                },
                {
                  "from": "ut-1",
                  "to": "ut-3",
                  "label": "proves"
                }
              ]
            },
            "stepBadge": "2. Double-Duty Guard"
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Check the bouncer gate! Only when `i < arr.size` does `arr.size - (i + 1) < arr.size - i` shrink strictly toward `0`!",
            "durationMs": 2800,
            "highlightCode": "-- When i < 4: 4 - (i + 1) < 4 - i  (shrinks!)\n-- When i = 4: loop exits cleanly!",
            "leanCheck": "example (n i : Nat) (h : i < n) : n - (i + 1) < n - i := by omega",
            "visual": {
              "template": "bouncer-gate",
              "title": "REMAINING-DISTANCE SHRINK CHECK",
              "gateRule": "Requires `i < arr.size` to prove `size - (i + 1) < size - i`",
              "visitors": [
                {
                  "id": "v1",
                  "name": "i = 2 (size 4)",
                  "badge": "2 → 1 left",
                  "pass": true,
                  "verdict": "SHRINKS",
                  "reason": "4 - 3 = 1 < 2 = 4 - 2 — closer to finish!"
                },
                {
                  "id": "v2",
                  "name": "i = 4 (size 4)",
                  "badge": "0 → 0 left",
                  "pass": false,
                  "verdict": "EXITS",
                  "reason": "i < 4 is false — loop returns final result!"
                }
              ],
              "activeVisitor": 0
            }
          }
        ],
        "analogy": {
          "world": "Climbing UP Shrinks Distance to the Finish Line (`arr.size - i`)",
          "setting": "Even though runner `i` counts UP (`0 → 1 → 2 → 3 → 4`), the remaining steps to the finish line `arr.size - i` shrink DOWN (`4 → 3 → 2 → 1 → 0`) — guaranteed to stop!",
          "icon": "domino",
          "bridge": [
            {
              "realLife": "Runner counting UP",
              "inLean": "`i → i + 1`"
            },
            {
              "realLife": "Steps left to finish line",
              "inLean": "`termination_by arr.size - i`"
            },
            {
              "realLife": "Guard does double duty!",
              "inLean": "`if h : i < arr.size` proves BOTH bounds & termination!"
            }
          ]
        }
      },
      "oop": {
        "kind": "scene",
        "title": "Proving `for (i = 0; i < arr.length; i++)` Always Terminates & Never Panics!",
        "takeaway": "Every `for (i = 0; i < n; i++)` loop terminates because `n - i` decreases toward `0`! Lean's `if h : i < arr.size` uses that exact `n - i` metric to verify BOTH termination AND bounds safety!",
        "steps": [
          {
            "id": "o1",
            "caption": "Compare an ordinary `for` loop with Lean's verified tail-recursive array loop.",
            "durationMs": 2800,
            "highlightCode": "if h : i < arr.size then loop (i + 1) ... else acc\ntermination_by arr.size - i",
            "leanCheck": "def sumArrOop (arr : Array Nat) (i acc : Nat) : Nat :=\n  if h : i < arr.size then sumArrOop arr (i + 1) (acc + arr[i]) else acc\ntermination_by arr.size - i\n#eval sumArrOop #[2, 4, 6] 0 0",
            "visual": {
              "template": "mental-bridge",
              "fromLang": "Imperative `for` Loop",
              "toLang": "Lean Verified Array Loop",
              "fromCode": "for (int i = 0; i < arr.length; i++) {\n  acc += arr[i]; // runtime bounds check!\n}",
              "toCode": "if h : i < arr.size then\n  sumArr arr (i + 1) (acc + arr[i])\n-- ZERO runtime bounds check + proved termination!",
              "mappings": [
                {
                  "fromTerm": "i < arr.length",
                  "toTerm": "if h : i < arr.size",
                  "note": "Supplies compile-time proof `h` for `arr[i]`",
                  "active": true
                },
                {
                  "fromTerm": "i++ stops at length",
                  "toTerm": "termination_by arr.size - i",
                  "note": "Remaining iterations strictly decrease!"
                }
              ]
            },
            "stepBadge": "1. OOP Contrast",
            "funTip": "Tail-recursive upward array loops compile to a tight native `while` loop with ZERO stack growth AND ZERO runtime bounds checks!"
          },
          {
            "id": "o2",
            "caption": "Try clicking Break Step on the dominoes — if you forgot `i + 1`, Lean catches your infinite loop immediately!",
            "durationMs": 2600,
            "highlightCode": "example (i n : Nat) (h : i < n) : n - (i + 1) < n - i := by omega",
            "leanCheck": "example (i n : Nat) (h : i < n) : n - (i + 1) < n - i := by omega",
            "visual": {
              "template": "domino-chain",
              "title": "REMAINING ITERATIONS (`n - i`)",
              "baseLabel": "0 left",
              "stepRule": "(n - (i+1)) < (n - i)",
              "dominoes": [
                {
                  "label": "0",
                  "note": "done",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "1",
                  "note": "last elem",
                  "fallen": true
                },
                {
                  "label": "2",
                  "note": "i = n-2",
                  "fallen": true
                },
                {
                  "label": "3",
                  "note": "i = n-3",
                  "fallen": true
                }
              ],
              "baseProved": true,
              "stepProved": true,
              "interactive": true
            },
            "stepBadge": "2. Countdown Dominoes"
          },
          {
            "id": "o3",
            "stepBadge": "3. In Lean 4",
            "caption": "Trace how `if h : i < arr.size` feeds BOTH `arr[i]` AND `termination_by arr.size - i` on the kitchen recipe!",
            "durationMs": 2800,
            "highlightCode": "if h : i < arr.size then\n  loop (i + 1) (acc + arr[i])  -- `h` unlocks BOTH `arr[i]` & termination!",
            "leanCheck": "def maxArrO3 (arr : Array Nat) (i : Nat) (best : Nat) : Nat :=\n  if h : i < arr.size then maxArrO3 arr (i + 1) (max best arr[i]) else best\ntermination_by arr.size - i\nexample : maxArrO3 #[3, 9, 4] 0 0 = 9 := by simp [maxArrO3]",
            "visual": {
              "template": "kitchen-assembly",
              "mode": "recipe",
              "title": "ONE GUARD `h` POWERS TWO PROOFS",
              "stations": [
                {
                  "id": "o1",
                  "label": "Guard",
                  "item": "h : i < size",
                  "status": "ok",
                  "note": "Single runtime comparison!"
                },
                {
                  "id": "o2",
                  "label": "Bounds",
                  "item": "arr[i] safe",
                  "status": "ok",
                  "note": "`h` proves index in-bounds!"
                },
                {
                  "id": "o3",
                  "label": "Metric",
                  "item": "size - i ↓",
                  "status": "ok",
                  "note": "`h` proves `size - (i+1) < size - i`!"
                }
              ],
              "interactiveStep": 0
            }
          }
        ],
        "analogy": {
          "world": "Verified `for (i = 0; i < arr.length; i++)` With Zero Bounds Panics",
          "setting": "Every classic upward C/Java `for`-loop terminates because `arr.length - i` is a non-negative integer that strictly decreases by 1 each iteration!",
          "icon": "domino",
          "bridge": [
            {
              "realLife": "`for (i = 0; i < n; i++)`",
              "inLean": "Tail-rec loop on `i`",
              "familiar": "Compiles to a tight C loop!"
            },
            {
              "realLife": "Loop variant",
              "inLean": "`termination_by arr.size - i`",
              "familiar": "Remaining iterations"
            },
            {
              "realLife": "Zero bounds panic",
              "inLean": "`if h : i < arr.size`",
              "familiar": "Checked at compile time!"
            }
          ]
        }
      },
      "fp": {
        "kind": "scene",
        "title": "Automatic Upward-Bound Termination (`arr.size - i`) Without `partial`",
        "takeaway": "Structural recursion can't handle upward-counting indices (`i → i + 1`). Lean's termination checker automatically synthesizes the well-founded measure `arr.size - i` when `arr` stays constant — keeping array loops 100% total!",
        "steps": [
          {
            "id": "f1",
            "caption": "Watch how `arr.size - i` transforms an upward counter into a standard decreasing `Nat` measure!",
            "durationMs": 2900,
            "highlightCode": "def countPos (arr : Array Nat) (i acc : Nat) : Nat :=\n  if h : i < arr.size then\n    countPos arr (i + 1) (if arr[i] > 0 then acc + 1 else acc)\n  else acc\ntermination_by arr.size - i",
            "leanCheck": "def countPosFp (arr : Array Nat) (i acc : Nat) : Nat :=\n  if h : i < arr.size then countPosFp arr (i + 1) (if arr[i] > 0 then acc + 1 else acc) else acc\ntermination_by arr.size - i\n#eval countPosFp #[0, 3, 0, 5] 0 0",
            "visual": {
              "template": "domino-chain",
              "title": "WELL-FOUNDED MEASURE `arr.size - i`",
              "baseLabel": "size - i = 0",
              "stepRule": "i < size → size-(i+1) < size-i",
              "dominoes": [
                {
                  "label": "0",
                  "note": "base",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "1",
                  "note": "i=3",
                  "fallen": true
                },
                {
                  "label": "2",
                  "note": "i=2",
                  "fallen": true
                },
                {
                  "label": "3",
                  "note": "i=1",
                  "fallen": true
                },
                {
                  "label": "4",
                  "note": "i=0",
                  "fallen": true
                }
              ],
              "baseProved": true,
              "stepProved": true,
              "interactive": true
            },
            "stepBadge": "1. Countdown Dominoes",
            "funTip": "Lean 4.36 even INFERS `termination_by arr.size - i` automatically for simple upward loops — try omitting it and see!"
          },
          {
            "id": "f2",
            "caption": "And if `arr` changes inside the loop (like sorting), prove `arr'.size = arr.size` so `arr'.size - (i + 1) < arr.size - i` still holds!",
            "durationMs": 2600,
            "highlightCode": "example (a : Array Nat) (i j : Nat) (hi : i < a.size) (hj : j < a.size) : (a.swap i j).size = a.size := Array.size_swap",
            "leanCheck": "example (a : Array Nat) (i j : Nat) (hi : i < a.size) (hj : j < a.size) : (a.swap i j).size = a.size := Array.size_swap",
            "visual": {
              "template": "proof-board",
              "scopeLabel": "Loop termination with array swap",
              "hypotheses": [
                {
                  "name": "h",
                  "type": "i < a.size"
                },
                {
                  "name": "hs",
                  "type": "(a.swap j k).size = a.size",
                  "fresh": true
                }
              ],
              "tactic": {
                "name": "omega",
                "note": "Proves `a'.size - (i + 1) < a.size - i`!",
                "active": true
              },
              "goals": [
                {
                  "expr": "(a.swap j k).size - (i + 1) < a.size - i",
                  "status": "solved"
                }
              ]
            },
            "stepBadge": "2. Size Preservation"
          },
          {
            "id": "f3",
            "stepBadge": "3. Play With It",
            "caption": "Check `Array.size_set` on the balance scale — mutating an array slot keeps `arr.size` unchanged so `arr.size - i` still strictly shrinks!",
            "durationMs": 2800,
            "highlightCode": "example (a : Array Nat) (i v : Nat) (h : i < a.size) : (a.set i v h).size = a.size := Array.size_set h",
            "leanCheck": "example (a : Array Nat) (i v : Nat) (h : i < a.size) : (a.set i v h).size = a.size := Array.size_set h",
            "visual": {
              "template": "balance-scale",
              "title": "MUTATION PRESERVES ARRAY SIZE",
              "leftPan": {
                "label": "After set",
                "expr": "(a.set i v).size"
              },
              "rightPan": {
                "label": "Before set",
                "expr": "a.size"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "f3s",
                  "buttonLabel": "Array.size_set",
                  "leftExpr": "a.size",
                  "rightExpr": "a.size",
                  "tilt": "balanced",
                  "rule": "Length invariant",
                  "note": "So (a.set i v).size - (i + 1) < a.size - i!"
                }
              ],
              "stamp": "Total ✓"
            }
          }
        ],
        "analogy": {
          "world": "Well-Founded Upward Measures Without Reaching for `partial`",
          "setting": "Even though `i + 1` isn't structurally smaller than `i`, `termination_by arr.size - i` keeps your array loop 100% total (provable, never opaque `partial`)!",
          "icon": "domino",
          "bridge": [
            {
              "realLife": "Total vs `partial`",
              "inLean": "`termination_by arr.size - i`",
              "familiar": "Transparent for proofs!"
            },
            {
              "realLife": "Size preservation",
              "inLean": "`Array.size_swap`",
              "familiar": "Needed when mutating `arr`"
            },
            {
              "realLife": "Auto `decreasing_by`",
              "inLean": "`omega` solves it",
              "familiar": "Zero manual WF proof!"
            }
          ]
        }
      },
      "prover": {
        "kind": "scene",
        "title": "Dependent `if h : i < arr.size` + Well-Founded Metric `arr.size - i`",
        "takeaway": "Dependent `dite` (`if h : P then ... else ...`) injects `h : i < arr.size` directly into the branch context, simultaneously discharging `GetElem` bounds and the `decreasing_by` well-founded obligation `arr.size - (i + 1) < arr.size - i`!",
        "steps": [
          {
            "id": "p1",
            "caption": "Notice `if h : ...` elaborates to `dite` (dependent if-then-else), passing `h` to both `arr[i]` and `decreasing_tactic`.",
            "durationMs": 2800,
            "highlightCode": "example (n i : Nat) (h : i < n) : n - (i + 1) < n - i := Nat.sub_succ_lt_self n i h",
            "leanCheck": "example (n i : Nat) (h : i < n) : n - (i + 1) < n - i := Nat.sub_succ_lt_self n i h",
            "visual": {
              "template": "proof-board",
              "scopeLabel": "dite + decreasing_by",
              "hypotheses": [
                {
                  "name": "h",
                  "type": "i < n",
                  "used": true
                }
              ],
              "tactic": {
                "name": "exact Nat.sub_succ_lt_self n i h",
                "note": "Discharges well-founded decrease cleanly",
                "active": true
              },
              "goals": [
                {
                  "expr": "n - (i + 1) < n - i",
                  "status": "solved"
                }
              ]
            },
            "stepBadge": "1. Proof Board",
            "funTip": "Avoid `partial` whenever you plan to prove anything about a function — `partial` makes the definition opaque to the kernel!"
          },
          {
            "id": "p2",
            "caption": "Because the function is proved total (not `partial`), you can freely unfold and prove correctness theorems about it later!",
            "durationMs": 2500,
            "highlightCode": "-- Total functions reduce in proofs; `partial` functions are opaque!",
            "leanCheck": "#eval #[1, 2, 3].map (· + 1)",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "pt-1",
                  "label": "partial def",
                  "typeBadge": "Opaque in proofs",
                  "value": "Cannot prove properties!",
                  "role": "effect"
                },
                {
                  "id": "pt-2",
                  "label": "termination_by size - i",
                  "typeBadge": "100% Total ✓",
                  "value": "Full equational & functional induction!",
                  "role": "proof",
                  "highlight": true
                }
              ]
            },
            "stepBadge": "2. Total vs `partial`"
          },
          {
            "id": "p3",
            "stepBadge": "3. Play With It",
            "caption": "Push the dominoes showing `arr.size - i` descending cleanly to `0` under `WellFoundedRelation Nat`!",
            "durationMs": 2800,
            "highlightCode": "theorem sub_step (n i : Nat) (h : i < n) : n - (i + 1) < n - i := Nat.sub_succ_lt_self n i h",
            "leanCheck": "theorem sub_stepP3 (n i : Nat) (h : i < n) : n - (i + 1) < n - i := Nat.sub_succ_lt_self n i h",
            "visual": {
              "template": "domino-chain",
              "title": "WELL-FOUNDED MEASURE (n - i)",
              "baseLabel": "n - n = 0 (Exit!)",
              "stepRule": "i < n ⇒ n - (i + 1) < n - i",
              "dominoes": [
                {
                  "label": "i=0 (4)",
                  "note": "4 left"
                },
                {
                  "label": "i=1 (3)",
                  "note": "3 left"
                },
                {
                  "label": "i=2 (2)",
                  "note": "2 left"
                },
                {
                  "label": "i=3 (1)",
                  "note": "1 left"
                },
                {
                  "label": "i=4 (0)",
                  "note": "Done!"
                }
              ],
              "baseProved": true,
              "stepProved": true,
              "interactive": true,
              "customStatus": {
                "pushed": "Measure hits 0 in finitely many steps — 100% total!"
              }
            }
          }
        ],
        "analogy": {
          "world": "Dependent `dite` Feeding Both `GetElem` and `WellFounded.fix`",
          "setting": "Using `if h : i < arr.size` (`dite`) puts `h` into the local context so BOTH `get_elem_tactic` and `decreasing_tactic` (`Nat.sub_succ_lt_self`) succeed automatically!",
          "icon": "domino",
          "bridge": [
            {
              "realLife": "Dependent branch",
              "inLean": "`if h : i < a.size` (`dite`)",
              "familiar": "Coq `dec` match"
            },
            {
              "realLife": "WF measure lemma",
              "inLean": "`Nat.sub_succ_lt_self`",
              "familiar": "Discharged by `omega`"
            },
            {
              "realLife": "Total vs opaque",
              "inLean": "Total `def` vs `partial`",
              "familiar": "Supports equational lemmas"
            }
          ]
        }
      }
    }
  },
  {
    "id": "fpil-dense-rc-inplace",
    "conceptTag": "RC=1 In-Place Mutation",
    "summary": "How can PURE functional Lean mutate arrays IN-PLACE at C speed?! Every heap object carries a **reference count (`RC`)**: if `RC = 1` (nobody else holds a reference), `Array.set` / `Array.swap` mutates the exact same RAM in-place (`0 copies!`). If `RC > 1`, it clones safely first!",
    "defaultPersona": "beginner",
    "anchor": {
      "book": "fpil",
      "pagePath": "Programming___-Proving___-and-Performance/Insertion-Sort-and-Array-Mutation/",
      "sectionId": "insertion-sort-in-place",
      "quoteExact": "Lean's array operations, such as Array.set and Array.swap, check whether the array in question has a reference count that is greater than one.",
      "fallbackIndex": 1
    },
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Pure Code, C-Speed Mutation: The Secret `RC = 1` Sticker!",
        "takeaway": "Click **`RC = 1 (Unique)`** vs **`RC = 2 (Shared)`** below! When ONLY ONE variable points to an array, nobody can tell if Lean edits the exact same RAM slot in-place — pure math OUTSIDE, zero-copy speed INSIDE!",
        "steps": [
          {
            "id": "b1",
            "caption": "Toggle **`1 Owner (Unique)`** vs **`2 Owners (Shared)`**! Watch Lean erase & edit the **Original Page** in place when you're the only owner, and safely make a **Fresh Copy** when `backup` also shares it!",
            "durationMs": 3200,
            "highlightCode": "def arr := #[10, 20, 30, 40]\n-- If nobody else holds `arr` (1 owner / RC = 1):\n-- arr.set 1 99 edits the exact same page in place (0 copies!)\n-- If `backup := arr` is still alive (2 owners / RC = 2):\n-- Lean makes a fresh copy so `backup` stays #[10, 20, 30, 40]!",
            "leanCheck": "def arrRc : Array Nat := #[10, 20, 30, 40]\nexample : arrRc.set 1 99 = #[10, 99, 30, 40] := rfl\nexample : arrRc[1] = 20 := rfl",
            "funTip": "Bonus: Lean recycles any uniquely owned data structure the same way — pure safety with zero-copy speed!",
            "visual": {
              "template": "memory-lab",
              "mode": "refcount",
              "title": "NOTEBOOK COPY-OR-ERASE LAB",
              "cells": [
                "10",
                "20",
                "30",
                "40"
              ],
              "mutateIndex": 1,
              "mutateValue": "99",
              "defaultShared": false,
              "callout": "Toggle 1 owner vs 2 owners: safe immutable math outside, zero-copy editing inside!"
            },
            "stepBadge": "1. Interactive Copy-or-Erase Lab"
          },
          {
            "id": "b2",
            "caption": "Even better: because Lean's proofs operate on pure functional math, you NEVER have to worry about aliasing bugs while proving your sort correct!",
            "durationMs": 2800,
            "highlightCode": "example : (#[3, 1, 2].swap 0 1) = #[1, 3, 2] := rfl",
            "leanCheck": "example : (#[3, 1, 2].swap 0 1) = #[1, 3, 2] := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "rc-m",
                  "label": "Logical World",
                  "typeBadge": "Pure Math",
                  "value": "`arr.swap` returns a brand-new value",
                  "role": "proof"
                },
                {
                  "id": "rc-r",
                  "label": "Runtime (RC = 1)",
                  "typeBadge": "O(1) In-Place!",
                  "value": "Mutates exact same C buffer — 0 allocations!",
                  "role": "value",
                  "highlight": true
                }
              ],
              "arrows": [
                {
                  "from": "rc-m",
                  "to": "rc-r",
                  "label": "compiled by Lean"
                }
              ]
            },
            "stepBadge": "2. Pure Logic + C Speed"
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Flip the notebook ledger between Solo Owner (`RC = 1`) and Shared Backup (`RC = 2`) — see how your code looks 100% pure either way!",
            "durationMs": 2800,
            "highlightCode": "def bump (a : Array Nat) (h : 0 < a.size) : Array Nat := a.set 0 99",
            "leanCheck": "def bumpB3 (a : Array Nat) (h : 0 < a.size) : Array Nat := a.set 0 99\nexample : bumpB3 #[1, 2] (by decide) = #[99, 2] := rfl",
            "visual": {
              "template": "real-world-ledger",
              "mode": "notebook-rc",
              "title": "SOLO NOTEBOOK VS SHARED NOTEBOOK",
              "toggleA": "RC = 1 (Solo)",
              "toggleB": "RC = 2 (Shared)",
              "items": [
                {
                  "id": "r1",
                  "label": "RC = 1 (Only you!)",
                  "detail": "Erase & overwrite right in place — ZERO copy!",
                  "badge": "0 Copies",
                  "active": true
                },
                {
                  "id": "r2",
                  "label": "RC = 2 (Backup alive)",
                  "detail": "Photocopy safely so backup stays untouched!",
                  "badge": "Safe Clone"
                }
              ]
            }
          }
        ],
        "analogy": {
          "world": "The Secret `RC = 1` Ownership Sticker",
          "setting": "If ONLY YOU hold a notebook (`RC = 1`), you can erase and rewrite right on the page (`0` copies!). If a friend also has a bookmark on it (`RC = 2`), Lean photocopies a fresh page first so neither of you sees a surprise!",
          "icon": "notebook",
          "bridge": [
            {
              "realLife": "Only 1 owner (`RC = 1`)",
              "inLean": "In-place RAM edit (`0 copies!`)"
            },
            {
              "realLife": "2+ owners (`RC > 1`)",
              "inLean": "Safe clone first (no surprise!)"
            },
            {
              "realLife": "Pure math on the outside",
              "inLean": "C-speed mutation on the inside!"
            }
          ]
        }
      },
      "oop": {
        "kind": "scene",
        "title": "Copy-On-Write (Like Swift Arrays) Without Manual `mut` Borrowing!",
        "takeaway": "Just like Swift's Copy-On-Write `Array` (or Rust's `Arc::make_mut`), Lean uses precise reference counting (Perceus) instead of tracing GC: unique arrays mutate in-place in O(1), and shared arrays copy transparently!",
        "steps": [
          {
            "id": "o1",
            "caption": "Toggle **`RC = 1`** vs **`RC = 2`** to watch Copy-On-Write kick in ONLY when another variable (`backup`) keeps the old array alive!",
            "durationMs": 3000,
            "highlightCode": "-- Just like Swift CoW / Rust Arc::make_mut, built into every Array!",
            "leanCheck": "def arrOop := #[10, 20, 30, 40]\ndef updatedOop := arrOop.set 1 99\nexample : arrOop[1] = 20 ∧ updatedOop[1] = 99 := ⟨rfl, rfl⟩",
            "visual": {
              "template": "memory-lab",
              "mode": "refcount",
              "title": "COPY-ON-WRITE (`RC == 1` FAST PATH)",
              "cells": [
                "10",
                "20",
                "30",
                "40"
              ],
              "mutateIndex": 1,
              "mutateValue": "99",
              "defaultShared": false,
              "callout": "No GC stop-the-world pauses, no aliasing bugs — just automatic CoW!"
            },
            "stepBadge": "1. Interactive RC Lab",
            "funTip": "Wrap a hot variable in `dbgTraceIfShared \"arr\" arr` during benchmarking — Lean prints a warning ONLY if you accidentally kept an extra reference alive!"
          },
          {
            "id": "o2",
            "caption": "Use `dbgTraceIfShared` during performance tuning to catch accidental extra references (`RC > 1`) in hot loops!",
            "durationMs": 2600,
            "highlightCode": "-- Wrap `arr` in `dbgTraceIfShared \"arr\" arr` to verify RC = 1 at runtime!",
            "leanCheck": "example : (#[5, 2].swap 0 1) = #[2, 5] := rfl",
            "visual": {
              "template": "mental-bridge",
              "fromLang": "Tracing GC (JVM / JS) vs Rust",
              "toLang": "Lean 4 Perceus RC",
              "fromCode": "// JVM/JS: GC pause, mutable aliasing hazards\n// Rust: compile-time `&mut` borrow checker",
              "toCode": "arr.swap i j\n-- RC == 1 → O(1) in-place mutation\n-- RC >  1 → safe automatic clone!",
              "mappings": [
                {
                  "fromTerm": "Unique owner (&mut)",
                  "toTerm": "RC == 1 at runtime",
                  "note": "Zero-copy in-place overwrite!",
                  "active": true
                },
                {
                  "fromTerm": "Shared ref",
                  "toTerm": "RC > 1 (auto clone)",
                  "note": "Preserves immutability transparently"
                }
              ]
            },
            "stepBadge": "2. OOP Contrast"
          },
          {
            "id": "o3",
            "stepBadge": "3. Ownership Audit",
            "caption": "Compare Solo vs Shared reference ownership on the notebook-RC ledger — drop unused aliases before mutating to stay O(1)!",
            "durationMs": 2800,
            "highlightCode": "def swapEnds (a : Array Nat) (h : 1 < a.size) := a.swap 0 (a.size - 1)",
            "leanCheck": "def swapEndsO3 (a : Array Nat) (h : 1 < a.size) : Array Nat := a.swap 0 (a.size - 1)\nexample : swapEndsO3 #[1, 2, 3] (by decide) = #[3, 2, 1] := rfl",
            "visual": {
              "template": "real-world-ledger",
              "mode": "notebook-rc",
              "title": "KEEPING HOT LOOPS AT RC = 1",
              "items": [
                {
                  "id": "o3a",
                  "label": "Linear ownership (RC = 1)",
                  "detail": "Last use consumed by `a.swap` → O(1) in-place!",
                  "badge": "Fast Path",
                  "active": true
                },
                {
                  "id": "o3b",
                  "label": "Stale alias alive (RC = 2)",
                  "detail": "Triggers O(n) copy — spot it with `dbgTraceIfShared`!",
                  "badge": "Slow Path"
                }
              ]
            }
          }
        ],
        "analogy": {
          "world": "Swift Copy-On-Write / Rust `Arc::make_mut` Built Into the Runtime",
          "setting": "Lean's Perceus runtime gives EVERY array automatic Copy-On-Write without manual `mut` borrow lifetimes — and `dbgTraceIfShared` catches accidental clones during profiling!",
          "icon": "notebook",
          "bridge": [
            {
              "realLife": "Copy-On-Write array",
              "inLean": "`Array.set` / `Array.swap`",
              "familiar": "Swift `Array` / Rust `Arc::make_mut`"
            },
            {
              "realLife": "Zero GC pauses",
              "inLean": "Perceus reference counting",
              "familiar": "Deterministic free & reuse"
            },
            {
              "realLife": "Perf audit hook",
              "inLean": "`dbgTraceIfShared`",
              "familiar": "Flags accidental `RC > 1`!"
            }
          ]
        }
      },
      "fp": {
        "kind": "scene",
        "title": "FBIP (Functional But In-Place): Pure Semantics + Linear-Speed Mutation",
        "takeaway": "Lean's Perceus runtime performs precise reference counting with borrow inference — turning pure functional updates (`Array.set`, `Array.swap`, tree rebalancing) into O(1) in-place mutations whenever the value is dynamically linear (`RC = 1`)!",
        "steps": [
          {
            "id": "f1",
            "caption": "Toggle **`RC = 1`** vs **`RC = 2`**! Notice why dropping references early (and avoiding holding old copies across loops) guarantees O(1) in-place insertion sort!",
            "durationMs": 3000,
            "highlightCode": "-- Pure `arr.swap i' i` compiles to an O(1) in-place C swap when RC = 1!",
            "leanCheck": "example : (#[4, 2, 7, 1].swap 0 3) = #[1, 2, 7, 4] := rfl",
            "visual": {
              "template": "memory-lab",
              "mode": "refcount",
              "title": "FBIP — FUNCTIONAL BUT IN-PLACE",
              "cells": [
                "4",
                "2",
                "7",
                "1"
              ],
              "mutateIndex": 1,
              "mutateValue": "9",
              "defaultShared": false,
              "callout": "Dynamic linearity (`RC = 1`) gives Haskell-level purity with C-level array mutation!"
            },
            "stepBadge": "1. Interactive RC Lab",
            "funTip": "Because Perceus drops dead variables BEFORE the final call (reset/reuse), even `List.map` on a unique list reuses the exact same heap nodes without allocating!"
          },
          {
            "id": "f2",
            "caption": "Even algebraic datatypes (like `List` map or red-black trees) reuse dead constructor cells in-place when `RC = 1`!",
            "durationMs": 2600,
            "highlightCode": "example : ([1, 2, 3].map (· * 2)) = [2, 4, 6] := rfl",
            "leanCheck": "example : ([1, 2, 3].map (· * 2)) = [2, 4, 6] := rfl",
            "visual": {
              "template": "typed-boxes",
              "boxes": [
                {
                  "id": "fb-1",
                  "label": "Array.set / swap",
                  "typeBadge": "RC = 1",
                  "value": "In-place slot overwrite",
                  "role": "value",
                  "highlight": true
                },
                {
                  "id": "fb-2",
                  "label": "Inductive ctors",
                  "typeBadge": "RC = 1",
                  "value": "Cell reuse without malloc!",
                  "role": "type"
                }
              ],
              "callout": "Perceus turns both array updates AND constructor allocations into in-place reuse!"
            },
            "stepBadge": "2. Constructor Reuse"
          },
          {
            "id": "f3",
            "stepBadge": "3. Notebook Ledger",
            "caption": "Inspect Perceus reset/reuse on the notebook ledger — both `Array` buffers AND unique `List` cells recycle automatically!",
            "durationMs": 2800,
            "highlightCode": "example : (#[10, 20, 30].set 0 99) = #[99, 20, 30] := rfl",
            "leanCheck": "example : (#[10, 20, 30].set 0 99) = #[99, 20, 30] := rfl",
            "visual": {
              "template": "real-world-ledger",
              "mode": "notebook-rc",
              "title": "PERCEUS FBIP REUSE",
              "items": [
                {
                  "id": "f3a",
                  "label": "Array (RC = 1)",
                  "detail": "Mutates contiguous C buffer in-place — 0 allocs!",
                  "badge": "O(1)",
                  "active": true
                },
                {
                  "id": "f3b",
                  "label": "Inductive node (RC = 1)",
                  "detail": "Recycles matching-size constructor cell in-place!",
                  "badge": "Reset/Reuse"
                }
              ]
            }
          }
        ],
        "analogy": {
          "world": "FBIP (Functional But In-Place) & Perceus Cell Reuse",
          "setting": "Perceus reference counting inserts precise drops right after the last use, letting `Array.set` AND inductive constructors (`List.map`) reuse dead heap cells in-place!",
          "icon": "notebook",
          "bridge": [
            {
              "realLife": "Dynamic linearity",
              "inLean": "Runtime `RC == 1` check",
              "familiar": "No linear-type ceremony!"
            },
            {
              "realLife": "Constructor cell reuse",
              "inLean": "`List.map` reuses `::` nodes",
              "familiar": "Koka / Lean 4 Perceus"
            },
            {
              "realLife": "Observational purity",
              "inLean": "Referentially transparent",
              "familiar": "Pure semantics preserved!"
            }
          ]
        }
      },
      "prover": {
        "kind": "scene",
        "title": "Verified Pure Logic + Zero-Copy Runtime Refinement",
        "takeaway": "Because `RC = 1` mutation is observationally indistinguishable from functional copying, Lean's soundness proof logic stays 100% pure — zero separation logic required to verify in-place sorting algorithms!",
        "steps": [
          {
            "id": "p1",
            "caption": "Toggle **`RC = 1`** vs **`RC = 2`**! Both paths produce the EXACT same observational value, so every theorem proved about `Array.swap` holds unconditionally!",
            "durationMs": 3000,
            "highlightCode": "example (a : Array Nat) (i j : Nat) (hi : i < a.size) (hj : j < a.size) :\n    (a.swap i j).size = a.size := Array.size_swap",
            "leanCheck": "example (a : Array Nat) (i j : Nat) (hi : i < a.size) (hj : j < a.size) : (a.swap i j).size = a.size := Array.size_swap",
            "visual": {
              "template": "memory-lab",
              "mode": "refcount",
              "title": "OBSERVATIONAL EQUIVALENCE (PURITY PRESERVED)",
              "cells": [
                "10",
                "20",
                "30",
                "40"
              ],
              "mutateIndex": 1,
              "mutateValue": "99",
              "defaultShared": false,
              "callout": "Proofs reason in pure logic; runtime exploits `RC = 1` for C-speed mutation!"
            },
            "stepBadge": "1. Interactive RC Lab",
            "funTip": "This separation of concerns is Lean 4's secret superpower: reason purely about `Array.swap` values, while the compiled binary runs in-place at C speed!"
          },
          {
            "id": "p2",
            "caption": "Verify correctness purely (`rfl` / `omega` / `simp`), and audit zero-copy runtime uniqueness with `dbgTraceIfShared`!",
            "durationMs": 2500,
            "highlightCode": "example : (#[3, 1].swap 0 1) = #[1, 3] := rfl",
            "leanCheck": "example : (#[3, 1].swap 0 1) = #[1, 3] := rfl",
            "visual": {
              "template": "proof-board",
              "scopeLabel": "Zero separation-logic overhead!",
              "hypotheses": [
                {
                  "name": "a",
                  "type": "Array Nat"
                }
              ],
              "tactic": {
                "name": "exact Array.size_swap",
                "note": "Pure functional theorem — applies to in-place binary!",
                "active": true
              },
              "goals": [
                {
                  "expr": "(a.swap i j).size = a.size",
                  "status": "solved"
                }
              ]
            },
            "stepBadge": "2. Pure Equational Proof"
          },
          {
            "id": "p3",
            "stepBadge": "3. Refinement Ledger",
            "caption": "Verify on the balance scale that swapping twice returns the exact original array (`Array.swap_swap`) — proved purely with zero pointer reasoning!",
            "durationMs": 2800,
            "highlightCode": "example : ((#[1, 2, 3].swap 0 2).swap 0 2) = #[1, 2, 3] := rfl",
            "leanCheck": "example : ((#[1, 2, 3].swap 0 2).swap 0 2) = #[1, 2, 3] := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "PURE EQUATIONAL PROOF OF IN-PLACE SWAP",
              "leftPan": {
                "label": "Double Swap",
                "expr": "(a.swap 0 2).swap 0 2"
              },
              "rightPan": {
                "label": "Original",
                "expr": "a"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "p3s",
                  "buttonLabel": "Verify",
                  "leftExpr": "#[1, 2, 3]",
                  "rightExpr": "#[1, 2, 3]",
                  "tilt": "balanced",
                  "rule": "Pure math",
                  "note": "Zero pointer aliasing proofs required!"
                }
              ],
              "stamp": "Verified Pure ✓"
            }
          }
        ],
        "analogy": {
          "world": "Zero-Separation-Logic Verification of In-Place Algorithms",
          "setting": "Because `RC = 1` in-place mutation is observationally indistinguishable from pure functional copying, you verify in-place Insertion Sort using ordinary equational reasoning — ZERO separation logic!",
          "icon": "notebook",
          "bridge": [
            {
              "realLife": "Pure logical model",
              "inLean": "`Array.swap` = pure value fn",
              "familiar": "No mutable heap state!"
            },
            {
              "realLife": "Runtime refinement",
              "inLean": "`RC == 1` in-place fast path",
              "familiar": "Observationally identical"
            },
            {
              "realLife": "Zero separation logic",
              "inLean": "Plain `induction` & `simp`",
              "familiar": "Beats Iris/VST complexity!"
            }
          ]
        }
      }
    }
  }
];
