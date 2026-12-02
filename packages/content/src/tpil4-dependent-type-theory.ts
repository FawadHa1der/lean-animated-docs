import type { ParagraphExplanation } from "@lad/core";

export const TPIL4_DTT_EXPLANATIONS: readonly ParagraphExplanation[] = [
  /* ---------------------------------------------------------------------- */
  /* 1. Every expression has an associated type                              */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-dtt-every-expr-has-type",
    conceptTag: "Expressions & Types",
    summary: "Every expression in Lean carries an exact, checkable type tag.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Dependent-Type-Theory/",
      sectionId: "simple-type-theory",
      quoteExact:
        '"Type theory" gets its name from the fact that every expression has an associated type.',
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Type Shape-Sorter Box!",
        takeaway:
          "Every value in Lean has an exact shape (its type) — right shapes snap right in, wrong shapes bonk before your code ever runs!",
        steps: [
          {
            id: "b1",
            caption:
              "Try clicking the pegs below! Only pegs shaped like `Nat` (0, 1, 2, …) drop cleanly into the `Nat` hole — strings and booleans bonk right off!",
            durationMs: 3000,
            highlightCode: "42 : Nat   |   true : Bool   |   \"hi\" : String",
            leanCheck: "#check (42 : Nat)\n#check (true : Bool)\n#check (\"hi\" : String)",
            funTip: "Tap any peg chip below to test Lean's type checker yourself!",
            visual: {
              template: "shape-sorter",
              slotTitle: "Nat Slot",
              slotShape: "circle",
              slotType: "Nat",
              slotHint: "Whole numbers 0, 1, 2, …",
              role: "type",
              pegs: [
                {
                  id: "p42",
                  label: "42",
                  typeName: "Nat",
                  fits: true,
                  reaction: "Click! 42 is a whole number — snaps right into Nat!",
                  selected: true
                },
                {
                  id: "pbool",
                  label: "true",
                  typeName: "Bool",
                  fits: false,
                  reaction: "Bonk! true is a Bool, not a Nat — Lean catches this immediately!"
                },
                {
                  id: "pstr",
                  label: "\"hello\"",
                  typeName: "String",
                  fits: false,
                  reaction: "Bonk! Text is a String, not a number!"
                },
                {
                  id: "phuge",
                  label: "10 ^ 50",
                  typeName: "Nat",
                  fits: true,
                  reaction: "Click! Lean's Nat never overflows — even 10^50 fits!"
                }
              ],
              promptHint: "Tap any peg to test if it fits the Nat slot:"
            }
          },
          {
            id: "b2",
            caption:
              "Even an unfinished expression like `x + 0` already has the `Nat` shape before we even pick a number for `x`!",
            durationMs: 2800,
            highlightCode: "x + 0 : Nat",
            leanCheck: "example (x : Nat) : Nat := x + 0",
            funTip: "Read `:` out loud as “has the shape / belongs to”.",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "expr",
                  label: "x + 0",
                  typeBadge: "Nat",
                  role: "type",
                  highlight: true,
                  nested: [
                    { label: "x", typeBadge: "Nat", role: "value" },
                    { label: "0", typeBadge: "Nat", role: "value" }
                  ]
                }
              ],
              callout: "Whole expressions inherit a guaranteed type before running!"
            }
          },
          {
            id: "b3",
            caption:
              "Functions wear exact shape-tags too! A machine that turns a `Nat` into a `Nat` has the shape `Nat → Nat`.",
            durationMs: 2800,
            highlightCode: "def double : Nat → Nat := fun n => n * 2",
            leanCheck: "def double : Nat → Nat := fun n => n * 2\n#check double",
            visual: {
              template: "shape-sorter",
              slotTitle: "Function Slot",
              slotShape: "hex",
              slotType: "Nat → Nat",
              slotHint: "Machines: Nat in, Nat out",
              role: "type",
              pegs: [
                {
                  id: "dbl",
                  label: "fun n => n * 2",
                  typeName: "Nat → Nat",
                  fits: true,
                  reaction: "Click! Takes a Nat, returns a Nat — perfect match!",
                  selected: true
                },
                {
                  id: "isZero",
                  label: "fun n => n == 0",
                  typeName: "Nat → Bool",
                  fits: false,
                  reaction: "Bonk! Outputs a Bool, not a Nat!"
                },
                {
                  id: "plain5",
                  label: "5",
                  typeName: "Nat",
                  fits: false,
                  reaction: "Bonk! 5 is a plain number, not a function machine!"
                }
              ],
              promptHint: "Try dropping values into the Nat → Nat function slot:"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "No `any`, No `null`, No Overflow",
        takeaway:
          "Think of Lean's `:` like TypeScript/Java type annotations, except enforced universally with arbitrary-precision `Nat` (like `BigInteger` ≥ 0).",
        steps: [
          {
            id: "o1",
            caption:
              "Every single expression is statically typed at compile time — closer to `BigInteger` + strict TypeScript with zero `any` escape hatch.",
            durationMs: 2800,
            highlightCode: "val m: BigInteger   ↔   def m : Nat := 1",
            leanCheck: "def m : Nat := 1\n#check m",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4",
              fromCode: "const x: bigint = 42n;\nconst f: (n: bigint) => bigint = n => n + 1n;",
              toCode: "def x : Nat := 42\ndef f : Nat → Nat := fun n => n + 1",
              mappings: [
                { fromTerm: "bigint (≥ 0)", toTerm: "Nat", note: "Arbitrary-precision unsigned int", active: true },
                { fromTerm: "(n: A) => B", toTerm: "A → B", note: "First-class function type" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Functions aren't second-class methods trapped on a class — `f : Nat → Nat` is just another typed value.",
            durationMs: 2800,
            highlightCode: "f : Nat → Nat",
            leanCheck: "def f : Nat → Nat := fun n => n + 1\n#check f",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4",
              fromCode: "Function<BigInteger, BigInteger> f",
              toCode: "f : Nat → Nat",
              mappings: [
                { fromTerm: "bigint (≥ 0)", toTerm: "Nat", note: "Arbitrary-precision unsigned int" },
                { fromTerm: "Function<A, B>", toTerm: "A → B", note: "Built-in arrow type", active: true }
              ],
              insightBanner: "Everything — values, functions, and soon proofs — satisfies `expr : Type`."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Single Colon, Total Core, Unbounded Nat",
        takeaway:
          "Just like Haskell's `::`, Lean uses single `:` for typing — and `Nat` is a strict, arbitrary-precision Peano-modeled natural (GMP-backed at runtime).",
        steps: [
          {
            id: "f1",
            caption:
              "Syntax swap alert: Haskell writes `x :: Natural` and `x : xs`; Lean flips it — single `:` is the type judgment!",
            durationMs: 2800,
            highlightCode: "x + 0 : Nat   -- (Haskell: x + 0 :: Natural)",
            leanCheck: "example (x : Nat) : Nat := x + 0",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell",
              toLang: "Lean 4",
              fromCode: "x :: Natural\nf :: Natural -> Natural",
              toCode: "x : Nat\nf : Nat → Nat",
              mappings: [
                { fromTerm: "::", toTerm: ":", note: "Type annotation is single colon", active: true },
                { fromTerm: "Natural", toTerm: "Nat", note: "Logical Peano, GMP-optimized runtime" }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Unlike Haskell's `undefined` / non-terminating expressions, Lean's kernel requires every well-typed term to denote a total value.",
            durationMs: 2800,
            highlightCode: "#check (Nat.succ : Nat → Nat)",
            leanCheck: "#check (Nat.succ : Nat → Nat)",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "v", label: "x + 0", typeBadge: "Nat", role: "value", highlight: true },
                { id: "fn", label: "f", typeBadge: "Nat → Nat", role: "type", highlight: true }
              ],
              callout: "Strict evaluation by default + total kernel (no ⊥ inhabitants)."
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "CIC Terms & GMP-Backed `Nat`",
        takeaway:
          "Like Coq/Rocq (`x : nat`) and Agda (`x : ℕ`), every term has a unique type up to definitional equality — with native GMP representation for `Nat`.",
        steps: [
          {
            id: "p1",
            caption:
              "Same foundational judgment `Γ ⊢ e : τ` as Coq/Agda: `Nat` is logically inductive (`zero | succ`), yet compiled to GMP bigints.",
            durationMs: 2800,
            highlightCode: "Γ ⊢ x + 0 : Nat",
            leanCheck: "example (x : Nat) : Nat := x + 0",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq / Agda",
              toLang: "Lean 4",
              fromCode: "Check (x + 0) : nat.  (* unary in kernel *)",
              toCode: "#check (x + 0 : Nat)  -- unary logic + GMP runtime",
              mappings: [
                { fromTerm: "Check", toTerm: "#check", note: "Meta-commands start with #", active: true },
                { fromTerm: "nat (unary)", toTerm: "Nat", note: "Kernel & compiler optimize literals" }
              ],
              insightBanner: "No separate `Z`/`N` binary dance just to write `1000000 : Nat`."
            }
          },
          {
            id: "p2",
            caption:
              "Both ordinary data (`x + 0 : Nat`) and functions (`f : Nat → Nat`) share one uniform typing judgment before we even add `Prop`.",
            durationMs: 2600,
            highlightCode: "#check (fun n : Nat => n + 0)",
            leanCheck: "#check (fun n : Nat => n + 0)",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "ctx", label: "x : Nat", typeBadge: "Context Γ", role: "proof" },
                { id: "term", label: "x + 0", typeBadge: "Nat", role: "value", highlight: true }
              ],
              arrows: [{ from: "ctx", to: "term", label: "⊢" }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* 2. Building composite types: a -> b and a × b                           */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-dtt-composite-types",
    conceptTag: "Composite Types (→ and ×)",
    summary:
      "Simple type theory builds function types (a → b) and pair types (a × b) out of simpler types.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Dependent-Type-Theory/",
      sectionId: "simple-type-theory",
      quoteExact:
        "What makes simple type theory powerful is that you can build new types out of others.",
      fallbackIndex: 5
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Two Super-Bricks: Machines & Lunchboxes",
        takeaway:
          "From any two types `a` and `b`, Lean lets you snap together a machine (`a → b`) or a two-slot box (`a × b`).",
        steps: [
          {
            id: "b1",
            caption:
              "Start with two basic ingredient types: `Nat` (numbers) and `Bool` (true/false switches).",
            durationMs: 2400,
            highlightCode: "Nat   and   Bool",
            leanCheck: "#check Nat\n#check Bool",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "a", label: "Nat", typeBadge: "Ingredient A", role: "type", highlight: true },
                { id: "b", label: "Bool", typeBadge: "Ingredient B", role: "type", highlight: true }
              ]
            }
          },
          {
            id: "b2",
            caption:
              "Connect them with `→` to build a **Machine Type** (`Nat → Bool`): drop a number in, get a switch out!",
            durationMs: 2800,
            highlightCode: "Nat → Bool",
            leanCheck: "def isZero : Nat → Bool := fun n => n == 0",
            visual: {
              template: "function-pipe",
              machineName: "isZero",
              machineSignature: "Nat → Bool",
              input: { label: "0", type: "Nat", stage: "inside" },
              stages: [{ label: "n == 0 ?", sublabel: "transform", active: true, role: "type" }],
              output: { label: "true", type: "Bool", visible: true, role: "value" }
            }
          },
          {
            id: "b3",
            caption:
              "Connect them with `×` to build a **Lunchbox Pair Type** (`Nat × Bool`): two compartments traveling together.",
            durationMs: 2800,
            highlightCode: "(7, true) : Nat × Bool",
            leanCheck: "def lunchbox : Nat × Bool := (7, true)",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "pair",
                  label: "Nat × Bool",
                  typeBadge: "Pair Box",
                  role: "type",
                  highlight: true,
                  nested: [
                    { label: "7", typeBadge: "Nat", role: "value" },
                    { label: "true", typeBadge: "Bool", role: "value" }
                  ]
                }
              ],
              callout: "And you can nest them freely: `(Nat × Bool) → Nat`!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Zero-Boilerplate Function & Record Types",
        takeaway:
          "`a → b` replaces `Function<A, B>` and `a × b` replaces a generic `Pair<A, B>` record — directly in the language's type algebra.",
        steps: [
          {
            id: "o1",
            caption:
              "In Java/C#, pairing two values or passing a function needs wrapper classes or functional interfaces. In Lean, `→` and `×` compose inline.",
            durationMs: 2800,
            highlightCode: "a → b   |   a × b",
            leanCheck: "#check (Nat → Bool)\n#check (Nat × Bool)",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4",
              fromCode: "interface Function<A, B> { B apply(A a); }\nrecord Pair<A, B>(A first, B second) {}",
              toCode: "a → b\na × b",
              mappings: [
                { fromTerm: "Function<A, B>", toTerm: "a → b", note: "Built-in function type", active: true },
                { fromTerm: "Pair<A, B> / [A, B]", toTerm: "a × b", note: "Built-in product tuple" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Because composite types are expressions, you can combine them cleanly without declaring intermediate DTO classes.",
            durationMs: 2800,
            highlightCode: "(Nat × Bool) → String",
            leanCheck: "def describe : (Nat × Bool) → String := fun (n, b) => s!\"{n}:{b}\"",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4",
              fromCode: "Function<Pair<BigInteger, Boolean>, String>",
              toCode: "(Nat × Bool) → String",
              mappings: [
                { fromTerm: "Pair<BigInteger, Boolean>", toTerm: "Nat × Bool", note: "Inline tuple type", active: true },
                { fromTerm: "Function<..., String>", toTerm: "... → String", note: "Composable arrow", active: true }
              ],
              insightBanner: "Types follow algebraic rules — compose them like math expressions."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Exponential (`→`) and Product (`Prod`) Types",
        takeaway:
          "Lean's `a → b` is right-associative (curried) just like Haskell, and `a × b` is sugar for `Prod a b`.",
        steps: [
          {
            id: "f1",
            caption:
              "`a → b` and `a × b` are the classic STLC type constructors — `×` desugars directly to `Prod a b`.",
            durationMs: 2600,
            highlightCode: "Nat × Bool  ≡  Prod Nat Bool",
            leanCheck: "example : (Nat × Bool) = Prod Nat Bool := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell / OCaml",
              toLang: "Lean 4",
              fromCode: "a -> b\n(a, b)   -- or a * b in OCaml",
              toCode: "a → b\na × b    -- Prod a b",
              mappings: [
                { fromTerm: "a -> b", toTerm: "a → b", note: "Right-associative arrow", active: true },
                { fromTerm: "(a, b) / a * b", toTerm: "a × b", note: "Unicode product `\\times`", active: true }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Watch currying: `Nat → Nat → Nat` means `Nat → (Nat → Nat)` — a function returning a function!",
            durationMs: 2800,
            highlightCode: "Nat → (Nat → Nat)",
            leanCheck: "#check (Nat.add : Nat → Nat → Nat)",
            visual: {
              template: "function-pipe",
              machineName: "Nat.add",
              machineSignature: "Nat → (Nat → Nat)",
              input: { label: "3", type: "Nat", stage: "inside" },
              stages: [{ label: "bind first arg = 3", sublabel: "partial apply", active: true, role: "type" }],
              output: { label: "fun y => 3 + y", type: "Nat → Nat", visible: true, role: "type" },
              nestedMachineNote: "Outputs a brand-new `Nat → Nat` machine!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Computational `→` and `×` Before Curry-Howard",
        takeaway:
          "Lean separates computational products (`a × b : Type`) from logical conjunction (`p ∧ q : Prop`), though both use identical introduction/projection structure.",
        steps: [
          {
            id: "p1",
            caption:
              "Just like Coq's `A -> B` and `A * B`, Lean builds simple function and product types in `Type` (`Prod`), setting the stage for `Prop` twins.",
            durationMs: 2800,
            highlightCode: "a → b   (non-dependent Π)   |   a × b   (Prod)",
            leanCheck: "example (a b : Type) : (a × b) = Prod a b := rfl",
            visual: {
              template: "curry-howard",
              leftTitle: "Type (Data)",
              rightTitle: "Prop (Coming in Ch. 3)",
              rows: [
                { leftCode: "a → b", leftLabel: "Function type", rightCode: "p → q", rightLabel: "Implication", active: true },
                { leftCode: "a × b", leftLabel: "Prod a b", rightCode: "p ∧ q", rightLabel: "And p q", active: true }
              ],
              bridgeLabel: "Same structural pattern across Type and Prop"
            }
          },
          {
            id: "p2",
            caption:
              "Unlike Agda where `×` is imported from stdlib, `Prod` (`×`) and `→` are built straight into Lean's Prelude with `(m, n)` syntax.",
            durationMs: 2600,
            highlightCode: "(m, n).1 : α   |   (m, n).2 : β",
            leanCheck: "example (m : Nat) (b : Bool) : (m, b).1 = m := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "prod",
                  label: "Prod.mk m b",
                  typeBadge: "Nat × Bool",
                  role: "type",
                  highlight: true,
                  nested: [
                    { label: ".1 → m", typeBadge: "Nat", role: "value" },
                    { label: ".2 → b", typeBadge: "Bool", role: "value" }
                  ]
                }
              ],
              callout: "Projection notation `.1` / `.2` (or `.fst` / `.snd`) works out of the box."
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* 3. Types as first-class objects                                         */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-dtt-types-as-objects",
    conceptTag: "Types as First-Class Objects",
    summary:
      "In Lean, types like Nat and Bool are ordinary values whose own type is `Type`.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Dependent-Type-Theory/",
      sectionId: "types-as-objects",
      quoteExact:
        "One way in which Lean's dependent type theory extends simple type theory is that types themselves",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Blueprints Can Sit Inside a Blueprint Box!",
        takeaway:
          "In Lean, a type (like `Nat`) isn't a ghostly rule off to the side — it's a real object you can hand to a function, just like the number `5`!",
        steps: [
          {
            id: "b1",
            caption:
              "Normally, `5` is a real thing inside the `Nat` box. What about the `Nat` blueprint itself?",
            durationMs: 2600,
            highlightCode: "5 : Nat",
            leanCheck: "#check (5 : Nat)",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "nat",
                  label: "Nat",
                  typeBadge: "Blueprint",
                  role: "type",
                  nested: [{ label: "5", typeBadge: "Value", role: "value" }]
                }
              ]
            }
          },
          {
            id: "b2",
            caption:
              "Lean puts blueprints themselves inside a bigger shelf called `Type`! So `Nat : Type` and `Bool : Type`.",
            durationMs: 2800,
            highlightCode: "Nat : Type   |   Bool : Type",
            leanCheck: "#check (Nat : Type)\n#check (Bool : Type)",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "typeShelf",
                  label: "Type",
                  typeBadge: "Shelf of Blueprints",
                  role: "type",
                  highlight: true,
                  nested: [
                    { label: "Nat", role: "value" },
                    { label: "Bool", role: "value" },
                    { label: "Nat → Bool", role: "value" }
                  ]
                }
              ],
              callout: "Blueprints are first-class items you can store in variables!"
            }
          },
          {
            id: "b3",
            caption:
              "That means a machine like `List` can take a blueprint (`Nat`) and hand back a brand-new blueprint (`List Nat`)!",
            durationMs: 2800,
            highlightCode: "List : Type → Type",
            leanCheck: "#check (List Nat : Type)",
            visual: {
              template: "function-pipe",
              machineName: "List",
              machineSignature: "Type → Type",
              input: { label: "Nat", type: "Type", stage: "inside" },
              stages: [{ label: "wrap into sequence", sublabel: "type builder", active: true, role: "type" }],
              output: { label: "List Nat", type: "Type", visible: true, role: "type" }
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Generics Without `<AngleBracket>` Separation",
        takeaway:
          "Instead of a separate `<T>` generic meta-language (which gets erased in Java/TS), types are ordinary function arguments of type `Type`.",
        steps: [
          {
            id: "o1",
            caption:
              "In Java/TypeScript, types live in a separate `<T>` world from runtime values. In Lean, `α : Type` is a normal parameter!",
            durationMs: 2800,
            highlightCode: "def α : Type := Nat",
            leanCheck: "def α : Type := Nat\n#check α",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4",
              fromCode: "class List<T> { ... }  // separate type syntax\ntype Pair<A, B> = [A, B];",
              toCode: "List : Type → Type     -- just a function!\nProd : Type → Type → Type",
              mappings: [
                { fromTerm: "<T> generic param", toTerm: "(α : Type)", note: "Normal function argument", active: true },
                { fromTerm: "List<Nat>", toTerm: "List Nat", note: "Ordinary function application" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Because types are values, you can even write functions that inspect a `Bool` and return *different types* — impossible in standard OOP generics!",
            durationMs: 2800,
            highlightCode: "def pickType (b : Bool) : Type := if b then Nat else String",
            leanCheck: "def pickType (b : Bool) : Type := if b then Nat else String",
            visual: {
              template: "function-pipe",
              machineName: "pickType",
              machineSignature: "Bool → Type",
              input: { label: "true", type: "Bool", stage: "inside" },
              stages: [{ label: "if b then Nat else String", sublabel: "value → type!", active: true, role: "effect" }],
              output: { label: "Nat", type: "Type", visible: true, role: "type" }
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Collapsed Term & Type Languages (No Kind Wall)",
        takeaway:
          "Haskell separates values, types, and kinds (`*` / `Type`, needing DataKinds/TypeFamilies). Lean unifies them into one single lambda calculus!",
        steps: [
          {
            id: "f1",
            caption:
              "In Haskell, `List :: Type -> Type` lives in a separate type-level language. In Lean, `List : Type → Type` is literally a regular function.",
            durationMs: 2800,
            highlightCode: "List : Type → Type   |   Prod : Type → Type → Type",
            leanCheck: "#check (List : Type → Type)\n#check (Prod : Type → Type → Type)",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell",
              toLang: "Lean 4",
              fromCode: "type family Pick (b :: Bool) :: Type where\n  Pick 'True  = Nat\n  Pick 'False = String",
              toCode: "def Pick (b : Bool) : Type :=\n  if b then Nat else String",
              mappings: [
                { fromTerm: "type family + DataKinds", toTerm: "plain `def`", note: "One unified expression language!", active: true },
                { fromTerm: "kind Type", toTerm: "Type", note: "Types are first-class terms" }
              ],
              insightBanner: "No singleton types or GHC extension soup — `def` computes types directly."
            }
          },
          {
            id: "f2",
            caption:
              "`def α : Type := Nat` and `def F : Type → Type := List` use the exact same `def` keyword as numbers!",
            durationMs: 2600,
            highlightCode: "def F : Type → Type := List",
            leanCheck: "def F : Type → Type := List\n#check F Nat",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "a", label: "α := Nat", typeBadge: "Type", role: "type", highlight: true },
                { id: "f", label: "F := List", typeBadge: "Type → Type", role: "type", highlight: true }
              ],
              arrows: [{ from: "a", to: "f", label: "F α = List Nat" }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Unified PTS / CIC Universe (`Type` = `Type 0`)",
        takeaway:
          "Like Coq's `Set`/`Type` and Agda's `Set`, Lean's `Type` is shorthand for `Type 0` (`Sort 1`), making type formers ordinary Π-terms.",
        steps: [
          {
            id: "p1",
            caption:
              "Every type expression (`Nat`, `Bool`, `Nat → Bool`) inhabits `Type` (`Sort 1`), so type constructors like `Prod` and `List` are standard functions.",
            durationMs: 2800,
            highlightCode: "Prod : Type u → Type v → Type (max u v)",
            leanCheck: "#check @Prod\n#check @List",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq / Agda",
              toLang: "Lean 4",
              fromCode: "(* Coq *)  Check (nat : Set). Check (list : Type -> Type).\n-- Agda    ℕ : Set; List : Set → Set",
              toCode: "#check (Nat : Type)        -- Type = Sort 1\n#check (List : Type → Type)",
              mappings: [
                { fromTerm: "Set (Coq/Agda)", toTerm: "Type (Type 0)", note: "Lean has no separate Set vs Type 0", active: true },
                { fromTerm: "Prop", toTerm: "Prop (Sort 0)", note: "Impredicative bottom sort" }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "Because types are first-class terms, `def` works uniformly for values, types, type constructors, and type-level computation.",
            durationMs: 2600,
            highlightCode: "def G : Type → Type → Type := Prod",
            leanCheck: "def G : Type → Type → Type := Prod\n#check G Nat Bool",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "g", label: "Prod", typeBadge: "Type → Type → Type", role: "type", highlight: true },
                { id: "res", label: "Nat × Bool", typeBadge: "Type", role: "value", highlight: true }
              ],
              arrows: [{ from: "g", to: "res", label: "apply Nat, Bool" }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* 4. Infinite Universe Hierarchy (Type 0 : Type 1 : Type 2 ...)           */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-dtt-universe-hierarchy",
    conceptTag: "Universe Hierarchy",
    summary:
      "Types live in an infinite tower of universes (Type 0 : Type 1 : Type 2 …) to avoid logical paradoxes.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Dependent-Type-Theory/",
      sectionId: "types-as-objects",
      quoteExact:
        "Think of Type 0 as a universe of \"small\" or \"ordinary\" types. Type 1 is then a larger universe of types",
      fallbackIndex: 6
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Endless Apartment Tower (Preventing Paradoxes)",
        takeaway:
          "A box can't contain itself without causing a brain-melting paradox — so Lean stacks boxes on higher and higher floors: `Type 0`, `Type 1`, `Type 2`…",
        steps: [
          {
            id: "b1",
            caption:
              "Floor 0 (`Type 0`) holds all everyday data types: `Nat`, `Bool`, `String`, `List Nat`.",
            durationMs: 2600,
            highlightCode: "Nat : Type 0",
            leanCheck: "#check (Nat : Type 0)",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Type 2", subtitle: "Grand-meta floor", items: ["Type 1"] },
                { name: "Type 1", subtitle: "Meta-blueprint floor", items: ["Type 0", "Type 0 → Type 0"] },
                { name: "Type 0", subtitle: "Everyday data types", items: ["Nat", "Bool", "String"], active: true, highlightItem: "Nat", role: "value" }
              ],
              elevator: { term: "Nat", levelIndex: 2, relationNote: "Everyday types live on Floor 0" }
            }
          },
          {
            id: "b2",
            caption:
              "Wait — if every item needs a shelf, what shelf holds `Type 0` itself? It can't hold itself, so it goes one floor UP into `Type 1`!",
            durationMs: 2800,
            highlightCode: "Type 0 : Type 1",
            leanCheck: "#check (Type 0 : Type 1)",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Type 2", subtitle: "Grand-meta floor", items: ["Type 1"] },
                { name: "Type 1", subtitle: "Holds Type 0!", items: ["Type 0", "Type 0 → Type 0"], active: true, highlightItem: "Type 0", role: "type" },
                { name: "Type 0", subtitle: "Everyday data types", items: ["Nat", "Bool", "String"] }
              ],
              elevator: { term: "Type 0", levelIndex: 1, relationNote: "Type 0 lives inside Type 1" }
            }
          },
          {
            id: "b3",
            caption:
              "And `Type 1` lives in `Type 2`, forever upward! This strict staircase stops Russell's Paradox (“the box of all boxes that don't contain themselves”).",
            durationMs: 2800,
            highlightCode: "Type 0 : Type 1 : Type 2 : …",
            leanCheck: "#check (Type 1 : Type 2)",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Type 2", subtitle: "Holds Type 1!", items: ["Type 1"], active: true, highlightItem: "Type 1", role: "effect" },
                { name: "Type 1", subtitle: "Holds Type 0", items: ["Type 0"] },
                { name: "Type 0", subtitle: "Everyday types", items: ["Nat", "Bool"] }
              ],
              elevator: { term: "Type 1", levelIndex: 0, relationNote: "Every floor sits strictly inside the next" }
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Why `Class.class` Doesn't Loop Here",
        takeaway:
          "In Java/Python, `type(type) is type` is allowed because they aren't proof checkers; Lean stratifies `Type 0 : Type 1 : Type 2` so proofs stay logically sound.",
        steps: [
          {
            id: "o1",
            caption:
              "In Python, `type(int)` is `type`, and `type(type)` is `type` again (a cycle!). For a theorem prover, that cycle lets you prove `False`!",
            durationMs: 2800,
            highlightCode: "Python: type(type) == type  (unsafe for proofs!)",
            leanCheck: "#check (Type 0 : Type 1)",
            visual: {
              template: "mental-bridge",
              fromLang: "Python / Java Reflection",
              toLang: "Lean 4 Universes",
              fromCode: "type(42)   # int\ntype(int)  # type\ntype(type) # type  <-- cycle!",
              toCode: "42     : Nat\nNat    : Type 0\nType 0 : Type 1   -- strictly higher!",
              mappings: [
                { fromTerm: "type(type) == type", toTerm: "Type u : Type (u+1)", note: "Breaks Girard's paradox", active: true }
              ],
              insightBanner: "No circular metaclass = guaranteed logical consistency."
            }
          },
          {
            id: "o2",
            caption:
              "When writing generic code like `List`, Lean lets you quantify over a universe variable `u` so one definition works at every floor.",
            durationMs: 2800,
            highlightCode: "universe u\ndef Id.{u} (α : Type u) (x : α) := x",
            leanCheck: "def myId.{u} (α : Type u) (x : α) : α := x\n#check myId Nat 3\n#check myId Type Nat",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Type (u+1)", subtitle: "Generic floor u+1", items: ["Type u"], active: true, highlightItem: "Type u", role: "effect" },
                { name: "Type u", subtitle: "Any level u!", items: ["α", "List α"], active: true, highlightItem: "α", role: "type" },
                { name: "Type 0", subtitle: "Concrete u = 0", items: ["Nat", "String"] }
              ],
              elevator: { term: "myId.{u}", levelIndex: 1, relationNote: "Universe polymorphism = works on any floor" }
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Replacing `Type :: Type` With Predicative Levels",
        takeaway:
          "Haskell's `Type :: Type` works only because Haskell allows non-termination; Lean uses predicative `Type u : Type (u + 1)` to stay sound.",
        steps: [
          {
            id: "f1",
            caption:
              "GHC embraces `Type :: Type` (which is Girard-inconsistent, fine in a partial language). Lean is total, so each `Type u` must live in `Type (u + 1)`.",
            durationMs: 2800,
            highlightCode: "Type 0 : Type 1 : Type 2",
            leanCheck: "#check (Type 0 : Type 1)\n#check (Type 1 : Type 2)",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Type 2", subtitle: "Sort 3", items: ["Type 1"], role: "effect" },
                { name: "Type 1", subtitle: "Sort 2", items: ["Type 0", "List"], active: true, highlightItem: "Type 0", role: "type" },
                { name: "Type 0", subtitle: "Sort 1 (default `Type`)", items: ["Nat", "List Nat"], active: true, highlightItem: "Nat", role: "value" }
              ],
              elevator: { term: "Type 0", levelIndex: 1, relationNote: "Strict predicative stratification" }
            }
          },
          {
            id: "f2",
            caption:
              "Functions spanning universes take `max` (or `imax` for `Prop`): `List : Type u → Type u` stays on the same floor `u`!",
            durationMs: 2800,
            highlightCode: "List.{u} : Type u → Type u",
            leanCheck: "#check @List",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell (PolyKinds)",
              toLang: "Lean 4 (Universe Polymorphism)",
              fromCode: "data List (a :: Type) = Nil | Cons a (List a)",
              toCode: "inductive List.{u} (α : Type u) : Type u",
              mappings: [
                { fromTerm: "Type :: Type", toTerm: "Type u : Type (u+1)", note: "Sound without losing polymorphism", active: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Non-Cumulative `Sort u` (`Prop = Sort 0`, `Type u = Sort (u+1)`)",
        takeaway:
          "Key difference from Coq: Lean universes are **explicitly polymorphic and non-cumulative** (like Agda's `Set ℓ`), with `Prop = Sort 0` impredicative at the base.",
        steps: [
          {
            id: "p1",
            caption:
              "Unlike Coq's cumulative `Type@{i} <: Type@{j}`, Lean is **non-cumulative** (like Agda): `Nat : Type 0` is NOT automatically `Nat : Type 1` without `ULift`.",
            durationMs: 2900,
            highlightCode: "Prop = Sort 0  |  Type u = Sort (u + 1)",
            leanCheck: "#check (Prop : Type 0)\n#check (Type 0 : Type 1)",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Type 1 (Sort 2)", subtitle: "Non-cumulative", items: ["Type 0", "ULift Nat"], active: true, highlightItem: "Type 0", role: "effect" },
                { name: "Type 0 (Sort 1)", subtitle: "Predicative data", items: ["Nat", "Prop"], active: true, highlightItem: "Prop", role: "type" },
                { name: "Prop (Sort 0)", subtitle: "Impredicative & erased", items: ["True", "∀ p : Prop, p → p"], role: "prop" }
              ],
              elevator: { term: "Prop", levelIndex: 1, relationNote: "Prop : Type 0, and Prop is impredicative!" }
            }
          },
          {
            id: "p2",
            caption:
              "Coq hides universe indices by default; Lean uses explicit universe parameters `.{u}` (often auto-inferred) and `ULift`/`PLift` when lifting is needed.",
            durationMs: 2800,
            highlightCode: "ULift.{v, u} (α : Type u) : Type (max u v)",
            leanCheck: "#check (ULift.up 42 : ULift.{1} Nat)",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq / Agda",
              toLang: "Lean 4",
              fromCode: "Coq:  nat : Type@{0} <: Type@{1}  (cumulative)\nAgda: Set ℓ : Set (suc ℓ)         (non-cumulative)",
              toCode: "Lean: Type u : Type (u + 1)       (non-cumulative)\n      ULift.{1} Nat : Type 1",
              mappings: [
                { fromTerm: "Agda Set ℓ", toTerm: "Type u", note: "Same non-cumulative discipline", active: true },
                { fromTerm: "Coq Prop", toTerm: "Prop (Sort 0)", note: "Impredicative + proof-irrelevant", active: true }
              ]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* 5. Lambda Abstraction (fun x : α => t)                                  */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-dtt-lambda-abstraction",
    conceptTag: "Lambda Abstraction (fun)",
    summary:
      "Lambda abstraction turns any expression containing a variable `x` into a reusable function `fun x => t`.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Dependent-Type-Theory/",
      sectionId: "function-abstraction-and-evaluation",
      quoteExact:
        "Creating a function from another expression is a process known as lambda abstraction.",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Turning a Formula Into a Vending Machine",
        takeaway:
          "Wrap any expression with a placeholder (`x + 5`) inside `fun x => x + 5` and you've built a reusable machine ready for any input!",
        steps: [
          {
            id: "b1",
            caption:
              "Suppose you have a calculation with a blank slot: `x + 5` where `x` is some `Nat`.",
            durationMs: 2500,
            highlightCode: "x + 5   (x is a blank slot)",
            leanCheck: "example (x : Nat) : Nat := x + 5",
            visual: {
              template: "function-pipe",
              machineName: "Draft formula",
              machineSignature: "needs x : Nat",
              input: { label: "x = ?", type: "Nat", stage: "before" },
              stages: [{ label: "x + 5", sublabel: "waiting for input", active: false, role: "neutral" }],
              output: { label: "?", type: "Nat", visible: false, role: "value" }
            }
          },
          {
            id: "b2",
            caption:
              "Wrapping it in `fun x : Nat => x + 5` seals it into a standalone machine of type `Nat → Nat`.",
            durationMs: 2700,
            highlightCode: "fun x : Nat => x + 5   :   Nat → Nat",
            leanCheck: "#check (fun x : Nat => x + 5 : Nat → Nat)",
            visual: {
              template: "function-pipe",
              machineName: "fun x => x + 5",
              machineSignature: "Nat → Nat",
              input: { label: "7", type: "Nat", stage: "entering" },
              stages: [{ label: "replace x with 7", sublabel: "7 + 5", active: true, role: "type" }],
              output: { label: "12", type: "Nat", visible: false, role: "value" }
            }
          },
          {
            id: "b3",
            caption:
              "Drop `7` into the chute — Lean substitutes `7` for `x` and pops out `12`!",
            durationMs: 2700,
            highlightCode: "(fun x : Nat => x + 5) 7  =  12",
            leanCheck: "example : (fun x : Nat => x + 5) 7 = 12 := rfl",
            visual: {
              template: "function-pipe",
              machineName: "fun x => x + 5",
              machineSignature: "Nat → Nat",
              input: { label: "7", type: "Nat", stage: "consumed" },
              stages: [{ label: "7 + 5", sublabel: "β-reduction!", active: true, role: "value" }],
              output: { label: "12", type: "Nat", visible: true, role: "value" }
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Arrow Functions (`=>`), Lean Style",
        takeaway:
          "`fun x : Nat => x + 5` is Lean's exact equivalent of JavaScript `(x: number) => x + 5` or Java `(x) -> x + 5`.",
        steps: [
          {
            id: "o1",
            caption:
              "Just like JS/C# arrow functions or Python `lambda`, `fun` creates an anonymous function on the spot — and Lean can usually infer the parameter type.",
            durationMs: 2800,
            highlightCode: "fun x => x + 5",
            leanCheck: "#eval (fun x => x + 5) 7",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java",
              toLang: "Lean 4",
              fromCode: "const add5 = (x: number) => x + 5;\nadd5(7); // 12",
              toCode: "def add5 := fun x : Nat => x + 5\n#eval add5 7 -- 12",
              mappings: [
                { fromTerm: "(x: number) => ...", toTerm: "fun x : Nat => ...", note: "Same fat arrow `=>`!", active: true },
                { fromTerm: "add5(7)", toTerm: "add5 7", note: "Space for calls, no parens needed" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "You can also pass lambdas straight into higher-order functions, and Lean even accepts `λ x => x + 5` as a mathematical alias.",
            durationMs: 2600,
            highlightCode: "[1, 2, 3].map (fun x => x + 5)  -- [6, 7, 8]",
            leanCheck: "example : [1, 2, 3].map (fun x => x + 5) = [6, 7, 8] := rfl",
            visual: {
              template: "function-pipe",
              machineName: "List.map",
              machineSignature: "(Nat → Nat) → List Nat → List Nat",
              input: { label: "[1, 2, 3]", type: "List Nat", stage: "inside" },
              stages: [{ label: "fun x => x + 5", sublabel: "applied per item", active: true, role: "type" }],
              output: { label: "[6, 7, 8]", type: "List Nat", visible: true, role: "value" }
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "`fun x => t` (or `λ x => t`) & β-Reduction",
        takeaway:
          "Identical to Haskell `\\x -> t` or OCaml `fun x -> t`, except Lean uses `=>` for lambda bodies so `→` stays exclusively for types!",
        steps: [
          {
            id: "f1",
            caption:
              "Clean visual distinction: `→` always appears in **types** (`Nat → Nat`), while `=>` always appears in **term lambdas** (`fun x => x + 5`).",
            durationMs: 2800,
            highlightCode: "fun (x : Nat) => x + 5 : Nat → Nat",
            leanCheck: "example : (fun x : Nat => x + 5) 7 = 12 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell / OCaml",
              toLang: "Lean 4",
              fromCode: "(\\x -> x + 5) 7    -- Haskell\n(fun x -> x + 5) 7 -- OCaml",
              toCode: "(fun x => x + 5) 7 -- or λ x => x + 5",
              mappings: [
                { fromTerm: "\\x -> ...", toTerm: "fun x => ...", note: "`=>` for terms, `→` for types", active: true },
                { fromTerm: "β-reduction", toTerm: "definitional `rfl`", note: "Kernel reduces `(fun x => t) a` to `t[a/x]`", active: true }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Bonus: β-reduction happens *inside the type checker* too, so `(fun x => x + 5) 7` and `12` are definitionally equal (`rfl`)!",
            durationMs: 2600,
            highlightCode: "example : (fun x => x + 5) 7 = 12 := rfl",
            leanCheck: "example : (fun x => x + 5) 7 = 12 := rfl",
            visual: {
              template: "function-pipe",
              machineName: "β-step",
              machineSignature: "(fun x => t) a ≡ t[a/x]",
              input: { label: "7", type: "Nat", stage: "consumed" },
              stages: [{ label: "(x + 5)[7/x]", sublabel: "kernel reduction", active: true, role: "proof" }],
              output: { label: "12 (rfl!)", type: "Nat", visible: true, role: "value" }
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "→-Introduction & Proof Terms Ahead",
        takeaway:
          "Lambda abstraction `fun x : α => t` is the exact introduction rule for Π-types — and in Ch. 3 it becomes the introduction rule for logical implication `p → q`!",
        steps: [
          {
            id: "p1",
            caption:
              "Same syntax as Coq `fun x : A => t` (without trailing period), and Lean also supports `λ x => t` and shorthand `· + 5`.",
            durationMs: 2800,
            highlightCode: "fun x : α => t   :   α → β",
            leanCheck: "example (α β : Type) (b : β) : α → β := fun _ => b",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq / Agda",
              toLang: "Lean 4",
              fromCode: "Coq:  fun (x : nat) => x + 5\nAgda: λ (x : ℕ) → x + 5",
              toCode: "Lean: fun (x : Nat) => x + 5\n      -- or λ x => x + 5, or (· + 5)",
              mappings: [
                { fromTerm: "fun x => t", toTerm: "fun x => t", note: "Same as Coq, also `λ` and `·`", active: true },
                { fromTerm: "→-intro", toTerm: "fun hp => hq", note: "Same syntax builds proofs of p → q!", active: true }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "Under Curry-Howard, introducing a variable `x : α` and introducing a hypothesis `hp : p` are the exact same `fun` constructor!",
            durationMs: 2700,
            highlightCode: "fun hp : p => hp   :   p → p",
            leanCheck: "example (p : Prop) : p → p := fun hp => hp",
            visual: {
              template: "curry-howard",
              leftTitle: "Function (Type)",
              rightTitle: "Implication Proof (Prop)",
              rows: [
                { leftCode: "fun x : Nat => x", leftLabel: "Identity function", rightCode: "fun hp : p => hp", rightLabel: "Proof of p → p", active: true }
              ],
              bridgeLabel: "Identical lambda binder in Lean's kernel",
              unified: true
            }
          }
        ]
      }
    }
  }
];
