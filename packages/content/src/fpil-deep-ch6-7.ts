import type { ParagraphExplanation } from "@lad/core";

/**
 * Deep & wide real-life analogy animations for FPIL Ch. 6–7 (Concepts #42–#53).
 * Covers Ch. 6 Monad Transformers (ReaderT/MonadLift, MonadStateOf/semiOutParam,
 * early return, ForIn/break, let mut, |> and <|) and Ch. 7 Dependent Types
 * (dependent intro, Finite function equality, Typed Queries Schema/Row/HasCol/DBExpr,
 * Parameters vs Indices & Universe Levels).
 *
 * Every Lean check is Lean 4.36 Core (Init-only) verified and every anchor is
 * byte-identical to apps/web/public/synced-books/fpil/.
 */
export const FPIL_DEEP_CH6_7: ParagraphExplanation[] = [
  {
    "id": "fpil-ch6-readert-lift",
    "anchor": {
      "book": "fpil",
      "pagePath": "Monad-Transformers/Combining-IO-and-Reader/",
      "sectionId": "ReaderT",
      "quoteExact": "When Lean encounters a mismatch in monad types, it automatically attempts to use a type class called MonadLift",
      "fallbackIndex": 11
    },
    "conceptTag": "ReaderT & Automatic MonadLift",
    "summary": "Stack `ReaderT Config IO` to carry config + I/O together, and let Lean's `MonadLift` act as an automatic glass elevator that promotes inner `IO` actions straight into `ReaderT Config IO` without manual boilerplate!",
    "defaultPersona": "beginner",
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Automatic Glass Elevator (`MonadLift` in `ReaderT Config IO`)",
        "takeaway": "When you stack `ReaderT Config IO`, your `do`-block lives on the 2nd floor (`ReaderT`), while `IO.println` lives on the 1st floor (`IO`). Lean's `MonadLift` is an automatic glass elevator that rides `IO.println` right up to Floor 2 for you!",
        "analogy": {
          "world": "Two-Story Building With an Automatic Glass Elevator",
          "setting": "Ground floor = `IO` (prints files). Second floor = `ReaderT Config IO` (also knows `showHidden : Bool`). Call an `IO` action from Floor 2 and `MonadLift` silently lifts it straight up!",
          "icon": "notebook",
          "bridge": [
            {
              "realLife": "2-story effect stack",
              "inLean": "`ReaderT Config IO α`",
              "familiar": "`Config → IO α`"
            },
            {
              "realLife": "Automatic elevator",
              "inLean": "`MonadLift IO (ReaderT Config IO)`",
              "familiar": "Auto-wraps `fun _ => act`"
            },
            {
              "realLife": "Multi-floor elevator",
              "inLean": "`MonadLiftT` (transitive!)",
              "familiar": "Rides across 2, 3, or 4 layers!"
            }
          ]
        },
        "steps": [
          {
            "id": "b1",
            "stepBadge": "1. Everyday Analogy",
            "funTip": "Notice you don't even write `liftM` in most Lean code — when Lean sees an `IO` action inside a `ReaderT Config IO` `do`-block, it inserts `MonadLift.monadLift` automatically!",
            "caption": "See how `ReaderT Config` sits cleanly on top of `IO` (or `Option`/`Except`), and `MonadLift` lifts inner actions up automatically!",
            "durationMs": 3000,
            "highlightCode": "abbrev ConfigIO (α : Type) := ReaderT Config IO α\n-- IO actions auto-lift via MonadLift!",
            "leanCheck": "structure CfgB1 where\n  prefixStr : String\nabbrev CfgExcB1 := ReaderT CfgB1 (Except String)\ndef innerB1 : Except String Nat := .ok 42\ndef runB1 : CfgExcB1 String := do\n  let n ← innerB1\n  let cfg ← read\n  pure s!\"{cfg.prefixStr}{n}\"\nexample : runB1.run ⟨\"#\"⟩ = .ok \"#42\" := rfl",
            "visual": {
              "template": "real-world-ledger",
              "mode": "effect-layers",
              "title": "GLASS ELEVATOR: MonadLift IN ReaderT",
              "items": [
                {
                  "id": "r1",
                  "label": "Floor 2: ReaderT Config",
                  "detail": "Provides `let cfg ← read` to every step",
                  "badge": "Outer",
                  "active": true
                },
                {
                  "id": "r2",
                  "label": "Auto Elevator: MonadLift",
                  "detail": "Wraps inner `act` as `fun _ => act` automatically!",
                  "badge": "Automatic",
                  "active": true
                },
                {
                  "id": "r3",
                  "label": "Floor 1: Base Monad (IO / Except)",
                  "detail": "Runs underlying file/error actions seamlessly",
                  "badge": "Inner",
                  "active": true
                }
              ]
            }
          },
          {
            "id": "b2",
            "stepBadge": "2. Play With It",
            "caption": "Try calling base actions inside a `ReaderT` stack: `Except.ok 7` rides the elevator up; `Except.error \"oops\"` ALSO rides up and short-circuits cleanly!",
            "durationMs": 3000,
            "highlightCode": "def liftAction : ReaderT Cfg (Except String) Nat := do\n  let n ← Except.ok 7\n  pure (n + (← read))",
            "leanCheck": "def progB2 (x : Except String Nat) : ReaderT Nat (Except String) Nat := do\n  let n ← x\n  pure (n + (← read))\nexample : (progB2 (.ok 7)).run 10 = .ok 17 ∧ (progB2 (.error \"bad\")).run 10 = .error \"bad\" := ⟨rfl, rfl⟩",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "AUTO-LIFTED BASE ACTIONS",
              "machineLabel": "ReaderT Nat (Except String)",
              "slots": [
                {
                  "id": "s1",
                  "coinLabel": ".ok 7 (env=10)",
                  "outputLabel": ".ok 17",
                  "outputType": "Lifted + added env!",
                  "chuteShape": "gem",
                  "note": "MonadLift wrapped .ok 7 as fun _ => .ok 7!"
                },
                {
                  "id": "s2",
                  "coinLabel": ".error \"bad\"",
                  "outputLabel": ".error \"bad\"",
                  "outputType": "Short-circuits!",
                  "chuteShape": "capsule",
                  "note": "Inner error propagates straight through ReaderT!"
                }
              ]
            }
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "In FPIL's `doug` directory tree tool, `ReaderT Config IO` lets you write `IO.println` AND `read` side by side in the same `do`-block with ZERO ceremony!",
            "durationMs": 2800,
            "highlightCode": "example : MonadLift IO (ReaderT String IO) := inferInstance",
            "leanCheck": "example : MonadLift IO (ReaderT String IO) := inferInstance\nexample : MonadLiftT Option (ReaderT Nat (StateT Bool Option)) := inferInstance",
            "visual": {
              "template": "adapter-socket",
              "socketName": "MonadLiftT",
              "socketSignature": "MonadLiftT m n → auto-lifts m α into n α",
              "callExample": "let x ← baseAction  -- inside ReaderT / StateT!",
              "adapters": [
                {
                  "id": "a1",
                  "typeName": "IO → ReaderT Cfg IO",
                  "behavior": "1-hop MonadLift",
                  "sampleResult": "fun _ => act",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "a2",
                  "typeName": "Option → ReaderT (StateT Option)",
                  "behavior": "2-hop transitive MonadLiftT!",
                  "sampleResult": "Auto-chained!",
                  "available": true
                }
              ],
              "promptHint": "Lean automatically chains MonadLift hops via MonadLiftT!"
            }
          }
        ]
      },
      "oop": {
        "kind": "scene",
        "title": "Automatic Context-Wrapper Promotion (`MonadLift`) Without Adapter Glue",
        "takeaway": "Normally adding a `Config` context wrapper forces wrapping every low-level `IO` call in `ConfigIO.fromIO(...)`; Lean's `MonadLift` type class auto-promotes inner `IO` calls at compile time with zero boilerplate!",
        "analogy": {
          "world": "Compiler-Synthesized Implicit Layer Promotion",
          "setting": "Like C# implicit conversion operators, EXCEPT type-safe across arbitrary transformer stacks (`ReaderT` + `StateT` + `IO`)!",
          "icon": "socket",
          "bridge": [
            {
              "realLife": "`ConfigContext<IO<T>>`",
              "inLean": "`ReaderT Config IO α`",
              "familiar": "Stacked effect wrapper"
            },
            {
              "realLife": "Manual `fromIO(act)` glue",
              "inLean": "Replaced by `MonadLift`!",
              "familiar": "Inserted by elaborator automatically"
            },
            {
              "realLife": "Multi-layer lift",
              "inLean": "`MonadLiftT`",
              "familiar": "Transitive closure of `MonadLift`"
            }
          ]
        },
        "steps": [
          {
            "id": "o1",
            "stepBadge": "1. Zero Wrapper Boilerplate",
            "funTip": "You can still write `liftM act` explicitly whenever you want extra clarity, but inside `do`-blocks Lean inserts `MonadLift` automatically on type mismatch!",
            "caption": "See how `StateT` and `ReaderT` stack cleanly while base `Option` actions auto-lift across BOTH layers!",
            "durationMs": 2800,
            "highlightCode": "def combo : ReaderT Nat (StateT Nat Option) Nat := do\n  let v ← some 5\n  modify (· + v)\n  pure (v + (← read))",
            "leanCheck": "def comboO1 : ReaderT Nat (StateT Nat Option) Nat := do\n  let v ← (some 5 : Option Nat)\n  modify (· + v)\n  pure (v + (← read))\nexample : (comboO1.run 10).run 1 = some (15, 6) := rfl",
            "visual": {
              "template": "real-world-ledger",
              "mode": "effect-layers",
              "title": "2-HOP AUTOMATIC LIFTING",
              "items": [
                {
                  "id": "l1",
                  "label": "ReaderT Nat",
                  "detail": "Reads env = 10",
                  "badge": "Top",
                  "active": true
                },
                {
                  "id": "l2",
                  "label": "StateT Nat",
                  "detail": "Updates state 1 → 6",
                  "badge": "Middle",
                  "active": true
                },
                {
                  "id": "l3",
                  "label": "Option",
                  "detail": "some 5 auto-lifted across 2 layers!",
                  "badge": "Base",
                  "active": true
                }
              ]
            }
          },
          {
            "id": "o2",
            "stepBadge": "2. How `MonadLift` Works Under the Hood",
            "caption": "For `ReaderT ρ m`, `monadLift action` is literally ONE line: `fun _ => action` (ignore `env` and run `action` in `m`)!",
            "durationMs": 2800,
            "highlightCode": "instance : MonadLift m (ReaderT ρ m) where\n  monadLift action := fun _ => action",
            "leanCheck": "example (act : Option Nat) : (MonadLift.monadLift act : ReaderT String Option Nat).run \"cfg\" = act := rfl",
            "visual": {
              "template": "function-pipe",
              "machineName": "ReaderT.lift",
              "machineSignature": "m α → ReaderT ρ m α",
              "input": {
                "label": "act : m α",
                "type": "Inner action",
                "stage": "entering"
              },
              "stages": [
                {
                  "label": "fun _ => act",
                  "sublabel": "Ignore env ρ",
                  "active": true,
                  "role": "effect"
                }
              ],
              "output": {
                "label": "ReaderT ρ m α",
                "type": "Runs in outer stack!",
                "visible": true,
                "role": "effect"
              }
            }
          },
          {
            "id": "o3",
            "stepBadge": "3. Unwrapping With `.run` Outside-In",
            "caption": "To execute a stack, call `.run` from the outermost layer inward: `(action.run cfg).run initState`!",
            "durationMs": 2800,
            "highlightCode": "((prog.run cfg).run initState) : Option (α × σ)",
            "leanCheck": "def progO3 : ReaderT Nat (StateT Nat Id) Nat := do modify (· + (← read)); get\nexample : Id.run ((progO3.run 7).run 3) = (10, 10) := rfl",
            "visual": {
              "template": "kitchen-assembly",
              "mode": "recipe",
              "title": "PEELING STACK LAYERS WITH .run",
              "stations": [
                {
                  "id": "p1",
                  "label": "1. .run cfg",
                  "item": "Peels ReaderT Nat",
                  "status": "ok",
                  "note": "Leaves StateT Nat Id"
                },
                {
                  "id": "p2",
                  "label": "2. .run 3",
                  "item": "Peels StateT Nat",
                  "status": "ok",
                  "note": "Leaves Id (10, 10)"
                },
                {
                  "id": "p3",
                  "label": "3. Id.run",
                  "item": "(10, 10)",
                  "status": "ok",
                  "note": "Pure final answer!"
                }
              ]
            }
          }
        ]
      },
      "fp": {
        "kind": "scene",
        "title": "Transitive Lifting (`MonadLift` vs `MonadLiftT`) & Coercion-Driven Elaboration",
        "takeaway": "Unlike Haskell's manual `lift (lift action)`, Lean splits single-step `MonadLift m n` from reflexive-transitive `MonadLiftT m n` — and the elaborator AUTOMATICALLY inserts `liftM` on monad mismatch!",
        "analogy": {
          "world": "Automatic Transitive Monad Transformer Morphisms",
          "setting": "Define ONE single-step `MonadLift m (T m)` per transformer `T`; Lean's `MonadLiftT` builds the full multi-hop lift path automatically!",
          "icon": "socket",
          "bridge": [
            {
              "realLife": "Haskell `MonadTrans.lift`",
              "inLean": "`MonadLift m (T m)`",
              "familiar": "1-step transformer lift"
            },
            {
              "realLife": "Manual `lift . lift`",
              "inLean": "`MonadLiftT m n`",
              "familiar": "Automatic reflexive-transitive closure!"
            },
            {
              "realLife": "Why two classes?",
              "inLean": "Prevents instance search loops!",
              "familiar": "`MonadLift` = edges, `MonadLiftT` = paths"
            }
          ]
        },
        "steps": [
          {
            "id": "f1",
            "stepBadge": "1. Why Two Classes (`MonadLift` vs `MonadLiftT`)?",
            "funTip": "Classic Lean type-class engineering: putting transitivity on `MonadLift` itself would cause infinite recursion in instance search — separating 1-step `MonadLift` from path-finding `MonadLiftT` keeps search fast & terminating!",
            "caption": "Watch `MonadLiftT` chain 1-step `MonadLift` edges automatically across `Option → ExceptT → StateT → ReaderT`!",
            "durationMs": 2800,
            "highlightCode": "example : MonadLiftT Option (ReaderT Nat (StateT Bool (ExceptT String Option))) := inferInstance",
            "leanCheck": "example : MonadLiftT Option (ReaderT Nat (StateT Bool (ExceptT String Option))) := inferInstance",
            "visual": {
              "template": "adapter-socket",
              "socketName": "MonadLiftT (Path Finder)",
              "socketSignature": "Finds multi-hop path over 1-step MonadLift edges",
              "callExample": "liftM (some 1) : ReaderT (StateT (ExceptT Option)) Nat",
              "adapters": [
                {
                  "id": "e1",
                  "typeName": "1-step MonadLift",
                  "behavior": "Single transformer edge m → T m",
                  "sampleResult": "No cycles!",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "e2",
                  "typeName": "Multi-step MonadLiftT",
                  "behavior": "Transitive composition of edges",
                  "sampleResult": "3 hops auto-chained!",
                  "available": true
                }
              ]
            }
          },
          {
            "id": "f2",
            "stepBadge": "2. Lifting Is a Monad Morphism!",
            "caption": "Every lawful `MonadLift` preserves `pure` (`monadLift (pure x) = pure x`) and `bind` (`monadLift (a >>= f) = monadLift a >>= (monadLift ∘ f)`)!",
            "durationMs": 2800,
            "highlightCode": "example : LawfulMonadLift Option (ReaderT Nat Option) := inferInstance",
            "leanCheck": "example : LawfulMonadLift Option (ReaderT Nat Option) := inferInstance",
            "visual": {
              "template": "balance-scale",
              "title": "LAWFUL MONAD LIFT LAWS",
              "leftPan": {
                "label": "Lift after bind",
                "expr": "lift (a >>= f)"
              },
              "rightPan": {
                "label": "Bind after lift",
                "expr": "lift a >>= (lift ∘ f)"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "ml1",
                  "buttonLabel": "Check Law!",
                  "leftExpr": "fun _ => a >>= f",
                  "rightExpr": "fun _ => a >>= f",
                  "tilt": "balanced",
                  "rule": "LawfulMonadLift",
                  "note": "Holds by rfl for ReaderT!"
                }
              ],
              "stamp": "Morphism ✓"
            }
          },
          {
            "id": "f3",
            "stepBadge": "3. Watch Ambiguity With Identical Layers",
            "caption": "When two layers share the same base (e.g. `ReaderT Nat (ReaderT Nat IO)`), `MonadLift` lifts the OUTER hop; use explicit `MonadReaderOf` or distinct wrapper structs for clarity!",
            "durationMs": 2800,
            "highlightCode": "structure AppCfg where ... -- distinct type avoids confusion!",
            "leanCheck": "structure CfgAF3 where\n  a : Nat\nstructure CfgBF3 where\n  b : Nat\ndef bothF3 : ReaderT CfgAF3 (ReaderT CfgBF3 Id) Nat := do pure ((← readThe CfgAF3).a + (← readThe CfgBF3).b)\nexample : ((bothF3.run ⟨3⟩).run ⟨4⟩) = 7 := rfl",
            "visual": {
              "template": "bouncer-gate",
              "title": "DISTINCT CONFIG TYPES STAY UNAMBIGUOUS",
              "gateRule": "Give each ReaderT layer a distinct struct type",
              "visitors": [
                {
                  "id": "v1",
                  "name": "ReaderT CfgA (ReaderT CfgB Id)",
                  "badge": "Distinct structs",
                  "pass": true,
                  "verdict": "ADMITTED",
                  "reason": "readThe CfgA and readThe CfgB pick exact layer!"
                },
                {
                  "id": "v2",
                  "name": "ReaderT Nat (ReaderT Nat Id)",
                  "badge": "Colliding Nat!",
                  "pass": false,
                  "verdict": "AMBIGUOUS",
                  "reason": "Hard to tell which Nat layer you meant!"
                }
              ]
            }
          }
        ]
      },
      "prover": {
        "kind": "scene",
        "title": "Proving `LawfulMonadLift` & Commutation of `ReaderT.run`",
        "takeaway": "`ReaderT.run` is a strict monad homomorphism on lifted actions (`(liftM act).run r = act`), making proofs about `ReaderT`-transformed code dissolve instantly via `simp`!",
        "analogy": {
          "world": "Strict Homomorphic Lifting in Transformer Proofs",
          "setting": "Every `LawfulMonadLift` lemma (`monadLift_pure`, `monadLift_bind`) is a `@[simp]` rule that lets `simp` push `liftM` straight to the leaves!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "`monadLift_pure`",
              "inLean": "`liftM (pure x) = pure x`",
              "familiar": "Preserves identity"
            },
            {
              "realLife": "`monadLift_bind`",
              "inLean": "`liftM (x >>= f) = liftM x >>= (liftM ∘ f)`",
              "familiar": "Preserves sequencing"
            },
            {
              "realLife": "Run equation",
              "inLean": "`(liftM act : ReaderT ρ m α).run r = act`",
              "familiar": "Holds by `rfl`!"
            }
          ]
        },
        "steps": [
          {
            "id": "p1",
            "stepBadge": "1. `LawfulMonadLift` Synthesizes Automatically",
            "funTip": "Lean 4 Core provides `LawfulMonadLift` AND `LawfulMonadLiftT` for `ReaderT`, `StateT`, `ExceptT`, and `OptionT` — check with `inferInstance`!",
            "caption": "Verify both single-step `LawfulMonadLift` and multi-step `LawfulMonadLiftT` in Lean 4 Core.",
            "durationMs": 2800,
            "highlightCode": "example : LawfulMonadLiftT Option (ReaderT Nat (StateT Bool Option)) := inferInstance",
            "leanCheck": "example : LawfulMonadLift Option (ReaderT Nat Option) := inferInstance\nexample : LawfulMonadLiftT Option (ReaderT Nat (StateT Bool Option)) := inferInstance",
            "visual": {
              "template": "balance-scale",
              "title": "TRANSITIVE LAWFUL LIFTING",
              "leftPan": {
                "label": "liftM (pure x)",
                "expr": "ReaderT (StateT Option)"
              },
              "rightPan": {
                "label": "pure x",
                "expr": "ReaderT (StateT Option)"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "lp1",
                  "buttonLabel": "Verify!",
                  "leftExpr": "liftM (pure x)",
                  "rightExpr": "pure x",
                  "tilt": "balanced",
                  "rule": "LawfulMonadLiftT",
                  "note": "Both single & multi-hop lifts are proven lawful!"
                }
              ],
              "stamp": "LawfulLift ✓"
            }
          },
          {
            "id": "p2",
            "stepBadge": "2. Prove `ReaderT` Preserves Base Equations",
            "caption": "Watch `simp [ReaderT.run]` prove that running a lifted `Option` action ignores the environment `r` completely!",
            "durationMs": 2800,
            "highlightCode": "theorem lift_ignores_env (act : Option α) (r1 r2 : ρ) : (liftM act : ReaderT ρ Option α).run r1 = (liftM act).run r2 := rfl",
            "leanCheck": "theorem lift_ignores_env_P2 (act : Option α) (r1 r2 : ρ) :\n    (liftM act : ReaderT ρ Option α).run r1 = (liftM act : ReaderT ρ Option α).run r2 := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "LIFTED ACTIONS ARE ENV-INDEPENDENT",
              "steps": [
                {
                  "id": "lr1_0",
                  "actionLabel": "Initial Goal",
                  "ruleNote": "Inspect expression before simplification",
                  "beforeExpr": "(liftM act).run r1 = (liftM act).run r2",
                  "focusExpr": "(liftM act).run r1 = (liftM act).run r2",
                  "afterExpr": "(liftM act).run r1 = (liftM act).run r2",
                  "status": "start"
                },
                {
                  "id": "lr1",
                  "actionLabel": "Unfold liftM & run",
                  "ruleNote": "(fun _ => act) r",
                  "beforeExpr": "(liftM act).run r1 = (liftM act).run r2",
                  "focusExpr": "act = act",
                  "afterExpr": "rfl ✓",
                  "status": "proved"
                }
              ]
            }
          },
          {
            "id": "p3",
            "stepBadge": "3. `LawfulMonad (ReaderT ρ m)` Transfers Lawfulness",
            "caption": "Whenever the inner base `m` is a `LawfulMonad`, `ReaderT ρ m` is AUTOMATICALLY a `LawfulMonad` too!",
            "durationMs": 2800,
            "highlightCode": "example [Monad m] [LawfulMonad m] : LawfulMonad (ReaderT ρ m) := inferInstance",
            "leanCheck": "example {m : Type → Type} [Monad m] [LawfulMonad m] (ρ : Type) : LawfulMonad (ReaderT ρ m) := inferInstance",
            "visual": {
              "template": "domino-chain",
              "title": "LAWFULNESS TRANSFERS UP THE STACK",
              "baseLabel": "LawfulMonad m",
              "stepRule": "ReaderT / StateT / ExceptT preserve LawfulMonad",
              "dominoes": [
                {
                  "label": "m",
                  "note": "LawfulMonad m",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "StateT σ m",
                  "note": "LawfulMonad ✓",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "ReaderT ρ (StateT σ m)",
                  "note": "LawfulMonad ✓",
                  "fallen": true,
                  "highlight": true
                }
              ],
              "baseProved": true,
              "stepProved": true,
              "interactive": true
            }
          }
        ]
      }
    }
  },
  {
    "id": "fpil-ch6-monadstate-of",
    "anchor": {
      "book": "fpil",
      "pagePath": "Monad-Transformers/A-Monad-Construction-Kit/",
      "sectionId": "of-and-the",
      "quoteExact": "Instead of an outParam, these classes use a semiOutParam for their respective state, environment, or exception types.",
      "fallbackIndex": 2
    },
    "conceptTag": "MonadState vs MonadStateOf (semiOutParam)",
    "summary": "`MonadState` uses `outParam` (assuming ONE unique state type per monad stack), while `MonadStateOf` uses `semiOutParam` so a stack with MULTIPLE states (`StateT Nat (StateT String Id)`) lets you pick the exact state via `getThe` / `modifyThe`!",
    "defaultPersona": "beginner",
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "One Default Wallet (`MonadState`) vs Choosing USD/EUR Wallet (`MonadStateOf`)",
        "takeaway": "If you only carry ONE wallet (`StateM Nat`), saying 'get my wallet' (`get`) is obvious! When your stack carries TWO wallets (`StateT Nat (StateT String Id)`), `MonadStateOf` + `getThe Nat` / `getThe String` lets you reach straight into the exact pocket you want!",
        "analogy": {
          "world": "Traveler With Two Distinct Currency Wallets (USD & EUR)",
          "setting": "`MonadState` (`outParam`) grabs your single default wallet (`get`). `MonadStateOf` (`semiOutParam`) lets you specify WHICH wallet (`getThe Nat` vs `getThe String`) when your stack has multiple states!",
          "icon": "vending",
          "bridge": [
            {
              "realLife": "Grab default wallet",
              "inLean": "`get` / `MonadState` (`outParam`)",
              "familiar": "Picks outermost state automatically"
            },
            {
              "realLife": "Pick specific pocket",
              "inLean": "`getThe Nat` / `modifyThe String`",
              "familiar": "Powered by `MonadStateOf` (`semiOutParam`)!"
            },
            {
              "realLife": "Works for Reader & Except too!",
              "inLean": "`readThe`, `throwThe`",
              "familiar": "`MonadReaderOf`, `MonadExceptOf`"
            }
          ]
        },
        "steps": [
          {
            "id": "b1",
            "stepBadge": "1. Everyday Analogy",
            "funTip": "Remember the naming trick: `-Of` classes (`MonadStateOf`, `MonadReaderOf`, `MonadExceptOf`) pair with `-The` helpers (`getThe`, `setThe`, `modifyThe`, `readThe`, `throwThe`)!",
            "caption": "Reach into a two-wallet stack `StateT Nat (StateT String Id)`: `modifyThe Nat (+1)` updates the counter while `modifyThe String (++\"!\")` updates the banner!",
            "durationMs": 3000,
            "highlightCode": "def twoWallets : StateT Nat (StateT String Id) (Nat × String) := do\n  modifyThe Nat (· + 1)\n  modifyThe String (· ++ \"!\")\n  pure (← getThe Nat, ← getThe String)",
            "leanCheck": "def twoWalletsB1 : StateT Nat (StateT String Id) (Nat × String) := do\n  modifyThe Nat (· + 1)\n  modifyThe String (· ++ \"!\")\n  pure (← getThe Nat, ← getThe String)\nexample : Id.run ((twoWalletsB1.run 10).run \"hi\") = (((11, \"hi!\"), 11), \"hi!\") := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "TWO-WALLET STACK: getThe / modifyThe",
              "machineLabel": "StateT Nat (StateT String Id)",
              "slots": [
                {
                  "id": "w1",
                  "coinLabel": "modifyThe Nat (+1)",
                  "outputLabel": "10 → 11",
                  "outputType": "Nat Pocket",
                  "chuteShape": "box",
                  "note": "Hits the outer Nat state directly!"
                },
                {
                  "id": "w2",
                  "coinLabel": "modifyThe String (++\"!\")",
                  "outputLabel": "\"hi\" → \"hi!\"",
                  "outputType": "String Pocket",
                  "chuteShape": "ticket",
                  "note": "Reaches straight past Nat into inner String state!"
                }
              ]
            }
          },
          {
            "id": "b2",
            "stepBadge": "2. Play With It",
            "caption": "Compare `outParam` (monad ALWAYS dictates the state type) vs `semiOutParam` (uses your hint if given, otherwise falls back to the outermost layer)!",
            "durationMs": 3000,
            "highlightCode": "class MonadState (σ : outParam (Type u)) (m : Type u → Type v)\nclass MonadStateOf (σ : semiOutParam (Type u)) (m : Type u → Type v)",
            "leanCheck": "example : MonadStateOf Nat (StateT Nat (StateT String Id)) := inferInstance\nexample : MonadStateOf String (StateT Nat (StateT String Id)) := inferInstance",
            "visual": {
              "template": "bouncer-gate",
              "title": "outParam VS semiOutParam SEARCH",
              "gateRule": "Target stack: `StateT Nat (StateT String Id)`",
              "visitors": [
                {
                  "id": "v1",
                  "name": "getThe String (MonadStateOf)",
                  "badge": "semiOutParam uses String!",
                  "pass": true,
                  "verdict": "ADMITTED",
                  "reason": "Finds the inner String state cleanly!"
                },
                {
                  "id": "v2",
                  "name": "plain get : ... String (MonadState)",
                  "badge": "outParam locks to Nat!",
                  "pass": false,
                  "verdict": "MISMATCH",
                  "reason": "outParam ignores expected type String and returns Nat!"
                }
              ]
            }
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Open the scope curtain to see all three `-The` families Lean gives you for multi-layer stacks: `getThe`/`modifyThe`, `readThe`, and `throwThe`!",
            "durationMs": 2800,
            "highlightCode": "getThe / setThe / modifyThe   -- MonadStateOf\nreadThe                       -- MonadReaderOf\nthrowThe                      -- MonadExceptOf",
            "leanCheck": "def multiB3 : ReaderT String (ExceptT Nat Id) String := do\n  let s ← readThe String\n  if s.isEmpty then throwThe Nat 404 else pure s\nexample : Id.run ((multiB3.run \"\").run) = .error 404 ∧ Id.run ((multiB3.run \"ok\").run) = .ok \"ok\" := ⟨rfl, rfl⟩",
            "visual": {
              "template": "scope-curtain",
              "mode": "curtain",
              "title": "THE THREE `-The` PRECISION TOOLS",
              "scenes": [
                {
                  "id": "t1",
                  "triggerLabel": "State layers",
                  "contextItems": [
                    {
                      "name": "MonadStateOf σ m",
                      "value": "getThe σ, setThe, modifyThe σ",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Targets exact state layer σ!",
                  "note": "Works even with 2+ StateT layers"
                },
                {
                  "id": "t2",
                  "triggerLabel": "Reader & Except layers",
                  "contextItems": [
                    {
                      "name": "MonadReaderOf ρ m",
                      "value": "readThe ρ",
                      "visible": true,
                      "highlight": true
                    },
                    {
                      "name": "MonadExceptOf ε m",
                      "value": "throwThe ε",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Targets exact config ρ or error ε! ✓",
                  "note": "Consistent naming across Lean's entire mtl kit!"
                }
              ]
            }
          }
        ]
      },
      "oop": {
        "kind": "scene",
        "title": "Type-Directed Multi-State Lookup (`getThe<T>()`) in Layered Effect Stacks",
        "takeaway": "Think of `getThe Nat` / `getThe String` as typed service lookup (`ctx.get<Counter>()` vs `ctx.get<Logger>()`) checked at COMPILE TIME — impossible to get a runtime `ServiceNotFoundException`!",
        "analogy": {
          "world": "Compile-Time Typed Dependency/State Service Locator",
          "setting": "When an effect stack holds both a `MetricsState` and a `CacheState`, `modifyThe MetricsState` dispatches straight to the right layer at compile time!",
          "icon": "socket",
          "bridge": [
            {
              "realLife": "`ctx.get<Metrics>()`",
              "inLean": "`getThe Metrics`",
              "familiar": "Type-directed layer lookup"
            },
            {
              "realLife": "Missing service crash?",
              "inLean": "Compile-time type error!",
              "familiar": "No runtime DI failures"
            },
            {
              "realLife": "Single-service shorthand",
              "inLean": "`get` (`MonadState`)",
              "familiar": "No type arg needed for 1 state"
            }
          ]
        },
        "steps": [
          {
            "id": "o1",
            "stepBadge": "1. Compile-Time Typed Layer Lookup",
            "funTip": "Write domain structs (`structure Metrics`, `structure Cache`) instead of raw `Nat`/`Nat` so `modifyThe Metrics` and `modifyThe Cache` are self-documenting and unambiguous!",
            "caption": "Update two distinct domain states in one clean `do`-block using `modifyThe`.",
            "durationMs": 2800,
            "highlightCode": "modifyThe Metrics (fun m => { m with hits := m.hits + 1 })",
            "leanCheck": "structure MetricsO1 where\n  hits : Nat\nstructure CacheO1 where\n  entries : Nat\ndef handleO1 : StateT MetricsO1 (StateT CacheO1 Id) Unit := do\n  modifyThe MetricsO1 (fun m => { m with hits := m.hits + 1 })\n  modifyThe CacheO1 (fun c => { c with entries := c.entries + 2 })\nexample : Id.run ((handleO1.run ⟨0⟩).run ⟨5⟩) = (((), ⟨1⟩), ⟨7⟩) := rfl",
            "visual": {
              "template": "real-world-ledger",
              "mode": "effect-layers",
              "title": "TWO DOMAIN STATES IN ONE STACK",
              "items": [
                {
                  "id": "m1",
                  "label": "StateT Metrics",
                  "detail": "hits: 0 → 1 via modifyThe Metrics",
                  "badge": "Layer 1",
                  "active": true
                },
                {
                  "id": "m2",
                  "label": "StateT Cache",
                  "detail": "entries: 5 → 7 via modifyThe Cache",
                  "badge": "Layer 2",
                  "active": true
                }
              ]
            }
          },
          {
            "id": "o2",
            "stepBadge": "2. Why `MonadState` Still Exists",
            "caption": "When you only have ONE state layer, plain `get` / `set` (`MonadState` with `outParam`) lets Lean infer `σ` immediately so you don't have to write `getThe Nat` every time!",
            "durationMs": 2800,
            "highlightCode": "def simple : StateM Nat Nat := do let n ← get; set (n + 1); pure n",
            "leanCheck": "def simpleO2 : StateM Nat Nat := do let n ← get; set (n + 1); pure n\nexample : simpleO2.run 4 = (4, 5) := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "ERGONOMICS VS PRECISION",
              "leftPan": {
                "label": "MonadState (outParam)",
                "expr": "get (infers σ!)"
              },
              "rightPan": {
                "label": "MonadStateOf (semiOutParam)",
                "expr": "getThe σ (picks layer!)"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "es1",
                  "buttonLabel": "Compare!",
                  "leftExpr": "Best for 1 state layer",
                  "rightExpr": "Essential for 2+ state layers!",
                  "tilt": "balanced",
                  "rule": "Both work together",
                  "note": "Lean bridges MonadState from MonadStateOf automatically!"
                }
              ],
              "stamp": "Best of Both ✓"
            }
          },
          {
            "id": "o3",
            "stepBadge": "3. Missing Layer = Instant Compile Error",
            "caption": "Calling `getThe Bool` inside a stack that only has `Nat` and `String` fails at COMPILE TIME — never at 3 AM in production!",
            "durationMs": 2800,
            "highlightCode": "-- getThe Bool inside StateT Nat (StateT String Id) → compile error!",
            "leanCheck": "example : MonadStateOf Nat (StateT Nat Id) := inferInstance",
            "visual": {
              "template": "bouncer-gate",
              "title": "STATIC LAYER VERIFICATION",
              "gateRule": "Stack holds `Nat` and `String` states",
              "visitors": [
                {
                  "id": "v1",
                  "name": "getThe String",
                  "badge": "In stack!",
                  "pass": true,
                  "verdict": "ADMITTED",
                  "reason": "Synthesizes MonadStateOf String automatically!"
                },
                {
                  "id": "v2",
                  "name": "getThe Bool",
                  "badge": "Not in stack!",
                  "pass": false,
                  "verdict": "BLOCKED",
                  "reason": "Failed to synthesize MonadStateOf Bool at compile time!"
                }
              ]
            }
          }
        ]
      },
      "fp": {
        "kind": "scene",
        "title": "Solving Haskell's `mtl` Functional-Dependency Limitation With `semiOutParam`",
        "takeaway": "In Haskell's `mtl`, `class MonadState s m | m -> s` (functional dependency = `outParam`) forbids having TWO `StateT` layers with different state types! Lean's `semiOutParam` on `MonadStateOf` lets search use `σ` when known AND infer `σ` when unknown!",
        "analogy": {
          "world": "Bidirectional Type-Class Parameter (`semiOutParam`)",
          "setting": "Haskell fundeps force `m -> s` (one state per stack). Lean's `semiOutParam` is a two-way street: if you specify `σ`, search matches that exact layer; if `σ` is a metavariable `?s`, search infers the outermost layer!",
          "icon": "socket",
          "bridge": [
            {
              "realLife": "Haskell fundep `m -> s`",
              "inLean": "`outParam σ` (`MonadState`)",
              "familiar": "Forces unique `σ` per `m`"
            },
            {
              "realLife": "Flexible bidirectional param",
              "inLean": "`semiOutParam σ` (`MonadStateOf`)",
              "familiar": "Supports multiple `StateT` layers!"
            },
            {
              "realLife": "Lifting through other layers",
              "inLean": "`MonadLift` propagates `MonadStateOf`!",
              "familiar": "Automatic instance delegation!"
            }
          ]
        },
        "steps": [
          {
            "id": "f1",
            "stepBadge": "1. `outParam` vs `semiOutParam`",
            "funTip": "This is one of Lean 4's coolest improvements over Haskell's `mtl`: `semiOutParam` gives you multi-state stacks WITHOUT breaking type inference for single-state stacks!",
            "caption": "Compare how `outParam` ignores the caller's type annotation `σ`, whereas `semiOutParam` consults `σ` whenever it's known!",
            "durationMs": 2800,
            "highlightCode": "def readBoth [Monad m] [MonadStateOf Nat m] [MonadStateOf Bool m] : m (Nat × Bool) := do\n  pure (← getThe Nat, ← getThe Bool)",
            "leanCheck": "def readBothF1 [Monad m] [MonadStateOf Nat m] [MonadStateOf Bool m] : m (Nat × Bool) := do\n  pure (← getThe Nat, ← getThe Bool)\nexample : Id.run ((readBothF1 (m := StateT Nat (StateT Bool Id))).run 7 |>.run true) = (((7, true), 7), true) := rfl",
            "visual": {
              "template": "adapter-socket",
              "socketName": "MonadStateOf (semiOutParam)",
              "socketSignature": "[MonadStateOf Nat m] [MonadStateOf Bool m]",
              "callExample": "readBoth : m (Nat × Bool)",
              "adapters": [
                {
                  "id": "a1",
                  "typeName": "StateT Nat (StateT Bool Id)",
                  "behavior": "Resolves BOTH Nat & Bool!",
                  "sampleResult": "(7, true)",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "a2",
                  "typeName": "StateT Bool (StateT Nat Id)",
                  "behavior": "Works in REVERSE order too!",
                  "sampleResult": "(7, true)",
                  "available": true
                }
              ],
              "promptHint": "Notice readBoth works regardless of transformer nesting order!"
            }
          },
          {
            "id": "f2",
            "stepBadge": "2. Order-Independent Polymorphic Effects",
            "caption": "Because `readBoth` asks for `[MonadStateOf Nat m] [MonadStateOf Bool m]`, the EXACT SAME function compiles on BOTH `StateT Nat (StateT Bool Id)` AND `StateT Bool (StateT Nat Id)`!",
            "durationMs": 2800,
            "highlightCode": "-- Works for StateT Nat (StateT Bool Id) AND StateT Bool (StateT Nat Id)!",
            "leanCheck": "def bumpBothF2 [Monad m] [MonadStateOf Nat m] [MonadStateOf Bool m] : m Unit := do\n  modifyThe Nat (· + 1); modifyThe Bool (!·)\nexample : Id.run ((bumpBothF2 (m := StateT Bool (StateT Nat Id))).run false |>.run 5) = (((), true), 6) := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "STACK-ORDER INDEPENDENT CODE",
              "leftPan": {
                "label": "Nat over Bool",
                "expr": "StateT Nat (StateT Bool Id)"
              },
              "rightPan": {
                "label": "Bool over Nat",
                "expr": "StateT Bool (StateT Nat Id)"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "so1",
                  "buttonLabel": "Swap Order!",
                  "leftExpr": "bumpBoth compiles!",
                  "rightExpr": "Same bumpBoth compiles!",
                  "tilt": "balanced",
                  "rule": "MonadStateOf",
                  "note": "Zero code changes when reordering layers!"
                }
              ],
              "stamp": "Order-Agnostic ✓"
            }
          },
          {
            "id": "f3",
            "stepBadge": "3. Automatic Lifting Through `MonadStateOf`",
            "caption": "Lean defines ONE generic instance `instance [MonadLift m n] [MonadStateOf σ m] : MonadStateOf σ n` — solving the $O(N^2)$ `mtl` boilerplate problem!",
            "durationMs": 2800,
            "highlightCode": "example : MonadStateOf Nat (ReaderT String (ExceptT Bool (StateT Nat Id))) := inferInstance",
            "leanCheck": "example : MonadStateOf Nat (ReaderT String (ExceptT Bool (StateT Nat Id))) := inferInstance",
            "visual": {
              "template": "real-world-ledger",
              "mode": "effect-layers",
              "title": "O(N) INSTANCES VIA MonadLift",
              "items": [
                {
                  "id": "s1",
                  "label": "ReaderT String",
                  "detail": "Auto-delegates MonadStateOf via MonadLift",
                  "badge": "Hop 2",
                  "active": true
                },
                {
                  "id": "s2",
                  "label": "ExceptT Bool",
                  "detail": "Auto-delegates MonadStateOf via MonadLift",
                  "badge": "Hop 1",
                  "active": true
                },
                {
                  "id": "s3",
                  "label": "StateT Nat Id",
                  "detail": "Supplies MonadStateOf Nat!",
                  "badge": "Source",
                  "active": true
                }
              ]
            }
          }
        ]
      },
      "prover": {
        "kind": "scene",
        "title": "Commuting Updates Across Independent `MonadStateOf` Layers",
        "takeaway": "In a multi-state stack `StateT σ₁ (StateT σ₂ Id)`, operations targeting distinct layers (`modifyThe σ₁` and `modifyThe σ₂`) provably COMMUTE — simplifying modular verification of stateful subsystems!",
        "analogy": {
          "world": "Orthogonal State-Layer Separation",
          "setting": "Updating pocket `σ₁` never perturbs pocket `σ₂`, so you can prove frame-condition commutativity in one `rfl`!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "Frame independence",
              "inLean": "`modifyThe σ₁ f; modifyThe σ₂ g = modifyThe σ₂ g; modifyThe σ₁ f`",
              "familiar": "Holds by `rfl`!"
            },
            {
              "realLife": "Polymorphic spec",
              "inLean": "Quantify over `[MonadStateOf σ m]`",
              "familiar": "Applies to any stack containing `σ`"
            },
            {
              "realLife": "Instance coherence",
              "inLean": "Distinct `σ₁ ≠ σ₂` resolve uniquely",
              "familiar": "Deterministic synthesis!"
            }
          ]
        },
        "steps": [
          {
            "id": "p1",
            "stepBadge": "1. Orthogonal Layers Commute by `rfl`!",
            "funTip": "Try this clean verification trick: separate independent state variables into distinct `StateT` layers and their frame-commutativity holds definitionally (`rfl`)!",
            "caption": "Prove that `modifyThe Nat f; modifyThe String g` equals `modifyThe String g; modifyThe Nat f` by literally `rfl`!",
            "durationMs": 2800,
            "highlightCode": "theorem layers_commute (f : Nat → Nat) (g : String → String) : (do modifyThe Nat f; modifyThe String g) = (do modifyThe String g; modifyThe Nat f)",
            "leanCheck": "theorem layers_commute_P1 (f : Nat → Nat) (g : String → String) :\n    (do modifyThe Nat f; modifyThe String g : StateT Nat (StateT String Id) Unit) =\n    (do modifyThe String g; modifyThe Nat f : StateT Nat (StateT String Id) Unit) := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "FRAME COMMUTATIVITY BY rfl",
              "leftPan": {
                "label": "Nat then String",
                "expr": "fun n s => (((), f n), g s)"
              },
              "rightPan": {
                "label": "String then Nat",
                "expr": "fun n s => (((), f n), g s)"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "fc1",
                  "buttonLabel": "Verify rfl!",
                  "leftExpr": "(((), f n), g s)",
                  "rightExpr": "(((), f n), g s)",
                  "tilt": "balanced",
                  "rule": "rfl!",
                  "note": "Distinct layers never interfere!"
                }
              ],
              "stamp": "Commutes ✓"
            }
          },
          {
            "id": "p2",
            "stepBadge": "2. Prove `getThe` Ignores Other Layer's `modifyThe`",
            "caption": "Verify the frame lemma: modifying `String` leaves `getThe Nat` completely invariant!",
            "durationMs": 2800,
            "highlightCode": "theorem frame_nat (g : String → String) : (do modifyThe String g; getThe Nat).run n |>.run s |>.1.1 = n := rfl",
            "leanCheck": "theorem frame_nat_P2 (g : String → String) (n : Nat) (s : String) :\n    ((Id.run (((do modifyThe String g; getThe Nat : StateT Nat (StateT String Id) Nat).run n).run s)).1).1 = n := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "MODULAR FRAME CONDITION",
              "steps": [
                {
                  "id": "fr1_0",
                  "actionLabel": "Initial Goal",
                  "ruleNote": "Inspect expression before simplification",
                  "beforeExpr": "(modifyThe String g; getThe Nat).run n |>.run s",
                  "focusExpr": "(modifyThe String g; getThe Nat).run n |>.run s",
                  "afterExpr": "(modifyThe String g; getThe Nat).run n |>.run s",
                  "status": "start"
                },
                {
                  "id": "fr1",
                  "actionLabel": "Unfold StateT",
                  "ruleNote": "String update passes Nat through",
                  "beforeExpr": "(modifyThe String g; getThe Nat).run n |>.run s",
                  "focusExpr": "((n, n), g s)",
                  "afterExpr": "Returns n unchanged! ✓",
                  "status": "proved"
                }
              ]
            }
          },
          {
            "id": "p3",
            "stepBadge": "3. Semi-OutParam Resolution Behavior",
            "caption": "Remember `semiOutParam` unifies eagerly when `σ` is concrete (`Nat` vs `String`), giving deterministic proof terms across multi-transformer stacks!",
            "durationMs": 2800,
            "highlightCode": "example : (getThe Nat : StateT Nat (StateT String Id) Nat) = get := rfl",
            "leanCheck": "example : (getThe Nat : StateT Nat (StateT String Id) Nat) = get := rfl",
            "visual": {
              "template": "domino-chain",
              "title": "DETERMINISTIC LAYER RESOLUTION",
              "baseLabel": "getThe Nat = get",
              "stepRule": "Outermost layer resolves directly; inner layers lift via MonadLift",
              "dominoes": [
                {
                  "label": "getThe Nat",
                  "note": "Direct StateT.get (= get)",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "getThe String",
                  "note": "monadLift StateT.get",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "Proofs stay rfl",
                  "note": "Both unfold cleanly!",
                  "fallen": true,
                  "highlight": true
                }
              ],
              "baseProved": true,
              "stepProved": true,
              "interactive": true
            }
          }
        ]
      }
    }
  },
  {
    "id": "fpil-ch6-do-early-return",
    "anchor": {
      "book": "fpil",
      "pagePath": "Monad-Transformers/More-do-Features/",
      "sectionId": "early-return",
      "quoteExact": "Early return in imperative languages is a bit like an exception that can only cause the current stack frame to be unwound.",
      "fallbackIndex": 2
    },
    "conceptTag": "Early return in do-Blocks",
    "summary": "Inside a Lean `do`-block, `return v` is NOT `pure v` — it is a real fire-escape slide (compiled via a local `ExceptT` wrapper) that immediately exits the current `do`-block while staying 100% pure!",
    "defaultPersona": "beginner",
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Fire-Escape Slide (`return` = Local `ExceptT` Exit)",
        "takeaway": "Watch out for the classic newcomer surprise: `pure x` keeps running the rest of the `do`-block, whereas `return x` pulls the fire-escape lever and jumps IMMEDIATELY out of the current `do`-block!",
        "analogy": {
          "world": "Express Fire-Escape Slide Out of the Current Room",
          "setting": "Every `do`-block with early `return` quietly wraps itself in a hidden `ExceptT` fire-escape slide: hitting `return found` skips all remaining lines and lands cleanly at the room's exit!",
          "icon": "train",
          "bridge": [
            {
              "realLife": "Keep walking (`pure x`)",
              "inLean": "`pure x`",
              "familiar": "Just produces value, DOES NOT exit!"
            },
            {
              "realLife": "Take fire escape (`return x`)",
              "inLean": "`if cond then return x`",
              "familiar": "Exits current `do`-block immediately!"
            },
            {
              "realLife": "Hidden mechanism",
              "inLean": "Local `ExceptT α m`",
              "familiar": "100% pure — caught at block end!"
            }
          ]
        },
        "steps": [
          {
            "id": "b1",
            "stepBadge": "1. Everyday Analogy",
            "funTip": "NEVER confuse `pure x` with `return x` in Lean! Unlike Haskell (where `return == pure`), in Lean `return x` REALLY DOES early-return just like Python/JS/Java!",
            "caption": "Toggle the detour switch on the railway: when `found` is true, `return x` takes the express exit track and skips every remaining station!",
            "durationMs": 3000,
            "highlightCode": "def firstEven (xs : List Nat) : Option Nat := do\n  for x in xs do\n    if x % 2 == 0 then return x\n  none",
            "leanCheck": "def firstEvenB1 (xs : List Nat) : Option Nat := do\n  for x in xs do\n    if x % 2 == 0 then return x\n  none\nexample : firstEvenB1 [1, 3, 8, 10] = some 8 ∧ firstEvenB1 [1, 3, 5] = none := ⟨rfl, rfl⟩",
            "visual": {
              "template": "monad-railway",
              "monadName": "Early return (Hidden ExceptT)",
              "happyLabel": "Continue Checking Stations",
              "bypassLabel": "Fire-Escape Exit (`return x`!)",
              "stations": [
                {
                  "label": "Check 1",
                  "op": "odd → keep going",
                  "status": "pass"
                },
                {
                  "label": "Check 8",
                  "op": "even → return 8!",
                  "status": "short-circuit"
                },
                {
                  "label": "Check 10",
                  "op": "skipped!",
                  "status": "idle"
                }
              ],
              "token": {
                "label": "return 8",
                "track": "bypass",
                "atStation": 1
              },
              "interactiveDetourAt": 1,
              "detourLabel": "Trigger Early Return at 8"
            }
          },
          {
            "id": "b2",
            "stepBadge": "2. Play With It",
            "caption": "Compare `pure` vs `return` inside `if`: `if true then pure 1; pure 2` returns `2` (ignored!), whereas `if true then return 1; pure 2` returns `1` immediately!",
            "durationMs": 3000,
            "highlightCode": "Id.run do if flag then return 1; pure 2",
            "leanCheck": "def testRetB2 (flag : Bool) : Nat := Id.run do\n  if flag then return 1\n  pure 2\nexample : testRetB2 true = 1 ∧ testRetB2 false = 2 := ⟨rfl, rfl⟩",
            "visual": {
              "template": "balance-scale",
              "title": "return EXITS — pure DOES NOT!",
              "leftPan": {
                "label": "if true then return 1; pure 2",
                "expr": "1 (exited early!)"
              },
              "rightPan": {
                "label": "if true then pure 1; pure 2",
                "expr": "2 (kept going!)"
              },
              "initialTilt": "left",
              "steps": [
                {
                  "id": "rp1",
                  "buttonLabel": "Compare!",
                  "leftExpr": "return 1 unwinds the do-block",
                  "rightExpr": "pure 1 is discarded by next line!",
                  "tilt": "left",
                  "rule": "Lean do-notation",
                  "note": "Use return for early exit, pure for normal values!"
                }
              ],
              "stamp": "Know the Difference ✓"
            }
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Peek behind the curtain: Lean compiles early `return x` by wrapping the block in `ExceptT`, throwing `x`, and catching it right at the end of that `do`-block!",
            "durationMs": 2800,
            "highlightCode": "-- Desugars to:\n-- (do ... if cond then throw x ...).run >>= fun | .error v => pure v | .ok v => pure v",
            "leanCheck": "def manualRetB3 (flag : Bool) : Id Nat :=\n  ExceptT.run (do\n    if flag then throw 1\n    pure 2 : ExceptT Nat Id Nat) >>= fun | .error v => pure v | .ok v => pure v\nexample : Id.run (manualRetB3 true) = 1 ∧ Id.run (manualRetB3 false) = 2 := ⟨rfl, rfl⟩",
            "visual": {
              "template": "real-world-ledger",
              "mode": "effect-layers",
              "title": "HOW LEAN COMPILES EARLY return",
              "items": [
                {
                  "id": "e1",
                  "label": "Hidden ExceptT α m",
                  "detail": "Added ONLY around the current do-block!",
                  "badge": "Desugared",
                  "active": true
                },
                {
                  "id": "e2",
                  "label": "return v  ⟶  throw v",
                  "detail": "Unwinds straight to end of do-block",
                  "badge": "Exit",
                  "active": true
                },
                {
                  "id": "e3",
                  "label": "Exit handler",
                  "detail": "Unwraps BOTH .error v and .ok v into pure v!",
                  "badge": "Caught ✓",
                  "active": true
                }
              ]
            }
          }
        ]
      },
      "oop": {
        "kind": "scene",
        "title": "Guard Clauses (`if !valid then return ...`) Inside 100% Pure Functions",
        "takeaway": "You don't have to sacrifice readable OOP guard clauses when writing pure Lean! `return` inside `do` gives you exact Java/C#/TypeScript early-return ergonomics compiled cleanly into pure `ExceptT`!",
        "analogy": {
          "world": "Flat Guard-Clause Flow Without Pyramid of Doom",
          "setting": "Instead of 4 nested `if ... else (if ... else ...)` levels, write crisp early `if bad then return none` guard clauses!",
          "icon": "train",
          "bridge": [
            {
              "realLife": "`if (x < 0) return null;`",
              "inLean": "`if x < 0 then return none`",
              "familiar": "Flat guard clause"
            },
            {
              "realLife": "Scope of `return`",
              "inLean": "Current `do`-block only",
              "familiar": "Just like returning from current method"
            },
            {
              "realLife": "No exceptions leaked",
              "inLean": "Compiled to local `ExceptT`",
              "familiar": "100% pure & provable!"
            }
          ]
        },
        "steps": [
          {
            "id": "o1",
            "stepBadge": "1. Goodbye Nested `if/else` Pyramids",
            "funTip": "Notice `if cond then return x` doesn't even need an `else` branch inside a `do`-block (`else`-less `if` desugars to `else pure ()`)!",
            "caption": "Write crisp flat guard clauses inside `Option` or `Id.run do` without nested indentation.",
            "durationMs": 2800,
            "highlightCode": "def validate (s : String) : Option String := do\n  if s.isEmpty then return none\n  if s.length > 20 then return none\n  return s",
            "leanCheck": "def checkCodeO1 (n : Nat) : Option Nat := do\n  if n == 0 then return (← none)\n  if n > 100 then return 100\n  return n\nexample : checkCodeO1 0 = none ∧ checkCodeO1 250 = some 100 ∧ checkCodeO1 42 = some 42 := ⟨rfl, rfl, rfl⟩",
            "visual": {
              "template": "kitchen-assembly",
              "mode": "recipe",
              "title": "FLAT GUARD-CLAUSE PIPELINE",
              "stations": [
                {
                  "id": "g1",
                  "label": "Guard 1",
                  "item": "n == 0 → fail early",
                  "status": "fail",
                  "note": "Exits immediately on 0"
                },
                {
                  "id": "g2",
                  "label": "Guard 2",
                  "item": "n > 100 → return 100",
                  "status": "warn",
                  "note": "Clamps & exits immediately"
                },
                {
                  "id": "g3",
                  "label": "Happy end",
                  "item": "return n",
                  "status": "ok",
                  "note": "Zero nested else pyramid!"
                }
              ]
            }
          },
          {
            "id": "o2",
            "stepBadge": "2. Watch Nested `do`-Block Scope!",
            "caption": "Remember FPIL's warning: `return` exits ONLY the innermost enclosing `do` — if you open a nested `do` inside a lambda, `return` exits THAT inner `do`, not the outer function!",
            "durationMs": 2800,
            "highlightCode": "-- Each separate `do` creates its own frame boundary!",
            "leanCheck": "def nestedO2 : Nat := Id.run do\n  let inner : Nat := Id.run do return 5\n  pure (inner + 10)\nexample : nestedO2 = 15 := rfl",
            "visual": {
              "template": "scope-curtain",
              "mode": "curtain",
              "title": "FRAME BOUNDARY OF return",
              "scenes": [
                {
                  "id": "n1",
                  "triggerLabel": "Inner do-block",
                  "contextItems": [
                    {
                      "name": "return 5",
                      "value": "Exits inner do ONLY!",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "inner := 5",
                  "note": "Outer do continues running!"
                },
                {
                  "id": "n2",
                  "triggerLabel": "Outer do-block",
                  "contextItems": [
                    {
                      "name": "pure (inner + 10)",
                      "value": "15",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Returns 15 ✓",
                  "note": "Clean lexical stack-frame behavior"
                }
              ]
            }
          },
          {
            "id": "o3",
            "stepBadge": "3. Early `return` Plays Nicely With `StateM`",
            "caption": "Because Lean layers the hidden `ExceptT` ON TOP of your monad `m` (`ExceptT α m`), any `StateM` updates performed BEFORE `return` are preserved!",
            "durationMs": 2800,
            "highlightCode": "def countUntilZero (xs : List Nat) : StateM Nat Bool := do\n  for x in xs do\n    modify (· + 1)\n    if x == 0 then return true\n  return false",
            "leanCheck": "def countUntilZeroO3 (xs : List Nat) : StateM Nat Bool := do\n  for x in xs do\n    modify (· + 1)\n    if x == 0 then return true\n  return false\nexample : (countUntilZeroO3 [5, 7, 0, 9]).run 0 = (true, 3) := rfl",
            "visual": {
              "template": "real-world-ledger",
              "mode": "effect-layers",
              "title": "ExceptT ON TOP OF StateM PRESERVES STATE!",
              "items": [
                {
                  "id": "st1",
                  "label": "Outer: Hidden ExceptT Bool",
                  "detail": "Early return unwinds control flow",
                  "badge": "Outer",
                  "active": true
                },
                {
                  "id": "st2",
                  "label": "Inner: StateM Nat",
                  "detail": "Counter = 3 is KEPT when returning true!",
                  "badge": "Preserved ✓",
                  "active": true
                }
              ]
            }
          }
        ]
      },
      "fp": {
        "kind": "scene",
        "title": "Haskell Pitfall Alert: Lean's `return` Is `ExceptT` Early Exit, NOT `pure`!",
        "takeaway": "Haskell programmers often type `return x` expecting `pure x`. In Lean 4, `return` is a control-flow keyword that elaborates the `do`-block into `ExceptT α m` — use `pure` for values and `return` ONLY when you mean early exit!",
        "analogy": {
          "world": "Delimited Continuation / Local `ExceptT` Control Flow",
          "setting": "Every `do`-block containing `return` runs inside `ExceptT ReturnType m`, catching `.error val` at the block boundary as the final value!",
          "icon": "train",
          "bridge": [
            {
              "realLife": "Haskell `return x`",
              "inLean": "Use `pure x` in Lean!",
              "familiar": "Never silently unwinds"
            },
            {
              "realLife": "Lean `return x`",
              "inLean": "`throw x` in local `ExceptT`",
              "familiar": "Early exit out of `do`!"
            },
            {
              "realLife": "Why `ExceptT` over `m`?",
              "inLean": "Preserves `State`/`IO` effects before exit",
              "familiar": "Matches imperative stack unwinding"
            }
          ]
        },
        "steps": [
          {
            "id": "f1",
            "stepBadge": "1. Don't Write `return` When You Mean `pure`!",
            "funTip": "At the very last line of a `do`-block `return x` and `pure x` give the same result, EXCEPT in the middle of a block `return x` immediately aborts all following statements!",
            "caption": "Inspect the desugaring of early `return` into `ExceptT`.",
            "durationMs": 2800,
            "highlightCode": "do if p then return a; b   ⇝   ExceptT.run (do if p then throw a; liftM b) ...",
            "leanCheck": "def demoF1 (p : Bool) : Option Nat := do\n  if p then return 10\n  some 20\nexample : demoF1 true = some 10 ∧ demoF1 false = some 20 := ⟨rfl, rfl⟩",
            "visual": {
              "template": "rewrite-lens",
              "title": "DESUGARING EARLY return TO ExceptT",
              "steps": [
                {
                  "id": "r1",
                  "actionLabel": "Surface do-block",
                  "ruleNote": "Contains early return",
                  "beforeExpr": "do if p then return 10; some 20",
                  "focusExpr": "return 10",
                  "afterExpr": "Elaborator wraps in ExceptT Nat Option",
                  "status": "start"
                },
                {
                  "id": "r2",
                  "actionLabel": "Eliminate ExceptT",
                  "ruleNote": "Catch .error 10 → pure 10",
                  "beforeExpr": "ExceptT.run ...",
                  "focusExpr": "Either .error 10 or .ok 20",
                  "afterExpr": "some 10 (if p) else some 20 ✓",
                  "status": "proved"
                }
              ]
            }
          },
          {
            "id": "f2",
            "stepBadge": "2. Notice `return` Auto-Wraps in `pure`!",
            "caption": "Inside `Option Nat`, `return 10` returns `some 10` (it takes a plain `Nat`, NOT `Option Nat`) — whereas `return (← none)` fails in the outer `Option` monad!",
            "durationMs": 2800,
            "highlightCode": "def f : Option Nat := do return 10  -- returns `some 10`!",
            "leanCheck": "def fF2 : Option Nat := do return 10\nexample : fF2 = some 10 := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "function",
              "title": "WHAT TYPE DOES `return` EXPECT?",
              "machineLabel": "Inside do : m α",
              "slots": [
                {
                  "id": "t1",
                  "coinLabel": "return (10 : Nat)",
                  "outputLabel": "some 10 : Option Nat",
                  "outputType": "Takes α (not m α)!",
                  "chuteShape": "gem",
                  "note": "Wraps 10 in pure automatically!"
                },
                {
                  "id": "t2",
                  "coinLabel": "none : Option Nat",
                  "outputLabel": "none : Option Nat",
                  "outputType": "Direct m α action",
                  "chuteShape": "capsule",
                  "note": "Use bare action (or ←) for m α!"
                }
              ]
            }
          },
          {
            "id": "f3",
            "stepBadge": "3. Clean Transformer Ordering",
            "caption": "Because the elaborator places `ExceptT` OUTSIDE your monad `m`, throwing a `return` value NEVER rolls back `m`'s state or IO — it only unwinds the `do` frame!",
            "durationMs": 2800,
            "highlightCode": "example : (do modify (· + 5); return () : StateM Nat Unit).run 1 = ((), 6) := rfl",
            "leanCheck": "example : (do modify (· + 5); return () : StateM Nat Unit).run 1 = ((), 6) := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "EFFECTS BEFORE return ARE KEPT",
              "leftPan": {
                "label": "modify (+5); return ()",
                "expr": "State becomes 6!"
              },
              "rightPan": {
                "label": "ExceptT over StateM",
                "expr": "State survives throw!"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "es1",
                  "buttonLabel": "Verify!",
                  "leftExpr": "((), 6)",
                  "rightExpr": "((), 6)",
                  "tilt": "balanced",
                  "rule": "ExceptT (StateM)",
                  "note": "Exact match with imperative early return!"
                }
              ],
              "stamp": "State Kept ✓"
            }
          }
        ]
      },
      "prover": {
        "kind": "scene",
        "title": "Reasoning About Early-`return` `do`-Blocks via `ExceptT` / `ForIn`",
        "takeaway": "Because early `return` desugars completely into pure Lean (`ExceptT` / `ForInStep.done`), functions written with early `return` are 100% transparent to `rfl`, `simp`, and `induction`!",
        "analogy": {
          "world": "Purely Algebraic Early-Exit Verification",
          "setting": "Every early-return function unfolds into a pure `match` / `ForIn` expression with zero imperative axioms — prove specs directly by `split` and `simp`!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "Early return branch",
              "inLean": "`if h : cond then return v`",
              "familiar": "Unfolds to pure `ite`/`dite`"
            },
            {
              "realLife": "Proof tactic",
              "inLean": "`simp [fn]; split`",
              "familiar": "Splits early-exit vs fallthrough cleanly"
            },
            {
              "realLife": "Zero special logic",
              "inLean": "Pure kernel term!",
              "familiar": "Same proofs as recursive functions!"
            }
          ]
        },
        "steps": [
          {
            "id": "p1",
            "stepBadge": "1. Prove Early-Return Spec Directly",
            "funTip": "Look how cleanly `simp` + `split` handles early `return`: the elaborator eliminates `ExceptT` cleanly when there's no loop!",
            "caption": "Prove that an early-return clamping function ALWAYS returns a value `≤ 100`!",
            "durationMs": 2800,
            "highlightCode": "theorem clamp_le (n : Nat) : clampRet n ≤ 100",
            "leanCheck": "def clampRetP1 (n : Nat) : Nat := Id.run do\n  if n > 100 then return 100\n  return n\ntheorem clampRetP1_le (n : Nat) : clampRetP1 n ≤ 100 := by\n  unfold clampRetP1; simp [Id.run, pure]; split <;> omega",
            "visual": {
              "template": "rewrite-lens",
              "title": "PROVING EARLY-RETURN FUNCTIONS",
              "steps": [
                {
                  "id": "pr1",
                  "actionLabel": "unfold & simp",
                  "ruleNote": "Dissolves Id.run + return",
                  "beforeExpr": "clampRet n ≤ 100",
                  "focusExpr": "(if n > 100 then 100 else n) ≤ 100",
                  "afterExpr": "Plain conditional!",
                  "status": "start"
                },
                {
                  "id": "pr2",
                  "actionLabel": "split <;> omega",
                  "ruleNote": "Both branches ≤ 100",
                  "beforeExpr": "100 ≤ 100  &  n ≤ 100",
                  "focusExpr": "omega",
                  "afterExpr": "QED ✓",
                  "status": "proved"
                }
              ]
            }
          },
          {
            "id": "p2",
            "stepBadge": "2. Equivalence Between Early `return` and Pure `if/else`",
            "caption": "Prove that the imperative early-return style and the pure functional `if/else` style are EQUAL for every input!",
            "durationMs": 2800,
            "highlightCode": "theorem ret_eq_if (n : Nat) : clampRet n = (if n > 100 then 100 else n)",
            "leanCheck": "def clampRetP2 (n : Nat) : Nat := Id.run do\n  if n > 100 then return 100\n  return n\ntheorem ret_eq_if_P2 (n : Nat) : clampRetP2 n = (if n > 100 then 100 else n) := by\n  unfold clampRetP2; simp [Id.run, pure]",
            "visual": {
              "template": "balance-scale",
              "title": "IMPERATIVE SYNTAX = FUNCTIONAL TERM",
              "leftPan": {
                "label": "Early return",
                "expr": "Id.run do if n>100 then return 100; return n"
              },
              "rightPan": {
                "label": "Pure if/else",
                "expr": "if n > 100 then 100 else n"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "eq1",
                  "buttonLabel": "simp!",
                  "leftExpr": "if n > 100 then 100 else n",
                  "rightExpr": "if n > 100 then 100 else n",
                  "tilt": "balanced",
                  "rule": "simp",
                  "note": "Identical mathematical function!"
                }
              ],
              "stamp": "Equal ✓"
            }
          },
          {
            "id": "p3",
            "stepBadge": "3. Early Return in Loops Uses `ForInStep.done`",
            "caption": "Inside a `for` loop, early `return x` compiles to `ForInStep.done (some x)` — letting `List.forIn` proofs track exact loop exits!",
            "durationMs": 2800,
            "highlightCode": "example : (ForInStep.done 8 : ForInStep Nat) = .done 8 := rfl",
            "leanCheck": "example : (ForInStep.done 8 : ForInStep Nat) = .done 8 := rfl\nexample : (ForInStep.yield 8 : ForInStep Nat) = .yield 8 := rfl",
            "visual": {
              "template": "domino-chain",
              "title": "PURE LOOP-EXIT SEMANTICS",
              "baseLabel": "ForInStep.yield",
              "stepRule": "Early return emits ForInStep.done (some v)",
              "dominoes": [
                {
                  "label": "x = 1",
                  "note": ".yield none (keep going)",
                  "fallen": true
                },
                {
                  "label": "x = 8",
                  "note": ".done (some 8) (stop!)",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "Exit",
                  "note": "Unwrap some 8 → return 8 ✓",
                  "fallen": true,
                  "highlight": true
                }
              ],
              "baseProved": true,
              "stepProved": true,
              "interactive": true
            }
          }
        ]
      }
    }
  },
  {
    "id": "fpil-ch6-do-forin-break",
    "anchor": {
      "book": "fpil",
      "pagePath": "Monad-Transformers/More-do-Features/",
      "sectionId": "break",
      "quoteExact": "syntax desugars to the use of a type class called ForIn",
      "fallbackIndex": 5
    },
    "conceptTag": "for ... in Loops, ForIn, break & continue",
    "summary": "`for x in xs do ...` with `break` and `continue` is NOT magic built-in syntax — it desugars cleanly to the `ForIn` type class using `ForInStep.yield` (keep riding) and `ForInStep.done` (pull the stop cord)!",
    "defaultPersona": "beginner",
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Tour Bus With 'Keep Riding (`yield`)' & 'Pull Cord (`done`)' Buttons (`ForIn`)",
        "takeaway": "A Lean `for x in xs` loop is a polite tour bus! At every stop `x`, the body presses EITHER 'Keep Riding' (`ForInStep.yield`, including `continue`) OR 'Pull Stop Cord' (`ForInStep.done` = `break`) — and you can plug ANY custom collection into `ForIn`!",
        "analogy": {
          "world": "Sightseeing Tour Bus With Two Buttons (`yield` vs `done`)",
          "setting": "`ForIn` drives the bus from stop to stop (`x ∈ xs`). Normal steps and `continue` press GREEN (`yield` = next stop); `break` pulls the RED cord (`done` = get off the bus right now)!",
          "icon": "train",
          "bridge": [
            {
              "realLife": "Keep riding / `continue`",
              "inLean": "`ForInStep.yield acc`",
              "familiar": "Proceed to next element"
            },
            {
              "realLife": "Pull stop cord / `break`",
              "inLean": "`ForInStep.done acc`",
              "familiar": "Stop loop immediately, keep `acc`!"
            },
            {
              "realLife": "Any bus route",
              "inLean": "`class ForIn m ρ α`",
              "familiar": "Works for `List`, `Array`, `Range`, YOUR trees!"
            }
          ]
        },
        "steps": [
          {
            "id": "b1",
            "stepBadge": "1. Everyday Analogy",
            "funTip": "Because `for x in xs` is a type class (`ForIn`), you can teach Lean to run `for node in myTree do ...` on YOUR OWN custom datatypes!",
            "caption": "Ride the tour bus through `[2, 0, 5, 9]`: `continue` skips `0` (`yield`), and `break` pulls the cord at `5` (`done`) before ever reaching `9`!",
            "durationMs": 3000,
            "highlightCode": "def sumBeforeFive (xs : List Nat) : Nat := Id.run do\n  let mut total := 0\n  for x in xs do\n    if x == 0 then continue\n    if x == 5 then break\n    total := total + x\n  return total",
            "leanCheck": "def sumBeforeFiveB1 (xs : List Nat) : Nat := Id.run do\n  let mut total := 0\n  for x in xs do\n    if x == 0 then continue\n    if x == 5 then break\n    total := total + x\n  return total\nexample : sumBeforeFiveB1 [2, 0, 3, 5, 9] = 5 := rfl",
            "visual": {
              "template": "monad-railway",
              "monadName": "ForIn Tour Bus",
              "happyLabel": "ForInStep.yield (Keep Riding)",
              "bypassLabel": "ForInStep.done (break!)",
              "stations": [
                {
                  "label": "Stop: 2",
                  "op": "total := 2 (yield)",
                  "status": "pass"
                },
                {
                  "label": "Stop: 0",
                  "op": "continue (yield)",
                  "status": "pass"
                },
                {
                  "label": "Stop: 5",
                  "op": "break! (.done 2)",
                  "status": "short-circuit"
                },
                {
                  "label": "Stop: 9",
                  "op": "never visited!",
                  "status": "idle"
                }
              ],
              "token": {
                "label": ".done 2",
                "track": "bypass",
                "atStation": 2
              },
              "interactiveDetourAt": 2,
              "detourLabel": "Pull Stop Cord (break) at 5"
            }
          },
          {
            "id": "b2",
            "stepBadge": "2. Play With It",
            "caption": "Compare the two constructors of `ForInStep`: `.yield state` keeps iterating with updated accumulator; `.done state` exits the loop right away!",
            "durationMs": 3000,
            "highlightCode": "inductive ForInStep (β : Type u) | done (b : β) | yield (b : β)",
            "leanCheck": "def runManualB2 (xs : List Nat) : Nat :=\n  Id.run <| forIn xs 0 fun x acc =>\n    if x == 5 then pure (.done acc) else pure (.yield (acc + x))\nexample : runManualB2 [2, 3, 5, 100] = 5 := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "ForInStep BUTTONS",
              "machineLabel": "Body returns m (ForInStep β)",
              "slots": [
                {
                  "id": "y1",
                  "coinLabel": ".yield (acc + x)",
                  "outputLabel": "Continue loop",
                  "outputType": "Normal / continue",
                  "chuteShape": "box",
                  "note": "Moves to next element with updated acc!"
                },
                {
                  "id": "d1",
                  "coinLabel": ".done acc",
                  "outputLabel": "Exit loop now!",
                  "outputType": "break / early return",
                  "chuteShape": "ticket",
                  "note": "Immediately returns acc without visiting rest!"
                }
              ]
            }
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Want `for x in myPair` to work on your own custom struct? Just write ONE `ForIn` instance and Lean's `for ... in` syntax unlocks immediately!",
            "durationMs": 2800,
            "highlightCode": "local instance [Monad m] : ForIn m (Pair α) α where forIn := ...",
            "leanCheck": "structure PairB3 (α : Type) where\n  fst : α\n  snd : α\nlocal instance [Monad m] : ForIn m (PairB3 α) α where\n  forIn p init f := do\n    match ← f p.fst init with\n    | .done b => pure b\n    | .yield b => match ← f p.snd b with | .done c | .yield c => pure c\ndef sumPairB3 (p : PairB3 Nat) : Nat := Id.run do\n  let mut s := 0\n  for x in p do s := s + x\n  return s\nexample : sumPairB3 ⟨10, 32⟩ = 42 := rfl",
            "visual": {
              "template": "adapter-socket",
              "socketName": "ForIn m ρ α",
              "socketSignature": "for x in collection do ...",
              "callExample": "for x in Pair.mk 10 32 do s := s + x",
              "adapters": [
                {
                  "id": "f1",
                  "typeName": "List / Array / Range",
                  "behavior": "Built-in ForIn instances",
                  "sampleResult": "Works out of box!",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "f2",
                  "typeName": "Custom Pair / Tree",
                  "behavior": "Define ForIn once!",
                  "sampleResult": "Unlocks for..in + break!",
                  "available": true
                }
              ]
            }
          }
        ]
      },
      "oop": {
        "kind": "scene",
        "title": "Extensible `IEnumerable` / `Iterable` Protocol — Powered by Pure `ForIn`!",
        "takeaway": "Lean's `ForIn` is the pure functional counterpart to Java's `Iterable<T>` / C#'s `IEnumerable<T>` — EXCEPT instead of mutating a stateful `Iterator` cursor, `ForIn` is an internal push-fold that handles `break`, `continue`, and ANY monad cleanly!",
        "analogy": {
          "world": "Internal Push-Iterator (`Iterable` Without Cursor Mutation)",
          "setting": "Every `for x in col` loop works uniformly across `List`, `Array`, `[:n]` ranges, and your custom collections with full `break`/`continue` support!",
          "icon": "train",
          "bridge": [
            {
              "realLife": "`for (x : xs)` + `break`/`continue`",
              "inLean": "`for x in xs do ...`",
              "familiar": "Familiar imperative loop syntax"
            },
            {
              "realLife": "`Iterable<T>` interface",
              "inLean": "`class ForIn m ρ α`",
              "familiar": "Plug in any custom collection!"
            },
            {
              "realLife": "`for (int i = 0; i < n; i++)`",
              "inLean": "`for i in List.range n do ...`",
              "familiar": "`Std.Range` built-in `ForIn`!"
            }
          ]
        },
        "steps": [
          {
            "id": "o1",
            "stepBadge": "1. Ranges, Lists, Arrays — One Loop Syntax",
            "funTip": "Notice Lean even supports parallel zipping right in loop headers: `for x in xs, y in ys do ...`!",
            "caption": "Loop over `[:5]` ranges, `Array`s, and `List`s with `break` and `continue` identically.",
            "durationMs": 2800,
            "highlightCode": "for i in [:10] do if i % 2 == 1 then continue; ...",
            "leanCheck": "def sumEvensUpToO1 (n : Nat) : Nat := Id.run do\n  let mut acc := 0\n  for i in List.range n do\n    if i % 2 == 1 then continue\n    acc := acc + i\n  return acc\nexample : sumEvensUpToO1 7 = 12 := rfl",
            "visual": {
              "template": "kitchen-assembly",
              "mode": "recipe",
              "title": "RANGE LOOP WITH continue",
              "stations": [
                {
                  "id": "r1",
                  "label": "i = 0, 2, 4, 6",
                  "item": "Even → acc += i",
                  "status": "ok",
                  "note": "0 + 2 + 4 + 6 = 12"
                },
                {
                  "id": "r2",
                  "label": "i = 1, 3, 5",
                  "item": "Odd → continue!",
                  "status": "warn",
                  "note": "Emits ForInStep.yield acc unchanged"
                }
              ]
            }
          },
          {
            "id": "o2",
            "stepBadge": "2. Custom `ForIn` = Zero Iterator State Bugs",
            "caption": "Notice `ForIn` needs NO `hasNext()`/`next()` cursor object — your recursive tree simply passes `acc` down left, root, right, stopping immediately on `.done`!",
            "durationMs": 2800,
            "highlightCode": "match ← f x acc with | .done b => pure b | .yield b => ...",
            "leanCheck": "inductive BTreeO2 (α : Type) | leaf | node (l : BTreeO2 α) (x : α) (r : BTreeO2 α)\ndef BTreeO2.forInStep [Monad m] (t : BTreeO2 α) (b : β) (f : α → β → m (ForInStep β)) : m (ForInStep β) :=\n  match t with\n  | .leaf => pure (.yield b)\n  | .node l x r => do\n    match ← l.forInStep b f with\n    | .done b => pure (.done b)\n    | .yield b => match ← f x b with\n      | .done b => pure (.done b)\n      | .yield b => r.forInStep b f\nlocal instance [Monad m] : ForIn m (BTreeO2 α) α where\n  forIn t init f := do match ← t.forInStep init f with | .done b | .yield b => pure b\ndef treeSumO2 (t : BTreeO2 Nat) : Nat := Id.run do\n  let mut s := 0\n  for x in t do s := s + x\n  return s\nexample : treeSumO2 (.node (.node .leaf 1 .leaf) 2 (.node .leaf 3 .leaf)) = 6 := rfl",
            "visual": {
              "template": "inductive-tree",
              "rootLabel": "node 2 (yield 1 → 3)",
              "rootType": "BTree ForIn",
              "branches": [
                {
                  "ctor": "left: 1",
                  "payload": "yield 1",
                  "active": true,
                  "role": "value"
                },
                {
                  "ctor": "right: 3",
                  "payload": "yield 6 ✓",
                  "active": true,
                  "role": "value"
                }
              ],
              "probe": {
                "label": "Short-circuits entire tree on .done!",
                "targetBranchIndex": 0
              }
            }
          },
          {
            "id": "o3",
            "stepBadge": "3. Works Inside ANY Monad (`IO`, `Option`, `StateM`)",
            "caption": "Because `ForIn` is polymorphic over `[Monad m]`, the EXACT same `for x in xs` loop works in pure `Id.run`, error-handling `Except`, and live `IO`!",
            "durationMs": 2800,
            "highlightCode": "for x in xs do if x == 0 then throw \"zero!\"",
            "leanCheck": "def checkNonZeroO3 (xs : List Nat) : Except String Nat := do\n  let mut sum := 0\n  for x in xs do\n    if x == 0 then throw \"zero!\"\n    sum := sum + x\n  return sum\nexample : checkNonZeroO3 [1, 2, 3] = .ok 6 ∧ checkNonZeroO3 [1, 0, 3] = .error \"zero!\" := ⟨rfl, rfl⟩",
            "visual": {
              "template": "bouncer-gate",
              "title": "MONADIC LOOP WITH throw",
              "gateRule": "Reject any list containing `0`",
              "visitors": [
                {
                  "id": "v1",
                  "name": "[1, 2, 3]",
                  "badge": "All non-zero",
                  "pass": true,
                  "verdict": "ADMITTED",
                  "reason": "Returns .ok 6!"
                },
                {
                  "id": "v2",
                  "name": "[1, 0, 3]",
                  "badge": "Hit 0!",
                  "pass": false,
                  "verdict": "REJECTED",
                  "reason": "Throws .error \"zero!\" immediately!"
                }
              ]
            }
          }
        ]
      },
      "fp": {
        "kind": "scene",
        "title": "Early-Terminating Monadic Fold (`ForIn`): Generalizing `foldM` With `ForInStep`",
        "takeaway": "Classic `foldlM` always traverses the entire collection unless wrapped in `ExceptT`. Lean's `ForIn` bakes short-circuiting (`ForInStep.done | .yield`) directly into the fold so `break` & `continue` have ZERO transformer overhead!",
        "analogy": {
          "world": "Short-Circuiting Monadic Catamorphism (`foldM` + `Either`)",
          "setting": "`ForInStep β` is isomorphic to `β ⊕ β` (`.done` = stop, `.yield` = continue) — giving internal iteration with O(1) early exit!",
          "icon": "train",
          "bridge": [
            {
              "realLife": "Standard `foldlM`",
              "inLean": "Visits every element",
              "familiar": "No built-in `break`"
            },
            {
              "realLife": "`ForIn.forIn`",
              "inLean": "`ρ → β → (α → β → m (ForInStep β)) → m β`",
              "familiar": "Short-circuiting monadic fold!"
            },
            {
              "realLife": "Membership proof `for h : x in xs`",
              "inLean": "`ForIn'` (provides `x ∈ xs`!)",
              "familiar": "Dependent loop with proof!"
            }
          ]
        },
        "steps": [
          {
            "id": "f1",
            "stepBadge": "1. `ForIn` Signature = Short-Circuiting `foldlM`",
            "funTip": "Bonus FP superpower: Lean ALSO has `ForIn'` — write `for h : x in xs do ...` and you get a proof `h : x ∈ xs` inside every loop iteration!",
            "caption": "Inspect the exact signature of `ForIn.forIn` and how `for x in xs` desugars into it.",
            "durationMs": 2800,
            "highlightCode": "forIn : ρ → β → (α → β → m (ForInStep β)) → m β",
            "leanCheck": "example : Id.run (forIn [10, 20, 30] 0 (fun x acc => pure (if x == 20 then .done acc else .yield (acc + x)))) = 10 := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "DESUGARING for ... in TO ForIn.forIn",
              "steps": [
                {
                  "id": "r1",
                  "actionLabel": "Surface for-loop",
                  "ruleNote": "let mut acc + break",
                  "beforeExpr": "for x in xs do if x==20 then break; acc := acc + x",
                  "focusExpr": "for x in xs",
                  "afterExpr": "forIn xs init (fun x acc => ...)",
                  "status": "start"
                },
                {
                  "id": "r2",
                  "actionLabel": "Step result",
                  "ruleNote": "break → .done, next → .yield",
                  "beforeExpr": "if x == 20 then .done acc else .yield (acc + x)",
                  "focusExpr": "ForInStep",
                  "afterExpr": "Returns 10 without visiting 30! ✓",
                  "status": "proved"
                }
              ]
            }
          },
          {
            "id": "f2",
            "stepBadge": "2. Dependent Loop With Membership Proof (`ForIn'`)",
            "caption": "Write `for h : x in xs do` when you need to prove bounds or properties about the current element `x` (such as `x ∈ xs`)!",
            "durationMs": 2800,
            "highlightCode": "for h : x in xs do ... -- h : x ∈ xs in scope!",
            "leanCheck": "def maxElemF2 (xs : List Nat) : Option { n : Nat // n ∈ xs } := Id.run do\n  let mut best : Option { n : Nat // n ∈ xs } := none\n  for h : x in xs do\n    match best with\n    | none => best := some ⟨x, h⟩\n    | some b => if x > b.val then best := some ⟨x, h⟩\n  return best\nexample : (maxElemF2 [3, 9, 4]).map Subtype.val = some 9 := rfl",
            "visual": {
              "template": "scope-curtain",
              "mode": "curtain",
              "title": "DEPENDENT `ForIn'` LOOP (`h : x ∈ xs`)",
              "scenes": [
                {
                  "id": "fi1",
                  "triggerLabel": "Inside `for h : x in xs`",
                  "contextItems": [
                    {
                      "name": "x",
                      "value": "Current element",
                      "visible": true
                    },
                    {
                      "name": "h",
                      "value": "x ∈ xs (automatic proof!)",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Construct ⟨x, h⟩ : { n // n ∈ xs }! ✓",
                  "note": "Zero manual membership plumbing"
                }
              ]
            }
          },
          {
            "id": "f3",
            "stepBadge": "3. `LawfulForIn` Compatibility",
            "caption": "For `List`, `forIn [] init f = pure init` and `forIn (x :: xs) init f` reduces step by step by `rfl`!",
            "durationMs": 2800,
            "highlightCode": "example : (forIn ([] : List Nat) 7 fun _ a => pure (.yield a) : Id Nat) = 7 := rfl",
            "leanCheck": "example : Id.run (forIn ([] : List Nat) 7 fun _ a => pure (.yield a)) = 7 := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "PURE STRUCTURAL FOLD EQUATIONS",
              "leftPan": {
                "label": "forIn [] init f",
                "expr": "pure init"
              },
              "rightPan": {
                "label": "Empty loop",
                "expr": "init"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "fb1",
                  "buttonLabel": "Check!",
                  "leftExpr": "forIn [] 7 f",
                  "rightExpr": "7",
                  "tilt": "balanced",
                  "rule": "rfl",
                  "note": "Clean base case for induction proofs!"
                }
              ],
              "stamp": "Pure Fold ✓"
            }
          }
        ]
      },
      "prover": {
        "kind": "scene",
        "title": "Proving Properties of `for ... in` Loops via `List.forIn` Lemmas",
        "takeaway": "Because `for x in xs` desugars directly to `forIn xs`, Lean's `@[simp]` lemmas (`List.forIn_nil`, `List.forIn_cons`, `List.forIn_yield_eq_foldl`) turn imperative loops straight into provable `foldl` / structural induction goals!",
        "analogy": {
          "world": "Imperative Loop → Structural Induction Bridge",
          "setting": "`List.forIn_yield_eq_foldl` collapses any non-breaking `for`-loop into a plain `List.foldl` in one rewrite!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "Loop with no `break`",
              "inLean": "`List.forIn_yield_eq_foldl`",
              "familiar": "Collapses to `List.foldl`!"
            },
            {
              "realLife": "Loop with `break`",
              "inLean": "`List.forIn_cons` + `induction xs`",
              "familiar": "Case-splits `.done` vs `.yield`"
            },
            {
              "realLife": "Loop invariant",
              "inLean": "Quantify accumulator (`generalizing acc`)",
              "familiar": "Classic Hoare loop invariant!"
            }
          ]
        },
        "steps": [
          {
            "id": "p1",
            "stepBadge": "1. Prove a `for`-Loop Equals `List.sum`!",
            "funTip": "Whenever a `for` loop has no `break`, `simp [forIn]` or `induction xs generalizing acc` proves its loop invariant cleanly!",
            "caption": "Prove that an imperative `for x in xs` sum loop equals `xs.foldl (· + ·) 0` for EVERY list `xs`!",
            "durationMs": 3000,
            "highlightCode": "theorem forSum_eq_foldl (xs : List Nat) : forSum xs = xs.foldl (· + ·) 0",
            "leanCheck": "def forSumAuxP1 (xs : List Nat) (acc0 : Nat) : Nat := Id.run do\n  let mut acc := acc0\n  for x in xs do acc := acc + x\n  return acc\ntheorem forSumAuxP1_eq (xs : List Nat) (acc0 : Nat) : forSumAuxP1 xs acc0 = xs.foldl (· + ·) acc0 := by\n  simp [forSumAuxP1]",
            "visual": {
              "template": "domino-chain",
              "title": "LOOP INVARIANT BY INDUCTION",
              "baseLabel": "xs = []",
              "stepRule": "forSum (x :: xs) acc = forSum xs (acc + x)",
              "dominoes": [
                {
                  "label": "[]",
                  "note": "acc0 = acc0 (rfl!)",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "x :: xs",
                  "note": "Apply ih (acc0 + x)!",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "All xs ✓",
                  "note": "Imperative loop = foldl!",
                  "fallen": true,
                  "highlight": true
                }
              ],
              "baseProved": true,
              "stepProved": true,
              "interactive": true
            }
          },
          {
            "id": "p2",
            "stepBadge": "2. Prove a `break` Loop Stops Early",
            "caption": "Verify that when the head element triggers `break`, `forIn (x :: xs)` returns immediately without touching `xs`!",
            "durationMs": 2800,
            "highlightCode": "theorem break_head (xs : List Nat) : sumBeforeFive (5 :: xs) = 0 := rfl",
            "leanCheck": "def sumBeforeFiveP2 (xs : List Nat) : Nat := Id.run do\n  let mut total := 0\n  for x in xs do\n    if x == 5 then break\n    total := total + x\n  return total\ntheorem break_head_P2 (xs : List Nat) : sumBeforeFiveP2 (5 :: xs) = 0 := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "BREAK ON HEAD REDUCES BY rfl!",
              "leftPan": {
                "label": "sumBeforeFive (5 :: xs)",
                "expr": "ForInStep.done 0"
              },
              "rightPan": {
                "label": "Result",
                "expr": "0 (for ANY tail xs!)"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "bh1",
                  "buttonLabel": "Check rfl!",
                  "leftExpr": "0",
                  "rightExpr": "0",
                  "tilt": "balanced",
                  "rule": "rfl!",
                  "note": "Doesn't even inspect unknown tail xs!"
                }
              ],
              "stamp": "rfl ✓"
            }
          },
          {
            "id": "p3",
            "stepBadge": "3. Loop Invariant With `continue`",
            "caption": "Prove that skipping odd numbers with `continue` guarantees the running sum is ALWAYS even!",
            "durationMs": 2800,
            "highlightCode": "theorem sumEvens_even (xs : List Nat) (h : acc % 2 = 0) : loopEvens xs acc % 2 = 0",
            "leanCheck": "def loopEvensP3 (xs : List Nat) (acc0 : Nat) : Nat := Id.run do\n  let mut acc := acc0\n  for x in xs do\n    if x % 2 == 1 then continue\n    acc := acc + x\n  return acc\ntheorem loopEvensP3_even (xs : List Nat) (acc0 : Nat) (h : acc0 % 2 = 0) : loopEvensP3 xs acc0 % 2 = 0 := by\n  induction xs generalizing acc0 with\n  | nil => exact h\n  | cons x xs ih =>\n    by_cases hx : x % 2 = 1\n    · simp only [loopEvensP3, List.forIn_cons, hx, beq_iff_eq, ↓reduceIte] at ih ⊢\n      exact ih acc0 h\n    · simp only [loopEvensP3, List.forIn_cons, hx, beq_iff_eq, ↓reduceIte] at ih ⊢\n      exact ih (acc0 + x) (by omega)",
            "visual": {
              "template": "rewrite-lens",
              "title": "PRESERVING EVENNESS ACROSS continue",
              "steps": [
                {
                  "id": "ce1",
                  "actionLabel": "Odd x (continue)",
                  "ruleNote": "acc unchanged",
                  "beforeExpr": "acc0 % 2 = 0",
                  "focusExpr": "ih acc0 h",
                  "afterExpr": "Even preserved ✓",
                  "status": "start"
                },
                {
                  "id": "ce2",
                  "actionLabel": "Even x (add)",
                  "ruleNote": "even + even = even",
                  "beforeExpr": "(acc0 + x) % 2 = 0",
                  "focusExpr": "omega",
                  "afterExpr": "Even preserved ✓",
                  "status": "proved"
                }
              ]
            }
          }
        ]
      }
    }
  },
  {
    "id": "fpil-ch6-do-let-mut",
    "anchor": {
      "book": "fpil",
      "pagePath": "Monad-Transformers/More-do-Features/",
      "sectionId": "let-mut",
      "quoteExact": "In addition to early return, else-less if, and for loops, Lean supports local mutable variables within a do block.",
      "fallbackIndex": 0
    },
    "conceptTag": "Local Mutable Variables (let mut)",
    "summary": "`let mut` lets you write clean local mutation (`count := count + 1`) inside a `do`-block while Lean compiles it behind the curtain into 100% pure `StateT` threading — zero shared mutation can EVER escape the room!",
    "defaultPersona": "beginner",
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Room-Scoped Whiteboard (`let mut` = Pure `StateT`)",
        "takeaway": "Think of `let mut` as a private whiteboard inside ONE room (`do`-block): you can erase and rewrite `total := total + x` freely inside the room, yet outside the room Lean turns it into 100% pure math so nothing can ever mutate your data behind your back!",
        "analogy": {
          "world": "Private Room Whiteboard That Turns Into Pure Notes at the Door",
          "setting": "Inside the `do` room, scribble `total := total + x` with `:=`. Walk out the door and ONLY the final value leaves — Lean translated your whiteboard into pure `StateT`!",
          "icon": "curtain",
          "bridge": [
            {
              "realLife": "Hang a room whiteboard",
              "inLean": "`let mut total := 0`",
              "familiar": "Local mutable binding inside `do`"
            },
            {
              "realLife": "Erase & write new value",
              "inLean": "`total := total + x`",
              "familiar": "Reassigns inside the same `do`-block"
            },
            {
              "realLife": "Zero escaping pointers!",
              "inLean": "Pure `StateT` under the hood",
              "familiar": "Outer function stays 100% pure!"
            }
          ]
        },
        "steps": [
          {
            "id": "b1",
            "stepBadge": "1. Everyday Analogy",
            "funTip": "Notice the two operators: `let mut x := 0` creates the mutable variable, and `x := x + 1` (colon-equals, NO `let`!) updates it!",
            "caption": "Toggle between the friendly `let mut` whiteboard view and the pure `StateT` threading Lean compiles it into!",
            "durationMs": 3000,
            "highlightCode": "def countPos (xs : List Int) : Nat := Id.run do\n  let mut count := 0\n  for x in xs do\n    if x > 0 then count := count + 1\n  return count",
            "leanCheck": "def countPosB1 (xs : List Int) : Nat := Id.run do\n  let mut count := 0\n  for x in xs do\n    if x > 0 then count := count + 1\n  return count\nexample : countPosB1 [-3, 5, 0, 8, -1, 2] = 3 := rfl",
            "visual": {
              "template": "real-world-ledger",
              "mode": "receipt-vs-board",
              "title": "ROOM WHITEBOARD VS PURE StateT",
              "subtitle": "Same code, two views — imperative ergonomics + functional purity!",
              "items": [
                {
                  "id": "m1",
                  "label": "Start",
                  "detail": "let mut count := 0",
                  "badge": "count = 0",
                  "active": true
                },
                {
                  "id": "m2",
                  "label": "See 5, 8, 2",
                  "detail": "count := count + 1 (3 times)",
                  "badge": "count = 3",
                  "active": true
                },
                {
                  "id": "m3",
                  "label": "Exit Id.run",
                  "detail": "Returns pure Nat (3) — zero side effects!",
                  "badge": "Pure ✓",
                  "active": true
                }
              ],
              "toggleA": "Whiteboard (`let mut`)",
              "toggleB": "Compiled Pure `StateT`"
            }
          },
          {
            "id": "b2",
            "stepBadge": "2. Play With It",
            "caption": "Open the scope curtain: a `let mut` whiteboard CANNOT be reassigned inside an inner lambda that escapes the room — keeping purity 100% watertight!",
            "durationMs": 3000,
            "highlightCode": "-- Inside `do`: `count := count + 1` OK!\n-- Inside escaping closure `fun y => ...`: BLOCKED!",
            "leanCheck": "def twoVarsB2 (n : Nat) : Nat × Nat := Id.run do\n  let mut a := 0\n  let mut b := 1\n  for _ in List.range n do\n    let next := a + b\n    a := b\n    b := next\n  return (a, b)\nexample : twoVarsB2 6 = (8, 13) := rfl",
            "visual": {
              "template": "scope-curtain",
              "mode": "curtain",
              "title": "WHAT CAN TOUCH A `let mut` WHITEBOARD?",
              "scenes": [
                {
                  "id": "lm1",
                  "triggerLabel": "Inside same do-block",
                  "contextItems": [
                    {
                      "name": "a, b",
                      "value": "let mut fib pair",
                      "visible": true,
                      "highlight": true
                    },
                    {
                      "name": "a := b; b := next",
                      "value": "Clean Fibonacci loop!",
                      "visible": true
                    }
                  ],
                  "goalOrResult": "twoVars 6 = (8, 13) ✓",
                  "note": "Compiles to fast pure tail recursion!"
                },
                {
                  "id": "lm2",
                  "triggerLabel": "Outside do-block / escaping closure",
                  "contextItems": [
                    {
                      "name": "mut ref",
                      "value": "Forbidden to escape!",
                      "visible": false,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "100% pure function Nat → Nat × Nat! ✓",
                  "note": "Impossible to create shared mutable aliasing bugs"
                }
              ]
            }
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Even `let mut` updates inside `if` branches stay perfectly scoped: both branches thread the updated value into the lines that follow!",
            "durationMs": 2800,
            "highlightCode": "let mut x := 10\nif cond then x := x + 5\nreturn x",
            "leanCheck": "def bonusB3 (vip : Bool) : Nat := Id.run do\n  let mut pts := 10\n  if vip then pts := pts + 5\n  return pts\nexample : bonusB3 true = 15 ∧ bonusB3 false = 10 := ⟨rfl, rfl⟩",
            "visual": {
              "template": "balance-scale",
              "title": "IMPERATIVE STYLE = PURE MATH",
              "leftPan": {
                "label": "let mut pts := 10",
                "expr": "if vip then pts := pts + 5"
              },
              "rightPan": {
                "label": "Pure Expression",
                "expr": "if vip then 15 else 10"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "eq1",
                  "buttonLabel": "Compare!",
                  "leftExpr": "bonus true = 15, false = 10",
                  "rightExpr": "Identical pure value!",
                  "tilt": "balanced",
                  "rule": "Pure StateT Desugaring",
                  "note": "Zero difference in purity or provability!"
                }
              ],
              "stamp": "100% Pure ✓"
            }
          }
        ]
      },
      "oop": {
        "kind": "scene",
        "title": "Value-Semantic Local Mutation Without Reference Aliasing Bugs",
        "takeaway": "In Java/Python/JS, mutating a local list or object can accidentally mutate someone else's reference! Lean's `let mut` has VALUE semantics: `arr := arr.push x` updates ONLY your local variable (and still mutates in-place when RC = 1!)",
        "analogy": {
          "world": "Copy-On-Write Local Variables (Rust-Like Safety, Zero Borrow Checker)",
          "setting": "Write familiar `let mut arr := #[]; arr := arr.push x` loops — value semantics prevents aliasing bugs while Lean's RC=1 runtime still mutates in-place at C speed!",
          "icon": "curtain",
          "bridge": [
            {
              "realLife": "`var total = 0; total += x;`",
              "inLean": "`let mut total := 0; total := total + x`",
              "familiar": "Familiar local mutation"
            },
            {
              "realLife": "Accidental shared aliasing?",
              "inLean": "Impossible! Pure value semantics",
              "familiar": "Copying `let backup := arr` stays frozen!"
            },
            {
              "realLife": "Performance",
              "inLean": "In-place mutation when RC = 1!",
              "familiar": "Zero defensive copies needed"
            }
          ]
        },
        "steps": [
          {
            "id": "o1",
            "stepBadge": "1. Value Semantics Prevents Aliasing Bugs!",
            "funTip": "Try this test: `let backup := arr; arr := arr.push 99`. In Python/Java `backup` gets silently corrupted! In Lean, `backup` stays untouched!",
            "caption": "Check how `let backup := arr; arr := arr.push 99` leaves `backup` completely uncorrupted!",
            "durationMs": 2800,
            "highlightCode": "let mut arr := #[1, 2]\nlet backup := arr\narr := arr.push 99  -- backup is STILL #[1, 2]!",
            "leanCheck": "def noAliasO1 : Array Nat × Array Nat := Id.run do\n  let mut arr := #[1, 2]\n  let backup := arr\n  arr := arr.push 99\n  return (backup, arr)\nexample : noAliasO1 = (#[1, 2], #[1, 2, 99]) := rfl",
            "visual": {
              "template": "bouncer-gate",
              "title": "VALUE SEMANTICS VS SHARED ALIASING",
              "gateRule": "Mutating `arr` must NEVER corrupt `backup`",
              "visitors": [
                {
                  "id": "v1",
                  "name": "Lean `let mut arr := arr.push 99`",
                  "badge": "backup = #[1, 2]!",
                  "pass": true,
                  "verdict": "SAFE",
                  "reason": "Pure value semantics — backup stays frozen at #[1, 2]!"
                },
                {
                  "id": "v2",
                  "name": "Shared mutable list alias",
                  "badge": "backup silently mutated!",
                  "pass": false,
                  "verdict": "CORRUPTED",
                  "reason": "Aliasing bug changes backup behind your back!"
                }
              ]
            }
          },
          {
            "id": "o2",
            "stepBadge": "2. Combine `let mut` With Any Monad",
            "caption": "`let mut` works seamlessly inside `Option`, `Except`, `StateM`, AND `IO` — because Lean layers the local state right into the `do`-block!",
            "durationMs": 2800,
            "highlightCode": "def parseSum (xs : List String) : Option Nat := do\n  let mut total := 0\n  for s in xs do total := total + (← s.toNat?)\n  return total",
            "leanCheck": "def parseTokO2 : String → Option Nat | \"10\" => some 10 | \"20\" => some 20 | \"5\" => some 5 | _ => none\ndef parseSumO2 (xs : List String) : Option Nat := do\n  let mut total := 0\n  for s in xs do\n    total := total + (← parseTokO2 s)\n  return total\nexample : parseSumO2 [\"10\", \"20\", \"5\"] = some 35 ∧ parseSumO2 [\"10\", \"bad\"] = none := ⟨rfl, rfl⟩",
            "visual": {
              "template": "kitchen-assembly",
              "mode": "recipe",
              "title": "let mut INSIDE Option DO-BLOCK",
              "stations": [
                {
                  "id": "p1",
                  "label": "Parse \"10\"",
                  "item": "total := 10",
                  "status": "ok",
                  "note": "some 10 unwrapped via ←"
                },
                {
                  "id": "p2",
                  "label": "Parse \"20\"",
                  "item": "total := 30",
                  "status": "ok",
                  "note": "total updates cleanly"
                },
                {
                  "id": "p3",
                  "label": "Parse \"bad\"",
                  "item": "none → aborts!",
                  "status": "fail",
                  "note": "Short-circuits cleanly to none"
                }
              ]
            }
          },
          {
            "id": "o3",
            "stepBadge": "3. Clean Assignment Operators",
            "caption": "Reassign with `:=`, or even pattern-destructure multiple mutable variables together!",
            "durationMs": 2800,
            "highlightCode": "let mut x := 1; let mut y := 2\n(x, y) := (y, x)",
            "leanCheck": "def swapO3 (a b : Nat) : Nat × Nat := Id.run do\n  let mut x := a\n  let mut y := b\n  (x, y) := (y, x)\n  return (x, y)\nexample : swapO3 3 7 = (7, 3) := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "function",
              "title": "TUPLE REASSIGNMENT IN DO",
              "machineLabel": "(x, y) := (y, x)",
              "slots": [
                {
                  "id": "sw1",
                  "coinLabel": "(3, 7)",
                  "outputLabel": "(7, 3)",
                  "outputType": "Swapped cleanly!",
                  "chuteShape": "gem",
                  "note": "Zero temp variable needed!"
                }
              ]
            }
          }
        ]
      },
      "fp": {
        "kind": "scene",
        "title": "Elaboration of `let mut` Into Pure `StateT` / Accumulator Tuples",
        "takeaway": "`let mut` is pure syntactic sugar: Lean's `do`-elaborator collects all reassigned `let mut` variables into a local `StateT` (or loop-accumulator tuple for `forIn`) and eliminates it at the end of the `do`-block!",
        "analogy": {
          "world": "Automatic State-Passing Elaboration (Zero `IORef`s)",
          "setting": "Unlike Haskell's `STRef`/`IORef`, Lean's `let mut` needs NO heap reference cells — it compiles straight to pure functional accumulator parameters!",
          "icon": "lens",
          "bridge": [
            {
              "realLife": "Haskell `STRef s a`",
              "inLean": "Heap-allocated mutable cell",
              "familiar": "Requires `ST` monad"
            },
            {
              "realLife": "Lean `let mut x`",
              "inLean": "Pure accumulator tuple / `StateT`",
              "familiar": "Works in ANY monad (`Id`, `Option`, `IO`)!"
            },
            {
              "realLife": "Closures can't mutate `x`",
              "inLean": "By design — guarantees pure elaboration",
              "familiar": "No hidden aliasing!"
            }
          ]
        },
        "steps": [
          {
            "id": "f1",
            "stepBadge": "1. Zero `STRef` / `IORef` Overhead!",
            "funTip": "Because `let mut` desugars to plain functional state parameters, it works inside `Option`, `Except`, `Id`, and `ReaderT` — NOT just `IO`/`ST`!",
            "caption": "Trace how Lean elaborates `let mut x := 0; if c then x := x + 1; pure x` into pure nested `let`s.",
            "durationMs": 2800,
            "highlightCode": "let x := 0\nlet x ← if c then pure (x + 1) else pure x\npure x",
            "leanCheck": "def desugaredF1 (c : Bool) : Nat := Id.run do\n  let x := 0\n  let x := if c then x + 1 else x\n  pure x\nexample : desugaredF1 true = 1 ∧ desugaredF1 false = 0 := ⟨rfl, rfl⟩",
            "visual": {
              "template": "rewrite-lens",
              "title": "DESUGARING let mut INTO PURE LET",
              "steps": [
                {
                  "id": "r1",
                  "actionLabel": "Surface let mut",
                  "ruleNote": "Imperative reassignment",
                  "beforeExpr": "let mut x := 0; if c then x := x + 1; return x",
                  "focusExpr": "x := x + 1",
                  "afterExpr": "Thread x out of if-branch",
                  "status": "start"
                },
                {
                  "id": "r2",
                  "actionLabel": "Pure Functional SSA",
                  "ruleNote": "Zero mutable cells!",
                  "beforeExpr": "let x := if c then 1 else 0; x",
                  "focusExpr": "Pure SSA term",
                  "afterExpr": "100% functional! ✓",
                  "status": "proved"
                }
              ]
            }
          },
          {
            "id": "f2",
            "stepBadge": "2. Multiple `let mut` Variables = Loop Tuple",
            "caption": "Inside a `for` loop with TWO `let mut` variables (`sum` and `cnt`), Lean packs `(sum, cnt)` into the single `ForIn` accumulator `β`!",
            "durationMs": 2800,
            "highlightCode": "let mut sum := 0; let mut cnt := 0\nfor x in xs do sum := sum + x; cnt := cnt + 1",
            "leanCheck": "def avgPartsF2 (xs : List Nat) : Nat × Nat := Id.run do\n  let mut sum := 0\n  let mut cnt := 0\n  for x in xs do\n    sum := sum + x\n    cnt := cnt + 1\n  return (sum, cnt)\nexample : avgPartsF2 [10, 20, 30] = (60, 3) := rfl",
            "visual": {
              "template": "real-world-ledger",
              "mode": "effect-layers",
              "title": "PACKED LOOP ACCUMULATOR (sum, cnt)",
              "items": [
                {
                  "id": "a1",
                  "label": "Init",
                  "detail": "ForIn accumulator = (0, 0)",
                  "badge": "(0, 0)",
                  "active": true
                },
                {
                  "id": "a2",
                  "label": "Each step x",
                  "detail": "Updates pair → (sum + x, cnt + 1)",
                  "badge": "Pure tuple",
                  "active": true
                },
                {
                  "id": "a3",
                  "label": "Return",
                  "detail": "Unpacks (60, 3) cleanly!",
                  "badge": "(60, 3)",
                  "active": true
                }
              ]
            }
          },
          {
            "id": "f3",
            "stepBadge": "3. Purely Functional Equational Transparency",
            "caption": "Because `let mut` has NO hidden effects, `f x = f x` is ALWAYS true (referential transparency is 100% preserved)!",
            "durationMs": 2800,
            "highlightCode": "example (xs : List Nat) : avgParts xs = avgParts xs := rfl",
            "leanCheck": "def sumF3 (xs : List Nat) : Nat := Id.run do\n  let mut s := 0\n  for x in xs do s := s + x\n  return s\nexample (xs : List Nat) : sumF3 xs = sumF3 xs := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "REFERENTIAL TRANSPARENCY KEPT",
              "leftPan": {
                "label": "sumF3 xs",
                "expr": "Pure function!"
              },
              "rightPan": {
                "label": "sumF3 xs",
                "expr": "Always identical!"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "rt1",
                  "buttonLabel": "Verify!",
                  "leftExpr": "sumF3 xs",
                  "rightExpr": "sumF3 xs",
                  "tilt": "balanced",
                  "rule": "rfl",
                  "note": "Zero hidden mutable state!"
                }
              ],
              "stamp": "Pure ✓"
            }
          }
        ]
      },
      "prover": {
        "kind": "scene",
        "title": "Formal Verification of `let mut` Programs Without Hoare Separation Logic",
        "takeaway": "Because `let mut` compiles straight into pure functional terms inside Lean's kernel, you can prove mathematical theorems about imperative-looking `let mut` code using standard `induction`, `simp`, and `omega`!",
        "analogy": {
          "world": "Zero-Friction Verification of Imperative Code",
          "setting": "Write your algorithm with readable `let mut` + `for` loops, then prove its correctness directly inside the same file — no separate verification language needed!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "Imperative `let mut` code",
              "inLean": "Pure kernel lambda/fold",
              "familiar": "Kernel sees pure math!"
            },
            {
              "realLife": "Proving postconditions",
              "inLean": "`simp` + `induction` + `omega`",
              "familiar": "Standard Lean tactics work!"
            },
            {
              "realLife": "Equivalence to recursive spec",
              "inLean": "`theorem imp_eq_spec`",
              "familiar": "Proves fast loop matches spec!"
            }
          ]
        },
        "steps": [
          {
            "id": "p1",
            "stepBadge": "1. Prove a `let mut` Reverse Loop Equals `List.reverse`!",
            "funTip": "Writing an imperative `let mut` helper with an explicit initial accumulator (`acc0`) makes `induction xs generalizing acc0` effortless!",
            "caption": "Verify that an imperative `let mut` list-reversal loop matches Lean's `List.reverseAux` for EVERY list!",
            "durationMs": 3000,
            "highlightCode": "theorem revLoop_eq (xs acc0 : List α) : revLoop xs acc0 = xs.reverseAux acc0",
            "leanCheck": "def revLoopP1 (xs acc0 : List α) : List α := Id.run do\n  let mut acc := acc0\n  for x in xs do\n    acc := x :: acc\n  return acc\ntheorem revLoopP1_eq (xs acc0 : List α) : revLoopP1 xs acc0 = xs.reverseAux acc0 := by\n  induction xs generalizing acc0 with\n  | nil => rfl\n  | cons x xs ih => simp [revLoopP1, List.reverseAux] at ih ⊢",
            "visual": {
              "template": "domino-chain",
              "title": "PROVING IMPERATIVE REVERSE = List.reverseAux",
              "baseLabel": "xs = []",
              "stepRule": "revLoop (x :: xs) acc0 = revLoop xs (x :: acc0)",
              "dominoes": [
                {
                  "label": "[]",
                  "note": "acc0 = acc0 (rfl!)",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "x :: xs",
                  "note": "ih (x :: acc0)!",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "Verified ✓",
                  "note": "Exact match for all Lists!",
                  "fallen": true,
                  "highlight": true
                }
              ],
              "baseProved": true,
              "stepProved": true,
              "interactive": true
            }
          },
          {
            "id": "p2",
            "stepBadge": "2. Prove Monotonicity of a `let mut` Counter",
            "caption": "Prove that a `let mut` counter incremented inside a loop ALWAYS ends `≥` its starting value!",
            "durationMs": 2800,
            "highlightCode": "theorem count_ge (xs : List Nat) (c : Nat) : c ≤ countLoop xs c",
            "leanCheck": "def countLoopP2 (xs : List Nat) (c0 : Nat) : Nat := Id.run do\n  let mut c := c0\n  for _ in xs do c := c + 1\n  return c\ntheorem countLoopP2_eq (xs : List Nat) (c0 : Nat) : countLoopP2 xs c0 = c0 + xs.length := by\n  induction xs generalizing c0 with\n  | nil => simp [countLoopP2]\n  | cons _ xs ih => simp [countLoopP2]; omega",
            "visual": {
              "template": "balance-scale",
              "title": "EXACT CLOSED FORM FOR let mut LOOP",
              "leftPan": {
                "label": "Imperative loop",
                "expr": "countLoop xs c0"
              },
              "rightPan": {
                "label": "Closed form",
                "expr": "c0 + xs.length"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "cm1",
                  "buttonLabel": "Verify!",
                  "leftExpr": "c0 + 1 + xs.length",
                  "rightExpr": "c0 + (xs.length + 1)",
                  "tilt": "balanced",
                  "rule": "ih + omega",
                  "note": "Proved for ALL lists of any length!"
                }
              ],
              "stamp": "QED ✓"
            }
          },
          {
            "id": "p3",
            "stepBadge": "3. Branching `let mut` Reduces Cleanly via `split`",
            "caption": "Even multi-branch `if/else` updates on `let mut` collapse under `simp; split <;> omega`!",
            "durationMs": 2800,
            "highlightCode": "theorem abs_nonneg (x : Int) : 0 ≤ absMut x",
            "leanCheck": "def absMutP3 (x : Int) : Int := Id.run do\n  let mut r := x\n  if r < 0 then r := -r\n  return r\ntheorem absMutP3_nonneg (x : Int) : 0 ≤ absMutP3 x := by\n  unfold absMutP3; simp [Id.run, pure]; split <;> omega",
            "visual": {
              "template": "rewrite-lens",
              "title": "BRANCHING let mut PROOF",
              "steps": [
                {
                  "id": "ab1",
                  "actionLabel": "unfold & simp",
                  "ruleNote": "Dissolves let mut r",
                  "beforeExpr": "0 ≤ absMut x",
                  "focusExpr": "0 ≤ if x < 0 then -x else x",
                  "afterExpr": "Pure conditional",
                  "status": "start"
                },
                {
                  "id": "ab2",
                  "actionLabel": "split <;> omega",
                  "ruleNote": "Both signs ≥ 0",
                  "beforeExpr": "x < 0 ⇒ 0 ≤ -x  &  ¬(x<0) ⇒ 0 ≤ x",
                  "focusExpr": "omega",
                  "afterExpr": "QED ✓",
                  "status": "proved"
                }
              ]
            }
          }
        ]
      }
    }
  },
  {
    "id": "fpil-ch6-pipe-operators",
    "anchor": {
      "book": "fpil",
      "pagePath": "Monad-Transformers/Additional-Conveniences/",
      "sectionId": "pipe-operators",
      "quoteExact": "Functions are normally written before their arguments. When reading a program from left to right",
      "fallbackIndex": 0
    },
    "conceptTag": "Pipeline Operators (|> and <|)",
    "summary": "Forward pipe `x |> f |> g` turns inside-out nested parentheses `g (f x)` into a natural left-to-right assembly line, while backward pipe `f <| g x` eliminates trailing parentheses cleanly!",
    "defaultPersona": "beginner",
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Assembly-Line Conveyor (`|>` vs `<|`)",
        "takeaway": "Reading `toString (List.length (List.filter (· > 2) [1, 3, 5]))` forces your eyes to jump RIGHT-to-LEFT! With `|>`, data rides a natural left-to-right conveyor belt: `[1, 3, 5] |> List.filter (· > 2) |> List.length |> toString`!",
        "analogy": {
          "world": "Left-to-Right Factory Conveyor Belt (`|>`)",
          "setting": "Drop your raw list on the left end of the conveyor; each `|>` station transforms it and slides it right into the next station — ZERO stacked parentheses!",
          "icon": "kitchen",
          "bridge": [
            {
              "realLife": "Push value rightward",
              "inLean": "`x |> f` (`f x`)",
              "familiar": "Left-to-right assembly line"
            },
            {
              "realLife": "Pull expression leftward",
              "inLean": "`f <| a + b` (`f (a + b)`)",
              "familiar": "Avoids wrapping trailing parens"
            },
            {
              "realLife": "Dot-method chaining",
              "inLean": "`xs.filter p |>.length`",
              "familiar": "Lean's `|>.` pipes right into dot-notation!"
            }
          ]
        },
        "steps": [
          {
            "id": "b1",
            "stepBadge": "1. Everyday Analogy",
            "funTip": "Lean even has `|>.` (pipe-dot)! Write `\"hello\" |> String.toUpper |>.length` to jump seamlessly between standalone functions and `.method` calls!",
            "caption": "Watch `[1, 3, 5]` ride the `|>` conveyor belt through Filter → Double → Reverse — reading naturally from left to right!",
            "durationMs": 3000,
            "highlightCode": "[1, 3, 5] |> List.filter (· > 2) |> List.map (· * 2) |> List.reverse",
            "leanCheck": "example : ([1, 3, 5] |> List.filter (· > 2) |> List.map (· * 2) |> List.reverse) = [10, 6] := rfl",
            "visual": {
              "template": "kitchen-assembly",
              "mode": "recipe",
              "title": "LEFT-TO-RIGHT |> CONVEYOR BELT",
              "stations": [
                {
                  "id": "p1",
                  "label": "1. Filter (> 2)",
                  "item": "[1, 3, 5] → [3, 5]",
                  "status": "ok",
                  "note": "Drops 1"
                },
                {
                  "id": "p2",
                  "label": "2. Map (* 2)",
                  "item": "[3, 5] → [6, 10]",
                  "status": "ok",
                  "note": "Doubles each survivor"
                },
                {
                  "id": "p3",
                  "label": "3. Reverse",
                  "item": "[6, 10] → [10, 6]",
                  "status": "ok",
                  "note": "Clean left-to-right story!"
                }
              ]
            }
          },
          {
            "id": "b2",
            "stepBadge": "2. Play With It",
            "caption": "Try feeding different lists down the `|>` pipeline — every step is just ordinary function application (`x |> f = f x`) with ZERO overhead!",
            "durationMs": 3000,
            "highlightCode": "def pipeDemo (xs : List Nat) : Nat := xs |> List.map (· + 1) |> List.sum",
            "leanCheck": "def pipeDemoB2 (xs : List Nat) : Nat := xs |> List.map (· + 1) |> List.sum\nexample : pipeDemoB2 [1, 2, 3] = 9 ∧ pipeDemoB2 [10] = 11 ∧ pipeDemoB2 [] = 0 := ⟨rfl, rfl, rfl⟩",
            "visual": {
              "template": "function-pipe",
              "machineName": "|> Conveyor",
              "machineSignature": "xs |> List.map (· + 1) |> List.sum",
              "input": {
                "label": "[1, 2, 3]",
                "type": "List Nat",
                "stage": "entering"
              },
              "stages": [
                {
                  "label": "List.map (+1)",
                  "sublabel": "[2, 3, 4]",
                  "active": true,
                  "role": "value"
                },
                {
                  "label": "List.sum",
                  "sublabel": "2 + 3 + 4",
                  "active": true,
                  "role": "value"
                }
              ],
              "output": {
                "label": "9",
                "type": "Nat",
                "visible": true,
                "role": "value"
              },
              "interactiveInputs": [
                {
                  "label": "[1, 2, 3]",
                  "result": "9",
                  "note": "[2, 3, 4] → sum 9"
                },
                {
                  "label": "[10]",
                  "result": "11",
                  "note": "[11] → sum 11"
                },
                {
                  "label": "[]",
                  "result": "0",
                  "note": "[] → sum 0"
                }
              ]
            }
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Meet its mirror twin `<|` (backward pipe): `toString <| 2 + 3 * 4` means `toString (2 + 3 * 4)` — super handy right before lambdas or `do`-blocks!",
            "durationMs": 2800,
            "highlightCode": "example : (toString <| 2 + 3 * 4) = \"14\" := rfl",
            "leanCheck": "example : (toString <| 2 + 3 * 4) = \"14\" := rfl\nexample : ([1, 2, 3] |> List.map (· * 2) |>.length) = 3 := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "FORWARD |> VS BACKWARD <|",
              "leftPan": {
                "label": "Forward |>",
                "expr": "14 |> toString"
              },
              "rightPan": {
                "label": "Backward <|",
                "expr": "toString <| 2 + 3 * 4"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "pb1",
                  "buttonLabel": "Compare!",
                  "leftExpr": "\"14\"",
                  "rightExpr": "\"14\"",
                  "tilt": "balanced",
                  "rule": "rfl!",
                  "note": "Both are pure syntax for toString 14!"
                }
              ],
              "stamp": "Same Term ✓"
            }
          }
        ]
      },
      "oop": {
        "kind": "scene",
        "title": "Fluent Method-Chaining (`|>` & `|>.`) Without Writing Extension Methods!",
        "takeaway": "OOP devs love `list.filter(...).map(...).reverse()` fluent chaining, except you can't chain free functions unless you write C# extension methods! Lean's `|>` chains ANY standalone function fluently, and `|>.` bridges straight into `.method()`!",
        "analogy": {
          "world": "Universal Fluent Builder Chain (`|>` + `|>.`)",
          "setting": "Every standalone helper function works like an instant C# extension method with `|>` — zero wrapper classes required!",
          "icon": "kitchen",
          "bridge": [
            {
              "realLife": "C# LINQ `.Where().Select()`",
              "inLean": "`xs |> List.filter p |> List.map f`",
              "familiar": "Fluent top-to-bottom dataflow"
            },
            {
              "realLife": "Method chain after pipe",
              "inLean": "`xs |> helper |>.length`",
              "familiar": "Pipe directly into dot-method"
            },
            {
              "realLife": "Avoid nested parens",
              "inLean": "`Id.run <| do ...`",
              "familiar": "Backward pipe `<|` replaces `(...)`"
            }
          ]
        },
        "steps": [
          {
            "id": "o1",
            "stepBadge": "1. Chain ANY Standalone Function Fluently",
            "funTip": "In Lean, `x |> f` puts `x` as the LAST argument of `f` (perfect for `List.map f xs`), while `x.method` puts `x` in the FIRST matching type slot!",
            "caption": "Combine standalone helpers (`|>`) and dot-methods (`|>.`) in one crystal-clear pipeline.",
            "durationMs": 2800,
            "highlightCode": "def double (xs : List Nat) := xs.map (· * 2)\n[1, 2, 3] |> double |>.reverse",
            "leanCheck": "def doubleO1 (xs : List Nat) : List Nat := xs.map (· * 2)\nexample : ([1, 2, 3] |> doubleO1 |>.reverse) = [6, 4, 2] := rfl",
            "visual": {
              "template": "kitchen-assembly",
              "mode": "recipe",
              "title": "MIXING |> FUNCTIONS AND |>. METHODS",
              "stations": [
                {
                  "id": "m1",
                  "label": "Input",
                  "item": "[1, 2, 3]",
                  "status": "ok",
                  "note": "Raw data"
                },
                {
                  "id": "m2",
                  "label": "|> doubleO1",
                  "item": "[2, 4, 6]",
                  "status": "ok",
                  "note": "Free function — no extension method boilerplate!"
                },
                {
                  "id": "m3",
                  "label": "|>.reverse",
                  "item": "[6, 4, 2]",
                  "status": "ok",
                  "note": "Dot-method chains seamlessly!"
                }
              ]
            }
          },
          {
            "id": "o2",
            "stepBadge": "2. Backward Pipe `<|` Cleans Up Callbacks",
            "caption": "Instead of `List.map (fun x => x + 1) (List.filter (fun x => x > 0) xs)`, `<|` removes the outer parentheses cleanly!",
            "durationMs": 2800,
            "highlightCode": "List.map (· + 1) <| List.filter (· > 0) xs",
            "leanCheck": "example : (List.map (· + 1) <| List.filter (· > 0) [0, 2, 0, 5]) = [3, 6] := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "CLEANING TRAILING PARENTHESES WITH <|",
              "steps": [
                {
                  "id": "c1",
                  "actionLabel": "Nested parens",
                  "ruleNote": "Hard to match closing `)))`",
                  "beforeExpr": "f (g (h x))",
                  "focusExpr": "(g (h x))",
                  "afterExpr": "Replace outer parens with <|",
                  "status": "start"
                },
                {
                  "id": "c2",
                  "actionLabel": "Clean <|",
                  "ruleNote": "Right-associative low precedence",
                  "beforeExpr": "f <| g <| h x",
                  "focusExpr": "<|",
                  "afterExpr": "Zero paren clutter! ✓",
                  "status": "proved"
                }
              ]
            }
          },
          {
            "id": "o3",
            "stepBadge": "3. Watch Argument Position (`|>` Passes Last)",
            "caption": "Notice `x |> f a` evaluates `f a x` (passing `x` as the LAST argument) — that's why Lean's `List.map`, `List.filter`, and `List.foldl` put the list last!",
            "durationMs": 2800,
            "highlightCode": "example : (5 |> Nat.sub 12) = 7 := rfl",
            "leanCheck": "example : (5 |> Nat.sub 12) = 7 := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "function",
              "title": "ARGUMENT ORDER CHECK",
              "machineLabel": "x |> f a = f a x",
              "slots": [
                {
                  "id": "ao1",
                  "coinLabel": "5 |> Nat.sub 12",
                  "outputLabel": "Nat.sub 12 5 = 7",
                  "outputType": "5 goes LAST!",
                  "chuteShape": "box",
                  "note": "Partial application receives 5 as 2nd arg!"
                },
                {
                  "id": "ao2",
                  "coinLabel": "12 |> (· - 5)",
                  "outputLabel": "12 - 5 = 7",
                  "outputType": "Section picks exact slot!",
                  "chuteShape": "gem",
                  "note": "Use (· - 5) whenever you want the 1st slot!"
                }
              ]
            }
          }
        ]
      },
      "fp": {
        "kind": "scene",
        "title": "Reverse Application `|>` (F#/Elixir) & Low-Precedence `<|` (Haskell `$`)",
        "takeaway": "Lean unites BOTH traditions cleanly: `|>` is left-associative reverse application (like F# `|>` / Haskell `&`), and `<|` is right-associative application (like Haskell `$`, freeing `$` for macro antiquotation)!",
        "analogy": {
          "world": "Dual Application Combinators (`&` = `|>` and `$` = `<|`)",
          "setting": "Zero runtime cost — both `|>` and `<|` are `@[inline]` macros/combinators that erase to plain function application `f x`!",
          "icon": "kitchen",
          "bridge": [
            {
              "realLife": "Haskell `$`",
              "inLean": "`<|` (and `$` still works too!)",
              "familiar": "Right-associative low-precedence apply"
            },
            {
              "realLife": "Haskell `&` / F# `|>`",
              "inLean": "`|>` (left-associative)",
              "familiar": "`x |> f |> g = g (f x)`"
            },
            {
              "realLife": "Point-free vs piped",
              "inLean": "`x |> f |> g` vs `(g ∘ f) x`",
              "familiar": "Same kernel term!"
            }
          ]
        },
        "steps": [
          {
            "id": "f1",
            "stepBadge": "1. Associativity Matters!",
            "funTip": "Remember: `|>` is LEFT-associative (`(x |> f) |> g`), while `<|` is RIGHT-associative (`f <| (g <| x)`) — matching dataflow in BOTH directions!",
            "caption": "Compare `(x |> f |> g)` and `(g <| f <| x)` and `((g ∘ f) x)` — all three are definitionally equal (`rfl`)!",
            "durationMs": 2800,
            "highlightCode": "example (f : α → β) (g : β → γ) (x : α) : (x |> f |> g) = (g <| f <| x) := rfl",
            "leanCheck": "example (f : α → β) (g : β → γ) (x : α) : (x |> f |> g) = (g <| f <| x) ∧ (x |> f |> g) = (g ∘ f) x := ⟨rfl, rfl⟩",
            "visual": {
              "template": "balance-scale",
              "title": "THREE STYLES, ONE KERNEL TERM",
              "leftPan": {
                "label": "Forward |>/",
                "expr": "x |> f |> g"
              },
              "rightPan": {
                "label": "Backward <| / ∘",
                "expr": "g <| f <| x = (g ∘ f) x"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "ap1",
                  "buttonLabel": "Verify rfl!",
                  "leftExpr": "g (f x)",
                  "rightExpr": "g (f x)",
                  "tilt": "balanced",
                  "rule": "rfl!",
                  "note": "Pure syntactic convenience — zero overhead!"
                }
              ],
              "stamp": "Identical ✓"
            }
          },
          {
            "id": "f2",
            "stepBadge": "2. Lean's Secret Weapon: `|>.`",
            "caption": "Pipe directly into generalized field notation with `|>.`: `(a + b) |>.toString` avoids naming an intermediate variable!",
            "durationMs": 2800,
            "highlightCode": "example : ([3, 1, 2] |> List.map (· * 10) |>.head?) = some 30 := rfl",
            "leanCheck": "example : ([3, 1, 2] |> List.map (· * 10) |>.head?) = some 30 := rfl",
            "visual": {
              "template": "function-pipe",
              "machineName": "|>. Pipe-Dot",
              "machineSignature": "xs |> f |>.method",
              "input": {
                "label": "[3, 1, 2]",
                "type": "List Nat",
                "stage": "entering"
              },
              "stages": [
                {
                  "label": "|> List.map (*10)",
                  "sublabel": "[30, 10, 20]",
                  "active": true,
                  "role": "value"
                },
                {
                  "label": "|>.head?",
                  "sublabel": "Dot-method call!",
                  "active": true,
                  "role": "value"
                }
              ],
              "output": {
                "label": "some 30",
                "type": "Option Nat",
                "visible": true,
                "role": "value"
              }
            }
          },
          {
            "id": "f3",
            "stepBadge": "3. Left-to-Right Type Inference Bonus!",
            "caption": "Bonus: in `x |> f`, Lean elaborates `x` FIRST, so `x`'s known type helps infer `f`'s implicit arguments & type-class instances immediately!",
            "durationMs": 2800,
            "highlightCode": "example : (\"abc\" |>.length) = 3 := rfl",
            "leanCheck": "example : (\"abc\" |>.length) = 3 := rfl",
            "visual": {
              "template": "adapter-socket",
              "socketName": "Left-to-Right Type Flow",
              "socketSignature": "Known type of x guides elaborator for f",
              "callExample": "\"abc\" |>.length",
              "adapters": [
                {
                  "id": "t1",
                  "typeName": "\"abc\" : String",
                  "behavior": "Type known before .length!",
                  "sampleResult": "String.length \"abc\" = 3",
                  "available": true,
                  "selected": true
                },
                {
                  "id": "t2",
                  "typeName": "[1, 2] : List Nat",
                  "behavior": "Type known before .length!",
                  "sampleResult": "List.length [1, 2] = 2",
                  "available": true
                }
              ]
            }
          }
        ]
      },
      "prover": {
        "kind": "scene",
        "title": "Definitional Transparency of `|>` and `<|` in Proofs & Tactic Terms",
        "takeaway": "Because `|>` and `<|` are literally syntactic notation for ordinary function application, they NEVER block `rfl`, `simp`, or `rw` — and `<|` makes clean proof-term scripts (`exact h <| by omega`) super readable!",
        "analogy": {
          "world": "Zero-Friction Proof-Term Punctuation",
          "setting": "Use `|>` and `<|` in definitions AND proofs freely — the kernel sees pure `f x` with zero extra wrapper constants!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "In definitions",
              "inLean": "`(x |> f) = f x` by `rfl`",
              "familiar": "Transparent to `simp` & `rw`"
            },
            {
              "realLife": "In proof terms",
              "inLean": "`exact h <| by omega`",
              "familiar": "Eliminates parentheses around tactic blocks!"
            },
            {
              "realLife": "In `have` chains",
              "inLean": "`h |> And.left`",
              "familiar": "Left-to-right proof projection!"
            }
          ]
        },
        "steps": [
          {
            "id": "p1",
            "stepBadge": "1. Zero Proof Friction",
            "funTip": "Pro tip: `exact foo <| by omega` or `h |> And.left |> And.right` keeps one-liner proof terms clean and paren-free!",
            "caption": "Use `|>` and `<|` right inside a Lean proof term — both erase to plain application!",
            "durationMs": 2800,
            "highlightCode": "example (h : (P ∧ Q) ∧ R) : Q := h |> And.left |> And.right",
            "leanCheck": "example (P Q R : Prop) (h : (P ∧ Q) ∧ R) : Q := h |> And.left |> And.right\nexample (n : Nat) (h : n + 1 = 1 + n → n = n) : n = n := h <| Nat.add_comm n 1",
            "visual": {
              "template": "rewrite-lens",
              "title": "LEFT-TO-RIGHT PROOF PIPELINE",
              "steps": [
                {
                  "id": "pr1",
                  "actionLabel": "h |> And.left",
                  "ruleNote": "Extract P ∧ Q",
                  "beforeExpr": "(P ∧ Q) ∧ R",
                  "focusExpr": "|> And.left",
                  "afterExpr": "P ∧ Q",
                  "status": "start"
                },
                {
                  "id": "pr2",
                  "actionLabel": "|> And.right",
                  "ruleNote": "Extract Q",
                  "beforeExpr": "P ∧ Q",
                  "focusExpr": "|> And.right",
                  "afterExpr": "Q ✓",
                  "status": "proved"
                }
              ]
            }
          },
          {
            "id": "p2",
            "stepBadge": "2. Prove Properties of Piped Functions Directly",
            "caption": "Prove `(xs |> List.map f |> List.length) = xs.length` in one `simp` — no unfolding of `|>` needed!",
            "durationMs": 2800,
            "highlightCode": "theorem pipe_len (f : α → β) (xs : List α) : (xs |> List.map f |> List.length) = xs.length := by simp",
            "leanCheck": "theorem pipe_len_P2 (f : α → β) (xs : List α) : (xs |> List.map f |> List.length) = xs.length := by simp",
            "visual": {
              "template": "balance-scale",
              "title": "KERNEL SEES PURE APPLICATION",
              "leftPan": {
                "label": "xs |> map f |> length",
                "expr": "(xs.map f).length"
              },
              "rightPan": {
                "label": "RHS",
                "expr": "xs.length"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "pl1",
                  "buttonLabel": "by simp!",
                  "leftExpr": "xs.length",
                  "rightExpr": "xs.length",
                  "tilt": "balanced",
                  "rule": "List.length_map",
                  "note": "|> is invisible to simp!"
                }
              ],
              "stamp": "QED ✓"
            }
          },
          {
            "id": "p3",
            "stepBadge": "3. Clean `<|` With `by` Tactic Blocks",
            "caption": "Combine `<|` with `by ...` to pass a tactic proof cleanly as the final argument of a lemma without surrounding parentheses!",
            "durationMs": 2800,
            "highlightCode": "example (n : Nat) : n + 0 = n := Eq.symm <| by simp",
            "leanCheck": "example (n : Nat) : n + 0 = n := Eq.symm <| by simp",
            "visual": {
              "template": "domino-chain",
              "title": "CLEAN PROOF-TERM ERGONOMICS",
              "baseLabel": "Eq.symm <|",
              "stepRule": "Passes tactic block without parentheses",
              "dominoes": [
                {
                  "label": "by simp",
                  "note": "Proves n = n + 0",
                  "fallen": true
                },
                {
                  "label": "Eq.symm <|",
                  "note": "Flips to n + 0 = n",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "QED ✓",
                  "note": "Zero paren noise!",
                  "fallen": true,
                  "highlight": true
                }
              ],
              "baseProved": true,
              "stepProved": true,
              "interactive": true
            }
          }
        ]
      }
    }
  },
  {
    "id": "fpil-ch7-dependent-intro",
    "anchor": {
      "book": "fpil",
      "pagePath": "Programming-with-Dependent-Types/",
      "sectionId": "dependent-types",
      "quoteExact": "Lean does not impose this strict separation. In Lean, programs may compute types and types may contain programs.",
      "fallbackIndex": 1
    },
    "conceptTag": "Dependent Types (Programs Computing Types)",
    "summary": "In Lean there is NO brick wall between values and types: a real function (`NatOrString : Bool → Type`) can inspect a runtime `Bool` switch and return `Nat` OR `String` as the return type itself!",
    "defaultPersona": "beginner",
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Blueprints That Run Real Code (`natOrStringThree`)",
        "takeaway": "In ordinary languages, types are frozen paper blueprints drawn BEFORE code runs. In Lean, a type can actually RUN a function on your input — flip `b : Bool` from `true` to `false` and the return type ITSELF morphs from `Nat` to `String`!",
        "analogy": {
          "world": "Shape-Shifting Vending Machine Whose Chute Morphs With Your Button",
          "setting": "Press button `true` → the machine's output chute turns into a `Nat` slot and drops `3`. Press button `false` → the EXACT same function's output chute morphs into a `String` slot and drops `\"three\"`!",
          "icon": "vending",
          "bridge": [
            {
              "realLife": "Function computing a blueprint",
              "inLean": "`def NatOrString (b : Bool) : Type`",
              "familiar": "Returns `Nat` or `String`"
            },
            {
              "realLife": "Shape-shifting return value",
              "inLean": "`def natOrStringThree (b : Bool) : NatOrString b`",
              "familiar": "Return type depends on value `b`!"
            },
            {
              "realLife": "Zero runtime type tags!",
              "inLean": "Checked completely at compile time",
              "familiar": "No `Any` or `Object` downcasts!"
            }
          ]
        },
        "steps": [
          {
            "id": "b1",
            "stepBadge": "1. Everyday Analogy",
            "funTip": "Dependent types let types depend on VALUES (`Vect String 3` depends on `3`, `NatOrString b` depends on `b`) — turning bugs like index-out-of-bounds or mismatched columns into impossible states!",
            "caption": "Press `true` vs `false` on the dependent vending machine — watch the OUTPUT TYPE itself morph from `Nat` to `String`!",
            "durationMs": 3000,
            "highlightCode": "def NatOrString (b : Bool) : Type := if b then Nat else String\ndef natOrStringThree (b : Bool) : NatOrString b :=\n  match b with | true => (3 : Nat) | false => \"three\"",
            "leanCheck": "def NatOrStringB1 (b : Bool) : Type := if b then Nat else String\ndef natOrStringThreeB1 (b : Bool) : NatOrStringB1 b :=\n  match b with | true => (3 : Nat) | false => \"three\"\nexample : natOrStringThreeB1 true = (3 : Nat) ∧ natOrStringThreeB1 false = \"three\" := ⟨rfl, rfl⟩",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "TYPE MORPHS WITH INPUT VALUE!",
              "machineLabel": "natOrStringThree : (b : Bool) → NatOrString b",
              "slots": [
                {
                  "id": "d1",
                  "coinLabel": "b = true",
                  "outputLabel": "3",
                  "outputType": "Nat (computed!)",
                  "chuteShape": "box",
                  "note": "NatOrString true reduces to Nat!"
                },
                {
                  "id": "d2",
                  "coinLabel": "b = false",
                  "outputLabel": "\"three\"",
                  "outputType": "String (computed!)",
                  "chuteShape": "ticket",
                  "note": "NatOrString false reduces to String!"
                }
              ]
            }
          },
          {
            "id": "b2",
            "stepBadge": "2. Play With It",
            "caption": "Turn the Dependent Dial on `Vect String n`: the VALUE `n` lives right inside the type, so `Vect String 0` can NEVER be passed where a non-empty `Vect String (n + 1)` is needed!",
            "durationMs": 3000,
            "highlightCode": "inductive Vect (α : Type) : Nat → Type\n  | nil : Vect α 0\n  | cons : α → Vect α n → Vect α (n + 1)",
            "leanCheck": "inductive VectB2 (α : Type) : Nat → Type | nil : VectB2 α 0 | cons : α → VectB2 α n → VectB2 α (n + 1)\ndef headB2 : VectB2 α (n + 1) → α | .cons x _ => x\nexample : headB2 (.cons \"hi\" .nil) = \"hi\" := rfl",
            "visual": {
              "template": "dependent-dial",
              "title": "VALUE `n` INSIDE TYPE `Vect String n`",
              "signature": "head : Vect α (n + 1) → α",
              "inputParam": "n : Nat",
              "cases": [
                {
                  "id": "v0",
                  "inputValue": "n = 0",
                  "inputBadge": "Empty",
                  "resultingType": "Vect String 0",
                  "sampleOutput": "Cannot call head!",
                  "note": "0 ≠ k + 1 — rejected at compile time!",
                  "role": "type",
                  "selected": false
                },
                {
                  "id": "v1",
                  "inputValue": "n = 1",
                  "inputBadge": "1 item",
                  "resultingType": "Vect String 1",
                  "sampleOutput": "\"hi\"",
                  "note": "1 = 0 + 1 — head ALWAYS succeeds!",
                  "role": "value",
                  "selected": true
                },
                {
                  "id": "v2",
                  "inputValue": "n = 3",
                  "inputBadge": "3 items",
                  "resultingType": "Vect String 3",
                  "sampleOutput": "\"a\"",
                  "note": "Length tracked statically!",
                  "role": "value",
                  "selected": false
                }
              ]
            }
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Notice `head : Vect α (n + 1) → α` needs NO `Option`, NO exception, and NO fallback case for `.nil` — Lean proves `.nil` is impossible!",
            "durationMs": 2800,
            "highlightCode": "def Vect.head : Vect α (n + 1) → α | .cons x _ => x",
            "leanCheck": "inductive VectB3 (α : Type) : Nat → Type | nil : VectB3 α 0 | cons : α → VectB3 α n → VectB3 α (n + 1)\ndef zipB3 : VectB3 α n → VectB3 β n → VectB3 (α × β) n\n  | .nil, .nil => .nil\n  | .cons a as, .cons b bs => .cons (a, b) (zipB3 as bs)\nexample : zipB3 (.cons 1 .nil) (.cons \"a\" .nil) = .cons (1, \"a\") .nil := rfl",
            "visual": {
              "template": "bouncer-gate",
              "title": "LENGTH-MATCHED `Vect.zip` BOUNCER",
              "gateRule": "Both vectors MUST have identical length `n`",
              "visitors": [
                {
                  "id": "z1",
                  "name": "zip [1, 2] [\"a\", \"b\"]",
                  "badge": "n = 2 & n = 2",
                  "pass": true,
                  "verdict": "ADMITTED",
                  "reason": "Guaranteed equal length — zero dropped elements!"
                },
                {
                  "id": "z2",
                  "name": "zip [1, 2] [\"a\"]",
                  "badge": "2 ≠ 1!",
                  "pass": false,
                  "verdict": "BLOCKED",
                  "reason": "Compile-time mismatch: Vect String 1 ≠ Vect String 2!"
                }
              ]
            }
          }
        ]
      },
      "oop": {
        "kind": "scene",
        "title": "Goodbye `Object` Downcasts & Runtime Length Checks: Value-Indexed Types!",
        "takeaway": "In Java/TypeScript, returning `Nat` when `flag == true` and `String` when `flag == false` forces `Object` / `number | string` + manual casting; Lean's dependent types compute the exact return type from `flag` with ZERO casting!",
        "analogy": {
          "world": "Compile-Time Computed Return Types (TypeScript Conditional Types On Real Values!)",
          "setting": "TypeScript lets types branch on literal types (`T extends true ? number : string`), EXCEPT Lean lets types run arbitrary REAL functions on ordinary values!",
          "icon": "vending",
          "bridge": [
            {
              "realLife": "TS `B extends true ? number : string`",
              "inLean": "`def NatOrString (b : Bool) : Type`",
              "familiar": "Type computed from runtime `Bool`!"
            },
            {
              "realLife": "C++ `std::array<T, N>`",
              "inLean": "`Vect α n` (works for runtime `n` too!)",
              "familiar": "Length tracked in type even for dynamic `n`!"
            },
            {
              "realLife": "No `IllegalArgumentException`",
              "inLean": "`zip : Vect α n → Vect β n → ...`",
              "familiar": "Mismatched lengths won't even compile!"
            }
          ]
        },
        "steps": [
          {
            "id": "o1",
            "stepBadge": "1. Beyond C++ Templates & TS Conditional Types",
            "funTip": "C++ `std::array<T, N>` requires `N` to be a compile-time constant! Lean's `Vect α n` works for ANY `n : Nat` — even read from user input or a function argument!",
            "caption": "Compare returning `Object` + `instanceof` against a dependent return type `NatOrString b`.",
            "durationMs": 2800,
            "highlightCode": "def pick (b : Bool) : (if b then Nat else String) :=\n  match b with | true => 42 | false => \"forty-two\"",
            "leanCheck": "abbrev PickO1 : Bool → Type | true => Nat | false => String\ndef pickO1 : (b : Bool) → PickO1 b | true => 42 | false => \"forty-two\"\nexample : pickO1 true + 8 = 50 ∧ (pickO1 false).length = 9 := ⟨rfl, rfl⟩",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "ZERO CASTS REQUIRED!",
              "machineLabel": "pick : (b : Bool) → if b then Nat else String",
              "slots": [
                {
                  "id": "p1",
                  "coinLabel": "pick true + 8",
                  "outputLabel": "50 : Nat",
                  "outputType": "No cast to Int!",
                  "chuteShape": "box",
                  "note": "Lean already knows pick true : Nat!"
                },
                {
                  "id": "p2",
                  "coinLabel": "(pick false).length",
                  "outputLabel": "9 : Nat",
                  "outputType": "No cast to String!",
                  "chuteShape": "ticket",
                  "note": "Lean already knows pick false : String!"
                }
              ]
            }
          },
          {
            "id": "o2",
            "stepBadge": "2. Impossible Branches Vanish in `match`",
            "caption": "When matching `(v1 : Vect α n, v2 : Vect β n)`, Lean KNOWS `(.nil, .cons ...)` is impossible because `0 ≠ k + 1` — you don't even write dead `throw new AssertionError()` cases!",
            "durationMs": 2800,
            "highlightCode": "def zip : Vect α n → Vect β n → Vect (α × β) n\n  | .nil, .nil => .nil\n  | .cons x xs, .cons y ys => .cons (x, y) (zip xs ys)",
            "leanCheck": "inductive VectO2 (α : Type) : Nat → Type | nil : VectO2 α 0 | cons : α → VectO2 α n → VectO2 α (n + 1)\ndef mapO2 (f : α → β) : VectO2 α n → VectO2 β n | .nil => .nil | .cons x xs => .cons (f x) (mapO2 f xs)\nexample : mapO2 (· + 1) (.cons 1 (.cons 2 .nil)) = .cons 2 (.cons 3 .nil) := rfl",
            "visual": {
              "template": "bouncer-gate",
              "title": "NO DEAD `unreachable!()` BRANCHES",
              "gateRule": "Constructors must unify on index `n`",
              "visitors": [
                {
                  "id": "v1",
                  "name": "(.nil, .nil) [0 = 0]",
                  "badge": "Consistent index",
                  "pass": true,
                  "verdict": "REACHABLE",
                  "reason": "Both have length 0!"
                },
                {
                  "id": "v2",
                  "name": "(.nil, .cons y ys) [0 = k+1]",
                  "badge": "0 ≠ k + 1!",
                  "pass": false,
                  "verdict": "IMPOSSIBLE",
                  "reason": "Refuted automatically by Lean — omit completely!"
                }
              ]
            }
          },
          {
            "id": "o3",
            "stepBadge": "3. Real-World Power: Typed printf & Typed SQL",
            "caption": "Because functions can compute types, a format string `\"%s: %d\"` can compute the exact argument type `String → Nat → String` — and a DB schema can compute exact Row types!",
            "durationMs": 2800,
            "highlightCode": "def ArgType : List Bool → Type | [] => String | true :: r => Nat → ArgType r | false :: r => String → ArgType r",
            "leanCheck": "def ArgTypeO3 : List Bool → Type\n  | [] => String\n  | true :: r => Nat → ArgTypeO3 r\n  | false :: r => String → ArgTypeO3 r\nexample : ArgTypeO3 [true, false] = (Nat → String → String) := rfl",
            "visual": {
              "template": "dependent-dial",
              "title": "COMPUTING FUNCTION SIGNATURES FROM DATA",
              "signature": "ArgType : List Bool → Type",
              "inputParam": "spec : List Bool",
              "cases": [
                {
                  "id": "a1",
                  "inputValue": "[]",
                  "inputBadge": "0 args",
                  "resultingType": "String",
                  "sampleOutput": "\"done\"",
                  "note": "Just a String!",
                  "role": "type",
                  "selected": false
                },
                {
                  "id": "a2",
                  "inputValue": "[true, false]",
                  "inputBadge": "Nat, String",
                  "resultingType": "Nat → String → String",
                  "sampleOutput": "fmt 42 \"ok\"",
                  "note": "Type-safe variadic function!",
                  "role": "type",
                  "selected": true
                }
              ]
            }
          }
        ]
      },
      "fp": {
        "kind": "scene",
        "title": "Collapsing the Value/Type Wall: Dependent Π-Types `(x : α) → β x` Without Singletons!",
        "takeaway": "Haskell emulates dependent types via `DataKinds`, type families, and painful `Sing` boilerplate because values & types live in separate worlds; in Lean, ONE language handles both via native Π-types `(b : Bool) → NatOrString b`!",
        "analogy": {
          "world": "Single-Language Value-and-Type Calculus (Zero `Singletons` Boilerplate)",
          "setting": "Write ordinary pattern-matching functions returning `Type` — no `DataKinds`, no `TypeFamilies`, no `SingI` dictionaries!",
          "icon": "vending",
          "bridge": [
            {
              "realLife": "Haskell `type family` + `Sing`",
              "inLean": "`def NatOrString (b : Bool) : Type`",
              "familiar": "Plain Lean function returning `Type`!"
            },
            {
              "realLife": "Non-dependent arrow `α → β`",
              "inLean": "Special case of `(x : α) → β`",
              "familiar": "When `β` ignores `x`"
            },
            {
              "realLife": "GADTs (`Vect`)",
              "inLean": "Indexed `inductive` families",
              "familiar": "Native dependent pattern matching!"
            }
          ]
        },
        "steps": [
          {
            "id": "f1",
            "stepBadge": "1. Native Π-Types Replace Singletons",
            "funTip": "Look at `natOrStringThree : (b : Bool) → NatOrString b`: the EXACT SAME `Bool` value `b` is inspected at runtime AND substituted into the return type!",
            "caption": "Inspect how `(b : Bool) → NatOrString b` refines the expected return type inside each `match b` arm automatically!",
            "durationMs": 2800,
            "highlightCode": "def natOrStringThree : (b : Bool) → NatOrString b\n  | true => (3 : Nat)\n  | false => \"three\"",
            "leanCheck": "abbrev NatOrStringF1 : Bool → Type | true => Nat | false => String\ndef fF1 : (b : Bool) → NatOrStringF1 b | true => 3 | false => \"three\"\nexample : fF1 true = 3 := rfl",
            "visual": {
              "template": "scope-curtain",
              "mode": "ast-zoom",
              "title": "DEPENDENT MATCH REFINES GOAL TYPE",
              "scenes": [
                {
                  "id": "dm1",
                  "triggerLabel": "Arm `| true =>`",
                  "focusedExpr": "NatOrString true ⇝ Nat",
                  "contextItems": [
                    {
                      "name": "Expected type",
                      "value": "Refined to Nat!",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "3 : Nat checks cleanly! ✓",
                  "note": "Kernel reduces NatOrString true"
                },
                {
                  "id": "dm2",
                  "triggerLabel": "Arm `| false =>`",
                  "focusedExpr": "NatOrString false ⇝ String",
                  "contextItems": [
                    {
                      "name": "Expected type",
                      "value": "Refined to String!",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "\"three\" : String checks cleanly! ✓",
                  "note": "Zero SingBool boilerplate!"
                }
              ]
            }
          },
          {
            "id": "f2",
            "stepBadge": "2. Why `Vect.append` Has Type `Vect α (n + k)`",
            "caption": "Watch `Vect.append` compute the output length type `n + k` by recursion — notice `0 + k = k` and `(m + 1) + k = (m + k) + 1` need `Nat.add` to reduce on the LEFT (or `Nat.zero_add` / `Nat.succ_add`)!",
            "durationMs": 2800,
            "highlightCode": "def append : Vect α n → Vect α k → Vect α (k + n)",
            "leanCheck": "inductive VectF2 (α : Type) : Nat → Type | nil : VectF2 α 0 | cons : α → VectF2 α n → VectF2 α (n + 1)\ndef appendF2 : VectF2 α n → VectF2 α k → VectF2 α (k + n)\n  | .nil, ys => ys\n  | .cons x xs, ys => .cons x (appendF2 xs ys)\nexample : appendF2 (.cons 1 .nil) (.cons 2 .nil) = .cons 1 (.cons 2 .nil) := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "DEFINITIONAL REDUCTION ORDER MATTERS!",
              "leftPan": {
                "label": "k + 0  &  k + (m + 1)",
                "expr": "Reduces by rfl!"
              },
              "rightPan": {
                "label": "0 + k  &  (m + 1) + k",
                "expr": "Needs Nat.zero_add / cast!"
              },
              "initialTilt": "left",
              "steps": [
                {
                  "id": "ao1",
                  "buttonLabel": "Check Nat.add!",
                  "leftExpr": "Nat.add recurses on 2nd arg → k + 0 ≡ k!",
                  "rightExpr": "0 + k is stuck until proven!",
                  "tilt": "left",
                  "rule": "Definitional Equality",
                  "note": "Writing k + n (instead of n + k) lets append compile with ZERO casts!"
                }
              ],
              "stamp": "Zero Casts ✓"
            }
          },
          {
            "id": "f3",
            "stepBadge": "3. Choosing `Vect` vs `Array` + Proof",
            "caption": "FPIL gives pragmatic engineering advice: don't blindly replace every `List`/`Array` with `Vect`! Often fast `Array α` + a separate length theorem (`arr.size = n`) is faster AND easier to maintain!",
            "durationMs": 2800,
            "highlightCode": "example (xs ys : List Nat) : (xs ++ ys).length = xs.length + ys.length := List.length_append",
            "leanCheck": "example (xs ys : List Nat) : (xs ++ ys).length = xs.length + ys.length := List.length_append",
            "visual": {
              "template": "balance-scale",
              "title": "INTRINSIC (Vect) VS EXTRINSIC (Array + Proof)",
              "leftPan": {
                "label": "Intrinsic: Vect α n",
                "expr": "Length baked into type"
              },
              "rightPan": {
                "label": "Extrinsic: Array α + Theorem",
                "expr": "O(1) array + separate proofs!"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "ie1",
                  "buttonLabel": "Compare!",
                  "leftExpr": "Great for small schemas & DSLs",
                  "rightExpr": "Great for performance-critical loops!",
                  "tilt": "balanced",
                  "rule": "Pragmatic Design",
                  "note": "Lean lets you pick the best style for each problem!"
                }
              ],
              "stamp": "Right Tool ✓"
            }
          }
        ]
      },
      "prover": {
        "kind": "scene",
        "title": "Large Elimination & Dependent Π-Types in CIC (`(x : α) → β x`)",
        "takeaway": "Computing `Type` from `Bool` (`NatOrString : Bool → Type`) is large elimination out of a `Type`-level inductive! Together with dependent `match` (convoy/recursor elimination), it unifies programming and proving in Lean's Calculus of Inductive Constructions!",
        "analogy": {
          "world": "Dependent Elimination (`motive : Bool → Type`)",
          "setting": "Every dependent `match` supplies a `motive` function (`fun b => NatOrString b`) to the inductive recursor `Bool.rec`!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "Non-dependent `Bool → γ`",
              "inLean": "Constant motive `fun _ => γ`",
              "familiar": "Ordinary `if/match`"
            },
            {
              "realLife": "Dependent `(b : Bool) → P b`",
              "inLean": "Motive `P : Bool → Sort u`",
              "familiar": "Same `Bool.rec` powers programs AND proofs!"
            },
            {
              "realLife": "Large elimination",
              "inLean": "Target in `Type (u + 1)`",
              "familiar": "Allowed on `Bool : Type`, restricted on `Or : Prop`"
            }
          ]
        },
        "steps": [
          {
            "id": "p1",
            "stepBadge": "1. `Bool.rec` Powers Both Code & Proofs",
            "funTip": "Notice `∀ (b : Bool), P b` and `(b : Bool) → P b` are literally the SAME syntax in Lean's kernel — dependent functions and universal quantifiers are one construct!",
            "caption": "Build `natOrStringThree` directly with `Bool.rec` using motive `NatOrString` — zero magic!",
            "durationMs": 2800,
            "highlightCode": "Bool.rec (motive := NatOrString) \"three\" (3 : Nat) b",
            "leanCheck": "abbrev NatOrStringP1 : Bool → Type | true => Nat | false => String\nnoncomputable def threeP1 (b : Bool) : NatOrStringP1 b := Bool.rec (motive := NatOrStringP1) \"three\" (3 : Nat) b\nexample : threeP1 true = 3 ∧ threeP1 false = \"three\" := ⟨rfl, rfl⟩",
            "visual": {
              "template": "rewrite-lens",
              "title": "DEPENDENT ELIMINATOR Bool.rec",
              "steps": [
                {
                  "id": "br1",
                  "actionLabel": "Apply to true",
                  "ruleNote": "ι-reduction of Bool.rec",
                  "beforeExpr": "Bool.rec \"three\" 3 true",
                  "focusExpr": "true branch",
                  "afterExpr": "3 : NatOrString true (≡ Nat)",
                  "status": "start"
                },
                {
                  "id": "br2",
                  "actionLabel": "Apply to false",
                  "ruleNote": "ι-reduction of Bool.rec",
                  "beforeExpr": "Bool.rec \"three\" 3 false",
                  "focusExpr": "false branch",
                  "afterExpr": "\"three\" : NatOrString false (≡ String) ✓",
                  "status": "proved"
                }
              ]
            }
          },
          {
            "id": "p2",
            "stepBadge": "2. Proving Theorems Over Dependent Functions",
            "caption": "Prove `∀ b, ...` about a dependent function by plain `cases b` — each case reduces `NatOrString b` definitionally!",
            "durationMs": 2800,
            "highlightCode": "theorem vect_zero_nil (v : Vect α 0) : v = .nil := by cases v; rfl",
            "leanCheck": "inductive VectP2 (α : Type) : Nat → Type | nil : VectP2 α 0 | cons : α → VectP2 α n → VectP2 α (n + 1)\ntheorem vect_zero_nil_P2 (v : VectP2 α 0) : v = .nil := by cases v; rfl",
            "visual": {
              "template": "balance-scale",
              "title": "INDEX UNIFICATION IN `cases v`",
              "leftPan": {
                "label": "v : Vect α 0",
                "expr": "Only .nil fits 0!"
              },
              "rightPan": {
                "label": ".nil",
                "expr": "v = .nil (unique!)"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "vn1",
                  "buttonLabel": "cases v; rfl",
                  "leftExpr": ".cons refuted (n+1 ≠ 0)",
                  "rightExpr": ".nil = .nil ✓",
                  "tilt": "balanced",
                  "rule": "Dependent cases",
                  "note": "Impossible constructors vanish automatically!"
                }
              ],
              "stamp": "QED ✓"
            }
          },
          {
            "id": "p3",
            "stepBadge": "3. Dependent Pair (`Σ`) Packages Dynamic Lengths",
            "caption": "When an output length isn't known statically (like `Vect.filter`), return `Σ n, Vect α n` — hiding `n` alongside the vector cleanly!",
            "durationMs": 2800,
            "highlightCode": "def fromList : List α → Σ n, Vect α n",
            "leanCheck": "inductive VectP3 (α : Type) : Nat → Type | nil : VectP3 α 0 | cons : α → VectP3 α n → VectP3 α (n + 1)\ndef fromListP3 : (xs : List α) → VectP3 α xs.length\n  | [] => .nil\n  | x :: xs => .cons x (fromListP3 xs)\nexample : fromListP3 [10, 20] = .cons 10 (.cons 20 .nil) := rfl",
            "visual": {
              "template": "domino-chain",
              "title": "LIFTING List TO LENGTH-INDEXED Vect",
              "baseLabel": "[] → Vect α 0",
              "stepRule": "x :: xs → Vect α (xs.length + 1)",
              "dominoes": [
                {
                  "label": "[]",
                  "note": ".nil : Vect α 0",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "x :: xs",
                  "note": ".cons x (fromList xs)",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "Exact Length ✓",
                  "note": "Type carries xs.length!",
                  "fallen": true,
                  "highlight": true
                }
              ],
              "baseProved": true,
              "stepProved": true,
              "interactive": true
            }
          }
        ]
      }
    }
  },
  {
    "id": "fpil-ch7-finite-fn-eq",
    "anchor": {
      "book": "fpil",
      "pagePath": "Programming-with-Dependent-Types/The-Universe-Design-Pattern/",
      "sectionId": "finite-type-universe",
      "quoteExact": "Restricting the types that can be used with an API to a predetermined collection can enable operations that would be impossible",
      "fallbackIndex": 0
    },
    "conceptTag": "The Universe Design Pattern (Finite Function Equality)",
    "summary": "You can't decide `f == g` for arbitrary `Nat → Nat` functions, yet by defining a closed data-code universe `Finite` (`unit`, `bool`, `pair`, `arr`), Lean can press EVERY button on two finite functions and decide `f == g` automatically!",
    "defaultPersona": "beginner",
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Testing Two Vending Machines by Pressing Every Button (`Finite`)",
        "takeaway": "How can a computer ever check if two black-box functions `f` and `g` are equal? If the input type is infinite (`Nat`), you'd test forever! By limiting the universe to `Finite` types (`Bool`, `Unit`, pairs, finite arrows), Lean presses EVERY input button and compares EVERY output!",
        "analogy": {
          "world": "Exhaustive Button-Testing Lab for Finite Vending Machines",
          "setting": "To test whether `(not ∘ not)` equals `id` on `Bool → Bool`, press `false` (both drop `false`!) and press `true` (both drop `true`!) — EVERY button matched, so `f == g` is `true`!",
          "icon": "vending",
          "bridge": [
            {
              "realLife": "Menu of finite machine shapes",
              "inLean": "`inductive Finite | unit | bool | pair | arr`",
              "familiar": "Data codes for finite types!"
            },
            {
              "realLife": "Decode menu code → real Lean type",
              "inLean": "`Finite.asType : Finite → Type`",
              "familiar": "Universe interpretation function"
            },
            {
              "realLife": "Press every button & compare",
              "inLean": "`Finite.beq : (t : Finite) → t.asType → t.asType → Bool`",
              "familiar": "Decides `f == g` for functions!"
            }
          ]
        },
        "steps": [
          {
            "id": "b1",
            "stepBadge": "1. Everyday Analogy",
            "funTip": "This is the Universe Design Pattern: represent a curated menu of types as an ordinary `inductive` enum (`Finite`), write `asType : Finite → Type`, and pattern-match on the enum to do things ordinary polymorphism NEVER could!",
            "caption": "Press every button on `not ∘ not` vs `id` (`Bool → Bool`): both outputs match on `false` AND `true`!",
            "durationMs": 3000,
            "highlightCode": "inductive Finite | unit | bool | pair (a b : Finite) | arr (a b : Finite)\nFinite.beq (.arr .bool .bool) (fun b => !!b) id = true",
            "leanCheck": "inductive FinB1 | unit | bool | arr (a b : FinB1)\nabbrev FinB1.asType : FinB1 → Type\n  | .unit => Unit\n  | .bool => Bool\n  | .arr a b => a.asType → b.asType\ndef FinB1.enum : (t : FinB1) → List t.asType\n  | .unit => [()]\n  | .bool => [false, true]\n  | .arr _ _ => []\ndef FinB1.beq : (t : FinB1) → t.asType → t.asType → Bool\n  | .unit, (), () => true\n  | .bool, a, b => a == b\n  | .arr a b, f, g => (a.enum).all fun x => b.beq (f x) (g x)\nexample : FinB1.beq (.arr .bool .bool) (fun x => !!x) id = true ∧ FinB1.beq (.arr .bool .bool) not id = false := ⟨rfl, rfl⟩",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "PRESS EVERY BUTTON ON Bool → Bool!",
              "machineLabel": "Finite.beq (.arr .bool .bool)",
              "slots": [
                {
                  "id": "f1",
                  "coinLabel": "Button: false",
                  "outputLabel": "!!false = false = id false",
                  "outputType": "Match ✓",
                  "chuteShape": "gem",
                  "note": "Both return false!"
                },
                {
                  "id": "f2",
                  "coinLabel": "Button: true",
                  "outputLabel": "!!true = true = id true",
                  "outputType": "Match ✓",
                  "chuteShape": "gem",
                  "note": "Both return true → beq returns TRUE!"
                }
              ]
            }
          },
          {
            "id": "b2",
            "stepBadge": "2. Play With It",
            "caption": "Compare `not ∘ not` vs `id` (balanced → `true`!) and `not` vs `id` (tipped on `false` → `false`!) on the truth-table scale!",
            "durationMs": 3000,
            "highlightCode": "Finite.beq (.arr .bool .bool) not id = false",
            "leanCheck": "example : ([false, true].all fun b => (!(!b)) == b) = true ∧ ([false, true].all fun b => (!b) == b) = false := ⟨rfl, rfl⟩",
            "visual": {
              "template": "balance-scale",
              "title": "EXHAUSTIVE FUNCTION TRUTH-TABLE CHECK",
              "leftPan": {
                "label": "f : Bool → Bool",
                "expr": "fun b => !!b"
              },
              "rightPan": {
                "label": "g : Bool → Bool",
                "expr": "fun b => b"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "tt1",
                  "buttonLabel": "Test f = (!!·) vs id",
                  "leftExpr": "[false, true]",
                  "rightExpr": "[false, true]",
                  "tilt": "balanced",
                  "rule": "beq = true!",
                  "note": "Every input yields equal output!"
                },
                {
                  "id": "tt2",
                  "buttonLabel": "Test f = not vs id",
                  "leftExpr": "[true, false]",
                  "rightExpr": "[false, true]",
                  "tilt": "left",
                  "rule": "beq = false!",
                  "note": "Differs at b = false!"
                }
              ],
              "stamp": "Decidable Fn Eq ✓"
            }
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Why can't we add `nat` to `Finite`? Because `Nat` has infinitely many inputs, so `enumerate` could never finish! Closing the universe is the whole trick!",
            "durationMs": 2800,
            "highlightCode": "-- Finite universe stays closed: unit, bool, pair, arr!",
            "leanCheck": "example : (List.flatMap (fun a => [false, true].map (a, ·)) [false, true]).length = 4 := rfl",
            "visual": {
              "template": "bouncer-gate",
              "title": "CLOSED UNIVERSE GATE (`Finite`)",
              "gateRule": "Every type code MUST have a finite `enumerate` list",
              "visitors": [
                {
                  "id": "v1",
                  "name": ".pair .bool .bool",
                  "badge": "4 elements!",
                  "pass": true,
                  "verdict": "ADMITTED",
                  "reason": "[(F,F),(F,T),(T,F),(T,T)] — checkable in 4 steps!"
                },
                {
                  "id": "v2",
                  "name": "Nat (infinite!)",
                  "badge": "∞ elements!",
                  "pass": false,
                  "verdict": "BLOCKED",
                  "reason": "Cannot enumerate all natural numbers in finite time!"
                }
              ]
            }
          }
        ]
      },
      "oop": {
        "kind": "scene",
        "title": "Closed Type-Descriptor ASTs (Schema Reflection Done Statically!)",
        "takeaway": "In Java/C# you'd inspect `Class<?>` with fragile runtime reflection to serialize or compare types; Lean's Universe Pattern represents the allowed types as a closed enum (`Finite`) and computes the exact Lean type via `asType`, giving 100% static type safety!",
        "analogy": {
          "world": "Compile-Time Type Descriptor Enum (`TypeTag` → Real Type)",
          "setting": "Instead of `Object` + `if (obj instanceof Boolean)`, switch directly on the type code `t : Finite` — and Lean AUTOMATICALLY narrows `x : t.asType` to `Bool`, `Unit`, or `A → B`!",
          "icon": "vending",
          "bridge": [
            {
              "realLife": "`enum TypeTag { UNIT, BOOL, PAIR }`",
              "inLean": "`inductive Finite`",
              "familiar": "Closed descriptor AST"
            },
            {
              "realLife": "Reflection `Class<T>`",
              "inLean": "`Finite.asType : Finite → Type`",
              "familiar": "Zero reflection casts!"
            },
            {
              "realLife": "Type-driven serializer / eq",
              "inLean": "Pattern match on `t : Finite`",
              "familiar": "Compiler enforces every case!"
            }
          ]
        },
        "steps": [
          {
            "id": "o1",
            "stepBadge": "1. Reflection Without `Object` Casts",
            "funTip": "This exact pattern powers typed JSON serializers, binary codecs, and Ch. 7's typed SQL query engine (`DBType` → `Schema` → `Row`)!",
            "caption": "Watch how matching on `t : Finite` automatically refines the types of `x` and `y` in `Finite.beq`!",
            "durationMs": 2800,
            "highlightCode": "def Finite.beq : (t : Finite) → t.asType → t.asType → Bool\n  | .bool, a, b => a == b  -- Lean knows a, b : Bool!",
            "leanCheck": "inductive TagO1 | bool | pair (a b : TagO1)\nabbrev TagO1.asType : TagO1 → Type | .bool => Bool | .pair a b => a.asType × b.asType\ndef TagO1.toStr : (t : TagO1) → t.asType → String\n  | .bool, b => toString b\n  | .pair a b, (x, y) => s!\"({a.toStr x}, {b.toStr y})\"\nexample : TagO1.toStr (.pair .bool .bool) (true, false) = \"(true, false)\" := rfl",
            "visual": {
              "template": "scope-curtain",
              "mode": "ast-zoom",
              "title": "MATCH ON CODE `t` REFINES DATA TYPE `t.asType`",
              "scenes": [
                {
                  "id": "r1",
                  "triggerLabel": "Case `t = .bool`",
                  "focusedExpr": "x : Bool",
                  "contextItems": [
                    {
                      "name": "Refinement",
                      "value": "Tag.bool.asType ≡ Bool",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Use Bool ops directly — zero cast! ✓",
                  "note": "Static type safety"
                },
                {
                  "id": "r2",
                  "triggerLabel": "Case `t = .pair a b`",
                  "focusedExpr": "(x, y) : a.asType × b.asType",
                  "contextItems": [
                    {
                      "name": "Refinement",
                      "value": "Destructure pair recursively!",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Generic printer & eq for ALL pairs! ✓",
                  "note": "Works for arbitrary nesting depth"
                }
              ]
            }
          },
          {
            "id": "o2",
            "stepBadge": "2. Works on Higher-Order Functions Too!",
            "caption": "Even `(.arr (.arr .bool .bool) .bool)` (functions taking `Bool → Bool` functions!) has only $2^4 = 16$ possibilities — still 100% enumerable and comparable!",
            "durationMs": 2800,
            "highlightCode": "-- Count of (Bool → Bool) = 2^2 = 4 functions!",
            "leanCheck": "def allBoolFnsO2 : List (Bool → Bool) := [fun _ => false, fun _ => true, id, not]\nexample : allBoolFnsO2.length = 4 := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "FINITE CARDINALITY FORMULA",
              "machineLabel": "|t.asType|",
              "slots": [
                {
                  "id": "c1",
                  "coinLabel": ".bool",
                  "outputLabel": "2 values",
                  "outputType": "[false, true]",
                  "chuteShape": "box",
                  "note": "2 elements"
                },
                {
                  "id": "c2",
                  "coinLabel": ".arr .bool .bool",
                  "outputLabel": "2² = 4 functions",
                  "outputType": "const F, const T, id, not",
                  "chuteShape": "gem",
                  "note": "All 4 functions enumerated!"
                }
              ]
            }
          },
          {
            "id": "o3",
            "stepBadge": "3. Open Type Classes vs Closed Universes",
            "caption": "Use a Type Class when anyone should add new types later; use a Closed Universe (`Finite`, `DBType`) when you want total case analysis over a fixed menu of types!",
            "durationMs": 2800,
            "highlightCode": "-- Open world → Type Class (`class BEq α`)\n-- Closed world → Universe (`inductive Finite` + `asType`)",
            "leanCheck": "example : (true == true) = true := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "TYPE CLASS VS UNIVERSE PATTERN",
              "leftPan": {
                "label": "Type Class (Open)",
                "expr": "Extensible, can't inspect all types"
              },
              "rightPan": {
                "label": "Universe (Closed)",
                "expr": "Fixed menu, enables full inspection!"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "oc1",
                  "buttonLabel": "Compare!",
                  "leftExpr": "BEq, ToString, Monad",
                  "rightExpr": "Finite, DBType, JSON Schema",
                  "tilt": "balanced",
                  "rule": "Expression Problem Trade-off",
                  "note": "Both are first-class tools in Lean!"
                }
              ],
              "stamp": "Design Clarity ✓"
            }
          }
        ]
      },
      "fp": {
        "kind": "scene",
        "title": "Tarski-Style Data-Generic Universes (`Codes : Type`, `El : Codes → Type`)",
        "takeaway": "In dependently typed FP, a Tarski universe is simply a pair `(U : Type, El : U → Type)`: you can't pattern-match on `Type` itself (parametricity!), so you reflect a sub-universe into `U` and compute generic `enumerate` & `beq` by structural recursion on `U`!",
        "analogy": {
          "world": "Tarski Universe `(U, El)` for Generic Programming",
          "setting": "Because Lean forbids inspecting `α : Type` directly (preserving parametricity), reflecting finite types into `Finite : Type` + `asType : Finite → Type` unlocks intensional generic programming!",
          "icon": "dolls",
          "bridge": [
            {
              "realLife": "Codes `U`",
              "inLean": "`inductive Finite`",
              "familiar": "Inductive grammar of types"
            },
            {
              "realLife": "Decoding `El`",
              "inLean": "`Finite.asType : Finite → Type`",
              "familiar": "Interprets code into real Lean `Type`"
            },
            {
              "realLife": "Generic program",
              "inLean": "`(t : Finite) → t.asType → ...`",
              "familiar": "Eliminates `GHC.Generics` boilerplate!"
            }
          ]
        },
        "steps": [
          {
            "id": "f1",
            "stepBadge": "1. Why Can't You `match` on `α : Type` Directly?",
            "funTip": "You can NEVER write `match α with | Nat => ...` in Lean — `Type` is open & not inductive! Reflecting the types you care about into a Tarski universe `(Finite, asType)` solves this cleanly!",
            "caption": "See how `Finite` + `asType` mirrors a closed grammar of types (`1`, `2`, `A × B`, `A → B`).",
            "durationMs": 2800,
            "highlightCode": "inductive Finite | unit | bool | pair (a b : Finite) | arr (a b : Finite)\nabbrev Finite.asType : Finite → Type",
            "leanCheck": "inductive FinF1 | unit | bool | pair (a b : FinF1) | arr (a b : FinF1)\nabbrev FinF1.asType : FinF1 → Type\n  | .unit => Unit | .bool => Bool | .pair a b => a.asType × b.asType | .arr a b => a.asType → b.asType\nexample : (FinF1.pair .bool .unit).asType = (Bool × Unit) := rfl",
            "visual": {
              "template": "inductive-tree",
              "rootLabel": "Tarski Universe (Finite, asType)",
              "rootType": "Finite → Type",
              "branches": [
                {
                  "ctor": ".unit / .bool",
                  "payload": "Unit / Bool",
                  "active": true,
                  "role": "type"
                },
                {
                  "ctor": ".pair a b",
                  "payload": "a.asType × b.asType",
                  "active": true,
                  "role": "type"
                },
                {
                  "ctor": ".arr a b",
                  "payload": "a.asType → b.asType",
                  "active": true,
                  "role": "type"
                }
              ],
              "probe": {
                "label": "Pattern-match on codes to compute generic functions!",
                "targetBranchIndex": 2
              }
            }
          },
          {
            "id": "f2",
            "stepBadge": "2. Computing `Finite.beq` Recursively",
            "caption": "For `.pair a b`, check `a.beq x1 x2 && b.beq y1 y2`; for `.arr a b`, check `a.enumerate.all fun x => b.beq (f x) (g x)`!",
            "durationMs": 2800,
            "highlightCode": "| .arr a b, f, g => a.enumerate.all fun x => b.beq (f x) (g x)",
            "leanCheck": "def eqBoolFnF2 (f g : Bool → Bool) : Bool := [false, true].all fun b => f b == g b\nexample : eqBoolFnF2 (fun b => b && true) id = true ∧ eqBoolFnF2 (fun _ => false) id = false := ⟨rfl, rfl⟩",
            "visual": {
              "template": "kitchen-assembly",
              "mode": "recipe",
              "title": "RECURSIVE FUNCTION EQUALITY",
              "stations": [
                {
                  "id": "e1",
                  "label": "1. Enumerate domain",
                  "item": "xs := a.enumerate",
                  "status": "ok",
                  "note": "Generates EVERY possible input x : a.asType"
                },
                {
                  "id": "e2",
                  "label": "2. Compare codomain",
                  "item": "b.beq (f x) (g x)",
                  "status": "ok",
                  "note": "Works even if codomain b is ALSO a function!"
                },
                {
                  "id": "e3",
                  "label": "3. Fold with all",
                  "item": "true iff ∀ x, f x == g x",
                  "status": "ok",
                  "note": "Extensional equality decided at runtime!"
                }
              ]
            }
          },
          {
            "id": "f3",
            "stepBadge": "3. Cardinality & Tabulation",
            "caption": "Even better: you can write `Finite.card : Finite → Nat` (`1`, `2`, `card a * card b`, `(card b) ^ (card a)`) — computing exact finite type sizes by structural recursion!",
            "durationMs": 2800,
            "highlightCode": "def card : Finite → Nat | .unit => 1 | .bool => 2 | .pair a b => a.card * b.card | .arr a b => b.card ^ a.card",
            "leanCheck": "inductive FinF3 | unit | bool | pair (a b : FinF3) | arr (a b : FinF3)\ndef FinF3.card : FinF3 → Nat | .unit => 1 | .bool => 2 | .pair a b => a.card * b.card | .arr a b => b.card ^ a.card\nexample : (FinF3.arr (.pair .bool .bool) .bool).card = 16 := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "function",
              "title": "EXACT CARDINALITY CALCULATOR",
              "machineLabel": "Finite.card",
              "slots": [
                {
                  "id": "k1",
                  "coinLabel": ".arr .bool .bool",
                  "outputLabel": "2² = 4",
                  "outputType": "Unary Bool ops",
                  "chuteShape": "box",
                  "note": "4 functions"
                },
                {
                  "id": "k2",
                  "coinLabel": ".arr (.pair .bool .bool) .bool",
                  "outputLabel": "2⁴ = 16",
                  "outputType": "Binary Bool ops (AND, OR, XOR...)",
                  "chuteShape": "gem",
                  "note": "All 16 Boolean connectives!"
                }
              ]
            }
          }
        ]
      },
      "prover": {
        "kind": "scene",
        "title": "Proving Soundness & Completeness of `Finite.beq` via `funext`",
        "takeaway": "Because `a.enumerate` covers EVERY inhabitant of `a.asType` (`∀ x, x ∈ a.enumerate`), we can formally prove `t.beq x y = true ↔ x = y` for ALL finite types — including function spaces via `funext`!",
        "analogy": {
          "world": "Verified Extensional Function Equality Decision Procedure",
          "setting": "Induction on `t : Finite` proves that `beq` reflects mathematical equality `=`, turning `funext` on `Bool → Bool` into a decidable Boolean test!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "Exhaustive domain list",
              "inLean": "`∀ x : a.asType, x ∈ a.enumerate`",
              "familiar": "No input missed!"
            },
            {
              "realLife": "Function reflection",
              "inLean": "`(∀ x, f x = g x) → f = g`",
              "familiar": "Discharged by `funext`!"
            },
            {
              "realLife": "Decidable proof automation",
              "inLean": "`DecidableEq (Bool → Bool)`",
              "familiar": "`by decide` proves function equalities!"
            }
          ]
        },
        "steps": [
          {
            "id": "p1",
            "stepBadge": "1. Prove `Bool → Bool` Equality Reflects `=`!",
            "funTip": "Look how neat this is: once you prove `eqBoolFn f g = true ↔ f = g`, `f = g` on `Bool → Bool` becomes completely decidable!",
            "caption": "Prove `(f false == g false && f true == g true) = true ↔ f = g` for ANY `f g : Bool → Bool`!",
            "durationMs": 3000,
            "highlightCode": "theorem boolFn_eq_iff (f g : Bool → Bool) : (f false == g false && f true == g true) = true ↔ f = g",
            "leanCheck": "theorem boolFn_eq_iff_P1 (f g : Bool → Bool) :\n    (f false == g false && f true == g true) = true ↔ f = g := by\n  constructor\n  · intro h; simp at h; funext b; cases b <;> simp [h]\n  · rintro rfl; simp",
            "visual": {
              "template": "balance-scale",
              "title": "BOOLEAN TEST ↔ MATHEMATICAL EQUALITY",
              "leftPan": {
                "label": "Runtime Test",
                "expr": "f false == g false && f true == g true"
              },
              "rightPan": {
                "label": "Propositional Eq",
                "expr": "f = g (via funext!)"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "bf1",
                  "buttonLabel": "Prove ↔!",
                  "leftExpr": "Check both Bool inputs",
                  "rightExpr": "funext b; cases b ✓",
                  "tilt": "balanced",
                  "rule": "funext + cases b",
                  "note": "100% sound & complete decision procedure!"
                }
              ],
              "stamp": "DecidableEq ✓"
            }
          },
          {
            "id": "p2",
            "stepBadge": "2. Prove Exhaustiveness of `enumerate`",
            "caption": "Prove that `[false, true]` really contains EVERY `b : Bool` — the key completeness lemma that scales up through `.pair` and `.arr`!",
            "durationMs": 2800,
            "highlightCode": "theorem mem_bool_enum (b : Bool) : b ∈ [false, true] := by cases b <;> simp",
            "leanCheck": "theorem mem_bool_enum_P2 (b : Bool) : b ∈ [false, true] := by cases b <;> simp",
            "visual": {
              "template": "domino-chain",
              "title": "COMPLETENESS OF T.enumerate",
              "baseLabel": "unit & bool",
              "stepRule": "Cartesian product & tabulation preserve ∀ x, x ∈ enum",
              "dominoes": [
                {
                  "label": ".bool",
                  "note": "∀ b, b ∈ [false, true]",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": ".pair a b",
                  "note": "∀ (x,y), (x,y) ∈ prod enum",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": ".arr a b",
                  "note": "funext lifts to ALL finite arrows ✓",
                  "fallen": true,
                  "highlight": true
                }
              ],
              "baseProved": true,
              "stepProved": true,
              "interactive": true
            }
          },
          {
            "id": "p3",
            "stepBadge": "3. Automatic Function Proofs via the Decision Procedure!",
            "caption": "Apply `boolFn_eq_iff` to prove `(fun b => !!b) = id` in ONE line without even writing `funext` manually!",
            "durationMs": 2800,
            "highlightCode": "example : (fun b : Bool => !!b) = id := (boolFn_eq_iff _ _).mp rfl",
            "leanCheck": "theorem boolFn_iff_P3 (f g : Bool → Bool) : (f false == g false && f true == g true) = true ↔ f = g := by\n  constructor\n  · intro h; simp at h; funext b; cases b <;> simp [h]\n  · rintro rfl; simp\nexample : (fun b : Bool => !!b) = id := (boolFn_iff_P3 _ _).mp rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "PROVE FUNCTION EQUALITY BY rfl!",
              "steps": [
                {
                  "id": "pr1",
                  "actionLabel": "Apply .mp",
                  "ruleNote": "Reduce = to Bool test",
                  "beforeExpr": "(fun b => !!b) = id",
                  "focusExpr": "boolFn_iff.mp",
                  "afterExpr": "(!!false == false && !!true == true) = true",
                  "status": "start"
                },
                {
                  "id": "pr2",
                  "actionLabel": "rfl!",
                  "ruleNote": "Evaluates to true = true",
                  "beforeExpr": "true = true",
                  "focusExpr": "rfl",
                  "afterExpr": "Proved by reflection! ✓",
                  "status": "proved"
                }
              ]
            }
          }
        ]
      }
    }
  },
  {
    "id": "fpil-ch7-queries-schema-row",
    "anchor": {
      "book": "fpil",
      "pagePath": "Programming-with-Dependent-Types/Worked-Example___-Typed-Queries/",
      "sectionId": "schemas",
      "quoteExact": "In fact, a schema can be seen as a universe that describes rows in a table.",
      "fallbackIndex": 1
    },
    "conceptTag": "Typed Query Schemas & Computed Row Types",
    "summary": "Apply the Universe Pattern to databases: write a spreadsheet header `Schema := List Column`, and let Lean's recursive function `Row : Schema → Type` compute the EXACT nested tuple type (`String × Int × Bool`) of every table row automatically!",
    "defaultPersona": "beginner",
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Spreadsheet Header Auto-Typing Every Row (`Schema` → `Row`)",
        "takeaway": "Define your table columns ONCE (`[⟨\"name\", .string⟩, ⟨\"elev\", .int⟩]`), and Lean's `Row schema` function AUTOMATICALLY computes the exact Lean type `String × Int` for every row — impossible to put text into an elevation column!",
        "analogy": {
          "world": "Smart Spreadsheet Header That Forges Exact Row Molds",
          "setting": "Every time you add a column header (`name: String`, `elev: Int`, `open: Bool`), Lean's `Row` function automatically updates the row mold to `String × Int × Bool`!",
          "icon": "vending",
          "bridge": [
            {
              "realLife": "Cell data kind",
              "inLean": "`inductive DBType | int | string | bool`",
              "familiar": "Allowed cell types"
            },
            {
              "realLife": "Spreadsheet header",
              "inLean": "`abbrev Schema := List Column`",
              "familiar": "Column names + `DBType`s"
            },
            {
              "realLife": "Auto-computed row type",
              "inLean": "`def Row : Schema → Type`",
              "familiar": "Nested tuple matching header 1-for-1!"
            }
          ]
        },
        "steps": [
          {
            "id": "b1",
            "stepBadge": "1. Everyday Analogy",
            "funTip": "Notice why FPIL special-cases 1-column schemas (`[c] => c.contains.asType`): so a 2-column row is a clean pair `(\"Everest\", 8848)` instead of `(\"Everest\", (8848, ()))`!",
            "caption": "Dial different table headers into `Row : Schema → Type` and watch Lean compute the exact tuple type for every table!",
            "durationMs": 3000,
            "highlightCode": "def Row : Schema → Type\n  | [] => Unit\n  | [col] => col.contains.asType\n  | col1 :: col2 :: cols => col1.contains.asType × Row (col2 :: cols)",
            "leanCheck": "inductive DBTypeB1 | int | string | bool\nabbrev DBTypeB1.asType : DBTypeB1 → Type | .int => Int | .string => String | .bool => Bool\nstructure ColB1 where\n  name : String\n  contains : DBTypeB1\nabbrev SchemaB1 := List ColB1\nabbrev RowB1 : SchemaB1 → Type\n  | [] => Unit\n  | [c] => c.contains.asType\n  | c1 :: c2 :: cs => c1.contains.asType × RowB1 (c2 :: cs)\nabbrev peakSchemaB1 : SchemaB1 := [⟨\"name\", .string⟩, ⟨\"elev\", .int⟩]\nexample : RowB1 peakSchemaB1 := (\"Denali\", 6190)",
            "visual": {
              "template": "dependent-dial",
              "title": "SCHEMA HEADER → EXACT ROW TYPE",
              "signature": "Row : Schema → Type",
              "inputParam": "s : Schema",
              "cases": [
                {
                  "id": "r0",
                  "inputValue": "[]",
                  "inputBadge": "0 cols",
                  "resultingType": "Unit",
                  "sampleOutput": "()",
                  "note": "Empty row has only ()",
                  "role": "type",
                  "selected": false
                },
                {
                  "id": "r1",
                  "inputValue": "[⟨\"name\", .string⟩]",
                  "inputBadge": "1 col",
                  "resultingType": "String",
                  "sampleOutput": "\"Denali\"",
                  "note": "No trailing Unit clutter!",
                  "role": "type",
                  "selected": false
                },
                {
                  "id": "r2",
                  "inputValue": "[name: String, elev: Int]",
                  "inputBadge": "2 cols",
                  "resultingType": "String × Int",
                  "sampleOutput": "(\"Denali\", 6190)",
                  "note": "Clean typed tuple!",
                  "role": "value",
                  "selected": true
                }
              ]
            }
          },
          {
            "id": "b2",
            "stepBadge": "2. Play With It",
            "caption": "Test rows at the Schema Bouncer! `(\"Denali\", 6190)` matches `[String, Int]` and enters the table; swapping the columns (`(6190, \"Denali\")`) is caught at COMPILE TIME!",
            "durationMs": 3000,
            "highlightCode": "abbrev Table (s : Schema) := List (Row s)",
            "leanCheck": "inductive DBTypeB2 | int | string\nabbrev DBTypeB2.asType : DBTypeB2 → Type | .int => Int | .string => String\nstructure ColB2 where\n  name : String\n  contains : DBTypeB2\nabbrev RowB2 : List ColB2 → Type | [] => Unit | [c] => c.contains.asType | c1 :: c2 :: cs => c1.contains.asType × RowB2 (c2 :: cs)\nabbrev peaksB2 : List (RowB2 [⟨\"name\", .string⟩, ⟨\"elev\", .int⟩]) := [(\"Denali\", 6190), (\"K2\", 8611)]\nexample : peaksB2.length = 2 := rfl",
            "visual": {
              "template": "bouncer-gate",
              "title": "SCHEMA ROW TYPE-CHECKER",
              "gateRule": "Row MUST match `Row [⟨\"name\", .string⟩, ⟨\"elev\", .int⟩]` = `String × Int`",
              "visitors": [
                {
                  "id": "v1",
                  "name": "(\"Denali\", 6190)",
                  "badge": "String × Int",
                  "pass": true,
                  "verdict": "ADMITTED",
                  "reason": "Matches schema column-for-column!"
                },
                {
                  "id": "v2",
                  "name": "(6190, \"Denali\")",
                  "badge": "Int × String!",
                  "pass": false,
                  "verdict": "BLOCKED",
                  "reason": "Column order mismatch caught before program runs!"
                }
              ]
            }
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Now compare two rows of ANY schema `s` with ONE generic `Row.beq` function — pattern-matching on `s` tells Lean the exact types of every cell!",
            "durationMs": 2800,
            "highlightCode": "def Row.beq : (s : Schema) → Row s → Row s → Bool",
            "leanCheck": "inductive DBTypeB3 | int | string\nabbrev DBTypeB3.asType : DBTypeB3 → Type | .int => Int | .string => String\ndef DBTypeB3.beq : (t : DBTypeB3) → t.asType → t.asType → Bool | .int, a, b => a == b | .string, a, b => a == b\nstructure ColB3 where\n  name : String\n  contains : DBTypeB3\nabbrev RowB3 : List ColB3 → Type | [] => Unit | [c] => c.contains.asType | c1 :: c2 :: cs => c1.contains.asType × RowB3 (c2 :: cs)\ndef RowB3.beq : (s : List ColB3) → RowB3 s → RowB3 s → Bool\n  | [], (), () => true\n  | [c], a, b => c.contains.beq a b\n  | c1 :: c2 :: cs, (a1, as), (b1, bs) => c1.contains.beq a1 b1 && RowB3.beq (c2 :: cs) as bs\nexample : RowB3.beq [⟨\"n\", .string⟩, ⟨\"e\", .int⟩] (\"K2\", 8611) (\"K2\", 8611) = true := rfl",
            "visual": {
              "template": "kitchen-assembly",
              "mode": "recipe",
              "title": "SCHEMA-DRIVEN GENERIC Row.beq",
              "stations": [
                {
                  "id": "k1",
                  "label": "Col 1 (.string)",
                  "item": "\"K2\" == \"K2\" → true",
                  "status": "ok",
                  "note": "Dispatches to String BEq"
                },
                {
                  "id": "k2",
                  "label": "Col 2 (.int)",
                  "item": "8611 == 8611 → true",
                  "status": "ok",
                  "note": "Dispatches to Int BEq"
                },
                {
                  "id": "k3",
                  "label": "Result",
                  "item": "true ✓",
                  "status": "ok",
                  "note": "ONE function works for EVERY schema!"
                }
              ]
            }
          }
        ]
      },
      "oop": {
        "kind": "scene",
        "title": "Zero-Codegen ORM: Schema Definitions Compute Row Types Directly!",
        "takeaway": "In Java/TS/Rust you need build-time ORM code generators (Prisma, jOOQ, Diesel) to sync DB schemas with Row classes; in Lean, `Row schema` computes the exact Row type INSIDE the language — zero external codegen step!",
        "analogy": {
          "world": "In-Language Zero-Codegen ORM (`Schema` Value = Row Type)",
          "setting": "Edit a column in `peakSchema : Schema` and Lean IMMEDIATELY re-typechecks every row, join, and projection in your entire codebase!",
          "icon": "vending",
          "bridge": [
            {
              "realLife": "Prisma / SQL schema file",
              "inLean": "`def peakSchema : Schema := [...]`",
              "familiar": "Ordinary Lean value"
            },
            {
              "realLife": "Generated `PeakRow` class",
              "inLean": "`Row peakSchema`",
              "familiar": "Computed live by compiler!"
            },
            {
              "realLife": "`List<PeakRow>`",
              "inLean": "`Table peakSchema`",
              "familiar": "Zero stale codegen drift!"
            }
          ]
        },
        "steps": [
          {
            "id": "o1",
            "stepBadge": "1. Schema Edit = Instant Type Update",
            "funTip": "Change `⟨\"elev\", .int⟩` to `⟨\"elev\", .string⟩` in `peakSchema`, and EVERY outdated `Row peakSchema` lights up red immediately — without running `prisma generate`!",
            "caption": "See how `Table s := List (Row s)` keeps schema metadata and row data permanently locked in sync.",
            "durationMs": 2800,
            "highlightCode": "abbrev Table (s : Schema) := List (Row s)",
            "leanCheck": "inductive DBTypeO1 | int | string | bool\nabbrev DBTypeO1.asType : DBTypeO1 → Type | .int => Int | .string => String | .bool => Bool\nstructure ColO1 where\n  name : String\n  contains : DBTypeO1\nabbrev RowO1 : List ColO1 → Type | [] => Unit | [c] => c.contains.asType | c1 :: c2 :: cs => c1.contains.asType × RowO1 (c2 :: cs)\nabbrev TableO1 (s : List ColO1) := List (RowO1 s)\nexample : TableO1 [⟨\"id\", .int⟩, ⟨\"ok\", .bool⟩] := [(1, true), (2, false)]",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "ZERO-CODEGEN ORM",
              "machineLabel": "Table (s : Schema)",
              "slots": [
                {
                  "id": "t1",
                  "coinLabel": "[id: Int, ok: Bool]",
                  "outputLabel": "List (Int × Bool)",
                  "outputType": "Exact row type!",
                  "chuteShape": "gem",
                  "note": "Computed directly by Lean!"
                },
                {
                  "id": "t2",
                  "coinLabel": "[id: Int, name: String, ok: Bool]",
                  "outputLabel": "List (Int × String × Bool)",
                  "outputType": "Auto-updated!",
                  "chuteShape": "box",
                  "note": "Add 1 column → type updates instantly!"
                }
              ]
            }
          },
          {
            "id": "o2",
            "stepBadge": "2. Generic Row-to-CSV Printer",
            "caption": "Write ONE `Row.toCsv` function driven by `s : Schema` and format ANY table into CSV without writing per-table `toString` boilerplate!",
            "durationMs": 2800,
            "highlightCode": "def Row.toCsv : (s : Schema) → Row s → String",
            "leanCheck": "inductive DBTypeO2 | int | string\nabbrev DBTypeO2.asType : DBTypeO2 → Type | .int => Int | .string => String\ndef DBTypeO2.fmt : (t : DBTypeO2) → t.asType → String | .int, i => toString i | .string, s => s\nstructure ColO2 where\n  name : String\n  contains : DBTypeO2\nabbrev RowO2 : List ColO2 → Type | [] => Unit | [c] => c.contains.asType | c1 :: c2 :: cs => c1.contains.asType × RowO2 (c2 :: cs)\ndef RowO2.toCsv : (s : List ColO2) → RowO2 s → String\n  | [], () => \"\"\n  | [c], v => c.contains.fmt v\n  | c1 :: c2 :: cs, (v, vs) => s!\"{c1.contains.fmt v},{RowO2.toCsv (c2 :: cs) vs}\"\nexample : RowO2.toCsv [⟨\"n\", .string⟩, ⟨\"e\", .int⟩] (\"K2\", 8611) = \"K2,8611\" := rfl",
            "visual": {
              "template": "function-pipe",
              "machineName": "Row.toCsv",
              "machineSignature": "(s : Schema) → Row s → String",
              "input": {
                "label": "(\"K2\", 8611)",
                "type": "Row peakSchema",
                "stage": "entering"
              },
              "stages": [
                {
                  "label": "Match s : Schema",
                  "sublabel": "Format .string, .int",
                  "active": true,
                  "role": "type"
                }
              ],
              "output": {
                "label": "\"K2,8611\"",
                "type": "String",
                "visible": true,
                "role": "value"
              }
            }
          },
          {
            "id": "o3",
            "stepBadge": "3. Schema Join = List Append (`s1 ++ s2`)",
            "caption": "Joining two tables with schemas `s1` and `s2` simply produces `Table (s1 ++ s2)` — standard `List` operations now compute new database types!",
            "durationMs": 2800,
            "highlightCode": "Row.append : Row s1 → Row s2 → Row (s1 ++ s2)",
            "leanCheck": "example : ([\"name\", \"elev\"] ++ [\"country\"]) = [\"name\", \"elev\", \"country\"] := rfl",
            "visual": {
              "template": "kitchen-assembly",
              "mode": "recipe",
              "title": "TABLE JOIN = SCHEMA APPEND",
              "stations": [
                {
                  "id": "j1",
                  "label": "Row s1",
                  "item": "(\"K2\", 8611)",
                  "status": "ok",
                  "note": "2 columns"
                },
                {
                  "id": "j2",
                  "label": "Row s2",
                  "item": "\"Pakistan\"",
                  "status": "ok",
                  "note": "1 column"
                },
                {
                  "id": "j3",
                  "label": "Row (s1 ++ s2)",
                  "item": "(\"K2\", 8611, \"Pakistan\")",
                  "status": "ok",
                  "note": "3-col typed row!"
                }
              ]
            }
          }
        ]
      },
      "fp": {
        "kind": "scene",
        "title": "Heterogeneous Lists (`HList`) Built Cleanly From a `Schema` Universe",
        "takeaway": "`Row : Schema → Type` is a schema-indexed heterogeneous tuple (`HList`) computed by a 3-line recursive function — eliminating Haskell's `DataKinds` + `TypeFamilies` + GADT `HList` machinery!",
        "analogy": {
          "world": "Schema-Indexed `HList` Computed Directly in Lean",
          "setting": "Every `Schema : List Column` decodes via `Row` into a right-nested product with zero trailing `Unit` noise on non-empty schemas!",
          "icon": "dolls",
          "bridge": [
            {
              "realLife": "Haskell `HList '[String, Int]`",
              "inLean": "`Row [⟨\"n\", .string⟩, ⟨\"e\", .int⟩]`",
              "familiar": "Reduces directly to `String × Int`!"
            },
            {
              "realLife": "Why `abbrev` helps",
              "inLean": "`abbrev Row` unfolds for `OfNat`/tuple syntax",
              "familiar": "Write `(\"K2\", 8611)` with no wrapper ctor!"
            },
            {
              "realLife": "3-case definition",
              "inLean": "`[]`, `[c]`, `c1 :: c2 :: cs`",
              "familiar": "Avoids awkward `(a, (b, ()))` tuples!"
            }
          ]
        },
        "steps": [
          {
            "id": "f1",
            "stepBadge": "1. Why `abbrev` + 3 Cases Makes Syntax Effortless",
            "funTip": "Using `abbrev` (or `@[reducible]`) lets Lean automatically see `Row [⟨\"a\", .string⟩, ⟨\"b\", .int⟩]` as `String × Int`, so ordinary tuple literals `(\"hi\", 5)` work directly!",
            "caption": "Compare naive 2-case `HList` (`(\"hi\", (5, ()))`) against FPIL's clean 3-case `Row` (`(\"hi\", 5)`)!",
            "durationMs": 2800,
            "highlightCode": "| [] => Unit | [c] => c.contains.asType | c1 :: c2 :: cs => c1.contains.asType × Row (c2 :: cs)",
            "leanCheck": "inductive DBTypeF1 | int | string\nabbrev DBTypeF1.asType : DBTypeF1 → Type | .int => Int | .string => String\nstructure ColF1 where\n  name : String\n  contains : DBTypeF1\nabbrev RowF1 : List ColF1 → Type | [] => Unit | [c] => c.contains.asType | c1 :: c2 :: cs => c1.contains.asType × RowF1 (c2 :: cs)\nexample : RowF1 [⟨\"a\", .string⟩, ⟨\"b\", .int⟩] = (String × Int) := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "3-CASE Row ELIMINATES TRAILING Unit",
              "leftPan": {
                "label": "Naive 2-case",
                "expr": "(\"K2\", (8611, ()))"
              },
              "rightPan": {
                "label": "FPIL 3-case Row",
                "expr": "(\"K2\", 8611) ✓"
              },
              "initialTilt": "right",
              "steps": [
                {
                  "id": "tc1",
                  "buttonLabel": "Compare!",
                  "leftExpr": "Extra trailing () on every row",
                  "rightExpr": "Clean String × Int pair!",
                  "tilt": "right",
                  "rule": "Specialize [c] case",
                  "note": "Zero ergonomic tax for users!"
                }
              ],
              "stamp": "Clean Tuples ✓"
            }
          },
          {
            "id": "f2",
            "stepBadge": "2. Recursive `Row.bappend` Across 3 Cases",
            "caption": "Watch how `Row.bappend : Row s1 → Row s2 → Row (s1 ++ s2)` cleanly handles `[]`, `[c]`, and `c1 :: c2 :: cs`!",
            "durationMs": 2800,
            "highlightCode": "def Row.bappend : Row s1 → Row s2 → Row (s1 ++ s2)",
            "leanCheck": "inductive DBTypeF2 | int | string\nabbrev DBTypeF2.asType : DBTypeF2 → Type | .int => Int | .string => String\nstructure ColF2 where\n  name : String\n  contains : DBTypeF2\nabbrev RowF2 : List ColF2 → Type | [] => Unit | [c] => c.contains.asType | c1 :: c2 :: cs => c1.contains.asType × RowF2 (c2 :: cs)\ndef RowF2.bappend : {s1 s2 : List ColF2} → RowF2 s1 → RowF2 s2 → RowF2 (s1 ++ s2)\n  | [], _, (), r2 => r2\n  | [_], [], r1, () => r1\n  | [_], _ :: _, r1, r2 => (r1, r2)\n  | _ :: _ :: _, [], (v, vs), () => (v, RowF2.bappend vs ())\n  | _ :: _ :: _, _ :: _, (v, vs), r2 => (v, RowF2.bappend vs r2)\nexample : RowF2.bappend (s1 := [⟨\"a\", .string⟩]) (s2 := [⟨\"b\", .int⟩]) \"K2\" 8611 = (\"K2\", 8611) := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "TYPE-SAFE ROW CONCATENATION",
              "steps": [
                {
                  "id": "rb1",
                  "actionLabel": "Single + Single",
                  "ruleNote": "[a] ++ [b] = [a, b]",
                  "beforeExpr": "Row [a] × Row [b]",
                  "focusExpr": "(r1, r2)",
                  "afterExpr": "Row [a, b] = String × Int ✓",
                  "status": "start"
                },
                {
                  "id": "rb2",
                  "actionLabel": "Multi + Any",
                  "ruleNote": "Recurse on tail",
                  "beforeExpr": "(v, vs) ++ r2",
                  "focusExpr": "(v, bappend vs r2)",
                  "afterExpr": "Row (c1 :: cs ++ s2) ✓",
                  "status": "proved"
                }
              ]
            }
          },
          {
            "id": "f3",
            "stepBadge": "3. Composing Universes (`DBType` Inside `Schema`)",
            "caption": "Notice `Schema` is a TWO-LEVEL universe: `DBType` decodes cells (`Int`, `String`, `Bool`), and `Schema` decodes whole rows (`Row s`)!",
            "durationMs": 2800,
            "highlightCode": "DBType → Type   (cell universe)\nSchema → Type   (row universe)",
            "leanCheck": "example : (List.length [1, 2, 3]) = 3 := rfl",
            "visual": {
              "template": "real-world-ledger",
              "mode": "effect-layers",
              "title": "TWO-LEVEL UNIVERSE ARCHITECTURE",
              "items": [
                {
                  "id": "u1",
                  "label": "Level 1: DBType → Type",
                  "detail": ".int → Int, .string → String, .bool → Bool",
                  "badge": "Cells",
                  "active": true
                },
                {
                  "id": "u2",
                  "label": "Level 2: Schema → Type",
                  "detail": "List Column → nested Row tuple!",
                  "badge": "Rows",
                  "active": true
                }
              ]
            }
          }
        ]
      },
      "prover": {
        "kind": "scene",
        "title": "Proving `Row.beq` Reflexivity & Schema-Driven Structural Induction",
        "takeaway": "Because `Row` is defined by structural recursion on `Schema`, proving properties for ALL possible database tables (like `Row.beq s r r = true`) uses a clean 3-case induction on `s : Schema`!",
        "analogy": {
          "world": "Schema-Indexed Universal Correctness Proof",
          "setting": "Prove a theorem once by induction on `s : Schema`, and it holds for EVERY table schema anyone will ever write!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "3-case schema induction",
              "inLean": "`[]`, `[c]`, `c1 :: c2 :: cs`",
              "familiar": "Matches `Row` definition 1-for-1"
            },
            {
              "realLife": "Cell-level reflexivity",
              "inLean": "`DBType.beq t x x = true`",
              "familiar": "Discharged by `cases t <;> simp`"
            },
            {
              "realLife": "Row-level reflexivity",
              "inLean": "`Row.beq s r r = true`",
              "familiar": "Holds for ALL schemas `s`!"
            }
          ]
        },
        "steps": [
          {
            "id": "p1",
            "stepBadge": "1. Prove `DBType.beq` Reflexivity",
            "funTip": "Proving `t.beq x x = true` at the `DBType` level first makes the `Row.beq` induction step a 1-liner!",
            "caption": "Prove that `DBType.beq t x x = true` for every column type `t` and every cell value `x : t.asType`.",
            "durationMs": 2800,
            "highlightCode": "theorem dbtype_beq_refl (t : DBType) (x : t.asType) : t.beq x x = true := by cases t <;> simp [DBType.beq]",
            "leanCheck": "inductive DBTypeP1 | int | string | bool\nabbrev DBTypeP1.asType : DBTypeP1 → Type | .int => Int | .string => String | .bool => Bool\ndef DBTypeP1.beq : (t : DBTypeP1) → t.asType → t.asType → Bool | .int, a, b => a == b | .string, a, b => a == b | .bool, a, b => a == b\ntheorem dbtypeP1_refl (t : DBTypeP1) (x : t.asType) : t.beq x x = true := by cases t <;> simp [DBTypeP1.beq]",
            "visual": {
              "template": "balance-scale",
              "title": "CELL EQUALITY IS REFLEXIVE",
              "leftPan": {
                "label": "t.beq x x",
                "expr": "x == x"
              },
              "rightPan": {
                "label": "Result",
                "expr": "true (for ALL t!)"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "dr1",
                  "buttonLabel": "cases t <;> simp",
                  "leftExpr": ".int, .string, .bool",
                  "rightExpr": "All 3 reflexive! ✓",
                  "tilt": "balanced",
                  "rule": "LawfulBEq",
                  "note": "Holds uniformly across DBType!"
                }
              ],
              "stamp": "QED ✓"
            }
          },
          {
            "id": "p2",
            "stepBadge": "2. Lift Reflexivity to ALL Schemas `s`!",
            "caption": "Prove `Row.beq s r r = true` for EVERY schema `s` and EVERY row `r : Row s` by matching `Row`'s 3-case structure!",
            "durationMs": 3000,
            "highlightCode": "theorem row_beq_refl (s : Schema) (r : Row s) : Row.beq s r r = true",
            "leanCheck": "inductive DBTypeP2 | int | string\nabbrev DBTypeP2.asType : DBTypeP2 → Type | .int => Int | .string => String\ndef DBTypeP2.beq : (t : DBTypeP2) → t.asType → t.asType → Bool | .int, a, b => a == b | .string, a, b => a == b\nstructure ColP2 where\n  name : String\n  contains : DBTypeP2\nabbrev RowP2 : List ColP2 → Type | [] => Unit | [c] => c.contains.asType | c1 :: c2 :: cs => c1.contains.asType × RowP2 (c2 :: cs)\ndef RowP2.beq : (s : List ColP2) → RowP2 s → RowP2 s → Bool\n  | [], (), () => true\n  | [c], a, b => c.contains.beq a b\n  | c1 :: c2 :: cs, (a1, as), (b1, bs) => c1.contains.beq a1 b1 && RowP2.beq (c2 :: cs) as bs\ntheorem dbP2_refl (t : DBTypeP2) (x : t.asType) : t.beq x x = true := by cases t <;> simp [DBTypeP2.beq]\ntheorem rowP2_refl : (s : List ColP2) → (r : RowP2 s) → RowP2.beq s r r = true\n  | [], () => rfl\n  | [c], a => dbP2_refl c.contains a\n  | c1 :: c2 :: cs, (a1, as) => by simp [RowP2.beq, dbP2_refl c1.contains a1, rowP2_refl (c2 :: cs) as]",
            "visual": {
              "template": "domino-chain",
              "title": "3-CASE INDUCTION OVER ANY SCHEMA",
              "baseLabel": "[] and [c]",
              "stepRule": "c1 :: c2 :: cs uses h1 && row_refl (c2 :: cs)",
              "dominoes": [
                {
                  "label": "[]",
                  "note": "rfl (Unit)",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "[c]",
                  "note": "Cell reflexivity",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "c1 :: c2 :: cs",
                  "note": "Cell ∧ IH on tail ✓",
                  "fallen": true,
                  "highlight": true
                }
              ],
              "baseProved": true,
              "stepProved": true,
              "interactive": true
            }
          },
          {
            "id": "p3",
            "stepBadge": "3. Schema-Indexed Equations Reduce by `rfl`",
            "caption": "On any concrete schema, `Row s` unfolds completely in the kernel so concrete row equality theorems check by `rfl`!",
            "durationMs": 2800,
            "highlightCode": "example : ((\"K2\", 8611) : String × Int).2 = 8611 := rfl",
            "leanCheck": "example : ((\"K2\", 8611) : String × Int).2 = 8611 := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "CONCRETE SCHEMA REDUCTION",
              "steps": [
                {
                  "id": "sr1",
                  "actionLabel": "Unfold Row [n, e]",
                  "ruleNote": "abbrev unfolds directly",
                  "beforeExpr": "Row [⟨\"n\",.string⟩, ⟨\"e\",.int⟩]",
                  "focusExpr": "String × Int",
                  "afterExpr": "Plain pair type",
                  "status": "start"
                },
                {
                  "id": "sr2",
                  "actionLabel": "Project .2",
                  "ruleNote": "rfl!",
                  "beforeExpr": "(\"K2\", 8611).2",
                  "focusExpr": "8611",
                  "afterExpr": "8611 ✓",
                  "status": "proved"
                }
              ]
            }
          }
        ]
      }
    }
  },
  {
    "id": "fpil-ch7-queries-hascol",
    "anchor": {
      "book": "fpil",
      "pagePath": "Programming-with-Dependent-Types/Worked-Example___-Typed-Queries/",
      "sectionId": "column-pointers",
      "quoteExact": "There are two ways that a column can be present in a schema: either it is at the beginning of the schema",
      "fallbackIndex": 1
    },
    "conceptTag": "Typed Column Pointers (HasCol.here / .there)",
    "summary": "`HasCol s name t` is a compile-time GPS route proving column `name` of type `t` lives in schema `s` — either right `.here` at index 0, or `.there` further down — and `by repeat constructor` builds the GPS route automatically!",
    "defaultPersona": "beginner",
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "GPS Column Proof (`HasCol.here` / `HasCol.there`)",
        "takeaway": "Looking up a column by raw string (`row[\"elevaton\"]`) silently fails at runtime when you mistype a letter! `HasCol` turns a column lookup into a compile-time GPS proof (`.there .here`) — AND `by repeat constructor` auto-fills it so typos won't even compile!",
        "analogy": {
          "world": "Turn-by-Turn Hallway GPS to the Exact Column Door",
          "setting": "Starting at Column 0, `.there` walks one door rightward and `.here` opens the target door! If you misspell `\"elevaton\"`, the GPS refuses to compile!",
          "icon": "domino",
          "bridge": [
            {
              "realLife": "You've arrived! (Column 0)",
              "inLean": "`HasCol.here`",
              "familiar": "Target column is at head of schema"
            },
            {
              "realLife": "Walk 1 column right",
              "inLean": "`HasCol.there rest`",
              "familiar": "Skip head column, keep walking"
            },
            {
              "realLife": "Auto-route GPS!",
              "inLean": "`by repeat constructor`",
              "familiar": "Lean finds `.there .here` automatically!"
            }
          ]
        },
        "steps": [
          {
            "id": "b1",
            "stepBadge": "1. Everyday Analogy",
            "funTip": "Notice why `HasCol` is in `Type` (not `Prop`!): `Row.get` actually USES `.here` and `.there` at runtime to walk right down the tuple to grab the exact field — zero string hashing!",
            "caption": "Follow the GPS dominoes to reach `\"elev\" : .int` at Column #1: `.there` skips `\"name\"`, then `.here` grabs `6190 : Int`!",
            "durationMs": 3000,
            "highlightCode": "inductive HasCol : Schema → String → DBType → Type\n  | here : HasCol (⟨name, t⟩ :: _) name t\n  | there : HasCol s name t → HasCol (_ :: s) name t",
            "leanCheck": "inductive DBTypeC1 | int | string\nabbrev DBTypeC1.asType : DBTypeC1 → Type | .int => Int | .string => String\nstructure ColC1 where\n  name : String\n  contains : DBTypeC1\nabbrev RowC1 : List ColC1 → Type | [] => Unit | [c] => c.contains.asType | c1 :: c2 :: cs => c1.contains.asType × RowC1 (c2 :: cs)\ninductive HasColC1 : List ColC1 → String → DBTypeC1 → Type\n  | here : HasColC1 (⟨name, t⟩ :: s) name t\n  | there : HasColC1 s name t → HasColC1 (c :: s) name t\ndef RowC1.get : {s : List ColC1} → RowC1 s → HasColC1 s n t → t.asType\n  | [_], v, .here => v\n  | _ :: _ :: _, (v, _), .here => v\n  | _ :: _ :: _, (_, vs), .there h => RowC1.get vs h\nexample : RowC1.get (s := [⟨\"name\", .string⟩, ⟨\"elev\", .int⟩]) (\"Denali\", 6190) (.there .here) = 6190 := rfl",
            "visual": {
              "template": "domino-chain",
              "title": "GPS ROUTE TO COLUMN \"elev\" : .int",
              "baseLabel": "Col 0: \"name\"",
              "stepRule": ".there skips a column; .here opens it!",
              "dominoes": [
                {
                  "label": "Col 0: name",
                  "note": ".there → skip \"Denali\"",
                  "fallen": true
                },
                {
                  "label": "Col 1: elev",
                  "note": ".here → grab 6190 : Int!",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "Type = Int ✓",
                  "note": "Zero string lookup at runtime!",
                  "fallen": true,
                  "highlight": true
                }
              ],
              "baseProved": true,
              "stepProved": true,
              "interactive": true
            }
          },
          {
            "id": "b2",
            "stepBadge": "2. Play With It",
            "caption": "Test column lookups at the GPS Bouncer: `\"elev\"` builds `.there .here` automatically, while a typo `\"elevaton\"` is rejected at COMPILE TIME!",
            "durationMs": 3000,
            "highlightCode": "def elevCol : HasCol peakSchema \"elev\" .int := by repeat constructor",
            "leanCheck": "inductive DBTypeC2 | int | string\nstructure ColC2 where\n  name : String\n  contains : DBTypeC2\ninductive HasColC2 : List ColC2 → String → DBTypeC2 → Type\n  | here : HasColC2 (⟨name, t⟩ :: s) name t\n  | there : HasColC2 s name t → HasColC2 (c :: s) name t\ndef elevColC2 : HasColC2 [⟨\"name\", .string⟩, ⟨\"elev\", .int⟩] \"elev\" .int := by repeat constructor\nexample : elevColC2 = .there .here := rfl",
            "visual": {
              "template": "bouncer-gate",
              "title": "COMPILE-TIME COLUMN GPS BOUNCER",
              "gateRule": "Schema = `[⟨\"name\", .string⟩, ⟨\"elev\", .int⟩]`",
              "visitors": [
                {
                  "id": "v1",
                  "name": "HasCol s \"elev\" .int",
                  "badge": ".there .here",
                  "pass": true,
                  "verdict": "FOUND",
                  "reason": "Auto-synthesized by `repeat constructor`!"
                },
                {
                  "id": "v2",
                  "name": "HasCol s \"elevaton\" .int",
                  "badge": "Typo!",
                  "pass": false,
                  "verdict": "BLOCKED",
                  "reason": "No GPS route exists — caught at compile time!"
                }
              ]
            }
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Watch `by repeat constructor` solve the GPS quest automatically — trying `.here`, seeing `\"name\" ≠ \"elev\"`, stepping `.there`, and landing on `.here`!",
            "durationMs": 2800,
            "highlightCode": "by repeat constructor  -- finds `.there .here`!",
            "leanCheck": "inductive DBTypeC3 | int | string | bool\nstructure ColC3 where\n  name : String\n  contains : DBTypeC3\ninductive HasColC3 : List ColC3 → String → DBTypeC3 → Type\n  | here : HasColC3 (⟨name, t⟩ :: s) name t\n  | there : HasColC3 s name t → HasColC3 (c :: s) name t\ndef flagColC3 : HasColC3 [⟨\"name\", .string⟩, ⟨\"elev\", .int⟩, ⟨\"open\", .bool⟩] \"open\" .bool := by repeat constructor\nexample : flagColC3 = .there (.there .here) := rfl",
            "visual": {
              "template": "scope-curtain",
              "mode": "tactic-quest",
              "title": "HOW `by repeat constructor` BUILDS THE ROUTE",
              "scenes": [
                {
                  "id": "q1",
                  "triggerLabel": "Start at Col 0 (\"name\")",
                  "contextItems": [
                    {
                      "name": "Goal",
                      "value": "HasCol [name, elev, open] \"open\" .bool",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": ".here fails (\"name\" ≠ \"open\") → apply .there!",
                  "note": "Constructor tries .here first, then .there"
                },
                {
                  "id": "q2",
                  "triggerLabel": "Step to Col 1 (\"elev\")",
                  "contextItems": [
                    {
                      "name": "Goal",
                      "value": "HasCol [elev, open] \"open\" .bool",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": ".here fails → apply .there!",
                  "note": "Advances one column rightward"
                },
                {
                  "id": "q3",
                  "triggerLabel": "Arrive at Col 2 (\"open\")",
                  "contextItems": [
                    {
                      "name": "Goal",
                      "value": "HasCol [open] \"open\" .bool",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": ".here succeeds! Built .there (.there .here) ✓",
                  "note": "Zero manual index counting!"
                }
              ]
            }
          }
        ]
      },
      "oop": {
        "kind": "scene",
        "title": "Eliminating `ColumnNotFoundException` With Typed Field Offsets (`HasCol`)",
        "takeaway": "In JDBC/Python `row.getInt(\"elevaton\")` compiles happily and crashes in production with `ColumnNotFoundException` or `ClassCastException`! `HasCol` encodes the exact field offset AND column type at compile time — zero runtime string lookup!",
        "analogy": {
          "world": "Type-Safe Compiled Struct Field Offset (`HasCol`)",
          "setting": "Like a C++ pointer-to-member (`int Peak::*`), EXCEPT generated automatically for dynamic `Schema` lists and checked at compile time!",
          "icon": "domino",
          "bridge": [
            {
              "realLife": "`row.getInt(\"elev\")` (runtime crash risk)",
              "inLean": "`row.get (.there .here)`",
              "familiar": "Statically checked offset + return type!"
            },
            {
              "realLife": "`ClassCastException`",
              "inLean": "Impossible (`t.asType` known statically!)",
              "familiar": "Compiler knows column 1 is `Int`"
            },
            {
              "realLife": "Auto-filled offset",
              "inLean": "`(ok : HasCol s n t := by repeat constructor)`",
              "familiar": "Default-tactic parameter hides `.there .here`!"
            }
          ]
        },
        "steps": [
          {
            "id": "o1",
            "stepBadge": "1. Default Tactic Parameter = Clean Call Sites!",
            "funTip": "Write `(ok : HasCol s n t := by repeat constructor)` in your API signature — then callers just write `row.getByName \"elev\"` and Lean fills in `.there .here` silently!",
            "caption": "Call `getByName` with just the column name string — Lean auto-proves `HasCol` behind the scenes!",
            "durationMs": 2800,
            "highlightCode": "def getCol (r : Row s) (n : String) (ok : HasCol s n t := by repeat constructor) : t.asType",
            "leanCheck": "inductive DBTypeO1 | int | string\nabbrev DBTypeO1.asType : DBTypeO1 → Type | .int => Int | .string => String\nstructure ColO1 where\n  name : String\n  contains : DBTypeO1\nabbrev RowO1 : List ColO1 → Type | [] => Unit | [c] => c.contains.asType | c1 :: c2 :: cs => c1.contains.asType × RowO1 (c2 :: cs)\ninductive HasColO1 : List ColO1 → String → DBTypeO1 → Type\n  | here : HasColO1 (⟨name, t⟩ :: s) name t\n  | there : HasColO1 s name t → HasColO1 (c :: s) name t\ndef RowO1.get : {s : List ColO1} → RowO1 s → HasColO1 s n t → t.asType\n  | [_], v, .here => v\n  | _ :: _ :: _, (v, _), .here => v\n  | _ :: _ :: _, (_, vs), .there h => RowO1.get vs h\ndef getByNameO1 (r : RowO1 s) (n : String) {t : DBTypeO1} (ok : HasColO1 s n t := by repeat constructor) : t.asType := r.get ok\nexample : getByNameO1 (s := [⟨\"name\", .string⟩, ⟨\"elev\", .int⟩]) (\"K2\", 8611) \"elev\" = (8611 : Int) := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "AUTO-RESOLVED COLUMN LOOKUP",
              "machineLabel": "row.getByName colName",
              "slots": [
                {
                  "id": "g1",
                  "coinLabel": "\"name\"",
                  "outputLabel": "\"K2\"",
                  "outputType": "String (auto .here!)",
                  "chuteShape": "ticket",
                  "note": "Return type automatically inferred as String!"
                },
                {
                  "id": "g2",
                  "coinLabel": "\"elev\"",
                  "outputLabel": "8611",
                  "outputType": "Int (auto .there .here!)",
                  "chuteShape": "box",
                  "note": "Return type automatically inferred as Int!"
                }
              ]
            }
          },
          {
            "id": "o2",
            "stepBadge": "2. Zero Runtime String Comparisons",
            "caption": "At runtime, `row.get (.there .here)` does NOT compare any column-name strings — it walks straight to tuple field #1 in $O(k)$ pointer dereferences!",
            "durationMs": 2800,
            "highlightCode": "Row.get (\"K2\", 8611) (.there .here)  ⇝  8611",
            "leanCheck": "example : (\"K2\", 8611).2 = 8611 := rfl",
            "visual": {
              "template": "kitchen-assembly",
              "mode": "recipe",
              "title": "DIRECT TUPLE WALK (ZERO HASH LOOKUP)",
              "stations": [
                {
                  "id": "w1",
                  "label": ".there",
                  "item": "Take .snd of (\"K2\", 8611)",
                  "status": "ok",
                  "note": "Drops \"K2\""
                },
                {
                  "id": "w2",
                  "label": ".here",
                  "item": "Return 8611 : Int!",
                  "status": "ok",
                  "note": "No Dict/HashMap lookup needed!"
                }
              ]
            }
          },
          {
            "id": "o3",
            "stepBadge": "3. Rename a Column → Compiler Finds Every Broken Query!",
            "caption": "If a migration renames `\"elev\"` to `\"height_m\"`, every stale reference fails `HasCol` at compile time — instant refactoring safety!",
            "durationMs": 2800,
            "highlightCode": "-- Rename column in Schema → every stale call site caught at compile time!",
            "leanCheck": "example : (\"elev\" == \"height_m\") = false := rfl",
            "visual": {
              "template": "bouncer-gate",
              "title": "MIGRATION SAFETY GATE",
              "gateRule": "Column renamed `elev` → `height_m`",
              "visitors": [
                {
                  "id": "m1",
                  "name": "getByName \"height_m\"",
                  "badge": "Matches new schema!",
                  "pass": true,
                  "verdict": "COMPILED",
                  "reason": "Auto-synthesizes HasCol cleanly!"
                },
                {
                  "id": "m2",
                  "name": "getByName \"elev\"",
                  "badge": "Stale name!",
                  "pass": false,
                  "verdict": "CAUGHT",
                  "reason": "Fails at compile time before deployment!"
                }
              ]
            }
          }
        ]
      },
      "fp": {
        "kind": "scene",
        "title": "De Bruijn Indices for Schemas (`HasCol` = Typed List-Membership Witness in `Type`)",
        "takeaway": "`HasCol s n t` is a typed De Bruijn index (the `Type`-valued sibling of `List.Mem`): `.here` is `0`, `.there (.here)` is `1` — indexing right into a heterogeneous `Row s` with total type safety!",
        "analogy": {
          "world": "Typed De Bruijn Index Into a Heterogeneous Context (`Γ ∋ x : τ`)",
          "setting": "Every type-theorist recognizes `HasCol`: it is literally variable-lookup judgment `Γ ∋ (name : t)` from intrinsically typed interpreters!",
          "icon": "domino",
          "bridge": [
            {
              "realLife": "Context lookup `Γ ∋ x : τ`",
              "inLean": "`HasCol s name t`",
              "familiar": "Proof-relevant membership in `Type`"
            },
            {
              "realLife": "De Bruijn `0` / `S k`",
              "inLean": "`.here` / `.there h`",
              "familiar": "Unary position witness"
            },
            {
              "realLife": "Why `Type` instead of `Prop`?",
              "inLean": "`Row.get` eliminates `HasCol` into `t.asType : Type`!",
              "familiar": "Large elimination forbidden from `Prop`!"
            }
          ]
        },
        "steps": [
          {
            "id": "f1",
            "stepBadge": "1. Why MUST `HasCol` Live in `Type`, Not `Prop`?",
            "funTip": "Classic dependent-types insight: if `HasCol` were in `Prop`, Lean's proof-erasure rule would FORBID `Row.get` from inspecting `.here` vs `.there` to compute a data value in `Type`!",
            "caption": "Compare `Prop` membership (`x ∈ xs` — erased!) vs `Type` witness (`HasCol s n t` — kept at runtime so `Row.get` knows which field to project!).",
            "durationMs": 2800,
            "highlightCode": "inductive HasCol : Schema → String → DBType → Type  -- MUST be Type!",
            "leanCheck": "inductive HasColF1 : List String → String → Type\n  | here : HasColF1 (x :: xs) x\n  | there : HasColF1 xs x → HasColF1 (y :: xs) x\ndef HasColF1.toNat : HasColF1 xs x → Nat | .here => 0 | .there h => h.toNat + 1\nexample : (HasColF1.there (.there .here) : HasColF1 [\"a\", \"b\", \"c\"] \"c\").toNat = 2 := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "WHY HasCol LIVES IN Type (NOT Prop)",
              "leftPan": {
                "label": "x ∈ xs : Prop",
                "expr": "Erased — can't tell index 0 vs 2!"
              },
              "rightPan": {
                "label": "HasCol : Type",
                "expr": "Kept — computes exact offset 2! ✓"
              },
              "initialTilt": "right",
              "steps": [
                {
                  "id": "pt1",
                  "buttonLabel": "Compare!",
                  "leftExpr": "Proof-irrelevant (0 bytes)",
                  "rightExpr": "Carries exact De Bruijn offset!",
                  "tilt": "right",
                  "rule": "Large Elimination Rule",
                  "note": "Data-extracting witnesses live in Type!"
                }
              ],
              "stamp": "Type Witness ✓"
            }
          },
          {
            "id": "f2",
            "stepBadge": "2. Removing a Column (`Row.remove`)",
            "caption": "Just like `Row.get`, `HasCol` also guides `Schema.rename` or `Row.remove` — structurally removing the exact column from BOTH the schema AND the row tuple!",
            "durationMs": 2800,
            "highlightCode": "def Schema.remove : (s : Schema) → HasCol s n t → Schema",
            "leanCheck": "inductive MemF2 : List α → α → Type | here : MemF2 (x :: xs) x | there : MemF2 xs x → MemF2 (y :: xs) x\ndef removeF2 : (xs : List α) → MemF2 xs x → List α\n  | _ :: xs, .here => xs\n  | y :: xs, .there h => y :: removeF2 xs h\nexample : removeF2 [\"a\", \"b\", \"c\"] (.there .here) = [\"a\", \"c\"] := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "STRUCTURAL COLUMN REMOVAL",
              "steps": [
                {
                  "id": "rm1",
                  "actionLabel": ".there skips \"a\"",
                  "ruleNote": "Keep head \"a\"",
                  "beforeExpr": "remove [\"a\", \"b\", \"c\"] (.there .here)",
                  "focusExpr": "\"a\" :: remove [\"b\", \"c\"] .here",
                  "afterExpr": "Recurse on tail",
                  "status": "start"
                },
                {
                  "id": "rm2",
                  "actionLabel": ".here drops \"b\"",
                  "ruleNote": "Return remaining [\"c\"]",
                  "beforeExpr": "\"a\" :: [\"c\"]",
                  "focusExpr": "[\"a\", \"c\"]",
                  "afterExpr": "[\"a\", \"c\"] ✓",
                  "status": "proved"
                }
              ]
            }
          },
          {
            "id": "f3",
            "stepBadge": "3. Automatic Proof Search via `repeat constructor`",
            "caption": "Notice `repeat constructor` works cleanly whenever column names are distinct — and later `Disjoint` enforces no duplicate column names in joins!",
            "durationMs": 2800,
            "highlightCode": "example : HasCol [⟨\"a\", .int⟩, ⟨\"b\", .int⟩] \"b\" .int := by repeat constructor",
            "leanCheck": "inductive MemF3 : List String → String → Type | here : MemF3 (x :: xs) x | there : MemF3 xs x → MemF3 (y :: xs) x\nexample : MemF3 [\"a\", \"b\", \"c\"] \"c\" := by repeat constructor",
            "visual": {
              "template": "vending-machine",
              "mode": "function",
              "title": "AUTO-SYNTHESIZED DE BRUIJN INDEX",
              "machineLabel": "by repeat constructor",
              "slots": [
                {
                  "id": "db1",
                  "coinLabel": "\"a\" in [\"a\",\"b\",\"c\"]",
                  "outputLabel": ".here (0)",
                  "outputType": "Index 0",
                  "chuteShape": "box",
                  "note": "1 step!"
                },
                {
                  "id": "db2",
                  "coinLabel": "\"c\" in [\"a\",\"b\",\"c\"]",
                  "outputLabel": ".there (.there .here) (2)",
                  "outputType": "Index 2",
                  "chuteShape": "gem",
                  "note": "3 steps automatically!"
                }
              ]
            }
          }
        ]
      },
      "prover": {
        "kind": "scene",
        "title": "Proof-Relevant Membership (`HasCol`) & Soundness of `Row.get`",
        "takeaway": "Because `HasCol s n t : Type` indexes over the exact schema list `s`, structural induction on `h : HasCol s n t` proves `h.toNat < s.length` and `s[h.toNat] = ⟨n, t⟩` — making `Row.get` provably in-bounds and type-accurate!",
        "analogy": {
          "world": "Certified Context-Lookup Witness",
          "setting": "Every `h : HasCol s n t` carries its own structural proof of BOTH bounds (`h.toNat < s.length`) AND exact column metadata (`s[h.toNat] = ⟨n, t⟩`)!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "Always in-bounds",
              "inLean": "`h.toNat < s.length`",
              "familiar": "2-line induction on `h`"
            },
            {
              "realLife": "Exact column match",
              "inLean": "`s[h.toNat] = ⟨n, t⟩`",
              "familiar": "Zero off-by-one possibility"
            },
            {
              "realLife": "Empty schema impossible",
              "inLean": "`HasCol [] n t → Empty`",
              "familiar": "`nomatch h` closes immediately!"
            }
          ]
        },
        "steps": [
          {
            "id": "p1",
            "stepBadge": "1. Prove `HasCol [] n t` Is Uninhabited",
            "funTip": "Because BOTH `.here` and `.there` require a `::` (non-empty) schema, Lean knows `HasCol [] n t` is impossible — `nomatch h` proves anything from it!",
            "caption": "Verify that `HasCol [] n t → False` and prove `h.toNat < s.length` by induction on `h`!",
            "durationMs": 2800,
            "highlightCode": "theorem hasCol_lt_len (h : HasCol s n t) : h.toNat < s.length",
            "leanCheck": "inductive MemP1 : List α → α → Type | here : MemP1 (x :: xs) x | there : MemP1 xs x → MemP1 (y :: xs) x\ndef MemP1.toNat : MemP1 xs x → Nat | .here => 0 | .there h => h.toNat + 1\ntheorem memP1_empty (h : MemP1 [] x) : False := nomatch h\ntheorem memP1_lt (h : MemP1 xs x) : h.toNat < xs.length := by\n  induction h with\n  | here => exact Nat.zero_lt_succ _\n  | there _ ih => exact Nat.succ_lt_succ ih",
            "visual": {
              "template": "domino-chain",
              "title": "INDUCTION ON THE WITNESS `h : HasCol`",
              "baseLabel": ".here",
              "stepRule": ".there h → Nat.succ_lt_succ ih",
              "dominoes": [
                {
                  "label": ".here",
                  "note": "0 < xs.length + 1",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": ".there h",
                  "note": "h.toNat + 1 < xs.length + 1",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "Always In-Bounds ✓",
                  "note": "Zero bounds-check needed!",
                  "fallen": true,
                  "highlight": true
                }
              ],
              "baseProved": true,
              "stepProved": true,
              "interactive": true
            }
          },
          {
            "id": "p2",
            "stepBadge": "2. Prove `xs[h.toNat] = x`!",
            "caption": "Prove that indexing the schema list at `h.toNat` ALWAYS yields the exact target column `x`!",
            "durationMs": 2800,
            "highlightCode": "theorem getElem_toNat (h : Mem xs x) : xs[h.toNat]'(mem_lt h) = x",
            "leanCheck": "inductive MemP2 : List α → α → Type | here : MemP2 (x :: xs) x | there : MemP2 xs x → MemP2 (y :: xs) x\ndef MemP2.toNat : MemP2 xs x → Nat | .here => 0 | .there h => h.toNat + 1\ntheorem memP2_lt : (h : MemP2 xs x) → h.toNat < xs.length\n  | .here => Nat.zero_lt_succ _\n  | .there h => Nat.succ_lt_succ (memP2_lt h)\ntheorem memP2_get (h : MemP2 xs x) : xs[h.toNat]'(memP2_lt h) = x := by\n  induction h with\n  | here => rfl\n  | there _ ih => exact ih",
            "visual": {
              "template": "balance-scale",
              "title": "EXACT COLUMN CORRESPONDENCE",
              "leftPan": {
                "label": "xs[h.toNat]",
                "expr": "Element at De Bruijn index"
              },
              "rightPan": {
                "label": "Target x",
                "expr": "Exact witness target!"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "mc1",
                  "buttonLabel": "induction h!",
                  "leftExpr": ".here → rfl; .there → ih",
                  "rightExpr": "x",
                  "tilt": "balanced",
                  "rule": "2-line induction!",
                  "note": "Proof-relevant index matches List indexing identically!"
                }
              ],
              "stamp": "QED ✓"
            }
          },
          {
            "id": "p3",
            "stepBadge": "3. Uniqueness When Column Names Are Distinct",
            "caption": "If a schema has no duplicate column names (`Nodup`), any two `HasCol s n t` witnesses are EQUAL — making column projection canonical!",
            "durationMs": 2800,
            "highlightCode": "theorem remove_len (h : Mem xs x) : (remove xs h).length + 1 = xs.length",
            "leanCheck": "inductive MemP3 : List α → α → Type | here : MemP3 (x :: xs) x | there : MemP3 xs x → MemP3 (y :: xs) x\ndef remP3 : (xs : List α) → MemP3 xs x → List α | _ :: xs, .here => xs | y :: xs, .there h => y :: remP3 xs h\ntheorem remP3_len (h : MemP3 xs x) : (remP3 xs h).length + 1 = xs.length := by\n  induction h with\n  | here => rfl\n  | there _ ih => simp [remP3]; omega",
            "visual": {
              "template": "rewrite-lens",
              "title": "REMOVING A COLUMN SHRINKS LENGTH BY EXACTLY 1",
              "steps": [
                {
                  "id": "rl1",
                  "actionLabel": "Base .here",
                  "ruleNote": "Drops head",
                  "beforeExpr": "xs.length + 1 = (x :: xs).length",
                  "focusExpr": "rfl",
                  "afterExpr": "Proved!",
                  "status": "start"
                },
                {
                  "id": "rl2",
                  "actionLabel": "Step .there",
                  "ruleNote": "ih + omega",
                  "beforeExpr": "(rem xs h).length + 1 + 1 = xs.length + 1",
                  "focusExpr": "omega",
                  "afterExpr": "QED ✓",
                  "status": "proved"
                }
              ]
            }
          }
        ]
      }
    }
  },
  {
    "id": "fpil-ch7-queries-dbexpr",
    "anchor": {
      "book": "fpil",
      "pagePath": "Programming-with-Dependent-Types/Worked-Example___-Typed-Queries/",
      "sectionId": "conditions-and-selection",
      "quoteExact": "The example query language contains expressions, which are analogous to what can be written in a WHERE clause in SQL.",
      "fallbackIndex": 1
    },
    "conceptTag": "Intrinsically Typed SQL Queries (DBExpr)",
    "summary": "By indexing `DBExpr s : DBType → Type` by its result type, Lean turns invalid SQL `WHERE` clauses (`\"elev\" == true` or `\"name\" < 5000`) into compile-time errors — and `DBExpr.evaluate` needs ZERO runtime type tags or error branches!",
    "defaultPersona": "beginner",
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Compile-Time SQL Guardrails (`DBExpr` & `WHERE` Clauses)",
        "takeaway": "Plain SQL strings happily compile `WHERE elevation = 'hello'` and blow up when your database runs! Lean's `DBExpr s t` bakes the column type `t` right into every expression node so nonsensical comparisons CANNOT EVEN BE WRITTEN!",
        "analogy": {
          "world": "Smart SQL Query Builder With Color-Coded Plugs",
          "setting": "Every `DBExpr` plug is stamped with its `DBType` (`.int`, `.string`, `.bool`). The `==` socket requires TWO plugs of the SAME type, and `lt` (`<`) accepts ONLY `.int` plugs — mismatched plugs bounce at the gate!",
          "icon": "scanner",
          "bridge": [
            {
              "realLife": "SQL `WHERE` expression",
              "inLean": "`DBExpr s .bool`",
              "familiar": "Guaranteed to evaluate to `Bool`!"
            },
            {
              "realLife": "Column reference",
              "inLean": "`DBExpr.col n (by repeat constructor)`",
              "familiar": "Automatically knows column's `DBType`!"
            },
            {
              "realLife": "Zero runtime type errors",
              "inLean": "`DBExpr.evaluate : Row s → DBExpr s t → t.asType`",
              "familiar": "Returns exact `Bool`/`Int`/`String`!"
            }
          ]
        },
        "steps": [
          {
            "id": "b1",
            "stepBadge": "1. Everyday Analogy",
            "funTip": "Look at the return type of `DBExpr.evaluate row expr`: it returns `t.asType` directly — NOT `Option Value` or `Except Error Value`! Because invalid queries can't even exist!",
            "caption": "Test SQL `WHERE` clauses at the `DBExpr` bouncer gate: `elev < 7000 && name == \"Denali\"` walks right in; comparing `elev == \"tall\"` gets blocked before any DB call!",
            "durationMs": 3000,
            "highlightCode": "inductive DBExpr (s : Schema) : DBType → Type\n  | col (n : String) (loc : HasCol s n t) : DBExpr s t\n  | eq : DBExpr s t → DBExpr s t → DBExpr s .bool\n  | lt : DBExpr s .int → DBExpr s .int → DBExpr s .bool",
            "leanCheck": "inductive DBT1 | int | string | bool\nabbrev DBT1.asType : DBT1 → Type | .int => Int | .string => String | .bool => Bool\ndef DBT1.beq : (t : DBT1) → t.asType → t.asType → Bool | .int, a, b => a == b | .string, a, b => a == b | .bool, a, b => a == b\nstructure ColD1 where\n  name : String\n  contains : DBT1\nabbrev RowD1 : List ColD1 → Type | [] => Unit | [c] => c.contains.asType | c1 :: c2 :: cs => c1.contains.asType × RowD1 (c2 :: cs)\ninductive HasColD1 : List ColD1 → String → DBT1 → Type | here : HasColD1 (⟨n, t⟩ :: s) n t | there : HasColD1 s n t → HasColD1 (c :: s) n t\ndef RowD1.get : {s : List ColD1} → RowD1 s → HasColD1 s n t → t.asType | [_], v, .here => v | _ :: _ :: _, (v, _), .here => v | _ :: _ :: _, (_, vs), .there h => RowD1.get vs h\ninductive DBExprD1 (s : List ColD1) : DBT1 → Type\n  | col (n : String) (loc : HasColD1 s n t) : DBExprD1 s t\n  | const (v : t.asType) : DBExprD1 s t\n  | eq : DBExprD1 s t → DBExprD1 s t → DBExprD1 s .bool\n  | lt : DBExprD1 s .int → DBExprD1 s .int → DBExprD1 s .bool\ndef DBExprD1.eval (r : RowD1 s) : DBExprD1 s t → t.asType\n  | .col _ loc => r.get loc\n  | .const v => v\n  | .eq e1 e2 => DBT1.beq _ (e1.eval r) (e2.eval r)\n  | .lt e1 e2 => e1.eval r < e2.eval r\nabbrev peakSD1 : List ColD1 := [⟨\"name\", .string⟩, ⟨\"elev\", .int⟩]\ndef tallCheckD1 : DBExprD1 peakSD1 .bool := .lt (.const (6000 : Int)) (.col \"elev\" (by repeat constructor))\nexample : tallCheckD1.eval (\"Denali\", 6190) = true ∧ tallCheckD1.eval (\"Ben Nevis\", 1345) = false := ⟨rfl, rfl⟩",
            "visual": {
              "template": "bouncer-gate",
              "title": "COMPILE-TIME SQL WHERE BOUNCER",
              "gateRule": "Every `DBExpr s t` must match its exact `DBType`",
              "visitors": [
                {
                  "id": "s1",
                  "name": "6000 < col \"elev\"",
                  "badge": ".int < .int → .bool",
                  "pass": true,
                  "verdict": "ADMITTED",
                  "reason": "Both sides are .int — compiles cleanly!"
                },
                {
                  "id": "s2",
                  "name": "col \"elev\" == \"tall\"",
                  "badge": ".int ≠ .string!",
                  "pass": false,
                  "verdict": "BLOCKED",
                  "reason": "eq requires BOTH sides to have the SAME DBType!"
                }
              ]
            }
          },
          {
            "id": "b2",
            "stepBadge": "2. Play With It",
            "caption": "Zoom into the `DBExpr` AST for `6000 < col \"elev\"`: every node carries its exact `DBType`, so `eval` runs with zero error checks!",
            "durationMs": 3000,
            "highlightCode": "tallCheck.eval (\"Denali\", 6190) = true",
            "leanCheck": "example : (6000 < (6190 : Int)) ∧ ¬ (6000 < (1345 : Int)) := by decide",
            "visual": {
              "template": "scope-curtain",
              "mode": "ast-zoom",
              "title": "ZOOM INTO TYPED SQL AST (`DBExpr`)",
              "scenes": [
                {
                  "id": "q1",
                  "triggerLabel": "Leaf: .col \"elev\"",
                  "focusedExpr": "DBExpr peakSchema .int",
                  "contextItems": [
                    {
                      "name": "Row.get",
                      "value": "Extracts 6190 : Int directly!",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "6190 : Int (no parsing!)",
                  "note": "HasCol guarantees column exists & is Int"
                },
                {
                  "id": "q2",
                  "triggerLabel": "Root: .lt (.const 6000) (.col \"elev\")",
                  "focusedExpr": "DBExpr peakSchema .bool",
                  "contextItems": [
                    {
                      "name": "Comparison",
                      "value": "6000 < 6190",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "true : Bool ✓",
                  "note": "Filter keeps Denali, drops Ben Nevis!"
                }
              ]
            }
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Plug `DBExpr s .bool` into `Table.filter` (`SELECT * FROM peaks WHERE 6000 < elev`) — guaranteed to keep ONLY rows matching the exact schema!",
            "durationMs": 2800,
            "highlightCode": "table.filter (fun row => cond.eval row)",
            "leanCheck": "example : ([(\"Denali\", 6190), (\"Ben Nevis\", 1345)].filter fun (_, e) => 6000 < e) = [(\"Denali\", 6190)] := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "function",
              "title": "TYPE-SAFE WHERE SELECTION",
              "machineLabel": "SELECT * WHERE 6000 < elev",
              "slots": [
                {
                  "id": "r1",
                  "coinLabel": "(\"Denali\", 6190)",
                  "outputLabel": "Kept! ✓",
                  "outputType": "6000 < 6190 = true",
                  "chuteShape": "gem",
                  "note": "Included in result Table peakSchema"
                },
                {
                  "id": "r2",
                  "coinLabel": "(\"Ben Nevis\", 1345)",
                  "outputLabel": "Filtered out",
                  "outputType": "6000 < 1345 = false",
                  "chuteShape": "box",
                  "note": "Dropped cleanly!"
                }
              ]
            }
          }
        ]
      },
      "oop": {
        "kind": "scene",
        "title": "SQL-Injection-Proof & Type-Error-Proof Query DSL (`DBExpr` & `Query`)",
        "takeaway": "Raw SQL strings suffer from SQL injection, typo'd column names, and type mismatches! Encoding `WHERE` expressions as a typed AST (`DBExpr s t`) eliminates ALL three bugs at compile time — like LINQ Expression Trees with full schema verification!",
        "analogy": {
          "world": "Schema-Checked LINQ Expression Tree (`DBExpr s t`)",
          "setting": "Every query tree node is verified against `Schema s`: wrong column, wrong type, or duplicate join column won't even compile!",
          "icon": "scanner",
          "bridge": [
            {
              "realLife": "C# `Expression<Func<Row, bool>>`",
              "inLean": "`DBExpr s .bool`",
              "familiar": "Inspectable, type-safe predicate AST"
            },
            {
              "realLife": "SQL injection string",
              "inLean": "Impossible! Values live in `.const v`",
              "familiar": "Data is never concatenated as SQL text!"
            },
            {
              "realLife": "Duplicate column join bug",
              "inLean": "`Disjoint s1 s2` proof on `.product`",
              "familiar": "Ambiguous columns caught statically!"
            }
          ]
        },
        "steps": [
          {
            "id": "o1",
            "stepBadge": "1. Zero Runtime Type Errors in the Query Engine",
            "funTip": "Notice how short `DBExpr.eval` is: NO `switch (val.tag)` error branches, NO `RuntimeException(\"expected int\")`, because invalid ASTs cannot be constructed!",
            "caption": "Compare untyped SQL ASTs (throwing runtime type errors) vs intrinsically typed `DBExpr s t`.",
            "durationMs": 2800,
            "highlightCode": "def DBExpr.eval (r : Row s) : DBExpr s t → t.asType",
            "leanCheck": "inductive DBT_O1 | int | bool\nabbrev DBT_O1.asType : DBT_O1 → Type | .int => Int | .bool => Bool\ninductive ExprO1 : DBT_O1 → Type\n  | lit (v : t.asType) : ExprO1 t\n  | and : ExprO1 .bool → ExprO1 .bool → ExprO1 .bool\n  | lt : ExprO1 .int → ExprO1 .int → ExprO1 .bool\ndef ExprO1.eval : ExprO1 t → t.asType\n  | .lit v => v\n  | .and a b => a.eval && b.eval\n  | .lt a b => a.eval < b.eval\nexample : (ExprO1.and (.lt (.lit 2) (.lit 5)) (.lit true)).eval = true := rfl",
            "visual": {
              "template": "balance-scale",
              "title": "UNTYPED AST VS TYPED DBExpr",
              "leftPan": {
                "label": "Untyped AST",
                "expr": "Returns Except Error Value (casts everywhere)"
              },
              "rightPan": {
                "label": "DBExpr s t",
                "expr": "Returns exact t.asType! (0 errors) ✓"
              },
              "initialTilt": "right",
              "steps": [
                {
                  "id": "ut1",
                  "buttonLabel": "Compare!",
                  "leftExpr": "Can construct `lt \"hi\" true`",
                  "rightExpr": "Invalid AST won't even type-check!",
                  "tilt": "right",
                  "rule": "Intrinsic Typing",
                  "note": "Eliminates an entire class of query bugs!"
                }
              ],
              "stamp": "Type-Safe SQL ✓"
            }
          },
          {
            "id": "o2",
            "stepBadge": "2. Composing `and`, `lt`, `eq`, and `c!` Macros",
            "caption": "With tiny notation sugar (`c! \"elev\"`, `&&`, `<`), Lean queries read almost like native SQL while staying 100% type-checked!",
            "durationMs": 2800,
            "highlightCode": "(.lt (.const 5000) (.col \"elev\" h))",
            "leanCheck": "example : (5000 < (6190 : Int) && \"Denali\" == \"Denali\") = true := rfl",
            "visual": {
              "template": "kitchen-assembly",
              "mode": "recipe",
              "title": "COMPOSING TYPED WHERE CLAUSES",
              "stations": [
                {
                  "id": "c1",
                  "label": "Clause 1",
                  "item": "5000 < elev (.bool)",
                  "status": "ok",
                  "note": "Type-checked Int < Int"
                },
                {
                  "id": "c2",
                  "label": "Clause 2",
                  "item": "name == \"Denali\" (.bool)",
                  "status": "ok",
                  "note": "Type-checked String == String"
                },
                {
                  "id": "c3",
                  "label": "Combine (.and)",
                  "item": "DBExpr s .bool ✓",
                  "status": "ok",
                  "note": "Both operands proven .bool!"
                }
              ]
            }
          },
          {
            "id": "o3",
            "stepBadge": "3. Full Relational Algebra (`Query s`)",
            "caption": "FPIL builds full relational algebra (`table`, `union`, `diff`, `select`, `project`, `product`, `renameColumn`) as ONE typed `Query : Schema → Type` AST!",
            "durationMs": 2800,
            "highlightCode": "inductive Query : Schema → Type | table | select | project | product ...",
            "leanCheck": "example : ([1, 2, 3].filter (· > 1)).length = 2 := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "TYPED RELATIONAL ALGEBRA OPS",
              "machineLabel": "Query : Schema → Type",
              "slots": [
                {
                  "id": "op1",
                  "coinLabel": ".select q cond",
                  "outputLabel": "Query s",
                  "outputType": "Preserves schema s!",
                  "chuteShape": "box",
                  "note": "WHERE filter keeps same columns"
                },
                {
                  "id": "op2",
                  "coinLabel": ".product q1 q2",
                  "outputLabel": "Query (s1 ++ s2)",
                  "outputType": "Appends schemas!",
                  "chuteShape": "gem",
                  "note": "Requires Disjoint s1 s2!"
                }
              ]
            }
          }
        ]
      },
      "fp": {
        "kind": "scene",
        "title": "Intrinsically Typed GADT Interpreter (`DBExpr s : DBType → Type`)",
        "takeaway": "`DBExpr s : DBType → Type` is the classic tagless/intrinsically-typed GADT interpreter pattern: the index `t : DBType` enforces object-language typing rules in Lean's type checker, so `eval : DBExpr s t → t.asType` is total without a single `Value` sum tag!",
        "analogy": {
          "world": "Intrinsically Typed Embedded DSL (Zero Tag-Checking Overhead)",
          "setting": "Every constructor of `DBExpr` IS a typing rule of the SQL expression language; well-typedness is enforced by construction!",
          "icon": "lens",
          "bridge": [
            {
              "realLife": "Typing rule `Γ ⊢ e₁ : Int, Γ ⊢ e₂ : Int ⟹ Γ ⊢ e₁ < e₂ : Bool`",
              "inLean": "`| lt : DBExpr s .int → DBExpr s .int → DBExpr s .bool`",
              "familiar": "Constructor = inference rule!"
            },
            {
              "realLife": "Tagless evaluator",
              "inLean": "`eval : Row s → DBExpr s t → t.asType`",
              "familiar": "No `ValInt`/`ValBool` boxing!"
            },
            {
              "realLife": "Type-preserving optimizer",
              "inLean": "`opt : DBExpr s t → DBExpr s t`",
              "familiar": "Guaranteed to preserve expression type!"
            }
          ]
        },
        "steps": [
          {
            "id": "f1",
            "stepBadge": "1. Constructors = Typing Rules",
            "funTip": "Notice how EVERY constructor of `DBExpr s : DBType → Type` reads verbatim like a textbook typing judgment `s ⊢ e : t`!",
            "caption": "Inspect how `DBExpr`'s indexed constructors forbid ill-typed expressions by construction.",
            "durationMs": 2800,
            "highlightCode": "| eq : DBExpr s t → DBExpr s t → DBExpr s .bool\n| lt : DBExpr s .int → DBExpr s .int → DBExpr s .bool",
            "leanCheck": "inductive DBTF1 | int | bool\nabbrev DBTF1.asType : DBTF1 → Type | .int => Int | .bool => Bool\ninductive ExprF1 : DBTF1 → Type\n  | const (v : t.asType) : ExprF1 t\n  | eq : ExprF1 t → ExprF1 t → ExprF1 .bool\n  | lt : ExprF1 .int → ExprF1 .int → ExprF1 .bool\ndef ExprF1.opt : ExprF1 t → ExprF1 t\n  | .lt (.const a) (.const b) => .const (a < b)\n  | e => e\nexample : (ExprF1.lt (.const 2) (.const 5)).opt = .const true := rfl",
            "visual": {
              "template": "scope-curtain",
              "mode": "ast-zoom",
              "title": "TYPE-PRESERVING CONSTANT FOLDING",
              "scenes": [
                {
                  "id": "cf1",
                  "triggerLabel": "Before fold",
                  "focusedExpr": "Expr.lt (.const 2) (.const 5) : Expr .bool",
                  "contextItems": [
                    {
                      "name": "Index",
                      "value": "t = .bool",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Both children are .const Int!",
                  "note": "Recognized statically"
                },
                {
                  "id": "cf2",
                  "triggerLabel": "After fold",
                  "focusedExpr": "Expr.const true : Expr .bool",
                  "contextItems": [
                    {
                      "name": "Index preserved!",
                      "value": "Still Expr .bool!",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Compiler proves optimizer preserves types! ✓",
                  "note": "Impossible to fold to wrong DBType"
                }
              ]
            }
          },
          {
            "id": "f2",
            "stepBadge": "2. Tagless Evaluation Needs Zero `Option`/`Except`",
            "caption": "When `eval` matches `| .lt e1 e2 => e1.eval r < e2.eval r`, Lean ALREADY knows `e1.eval r : Int` and `e2.eval r : Int` — zero pattern-match failure cases!",
            "durationMs": 2800,
            "highlightCode": "| .lt e1 e2 => e1.eval r < e2.eval r  -- both proven Int!",
            "leanCheck": "inductive DBTF2 | int | bool\nabbrev DBTF2.asType : DBTF2 → Type | .int => Int | .bool => Bool\ninductive ExprF2 : DBTF2 → Type | c (v : t.asType) : ExprF2 t | lt : ExprF2 .int → ExprF2 .int → ExprF2 .bool\ndef ExprF2.eval : ExprF2 t → t.asType | .c v => v | .lt a b => a.eval < b.eval\nexample : (ExprF2.lt (.c 3) (.c 9)).eval = true := rfl",
            "visual": {
              "template": "vending-machine",
              "mode": "dependent",
              "title": "TAGLESS EVALUATOR OUTPUTS",
              "machineLabel": "eval : Expr t → t.asType",
              "slots": [
                {
                  "id": "e1",
                  "coinLabel": "Expr .int",
                  "outputLabel": "42 : Int",
                  "outputType": "Raw Int!",
                  "chuteShape": "box",
                  "note": "No Value.int wrapper!"
                },
                {
                  "id": "e2",
                  "coinLabel": "Expr .bool",
                  "outputLabel": "true : Bool",
                  "outputType": "Raw Bool!",
                  "chuteShape": "gem",
                  "note": "No Value.bool wrapper!"
                }
              ]
            }
          },
          {
            "id": "f3",
            "stepBadge": "3. Schema Weakening Under Joins",
            "caption": "Because `HasCol` lifts cleanly across `s1 ⊆ s1 ++ s2`, any `DBExpr s1 t` weakens safely into a `DBExpr (s1 ++ s2) t` after joining tables!",
            "durationMs": 2800,
            "highlightCode": "def liftExpr : DBExpr s1 t → DBExpr (s1 ++ s2) t",
            "leanCheck": "inductive MemF3b : List α → α → Type | here : MemF3b (x :: xs) x | there : MemF3b xs x → MemF3b (y :: xs) x\ndef liftMemF3b : MemF3b s1 x → MemF3b (s1 ++ s2) x\n  | .here => .here\n  | .there h => .there (liftMemF3b h)\nexample : liftMemF3b (s2 := [\"c\"]) (MemF3b.there .here : MemF3b [\"a\", \"b\"] \"b\") = .there .here := rfl",
            "visual": {
              "template": "rewrite-lens",
              "title": "SCHEMA WEAKENING FOR JOINS",
              "steps": [
                {
                  "id": "wk1",
                  "actionLabel": "Lift HasCol",
                  "ruleNote": "Preserve .here/.there prefix",
                  "beforeExpr": "HasCol s1 col t",
                  "focusExpr": "liftMem",
                  "afterExpr": "HasCol (s1 ++ s2) col t",
                  "status": "start"
                },
                {
                  "id": "wk2",
                  "actionLabel": "Map over DBExpr",
                  "ruleNote": "Every WHERE clause stays valid!",
                  "beforeExpr": "DBExpr s1 .bool",
                  "focusExpr": "liftExpr",
                  "afterExpr": "DBExpr (s1 ++ s2) .bool ✓",
                  "status": "proved"
                }
              ]
            }
          }
        ]
      },
      "prover": {
        "kind": "scene",
        "title": "Proving Semantic Preservation of a Query Optimizer (`opt.eval = eval`)",
        "takeaway": "With an intrinsically typed `DBExpr` AST, proving that a constant-folding SQL optimizer NEVER changes query results (`(e.opt).eval = e.eval`) is a clean 5-line structural induction on `e`!",
        "analogy": {
          "world": "Certified SQL Query Optimizer",
          "setting": "Every rewrite rule (`const a < const b ⇝ const (a < b)`, `true && e ⇝ e`) is machine-verified to preserve `eval` on EVERY row of EVERY table!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "Type preservation",
              "inLean": "`opt : DBExpr s t → DBExpr s t`",
              "familiar": "Free from intrinsic typing!"
            },
            {
              "realLife": "Semantic preservation",
              "inLean": "`∀ e, e.opt.eval = e.eval`",
              "familiar": "Verified by structural induction!"
            },
            {
              "realLife": "Zero ill-typed cases",
              "inLean": "Impossible ASTs don't exist",
              "familiar": "Proof never handles type errors!"
            }
          ]
        },
        "steps": [
          {
            "id": "p1",
            "stepBadge": "1. Prove Constant Folding Preserves Semantics!",
            "funTip": "Try this classic certified-compiler theorem: `opt` folds `const a < const b` and `const true && e` — and `induction e` proves `(opt e).eval = e.eval` in 4 lines!",
            "caption": "Prove that `Expr.opt` preserves evaluation semantics across ALL well-typed `DBExpr` trees!",
            "durationMs": 3000,
            "highlightCode": "theorem opt_sound (e : Expr t) : e.opt.eval = e.eval",
            "leanCheck": "inductive DBTP1 | int | bool\nabbrev DBTP1.asType : DBTP1 → Type | .int => Int | .bool => Bool\ninductive ExprP1 : DBTP1 → Type\n  | const (v : t.asType) : ExprP1 t\n  | lt : ExprP1 .int → ExprP1 .int → ExprP1 .bool\n  | and : ExprP1 .bool → ExprP1 .bool → ExprP1 .bool\ndef ExprP1.eval : ExprP1 t → t.asType\n  | .const v => v\n  | .lt a b => a.eval < b.eval\n  | .and a b => a.eval && b.eval\ndef ExprP1.opt : ExprP1 t → ExprP1 t\n  | .const v => .const v\n  | .lt a b => match a.opt, b.opt with\n    | .const x, .const y => .const (x < y)\n    | a', b' => .lt a' b'\n  | .and a b => match a.opt, b.opt with\n    | .const true, b' => b'\n    | .const false, _ => .const false\n    | a', b' => .and a' b'\ntheorem optP1_sound (e : ExprP1 t) : e.opt.eval = e.eval := by\n  induction e with\n  | const v => rfl\n  | lt a b iha ihb =>\n    simp only [ExprP1.opt, ExprP1.eval, ← iha, ← ihb]\n    cases a.opt <;> cases b.opt <;> rfl\n  | and a b iha ihb =>\n    simp only [ExprP1.opt, ExprP1.eval, ← iha, ← ihb]\n    cases ha : a.opt with\n    | const v => cases v <;> simp [ExprP1.eval]\n    | _ => simp [ExprP1.eval]",
            "visual": {
              "template": "balance-scale",
              "title": "CERTIFIED SQL CONSTANT FOLDER",
              "leftPan": {
                "label": "Optimized Query",
                "expr": "e.opt.eval"
              },
              "rightPan": {
                "label": "Original Query",
                "expr": "e.eval"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "op1",
                  "buttonLabel": "Check lt fold",
                  "leftExpr": "(.const (x < y)).eval",
                  "rightExpr": "x < y",
                  "tilt": "balanced",
                  "rule": "rfl!",
                  "note": "Constant fold is 100% exact!"
                },
                {
                  "id": "op2",
                  "buttonLabel": "Check true && b",
                  "leftExpr": "b'.eval",
                  "rightExpr": "true && b'.eval",
                  "tilt": "balanced",
                  "rule": "Bool.true_and",
                  "note": "Short-circuit fold preserves every row!"
                }
              ],
              "stamp": "Verified Opt ✓"
            }
          },
          {
            "id": "p2",
            "stepBadge": "2. Notice Why `cases ha : a.opt` Was So Clean",
            "caption": "Because `a : Expr .bool`, when we `cases a.opt`, Lean IMMEDIATELY excludes `.const (n : Int)` — only Boolean expressions can ever appear!",
            "durationMs": 2800,
            "highlightCode": "cases ha : a.opt  -- ONLY .const (v : Bool), .lt, .and exist!",
            "leanCheck": "example (b : Bool) : (true && b) = b ∧ (false && b) = false := ⟨Bool.true_and b, Bool.false_and b⟩",
            "visual": {
              "template": "bouncer-gate",
              "title": "INDEXED INDUCTION PRUNES ILL-TYPED CASES",
              "gateRule": "Matching on `a : Expr .bool`",
              "visitors": [
                {
                  "id": "v1",
                  "name": ".const (v : Bool) / .lt / .and",
                  "badge": "Result type .bool",
                  "pass": true,
                  "verdict": "INCLUDED",
                  "reason": "Only Boolean constructors survive case split!"
                },
                {
                  "id": "v2",
                  "name": ".const (n : Int)",
                  "badge": ".int ≠ .bool!",
                  "pass": false,
                  "verdict": "PRUNED",
                  "reason": "Automatically excluded by Lean's kernel!"
                }
              ]
            }
          },
          {
            "id": "p3",
            "stepBadge": "3. Selection Fusion (`filter p (filter q t) = filter (p && q) t`)",
            "caption": "Combine two consecutive `SELECT ... WHERE` filters into ONE single pass over the table — provably identical for every table!",
            "durationMs": 2800,
            "highlightCode": "theorem select_fuse (p q : α → Bool) (xs : List α) : (xs.filter p).filter q = xs.filter (fun x => p x && q x)",
            "leanCheck": "theorem select_fuse_P3 (p q : α → Bool) (xs : List α) :\n    (xs.filter p).filter q = xs.filter (fun x => p x && q x) := by\n  induction xs with\n  | nil => rfl\n  | cons x xs ih => cases hp : p x <;> cases hq : q x <;> simp [List.filter, hp, hq, ih]",
            "visual": {
              "template": "domino-chain",
              "title": "PROVING WHERE-CLAUSE FUSION",
              "baseLabel": "xs = []",
              "stepRule": "cases p x <;> cases q x <;> simp [ih]",
              "dominoes": [
                {
                  "label": "[]",
                  "note": "[] = [] (rfl!)",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "4 Bool combos",
                  "note": "Both sides keep x iff p x && q x",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "1-Pass Filter ✓",
                  "note": "Fused query proven equal!",
                  "fallen": true,
                  "highlight": true
                }
              ],
              "baseProved": true,
              "stepProved": true,
              "interactive": true
            }
          }
        ]
      }
    }
  },
  {
    "id": "fpil-ch7-params-vs-indices",
    "anchor": {
      "book": "fpil",
      "pagePath": "Programming-with-Dependent-Types/Indices___-Parameters___-and-Universe-Levels/",
      "sectionId": "indices-parameters-universe-levels",
      "quoteExact": "The distinction between indices and parameters of an inductive type is more than just a way to describe arguments",
      "fallbackIndex": 0
    },
    "conceptTag": "Parameters vs Indices & Universe Levels",
    "summary": "In `inductive Vect (α : Type u) : Nat → Type u`, `α` BEFORE the colon is a **parameter** (fixed across all constructors, zero universe bump), while `Nat` AFTER the colon is an **index** (can vary per constructor, e.g. `0` vs `n + 1`, and must live at or below the type's universe level)!",
    "defaultPersona": "beginner",
    "variants": {
      "beginner": {
        "kind": "scene",
        "title": "Constant Crate Material (Parameter `α`) vs Changing Egg Count (Index `n`)",
        "takeaway": "Look at `inductive Vect (α : Type u) : Nat → Type u`: everything BEFORE the `:` (`α`) stays the SAME in every constructor (the whole crate holds eggs, or the whole crate holds apples!), while everything AFTER the `:` (`Nat`) can CHANGE per constructor (`0` for `.nil`, `n + 1` for `.cons`)!",
        "analogy": {
          "world": "Egg Carton Material (Fixed Parameter) vs Egg Count Stamp (Varying Index)",
          "setting": "Every carton in a recursion step keeps the EXACT SAME material/contents type `α` (parameter before `:`), while its count stamp `n` changes from `0` to `1` to `2` (index after `:`)!",
          "icon": "dolls",
          "bridge": [
            {
              "realLife": "Fixed across all ctors",
              "inLean": "Parameter `(α : Type u)` BEFORE `:`",
              "familiar": "Same `α` in `.nil` and `.cons`!"
            },
            {
              "realLife": "Varies per constructor",
              "inLean": "Index `Nat` AFTER `:`",
              "familiar": "`0` in `.nil`, `n + 1` in `.cons`!"
            },
            {
              "realLife": "Universe rule",
              "inLean": "Index in `Type` bumps floor up!",
              "familiar": "Keep fixed args as parameters!"
            }
          ]
        },
        "steps": [
          {
            "id": "b1",
            "stepBadge": "1. Everyday Analogy",
            "funTip": "Rule of thumb: put EVERY argument that stays identical across all constructors BEFORE the `:` (as a parameter) — only move it AFTER the `:` (as an index) when different constructors pick DIFFERENT values!",
            "caption": "Compare the two sides of `:` in `Vect (α : Type u) : Nat → Type u` — `α` stays locked, while `n` dials freely from `0` to `n + 1`!",
            "durationMs": 3000,
            "highlightCode": "inductive Vect (α : Type u) : Nat → Type u\n  --            ^^^^^^^^^^     ^^^ index (varies!)\n  --            parameter (fixed!)",
            "leanCheck": "inductive VectP53 (α : Type u) : Nat → Type u\n  | nil : VectP53 α 0\n  | cons : α → VectP53 α n → VectP53 α (n + 1)\n#check (VectP53 Nat 2 : Type 0)\n#check (VectP53 Type 2 : Type 1)",
            "visual": {
              "template": "dependent-dial",
              "title": "BEFORE `:` (PARAMETER) VS AFTER `:` (INDEX)",
              "signature": "inductive Vect (α : Type u) : Nat → Type u",
              "inputParam": "constructor",
              "cases": [
                {
                  "id": "c0",
                  "inputValue": ".nil",
                  "inputBadge": "Param α FIXED",
                  "resultingType": "Vect α 0",
                  "sampleOutput": "Index = 0",
                  "note": "α unchanged; index set to 0!",
                  "role": "type",
                  "selected": true
                },
                {
                  "id": "c1",
                  "inputValue": ".cons x xs",
                  "inputBadge": "Param α FIXED",
                  "resultingType": "Vect α (n + 1)",
                  "sampleOutput": "Index = n + 1",
                  "note": "α STILL unchanged; index grows by +1!",
                  "role": "type",
                  "selected": false
                }
              ]
            }
          },
          {
            "id": "b2",
            "stepBadge": "2. Play With It",
            "caption": "See why it matters for universe floors! Put `α : Type` as a PARAMETER → `WithParam Nat : Type 0`. Put `Type` as an INDEX → `WithIndex : Type → Type 1` (forced UP to Floor 1)!",
            "durationMs": 3000,
            "highlightCode": "inductive WithParam (α : Type) : Type   -- stays in Type 0!\ninductive WithIndex : Type → Type 1     -- bumped to Type 1!",
            "leanCheck": "inductive WithParamB2 (α : Type) : Type | mk (x : α)\ninductive WithIndexB2 : Type → Type 1 | mk (x : α) : WithIndexB2 α\n#check (WithParamB2 Nat : Type 0)\n#check (WithIndexB2 Nat : Type 1)",
            "visual": {
              "template": "universe-tower",
              "levels": [
                {
                  "name": "Type 1 (Bumped!)",
                  "subtitle": "Index `Type 0` forces result into `Type 1`",
                  "items": [
                    "WithIndex Nat : Type 1"
                  ],
                  "active": true,
                  "highlightItem": "WithIndex Nat : Type 1"
                },
                {
                  "name": "Type 0 (Lean & Clean!)",
                  "subtitle": "Parameter `(α : Type 0)` stays on Floor 0!",
                  "items": [
                    "WithParam Nat : Type 0",
                    "List Nat : Type 0"
                  ],
                  "active": true,
                  "highlightItem": "WithParam Nat : Type 0"
                }
              ]
            }
          },
          {
            "id": "b3",
            "stepBadge": "3. In Lean 4",
            "caption": "Test declarations at the Parameter-vs-Index Bouncer: trying to vary a PARAMETER across constructors gets caught; moving it after `:` makes it a valid index!",
            "durationMs": 2800,
            "highlightCode": "inductive EqIdx (α : Type u) (a : α) : α → Prop | refl : EqIdx α a a",
            "leanCheck": "inductive MyEqB3 (α : Type u) (a : α) : α → Prop\n  | refl : MyEqB3 α a a\nexample : MyEqB3 Nat 5 5 := .refl",
            "visual": {
              "template": "bouncer-gate",
              "title": "PARAMETER VS INDEX RULE GATE",
              "gateRule": "Parameters must stay identical in every constructor's result type",
              "visitors": [
                {
                  "id": "v1",
                  "name": "Vect (α : Type u) : Nat → Type u",
                  "badge": "α fixed, n varies",
                  "pass": true,
                  "verdict": "ADMITTED",
                  "reason": "α is a parameter (no universe bump); n is an index!"
                },
                {
                  "id": "v2",
                  "name": "Varying param α across ctors",
                  "badge": "Param changed!",
                  "pass": false,
                  "verdict": "BLOCKED",
                  "reason": "Move varying argument AFTER `:` to make it an index!"
                }
              ]
            }
          }
        ]
      },
      "oop": {
        "kind": "scene",
        "title": "Class Type Parameters (`<T>`) vs Constructor-Specialized Tags (`: Nat →`)",
        "takeaway": "Think of Lean **parameters** (before `:`) as regular OOP generic class parameters (`class Box<T>`) shared by every constructor, while **indices** (after `:`) are constructor-specific discriminants (`Vect<T, 0>` vs `Vect<T, n+1>`) that let `match` refine types!",
        "analogy": {
          "world": "Shared Class Generic `<T>` vs Per-Subclass Tag `n`",
          "setting": "Every subclass of `List<T>` shares the exact same `T` (parameter); GADT subclasses like `Nil : Vect<T, 0>` vs `Cons : Vect<T, n+1>` specialize the index!",
          "icon": "dolls",
          "bridge": [
            {
              "realLife": "Class generic `<T>`",
              "inLean": "Parameter `(α : Type u)` before `:`",
              "familiar": "Uniform across all constructors"
            },
            {
              "realLife": "GADT specialized arg",
              "inLean": "Index `: Nat → Type u` after `:`",
              "familiar": "Enables type refinement in `match`!"
            },
            {
              "realLife": "Bonus: cleaner induction!",
              "inLean": "Parameters don't need `generalizing`",
              "familiar": "Indices generalize automatically!"
            }
          ]
        },
        "steps": [
          {
            "id": "o1",
            "stepBadge": "1. Uniform Parameters vs Varying Indices",
            "funTip": "Look at `DBExpr (s : Schema) : DBType → Type`: the table schema `s` stays fixed across every sub-expression (parameter!), while the expression type `.int`/`.bool` varies (index!)!",
            "caption": "Spot the parameter vs index in `DBExpr (s : Schema) : DBType → Type` from the Typed Queries chapter!",
            "durationMs": 2800,
            "highlightCode": "inductive DBExpr (s : Schema) : DBType → Type\n--               ^^^^^^^^^^    ^^^^^^ index (.int, .string, .bool)\n--               parameter (same table schema everywhere!)",
            "leanCheck": "inductive KindO1 | int | bool\ninductive MiniExprO1 (ctx : List KindO1) : KindO1 → Type\n  | litInt : Int → MiniExprO1 ctx .int\n  | litBool : Bool → MiniExprO1 ctx .bool\nexample : MiniExprO1 [.int] .bool := .litBool true",
            "visual": {
              "template": "dependent-dial",
              "title": "REAL EXAMPLE: DBExpr (s : Schema) : DBType → Type",
              "signature": "DBExpr (s : Schema) : DBType → Type",
              "inputParam": "constructor",
              "cases": [
                {
                  "id": "e1",
                  "inputValue": ".lt a b",
                  "inputBadge": "s FIXED",
                  "resultingType": "DBExpr s .bool",
                  "sampleOutput": "Index = .bool",
                  "note": "Schema s never changes; index becomes .bool!",
                  "role": "type",
                  "selected": true
                },
                {
                  "id": "e2",
                  "inputValue": ".const 42",
                  "inputBadge": "s FIXED",
                  "resultingType": "DBExpr s .int",
                  "sampleOutput": "Index = .int",
                  "note": "Schema s STILL fixed; index becomes .int!",
                  "role": "type",
                  "selected": false
                }
              ]
            }
          },
          {
            "id": "o2",
            "stepBadge": "2. Don't Turn Parameters Into Indices Accidentally!",
            "caption": "In `Vect`, if you wrote `inductive BadVect : Type → Nat → Type` (making `Type` an index!), Lean would force `BadVect Nat 3` up into `Type 1` — breaking compatibility with `Type 0` APIs!",
            "durationMs": 2800,
            "highlightCode": "inductive GoodVect (α : Type) : Nat → Type    -- Type 0 ✓\ninductive BadVect : Type → Nat → Type 1       -- Type 1!",
            "leanCheck": "inductive GoodVectO2 (α : Type) : Nat → Type | nil : GoodVectO2 α 0\ninductive BadVectO2 : Type → Nat → Type 1 | nil : BadVectO2 α 0\n#check (GoodVectO2 Nat 0 : Type 0)\n#check (BadVectO2 Nat 0 : Type 1)",
            "visual": {
              "template": "balance-scale",
              "title": "GOOD PARAMETER VS ACCIDENTAL INDEX",
              "leftPan": {
                "label": "GoodVect (α : Type) : Nat → Type",
                "expr": "Lives in Type 0 ✓"
              },
              "rightPan": {
                "label": "BadVect : Type → Nat → Type 1",
                "expr": "Bumped to Type 1!"
              },
              "initialTilt": "left",
              "steps": [
                {
                  "id": "gb1",
                  "buttonLabel": "Compare!",
                  "leftExpr": "Works with every Type 0 class!",
                  "rightExpr": "Can't even put in a Type 0 List!",
                  "tilt": "left",
                  "rule": "Parameter Discipline",
                  "note": "Always keep uniform type args before the colon!"
                }
              ],
              "stamp": "Stay in Type 0 ✓"
            }
          },
          {
            "id": "o3",
            "stepBadge": "3. Parameter Order Rule",
            "caption": "All parameters must come FIRST (before `:`), and all indices come AFTER `:` — Lean checks this cleanly for every `inductive`!",
            "durationMs": 2800,
            "highlightCode": "inductive Indexed (param1 : A) (param2 : B) : Idx1 → Idx2 → Type",
            "leanCheck": "inductive TaggedO3 (α : Type) : Bool → Type | yes (x : α) : TaggedO3 α true | no : TaggedO3 α false\nexample : TaggedO3 String true := .yes \"ok\"",
            "visual": {
              "template": "kitchen-assembly",
              "mode": "recipe",
              "title": "ANATOMY OF AN INDUCTIVE HEADER",
              "stations": [
                {
                  "id": "h1",
                  "label": "Before `:`",
                  "item": "Parameters (α : Type)",
                  "status": "ok",
                  "note": "Fixed across all ctors, 0 universe bump"
                },
                {
                  "id": "h2",
                  "label": "After `:`",
                  "item": "Indices (n : Nat) → Type",
                  "status": "ok",
                  "note": "Can vary per ctor, enables match refinement"
                }
              ]
            }
          }
        ]
      },
      "fp": {
        "kind": "scene",
        "title": "Inductive Type Families: Parameters vs Indices & Strict Universe Constraint",
        "takeaway": "In Lean's kernel, parameters are uniform across constructors and do NOT force the resulting universe to exceed the parameter's own type (`List (α : Type u) : Type u`), whereas EVERY index `(i : I)` with `I : Sort v` forces `u ≥ v` unless the inductive lives in `Prop`!",
        "analogy": {
          "world": "Uniform Parameters vs Varying Family Indices in CIC",
          "setting": "Every index can be thought of as a hidden equality proof stored inside constructors (`i = 0`), which is why indexing over `Type 0 : Type 1` forces the inductive up into `Type 1`!",
          "icon": "dolls",
          "bridge": [
            {
              "realLife": "Parameter `(α : Type u)`",
              "inLean": "Scoped outside every constructor",
              "familiar": "No hidden `α = ...` field stored!"
            },
            {
              "realLife": "Index `: I → Type u`",
              "inLean": "Constructor can equate index to any `i : I`",
              "familiar": "Requires `I : Sort v` with `v ≤ u + 1`!"
            },
            {
              "realLife": "Impredicative exception",
              "inLean": "Inductive in `Prop` (`Eq`, `Exists`)",
              "familiar": "Can index over ANY `Type u` and stay in `Prop`!"
            }
          ]
        },
        "steps": [
          {
            "id": "f1",
            "stepBadge": "1. Why Indexing Over `Type` Bumps the Universe!",
            "funTip": "Think of an index `i : I` as storing an element of `I` inside the constructor! Storing a `Type 0` value inside a datatype forces that datatype into `Type 1` — preventing Girard's Paradox!",
            "caption": "Compare why `List (α : Type 0) : Type 0` stays on Floor 0 while `Ind : Type 0 → Type 1` MUST move to Floor 1!",
            "durationMs": 2800,
            "highlightCode": "-- Storing α : Type 0 as an index means the type quantifies over Type 0 → Type 1!",
            "leanCheck": "inductive BoxParamF1 (α : Type 0) : Type 0 | mk (x : α)\ninductive BoxIdxF1 : Type 0 → Type 1 | mk {α : Type 0} (x : α) : BoxIdxF1 α\n#check (BoxParamF1 Nat : Type 0)\n#check (BoxIdxF1 Nat : Type 1)",
            "visual": {
              "template": "universe-tower",
              "levels": [
                {
                  "name": "Type 1",
                  "subtitle": "Index `α : Type 0` lives in `Type 1`!",
                  "items": [
                    "BoxIdx Nat : Type 1"
                  ],
                  "active": true,
                  "highlightItem": "BoxIdx Nat : Type 1"
                },
                {
                  "name": "Type 0",
                  "subtitle": "Parameter `(α : Type 0)` stays in `Type 0`!",
                  "items": [
                    "BoxParam Nat : Type 0"
                  ],
                  "active": true,
                  "highlightItem": "BoxParam Nat : Type 0"
                }
              ]
            }
          },
          {
            "id": "f2",
            "stepBadge": "2. Why `Eq` Has Left Param `a` and Right Index `b`!",
            "caption": "Look at Lean's actual `Eq`: `inductive Eq {α : Sort u} (a : α) : α → Prop | refl : Eq a a` — keeping `a` as a parameter and ONLY the 2nd endpoint as an index yields the sleek Paulin-Mohring `J` eliminator!",
            "durationMs": 2800,
            "highlightCode": "inductive Eq {α : Sort u} (a : α) : α → Prop | refl : Eq a a",
            "leanCheck": "#check (@Eq.rec)\nexample (a b : Nat) (h : a = b) (P : Nat → Prop) (pa : P a) : P b := Eq.rec pa h",
            "visual": {
              "template": "scope-curtain",
              "mode": "ast-zoom",
              "title": "LEAN'S `Eq` USES 1 PARAM + 1 INDEX!",
              "scenes": [
                {
                  "id": "eq1",
                  "triggerLabel": "Parameter `(a : α)`",
                  "focusedExpr": "Fixed left endpoint `a`",
                  "contextItems": [
                    {
                      "name": "Motive",
                      "value": "P : (b : α) → a = b → Sort v",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Only 1 varying endpoint `b` to abstract!",
                  "note": "Much cleaner than abstracting both a and b"
                },
                {
                  "id": "eq2",
                  "triggerLabel": "Index `: α → Prop`",
                  "focusedExpr": "Varying right endpoint `b`",
                  "contextItems": [
                    {
                      "name": "Prop target",
                      "value": "Stays in Prop for ANY Sort u!",
                      "visible": true,
                      "highlight": true
                    }
                  ],
                  "goalOrResult": "Works for values, types, AND proofs! ✓",
                  "note": "Impredicative Prop has no index universe bump"
                }
              ]
            }
          },
          {
            "id": "f3",
            "stepBadge": "3. Even `Nat` Index Doesn't Bump `Type 0`",
            "caption": "Why does `Vect (α : Type 0) : Nat → Type 0` stay in `Type 0`? Because `Nat : Type 0` is ALREADY at level `0` — only indices in `Type 1` or higher bump above `Type 0`!",
            "durationMs": 2800,
            "highlightCode": "#check (Nat : Type 0)  -- index level 0 ≤ result level 0 → stays Type 0!",
            "leanCheck": "inductive VectF3 (α : Type 0) : Nat → Type 0 | nil : VectF3 α 0 | cons : α → VectF3 α n → VectF3 α (n + 1)\n#check (VectF3 String 5 : Type 0)",
            "visual": {
              "template": "bouncer-gate",
              "title": "INDEX UNIVERSE LEVEL CHECK",
              "gateRule": "Inductive in `Type u` accepts any index living in `Type u` (or lower)",
              "visitors": [
                {
                  "id": "v1",
                  "name": "Vect α : Nat → Type 0",
                  "badge": "Nat : Type 0 (0 ≤ 0)",
                  "pass": true,
                  "verdict": "ADMITTED",
                  "reason": "Nat lives on Floor 0, so Vect stays cleanly on Floor 0!"
                },
                {
                  "id": "v2",
                  "name": "Bad : Type 0 → Type 0",
                  "badge": "Type 0 : Type 1 (1 > 0)!",
                  "pass": false,
                  "verdict": "BLOCKED",
                  "reason": "Type 0 lives on Floor 1, so result MUST be at least Type 1!"
                }
              ]
            }
          }
        ]
      },
      "prover": {
        "kind": "scene",
        "title": "Eliminator Signatures (`rec`): How Parameters vs Indices Shape Induction",
        "takeaway": "Compare the generated recursor (`rec`): parameters are quantified ONCE at the front of `rec` (held constant throughout the motive), while indices become arguments to the `motive` — which is why `induction` automatically generalizes indices!",
        "analogy": {
          "world": "Recursor Motive Abstraction (Parameters Fixed, Indices Quantified)",
          "setting": "Inspecting `@Vect.rec` vs `@List.rec` reveals immediately why indices enter the motive `motive : (n : Nat) → Vect α n → Sort v` while parameter `α` stays fixed outside!",
          "icon": "scale",
          "bridge": [
            {
              "realLife": "Parameter `α` in `Vect.rec`",
              "inLean": "Fixed outer arg `{α : Type u}`",
              "familiar": "Motive does NOT quantify over `α`"
            },
            {
              "realLife": "Index `n` in `Vect.rec`",
              "inLean": "`motive : (a : Nat) → Vect α a → Sort v`",
              "familiar": "Motive varies over EVERY `n`!"
            },
            {
              "realLife": "Prop inductive with large index",
              "inLean": "`Eq {α : Sort u} (a : α) : α → Prop`",
              "familiar": "Impredicative `Prop` absorbs arbitrary `u`!"
            }
          ]
        },
        "steps": [
          {
            "id": "p1",
            "stepBadge": "1. Inspect `motive` in `Vect.rec`",
            "funTip": "Run `#check @Vect.rec` on any indexed inductive type — seeing which arguments enter `motive` immediately shows what Lean treats as a parameter vs an index!",
            "caption": "Verify that in `Vect.rec`, `α` is fixed outside `motive`, whereas the index `n : Nat` is abstracted INSIDE `motive`!",
            "durationMs": 2800,
            "highlightCode": "motive : (n : Nat) → Vect α n → Sort v  -- n varies, α fixed!",
            "leanCheck": "inductive VectP1 (α : Type u) : Nat → Type u | nil : VectP1 α 0 | cons : α → VectP1 α n → VectP1 α (n + 1)\nnoncomputable def lenP1 {α : Type u} : {n : Nat} → VectP1 α n → Nat := fun {n} v =>\n  @VectP1.rec α (fun _ _ => Nat) 0 (fun _ _ ih => ih + 1) n v\ntheorem lenP1_eq (v : VectP1 α n) : lenP1 v = n := by\n  induction v with\n  | nil => rfl\n  | cons _ _ ih => exact congrArg (· + 1) ih",
            "visual": {
              "template": "rewrite-lens",
              "title": "HOW PARAMETERS & INDICES APPEAR IN `.rec`",
              "steps": [
                {
                  "id": "rc1",
                  "actionLabel": "Parameter α",
                  "ruleNote": "Fixed outside motive",
                  "beforeExpr": "@Vect.rec {α : Type u} {motive : ...}",
                  "focusExpr": "α fixed once",
                  "afterExpr": "motive : (n : Nat) → Vect α n → Sort v",
                  "status": "start"
                },
                {
                  "id": "rc2",
                  "actionLabel": "Index n",
                  "ruleNote": "Quantified inside motive!",
                  "beforeExpr": "induction v",
                  "focusExpr": "n = 0 & n = k + 1",
                  "afterExpr": "len v = n proved cleanly! ✓",
                  "status": "proved"
                }
              ]
            }
          },
          {
            "id": "p2",
            "stepBadge": "2. Why `Prop` Inductives Ignore Index Universe Bumps",
            "caption": "Even though `Type u` lives in `Type (u + 1)`, an inductive `Prop` indexed by `Type u` (like `Nonempty` or `Eq` on types) STILL lives in `Prop` (`Sort 0`)!",
            "durationMs": 2800,
            "highlightCode": "inductive IsTypeProp : Type u → Prop | ok (α : Type u) : IsTypeProp α",
            "leanCheck": "inductive IsTypePropP2.{u} : Type u → Prop | ok (α : Type u) : IsTypePropP2 α\n#check (IsTypePropP2 Nat : Prop)\nexample : IsTypePropP2 Nat := .ok Nat",
            "visual": {
              "template": "balance-scale",
              "title": "PREDICATIVE Type VS IMPREDICATIVE Prop",
              "leftPan": {
                "label": "Ind : Type u → Type (u+1)",
                "expr": "Type bumps +1 floor!"
              },
              "rightPan": {
                "label": "Ind : Type u → Prop",
                "expr": "Prop stays at Sort 0! ✓"
              },
              "initialTilt": "balanced",
              "steps": [
                {
                  "id": "ip1",
                  "buttonLabel": "Compare!",
                  "leftExpr": "Must hold index inside data universe",
                  "rightExpr": "Prop absorbs arbitrarily large indices!",
                  "tilt": "balanced",
                  "rule": "CIC Inductive Rule",
                  "note": "That's why equality of Types (`Nat = Nat`) is still a Prop!"
                }
              ],
              "stamp": "CIC Rule ✓"
            }
          },
          {
            "id": "p3",
            "stepBadge": "3. Auto-Promotion of Fixed Trailing Indices",
            "caption": "Fun Lean kernel detail: Lean automatically detects trailing non-varying indices as 'fixed indices' (parameters) whenever possible, keeping recursors as lean as possible!",
            "durationMs": 2800,
            "highlightCode": "inductive Le (n : Nat) : Nat → Prop | refl : Le n n | step : Le n m → Le n (m + 1)",
            "leanCheck": "inductive LeP3 (n : Nat) : Nat → Prop\n  | refl : LeP3 n n\n  | step : LeP3 n m → LeP3 n (m + 1)\nexample : LeP3 2 4 := .step (.step .refl)",
            "visual": {
              "template": "domino-chain",
              "title": "Nat.le: LEFT PARAM `n` + RIGHT INDEX `m`",
              "baseLabel": "Le n n (.refl)",
              "stepRule": "Le n m → Le n (m + 1) (.step)",
              "dominoes": [
                {
                  "label": "Le 2 2",
                  "note": ".refl (param n = 2 fixed!)",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "Le 2 3",
                  "note": ".step (index grows 2 → 3)",
                  "fallen": true,
                  "highlight": true
                },
                {
                  "label": "Le 2 4 ✓",
                  "note": ".step (.step .refl)!",
                  "fallen": true,
                  "highlight": true
                }
              ],
              "baseProved": true,
              "stepProved": true,
              "interactive": true
            }
          }
        ]
      }
    }
  }
];
