import type { ParagraphExplanation } from "@lad/core";

export const FPIL_MONAD_EXPLANATIONS: readonly ParagraphExplanation[] = [
  /* ---------------------------------------------------------------------- */
  /* 11. The Monad Type Class (overloading pure and >>=)                     */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-monad-typeclass",
    conceptTag: "The Monad Type Class",
    summary:
      "The `Monad` typeclass unifies `pure` and `>>=` (bind) so Option, Except, State, and IO share one chaining pipeline.",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Monads/The-Monad-Type-Class/",
      sectionId: "monad-type-class",
      quoteExact:
        "Rather than having to import an operator like ok or andThen for each type that is a monad, the Lean standard library contains a type class",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "One Universal Railway Coupler (`>>=`) for Every Train!",
        takeaway:
          "Instead of inventing different glue (`ok` / `andThen`) for every kind of special box, Lean's `Monad` gives them ALL one starter (`pure`) and one universal railway coupler (`>>=`)!",
        analogy: {
          world: "Grand Central's Universal Train Coupler",
          setting:
            "Whether a train carries maybe-missing parcels, error notes, a running scoreboard, or kitchen orders, every car snaps together using the exact same hitch!",
          icon: "train",
          bridge: [
            { realLife: "Load box onto train", inLean: "pure x" },
            { realLife: "Universal car coupler", inLean: "box >>= nextStep" },
            { realLife: "Shared coupler standard", inLean: "class Monad m" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. One Coupler, Any Train",
            caption:
              "Click each container below! Without a shared coupler, you'd need a separate `andThen` for every type. Lean's `Monad` socket lets `pure` and `>>=` snap onto ALL of them!",
            durationMs: 3000,
            highlightCode:
              "pure 42 : Option Nat         -- some 42\npure 42 : Except String Nat  -- Except.ok 42",
            leanCheck:
              "example : (pure 42 : Option Nat) = some 42 := rfl\nexample : (pure 42 : Except String Nat) = Except.ok 42 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: ">>= Coupler",
              socketSignature: "pure : α → m α  |  >>= : m α → (α → m β) → m β",
              callExample: "box >>= step",
              adapters: [
                {
                  id: "opt",
                  typeName: "Option",
                  instanceName: "Monad Option",
                  behavior: "Stops cleanly on `none`",
                  sampleResult: "some 42 >>= double = some 84",
                  available: true,
                  selected: true
                },
                {
                  id: "exc",
                  typeName: "Except Str",
                  instanceName: "Monad (Except String)",
                  behavior: "Carries an error note straight to the exit",
                  sampleResult: "ok 42 >>= double = ok 84",
                  available: true
                },
                {
                  id: "st",
                  typeName: "StateM Nat",
                  instanceName: "Monad (StateM Nat)",
                  behavior: "Passes an updated score along each stop",
                  sampleResult: "threads running count cleanly",
                  available: true
                },
                {
                  id: "io",
                  typeName: "IO",
                  instanceName: "Monad IO",
                  behavior: "Runs real-world steps in order",
                  sampleResult: "reads input, then prints greeting",
                  available: true
                }
              ],
              promptHint: "Click any box type to plug it into the universal `>>=` coupler:"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Ride the Happy Track",
            caption:
              "On the railway below, `pure 42` puts `42` on the top track and `>>=` passes it smoothly from station to station. Click “⚡ Test Failure” to flip the switch!",
            durationMs: 3000,
            highlightCode:
              "some 42 >>= (fun x => some (x * 2))  =  some 84",
            leanCheck:
              "example : (some 42 >>= fun x => some (x * 2)) = some 84 := rfl",
            funTip:
              "Click any station chip or “⚡ Test Failure” below — watch `>>=` reroute automatically!",
            visual: {
              template: "monad-railway",
              monadName: "Option Railway",
              happyLabel: "Value Track (some x)",
              bypassLabel: "Empty Track (none)",
              stations: [
                { label: "pure 42", op: "wrap", status: "pass" },
                { label: "check > 0", op: ">>= ok", status: "pass" },
                { label: "double", op: ">>= x * 2", status: "active" }
              ],
              token: { label: "84", track: "happy", atStation: 2 },
              interactiveDetourAt: 1,
              detourLabel: "none"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Safe Detour on Missing Data",
            caption:
              "If ANY station produces `none` (or an error), `>>=` flips onto the bottom bypass rail — downstream stations snooze without crashing!",
            durationMs: 2800,
            highlightCode:
              "(none : Option Nat) >>= (fun x => some (x * 2))  =  none",
            leanCheck:
              "example : ((none : Option Nat) >>= fun x => some (x * 2)) = none := rfl",
            visual: {
              template: "monad-railway",
              monadName: "Option Detour",
              happyLabel: "Value Track (some x)",
              bypassLabel: "Empty Track (none)",
              stations: [
                { label: "pure 42", op: "wrap", status: "pass" },
                { label: "check > 0", op: "failed!", status: "short-circuit" },
                { label: "double", op: "skipped", status: "idle" }
              ],
              token: { label: "none", track: "bypass", atStation: 2 },
              interactiveDetourAt: 1,
              detourLabel: "none"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "One Interface Unifying `Optional.flatMap`, `Promise.then`, & `Result`",
        takeaway:
          "Java's `Optional.flatMap`, `CompletableFuture.thenCompose`, and JS's `Promise.then` all repeat the same chaining pattern without a shared interface. Lean's `Monad` IS that shared interface!",
        analogy: {
          world: "Universal Chaining Interface for Containers & Pipelines",
          setting:
            "Instead of every container inventing its own `.flatMap`, `.then`, or `.andThen` method with no common super-interface, Lean puts them all behind one `Monad` contract.",
          icon: "train",
          bridge: [
            { realLife: "Wrap value into pipeline", inLean: "pure x", familiar: "Optional.of / Promise.resolve" },
            { realLife: "Chain & short-circuit", inLean: "mx >>= f", familiar: "flatMap / .then / andThen" },
            { realLife: "Shared container contract", inLean: "class Monad m", familiar: "Higher-kinded interface" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. One Shared Interface",
            caption:
              "In Java and TypeScript, `Optional.of`/`flatMap`, `Promise.resolve`/`then`, and `Result.ok`/`andThen` all have different names and zero common interface. Lean unifies them with `pure` and `>>=`!",
            durationMs: 2900,
            highlightCode:
              "class Monad (m : Type → Type) where\n  pure : α → m α\n  bind : m α → (α → m β) → m β",
            leanCheck:
              "example : (pure 5 : Option Nat) >>= (fun x => pure (x + 1)) = some 6 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4 Monad",
              fromCode:
                "Optional.of(x).flatMap(f)\nPromise.resolve(x).then(f)\nResult.ok(x).andThen(f)",
              toCode:
                "pure x >>= f   -- works for Option, Except, IO, State!",
              mappings: [
                { fromTerm: "of / resolve / ok", toTerm: "pure", note: "Lift plain value into wrapper", active: true },
                { fromTerm: "flatMap / then / andThen", toTerm: "bind (>>=)", note: "Chain step + short-circuit!", active: true }
              ],
              insightBanner: "One shared `Monad` interface = write chaining helpers ONCE for every container!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Interactive Error Railway",
            caption:
              "Watch `Except String` run on the exact same railway: `>>=` propagates errors automatically like `try`/`catch`, while staying 100% explicit in the return type!",
            durationMs: 3000,
            highlightCode:
              "Except.error \"div0\" >>= (fun x => pure (x + 1)) = Except.error \"div0\"",
            leanCheck:
              "example : (Except.error \"div0\" : Except String Nat) >>= (fun x => pure (x + 1)) = Except.error \"div0\" := rfl",
            funTip:
              "Click the stations or toggle the track switch below to compare happy execution vs short-circuiting!",
            visual: {
              template: "monad-railway",
              monadName: "Except String",
              happyLabel: "Except.ok x",
              bypassLabel: "Except.error msg",
              stations: [
                { label: "parse", op: "ok 10", status: "pass" },
                { label: "divide 0", op: "error!", status: "short-circuit" },
                { label: "format", op: "skipped", status: "idle" }
              ],
              token: { label: "err div0", track: "bypass", atStation: 2 },
              interactiveDetourAt: 1,
              detourLabel: "error div0"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Swap Containers, Keep Code",
            caption:
              "Because `Monad` is a real polymorphic interface, one helper like `incTwice` works unchanged across `Option`, `Except`, `StateM`, and `IO`!",
            durationMs: 2800,
            highlightCode:
              "def incTwice [Monad m] (mx : m Nat) : m Nat :=\n  mx >>= fun x => pure (x + 2)",
            leanCheck:
              "def incTwiceO [Monad m] (mx : m Nat) : m Nat := mx >>= fun x => pure (x + 2)\nexample : incTwiceO (some 5) = some 7 ∧ incTwiceO (Except.ok 5 : Except String Nat) = Except.ok 7 := ⟨rfl, rfl⟩",
            visual: {
              template: "adapter-socket",
              socketName: "[Monad m]",
              socketSignature: "incTwice [Monad m] : m Nat → m Nat",
              callExample: "incTwice mx",
              adapters: [
                {
                  id: "oOpt",
                  typeName: "Option",
                  instanceName: "instMonadOption",
                  behavior: "Null-safe chaining",
                  sampleResult: "incTwice (some 5) = some 7",
                  available: true,
                  selected: true
                },
                {
                  id: "oExc",
                  typeName: "Except Str",
                  instanceName: "instMonadExcept",
                  behavior: "Typed exception chaining",
                  sampleResult: "incTwice (ok 5) = ok 7",
                  available: true
                },
                {
                  id: "oIO",
                  typeName: "IO",
                  instanceName: "instMonadIO",
                  behavior: "Async/effectful chaining",
                  sampleResult: "chains OS actions cleanly",
                  available: true
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Lean's `Monad` Type Class (`pure` & `>>=` Built on `Applicative`)",
        takeaway:
          "Same AMP hierarchy as modern Haskell (`Functor` → `Applicative` → `Monad`), with `Bind` factored out as its own class and `LawfulMonad` storing the 3 monad laws as proofs!",
        analogy: {
          world: "Modular AMP Typeclass Patchbay",
          setting:
            "Like Haskell's Applicative-Monad stack, except Lean splits `Bind` cleanly from `Monad` and backs standard instances with kernel-verified `LawfulMonad` laws.",
          icon: "socket",
          bridge: [
            { realLife: "Modular bind socket", inLean: "class Bind m", familiar: "Haskell (>>=)" },
            { realLife: "AMP super-socket", inLean: "class Monad extends Applicative, Bind", familiar: "Applicative m => Monad m" },
            { realLife: "Checked law seal", inLean: "LawfulMonad Option", familiar: "QuickCheck monad laws" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Split Bind + Applicative",
            caption:
              "Lean overloads `pure` (from `Pure`) and `>>=` (from `Bind`), unified by `[Monad m]` — no legacy `return` method cluttering the class!",
            durationMs: 2900,
            highlightCode:
              "def addM [Monad m] (mx my : m Nat) : m Nat :=\n  mx >>= fun x => my >>= fun y => pure (x + y)",
            leanCheck:
              "def addMF [Monad m] (mx my : m Nat) : m Nat := mx >>= fun x => my >>= fun y => pure (x + y)\nexample : addMF (some 2) (some 3) = some 5 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "[Monad m]",
              socketSignature: "extends Applicative m, Bind m",
              callExample: "addM mx my",
              adapters: [
                {
                  id: "fOpt",
                  typeName: "Option",
                  instanceName: "Monad Option",
                  behavior: "Short-circuits on `none`",
                  sampleResult: "addM (some 2) (some 3) = some 5",
                  available: true,
                  selected: true
                },
                {
                  id: "fExc",
                  typeName: "Except Str",
                  instanceName: "Monad (Except String)",
                  behavior: "Left-biased error propagation",
                  sampleResult: "addM (ok 2) (ok 3) = ok 5",
                  available: true
                },
                {
                  id: "fId",
                  typeName: "Id",
                  instanceName: "Monad Id",
                  behavior: "Pure identity evaluation",
                  sampleResult: "addM 2 3 = 5",
                  available: true
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Strict Short-Circuit Pipeline",
            caption:
              "Test the `Except String` pipeline below: strict left-to-right `>>=` sequences effects predictably without lazy thunk buildup.",
            durationMs: 2900,
            highlightCode:
              "Except.ok 10 >>= (fun x => if x == 0 then Except.error \"zero\" else pure (100 / x))",
            leanCheck:
              "example : (Except.ok 10 : Except String Nat) >>= (fun x => if x == 0 then Except.error \"zero\" else pure (100 / x)) = Except.ok 10 := rfl",
            funTip:
              "Click station 2 below to trigger the `Except.error` short-circuit live!",
            visual: {
              template: "monad-railway",
              monadName: "Except String",
              happyLabel: "Except.ok x",
              bypassLabel: "Except.error msg",
              stations: [
                { label: "pure 10", op: "ok 10", status: "pass" },
                { label: "div 100", op: ">>= 100/x", status: "pass" },
                { label: "done", op: "ok 10", status: "active" }
              ],
              token: { label: "ok 10", track: "happy", atStation: 2 },
              interactiveDetourAt: 1,
              detourLabel: "error zero"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Kernel-Checked Laws",
            caption:
              "Where Haskell states monad laws in documentation comments, Lean encodes them in `LawfulMonad` so `#synth LawfulMonad Option` hands you real proofs!",
            durationMs: 2800,
            highlightCode:
              "#synth LawfulMonad Option\nexample (x : Nat) (f : Nat → Option Nat) : (pure x >>= f) = f x := rfl",
            leanCheck:
              "#synth LawfulMonad Option\nexample (x : Nat) (f : Nat → Option Nat) : (pure x >>= f) = f x := rfl",
            visual: {
              template: "balance-scale",
              title: "LawfulMonad Laws in Lean 4",
              leftPan: { label: "Wrapped Bind", expr: "pure x >>= f", badge: "Left Identity" },
              rightPan: { label: "Direct Call", expr: "f x", badge: "Simplified" },
              initialTilt: "balanced",
              stamp: "LawfulMonad",
              steps: [
                {
                  id: "l1",
                  buttonLabel: "Left Id",
                  leftExpr: "pure x >>= f",
                  rightExpr: "f x",
                  tilt: "balanced",
                  rule: "pure_bind",
                  note: "Wrapping with `pure` then immediately binding does nothing extra!"
                },
                {
                  id: "l2",
                  buttonLabel: "Right Id",
                  leftExpr: "mx >>= pure",
                  rightExpr: "mx",
                  tilt: "balanced",
                  rule: "bind_pure",
                  note: "Re-wrapping an existing monadic value leaves it unchanged!"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Typeclass-Driven Monads + Verified `LawfulMonad`",
        takeaway:
          "Lean 4 puts `[Monad m]` and `LawfulMonad` right inside `Init`, powering both verified programs (`Option`/`Except`/`IO`) and Lean's own metaprogramming stack (`MetaM`/`TacticM`)!",
        analogy: {
          world: "Lawful Effect Algebra & Metaprogramming Hub",
          setting:
            "One core typeclass serves both equational reasoning over functional code and building custom proof-automation tactics in `TacticM`.",
          icon: "scale",
          bridge: [
            { realLife: "Core effect interface", inLean: "class Monad m", familiar: "Coq ExtLib / Stdpp Monad" },
            { realLife: "Verified monad axioms", inLean: "LawfulMonad m", familiar: "Monad laws typeclass" },
            { realLife: "Proof-state monad", inLean: "MetaM / TacticM", familiar: "Ltac2 / Mtac2" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Programs AND Tactics",
            caption:
              "Lean's own elaborator and tactic engine (`MetaM`, `TacticM`, `CoreM`) use this exact `[Monad m]` class from `Init` — click each branch to inspect!",
            durationMs: 2900,
            highlightCode:
              "#synth Monad Option\n#synth LawfulMonad Option",
            leanCheck: "#synth Monad Option\n#synth LawfulMonad Option",
            visual: {
              template: "inductive-tree",
              rootLabel: "class Monad (m : Type u → Type v)",
              rootType: "Init Typeclass Hierarchy",
              probe: { label: "Inspect Instance", targetBranchIndex: 2 },
              branches: [
                { ctor: "Option / Except", payload: "Partiality & errors", result: "Verified pure code", active: true, role: "value" },
                { ctor: "StateM / IO", payload: "Effects & OS state", result: "Compiled apps", role: "effect" },
                { ctor: "MetaM / TacticM", payload: "Goal-state monads", result: "Custom Lean 4 tactics!", active: true, role: "proof" }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Interactive Monad Laws",
            caption:
              "With `LawfulMonad` in `Init`, `simp` automatically normalizes left identity, right identity, and bind associativity across `do` blocks!",
            durationMs: 3000,
            highlightCode:
              "example (x : Nat) (f : Nat → Option Nat) : (pure x >>= f) = f x := by simp\nexample (mx : Option Nat) : (mx >>= pure) = mx := by simp",
            leanCheck:
              "example (x : Nat) (f : Nat → Option Nat) : (pure x >>= f) = f x := by simp\nexample (mx : Option Nat) : (mx >>= pure) = mx := by simp",
            funTip:
              "Click all 3 monad-law buttons on the balance scale — every one is a kernel theorem in `LawfulMonad`!",
            visual: {
              template: "balance-scale",
              title: "The 3 LawfulMonad Axioms",
              leftPan: { label: "LHS Term", expr: "pure x >>= f", badge: "Monad Expr" },
              rightPan: { label: "RHS Term", expr: "f x", badge: "Normal Form" },
              initialTilt: "balanced",
              stamp: "LawfulMonad",
              steps: [
                {
                  id: "m1",
                  buttonLabel: "pure_bind",
                  leftExpr: "pure x >>= f",
                  rightExpr: "f x",
                  tilt: "balanced",
                  rule: "Left Identity",
                  note: "Discharged by `rfl` on `Option` and by `simp` for any `LawfulMonad`!"
                },
                {
                  id: "m2",
                  buttonLabel: "bind_pure",
                  leftExpr: "mx >>= pure",
                  rightExpr: "mx",
                  tilt: "balanced",
                  rule: "Right Identity",
                  note: "Proved by case split on `mx` and tagged `@[simp]` in `Init`!"
                },
                {
                  id: "m3",
                  buttonLabel: "bind_assoc",
                  leftExpr: "(mx >>= f) >>= g",
                  rightExpr: "mx >>= (f >=> g)",
                  tilt: "balanced",
                  rule: "Associativity",
                  note: "Justifies flattening arbitrarily nested `do` blocks safely!"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Associativity on the Rail",
            caption:
              "Grouping `((mx >>= f) >>= g)` vs `(mx >>= fun x => f x >>= g)` produces the exact same track behavior — proved in one line by `cases mx <;> rfl`!",
            durationMs: 2800,
            highlightCode:
              "example (mx : Option Nat) (f g : Nat → Option Nat) :\n  ((mx >>= f) >>= g) = (mx >>= fun x => f x >>= g) := by cases mx <;> rfl",
            leanCheck:
              "example (mx : Option Nat) (f g : Nat → Option Nat) : ((mx >>= f) >>= g) = (mx >>= fun x => f x >>= g) := by cases mx <;> rfl",
            visual: {
              template: "monad-railway",
              monadName: "Lawful Option",
              happyLabel: "bind_assoc holds",
              bypassLabel: "none short-circuit",
              stations: [
                { label: "mx", op: "input", status: "pass" },
                { label: ">>= f", op: "stage 1", status: "pass" },
                { label: ">>= g", op: "stage 2", status: "active" }
              ],
              token: { label: "QED ✓", track: "happy", atStation: 2 },
              interactiveDetourAt: 1,
              detourLabel: "none"
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* 12. Polymorphic Monad Operations (mapM)                                 */
  /* ---------------------------------------------------------------------- */
  {
    id: "fpil-monad-polymorphic-mapm",
    conceptTag: "Polymorphic `mapM`",
    summary:
      "Writing a function once against `[Monad m]` (like `mapM`) lets the caller's return type automatically plug in Option, Except, State, or Logging behavior!",
    defaultPersona: "beginner",
    anchor: {
      book: "fpil",
      pagePath: "Monads/The-Monad-Type-Class/",
      sectionId: "monad-class-polymorphism",
      quoteExact:
        "Because many different types are monads, functions that are polymorphic over any monad are very powerful. For example, the function mapM",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "One Smart Assembly Line, Four Swappable Engines!",
        takeaway:
          "`mapM` walks down a list running your helper on each item — and depending on which engine you snap underneath, the EXACT same `mapM` can stop on bad data, report an error message, OR track a running total!",
        analogy: {
          world: "One Factory Conveyor With Four Swappable Engines",
          setting:
            "Build ONE list conveyor belt (`mapM`). Snap in a stop-on-missing engine, an error-tag engine, or a scoreboard engine — without rewriting the conveyor belt once!",
          icon: "socket",
          bridge: [
            { realLife: "Reusable conveyor belt", inLean: "List.mapM f xs" },
            { realLife: "Swappable engine underneath", inLean: "[Monad m]" },
            { realLife: "Per-item worker", inLean: "f : α → m β" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Swap the Engine Under mapM",
            caption:
              "Ordinary `map` transforms every list item plainly. `mapM` runs on a **swappable engine**! Click the engines below to see the exact same `xs.mapM f` gain four different superpowers!",
            durationMs: 3100,
            highlightCode:
              "List.mapM : [Monad m] → (α → m β) → List α → m (List β)\n[1, 2, 3].mapM (fun n => some (n * 2))  -- some [2, 4, 6]",
            leanCheck:
              "#check @List.mapM\nexample : [1, 2, 3].mapM (fun n => some (n * 2)) = some [2, 4, 6] := rfl",
            funTip:
              "Tap all 4 engines below — notice you NEVER rewrite `mapM` when switching from `Option` to `StateM`!",
            visual: {
              template: "adapter-socket",
              socketName: "mapM Engine",
              socketSignature: "[Monad m] → (α → m β) → List α → m (List β)",
              callExample: "xs.mapM f",
              adapters: [
                {
                  id: "mOpt",
                  typeName: "Option",
                  instanceName: "Stop-on-Missing",
                  behavior: "Stops immediately if any item returns `none`",
                  sampleResult: "[2, 3, 4].mapM onlyEven = none",
                  available: true,
                  selected: true
                },
                {
                  id: "mExc",
                  typeName: "Except Str",
                  instanceName: "Error-Note Engine",
                  behavior: "Stops and returns the exact reason why it failed",
                  sampleResult: "Except.error \"odd number\"",
                  available: true
                },
                {
                  id: "mSt",
                  typeName: "StateM Nat",
                  instanceName: "Scoreboard Engine",
                  behavior: "Updates a running total at every single item",
                  sampleResult: "([1, 3, 6], total = 6)",
                  available: true
                },
                {
                  id: "mId",
                  typeName: "Id",
                  instanceName: "Plain Engine",
                  behavior: "No extra tracking — behaves like plain `map`!",
                  sampleResult: "[2, 4, 6]",
                  available: true
                }
              ],
              promptHint: "Click an engine to see how ONE `mapM` adapts automatically:"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Fail-Fast Option Engine",
            caption:
              "Plug in `onlyEven` (`Nat → Option Nat`): if every number is even, `mapM` returns `some [...]`. Hit ONE odd number (`3`) and the conveyor exits right away with `none`!",
            durationMs: 3000,
            highlightCode:
              "def onlyEven (n : Nat) : Option Nat :=\n  if n % 2 == 0 then some n else none\n[2, 3, 4].mapM onlyEven  -- none!",
            leanCheck:
              "def onlyEvenB (n : Nat) : Option Nat := if n % 2 == 0 then some n else none\nexample : [2, 3, 4].mapM onlyEvenB = none ∧ [2, 4, 6].mapM onlyEvenB = some [2, 4, 6] := ⟨rfl, rfl⟩",
            visual: {
              template: "monad-railway",
              monadName: "mapM (Option)",
              happyLabel: "All even → some [...]",
              bypassLabel: "Odd found → none!",
              stations: [
                { label: "item 2", op: "some 2", status: "pass" },
                { label: "item 3", op: "odd → none", status: "short-circuit" },
                { label: "item 4", op: "skipped", status: "idle" }
              ],
              token: { label: "none", track: "bypass", atStation: 2 },
              interactiveDetourAt: 1,
              detourLabel: "none (odd)"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Same Line, Running Total",
            caption:
              "Now hand `mapM` a scoreboard helper (`StateM Nat Nat`): step through `[1, 2, 3]` below and watch the SAME `mapM` record running totals `1`, `3`, `6`!",
            durationMs: 2900,
            highlightCode:
              "def addToTotal (x : Nat) : StateM Nat Nat := do\n  modify (· + x); get\n([1, 2, 3].mapM addToTotal).run 0  -- ([1, 3, 6], 6)",
            leanCheck:
              "def addToTotalB (x : Nat) : StateM Nat Nat := do\n  modify (· + x)\n  get\nexample : ([1, 2, 3].mapM addToTotalB).run 0 = ([1, 3, 6], 6) := rfl",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "Same mapM With Running-Total Engine",
              stations: [
                { id: "s1", label: "Item 1", item: "sum → 1", status: "ok", note: "Starts at `0`, adds `1`, records `1` in the output list!" },
                { id: "s2", label: "Item 2", item: "sum → 3", status: "ok", note: "Takes score `1`, adds `2`, records `3`!" },
                { id: "s3", label: "Item 3", item: "sum → 6", status: "ok", note: "Takes score `3`, adds `3` → final output `([1, 3, 6], 6)`!" }
              ],
              interactiveStep: 2,
              hint: "Click each station to step through `mapM` carrying the running score!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Write One Loop Strategy, Plug In Any Effect Context",
        takeaway:
          "In OOP you rewrite list traversal separately for `Promise.all`, nullable fail-fast loops, and stateful `for` loops. `[Monad m]` gives you compile-time dependency injection for ONE `xs.mapM f`!",
        analogy: {
          world: "Compile-Time Strategy Pattern for List Traversal",
          setting:
            "Instead of duplicating `mapAsync`, `mapOrNull`, and `mapWithState`, Lean inspects `f`'s return type and injects the matching execution strategy into ONE `xs.mapM f`.",
          icon: "socket",
          bridge: [
            { realLife: "Generic traversal loop", inLean: "xs.mapM f", familiar: "Promise.all(xs.map(f))" },
            { realLife: "Injected effect strategy", inLean: "[Monad m]", familiar: "Dependency injection" },
            { realLife: "Return type selects strategy", inLean: "f : α → Option β", familiar: "Type-driven overload" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. One Loop, Any Strategy",
            caption:
              "Lean inspects the return type of your callback `f` (`Option`, `Except`, `StateM`, or `IO`) and auto-injects the matching `[Monad m]` strategy at compile time!",
            durationMs: 3000,
            highlightCode:
              "def halfEven (n : Nat) : Option Nat :=\n  if n % 2 == 0 then some (n / 2) else none\n[2, 4, 6].mapM halfEven  -- some [1, 2, 3]",
            leanCheck:
              "def halfEvenO (n : Nat) : Option Nat := if n % 2 == 0 then some (n / 2) else none\nexample : [2, 4, 6].mapM halfEvenO = some [1, 2, 3] := rfl",
            funTip:
              "Click each strategy adapter below — `xs.mapM f` picks the right one solely from `f`'s return type!",
            visual: {
              template: "adapter-socket",
              socketName: "xs.mapM f",
              socketSignature: "Auto-injected [Monad m] strategy",
              callExample: "xs.mapM f",
              adapters: [
                {
                  id: "ooOpt",
                  typeName: "Option",
                  instanceName: "Nullable fail-fast",
                  behavior: "Aborts on first `none`",
                  sampleResult: "[2, 4, 6].mapM halfEven = some [1, 2, 3]",
                  available: true,
                  selected: true
                },
                {
                  id: "ooExc",
                  typeName: "Except Str",
                  instanceName: "Typed throw",
                  behavior: "Propagates first typed error",
                  sampleResult: "Except.error \"non-positive\"",
                  available: true
                },
                {
                  id: "ooSt",
                  typeName: "StateM Nat",
                  instanceName: "Stateful loop",
                  behavior: "Threads accumulator cleanly",
                  sampleResult: "([2, 7], 7)",
                  available: true
                },
                {
                  id: "ooIO",
                  typeName: "IO",
                  instanceName: "Sequential await",
                  behavior: "Runs each async/IO action in order",
                  sampleResult: "IO (List Result)",
                  available: true
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Short-Circuiting Error Loop",
            caption:
              "Switch the callback to return `Except String Nat` and the exact same `xs.mapM` automatically halts on `0` with a typed error message!",
            durationMs: 2900,
            highlightCode:
              "[1, 0, 3].mapM checkPos  -- Except.error \"non-positive\"",
            leanCheck:
              "def checkPosO (n : Nat) : Except String Nat := if n > 0 then Except.ok (n * 10) else Except.error \"non-positive\"\nexample : [1, 0, 3].mapM checkPosO = Except.error \"non-positive\" := rfl",
            visual: {
              template: "monad-railway",
              monadName: "mapM (Except)",
              happyLabel: "Except.ok [...]",
              bypassLabel: "Except.error msg",
              stations: [
                { label: "item 1", op: "ok 10", status: "pass" },
                { label: "item 0", op: "error!", status: "short-circuit" },
                { label: "item 3", op: "skipped", status: "idle" }
              ],
              token: { label: "err <= 0", track: "bypass", atStation: 2 },
              interactiveDetourAt: 1,
              detourLabel: "non-positive"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Three Loops → One mapM",
            caption:
              "Compare three separate JS/Java utilities against Lean's single polymorphic `xs.mapM` — zero runtime reflection, 100% resolved at compile time.",
            durationMs: 2800,
            highlightCode:
              "([2, 5].mapM running).run 0  -- ([2, 7], 7)",
            leanCheck:
              "def runningO (x : Nat) : StateM Nat Nat := do\n  let s ← get\n  set (s + x)\n  pure (s + x)\nexample : ([2, 5].mapM runningO).run 0 = ([2, 7], 7) := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java",
              toLang: "Lean 4 `mapM`",
              fromCode:
                "Promise.all(xs.map(asyncFn))   // async only\nmapOrNull(xs, nullableFn)      // null only\nmapWithState(xs, statefulFn)   // state only",
              toCode:
                "xs.mapM asyncFn     -- IO\nxs.mapM nullableFn  -- Option\nxs.mapM statefulFn  -- StateM",
              mappings: [
                { fromTerm: "3 separate utilities", toTerm: "1 polymorphic `mapM`", note: "Return type of `f` picks the Monad!", active: true }
              ],
              insightBanner: "Dependency injection at the type-system level — zero boilerplate!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Just Like Haskell's `mapM` / `traverse` — Strict & Dot-Callable",
        takeaway:
          "Lean's `List.mapM` matches Haskell's `mapM` (`[Monad m]`), evaluating strictly left-to-right with zero space leaks and ergonomic `xs.mapM f` dot syntax!",
        analogy: {
          world: "Strict Dot-Callable Traverse Workbench",
          setting:
            "Every Haskell `mapM` instinct transfers directly, except strict left-to-right sequencing keeps `StateM` traversals thunk-free and dot notation puts data first.",
          icon: "train",
          bridge: [
            { realLife: "Polymorphic traversal", inLean: "xs.mapM f", familiar: "Haskell mapM / traverse" },
            { realLife: "Codomain selects class", inLean: "[Monad m]", familiar: "Monad m => constraint" },
            { realLife: "Strict threaded state", inLean: "StateM Nat Nat", familiar: "Control.Monad.State.Strict" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Codomain Picks Instance",
            caption:
              "Typeclass synthesis resolves `[Monad m]` straight from `f`'s codomain (`Option`, `Except`, `StateM`, or `Id`) — click each adapter below!",
            durationMs: 2900,
            highlightCode:
              "[2, 4, 6].mapM (fun n => if n % 2 == 0 then some (n / 2) else none)",
            leanCheck:
              "example : [2, 4, 6].mapM (fun n => if n % 2 == 0 then some (n / 2) else none) = some [1, 2, 3] := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "List.mapM",
              socketSignature: "[Monad m] (f : α → m β) → List α → m (List β)",
              callExample: "xs.mapM f",
              adapters: [
                {
                  id: "fpOpt",
                  typeName: "Option",
                  instanceName: "Monad Option",
                  behavior: "Fail-fast traversal",
                  sampleResult: "some [1, 2, 3]",
                  available: true,
                  selected: true
                },
                {
                  id: "fpSt",
                  typeName: "StateM Nat",
                  instanceName: "Monad (StateM Nat)",
                  behavior: "Strict left-to-right state threading",
                  sampleResult: "([0, 1, 3], 6)",
                  available: true
                },
                {
                  id: "fpId",
                  typeName: "Id",
                  instanceName: "Monad Id",
                  behavior: "Pure identity traversal",
                  sampleResult: "[2, 3, 4]",
                  available: true
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Strict Left-to-Right State",
            caption:
              "Because Lean is call-by-value, running `mapM` in `StateM Nat` steps strictly left to right (`0 → 1 → 3 → 6`) with zero deferred thunks!",
            durationMs: 2900,
            highlightCode:
              "def sumStep (x : Nat) : StateM Nat Nat := do\n  let s ← get; set (s + x); pure s\n([1, 2, 3].mapM sumStep).run 0  -- ([0, 1, 3], 6)",
            leanCheck:
              "def sumStepF (x : Nat) : StateM Nat Nat := do\n  let s ← get\n  set (s + x)\n  pure s\nexample : (([1, 2, 3].mapM sumStepF).run 0) = ([0, 1, 3], 6) := rfl",
            funTip:
              "Step through the 3 stations below to trace the prefix-sum output `[0, 1, 3]` and final state `6`!",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "Strict StateM Prefix-Sum Traversal",
              stations: [
                { id: "k1", label: "x = 1", item: "emit 0, s=1", status: "ok", note: "Reads `s = 0`, writes `s = 0 + 1 = 1`, yields `0`!" },
                { id: "k2", label: "x = 2", item: "emit 1, s=3", status: "ok", note: "Reads `s = 1`, writes `s = 1 + 2 = 3`, yields `1`!" },
                { id: "k3", label: "x = 3", item: "emit 3, s=6", status: "ok", note: "Reads `s = 3`, writes `s = 6`, yields `[0, 1, 3]` with final `6`!" }
              ],
              interactiveStep: 2
            }
          },
          {
            id: "f3",
            stepBadge: "3. Haskell mapM vs Lean",
            caption:
              "Generalized field notation lets you chain `xs.mapM f` directly on the list without parentheses — and specializing `m = Id` recovers pure mapping!",
            durationMs: 2700,
            highlightCode:
              "([1, 2, 3].mapM (fun n => (pure (n + 1) : Id Nat))) = [2, 3, 4]",
            leanCheck:
              "example : ([1, 2, 3].mapM (fun n => (pure (n + 1) : Id Nat))) = [2, 3, 4] := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell",
              toLang: "Lean 4",
              fromCode:
                "mapM :: Monad m => (a -> m b) -> [a] -> m [b]\nmapM f xs",
              toCode:
                "List.mapM [Monad m] (f : α → m β) (xs : List α) : m (List β)\nxs.mapM f",
              mappings: [
                { fromTerm: "Monad m =>", toTerm: "[Monad m]", note: "Resolved from `f`'s codomain", active: true },
                { fromTerm: "mapM f xs", toTerm: "xs.mapM f", note: "Generalized field notation!", active: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Polymorphic Traversals in Both Programs & Proof Automation",
        takeaway:
          "Parameterizing `mapM` over `[Monad m]` lets you prove traversal laws once for every `LawfulMonad` AND reuse the exact same combinator over subgoal lists in `TacticM`!",
        analogy: {
          world: "Universal Traversal Laws & Tactic-Loop Hub",
          setting:
            "Prove a property of `List.mapM` once over arbitrary `[Monad m]` and get it simultaneously for verified programs AND `MetaM`/`TacticM` goal processors.",
          icon: "scale",
          bridge: [
            { realLife: "Prove once for all m", inLean: "[].mapM f = pure []", familiar: "Generic monad lemma" },
            { realLife: "Same combinator in tactics", inLean: "goals.mapM tac", familiar: "TacticM / MetaM traversal" },
            { realLife: "Lawful specialization", inLean: "[LawfulMonad m]", familiar: "Eq-reasoning over effects" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Prove Once for Every m",
            caption:
              "Because `mapM` is polymorphic in `[Monad m]`, laws like `mapM_nil` (`[].mapM f = pure []`) hold uniformly for `Option`, `StateM`, `IO`, and `TacticM` at once!",
            durationMs: 2900,
            highlightCode:
              "example [Monad m] (f : Nat → m Nat) :\n  ([] : List Nat).mapM f = pure [] := rfl",
            leanCheck:
              "example [Monad m] (f : Nat → m Nat) : ([] : List Nat).mapM f = pure [] := rfl",
            funTip:
              "Click both buttons on the scale — `[].mapM f = pure []` holds by pure `rfl` across EVERY monad!",
            visual: {
              template: "balance-scale",
              title: "Polymorphic Traversal Law",
              leftPan: { label: "Empty Traversal", expr: "[].mapM f", badge: "Any [Monad m]" },
              rightPan: { label: "Pure Empty", expr: "pure []", badge: "Identity" },
              initialTilt: "balanced",
              stamp: "≡ rfl",
              steps: [
                {
                  id: "pm1",
                  buttonLabel: "Base (nil)",
                  leftExpr: "[].mapM f",
                  rightExpr: "pure []",
                  tilt: "balanced",
                  rule: "List.mapM_nil",
                  note: "Holds definitionally (`rfl`) for EVERY `[Monad m]` without case analysis!"
                },
                {
                  id: "pm2",
                  buttonLabel: "Step (cons)",
                  leftExpr: "(x::xs).mapM f",
                  rightExpr: "do y←f x; ...",
                  tilt: "balanced",
                  rule: "List.mapM_cons",
                  note: "Under `[LawfulMonad m]`, `mapM_cons` unfolds cleanly for inductive proofs!"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Same Combinator in Tactics",
            caption:
              "Inside Lean 4 metaprogramming, `goals.mapM processGoal` invokes this exact `List.mapM` inside `TacticM` — click each monad plug below!",
            durationMs: 2900,
            highlightCode:
              "example [Monad m] (f : Nat → m Nat) (xs : List Nat) : m (List Nat) := xs.mapM f",
            leanCheck:
              "example [Monad m] (f : Nat → m Nat) (xs : List Nat) : m (List Nat) := xs.mapM f",
            visual: {
              template: "adapter-socket",
              socketName: "List.mapM",
              socketSignature: "Shared across programs & tactics",
              callExample: "xs.mapM act",
              adapters: [
                {
                  id: "pOpt",
                  typeName: "Option",
                  instanceName: "Program Partiality",
                  behavior: "Short-circuiting verified code",
                  sampleResult: "Option (List β)",
                  available: true
                },
                {
                  id: "pTac",
                  typeName: "TacticM",
                  instanceName: "Metaprogramming",
                  behavior: "Maps a tactic action over a list of `MVarId` goals!",
                  sampleResult: "TacticM (List MVarId)",
                  available: true,
                  selected: true
                },
                {
                  id: "pMeta",
                  typeName: "MetaM",
                  instanceName: "Elaboration",
                  behavior: "Transforms arrays/lists of `Expr`s cleanly",
                  sampleResult: "MetaM (List Expr)",
                  available: true
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Unifying Code & Tactics",
            caption:
              "Unlike Coq's separate Gallina vs Ltac worlds, Lean 4 executes verified traversals and custom tactic pipelines through the exact same `List.mapM`!",
            durationMs: 2700,
            highlightCode:
              "example : [10, 20].mapM (fun n => some (n + 1)) = some [11, 21] := rfl",
            leanCheck:
              "example : [10, 20].mapM (fun n => some (n + 1)) = some [11, 21] := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "List.mapM [Monad m]",
              rootType: "One Combinator, Two Worlds",
              probe: { label: "Compare Worlds", targetBranchIndex: 1 },
              branches: [
                { ctor: "Data Effects", payload: "Option / Except / StateM", result: "Verified functional code", role: "value" },
                { ctor: "TacticM / MetaM", payload: "List MVarId → TacticM ...", result: "Custom Lean 4 tactics!", active: true, role: "proof" }
              ]
            }
          }
        ]
      }
    }
  }
];
