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
          "Instead of inventing different glue (`ok`/`andThen`) for every kind of “wrapped value”, Lean's `Monad` gives them ALL one universal coupler (`>>=`) and starter (`pure`)!",
        steps: [
          {
            id: "b1",
            caption:
              "Picture a two-track railway: the top track carries real values (`some 42`), while the bottom bypass track safely routes problems (`none` or `error`) straight to the exit!",
            durationMs: 2800,
            highlightCode: "pure 42  →  some 42",
            leanCheck: "example : (pure 42 : Option Nat) = some 42 := rfl",
            visual: {
              template: "monad-railway",
              monadName: "Option (Monad)",
              happyLabel: "Value Track (some x)",
              bypassLabel: "Empty Track (none)",
              stations: [
                { label: "pure 42", op: "wrap", status: "pass" },
                { label: "step 1", op: ">>= check", status: "active" },
                { label: "step 2", op: ">>= double", status: "idle" }
              ],
              token: { label: "42", track: "happy", atStation: 0 }
            }
          },
          {
            id: "b2",
            caption:
              "When Step 1 succeeds, `>>=` hands the unwrapped value to Step 2 — try clicking “⚡ Test Failure” below to flip the switch!",
            durationMs: 2900,
            highlightCode: "some 42 >>= (fun x => some (x * 2))  =  some 84",
            leanCheck: "example : (some 42 >>= fun x => some (x * 2)) = some 84 := rfl",
            funTip: "Flip the live track switch below to see `>>=` short-circuit!",
            visual: {
              template: "monad-railway",
              monadName: "Option (Monad)",
              happyLabel: "Value Track (some x)",
              bypassLabel: "Empty Track (none)",
              stations: [
                { label: "pure 42", op: "wrap", status: "pass" },
                { label: "step 1", op: ">>= check", status: "pass" },
                { label: "step 2", op: ">>= double", status: "active" }
              ],
              token: { label: "84", track: "happy", atStation: 2 },
              interactiveDetourAt: 1,
              detourLabel: "none"
            }
          },
          {
            id: "b3",
            caption:
              "If ANY station returns `none` (or an error in `Except`), the coupler flips the switch onto the bypass track — downstream stations snooze (`zzz skipped`) without crashing!",
            durationMs: 2800,
            highlightCode: "none >>= (fun x => some (x * 2))  =  none",
            leanCheck: "example : ((none : Option Nat) >>= fun x => some (x * 2)) = none := rfl",
            visual: {
              template: "monad-railway",
              monadName: "Option (Monad)",
              happyLabel: "Value Track (some x)",
              bypassLabel: "Empty Track (none)",
              stations: [
                { label: "pure 42", op: "wrap", status: "pass" },
                { label: "step 1", op: "failed!", status: "short-circuit" },
                { label: "step 2", op: "skipped", status: "idle" }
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
          "Java's `Optional.flatMap`, `Stream.flatMap`, and JS's `Promise.then` all repeat the same pattern without a shared interface. Lean's `Monad` IS that shared interface!",
        steps: [
          {
            id: "o1",
            caption:
              "In OOP, `Optional.of`/`flatMap`, `CompletableFuture.completedFuture`/`thenCompose`, and `Result.ok`/`andThen` all have different names and no common interface.",
            durationMs: 2800,
            highlightCode: "class Monad (m : Type → Type) where\n  pure : α → m α\n  bind : m α → (α → m β) → m β",
            leanCheck: "example : (pure 5 : Option Nat) >>= (fun x => pure (x + 1)) = some 6 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4 Monad",
              fromCode: "Optional.of(x).flatMap(f)\nPromise.resolve(x).then(f)\nResult.ok(x).andThen(f)",
              toCode: "pure x >>= f   -- works for Option, Except, IO, State!",
              mappings: [
                { fromTerm: "of / resolve / ok", toTerm: "pure", note: "Lift plain value into wrapper", active: true },
                { fromTerm: "flatMap / then / andThen", toTerm: "bind (>>=)", note: "Chain step + short-circuit!", active: true }
              ],
              insightBanner: "One shared `Monad` interface = write chaining helpers ONCE for every container!"
            }
          },
          {
            id: "o2",
            caption:
              "Watch `Except String` on the exact same railway: `>>=` propagates errors automatically like `try/catch`, while staying 100% type-safe and explicit!",
            durationMs: 2800,
            highlightCode: "Except.error \"bad\" >>= f  =  Except.error \"bad\"",
            leanCheck: "example : (Except.error \"bad\" : Except String Nat) >>= (fun x => pure (x + 1)) = Except.error \"bad\" := rfl",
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
              token: { label: "error \"div0\"", track: "bypass", atStation: 2 }
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Lean's `Monad` Type Class (`pure` & `>>=` Built on `Applicative`)",
        takeaway:
          "Same `Monad` hierarchy as modern Haskell (`Functor` → `Applicative` → `Monad`), with `pure` + `bind` (`>>=`) and rich `do`-notation sugar!",
        steps: [
          {
            id: "f1",
            caption:
              "Just like Haskell's AMP hierarchy, Lean overloads `pure` and `>>=` via the `Monad` typeclass — no separate `return` keyword needed (Lean's `return` inside `do` calls `pure`).",
            durationMs: 2800,
            highlightCode: "pure : α → m α   |   (>>=) : m α → (α → m β) → m β",
            leanCheck: "def addM [Monad m] (mx my : m Nat) : m Nat := mx >>= fun x => my >>= fun y => pure (x + y)\nexample : addM (some 2) (some 3) = some 5 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell",
              toLang: "Lean 4",
              fromCode: "class Applicative m => Monad m where\n  (>>=) :: m a -> (a -> m b) -> m b",
              toCode: "class Monad (m : Type u → Type v) extends Applicative m, Bind m",
              mappings: [
                { fromTerm: "Monad m => ...", toTerm: "[Monad m]", note: "Square-bracket instance synthesis", active: true },
                { fromTerm: "pure / (>>=)", toTerm: "pure / (>>=)", note: "Exact same operators!", active: true }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Notice `Bind` is its own class in Lean (`[Bind m]`), and `Monad` extends both `Applicative` and `Bind` — plus `LawfulMonad` holds the 3 monad laws as actual proofs!",
            durationMs: 2700,
            highlightCode: "LawfulMonad Option   -- monad laws checked by kernel!",
            leanCheck: "#synth LawfulMonad Option",
            visual: {
              template: "monad-railway",
              monadName: "LawfulMonad m",
              happyLabel: "pure x >>= f  ≡  f x",
              bypassLabel: "Effect / Failure channel",
              stations: [
                { label: "pure x", op: "unit", status: "pass" },
                { label: ">>= f", op: "bind", status: "pass" },
                { label: ">>= g", op: "assoc ✓", status: "active" }
              ],
              token: { label: "Lawful ✓", track: "happy", atStation: 2 }
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Typeclass-Driven Monads + Verified `LawfulMonad`",
        takeaway:
          "Lean 4 makes `Monad` a first-class Prelude typeclass (`[Monad m]`) powering both programming and metaprogramming (`MetaM`/`TacticM`), with an accompanying `LawfulMonad` class for proving laws.",
        steps: [
          {
            id: "p1",
            caption:
              "Lean's own tactic & elaboration engine (`TacticM`, `MetaM`, `CoreM`) is built on this exact `[Monad m]` typeclass — learn it once for both programs and custom tactics!",
            durationMs: 2800,
            highlightCode: "[Monad m]  powers Option, Except, IO, MetaM, TacticM!",
            leanCheck: "#synth Monad Option\n#synth LawfulMonad Option",
            visual: {
              template: "inductive-tree",
              rootLabel: "class Monad (m : Type u → Type v)",
              rootType: "Typeclass Synthesis",
              branches: [
                { ctor: "Option / Except", payload: "Partiality & errors", result: "Program logic", active: true, role: "value" },
                { ctor: "StateM / IO", payload: "Effects & state", result: "Compiled apps", role: "effect" },
                { ctor: "MetaM / TacticM", payload: "Proof state monads", result: "Custom Lean 4 tactics!", active: true, role: "proof" }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "Unlike Coq where `Monad` lives in external libraries (ExtLib/Stdpp), `Monad` and `LawfulMonad` are standardized in Lean's core `Init` library.",
            durationMs: 2600,
            highlightCode: "LawfulMonad.pure_bind : pure x >>= f = f x",
            leanCheck: "example (x : Nat) (f : Nat → Option Nat) : (pure x >>= f) = f x := by simp",
            visual: {
              template: "monad-railway",
              monadName: "LawfulMonad",
              happyLabel: "bind_assoc & pure_bind",
              bypassLabel: "Error / None short-circuit",
              stations: [
                { label: "pure x", op: "left id", status: "pass" },
                { label: ">>= f", op: "right id", status: "pass" },
                { label: "by simp", op: "proved!", status: "active" }
              ],
              token: { label: "rfl / simp", track: "happy", atStation: 2 }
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
          "`mapM` walks down a list applying a function to each item — and depending on which engine you plug in, the SAME `mapM` can stop on missing data, track a running total, OR keep a diary log!",
        steps: [
          {
            id: "b1",
            caption:
              "Ordinary `map` transforms `[1, 2, 3]` into `[2, 4, 6]` with no side tracking. `mapM` upgrades it to run on ANY monad railway!",
            durationMs: 2600,
            highlightCode: "mapM : [Monad m] → (α → m β) → List α → m (List β)",
            leanCheck: "#check @List.mapM",
            visual: {
              template: "monad-railway",
              monadName: "mapM over [2, 4, 6]",
              happyLabel: "Process each item",
              bypassLabel: "Stop early if any fails",
              stations: [
                { label: "item 2", op: "f 2", status: "pass" },
                { label: "item 4", op: "f 4", status: "active" },
                { label: "item 6", op: "f 6", status: "idle" }
              ],
              token: { label: "2, 4", track: "happy", atStation: 1 }
            }
          },
          {
            id: "b2",
            caption:
              "Plug in an `Option` function (maybe fails): if every item succeeds you get `some [...]`; if ONE fails, `mapM` exits immediately with `none`!",
            durationMs: 2800,
            highlightCode: "[2, 3, 4].mapM onlyEven  =  none",
            leanCheck: "def onlyEven (n : Nat) : Option Nat := if n % 2 == 0 then some n else none\nexample : [2, 3, 4].mapM onlyEven = none := rfl",
            visual: {
              template: "monad-railway",
              monadName: "mapM with Option",
              happyLabel: "All even → some [...]",
              bypassLabel: "Odd found → none!",
              stations: [
                { label: "2 (even)", op: "some 2", status: "pass" },
                { label: "3 (odd!)", op: "none!", status: "short-circuit" },
                { label: "4", op: "skipped", status: "idle" }
              ],
              token: { label: "none", track: "bypass", atStation: 2 }
            }
          },
          {
            id: "b3",
            caption:
              "Plug in a `State` counter instead — the EXACT same `mapM` now threads a running sum across the list without rewriting a single line of `mapM`!",
            durationMs: 2800,
            highlightCode: "Same mapM → works for Option, Except, State, WithLog!",
            leanCheck: "def onlyEven2 (n : Nat) : Option Nat := if n % 2 == 0 then some n else none\nexample : [2, 4, 6].mapM onlyEven2 = some [2, 4, 6] := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "One `mapM` definition",
              rootType: "Polymorphic in [Monad m]",
              branches: [
                { ctor: "m = Option", payload: "fail-fast lookup", result: "Option (List β)", active: true, role: "value" },
                { ctor: "m = State Nat", payload: "running counter", result: "State Nat (List β)", active: true, role: "effect" },
                { ctor: "m = WithLog", payload: "audit diary", result: "WithLog (List β)", active: true, role: "proof" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Write One Loop Strategy, Plug In Any Effect Context",
        takeaway:
          "In OOP you rewrite list traversal separately for `async`/`await`, `Optional`, `try/catch`, and stateful loops. `[Monad m]` lets `mapM` work across ALL of them automatically!",
        steps: [
          {
            id: "o1",
            caption:
              "In TypeScript/Java, `Promise.all(xs.map(f))`, nullable fail-fast loops, and stateful accumulators are 3 totally separate functions. In Lean, all 3 are just `xs.mapM f`!",
            durationMs: 2900,
            highlightCode: "xs.mapM f   -- f's return type chooses the effect!",
            leanCheck: "def halfEven (n : Nat) : Option Nat := if n % 2 == 0 then some (n / 2) else none\nexample : [2, 4, 6].mapM halfEven = some [1, 2, 3] := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java",
              toLang: "Lean 4 `mapM`",
              fromCode: "Promise.all(xs.map(asyncFn))   // async only\nmapOrNull(xs, nullableFn)      // null only\nmapWithLog(xs, loggingFn)      // log only",
              toCode: "xs.mapM asyncFn     -- IO\nxs.mapM nullableFn  -- Option\nxs.mapM loggingFn   -- WithLog",
              mappings: [
                { fromTerm: "3 separate utilities", toTerm: "1 polymorphic `mapM`", note: "Return type of `f` picks the Monad!", active: true }
              ],
              insightBanner: "Dependency injection at the type-system level — zero boilerplate!"
            }
          },
          {
            id: "o2",
            caption:
              "Lean inspects the return type of `f` (e.g., `Option Nat` vs `Except String Nat`) and automatically wires in the matching `Monad` instance at compile time.",
            durationMs: 2700,
            highlightCode: "[2, 4, 6].mapM halfEven  =  some [1, 2, 3]",
            leanCheck: "def halfEven2 (n : Nat) : Option Nat := if n % 2 == 0 then some (n / 2) else none\nexample : [2, 4, 6].mapM halfEven2 = some [1, 2, 3] := rfl",
            visual: {
              template: "monad-railway",
              monadName: "Auto-synthesized [Monad Option]",
              happyLabel: "some [1, 2, 3]",
              bypassLabel: "none",
              stations: [
                { label: "2 → 1", op: "some 1", status: "pass" },
                { label: "4 → 2", op: "some 2", status: "pass" },
                { label: "6 → 3", op: "some 3", status: "active" }
              ],
              token: { label: "[1, 2, 3]", track: "happy", atStation: 2 }
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Just Like Haskell's `mapM` / `traverse` — Strict & Dot-Callable",
        takeaway:
          "Lean's `List.mapM` works just like Haskell's `mapM`, with strict left-to-right sequencing and ergonomic method-dot syntax `xs.mapM f`!",
        steps: [
          {
            id: "f1",
            caption:
              "Familiar signature: `mapM [Monad m] (f : α → m β) : List α → m (List β)` — typeclass synthesis selects `Option`, `Except`, `StateM`, or `Id` from `f`'s return type.",
            durationMs: 2800,
            highlightCode: "[2, 4, 6].mapM (fun n => some (n / 2))",
            leanCheck: "example : [2, 4, 6].mapM (fun n => if n % 2 == 0 then some (n / 2) else none) = some [1, 2, 3] := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell",
              toLang: "Lean 4",
              fromCode: "mapM :: Monad m => (a -> m b) -> [a] -> m [b]\nmapM f xs",
              toCode: "List.mapM [Monad m] (f : α → m β) (xs : List α) : m (List β)\nxs.mapM f",
              mappings: [
                { fromTerm: "Monad m =>", toTerm: "[Monad m]", note: "Resolved from `f`'s codomain", active: true },
                { fromTerm: "mapM f xs", toTerm: "xs.mapM f", note: "Generalized field notation!", active: true }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Because Lean is strict, `StateM` and `WithLog` traversals evaluate left-to-right predictably without thunk buildup!",
            durationMs: 2600,
            highlightCode: "StateM σ α  =  σ → α × σ",
            leanCheck: "def sumStep (x : Nat) : StateM Nat Nat := do\n  let s ← get\n  set (s + x)\n  pure s\nexample : (([1, 2, 3].mapM sumStep).run 0) = ([0, 1, 3], 6) := rfl",
            visual: {
              template: "monad-railway",
              monadName: "mapM with StateM Nat",
              happyLabel: "Output list [0, 1, 3]",
              bypassLabel: "Threaded state σ: 0 → 1 → 3 → 6",
              stations: [
                { label: "+1 (s=0)", op: "emit 0", status: "pass" },
                { label: "+2 (s=1)", op: "emit 1", status: "pass" },
                { label: "+3 (s=3)", op: "emit 3, s=6", status: "active" }
              ],
              token: { label: "([0,1,3], 6)", track: "happy", atStation: 2 }
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Polymorphic Traversals in Both Programs & Proof Automation",
        takeaway:
          "Writing generic `[Monad m]` traversals like `mapM` lets you prove lemmas once (over any `LawfulMonad m`) and reuse the same idiom inside `MetaM`/`TacticM` metaprograms!",
        steps: [
          {
            id: "p1",
            caption:
              "Because `mapM` is parameterized over `[Monad m]`, you can prove algebraic laws like `mapM_nil` or `mapM_append` generically for every `LawfulMonad` at once!",
            durationMs: 2800,
            highlightCode: "theorem mapM_nil [Monad m] : [].mapM f = pure [] := rfl",
            leanCheck: "example [Monad m] (f : Nat → m Nat) : ([] : List Nat).mapM f = pure [] := rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "Generic proof over any [Monad m]",
              hypotheses: [
                { name: "inst", type: "Monad m", used: true },
                { name: "f", type: "α → m β", used: true }
              ],
              tactic: { name: "rfl", note: "Holds for Option, StateM, IO, MetaM… simultaneously!", active: true },
              goals: [{ expr: "[].mapM f = pure []  ✓", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "In Lean 4 metaprogramming, `goals.mapM processGoal` uses the exact same `List.mapM` inside `TacticM` to transform a list of proof subgoals!",
            durationMs: 2700,
            highlightCode: "goals.mapM (fun g => ...) : TacticM (List _)",
            leanCheck: "#check @List.mapM",
            visual: {
              template: "inductive-tree",
              rootLabel: "List.mapM [Monad m]",
              rootType: "Reusable in Proofs & Tactics",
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
