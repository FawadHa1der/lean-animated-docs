import type { ParagraphExplanation } from "@lad/core";

/**
 * 14 high-density TPIL4 concepts where readers commonly hit a conceptual wall.
 * Each explanation includes all 4 learner personas (beginner, oop, fp, prover)
 * with interactive diagrams and Lean 4.x Init-checked snippets.
 */
export const TPIL4_DENSE_CONCEPTS: readonly ParagraphExplanation[] = [
  /* 1. Dependent Type Theory — let vs fun (zeta vs beta reduction) */
  {
    id: "tpil4-dense-local-let",
    conceptTag: "Local let vs Lambda",
    summary:
      "`let a := t1; t2` substitutes `t1` right into `t2` during type checking, while `(fun a => t2) t1` keeps `a` abstract inside the body.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Dependent-Type-Theory/",
      sectionId: "local-definitions",
      quoteExact:
        "Lean also allows you to introduce “local” definitions using the let keyword.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Sticky-Note Shortcut (let) vs Mystery Box (fun)",
        takeaway:
          "`let` is like writing a nickname on a sticky note that Lean peeks behind whenever it needs to type-check; `fun` hides the value behind an input slot!",
        steps: [
          {
            id: "b1",
            caption:
              "`let y := x + x` gives `x + x` a short nickname so you don't repeat it. Lean still remembers what `y` stands for!",
            durationMs: 2800,
            highlightCode: "def twiceDouble (x : Nat) : Nat :=\n  let y := x + x; y * y",
            leanCheck: "def twiceDouble (x : Nat) : Nat := let y := x + x; y * y\nexample : twiceDouble 3 = 36 := rfl",
            funTip: "Think of `let` as instant copy-paste with a clean nickname!",
            visual: {
              template: "rewrite-lens",
              title: "LET NICKNAME EXPANSION",
              goalBadge: "twiceDouble x",
              promptHint: "Click each step to watch `let` unfold cleanly!",
              steps: [
                {
                  id: "s1",
                  actionLabel: "Start",
                  ruleNote: "We write `let y := x + x; y * y` so the expression stays short and readable.",
                  beforeExpr: "let y := x + x; ",
                  focusExpr: "y * y",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "s2",
                  actionLabel: "Peek behind y",
                  ruleNote: "Lean knows `y` IS `x + x` (definitional equality!) and substitutes it automatically.",
                  beforeExpr: "",
                  focusExpr: "(x + x) * (x + x)",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "s3",
                  actionLabel: "Plug in x = 3",
                  ruleNote: "(3 + 3) * (3 + 3) = 6 * 6 = 36 — verified instantly by `rfl`!",
                  beforeExpr: "twiceDouble 3 = ",
                  focusExpr: "36",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "b2",
            caption:
              "Because `let` keeps the actual definition visible, `let t := Nat` lets Lean know `t` IS `Nat` right inside the type!",
            durationMs: 2900,
            highlightCode: "def foo := let a := Nat; fun (x : a) => x + 2",
            leanCheck: "def fooLet := let a := Nat; fun (x : a) => x + 2\n#check fooLet",
            visual: {
              template: "dependent-dial",
              title: "LET REMEMBERS THE SECRET",
              signature: "let a := ...; fun (x : a) => ...",
              inputParam: "Binding style",
              promptHint: "Click `let` vs `fun` to see why `let` can pass types through!",
              cases: [
                {
                  id: "c-let",
                  inputValue: "let a := Nat",
                  inputBadge: "transparent",
                  resultingType: "Nat → Nat (x + 2 works!)",
                  sampleOutput: "fun (x : Nat) => x + 2",
                  note: "Lean knows `a` is `Nat`, so `x + 2` type-checks immediately!",
                  role: "value",
                  selected: true
                },
                {
                  id: "c-fun",
                  inputValue: "(fun a => ...) Nat",
                  inputBadge: "opaque inside",
                  resultingType: "Type Error on x + 2!",
                  sampleOutput: "failed to synthesize HAdd a Nat",
                  note: "Inside `fun a => fun (x : a) => x + 2`, `a` could be ANY type — Lean rejects `x + 2` before seeing `Nat`!",
                  role: "effect"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compile-Time `const` Alias vs Generic Method Parameter",
        takeaway:
          "In OOP terms, `let` behaves like a local `const` alias whose exact value is known to the type checker, whereas `fun` is an anonymous callback whose parameter is opaque inside its body.",
        steps: [
          {
            id: "o1",
            caption:
              "Inside a lambda `(fun a => body)`, `a` is an unknown parameter like `<T>` in Java/TS. With `let a := Nat`, Lean knows the concrete type immediately.",
            durationMs: 2800,
            highlightCode: "let y := x + x; y * y",
            leanCheck: "example (x : Nat) : (let y := x + x; y * y) = (x + x) * (x + x) := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / C++",
              toLang: "Lean 4",
              fromCode: "const y = x + x;\nreturn y * y;\n// vs: ((a: unknown) => ...)(42)",
              toCode: "let y := x + x; y * y\n-- type-checker sees y === x + x!",
              mappings: [
                { fromTerm: "const y = expr", toTerm: "let y := expr; body", note: "Transparent alias — value visible to the type checker", active: true },
                { fromTerm: "(a => body)(expr)", toTerm: "(fun a => body) expr", note: "Body must type-check for ANY `a` first" }
              ],
              insightBanner: "In dependent type theory, `let` is stronger than lambda-application!"
            }
          },
          {
            id: "o2",
            caption:
              "Test why `let a := Nat` accepts `x + 2` while `(fun a => fun x : a => x + 2) Nat` fails to compile.",
            durationMs: 2800,
            highlightCode: "def ok := let a := Nat; fun (x : a) => x + 2",
            leanCheck: "example : (let a := Nat; fun (x : a) => x + 2) 5 = 7 := rfl",
            visual: {
              template: "dependent-dial",
              title: "COMPILE-TIME VISIBILITY",
              signature: "a ↦ body(x : a)",
              inputParam: "Declaration",
              cases: [
                {
                  id: "o-let",
                  inputValue: "let a := Nat",
                  resultingType: "x : Nat (concrete)",
                  sampleOutput: "x + 2 compiles ✓",
                  note: "Like `type A = number` — compiler unfolds `a` while checking the body.",
                  role: "value",
                  selected: true
                },
                {
                  id: "o-fun",
                  inputValue: "fun a => ...",
                  resultingType: "x : a (abstract generic)",
                  sampleOutput: "Compile error: cannot add `a` and `Nat`",
                  note: "Like `<A>(x: A) => x + 2` — fails before the call site is even inspected!",
                  role: "effect"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Not Just Sugar for `((λa. t2) t1)`!",
        takeaway:
          "Unlike simple lambda calculus (or ML without dependent types), Lean's `let` performs ζ-reduction during type checking, making `let` strictly more expressive than β-redexes.",
        steps: [
          {
            id: "f1",
            caption:
              "In Haskell/ML, `let x = e1 in e2` feels close to `(\\x -> e2) e1` (modulo let-polymorphism). In Lean, types can mention `x`!",
            durationMs: 2800,
            highlightCode: "let a := Nat; fun (x : a) => x + 2",
            leanCheck: "example : (let a := Nat; fun (x : a) => x + 2) 10 = 12 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell / ML",
              toLang: "Lean 4 Dependent Core",
              fromCode: "let y = x + x in y * y\n-- value-level only",
              toCode: "let a := Nat; fun (x : a) => x + 2\n-- ζ-unfolded INSIDE types too!",
              mappings: [
                { fromTerm: "let-binding", toTerm: "let a := t1; t2", note: "Adds `a := t1` to local context with its value", active: true },
                { fromTerm: "lambda redex", toTerm: "(fun a => t2) t1", note: "Checks `t2` with only `a : T` in context (no value!)" }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Watch how `let` reduces via ζ-reduction directly during conversion checking.",
            durationMs: 2700,
            highlightCode: "example (x : Nat) : (let y := x + x; y * y) = (x + x) * (x + x) := rfl",
            leanCheck: "example (x : Nat) : (let y := x + x; y * y) = (x + x) * (x + x) := rfl",
            visual: {
              template: "rewrite-lens",
              title: "ZETA (ζ) REDUCTION IN KERNEL",
              steps: [
                {
                  id: "f-s1",
                  actionLabel: "Source term",
                  ruleNote: "`y` is recorded in the local context as `y : Nat := x + x`.",
                  beforeExpr: "let y := x + x; ",
                  focusExpr: "y * y",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "f-s2",
                  actionLabel: "ζ-reduce",
                  ruleNote: "Kernel unfolds `y` definitionally — zero proof tactics required!",
                  beforeExpr: "",
                  focusExpr: "(x + x) * (x + x)",
                  afterExpr: " = (x + x) * (x + x)",
                  status: "proved"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Local Definitions & ζ-Reduction vs β-Redexes",
        takeaway:
          "Lean's kernel tracks `let x : T := v` as a transparent local declaration subject to ζ-reduction, whereas `fun x : T => body` introduces an opaque variable.",
        steps: [
          {
            id: "p1",
            caption:
              "In Coq/Lean CIC, `let` is a primitive term constructor (`Expr.letE`), not syntactic sugar for `(fun a => t2) t1`.",
            durationMs: 2800,
            highlightCode: "let a := Nat; fun (x : a) => x + 2",
            leanCheck: "example : (let a := Nat; fun (x : a) => x + 2) 1 = 3 := rfl",
            visual: {
              template: "dependent-dial",
              title: "KERNEL CONTEXT ENTRY",
              signature: "Γ ⊢ body : B",
              inputParam: "Context binding",
              cases: [
                {
                  id: "p-let",
                  inputValue: "a : Type := Nat",
                  inputBadge: "Expr.letE",
                  resultingType: "Γ, a := Nat ⊢ x + 2 : Nat",
                  sampleOutput: "ζ-unfolds `a ≡ Nat` during elaboration",
                  note: "Same as Coq `let a := nat in ...`: body sees the definitional body of `a`.",
                  role: "proof",
                  selected: true
                },
                {
                  id: "p-lam",
                  inputValue: "a : Type",
                  inputBadge: "Expr.lam",
                  resultingType: "Γ, a : Type ⊢ x + 2 (FAILS)",
                  sampleOutput: "No ζ-body available for `a`",
                  note: "Body must type-check uniformly over an arbitrary `a : Type`.",
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "Definitional equality (`rfl`) sees straight through `let` bindings automatically.",
            durationMs: 2600,
            highlightCode: "example (x : Nat) : (let y := x + x; y * y) = (x + x) * (x + x) := rfl",
            leanCheck: "example (x : Nat) : (let y := x + x; y * y) = (x + x) * (x + x) := rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "Definitional check",
              hypotheses: [
                { name: "x", type: "Nat" },
                { name: "y", type: "Nat := x + x", fresh: true }
              ],
              tactic: { name: "rfl (ζ-reduction)", note: "Unfolds local def `y` automatically", active: true },
              goals: [{ expr: "(x + x) * (x + x) = (x + x) * (x + x)", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* 2. Dependent Type Theory — Dependent Function Types (x : α) → β x */
  {
    id: "tpil4-dense-dependent-arrow",
    conceptTag: "Dependent Arrows (Π-Types)",
    summary:
      "In a dependent function `(x : α) → β x`, the return TYPE itself changes depending on the INPUT VALUE `x`!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Dependent-Type-Theory/",
      sectionId: "what-makes-dependent-type-theory-dependent",
      quoteExact:
        "This is an instance of a dependent function type, or dependent arrow type.",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Shape-Shifting Vending Machine",
        takeaway:
          "Normal functions always spit out the SAME kind of item (`Nat → String`). A dependent function changes the SHAPE of the output box based on which button you press!",
        steps: [
          {
            id: "b1",
            caption:
              "Click `true` vs `false` on the dial! Pressing `true` makes the output type `Nat`; pressing `false` morphs the output type into `String`!",
            durationMs: 3000,
            highlightCode: "abbrev PickType : Bool → Type\n  | true => Nat | false => String\ndef demo : (b : Bool) → PickType b\n  | true => 42 | false => \"hello\"",
            leanCheck: "abbrev PickType : Bool → Type | true => Nat | false => String\ndef demoPick : (b : Bool) → PickType b | true => 42 | false => \"hello\"\nexample : demoPick true = 42 := rfl",
            funTip: "Notice `(b : Bool) → PickType b` names the input `b` so the right side of the arrow can use it!",
            visual: {
              template: "dependent-dial",
              title: "DEPENDENT FUNCTION DIAL",
              signature: "(b : Bool) → PickType b",
              inputParam: "b : Bool",
              promptHint: "Click `true` or `false` to morph the return type!",
              cases: [
                {
                  id: "d-true",
                  inputValue: "true",
                  inputBadge: "Bool",
                  resultingType: "Nat",
                  sampleOutput: "42",
                  note: "When b = true, `PickType true` evaluates to `Nat`, so returning `42` is 100% type-safe!",
                  role: "type",
                  selected: true
                },
                {
                  id: "d-false",
                  inputValue: "false",
                  inputBadge: "Bool",
                  resultingType: "String",
                  sampleOutput: "\"hello\"",
                  note: "When b = false, `PickType false` morphs into `String`, so returning `\"hello\"` fits cleanly!",
                  role: "prop"
                }
              ]
            }
          },
          {
            id: "b2",
            caption:
              "Now try passing a TYPE as the first input (`α : Type`)! That's how `List.cons` works for lists of numbers, strings, or booleans alike!",
            durationMs: 2900,
            highlightCode: "def myCons : (α : Type) → α → List α → List α :=\n  fun _ a as => a :: as",
            leanCheck: "def myCons : (α : Type) → α → List α → List α := fun _ a as => a :: as\nexample : myCons Nat 1 [2, 3] = [1, 2, 3] := rfl",
            visual: {
              template: "dependent-dial",
              title: "POLYMORPHISM IS JUST A DEPENDENT FUNCTION!",
              signature: "(α : Type) → α → List α → List α",
              inputParam: "α : Type",
              cases: [
                {
                  id: "p-nat",
                  inputValue: "Nat",
                  resultingType: "Nat → List Nat → List Nat",
                  sampleOutput: "myCons Nat 1 [2, 3]",
                  note: "Pick `α = Nat` and the rest of the signature locks onto `Nat`!",
                  role: "type",
                  selected: true
                },
                {
                  id: "p-str",
                  inputValue: "String",
                  resultingType: "String → List String → List String",
                  sampleOutput: "myCons String \"hi\" [\"!\"]",
                  note: "Pick `α = String` and the exact same function now demands strings!",
                  role: "value"
                },
                {
                  id: "p-bool",
                  inputValue: "Bool",
                  resultingType: "Bool → List Bool → List Bool",
                  sampleOutput: "myCons Bool true [false]",
                  note: "One dependent arrow replaces every separate generic feature!",
                  role: "proof"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Generics + Value-Indexed Return Types in ONE Mechanism",
        takeaway:
          "Java/TS generics only parameterize types over OTHER types (`List<T>`). Lean's `(x : α) → β x` unifies generics AND value-dependent return types (like TS conditional types, but verified at runtime too!).",
        steps: [
          {
            id: "o1",
            caption:
              "Think of `(b : Bool) → PickType b` as a TypeScript conditional return type `B extends true ? number : string`, except Lean checks the body WITHOUT unsafe `as any` casts!",
            durationMs: 2900,
            highlightCode: "abbrev PickType : Bool → Type | true => Nat | false => String",
            leanCheck: "abbrev PickTypeOop : Bool → Type | true => Nat | false => String\ndef runPick : (b : Bool) → PickTypeOop b | true => 7 | false => \"ok\"",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript Generics",
              toLang: "Lean 4 Dependent Arrow",
              fromCode: "function pick<B extends boolean>(b: B):\n  B extends true ? number : string {\n  return (b ? 42 : \"hi\") as any; // needs cast!\n}",
              toCode: "def pick : (b : Bool) → PickType b\n  | true => 42\n  | false => \"hi\" -- ZERO casts!",
              mappings: [
                { fromTerm: "function<T>(x: T)", toTerm: "(α : Type) → α → ...", note: "Generics are just functions taking a `Type` value", active: true },
                { fromTerm: "as any escape hatch", toTerm: "Pattern match refines type", note: "Lean narrows `b` automatically in each branch!" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Click through values on the dial to see how a single signature computes completely different return types cleanly.",
            durationMs: 2800,
            highlightCode: "def pick : (b : Bool) → PickType b",
            leanCheck: "example : (match true with | true => (42 : Nat) | false => 0) = 42 := rfl",
            visual: {
              template: "dependent-dial",
              title: "NO-CAST CONDITIONAL RETURN TYPE",
              signature: "(b : Bool) → PickType b",
              inputParam: "b : Bool",
              cases: [
                {
                  id: "o-t",
                  inputValue: "true",
                  resultingType: "Nat",
                  sampleOutput: "42",
                  note: "Compiler reduces `PickType true` → `Nat`.",
                  role: "type",
                  selected: true
                },
                {
                  id: "o-f",
                  inputValue: "false",
                  resultingType: "String",
                  sampleOutput: "\"hi\"",
                  note: "Compiler reduces `PickType false` → `String`.",
                  role: "prop"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "One Arrow Rules Both `∀ a.` Polymorphism and Value-Indexed Types",
        takeaway:
          "In Haskell, `->` (value→value) and `forall a.` (type→value) are separate worlds. In Lean, both collapse into one dependent function space `(x : α) → β x`!",
        steps: [
          {
            id: "f1",
            caption:
              "When `β` ignores `x`, `(x : α) → β` is just ordinary `α → β`. When `β` uses `x`, you get polymorphism (`α : Type`) AND type families (`n : Nat`) for free!",
            durationMs: 2900,
            highlightCode: "#check (List.cons : {α : Type} → α → List α → List α)",
            leanCheck: "example : (fun (α : Type) (x : α) => [x]) Nat 5 = [5] := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell (System F)",
              toLang: "Lean 4 (Dependent Π)",
              fromCode: "cons :: forall a. a -> [a] -> [a]\n-- Needs DataKinds + Singletons for value->type!",
              toCode: "cons : (α : Type) → α → List α → List α\n-- One Π-type handles types AND values!",
              mappings: [
                { fromTerm: "forall a. ...", toTerm: "(α : Type) → ...", note: "Types are first-class terms", active: true },
                { fromTerm: "Singletons + TypeFamilies", toTerm: "(b : Bool) → PickType b", note: "Direct value-to-type computation" }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Toggle the dial to see `β x` evaluate right inside the codomain type.",
            durationMs: 2800,
            highlightCode: "abbrev PickType : Bool → Type | true => Nat | false => String",
            leanCheck: "abbrev PickFp : Bool → Type | true => Nat | false => String\nexample : PickFp true = Nat := rfl",
            visual: {
              template: "dependent-dial",
              title: "CODOMAIN TYPE FAMILY β(x)",
              signature: "(b : Bool) → β b",
              inputParam: "b : Bool",
              cases: [
                {
                  id: "f-t",
                  inputValue: "true",
                  resultingType: "β true ≡ Nat",
                  sampleOutput: "42 : Nat",
                  note: "Codomain depends on the term `true` — no singleton boilerplate!",
                  role: "type",
                  selected: true
                },
                {
                  id: "f-f",
                  inputValue: "false",
                  resultingType: "β false ≡ String",
                  sampleOutput: "\"lean\" : String",
                  note: "Codomain reduces to `String` right inside the type checker.",
                  role: "value"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Π-Types Unify Universal Quantification and Polymorphism",
        takeaway:
          "The dependent product `Π (x : α), β x` written `(x : α) → β x` simultaneously expresses polymorphic functions (when `β : α → Type`) and universal quantification `∀ x : α, P x` (when `P : α → Prop`).",
        steps: [
          {
            id: "p1",
            caption:
              "Whether `β : α → Type` (data) or `β : α → Prop` (proofs), Lean uses the exact same dependent arrow `(x : α) → β x`.",
            durationMs: 2800,
            highlightCode: "example : ((n : Nat) → n = n) = (∀ n : Nat, n = n) := rfl",
            leanCheck: "example : ((n : Nat) → n = n) = (∀ n : Nat, n = n) := rfl",
            visual: {
              template: "curry-howard",
              leftTitle: "Type World (β : α → Type)",
              rightTitle: "Logic World (P : α → Prop)",
              rows: [
                {
                  leftCode: "(α : Type) → α → α",
                  leftLabel: "Polymorphic identity",
                  rightCode: "∀ p : Prop, p → p",
                  rightLabel: "Universal tautology",
                  active: true
                },
                {
                  leftCode: "(n : Nat) → Array Nat",
                  leftLabel: "Value-indexed function",
                  rightCode: "∀ n : Nat, n + 0 = n",
                  rightLabel: "Universal theorem"
                }
              ],
              bridgeLabel: "Identical Π-type in Lean's kernel!",
              unified: true
            }
          },
          {
            id: "p2",
            caption:
              "Explore how the dependent codomain specializes for concrete indices.",
            durationMs: 2700,
            highlightCode: "theorem reflAll : (n : Nat) → n = n := fun _ => rfl",
            leanCheck: "theorem reflAll : (n : Nat) → n = n := fun _ => rfl\n#check reflAll 7",
            visual: {
              template: "dependent-dial",
              title: "DEPENDENT PRODUCT SPECIALIZATION",
              signature: "reflAll : (n : Nat) → n = n",
              inputParam: "n : Nat",
              cases: [
                {
                  id: "p-0",
                  inputValue: "0",
                  resultingType: "0 = 0",
                  sampleOutput: "reflAll 0",
                  note: "Applying the Π-term to `0` yields a proof of `0 = 0`.",
                  role: "proof",
                  selected: true
                },
                {
                  id: "p-7",
                  inputValue: "7",
                  resultingType: "7 = 7",
                  sampleOutput: "reflAll 7",
                  note: "Applying the exact same Π-term to `7` yields a proof of `7 = 7`.",
                  role: "proof"
                }
              ]
            }
          }
        ]
      }
    }
  },

  /* 3. Dependent Type Theory — Implicit Arguments {α : Type} */
  {
    id: "tpil4-dense-implicit-args",
    conceptTag: "Implicit Arguments {α}",
    summary:
      "Curly braces `{α : Type}` tell Lean to fill in obvious arguments automatically from context; `@f` disables auto-fill when you want full manual control.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Dependent-Type-Theory/",
      sectionId: "implicit-arguments",
      quoteExact:
        "This is a central feature of dependent type theory: terms carry a lot of information",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Auto-Fill Detective `{α}` (and Manual Override `@`)",
        takeaway:
          "If you hand `ident 5` the number `5`, Lean already knows `5` is a `Nat`! Curly braces `{α : Type}` let Lean auto-fill the boring type argument for you.",
        steps: [
          {
            id: "b1",
            caption:
              "Click any input below! Because `ident` uses `{α : Type}`, Lean plays detective and fills in `α` behind the scenes automatically.",
            durationMs: 2900,
            highlightCode: "def ident {α : Type} (x : α) : α := x\n#check ident 5      -- α auto-filled as Nat!",
            leanCheck: "def myIdent {α : Type} (x : α) : α := x\nexample : myIdent 5 = 5 := rfl\nexample : myIdent \"hi\" = \"hi\" := rfl",
            funTip: "Need to pass `{α}` by hand? Put `@` in front: `@ident Nat 5`!",
            visual: {
              template: "dependent-dial",
              title: "IMPLICIT AUTO-FILL DETECTIVE",
              signature: "ident {α : Type} (x : α) : α",
              inputParam: "You write:",
              promptHint: "Click a call to see what Lean fills in silently!",
              cases: [
                {
                  id: "i-nat",
                  inputValue: "ident 5",
                  resultingType: "Auto-filled {α := Nat}",
                  sampleOutput: "@ident Nat 5 ⟹ 5 : Nat",
                  note: "Since `5 : Nat`, Lean deduces `α = Nat` with zero extra typing!",
                  role: "type",
                  selected: true
                },
                {
                  id: "i-str",
                  inputValue: "ident \"cat\"",
                  resultingType: "Auto-filled {α := String}",
                  sampleOutput: "@ident String \"cat\" ⟹ \"cat\"",
                  note: "Since `\"cat\" : String`, Lean fills `{α := String}` silently!",
                  role: "value"
                },
                {
                  id: "i-at",
                  inputValue: "@ident Bool true",
                  inputBadge: "manual @",
                  resultingType: "All implicits turned explicit!",
                  sampleOutput: "true : Bool",
                  note: "Prefixing `@` turns OFF auto-fill so you can inspect or supply every hidden argument.",
                  role: "prop"
                }
              ]
            }
          },
          {
            id: "b2",
            caption:
              "Explicit `(α : Type)` makes you repeat the type on every call; implicit `{α : Type}` keeps code clean while keeping 100% of the type safety!",
            durationMs: 2700,
            highlightCode: "#check @myIdent -- {α : Type} → α → α",
            leanCheck: "def myIdent2 {α : Type} (x : α) : α := x\nexample : @myIdent2 Bool true = true := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "b-exp", label: "identExplicit Nat 5", typeBadge: "Explicit (α)", value: "You type `Nat` every time", role: "neutral" },
                { id: "b-imp", label: "ident 5", typeBadge: "Implicit {α}", value: "Lean inserts `_ := Nat` automatically!", role: "value", highlight: true }
              ],
              arrows: [{ from: "b-exp", to: "b-imp", label: "mark {α}" }],
              callout: "Same compiled function — half the noise!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Like TypeScript / C# Generic Argument Inference + Explicit `<T>`",
        takeaway:
          "`{α : Type}` works just like inferred generic `<T>` in `ident(5)`; prefixing `@ident` is like explicitly passing `ident<number>(5)`.",
        steps: [
          {
            id: "o1",
            caption:
              "In TS/C#, you write `ident(5)` instead of `ident<number>(5)`. Lean marks auto-inferred parameters with `{α}`.",
            durationMs: 2800,
            highlightCode: "def ident {α : Type} (x : α) := x",
            leanCheck: "def identOop {α : Type} (x : α) := x\nexample : identOop 42 = 42 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java",
              toLang: "Lean 4",
              fromCode: "function ident<T>(x: T): T { return x; }\nident(5);           // T inferred\nident<number>(5);   // T explicit",
              toCode: "def ident {α : Type} (x : α) : α := x\nident 5             -- α inferred\n@ident Nat 5        -- α explicit",
              mappings: [
                { fromTerm: "<T> inferred at call", toTerm: "{α : Type}", note: "Lean inserts a placeholder `_` and solves it by unification", active: true },
                { fromTerm: "ident<number>(5)", toTerm: "@ident Nat 5", note: "`@` exposes every implicit argument explicitly" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Try different calls — Lean infers `{α}` from the argument type, or lets `@` override it.",
            durationMs: 2600,
            highlightCode: "example : @identOop Nat 5 = identOop 5 := rfl",
            leanCheck: "def identOop2 {α : Type} (x : α) := x\nexample : @identOop2 Nat 5 = identOop2 5 := rfl",
            visual: {
              template: "dependent-dial",
              title: "CALL-SITE UNIFICATION",
              signature: "ident {α : Type} (x : α) : α",
              inputParam: "Call expression",
              cases: [
                { id: "o-1", inputValue: "ident 5", resultingType: "α := Nat", sampleOutput: "5 : Nat", note: "Unified from argument `5 : Nat`.", role: "type", selected: true },
                { id: "o-2", inputValue: "(ident [] : List Bool)", resultingType: "α := List Bool", sampleOutput: "[] : List Bool", note: "Unified from expected return type!", role: "value" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Implicit Binders `{α}` vs Explicit `@f` Type Applications",
        takeaway:
          "Because types are ordinary arguments in Lean, `{α}` tells the elaborator to insert metavariables automatically, while `@f` mirrors Haskell's `TypeApplications`.",
        steps: [
          {
            id: "f1",
            caption:
              "Every `{α}` parameter is elaborated by inserting a metavariable `?m` and solving it via higher-order unification.",
            durationMs: 2800,
            highlightCode: "def ident {α : Type} (x : α) : α := x",
            leanCheck: "def identFp {α : Type} (x : α) : α := x\nexample : identFp [1, 2] = [1, 2] := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell (TypeApplications)",
              toLang: "Lean 4 Elaborator",
              fromCode: "id :: forall a. a -> a\nid 5\nid @Int 5",
              toCode: "def ident {α : Type} (x : α) : α := x\nident 5\n@ident Nat 5   -- or ident (α := Nat) 5",
              mappings: [
                { fromTerm: "forall a. (implicit)", toTerm: "{α : Type}", note: "Solved via unification metavariables", active: true },
                { fromTerm: "id @Int 5", toTerm: "@ident Nat 5", note: "Makes all implicit params explicit" }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "You can even pass named implicits like `ident (α := Nat) 5` when you only want to pin one hidden parameter!",
            durationMs: 2600,
            highlightCode: "example : ident (α := Nat) 5 = 5 := rfl",
            leanCheck: "def identFp2 {α : Type} (x : α) : α := x\nexample : identFp2 (α := Nat) 5 = 5 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "f-b1", label: "{α : Type}", typeBadge: "Implicit", value: "Elaborator inserts `?α`", role: "type" },
                { id: "f-b2", label: "(α := Nat)", typeBadge: "Named Override", value: "Pins just `α` cleanly", role: "value", highlight: true }
              ],
              arrows: [{ from: "f-b1", to: "f-b2", label: "pin one" }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Elaboration Metavariables `{α}` & `@` (Coq's `{A}` / `@f`)",
        takeaway:
          "Lean's `{α}` matches Coq/Agda implicit binders (`{A}`) and `@f` matches Coq's `@f`, exposing every implicit and type-class argument for explicit instantiation.",
        steps: [
          {
            id: "p1",
            caption:
              "Lean inserts unification metavariables for `{...}` arguments (and `{{...}}` for strict implicits, `[...]` for type-class synthesis).",
            durationMs: 2800,
            highlightCode: "#check @List.nil -- {α : Type u} → List α",
            leanCheck: "example : (@List.nil Nat) = [] := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "p-1", label: "(x : α)", typeBadge: "Explicit", value: "Always supplied", role: "neutral" },
                { id: "p-2", label: "{x : α}", typeBadge: "Implicit", value: "Solved by unification", role: "type", highlight: true },
                { id: "p-3", label: "[Inst α]", typeBadge: "Instance", value: "Solved by TC search", role: "proof" }
              ],
              callout: "Prefixing `@` turns ALL three binder kinds into ordinary explicit arguments."
            }
          },
          {
            id: "p2",
            caption:
              "Compare `@List.nil Nat` vs `([] : List Nat)` — both elaborate to the exact same kernel term!",
            durationMs: 2600,
            highlightCode: "example : (@List.nil Nat) = ([] : List Nat) := rfl",
            leanCheck: "example : (@List.nil Nat) = ([] : List Nat) := rfl",
            visual: {
              template: "rewrite-lens",
              title: "ELABORATION TO KERNEL TERM",
              steps: [
                { id: "p-s1", actionLabel: "Surface syntax", ruleNote: "User omits type argument `{α}`.", beforeExpr: "(", focusExpr: "[]", afterExpr: " : List Nat)", status: "start", selected: true },
                { id: "p-s2", actionLabel: "Insert ?α", ruleNote: "Elaborator inserts `?α` and unifies `List ?α =?= List Nat`.", beforeExpr: "@List.nil ", focusExpr: "?α", afterExpr: "", status: "rewriting" },
                { id: "p-s3", actionLabel: "Kernel term", ruleNote: "Kernel receives the fully explicit `@List.nil Nat`!", beforeExpr: "", focusExpr: "@List.nil Nat", afterExpr: " ✓", status: "proved" }
              ]
            }
          }
        ]
      }
    }
  },

  /* 4. Propositions and Proofs — Disjunction (p ∨ q) */
  {
    id: "tpil4-dense-disjunction",
    conceptTag: "Disjunction (p ∨ q)",
    summary:
      "Building `p ∨ q` only needs ONE door (`Or.inl` or `Or.inr`), but USING `p ∨ q` forces you to prepare a plan for BOTH doors (`Or.elim`)!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Propositions-and-Proofs/",
      sectionId: "disjunction",
      quoteExact:
        "The or-elimination rule is slightly more complicated. The idea is that we can prove r from p ∨ q",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "One Key Gets You IN; Both Plans Get You OUT",
        takeaway:
          "To prove `p ∨ q`, pick whichever door you have a key for (`Or.inl` or `Or.inr`). To USE `p ∨ q`, you don't know which door was used, so you must handle BOTH cases!",
        steps: [
          {
            id: "b1",
            caption:
              "Click either key (`hp : p` or `hq : q`)! Just ONE key is enough to build `p ∨ q`.",
            durationMs: 2800,
            highlightCode: "example (hp : p) : p ∨ q := Or.inl hp",
            leanCheck: "example (p q : Prop) (hp : p) : p ∨ q := Or.inl hp",
            funTip: "Think of `p ∨ q` as a mystery envelope containing EITHER a ticket for `p` OR a ticket for `q`!",
            visual: {
              template: "lock-and-key",
              mode: "or-door",
              lockTitle: "OR Door (p ∨ q)",
              lockExpr: "p ∨ q",
              keys: [
                { id: "k-l", label: "Or.inl hp", fitsLabel: "Left door: uses proof of p", inserted: true, role: "proof" },
                { id: "k-r", label: "Or.inr hq", fitsLabel: "Right door: uses proof of q", inserted: false, role: "value" }
              ],
              unlocked: true,
              stampText: "EITHER DOOR WORKS ✓",
              funCaption: "Click either key — proving `p ∨ q` only takes ONE side!"
            }
          },
          {
            id: "b2",
            caption:
              "To USE `h : p ∨ q` to prove `q ∨ p`, `Or.elim` splits into two branches: one if `h` came from `p`, and one if `h` came from `q`!",
            durationMs: 3000,
            highlightCode: "example (h : p ∨ q) : q ∨ p :=\n  Or.elim h (fun hp => Or.inr hp) (fun hq => Or.inl hq)",
            leanCheck: "example (p q : Prop) (h : p ∨ q) : q ∨ p := Or.elim h (fun hp => Or.inr hp) (fun hq => Or.inl hq)",
            visual: {
              template: "inductive-tree",
              rootLabel: "h : p ∨ q",
              rootType: "Or.elim splits BOTH doors",
              probe: { label: "Handle both cases → q ∨ p", targetBranchIndex: 0 },
              branches: [
                { ctor: "Or.inl hp", payload: "hp : p", result: "Or.inr hp : q ∨ p ✓", active: true, role: "proof" },
                { ctor: "Or.inr hq", payload: "hq : q", result: "Or.inl hq : q ∨ p ✓", active: true, role: "value" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "`p ∨ q` Is an Exhaustive Tagged Union (`Result<P, Q>`)",
        takeaway:
          "Creating a union only constructs ONE variant (`inl` or `inr`), while consuming it forces an exhaustive `switch` covering BOTH branches.",
        steps: [
          {
            id: "o1",
            caption:
              "Constructing a discriminated union only picks one branch; reading it forces you to handle every tag so nothing crashes!",
            durationMs: 2900,
            highlightCode: "Or.elim h (fun hp => Or.inr hp) (fun hq => Or.inl hq)",
            leanCheck: "example (p q : Prop) (h : p ∨ q) : q ∨ p := h.elim Or.inr Or.inl",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript Tagged Union",
              toLang: "Lean 4 `Or` (`p ∨ q`)",
              fromCode: "type Or<P, Q> = { tag: 'L'; p: P } | { tag: 'R'; q: Q };\nswitch (h.tag) {\n  case 'L': return { tag: 'R', p: h.p };\n  case 'R': return { tag: 'L', q: h.q };\n}",
              toCode: "Or.elim h\n  (fun hp => Or.inr hp)\n  (fun hq => Or.inl hq)",
              mappings: [
                { fromTerm: "construct one tag", toTerm: "Or.inl hp / Or.inr hq", note: "Only need one proof to build `p ∨ q`", active: true },
                { fromTerm: "exhaustive switch", toTerm: "Or.elim h f g", note: "Must produce target `r` in BOTH branches!" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Each branch transforms its case into the exact same goal type `r`.",
            durationMs: 2600,
            highlightCode: "example (h : p ∨ q) : q ∨ p := h.elim Or.inr Or.inl",
            leanCheck: "example (p q r : Prop) (h : p ∨ q) (fp : p → r) (fq : q → r) : r := Or.elim h fp fq",
            visual: {
              template: "inductive-tree",
              rootLabel: "h : p ∨ q",
              rootType: "Exhaustive branch check",
              branches: [
                { ctor: "case inl", payload: "hp : p", result: "fp hp : r", active: true, role: "type" },
                { ctor: "case inr", payload: "hq : q", result: "fq hq : r", active: true, role: "value" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "`Or.elim` Is Just `either :: (p -> r) -> (q -> r) -> Either p q -> r`",
        takeaway:
          "Under Curry-Howard, `p ∨ q` is the sum type `Either p q` living in `Prop`, and `Or.elim` is literally the `either` eliminator!",
        steps: [
          {
            id: "f1",
            caption:
              "Every intro/elim rule of `∨` mirrors Haskell's `Left`, `Right`, and `either`.",
            durationMs: 2800,
            highlightCode: "Or.elim : p ∨ q → (p → r) → (q → r) → r",
            leanCheck: "example (p q r : Prop) (h : p ∨ q) (f : p → r) (g : q → r) : r := Or.elim h f g",
            visual: {
              template: "curry-howard",
              leftTitle: "Sum Type (Data)",
              rightTitle: "Disjunction (Prop)",
              rows: [
                { leftCode: "Sum.inl a", leftLabel: "Left injection", rightCode: "Or.inl hp", rightLabel: "Left proof", active: true },
                { leftCode: "Sum.inr b", leftLabel: "Right injection", rightCode: "Or.inr hq", rightLabel: "Right proof" },
                { leftCode: "Sum.elim f g s", leftLabel: "Case split", rightCode: "Or.elim h f g", rightLabel: "Proof by cases", active: true }
              ],
              bridgeLabel: "Identical coproduct universal property!",
              unified: true
            }
          },
          {
            id: "f2",
            caption:
              "Notice `Or.elim` requires target `r : Prop` (proof erasure: you can't branch on a `Prop` proof to return runtime `Nat` data!).",
            durationMs: 2700,
            highlightCode: "example (p q : Prop) (h : p ∨ q) : q ∨ p := h.elim Or.inr Or.inl",
            leanCheck: "example (p q : Prop) (h : p ∨ q) : q ∨ p := h.elim Or.inr Or.inl",
            visual: {
              template: "lock-and-key",
              mode: "or-door",
              lockTitle: "Coproduct Target r : Prop",
              lockExpr: "q ∨ p",
              keys: [
                { id: "fl", label: "hp ↦ Or.inr hp", fitsLabel: "Left branch produces r", inserted: true, role: "proof" },
                { id: "fr", label: "hq ↦ Or.inl hq", fitsLabel: "Right branch produces r", inserted: true, role: "value" }
              ],
              unlocked: true,
              stampText: "BOTH BRANCHES PROVE r ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Disjunction Elimination & Small Elimination Restriction",
        takeaway:
          "`Or` lives in `Prop` with two constructors, so `Or.elim` eliminates into `Prop` only (preserving proof irrelevance & runtime erasure).",
        steps: [
          {
            id: "p1",
            caption:
              "To eliminate `h : p ∨ q` toward `r : Prop`, supply both branches `p → r` and `q → r` (or `cases h` in tactic mode).",
            durationMs: 2800,
            highlightCode: "example (h : p ∨ q) : q ∨ p := by\n  cases h with\n  | inl hp => exact Or.inr hp\n  | inr hq => exact Or.inl hq",
            leanCheck: "example (p q : Prop) (h : p ∨ q) : q ∨ p := by cases h with | inl hp => exact Or.inr hp | inr hq => exact Or.inl hq",
            visual: {
              template: "proof-board",
              scopeLabel: "Or.elim / cases h",
              hypotheses: [
                { name: "h", type: "p ∨ q", used: true },
                { name: "hp (branch 1)", type: "p", fresh: true },
                { name: "hq (branch 2)", type: "q", fresh: true }
              ],
              tactic: { name: "cases h", note: "Spawns 2 subgoals: inl hp & inr hq", active: true },
              goals: [
                { expr: "branch 1: q ∨ p  (via Or.inr hp)", status: "solved" },
                { expr: "branch 2: q ∨ p  (via Or.inl hq)", status: "solved" }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "Unlike `Sum p q : Type`, `Or p q : Prop` cannot eliminate into `Type` (just like Coq's `or` vs `sumbool`).",
            durationMs: 2600,
            highlightCode: "#check @Or.elim -- ∀ {a b c : Prop}, a ∨ b → (a → c) → (b → c) → c",
            leanCheck: "example (a b c : Prop) (h : a ∨ b) (f : a → c) (g : b → c) : c := Or.elim h f g",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "or-p", label: "Or a b : Prop", typeBadge: "Erased at runtime", value: "Eliminates into Prop only", role: "prop", highlight: true },
                { id: "sum-t", label: "Sum α β : Type", typeBadge: "Runtime data", value: "Eliminates into any Sort", role: "type" }
              ],
              callout: "Proof irrelevance prevents branching on `Or` to compute a `Nat`."
            }
          }
        ]
      }
    }
  },

  /* 5. Propositions and Proofs — Negation & Falsity (¬p := p → False) */
  {
    id: "tpil4-dense-negation-falsity",
    conceptTag: "Negation (p → False)",
    summary:
      "Lean does NOT invent negation from scratch: `¬p` is literally `p → False` (a machine that turns any proof of `p` into an impossible contradiction!).",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Propositions-and-Proofs/",
      sectionId: "negation-and-falsity",
      quoteExact:
        "Negation, ¬p, is actually defined to be p → False, so we obtain ¬p by deriving a contradiction from p.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Contradiction Shredder (`p → False`)",
        takeaway:
          "Proving “not `p`” means building a trap: “Give me ANY proof of `p`, and I'll turn it into `False` (something impossible)!” And once you have `False`, `False.elim` unlocks ANY goal.",
        steps: [
          {
            id: "b1",
            caption:
              "`False` is a lock with ZERO keys in the entire universe. So `¬p` (`p → False`) is a machine proving `p` can never happen!",
            durationMs: 2900,
            highlightCode: "-- Definition in Lean:\n-- ¬p  means  p → False",
            leanCheck: "example (p : Prop) : (¬p) = (p → False) := rfl",
            funTip: "If you hold BOTH `hp : p` AND `hnp : ¬p`, just call `hnp hp` — boom, you get `False`!",
            visual: {
              template: "function-pipe",
              machineName: "Negation Trap (¬p)",
              machineSignature: "p → False",
              input: { label: "hp : p", type: "Supposed proof of p", stage: "entering" },
              stages: [
                { label: "Apply hnp : p → False", sublabel: "Feeds hp into the trap", active: true, role: "effect" }
              ],
              output: { label: "False 💥", type: "Contradiction!", visible: true, role: "effect" },
              nestedMachineNote: "Since `False` has no valid proof, `p` could never have been true!"
            }
          },
          {
            id: "b2",
            caption:
              "Once you derive `False` (a contradiction), `False.elim` acts like a master skeleton key — it proves ANY proposition `q`!",
            durationMs: 2900,
            highlightCode: "example (hp : p) (hnp : ¬p) : q :=\n  False.elim (hnp hp)",
            leanCheck: "example (p q : Prop) (hp : p) (hnp : ¬p) : q := False.elim (hnp hp)",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "ANY Proposition q!",
              lockExpr: "q (from False.elim)",
              keys: [
                { id: "k-false", label: "hnp hp : False", fitsLabel: "Contradiction skeleton key!", inserted: true, role: "effect" }
              ],
              unlocked: true,
              stampText: "EX FALSO QUODLIBET ✓",
              funCaption: "From an impossible contradiction (`False`), literally ANY claim `q` follows!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "`False` Is TypeScript's `never` Type (`p → never`)",
        takeaway:
          "Just like `never` in TypeScript or `!` in Rust represents unreachable code that can coerce to any return type, `False` has zero values and `False.elim` proves any `q`.",
        steps: [
          {
            id: "o1",
            caption:
              "If a function accepts `p` and returns `never` (`False`), you know it can never legitimately be called with a real `p`.",
            durationMs: 2800,
            highlightCode: "example (hp : p) (hnp : ¬p) : q := absurd hp hnp",
            leanCheck: "example (p q : Prop) (hp : p) (hnp : ¬p) : q := absurd hp hnp",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Rust",
              toLang: "Lean 4 Logic",
              fromCode: "type Not<P> = (hp: P) => never;\nfunction absurd<Q>(x: never): Q { return x; }",
              toCode: "def Not (p : Prop) : Prop := p → False\nFalse.elim (hnp hp) : q  -- or `absurd hp hnp`",
              mappings: [
                { fromTerm: "never / ! (empty type)", toTerm: "False : Prop", note: "Zero constructors — impossible to inhabit", active: true },
                { fromTerm: "unreachable() -> Q", toTerm: "False.elim : False → q", note: "Produces any goal type `q` cleanly" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Even `¬p → q → (q → p) → r` collapses in one line by feeding `hqp hq` into `hnp`!",
            durationMs: 2800,
            highlightCode: "example (hnp : ¬p) (hq : q) (hqp : q → p) : r :=\n  absurd (hqp hq) hnp",
            leanCheck: "example (p q r : Prop) (hnp : ¬p) (hq : q) (hqp : q → p) : r := absurd (hqp hq) hnp",
            visual: {
              template: "proof-board",
              scopeLabel: "Contradiction pipeline",
              hypotheses: [
                { name: "hnp", type: "p → False", used: true },
                { name: "hq", type: "q", used: true },
                { name: "hqp", type: "q → p", used: true }
              ],
              tactic: { name: "absurd (hqp hq) hnp", note: "Builds `p`, feeds to `p → False`, eliminates to `r`!", active: true },
              goals: [{ expr: "r", status: "solved" }]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "`Not p` Is `p -> Void`, and `False.elim` Is `absurd`",
        takeaway:
          "Under Curry-Howard, `False` is the empty type `Void` (`0`), `¬p` is the function type `p → Void`, and `False.elim` is Haskell's `Data.Void.absurd`!",
        steps: [
          {
            id: "f1",
            caption:
              "No new logical axioms needed — empty inductive type + function arrow gives full intuitionistic negation!",
            durationMs: 2800,
            highlightCode: "inductive False : Prop -- zero constructors!",
            leanCheck: "example (p q : Prop) (hp : p) (hnp : ¬p) : q := False.elim (hnp hp)",
            visual: {
              template: "curry-howard",
              leftTitle: "Functional Types",
              rightTitle: "Lean Logic",
              rows: [
                { leftCode: "Void / Empty", leftLabel: "0-constructor type", rightCode: "False", rightLabel: "Unprovable Prop", active: true },
                { leftCode: "a → Void", leftLabel: "Refutation function", rightCode: "¬p (p → False)", rightLabel: "Negation", active: true },
                { leftCode: "absurd :: Void → b", leftLabel: "Vacuous match", rightCode: "False.elim : False → q", rightLabel: "Ex falso" }
              ],
              bridgeLabel: "Zero constructors = zero cases to prove!",
              unified: true
            }
          },
          {
            id: "f2",
            caption:
              "Proving `p → ¬¬p` is literally just reverse function application `fun hp hnp => hnp hp`!",
            durationMs: 2700,
            highlightCode: "example (p : Prop) : p → ¬¬p := fun hp hnp => hnp hp",
            leanCheck: "example (p : Prop) : p → ¬¬p := fun hp hnp => hnp hp",
            visual: {
              template: "function-pipe",
              machineName: "Double Negation Intro",
              machineSignature: "p → ((p → False) → False)",
              input: { label: "hp : p", type: "p", stage: "inside" },
              stages: [
                { label: "fun hnp => hnp hp", sublabel: "Applies incoming trap to hp!", active: true, role: "proof" }
              ],
              output: { label: "False", type: "proves ¬¬p", visible: true, role: "value" }
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Intuitionistic Negation (`p → False`) & `False.elim`",
        takeaway:
          "Constructive negation is defined by `Not p := p → False`, so `p → ¬¬p` is trivial (`fun hp hnp => hnp hp`), while `¬¬p → p` is NOT provable without Classical axioms.",
        steps: [
          {
            id: "p1",
            caption:
              "Just like Coq `~ P := P -> False`, `False.elim` / `absurd` derives any goal from a contradiction.",
            durationMs: 2700,
            highlightCode: "example (p q : Prop) : p → ¬p → q := fun hp hnp => absurd hp hnp",
            leanCheck: "example (p q : Prop) : p → ¬p → q := fun hp hnp => absurd hp hnp",
            visual: {
              template: "proof-board",
              scopeLabel: "Constructive refutation",
              hypotheses: [
                { name: "hp", type: "p", used: true },
                { name: "hnp", type: "p → False", used: true }
              ],
              tactic: { name: "exact False.elim (hnp hp)", note: "Derives `False`, then eliminates into arbitrary `q`", active: true },
              goals: [{ expr: "q", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "Notice `hp : p` gives `¬¬p` constructively, while the reverse (`¬¬p → p`) needs `Classical.em`!",
            durationMs: 2700,
            highlightCode: "example (p : Prop) : p → ¬¬p := fun hp hnp => hnp hp",
            leanCheck: "example (p : Prop) : p → ¬¬p := fun hp hnp => hnp hp",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "p-d1", label: "p → ¬¬p", typeBadge: "Constructive ✓", value: "fun hp hnp => hnp hp", role: "value", highlight: true },
                { id: "p-d2", label: "¬¬p → p", typeBadge: "Classical Only", value: "Requires Classical.em", role: "prop" }
              ],
              callout: "This asymmetry is the exact boundary between constructive and classical logic!"
            }
          }
        ]
      }
    }
  },

  /* 6. Propositions and Proofs — Classical Logic (Constructive vs Classical Or) */
  {
    id: "tpil4-dense-classical-logic",
    conceptTag: "Constructive vs Classical Logic",
    summary:
      "Constructively, proving `p ∨ q` forces you to show WHICH side holds; `Classical.em p : p ∨ ¬p` gives you `p ∨ ¬p` for free, enabling proof by contradiction (`byContradiction`).",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Propositions-and-Proofs/",
      sectionId: "classical-logic",
      quoteExact:
        "Intuitively, the constructive “Or” is very strong: asserting p ∨ q amounts to knowing which is the case.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Show Me the Answer (Constructive) vs Either Way (Classical)",
        takeaway:
          "Constructive logic says: to claim “raining OR not raining,” look outside and tell me WHICH! Classical logic (`Classical.em`) says: “One of them MUST be true even before we look!”",
        steps: [
          {
            id: "b1",
            caption:
              "Compare Constructive vs Classical mode! Without `Classical.em`, claiming `RH ∨ ¬RH` would force you to solve the million-dollar Riemann Hypothesis first!",
            durationMs: 3000,
            highlightCode: "open Classical\n#check fun (p : Prop) => em p -- p ∨ ¬p",
            leanCheck: "open Classical in\nexample (p : Prop) : p ∨ ¬p := em p",
            funTip: "Classical logic unlocks `byContradiction`: assume `¬p`, reach `False`, conclude `p`!",
            visual: {
              template: "dependent-dial",
              title: "CONSTRUCTIVE VS CLASSICAL `OR`",
              signature: "em : (p : Prop) → p ∨ ¬p",
              inputParam: "Logic Rulebook",
              promptHint: "Click Constructive vs Classical to compare!",
              cases: [
                {
                  id: "cl-c",
                  inputValue: "Constructive (default)",
                  inputBadge: "computational",
                  resultingType: "Must provide `Or.inl hp` OR `Or.inr hnp`",
                  sampleOutput: "Cannot prove `RH ∨ ¬RH` without solving RH!",
                  note: "Every proof computes concrete evidence of WHICH branch holds.",
                  role: "type",
                  selected: true
                },
                {
                  id: "cl-k",
                  inputValue: "Classical (open Classical)",
                  inputBadge: "axiom `em`",
                  resultingType: "`em p : p ∨ ¬p` granted immediately!",
                  sampleOutput: "Unlocks `¬¬p → p` (proof by contradiction!)",
                  note: "Lets you case-split on `p ∨ ¬p` even for unsolved math conjectures!",
                  role: "prop"
                }
              ]
            }
          },
          {
            id: "b2",
            caption:
              "With `Classical.em p`, we prove Double Negation Elimination (`¬¬p → p`) by splitting on `em p : p ∨ ¬p`!",
            durationMs: 2900,
            highlightCode: "theorem dne {p : Prop} (h : ¬¬p) : p :=\n  Or.elim (Classical.em p) (fun hp => hp) (fun hnp => absurd hnp h)",
            leanCheck: "theorem myDne {p : Prop} (h : ¬¬p) : p := Or.elim (Classical.em p) (fun hp => hp) (fun hnp => absurd hnp h)",
            visual: {
              template: "inductive-tree",
              rootLabel: "Classical.em p : p ∨ ¬p",
              rootType: "Proving ¬¬p → p",
              branches: [
                { ctor: "Or.inl hp", payload: "hp : p", result: "Done! Return hp ✓", active: true, role: "value" },
                { ctor: "Or.inr hnp", payload: "hnp : ¬p", result: "Clashes with h : ¬¬p → False.elim ✓", active: true, role: "effect" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Executable Evidence vs Non-Executable Mathematical Truth",
        takeaway:
          "Constructive proofs are like runnable code that actually produces a witness; `Classical.em` is a mathematical oracle that proves truth without needing a runtime algorithm to decide it.",
        steps: [
          {
            id: "o1",
            caption:
              "In software, you can't write `if (halts(prog))` because halting is undecidable. In Lean's `Prop`, `Classical.em` lets you branch in PROOFS even when no algorithm can decide it!",
            durationMs: 2900,
            highlightCode: "open Classical in\nexample (p : Prop) (h : ¬¬p) : p := byContradiction fun hnp => h hnp",
            leanCheck: "example (p : Prop) (h : ¬¬p) : p := Classical.byContradiction fun hnp => h hnp",
            visual: {
              template: "mental-bridge",
              fromLang: "Runtime Code (Decidable)",
              toLang: "Lean Classical Proof (`Prop`)",
              fromCode: "if (checkCondition()) { ... } else { ... }\n// Must compute true/false at runtime!",
              toCode: "Or.elim (Classical.em p)\n  (fun hp => ...) (fun hnp => ...)\n-- Proof-only! Erased at runtime!",
              mappings: [
                { fromTerm: "Runtime `bool` branch", toTerm: "Decidable p / Constructive", note: "Actually executes an algorithm", active: true },
                { fromTerm: "Math proof by contradiction", toTerm: "Classical.byContradiction", note: "Valid in `Prop` (erased before execution)" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Look how cleanly `Classical.byContradiction` eliminates double negation.",
            durationMs: 2600,
            highlightCode: "example (p : Prop) (h : ¬¬p) : p := Classical.byContradiction h",
            leanCheck: "example (p : Prop) (h : ¬¬p) : p := Classical.byContradiction h",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "Goal: p",
              lockExpr: "¬¬p → p",
              keys: [
                { id: "o-em", label: "Classical.em p", fitsLabel: "Grants p ∨ ¬p oracle", inserted: true, role: "prop" }
              ],
              unlocked: true,
              stampText: "CLASSICAL QED ✓"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "No `call/cc` Needed: `Classical.em` Lives Safely Inside `Prop`",
        takeaway:
          "In pure typed λ-calculus, `((p → ⊥) → ⊥) → p` (Peirce's law / DNE) corresponds to continuations (`call/cc`). Lean isolates `Classical.em` inside `Prop` so pure runtime data stays strongly normalizing!",
        steps: [
          {
            id: "f1",
            caption:
              "Because `Prop` is erased at runtime, adding `Classical.em : ∀ p, p ∨ ¬p` never breaks evaluation of normal functional programs!",
            durationMs: 2900,
            highlightCode: "example (p : Prop) : ¬¬p → p := Classical.byContradiction",
            leanCheck: "example (p : Prop) : ¬¬p → p := Classical.byContradiction",
            visual: {
              template: "dependent-dial",
              title: "COMPUTATION VS CLASSICAL PROP",
              signature: "Prop vs Type isolation",
              inputParam: "Universe",
              cases: [
                { id: "f-t", inputValue: "Type (Runtime Data)", resultingType: "Always computes cleanly", sampleOutput: "No uncomputable `em` leakage", note: "If you try to use `Classical.choice` in `Type`, Lean marks your def `noncomputable`!", role: "value", selected: true },
                { id: "f-p", inputValue: "Prop (Proofs)", resultingType: "Full classical logic allowed", sampleOutput: "Classical.em / byContradiction", note: "Proofs are erased before compilation — classical axioms stay safe!", role: "prop" }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "`em p` directly implies double negation elimination `¬¬p → p`.",
            durationMs: 2600,
            highlightCode: "Or.elim (Classical.em p) id (fun hnp => absurd hnp h)",
            leanCheck: "example (p : Prop) (h : ¬¬p) : p := Or.elim (Classical.em p) id (fun hnp => absurd hnp h)",
            visual: {
              template: "rewrite-lens",
              title: "FROM EM TO DNE",
              steps: [
                { id: "f-d1", actionLabel: "Assume h : ¬¬p", ruleNote: "Goal is `p`, which constructively can't peel off `¬¬`.", beforeExpr: "h : ¬¬p ⊢ ", focusExpr: "p", afterExpr: "", status: "start", selected: true },
                { id: "f-d2", actionLabel: "Split em p", ruleNote: "`em p` gives `hp : p` (done!) or `hnp : ¬p` (contradicts `h`!).", beforeExpr: "Or.elim (em p) ", focusExpr: "id (absurd · h)", afterExpr: "", status: "proved" }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "`Classical.em` Is Derived from `Classical.choice` (Diaconescu)",
        takeaway:
          "Unlike systems that postulate excluded middle separately, Lean derives `Classical.em` from `Classical.choice` + `propext` + `funext` via Diaconescu's theorem.",
        steps: [
          {
            id: "p1",
            caption:
              "Using `Classical.em` or `byContradiction` introduces `Classical.choice` into `#print axioms`; constructive proofs stay axiom-free.",
            durationMs: 2800,
            highlightCode: "theorem dne {p : Prop} (h : ¬¬p) : p := Classical.byContradiction h",
            leanCheck: "theorem dneProver {p : Prop} (h : ¬¬p) : p := Classical.byContradiction h",
            visual: {
              template: "proof-board",
              scopeLabel: "Classical `byContradiction`",
              hypotheses: [
                { name: "h", type: "¬¬p" },
                { name: "hnp", type: "¬p", fresh: true }
              ],
              tactic: { name: "apply Classical.byContradiction", note: "Transforms goal `p` into `¬p → False`", active: true },
              goals: [{ expr: "False  (closed by `exact h hnp`)", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "Notice `Classical.byContradiction` transforms goal `p` into assuming `hnp : ¬p` and proving `False`.",
            durationMs: 2600,
            highlightCode: "example (p : Prop) (h : ¬¬p) : p := Classical.byContradiction fun hnp => h hnp",
            leanCheck: "example (p : Prop) (h : ¬¬p) : p := Classical.byContradiction fun hnp => h hnp",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "ax-1", label: "Classical.choice", typeBadge: "Axiom", value: "Nonempty α → α", role: "prop" },
                { id: "ax-2", label: "Classical.em", typeBadge: "Theorem", value: "p ∨ ¬p (Diaconescu)", role: "proof", highlight: true },
                { id: "ax-3", label: "byContradiction", typeBadge: "Theorem", value: "(¬p → False) → p", role: "value" }
              ],
              arrows: [
                { from: "ax-1", to: "ax-2", label: "proves" },
                { from: "ax-2", to: "ax-3", label: "proves" }
              ]
            }
          }
        ]
      }
    }
  },

  /* 7. Quantifiers and Equality — Existential Quantifier (∃ x, p x) */
  {
    id: "tpil4-dense-exists-chest",
    conceptTag: "Existentials (⟨witness, proof⟩)",
    summary:
      "A proof of `∃ x, p x` is a sealed treasure chest `⟨t, h⟩` holding TWO things: a concrete witness `t` AND a certificate `h` proving `p t`!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Quantifiers-and-Equality/",
      sectionId: "the-existential-quantifier",
      quoteExact:
        "We can use the anonymous constructor notation ⟨t, h⟩ for Exists.intro t h",
      fallbackIndex: 2
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Sealed Treasure Chest `⟨witness, certificate⟩`",
        takeaway:
          "To prove “there EXISTS a number bigger than 0,” you can't just wave your hands — put a real number (`1`) AND a proof (`1 > 0`) inside the chest `⟨1, proof⟩`!",
        steps: [
          {
            id: "b1",
            caption:
              "To unlock `∃ x : Nat, x > 0`, pack TWO items into `⟨t, h⟩`: the witness `1` + the proof `Nat.zero_lt_one`!",
            durationMs: 2900,
            highlightCode: "example : ∃ x : Nat, x > 0 := ⟨1, Nat.zero_lt_one⟩",
            leanCheck: "example : ∃ x : Nat, x > 0 := ⟨1, Nat.zero_lt_one⟩",
            funTip: "Think `⟨t, h⟩` = “Here is the item `t`, and here is its receipt `h`!”",
            visual: {
              template: "lock-and-key",
              mode: "exists-chest",
              lockTitle: "Existential Chest",
              lockExpr: "∃ x : Nat, x > 0",
              witnessValue: "x = 1",
              keys: [
                { id: "e-w", label: "1 : Nat", fitsLabel: "The concrete witness", inserted: true, role: "value" },
                { id: "e-p", label: "Nat.zero_lt_one", fitsLabel: "Certificate that 1 > 0", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "⟨1, proof⟩ SEALED ✓",
              funCaption: "A pair of (witness, proof) is literally ALL an existential proof is!"
            }
          },
          {
            id: "b2",
            caption:
              "Opening someone else's chest (`let ⟨w, hw⟩ := h`) gives you an unknown witness `w` plus its guaranteed certificate `hw`!",
            durationMs: 2800,
            highlightCode: "example (h : ∃ x : Nat, x > 0) : ∃ y : Nat, y ≥ 1 :=\n  let ⟨w, hw⟩ := h; ⟨w, hw⟩",
            leanCheck: "example (h : ∃ x : Nat, x > 0) : ∃ y : Nat, y ≥ 1 := let ⟨w, hw⟩ := h; ⟨w, hw⟩",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "ex-in",
                  label: "h : ∃ x, x > 0",
                  typeBadge: "Sealed Chest",
                  role: "prop",
                  nested: [
                    { label: "w : Nat", typeBadge: "mystery witness", role: "value" },
                    { label: "hw : w > 0", typeBadge: "guaranteed fact", role: "proof" }
                  ]
                },
                { id: "ex-out", label: "⟨w, hw⟩", typeBadge: "Re-packed Chest", value: "∃ y, y ≥ 1 ✓", role: "value", highlight: true }
              ],
              arrows: [{ from: "ex-in", to: "ex-out", label: "match ⟨w, hw⟩" }]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "`∃ x, P x` Is a Validated DTO `(value, invariantProof)`",
        takeaway:
          "Think of `⟨t, h⟩` like constructing a validated wrapper object where you MUST pass both the value `t` and a compile-time proof `h` that `t` obeys the predicate.",
        steps: [
          {
            id: "o1",
            caption:
              "You can't fake an existential — constructing `⟨x, h⟩` bundles data + invariant proof together; destructuring `let ⟨w, hw⟩ := h` unpacks both.",
            durationMs: 2800,
            highlightCode: "example : ∃ x : Nat, x + x = 8 := ⟨4, rfl⟩",
            leanCheck: "example : ∃ x : Nat, x + x = 8 := ⟨4, rfl⟩",
            visual: {
              template: "mental-bridge",
              fromLang: "OOP Validated Pair / Tuple",
              toLang: "Lean 4 `Exists` (`⟨t, h⟩`)",
              fromCode: "const res = { witness: 4, check: 4 + 4 === 8 };\nconst { witness, check } = res;",
              toCode: "example : ∃ x : Nat, x + x = 8 := ⟨4, rfl⟩\n-- unpack with: let ⟨w, hw⟩ := h",
              mappings: [
                { fromTerm: "{ witness, check }", toTerm: "⟨t, h⟩ (Exists.intro)", note: "Witness + compile-time proof", active: true },
                { fromTerm: "const { w, hw } = h", toTerm: "let ⟨w, hw⟩ := h", note: "Unpack witness inside another proof" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Try inspecting the chest `⟨4, rfl⟩` — witness `4` satisfies `4 + 4 = 8` directly!",
            durationMs: 2600,
            highlightCode: "example : ∃ x : Nat, x + x = 8 := ⟨4, rfl⟩",
            leanCheck: "example : ∃ x : Nat, x + x = 8 := ⟨4, rfl⟩",
            visual: {
              template: "lock-and-key",
              mode: "exists-chest",
              lockTitle: "Verified DTO",
              lockExpr: "∃ x : Nat, x + x = 8",
              witnessValue: "4",
              keys: [
                { id: "ow", label: "4", fitsLabel: "Witness value", inserted: true, role: "value" },
                { id: "op", label: "rfl", fitsLabel: "4 + 4 = 8 ✓", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "INVARIANT PROVED ✓"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Dependent Pair (Σ-Type) Living in `Prop`",
        takeaway:
          "`∃ x : α, p x` is a dependent pair `(x : α, p x)` where the SECOND component's type depends on the FIRST component's value — packed with `⟨t, h⟩`!",
        steps: [
          {
            id: "f1",
            caption:
              "Unlike an ordinary pair `(a, b) : A × B`, in `⟨4, rfl⟩ : ∃ x, x + x = 8` the second field's type mentions the first field (`x = 4`)!",
            durationMs: 2800,
            highlightCode: "example : ∃ x : Nat, x + x = 8 := ⟨4, rfl⟩",
            leanCheck: "example : ∃ x : Nat, x + x = 8 := ⟨4, rfl⟩",
            visual: {
              template: "dependent-dial",
              title: "DEPENDENT PAIR TYPE CHECK",
              signature: "⟨t, h⟩ : ∃ x : Nat, x + x = 8",
              inputParam: "Candidate witness t",
              cases: [
                { id: "e-4", inputValue: "t = 4", resultingType: "h must prove: 4 + 4 = 8", sampleOutput: "rfl ✓ (8 = 8!)", note: "Choosing `4` makes the required proof obligation `4 + 4 = 8`, solved by `rfl`!", role: "value", selected: true },
                { id: "e-3", inputValue: "t = 3", resultingType: "h must prove: 3 + 3 = 8", sampleOutput: "Impossible (6 ≠ 8)!", note: "Wrong witness changes the second component's type to an unprovable `6 = 8`.", role: "effect" }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Use `Exists` (`Prop`) when you only need a proof; use `Subtype` `{x // p x}` or `Sigma` `Σ x, β x` when you want to extract `x` into runtime data!",
            durationMs: 2700,
            highlightCode: "def posPair : { x : Nat // x > 0 } := ⟨1, Nat.zero_lt_one⟩",
            leanCheck: "def posPair : { x : Nat // x > 0 } := ⟨1, Nat.zero_lt_one⟩\nexample : posPair.val = 1 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "f-ex", label: "∃ x, p x : Prop", typeBadge: "Erased", value: "Eliminates into Prop only", role: "prop" },
                { id: "f-sub", label: "{ x // p x } : Type", typeBadge: "Subtype", value: "`.val` extracts x at runtime!", role: "type", highlight: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "`Exists.intro` (`⟨t, h⟩`) & `Prop`-Only Elimination",
        takeaway:
          "`Exists` is an inductive predicate in `Prop` (mirroring Coq `ex`); unpacking `⟨w, hw⟩` via `Exists.elim` or `obtain ⟨w, hw⟩ := h` requires the goal to live in `Prop`.",
        steps: [
          {
            id: "p1",
            caption:
              "`Exists.intro t h` (shorthand `⟨t, h⟩`) infers the predicate `p : α → Prop` from the expected existential goal.",
            durationMs: 2800,
            highlightCode: "example (a : Nat) : ∃ x, x = a := ⟨a, rfl⟩",
            leanCheck: "example (a : Nat) : ∃ x, x = a := ⟨a, rfl⟩",
            visual: {
              template: "proof-board",
              scopeLabel: "Existential intro & elim",
              hypotheses: [
                { name: "h", type: "∃ x : Nat, x > 0", used: true },
                { name: "w", type: "Nat", fresh: true },
                { name: "hw", type: "w > 0", fresh: true }
              ],
              tactic: { name: "rcases h with ⟨w, hw⟩; exact ⟨w, hw⟩", note: "Eliminates into Prop goal cleanly", active: true },
              goals: [{ expr: "∃ y : Nat, y > 0", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "When `p` is ambiguous, pass `Exists.intro` explicitly or annotate the expected existential type.",
            durationMs: 2600,
            highlightCode: "example : ∃ x : Nat, x + 0 = x := Exists.intro 5 rfl",
            leanCheck: "example : ∃ x : Nat, x + 0 = x := Exists.intro 5 rfl",
            visual: {
              template: "lock-and-key",
              mode: "exists-chest",
              lockTitle: "Exists.intro t h",
              lockExpr: "∃ x : Nat, x + 0 = x",
              witnessValue: "5",
              keys: [
                { id: "pw", label: "5", fitsLabel: "Witness term", inserted: true, role: "value" },
                { id: "ph", label: "rfl", fitsLabel: "p 5 proof", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "EXISTS.INTRO OK ✓"
            }
          }
        ]
      }
    }
  },

  /* 8. Quantifiers and Equality — Calculational Proofs (`calc`) */
  {
    id: "tpil4-dense-calc-chain",
    conceptTag: "Calculational Proofs (calc)",
    summary:
      "A `calc` block turns messy nested transitivity calls into a crystal-clear chain of stepping stones (`A = B = C = D`), with a mini-proof justifying every hop.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Quantifiers-and-Equality/",
      sectionId: "calculational-proofs",
      quoteExact:
        "A calculational proof is just a chain of intermediate results that are meant to be composed",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Crossing the River on Stepping Stones (`calc`)",
        takeaway:
          "Instead of one scary giant leap from left side to right side, `calc` lets you take tiny human-readable algebra hops — Lean automatically glues the whole bridge together!",
        steps: [
          {
            id: "b1",
            caption:
              "Click each stepping stone below! Each line proves just ONE tiny hop, and `calc` chains them by transitivity (`=`).",
            durationMs: 3000,
            highlightCode: "example (a b c d : Nat) (h1 : a = b) (h2 : b = c) (h3 : c = d) : a = d :=\n  calc a\n    _ = b := h1\n    _ = c := h2\n    _ = d := h3",
            leanCheck: "example (a b c d : Nat) (h1 : a = b) (h2 : b = c) (h3 : c = d) : a = d :=\n  calc a\n    _ = b := h1\n    _ = c := h2\n    _ = d := h3",
            funTip: "You can even mix `=`, `≤`, and `<` in the exact same `calc` bridge!",
            visual: {
              template: "rewrite-lens",
              title: "CALC STEPPING-STONE BRIDGE",
              goalBadge: "Prove a = d",
              promptHint: "Click each stepping stone to cross from `a` to `d`!",
              steps: [
                { id: "c0", actionLabel: "Start: a", ruleNote: "We start on the left bank at `a`.", beforeExpr: "", focusExpr: "a", afterExpr: "  (goal: reach d)", status: "start", selected: true },
                { id: "c1", actionLabel: "_ = b := h1", ruleNote: "Hop 1: `h1` bridges `a` to `b`.", beforeExpr: "a = ", focusExpr: "b", afterExpr: "", status: "rewriting" },
                { id: "c2", actionLabel: "_ = c := h2", ruleNote: "Hop 2: `h2` bridges `b` to `c`.", beforeExpr: "a = b = ", focusExpr: "c", afterExpr: "", status: "rewriting" },
                { id: "c3", actionLabel: "_ = d := h3", ruleNote: "Hop 3: `h3` reaches `d`! Lean chains `Eq.trans` automatically!", beforeExpr: "a = b = c = ", focusExpr: "d", afterExpr: " ✓", status: "proved" }
              ]
            }
          },
          {
            id: "b2",
            caption:
              "Under the hood, Lean turns your clean `calc` chain into nested `Eq.trans` calls so humans read math, not boilerplate!",
            durationMs: 2700,
            highlightCode: "-- calc desugars to: Eq.trans (Eq.trans h1 h2) h3",
            leanCheck: "example (a b c d : Nat) (h1 : a = b) (h2 : b = c) (h3 : c = d) : a = d := Eq.trans (Eq.trans h1 h2) h3",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "cb1", label: "a = b", typeBadge: "h1", role: "proof" },
                { id: "cb2", label: "b = c", typeBadge: "h2", role: "proof" },
                { id: "cb3", label: "c = d", typeBadge: "h3", role: "proof" },
                { id: "cb4", label: "a = d ✓", typeBadge: "calc result", role: "value", highlight: true }
              ],
              arrows: [
                { from: "cb1", to: "cb2", label: "trans" },
                { from: "cb2", to: "cb3", label: "trans" },
                { from: "cb3", to: "cb4", label: "=" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Fluent Method Chaining for Mathematical Proofs",
        takeaway:
          "Just like `.map().filter().reduce()` replaces ugly nested calls, `calc` chains `Eq.trans` / `Nat.le_trans` steps top-to-bottom so every intermediate state is crystal clear.",
        steps: [
          {
            id: "o1",
            caption:
              "Compare unreadable nested `Eq.trans` with a clean top-to-bottom `calc` pipeline.",
            durationMs: 2800,
            highlightCode: "calc a\n  _ = b := h1\n  _ ≤ c := h2\n  _ < d := h3",
            leanCheck: "example (a b c d : Nat) (h1 : a = b) (h2 : b ≤ c) (h3 : c < d) : a < d :=\n  calc a\n    _ = b := h1\n    _ ≤ c := h2\n    _ < d := h3",
            visual: {
              template: "mental-bridge",
              fromLang: "Nested Calls vs Fluent Pipeline",
              toLang: "Lean 4 `calc` Block",
              fromCode: "// Hard to read:\nlt_of_le_of_lt (Eq.subst h1.symm h2) h3",
              toCode: "calc a\n  _ = b := h1\n  _ ≤ c := h2\n  _ < d := h3  -- auto-synthesizes Trans!",
              mappings: [
                { fromTerm: "intermediate variable", toTerm: "_ (previous RHS)", note: "Placeholder repeats prior line's right side", active: true },
                { fromTerm: "chained combinator", toTerm: "Trans type class", note: "Combines `=`, `≤`, `<` automatically!" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Click through the mixed `=`, `≤`, `<` chain — Lean combines all three relations automatically!",
            durationMs: 2700,
            highlightCode: "calc a\n  _ = b := h1\n  _ ≤ c := h2\n  _ < d := h3",
            leanCheck: "example (x : Nat) : x + 0 < x + 2 := calc x + 0\n  _ = x := Nat.add_zero x\n  _ < x + 2 := Nat.lt_add_of_pos_right (by decide)",
            visual: {
              template: "rewrite-lens",
              title: "MIXED-RELATION CALC CHAIN",
              steps: [
                { id: "oc1", actionLabel: "x + 0", ruleNote: "Start expression.", beforeExpr: "", focusExpr: "x + 0", afterExpr: "", status: "start", selected: true },
                { id: "oc2", actionLabel: "= x", ruleNote: "By `Nat.add_zero x`.", beforeExpr: "x + 0 = ", focusExpr: "x", afterExpr: "", status: "rewriting" },
                { id: "oc3", actionLabel: "< x + 2", ruleNote: "By `Nat.lt_add_of_pos_right`: overall relation is `x + 0 < x + 2`!", beforeExpr: "x + 0 = x < ", focusExpr: "x + 2", afterExpr: " ✓", status: "proved" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Equational Reasoning Powered by the `Trans` Type Class",
        takeaway:
          "Like Agda's `begin ... ≡⟨ p ⟩ ... ∎` or Bird-Meertens equational reasoning, `calc` is syntax sugar backed by Lean's extensible `Trans r s t` type class.",
        steps: [
          {
            id: "f1",
            caption:
              "Each step in `calc` composes via `Trans.trans`, so any custom preorder or equivalence with a `Trans` instance works seamlessly in `calc`!",
            durationMs: 2800,
            highlightCode: "calc (a + b) + c\n  _ = a + (b + c) := Nat.add_assoc a b c\n  _ = a + (c + b) := by rw [Nat.add_comm b c]",
            leanCheck: "example (a b c : Nat) : (a + b) + c = a + (c + b) :=\n  calc (a + b) + c\n    _ = a + (b + c) := Nat.add_assoc a b c\n    _ = a + (c + b) := by rw [Nat.add_comm b c]",
            visual: {
              template: "rewrite-lens",
              title: "EQUATIONAL REASONING CHAIN",
              steps: [
                { id: "fc1", actionLabel: "Start", ruleNote: "Original parenthesization.", beforeExpr: "", focusExpr: "(a + b) + c", afterExpr: "", status: "start", selected: true },
                { id: "fc2", actionLabel: "Nat.add_assoc", ruleNote: "Re-associate to `a + (b + c)`.", beforeExpr: "a + ", focusExpr: "(b + c)", afterExpr: "", status: "rewriting" },
                { id: "fc3", actionLabel: "rw [add_comm]", ruleNote: "Swap inner `b + c` → `c + b` — chain proved!", beforeExpr: "a + ", focusExpr: "(c + b)", afterExpr: " ✓", status: "proved" }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Every step can use either a direct proof term OR `by rw [...]` / `by simp` tactics!",
            durationMs: 2600,
            highlightCode: "example (a b : Nat) : a + b + 0 = b + a := calc a + b + 0\n  _ = a + b := by simp\n  _ = b + a := Nat.add_comm a b",
            leanCheck: "example (a b : Nat) : a + b + 0 = b + a := calc a + b + 0\n  _ = a + b := by simp\n  _ = b + a := Nat.add_comm a b",
            visual: {
              template: "adapter-socket",
              socketName: "Trans r s t",
              socketSignature: "r a b → s b c → t a c",
              callExample: "calc step composition",
              adapters: [
                { id: "t-eq", typeName: "= then =", instanceName: "Eq.trans", behavior: "a = b → b = c → a = c", sampleResult: "a = c ✓", available: true, selected: true },
                { id: "t-le", typeName: "= then ≤", instanceName: "Trans Eq LE LE", behavior: "a = b → b ≤ c → a ≤ c", sampleResult: "a ≤ c ✓", available: true },
                { id: "t-lt", typeName: "≤ then <", instanceName: "Trans LE LT LT", behavior: "a ≤ b → b < c → a < c", sampleResult: "a < c ✓", available: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Structured `calc` Chains (Isabelle Isar `also have` / Agda `≡⟨⟩`)",
        takeaway:
          "`calc` is Lean's native structured calculational proof syntax, resolving heterogeneous transitivity (`=`, `≤`, `<`, `∣`) automatically via the `Trans` class.",
        steps: [
          {
            id: "p1",
            caption:
              "Each indented `_ op rhs := proof` line is checked independently and combined with `Trans.trans` into the final goal.",
            durationMs: 2800,
            highlightCode: "example (a b c : Nat) (h1 : a ≤ b) (h2 : b < c) : a < c :=\n  calc a\n    _ ≤ b := h1\n    _ < c := h2",
            leanCheck: "example (a b c : Nat) (h1 : a ≤ b) (h2 : b < c) : a < c := calc a\n  _ ≤ b := h1\n  _ < c := h2",
            visual: {
              template: "rewrite-lens",
              title: "HETEROGENEOUS TRANSITIVITY",
              goalBadge: "a < c",
              steps: [
                { id: "pc1", actionLabel: "a ≤ b", ruleNote: "Justified by `h1`.", beforeExpr: "", focusExpr: "a ≤ b", afterExpr: "", status: "start", selected: true },
                { id: "pc2", actionLabel: "b < c", ruleNote: "Justified by `h2`; `Trans.trans` yields `a < c`!", beforeExpr: "a ≤ b < c  ⟹  ", focusExpr: "a < c", afterExpr: " ✓", status: "proved" }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "Combining `calc` with `by rw` and `by simp` makes long algebraic proofs self-documenting and resilient to library refactors.",
            durationMs: 2600,
            highlightCode: "example (x : Nat) : (x + 0) * 1 = x := calc (x + 0) * 1\n  _ = x * 1 := by rw [Nat.add_zero]\n  _ = x := Nat.mul_one x",
            leanCheck: "example (x : Nat) : (x + 0) * 1 = x := calc (x + 0) * 1\n  _ = x * 1 := by rw [Nat.add_zero]\n  _ = x := Nat.mul_one x",
            visual: {
              template: "proof-board",
              scopeLabel: "calc tactic mode",
              hypotheses: [{ name: "x", type: "Nat" }],
              tactic: { name: "calc ...", note: "Checks each sub-equation, chains via Trans", active: true },
              goals: [{ expr: "(x + 0) * 1 = x", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* 9. Tactics — Rewriting (`rw`) */
  {
    id: "tpil4-dense-rw-surgical",
    conceptTag: "Surgical Rewriting (rw)",
    summary:
      "`rw [h]` is Lean's surgical find-and-replace: given `h : A = B`, it replaces `A` with `B` in the goal (and `rw [← h]` replaces backwards `B → A`!).",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Tactics/",
      sectionId: "rewriting",
      quoteExact:
        "The rw tactic provides a basic mechanism for applying substitutions to goals and hypotheses",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Surgical Find-and-Replace (`rw [h]` & Reverse `rw [← h]`)",
        takeaway:
          "`rw [h]` finds the left side of `h` in your goal and swaps in the right side — then automatically checks if both sides are now identical (`rfl`)!",
        steps: [
          {
            id: "b1",
            caption:
              "Click each `rw` pill to watch `f k = 0` morph step-by-step until both sides read `0 = 0`!",
            durationMs: 3000,
            highlightCode: "example (f : Nat → Nat) (k : Nat) (h₁ : f 0 = 0) (h₂ : k = 0) : f k = 0 := by\n  rw [h₂, h₁]",
            leanCheck: "example (f : Nat → Nat) (k : Nat) (h₁ : f 0 = 0) (h₂ : k = 0) : f k = 0 := by\n  rw [h₂, h₁]",
            funTip: "Need to replace right-to-left instead? Add a left arrow: `rw [← h]`!",
            visual: {
              template: "rewrite-lens",
              title: "SURGICAL RW MICROSCOPE",
              goalBadge: "Goal: f k = 0",
              promptHint: "Click each `rw` button to perform the swap!",
              steps: [
                { id: "r0", actionLabel: "Start", ruleNote: "Goal is `f k = 0`. Notice `h₂ : k = 0` matches `k`!", beforeExpr: "f ", focusExpr: "k", afterExpr: " = 0", status: "start", selected: true },
                { id: "r1", actionLabel: "rw [h₂]", ruleNote: "Swaps `k` → `0`! Now the goal reads `f 0 = 0`, matching `h₁`!", beforeExpr: "", focusExpr: "f 0", afterExpr: " = 0", status: "rewriting" },
                { id: "r2", actionLabel: "rw [h₁]", ruleNote: "Swaps `f 0` → `0` giving `0 = 0`, and `rw` auto-closes by `rfl`!", beforeExpr: "", focusExpr: "0 = 0", afterExpr: " ✓", status: "proved" }
              ]
            }
          },
          {
            id: "b2",
            caption:
              "You can also run `rw [h] at hyp` to edit a hypothesis instead of the goal!",
            durationMs: 2700,
            highlightCode: "example (a b c : Nat) (h1 : a = b) (h2 : a + c = 10) : b + c = 10 := by\n  rw [h1] at h2; exact h2",
            leanCheck: "example (a b c : Nat) (h1 : a = b) (h2 : a + c = 10) : b + c = 10 := by\n  rw [h1] at h2; exact h2",
            visual: {
              template: "proof-board",
              scopeLabel: "Targeted rewrite (`at h2`)",
              hypotheses: [
                { name: "h1", type: "a = b", used: true },
                { name: "h2", type: "b + c = 10  (was a + c = 10)", fresh: true }
              ],
              tactic: { name: "rw [h1] at h2", note: "Rewrites INSIDE hypothesis h2!", active: true },
              goals: [{ expr: "b + c = 10  (closed by `exact h2`)", status: "solved" }]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Type-Safe Refactoring: `rw [h]` vs `rw [← h]`",
        takeaway:
          "Think of `rw [h]` as an IDE “Inline / Replace All Matching Expressions” refactor that only permits provably equal substitutions!",
        steps: [
          {
            id: "o1",
            caption:
              "Every `rw [h]` takes an equality proof `lhs = rhs` and replaces `lhs` with `rhs` — and `← h` runs the exact inverse refactor (`rhs` → `lhs`).",
            durationMs: 2800,
            highlightCode: "example (x y : Nat) (h : x = y) : y + 1 = x + 1 := by\n  rw [← h]",
            leanCheck: "example (x y : Nat) (h : x = y) : y + 1 = x + 1 := by rw [← h]",
            visual: {
              template: "rewrite-lens",
              title: "REVERSE REWRITE (`← h`)",
              goalBadge: "h : x = y",
              steps: [
                { id: "or0", actionLabel: "Goal", ruleNote: "Goal has `y` on the left, while `h` is oriented `x = y`.", beforeExpr: "", focusExpr: "y", afterExpr: " + 1 = x + 1", status: "start", selected: true },
                { id: "or1", actionLabel: "rw [← h]", ruleNote: "`←` flips `h` to replace `y` with `x` → `x + 1 = x + 1`!", beforeExpr: "", focusExpr: "x + 1 = x + 1", afterExpr: " ✓", status: "proved" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Chaining `rw [h1, h2]` runs each rewrite sequentially and auto-finishes if the final goal is reflexive.",
            durationMs: 2600,
            highlightCode: "example (f : Nat → Nat) (k : Nat) (h1 : f 0 = 0) (h2 : k = 0) : f k = 0 := by rw [h2, h1]",
            leanCheck: "example (f : Nat → Nat) (k : Nat) (h1 : f 0 = 0) (h2 : k = 0) : f k = 0 := by rw [h2, h1]",
            visual: {
              template: "mental-bridge",
              fromLang: "IDE Refactor",
              toLang: "Lean 4 `rw`",
              fromCode: "replace(goal, from: lhs, to: rhs)\n// manual check that both are equal",
              toCode: "rw [h]       -- lhs → rhs (+ auto rfl!)\nrw [← h]     -- rhs → lhs",
              mappings: [
                { fromTerm: "Replace forward", toTerm: "rw [h]", note: "Uses `h : a = b` left-to-right", active: true },
                { fromTerm: "Replace backward", toTerm: "rw [← h]", note: "Uses `h : a = b` right-to-left" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "One-Step Equational Substitution Powered by `Eq.rec`",
        takeaway:
          "Under the hood, `rw [h]` builds a motive `fun z => ... z ...` and applies `Eq.subst` / `Eq.rec`, then tries `rfl` automatically!",
        steps: [
          {
            id: "f1",
            caption:
              "You specify WHICH exact equation fires and in WHICH direction (`h` vs `← h`), keeping rewriting 100% deterministic.",
            durationMs: 2800,
            highlightCode: "example (a b : Nat) (h : a = b) : a + a = b + b := by rw [h]",
            leanCheck: "example (a b : Nat) (h : a = b) : a + a = b + b := by rw [h]",
            visual: {
              template: "rewrite-lens",
              title: "DETERMINISTIC SUBSTITUTION",
              steps: [
                { id: "fr0", actionLabel: "Before", ruleNote: "Both occurrences of `a` match `h : a = b`.", beforeExpr: "", focusExpr: "a + a", afterExpr: " = b + b", status: "start", selected: true },
                { id: "fr1", actionLabel: "rw [h]", ruleNote: "Substitutes `a ↦ b` simultaneously via `Eq.subst`, then closes by `rfl`!", beforeExpr: "", focusExpr: "b + b = b + b", afterExpr: " ✓", status: "proved" }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Every `rw [h]` call synthesizes the underlying `Eq.mp` / `Eq.mpr` proof term automatically.",
            durationMs: 2600,
            highlightCode: "example (a b : Nat) (h : a = b) : a + 1 = b + 1 := h ▸ rfl",
            leanCheck: "example (a b : Nat) (h : a = b) : a + 1 = b + 1 := h ▸ rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "rw-1", label: "rw [h]", typeBadge: "Tactic", value: "Finds matching subterm", role: "type" },
                { id: "rw-2", label: "Eq.rec / Eq.subst", typeBadge: "Kernel Term", value: "Guaranteed sound proof", role: "proof", highlight: true }
              ],
              arrows: [{ from: "rw-1", to: "rw-2", label: "elaborates to" }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "`rw` (Auto-`rfl`) vs `rewrite` (No Auto-`rfl`)",
        takeaway:
          "Lean's `rw [h₁, h₂]` behaves like Coq's `rewrite` followed by `try reflexivity`, supporting `← h` for right-to-left and `at h₁ ⊢` / `at *` for hypotheses.",
        steps: [
          {
            id: "p1",
            caption:
              "Use `rw` when you want automatic `rfl` closure; use `rewrite` if you want to inspect the intermediate reflexive goal without closing it.",
            durationMs: 2800,
            highlightCode: "example (x y : Nat) (h : x = y) : x + 0 = y := by\n  rw [h, Nat.add_zero]",
            leanCheck: "example (x y : Nat) (h : x = y) : x + 0 = y := by rw [h, Nat.add_zero]",
            visual: {
              template: "rewrite-lens",
              title: "SEQUENTIAL RW LIST",
              steps: [
                { id: "pr0", actionLabel: "Goal", ruleNote: "Original goal.", beforeExpr: "", focusExpr: "x", afterExpr: " + 0 = y", status: "start", selected: true },
                { id: "pr1", actionLabel: "rw [h]", ruleNote: "Rewrites `x` → `y`.", beforeExpr: "", focusExpr: "y + 0", afterExpr: " = y", status: "rewriting" },
                { id: "pr2", actionLabel: "rw [Nat.add_zero]", ruleNote: "Rewrites `y + 0` → `y`, auto-closed by `rfl`!", beforeExpr: "", focusExpr: "y = y", afterExpr: " ✓", status: "proved" }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "`rw` also accepts `Iff` (`↔`) lemmas seamlessly, rewriting propositions inside logical goals!",
            durationMs: 2600,
            highlightCode: "example (p q : Prop) (h : p ↔ q) (hp : p) : q := by rw [← h]; exact hp",
            leanCheck: "example (p q : Prop) (h : p ↔ q) (hp : p) : q := by rw [← h]; exact hp",
            visual: {
              template: "proof-board",
              scopeLabel: "Propositional `rw` via `propext`",
              hypotheses: [
                { name: "h", type: "p ↔ q", used: true },
                { name: "hp", type: "p", used: true }
              ],
              tactic: { name: "rw [← h]; exact hp", note: "Rewrites `q` to `p` using Iff!", active: true },
              goals: [{ expr: "q", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* 10. Tactics — Using the Simplifier (`simp`) */
  {
    id: "tpil4-dense-simp-vacuum",
    conceptTag: "The Simplifier (simp)",
    summary:
      "`rw` is a scalpel (one exact rule you name); `simp` is a robot vacuum that sweeps through your goal applying hundreds of `@[simp]` cleanup lemmas automatically!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Tactics/",
      sectionId: "using-the-simplifier",
      quoteExact:
        "Whereas rw is designed as a surgical tool for manipulating a goal, the simplifier offers a more powerful form of automation.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Scalpel (`rw`) vs Robot Cleanup Vacuum (`simp`)",
        takeaway:
          "Instead of manually naming `add_zero`, `mul_one`, and `zero_add` one by one, `simp` sweeps away EVERY tagged cleanup identity in one shot!",
        steps: [
          {
            id: "b1",
            caption:
              "Click through `simp`'s sweep! Watch `(x + 0) * 1 + 0` shrink all the way down to `x = x` automatically!",
            durationMs: 3000,
            highlightCode: "example (x : Nat) : (x + 0) * 1 + 0 = x := by simp",
            leanCheck: "example (x : Nat) : (x + 0) * 1 + 0 = x := by simp",
            funTip: "You can hand `simp` extra clues too: `simp [h1, myDef]` or `simp at *`!",
            visual: {
              template: "rewrite-lens",
              title: "SIMP ROBOT VACUUM SWEEP",
              goalBadge: "by simp",
              promptHint: "Click each sweep pass to watch clutter vanish!",
              steps: [
                { id: "sp0", actionLabel: "Cluttered Goal", ruleNote: "Lots of `+ 0` and `* 1` junk everywhere!", beforeExpr: "", focusExpr: "(x + 0) * 1 + 0", afterExpr: " = x", status: "start", selected: true },
                { id: "sp1", actionLabel: "@[simp] add_zero", ruleNote: "Sweeps `x + 0 ↦ x` and `_ + 0 ↦ _`.", beforeExpr: "", focusExpr: "x * 1", afterExpr: " = x", status: "rewriting" },
                { id: "sp2", actionLabel: "@[simp] mul_one", ruleNote: "Sweeps `x * 1 ↦ x` → `x = x` — closed automatically!", beforeExpr: "", focusExpr: "x = x", afterExpr: " ✓", status: "proved" }
              ]
            }
          },
          {
            id: "b2",
            caption:
              "Add `simp [h]` to include your own local facts in the vacuum bag, or `simp at *` to clean hypotheses AND goal together!",
            durationMs: 2800,
            highlightCode: "example (x y : Nat) (h : x = 0) : x + y + 0 = y := by simp [h]",
            leanCheck: "example (x y : Nat) (h : x = 0) : x + y + 0 = y := by simp [h]",
            visual: {
              template: "proof-board",
              scopeLabel: "simp [h]",
              hypotheses: [{ name: "h", type: "x = 0", used: true }],
              tactic: { name: "simp [h]", note: "Applies `h` + Nat.zero_add + Nat.add_zero!", active: true },
              goals: [{ expr: "x + y + 0 = y", status: "solved" }]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compiler Constant-Folder & Optimizer Pass for Proofs",
        takeaway:
          "`simp` acts like an AST optimizer pass running a bottom-up library of `@[simp]` rewrite rules (`x + 0 → x`, `[a].length → 1`, `true && b → b`) until fixed point!",
        steps: [
          {
            id: "o1",
            caption:
              "Every library theorem marked `@[simp]` registers itself as an optimizer rule oriented from complex → simple.",
            durationMs: 2800,
            highlightCode: "example (xs : List Nat) : (xs ++ []).length + 0 = xs.length := by simp",
            leanCheck: "example (xs : List Nat) : (xs ++ []).length + 0 = xs.length := by simp",
            visual: {
              template: "mental-bridge",
              fromLang: "Compiler Optimizer Pass",
              toLang: "Lean 4 `simp` Engine",
              fromCode: "// AST peephole pass:\n// x + 0 => x, x * 1 => x, xs.concat([]) => xs",
              toCode: "by simp\n-- runs all @[simp] rules bottom-up to normal form!",
              mappings: [
                { fromTerm: "Peephole rule table", toTerm: "@[simp] lemma set", note: "Extensible library of simplifying equations", active: true },
                { fromTerm: "Custom pass rules", toTerm: "simp [myLemma, myDef]", note: "Adds local equations & definitions to this sweep" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Watch `simp` fold `(xs ++ []).length + 0` directly to `xs.length`.",
            durationMs: 2600,
            highlightCode: "example (xs : List Nat) : (xs ++ []).length + 0 = xs.length := by simp",
            leanCheck: "example (xs : List Nat) : (xs ++ []).length + 0 = xs.length := by simp",
            visual: {
              template: "rewrite-lens",
              title: "AST SIMPLIFICATION PASS",
              steps: [
                { id: "os0", actionLabel: "Input AST", ruleNote: "Contains `++ []` and `+ 0`.", beforeExpr: "", focusExpr: "(xs ++ []).length + 0", afterExpr: " = xs.length", status: "start", selected: true },
                { id: "os1", actionLabel: "simp pass", ruleNote: "Folds `xs ++ [] ↦ xs` and `_ + 0 ↦ _`.", beforeExpr: "", focusExpr: "xs.length = xs.length", afterExpr: " ✓", status: "proved" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Confluent Term Rewriting System (`@[simp]` Normal Forms)",
        takeaway:
          "`simp` traverses expressions bottom-up, reducing every subterm using the global `@[simp]` rewrite set (plus local `[...]` extras) to a canonical normal form.",
        steps: [
          {
            id: "f1",
            caption:
              "You can even teach `simp` your OWN algebraic laws by tagging lemmas with `@[simp]` — always orienting them toward simpler normal forms so it never loops!",
            durationMs: 2800,
            highlightCode: "example (a : Bool) : (true && a) || false = a := by simp",
            leanCheck: "example (a : Bool) : (true && a) || false = a := by simp",
            visual: {
              template: "rewrite-lens",
              title: "BOTTOM-UP NORMALIZATION",
              steps: [
                { id: "fs0", actionLabel: "Start", ruleNote: "Boolean expression with identity constants.", beforeExpr: "", focusExpr: "(true && a) || false", afterExpr: " = a", status: "start", selected: true },
                { id: "fs1", actionLabel: "Bool.true_and", ruleNote: "Inner subterm reduces first: `true && a ↦ a`.", beforeExpr: "", focusExpr: "a || false", afterExpr: " = a", status: "rewriting" },
                { id: "fs2", actionLabel: "Bool.or_false", ruleNote: "Outer subterm reduces: `a || false ↦ a`!", beforeExpr: "", focusExpr: "a = a", afterExpr: " ✓", status: "proved" }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Use `simp only [rule1, rule2]` for fast, rock-solid proofs immune to future library `@[simp]` changes!",
            durationMs: 2600,
            highlightCode: "example (x : Nat) : x + 0 = x := by simp only [Nat.add_zero]",
            leanCheck: "example (x : Nat) : x + 0 = x := by simp only [Nat.add_zero]",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "s-all", label: "simp", typeBadge: "Exploration", value: "Uses entire @[simp] database", role: "type" },
                { id: "s-only", label: "simp only [...]", typeBadge: "Production", value: "Exact whitelist — ultra fast!", role: "value", highlight: true }
              ],
              callout: "Pro tip: `simp?` prints the exact `simp only [...]` call for you!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Contextual Term Rewriting (`simp`, `simp only`, `simp at *`)",
        takeaway:
          "Lean's `simp` mirrors Isabelle's `simp` (more automated than Coq's `autorewrite`), performing conditional, contextual bottom-up rewriting with congruence lemmas.",
        steps: [
          {
            id: "p1",
            caption:
              "Notice `simp [h1, ← h2] at h3 ⊢` supports reversed rewrites, definition unfolding, and wildcard context simplification (`at *`).",
            durationMs: 2800,
            highlightCode: "example (x y : Nat) (h : x + 0 = y) : y + 0 = x := by simp at h ⊢; exact h.symm",
            leanCheck: "example (x y : Nat) (h : x + 0 = y) : y + 0 = x := by simp at h ⊢; exact h.symm",
            visual: {
              template: "proof-board",
              scopeLabel: "simp at h ⊢",
              hypotheses: [{ name: "h", type: "x = y  (was x + 0 = y)", fresh: true }],
              tactic: { name: "simp at h ⊢; exact h.symm", note: "Simplifies both hypothesis and goal!", active: true },
              goals: [{ expr: "y = x", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "Use `simp?` during interactive development to squeeze slow global `simp` calls into deterministic `simp only [...]` calls.",
            durationMs: 2600,
            highlightCode: "example (xs : List Nat) : (xs ++ []).reverse = xs.reverse := by simp only [List.append_nil]",
            leanCheck: "example (xs : List Nat) : (xs ++ []).reverse = xs.reverse := by simp only [List.append_nil]",
            visual: {
              template: "rewrite-lens",
              title: "CONGRUENCE REWRITING INSIDE `reverse`",
              steps: [
                { id: "ps0", actionLabel: "Before", ruleNote: "`simp` descends inside `List.reverse` automatically via congruence!", beforeExpr: "(", focusExpr: "xs ++ []", afterExpr: ").reverse = xs.reverse", status: "start", selected: true },
                { id: "ps1", actionLabel: "List.append_nil", ruleNote: "Rewrites under binder/function cleanly to `rfl`!", beforeExpr: "", focusExpr: "xs.reverse = xs.reverse", afterExpr: " ✓", status: "proved" }
              ]
            }
          }
        ]
      }
    }
  },

  /* 11. Inductive Types — Inductively Defined Propositions (And, Or, Exists in Prop) */
  {
    id: "tpil4-dense-inductive-props",
    conceptTag: "Inductive Propositions",
    summary:
      "Even `True`, `False`, `And`, `Or`, and `Exists` are NOT hardcoded magic — they are just ordinary `inductive` types living in the `Prop` universe!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Inductive-Types/",
      sectionId: "inductively-defined-propositions",
      quoteExact:
        "Inductively defined types can live in any type universe, including the bottom-most one, Prop.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Logic Built From LEGO Bricks (`inductive ... : Prop`)",
        takeaway:
          "Every logical rule is just an `inductive` blueprint! Zero constructors = `False` (impossible). One empty constructor = `True` (always easy). Two constructors = `Or` (pick a door)!",
        steps: [
          {
            id: "b1",
            caption:
              "Look! The EXACT same `inductive` keyword that builds `Bool` and `List` builds ALL of logic when you put `: Prop` at the end!",
            durationMs: 3000,
            highlightCode: "inductive MyFalse : Prop        -- 0 ways to build it!\ninductive MyTrue  : Prop | intro -- 1 free way!\ninductive MyOr (a b : Prop) : Prop | inl (h : a) | inr (h : b)",
            leanCheck: "inductive MyFalse : Prop\ninductive MyTrue : Prop | intro\nexample : MyTrue := MyTrue.intro",
            funTip: "Think: each constructor of an `inductive ... : Prop` is a LEGAL WAY TO PROVE IT!",
            visual: {
              template: "dependent-dial",
              title: "LOGIC = INDUCTIVE BLUEPRINTS",
              signature: "inductive LogicBrick : Prop",
              inputParam: "Inspect Logical Brick",
              promptHint: "Click each logical brick to see its exact constructors!",
              cases: [
                { id: "ip-f", inputValue: "False", inputBadge: "0 ctors", resultingType: "inductive False : Prop", sampleOutput: "(none — impossible to build!)", note: "0 constructors = zero ways to prove it!", role: "effect", selected: true },
                { id: "ip-t", inputValue: "True", inputBadge: "1 ctor", resultingType: "inductive True : Prop | intro", sampleOutput: "True.intro", note: "1 free constructor = trivially provable anytime!", role: "value" },
                { id: "ip-a", inputValue: "And a b", inputBadge: "1 pair ctor", resultingType: "| intro (left : a) (right : b)", sampleOutput: "And.intro ha hb", note: "Needs BOTH pieces to construct!", role: "proof" },
                { id: "ip-o", inputValue: "Or a b", inputBadge: "2 ctors", resultingType: "| inl (h : a) | inr (h : b)", sampleOutput: "Or.inl ha  or  Or.inr hb", note: "Either constructor works!", role: "type" }
              ]
            }
          },
          {
            id: "b2",
            caption:
              "You can define your OWN inductive facts too — like `IsEven n` (0 is even, and if `n` is even then `n + 2` is even)!",
            durationMs: 2900,
            highlightCode: "inductive IsEven : Nat → Prop\n  | zero : IsEven 0\n  | step {n} : IsEven n → IsEven (n + 2)\nexample : IsEven 4 := .step (.step .zero)",
            leanCheck: "inductive IsEven : Nat → Prop\n  | zero : IsEven 0\n  | step {n} : IsEven n → IsEven (n + 2)\nexample : IsEven 4 := .step (.step .zero)",
            visual: {
              template: "inductive-tree",
              rootLabel: "IsEven 4 : Prop",
              rootType: "Built from 2 rules only!",
              branches: [
                { ctor: "IsEven.zero", payload: "Base proof", result: "IsEven 0 ✓", active: true, role: "value" },
                { ctor: "IsEven.step", payload: "IsEven n → IsEven (n + 2)", result: "0 → 2 → 4 ✓", active: true, role: "proof" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Inference Rules as Sealed Proof-Tree Classes",
        takeaway:
          "Declaring an `inductive P : Prop` is like defining a sealed set of factory constructors: the ONLY way to hold a proof of `P` is by chaining those approved constructors!",
        steps: [
          {
            id: "o1",
            caption:
              "Every constructor is an approved inference rule; pattern matching inspects which rule created the proof.",
            durationMs: 2800,
            highlightCode: "inductive IsEven : Nat → Prop\n  | zero : IsEven 0\n  | step {n} : IsEven n → IsEven (n + 2)",
            leanCheck: "inductive IsEvenOop : Nat → Prop | zero : IsEvenOop 0 | step {n} : IsEvenOop n → IsEvenOop (n + 2)\nexample : IsEvenOop 2 := .step .zero",
            visual: {
              template: "mental-bridge",
              fromLang: "Sealed Class Hierarchy",
              toLang: "Lean `inductive ... : Prop`",
              fromCode: "sealed interface EvenProof {}\nclass ZeroEven implements EvenProof {}\nclass StepEven(prev: EvenProof) implements EvenProof {}",
              toCode: "inductive IsEven : Nat → Prop\n  | zero : IsEven 0\n  | step {n} : IsEven n → IsEven (n + 2)",
              mappings: [
                { fromTerm: "Constructor / factory", toTerm: "Introduction rule", note: "Only valid ways to build evidence", active: true },
                { fromTerm: "Exhaustive switch", toTerm: "Elimination / induction", note: "Case-analyze how the proof was built" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Even `True`, `False`, `And`, `Or`, and `Eq` are just built-in sealed `inductive` types!",
            durationMs: 2600,
            highlightCode: "example : True := True.intro",
            leanCheck: "example : True := True.intro",
            visual: {
              template: "dependent-dial",
              title: "BUILT-IN LOGIC AS SEALED TYPES",
              signature: "inductive ... : Prop",
              inputParam: "Connective",
              cases: [
                { id: "oi-f", inputValue: "False", resultingType: "0 subclasses (uninstantiable)", sampleOutput: "Impossible!", note: "Sealed interface with zero implementations.", role: "effect", selected: true },
                { id: "oi-a", inputValue: "And a b", resultingType: "1 pair class (a, b)", sampleOutput: "⟨ha, hb⟩", note: "Product struct in `Prop`.", role: "proof" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "GADTs in `Prop`: Every Logical Connective Is Just an ADT!",
        takeaway:
          "Lean's kernel doesn't even hardcode `∧`, `∨`, `∃`, or `=` as axioms — every single one is an ordinary indexed inductive family (GADT) targeting `Prop`!",
        steps: [
          {
            id: "f1",
            caption:
              "Even equality `Eq` is a 1-constructor GADT (`Eq.refl : Eq a a`), and `Exists` is a GADT packing a witness + proof!",
            durationMs: 2800,
            highlightCode: "inductive MyEq {α : Type} (a : α) : α → Prop\n  | refl : MyEq a a",
            leanCheck: "inductive MyEq {α : Type} (a : α) : α → Prop | refl : MyEq a a\nexample : MyEq 5 (2 + 3) := MyEq.refl",
            visual: {
              template: "curry-howard",
              leftTitle: "ADT in Type",
              rightTitle: "Inductive Prop",
              rows: [
                { leftCode: "Empty / Unit", leftLabel: "0 / 1 ctor", rightCode: "False / True", rightLabel: "0 / 1 ctor", active: true },
                { leftCode: "Prod / Sum", leftLabel: "Pair / Either", rightCode: "And / Or", rightLabel: "∧ / ∨" },
                { leftCode: "Sigma (Σ)", leftLabel: "Dep pair", rightCode: "Exists (∃)", rightLabel: "Existential", active: true }
              ],
              bridgeLabel: "ONE inductive mechanism powers data AND logic!",
              unified: true
            }
          },
          {
            id: "f2",
            caption:
              "Inspect how `False`, `True`, `And`, and `Or` differ ONLY by constructor count!",
            durationMs: 2600,
            highlightCode: "example : True ∧ (1 = 1) := ⟨True.intro, rfl⟩",
            leanCheck: "example : True ∧ (1 = 1) := ⟨True.intro, rfl⟩",
            visual: {
              template: "dependent-dial",
              title: "CONSTRUCTOR COUNT DEFINES LOGIC",
              signature: "inductive C : Prop",
              inputParam: "Connective",
              cases: [
                { id: "fi-0", inputValue: "False", resultingType: "0 constructors", sampleOutput: "Initial object in Prop", note: "Eliminates to anything.", role: "effect", selected: true },
                { id: "fi-1", inputValue: "True", resultingType: "1 nullary ctor", sampleOutput: "Terminal object in Prop", note: "Trivially inhabited by `True.intro`.", role: "value" },
                { id: "fi-2", inputValue: "Or a b", resultingType: "2 unary ctors", sampleOutput: "Coproduct in Prop", note: "Small elimination into `Prop` only.", role: "type" }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Impredicative `Prop` & Subsingleton Elimination",
        takeaway:
          "Inductive families in `Prop` are subject to Lean's elimination rule: types with >1 constructor (like `Or`) or non-`Prop` fields (like `Exists`) eliminate into `Prop` only, while `False`, `Eq`, and `Acc` are subsingletons that can eliminate into `Type`!",
        steps: [
          {
            id: "p1",
            caption:
              "Subsingleton elimination explains WHY `False.elim` and `Eq.rec` can compute `Type`-level data while `Or.elim` and `Exists.elim` cannot!",
            durationMs: 2900,
            highlightCode: "example (h : False) : Nat := False.elim h  -- OK: subsingleton!",
            leanCheck: "example (h : False) : Nat := False.elim h",
            visual: {
              template: "dependent-dial",
              title: "ELIMINATION INTO `TYPE` (LARGE ELIM)",
              signature: "C : Prop → Sort u",
              inputParam: "Inductive Prop",
              cases: [
                { id: "pi-eq", inputValue: "False / Eq / Acc", inputBadge: "subsingleton", resultingType: "Eliminates into Type & Prop ✓", sampleOutput: "Acc.rec drives well-founded recursion!", note: "≤1 constructor whose non-index fields are all `Prop` → safe for large elim!", role: "value", selected: true },
                { id: "pi-or", inputValue: "Or / Exists", inputBadge: "Prop-only", resultingType: "Eliminates into Prop ONLY", sampleOutput: "Preserves proof irrelevance", note: "Eliminating into `Type` would violate proof irrelevance (`h1 = h2`).", role: "prop" }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "Every inductive `Prop` automatically generates its own recursor (`MyProp.rec`) inside Lean's kernel.",
            durationMs: 2600,
            highlightCode: "inductive Even : Nat → Prop | zero : Even 0 | step {n} : Even n → Even (n + 2)",
            leanCheck: "inductive EvenP : Nat → Prop | zero : EvenP 0 | step {n} : EvenP n → EvenP (n + 2)\nexample : EvenP 6 := .step (.step (.step .zero))",
            visual: {
              template: "inductive-tree",
              rootLabel: "EvenP.rec",
              rootType: "Kernel-generated rule induction",
              branches: [
                { ctor: "zero", payload: "Base case P 0", result: "motive 0 .zero", active: true, role: "value" },
                { ctor: "step h ih", payload: "Step P n → P (n+2)", result: "motive (n+2) (.step h)", active: true, role: "proof" }
              ]
            }
          }
        ]
      }
    }
  },

  /* 12. Induction and Recursion — Well-Founded Recursion (`Acc` & `termination_by`) */
  {
    id: "tpil4-dense-well-founded",
    conceptTag: "Well-Founded Recursion",
    summary:
      "When recursion doesn't just peel off `n + 1 → n` (like `div (x - y) y`), Lean proves termination by climbing down a staircase (`termination_by`) that can NEVER go down forever!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Induction-and-Recursion/",
      sectionId: "well-founded-recursion-and-induction",
      quoteExact:
        "When structural recursion cannot be used, we can prove termination using well-founded recursion.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Staircase That MUST Hit the Ground Floor!",
        takeaway:
          "Natural numbers stop at `0` — you can NEVER step strictly down forever! If every recursive call steps to a strictly smaller `Nat` (like `x - y < x`), Lean KNOWS your function must finish!",
        steps: [
          {
            id: "b1",
            caption:
              "Division by repeated subtraction (`10 → 7 → 4 → 1`) skips steps (`x - y`), so it's NOT `n + 1 → n`. Click ▶ Push Base to see the shrinking staircase guarantee termination!",
            durationMs: 3000,
            highlightCode: "def myDiv (x y : Nat) : Nat :=\n  if h : 0 < y ∧ y ≤ x then myDiv (x - y) y + 1 else 0\ntermination_by x",
            leanCheck: "def myDiv (x y : Nat) : Nat :=\n  if h : 0 < y ∧ y ≤ x then myDiv (x - y) y + 1 else 0\ntermination_by x\n#eval myDiv 10 3",
            funTip: "`termination_by x` tells Lean: “Watch `x`! It gets strictly smaller on every call!”",
            visual: {
              template: "domino-chain",
              title: "WELL-FOUNDED SHRINKING STAIRCASE (x = 10, y = 3)",
              baseLabel: "Ground floor (< 3)",
              stepRule: "x - y < x (strictly smaller!)",
              dominoes: [
                { label: "x = 1", note: "base → 0", fallen: true, highlight: true },
                { label: "x = 4", note: "4 - 3 = 1", fallen: true },
                { label: "x = 7", note: "7 - 3 = 4", fallen: true },
                { label: "x = 10", note: "10 - 3 = 7", fallen: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          },
          {
            id: "b2",
            caption:
              "Break the `0 < y` check (`y = 0`) and `x - 0 = x` stops shrinking — Lean catches the infinite loop at compile time!",
            durationMs: 2800,
            highlightCode: "-- If y = 0, x - 0 is NOT < x, so Lean rejects infinite recursion!",
            leanCheck: "example (x y : Nat) (h1 : 0 < y) (h2 : y ≤ x) : x - y < x := Nat.sub_lt (Nat.lt_of_lt_of_le h1 h2) h1",
            visual: {
              template: "domino-chain",
              title: "IF y = 0, STAIRCASE STOPS SHRINKING!",
              baseLabel: "Stuck at x",
              stepRule: "x - 0 = x (NOT smaller!)",
              dominoes: [
                { label: "x = 10", note: "calls 10", fallen: false, highlight: true },
                { label: "x = 10", note: "calls 10", fallen: false },
                { label: "x = 10", note: "∞ loop!", fallen: false }
              ],
              baseProved: false,
              stepProved: false,
              interactive: true
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compile-Time Loop Variant (`termination_by`) Prevents Infinite Loops",
        takeaway:
          "In Java/Python, `while (x >= y) x -= y;` silently hangs forever if you forget `y > 0`. Lean requires a strictly decreasing `Nat` variant (`termination_by`) proved at compile time!",
        steps: [
          {
            id: "o1",
            caption:
              "Specify the decreasing metric with `termination_by`; Lean automatically proves `x - y < x` using the `if h : 0 < y ∧ y ≤ x` guard!",
            durationMs: 2900,
            highlightCode: "def myDiv (x y : Nat) : Nat :=\n  if h : 0 < y ∧ y ≤ x then myDiv (x - y) y + 1 else 0\ntermination_by x",
            leanCheck: "def myDivOop (x y : Nat) : Nat := if h : 0 < y ∧ y ≤ x then myDivOop (x - y) y + 1 else 0\ntermination_by x\n#eval myDivOop 9 3",
            visual: {
              template: "mental-bridge",
              fromLang: "Imperative Loop (No Check)",
              toLang: "Lean 4 `termination_by`",
              fromCode: "int div(int x, int y) {\n  // Forgot y > 0? Infinite loop at runtime!\n  while (x >= y) { x -= y; count++; }\n}",
              toCode: "def myDiv (x y : Nat) : Nat :=\n  if h : 0 < y ∧ y ≤ x then myDiv (x - y) y + 1 else 0\ntermination_by x  -- PROVED to terminate!",
              mappings: [
                { fromTerm: "Runtime hang risk", toTerm: "termination_by x", note: "Compiler demands proof that `x` strictly drops", active: true },
                { fromTerm: "if (0 < y && y <= x)", toTerm: "if h : 0 < y ∧ y ≤ x", note: "`h` hands the guard as a proof to the recursive call!" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Try breaking the base or step in the domino chain — every recursive step MUST strictly drop toward `0`.",
            durationMs: 2600,
            highlightCode: "example (x : Nat) (h : 0 < x) : x - 1 < x := Nat.sub_lt h (by decide)",
            leanCheck: "example (x : Nat) (h : 0 < x) : x - 1 < x := Nat.sub_lt h (by decide)",
            visual: {
              template: "domino-chain",
              title: "STRICTLY DECREASING VARIANT",
              baseLabel: "x < y",
              stepRule: "x - y < x",
              dominoes: [
                { label: "0", note: "stop", fallen: true },
                { label: "4", note: "4 - 4 = 0", fallen: true },
                { label: "8", note: "8 - 4 = 4", fallen: true },
                { label: "12", note: "12 - 4 = 8", fallen: true, highlight: true }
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
        title: "Beyond Structural Recursion: Measure-Guided `WellFounded` Recursion",
        takeaway:
          "Structural recursion only shrinks immediate subterms (`n + 1 → n`, `x :: xs → xs`). Well-founded recursion lets ANY measure `f : α → Nat` decrease on recursive calls (quicksort, GCD, division)!",
        steps: [
          {
            id: "f1",
            caption:
              "Even Euclidean `gcd a b` (which swaps arguments to `gcd b (a % b)`) is cleanly total with `termination_by b`!",
            durationMs: 2900,
            highlightCode: "def myGcd (a b : Nat) : Nat :=\n  if h : b = 0 then a else myGcd b (a % b)\ntermination_by b\ndecreasing_by exact Nat.mod_lt a (Nat.pos_of_ne_zero h)",
            leanCheck: "def myGcd (a b : Nat) : Nat := if h : b = 0 then a else myGcd b (a % b)\ntermination_by b\ndecreasing_by exact Nat.mod_lt a (Nat.pos_of_ne_zero h)\n#eval myGcd 48 18",
            visual: {
              template: "domino-chain",
              title: "EUCLID GCD TERMINATION (48, 18)",
              baseLabel: "b = 0",
              stepRule: "a % b < b (for b > 0)",
              dominoes: [
                { label: "b = 0", note: "returns 6!", fallen: true, highlight: true },
                { label: "b = 6", note: "12 % 6 = 0", fallen: true },
                { label: "b = 12", note: "18 % 12 = 6", fallen: true },
                { label: "b = 18", note: "48 % 18 = 12", fallen: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          },
          {
            id: "f2",
            caption:
              "Under the hood, Lean translates `termination_by` into `WellFounded.fix` over the accessibility predicate `Acc`!",
            durationMs: 2700,
            highlightCode: "-- Acc r x means: every strictly smaller y is already accessible!",
            leanCheck: "example : WellFounded (· < · : Nat → Nat → Prop) := Nat.lt_wfRel.wf",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "wf-1", label: "termination_by b", typeBadge: "Measure", value: "Maps args to Nat", role: "type" },
                { id: "wf-2", label: "decreasing_by omega", typeBadge: "Proof", value: "Shows a % b < b", role: "proof" },
                { id: "wf-3", label: "WellFounded.fix", typeBadge: "Kernel Recursor", value: "100% total function!", role: "value", highlight: true }
              ],
              arrows: [
                { from: "wf-1", to: "wf-2", label: "obligation" },
                { from: "wf-2", to: "wf-3", label: "compiles to" }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Accessibility (`Acc r x`) & Subsingleton Elimination into `Type`",
        takeaway:
          "`Acc r x` is an inductively defined `Prop` with a single constructor `Acc.intro : (∀ y, r y x → Acc r y) → Acc r x`. Because it is a subsingleton, `Acc.rec` eliminates into `Type` to drive arbitrary well-founded recursion!",
        steps: [
          {
            id: "p1",
            caption:
              "Think of `Acc r x` as a finite proof tree whose height bounds all descending `r`-chains starting at `x`. Structural recursion on the `Acc` proof IS well-founded recursion!",
            durationMs: 2900,
            highlightCode: "#check @Acc.intro -- ∀ {α r x}, (∀ y, r y x → Acc r y) → Acc r x",
            leanCheck: "example (n : Nat) : Acc (· < ·) n := Nat.lt_wfRel.wf.apply n",
            visual: {
              template: "domino-chain",
              title: "STRUCTURAL RECURSION ON `Acc (<) n`",
              baseLabel: "Acc (<) 0",
              stepRule: "∀ y < x, Acc (<) y → Acc (<) x",
              dominoes: [
                { label: "Acc 0", note: "vacuous ∀y<0", fallen: true, highlight: true },
                { label: "Acc 1", note: "uses Acc 0", fallen: true },
                { label: "Acc 2", note: "uses Acc 0,1", fallen: true },
                { label: "Acc n", note: "finite tree!", fallen: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          },
          {
            id: "p2",
            caption:
              "Lean's `termination_by` + `decreasing_by` automatically synthesize `WellFounded.fix` calls (like Coq's `Program Fixpoint` / Equations).",
            durationMs: 2600,
            highlightCode: "def half (n : Nat) : Nat := if h : n < 2 then 0 else half (n - 2) + 1\ntermination_by n",
            leanCheck: "def halfWf (n : Nat) : Nat := if h : n < 2 then 0 else halfWf (n - 2) + 1\ntermination_by n\n#eval halfWf 7",
            visual: {
              template: "proof-board",
              scopeLabel: "Auto-generated `decreasing_by` goal",
              hypotheses: [
                { name: "n", type: "Nat" },
                { name: "h", type: "¬(n < 2)", fresh: true }
              ],
              tactic: { name: "decreasing_tactic (omega)", note: "Proves `n - 2 < n` automatically!", active: true },
              goals: [{ expr: "n - 2 < n", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* 13. Type Classes — Coercions (`Coe α β`) */
  {
    id: "tpil4-dense-coercions",
    conceptTag: "Type-Class Coercions (Coe)",
    summary:
      "When Lean sees a `Nat` in a slot expecting an `Int`, it searches for a `Coe Nat Int` adapter and silently inserts the converter (`↑n`) — zero manual boilerplate!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Type-Classes/",
      sectionId: "coercions-using-type-classes",
      quoteExact:
        "The most basic type of coercion maps elements of one type to another. For example, a coercion from Nat to Int",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Automatic Travel Adapter (`Coe α β`)",
        takeaway:
          "Instead of crashing with “Expected `Int`, got `Nat`,” Lean checks its `Coe` adapter drawer! If a `Coe Nat Int` adapter exists, Lean snaps it on silently (`↑n`)!",
        steps: [
          {
            id: "b1",
            caption:
              "Click each source type below to see which ones have a `Coe` travel adapter into the target slot!",
            durationMs: 2900,
            highlightCode: "def n : Nat := 5\ndef i : Int := n   -- Lean auto-inserts `Int.ofNat n`!",
            leanCheck: "def nCoe : Nat := 5\ndef iCoe : Int := nCoe\nexample : iCoe = (5 : Int) := rfl",
            funTip: "Whenever you see a tiny up-arrow `↑x` in Lean's InfoView, that's a `Coe` adapter in action!",
            visual: {
              template: "adapter-socket",
              socketName: "Coe α Target",
              socketSignature: "coe : α → β",
              callExample: "Expected Int / FilePath",
              promptHint: "Click any source type to test its automatic `Coe` adapter!",
              adapters: [
                { id: "c-ni", typeName: "Nat → Int", instanceName: "Coe Nat Int", behavior: "Int.ofNat n", sampleResult: "(5 : Nat) ⟹ (5 : Int)", available: true, selected: true },
                { id: "c-bf", typeName: "String → FilePath", instanceName: "Coe String FilePath", behavior: "System.FilePath.mk s", sampleResult: "\"a.lean\" ⟹ FilePath", available: true },
                { id: "c-sn", typeName: "String → Nat", behavior: "No safe automatic conversion", sampleResult: "Type Error!", available: false }
              ]
            }
          },
          {
            id: "b2",
            caption:
              "You can define your OWN travel adapter with 2 lines: `instance : Coe MyType Nat where coe x := ...`!",
            durationMs: 2800,
            highlightCode: "structure Score where\n  pts : Nat\ninstance : Coe Score Nat where\n  coe s := s.pts\n#eval (Score.mk 10) + 5  -- 15!",
            leanCheck: "structure Score where\n  pts : Nat\ninstance : Coe Score Nat where\n  coe s := s.pts\nexample : (Score.mk 10 : Nat) + 5 = 15 := rfl",
            visual: {
              template: "function-pipe",
              machineName: "Auto-Inserted ↑ (Coe.coe)",
              machineSignature: "Score → Nat",
              input: { label: "Score.mk 10", type: "Score", stage: "entering" },
              stages: [
                { label: "Coe Score Nat", sublabel: "s ↦ s.pts", active: true, role: "type" }
              ],
              output: { label: "10", type: "Nat", visible: true, role: "value" }
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Explicitly Opt-In `implicit operator` (C#) / `Into<T>` (Rust)",
        takeaway:
          "Unlike JS's wild implicit coercions (`\"5\" + 1 === \"51\"`), Lean's `Coe` is strictly type-class controlled: conversions ONLY fire when a deliberate `instance : Coe α β` exists!",
        steps: [
          {
            id: "o1",
            caption:
              "Think of `instance : Coe α β` as C#'s `implicit operator` or Rust's `From<A> for B`, automatically inserted by the elaborator when expected & actual types differ.",
            durationMs: 2800,
            highlightCode: "def asInt (n : Nat) : Int := n  -- inserts ↑n via Coe Nat Int",
            leanCheck: "def asIntOop (n : Nat) : Int := n\nexample : asIntOop 7 = 7 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "C# / Rust Conversions",
              toLang: "Lean 4 `Coe`",
              fromCode: "// C#: public static implicit operator int(Score s) => s.Pts;\n// Rust: impl From<Score> for usize { ... }",
              toCode: "instance : Coe Score Nat where\n  coe s := s.pts\n-- auto-inserts ↑s when Nat is expected!",
              mappings: [
                { fromTerm: "implicit operator / From", toTerm: "instance : Coe α β", note: "Type-safe, opt-in conversion", active: true },
                { fromTerm: "Hidden cast", toTerm: "Visible `↑x` in InfoView", note: "Lean shows every inserted coercion clearly" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Test which conversions are registered on Lean's `Coe` shelf.",
            durationMs: 2600,
            highlightCode: "example : ((3 : Nat) : Int) + (-1) = 2 := rfl",
            leanCheck: "example : ((3 : Nat) : Int) + (-1) = 2 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "Coe Search",
              socketSignature: "Coe α β",
              callExample: "Expected β, got α",
              adapters: [
                { id: "oc-1", typeName: "Nat → Int", instanceName: "Int.ofNat", behavior: "Lossless embedding", sampleResult: "↑3 : Int", available: true, selected: true },
                { id: "oc-2", typeName: "Int → Nat", behavior: "Negatives can't become Nat!", sampleResult: "Blocked (lossy!)", available: false }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Elaborator-Inserted `Coe` Type Classes (No Runtime Overhead)",
        takeaway:
          "Haskell famously avoids implicit coercions; Lean supports them cleanly by routing them through standard type-class synthesis (`Coe`, `CoeSort`, `CoeFun`) during elaboration!",
        steps: [
          {
            id: "f1",
            caption:
              "Lean actually splits coercions into three focused type classes: `Coe` (value→value), `CoeSort` (value→Type/Prop), and `CoeFun` (value→function)!",
            durationMs: 2900,
            highlightCode: "instance : Coe Bool Nat where coe b := if b then 1 else 0",
            leanCheck: "def boolToNat (b : Bool) : Nat := if b then 1 else 0\nexample : boolToNat true = 1 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "fc-1", label: "Coe α β", typeBadge: "Value → Value", value: "Nat → Int", role: "type", highlight: true },
                { id: "fc-2", label: "CoeSort α β", typeBadge: "Value → Type", value: "Monoid → Carrier Type", role: "prop" },
                { id: "fc-3", label: "CoeFun α γ", typeBadge: "Value → Fn", value: "Struct → Callable", role: "value" }
              ],
              callout: "All three are resolved by the exact same type-class synthesizer!"
            }
          },
          {
            id: "f2",
            caption:
              "Coercions only fire when BOTH source and target types are known — never guessing wildly.",
            durationMs: 2600,
            highlightCode: "def x : Int := (4 : Nat)",
            leanCheck: "def xFp : Int := (4 : Nat)\nexample : xFp = 4 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "CoeT α x β",
              socketSignature: "Elaborator hook",
              callExample: "Type mismatch recovery",
              adapters: [
                { id: "fc-a", typeName: "Nat → Int", instanceName: "Coe Nat Int", behavior: "Int.ofNat", sampleResult: "4 ⟹ ↑4 : Int", available: true, selected: true },
                { id: "fc-b", typeName: "List → Array", behavior: "Not automatic (O(n) copy!)", sampleResult: "Call `.toArray` explicitly", available: false }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Type-Class Coercions (`Coe` / `CoeTC` / `CoeT`) vs Coq `Coercion`",
        takeaway:
          "Instead of a separate coercion graph like Coq, Lean layers coercions directly onto type-class synthesis (`Coe` → transitive `CoeTC` → dependent `CoeT`), showing inserted coercions as `↑x`.",
        steps: [
          {
            id: "p1",
            caption:
              "When type checking `e : α` against expected type `β`, Lean synthesizes `CoeT α e β`, automatically chaining `Coe` steps and avoiding cycles.",
            durationMs: 2800,
            highlightCode: "example (n : Nat) : (n : Int) + 0 = n := Int.add_zero n",
            leanCheck: "example (n : Nat) : (n : Int) + 0 = n := Int.add_zero n",
            visual: {
              template: "adapter-socket",
              socketName: "CoeT α x β",
              socketSignature: "Type-class hierarchy",
              callExample: "↑n : Int",
              adapters: [
                { id: "pc-1", typeName: "Coe α β", instanceName: "Single hop", behavior: "User-defined step", sampleResult: "Nat → Int", available: true, selected: true },
                { id: "pc-2", typeName: "CoeTC α β", instanceName: "Transitive", behavior: "Chains multiple Coe hops", sampleResult: "Pos → Nat → Int", available: true },
                { id: "pc-3", typeName: "CoeDep α x β", instanceName: "Value-dependent", behavior: "Only coerces specific values", sampleResult: "Non-empty list only", available: true }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "In proofs, `↑n` is ordinary term application (`Int.ofNat n`), so `simp` / `norm_cast` / `rfl` reason about it with zero special kernel rules.",
            durationMs: 2600,
            highlightCode: "example : ((2 : Nat) : Int) = Int.ofNat 2 := rfl",
            leanCheck: "example : ((2 : Nat) : Int) = Int.ofNat 2 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "COERCION ELABORATION",
              steps: [
                { id: "pco1", actionLabel: "Surface term", ruleNote: "Expected `Int`, given `2 : Nat`.", beforeExpr: "(", focusExpr: "2 : Nat", afterExpr: " : Int)", status: "start", selected: true },
                { id: "pco2", actionLabel: "Kernel term", ruleNote: "Elaborator inserts `Int.ofNat 2` — completely standard term!", beforeExpr: "", focusExpr: "Int.ofNat 2", afterExpr: " ✓", status: "proved" }
              ]
            }
          }
        ]
      }
    }
  },

  /* 14. Axioms and Computation — Quotients (`Quot r` & `Quot.lift` / `Quot.sound`) */
  {
    id: "tpil4-dense-quotients",
    conceptTag: "Quotients (Quot r)",
    summary:
      "A quotient `Quot r` glues equivalent items together (like fractions `1/2` and `2/4`) into ONE equal element — and any function on the quotient MUST prove it treats glued twins identically (`Quot.lift`)!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Axioms-and-Computation/",
      sectionId: "quotients",
      quoteExact:
        "Let α be any type, and let r be an equivalence relation on α. It is mathematically common to form the “quotient”",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Gluing Equivalent Twins Together (`1/2 = 2/4`!)",
        takeaway:
          "As pairs of numbers, `(1, 2)` and `(2, 4)` are different. After gluing them in a Quotient, `Quot.sound` makes them TRULY EQUAL — so any function reading them MUST give the same answer for both!",
        steps: [
          {
            id: "b1",
            caption:
              "Click through the gluing process! Before quotienting, `(1, 2) ≠ (2, 4)`. Inside `Quot r`, `Quot.sound` merges them into ONE equal value!",
            durationMs: 3000,
            highlightCode: "def mod2Rel (a b : Nat) : Prop := a % 2 = b % 2\nexample : Quot.mk mod2Rel 2 = Quot.mk mod2Rel 4 :=\n  Quot.sound rfl",
            leanCheck: "def mod2Rel (a b : Nat) : Prop := a % 2 = b % 2\nexample : Quot.mk mod2Rel 2 = Quot.mk mod2Rel 4 := Quot.sound rfl",
            funTip: "Quotients are how Lean builds Rational numbers (`1/2 = 2/4`), unordered Sets (`{1,2} = {2,1}`), and Integers!",
            visual: {
              template: "rewrite-lens",
              title: "QUOTIENT GLUING (`mod 2`)",
              goalBadge: "Quot.mk mod2Rel 2 = Quot.mk mod2Rel 4",
              promptHint: "Click each step to watch `2` and `4` glue together!",
              steps: [
                { id: "q0", actionLabel: "Plain Nat", ruleNote: "In `Nat`, `2` and `4` are obviously different (`2 ≠ 4`).", beforeExpr: "In Nat: ", focusExpr: "2 ≠ 4", afterExpr: "", status: "start", selected: true },
                { id: "q1", actionLabel: "Check mod2Rel", ruleNote: "Wait: `2 % 2 = 0 = 4 % 2`! So `mod2Rel 2 4` holds!", beforeExpr: "mod2Rel 2 4: ", focusExpr: "0 = 0 ✓", afterExpr: "", status: "rewriting" },
                { id: "q2", actionLabel: "Quot.sound", ruleNote: "Inside `Quot mod2Rel`, `Quot.sound` makes `mk 2 = mk 4` truly EQUAL!", beforeExpr: "", focusExpr: "Quot.mk 2 = Quot.mk 4", afterExpr: " ✓", status: "proved" }
              ]
            }
          },
          {
            id: "b2",
            caption:
              "To write a function `Quot.lift f h` out of a quotient, Lean checks a fairness rule: `f` MUST return the exact same output for glued twins!",
            durationMs: 2900,
            highlightCode: "def isEvenQ : Quot mod2Rel → Bool :=\n  Quot.lift (fun n => n % 2 == 0) (fun _ _ h => by simp [mod2Rel] at h; simp [h])",
            leanCheck: "def mod2Rel2 (a b : Nat) : Prop := a % 2 = b % 2\ndef isEvenQ : Quot mod2Rel2 → Bool := Quot.lift (fun n => n % 2 == 0) (fun _ _ h => by dsimp [mod2Rel2] at h; simp [h])\nexample : isEvenQ (Quot.mk _ 4) = true := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "Quot.lift Gatekeeper",
              slotShape: "hex",
              slotType: "Quot mod2Rel → β",
              slotHint: "Only functions respecting `mod2Rel` may enter!",
              role: "proof",
              promptHint: "Test which function Lean allows on `Quot mod2Rel`!",
              pegs: [
                { id: "qf-ok", label: "fun n => n % 2 == 0", typeName: "Respects mod 2", fits: true, reaction: "Gives `true` for BOTH 2 and 4 — ACCEPTED!", selected: true },
                { id: "qf-bad", label: "fun n => n + 1", typeName: "Breaks mod 2", fits: false, reaction: "2+1=3 ≠ 4+1=5 for equal inputs — REJECTED!" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Enforced `.equals()` Invariant: No Leaking Internal Representation!",
        takeaway:
          "In Java/TS, two “equal” objects (`new Frac(1,2)` and `new Frac(2,4)`) can still leak different `.numerator` values! Lean's `Quot.lift` makes representation-leaking functions impossible to compile!",
        steps: [
          {
            id: "o1",
            caption:
              "Once wrapped in `Quot r`, you CANNOT read raw internal fields unless your method proves it gives identical results for equivalent representations!",
            durationMs: 2900,
            highlightCode: "Quot.lift f (proof_f_respects_r) : Quot r → β",
            leanCheck: "def sameParity (a b : Nat) : Prop := a % 2 = b % 2\nexample : Quot.mk sameParity 1 = Quot.mk sameParity 3 := Quot.sound rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TS `.equals()`",
              toLang: "Lean 4 `Quot r`",
              fromCode: "new Frac(1,2).equals(new Frac(2,4)) // true\nnew Frac(1,2).num === new Frac(2,4).num // FALSE! Leak!",
              toCode: "Quot.lift f respectProof\n-- Compiler BLOCKS `.num` because 1 ≠ 2!",
              mappings: [
                { fromTerm: "Custom `.equals()`", toTerm: "Quot.sound : r a b → mk a = mk b", note: "Real kernel equality `=`, not just a bool method!", active: true },
                { fromTerm: "Encapsulation discipline", toTerm: "Quot.lift obligation", note: "Mathematically enforces representation independence" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Try testing a safe method vs a representation-leaking method against `Quot.lift`!",
            durationMs: 2700,
            highlightCode: "-- isEven respects sameParity; raw `n` leaks internal representative!",
            leanCheck: "def sameParity2 (a b : Nat) : Prop := a % 2 = b % 2\ndef parityBit : Quot sameParity2 → Nat := Quot.lift (· % 2) (fun _ _ h => h)\nexample : parityBit (Quot.mk _ 5) = 1 := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "Quot.lift API Boundary",
              slotShape: "hex",
              slotType: "Respects Equivalence",
              slotHint: "Does `f a = f b` whenever `r a b`?",
              role: "proof",
              pegs: [
                { id: "oq-ok", label: "n % 2", typeName: "Well-defined", fits: true, reaction: "1 % 2 = 3 % 2 — safe to expose!", selected: true },
                { id: "oq-bad", label: "raw n", typeName: "Leaks rep", fits: false, reaction: "1 ≠ 3 — blocked at compile time!" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "True Quotient Types With Zero Runtime Wrapper Overhead",
        takeaway:
          "Unlike manual smart constructors that normalize on every operation, Lean's built-in `Quot r` gives real propositional equality (`Quot.sound`) while compiling `Quot.mk r a` to just `a` at runtime!",
        steps: [
          {
            id: "f1",
            caption:
              "`Quot.lift f h (Quot.mk r a)` reduces DEFINITIONALLY to `f a` (`rfl`), and the compiler erases `Quot.mk` completely!",
            durationMs: 2900,
            highlightCode: "def parityQ : Quot (fun a b : Nat => a % 2 = b % 2) → Nat :=\n  Quot.lift (· % 2) (fun _ _ h => h)\nexample : parityQ (Quot.mk _ 7) = 1 := rfl",
            leanCheck: "def parityQ : Quot (fun a b : Nat => a % 2 = b % 2) → Nat := Quot.lift (· % 2) (fun _ _ h => h)\nexample : parityQ (Quot.mk _ 7) = 1 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "QUOTIENT COMPUTATION RULE (β-QUOT)",
              steps: [
                { id: "fq0", actionLabel: "Applied lift", ruleNote: "`Quot.lift` applied to `Quot.mk` reduces in the kernel!", beforeExpr: "", focusExpr: "Quot.lift f h (Quot.mk r 7)", afterExpr: "", status: "start", selected: true },
                { id: "fq1", actionLabel: "Kernel β-quot", ruleNote: "Directly computes `f 7 = 7 % 2 = 1` by `rfl`!", beforeExpr: "", focusExpr: "f 7 = 1", afterExpr: " ✓", status: "proved" }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Only well-defined homomorphisms respecting `r` pass `Quot.lift`'s proof obligation.",
            durationMs: 2600,
            highlightCode: "#check @Quot.lift",
            leanCheck: "example (α β : Type) (r : α → α → Prop) (f : α → β) (h : ∀ a b, r a b → f a = f b) (a : α) : Quot.lift f h (Quot.mk r a) = f a := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "fq-1", label: "Quot.mk r a", typeBadge: "Runtime: just `a`", value: "Zero wrapper allocation!", role: "value" },
                { id: "fq-2", label: "Quot.sound", typeBadge: "Axiom", value: "r a b → mk a = mk b", role: "prop", highlight: true },
                { id: "fq-3", label: "Quot.lift f h", typeBadge: "Eliminator", value: "Reduces definitionally on mk!", role: "type" }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Native Kernel Quotients vs Setoid Rewriting",
        takeaway:
          "Unlike Coq (which relies on setoid rewriting unless quotient axioms are added), Lean builds `Quot`, `Quot.mk`, `Quot.lift`, `Quot.ind`, and `Quot.sound` directly into the kernel with a definitional β-rule!",
        steps: [
          {
            id: "p1",
            caption:
              "Because `Quot.sound` yields real Leibniz equality (`Eq`), EVERY existing theorem and `rw` tactic works on quotient types without custom `Proper` morphisms!",
            durationMs: 2900,
            highlightCode: "example (r : α → α → Prop) (a b : α) (h : r a b) (P : Quot r → Prop) (pa : P (Quot.mk r a)) : P (Quot.mk r b) := by\n  rw [← Quot.sound h]; exact pa",
            leanCheck: "example (α : Type) (r : α → α → Prop) (a b : α) (h : r a b) (P : Quot r → Prop) (pa : P (Quot.mk r a)) : P (Quot.mk r b) := by\n  rw [← Quot.sound h]; exact pa",
            visual: {
              template: "proof-board",
              scopeLabel: "Direct `rw` on Quotient equality",
              hypotheses: [
                { name: "h", type: "r a b", used: true },
                { name: "pa", type: "P (Quot.mk r a)", used: true }
              ],
              tactic: { name: "rw [← Quot.sound h]; exact pa", note: "No setoid `Proper` instances needed!", active: true },
              goals: [{ expr: "P (Quot.mk r b)", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "And `Quot.lift f h (Quot.mk r a) ≡ f a` holds DEFINITIONALLY (`rfl`), with `Quotient s` wrapping `Setoid` cleanly on top of `Quot`.",
            durationMs: 2600,
            highlightCode: "example : Quot.lift (· % 2) (fun _ _ (h : _ % 2 = _ % 2) => h) (Quot.mk _ 6) = 0 := rfl",
            leanCheck: "example : Quot.lift (· % 2) (fun _ _ (h : _ % 2 = _ % 2) => h) (Quot.mk _ 6) = 0 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "pq-1", label: "Quot.sound", typeBadge: "Kernel Axiom", value: "Also proves `funext`!", role: "prop", highlight: true },
                { id: "pq-2", label: "Quot.lift β-rule", typeBadge: "Kernel Reduction", value: "lift f h (mk a) ≡ f a", role: "proof" }
              ],
              callout: "Fun fact: Lean derives function extensionality (`funext`) directly from `Quot.sound`!"
            }
          }
        ]
      }
    }
  }
];
