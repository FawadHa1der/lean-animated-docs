import type { ParagraphExplanation } from "@lad/core";

/*
 * 14 high-density TPIL4 concepts where readers commonly hit a conceptual wall.
 * Each explanation includes all 4 learner personas (beginner, oop, fp, prover)
 * with vivid real-life analogies, 3-step interactive visuals, and Lean 4.36
 * Init-only verified snippets.
 */
export const TPIL4_DENSE_CONCEPTS: readonly ParagraphExplanation[] = [
  /* 1. Dependent Type Theory — let vs fun (zeta vs beta reduction) */
  {
    id: "tpil4-dense-local-let",
    conceptTag: "Local let vs Lambda",
    summary:
      "let a := t1; t2 substitutes t1 right into t2 while checking types, whereas (fun a => t2) t1 keeps a sealed behind a parameter.",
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
        title: "Sticky-Note Nickname (let) vs Sealed Mystery Box (fun)",
        takeaway:
          "let is a see-through sticky note on your recipe card so Lean always knows what the nickname really means; fun seals the input inside a mystery box until delivery!",
        analogy: {
          world: "Kitchen Recipe Sticky Note",
          setting:
            "Write y = x + x on a yellow sticky note right on your recipe card and anyone reading can peek at the ingredients! Seal an input in a mystery box (fun) and nobody can peek inside until the box arrives.",
          icon: "notebook",
          bridge: [
            { realLife: "Yellow sticky note", inLean: "let y := x + x" },
            { realLife: "Peek behind nickname", inLean: "y becomes x + x" },
            { realLife: "Sealed delivery box", inLean: "fun a => ..." }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Sticky Note vs Sealed Box",
            caption:
              "Toggle between Sticky Note (let) and Sealed Box (fun)! With let, Lean peeks right behind your short nickname; with fun, the box stays shut until someone delivers a value.",
            durationMs: 2900,
            highlightCode:
              "def twiceDouble (x : Nat) : Nat :=\n  let y := x + x; y * y",
            leanCheck:
              "def twiceDoubleB1 (x : Nat) : Nat := let y := x + x; y * y\nexample : twiceDoubleB1 3 = 36 := rfl",
            funTip:
              "Think of let as a see-through sticky note: you write a short nickname, and Lean still sees the full recipe underneath!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "STICKY NOTE VS SEALED BOX",
              subtitle: "Click either board or any rule below to compare let and fun!",
              toggleA: "Sticky Note (let)",
              toggleB: "Sealed Box (fun)",
              items: [
                {
                  id: "let-nick",
                  label: "let y := x + x",
                  detail:
                    "Lean peeks behind the sticky note y and sees x + x immediately — no extra step needed!",
                  badge: "See-through",
                  active: true
                },
                {
                  id: "let-type",
                  label: "let a := Nat",
                  detail:
                    "Even a kind-of-box nickname stays visible! Lean knows x is a number, so x + 2 works right away.",
                  badge: "Knows Nat"
                },
                {
                  id: "fun-box",
                  label: "fun a => body",
                  detail:
                    "A fun box hides what a will be, so the inside recipe must work for ANY surprise item without peeking!",
                  badge: "Sealed box"
                }
              ],
              hint: "Switch between Sticky Note (let) and Sealed Box (fun)!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Watch It Expand",
            caption:
              "Click each step under the lens! Lean swaps y for x + x automatically, so let y := x + x; y * y is the exact same value as (x + x) * (x + x).",
            durationMs: 2900,
            highlightCode:
              "example (x : Nat) :\n  (let y := x + x; y * y) = (x + x) * (x + x) := rfl",
            leanCheck:
              "example (x : Nat) : (let y := x + x; y * y) = (x + x) * (x + x) := rfl",
            visual: {
              template: "rewrite-lens",
              title: "LET NICKNAME EXPANSION",
              goalBadge: "twiceDouble x",
              promptHint: "Click each pill to peek behind the sticky note y!",
              steps: [
                {
                  id: "s1",
                  actionLabel: "Start",
                  ruleNote:
                    "We write let y := x + x; y * y so the formula stays short and tidy.",
                  beforeExpr: "let y := x + x; ",
                  focusExpr: "y * y",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "s2",
                  actionLabel: "Peek behind y",
                  ruleNote:
                    "Lean knows y stands for x + x and swaps it in automatically — exact same value!",
                  beforeExpr: "",
                  focusExpr: "(x + x) * (x + x)",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "s3",
                  actionLabel: "Plug in x = 3",
                  ruleNote:
                    "(3 + 3) * (3 + 3) = 6 * 6 = 36 — both sides match right away!",
                  beforeExpr: "twiceDouble 3 = ",
                  focusExpr: "36",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Even Kinds Stay Visible",
            caption:
              "Turn the dial! Because let stays see-through, let a := Nat lets Lean check x + 2 — whereas fun seals a shut and refuses + 2!",
            durationMs: 2900,
            highlightCode:
              "def addTwoLet := let a := Nat; fun (x : a) => x + 2\nexample : addTwoLet 5 = 7 := rfl",
            leanCheck:
              "def addTwoLetB3 := let a := Nat; fun (x : a) => x + 2\nexample : addTwoLetB3 5 = 7 := rfl",
            funTip:
              "Because addTwoLet knows a is Nat, calling addTwoLet 5 gives 7 right out of the box!",
            visual: {
              template: "dependent-dial",
              title: "LET KEEPS THE SECRET VISIBLE",
              signature: "let a := ...; fun (x : a) => x + 2",
              inputParam: "Binding style",
              promptHint: "Click let vs fun to compare!",
              cases: [
                {
                  id: "c-let",
                  inputValue: "let a := Nat",
                  inputBadge: "see-through",
                  resultingType: "Nat → Nat ✓",
                  sampleOutput: "addTwoLet 5 = 7",
                  note: "Lean peeks behind a and sees Nat, so adding + 2 works right away!",
                  role: "value",
                  selected: true
                },
                {
                  id: "c-fun",
                  inputValue: "fun a => ...",
                  inputBadge: "sealed box",
                  resultingType: "Blocked on x + 2",
                  sampleOutput: "a is unknown!",
                  note: "Inside fun a => fun (x : a) => x + 2, a could be words or colors — Lean refuses + 2!",
                  role: "effect"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compile-Time Transparent Alias (let) vs Generic Parameter (fun)",
        takeaway:
          "In OOP terms, let keeps a concrete definition visible on-stage during type checking (like a local TS type alias + const), whereas fun hides the argument behind an abstract <A> parameter.",
        analogy: {
          world: "Inline Type Alias vs Abstract <T>",
          setting:
            "A let binding keeps its concrete definition on-stage while the compiler checks the body; a lambda parameter drops a velvet curtain over the value until the call site.",
          icon: "curtain",
          bridge: [
            {
              realLife: "On-stage alias",
              inLean: "let a := Nat",
              familiar: "TS type A = number"
            },
            {
              realLife: "Hidden behind curtain",
              inLean: "fun a => body",
              familiar: "Generic <A>(x: A) => ..."
            },
            {
              realLife: "Zero-cost inline check",
              inLean: "rfl",
              familiar: "Compile-time constant fold"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Curtain Open vs Closed",
            caption:
              "Pull the stage curtain open and shut! With let a := Nat, the compiler sees a's concrete definition on-stage; with fun a => ..., a is hidden backstage like an unconstrained generic <A>.",
            durationMs: 2900,
            highlightCode:
              "example (x : Nat) : (let y := x + x; y * y) = (x + x) * (x + x) := rfl",
            leanCheck:
              "example (x : Nat) : (let y := x + x; y * y) = (x + x) * (x + x) := rfl",
            funTip:
              "In TypeScript, const y = x + x only aliases values; in Lean, let a := Nat aliases TYPES right inside the type checker!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "COMPILER VISIBILITY CURTAIN",
              scenes: [
                {
                  id: "o-sc-let",
                  triggerLabel: "let a := Nat (Open)",
                  focusedExpr: "x + 2 : Nat",
                  contextItems: [
                    { name: "a", value: "Type := Nat", visible: true, highlight: true },
                    { name: "x", value: "a (≡ Nat)", visible: true }
                  ],
                  goalOrResult: "x + 2 compiles cleanly!",
                  note: "Because a := Nat stays visible on-stage, the compiler resolves + 2 immediately."
                },
                {
                  id: "o-sc-fun",
                  triggerLabel: "fun a => ... (Closed)",
                  focusedExpr: "x + 2 (ERROR)",
                  contextItems: [
                    { name: "a", value: "Abstract Type", visible: true },
                    { name: "value of a", value: "Nat (hidden)", visible: false, highlight: true }
                  ],
                  goalOrResult: "Error: no + on unknown a!",
                  note: "Just like <A>(x: A) => x + 2 in TS/Java, the body fails before the call site is even read!"
                }
              ],
              initialScene: 0,
              hint: "Toggle let vs fun to open or close the compiler visibility curtain!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Test Concrete vs Generic",
            caption:
              "Switch between let a := Nat and fun a => ... on the dial to inspect what the compiler sees while checking x + 2.",
            durationMs: 2800,
            highlightCode:
              "example : (let a := Nat; fun (x : a) => x + 2) 5 = 7 := rfl",
            leanCheck:
              "example : (let a := Nat; fun (x : a) => x + 2) 5 = 7 := rfl",
            visual: {
              template: "dependent-dial",
              title: "COMPILE-TIME VISIBILITY",
              signature: "a ↦ body(x : a)",
              inputParam: "Declaration",
              cases: [
                {
                  id: "o-let",
                  inputValue: "let a := Nat",
                  inputBadge: "concrete",
                  resultingType: "x : Nat",
                  sampleOutput: "5 + 2 = 7 ✓",
                  note: "Like type A = number — compiler unfolds a while checking the body.",
                  role: "value",
                  selected: true
                },
                {
                  id: "o-fun",
                  inputValue: "fun a => ...",
                  inputBadge: "generic <A>",
                  resultingType: "x : a (opaque)",
                  sampleOutput: "Compile error!",
                  note: "Like <A>(x: A) => x + 2 — fails before the argument Nat is even inspected!",
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. TS / C++ Bridge",
            caption:
              "Chaining multiple let bindings works like local const declarations while staying 100% transparent to the type checker and rfl.",
            durationMs: 2800,
            highlightCode:
              "def oopLetDemo (x : Nat) : Nat :=\n  let d := x + x; let q := d + d; q",
            leanCheck:
              "def oopLetDemo (x : Nat) : Nat := let d := x + x; let q := d + d; q\nexample : oopLetDemo 4 = 16 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / C++",
              toLang: "Lean 4",
              fromCode:
                "type A = number;\nconst y = x + x;\nreturn y * y;\n// vs: (<A>(x: A) => x + 2)(5) // ERROR!",
              toCode:
                "let a := Nat; fun (x : a) => x + 2  -- OK!\nlet y := x + x; y * y               -- transparent!",
              mappings: [
                {
                  fromTerm: "type A = number; const y = ...",
                  toTerm: "let a := Nat; let y := ...",
                  note: "Transparent alias — exact value visible to the type checker",
                  active: true
                },
                {
                  fromTerm: "<A>(x: A) => body",
                  toTerm: "(fun a => fun (x : a) => body) Nat",
                  note: "Body must type-check for ANY a before applying Nat"
                }
              ],
              insightBanner:
                "In dependent type theory, let is strictly stronger than lambda application!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Why let Is Strictly Stronger Than a β-Redex ((λa. t2) t1)",
        takeaway:
          "In simply-typed ML, let x = e1 in e2 feels like sugar for (\\x -> e2) e1; in dependent type theory, ζ-reduction unfolds let inside types during elaboration, making it strictly more expressive than a β-redex.",
        analogy: {
          world: "Kernel Equivalence Scale",
          setting:
            "Put let y := x + x; y * y on the left pan and (x + x) * (x + x) on the right pan: kernel ζ-reduction balances them with zero proof steps, even inside dependent types!",
          icon: "scale",
          bridge: [
            {
              realLife: "Transparent local binding",
              inLean: "let a := t1; t2",
              familiar: "ζ-reducible local def"
            },
            {
              realLife: "Abstracted parameter",
              inLean: "(fun a => t2) t1",
              familiar: "β-redex (opaque body)"
            },
            {
              realLife: "Automatic equality",
              inLean: "rfl",
              familiar: "Kernel conversion"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. ζ-Reduction on the Scale",
            caption:
              "Click through the steps on the balance scale! Kernel ζ-reduction unfolds let y := x + x definitionally so both sides balance by rfl.",
            durationMs: 2900,
            highlightCode:
              "example (x : Nat) : (let y := x + x; y * y) = (x + x) * (x + x) := rfl",
            leanCheck:
              "example (x : Nat) : (let y := x + x; y * y) = (x + x) * (x + x) := rfl",
            funTip:
              "Remember the Greek pair: β reduces function calls, while ζ unfolds let-bindings right inside types during elaboration!",
            visual: {
              template: "balance-scale",
              title: "ZETA (ζ) REDUCTION SCALE",
              leftPan: { label: "let-bound term", expr: "let y:=x+x; y*y", badge: "ζ-redex" },
              rightPan: { label: "Expanded term", expr: "(x+x)*(x+x)", badge: "Normal" },
              initialTilt: "left",
              steps: [
                {
                  id: "f-bs-1",
                  buttonLabel: "1. Record y := x + x",
                  leftExpr: "let y:=x+x; y*y",
                  rightExpr: "(x+x)*(x+x)",
                  tilt: "left",
                  rule: "Local context Γ, y := x + x",
                  note: "The kernel keeps the body x + x attached to y in the local context."
                },
                {
                  id: "f-bs-2",
                  buttonLabel: "2. Apply ζ-reduction",
                  leftExpr: "(x+x)*(x+x)",
                  rightExpr: "(x+x)*(x+x)",
                  tilt: "balanced",
                  rule: "ζ-unfolding ≡ rfl",
                  note: "Unfolding y makes both pans syntactically identical — closed by rfl!"
                }
              ],
              stamp: "≡ rfl (ζ)"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Watch ζ Unfold",
            caption:
              "Step through the rewrite lens to watch let a := Nat unfold right inside the parameter type (x : a).",
            durationMs: 2800,
            highlightCode:
              "example : (let a := Nat; fun (x : a) => x + 2) 10 = 12 := rfl",
            leanCheck:
              "example : (let a := Nat; fun (x : a) => x + 2) 10 = 12 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "ZETA (ζ) REDUCTION IN TYPES",
              steps: [
                {
                  id: "f-s1",
                  actionLabel: "Source term",
                  ruleNote: "a is stored in the local context as a : Type := Nat.",
                  beforeExpr: "let a := Nat; ",
                  focusExpr: "fun (x : a) => x + 2",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "f-s2",
                  actionLabel: "ζ-unfold a",
                  ruleNote: "Kernel unfolds a to Nat inside the binder type (x : a)!",
                  beforeExpr: "",
                  focusExpr: "fun (x : Nat) => x + 2",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "f-s3",
                  actionLabel: "Apply to 10",
                  ruleNote: "β-reduction computes 10 + 2 = 12 definitionally by rfl!",
                  beforeExpr: "10 + 2 = ",
                  focusExpr: "12",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Dependent Type Power",
            caption:
              "Compare let T := Nat; T → T against a parametric lambda over T: let lets types compute directly in the signature!",
            durationMs: 2800,
            highlightCode:
              "def fpLetType : let T := Nat; T → T := fun x => x + 1\nexample : fpLetType 9 = 10 := rfl",
            leanCheck:
              "def fpLetType : let T := Nat; T → T := fun x => x + 1\nexample : fpLetType 9 = 10 := rfl",
            visual: {
              template: "dependent-dial",
              title: "LET VS BETA-REDEX IN TYPES",
              signature: "let T := Nat; T → T",
              inputParam: "Binding form",
              cases: [
                {
                  id: "fp-let",
                  inputValue: "let T := Nat",
                  inputBadge: "ζ-visible",
                  resultingType: "Nat → Nat",
                  sampleOutput: "fpLetType 9 = 10",
                  note: "Body checks with T ≡ Nat in scope, so fun x => x + 1 type-checks!",
                  role: "value",
                  selected: true
                },
                {
                  id: "fp-lam",
                  inputValue: "(fun T => ...) Nat",
                  inputBadge: "parametric",
                  resultingType: "Must hold ∀ T",
                  sampleOutput: "Rejects x + 1!",
                  note: "The inner lambda must type-check parametrically over arbitrary T before β-reducing!",
                  role: "effect"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Primitive Expr.letE & ζ-Conversion in Lean's Kernel",
        takeaway:
          "Lean's CIC kernel treats let x : T := v as a primitive Expr.letE context entry subject to ζ-reduction, unlike fun (Expr.lam) or opaque tactic have.",
        analogy: {
          world: "Kernel Context Entry Γ, x : T := v",
          setting:
            "Lean's kernel separates transparent local definitions (Expr.letE) from opaque variable binders (Expr.lam) and proof-abstracted have; definitional conversion unfolds only Expr.letE.",
          icon: "curtain",
          bridge: [
            {
              realLife: "Transparent context entry",
              inLean: "Expr.letE (let x := v)",
              familiar: "Coq let x := v in ..."
            },
            {
              realLife: "Opaque binder",
              inLean: "Expr.lam (fun x => ...)",
              familiar: "Coq fun x => ... / have"
            },
            {
              realLife: "Tactic-mode choice",
              inLean: "let vs have",
              familiar: "ζ-visible vs opaque β"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Kernel Context Entry",
            caption:
              "Inspect all three local context entries in Lean's kernel: Expr.letE keeps its body visible for ζ-reduction, while Expr.lam and have hide it.",
            durationMs: 2800,
            highlightCode:
              "example : (let a := Nat; fun (x : a) => x + 2) 1 = 3 := rfl",
            leanCheck:
              "example : (let a := Nat; fun (x : a) => x + 2) 1 = 3 := rfl",
            funTip:
              "Inside tactic proofs, use let when later steps need to see the value (ζ-unfolding), and have when you want the body abstracted away!",
            visual: {
              template: "dependent-dial",
              title: "KERNEL CONTEXT ENTRY",
              signature: "Γ ⊢ body : B",
              inputParam: "Binder kind",
              cases: [
                {
                  id: "p-let",
                  inputValue: "let a := Nat",
                  inputBadge: "Expr.letE",
                  resultingType: "a : Type := Nat",
                  sampleOutput: "ζ-unfolds a ≡ Nat",
                  note: "Same as Coq let a := nat in ...: body sees the definitional value of a.",
                  role: "proof",
                  selected: true
                },
                {
                  id: "p-lam",
                  inputValue: "fun a => ...",
                  inputBadge: "Expr.lam",
                  resultingType: "a : Type (opaque)",
                  sampleOutput: "No ζ-body for a",
                  note: "Body must type-check uniformly over an arbitrary a : Type.",
                  role: "effect"
                },
                {
                  id: "p-have",
                  inputValue: "have h := s",
                  inputBadge: "opaque β",
                  resultingType: "h : P (body hid)",
                  sampleOutput: "rfl cannot peek!",
                  note: "have elaborates like (fun h => ...) s — keeping proof terms small and abstract.",
                  role: "prop"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Stage Visibility: let vs have",
            caption:
              "Toggle between let y := 2 + 2 and have y : Nat := 2 + 2 on stage! Notice why rfl closes y = 4 under let, but fails under have.",
            durationMs: 2800,
            highlightCode: "example : let y := 2 + 2; y = 4 := rfl",
            leanCheck: "example : let y := 2 + 2; y = 4 := rfl",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "TACTIC CONTEXT: LET VS HAVE",
              scenes: [
                {
                  id: "p-sc-let",
                  triggerLabel: "let y := 2 + 2",
                  focusedExpr: "y = 4 (by rfl)",
                  contextItems: [
                    { name: "y", value: "Nat := 2 + 2", visible: true, highlight: true }
                  ],
                  goalOrResult: "y = 4 closes by rfl ✓",
                  note: "Expr.letE exposes := 2 + 2 to kernel conversion, so y ≡ 4 automatically!"
                },
                {
                  id: "p-sc-have",
                  triggerLabel: "have y := 2 + 2",
                  focusedExpr: "y = 4 (rfl fails!)",
                  contextItems: [
                    { name: "y", value: "Nat", visible: true },
                    { name: "body 2 + 2", value: "abstracted", visible: false, highlight: true }
                  ],
                  goalOrResult: "y = 4 is unprovable!",
                  note: "have forgets the RHS 2 + 2 in the local context — only the type Nat remains!"
                }
              ],
              initialScene: 0,
              hint: "Switch between let and have to inspect local context transparency!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Definitional Conversion",
            caption:
              "Click through kernel conversion: ζ-unfolding reduces local definitions before testing syntactic identity.",
            durationMs: 2800,
            highlightCode:
              "example (x : Nat) : (let y := x + x; y * y) = (x + x) * (x + x) := rfl",
            leanCheck:
              "example (x : Nat) : (let y := x + x; y * y) = (x + x) * (x + x) := rfl",
            visual: {
              template: "balance-scale",
              title: "KERNEL CONVERSION CHECK",
              leftPan: { label: "Expr.letE", expr: "let y:=x+x; y*y", badge: "LHS" },
              rightPan: { label: "Target", expr: "(x+x)*(x+x)", badge: "RHS" },
              initialTilt: "left",
              steps: [
                {
                  id: "p-bs-1",
                  buttonLabel: "1. Enter WHNF",
                  leftExpr: "let y:=x+x; y*y",
                  rightExpr: "(x+x)*(x+x)",
                  tilt: "left",
                  rule: "isDefEq inspects head",
                  note: "Kernel conversion detects an Expr.letE binding in the left term."
                },
                {
                  id: "p-bs-2",
                  buttonLabel: "2. ζ-Reduce y",
                  leftExpr: "(x+x)*(x+x)",
                  rightExpr: "(x+x)*(x+x)",
                  tilt: "balanced",
                  rule: "ζ-conversion → rfl",
                  note: "Both sides are now definitionally equal — Eq.refl succeeds!"
                }
              ],
              stamp: "≡ isDefEq ✓"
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
      "In a dependent function (x : α) → β x, the return type itself changes depending on the input value x!",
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
          "Normal machines always drop the same kind of item. A dependent machine reads WHICH button you pressed and morphs the chute into a number box OR a word box!",
        analogy: {
          world: "Shape-Shifting Prize Vending Machine",
          setting:
            "A normal snack machine drops the same box shape every time. A dependent vending machine reads which button you press and reshapes its chute into a number box or a word ticket!",
          icon: "vending",
          bridge: [
            { realLife: "Button you press", inLean: "(b : Bool)" },
            { realLife: "Chute shape rule", inLean: "PickType b" },
            { realLife: "Matching prize", inLean: "42 or \"hello\"" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Turn the Morph Dial",
            caption:
              "Click true vs false on the dial! Pressing true makes the output box a Nat (number); pressing false morphs the output box into a String (word)!",
            durationMs: 3000,
            highlightCode:
              "abbrev PickType : Bool → Type\n  | true => Nat | false => String\ndef demo : (b : Bool) → PickType b\n  | true => 42 | false => \"hello\"",
            leanCheck:
              "abbrev PickTypeB1 : Bool → Type | true => Nat | false => String\ndef demoPickB1 : (b : Bool) → PickTypeB1 b | true => 42 | false => \"hello\"\nexample : demoPickB1 true = 42 := rfl",
            funTip:
              "Naming the input (b : Bool) on the left of the arrow lets the output box shape on the right depend on b!",
            visual: {
              template: "dependent-dial",
              title: "DEPENDENT FUNCTION DIAL",
              signature: "(b : Bool) → PickType b",
              inputParam: "b : Bool",
              promptHint: "Click true or false to morph the output box!",
              cases: [
                {
                  id: "d-true",
                  inputValue: "true",
                  inputBadge: "Bool",
                  resultingType: "Nat",
                  sampleOutput: "42",
                  note: "When b is true, PickType true becomes Nat, so dropping the number 42 fits perfectly!",
                  role: "type",
                  selected: true
                },
                {
                  id: "d-false",
                  inputValue: "false",
                  inputBadge: "Bool",
                  resultingType: "String",
                  sampleOutput: "\"hello\"",
                  note: "When b is false, PickType false morphs into String, so dropping \"hello\" fits cleanly!",
                  role: "prop"
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Dispense From the Machine",
            caption:
              "Press either coin button on the vending machine! Watch the chute physically reshape to dispense a number box for true or a word ticket for false.",
            durationMs: 2900,
            highlightCode:
              "example : demo false = \"hello\" := rfl",
            leanCheck:
              "abbrev PickTypeB2 : Bool → Type | true => Nat | false => String\ndef demoPickB2 : (b : Bool) → PickTypeB2 b | true => 42 | false => \"hello\"\nexample : demoPickB2 false = \"hello\" := rfl",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "SHAPE-SHIFTING PRIZE MACHINE",
              machineLabel: "(b : Bool) → Pick b",
              slots: [
                {
                  id: "vm-true",
                  coinLabel: "true",
                  coinType: "Bool",
                  outputLabel: "42",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "Pressing true reshapes the chute into a number box and drops 42!"
                },
                {
                  id: "vm-false",
                  coinLabel: "false",
                  coinType: "Bool",
                  outputLabel: "\"hello\"",
                  outputType: "String",
                  chuteShape: "ticket",
                  note: "Pressing false reshapes the chute into a word ticket and drops \"hello\"!"
                }
              ],
              activeSlot: 0,
              hint: "Click true or false to watch the output chute morph!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Pass a Blueprint First",
            caption:
              "You can even pass a KIND of box (Nat, String, or Bool) as the very first button! That one trick lets a single list builder work for every kind of item.",
            durationMs: 2900,
            highlightCode:
              "def myCons : (α : Type) → α → List α → List α :=\n  fun _ a as => a :: as",
            leanCheck:
              "def myConsB3 : (α : Type) → α → List α → List α := fun _ a as => a :: as\nexample : myConsB3 Nat 1 [2, 3] = [1, 2, 3] := rfl",
            visual: {
              template: "dependent-dial",
              title: "ONE MACHINE FOR EVERY LIST KIND",
              signature: "myCons : (kind) → item → List",
              inputParam: "Kind of box",
              cases: [
                {
                  id: "p-nat",
                  inputValue: "Nat",
                  resultingType: "List Nat builder",
                  sampleOutput: "[1, 2, 3]",
                  note: "Pick Nat first and the rest of the slots lock onto numbers!",
                  role: "type",
                  selected: true
                },
                {
                  id: "p-str",
                  inputValue: "String",
                  resultingType: "List String",
                  sampleOutput: "[\"hi\", \"!\"]",
                  note: "Pick String and the exact same machine now builds word lists!",
                  role: "value"
                },
                {
                  id: "p-bool",
                  inputValue: "Bool",
                  resultingType: "List Bool",
                  sampleOutput: "[true, false]",
                  note: "One shape-shifting arrow handles every list kind without rewriting code!",
                  role: "proof"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Generics + Cast-Free Conditional Return Types in One Arrow",
        takeaway:
          "TypeScript conditional return types force unsafe as any casts inside the body; Lean's dependent arrow (x : α) → β x unifies <T> generics and value-indexed returns with zero casts.",
        analogy: {
          world: "Typed Factory Without as any",
          setting:
            "In TypeScript, returning B extends true ? number : string forces an unsafe as any escape hatch; Lean refines the return type automatically in each pattern branch.",
          icon: "vending",
          bridge: [
            {
              realLife: "Button-chosen output shape",
              inLean: "(b : Bool) → PickType b",
              familiar: "TS B extends true ? number : string"
            },
            {
              realLife: "Zero unsafe casts",
              inLean: "| true => 42",
              familiar: "No as any escape hatch"
            },
            {
              realLife: "Type parameter",
              inLean: "(α : Type) → ...",
              familiar: "Java / TS <T>"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Zero-Cast Dispenser",
            caption:
              "Click true or false on the dispenser! Lean narrows PickType b inside each branch so returning 7 or \"ok\" compiles with zero as any casts.",
            durationMs: 2900,
            highlightCode:
              "abbrev PickType : Bool → Type | true => Nat | false => String\ndef runPick : (b : Bool) → PickType b | true => 7 | false => \"ok\"",
            leanCheck:
              "abbrev PickTypeO1 : Bool → Type | true => Nat | false => String\ndef runPickO1 : (b : Bool) → PickTypeO1 b | true => 7 | false => \"ok\"\nexample : runPickO1 true = 7 := rfl",
            funTip:
              "One Lean syntax (x : α) → β x replaces Java/TS <T> generics, method overloads, AND conditional return types with zero runtime casts!",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "CAST-FREE FACTORY DISPENSER",
              machineLabel: "(b:Bool) → PickType b",
              slots: [
                {
                  id: "o-vm-t",
                  coinLabel: "true",
                  coinType: "Bool",
                  outputLabel: "7",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "In the true branch, PickType true reduces to Nat — no cast required!"
                },
                {
                  id: "o-vm-f",
                  coinLabel: "false",
                  coinType: "Bool",
                  outputLabel: "\"ok\"",
                  outputType: "String",
                  chuteShape: "ticket",
                  note: "In the false branch, PickType false reduces to String — verified statically!"
                }
              ],
              activeSlot: 0,
              hint: "Test true vs false to inspect cast-free return narrowing!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Refine Return Type per Branch",
            caption:
              "Turn the dial to verify that each concrete Bool value computes a distinct return type and passes an exact compile-time check.",
            durationMs: 2800,
            highlightCode:
              "def runPick : (b : Bool) → PickType b | true => 42 | false => \"hi\"\nexample : runPick false = \"hi\" := rfl",
            leanCheck:
              "abbrev PickTypeO2 : Bool → Type | true => Nat | false => String\ndef runPickO2 : (b : Bool) → PickTypeO2 b | true => 42 | false => \"hi\"\nexample : runPickO2 false = \"hi\" := rfl",
            visual: {
              template: "dependent-dial",
              title: "NO-CAST CONDITIONAL RETURN",
              signature: "(b : Bool) → PickType b",
              inputParam: "b : Bool",
              cases: [
                {
                  id: "o-t",
                  inputValue: "true",
                  resultingType: "Nat",
                  sampleOutput: "42",
                  note: "Compiler reduces PickType true to Nat and verifies 42 : Nat.",
                  role: "type",
                  selected: true
                },
                {
                  id: "o-f",
                  inputValue: "false",
                  resultingType: "String",
                  sampleOutput: "\"hi\"",
                  note: "Compiler reduces PickType false to String and verifies \"hi\" : String.",
                  role: "prop"
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. TypeScript vs Lean Bridge",
            caption:
              "Because types are ordinary values in Lean, generic functions like genericId : (α : Type) → α → α are just another instance of the exact same dependent arrow!",
            durationMs: 2800,
            highlightCode:
              "def genericId : (α : Type) → α → α := fun _ x => x\nexample : genericId String \"ok\" = \"ok\" := rfl",
            leanCheck:
              "def genericIdO3 : (α : Type) → α → α := fun _ x => x\nexample : genericIdO3 String \"ok\" = \"ok\" := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript Generics",
              toLang: "Lean 4 Dependent Arrow",
              fromCode:
                "function pick<B extends boolean>(b: B):\n  B extends true ? number : string {\n  return (b ? 42 : \"hi\") as any; // unsafe cast!\n}",
              toCode:
                "def pick : (b : Bool) → PickType b\n  | true => 42\n  | false => \"hi\" -- ZERO casts!",
              mappings: [
                {
                  fromTerm: "function<T>(x: T)",
                  toTerm: "(α : Type) → α → α",
                  note: "Generics are just functions taking a Type value",
                  active: true
                },
                {
                  fromTerm: "as any escape hatch",
                  toTerm: "Branch type refinement",
                  note: "Lean narrows b automatically in every match branch!"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "One Π-Arrow Unifies forall a. and Value-Indexed Type Families",
        takeaway:
          "Haskell separates (->), System F forall a., and DataKinds + Singletons; Lean collapses all three into a single dependent function space (x : α) → β x!",
        analogy: {
          world: "Collapsed Term-Type Barrier",
          setting:
            "Instead of faking value-indexed returns with Singletons and TypeFamilies, Lean lets the codomain β x compute directly from the input value x inside one Π-arrow!",
          icon: "vending",
          bridge: [
            {
              realLife: "Value selects chute",
              inLean: "(b : Bool) → β b",
              familiar: "Singletons + TypeFamilies"
            },
            {
              realLife: "Type selects chute",
              inLean: "(α : Type) → α → α",
              familiar: "System F forall a."
            },
            {
              realLife: "Constant codomain",
              inLean: "α → β",
              familiar: "Ordinary (->)"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Evaluate Codomain β(x)",
            caption:
              "Dial between values and types to see β(x) reduce directly inside the codomain — zero singleton boilerplate required!",
            durationMs: 2800,
            highlightCode:
              "abbrev Pick : Bool → Type | true => Nat | false => String\nexample : Pick true = Nat ∧ Pick false = String := ⟨rfl, rfl⟩",
            leanCheck:
              "abbrev PickFp1 : Bool → Type | true => Nat | false => String\nexample : PickFp1 true = Nat ∧ PickFp1 false = String := ⟨rfl, rfl⟩",
            funTip:
              "Ordinary α → β is literally just shorthand for (_ : α) → β when the output type ignores the input!",
            visual: {
              template: "dependent-dial",
              title: "CODOMAIN TYPE FAMILY β(x)",
              signature: "(x : α) → β x",
              inputParam: "Input x",
              cases: [
                {
                  id: "f-t",
                  inputValue: "true",
                  resultingType: "β true ≡ Nat",
                  sampleOutput: "42 : Nat",
                  note: "Codomain depends on the term true — no singleton wrapper needed!",
                  role: "type",
                  selected: true
                },
                {
                  id: "f-f",
                  inputValue: "false",
                  resultingType: "β false ≡ String",
                  sampleOutput: "\"lean\" : String",
                  note: "Codomain reduces to String right inside the kernel.",
                  role: "value"
                },
                {
                  id: "f-nat",
                  inputValue: "Nat",
                  resultingType: "Nat → List Nat",
                  sampleOutput: "[5] : List Nat",
                  note: "Passing a Type gives System F polymorphism via the exact same Π-binder!",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Unified Π-Dispenser",
            caption:
              "Drop either a Type (Nat, Bool) or a Bool value (false) into the Π-dispenser: one single arrow handles both polymorphism and value-indexed codomains.",
            durationMs: 2800,
            highlightCode:
              "example : (fun (α : Type) (x : α) => [x]) Nat 5 = [5] := rfl",
            leanCheck:
              "example : (fun (α : Type) (x : α) => [x]) Nat 5 = [5] := rfl",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "UNIFIED PI-TYPE DISPENSER",
              machineLabel: "(x : α) → β x",
              slots: [
                {
                  id: "f-vm-nat",
                  coinLabel: "Nat",
                  coinType: "Type",
                  outputLabel: "[5]",
                  outputType: "List Nat",
                  chuteShape: "box",
                  note: "System F polymorphism: type parameter Nat yields List Nat."
                },
                {
                  id: "f-vm-bool",
                  coinLabel: "Bool",
                  coinType: "Type",
                  outputLabel: "[true]",
                  outputType: "List Bool",
                  chuteShape: "capsule",
                  note: "Same polymorphic lambda instantiated at Bool yields List Bool."
                },
                {
                  id: "f-vm-val",
                  coinLabel: "false",
                  coinType: "Bool",
                  outputLabel: "\"lean\"",
                  outputType: "String",
                  chuteShape: "gem",
                  note: "Value-indexed family: term false selects codomain String directly!"
                }
              ],
              activeSlot: 0,
              hint: "Click a type or value coin to watch the Π-codomain morph!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Non-Dependent Special Case",
            caption:
              "Weigh (_ : Nat) → Bool against Nat → Bool on the scale: an ordinary function arrow is definitionally identical to a Π-type with a constant codomain!",
            durationMs: 2800,
            highlightCode:
              "example : ((_ : Nat) → Bool) = (Nat → Bool) := rfl",
            leanCheck:
              "example : ((_ : Nat) → Bool) = (Nat → Bool) := rfl",
            visual: {
              template: "balance-scale",
              title: "ARROW AS DEGENERATE PI-TYPE",
              leftPan: { label: "Constant Π", expr: "(_:Nat) → Bool", badge: "Π-type" },
              rightPan: { label: "Plain Arrow", expr: "Nat → Bool", badge: "Arrow" },
              initialTilt: "left",
              steps: [
                {
                  id: "f-bs-1",
                  buttonLabel: "1. Check unused binder",
                  leftExpr: "(_:Nat) → Bool",
                  rightExpr: "Nat → Bool",
                  tilt: "left",
                  rule: "Codomain Bool ignores input",
                  note: "Since Bool does not mention the Nat input, the dependency is vacuous."
                },
                {
                  id: "f-bs-2",
                  buttonLabel: "2. Kernel identity",
                  leftExpr: "Nat → Bool",
                  rightExpr: "Nat → Bool",
                  tilt: "balanced",
                  rule: "Same Expr.forallE ≡ rfl",
                  note: "Lean's kernel has NO separate non-dependent arrow — both are Expr.forallE!"
                }
              ],
              stamp: "≡ rfl"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Π-Types Unify Universal Quantification (∀) and Polymorphism",
        takeaway:
          "In CIC, (x : α) → β x and ∀ x : α, P x elaborate to the exact same kernel constructor Expr.forallE: Type codomains yield polymorphism and Prop codomains yield universal quantification.",
        analogy: {
          world: "Two Sides of One Kernel Π-Binder",
          setting:
            "Every universal theorem ∀ n : Nat, P n IS a dependent function returning a proof of P n — so specializing a theorem to 7 is literally function application h 7!",
          icon: "scale",
          bridge: [
            {
              realLife: "Data-valued family",
              inLean: "(α : Type) → α → α",
              familiar: "Coq forall A : Type, A -> A"
            },
            {
              realLife: "Prop-valued family",
              inLean: "∀ n : Nat, n = n",
              familiar: "Universal quantifier ∀"
            },
            {
              realLife: "Kernel identity",
              inLean: "((n : Nat) → n = n) = (∀ n, n = n)",
              familiar: "Single Expr.forallE"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Specialize a Π-Term",
            caption:
              "Dial through concrete indices 0, 7, and n + 1 on reflAll : (n : Nat) → n = n: applying the Π-term specializes the proposition directly!",
            durationMs: 2800,
            highlightCode:
              "theorem reflAll : (n : Nat) → n = n := fun _ => rfl\nexample : reflAll 7 = rfl := rfl",
            leanCheck:
              "theorem reflAllP1 : (n : Nat) → n = n := fun _ => rfl\nexample : reflAllP1 7 = rfl := rfl",
            funTip:
              "Applying a universally quantified theorem h : ∀ n, P n to 7 is literally function application h 7 — identical to polymorphic instantiation!",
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
                  note: "Applying the Π-term to 0 yields a proof of 0 = 0.",
                  role: "proof",
                  selected: true
                },
                {
                  id: "p-7",
                  inputValue: "7",
                  resultingType: "7 = 7",
                  sampleOutput: "reflAll 7",
                  note: "Applying the exact same Π-term to 7 yields a proof of 7 = 7.",
                  role: "proof"
                },
                {
                  id: "p-succ",
                  inputValue: "n + 1",
                  resultingType: "n + 1 = n + 1",
                  sampleOutput: "reflAll (n + 1)",
                  note: "Works uniformly for any symbolic term n + 1 as well!",
                  role: "prop"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Exact Kernel Identity",
            caption:
              "Weigh (n : Nat) → n = n against ∀ n : Nat, n = n on the scale: they are not merely equivalent — they are definitionally identical by rfl!",
            durationMs: 2800,
            highlightCode:
              "example : ((n : Nat) → n = n) = (∀ n : Nat, n = n) := rfl",
            leanCheck:
              "example : ((n : Nat) → n = n) = (∀ n : Nat, n = n) := rfl",
            visual: {
              template: "balance-scale",
              title: "PI-ARROW VS FORALL IN KERNEL",
              leftPan: { label: "Dependent Arrow", expr: "(n:Nat) → n=n", badge: "Arrow" },
              rightPan: { label: "Universal ∀", expr: "∀ n:Nat, n=n", badge: "Logic" },
              initialTilt: "left",
              steps: [
                {
                  id: "p-bs-1",
                  buttonLabel: "1. Parse both notations",
                  leftExpr: "(n:Nat) → n=n",
                  rightExpr: "∀ n:Nat, n=n",
                  tilt: "left",
                  rule: "Surface syntax only",
                  note: "Both notations desugar to the exact same kernel Expr.forallE node."
                },
                {
                  id: "p-bs-2",
                  buttonLabel: "2. Compare via rfl",
                  leftExpr: "Expr.forallE",
                  rightExpr: "Expr.forallE",
                  tilt: "balanced",
                  rule: "Definitional equality (rfl)",
                  note: "Zero coercion or theorem needed — Eq.refl proves them identical!"
                }
              ],
              stamp: "≡ Expr.forallE"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Data vs Logic Mirror",
            caption:
              "Under Curry-Howard, polymorphism in Type and universal quantification in Prop are two faces of the single kernel Π-constructor.",
            durationMs: 2800,
            highlightCode:
              "example : ∀ p : Prop, p → p := fun _ hp => hp",
            leanCheck:
              "example : ∀ p : Prop, p → p := fun _ hp => hp",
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
                  leftCode: "(b : Bool) → PickType b",
                  leftLabel: "Value-indexed return",
                  rightCode: "∀ n : Nat, n + 0 = n",
                  rightLabel: "Universal theorem",
                  active: true
                }
              ],
              bridgeLabel: "Identical Expr.forallE in Lean's kernel!",
              unified: true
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
      "Curly braces {α : Type} tell Lean to fill in obvious arguments automatically from context; @f turns manual mode back on whenever you want full control.",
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
        title: "The Auto-Fill Detective ({ }) & Manual Override (@)",
        takeaway:
          "When you hand a clerk 5, they already know it is a number! Curly braces around a hidden box-kind slot let Lean fill in obvious labels automatically, and @ switches manual mode back on.",
        analogy: {
          world: "Smart Auto-Fill Detective",
          setting:
            "Handing a clerk 5 already proves it is a number — you shouldn't have to shout NUMBER! 5! every time. Curly braces around a box-kind placeholder let Lean fill in obvious labels automatically, and @ turns manual mode back on!",
          icon: "lens",
          bridge: [
            { realLife: "Auto-filled box kind", inLean: "{α : Type}" },
            { realLife: "Clue Lean reads", inLean: "5 is a Nat" },
            { realLife: "Manual override switch", inLean: "@ident Nat 5" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Watch the Detective Guess",
            caption:
              "Click any call below! Because myIdent puts its hidden box-kind slot in curly braces, Lean plays detective and fills in the obvious label from your input.",
            durationMs: 2900,
            highlightCode:
              "def myIdent {α : Type} (x : α) : α := x\nexample : myIdent 5 = 5 ∧ myIdent \"hi\" = \"hi\" := ⟨rfl, rfl⟩",
            leanCheck:
              "def myIdentB1 {α : Type} (x : α) : α := x\nexample : myIdentB1 5 = 5 ∧ myIdentB1 \"hi\" = \"hi\" := ⟨rfl, rfl⟩",
            funTip:
              "Curious what Lean auto-filled behind the scenes? Put @ in front of any function name to show every hidden slot!",
            visual: {
              template: "dependent-dial",
              title: "AUTO-FILL DETECTIVE",
              signature: "ident {box kind} (x) : same",
              inputParam: "You write:",
              promptHint: "Click a call to see what Lean fills in silently!",
              cases: [
                {
                  id: "i-nat",
                  inputValue: "ident 5",
                  resultingType: "Auto: Nat",
                  sampleOutput: "5 : Nat",
                  note: "5 is a number (Nat), so Lean fills the hidden box-kind slot with Nat automatically!",
                  role: "type",
                  selected: true
                },
                {
                  id: "i-str",
                  inputValue: "ident \"cat\"",
                  resultingType: "Auto: String",
                  sampleOutput: "\"cat\" : String",
                  note: "\"cat\" is a word (String), so Lean fills the hidden box-kind slot with String silently!",
                  role: "value"
                },
                {
                  id: "i-at",
                  inputValue: "@ident Bool true",
                  inputBadge: "manual @",
                  resultingType: "Manual override!",
                  sampleOutput: "true : Bool",
                  note: "Putting @ in front switches off auto-fill so you can hand-pick every slot!",
                  role: "prop"
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Curtain On ({ }) vs Off (@)",
            caption:
              "Open and close the stage curtain! Normal ident 5 keeps the hidden box-kind slot tucked backstage; adding @ pulls the box kind right onto the front of the stage.",
            durationMs: 2800,
            highlightCode:
              "def myIdent {α : Type} (x : α) : α := x\nexample : @myIdent Bool true = myIdent true := rfl",
            leanCheck:
              "def myIdentB2 {α : Type} (x : α) : α := x\nexample : @myIdentB2 Bool true = myIdentB2 true := rfl",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "AUTO-FILL CURTAIN ({ } VS @)",
              scenes: [
                {
                  id: "b-imp-auto",
                  triggerLabel: "Normal: ident 5",
                  focusedExpr: "ident 5",
                  contextItems: [
                    { name: "x", value: "5 (you type)", visible: true, highlight: true },
                    { name: "box kind", value: "Nat (auto!)", visible: false }
                  ],
                  goalOrResult: "Returns 5 cleanly!",
                  note: "Curly braces keep the obvious box-kind label tucked neatly behind the curtain."
                },
                {
                  id: "b-imp-at",
                  triggerLabel: "Manual: @ident Nat 5",
                  focusedExpr: "@ident Nat 5",
                  contextItems: [
                    { name: "box kind", value: "Nat (manual)", visible: true, highlight: true },
                    { name: "x", value: "5", visible: true }
                  ],
                  goalOrResult: "Returns 5 (all slots shown!)",
                  note: "Putting @ in front opens the curtain so you supply the box kind yourself!"
                }
              ],
              initialScene: 0,
              hint: "Toggle Normal vs Manual @ to open the curtain!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Same Result, Half the Typing",
            caption:
              "Weigh @myIdent Nat 5 against myIdent 5 on the scale: Lean builds the exact same finished answer while saving you all the repetitive typing!",
            durationMs: 2800,
            highlightCode:
              "def myIdent {α : Type} (x : α) : α := x\nexample : @myIdent Nat 5 = myIdent 5 := rfl",
            leanCheck:
              "def myIdentB3 {α : Type} (x : α) : α := x\nexample : @myIdentB3 Nat 5 = myIdentB3 5 := rfl",
            visual: {
              template: "balance-scale",
              title: "MANUAL VS AUTO-FILL",
              leftPan: { label: "Manual @", expr: "@myIdent Nat 5", badge: "All typed" },
              rightPan: { label: "Auto-Fill", expr: "myIdent 5", badge: "Short!" },
              initialTilt: "left",
              steps: [
                {
                  id: "b-imp-s1",
                  buttonLabel: "1. Read clue 5 : Nat",
                  leftExpr: "@myIdent Nat 5",
                  rightExpr: "myIdent 5",
                  tilt: "left",
                  rule: "Detective fills box kind: Nat",
                  note: "Lean spots that 5 is a Nat and fills the hidden slot behind the scenes."
                },
                {
                  id: "b-imp-s2",
                  buttonLabel: "2. Compare results",
                  leftExpr: "5",
                  rightExpr: "5",
                  tilt: "balanced",
                  rule: "Exact same answer ✓",
                  note: "Half the typing, 100% of the safety — both give the exact same 5!"
                }
              ],
              stamp: "Identical ✓"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Inferred Generics (<T>) vs Explicit Type Arguments (@f)",
        takeaway:
          "Just as TypeScript and C# infer <T> in ident(5) while allowing ident<number>(5), Lean marks inferred parameters with {α} and exposes all of them with @.",
        analogy: {
          world: "IDE Generic Type Inference",
          setting:
            "Call ident(5) and your compiler infers T = number from the argument or return annotation; pass @ident Nat 5 whenever you want the explicit ident<number>(5) form.",
          icon: "lens",
          bridge: [
            {
              realLife: "Auto-inferred slot",
              inLean: "{α : Type}",
              familiar: "ident(5) infers <T>"
            },
            {
              realLife: "Explicit override",
              inLean: "@ident Nat 5",
              familiar: "ident<number>(5)"
            },
            {
              realLife: "Return-type hint",
              inLean: "(ident [] : List Bool)",
              familiar: "const xs: boolean[] = ident([])"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Call-Site Unification",
            caption:
              "Click through three call sites: Lean unifies {α} from an input argument, from the expected return type, or directly from manual @.",
            durationMs: 2800,
            highlightCode:
              "def ident {α : Type} (x : α) := x\nexample : ident 42 = 42 := rfl",
            leanCheck:
              "def identOop1 {α : Type} (x : α) := x\nexample : identOop1 42 = 42 := rfl",
            funTip:
              "Lean can infer {α} from EITHER an argument (ident 5) OR the expected return type ((ident [] : List Bool))!",
            visual: {
              template: "dependent-dial",
              title: "CALL-SITE UNIFICATION",
              signature: "ident {α : Type} (x : α) : α",
              inputParam: "Call expression",
              cases: [
                {
                  id: "o-1",
                  inputValue: "ident 5",
                  resultingType: "α := Nat",
                  sampleOutput: "5 : Nat",
                  note: "Unified directly from argument 5 : Nat.",
                  role: "type",
                  selected: true
                },
                {
                  id: "o-2",
                  inputValue: "ident [] : List",
                  resultingType: "α := List Bool",
                  sampleOutput: "[] : List Bool",
                  note: "Unified backwards from the expected return type annotation!",
                  role: "value"
                },
                {
                  id: "o-3",
                  inputValue: "@ident Nat 5",
                  inputBadge: "explicit",
                  resultingType: "All explicit",
                  sampleOutput: "5 : Nat",
                  note: "@ disables inference and passes every implicit argument by position.",
                  role: "prop"
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Inspect Hidden Slots",
            caption:
              "Toggle all three calling conventions on stage: full inference (ident 5), positional override (@ident Nat 5), and named pinning (ident (α := Nat) 5).",
            durationMs: 2800,
            highlightCode:
              "example : @ident Nat 5 = ident 5 := rfl",
            leanCheck:
              "def identOop2 {α : Type} (x : α) := x\nexample : @identOop2 Nat 5 = identOop2 5 := rfl",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "EXPOSING IMPLICIT SLOTS",
              scenes: [
                {
                  id: "o-sc-1",
                  triggerLabel: "ident 5 (Inferred)",
                  focusedExpr: "ident 5",
                  contextItems: [
                    { name: "x", value: "5 : Nat", visible: true, highlight: true },
                    { name: "α", value: "?α := Nat", visible: false }
                  ],
                  goalOrResult: "5 : Nat (inferred)",
                  note: "Like ident(5) in TypeScript — generic type arg stays hidden."
                },
                {
                  id: "o-sc-2",
                  triggerLabel: "@ident Nat 5",
                  focusedExpr: "@ident Nat 5",
                  contextItems: [
                    { name: "α", value: "Nat", visible: true, highlight: true },
                    { name: "x", value: "5 : Nat", visible: true }
                  ],
                  goalOrResult: "5 : Nat (all explicit)",
                  note: "Like ident<number>(5) — every implicit parameter becomes positional."
                },
                {
                  id: "o-sc-3",
                  triggerLabel: "ident (α := Nat) 5",
                  focusedExpr: "ident (α := Nat) 5",
                  contextItems: [
                    { name: "α", value: "Nat (named)", visible: true, highlight: true },
                    { name: "x", value: "5 : Nat", visible: true }
                  ],
                  goalOrResult: "5 : Nat (pinned α)",
                  note: "Named arguments let you pin just ONE implicit without turning off the rest!"
                }
              ],
              initialScene: 0,
              hint: "Compare inferred, @ positional, and named (α := Nat) calls!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. TS / Java Bridge",
            caption:
              "Even an empty collection [] infers its element type seamlessly once the return type is annotated.",
            durationMs: 2800,
            highlightCode:
              "def ident {α : Type} (x : α) : α := x\nexample : (ident [] : List Bool) = [] := rfl",
            leanCheck:
              "def identOop3 {α : Type} (x : α) : α := x\nexample : (identOop3 [] : List Bool) = [] := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java",
              toLang: "Lean 4",
              fromCode:
                "function ident<T>(x: T): T { return x; }\nident(5);           // T inferred\nident<number>(5);   // T explicit",
              toCode:
                "def ident {α : Type} (x : α) : α := x\nident 5             -- α inferred\n@ident Nat 5        -- α explicit",
              mappings: [
                {
                  fromTerm: "<T> inferred at call",
                  toTerm: "{α : Type}",
                  note: "Lean inserts a placeholder _ and solves it by unification",
                  active: true
                },
                {
                  fromTerm: "ident<number>(5)",
                  toTerm: "@ident Nat 5",
                  note: "@ exposes every implicit argument explicitly"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Elaboration Metavariables {α}, @f, and Named Pinning (α := Nat)",
        takeaway:
          "Because types are ordinary arguments in Lean, {α} tells the elaborator to insert a unification metavariable ?α, while @f and (α := Nat) mirror Haskell TypeApplications.",
        analogy: {
          world: "Unification Metavariable Solver",
          setting:
            "Every {α} binder inserts a fresh hole ?α that Lean's bidirectional elaborator solves from arguments or expected return types — and (α := Nat) pins a single hole surgically!",
          icon: "lens",
          bridge: [
            {
              realLife: "Auto-inserted hole",
              inLean: "{α : Type} → ?α",
              familiar: "Haskell forall a."
            },
            {
              realLife: "Expose every arg",
              inLean: "@ident Nat 5",
              familiar: "id @Int 5"
            },
            {
              realLife: "Pin one implicit",
              inLean: "ident (α := Nat) 5",
              familiar: "Named TypeApplication"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Watch ?α Solve Live",
            caption:
              "Step through the elaborator lens! Watch ident [1, 2] insert a metavariable ?α and solve ?α := List Nat by unification.",
            durationMs: 2800,
            highlightCode:
              "def ident {α : Type} (x : α) : α := x\nexample : ident [1, 2] = [1, 2] := rfl",
            leanCheck:
              "def identFp1 {α : Type} (x : α) : α := x\nexample : identFp1 [1, 2] = [1, 2] := rfl",
            funTip:
              "When a function has five implicit arguments and you only need to specify one, write f (α := Nat) instead of @f Nat _ _ _ _!",
            visual: {
              template: "rewrite-lens",
              title: "METAVARIABLE UNIFICATION",
              goalBadge: "ident [1, 2]",
              steps: [
                {
                  id: "f-imp-1",
                  actionLabel: "Surface call",
                  ruleNote: "User writes ident [1, 2] omitting the {α : Type} parameter.",
                  beforeExpr: "",
                  focusExpr: "ident [1, 2]",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "f-imp-2",
                  actionLabel: "Insert ?α",
                  ruleNote: "Elaborator inserts a fresh metavariable ?α for the {α} binder.",
                  beforeExpr: "@ident ",
                  focusExpr: "?α",
                  afterExpr: " [1, 2]",
                  status: "rewriting"
                },
                {
                  id: "f-imp-3",
                  actionLabel: "Solve ?α",
                  ruleNote: "Unifying [1, 2] : List Nat solves ?α := List Nat cleanly!",
                  beforeExpr: "@ident ",
                  focusExpr: "(List Nat)",
                  afterExpr: " [1, 2] ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Toggle {α} vs @ vs (α := T)",
            caption:
              "Turn the dial to compare full unification, surgical named pinning (α := Nat), and full positional explicit mode (@ident).",
            durationMs: 2800,
            highlightCode:
              "def ident {α : Type} (x : α) : α := x\nexample : ident (α := Nat) 5 = 5 := rfl",
            leanCheck:
              "def identFp2 {α : Type} (x : α) : α := x\nexample : identFp2 (α := Nat) 5 = 5 := rfl",
            visual: {
              template: "dependent-dial",
              title: "IMPLICIT CONTROL MODES",
              signature: "ident {α : Type} (x : α) : α",
              inputParam: "Override mode",
              cases: [
                {
                  id: "fp-auto",
                  inputValue: "ident 5",
                  inputBadge: "auto",
                  resultingType: "?α unified",
                  sampleOutput: "5 : Nat",
                  note: "Elaborator solves ?α := Nat automatically from 5.",
                  role: "type",
                  selected: true
                },
                {
                  id: "fp-named",
                  inputValue: "(α := Nat)",
                  inputBadge: "surgical",
                  resultingType: "Pins α only",
                  sampleOutput: "ident (α:=Nat) 5",
                  note: "Leaves all other implicit & type-class args inferred!",
                  role: "value"
                },
                {
                  id: "fp-at",
                  inputValue: "@ident Nat 5",
                  inputBadge: "all explicit",
                  resultingType: "No auto-fill",
                  sampleOutput: "5 : Nat",
                  note: "Exposes every {} and [] binder just like Haskell TypeApplications.",
                  role: "prop"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Bidirectional Context Flow",
            caption:
              "Open the stage curtain on []! Alone, [] has an unsolved metavariable ?α; an expected type annotation (: List Nat) flows inward to solve ?α immediately.",
            durationMs: 2800,
            highlightCode:
              "example : (List.nil (α := Nat)) = ([] : List Nat) := rfl",
            leanCheck:
              "example : (List.nil (α := Nat)) = ([] : List Nat) := rfl",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "BIDIRECTIONAL TYPE FLOW",
              scenes: [
                {
                  id: "fp-sc-1",
                  triggerLabel: "Bare [] (Stuck)",
                  focusedExpr: "@List.nil ?α",
                  contextItems: [
                    { name: "?α", value: "unsolved hole!", visible: false, highlight: true }
                  ],
                  goalOrResult: "Cannot infer ?α yet!",
                  note: "Empty list [] carries no element clues, so ?α remains unsolved on its own."
                },
                {
                  id: "fp-sc-2",
                  triggerLabel: "([] : List Nat)",
                  focusedExpr: "@List.nil Nat",
                  contextItems: [
                    { name: "expected", value: "List Nat", visible: true },
                    { name: "?α", value: "Nat (solved!)", visible: true, highlight: true }
                  ],
                  goalOrResult: "@List.nil Nat ✓",
                  note: "Bidirectional checking propagates List Nat inward, solving ?α := Nat!"
                }
              ],
              initialScene: 0,
              hint: "Toggle bare [] vs annotated ([] : List Nat)!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Binder Kinds (), {}, {{}}, [] & Elaboration to Kernel Terms",
        takeaway:
          "Lean's kernel knows only explicit applications — the elaborator resolves {} (eager), {{}} (lazy/weak), and [] (type-class) into fully explicit kernel terms, and @ reveals every slot.",
        analogy: {
          world: "Elaborator-to-Kernel Lens",
          setting:
            "Every implicit binder is an elaboration instruction, never a kernel primitive: {} inserts metavariables eagerly, {{}} waits for an explicit argument, and [] invokes type-class search.",
          icon: "microscope",
          bridge: [
            {
              realLife: "Unification implicit",
              inLean: "{x : α}",
              familiar: "Coq {x} / Agda {x}"
            },
            {
              realLife: "Type-class implicit",
              inLean: "[Inst α]",
              familiar: "Coq {Inst : Class}"
            },
            {
              realLife: "Full explicit kernel term",
              inLean: "@List.nil Nat",
              familiar: "Coq @nil nat"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Compare All 4 Binder Kinds",
            caption:
              "Dial across all four Lean binder forms: explicit (), eager implicit {}, weak implicit {{}}, and instance implicit [].",
            durationMs: 2800,
            highlightCode:
              "def weakId {{α : Type}} (x : α) : α := x\nexample : weakId 7 = 7 := rfl",
            leanCheck:
              "def weakIdP1 {{α : Type}} (x : α) : α := x\nexample : weakIdP1 7 = 7 := rfl",
            funTip:
              "Kernel terms NEVER contain implicit holes — ([] : List Nat) and @List.nil Nat elaborate to the exact same kernel expression!",
            visual: {
              template: "dependent-dial",
              title: "LEAN 4 BINDER KINDS",
              signature: "(), {}, {{}}, []",
              inputParam: "Binder",
              cases: [
                {
                  id: "pb-exp",
                  inputValue: "(x : α)",
                  inputBadge: "Explicit",
                  resultingType: "User supplies",
                  sampleOutput: "f x",
                  note: "Standard explicit parameter — always passed by the caller.",
                  role: "neutral",
                  selected: true
                },
                {
                  id: "pb-imp",
                  inputValue: "{x : α}",
                  inputBadge: "Eager",
                  resultingType: "Unification ?x",
                  sampleOutput: "Inserted eagerly",
                  note: "Inserted immediately whenever f is mentioned (like Coq maximally inserted).",
                  role: "type"
                },
                {
                  id: "pb-weak",
                  inputValue: "{{x : α}}",
                  inputBadge: "Weak",
                  resultingType: "Lazy ?x",
                  sampleOutput: "Waits for arg",
                  note: "Only inserted once a following explicit argument is supplied (great for higher-order passing!).",
                  role: "value"
                },
                {
                  id: "pb-inst",
                  inputValue: "[Inst α]",
                  inputBadge: "Instance",
                  resultingType: "TC Synthesis",
                  sampleOutput: "Auto instance",
                  note: "Discharged by tabled type-class search; exposed explicitly by @.",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Elaborate [] → @List.nil Nat",
            caption:
              "Step through the elaboration lens: surface syntax ([] : List Nat) inserts ?α, unifies List ?α =?= List Nat, and hands the kernel @List.nil Nat.",
            durationMs: 2800,
            highlightCode:
              "example : (@List.nil Nat) = ([] : List Nat) := rfl",
            leanCheck:
              "example : (@List.nil Nat) = ([] : List Nat) := rfl",
            visual: {
              template: "rewrite-lens",
              title: "ELABORATION TO KERNEL TERM",
              steps: [
                {
                  id: "p-s1",
                  actionLabel: "Surface syntax",
                  ruleNote: "User omits implicit type argument {α}.",
                  beforeExpr: "(",
                  focusExpr: "[]",
                  afterExpr: " : List Nat)",
                  status: "start",
                  selected: true
                },
                {
                  id: "p-s2",
                  actionLabel: "Insert ?α",
                  ruleNote: "Elaborator inserts ?α and unifies List ?α =?= List Nat.",
                  beforeExpr: "@List.nil ",
                  focusExpr: "?α",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "p-s3",
                  actionLabel: "Kernel term",
                  ruleNote: "Kernel receives fully explicit @List.nil Nat!",
                  beforeExpr: "",
                  focusExpr: "@List.nil Nat",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Surface vs Kernel Equality",
            caption:
              "Weigh explicit @List.cons Nat 1 (@List.nil Nat) against [1] on the scale: after elaboration, both are the exact same kernel term!",
            durationMs: 2800,
            highlightCode:
              "example : @List.cons Nat 1 (@List.nil Nat) = [1] := rfl",
            leanCheck:
              "example : @List.cons Nat 1 (@List.nil Nat) = [1] := rfl",
            visual: {
              template: "balance-scale",
              title: "EXPLICIT VS SURFACE KERNEL TERM",
              leftPan: { label: "Explicit @", expr: "@cons Nat 1 nil", badge: "Kernel" },
              rightPan: { label: "Surface", expr: "[1]", badge: "Sugar" },
              initialTilt: "left",
              steps: [
                {
                  id: "p-imp-bs1",
                  buttonLabel: "1. Expand [1]",
                  leftExpr: "@cons Nat 1 nil",
                  rightExpr: "cons ?α 1 nil",
                  tilt: "left",
                  rule: "Elaborator fills ?α := Nat",
                  note: "Literal [1] expands to List.cons 1 List.nil with inferred Nat."
                },
                {
                  id: "p-imp-bs2",
                  buttonLabel: "2. Compare kernel AST",
                  leftExpr: "@cons Nat 1 nil",
                  rightExpr: "@cons Nat 1 nil",
                  tilt: "balanced",
                  rule: "Identical AST (rfl)",
                  note: "Both sides check as the exact same explicit kernel application!"
                }
              ],
              stamp: "≡ Kernel AST"
            }
          }
        ]
      }
    }
  },

  /* 4. Propositions and Proofs — Disjunction (p ∨ q) — BUG #5 FIX */
  {
    id: "tpil4-dense-disjunction",
    conceptTag: "Disjunction (p ∨ q)",
    summary:
      "Building p ∨ q only needs ONE door (Or.inl or Or.inr), whereas USING p ∨ q forces you to prepare a plan for BOTH doors (Or.elim)!",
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
          "To build an either-or envelope (p ∨ q), pick whichever door you have a key for (Or.inl or Or.inr). To open someone else's mystery envelope, you must prepare a backup plan for BOTH doors!",
        analogy: {
          world: "Two-Door Mystery Envelope",
          setting:
            "Putting a ticket into an A-or-B envelope only takes ONE ticket (left door OR right door). Opening someone else's sealed envelope means you don't know which ticket is inside — so you need a working plan for BOTH!",
          icon: "lock",
          bridge: [
            { realLife: "Left door key", inLean: "Or.inl hp" },
            { realLife: "Right door key", inLean: "Or.inr hq" },
            { realLife: "Two-plan opener", inLean: "Or.elim h planA planB" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Build With ONE Door",
            caption:
              "Click either key (Or.inl hp or Or.inr hq)! Just ONE door key is enough to build p ∨ q.",
            durationMs: 2900,
            highlightCode: "example (p q : Prop) (hp : p) : p ∨ q := Or.inl hp",
            leanCheck: "example (p q : Prop) (hp : p) : p ∨ q := Or.inl hp",
            funTip:
              "Proving p or q is easy (pick 1 door!). Using p or q is careful work (handle BOTH doors so you're ready either way!).",
            visual: {
              template: "lock-and-key",
              mode: "or-door",
              lockTitle: "OR Door (p ∨ q)",
              lockExpr: "p ∨ q",
              keys: [
                {
                  id: "k-l",
                  label: "Or.inl hp",
                  fitsLabel: "Left door: uses proof of p",
                  inserted: true,
                  role: "proof"
                },
                {
                  id: "k-r",
                  label: "Or.inr hq",
                  fitsLabel: "Right door: uses proof of q",
                  inserted: false,
                  role: "value"
                }
              ],
              unlocked: true,
              stampText: "EITHER DOOR WORKS ✓",
              funCaption: "Click either key — proving p ∨ q only takes ONE side!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Use With BOTH Plans",
            caption:
              "Now flip the job around! Someone hands you a mystery envelope h : p ∨ q. Click BOTH backup plans below (planL for p → r and planR for q → r) to unlock the vault and reach target r!",
            durationMs: 2900,
            highlightCode:
              "example (p q r : Prop) (h : p ∨ q) (planL : p → r) (planR : q → r) : r :=\n  Or.elim h planL planR",
            leanCheck:
              "example (p q r : Prop) (h : p ∨ q) (planL : p → r) (planR : q → r) : r := Or.elim h planL planR",
            visual: {
              template: "lock-and-key",
              mode: "and-vault",
              lockTitle: "Use Mystery h : p ∨ q",
              lockExpr: "Need BOTH plans → r",
              keys: [
                {
                  id: "plan-l",
                  label: "planL : p → r",
                  fitsLabel: "If p is inside → reaches r",
                  inserted: false,
                  role: "proof"
                },
                {
                  id: "plan-r",
                  label: "planR : q → r",
                  fitsLabel: "If q is inside → reaches r",
                  inserted: false,
                  role: "value"
                }
              ],
              unlocked: false,
              stampText: "BOTH PLANS READY → r ✓",
              funCaption: "Click BOTH backup plans — you must reach r no matter which door was used!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Trace Or.elim in Lean",
            caption:
              "Click either branch in the tree! Or.elim checks both doors and guarantees you land safely on q ∨ p either way.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (h : p ∨ q) : q ∨ p :=\n  Or.elim h (fun hp => Or.inr hp) (fun hq => Or.inl hq)",
            leanCheck:
              "example (p q : Prop) (h : p ∨ q) : q ∨ p := Or.elim h (fun hp => Or.inr hp) (fun hq => Or.inl hq)",
            visual: {
              template: "inductive-tree",
              rootLabel: "h : p ∨ q",
              rootType: "Or.elim checks BOTH doors",
              probe: { label: "Trace branch → q ∨ p", targetBranchIndex: 0 },
              branches: [
                {
                  ctor: "Or.inl hp",
                  payload: "hp : p",
                  result: "Or.inr hp : q ∨ p ✓",
                  active: true,
                  role: "proof"
                },
                {
                  ctor: "Or.inr hq",
                  payload: "hq : q",
                  result: "Or.inl hq : q ∨ p ✓",
                  active: true,
                  role: "value"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Discriminated Union Construction vs Exhaustive Switch (Or.elim)",
        takeaway:
          "Constructing a tagged union Or<P, Q> picks just ONE tag (Or.inl or Or.inr), while consuming it must pass Lean's exhaustive switch check covering both variants with one common return type r.",
        analogy: {
          world: "Exhaustive Tagged-Union Switch",
          setting:
            "Creating a union object fills only one tag, but reading it must satisfy the compiler's exhaustive switch bouncer — missing a branch or returning mismatched types gets rejected!",
          icon: "scanner",
          bridge: [
            {
              realLife: "Pick one variant tag",
              inLean: "Or.inl / Or.inr",
              familiar: "{ tag: 'L', p } | { tag: 'R', q }"
            },
            {
              realLife: "Exhaustive switch",
              inLean: "Or.elim h f g",
              familiar: "switch (h.tag) { ... }"
            },
            {
              realLife: "Method-style call",
              inLean: "h.elim f g",
              familiar: "h.match(f, g)"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Construct One Variant",
            caption:
              "Click either door key! Just like building a tagged union in TypeScript, constructing p ∨ q only picks ONE tag (Or.inl or Or.inr).",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (hp : p) : p ∨ q := Or.inl hp",
            leanCheck:
              "example (p q : Prop) (hp : p) : p ∨ q := Or.inl hp",
            funTip:
              "Lean's dot notation lets you write h.elim Or.inr Or.inl cleanly — just like calling .match(onLeft, onRight) on a tagged union!",
            visual: {
              template: "lock-and-key",
              mode: "or-door",
              lockTitle: "Tagged Union Or<P, Q>",
              lockExpr: "p ∨ q",
              keys: [
                {
                  id: "oo-l",
                  label: "Or.inl hp",
                  fitsLabel: "tag = 'L', payload hp : p",
                  inserted: true,
                  role: "type"
                },
                {
                  id: "oo-r",
                  label: "Or.inr hq",
                  fitsLabel: "tag = 'R', payload hq : q",
                  inserted: false,
                  role: "value"
                }
              ],
              unlocked: true,
              stampText: "ONE TAG CONSTRUCTS UNION ✓",
              funCaption: "Toggle between the two variant constructors!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Exhaustive Switch Gate",
            caption:
              "Scan three switch handlers at the compiler gate! Only a handler that covers BOTH inl and inr and returns the exact same target r passes.",
            durationMs: 2900,
            highlightCode:
              "example (p q r : Prop) (h : p ∨ q) (fp : p → r) (fq : q → r) : r :=\n  Or.elim h fp fq",
            leanCheck:
              "example (p q r : Prop) (h : p ∨ q) (fp : p → r) (fq : q → r) : r := Or.elim h fp fq",
            visual: {
              template: "bouncer-gate",
              title: "EXHAUSTIVE SWITCH BOUNCER",
              gateRule: "Or.elim requires BOTH inl and inr returning the exact same r!",
              scannerLabel: "Exhaustive Scan",
              visitors: [
                {
                  id: "oo-v1",
                  name: "Only case inl",
                  badge: "Missing inr",
                  pass: false,
                  verdict: "Incomplete Switch!",
                  reason: "What if h came from Or.inr hq? Lean refuses non-exhaustive handlers at compile time!"
                },
                {
                  id: "oo-v2",
                  name: "Mixed returns",
                  badge: "r1 vs r2",
                  pass: false,
                  verdict: "Type Mismatch!",
                  reason: "Both branches must return the exact same target proposition r."
                },
                {
                  id: "oo-v3",
                  name: "Both inl & inr",
                  badge: "fp & fq → r",
                  pass: true,
                  verdict: "Exhaustive Switch OK!",
                  reason: "Both variants are covered and converge to r — Or.elim h fp fq compiles!"
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "o3",
            stepBadge: "3. Parallel Branch Convergence",
            caption:
              "Inspect both conveyor lanes! Both tags run through their respective handlers and converge cleanly onto the common return type q ∨ p.",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (h : p ∨ q) : q ∨ p := h.elim Or.inr Or.inl",
            leanCheck:
              "example (p q : Prop) (h : p ∨ q) : q ∨ p := h.elim Or.inr Or.inl",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "UNION BRANCHES CONVERGING TO q ∨ p",
              stations: [
                {
                  id: "oo-lane-l",
                  label: "case inl",
                  item: "Or.inr hp",
                  status: "ok",
                  note: "Left payload hp : p maps into the right side of q ∨ p."
                },
                {
                  id: "oo-lane-r",
                  label: "case inr",
                  item: "Or.inl hq",
                  status: "ok",
                  note: "Right payload hq : q maps into the left side of q ∨ p."
                }
              ],
              interactiveStep: 0,
              hint: "Click either branch lane to see both tags converge to q ∨ p!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Coproduct in Prop: Or.elim Is either, With Proof Erasure",
        takeaway:
          "p ∨ q is the Prop twin of Either p q: Left/Right become Or.inl/Or.inr, either becomes Or.elim — and because Prop proofs are erased at runtime, Or.elim can only target Prop!",
        analogy: {
          world: "Prop Coproduct & Erasure Gate",
          setting:
            "Every coproduct has two injections (Or.inl / Or.inr) and one universal eliminator (Or.elim), plus one crucial Lean boundary: erased Prop proofs cannot branch to compute runtime Type data!",
          icon: "lock",
          bridge: [
            {
              realLife: "Coproduct injections",
              inLean: "Or.inl / Or.inr",
              familiar: "Haskell Left / Right"
            },
            {
              realLife: "Universal eliminator",
              inLean: "Or.elim h f g",
              familiar: "either f g e"
            },
            {
              realLife: "Erasure boundary",
              inLean: "r : Prop (not Type)",
              familiar: "Use Sum for runtime data"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Coproduct Injections",
            caption:
              "Click either door! Just like Left and Right for Either, strictly ONE injection (Or.inl or Or.inr) constructs p ∨ q.",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (hq : q) : p ∨ q := Or.inr hq",
            leanCheck:
              "example (p q : Prop) (hq : q) : p ∨ q := Or.inr hq",
            funTip:
              "Need to branch on a disjunction and return a runtime Nat? Use Sum α β (in Type) instead of Or p q (in Prop)!",
            visual: {
              template: "lock-and-key",
              mode: "or-door",
              lockTitle: "Prop Coproduct (p ∨ q)",
              lockExpr: "p ∨ q : Prop",
              keys: [
                {
                  id: "fp-inl",
                  label: "Or.inl hp",
                  fitsLabel: "Left injection (p → p ∨ q)",
                  inserted: false,
                  role: "proof"
                },
                {
                  id: "fp-inr",
                  label: "Or.inr hq",
                  fitsLabel: "Right injection (q → p ∨ q)",
                  inserted: true,
                  role: "value"
                }
              ],
              unlocked: true,
              stampText: "SINGLE INJECTION SUFFICES ✓",
              funCaption: "Click either injection to switch which side inhabits p ∨ q!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Universal Property (either)",
            caption:
              "Now seat BOTH morphisms f : p → r and g : q → r in the vault! The universal property of the coproduct demands both arrows to factor through p ∨ q.",
            durationMs: 2900,
            highlightCode:
              "example (p q r : Prop) (h : p ∨ q) (f : p → r) (g : q → r) : r :=\n  Or.elim h f g",
            leanCheck:
              "example (p q r : Prop) (h : p ∨ q) (f : p → r) (g : q → r) : r := Or.elim h f g",
            visual: {
              template: "lock-and-key",
              mode: "and-vault",
              lockTitle: "Coproduct Factoring (Or.elim)",
              lockExpr: "(p → r) × (q → r) → (p ∨ q → r)",
              keys: [
                {
                  id: "fp-f",
                  label: "f : p → r",
                  fitsLabel: "Left morphism into r",
                  inserted: false,
                  role: "proof"
                },
                {
                  id: "fp-g",
                  label: "g : q → r",
                  fitsLabel: "Right morphism into r",
                  inserted: false,
                  role: "value"
                }
              ],
              unlocked: false,
              stampText: "COPRODUCT ELIM UNLOCKED ✓",
              funCaption: "Seat BOTH morphisms to satisfy Or.elim (just like Haskell either)!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Prop Erasure Bouncer",
            caption:
              "Test three target universes at the erasure gate! Or.elim permits Prop targets, blocks runtime Type targets like Nat, and Sum.elim handles runtime data cleanly.",
            durationMs: 2900,
            highlightCode:
              "example (α β : Type) (s : Sum α β) : Sum β α :=\n  Sum.elim Sum.inr Sum.inl s",
            leanCheck:
              "example (α β : Type) (s : Sum α β) : Sum β α := Sum.elim Sum.inr Sum.inl s",
            visual: {
              template: "bouncer-gate",
              title: "PROOF ERASURE BOUNDARY",
              gateRule: "Or.elim target must live in Prop (use Sum for Type data)!",
              scannerLabel: "Universe Scanner",
              visitors: [
                {
                  id: "fp-er-1",
                  name: "Or → q ∨ p",
                  badge: "Target : Prop",
                  pass: true,
                  verdict: "Prop Target Allowed!",
                  reason: "Eliminating Or into another Prop preserves proof erasure cleanly."
                },
                {
                  id: "fp-er-2",
                  name: "Or → Nat",
                  badge: "Target : Type",
                  pass: false,
                  verdict: "Blocked by Erasure!",
                  reason: "Or proofs vanish at runtime, so they cannot decide which Nat to compute!"
                },
                {
                  id: "fp-er-3",
                  name: "Sum → Sum β α",
                  badge: "Data Sum",
                  pass: true,
                  verdict: "Sum.elim Allowed!",
                  reason: "Sum lives in Type and keeps its tag at runtime — safe for any target!"
                }
              ],
              activeVisitor: 1
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Disjunction Elimination (cases h) & Small Elimination",
        takeaway:
          "In tactic mode, cases h on h : p ∨ q splits one goal into two subgoals; in the kernel, Or has two constructors in Prop, so definitional proof irrelevance restricts Or.elim to Prop targets.",
        analogy: {
          world: "Subgoal Split & Subsingleton Boundary",
          setting:
            "Every cases h splits the quest into two subgoals (inl hp and inr hq), while the kernel enforces small elimination on 2-constructor Prop families to protect proof irrelevance.",
          icon: "quest",
          bridge: [
            {
              realLife: "Split into 2 subgoals",
              inLean: "cases h with | inl | inr",
              familiar: "Coq destruct H"
            },
            {
              realLife: "Prop-only eliminator",
              inLean: "Or.elim (c : Prop)",
              familiar: "Coq or_ind (no or_rect)"
            },
            {
              realLife: "Computable data sum",
              inLean: "Sum / Decidable",
              familiar: "Coq sum / sumbool"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Playable cases h Quest",
            caption:
              "Step through the tactic quest! Watch cases h consume h : p ∨ q and discharge both the inl and inr subgoals cleanly.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (h : p ∨ q) : q ∨ p := by\n  cases h with\n  | inl hp => exact Or.inr hp\n  | inr hq => exact Or.inl hq",
            leanCheck:
              "example (p q : Prop) (h : p ∨ q) : q ∨ p := by cases h with | inl hp => exact Or.inr hp | inr hq => exact Or.inl hq",
            funTip:
              "If Or could eliminate into Bool, two equal proofs Or.inl hp = Or.inr hq (by proof irrelevance) would produce true = false!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "TACTIC QUEST: CASES ON OR",
              scenes: [
                {
                  id: "p-or-s1",
                  triggerLabel: "1. Start Goal",
                  focusedExpr: "h : p ∨ q ⊢ q ∨ p",
                  contextItems: [
                    { name: "h", value: "p ∨ q", visible: true, highlight: true }
                  ],
                  goalOrResult: "q ∨ p",
                  note: "We hold a disjunction h : p ∨ q and need to prove q ∨ p."
                },
                {
                  id: "p-or-s2",
                  triggerLabel: "2. cases h (inl)",
                  focusedExpr: "hp : p ⊢ q ∨ p",
                  contextItems: [
                    { name: "hp", value: "p (branch 1)", visible: true, highlight: true },
                    { name: "h", value: "consumed", visible: false }
                  ],
                  goalOrResult: "q ∨ p (exact Or.inr hp)",
                  note: "First subgoal introduces hp : p and closes immediately with Or.inr hp."
                },
                {
                  id: "p-or-s3",
                  triggerLabel: "3. cases h (inr)",
                  focusedExpr: "hq : q ⊢ q ∨ p",
                  contextItems: [
                    { name: "hq", value: "q (branch 2)", visible: true, highlight: true },
                    { name: "hp", value: "branch 1 done", visible: false }
                  ],
                  goalOrResult: "0 goals — QED ✓",
                  note: "Second subgoal closes via Or.inl hq — both cases proved!"
                }
              ],
              initialScene: 0,
              hint: "Click each tactic step to resolve both subgoals of cases h!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Or vs Sum vs Decidable",
            caption:
              "Dial between Or p q, Sum α β, and Decidable p to compare their universes, elimination power, and runtime representation.",
            durationMs: 2800,
            highlightCode:
              "example (a b c : Prop) (h : a ∨ b) (f : a → c) (g : b → c) : c :=\n  Or.elim h f g",
            leanCheck:
              "example (a b c : Prop) (h : a ∨ b) (f : a → c) (g : b → c) : c := Or.elim h f g",
            visual: {
              template: "dependent-dial",
              title: "DISJUNCTION UNIVERSE MATRIX",
              signature: "Or vs Sum vs Decidable",
              inputParam: "Type family",
              cases: [
                {
                  id: "pr-or",
                  inputValue: "Or p q",
                  inputBadge: "Prop",
                  resultingType: "Small elim only",
                  sampleOutput: "Erased at run",
                  note: "Lives in Prop with 2 ctors — eliminates into Prop only.",
                  role: "prop",
                  selected: true
                },
                {
                  id: "pr-sum",
                  inputValue: "Sum α β",
                  inputBadge: "Type",
                  resultingType: "Large elim OK",
                  sampleOutput: "Tagged runtime",
                  note: "Lives in Type — eliminates into any Sort u (data or proofs).",
                  role: "type"
                },
                {
                  id: "pr-dec",
                  inputValue: "Decidable p",
                  inputBadge: "Type",
                  resultingType: "Computable Bool",
                  sampleOutput: "Coq sumbool",
                  note: "Carries a runtime bit + proof of p or ¬p, enabling if-then-else!",
                  role: "value"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Small-Elimination Guard",
            caption:
              "Because h1 = h2 holds definitionally by rfl for any two proofs of p ∨ q, the kernel rejects large elimination of Or into Nat!",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (h1 h2 : p ∨ q) : h1 = h2 := rfl",
            leanCheck:
              "example (p q : Prop) (h1 h2 : p ∨ q) : h1 = h2 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "KERNEL LARGE-ELIMINATION CHECK",
              gateRule: "Proof irrelevance (h1 = h2) restricts 2-ctor Prop motives!",
              scannerLabel: "Kernel Motive",
              visitors: [
                {
                  id: "pr-g1",
                  name: "Or → Prop",
                  badge: "Small elim",
                  pass: true,
                  verdict: "Motive Accepted!",
                  reason: "All proofs of the target Prop are equal anyway — proof irrelevance stays intact."
                },
                {
                  id: "pr-g2",
                  name: "Or → Nat",
                  badge: "Large elim",
                  pass: false,
                  verdict: "Kernel Rejected!",
                  reason: "Mapping inl → 0 and inr → 1 while inl hp = inr hq would prove 0 = 1!"
                },
                {
                  id: "pr-g3",
                  name: "Sum → Nat",
                  badge: "Type family",
                  pass: true,
                  verdict: "Data Elim OK!",
                  reason: "Sum lives in Type (no proof irrelevance), so Sum.rec targets any Sort u."
                }
              ],
              activeVisitor: 1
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
      "Lean does not invent negation from scratch: ¬p is literally p → False (a trap turning any proof of p into an impossible contradiction!).",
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
        title: "The Contradiction Shredder (p → False)",
        takeaway:
          "False is a VIP club with ZERO passes ever printed. Proving not-p means building a trap turning any supposed proof of p into False — and if a real contradiction ever appears, False.elim opens EVERY lock!",
        analogy: {
          world: "Impossible-Claim Bouncer & Shredder",
          setting:
            "False is an exclusive club with ZERO tickets in the whole world. Showing 'not p' means building a shredder that turns any fake ticket for p into False — and holding an impossible contradiction opens any door!",
          icon: "scanner",
          bridge: [
            { realLife: "Club with zero passes", inLean: "False" },
            { realLife: "Trap turning p impossible", inLean: "¬p  (p → False)" },
            { realLife: "Master contradiction key", inLean: "False.elim" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Zero-Pass Club (False)",
            caption:
              "Scan all three visitors at the door! A true fact like 2 + 2 = 4 walks right through, while impossible claims like 0 = 1 or trying to enter False are blocked forever!",
            durationMs: 2900,
            highlightCode:
              "-- In Lean, ¬p is literally defined as p → False:\nexample (p : Prop) : (¬p) = (p → False) := rfl",
            leanCheck: "example (p : Prop) : (¬p) = (p → False) := rfl",
            funTip:
              "Hold BOTH a proof of p (hp) AND a trap against p (hnp)? Feed hp into hnp (write hnp hp) and watch it explode into False!",
            visual: {
              template: "bouncer-gate",
              title: "THE IMPOSSIBLE CLUB DOOR",
              gateRule: "Real facts carry a valid ticket — False has ZERO passes ever!",
              scannerLabel: "Ticket Scanner",
              visitors: [
                {
                  id: "nf-b-v1",
                  name: "2 + 2 = 4",
                  badge: "rfl ticket",
                  pass: true,
                  verdict: "Real Fact Passes!",
                  reason: "2 + 2 really equals 4, so it holds a real ticket and walks right through!"
                },
                {
                  id: "nf-b-v2",
                  name: "0 = 1",
                  badge: "No ticket",
                  pass: false,
                  verdict: "Impossible Claim!",
                  reason: "0 can never equal 1 — nobody can ever produce a valid ticket for it!"
                },
                {
                  id: "nf-b-v3",
                  name: "Enter False",
                  badge: "0 passes ever",
                  pass: false,
                  verdict: "VIP Club Empty!",
                  reason: "False accepts ZERO visitors — so a trap p → False proves p can never happen!"
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "b2",
            stepBadge: "2. Feed the Shredder Trap",
            caption:
              "Click any input chip below to feed it into the ¬p shredder! Whenever a claim clashes with its trap, the machine outputs False (impossible!).",
            durationMs: 2900,
            highlightCode:
              "example (p : Prop) (hp : p) (hnp : ¬p) : False := hnp hp",
            leanCheck:
              "example (p : Prop) (hp : p) (hnp : ¬p) : False := hnp hp",
            visual: {
              template: "function-pipe",
              machineName: "Negation Trap (¬p)",
              machineSignature: "p → False",
              input: { label: "hp : p", type: "Supposed proof", stage: "entering" },
              stages: [
                {
                  label: "Apply hnp : p → False",
                  sublabel: "Feeds input into trap",
                  active: true,
                  role: "effect"
                }
              ],
              output: { label: "False 💥", type: "Contradiction!", visible: true, role: "effect" },
              nestedMachineNote:
                "Click a chip below to feed impossible inputs into the trap!",
              interactiveInputs: [
                {
                  label: "hp : p",
                  result: "hnp hp : False 💥",
                  note: "Feeding hp into hnp : p → False triggers an instant contradiction!"
                },
                {
                  label: "h : 2 = 3",
                  result: "False 💥",
                  note: "Since 2 ≠ 3, handing 2 = 3 to the trap explodes into False!"
                },
                {
                  label: "h : true = false",
                  result: "False 💥",
                  note: "True and false can never match — the shredder turns it straight into False!"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Contradiction Opens Any Lock",
            caption:
              "Click the False key below! Once a contradiction happens in a dead-end branch, False.elim works like a master key and unlocks ANY goal q.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (hp : p) (hnp : ¬p) : q :=\n  False.elim (hnp hp)",
            leanCheck:
              "example (p q : Prop) (hp : p) (hnp : ¬p) : q := False.elim (hnp hp)",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "ANY Goal q!",
              lockExpr: "q (from False.elim)",
              keys: [
                {
                  id: "k-false",
                  label: "hnp hp : False",
                  fitsLabel: "Contradiction master key",
                  inserted: false,
                  role: "effect"
                }
              ],
              unlocked: false,
              stampText: "CONTRADICTION SOLVES ANY GOAL ✓",
              funCaption: "Click the key — from an impossible contradiction (False), ANY goal q follows!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "False Is TypeScript's never Type (p → never)",
        takeaway:
          "Just as TypeScript's never and Rust's ! represent an uninhabited branch that coerces to any return type, Lean's False has zero constructors and absurd / False.elim closes any unreachable branch.",
        analogy: {
          world: "Unreachable Code & never Type Gate",
          setting:
            "A function returning never (False) proves its caller can never run with valid inputs — and once you reach never, absurd coerces that dead branch cleanly to any return type Q!",
          icon: "scanner",
          bridge: [
            {
              realLife: "Unreachable empty type",
              inLean: "False : Prop",
              familiar: "TS never / Rust !"
            },
            {
              realLife: "Refutation callback",
              inLean: "¬p := p → False",
              familiar: "(hp: P) => never"
            },
            {
              realLife: "Coerce dead branch to Q",
              inLean: "False.elim / absurd",
              familiar: "unreachable(): Q"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Unreachable Branch Scanner",
            caption:
              "Scan three code paths! Passing conflicting hp and hnp enters False (never) and solves any goal q; trying to fabricate a raw value for False fails immediately.",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (hp : p) (hnp : ¬p) : q := absurd hp hnp",
            leanCheck:
              "example (p q : Prop) (hp : p) (hnp : ¬p) : q := absurd hp hnp",
            funTip:
              "absurd hp hnp is a clean one-liner for False.elim (hnp hp) — like assertNever() with a mathematical proof it can never execute!",
            visual: {
              template: "bouncer-gate",
              title: "UNREACHABLE BRANCH SCANNER",
              gateRule: "Only a real contradiction can inhabit False (never) and coerce to Q!",
              scannerLabel: "Never-Type Check",
              visitors: [
                {
                  id: "no-v1",
                  name: "hp + hnp clash",
                  badge: "hnp hp : False",
                  pass: true,
                  verdict: "Branch Unreachable!",
                  reason: "Calling hnp hp yields False (never), so absurd hp hnp returns any type q!"
                },
                {
                  id: "no-v2",
                  name: "Return 42",
                  badge: "Fake False",
                  pass: false,
                  verdict: "Zero Constructors!",
                  reason: "False (like TS never) has zero constructors — no literal value can inhabit it!"
                },
                {
                  id: "no-v3",
                  name: "absurd chain",
                  badge: "hqp hq vs hnp",
                  pass: true,
                  verdict: "Closes Any Goal r!",
                  reason: "Deriving p from q and feeding it to ¬p proves the branch unreachable!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Pipeline to Contradiction",
            caption:
              "Feed different combinations of premises into the refutation pipeline to see how Lean chains implications into False and closes arbitrary goals.",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) (hnp : ¬p) (hq : q) (hqp : q → p) : r :=\n  absurd (hqp hq) hnp",
            leanCheck:
              "example (p q r : Prop) (hnp : ¬p) (hq : q) (hqp : q → p) : r := absurd (hqp hq) hnp",
            visual: {
              template: "function-pipe",
              machineName: "Contradiction Pipeline",
              machineSignature: "q → (q → p) → ¬p → r",
              input: { label: "hq : q", type: "Premise", stage: "entering" },
              stages: [
                { label: "hqp hq : p", sublabel: "Derives p", active: true, role: "type" },
                { label: "absurd · hnp", sublabel: "Clashes with ¬p", active: true, role: "effect" }
              ],
              output: { label: "r", type: "Any goal!", visible: true, role: "proof" },
              interactiveInputs: [
                {
                  label: "hp + hnp",
                  result: "absurd hp hnp : q",
                  note: "Direct clash between p and p → False immediately proves any goal q."
                },
                {
                  label: "hq + hqp + hnp",
                  result: "absurd (hqp hq) hnp : r",
                  note: "One extra hop derives p from q, then hits the ¬p trap to prove r!"
                },
                {
                  label: "hpq + hnq",
                  result: "fun hp => hnq (hpq hp) : ¬p",
                  note: "Composing p → q with q → False builds a brand-new trap p → False (¬p)!"
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. TypeScript / Rust Bridge",
            caption:
              "Contraposition (p → q) → ¬q → ¬p is just ordinary function composition into never (False)!",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (h : p → q) (hnq : ¬q) : ¬p :=\n  fun hp => hnq (h hp)",
            leanCheck:
              "example (p q : Prop) (h : p → q) (hnq : ¬q) : ¬p := fun hp => hnq (h hp)",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Rust",
              toLang: "Lean 4 Logic",
              fromCode:
                "type Not<P> = (hp: P) => never;\nfunction absurd<Q>(x: never): Q { return x; }",
              toCode:
                "def Not (p : Prop) : Prop := p → False\nFalse.elim (hnp hp) : q  -- or absurd hp hnp",
              mappings: [
                {
                  fromTerm: "never / ! (empty type)",
                  toTerm: "False : Prop",
                  note: "Zero constructors — impossible to inhabit",
                  active: true
                },
                {
                  fromTerm: "unreachable() -> Q",
                  toTerm: "False.elim : False → q",
                  note: "Produces any goal type q cleanly"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Not p Is p → Void, and False.elim Is absurd",
        takeaway:
          "Under Curry-Howard, False is the 0-constructor type Void, negation is a continuation p → Void, and double negation intro (p → ¬¬p) is literally flipped function application!",
        analogy: {
          world: "Refutation Continuation (p → Void)",
          setting:
            "No new logical axioms are needed: an empty inductive type Void plus ordinary function arrows give negation, contraposition (contramap), and double negation intro (CPS return)!",
          icon: "vending",
          bridge: [
            {
              realLife: "Empty initial type",
              inLean: "False : Prop",
              familiar: "Haskell Data.Void"
            },
            {
              realLife: "Continuation to bottom",
              inLean: "¬p := p → False",
              familiar: "p -> Void"
            },
            {
              realLife: "CPS embedding",
              inLean: "fun hp hnp => hnp hp",
              familiar: "Cont Void p (p → ¬¬p)"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Feed Traps to hp (p → ¬¬p)",
            caption:
              "Click an incoming continuation chip! Proving p → ¬¬p is literally Haskell's (&) flipped application: hand hp to any trap hnp : p → False that walks in!",
            durationMs: 2800,
            highlightCode:
              "example (p : Prop) : p → ¬¬p := fun hp hnp => hnp hp",
            leanCheck:
              "example (p : Prop) : p → ¬¬p := fun hp hnp => hnp hp",
            funTip:
              "In CPS terms, p → ¬¬p is return for the Cont Void monad — while the reverse arrow ¬¬p → p needs call/cc (or Classical.byContradiction) and fails constructively!",
            visual: {
              template: "function-pipe",
              machineName: "CPS Double Negation",
              machineSignature: "p → ((p → False) → False)",
              input: { label: "hp : p", type: "Held value", stage: "inside" },
              stages: [
                {
                  label: "fun hnp => hnp hp",
                  sublabel: "Passes hp to trap",
                  active: true,
                  role: "proof"
                }
              ],
              output: { label: "False", type: "Proves ¬¬p", visible: true, role: "value" },
              interactiveInputs: [
                {
                  label: "hnp : p → False",
                  result: "hnp hp : False",
                  note: "Apply incoming continuation hnp directly to our held hp!"
                },
                {
                  label: "f : p → q, hnq : ¬q",
                  result: "hnq (f hp) : False",
                  note: "Compose f with hnq to build a trap for p, then feed hp!"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Contrapositive Dispenser",
            caption:
              "Drop a function arrow into the dispenser: contraposition is literally contravariant map (contramap) on the functor (· → False)!",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) : (p → q) → ¬q → ¬p :=\n  fun hpq hnq hp => hnq (hpq hp)",
            leanCheck:
              "example (p q : Prop) : (p → q) → ¬q → ¬p := fun hpq hnq hp => hnq (hpq hp)",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "REFUTATION COMPOSER",
              machineLabel: "Flip Map (· → False)",
              slots: [
                {
                  id: "nf-vm-1",
                  coinLabel: "hpq",
                  coinType: "p → q",
                  outputLabel: "¬q → ¬p",
                  outputType: "Contramap",
                  chuteShape: "ticket",
                  note: "Pre-composing hnq : q → False with hpq : p → q reverses the arrow to ¬q → ¬p!"
                },
                {
                  id: "nf-vm-2",
                  coinLabel: "False",
                  coinType: "Void",
                  outputLabel: "q (any!)",
                  outputType: "False.elim",
                  chuteShape: "gem",
                  note: "Initial object Void has a unique morphism False.elim into every object q!"
                }
              ],
              activeSlot: 0,
              hint: "Click either coin to dispense contraposition or initial-object elimination!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Curry-Howard Mirror",
            caption:
              "Empty inductive type + arrow types reproduce all of intuitionistic negation with zero extra logical primitives.",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (hp : p) (hnp : ¬p) : q := False.elim (hnp hp)",
            leanCheck:
              "example (p q : Prop) (hp : p) (hnp : ¬p) : q := False.elim (hnp hp)",
            visual: {
              template: "curry-howard",
              leftTitle: "Functional Types",
              rightTitle: "Lean Logic",
              rows: [
                {
                  leftCode: "Void / Empty",
                  leftLabel: "0-constructor type",
                  rightCode: "False",
                  rightLabel: "Unprovable Prop",
                  active: true
                },
                {
                  leftCode: "a → Void",
                  leftLabel: "Refutation continuation",
                  rightCode: "¬p (p → False)",
                  rightLabel: "Negation",
                  active: true
                },
                {
                  leftCode: "absurd :: Void → b",
                  leftLabel: "Initial morphism",
                  rightCode: "False.elim : False → q",
                  rightLabel: "Ex falso",
                  active: true
                }
              ],
              bridgeLabel: "Zero constructors = zero cases to prove!",
              unified: true
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Intuitionistic Negation (p → False) & the Constructive Boundary",
        takeaway:
          "Defining Not p := p → False makes p → ¬¬p and ¬¬¬p → ¬p purely constructive (0 axioms), while ¬¬p → p is blocked at the constructive boundary until Classical.em is admitted.",
        analogy: {
          world: "Constructive vs Classical Refutation Gate",
          setting:
            "In pure intuitionistic logic (IPC), adding double negations or collapsing triple negation takes one lambda term, whereas peeling off double negation (¬¬p → p) requires Classical.em!",
          icon: "scanner",
          bridge: [
            {
              realLife: "Definition of negation",
              inLean: "Not p := p → False",
              familiar: "Coq ~ P := P -> False"
            },
            {
              realLife: "Constructively provable",
              inLean: "p → ¬¬p & ¬¬¬p → ¬p",
              familiar: "Pure intuitionistic IPC"
            },
            {
              realLife: "Needs classical axiom",
              inLean: "¬¬p → p",
              familiar: "Requires Classical.em"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Constructive Provability Gate",
            caption:
              "Scan all three negation laws at the intuitionistic gate! Triple negation collapses constructively in one lambda, while ¬¬p → p is stopped for needing Classical.em.",
            durationMs: 2900,
            highlightCode:
              "example (p : Prop) : ¬¬¬p → ¬p :=\n  fun hnnnp hp => hnnnp (fun hnp => hnp hp)",
            leanCheck:
              "example (p : Prop) : ¬¬¬p → ¬p := fun hnnnp hp => hnnnp (fun hnp => hnp hp)",
            funTip:
              "Intuitionistic gem: ¬¬p → p needs Classical.em, yet triple negation collapses constructively in one line: fun hnnnp hp => hnnnp (fun hnp => hnp hp)!",
            visual: {
              template: "bouncer-gate",
              title: "CONSTRUCTIVE NEGATION GATE",
              gateRule: "Provable in pure intuitionistic Lean (0 axioms in #print axioms)?",
              scannerLabel: "IPC Gatekeeper",
              visitors: [
                {
                  id: "np-v1",
                  name: "p → ¬¬p",
                  badge: "0 axioms (2x)",
                  pass: true,
                  verdict: "Constructive OK!",
                  reason: "Proved directly by fun hp hnp => hnp hp with zero axioms!"
                },
                {
                  id: "np-v2",
                  name: "¬¬¬p → ¬p",
                  badge: "0 axioms (3x)",
                  pass: true,
                  verdict: "Triple Collapses!",
                  reason: "Contraposing p → ¬¬p yields ¬¬¬p → ¬p purely constructively!"
                },
                {
                  id: "np-v3",
                  name: "¬¬p → p",
                  badge: "Needs em",
                  pass: false,
                  verdict: "Classical Only!",
                  reason: "Double negation elimination is independent of IPC and requires Classical.choice."
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "p2",
            stepBadge: "2. Refutation Tactic Quest",
            caption:
              "Walk through the tactic quest proving p → ¬p → q cleanly from hp and hnp via absurd.",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) : p → ¬p → q := fun hp hnp => absurd hp hnp",
            leanCheck:
              "example (p q : Prop) : p → ¬p → q := fun hp hnp => absurd hp hnp",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "CONSTRUCTIVE REFUTATION QUEST",
              scenes: [
                {
                  id: "np-q1",
                  triggerLabel: "1. Start Goal",
                  focusedExpr: "⊢ p → ¬p → q",
                  contextItems: [
                    { name: "p, q", value: "Prop", visible: true }
                  ],
                  goalOrResult: "p → ¬p → q",
                  note: "We must derive arbitrary q from conflicting p and ¬p."
                },
                {
                  id: "np-q2",
                  triggerLabel: "2. intro hp hnp",
                  focusedExpr: "hp : p, hnp : p → False ⊢ q",
                  contextItems: [
                    { name: "hp", value: "p", visible: true, highlight: true },
                    { name: "hnp", value: "p → False", visible: true, highlight: true }
                  ],
                  goalOrResult: "q (apply False.elim)",
                  note: "Unfolding ¬p exposes hnp : p → False in the local context."
                },
                {
                  id: "np-q3",
                  triggerLabel: "3. absurd hp hnp",
                  focusedExpr: "False.elim (hnp hp)",
                  contextItems: [
                    { name: "hnp hp", value: "False", visible: true, highlight: true }
                  ],
                  goalOrResult: "0 goals — QED ✓",
                  note: "Subsingleton elimination False.elim closes any goal q (in Prop or Type!)."
                }
              ],
              initialScene: 0,
              hint: "Step through intro and absurd to derive q from contradiction!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Compare Directions",
            caption:
              "Dial between the three core negation theorems to see the exact constructive vs classical axiom footprint of each.",
            durationMs: 2800,
            highlightCode:
              "example (p : Prop) : p → ¬¬p := fun hp hnp => hnp hp",
            leanCheck:
              "example (p : Prop) : p → ¬¬p := fun hp hnp => hnp hp",
            visual: {
              template: "dependent-dial",
              title: "NEGATION AXIOM FOOTPRINT",
              signature: "Not p := p → False",
              inputParam: "Theorem",
              cases: [
                {
                  id: "np-d1",
                  inputValue: "p → ¬¬p",
                  inputBadge: "IPC",
                  resultingType: "0 axioms",
                  sampleOutput: "fun hp h => h hp",
                  note: "Pure lambda term — holds in every constructive system.",
                  role: "value",
                  selected: true
                },
                {
                  id: "np-d2",
                  inputValue: "¬¬¬p → ¬p",
                  inputBadge: "IPC",
                  resultingType: "0 axioms",
                  sampleOutput: "Pure contrapose",
                  note: "Three negations always collapse to one constructively!",
                  role: "proof"
                },
                {
                  id: "np-d3",
                  inputValue: "¬¬p → p",
                  inputBadge: "Classical",
                  resultingType: "Classical.choice",
                  sampleOutput: "byContradiction",
                  note: "Requires excluded middle (derived via Diaconescu from Classical.choice).",
                  role: "prop"
                }
              ]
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
      "By default, proving p ∨ q requires showing which side holds; Classical.em p grants p ∨ ¬p immediately, unlocking proof by contradiction (Classical.byContradiction).",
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
        title: "Look Outside First (Show Me Which!) vs Either Way (Classical)",
        takeaway:
          "Default Lean asks you to look outside and tell it WHICH side is true (raining OR sunny). Turning on Classical mode hands you a sealed envelope saying one of them MUST be true — even before anyone looks!",
        analogy: {
          world: "Weather Window vs Sealed Coin Envelope",
          setting:
            "Default Lean makes you look out the window and point to WHICH side holds. Classical mode hands you a magic sealed envelope promising 'either yes or no is true!' — even for unsolved million-dollar math puzzles!",
          icon: "lock",
          bridge: [
            { realLife: "Show which side is true", inLean: "Or.inl hp / Or.inr hq" },
            { realLife: "Magic either-way envelope", inLean: "Classical.em p" },
            { realLife: "Prove by ruling out no", inLean: "Classical.byContradiction" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Flip the Rulebook Dial",
            caption:
              "Toggle the rulebook dial! In Show-Me Mode, claiming 'this mystery puzzle is true OR false' forces you to solve it first; in Either-Way Mode, Classical.em gives you p ∨ ¬p immediately!",
            durationMs: 3000,
            highlightCode:
              "open Classical in\nexample (p : Prop) : p ∨ ¬p := em p",
            leanCheck:
              "open Classical in\nexample (p : Prop) : p ∨ ¬p := em p",
            funTip:
              "With Classical.em, you can prove 'it is true' just by proving 'it CANNOT be false' — that is proof by contradiction!",
            visual: {
              template: "dependent-dial",
              title: "SHOW-ME MODE VS EITHER-WAY MODE",
              signature: "Classical.em : (p : Prop) → p ∨ ¬p",
              inputParam: "Rulebook Mode",
              promptHint: "Click Show-Me vs Either-Way to compare!",
              cases: [
                {
                  id: "cl-c",
                  inputValue: "Show-Me Mode",
                  inputBadge: "default",
                  resultingType: "Pick a side",
                  sampleOutput: "Solve first!",
                  note: "You must hand over a real key for p or a real trap for ¬p — no guessing allowed!",
                  role: "type",
                  selected: true
                },
                {
                  id: "cl-k",
                  inputValue: "Either-Way Mode",
                  inputBadge: "Classical",
                  resultingType: "p ∨ ¬p free!",
                  sampleOutput: "Even puzzles!",
                  note: "Classical.em p lets you split into yes or no even for unsolved math puzzles!",
                  role: "prop"
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Open the Either-Way Envelope",
            caption:
              "Click both branches! Suppose you know p cannot be false (¬¬p). Open Classical.em p: either p is already true, or ¬p clashes with your clue and vanishes!",
            durationMs: 2900,
            highlightCode:
              "theorem myDne {p : Prop} (h : ¬¬p) : p :=\n  Or.elim (Classical.em p) (fun hp => hp) (fun hnp => absurd hnp h)",
            leanCheck:
              "theorem myDneB2 {p : Prop} (h : ¬¬p) : p := Or.elim (Classical.em p) (fun hp => hp) (fun hnp => absurd hnp h)",
            visual: {
              template: "inductive-tree",
              rootLabel: "Classical.em p : p ∨ ¬p",
              rootType: "Proving p from ¬¬p",
              probe: { label: "Inspect both sides", targetBranchIndex: 0 },
              branches: [
                {
                  ctor: "Or.inl hp",
                  payload: "hp : p",
                  result: "Done! Return hp ✓",
                  active: true,
                  role: "value"
                },
                {
                  ctor: "Or.inr hnp",
                  payload: "hnp : ¬p",
                  result: "Clashes with h : ¬¬p → False!",
                  active: true,
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Forge Proof by Contradiction",
            caption:
              "Click Strike Anvil! Classical.byContradiction is a handy shortcut: assume ¬p, reach an impossible clash (False), and Lean forges your proof of p!",
            durationMs: 2900,
            highlightCode:
              "example (p : Prop) (h : ¬p → False) : p :=\n  Classical.byContradiction h",
            leanCheck:
              "example (p : Prop) (h : ¬p → False) : p := Classical.byContradiction h",
            visual: {
              template: "lock-and-key",
              mode: "forge",
              lockTitle: "Classical Contradiction Forge",
              lockExpr: "(¬p → False) → p",
              keys: [
                {
                  id: "cl-fk",
                  label: "h : ¬p → False",
                  fitsLabel: "Proves ¬p is impossible",
                  inserted: false,
                  role: "prop"
                }
              ],
              unlocked: false,
              forgeOutput: "hp : p ✓",
              stampText: "PROVED BY CONTRADICTION ✓",
              funCaption: "Strike the forge to turn a clash against ¬p into a proof of p!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Executable Runtime Branch (Decidable) vs Erased Proof Oracle (Classical.em)",
        takeaway:
          "Production code can only branch on computable booleans (Decidable p); inside Lean's erased Prop proofs, Classical.em lets you branch on mathematical truth with zero runtime cost.",
        analogy: {
          world: "Runnable Feature Flag vs Compile-Time Oracle",
          setting:
            "Your app cannot run if (halts(prog)) because halting is undecidable. Because Lean erases Prop proofs before compilation, Classical.em gives you a compile-time math oracle with zero runtime overhead!",
          icon: "scanner",
          bridge: [
            {
              realLife: "Runnable boolean check",
              inLean: "Decidable p",
              familiar: "Runtime if (check())"
            },
            {
              realLife: "Erased math oracle",
              inLean: "Classical.em p",
              familiar: "Non-executable spec branch"
            },
            {
              realLife: "Assume false, derive crash",
              inLean: "Classical.byContradiction",
              familiar: "Indirect proof helper"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Runtime vs Proof Gate",
            caption:
              "Scan three branches at the compiler gate! Decidable checks run at runtime, Classical.em works inside erased Prop proofs, and trying to compute runtime Nat from Classical.em gets flagged noncomputable.",
            durationMs: 2900,
            highlightCode:
              "example (p : Prop) : (if 2 + 2 = 4 then 1 else 0) = 1 ∧ (p ∨ ¬p) :=\n  ⟨rfl, Classical.em p⟩",
            leanCheck:
              "example (p : Prop) : (if 2 + 2 = 4 then 1 else 0) = 1 ∧ (p ∨ ¬p) := ⟨rfl, Classical.em p⟩",
            funTip:
              "Because Lean erases all Prop proofs before compiling to native C code, Classical.em gives you full classical math with zero runtime cost!",
            visual: {
              template: "bouncer-gate",
              title: "RUNTIME VS PROOF ORACLE GATE",
              gateRule: "Can this branch compile to executable code (or erased Prop)?",
              scannerLabel: "Codegen Scanner",
              visitors: [
                {
                  id: "clo-v1",
                  name: "Decidable if",
                  badge: "2 + 2 = 4",
                  pass: true,
                  verdict: "Runs at Runtime!",
                  reason: "Decidable produces a real Bool bit, so if 2 + 2 = 4 then 1 else 0 executes cleanly!"
                },
                {
                  id: "clo-v2",
                  name: "em in Prop",
                  badge: "Erased proof",
                  pass: true,
                  verdict: "Proof-Only OK!",
                  reason: "Target lives in Prop and disappears before codegen — Classical.em is 100% allowed!"
                },
                {
                  id: "clo-v3",
                  name: "em into Nat",
                  badge: "Uncomputable!",
                  pass: false,
                  verdict: "Needs noncomputable!",
                  reason: "No CPU can evaluate Classical.em on arbitrary Prop at runtime — blocked without noncomputable!"
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "o2",
            stepBadge: "2. Classical De Morgan Key",
            caption:
              "Click the Classical.em p key! Notice how classical case splitting proves ¬(p ∧ q) → ¬p ∨ ¬q — a De Morgan direction that constructive logic alone cannot prove.",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (h : ¬(p ∧ q)) : ¬p ∨ ¬q :=\n  Or.elim (Classical.em p) (fun hp => Or.inr fun hq => h ⟨hp, hq⟩) Or.inl",
            leanCheck:
              "example (p q : Prop) (h : ¬(p ∧ q)) : ¬p ∨ ¬q := Or.elim (Classical.em p) (fun hp => Or.inr fun hq => h ⟨hp, hq⟩) Or.inl",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "De Morgan Split: ¬p ∨ ¬q",
              lockExpr: "¬(p ∧ q) → ¬p ∨ ¬q",
              keys: [
                {
                  id: "o-em",
                  label: "Classical.em p",
                  fitsLabel: "Splits on p ∨ ¬p oracle",
                  inserted: false,
                  role: "prop"
                }
              ],
              unlocked: false,
              stampText: "CLASSICAL DE MORGAN ✓",
              funCaption: "Click Classical.em p to unlock the classical De Morgan direction!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Compare Decidable vs Classical",
            caption:
              "Dial between Decidable, Classical.em, and Classical.byCases to choose the right branching tool for code vs proofs.",
            durationMs: 2800,
            highlightCode:
              "example (p : Prop) : (¬¬p) ↔ p :=\n  ⟨Classical.byContradiction, fun hp hnp => hnp hp⟩",
            leanCheck:
              "example (p : Prop) : (¬¬p) ↔ p := ⟨Classical.byContradiction, fun hp hnp => hnp hp⟩",
            visual: {
              template: "dependent-dial",
              title: "BRANCHING TOOLS IN LEAN",
              signature: "Decidable vs Classical",
              inputParam: "Tool",
              cases: [
                {
                  id: "clo-d1",
                  inputValue: "Decidable",
                  inputBadge: "Runnable",
                  resultingType: "Executes in #eval",
                  sampleOutput: "if x < 10 then",
                  note: "Generates real machine code for runtime boolean decisions.",
                  role: "value",
                  selected: true
                },
                {
                  id: "clo-d2",
                  inputValue: "Classical.em",
                  inputBadge: "Proof only",
                  resultingType: "p ∨ ¬p (Prop)",
                  sampleOutput: "Or.elim (em p)",
                  note: "Works on any mathematical statement inside erased Prop proofs.",
                  role: "prop"
                },
                {
                  id: "clo-d3",
                  inputValue: "byCases h : p",
                  inputBadge: "Tactic",
                  resultingType: "Splits h : p / ¬p",
                  sampleOutput: "2 tactic branches",
                  note: "Tactic-mode shorthand for case splitting with Classical.em p!",
                  role: "proof"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Classical Logic Isolated in Prop — No call/cc Needed in Type!",
        takeaway:
          "Adding Peirce's law ((p → q) → p) → p to runtime types requires continuations (call/cc). Lean walls Classical.em inside erased Prop so pure functional programs in Type stay strongly normalizing!",
        analogy: {
          world: "Erasure Firewall Between Type & Prop",
          setting:
            "In Curry-Howard, double negation elimination corresponds to Scheme's call/cc. Lean puts a strict universe firewall between Type and Prop so classical reasoning never leaks into pure functional code!",
          icon: "curtain",
          bridge: [
            {
              realLife: "Pure normalizing data world",
              inLean: "Type (computable)",
              familiar: "Pure Haskell / System F"
            },
            {
              realLife: "Classical proof world",
              inLean: "Prop (erased)",
              familiar: "Excluded middle + DNE"
            },
            {
              realLife: "Peirce / DNE equivalence",
              inLean: "Classical.em ↔ DNE",
              familiar: "call/cc in Curry-Howard"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Type vs Prop Firewall",
            caption:
              "Dial across Type, Prop, and noncomputable def to see how Lean keeps runtime code pure while admitting full classical proofs!",
            durationMs: 2900,
            highlightCode:
              "example (p : Prop) : ¬¬p → p := Classical.byContradiction",
            leanCheck:
              "example (p : Prop) : ¬¬p → p := Classical.byContradiction",
            funTip:
              "Try proving Peirce's Law ((p → q) → p) → p using Classical.em p — it is a 2-line gem that is completely unprovable in pure simply-typed λ-calculus!",
            visual: {
              template: "dependent-dial",
              title: "TYPE VS PROP FIREWALL",
              signature: "Prop vs Type isolation",
              inputParam: "Universe",
              cases: [
                {
                  id: "f-t",
                  inputValue: "Type (Data)",
                  inputBadge: "Executable",
                  resultingType: "Always computes",
                  sampleOutput: "Zero em leakage",
                  note: "Pure functional terms in Type never depend on erased classical axioms!",
                  role: "value",
                  selected: true
                },
                {
                  id: "f-p",
                  inputValue: "Prop (Proofs)",
                  inputBadge: "Erased",
                  resultingType: "Full classical OK",
                  sampleOutput: "Classical.em",
                  note: "Proofs are erased before compilation — classical axioms stay safely walled off!",
                  role: "prop"
                },
                {
                  id: "f-nc",
                  inputValue: "noncomputable",
                  inputBadge: "Opt-in",
                  resultingType: "Uses choice",
                  sampleOutput: "Spec-only def",
                  note: "Explicitly flags mathematical definitions in Type that invoke Classical.choice.",
                  role: "type"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Derive DNE From em",
            caption:
              "Step through the lens: splitting Classical.em p reduces double negation elimination ¬¬p → p to id on the left and absurd on the right!",
            durationMs: 2800,
            highlightCode:
              "example (p : Prop) (h : ¬¬p) : p :=\n  Or.elim (Classical.em p) id (fun hnp => absurd hnp h)",
            leanCheck:
              "example (p : Prop) (h : ¬¬p) : p := Or.elim (Classical.em p) id (fun hnp => absurd hnp h)",
            visual: {
              template: "rewrite-lens",
              title: "FROM EM TO DNE",
              steps: [
                {
                  id: "f-d1",
                  actionLabel: "Assume h : ¬¬p",
                  ruleNote: "Goal is p, which intuitionistic logic cannot extract from ¬¬p alone.",
                  beforeExpr: "h : ¬¬p ⊢ ",
                  focusExpr: "p",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "f-d2",
                  actionLabel: "Split Classical.em p",
                  ruleNote: "em p opens two branches: hp : p (return via id) or hnp : ¬p (clashes with h).",
                  beforeExpr: "Or.elim (Classical.em p) ",
                  focusExpr: "id (fun hnp => absurd hnp h)",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Prove Peirce's Law",
            caption:
              "Inspect both branches of Peirce's Law ((p → q) → p) → p! Without call/cc, Classical.em p discharges it cleanly in Prop.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (h : (p → q) → p) : p :=\n  Or.elim (Classical.em p) id (fun hnp => h (fun hp => absurd hp hnp))",
            leanCheck:
              "example (p q : Prop) (h : (p → q) → p) : p := Or.elim (Classical.em p) id (fun hnp => h (fun hp => absurd hp hnp))",
            visual: {
              template: "inductive-tree",
              rootLabel: "Classical.em p (Peirce's Law)",
              rootType: "h : (p → q) → p ⊢ p",
              probe: { label: "Inspect ¬p branch", targetBranchIndex: 1 },
              branches: [
                {
                  ctor: "Or.inl hp",
                  payload: "hp : p",
                  result: "id hp : p ✓",
                  active: true,
                  role: "value"
                },
                {
                  ctor: "Or.inr hnp",
                  payload: "hnp : ¬p",
                  result: "h (fun hp => absurd hp hnp) : p ✓",
                  active: true,
                  role: "proof"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Classical.em Is Derived From Classical.choice (Diaconescu)",
        takeaway:
          "Unlike Coq's standalone Classic axiom, Lean derives Classical.em as a theorem from Classical.choice + propext + Quot.sound via Diaconescu's theorem, tracked cleanly by #print axioms.",
        analogy: {
          world: "Lean's 3-Axiom Dependency Chain",
          setting:
            "Peel back the layers of Lean's classical library: Classical.em is NOT a primitive axiom — it is proved from Classical.choice, propext, and Quot.sound, and byContradiction sits cleanly on top!",
          icon: "quest",
          bridge: [
            {
              realLife: "Primitive axiom",
              inLean: "Classical.choice",
              familiar: "Coq ClassicalChoice"
            },
            {
              realLife: "Derived theorem",
              inLean: "Classical.em (Diaconescu)",
              familiar: "Coq classic (postulated)"
            },
            {
              realLife: "Tactic / term helpers",
              inLean: "byContradiction / byCases",
              familiar: "Coq classical_left / NNPP"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Axiom Dependency Chain",
            caption:
              "Click through each layer of the cake! Watch how Classical.choice + propext + Quot.sound derive Classical.em, which in turn unlocks byContradiction and classical De Morgan laws.",
            durationMs: 2900,
            highlightCode:
              "theorem dneProver {p : Prop} (h : ¬¬p) : p :=\n  Classical.byContradiction h",
            leanCheck:
              "theorem dneProver1 {p : Prop} (h : ¬¬p) : p := Classical.byContradiction h",
            funTip:
              "Run #print axioms myTheorem anytime to verify whether a proof stays 100% constructive or depends on Classical.choice!",
            visual: {
              template: "real-world-ledger",
              mode: "effect-layers",
              title: "CLASSICAL AXIOM DEPENDENCY STACK",
              subtitle: "Click any tier to see what derives from Lean's 3 foundational axioms!",
              items: [
                {
                  id: "ax-l1",
                  label: "3 Kernel Axioms",
                  detail:
                    "propext, Quot.sound, and Classical.choice are the ONLY 3 axioms in Lean 4 core.",
                  badge: "Base",
                  active: true
                },
                {
                  id: "ax-l2",
                  label: "Classical.em",
                  detail:
                    "Derived theorem via Diaconescu's theorem — NOT a separate axiom!",
                  badge: "Diaconescu"
                },
                {
                  id: "ax-l3",
                  label: "byContradiction",
                  detail:
                    "Follows directly from Classical.em p via Or.elim, enabling ¬¬p → p.",
                  badge: "Helper"
                },
                {
                  id: "ax-l4",
                  label: "De Morgan & Peirce",
                  detail:
                    "Full classical propositional calculus derived cleanly with zero extra axioms!",
                  badge: "Laws"
                }
              ],
              hint: "Click any layer to inspect the derivation chain!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Step Through byContradiction",
            caption:
              "Walk through the tactic quest! apply Classical.byContradiction turns goal p into ¬p → False, intro hnp brings ¬p into scope, and exact h hnp finishes.",
            durationMs: 2800,
            highlightCode:
              "example (p : Prop) (h : ¬¬p) : p := by\n  apply Classical.byContradiction; intro hnp; exact h hnp",
            leanCheck:
              "example (p : Prop) (h : ¬¬p) : p := by apply Classical.byContradiction; intro hnp; exact h hnp",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "CLASSICAL BYCONTRADICTION QUEST",
              scenes: [
                {
                  id: "clp-s1",
                  triggerLabel: "1. Start Goal",
                  focusedExpr: "h : ¬¬p ⊢ p",
                  contextItems: [
                    { name: "h", value: "¬¬p", visible: true, highlight: true }
                  ],
                  goalOrResult: "p",
                  note: "Constructive tactics alone cannot peel off double negation from h."
                },
                {
                  id: "clp-s2",
                  triggerLabel: "2. byContradiction",
                  focusedExpr: "h : ¬¬p, hnp : ¬p ⊢ False",
                  contextItems: [
                    { name: "h", value: "¬p → False", visible: true },
                    { name: "hnp", value: "¬p (fresh!)", visible: true, highlight: true }
                  ],
                  goalOrResult: "False",
                  note: "apply Classical.byContradiction; intro hnp assumes ¬p and asks for False."
                },
                {
                  id: "clp-s3",
                  triggerLabel: "3. exact h hnp",
                  focusedExpr: "h hnp : False",
                  contextItems: [
                    { name: "h hnp", value: "False ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "0 goals — QED ✓",
                  note: "Applying h : ¬p → False to hnp : ¬p discharges the goal immediately!"
                }
              ],
              initialScene: 0,
              hint: "Advance through each tactic step to complete byContradiction!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Constructive vs Classical Laws",
            caption:
              "Scan three logical equivalences at the #print axioms gate! Notice which De Morgan law is 100% constructive (0 axioms) and which requires Classical.choice.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) : ¬(p ∨ q) ↔ ¬p ∧ ¬q :=\n  ⟨fun h => ⟨fun hp => h (Or.inl hp), fun hq => h (Or.inr hq)⟩,\n   fun ⟨hnp, hnq⟩ hpq => hpq.elim hnp hnq⟩",
            leanCheck:
              "example (p q : Prop) : ¬(p ∨ q) ↔ ¬p ∧ ¬q := ⟨fun h => ⟨fun hp => h (Or.inl hp), fun hq => h (Or.inr hq)⟩, fun ⟨hnp, hnq⟩ hpq => hpq.elim hnp hnq⟩",
            visual: {
              template: "bouncer-gate",
              title: "AXIOM-FREE CONSTRUCTIVE GATE",
              gateRule: "Passes #print axioms with ZERO Classical.choice dependencies?",
              scannerLabel: "Axiom Audit",
              visitors: [
                {
                  id: "clp-v1",
                  name: "¬(p∨q) ↔ ¬p∧¬q",
                  badge: "0 axioms",
                  pass: true,
                  verdict: "Purely Constructive!",
                  reason: "Both directions hold in intuitionistic logic with zero classical axioms!"
                },
                {
                  id: "clp-v2",
                  name: "¬(p∧q)→¬p∨¬q",
                  badge: "Uses em (∧)",
                  pass: false,
                  verdict: "Needs Classical!",
                  reason: "Producing ¬p ∨ ¬q from ¬(p ∧ q) requires Classical.em (Classical.choice)."
                },
                {
                  id: "clp-v3",
                  name: "¬¬p → p",
                  badge: "Uses em (¬¬)",
                  pass: false,
                  verdict: "Requires Choice!",
                  reason: "Double negation elimination pulls Classical.choice into #print axioms."
                }
              ],
              activeVisitor: 0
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
      "A proof of ∃ x, p x is a sealed treasure chest ⟨t, h⟩ holding two things: a concrete item t AND a certificate h proving p t!",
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
        title: "The Sealed Treasure Chest ⟨item, receipt⟩",
        takeaway:
          "To prove 'there is a number bigger than 0', you cannot just wave your hands — seal TWO things inside ⟨item, receipt⟩: a real number (like 1) AND its proof receipt (1 > 0)!",
        analogy: {
          world: "Sealed Treasure Chest & Store Receipt",
          setting:
            "Claiming 'at least one number works' isn't enough by itself — Lean asks you to pack a real item AND its matching store receipt together inside angle brackets ⟨item, receipt⟩!",
          icon: "parcel",
          bridge: [
            { realLife: "Claim at least one works", inLean: "∃ x : Nat, x > 0" },
            { realLife: "Pack item + receipt", inLean: "⟨1, Nat.zero_lt_one⟩" },
            { realLife: "Unpack mystery chest", inLean: "let ⟨w, hw⟩ := h" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Open the Treasure Chest",
            caption:
              "Click Open Chest! To prove ∃ x : Nat, x > 0, pack TWO pieces inside ⟨1, Nat.zero_lt_one⟩: the concrete number 1 AND its receipt showing 1 > 0!",
            durationMs: 2900,
            highlightCode:
              "example : ∃ x : Nat, x > 0 := ⟨1, Nat.zero_lt_one⟩",
            leanCheck:
              "example : ∃ x : Nat, x > 0 := ⟨1, Nat.zero_lt_one⟩",
            funTip:
              "Type angle brackets ⟨ and ⟩ with \\< and \\> — read ⟨1, receipt⟩ as 'Here is the item 1, and here is proof it passes the test!'",
            visual: {
              template: "lock-and-key",
              mode: "exists-chest",
              lockTitle: "Treasure Chest ⟨item, receipt⟩",
              lockExpr: "∃ x : Nat, x > 0",
              witnessValue: "x = 1",
              keys: [
                {
                  id: "e-w",
                  label: "1 : Nat",
                  fitsLabel: "The real number inside",
                  inserted: false,
                  role: "value"
                },
                {
                  id: "e-p",
                  label: "Nat.zero_lt_one",
                  fitsLabel: "Receipt proving 1 > 0",
                  inserted: false,
                  role: "proof"
                }
              ],
              unlocked: false,
              stampText: "⟨1, receipt⟩ SEALED ✓",
              funCaption: "Click Open Chest to see both the number 1 and its receipt!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Test Right vs Wrong Item",
            caption:
              "Drop each peg into the treasure-chest slot for x + x = 8! Only a pair with BOTH the right number (4) AND a matching receipt (rfl) fits!",
            durationMs: 2900,
            highlightCode: "example : ∃ x : Nat, x + x = 8 := ⟨4, rfl⟩",
            leanCheck: "example : ∃ x : Nat, x + x = 8 := ⟨4, rfl⟩",
            visual: {
              template: "shape-sorter",
              slotTitle: "Treasure Chest: x + x = 8",
              slotShape: "diamond",
              slotType: "∃ x : Nat, x+x=8",
              slotHint: "Needs a number x AND a receipt showing x + x = 8!",
              role: "proof",
              promptHint: "Click each candidate pair to test the chest slot!",
              pegs: [
                {
                  id: "ex-p1",
                  label: "⟨4, rfl⟩",
                  typeName: "4 + 4 = 8 ✓",
                  fits: true,
                  reaction: "4 + 4 really equals 8, and rfl checks it — FITS PERFECTLY!",
                  selected: true
                },
                {
                  id: "ex-p2",
                  label: "⟨3, ?⟩",
                  typeName: "3 + 3 = 6 ≠ 8",
                  fits: false,
                  reaction: "BONK! 3 + 3 is 6, not 8 — no receipt can ever prove 6 = 8!"
                },
                {
                  id: "ex-p3",
                  label: "Just 4 (bare)",
                  typeName: "Missing receipt",
                  fits: false,
                  reaction: "BONK! A bare number without its proof receipt is rejected!"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Unpack Someone's Chest",
            caption:
              "Open the stage curtain on someone else's mystery chest h! Writing let ⟨w, hw⟩ := h reveals a mystery number w and its receipt hw so you can repack a new chest.",
            durationMs: 2900,
            highlightCode:
              "example (h : ∃ x : Nat, x > 0) : ∃ y : Nat, y ≥ 1 :=\n  let ⟨w, hw⟩ := h; ⟨w, hw⟩",
            leanCheck:
              "example (h : ∃ x : Nat, x > 0) : ∃ y : Nat, y ≥ 1 := let ⟨w, hw⟩ := h; ⟨w, hw⟩",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "UNPACKING A MYSTERY CHEST",
              scenes: [
                {
                  id: "ex-b-s1",
                  triggerLabel: "1. Sealed Chest h",
                  focusedExpr: "h : ∃ x, x > 0",
                  contextItems: [
                    { name: "h", value: "Sealed chest", visible: true, highlight: true },
                    { name: "w", value: "hidden number", visible: false },
                    { name: "hw", value: "hidden receipt", visible: false }
                  ],
                  goalOrResult: "Goal: ∃ y, y ≥ 1",
                  note: "Before unpacking, the number and receipt are still locked inside h."
                },
                {
                  id: "ex-b-s2",
                  triggerLabel: "2. let ⟨w, hw⟩ := h",
                  focusedExpr: "⟨w, hw⟩ : ∃ y, y ≥ 1",
                  contextItems: [
                    { name: "w", value: "Nat (mystery!)", visible: true, highlight: true },
                    { name: "hw", value: "w > 0 receipt", visible: true, highlight: true }
                  ],
                  goalOrResult: "Repack ⟨w, hw⟩ ✓",
                  note: "Now w and hw are on stage — since w > 0 means w ≥ 1, ⟨w, hw⟩ solves the goal!"
                }
              ],
              initialScene: 0,
              hint: "Click to unpack h with let ⟨w, hw⟩ := h!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Validated DTO (witness, invariantProof) With Scoped Unpacking",
        takeaway:
          "An existential ∃ x, P x is a sealed DTO bundling a witness value and its compile-time invariant proof — built with ⟨value, proof⟩ and destructured via let ⟨w, hw⟩ := h inside Prop.",
        analogy: {
          world: "Compile-Time Validated DTO",
          setting:
            "Packing ⟨4, rfl⟩ constructs a validated DTO that cannot be forged; unpacking let ⟨w, hw⟩ := h gives scoped access to the witness without letting an erased Prop witness leak into runtime data!",
          icon: "parcel",
          bridge: [
            {
              realLife: "Validated pair",
              inLean: "⟨4, rfl⟩ : ∃ x, x + x = 8",
              familiar: "{ witness: 4, proof }"
            },
            {
              realLife: "Destructure pair",
              inLean: "let ⟨w, hw⟩ := h",
              familiar: "const { w, hw } = h"
            },
            {
              realLife: "Scoped witness guard",
              inLean: "w stays inside Prop",
              familiar: "Closure-scoped local"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Pack Validated DTO",
            caption:
              "Open the validated DTO chest! Anonymous constructor ⟨4, rfl⟩ bundles witness 4 and compile-time invariant check 4 + 4 = 8 in one compact literal.",
            durationMs: 2800,
            highlightCode: "example : ∃ x : Nat, x + x = 8 := ⟨4, rfl⟩",
            leanCheck: "example : ∃ x : Nat, x + x = 8 := ⟨4, rfl⟩",
            funTip:
              "Notice you never need to know WHICH concrete number was packed inside h : ∃ x, x > 0 — destructuring let ⟨w, hw⟩ := h works generically for any witness!",
            visual: {
              template: "lock-and-key",
              mode: "exists-chest",
              lockTitle: "Verified DTO ⟨4, rfl⟩",
              lockExpr: "∃ x : Nat, x + x = 8",
              witnessValue: "4",
              keys: [
                { id: "ow", label: "4", fitsLabel: "Witness value", inserted: false, role: "value" },
                { id: "op", label: "rfl", fitsLabel: "4 + 4 = 8 invariant", inserted: false, role: "proof" }
              ],
              unlocked: false,
              stampText: "INVARIANT PROVED ✓",
              funCaption: "Click Open Chest to inspect the validated DTO fields!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Witness Escape Bouncer",
            caption:
              "Scan three usages of an unpacked witness w! Using w to prove another Prop (like ∃ y, y > 0) passes cleanly; trying to return raw w : Nat at runtime is blocked because Exists is erased.",
            durationMs: 2900,
            highlightCode:
              "example (h : ∃ x : Nat, x > 5) : ∃ y : Nat, y > 0 :=\n  let ⟨w, hw⟩ := h; ⟨w, Nat.lt_trans (by decide) hw⟩",
            leanCheck:
              "example (h : ∃ x : Nat, x > 5) : ∃ y : Nat, y > 0 := let ⟨w, hw⟩ := h; ⟨w, Nat.lt_trans (by decide) hw⟩",
            visual: {
              template: "bouncer-gate",
              title: "WITNESS ESCAPE BOUNCER",
              gateRule: "Unpacking h : ∃ x, P x can prove Props, NOT return runtime data!",
              scannerLabel: "Scope Scanner",
              visitors: [
                {
                  id: "exo-v1",
                  name: "Prove ∃ y > 0",
                  badge: "Target : Prop",
                  pass: true,
                  verdict: "Prop Goal Allowed!",
                  reason: "Repacking w with Nat.lt_trans proves ∃ y, y > 0 cleanly inside Prop!"
                },
                {
                  id: "exo-v2",
                  name: "Prove a+b=b+a",
                  badge: "Independent",
                  pass: true,
                  verdict: "Scoped Use OK!",
                  reason: "Using hw to prove a Prop goal that never leaks w outside is always safe."
                },
                {
                  id: "exo-v3",
                  name: "Return raw w",
                  badge: "Target : Nat",
                  pass: false,
                  verdict: "Witness Erased!",
                  reason: "Exists lives in Prop and is erased at runtime — use Subtype {x // P x} to return w!"
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "o3",
            stepBadge: "3. Destructure & Transform",
            caption:
              "Feed different packed DTOs into the transformation pipeline! Unpacking let ⟨w, hw⟩ := h lets you transform w into w + 1 and carry the proof forward with rw [hw].",
            durationMs: 2800,
            highlightCode:
              "example (h : ∃ x : Nat, x = 4) : ∃ y : Nat, y = 5 :=\n  let ⟨w, hw⟩ := h; ⟨w + 1, by rw [hw]⟩",
            leanCheck:
              "example (h : ∃ x : Nat, x = 4) : ∃ y : Nat, y = 5 := let ⟨w, hw⟩ := h; ⟨w + 1, by rw [hw]⟩",
            visual: {
              template: "function-pipe",
              machineName: "DTO Witness Mapper",
              machineSignature: "(∃ x, x = n) → (∃ y, y = n + 1)",
              input: { label: "⟨w, hw⟩", type: "∃ x, x = 4", stage: "entering" },
              stages: [
                { label: "let ⟨w, hw⟩ := h", sublabel: "Destructure DTO", active: true, role: "type" },
                { label: "⟨w + 1, by rw [hw]⟩", sublabel: "Map & re-verify", active: true, role: "proof" }
              ],
              output: { label: "⟨w + 1, proof⟩", type: "∃ y, y = 5", visible: true, role: "value" },
              interactiveInputs: [
                {
                  label: "⟨4, rfl⟩",
                  result: "⟨5, rfl⟩ : ∃ y, y = 5",
                  note: "Destructures w = 4 and builds validated DTO ⟨5, rfl⟩!"
                },
                {
                  label: "⟨10, rfl⟩",
                  result: "⟨11, rfl⟩ : ∃ y, y = 11",
                  note: "Works identically for any witness w without knowing its value upfront!"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Dependent Pair in Prop (Exists) vs Runtime Subtype & Sigma",
        takeaway:
          "In ⟨t, h⟩ : ∃ x, P x, the second component's type P t depends on the first value t! Choose Exists (erased Prop), Subtype {x // P x} (data + erased proof), or Sigma Σ x, β x (data + data).",
        analogy: {
          world: "Three Dependent-Pair Cousins",
          setting:
            "Exists, Subtype, and Sigma all share ⟨x, y⟩ syntax and dependent second fields — they differ ONLY in which fields survive runtime erasure!",
          icon: "parcel",
          bridge: [
            {
              realLife: "Erased existential pair",
              inLean: "∃ x, P x (Prop)",
              familiar: "Existential GADT (erased)"
            },
            {
              realLife: "Refinement wrapper",
              inLean: "{ x // P x } (Type)",
              familiar: "LiquidHaskell refinement"
            },
            {
              realLife: "Full dependent sum",
              inLean: "Σ x, β x (Type)",
              familiar: "Dependent pair (a, b)"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Watch Witness Refine Proof Type",
            caption:
              "Dial through candidate witnesses t = 4, 3, and 0! Notice how picking t immediately substitutes into the required type of the second component h : t + t = 8.",
            durationMs: 2800,
            highlightCode: "example : ∃ x : Nat, x + x = 8 := ⟨4, rfl⟩",
            leanCheck: "example : ∃ x : Nat, x + x = 8 := ⟨4, rfl⟩",
            funTip:
              "All three — Exists, Subtype, and Sigma — share the EXACT same anonymous constructor syntax ⟨x, y⟩!",
            visual: {
              template: "dependent-dial",
              title: "DEPENDENT PAIR TYPE CHECK",
              signature: "⟨t, h⟩ : ∃ x : Nat, x + x = 8",
              inputParam: "Witness t",
              cases: [
                {
                  id: "e-4",
                  inputValue: "t = 4",
                  resultingType: "4 + 4 = 8",
                  sampleOutput: "rfl ✓ (8 = 8)",
                  note: "Choosing t = 4 makes the second field's type 4 + 4 = 8, solved by rfl!",
                  role: "value",
                  selected: true
                },
                {
                  id: "e-3",
                  inputValue: "t = 3",
                  resultingType: "3 + 3 = 8",
                  sampleOutput: "Impossible!",
                  note: "Wrong witness changes the obligation to 6 = 8 — uninhabited!",
                  role: "effect"
                },
                {
                  id: "e-0",
                  inputValue: "t = 0",
                  resultingType: "0 + 0 = 8",
                  sampleOutput: "Impossible!",
                  note: "Second component depends on first, so Lean rejects invalid witnesses statically!",
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Exists vs Subtype vs Sigma",
            caption:
              "Compare Lean's three dependent pairs on the dial! Need to extract .val at runtime? Reach for Subtype {x : Nat // x > 0} instead of Exists!",
            durationMs: 2900,
            highlightCode:
              "def posPair : { x : Nat // x > 0 } := ⟨1, Nat.zero_lt_one⟩\nexample : posPair.val = 1 := rfl",
            leanCheck:
              "def posPairF2 : { x : Nat // x > 0 } := ⟨1, Nat.zero_lt_one⟩\nexample : posPairF2.val = 1 := rfl",
            visual: {
              template: "dependent-dial",
              title: "THREE DEPENDENT PAIRS",
              signature: "Exists vs Subtype vs Sigma",
              inputParam: "Pair family",
              cases: [
                {
                  id: "dp-ex",
                  inputValue: "∃ x, x > 0",
                  inputBadge: "Prop",
                  resultingType: "Both erased",
                  sampleOutput: "No .val in Type",
                  note: "Lives in Prop — pure existence proof, cannot project witness into Type.",
                  role: "prop",
                  selected: true
                },
                {
                  id: "dp-sub",
                  inputValue: "{x // x > 0}",
                  inputBadge: "Subtype",
                  resultingType: "x kept, h erased",
                  sampleOutput: "posPair.val = 1",
                  note: "Zero-overhead refinement type: compiles to bare Nat at runtime!",
                  role: "type"
                },
                {
                  id: "dp-sig",
                  inputValue: "Σ b, β b",
                  inputBadge: "Sigma",
                  resultingType: "Both kept!",
                  sampleOutput: "⟨true, 9⟩.1",
                  note: "Full dependent sum in Type — both .1 and .2 exist at runtime!",
                  role: "value"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Projection Gate",
            caption:
              "Scan all three projections at the runtime boundary! Subtype .val and Sigma .1 extract runtime data cleanly, while Exists cannot project into Nat.",
            durationMs: 2800,
            highlightCode:
              "def sig : Σ b : Bool, (if b then Nat else String) := ⟨true, (9 : Nat)⟩\nexample : sig.1 = true := rfl",
            leanCheck:
              "def sigF3 : Σ b : Bool, (if b then Nat else String) := ⟨true, (9 : Nat)⟩\nexample : sigF3.1 = true := rfl",
            visual: {
              template: "bouncer-gate",
              title: "RUNTIME PROJECTION GATE",
              gateRule: "Can you project the first field (.val / .1) into runtime Type?",
              scannerLabel: "Projection Check",
              visitors: [
                {
                  id: "exf-v1",
                  name: "Subtype .val",
                  badge: "{x // P x}",
                  pass: true,
                  verdict: "Extracts Nat!",
                  reason: "Subtype lives in Type and keeps the witness x at runtime!"
                },
                {
                  id: "exf-v2",
                  name: "Sigma .1 / .2",
                  badge: "Σ b, β b",
                  pass: true,
                  verdict: "Both Fields Live!",
                  reason: "Sigma lives in Type — both first and dependent second fields project cleanly."
                },
                {
                  id: "exf-v3",
                  name: "Exists .1",
                  badge: "∃ x, P x",
                  pass: false,
                  verdict: "Blocked: Erased!",
                  reason: "Exists is a non-subsingleton Prop — projecting its witness into Type is disallowed!"
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Exists.intro (⟨t, h⟩), cases, & Prop-Only Elimination",
        takeaway:
          "⟨t, h⟩ elaborates to Exists.intro t h (mirroring Coq ex_intro); in Lean 4 Init, unpack existentials with Exists.elim, let ⟨w, hw⟩ := h, or cases h with | intro w hw => (targeting Prop only).",
        analogy: {
          world: "Introduction & Skolem-Safe Elimination",
          setting:
            "Unpacking h : ∃ x, P x in core Lean 4 Init needs zero external tactics: cases h with | intro w hw => opens the witness w and proof hw inside any Prop goal.",
          icon: "quest",
          bridge: [
            {
              realLife: "Anonymous intro",
              inLean: "⟨t, h⟩ / Exists.intro t h",
              familiar: "Coq exists t; exact h"
            },
            {
              realLife: "Init-native unpacking",
              inLean: "cases h with | intro w hw =>",
              familiar: "Coq destruct H as [w Hw]"
            },
            {
              realLife: "Small-elim restriction",
              inLean: "Exists.elim → Prop",
              familiar: "Coq ex_ind (no ex_rect)"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Tactic Quest: cases h",
            caption:
              "Step through the Init-native tactic quest! cases h with | intro w hw => unpacks w : Nat and hw : w > 0 cleanly with zero external library imports.",
            durationMs: 2900,
            highlightCode:
              "example (h : ∃ x : Nat, x > 0) : ∃ y : Nat, y > 0 := by\n  cases h with | intro w hw => exact ⟨w, hw⟩",
            leanCheck:
              "example (h : ∃ x : Nat, x > 0) : ∃ y : Nat, y > 0 := by cases h with | intro w hw => exact ⟨w, hw⟩",
            funTip:
              "In core Lean 4 (Init) without Mathlib, use let ⟨w, hw⟩ := h in terms or cases h with | intro w hw => in tactics — zero imports needed!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "INIT-NATIVE EXISTS ELIMINATION",
              scenes: [
                {
                  id: "exp-q1",
                  triggerLabel: "1. Start Goal",
                  focusedExpr: "h : ∃ x, x > 0 ⊢ ∃ y, y > 0",
                  contextItems: [
                    { name: "h", value: "∃ x : Nat, x > 0", visible: true, highlight: true }
                  ],
                  goalOrResult: "∃ y : Nat, y > 0",
                  note: "We hold an existential hypothesis h and target a Prop goal."
                },
                {
                  id: "exp-q2",
                  triggerLabel: "2. cases h",
                  focusedExpr: "w : Nat, hw : w > 0 ⊢ ∃ y, y > 0",
                  contextItems: [
                    { name: "w", value: "Nat (fresh)", visible: true, highlight: true },
                    { name: "hw", value: "w > 0 (fresh)", visible: true, highlight: true },
                    { name: "h", value: "consumed", visible: false }
                  ],
                  goalOrResult: "∃ y : Nat, y > 0",
                  note: "cases h with | intro w hw => eliminates Exists directly in Lean 4 Init!"
                },
                {
                  id: "exp-q3",
                  triggerLabel: "3. exact ⟨w, hw⟩",
                  focusedExpr: "Exists.intro w hw",
                  contextItems: [
                    { name: "⟨w, hw⟩", value: "Exists.intro w hw", visible: true, highlight: true }
                  ],
                  goalOrResult: "0 goals — QED ✓",
                  note: "Anonymous constructor ⟨w, hw⟩ closes the goal immediately!"
                }
              ],
              initialScene: 0,
              hint: "Advance through cases h and exact ⟨w, hw⟩!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Explicit Exists.intro",
            caption:
              "Open the chest for Exists.intro 5 rfl! When the expected predicate p : α → Prop is ambiguous, calling Exists.intro (or annotating the target) disambiguates it cleanly.",
            durationMs: 2800,
            highlightCode:
              "example : ∃ x : Nat, x + 0 = x := Exists.intro 5 rfl",
            leanCheck:
              "example : ∃ x : Nat, x + 0 = x := Exists.intro 5 rfl",
            visual: {
              template: "lock-and-key",
              mode: "exists-chest",
              lockTitle: "Exists.intro t h",
              lockExpr: "∃ x : Nat, x + 0 = x",
              witnessValue: "5",
              keys: [
                { id: "pw", label: "5", fitsLabel: "Witness term t", inserted: false, role: "value" },
                { id: "ph", label: "rfl", fitsLabel: "Proof of p 5", inserted: false, role: "proof" }
              ],
              unlocked: false,
              stampText: "EXISTS.INTRO OK ✓",
              funCaption: "Click Open Chest to inspect Exists.intro 5 rfl!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Predicate Inference & Small-Elim Gate",
            caption:
              "Scan three existential terms! Expected goals let ⟨a, rfl⟩ infer the predicate p automatically, while eliminating Exists into Type (Nat) is blocked to preserve proof irrelevance.",
            durationMs: 2800,
            highlightCode: "example (a : Nat) : ∃ x, x = a := ⟨a, rfl⟩",
            leanCheck: "example (a : Nat) : ∃ x, x = a := ⟨a, rfl⟩",
            visual: {
              template: "bouncer-gate",
              title: "EXISTS INFERENCE & ELIM GATE",
              gateRule: "Anonymous ⟨t, h⟩ needs known predicate; Exists.elim targets Prop only!",
              scannerLabel: "Kernel Check",
              visitors: [
                {
                  id: "exp-v1",
                  name: "⟨a, rfl⟩ goal",
                  badge: "Goal infers p",
                  pass: true,
                  verdict: "Predicate Inferred!",
                  reason: "The expected type ∃ x, x = a determines p := (· = a) cleanly."
                },
                {
                  id: "exp-v2",
                  name: "Exists.intro 5",
                  badge: "Explicit ctor",
                  pass: true,
                  verdict: "Accepted!",
                  reason: "Exists.intro t h works directly whenever the existential goal is known."
                },
                {
                  id: "exp-v3",
                  name: "Elim to Nat",
                  badge: "Target : Type",
                  pass: false,
                  verdict: "Small-Elim Only!",
                  reason: "Exists holds non-Prop witness x : α, so eliminating to Nat breaks proof irrelevance!"
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      }
    }
  },

  /* 8. Quantifiers and Equality — Calculational Proofs (calc) */
  {
    id: "tpil4-dense-calc-chain",
    conceptTag: "Calculational Proofs (calc)",
    summary:
      "A calc block turns messy nested equality links into a crystal-clear chain of stepping stones (a = b = c = d), with a short justification on every hop.",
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
        title: "Crossing the River on Stepping Stones (calc)",
        takeaway:
          "Instead of one scary giant leap from left side to right side, calc lets you take tiny human-readable algebra hops — Lean glues the whole bridge together for you!",
        analogy: {
          world: "Stepping-Stone River Crossing",
          setting:
            "Jumping straight from bank a to bank d in one leap is tough! A calc block lays stepping stones a → b → c → d one tiny balanced hop at a time, and Lean connects the full crossing automatically!",
          icon: "scale",
          bridge: [
            { realLife: "Start on left bank", inLean: "calc a" },
            { realLife: "Repeat previous stone", inLean: "_ = b := h1" },
            { realLife: "Auto-glued full bridge", inLean: "a = d ✓" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Balance Each Hop",
            caption:
              "Click each stepping-stone button on the scale! Watch a step across b and c until both sides of the scale balance at d = d!",
            durationMs: 3000,
            highlightCode:
              "example (a b c d : Nat) (h1 : a = b) (h2 : b = c) (h3 : c = d) : a = d :=\n  calc a\n    _ = b := h1\n    _ = c := h2\n    _ = d := h3",
            leanCheck:
              "example (a b c d : Nat) (h1 : a = b) (h2 : b = c) (h3 : c = d) : a = d :=\n  calc a\n    _ = b := h1\n    _ = c := h2\n    _ = d := h3",
            funTip:
              "Each underscore _ just means 'the stone I landed on in the line above' — and you can even mix =, ≤, and < on the exact same bridge!",
            visual: {
              template: "balance-scale",
              title: "STEPPING-STONE BALANCE SCALE",
              leftPan: { label: "Current Stone", expr: "a", badge: "Start" },
              rightPan: { label: "Far Bank", expr: "d", badge: "Goal" },
              initialTilt: "left",
              steps: [
                {
                  id: "cb-s1",
                  buttonLabel: "Hop 1: _ = b (h1)",
                  leftExpr: "b",
                  rightExpr: "d",
                  tilt: "left",
                  rule: "h1 : a = b",
                  note: "First hop steps cleanly from a onto stone b!"
                },
                {
                  id: "cb-s2",
                  buttonLabel: "Hop 2: _ = c (h2)",
                  leftExpr: "c",
                  rightExpr: "d",
                  tilt: "right",
                  rule: "h2 : b = c",
                  note: "Second hop steps from b onto stone c — almost across!"
                },
                {
                  id: "cb-s3",
                  buttonLabel: "Hop 3: _ = d (h3)",
                  leftExpr: "d",
                  rightExpr: "d",
                  tilt: "balanced",
                  rule: "h3 : c = d → a = d!",
                  note: "Final hop reaches d! Lean links all three hops into a = d automatically!"
                }
              ],
              stamp: "a = d ✓"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Walk the Stepping Stones",
            caption:
              "Click through the stepping stones under the lens! Each line proves just one small link, making long chains effortless to read.",
            durationMs: 2900,
            highlightCode:
              "example (a b c : Nat) (h1 : a = b) (h2 : b = c) : a = c :=\n  calc a\n    _ = b := h1\n    _ = c := h2",
            leanCheck:
              "example (a b c : Nat) (h1 : a = b) (h2 : b = c) : a = c :=\n  calc a\n    _ = b := h1\n    _ = c := h2",
            visual: {
              template: "rewrite-lens",
              title: "CALC STEPPING-STONE BRIDGE",
              goalBadge: "Prove a = c",
              promptHint: "Click each stepping stone to cross from a to c!",
              steps: [
                {
                  id: "c0",
                  actionLabel: "Start: a",
                  ruleNote: "We start on the left bank at a.",
                  beforeExpr: "",
                  focusExpr: "a",
                  afterExpr: "  (goal: reach c)",
                  status: "start",
                  selected: true
                },
                {
                  id: "c1",
                  actionLabel: "_ = b := h1",
                  ruleNote: "Hop 1: clue h1 bridges a to b.",
                  beforeExpr: "a = ",
                  focusExpr: "b",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "c2",
                  actionLabel: "_ = c := h2",
                  ruleNote: "Hop 2: clue h2 reaches c — Lean glues both hops into a = c!",
                  beforeExpr: "a = b = ",
                  focusExpr: "c",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Assemble the Chain",
            caption:
              "Click through the kitchen assembly belt! Behind the scenes, Lean links h1, h2, and h3 together cleanly so you never have to write messy nested parentheses by hand.",
            durationMs: 2800,
            highlightCode:
              "-- Behind the scenes, calc links the steps together:\nexample (a b c d : Nat) (h1 : a = b) (h2 : b = c) (h3 : c = d) : a = d :=\n  Eq.trans (Eq.trans h1 h2) h3",
            leanCheck:
              "example (a b c d : Nat) (h1 : a = b) (h2 : b = c) (h3 : c = d) : a = d := Eq.trans (Eq.trans h1 h2) h3",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "HOW CALC GLUES HOPS TOGETHER",
              stations: [
                {
                  id: "ck-1",
                  label: "Hop 1 (h1)",
                  item: "a = b",
                  status: "ok",
                  note: "First link proves a equals b."
                },
                {
                  id: "ck-2",
                  label: "Hop 2 (h2)",
                  item: "b = c",
                  status: "ok",
                  note: "Glues onto Hop 1 to give a = c."
                },
                {
                  id: "ck-3",
                  label: "Hop 3 (h3)",
                  item: "c = d → a=d",
                  status: "ok",
                  note: "Glues the final link to finish a = d with zero messy nesting!"
                }
              ],
              interactiveStep: 0,
              hint: "Click each station or Step → to assemble the calc bridge!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Fluent Top-to-Bottom Pipeline for Algebraic & Inequality Proofs",
        takeaway:
          "Instead of deeply nested Eq.trans(Eq.trans(h1, h2), h3) calls, calc chains =, ≤, and < top-to-bottom like a fluent pipeline while Lean auto-resolves each combinator via Trans.",
        analogy: {
          world: "Fluent Builder Pipeline (.step1().step2())",
          setting:
            "Just as .map().filter().reduce() replaces unreadable nested function calls, calc chains =, ≤, and < cleanly down the page with _ repeating the previous right-hand side!",
          icon: "kitchen",
          bridge: [
            {
              realLife: "Previous pipeline value",
              inLean: "_ (prior RHS)",
              familiar: "Chained return value"
            },
            {
              realLife: "Relation combinator",
              inLean: "Trans type class",
              familiar: "Auto-selected adapter"
            },
            {
              realLife: "Mixed =, ≤, < chain",
              inLean: "calc a _ = b _ ≤ c _ < d",
              familiar: "Typed fluent builder"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Mixed =, ≤, < Pipeline",
            caption:
              "Click through all four conveyor stations! Watch a flow through = b, ≤ c, and < d to produce the overall strict inequality a < d.",
            durationMs: 2800,
            highlightCode:
              "example (a b c d : Nat) (h1 : a = b) (h2 : b ≤ c) (h3 : c < d) : a < d :=\n  calc a\n    _ = b := h1\n    _ ≤ c := h2\n    _ < d := h3",
            leanCheck:
              "example (a b c d : Nat) (h1 : a = b) (h2 : b ≤ c) (h3 : c < d) : a < d :=\n  calc a\n    _ = b := h1\n    _ ≤ c := h2\n    _ < d := h3",
            funTip:
              "Each line of calc can mix direct proof terms (:= h1) AND mini tactic blocks (:= by rw [...] or := by simp) seamlessly!",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "MIXED-RELATION FLUENT PIPELINE",
              stations: [
                {
                  id: "co-1",
                  label: "Start",
                  item: "a",
                  status: "ok",
                  note: "Pipeline starts with the left-hand expression a."
                },
                {
                  id: "co-2",
                  label: "Step 1 (=)",
                  item: "_ = b (h1)",
                  status: "ok",
                  note: "Links a = b via h1."
                },
                {
                  id: "co-3",
                  label: "Step 2 (≤)",
                  item: "_ ≤ c (h2)",
                  status: "ok",
                  note: "Combines = with ≤ to hold a ≤ c."
                },
                {
                  id: "co-4",
                  label: "Step 3 (<)",
                  item: "_ < d → a<d",
                  status: "ok",
                  note: "Combines ≤ with < to finish a < d cleanly!"
                }
              ],
              interactiveStep: 0,
              hint: "Click each pipeline station to trace mixed =, ≤, < composition!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Step Through Mixed Chain",
            caption:
              "Inspect a real arithmetic chain under the lens: x + 0 = x via Nat.add_zero, then x < x + 2 via Nat.lt_add_of_pos_right.",
            durationMs: 2800,
            highlightCode:
              "example (x : Nat) : x + 0 < x + 2 := calc x + 0\n  _ = x := Nat.add_zero x\n  _ < x + 2 := Nat.lt_add_of_pos_right (by decide)",
            leanCheck:
              "example (x : Nat) : x + 0 < x + 2 := calc x + 0\n  _ = x := Nat.add_zero x\n  _ < x + 2 := Nat.lt_add_of_pos_right (by decide)",
            visual: {
              template: "rewrite-lens",
              title: "MIXED-RELATION CALC CHAIN",
              steps: [
                {
                  id: "oc1",
                  actionLabel: "x + 0",
                  ruleNote: "Start expression on the left-hand side.",
                  beforeExpr: "",
                  focusExpr: "x + 0",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "oc2",
                  actionLabel: "= x",
                  ruleNote: "Justified by Nat.add_zero x.",
                  beforeExpr: "x + 0 = ",
                  focusExpr: "x",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "oc3",
                  actionLabel: "< x + 2",
                  ruleNote: "Nat.lt_add_of_pos_right finishes x + 0 < x + 2!",
                  beforeExpr: "x + 0 = x < ",
                  focusExpr: "x + 2",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Auto-Wired Trans Adapters",
            caption:
              "Click each relation pair in the Trans socket! Lean synthesizes the exact transitivity adapter automatically for every adjacent pair of operators.",
            durationMs: 2800,
            highlightCode:
              "example (a b c : Nat) (h1 : a = b) (h2 : b ≤ c) : a ≤ c := calc a\n  _ = b := h1\n  _ ≤ c := h2",
            leanCheck:
              "example (a b c : Nat) (h1 : a = b) (h2 : b ≤ c) : a ≤ c := calc a\n  _ = b := h1\n  _ ≤ c := h2",
            visual: {
              template: "adapter-socket",
              socketName: "Trans r s t",
              socketSignature: "r a b → s b c → t a c",
              callExample: "calc step link",
              adapters: [
                {
                  id: "ot-eq",
                  typeName: "= then =",
                  instanceName: "Eq.trans",
                  behavior: "a = b → b = c → a = c",
                  sampleResult: "a = c ✓",
                  available: true,
                  selected: true
                },
                {
                  id: "ot-le",
                  typeName: "= then ≤",
                  instanceName: "Trans Eq LE LE",
                  behavior: "a = b → b ≤ c → a ≤ c",
                  sampleResult: "a ≤ c ✓",
                  available: true
                },
                {
                  id: "ot-lt",
                  typeName: "≤ then <",
                  instanceName: "Trans LE LT LT",
                  behavior: "a ≤ b → b < c → a < c",
                  sampleResult: "a < c ✓",
                  available: true
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Bird-Meertens Equational Reasoning Backed by Trans r s t",
        takeaway:
          "Like Agda's begin ... ≡⟨ p ⟩ ... ∎, calc turns readable algebraic derivations into nested Trans.trans calls — extensible to ANY custom preorder or relation with a Trans instance!",
        analogy: {
          world: "Extensible Equational Reasoning Scale",
          setting:
            "Every line in calc is an independent algebraic step justified by a term or mini-tactic, composed automatically through the heterogeneous Trans r s t type class!",
          icon: "scale",
          bridge: [
            {
              realLife: "Equational step",
              inLean: "_ = rhs := proof",
              familiar: "Agda ≡⟨ proof ⟩"
            },
            {
              realLife: "Heterogeneous compose",
              inLean: "Trans r s t",
              familiar: "Preorder / category compose"
            },
            {
              realLife: "Hybrid term + tactic",
              inLean: ":= by rw [...] / simp",
              familiar: "Inline tactic justification"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Re-Associate & Commute",
            caption:
              "Step through an equational derivation of (a + b) + c = a + (c + b), mixing a direct library term (Nat.add_assoc) with an inline tactic (by rw [Nat.add_comm b c])!",
            durationMs: 2800,
            highlightCode:
              "example (a b c : Nat) : (a + b) + c = a + (c + b) :=\n  calc (a + b) + c\n    _ = a + (b + c) := Nat.add_assoc a b c\n    _ = a + (c + b) := by rw [Nat.add_comm b c]",
            leanCheck:
              "example (a b c : Nat) : (a + b) + c = a + (c + b) :=\n  calc (a + b) + c\n    _ = a + (b + c) := Nat.add_assoc a b c\n    _ = a + (c + b) := by rw [Nat.add_comm b c]",
            funTip:
              "Define your own custom relation R and add local instance : Trans R R R — your relation immediately works inside calc!",
            visual: {
              template: "rewrite-lens",
              title: "EQUATIONAL REASONING CHAIN",
              steps: [
                {
                  id: "fc1",
                  actionLabel: "Start",
                  ruleNote: "Original parenthesization (a + b) + c.",
                  beforeExpr: "",
                  focusExpr: "(a + b) + c",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "fc2",
                  actionLabel: "Nat.add_assoc",
                  ruleNote: "Direct term step re-associates to a + (b + c).",
                  beforeExpr: "a + ",
                  focusExpr: "(b + c)",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "fc3",
                  actionLabel: "rw [add_comm]",
                  ruleNote: "Inline tactic swaps inner b + c to c + b — derivation complete!",
                  beforeExpr: "a + ",
                  focusExpr: "(c + b)",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Plug In Trans Instances",
            caption:
              "Test different Trans r s t adapters! Because calc dispatches via type-class search, user-defined preorders compose just as smoothly as =, ≤, and <.",
            durationMs: 2800,
            highlightCode:
              "example (a b : Nat) : a + b + 0 = b + a := calc a + b + 0\n  _ = a + b := by simp\n  _ = b + a := Nat.add_comm a b",
            leanCheck:
              "example (a b : Nat) : a + b + 0 = b + a := calc a + b + 0\n  _ = a + b := by simp\n  _ = b + a := Nat.add_comm a b",
            visual: {
              template: "adapter-socket",
              socketName: "Trans r s t",
              socketSignature: "r a b → s b c → t a c",
              callExample: "Trans.trans h1 h2",
              adapters: [
                {
                  id: "t-eq",
                  typeName: "= then =",
                  instanceName: "Eq.trans",
                  behavior: "a = b → b = c → a = c",
                  sampleResult: "a = c ✓",
                  available: true,
                  selected: true
                },
                {
                  id: "t-le",
                  typeName: "= then ≤",
                  instanceName: "Trans Eq LE LE",
                  behavior: "a = b → b ≤ c → a ≤ c",
                  sampleResult: "a ≤ c ✓",
                  available: true
                },
                {
                  id: "t-lt",
                  typeName: "≤ then <",
                  instanceName: "Trans LE LT LT",
                  behavior: "a ≤ b → b < c → a < c",
                  sampleResult: "a < c ✓",
                  available: true
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Balance Both Sides",
            caption:
              "Step through (a + b) + 0 = b + a on the equational scale: drop + 0 with Nat.add_zero, then swap a + b with Nat.add_comm!",
            durationMs: 2800,
            highlightCode:
              "example (a b : Nat) : (a + b) + 0 = b + a := calc (a + b) + 0\n  _ = a + b := Nat.add_zero (a + b)\n  _ = b + a := Nat.add_comm a b",
            leanCheck:
              "example (a b : Nat) : (a + b) + 0 = b + a := calc (a + b) + 0\n  _ = a + b := Nat.add_zero (a + b)\n  _ = b + a := Nat.add_comm a b",
            visual: {
              template: "balance-scale",
              title: "ALGEBRAIC EQUATION SCALE",
              leftPan: { label: "Left Term", expr: "(a + b) + 0", badge: "Start" },
              rightPan: { label: "Target", expr: "b + a", badge: "Goal" },
              initialTilt: "left",
              steps: [
                {
                  id: "fp-cb1",
                  buttonLabel: "1. Nat.add_zero",
                  leftExpr: "a + b",
                  rightExpr: "b + a",
                  tilt: "left",
                  rule: "Nat.add_zero (a + b)",
                  note: "Strips the trailing + 0 from (a + b) + 0."
                },
                {
                  id: "fp-cb2",
                  buttonLabel: "2. Nat.add_comm",
                  leftExpr: "b + a",
                  rightExpr: "b + a",
                  tilt: "balanced",
                  rule: "Nat.add_comm a b",
                  note: "Commutes a + b to b + a — equational chain proved!"
                }
              ],
              stamp: "= QED"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Structured calc & Heterogeneous Trans Synthesis",
        takeaway:
          "Lean's calc mirrors Isabelle/Isar's also have and Agda's equational chains, checking each step independently and synthesizing Trans.trans across =, ≤, <, and custom relations.",
        analogy: {
          world: "Isar-Style Structured Derivation",
          setting:
            "Unlike fragile tactic scripts that hide intermediate terms, calc spells out every intermediate state explicitly — making long derivations self-documenting and resilient to refactors!",
          icon: "scale",
          bridge: [
            {
              realLife: "Structured chain block",
              inLean: "calc ... _ op rhs := ...",
              familiar: "Isabelle also have / Agda ≡⟨⟩"
            },
            {
              realLife: "Relation synthesis",
              inLean: "Trans.trans",
              familiar: "Heterogeneous transitivity"
            },
            {
              realLife: "Refactor-resilient proof",
              inLean: "Explicit intermediate goals",
              familiar: "Self-documenting states"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Heterogeneous Chain",
            caption:
              "Step through a ≤ b < c under the lens: Lean synthesizes Trans LE LT LT automatically to conclude a < c!",
            durationMs: 2800,
            highlightCode:
              "example (a b c : Nat) (h1 : a ≤ b) (h2 : b < c) : a < c :=\n  calc a\n    _ ≤ b := h1\n    _ < c := h2",
            leanCheck:
              "example (a b c : Nat) (h1 : a ≤ b) (h2 : b < c) : a < c := calc a\n  _ ≤ b := h1\n  _ < c := h2",
            funTip:
              "Inside tactic mode, calc works directly as a tactic too — and leaving a middle step as sorry lets you skeleton-check the whole chain first!",
            visual: {
              template: "rewrite-lens",
              title: "HETEROGENEOUS TRANSITIVITY",
              goalBadge: "a < c",
              steps: [
                {
                  id: "pc1",
                  actionLabel: "a ≤ b (h1)",
                  ruleNote: "First link establishes a ≤ b via h1.",
                  beforeExpr: "",
                  focusExpr: "a ≤ b",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "pc2",
                  actionLabel: "b < c (h2)",
                  ruleNote: "Trans.trans combines ≤ and < cleanly into a < c!",
                  beforeExpr: "a ≤ b < c  ⟹  ",
                  focusExpr: "a < c",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Balance Algebraic Steps",
            caption:
              "Click through (x + 0) * 1 = x on the balance scale, combining a tactic step (by rw [Nat.add_zero]) and a direct term lemma (Nat.mul_one x).",
            durationMs: 2800,
            highlightCode:
              "example (x : Nat) : (x + 0) * 1 = x := calc (x + 0) * 1\n  _ = x * 1 := by rw [Nat.add_zero]\n  _ = x := Nat.mul_one x",
            leanCheck:
              "example (x : Nat) : (x + 0) * 1 = x := calc (x + 0) * 1\n  _ = x * 1 := by rw [Nat.add_zero]\n  _ = x := Nat.mul_one x",
            visual: {
              template: "balance-scale",
              title: "HYBRID TERM + TACTIC CALC",
              leftPan: { label: "LHS", expr: "(x + 0) * 1", badge: "Start" },
              rightPan: { label: "RHS", expr: "x", badge: "Goal" },
              initialTilt: "left",
              steps: [
                {
                  id: "pc-bs1",
                  buttonLabel: "1. rw [Nat.add_zero]",
                  leftExpr: "x * 1",
                  rightExpr: "x",
                  tilt: "left",
                  rule: "by rw [Nat.add_zero]",
                  note: "First line runs an inline tactic block to eliminate + 0."
                },
                {
                  id: "pc-bs2",
                  buttonLabel: "2. Nat.mul_one x",
                  leftExpr: "x",
                  rightExpr: "x",
                  tilt: "balanced",
                  rule: "Nat.mul_one x",
                  note: "Second line passes a direct kernel lemma — balanced & proved!"
                }
              ],
              stamp: "Trans QED ✓"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Tactic-Mode calc Quest",
            caption:
              "Walk through a calc block used directly inside by tactic mode to prove x + 1 ≤ y + 2 from h : x = y!",
            durationMs: 2800,
            highlightCode:
              "example (x y : Nat) (h : x = y) : x + 1 ≤ y + 2 := by\n  calc x + 1\n    _ = y + 1 := by rw [h]\n    _ ≤ y + 2 := Nat.le_succ (y + 1)",
            leanCheck:
              "example (x y : Nat) (h : x = y) : x + 1 ≤ y + 2 := by\n  calc x + 1\n    _ = y + 1 := by rw [h]\n    _ ≤ y + 2 := Nat.le_succ (y + 1)",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "CALC INSIDE TACTIC MODE",
              scenes: [
                {
                  id: "pc-q1",
                  triggerLabel: "1. Start Goal",
                  focusedExpr: "h : x = y ⊢ x + 1 ≤ y + 2",
                  contextItems: [
                    { name: "h", value: "x = y", visible: true, highlight: true }
                  ],
                  goalOrResult: "x + 1 ≤ y + 2",
                  note: "Goal combines an equality rewrite with an order step."
                },
                {
                  id: "pc-q2",
                  triggerLabel: "2. _ = y + 1",
                  focusedExpr: "by rw [h]",
                  contextItems: [
                    { name: "h", value: "x = y (used)", visible: true },
                    { name: "step 1", value: "x + 1 = y + 1 ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "Remaining: y + 1 ≤ y + 2",
                  note: "calc verifies the equality hop and advances the current LHS to y + 1."
                },
                {
                  id: "pc-q3",
                  triggerLabel: "3. _ ≤ y + 2",
                  focusedExpr: "Nat.le_succ (y + 1)",
                  contextItems: [
                    { name: "Trans", value: "Eq + LE → LE ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "0 goals — QED ✓",
                  note: "Trans composes both links to discharge x + 1 ≤ y + 2 cleanly!"
                }
              ],
              initialScene: 0,
              hint: "Click each step to watch tactic-mode calc compose = and ≤!"
            }
          }
        ]
      }
    }
  },

  /* 9. Tactics — Rewriting (rw) */
  {
    id: "tpil4-dense-rw-surgical",
    conceptTag: "Surgical Rewriting (rw)",
    summary:
      "rw [h] is Lean's surgical find-and-replace: given h : A = B, it swaps A for B in your goal (and rw [← h] swaps backwards B → A!).",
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
        title: "Surgical Find-and-Replace (rw [h] & Backwards rw [← h])",
        takeaway:
          "Given a verified fact h : A = B, rw [h] aims straight at A and swaps in B — or flip the arrow (rw [← h]) to swap B back to A! Once both sides match, Lean stamps it solved!",
        analogy: {
          world: "Surgical Find-and-Replace Microscope",
          setting:
            "Every equality fact A = B is a two-way swap tool! Aim rw [h] to swap A into B, flip it with rw [← h] to swap B into A, or aim at h2 to update one of your own clues!",
          icon: "microscope",
          bridge: [
            { realLife: "Swap left → right", inLean: "rw [h]" },
            { realLife: "Swap right → left", inLean: "rw [← h]" },
            { realLife: "Edit a given clue too", inLean: "rw [h] at h2" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Click Each Surgical Swap",
            caption:
              "Click each rw button below to watch f k = 0 morph step-by-step until both sides read 0 = 0!",
            durationMs: 3000,
            highlightCode:
              "example (f : Nat → Nat) (k : Nat) (h₁ : f 0 = 0) (h₂ : k = 0) : f k = 0 := by\n  rw [h₂, h₁]",
            leanCheck:
              "example (f : Nat → Nat) (k : Nat) (h₁ : f 0 = 0) (h₂ : k = 0) : f k = 0 := by\n  rw [h₂, h₁]",
            funTip:
              "Type the backwards arrow ← with \\l — rw [← h] runs the exact same equality fact in reverse!",
            visual: {
              template: "rewrite-lens",
              title: "SURGICAL RW MICROSCOPE",
              goalBadge: "Goal: f k = 0",
              promptHint: "Click each rw button to perform the swap!",
              steps: [
                {
                  id: "r0",
                  actionLabel: "Start",
                  ruleNote: "Goal is f k = 0. Notice our clue h₂ : k = 0 matches k!",
                  beforeExpr: "f ",
                  focusExpr: "k",
                  afterExpr: " = 0",
                  status: "start",
                  selected: true
                },
                {
                  id: "r1",
                  actionLabel: "rw [h₂]",
                  ruleNote: "Swaps k → 0! Now the goal reads f 0 = 0, matching clue h₁!",
                  beforeExpr: "",
                  focusExpr: "f 0",
                  afterExpr: " = 0",
                  status: "rewriting"
                },
                {
                  id: "r2",
                  actionLabel: "rw [h₁]",
                  ruleNote: "Swaps f 0 → 0 giving 0 = 0 — both sides match, solved automatically!",
                  beforeExpr: "",
                  focusExpr: "0 = 0",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Flip Direction With ←",
            caption:
              "Try both directions on the scale! Clue h says x = y and clue hx says x + 1 = 5, so forward rw [h] finds no x in y + 1 = 5 — flipping to rw [← h] swaps y into x so y + 1 = 5 matches our known clue x + 1 = 5!",
            durationMs: 2900,
            highlightCode:
              "example (x y : Nat) (h : x = y) (hx : x + 1 = 5) : y + 1 = 5 := by\n  rw [← h]; exact hx",
            leanCheck:
              "example (x y : Nat) (h : x = y) (hx : x + 1 = 5) : y + 1 = 5 := by rw [← h]; exact hx",
            visual: {
              template: "balance-scale",
              title: "FORWARD VS BACKWARDS REWRITE",
              leftPan: { label: "Left Side", expr: "y + 1", badge: "Has y" },
              rightPan: { label: "Target", expr: "5", badge: "hx: x+1=5" },
              initialTilt: "left",
              steps: [
                {
                  id: "rwb-1",
                  buttonLabel: "Try rw [h] (x → y)",
                  leftExpr: "y + 1",
                  rightExpr: "5",
                  tilt: "left",
                  rule: "rw [h] misses",
                  note: "No x appears in y + 1 = 5, so forward rw [h] has nothing to swap!"
                },
                {
                  id: "rwb-2",
                  buttonLabel: "Use rw [← h] (y → x)",
                  leftExpr: "x + 1",
                  rightExpr: "5",
                  tilt: "balanced",
                  rule: "rw [← h]; exact hx",
                  note: "Flipping the arrow swaps y into x, matching clue hx (x + 1 = 5)!"
                }
              ],
              stamp: "Matches hx ✓"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Edit a Given Clue (at h2)",
            caption:
              "Step through the quest! Adding at h2 aims the laser at your own given clue h2 instead of the goal — updating a + c = 10 right into b + c = 10!",
            durationMs: 2900,
            highlightCode:
              "example (a b c : Nat) (h1 : a = b) (h2 : a + c = 10) : b + c = 10 := by\n  rw [h1] at h2; exact h2",
            leanCheck:
              "example (a b c : Nat) (h1 : a = b) (h2 : a + c = 10) : b + c = 10 := by\n  rw [h1] at h2; exact h2",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "AIM RW AT A GIVEN CLUE (at h2)",
              scenes: [
                {
                  id: "rwb-q1",
                  triggerLabel: "1. Starting Clues",
                  focusedExpr: "Goal: b + c = 10",
                  contextItems: [
                    { name: "h1", value: "a = b", visible: true },
                    { name: "h2", value: "a + c = 10", visible: true, highlight: true }
                  ],
                  goalOrResult: "b + c = 10",
                  note: "Clue h2 is almost our goal — it just has a instead of b!"
                },
                {
                  id: "rwb-q2",
                  triggerLabel: "2. rw [h1] at h2",
                  focusedExpr: "h2 becomes b + c = 10",
                  contextItems: [
                    { name: "h1", value: "a = b", visible: true },
                    { name: "h2", value: "b + c = 10 ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "b + c = 10 (matches h2!)",
                  note: "Adding at h2 swaps a → b right inside clue h2!"
                },
                {
                  id: "rwb-q3",
                  triggerLabel: "3. exact h2",
                  focusedExpr: "exact h2",
                  contextItems: [
                    { name: "h2", value: "b + c = 10 ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "Solved ✓",
                  note: "Now clue h2 matches the goal word-for-word — exact h2 finishes!"
                }
              ],
              initialScene: 0,
              hint: "Click each step to watch rw [h1] at h2 update your clue!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Type-Safe IDE Refactoring: Forward (rw [h]) vs Reverse (rw [← h])",
        takeaway:
          "Think of rw [h] as an IDE Replace-Subexpression refactor that only accepts mathematically verified equalities — forward (h), reverse (← h), or scoped to a local variable (at h2).",
        analogy: {
          world: "Verified AST Find-and-Replace",
          setting:
            "Every rw [h] performs a provably sound AST substitution across matching subtrees and runs an automatic === check (rfl) afterward!",
          icon: "microscope",
          bridge: [
            {
              realLife: "Replace lhs → rhs",
              inLean: "rw [h]",
              familiar: "Forward AST refactor"
            },
            {
              realLife: "Replace rhs → lhs",
              inLean: "rw [← h]",
              familiar: "Inverse AST refactor"
            },
            {
              realLife: "Batch swap + assert",
              inLean: "rw [h₂, h₁]",
              familiar: "Chained refactor + ==="
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Reverse Refactor (← h)",
            caption:
              "Click through the microscope! Clue h is oriented x = y, so adding ← runs the exact inverse replacement (y → x) and closes x + 1 = x + 1 automatically.",
            durationMs: 2800,
            highlightCode:
              "example (x y : Nat) (h : x = y) : y + 1 = x + 1 := by\n  rw [← h]",
            leanCheck:
              "example (x y : Nat) (h : x = y) : y + 1 = x + 1 := by rw [← h]",
            funTip:
              "Notice rw [h2, h1] automatically finishes the proof as soon as both sides become syntactically identical — no trailing rfl needed!",
            visual: {
              template: "rewrite-lens",
              title: "REVERSE REFACTOR (← h)",
              goalBadge: "h : x = y",
              steps: [
                {
                  id: "or0",
                  actionLabel: "Goal",
                  ruleNote: "Goal has y on the left, while h is oriented x = y.",
                  beforeExpr: "",
                  focusExpr: "y",
                  afterExpr: " + 1 = x + 1",
                  status: "start",
                  selected: true
                },
                {
                  id: "or1",
                  actionLabel: "rw [← h]",
                  ruleNote: "← flips h to swap y → x, giving x + 1 = x + 1 (auto-closed)!",
                  beforeExpr: "",
                  focusExpr: "x + 1 = x + 1",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Zoom & Target With at",
            caption:
              "Zoom the AST reticle across targets! Default rw edits the goal, at h2 targets a specific hypothesis, and at h2 ⊢ updates both simultaneously.",
            durationMs: 2800,
            highlightCode:
              "example (a b c : Nat) (h1 : a = b) (h2 : a + c = 10) : b + c = 10 := by\n  rw [h1] at h2; exact h2",
            leanCheck:
              "example (a b c : Nat) (h1 : a = b) (h2 : a + c = 10) : b + c = 10 := by rw [h1] at h2; exact h2",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "AST TARGETING WITH AT",
              scenes: [
                {
                  id: "rwo-z1",
                  triggerLabel: "Default (Goal)",
                  focusedExpr: "⊢ b + c = 10",
                  contextItems: [
                    { name: "Target", value: "Goal (⊢) only", visible: true, highlight: true },
                    { name: "h2", value: "untouched", visible: false }
                  ],
                  goalOrResult: "Rewrites goal expression",
                  note: "Plain rw [h] scans the current goal expression left-to-right."
                },
                {
                  id: "rwo-z2",
                  triggerLabel: "at h2 (Local var)",
                  focusedExpr: "h2 : a + c = 10",
                  contextItems: [
                    { name: "h2", value: "b + c = 10 ✓", visible: true, highlight: true },
                    { name: "Goal", value: "untouched", visible: false }
                  ],
                  goalOrResult: "h2 updated to b + c = 10",
                  note: "Targeting at h2 mutates hypothesis h2 in place so exact h2 matches!"
                },
                {
                  id: "rwo-z3",
                  triggerLabel: "at h2 ⊢ (Both)",
                  focusedExpr: "h2 & Goal",
                  contextItems: [
                    { name: "h2", value: "updated", visible: true, highlight: true },
                    { name: "Goal ⊢", value: "updated", visible: true, highlight: true }
                  ],
                  goalOrResult: "Both updated in 1 pass",
                  note: "Use at h2 ⊢ (or at *) to refactor local hypotheses and goal together!"
                }
              ],
              initialScene: 0,
              hint: "Click a target scope to aim the AST microscope!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Chained Batch Swap",
            caption:
              "Run a two-step batch refactor rw [h2, h1] on the balance scale: k swaps to 0, then f 0 swaps to 0!",
            durationMs: 2800,
            highlightCode:
              "example (f : Nat → Nat) (k : Nat) (h1 : f 0 = 0) (h2 : k = 0) : f k = 0 := by\n  rw [h2, h1]",
            leanCheck:
              "example (f : Nat → Nat) (k : Nat) (h1 : f 0 = 0) (h2 : k = 0) : f k = 0 := by rw [h2, h1]",
            visual: {
              template: "balance-scale",
              title: "BATCH REWRITE PIPELINE",
              leftPan: { label: "LHS", expr: "f k", badge: "Goal" },
              rightPan: { label: "RHS", expr: "0", badge: "Target" },
              initialTilt: "left",
              steps: [
                {
                  id: "rwo-b1",
                  buttonLabel: "1. rw [h2] (k → 0)",
                  leftExpr: "f 0",
                  rightExpr: "0",
                  tilt: "left",
                  rule: "h2 : k = 0",
                  note: "First refactor swaps argument k into 0."
                },
                {
                  id: "rwo-b2",
                  buttonLabel: "2. rw [h1] (f 0 → 0)",
                  leftExpr: "0",
                  rightExpr: "0",
                  tilt: "balanced",
                  rule: "h1 : f 0 = 0 + auto rfl",
                  note: "Second refactor leaves 0 = 0 — auto-verified immediately!"
                }
              ],
              stamp: "0 = 0 ✓"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Deterministic One-Step Substitution Synthesizing Eq.rec",
        takeaway:
          "Each rw [h] abstracts every matching occurrence into a motive fun z => ... z ..., applies Eq.subst / Eq.rec, and tries rfl — giving 100% deterministic equational rewriting.",
        analogy: {
          world: "Deterministic Term-Rewriting Lens",
          setting:
            "Unlike black-box solvers, rw [h] applies ONLY the exact equation you name, replaces every matching occurrence simultaneously via Eq.subst, and leaves a clean kernel proof term!",
          icon: "microscope",
          bridge: [
            {
              realLife: "Simultaneous subterm swap",
              inLean: "rw [h]",
              familiar: "Motive abstraction + Eq.rec"
            },
            {
              realLife: "Term-mode transport",
              inLean: "h ▸ rfl",
              familiar: "Eq.subst macro"
            },
            {
              realLife: "Library lemma match",
              inLean: "rw [Nat.add_comm]",
              familiar: "Pattern-matched rule"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Simultaneous Substitution",
            caption:
              "Step through the lens! A single rw [h] replaces BOTH occurrences of a in a + a simultaneously via Eq.subst, then closes b + b = b + b by rfl.",
            durationMs: 2800,
            highlightCode:
              "example (a b : Nat) (h : a = b) : a + a = b + b := by rw [h]",
            leanCheck:
              "example (a b : Nat) (h : a = b) : a + a = b + b := by rw [h]",
            funTip:
              "rw [h] replaces ALL matching occurrences of the first matched subterm simultaneously — want only one? Use conv mode in Ch. 11!",
            visual: {
              template: "rewrite-lens",
              title: "DETERMINISTIC SUBSTITUTION",
              steps: [
                {
                  id: "fr0",
                  actionLabel: "Before",
                  ruleNote: "Both occurrences of a match h : a = b.",
                  beforeExpr: "",
                  focusExpr: "a + a",
                  afterExpr: " = b + b",
                  status: "start",
                  selected: true
                },
                {
                  id: "fr1",
                  actionLabel: "rw [h]",
                  ruleNote: "Replaces both a ↦ b via Eq.subst and closes b + b = b + b by rfl!",
                  beforeExpr: "",
                  focusExpr: "b + b = b + b",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Zoom Into the Motive",
            caption:
              "Zoom into the exact kernel proof term synthesized by rw [h] (or the term-mode macro h ▸ rfl): abstracting the motive fun z => z + 1 = b + 1 and transporting via Eq.subst!",
            durationMs: 2800,
            highlightCode:
              "example (a b : Nat) (h : a = b) : a + 1 = b + 1 := h ▸ rfl",
            leanCheck:
              "example (a b : Nat) (h : a = b) : a + 1 = b + 1 := h ▸ rfl",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "UNDER THE HOOD: EQ.SUBST MOTIVE",
              scenes: [
                {
                  id: "rwf-z1",
                  triggerLabel: "1. Match Subterm",
                  focusedExpr: "a + 1 = b + 1",
                  contextItems: [
                    { name: "h", value: "a = b", visible: true },
                    { name: "matched", value: "a (LHS)", visible: true, highlight: true }
                  ],
                  goalOrResult: "Locate subterm a in goal",
                  note: "First, rw matches the LHS of h (a) inside the goal."
                },
                {
                  id: "rwf-z2",
                  triggerLabel: "2. Build Motive",
                  focusedExpr: "fun z => z+1 = b+1",
                  contextItems: [
                    { name: "motive", value: "fun z => z+1=b+1", visible: true, highlight: true }
                  ],
                  goalOrResult: "Abstract a as binder z",
                  note: "Replacing a by bound variable z builds the predicate motive for Eq.subst!"
                },
                {
                  id: "rwf-z3",
                  triggerLabel: "3. Transport (▸)",
                  focusedExpr: "h ▸ rfl : a+1=b+1",
                  contextItems: [
                    { name: "term", value: "Eq.subst h rfl ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "Kernel-verified Eq.rec!",
                  note: "Applying Eq.subst (written h ▸ rfl) transports b + 1 = b + 1 to a + 1 = b + 1!"
                }
              ],
              initialScene: 0,
              hint: "Zoom through subterm matching, motive abstraction, and Eq.subst!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Rewriting With Library Lemmas",
            caption:
              "Apply Nat.add_comm on the balance scale! rw instantiates universally quantified library equations automatically against the first matching addition.",
            durationMs: 2800,
            highlightCode:
              "example (a b c : Nat) : (a + b) + c = c + (a + b) := by\n  rw [Nat.add_comm]",
            leanCheck:
              "example (a b c : Nat) : (a + b) + c = c + (a + b) := by rw [Nat.add_comm]",
            visual: {
              template: "balance-scale",
              title: "LIBRARY LEMMA INSTANTIATION",
              leftPan: { label: "LHS", expr: "(a + b) + c", badge: "Outer +" },
              rightPan: { label: "RHS", expr: "c + (a + b)", badge: "Goal" },
              initialTilt: "left",
              steps: [
                {
                  id: "rwf-b1",
                  buttonLabel: "1. Match Nat.add_comm",
                  leftExpr: "(a + b) + c",
                  rightExpr: "c + (a + b)",
                  tilt: "left",
                  rule: "n := a + b, m := c",
                  note: "Pattern matching binds n := (a + b) and m := c on the outer +."
                },
                {
                  id: "rwf-b2",
                  buttonLabel: "2. Apply rw [Nat.add_comm]",
                  leftExpr: "c + (a + b)",
                  rightExpr: "c + (a + b)",
                  tilt: "balanced",
                  rule: "Auto-closed by rfl ✓",
                  note: "Outer summands swap cleanly and both pans match!"
                }
              ],
              stamp: "= QED ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "rw (Auto-rfl) vs rewrite, Plus Propositional ↔ Rewriting",
        takeaway:
          "Lean's rw executes rewrite followed by try rfl after every step, accepts ← h and at h ⊢ / at *, and rewrites seamlessly across Iff (↔) via propext with zero Coq Proper boilerplate.",
        analogy: {
          world: "Coq-Style rewrite + Auto-rfl + propext ↔",
          setting:
            "Every rw [h₁, h₂] runs sequential rewriting with automatic try rfl closure — and because Lean includes propext, rewriting by p ↔ q works out-of-the-box without setoid Proper instances!",
          icon: "microscope",
          bridge: [
            {
              realLife: "Rewrite + auto rfl",
              inLean: "rw [h₁, h₂]",
              familiar: "Coq rewrite H1, H2; try reflexivity"
            },
            {
              realLife: "No auto-rfl inspect",
              inLean: "rewrite [h]",
              familiar: "Coq raw rewrite H"
            },
            {
              realLife: "Rewrite by ↔ directly",
              inLean: "rw [← h_iff]",
              familiar: "Coq setoid_rewrite (no Proper!)"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Sequential rw List",
            caption:
              "Click through the sequential rewrite list rw [h, Nat.add_zero]: each rule fires in order and the final reflexive goal closes automatically!",
            durationMs: 2800,
            highlightCode:
              "example (x y : Nat) (h : x = y) : x + 0 = y := by\n  rw [h, Nat.add_zero]",
            leanCheck:
              "example (x y : Nat) (h : x = y) : x + 0 = y := by rw [h, Nat.add_zero]",
            funTip:
              "Need to pause on a reflexive goal a = a without closing it yet? Use rewrite [h] instead of rw [h]!",
            visual: {
              template: "rewrite-lens",
              title: "SEQUENTIAL RW LIST",
              steps: [
                {
                  id: "pr0",
                  actionLabel: "Goal",
                  ruleNote: "Original goal x + 0 = y with h : x = y.",
                  beforeExpr: "",
                  focusExpr: "x",
                  afterExpr: " + 0 = y",
                  status: "start",
                  selected: true
                },
                {
                  id: "pr1",
                  actionLabel: "rw [h]",
                  ruleNote: "Rewrites x → y, leaving y + 0 = y.",
                  beforeExpr: "",
                  focusExpr: "y + 0",
                  afterExpr: " = y",
                  status: "rewriting"
                },
                {
                  id: "pr2",
                  actionLabel: "rw [Nat.add_zero]",
                  ruleNote: "Rewrites y + 0 → y and auto-closes y = y by rfl!",
                  beforeExpr: "",
                  focusExpr: "y = y",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Propositional ↔ Quest",
            caption:
              "Step through Iff rewriting! Thanks to propext, rw [← h] turns goal q directly into p using h : p ↔ q — zero setoid Proper declarations required.",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (h : p ↔ q) (hp : p) : q := by\n  rw [← h]; exact hp",
            leanCheck:
              "example (p q : Prop) (h : p ↔ q) (hp : p) : q := by rw [← h]; exact hp",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "PROPOSITIONAL RW VIA PROPEXT",
              scenes: [
                {
                  id: "rwp-q1",
                  triggerLabel: "1. Start Goal",
                  focusedExpr: "h : p ↔ q, hp : p ⊢ q",
                  contextItems: [
                    { name: "h", value: "p ↔ q", visible: true, highlight: true },
                    { name: "hp", value: "p", visible: true }
                  ],
                  goalOrResult: "q",
                  note: "We hold an equivalence p ↔ q and need to prove q."
                },
                {
                  id: "rwp-q2",
                  triggerLabel: "2. rw [← h]",
                  focusedExpr: "propext turns ↔ into =",
                  contextItems: [
                    { name: "h", value: "p ↔ q (used ←)", visible: true },
                    { name: "hp", value: "p", visible: true, highlight: true }
                  ],
                  goalOrResult: "p",
                  note: "propext lifts p ↔ q to p = q so rw [← h] rewrites q into p directly!"
                },
                {
                  id: "rwp-q3",
                  triggerLabel: "3. exact hp",
                  focusedExpr: "exact hp",
                  contextItems: [
                    { name: "hp", value: "p ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "0 goals — QED ✓",
                  note: "Goal p closes immediately via exact hp!"
                }
              ],
              initialScene: 0,
              hint: "Step through rw [← h] and exact hp!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Compare rw vs rewrite",
            caption:
              "Dial between rw [h], rewrite [h], and rw [h] at * to compare auto-rfl closure and target scope.",
            durationMs: 2800,
            highlightCode:
              "example (x y : Nat) (h : x = y) : x = y := by\n  rewrite [h]; rfl",
            leanCheck:
              "example (x y : Nat) (h : x = y) : x = y := by rewrite [h]; rfl",
            visual: {
              template: "dependent-dial",
              title: "RW VS REWRITE VARIANTS",
              signature: "rw / rewrite / at *",
              inputParam: "Tactic form",
              cases: [
                {
                  id: "rwp-d1",
                  inputValue: "rw [h]",
                  inputBadge: "Auto rfl",
                  resultingType: "rewrite + try rfl",
                  sampleOutput: "Closes y = y",
                  note: "Automatically discharges the goal if both sides become definitionally equal!",
                  role: "value",
                  selected: true
                },
                {
                  id: "rwp-d2",
                  inputValue: "rewrite [h]",
                  inputBadge: "Raw step",
                  resultingType: "Leaves y = y open",
                  sampleOutput: "Needs explicit rfl",
                  note: "Matches Coq's raw rewrite — stops right after substituting without calling rfl.",
                  role: "type"
                },
                {
                  id: "rwp-d3",
                  inputValue: "rw [h] at *",
                  inputBadge: "Wildcard",
                  resultingType: "All hyps + goal",
                  sampleOutput: "Full sweep",
                  note: "Rewrites every local hypothesis (except h itself) AND the goal in one shot!",
                  role: "proof"
                }
              ]
            }
          }
        ]
      }
    }
  },

  /* 10. Tactics — Using the Simplifier (simp) */
  {
    id: "tpil4-dense-simp-vacuum",
    conceptTag: "The Simplifier (simp)",
    summary:
      "rw is precision tweezers (one exact rule you name); simp is a robot vacuum that sweeps through your goal applying hundreds of @[simp] cleanup rules automatically!",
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
        title: "Precision Tweezers (rw) vs Robot Cleanup Vacuum (simp)",
        takeaway:
          "Instead of picking up + 0 and * 1 crumbs one by one with tweezers, running by simp turns on a robot vacuum that sweeps away every cleanup rule in one click!",
        analogy: {
          world: "Robot Kitchen Cleanup Vacuum",
          setting:
            "Using rw is like picking up crumbs one by one with tweezers. Running simp switches on a robot vacuum that sweeps away EVERY clutter rule (+ 0, * 1, ++ []) in Lean's cleanup list automatically!",
          icon: "kitchen",
          bridge: [
            { realLife: "One-click room sweep", inLean: "by simp" },
            { realLife: "Toss extra clue in bag", inLean: "by simp [h]" },
            { realLife: "Clean clues AND goal", inLean: "by simp at *" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Watch the Vacuum Sweep",
            caption:
              "Click each pass under the lens! Watch by simp sweep away every + 0 and * 1 until (x + 0) * 1 + 0 = x shrinks straight down to x = x!",
            durationMs: 3000,
            highlightCode:
              "example (x : Nat) : (x + 0) * 1 + 0 = x := by simp",
            leanCheck:
              "example (x : Nat) : (x + 0) * 1 + 0 = x := by simp",
            funTip:
              "Got your own local clue h : x = 0? Toss it into the vacuum bag with simp [h] and watch x + y + 0 shrink straight to y!",
            visual: {
              template: "rewrite-lens",
              title: "SIMP ROBOT VACUUM SWEEP",
              goalBadge: "by simp",
              promptHint: "Click each sweep pass to watch clutter vanish!",
              steps: [
                {
                  id: "sp0",
                  actionLabel: "Cluttered Goal",
                  ruleNote: "Lots of extra + 0 and * 1 clutter everywhere!",
                  beforeExpr: "",
                  focusExpr: "(x + 0) * 1 + 0",
                  afterExpr: " = x",
                  status: "start",
                  selected: true
                },
                {
                  id: "sp1",
                  actionLabel: "Sweep + 0",
                  ruleNote: "Vacuum drops both + 0 terms cleanly!",
                  beforeExpr: "",
                  focusExpr: "x * 1",
                  afterExpr: " = x",
                  status: "rewriting"
                },
                {
                  id: "sp2",
                  actionLabel: "Sweep * 1",
                  ruleNote: "Vacuum drops * 1 leaving x = x — both sides match, solved!",
                  beforeExpr: "",
                  focusExpr: "x = x",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Assembly-Line Cleanup Belt",
            caption:
              "Click each station on the kitchen cleanup belt! One call to by simp chains every cleanup station automatically until nothing messy is left.",
            durationMs: 2800,
            highlightCode:
              "example (x : Nat) : 0 + (x * 1) + 0 = x := by simp",
            leanCheck:
              "example (x : Nat) : 0 + (x * 1) + 0 = x := by simp",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "SIMP CLEANUP BELT",
              stations: [
                {
                  id: "sb-k1",
                  label: "Drop 0 +",
                  item: "(x * 1) + 0",
                  status: "ok",
                  note: "Sweeps away leading 0 + automatically!"
                },
                {
                  id: "sb-k2",
                  label: "Drop + 0",
                  item: "x * 1",
                  status: "ok",
                  note: "Sweeps away trailing + 0 right after!"
                },
                {
                  id: "sb-k3",
                  label: "Drop * 1",
                  item: "x = x ✓",
                  status: "ok",
                  note: "Sweeps away * 1 and finishes x = x in a single by simp!"
                }
              ],
              interactiveStep: 0,
              hint: "Click any cleanup station or Step → to trace by simp!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Toss Extra Clues In (simp [h])",
            caption:
              "Step through the quest! Putting [h] after simp tosses your own clue h : x = 0 right into the vacuum bag so x + y + 0 simplifies all the way to y!",
            durationMs: 2900,
            highlightCode:
              "example (x y : Nat) (h : x = 0) : x + y + 0 = y := by simp [h]",
            leanCheck:
              "example (x y : Nat) (h : x = 0) : x + y + 0 = y := by simp [h]",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "EXTRA CLUES IN THE BAG (simp [h])",
              scenes: [
                {
                  id: "spb-q1",
                  triggerLabel: "1. Cluttered Goal",
                  focusedExpr: "x + y + 0 = y",
                  contextItems: [
                    { name: "h", value: "x = 0 (clue)", visible: true, highlight: true }
                  ],
                  goalOrResult: "x + y + 0 = y",
                  note: "Plain simp doesn't know x = 0 unless we hand it clue h!"
                },
                {
                  id: "spb-q2",
                  triggerLabel: "2. simp [h]",
                  focusedExpr: "0 + y + 0 = y",
                  contextItems: [
                    { name: "h", value: "x → 0 applied", visible: true, highlight: true },
                    { name: "Cleanup list", value: "0 + y & + 0", visible: true }
                  ],
                  goalOrResult: "y = y",
                  note: "simp [h] swaps x → 0 AND sweeps both zeros away in one pass!"
                },
                {
                  id: "spb-q3",
                  triggerLabel: "3. Done!",
                  focusedExpr: "y = y ✓",
                  contextItems: [
                    { name: "result", value: "Clean match ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "Solved automatically ✓",
                  note: "Both sides match — zero manual steps needed!"
                }
              ],
              initialScene: 0,
              hint: "Step through simp [h] to watch local clues join the cleanup sweep!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compiler Peephole Optimizer Pass for Proofs (@[simp])",
        takeaway:
          "Every @[simp] theorem registers a simplifying rewrite rule (x + 0 → x, xs ++ [] → xs, b && true → b); calling simp runs a bottom-up constant-folding pass until fixed point.",
        analogy: {
          world: "AST Peephole Optimizer Pipeline",
          setting:
            "Think of @[simp] as an extensible compiler peephole table oriented complex → simple: calling by simp folds nested list, math, and boolean expressions bottom-up automatically!",
          icon: "kitchen",
          bridge: [
            {
              realLife: "Peephole rule table",
              inLean: "@[simp] lemma set",
              familiar: "Compiler IR rewrite pass"
            },
            {
              realLife: "Add local rule",
              inLean: "simp [h, myDef]",
              familiar: "Pass extra inline rules"
            },
            {
              realLife: "Whitelist rules",
              inLean: "simp only [...]",
              familiar: "Pinned deterministic pass"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. AST Peephole Pass",
            caption:
              "Step through the optimizer lens! Watch simp fold xs ++ [] to xs and drop + 0 bottom-up in one pass.",
            durationMs: 2800,
            highlightCode:
              "example (xs : List Nat) : (xs ++ []).length + 0 = xs.length := by simp",
            leanCheck:
              "example (xs : List Nat) : (xs ++ []).length + 0 = xs.length := by simp",
            funTip:
              "Never tag a rule that grows expressions (like x = x + 0) with @[simp] — orient rules complex → simple so the optimizer always terminates!",
            visual: {
              template: "rewrite-lens",
              title: "AST PEEPHOLE PASS",
              steps: [
                {
                  id: "os0",
                  actionLabel: "Input AST",
                  ruleNote: "AST contains redundant ++ [] and + 0 nodes.",
                  beforeExpr: "",
                  focusExpr: "(xs ++ []).length + 0",
                  afterExpr: " = xs.length",
                  status: "start",
                  selected: true
                },
                {
                  id: "os1",
                  actionLabel: "List.append_nil",
                  ruleNote: "Inner node folds xs ++ [] ↦ xs.",
                  beforeExpr: "",
                  focusExpr: "xs.length + 0",
                  afterExpr: " = xs.length",
                  status: "rewriting"
                },
                {
                  id: "os2",
                  actionLabel: "Nat.add_zero",
                  ruleNote: "Outer node folds + 0 and closes xs.length = xs.length!",
                  beforeExpr: "",
                  focusExpr: "xs.length = xs.length",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Inspect Rule Layers",
            caption:
              "Peel the layers of Lean's simplifier! Built-in @[simp] lemmas, extra [h] arguments, unfolded definitions, and a final rfl check all fire together.",
            durationMs: 2800,
            highlightCode:
              "example (xs : List Nat) (h : xs = []) : (xs ++ [1]).length = 1 := by\n  simp [h]",
            leanCheck:
              "example (xs : List Nat) (h : xs = []) : (xs ++ [1]).length = 1 := by simp [h]",
            visual: {
              template: "real-world-ledger",
              mode: "effect-layers",
              title: "SIMPLIFIER RULE STACK",
              subtitle: "Click any tier to see what fires during by simp [h]!",
              items: [
                {
                  id: "so-l1",
                  label: "@[simp] Core DB",
                  detail:
                    "Library identities like List.nil_append, List.length_singleton, and Nat.add_zero.",
                  badge: "Built-in",
                  active: true
                },
                {
                  id: "so-l2",
                  label: "Local Extras [h]",
                  detail:
                    "Adds your local hypothesis h : xs = [] right into the active rewrite table!",
                  badge: "In-scope"
                },
                {
                  id: "so-l3",
                  label: "Def Unfolding",
                  detail:
                    "Include [myDef] to inline your own helper definitions during the pass.",
                  badge: "Inline"
                },
                {
                  id: "so-l4",
                  label: "Reflexive Closer",
                  detail:
                    "Once both sides fold to 1 = 1, simp discharges the goal automatically!",
                  badge: "Auto rfl"
                }
              ],
              hint: "Click each tier of the simplifier stack!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Balance Folded Booleans",
            caption:
              "Click through the boolean constant-folding pass on the balance scale: (b && true) || false folds straight down to b!",
            durationMs: 2800,
            highlightCode:
              "example (b : Bool) : ((b && true) || false) = b := by simp",
            leanCheck:
              "example (b : Bool) : ((b && true) || false) = b := by simp",
            visual: {
              template: "balance-scale",
              title: "BOOLEAN CONSTANT FOLDING",
              leftPan: { label: "Unfolded", expr: "b&&true||false", badge: "Input" },
              rightPan: { label: "Normal Form", expr: "b", badge: "Target" },
              initialTilt: "left",
              steps: [
                {
                  id: "so-b1",
                  buttonLabel: "1. Fold && true",
                  leftExpr: "b || false",
                  rightExpr: "b",
                  tilt: "left",
                  rule: "Bool.and_true",
                  note: "Inner subexpression folds b && true into b."
                },
                {
                  id: "so-b2",
                  buttonLabel: "2. Fold || false",
                  leftExpr: "b",
                  rightExpr: "b",
                  tilt: "balanced",
                  rule: "Bool.or_false → rfl",
                  note: "Outer subexpression folds b || false into b — balanced!"
                }
              ],
              stamp: "Normal Form ✓"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Confluent Bottom-Up Term Rewriting & simp only [...]",
        takeaway:
          "simp traverses syntax trees inside-out, normalizing inner redexes before outer ones using @[simp] rules; in production libraries, simp? squeezes exploration into fast, refactor-proof simp only [...].",
        analogy: {
          world: "Bottom-Up Normal-Form Engine",
          setting:
            "Every @[simp] lemma orients an equation toward a canonical normal form; explore freely with simp, then lock in an exact whitelist with simp only [...] for instant, rock-solid builds!",
          icon: "microscope",
          bridge: [
            {
              realLife: "Inside-out normalization",
              inLean: "by simp",
              familiar: "Confluent TRS normal form"
            },
            {
              realLife: "Exact rule whitelist",
              inLean: "by simp only [Nat.add_zero]",
              familiar: "Deterministic minimal set"
            },
            {
              realLife: "Auto-squeeze hint",
              inLean: "simp?",
              familiar: "Prints minimal simp only"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Bottom-Up Normalization",
            caption:
              "Step through bottom-up normalization! Notice the inner subterm true && a reduces first, exposing the outer redex a || false.",
            durationMs: 2800,
            highlightCode:
              "example (a : Bool) : ((true && a) || false) = a := by simp",
            leanCheck:
              "example (a : Bool) : ((true && a) || false) = a := by simp",
            funTip:
              "Rule of thumb for fast Lean builds: explore with simp, then run simp? to lock in an explicit simp only [...] whitelist!",
            visual: {
              template: "rewrite-lens",
              title: "BOTTOM-UP NORMALIZATION",
              steps: [
                {
                  id: "fs0",
                  actionLabel: "Start",
                  ruleNote: "Boolean expression with nested identity constants.",
                  beforeExpr: "",
                  focusExpr: "(true && a) || false",
                  afterExpr: " = a",
                  status: "start",
                  selected: true
                },
                {
                  id: "fs1",
                  actionLabel: "Bool.true_and",
                  ruleNote: "Inner redex reduces first: true && a ↦ a.",
                  beforeExpr: "",
                  focusExpr: "a || false",
                  afterExpr: " = a",
                  status: "rewriting"
                },
                {
                  id: "fs2",
                  actionLabel: "Bool.or_false",
                  ruleNote: "Outer redex reduces: a || false ↦ a — normal form reached!",
                  beforeExpr: "",
                  focusExpr: "a = a",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Zoom Inside Subterms",
            caption:
              "Zoom the AST reticle inside (false || a) && true! Watch simp only [Bool.false_or, Bool.and_true] normalize strictly with those two whitelisted rules.",
            durationMs: 2800,
            highlightCode:
              "example (a : Bool) : ((false || a) && true) = a := by\n  simp only [Bool.false_or, Bool.and_true]",
            leanCheck:
              "example (a : Bool) : ((false || a) && true) = a := by simp only [Bool.false_or, Bool.and_true]",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "INSIDE-OUT SUBTERM ZOOM",
              scenes: [
                {
                  id: "spf-z1",
                  triggerLabel: "1. Whole Tree",
                  focusedExpr: "(false||a) && true",
                  contextItems: [
                    { name: "whitelist", value: "false_or, and_true", visible: true }
                  ],
                  goalOrResult: "Descend to inner child",
                  note: "Bottom-up traversal enters the inner node (false || a) first."
                },
                {
                  id: "spf-z2",
                  triggerLabel: "2. Inner Focus",
                  focusedExpr: "false || a ↦ a",
                  contextItems: [
                    { name: "rule", value: "Bool.false_or ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "Parent becomes a && true",
                  note: "Inner node collapses to a, simplifying the parent expression!"
                },
                {
                  id: "spf-z3",
                  triggerLabel: "3. Outer Focus",
                  focusedExpr: "a && true ↦ a",
                  contextItems: [
                    { name: "rule", value: "Bool.and_true ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "a = a (QED ✓)",
                  note: "Exact two-rule whitelist completes instantly and resists future library churn!"
                }
              ],
              initialScene: 0,
              hint: "Click each zoom level to watch inside-out normalization!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. simp vs simp only vs dsimp",
            caption:
              "Dial between simp, simp only [...], and dsimp to pick the exact strength you want for exploration vs production proofs.",
            durationMs: 2800,
            highlightCode:
              "example (x : Nat) : x + 0 = x := by simp only [Nat.add_zero]",
            leanCheck:
              "example (x : Nat) : x + 0 = x := by simp only [Nat.add_zero]",
            visual: {
              template: "dependent-dial",
              title: "SIMPLIFIER MODES",
              signature: "simp / simp only / dsimp",
              inputParam: "Tactic",
              cases: [
                {
                  id: "spf-d1",
                  inputValue: "simp",
                  inputBadge: "Explore",
                  resultingType: "Full @[simp] DB",
                  sampleOutput: "Max automation",
                  note: "Great while exploring a proof; searches the full @[simp] lemma set.",
                  role: "type",
                  selected: true
                },
                {
                  id: "spf-d2",
                  inputValue: "simp only [...]",
                  inputBadge: "Production",
                  resultingType: "Exact whitelist",
                  sampleOutput: "Fast & stable",
                  note: "Runs ONLY the listed lemmas — fast and immune to future @[simp] edits!",
                  role: "value"
                },
                {
                  id: "spf-d3",
                  inputValue: "dsimp",
                  inputBadge: "Def-eq only",
                  resultingType: "β / ζ / ι only",
                  sampleOutput: "Zero Eq.rec!",
                  note: "Simplifies strictly by definitional reduction — no propositional proof terms added!",
                  role: "proof"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Contextual & Congruence Rewriting (simp at h ⊢, simp only)",
        takeaway:
          "Lean's simp mirrors Isabelle's simplifier (far beyond Coq's autorewrite): it descends through congruence lemmas (like List.reverse), accepts ← h and [-lemma], and cleans hypotheses + goal via at h ⊢ / at *.",
        analogy: {
          world: "Isabelle-Style Contextual Simplifier",
          setting:
            "Auto-generated congruence lemmas let simp reach straight inside function arguments like (xs ++ []).reverse, while at h ⊢ simplifies hypotheses and goal in one synchronized sweep!",
          icon: "microscope",
          bridge: [
            {
              realLife: "Clean hyp + goal",
              inLean: "simp at h ⊢",
              familiar: "Isabelle simp / Coq autorewrite in *"
            },
            {
              realLife: "Congruence descent",
              inLean: "simp inside List.reverse",
              familiar: "Auto-generated congr lemmas"
            },
            {
              realLife: "Minimal script",
              inLean: "simp only [List.append_nil]",
              familiar: "Fast CI-stable proof"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Congruence Inside reverse",
            caption:
              "Click through the lens! simp descends automatically inside List.reverse via congruence, rewrites xs ++ [] to xs, and closes xs.reverse = xs.reverse!",
            durationMs: 2800,
            highlightCode:
              "example (xs : List Nat) : (xs ++ []).reverse = xs.reverse := by\n  simp only [List.append_nil]",
            leanCheck:
              "example (xs : List Nat) : (xs ++ []).reverse = xs.reverse := by simp only [List.append_nil]",
            funTip:
              "Add simp [-badLemma] to temporarily exclude one pesky @[simp] rule without giving up the rest of the simplifier!",
            visual: {
              template: "rewrite-lens",
              title: "CONGRUENCE INSIDE LIST.REVERSE",
              steps: [
                {
                  id: "ps0",
                  actionLabel: "Before",
                  ruleNote: "simp descends inside List.reverse via auto-generated congruence!",
                  beforeExpr: "(",
                  focusExpr: "xs ++ []",
                  afterExpr: ").reverse = xs.reverse",
                  status: "start",
                  selected: true
                },
                {
                  id: "ps1",
                  actionLabel: "List.append_nil",
                  ruleNote: "Rewrites under List.reverse cleanly and closes by rfl!",
                  beforeExpr: "",
                  focusExpr: "xs.reverse = xs.reverse",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Contextual simp at h ⊢",
            caption:
              "Step through the quest! simp at h ⊢ cleans + 0 out of BOTH hypothesis h AND the goal simultaneously, leaving exact h.symm as a one-liner.",
            durationMs: 2800,
            highlightCode:
              "example (x y : Nat) (h : x + 0 = y) : y + 0 = x := by\n  simp at h ⊢; exact h.symm",
            leanCheck:
              "example (x y : Nat) (h : x + 0 = y) : y + 0 = x := by simp at h ⊢; exact h.symm",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "SYNCHRONIZED SIMP AT H ⊢",
              scenes: [
                {
                  id: "spp-q1",
                  triggerLabel: "1. Start State",
                  focusedExpr: "h : x + 0 = y ⊢ y + 0 = x",
                  contextItems: [
                    { name: "h", value: "x + 0 = y", visible: true, highlight: true }
                  ],
                  goalOrResult: "y + 0 = x",
                  note: "Both hypothesis h and the goal carry redundant + 0 terms."
                },
                {
                  id: "spp-q2",
                  triggerLabel: "2. simp at h ⊢",
                  focusedExpr: "h : x = y ⊢ y = x",
                  contextItems: [
                    { name: "h", value: "x = y (cleaned!)", visible: true, highlight: true }
                  ],
                  goalOrResult: "y = x",
                  note: "simp at h ⊢ cleans h and the goal in one stroke!"
                },
                {
                  id: "spp-q3",
                  triggerLabel: "3. exact h.symm",
                  focusedExpr: "h.symm : y = x",
                  contextItems: [
                    { name: "h.symm", value: "y = x ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "0 goals — QED ✓",
                  note: "exact h.symm closes the cleaned goal immediately!"
                }
              ],
              initialScene: 0,
              hint: "Click each step to watch simp at h ⊢ clean both hypothesis and goal!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. AST Congruence Zoom",
            caption:
              "Zoom into (xs ++ []).length! Congruence lets simp descend into List.length's argument, simplify xs ++ [] → xs, and lift the proof back out.",
            durationMs: 2800,
            highlightCode:
              "example (xs : List Nat) : (xs ++ []).length = xs.length := by\n  simp only [List.append_nil]",
            leanCheck:
              "example (xs : List Nat) : (xs ++ []).length = xs.length := by simp only [List.append_nil]",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "CONGRUENCE DESCENT & LIFT",
              scenes: [
                {
                  id: "spp-z1",
                  triggerLabel: "1. Outer Call",
                  focusedExpr: "(xs ++ []).length",
                  contextItems: [
                    { name: "head", value: "List.length", visible: true }
                  ],
                  goalOrResult: "Apply congrArg List.length",
                  note: "simp inspects the argument of List.length using a congruence lemma."
                },
                {
                  id: "spp-z2",
                  triggerLabel: "2. Inner Redex",
                  focusedExpr: "xs ++ [] ↦ xs",
                  contextItems: [
                    { name: "lemma", value: "List.append_nil ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "xs ++ [] = xs proved",
                  note: "Whitelisted List.append_nil simplifies the argument directly."
                },
                {
                  id: "spp-z3",
                  triggerLabel: "3. Lift Out",
                  focusedExpr: "xs.length ✓",
                  contextItems: [
                    { name: "congr", value: "Lifted proof ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "xs.length = xs.length",
                  note: "Congruence lifts xs ++ [] = xs back out to (xs ++ []).length = xs.length!"
                }
              ],
              initialScene: 0,
              hint: "Zoom in and out to trace congruence rewriting!"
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
      "Even True, False, And, Or, and Exists are not hardcoded magic — they are ordinary inductive blueprints living in Prop!",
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
        title: "Logic Built From LEGO Rule-Cards (inductive ... : Prop)",
        takeaway:
          "Even True, False, And, and Or are NOT secret magic! Each one is just a LEGO rule-card listing the ONLY legal moves to build a proof: 0 moves = False, 1 free move = True, 2 choice moves = Or!",
        analogy: {
          world: "LEGO Rule-Card Blueprint Kit",
          setting:
            "Every logical building block in Lean comes with a tiny LEGO rule-card listing its ONLY allowed building moves — zero moves means impossible (False), one free card means always easy (True), and you can design your own rule-cards too!",
          icon: "toybox",
          bridge: [
            { realLife: "Rule-card blueprint", inLean: "inductive ... : Prop" },
            { realLife: "0 legal moves to build", inLean: "False" },
            { realLife: "Custom even-number kit", inLean: "IsEven 0 & IsEven (n + 2)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Inspect Each Logic Blueprint",
            caption:
              "Click each LEGO blueprint on the dial! Putting : Prop at the end lets the exact same rule-card system build False, True, And, and Or from scratch!",
            durationMs: 3000,
            highlightCode:
              "inductive MyFalse : Prop        -- 0 legal moves!\ninductive MyTrue  : Prop | intro -- 1 free move!\nexample : MyTrue := MyTrue.intro",
            leanCheck:
              "inductive MyFalseB1 : Prop\ninductive MyTrueB1 : Prop | intro\nexample : MyTrueB1 := MyTrueB1.intro",
            funTip:
              "Each bullet | inside an inductive ... : Prop is one legal move you are allowed to use to prove it — nothing else is allowed!",
            visual: {
              template: "dependent-dial",
              title: "LOGIC = LEGO RULE-CARDS",
              signature: "inductive LogicCard : Prop",
              inputParam: "Logic Card",
              promptHint: "Click each card to inspect its allowed building moves!",
              cases: [
                {
                  id: "ip-f",
                  inputValue: "False",
                  inputBadge: "0 rules",
                  resultingType: "0 legal moves",
                  sampleOutput: "Impossible!",
                  note: "Zero rule-cards listed means nobody can ever build a proof of False!",
                  role: "effect",
                  selected: true
                },
                {
                  id: "ip-t",
                  inputValue: "True",
                  inputBadge: "1 free rule",
                  resultingType: "| intro (free!)",
                  sampleOutput: "True.intro",
                  note: "One free card with zero requirements — you can build True anytime!",
                  role: "value"
                },
                {
                  id: "ip-a",
                  inputValue: "And a b",
                  inputBadge: "1 pair rule",
                  resultingType: "| intro a b",
                  sampleOutput: "And.intro ha hb",
                  note: "One pair card that needs BOTH a proof of a AND a proof of b!",
                  role: "proof"
                },
                {
                  id: "ip-o",
                  inputValue: "Or a b",
                  inputBadge: "2 choice rules",
                  resultingType: "| inl a | inr b",
                  sampleOutput: "Or.inl / Or.inr",
                  note: "Two separate cards — either a proof of a OR a proof of b works!",
                  role: "type"
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Build Your Own Even-Number Kit",
            caption:
              "Click both branches of IsEven 4! You can invent your own rule-cards: start at 0 (zero), then stack two + 2 bricks (step) to reach 4!",
            durationMs: 2900,
            highlightCode:
              "inductive IsEven : Nat → Prop\n  | zero : IsEven 0\n  | step {n} : IsEven n → IsEven (n + 2)\nexample : IsEven 4 := .step (.step .zero)",
            leanCheck:
              "inductive IsEvenB2 : Nat → Prop\n  | zero : IsEvenB2 0\n  | step {n} : IsEvenB2 n → IsEvenB2 (n + 2)\nexample : IsEvenB2 4 := .step (.step .zero)",
            visual: {
              template: "inductive-tree",
              rootLabel: "IsEven 4 : Prop",
              rootType: "Built from 2 rule-cards only!",
              probe: { label: "Inspect + 2 brick", targetBranchIndex: 1 },
              branches: [
                {
                  ctor: "IsEven.zero",
                  payload: "Starting card for 0",
                  result: "IsEven 0 ✓",
                  active: true,
                  role: "value"
                },
                {
                  ctor: "IsEven.step",
                  payload: "Add 2 to an even number",
                  result: "0 → 2 → 4 ✓",
                  active: true,
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Rule-Card Bouncer for IsEven",
            caption:
              "Scan 0, 4, and 3 at the IsEven bouncer! Only numbers built from zero (0) and step (+ 2) get in — odd numbers like 1 or 3 have zero matching rule-cards!",
            durationMs: 2900,
            highlightCode:
              "example : ¬ IsEven 1 := fun h => nomatch h",
            leanCheck:
              "inductive IsEvenB3 : Nat → Prop\n  | zero : IsEvenB3 0\n  | step {n} : IsEvenB3 n → IsEvenB3 (n + 2)\nexample : ¬ IsEvenB3 1 := fun h => nomatch h",
            visual: {
              template: "bouncer-gate",
              title: "ISEVEN RULE-CARD BOUNCER",
              gateRule: "Can you build IsEven n using ONLY zero (0) and step (+ 2)?",
              scannerLabel: "Rule-Card Check",
              visitors: [
                {
                  id: "ipb-v1",
                  name: "IsEven 0",
                  badge: ".zero card",
                  pass: true,
                  verdict: "Base Card Fits!",
                  reason: "IsEven.zero proves 0 is even in a single move!"
                },
                {
                  id: "ipb-v2",
                  name: "IsEven 4",
                  badge: "step(step 0)",
                  pass: true,
                  verdict: "Two Hops Reach 4!",
                  reason: "Start at 0, add 2 to reach 2, add 2 again to reach 4 — valid proof!"
                },
                {
                  id: "ipb-v3",
                  name: "IsEven 3",
                  badge: "Odd number!",
                  pass: false,
                  verdict: "No Rule Fits 3!",
                  reason: "Starting at 0 and jumping by + 2 can never land on 3 (or 1) — blocked!"
                }
              ],
              activeVisitor: 2
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Inference Rules as Sealed Proof-Tree Factory Classes",
        takeaway:
          "Declaring inductive P : Prop creates a sealed hierarchy whose ONLY permitted factories are the listed constructors — so pattern matching reveals the exact inference rule that built any proof.",
        analogy: {
          world: "Sealed Proof Factory Hierarchy",
          setting:
            "Just like a sealed interface in Java or Kotlin with a fixed list of implementing classes, inductive P : Prop restricts proof creation strictly to its declared constructors — letting nomatch reject impossible indices in one word!",
          icon: "toybox",
          bridge: [
            {
              realLife: "Approved factory method",
              inLean: "| zero / | step",
              familiar: "sealed interface subclass"
            },
            {
              realLife: "Uninstantiable sealed type",
              inLean: "inductive False : Prop",
              familiar: "0 implementations"
            },
            {
              realLife: "Exhaustive match",
              inLean: "cases h / nomatch h",
              familiar: "Sealed exhaustive switch"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Built-In Logic as Sealed Types",
            caption:
              "Dial through False, True, MyAnd, and Or! Every core logical connective is just a sealed inductive Prop with 0, 1, or 2 approved factories.",
            durationMs: 2800,
            highlightCode:
              "inductive MyAnd (a b : Prop) : Prop\n  | intro (left : a) (right : b)\nexample (p q : Prop) (hp : p) (hq : q) : MyAnd p q := .intro hp hq",
            leanCheck:
              "inductive MyAndO1 (a b : Prop) : Prop | intro (left : a) (right : b)\nexample (p q : Prop) (hp : p) (hq : q) : MyAndO1 p q := .intro hp hq",
            funTip:
              "Because an inductive Prop is sealed, Lean proves IsEven 1 is impossible in ONE word (nomatch h) — zero subclasses can produce index 1!",
            visual: {
              template: "dependent-dial",
              title: "BUILT-IN LOGIC AS SEALED TYPES",
              signature: "inductive ... : Prop",
              inputParam: "Connective",
              cases: [
                {
                  id: "oi-f",
                  inputValue: "False",
                  inputBadge: "0 classes",
                  resultingType: "Uninstantiable",
                  sampleOutput: "Impossible!",
                  note: "Sealed interface with zero implementations — cannot be constructed.",
                  role: "effect",
                  selected: true
                },
                {
                  id: "oi-t",
                  inputValue: "True",
                  inputBadge: "1 singleton",
                  resultingType: "1 empty factory",
                  sampleOutput: "True.intro",
                  note: "Single zero-arg factory — always instantiable.",
                  role: "value"
                },
                {
                  id: "oi-a",
                  inputValue: "MyAnd a b",
                  inputBadge: "1 pair",
                  resultingType: "Factory (a, b)",
                  sampleOutput: ".intro hp hq",
                  note: "Single factory taking both fields — product record in Prop!",
                  role: "proof"
                },
                {
                  id: "oi-o",
                  inputValue: "Or a b",
                  inputBadge: "2 variants",
                  resultingType: "inl | inr",
                  sampleOutput: "Or.inl / Or.inr",
                  note: "Two-subclass sealed union in Prop.",
                  role: "type"
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Sealed Factory Validator",
            caption:
              "Scan three IsEven proofs! Valid constructor chains pass immediately, while IsEven 1 fails because neither .zero (0) nor .step (n + 2) can ever equal 1.",
            durationMs: 2800,
            highlightCode:
              "inductive IsEven : Nat → Prop\n  | zero : IsEven 0\n  | step {n} : IsEven n → IsEven (n + 2)\nexample : IsEven 2 := .step .zero",
            leanCheck:
              "inductive IsEvenO2 : Nat → Prop | zero : IsEvenO2 0 | step {n} : IsEvenO2 n → IsEvenO2 (n + 2)\nexample : IsEvenO2 2 := .step .zero",
            visual: {
              template: "bouncer-gate",
              title: "SEALED FACTORY VALIDATOR",
              gateRule: "Only approved IsEven constructors can produce a proof object!",
              scannerLabel: "Factory Audit",
              visitors: [
                {
                  id: "ipo-v1",
                  name: "IsEven.zero",
                  badge: "Index = 0",
                  pass: true,
                  verdict: "Factory Approved!",
                  reason: "Matches | zero : IsEven 0 directly!"
                },
                {
                  id: "ipo-v2",
                  name: ".step .zero",
                  badge: "Index = 2",
                  pass: true,
                  verdict: "Chain Approved!",
                  reason: "Wraps IsEven 0 inside .step to produce IsEven (0 + 2)!"
                },
                {
                  id: "ipo-v3",
                  name: "IsEven 1",
                  badge: "nomatch!",
                  pass: false,
                  verdict: "Zero Factories!",
                  reason: "Neither 0 nor n + 2 can equal 1 — nomatch h refutes it in one word!"
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "o3",
            stepBadge: "3. Sealed Java / Kotlin Bridge",
            caption:
              "Compare a Kotlin/Java sealed interface against Lean's indexed inductive Prop, where impossible indices disappear automatically via nomatch.",
            durationMs: 2800,
            highlightCode:
              "example : ¬ IsEven 1 := fun h => nomatch h",
            leanCheck:
              "inductive IsEvenO3 : Nat → Prop | zero : IsEvenO3 0 | step {n} : IsEvenO3 n → IsEvenO3 (n + 2)\nexample : ¬ IsEvenO3 1 := fun h => nomatch h",
            visual: {
              template: "mental-bridge",
              fromLang: "Sealed Class Hierarchy",
              toLang: "Lean inductive ... : Prop",
              fromCode:
                "sealed interface EvenProof {}\nclass ZeroEven implements EvenProof {}\nclass StepEven(prev: EvenProof) implements EvenProof {}",
              toCode:
                "inductive IsEven : Nat → Prop\n  | zero : IsEven 0\n  | step {n} : IsEven n → IsEven (n + 2)\nexample : ¬ IsEven 1 := fun h => nomatch h",
              mappings: [
                {
                  fromTerm: "Sealed subclass factory",
                  toTerm: "Constructor | zero / | step",
                  note: "Only legal ways to construct evidence",
                  active: true
                },
                {
                  fromTerm: "Exhaustive switch (0 cases)",
                  toTerm: "nomatch h",
                  note: "Proves impossible indices like IsEven 1 uninhabited!"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Indexed GADTs in Prop: Logic Needs Zero Built-In Axioms",
        takeaway:
          "Lean's kernel does not hardcode ∧, ∨, ∃, or = as special logical primitives — every single connective is an ordinary indexed inductive family (GADT) targeting Sort 0 (Prop)!",
        analogy: {
          world: "Uniform ADT / GADT Engine Across Type & Prop",
          setting:
            "Even propositional equality Eq a x is a 1-constructor GADT with ONLY Eq.refl : Eq a a — literally Haskell's Data.Type.Equality (:~:) living in Prop!",
          icon: "toybox",
          bridge: [
            {
              realLife: "0 / 1-ctor ADT in Prop",
              inLean: "False / True",
              familiar: "Empty / Unit"
            },
            {
              realLife: "Product / Sum in Prop",
              inLean: "And / Or",
              familiar: "Prod / Sum (Either)"
            },
            {
              realLife: "1-ctor indexed GADT",
              inLean: "Eq a : α → Prop",
              familiar: "Haskell (:~:) Refl"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Constructor Count = Connective",
            caption:
              "Dial through False, True, And, Or, and Eq! Even equality itself (MyEq a x) is a 1-constructor indexed GADT whose single constructor MyEq.refl unifies 5 with 2 + 3!",
            durationMs: 2900,
            highlightCode:
              "inductive MyEq {α : Type} (a : α) : α → Prop\n  | refl : MyEq a a\nexample : MyEq 5 (2 + 3) := MyEq.refl",
            leanCheck:
              "inductive MyEqF1 {α : Type} (a : α) : α → Prop | refl : MyEqF1 a a\nexample : MyEqF1 5 (2 + 3) := MyEqF1.refl",
            funTip:
              "Even equality itself (Eq a x) is a 1-constructor GADT with ONLY Eq.refl : Eq a a — literally Haskell's Data.Type.Equality (:~:)!",
            visual: {
              template: "dependent-dial",
              title: "CONSTRUCTOR COUNT = LOGIC",
              signature: "inductive C : Prop",
              inputParam: "Connective",
              cases: [
                {
                  id: "fi-0",
                  inputValue: "False",
                  inputBadge: "0 ctors",
                  resultingType: "Initial in Prop",
                  sampleOutput: "False.elim",
                  note: "Zero constructors — eliminates into any Prop or Type.",
                  role: "effect",
                  selected: true
                },
                {
                  id: "fi-1",
                  inputValue: "True",
                  inputBadge: "1 nullary",
                  resultingType: "Terminal in Prop",
                  sampleOutput: "True.intro",
                  note: "One nullary constructor — trivially inhabited.",
                  role: "value"
                },
                {
                  id: "fi-a",
                  inputValue: "And a b",
                  inputBadge: "1 pair",
                  resultingType: "Product in Prop",
                  sampleOutput: "⟨ha, hb⟩",
                  note: "Cartesian product in the category of propositions.",
                  role: "proof"
                },
                {
                  id: "fi-2",
                  inputValue: "Or a b",
                  inputBadge: "2 ctors",
                  resultingType: "Coproduct in Prop",
                  sampleOutput: "Or.inl / Or.inr",
                  note: "Two constructors — small elimination into Prop only.",
                  role: "type"
                },
                {
                  id: "fi-eq",
                  inputValue: "Eq a x",
                  inputBadge: "1 GADT",
                  resultingType: "Diagonal family",
                  sampleOutput: "Eq.refl a",
                  note: "Indexed GADT forcing x = a! Powers rewriting and transport.",
                  role: "prop"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Inspect Indexed GADT Branches",
            caption:
              "Click either branch to see how an indexed inductive family constrains its index in every constructor — forcing a = x in Eq.refl or n = 0 | k + 2 in IsEven!",
            durationMs: 2800,
            highlightCode:
              "example : True ∧ (1 = 1) := ⟨True.intro, rfl⟩",
            leanCheck:
              "example : True ∧ (1 = 1) := ⟨True.intro, rfl⟩",
            visual: {
              template: "inductive-tree",
              rootLabel: "Indexed GADT in Prop",
              rootType: "Index-constrained constructors",
              probe: { label: "Check Eq.refl index", targetBranchIndex: 0 },
              branches: [
                {
                  ctor: "Eq.refl a",
                  payload: "No fields; index = a",
                  result: "Forces x ≡ a (rfl) ✓",
                  active: true,
                  role: "proof"
                },
                {
                  ctor: "And.intro ha hb",
                  payload: "ha : True, hb : 1 = 1",
                  result: "⟨True.intro, rfl⟩ ✓",
                  active: true,
                  role: "value"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. ADT ↔ Logic Mirror",
            caption:
              "One single inductive type engine in Lean's kernel powers both algebraic data types in Type and every logical connective in Prop!",
            durationMs: 2800,
            highlightCode:
              "inductive MyOr (a b : Prop) : Prop\n  | inl : a → MyOr a b | inr : b → MyOr a b\nexample (p q : Prop) (hp : p) : MyOr p q := .inl hp",
            leanCheck:
              "inductive MyOrF3 (a b : Prop) : Prop | inl : a → MyOrF3 a b | inr : b → MyOrF3 a b\nexample (p q : Prop) (hp : p) : MyOrF3 p q := .inl hp",
            visual: {
              template: "curry-howard",
              leftTitle: "ADT / GADT in Type",
              rightTitle: "Inductive Prop",
              rows: [
                {
                  leftCode: "Empty / Unit",
                  leftLabel: "0 / 1 ctor",
                  rightCode: "False / True",
                  rightLabel: "0 / 1 ctor",
                  active: true
                },
                {
                  leftCode: "Prod / Sum",
                  leftLabel: "Pair / Either",
                  rightCode: "And / Or",
                  rightLabel: "∧ / ∨",
                  active: true
                },
                {
                  leftCode: "Sigma / (:~:)",
                  leftLabel: "Dep sum / GADT eq",
                  rightCode: "Exists / Eq",
                  rightLabel: "∃ / =",
                  active: true
                }
              ],
              bridgeLabel: "ONE inductive engine powers data AND logic!",
              unified: true
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Impredicative Prop, Rule Induction (rec), & Subsingleton Elimination",
        takeaway:
          "Inductive families in Prop live in impredicative Sort 0 and generate a kernel recursor .rec; large elimination into Type is permitted ONLY for subsingletons (≤1 constructor whose non-index arguments are all Prop, like False, Eq, Acc).",
        analogy: {
          world: "Kernel Subsingleton Large-Elimination Gate",
          setting:
            "Every inductive Prop gets rule induction into Prop, while the subsingleton gate allows False, Eq, and Acc — and ONLY subsingletons — to eliminate upward into Type without violating proof irrelevance!",
          icon: "scanner",
          bridge: [
            {
              realLife: "Large elim allowed",
              inLean: "False / Eq / Acc → Type",
              familiar: "Coq singleton Prop elim"
            },
            {
              realLife: "Small elim only",
              inLean: "Or / Exists → Prop",
              familiar: "Proof-irrelevance guard"
            },
            {
              realLife: "Rule induction",
              inLean: "Even.rec / induction h",
              familiar: "Coq Inductive ... : Prop"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Subsingleton Large-Elim Gate",
            caption:
              "Scan four inductive Props at the kernel gate! False (0 ctors) and Eq/Acc (1 ctor, Prop/index args only) pass into Type, while Or (2 ctors) and Exists (data witness arg) are restricted to Prop!",
            durationMs: 2900,
            highlightCode:
              "example (h : False) : Nat := False.elim h  -- OK: subsingleton!",
            leanCheck: "example (h : False) : Nat := False.elim h",
            funTip:
              "Subsingleton elimination on Acc is the exact kernel loophole that lets Lean execute well-founded recursion into Type while still erasing all Prop proofs!",
            visual: {
              template: "bouncer-gate",
              title: "SUBSINGLETON LARGE-ELIM GATE",
              gateRule: "Can an inductive Prop eliminate into Type (Sort u)?",
              scannerLabel: "Subsingleton Scan",
              visitors: [
                {
                  id: "ipp-v1",
                  name: "False",
                  badge: "0 ctors",
                  pass: true,
                  verdict: "Large Elim OK!",
                  reason: "Zero constructors — False.elim targets any Sort u (Prop or Type)!"
                },
                {
                  id: "ipp-v2",
                  name: "Eq / Acc",
                  badge: "1 Prop ctor",
                  pass: true,
                  verdict: "Subsingleton OK!",
                  reason: "1 constructor whose non-index fields live in Prop — safe for Eq.rec and Acc.rec into Type!"
                },
                {
                  id: "ipp-v3",
                  name: "Or p q",
                  badge: "2 ctors",
                  pass: false,
                  verdict: "Blocked: >1 Ctor!",
                  reason: "Two constructors in Prop would distinguish equal proofs h1 = h2 if eliminated into Type!"
                },
                {
                  id: "ipp-v4",
                  name: "Exists p",
                  badge: "Data field x",
                  pass: false,
                  verdict: "Blocked: Data Arg!",
                  reason: "Carries a non-Prop field x : α, so extracting x into Type would break proof irrelevance!"
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "p2",
            stepBadge: "2. Inspect Subsingleton Criteria",
            caption:
              "Dial between subsingleton large elimination (transporting Fin (a + 1) to Fin (b + 1) via h ▸ v!) and Prop-only small elimination.",
            durationMs: 2800,
            highlightCode:
              "example (a b : Nat) (h : a = b) (v : Fin (a + 1)) : Fin (b + 1) :=\n  h ▸ v",
            leanCheck:
              "example (a b : Nat) (h : a = b) (v : Fin (a + 1)) : Fin (b + 1) := h ▸ v",
            visual: {
              template: "dependent-dial",
              title: "LARGE VS SMALL ELIMINATION",
              signature: "C : Prop → Sort u",
              inputParam: "Inductive Prop",
              cases: [
                {
                  id: "pi-eq",
                  inputValue: "False / Eq / Acc",
                  inputBadge: "Subsingleton",
                  resultingType: "Sort u (Type & Prop)",
                  sampleOutput: "h ▸ v : Fin (b+1)",
                  note: "≤1 constructor with only Prop/index fields → eliminates into Type cleanly!",
                  role: "value",
                  selected: true
                },
                {
                  id: "pi-or",
                  inputValue: "Or / Exists",
                  inputBadge: "Prop-only",
                  resultingType: "Prop ONLY",
                  sampleOutput: "Preserves h1 = h2",
                  note: "Restricted to Prop motives so definitional proof irrelevance stays sound.",
                  role: "prop"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Kernel Rule Induction",
            caption:
              "Inspect the kernel-generated recursor EvenP.rec! Every inductive Prop automatically gives you rule induction over its derivation tree.",
            durationMs: 2800,
            highlightCode:
              "inductive EvenP : Nat → Prop\n  | zero : EvenP 0\n  | step {n} : EvenP n → EvenP (n + 2)\nexample : EvenP 6 := .step (.step (.step .zero))",
            leanCheck:
              "inductive EvenP3 : Nat → Prop | zero : EvenP3 0 | step {n} : EvenP3 n → EvenP3 (n + 2)\nexample : EvenP3 6 := .step (.step (.step .zero))",
            visual: {
              template: "inductive-tree",
              rootLabel: "EvenP.rec",
              rootType: "Kernel-generated rule induction",
              probe: { label: "Inspect inductive step", targetBranchIndex: 1 },
              branches: [
                {
                  ctor: "zero",
                  payload: "Base case P 0",
                  result: "motive 0 .zero",
                  active: true,
                  role: "value"
                },
                {
                  ctor: "step h ih",
                  payload: "Step P n → P (n + 2)",
                  result: "motive (n + 2) (.step h)",
                  active: true,
                  role: "proof"
                }
              ]
            }
          }
        ]
      }
    }
  },

  /* 12. Induction and Recursion — Well-Founded Recursion (Acc & termination_by) — BUG #4 FIX */
  {
    id: "tpil4-dense-well-founded",
    conceptTag: "Well-Founded Recursion",
    summary:
      "When a function jumps down more than one step at a time (like div (x - y) y), Lean proves it finishes by tracking a shrinking countdown (termination_by) that must hit 0!",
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
        title: "The Shrinking Staircase That MUST Hit the Ground Floor!",
        takeaway:
          "Whole numbers stop at 0 — you can NEVER climb strictly downhill forever! Even if a recipe jumps down 3 stairs at a time (10 → 7 → 4 → 1), Lean knows it MUST reach the ground floor and finish!",
        analogy: {
          world: "Downhill Countdown Staircase",
          setting:
            "Whole numbers hit a solid ground floor at 0! Whenever every hop jumps to a strictly lower stair (10 → 7 → 4 → 1), the countdown MUST land and finish — and if a hop ever stays flat (10 → 10), Lean stops you before your code runs!",
          icon: "domino",
          bridge: [
            { realLife: "Stair counter to watch", inLean: "termination_by x" },
            { realLife: "Jump down by 3 stairs", inLean: "10 → 7 → 4 → 1" },
            { realLife: "Safety rail against 0-jumps", inLean: "if 0 < y ∧ y ≤ x" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Watch 10 → 7 → 4 → 1 Drop",
            caption:
              "Repeated subtraction (10 → 7 → 4 → 1) jumps down 3 stairs at a time! Click Push Base, Break Base, or Break Step to watch the countdown hit the ground floor (< 3)!",
            durationMs: 3000,
            highlightCode:
              "def myDiv (x y : Nat) : Nat :=\n  if 0 < y ∧ y ≤ x then myDiv (x - y) y + 1 else 0\ntermination_by x",
            leanCheck:
              "def myDivB1 (x y : Nat) : Nat :=\n  if 0 < y ∧ y ≤ x then myDivB1 (x - y) y + 1 else 0\ntermination_by x\nexample : myDivB1 4 3 = 1 := by rw [myDivB1]; simp; rw [myDivB1]; simp",
            funTip:
              "Write termination_by x to tell Lean: Watch the number x — it shrinks on every single hop, so this can NEVER loop forever!",
            visual: {
              template: "domino-chain",
              title: "SHRINKING STAIRCASE COUNTDOWN (10 ÷ 3)",
              baseLabel: "Start at stair 10 (jump by 3)",
              stepRule: "x - 3 < x (lands at < 3)",
              dominoes: [
                { label: "x = 10", note: "10 - 3 → 7", fallen: true, highlight: true },
                { label: "x = 7", note: "7 - 3 → 4", fallen: true },
                { label: "x = 4", note: "4 - 3 → 1", fallen: true },
                { label: "x = 1", note: "< 3: floor!", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true,
              customStatus: {
                pushed:
                  "10 → 7 → 4 → 1 shrinks every hop and MUST hit the ground floor (< 3)!",
                brokenBase:
                  "Guard missing — without starting cleanly above the floor, the countdown never launches!",
                brokenStep:
                  "Hop not strictly smaller (like y = 0: 10 → 10) — staircase freezes and Lean rejects the endless loop!"
              }
            }
          },
          {
            id: "b2",
            stepBadge: "2. What If y = 0? Stuck!",
            caption:
              "See what happens if someone forgets the 0 < y safety rail and plugs in y = 0! Stair 10 jumps to 10 - 0 = 10 — never shrinking! Lean catches this endless loop before your code ever runs!",
            durationMs: 2900,
            highlightCode:
              "-- Because 0 < y ∧ y ≤ x ensures x - y < x, Lean blocks y = 0 loops!\nexample (x y : Nat) (h1 : 0 < y) (h2 : y ≤ x) : x - y < x :=\n  Nat.sub_lt (Nat.lt_of_lt_of_le h1 h2) h1",
            leanCheck:
              "example (x y : Nat) (h1 : 0 < y) (h2 : y ≤ x) : x - y < x := Nat.sub_lt (Nat.lt_of_lt_of_le h1 h2) h1",
            visual: {
              template: "domino-chain",
              title: "WHAT IF y = 0? STAIRCASE NEVER SHRINKS!",
              baseLabel: "Call myDiv 10 0",
              stepRule: "10 - 0 = 10 (NOT < 10!)",
              dominoes: [
                { label: "x = 10", note: "10 - 0 = 10", fallen: true, highlight: true },
                { label: "x = 10", note: "still 10!", fallen: false },
                { label: "x = 10", note: "stuck loop!", fallen: false }
              ],
              baseProved: true,
              stepProved: false,
              interactive: true,
              customStatus: {
                pushed:
                  "Restore guard 0 < y (like y = 3) so every hop drops strictly: 10 → 7 → 4 → 1 finishes!",
                brokenBase:
                  "With guard 0 < y blocking y = 0 upfront, the dangerous loop branch never even launches!",
                brokenStep:
                  "10 - 0 = 10 is NOT smaller than 10 — Lean catches the endless loop before your code runs!"
              }
            }
          },
          {
            id: "b3",
            stepBadge: "3. Staircase Gatekeeper",
            caption:
              "Test three jumps at the staircase gate! Subtracting 3 (10 → 7) and halving (7 → 3) both strictly shrink and pass; subtracting 0 (10 → 10) gets blocked immediately!",
            durationMs: 2900,
            highlightCode:
              "def countHalves (n : Nat) : Nat :=\n  if n = 0 then 0 else countHalves (n / 2) + 1\ntermination_by n\n#eval countHalves 10",
            leanCheck:
              "def countHalvesB3 (n : Nat) : Nat :=\n  if n = 0 then 0 else countHalvesB3 (n / 2) + 1\ntermination_by n\n#eval countHalvesB3 10",
            visual: {
              template: "bouncer-gate",
              title: "STAIRCASE SHRINK GATEKEEPER",
              gateRule: "Does the stair number strictly shrink (next < current)?",
              scannerLabel: "Countdown Check",
              visitors: [
                {
                  id: "wfb-v1",
                  name: "10 - 3 = 7",
                  badge: "7 < 10 ✓",
                  pass: true,
                  verdict: "Drops 3 Stairs!",
                  reason: "7 is strictly below 10 — guaranteed to hit the ground floor!"
                },
                {
                  id: "wfb-v2",
                  name: "10 - 0 = 10",
                  badge: "10 < 10 FALSE",
                  pass: false,
                  verdict: "Endless Loop!",
                  reason: "Staying at stair 10 never reaches 0 — Lean blocks it right away!"
                },
                {
                  id: "wfb-v3",
                  name: "7 / 2 = 3",
                  badge: "3 < 7 ✓",
                  pass: true,
                  verdict: "Halving Works!",
                  reason: "Cutting any positive number in half drops strictly toward 0 — finishes fast!"
                }
              ],
              activeVisitor: 1
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compile-Time Loop Variant (termination_by) Kills Infinite Hangs",
        takeaway:
          "In Java or Python, while (x >= y) x -= y; hangs silently forever if y == 0. Lean makes you declare a strictly decreasing Nat loop variant (termination_by x) verified at compile time!",
        analogy: {
          world: "Proved Loop Variant Metric",
          setting:
            "Every termination_by x turns a handwritten loop-variant comment into a machine-checked theorem: Lean verifies x - y < x at compile time from your if 0 < y ∧ y ≤ x guard!",
          icon: "domino",
          bridge: [
            {
              realLife: "Decreasing loop variant",
              inLean: "termination_by x",
              familiar: "Formal while-loop variant"
            },
            {
              realLife: "Proof-carrying guard",
              inLean: "if 0 < y ∧ y ≤ x",
              familiar: "Compiler-checked precondition"
            },
            {
              realLife: "Compile-time hang catch",
              inLean: "x - 0 < x fails!",
              familiar: "Zero infinite-loop bugs"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Watch Variant Drop 10→7→4→1",
            caption:
              "Test the domino loop variant! With x = 10 and y = 3, the variant drops strictly 10 → 7 → 4 → 1, guaranteeing termination before a single line executes.",
            durationMs: 2900,
            highlightCode:
              "def myDiv (x y : Nat) : Nat :=\n  if 0 < y ∧ y ≤ x then myDiv (x - y) y + 1 else 0\ntermination_by x\n#eval myDiv 10 3",
            leanCheck:
              "def myDivO1 (x y : Nat) : Nat :=\n  if 0 < y ∧ y ≤ x then myDivO1 (x - y) y + 1 else 0\ntermination_by x\n#eval myDivO1 10 3",
            funTip:
              "Lean's built-in decreasing_tactic automatically invokes omega to prove x - y < x from your if-guard — zero manual proof needed for most loops!",
            visual: {
              template: "domino-chain",
              title: "COMPILE-TIME LOOP VARIANT (10, 3)",
              baseLabel: "Enter with 0 < y ∧ y ≤ x",
              stepRule: "variant x - y < x",
              dominoes: [
                { label: "x = 10", note: "10 - 3 → 7", fallen: true, highlight: true },
                { label: "x = 7", note: "7 - 3 → 4", fallen: true },
                { label: "x = 4", note: "4 - 3 → 1", fallen: true },
                { label: "x = 1", note: "1 < 3: stop!", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true,
              customStatus: {
                pushed:
                  "Variant drops strictly 10 → 7 → 4 → 1 in Nat — guaranteed termination at compile time!",
                brokenBase:
                  "Guard 0 < y ∧ y ≤ x false — loop exits immediately without recursing!",
                brokenStep:
                  "Forgot 0 < y? Variant stays 10 → 10 — Lean rejects the potential infinite hang!"
              }
            }
          },
          {
            id: "o2",
            stepBadge: "2. Guard Bouncer (Why 0 < y Matters)",
            caption:
              "Scan three (x, y) call parameters at the compile-time variant gate! Forgetting 0 < y lets y = 0 stall at 10 - 0 = 10 and fails the compiler check.",
            durationMs: 2800,
            highlightCode:
              "example (x : Nat) (h : 0 < x) : x - 1 < x :=\n  Nat.sub_lt h (by decide)",
            leanCheck:
              "example (x : Nat) (h : 0 < x) : x - 1 < x := Nat.sub_lt h (by decide)",
            visual: {
              template: "bouncer-gate",
              title: "LOOP VARIANT COMPILER CHECK",
              gateRule: "Every recursive call MUST strictly shrink termination_by x!",
              scannerLabel: "Variant Audit",
              visitors: [
                {
                  id: "wfo-v1",
                  name: "x = 10, y = 3",
                  badge: "7 < 10 ✓",
                  pass: true,
                  verdict: "Variant Shrinks!",
                  reason: "Guard 0 < 3 ∧ 3 ≤ 10 lets omega prove 10 - 3 < 10 automatically!"
                },
                {
                  id: "wfo-v2",
                  name: "x = 10, y = 0",
                  badge: "10 < 10 FALSE",
                  pass: false,
                  verdict: "Hang Caught!",
                  reason: "10 - 0 = 10 fails to decrease — compiler prevents the production infinite hang!"
                },
                {
                  id: "wfo-v3",
                  name: "x = 5, y = 1",
                  badge: "4 < 5 ✓",
                  pass: true,
                  verdict: "Terminates Safely!",
                  reason: "Nat.sub_lt proves x - 1 < x whenever 0 < x!"
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "o3",
            stepBadge: "3. Imperative Loop Bridge",
            caption:
              "Compare an unchecked Java/C while loop against Lean's termination_by x, and verify myDiv 1 3 = 0 directly via rw [myDiv]; simp.",
            durationMs: 2800,
            highlightCode:
              "def myDiv (x y : Nat) : Nat :=\n  if 0 < y ∧ y ≤ x then myDiv (x - y) y + 1 else 0\ntermination_by x\nexample : myDiv 1 3 = 0 := by rw [myDiv]; simp",
            leanCheck:
              "def myDivO3 (x y : Nat) : Nat :=\n  if 0 < y ∧ y ≤ x then myDivO3 (x - y) y + 1 else 0\ntermination_by x\nexample : myDivO3 1 3 = 0 := by rw [myDivO3]; simp",
            visual: {
              template: "mental-bridge",
              fromLang: "Imperative Loop (No Check)",
              toLang: "Lean 4 termination_by",
              fromCode:
                "int div(int x, int y) {\n  // Forgot y > 0? Silent hang at runtime!\n  while (x >= y) { x -= y; count++; }\n}",
              toCode:
                "def myDiv (x y : Nat) : Nat :=\n  if 0 < y ∧ y ≤ x then myDiv (x - y) y + 1 else 0\ntermination_by x  -- PROVED to terminate!",
              mappings: [
                {
                  fromTerm: "Runtime hang risk",
                  toTerm: "termination_by x",
                  note: "Compiler demands proof that x strictly drops",
                  active: true
                },
                {
                  fromTerm: "if (0 < y && y <= x)",
                  toTerm: "if 0 < y ∧ y ≤ x",
                  note: "Guard supplies the proof obligation to omega automatically!"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Measure-Guided Well-Founded Totality (Euclid GCD, Quicksort)",
        takeaway:
          "Structural recursion only peels immediate constructors (n + 1 → n, x :: xs → xs). Well-founded recursion accepts ANY measure f : α → Nat that strictly decreases — making Euclid's argument-swapping gcd 100% total!",
        analogy: {
          world: "Measure-Guided Total Recursion",
          setting:
            "Euclid's gcd a b swaps arguments into gcd b (a % b), breaking structural recursion — yet naming termination_by b and proving a % b < b guarantees a strict countdown 18 → 12 → 6 → 0!",
          icon: "domino",
          bridge: [
            {
              realLife: "Custom shrinking measure",
              inLean: "termination_by b",
              familiar: "Measure into (Nat, <)"
            },
            {
              realLife: "Explicit decrease proof",
              inLean: "decreasing_by exact Nat.mod_lt ...",
              familiar: "Total proof obligation"
            },
            {
              realLife: "Kernel lowering",
              inLean: "WellFounded.fix",
              familiar: "Acc-based eliminator"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Euclid GCD 18 → 12 → 6 → 0",
            caption:
              "Push the Euclid GCD domino chain! Watch measure b strictly count down 18 → 12 → 6 → 0 via Nat.mod_lt, returning 6 in 3 hops.",
            durationMs: 2900,
            highlightCode:
              "def myGcd (a b : Nat) : Nat :=\n  if b = 0 then a else myGcd b (a % b)\ntermination_by b\ndecreasing_by exact Nat.mod_lt a (Nat.pos_of_ne_zero ‹_›)\n#eval myGcd 48 18",
            leanCheck:
              "def myGcdF1 (a b : Nat) : Nat :=\n  if b = 0 then a else myGcdF1 b (a % b)\ntermination_by b\ndecreasing_by exact Nat.mod_lt a (Nat.pos_of_ne_zero ‹_›)\n#eval myGcdF1 48 18",
            funTip:
              "Remember: well-founded functions compile via WellFounded.fix, so use rw [myGcd]; simp or #eval instead of rfl to evaluate them!",
            visual: {
              template: "domino-chain",
              title: "EUCLID GCD COUNTDOWN (48, 18)",
              baseLabel: "Start gcd 48 18",
              stepRule: "a % b < b (for b > 0)",
              dominoes: [
                { label: "b = 18", note: "48 % 18 → 12", fallen: true, highlight: true },
                { label: "b = 12", note: "18 % 12 → 6", fallen: true },
                { label: "b = 6", note: "12 % 6 → 0", fallen: true },
                { label: "b = 0", note: "returns 6!", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true,
              customStatus: {
                pushed:
                  "Measure b shrinks 18 → 12 → 6 → 0 via Nat.mod_lt — total function proved!",
                brokenBase:
                  "When b = 0 initially, gcd returns a immediately in 0 recursive calls!",
                brokenStep:
                  "Without proving a % b < b, Lean refuses to accept the argument-swapping recursion!"
              }
            }
          },
          {
            id: "f2",
            stepBadge: "2. Structural vs Well-Founded",
            caption:
              "Dial between structural recursion, single-measure termination_by, and lexicographic tuples (m, n) for Ackermann-style functions!",
            durationMs: 2800,
            highlightCode:
              "example : WellFounded (· < · : Nat → Nat → Prop) :=\n  Nat.lt_wfRel.wf",
            leanCheck:
              "example : WellFounded (· < · : Nat → Nat → Prop) := Nat.lt_wfRel.wf",
            visual: {
              template: "dependent-dial",
              title: "RECURSION STRATEGIES IN LEAN",
              signature: "Structural vs termination_by",
              inputParam: "Strategy",
              cases: [
                {
                  id: "wff-d1",
                  inputValue: "Structural",
                  inputBadge: "n + 1 → n",
                  resultingType: "Nat.rec / List.rec",
                  sampleOutput: "Reduces by rfl",
                  note: "Immediate constructor peeling — compiles straight to kernel recursors!",
                  role: "value",
                  selected: true
                },
                {
                  id: "wff-d2",
                  inputValue: "Measure b",
                  inputBadge: "Nat <",
                  resultingType: "WellFounded.fix",
                  sampleOutput: "Euclid GCD / div",
                  note: "Any decreasing Nat measure; unfold equations via rw [fn]; simp.",
                  role: "type"
                },
                {
                  id: "wff-d3",
                  inputValue: "Lex (m, n)",
                  inputBadge: "Tuple order",
                  resultingType: "Prod.Lex (<) (<)",
                  sampleOutput: "Ackermann total!",
                  note: "Shrinks m OR keeps m equal while shrinking n — handles nested recursion!",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Lowering Pipeline",
            caption:
              "Walk the kitchen assembly pipeline from surface termination_by b + Nat.mod_lt all the way down to kernel-total WellFounded.fix!",
            durationMs: 2800,
            highlightCode:
              "example (a b : Nat) (h : b ≠ 0) : a % b < b :=\n  Nat.mod_lt a (Nat.pos_of_ne_zero h)",
            leanCheck:
              "example (a b : Nat) (h : b ≠ 0) : a % b < b := Nat.mod_lt a (Nat.pos_of_ne_zero h)",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "WELL-FOUNDED LOWERING PIPELINE",
              stations: [
                {
                  id: "wff-k1",
                  label: "1. Measure",
                  item: "term_by b",
                  status: "ok",
                  note: "Maps arguments (a, b) into the well-founded order (Nat, <)."
                },
                {
                  id: "wff-k2",
                  label: "2. Proof",
                  item: "Nat.mod_lt",
                  status: "ok",
                  note: "Discharges obligation a % b < b using b ≠ 0."
                },
                {
                  id: "wff-k3",
                  label: "3. Kernel",
                  item: "WF.fix ✓",
                  status: "ok",
                  note: "Elaborates to WellFounded.fix — 100% total with zero new axioms!"
                }
              ],
              interactiveStep: 0,
              hint: "Click each station to trace termination_by → WellFounded.fix!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Accessibility (Acc r x) & Subsingleton Elimination Into Type",
        takeaway:
          "Acc r x is a single-constructor Prop whose proof tree bounds every descending r-chain from x. Because Acc is a subsingleton, Acc.rec eliminates into Type — turning well-founded recursion into plain structural recursion on Acc!",
        analogy: {
          world: "Finite Kernel Accessibility Tree (Acc)",
          setting:
            "Lean needs ZERO special kernel recursion axiom: Acc.inv unwraps Acc (<) 10 → Acc (<) 7 → Acc (<) 4 → Acc (<) 1 along a finite inductive proof tree, driving WellFounded.fix into Type via subsingleton elimination!",
          icon: "domino",
          bridge: [
            {
              realLife: "Finite descent proof",
              inLean: "Acc (· < ·) x",
              familiar: "Coq Acc lt x"
            },
            {
              realLife: "Large elim on Prop",
              inLean: "Acc.rec → Type",
              familiar: "Singleton Prop eliminator"
            },
            {
              realLife: "Auto WF elaborator",
              inLean: "termination_by + decreasing_by",
              familiar: "Coq Program Fixpoint / Equations"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Descend Acc 10 → 7 → 4 → 1",
            caption:
              "Test the kernel Acc descent chain! Each Acc.inv step unwraps a strictly smaller accessibility sub-proof (Acc 10 → Acc 7 → Acc 4 → Acc 1), guaranteeing every call path is finite!",
            durationMs: 2900,
            highlightCode:
              "example (n : Nat) : Acc (· < ·) n := Nat.lt_wfRel.wf.apply n",
            leanCheck:
              "example (n : Nat) : Acc (· < ·) n := Nat.lt_wfRel.wf.apply n",
            funTip:
              "Lean needs ZERO special kernel axiom for general recursion: WellFounded.fix is built purely from inductive Acc + subsingleton elimination!",
            visual: {
              template: "domino-chain",
              title: "STRUCTURAL DESCENT ON Acc (· < ·) 10",
              baseLabel: "Acc.inv on Acc (<) 10",
              stepRule: "∀ y < x, Acc (<) y",
              dominoes: [
                { label: "Acc 10", note: "7 < 10 ok", fallen: true, highlight: true },
                { label: "Acc 7", note: "4 < 7 ok", fallen: true },
                { label: "Acc 4", note: "1 < 4 ok", fallen: true },
                { label: "Acc 1", note: "hits base!", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true,
              customStatus: {
                pushed:
                  "Acc 10 → Acc 7 → Acc 4 → Acc 1 descends a finite kernel proof tree — WellFounded.fix terminates!",
                brokenBase:
                  "Without WellFounded r (no Acc x proof), WellFounded.fix cannot even be invoked!",
                brokenStep:
                  "Missing decreasing_by proof r y x — cannot invoke Acc.inv to unwrap a smaller sub-proof!"
              }
            }
          },
          {
            id: "p2",
            stepBadge: "2. Auto-Generated decreasing_by",
            caption:
              "Step through the auto-generated decreasing_by tactic quest for halfWf: under ¬(n < 2), omega discharges n - 2 < n automatically!",
            durationMs: 2800,
            highlightCode:
              "def halfWf (n : Nat) : Nat :=\n  if n < 2 then 0 else halfWf (n - 2) + 1\ntermination_by n\n#eval halfWf 7",
            leanCheck:
              "def halfWfP2 (n : Nat) : Nat :=\n  if n < 2 then 0 else halfWfP2 (n - 2) + 1\ntermination_by n\n#eval halfWfP2 7",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "AUTO DECREASING_BY OBLIGATION",
              scenes: [
                {
                  id: "wfp-q1",
                  triggerLabel: "1. Recursive Call",
                  focusedExpr: "halfWf (n - 2)",
                  contextItems: [
                    { name: "n", value: "Nat", visible: true },
                    { name: "guard", value: "¬(n < 2)", visible: true, highlight: true }
                  ],
                  goalOrResult: "Obligation: n - 2 < n",
                  note: "The else-branch supplies ¬(n < 2) into the local context automatically."
                },
                {
                  id: "wfp-q2",
                  triggerLabel: "2. decreasing_tactic",
                  focusedExpr: "omega proves n - 2 < n",
                  contextItems: [
                    { name: "omega", value: "n ≥ 2 ⊢ n - 2 < n", visible: true, highlight: true }
                  ],
                  goalOrResult: "Proof passed to Acc.inv!",
                  note: "Default decreasing_tactic discharges n - 2 < n with zero user tactics!"
                },
                {
                  id: "wfp-q3",
                  triggerLabel: "3. WellFounded.fix",
                  focusedExpr: "halfWf 7 = 3",
                  contextItems: [
                    { name: "kernel", value: "Acc.rec → Nat ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "Total definition accepted ✓",
                  note: "Subsingleton elimination on Acc compiles cleanly into executable Nat code!"
                }
              ],
              initialScene: 0,
              hint: "Click each step to watch decreasing_tactic feed Acc.inv!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Inspect Acc.inv Unwrapping",
            caption:
              "Click either branch of Acc r x! Acc.intro packs a proof that every r-predecessor is accessible, and Acc.inv unwraps one strictly smaller Acc r y sub-proof.",
            durationMs: 2800,
            highlightCode:
              "example (r : Nat → Nat → Prop) (x y : Nat) (hx : Acc r x) (hyx : r y x) : Acc r y :=\n  Acc.inv hx hyx",
            leanCheck:
              "example (r : Nat → Nat → Prop) (x y : Nat) (hx : Acc r x) (hyx : r y x) : Acc r y := Acc.inv hx hyx",
            visual: {
              template: "inductive-tree",
              rootLabel: "Acc r x : Prop",
              rootType: "Single-ctor subsingleton",
              probe: { label: "Inspect Acc.inv", targetBranchIndex: 1 },
              branches: [
                {
                  ctor: "Acc.intro",
                  payload: "∀ y, r y x → Acc r y",
                  result: "Builds Acc r x",
                  active: true,
                  role: "value"
                },
                {
                  ctor: "Acc.inv hx hyx",
                  payload: "hx : Acc r x, hyx : r y x",
                  result: "Smaller sub-proof Acc r y ✓",
                  active: true,
                  role: "proof"
                }
              ]
            }
          }
        ]
      }
    }
  },

  /* 13. Type Classes — Coercions (Coe α β) */
  {
    id: "tpil4-dense-coercions",
    conceptTag: "Type-Class Coercions (Coe)",
    summary:
      "When Lean sees a Nat in a slot expecting an Int, it checks its Coe Nat Int adapter and silently inserts the converter (↑n) — zero manual boilerplate!",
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
        title: "The Automatic Travel Adapter (Coe)",
        takeaway:
          "Instead of crashing when you plug a whole number (Nat) into an integer slot (Int), Lean checks its Coe adapter drawer and snaps on a travel plug silently (shown as ↑n)!",
        analogy: {
          world: "Automatic Travel-Plug Adapter Drawer",
          setting:
            "Try plugging a whole number (Nat) into a wall socket expecting signed integers (Int). Instead of crashing, Lean reaches into its Coe adapter drawer, finds Nat → Int, and snaps it on automatically!",
          icon: "socket",
          bridge: [
            { realLife: "Adapter drawer", inLean: "Coe Nat Int" },
            { realLife: "Silent snap-on marker", inLean: "↑n (Int.ofNat n)" },
            { realLife: "Build your own adapter", inLean: "local instance : Coe Score Nat" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Plug Into the Adapter Socket",
            caption:
              "Click each source type below! Nat → Int and String → FilePath snap right in with a built-in Coe travel adapter, while String → Nat has no safe automatic rule!",
            durationMs: 2900,
            highlightCode:
              "def n : Nat := 5\ndef i : Int := n   -- Lean auto-inserts Int.ofNat n!",
            leanCheck:
              "def nCoeB1 : Nat := 5\ndef iCoeB1 : Int := nCoeB1\nexample : iCoeB1 = (5 : Int) := rfl",
            funTip:
              "Whenever Lean prints a tiny up-arrow ↑n next to a value, that is your automatic travel adapter snapping on behind the scenes!",
            visual: {
              template: "adapter-socket",
              socketName: "Coe Source Out",
              socketSignature: "coe : Source → Target",
              callExample: "Expected Int",
              promptHint: "Click any source plug to test its automatic Coe adapter!",
              adapters: [
                {
                  id: "c-ni",
                  typeName: "Nat → Int",
                  instanceName: "Coe Nat Int",
                  behavior: "Int.ofNat n",
                  sampleResult: "(5 : Nat) ⟹ (5 : Int)",
                  available: true,
                  selected: true
                },
                {
                  id: "c-bf",
                  typeName: "Str → Path",
                  instanceName: "Coe String FilePath",
                  behavior: "System.FilePath.mk s",
                  sampleResult: "\"a.lean\" ⟹ FilePath",
                  available: true
                },
                {
                  id: "c-sn",
                  typeName: "Str → Nat",
                  behavior: "Not every word is a number!",
                  sampleResult: "Blocked safely!",
                  available: false
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Build Your Own Score Adapter",
            caption:
              "Feed different Score cards into the pipe below! With a two-line Score-to-Nat adapter rule below, Lean automatically pulls out s.pts whenever a plain number is needed!",
            durationMs: 2900,
            highlightCode:
              "structure Score where\n  pts : Nat\nlocal instance : Coe Score Nat where\n  coe s := s.pts\nexample : (Score.mk 10 : Nat) + 5 = 15 := rfl",
            leanCheck:
              "structure ScoreB2 where\n  pts : Nat\nlocal instance : Coe ScoreB2 Nat where\n  coe s := s.pts\nexample : (ScoreB2.mk 10 : Nat) + 5 = 15 := rfl",
            visual: {
              template: "function-pipe",
              machineName: "Custom Adapter ↑ (Coe)",
              machineSignature: "Score → Nat",
              input: { label: "Score.mk 10", type: "Score card", stage: "entering" },
              stages: [
                {
                  label: "Coe Score Nat",
                  sublabel: "Reads s.pts automatically",
                  active: true,
                  role: "type"
                }
              ],
              output: { label: "10 : Nat", type: "Ready for + 5!", visible: true, role: "value" },
              interactiveInputs: [
                {
                  label: "Score.mk 10",
                  result: "10 : Nat (+ 5 = 15)",
                  note: "Adapter snaps on and unwraps 10 so adding + 5 gives 15!"
                },
                {
                  label: "Score.mk 25",
                  result: "25 : Nat (+ 5 = 30)",
                  note: "Works automatically for any Score card you pass in!"
                },
                {
                  label: "Score.mk 0",
                  result: "0 : Nat (+ 5 = 5)",
                  note: "Even Score.mk 0 converts smoothly to 0 with zero extra code!"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Watch ↑ Convert Automatically",
            caption:
              "Drop any coin into the ↑ auto-adapter machine! Whenever Lean expects one shape and you hand over another with a registered adapter, it converts right on the spot.",
            durationMs: 2800,
            highlightCode:
              "example : ((5 : Nat) : Int) + (-2) = 3 := rfl",
            leanCheck:
              "example : ((5 : Nat) : Int) + (-2) = 3 := rfl",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "AUTO-ADAPTER DISPENSER (↑)",
              machineLabel: "Auto-Adapter ↑ (Coe)",
              slots: [
                {
                  id: "cb-vm1",
                  coinLabel: "5",
                  coinType: "Nat",
                  outputLabel: "↑5 : Int",
                  outputType: "Int",
                  chuteShape: "box",
                  note: "Whole number 5 snaps smoothly into Int so 5 + (-2) = 3 works!"
                },
                {
                  id: "cb-vm2",
                  coinLabel: "Score",
                  coinType: "Score",
                  outputLabel: "10 : Nat",
                  outputType: "Nat",
                  chuteShape: "capsule",
                  note: "Your custom Score adapter reads .pts silently wherever a Nat is expected!"
                },
                {
                  id: "cb-vm3",
                  coinLabel: "Path",
                  coinType: "String",
                  outputLabel: "FilePath",
                  outputType: "FilePath",
                  chuteShape: "ticket",
                  note: "A plain file name like \"hi.lean\" converts smoothly into a FilePath!"
                }
              ],
              activeSlot: 0,
              hint: "Click a coin to watch Lean's ↑ travel adapter convert it!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Opt-In Type-Safe Conversions (Coe vs JS Implicit Chaos)",
        takeaway:
          "Unlike JavaScript's wild \"5\" + 1 === \"51\", Lean's Coe behaves like C#'s implicit operator or Rust's From<A> for B — only lossless, explicitly registered instances fire, marked visibly as ↑x.",
        analogy: {
          world: "Compile-Time Opt-In Conversion Registry",
          setting:
            "Every conversion in Lean is an opt-in type-class instance — safe widening conversions like Nat → Int pass automatically, while lossy narrowing casts like Int → Nat are blocked at compile time!",
          icon: "socket",
          bridge: [
            {
              realLife: "Opt-in converter",
              inLean: "local instance : Coe α β",
              familiar: "C# implicit operator / Rust From"
            },
            {
              realLife: "Safe lossless hop",
              inLean: "Nat → Int (Int.ofNat)",
              familiar: "Widening conversion"
            },
            {
              realLife: "Blocked lossy cast",
              inLean: "Int → Nat rejected",
              familiar: "No silent sign truncation"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Test Safe vs Lossy Adapters",
            caption:
              "Test the Coe socket! Lossless widening Nat → Int is built in, while lossy Int → Nat and unrequested Bool → Nat are blocked safely.",
            durationMs: 2800,
            highlightCode:
              "def asInt (n : Nat) : Int := n  -- inserts ↑n via Coe Nat Int\nexample : asInt 7 = 7 := rfl",
            leanCheck:
              "def asIntOop1 (n : Nat) : Int := n\nexample : asIntOop1 7 = 7 := rfl",
            funTip:
              "Because Coe is just a type class, Lean refuses lossy conversions like Int → Nat by default — negatives can never silently wrap around!",
            visual: {
              template: "adapter-socket",
              socketName: "Coe Search",
              socketSignature: "Coe α β",
              callExample: "Expected β, got α",
              adapters: [
                {
                  id: "oc-1",
                  typeName: "Nat → Int",
                  instanceName: "Int.ofNat",
                  behavior: "Lossless widening",
                  sampleResult: "↑7 : Int",
                  available: true,
                  selected: true
                },
                {
                  id: "oc-2",
                  typeName: "Int → Nat",
                  behavior: "Negatives would lose sign!",
                  sampleResult: "Blocked (lossy!)",
                  available: false
                },
                {
                  id: "oc-3",
                  typeName: "Bool → Nat",
                  behavior: "No default JS-style cast",
                  sampleResult: "Not registered",
                  available: false
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Custom DTO Coercion Gate",
            caption:
              "Scan three conversions at the compiler gate! Registered widening and custom local instance : Coe Points Nat pass cleanly, while unregistered lossy casts are rejected.",
            durationMs: 2800,
            highlightCode:
              "structure Points where\n  val : Nat\nlocal instance : Coe Points Nat where\n  coe p := p.val\nexample : (Points.mk 8 : Nat) = 8 := rfl",
            leanCheck:
              "structure PointsO2 where\n  val : Nat\nlocal instance : Coe PointsO2 Nat where\n  coe p := p.val\nexample : (PointsO2.mk 8 : Nat) = 8 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "OPT-IN COERCION GATE",
              gateRule: "Only explicitly registered Coe instances may auto-convert!",
              scannerLabel: "Coe Registry",
              visitors: [
                {
                  id: "coo-v1",
                  name: "Nat → Int",
                  badge: "Built-in Coe",
                  pass: true,
                  verdict: "Widening Allowed!",
                  reason: "Int.ofNat embeds every Nat into Int with zero information loss."
                },
                {
                  id: "coo-v2",
                  name: "Int → Nat",
                  badge: "Lossy cast",
                  pass: false,
                  verdict: "Blocked: Lossy!",
                  reason: "Negative integers cannot convert safely to Nat — must handle explicitly!"
                },
                {
                  id: "coo-v3",
                  name: "Points → Nat",
                  badge: "local instance",
                  pass: true,
                  verdict: "Custom DTO OK!",
                  reason: "Our local instance : Coe Points Nat unwraps p.val cleanly and safely."
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "o3",
            stepBadge: "3. Watch Elaboration Insert ↑",
            caption:
              "Step through the lens to see what ((3 : Nat) : Int) + (-1) elaborates to: Lean inserts Int.ofNat 3 explicitly and checks 2 = 2 by rfl!",
            durationMs: 2800,
            highlightCode:
              "example : ((3 : Nat) : Int) + (-1) = 2 := rfl",
            leanCheck:
              "example : ((3 : Nat) : Int) + (-1) = 2 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "ELABORATOR INSERTING ↑",
              steps: [
                {
                  id: "coo-r1",
                  actionLabel: "Source expr",
                  ruleNote: "3 has type Nat, while + (-1) expects Int.",
                  beforeExpr: "(",
                  focusExpr: "(3 : Nat) : Int",
                  afterExpr: ") + (-1)",
                  status: "start",
                  selected: true
                },
                {
                  id: "coo-r2",
                  actionLabel: "Synthesize Coe",
                  ruleNote: "Type-class search finds Coe Nat Int and inserts Int.ofNat 3.",
                  beforeExpr: "",
                  focusExpr: "Int.ofNat 3",
                  afterExpr: " + (-1)",
                  status: "rewriting"
                },
                {
                  id: "coo-r3",
                  actionLabel: "Evaluate (rfl)",
                  ruleNote: "3 + (-1) reduces directly to 2 — verified by rfl!",
                  beforeExpr: "Int.ofNat 3 + (-1) = ",
                  focusExpr: "2",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Three Coercion Classes (Coe, CoeSort, CoeFun) Powered by TC Synthesis",
        takeaway:
          "Haskell avoids implicit coercions; Lean tames them cleanly by routing value→value (Coe), value→Type (CoeSort), and value→function (CoeFun) through standard type-class synthesis during elaboration!",
        analogy: {
          world: "Unified Type-Class Coercion Triad",
          setting:
            "One type-class mechanism powers all three shapes of coercion: Coe lifts values, CoeSort turns bundled algebraic structs into their carrier Type, and CoeFun makes structs directly callable!",
          icon: "socket",
          bridge: [
            {
              realLife: "Value → Value",
              inLean: "Coe α β",
              familiar: "Auto-inserted lift"
            },
            {
              realLife: "Value → Type / Sort",
              inLean: "CoeSort α Type",
              familiar: "Carrier projection"
            },
            {
              realLife: "Value → Function",
              inLean: "CoeFun α (fun _ => β → γ)",
              familiar: "Callable record"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Compare Coe, CoeSort & CoeFun",
            caption:
              "Dial across all three coercion classes! Notice how local instance : CoeFun Adder lets you call (Adder.mk 3) 4 = 7 directly like a function!",
            durationMs: 2900,
            highlightCode:
              "structure Adder where\n  delta : Nat\nlocal instance : CoeFun Adder (fun _ => Nat → Nat) where\n  coe a x := x + a.delta\nexample : (Adder.mk 3) 4 = 7 := rfl",
            leanCheck:
              "structure AdderF1 where\n  delta : Nat\nlocal instance : CoeFun AdderF1 (fun _ => Nat → Nat) where\n  coe a x := x + a.delta\nexample : (AdderF1.mk 3) 4 = 7 := rfl",
            funTip:
              "Coercions NEVER guess blindly — Lean only triggers CoeT synthesis when BOTH the actual type and expected type are known!",
            visual: {
              template: "dependent-dial",
              title: "THREE COERCION TYPE CLASSES",
              signature: "Coe / CoeSort / CoeFun",
              inputParam: "Class",
              cases: [
                {
                  id: "fc-1",
                  inputValue: "Coe α β",
                  inputBadge: "Val → Val",
                  resultingType: "β (value)",
                  sampleOutput: "(4 : Nat) : Int",
                  note: "Converts a value of type α when expected type β is known.",
                  role: "type",
                  selected: true
                },
                {
                  id: "fc-2",
                  inputValue: "CoeSort α Type",
                  inputBadge: "Val → Type",
                  resultingType: "Carrier Type",
                  sampleOutput: "(x : BoxType)",
                  note: "Lets a bundled record be used directly in a type annotation!",
                  role: "prop"
                },
                {
                  id: "fc-3",
                  inputValue: "CoeFun α γ",
                  inputBadge: "Val → Fn",
                  resultingType: "Callable fn",
                  sampleOutput: "(Adder.mk 3) 4",
                  note: "Lets any structure be applied to arguments like an ordinary function!",
                  role: "value"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Mismatch Recovery Socket",
            caption:
              "Click through the elaborator hook CoeT α x β! Cheap O(1) lossless lifts like Nat → Int fire automatically, while O(n) copies like List → Array stay explicit.",
            durationMs: 2800,
            highlightCode:
              "def x : Int := (4 : Nat)\nexample : x = 4 := rfl",
            leanCheck:
              "def xFp2 : Int := (4 : Nat)\nexample : xFp2 = 4 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "CoeT α x β",
              socketSignature: "Elaborator mismatch hook",
              callExample: "Mismatch recovery",
              adapters: [
                {
                  id: "fc-a",
                  typeName: "Nat → Int",
                  instanceName: "Coe Nat Int",
                  behavior: "Int.ofNat",
                  sampleResult: "4 ⟹ ↑4 : Int",
                  available: true,
                  selected: true
                },
                {
                  id: "fc-b",
                  typeName: "List → Array",
                  behavior: "O(n) copy — stays explicit!",
                  sampleResult: "Use .toArray",
                  available: false
                },
                {
                  id: "fc-c",
                  typeName: "BoxType → Type",
                  instanceName: "CoeSort",
                  behavior: "Projects b.carrier",
                  sampleResult: "x : BoxType.mk Nat",
                  available: true
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. CoeSort Carrier Struct",
            caption:
              "Dispense all three coercion kinds from the vending machine — including CoeSort allowing (BoxType.mk Nat) to stand directly as the type of 42!",
            durationMs: 2800,
            highlightCode:
              "structure BoxType where\n  carrier : Type\nlocal instance : CoeSort BoxType Type where\n  coe b := b.carrier\ndef sampleVal : (BoxType.mk Nat) := 42\nexample : sampleVal = 42 := rfl",
            leanCheck:
              "structure BoxTypeF3 where\n  carrier : Type\nlocal instance : CoeSort BoxTypeF3 Type where\n  coe b := b.carrier\ndef sampleValF3 : (BoxTypeF3.mk Nat) := 42\nexample : sampleValF3 = 42 := rfl",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "COERCION CLASS DISPATCHER",
              machineLabel: "Coe / CoeSort / CoeFun",
              slots: [
                {
                  id: "cf-vm1",
                  coinLabel: "Coe",
                  coinType: "4 : Nat",
                  outputLabel: "↑4 : Int",
                  outputType: "Int",
                  chuteShape: "box",
                  note: "Value coercion lifts Nat into Int via Int.ofNat."
                },
                {
                  id: "cf-vm2",
                  coinLabel: "Sort",
                  coinType: "BoxType",
                  outputLabel: "Nat (Type)",
                  outputType: "Type",
                  chuteShape: "gem",
                  note: "CoeSort extracts b.carrier so BoxType.mk Nat works in type position!"
                },
                {
                  id: "cf-vm3",
                  coinLabel: "Fun",
                  coinType: "Adder 3",
                  outputLabel: "(· + 3)",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "CoeFun turns Adder.mk 3 into a callable function applied to 4!"
                }
              ],
              activeSlot: 1,
              hint: "Click Coe, Sort, or Fun to see what each coercion class dispenses!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "TC Coercion Hierarchy (Coe → CoeTC → CoeT) vs Coq Coercion",
        takeaway:
          "Rather than maintaining a separate coercion graph like Coq, Lean layers single-hop Coe, cycle-safe transitive CoeTC, and value-dependent CoeDep/CoeT onto tabled type-class search — elaborating ↑n into ordinary kernel terms.",
        analogy: {
          world: "Layered Type-Class Coercion Stack",
          setting:
            "Every coercion in Lean resolves through the standard tabled TC stack (Coe → CoeTC → CoeDep → CoeT) and elaborates into a plain function call like Int.ofNat n — zero special kernel rules!",
          icon: "socket",
          bridge: [
            {
              realLife: "Single-hop step",
              inLean: "Coe α β",
              familiar: "Coq Coercion f : A >-> B"
            },
            {
              realLife: "Transitive chaining",
              inLean: "CoeTC α β",
              familiar: "Cycle-safe multi-hop path"
            },
            {
              realLife: "Kernel transparency",
              inLean: "↑2 ≡ Int.ofNat 2",
              familiar: "Zero special kernel rules"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Coercion Synthesis Socket",
            caption:
              "Click through the three TC coercion interfaces! Users register single-hop Coe instances, while Lean's elaborator queries CoeT to chain transitive hops safely.",
            durationMs: 2800,
            highlightCode:
              "example (n : Nat) : (n : Int) + 0 = n := Int.add_zero n",
            leanCheck:
              "example (n : Nat) : (n : Int) + 0 = n := Int.add_zero n",
            funTip:
              "In proofs, ↑n is just ordinary function application (Int.ofNat n), so rfl and simp reason about coercions with zero extra kernel rules!",
            visual: {
              template: "adapter-socket",
              socketName: "CoeT α x β",
              socketSignature: "Type-class hierarchy",
              callExample: "↑n : Int",
              adapters: [
                {
                  id: "pc-1",
                  typeName: "Coe α β",
                  instanceName: "Single hop",
                  behavior: "User-defined step",
                  sampleResult: "Nat → Int",
                  available: true,
                  selected: true
                },
                {
                  id: "pc-2",
                  typeName: "CoeTC α β",
                  instanceName: "Transitive",
                  behavior: "Chains multi-hop paths",
                  sampleResult: "EvenNat → Nat → Int",
                  available: true
                },
                {
                  id: "pc-3",
                  typeName: "CoeDep α x β",
                  instanceName: "Value-dep",
                  behavior: "Depends on specific x",
                  sampleResult: "Tailored per term",
                  available: true
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Elaborate ↑2 → Int.ofNat 2",
            caption:
              "Step through coercion elaboration! Surface notation ((2 : Nat) : Int) elaborates to Int.ofNat 2, which holds definitionally by rfl.",
            durationMs: 2800,
            highlightCode:
              "example : ((2 : Nat) : Int) = Int.ofNat 2 := rfl",
            leanCheck:
              "example : ((2 : Nat) : Int) = Int.ofNat 2 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "COERCION ELABORATION",
              steps: [
                {
                  id: "pco1",
                  actionLabel: "Surface term",
                  ruleNote: "Expected Int, given 2 : Nat — triggers CoeT synthesis.",
                  beforeExpr: "(",
                  focusExpr: "2 : Nat",
                  afterExpr: " : Int)",
                  status: "start",
                  selected: true
                },
                {
                  id: "pco2",
                  actionLabel: "Kernel term",
                  ruleNote: "Elaborator inserts Int.ofNat 2 — ordinary kernel application, proved by rfl!",
                  beforeExpr: "",
                  focusExpr: "Int.ofNat 2",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Peel the TC Hierarchy Layers",
            caption:
              "Peel all four coercion layers! Registering just Coe EvenNat Nat lets CoeTC chain EvenNat → Nat → Int automatically with zero extra instances!",
            durationMs: 2900,
            highlightCode:
              "structure EvenNat where\n  val : Nat\nlocal instance : Coe EvenNat Nat where\n  coe e := e.val\nexample (e : EvenNat) : (e : Int) = Int.ofNat e.val := rfl",
            leanCheck:
              "structure EvenNatP3 where\n  val : Nat\nlocal instance : Coe EvenNatP3 Nat where\n  coe e := e.val\nexample (e : EvenNatP3) : (e : Int) = Int.ofNat e.val := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "effect-layers",
              title: "TC COERCION SYNTHESIS STACK",
              subtitle: "Click any tier to trace Coe → CoeTC → CoeDep → CoeT!",
              items: [
                {
                  id: "cp-l1",
                  label: "1. Coe α β",
                  detail:
                    "User-registered single hop (like local instance : Coe EvenNat Nat).",
                  badge: "Single hop",
                  active: true
                },
                {
                  id: "cp-l2",
                  label: "2. CoeTC α β",
                  detail:
                    "Cycle-safe transitive closure automatically chaining EvenNat → Nat → Int!",
                  badge: "Transitive"
                },
                {
                  id: "cp-l3",
                  label: "3. CoeDep α x β",
                  detail:
                    "Supports coercions that inspect the specific value x being converted.",
                  badge: "Dependent"
                },
                {
                  id: "cp-l4",
                  label: "4. CoeT α x β",
                  detail:
                    "Top elaborator entry point synthesizing the final plain kernel term!",
                  badge: "Entry hook"
                }
              ],
              hint: "Click each layer of Lean's TC coercion stack!"
            }
          }
        ]
      }
    }
  },

  /* 14. Axioms and Computation — Quotients (Quot r & Quot.lift / Quot.sound) */
  {
    id: "tpil4-dense-quotients",
    conceptTag: "Quotients (Quot r)",
    summary:
      "A quotient Quot r glues matching twins together (like 1/2 and 2/4) into ONE equal value — and any function reading it must prove it treats glued twins identically (Quot.lift)!",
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
        title: "Gluing Matching Twins Into One Equal Value (1/2 = 2/4!)",
        takeaway:
          "As plain numbers, 2 and 4 are different. Drop them into a 'same-evenness' glue bucket (Quot), and Quot.sound makes them TRULY EQUAL — so any function reading the bucket must pass a fairness bouncer!",
        analogy: {
          world: "The Twin-Gluing Bucket & Fairness Bouncer",
          setting:
            "As plain pairs, (1, 2) and (2, 4) look different — just like 2 and 4 are different numbers. Drop them into a glue bucket (Quot), and Quot.sound makes them genuinely EQUAL — so any reader must give the exact same answer for both twins!",
          icon: "scale",
          bridge: [
            { realLife: "Drop into glue bucket", inLean: "Quot.mk mod2Rel 2" },
            { realLife: "Declare twins equal", inLean: "Quot.sound" },
            { realLife: "Fairness-checked reader", inLean: "Quot.lift f fairProof" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Glue 2 & 4 on the Scale",
            caption:
              "Click through the steps on the scale! In plain Nat, 2 ≠ 4; once dropped into our same-evenness glue bucket (mod2Rel), Quot.sound balances Quot.mk 2 = Quot.mk 4!",
            durationMs: 3000,
            highlightCode:
              "def mod2Rel (a b : Nat) : Prop := a % 2 = b % 2\nexample : Quot.mk mod2Rel 2 = Quot.mk mod2Rel 4 :=\n  Quot.sound rfl",
            leanCheck:
              "def mod2RelB1 (a b : Nat) : Prop := a % 2 = b % 2\nexample : Quot.mk mod2RelB1 2 = Quot.mk mod2RelB1 4 := Quot.sound rfl",
            funTip:
              "This exact gluing trick is how Lean builds Fractions (1/2 = 2/4) and Unordered Sets ({1, 2} = {2, 1})!",
            visual: {
              template: "balance-scale",
              title: "GLUING TWINS WITH QUOT.SOUND",
              leftPan: { label: "Bucket Item A", expr: "Quot.mk 2", badge: "2 % 2 = 0" },
              rightPan: { label: "Bucket Item B", expr: "Quot.mk 4", badge: "4 % 2 = 0" },
              initialTilt: "left",
              steps: [
                {
                  id: "qb-s1",
                  buttonLabel: "1. Plain Nat: 2 ≠ 4",
                  leftExpr: "2 : Nat",
                  rightExpr: "4 : Nat",
                  tilt: "left",
                  rule: "Different raw numbers",
                  note: "Outside the glue bucket, 2 and 4 are obviously different numbers!"
                },
                {
                  id: "qb-s2",
                  buttonLabel: "2. Check evenness",
                  leftExpr: "2 % 2 = 0",
                  rightExpr: "4 % 2 = 0",
                  tilt: "right",
                  rule: "mod2Rel 2 4 holds!",
                  note: "Both 2 and 4 leave remainder 0 when divided by 2 — they are matching twins!"
                },
                {
                  id: "qb-s3",
                  buttonLabel: "3. Apply Quot.sound",
                  leftExpr: "Quot.mk 2",
                  rightExpr: "Quot.mk 4",
                  tilt: "balanced",
                  rule: "Quot.sound rfl ✓",
                  note: "Inside the glue bucket, Quot.sound makes mk 2 and mk 4 TRULY EQUAL!"
                }
              ],
              stamp: "mk 2 = mk 4 ✓"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Pass the Fairness Bouncer",
            caption:
              "Scan three reader functions at the fairness gate! Since 2 and 4 are glued equal, isEven and lastBit pass (same answer for both), while addOne gets blocked (3 ≠ 5)!",
            durationMs: 2900,
            highlightCode:
              "def isEvenQ : Quot mod2Rel → Bool :=\n  Quot.lift (fun n => n % 2 == 0) (fun _ _ h => by dsimp [mod2Rel] at h; simp [h])\nexample : isEvenQ (Quot.mk _ 4) = true := rfl",
            leanCheck:
              "def mod2RelB2 (a b : Nat) : Prop := a % 2 = b % 2\ndef isEvenQB2 : Quot mod2RelB2 → Bool := Quot.lift (fun n => n % 2 == 0) (fun _ _ h => by dsimp [mod2RelB2] at h; simp [h])\nexample : isEvenQB2 (Quot.mk _ 4) = true := rfl",
            visual: {
              template: "bouncer-gate",
              title: "THE FAIRNESS BOUNCER (Quot.lift)",
              gateRule: "Must return the EXACT SAME answer for glued twins (2 and 4)!",
              scannerLabel: "Fairness Check",
              visitors: [
                {
                  id: "qb-v1",
                  name: "isEven",
                  badge: "n % 2 == 0",
                  pass: true,
                  verdict: "Fair Reader OK!",
                  reason: "Returns true for BOTH 2 and 4 — respects our glue rule cleanly!"
                },
                {
                  id: "qb-v2",
                  name: "addOne (+ 1)",
                  badge: "3 vs 5!",
                  pass: false,
                  verdict: "Unfair Split!",
                  reason: "Gives 3 for 2 and 5 for 4 — equal inputs can NEVER give unequal answers!"
                },
                {
                  id: "qb-v3",
                  name: "lastBit",
                  badge: "n % 2",
                  pass: true,
                  verdict: "Twins Match (0)!",
                  reason: "Returns 0 for BOTH 2 and 4 (and 1 for both 1 and 3) — passes!"
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "b3",
            stepBadge: "3. Test Readers in the Sorter",
            caption:
              "Drop both readers into the Quot.lift shape sorter! Only functions that prove fairness fit into the bucket reader slot.",
            durationMs: 2800,
            highlightCode:
              "def parityBit : Quot mod2Rel → Nat :=\n  Quot.lift (· % 2) (fun _ _ h => h)\nexample : parityBit (Quot.mk _ 2) = parityBit (Quot.mk _ 4) := rfl",
            leanCheck:
              "def mod2RelB3 (a b : Nat) : Prop := a % 2 = b % 2\ndef parityBitB3 : Quot mod2RelB3 → Nat := Quot.lift (· % 2) (fun _ _ h => h)\nexample : parityBitB3 (Quot.mk _ 2) = parityBitB3 (Quot.mk _ 4) := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "Fair Reader for mod2Rel",
              slotShape: "hex",
              slotType: "Quot mod2Rel → Out",
              slotHint: "Only fair functions that match on glued twins may enter!",
              role: "proof",
              promptHint: "Click each reader to test the fairness slot!",
              pegs: [
                {
                  id: "qf-ok",
                  label: "n % 2",
                  typeName: "Fair on mod 2",
                  fits: true,
                  reaction: "Gives 0 for BOTH 2 and 4 — ACCEPTED by Quot.lift!",
                  selected: true
                },
                {
                  id: "qf-bad",
                  label: "n + 1",
                  typeName: "Splits twins",
                  fits: false,
                  reaction: "BONK! 2 + 1 = 3 ≠ 4 + 1 = 5 for equal glued inputs — REJECTED!"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compiler-Enforced .equals() Invariant: Zero Representation Leaks!",
        takeaway:
          "In Java or TypeScript, new Frac(1,2).equals(new Frac(2,4)) is true, yet .numerator still leaks 1 !== 2! Lean's Quot.lift blocks every representation-leaking getter at compile time.",
        analogy: {
          world: "Representation-Proof API Bouncer",
          setting:
            "With Quot, encapsulation is not a code-review guideline — it is a compiler-verified theorem on every public method, forbidding raw internal getters that disagree on equivalent instances!",
          icon: "scanner",
          bridge: [
            {
              realLife: "True equality (not bool)",
              inLean: "Quot.sound : r a b → mk a = mk b",
              familiar: "Stronger than .equals()"
            },
            {
              realLife: "Leak-proof getter",
              inLean: "Quot.lift f respectProof",
              familiar: "Enforced encapsulation"
            },
            {
              realLife: "Blocked raw field access",
              inLean: "fun n => n fails proof",
              familiar: "No .numerator leak"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. API Boundary Bouncer",
            caption:
              "Scan three public methods at the Quot.lift boundary! parityBit and isOdd are invariant across equal representations (1 ≈ 3), whereas rawValue leaks 1 ≠ 3 and is blocked!",
            durationMs: 2900,
            highlightCode:
              "def sameParity (a b : Nat) : Prop := a % 2 = b % 2\nexample : Quot.mk sameParity 1 = Quot.mk sameParity 3 := Quot.sound rfl",
            leanCheck:
              "def sameParityO1 (a b : Nat) : Prop := a % 2 = b % 2\nexample : Quot.mk sameParityO1 1 = Quot.mk sameParityO1 3 := Quot.sound rfl",
            funTip:
              "With Quot, encapsulation isn't a code-review convention — it's a mathematical theorem checked on every single public method!",
            visual: {
              template: "bouncer-gate",
              title: "REPRESENTATION-PROOF API GATE",
              gateRule: "Does public method f satisfy f(a) = f(b) whenever a ≈ b?",
              scannerLabel: "API Invariant",
              visitors: [
                {
                  id: "qo-v1",
                  name: "parityBit",
                  badge: "n % 2",
                  pass: true,
                  verdict: "Invariant Getter OK!",
                  reason: "1 % 2 = 3 % 2 = 1 — safe to expose on Quot sameParity!"
                },
                {
                  id: "qo-v2",
                  name: "rawValue (n)",
                  badge: "Leaks 1 ≠ 3!",
                  pass: false,
                  verdict: "Encapsulation Leak!",
                  reason: "Exposing internal representative n breaks 1 = 3 — rejected at compile time!"
                },
                {
                  id: "qo-v3",
                  name: "isOdd",
                  badge: "n % 2 == 1",
                  pass: true,
                  verdict: "Safe Public API!",
                  reason: "Returns true for every odd representative — zero representation leak!"
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "o2",
            stepBadge: "2. Test Methods in the Sorter",
            caption:
              "Drop candidate methods into the Quot.lift API slot: parityBit passes with a 1-line respect proof, while raw n bonks immediately.",
            durationMs: 2800,
            highlightCode:
              "def parityBit : Quot sameParity → Nat :=\n  Quot.lift (· % 2) (fun _ _ h => h)\nexample : parityBit (Quot.mk _ 5) = 1 := rfl",
            leanCheck:
              "def sameParityO2 (a b : Nat) : Prop := a % 2 = b % 2\ndef parityBitO2 : Quot sameParityO2 → Nat := Quot.lift (· % 2) (fun _ _ h => h)\nexample : parityBitO2 (Quot.mk _ 5) = 1 := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "Quot.lift API Boundary",
              slotShape: "hex",
              slotType: "Respects Equivalence",
              slotHint: "Does f a = f b whenever sameParity a b?",
              role: "proof",
              pegs: [
                {
                  id: "oq-ok",
                  label: "n % 2",
                  typeName: "Well-defined",
                  fits: true,
                  reaction: "1 % 2 = 3 % 2 — safe to expose through Quot.lift!",
                  selected: true
                },
                {
                  id: "oq-bad",
                  label: "raw n",
                  typeName: "Leaks rep",
                  fits: false,
                  reaction: "1 ≠ 3 — blocked at compile time by Quot.lift!"
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Real Equality on the Scale",
            caption:
              "Because Quot.sound produces real Leibniz equality (=), any property P holding for Quot.mk _ 1 transports directly to Quot.mk _ 3!",
            durationMs: 2800,
            highlightCode:
              "example (P : Quot sameParity → Prop) (h : P (Quot.mk _ 1)) : P (Quot.mk _ 3) :=\n  have eq : Quot.mk sameParity 1 = Quot.mk sameParity 3 := Quot.sound rfl\n  eq ▸ h",
            leanCheck:
              "def sameParityO3 (a b : Nat) : Prop := a % 2 = b % 2\nexample (P : Quot sameParityO3 → Prop) (h : P (Quot.mk _ 1)) : P (Quot.mk _ 3) :=\n  have eq : Quot.mk sameParityO3 1 = Quot.mk sameParityO3 3 := Quot.sound rfl\n  eq ▸ h",
            visual: {
              template: "balance-scale",
              title: "TRUE LEIBNIZ EQUALITY",
              leftPan: { label: "Rep 1", expr: "Quot.mk _ 1", badge: "Odd" },
              rightPan: { label: "Rep 3", expr: "Quot.mk _ 3", badge: "Odd" },
              initialTilt: "left",
              steps: [
                {
                  id: "qo-b1",
                  buttonLabel: "1. Check sameParity 1 3",
                  leftExpr: "1 % 2 = 1",
                  rightExpr: "3 % 2 = 1",
                  tilt: "left",
                  rule: "rfl proves sameParity 1 3",
                  note: "Both representatives satisfy the equivalence relation."
                },
                {
                  id: "qo-b2",
                  buttonLabel: "2. Apply Quot.sound",
                  leftExpr: "Quot.mk _ 1",
                  rightExpr: "Quot.mk _ 3",
                  tilt: "balanced",
                  rule: "Real Eq (=), not Bool!",
                  note: "Indistinguishable to EVERY predicate P : Quot sameParity → Prop!"
                }
              ],
              stamp: "Leibniz Equal ✓"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Zero-Allocation Quotient Types With Definitional β-Reduction",
        takeaway:
          "Unlike smart constructors that re-normalize on every operation, Lean's Quot.mk r a compiles to bare a at runtime (zero boxing!) while Quot.lift f h (Quot.mk r a) reduces DEFINITIONALLY to f a via rfl!",
        analogy: {
          world: "Erased Quotient Wrapper & β-Quot Scale",
          setting:
            "Quot.mk r is completely erased at runtime like Haskell's newtype, yet in the kernel Quot.lift f h (Quot.mk r a) ≡ f a computes definitionally by rfl!",
          icon: "scale",
          bridge: [
            {
              realLife: "Zero-overhead constructor",
              inLean: "Quot.mk r a",
              familiar: "Erased newtype at runtime"
            },
            {
              realLife: "Definitional β-rule",
              inLean: "Quot.lift f h (mk a) ≡ f a",
              familiar: "Holds by rfl!"
            },
            {
              realLife: "Respect homomorphism",
              inLean: "∀ a b, r a b → f a = f b",
              familiar: "Well-defined morphism"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Watch Kernel β-Quot Reduce",
            caption:
              "Step through the kernel computation rule! Applying parityQ (Quot.lift (· % 2) ...) to Quot.mk _ 7 reduces straight to 7 % 2 = 1 by rfl!",
            durationMs: 2800,
            highlightCode:
              "def parityQ : Quot (fun a b : Nat => a % 2 = b % 2) → Nat :=\n  Quot.lift (· % 2) (fun _ _ h => h)\nexample : parityQ (Quot.mk _ 7) = 1 := rfl",
            leanCheck:
              "def parityQF1 : Quot (fun a b : Nat => a % 2 = b % 2) → Nat := Quot.lift (· % 2) (fun _ _ h => h)\nexample : parityQF1 (Quot.mk _ 7) = 1 := rfl",
            funTip:
              "Because Quot.mk is erased at runtime, lifting a function over a Quotient has ZERO runtime boxing or normalization penalty!",
            visual: {
              template: "rewrite-lens",
              title: "QUOTIENT COMPUTATION RULE (β-QUOT)",
              steps: [
                {
                  id: "fq0",
                  actionLabel: "Applied lift",
                  ruleNote: "Quot.lift applied directly to Quot.mk triggers kernel β-quot!",
                  beforeExpr: "",
                  focusExpr: "Quot.lift f h (Quot.mk r 7)",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "fq1",
                  actionLabel: "Kernel β-quot",
                  ruleNote: "Reduces definitionally to f 7 = 7 % 2 = 1 — closed by rfl!",
                  beforeExpr: "",
                  focusExpr: "f 7 = 1",
                  afterExpr: " ✓",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. β-Quot Definitional Scale",
            caption:
              "Weigh Quot.lift f h (Quot.mk r a) against f a for ANY α, β, r, f, h: they are definitionally equal by rfl in Lean's kernel!",
            durationMs: 2800,
            highlightCode:
              "example (α β : Type) (r : α → α → Prop) (f : α → β)\n  (h : ∀ a b, r a b → f a = f b) (a : α) :\n  Quot.lift f h (Quot.mk r a) = f a := rfl",
            leanCheck:
              "example (α β : Type) (r : α → α → Prop) (f : α → β) (h : ∀ a b, r a b → f a = f b) (a : α) : Quot.lift f h (Quot.mk r a) = f a := rfl",
            visual: {
              template: "balance-scale",
              title: "DEFINITIONAL BETA-QUOT RULE",
              leftPan: { label: "Lifted Call", expr: "lift f h (mk a)", badge: "β-quot" },
              rightPan: { label: "Direct Call", expr: "f a", badge: "Reduced" },
              initialTilt: "left",
              steps: [
                {
                  id: "qf-b1",
                  buttonLabel: "1. Match lift on mk",
                  leftExpr: "lift f h (mk a)",
                  rightExpr: "f a",
                  tilt: "left",
                  rule: "Kernel inspects Quot.mk",
                  note: "Kernel detects Quot.lift applied to a Quot.mk constructor."
                },
                {
                  id: "qf-b2",
                  buttonLabel: "2. Fire β-quot (rfl)",
                  leftExpr: "f a",
                  rightExpr: "f a",
                  tilt: "balanced",
                  rule: "≡ rfl (Zero runtime wrapper!)",
                  note: "Proof argument h is erased and lift f h (mk a) reduces definitionally to f a!"
                }
              ],
              stamp: "≡ rfl (β-quot)"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Homomorphism Gate",
            caption:
              "Test three candidate functions at the homomorphism gate! Both (· % 2) and constant (fun _ => 0) respect mod 2 and pass Quot.lift, while (· * 2) fails!",
            durationMs: 2800,
            highlightCode:
              "def constQ : Quot (fun a b : Nat => a % 2 = b % 2) → Nat :=\n  Quot.lift (fun _ => 0) (fun _ _ _ => rfl)\nexample : constQ (Quot.mk _ 9) = 0 := rfl",
            leanCheck:
              "def constQF3 : Quot (fun a b : Nat => a % 2 = b % 2) → Nat := Quot.lift (fun _ => 0) (fun _ _ _ => rfl)\nexample : constQF3 (Quot.mk _ 9) = 0 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "WELL-DEFINED HOMOMORPHISM GATE",
              gateRule: "Does f satisfy ∀ a b, a % 2 = b % 2 → f a = f b?",
              scannerLabel: "Morphism Check",
              visitors: [
                {
                  id: "qf-v1",
                  name: "fun n => n % 2",
                  badge: "Parity map",
                  pass: true,
                  verdict: "Homomorphism OK!",
                  reason: "Hypothesis h : a % 2 = b % 2 IS directly the required proof f a = f b!"
                },
                {
                  id: "qf-v2",
                  name: "fun n => n * 2",
                  badge: "2*1 ≠ 2*3",
                  pass: false,
                  verdict: "Breaks Relation!",
                  reason: "Maps equivalent 1 and 3 to 2 and 6 — cannot lift over mod 2!"
                },
                {
                  id: "qf-v3",
                  name: "fun _ => 0",
                  badge: "Constant 0",
                  pass: true,
                  verdict: "Trivially Fair!",
                  reason: "Constant functions map every input to 0 — respects any relation by rfl!"
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Native Kernel Quot + Quot.sound vs Coq Setoids (Plus funext!)",
        takeaway:
          "Instead of Coq's setoid rewriting and Proper morphisms, Lean installs Quot, Quot.mk, Quot.lift, Quot.ind, and Quot.sound directly in the kernel — producing real Eq equality and even deriving funext!",
        analogy: {
          world: "Kernel Quotient Primitives (No Setoid Proper!)",
          setting:
            "Because Quot.sound produces real Leibniz equality (=), standard rw works out of the box with zero Coq Proper instances — and remarkably, Lean proves function extensionality (funext) directly from Quot.sound!",
          icon: "scale",
          bridge: [
            {
              realLife: "Real Leibniz equality",
              inLean: "Quot.sound : r a b → mk a = mk b",
              familiar: "Direct rw (no Coq Proper!)"
            },
            {
              realLife: "Definitional computation",
              inLean: "Quot.lift f h (mk a) ≡ f a",
              familiar: "Kernel β-quot rule"
            },
            {
              realLife: "Surprising corollary",
              inLean: "Quot.sound ⊢ funext",
              familiar: "Funext is a theorem in Lean!"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Direct rw Via Quot.sound",
            caption:
              "Step through the tactic quest! rw [← Quot.sound h] rewrites P (Quot.mk r b) straight to P (Quot.mk r a) using plain Leibniz equality — zero Proper boilerplate!",
            durationMs: 2900,
            highlightCode:
              "example (α : Type) (r : α → α → Prop) (a b : α) (h : r a b)\n  (P : Quot r → Prop) (pa : P (Quot.mk r a)) : P (Quot.mk r b) := by\n  rw [← Quot.sound h]; exact pa",
            leanCheck:
              "example (α : Type) (r : α → α → Prop) (a b : α) (h : r a b) (P : Quot r → Prop) (pa : P (Quot.mk r a)) : P (Quot.mk r b) := by\n  rw [← Quot.sound h]; exact pa",
            funTip:
              "Surprising Lean kernel fact: function extensionality (funext) is NOT a separate axiom — Lean proves funext directly from Quot.sound!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "DIRECT RW WITH ZERO PROPER INSTANCES",
              scenes: [
                {
                  id: "qp-q1",
                  triggerLabel: "1. Start Goal",
                  focusedExpr: "⊢ P (Quot.mk r b)",
                  contextItems: [
                    { name: "h", value: "r a b", visible: true, highlight: true },
                    { name: "pa", value: "P (Quot.mk r a)", visible: true }
                  ],
                  goalOrResult: "P (Quot.mk r b)",
                  note: "We know r a b and P (Quot.mk r a) — zero Proper instances declared for P!"
                },
                {
                  id: "qp-q2",
                  triggerLabel: "2. rw [← Quot.sound h]",
                  focusedExpr: "mk r a = mk r b",
                  contextItems: [
                    { name: "Quot.sound h", value: "mk r a = mk r b", visible: true, highlight: true },
                    { name: "pa", value: "P (Quot.mk r a)", visible: true }
                  ],
                  goalOrResult: "P (Quot.mk r a)",
                  note: "Quot.sound yields real Eq, so ordinary rw works on ANY predicate P!"
                },
                {
                  id: "qp-q3",
                  triggerLabel: "3. exact pa",
                  focusedExpr: "exact pa",
                  contextItems: [
                    { name: "pa", value: "P (Quot.mk r a) ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "0 goals — QED ✓",
                  note: "exact pa closes the goal immediately — no setoid machinery needed!"
                }
              ],
              initialScene: 0,
              hint: "Advance through rw [← Quot.sound h] and exact pa!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Definitional β-Quot Scale",
            caption:
              "Balance Quot.lift (· % 2) h (Quot.mk _ 6) against 0 on the scale: kernel β-quot reduces it to 6 % 2 = 0 definitionally by rfl!",
            durationMs: 2800,
            highlightCode:
              "example : Quot.lift (· % 2) (fun _ _ (h : _ % 2 = _ % 2) => h) (Quot.mk _ 6) = 0 := rfl",
            leanCheck:
              "example : Quot.lift (· % 2) (fun _ _ (h : _ % 2 = _ % 2) => h) (Quot.mk _ 6) = 0 := rfl",
            visual: {
              template: "balance-scale",
              title: "KERNEL BETA-QUOT COMPUTATION",
              leftPan: { label: "Quot.lift", expr: "lift %2 (mk 6)", badge: "LHS" },
              rightPan: { label: "Value", expr: "0", badge: "RHS" },
              initialTilt: "left",
              steps: [
                {
                  id: "qp-b1",
                  buttonLabel: "1. Kernel β-quot",
                  leftExpr: "6 % 2",
                  rightExpr: "0",
                  tilt: "left",
                  rule: "lift f h (mk 6) ≡ f 6",
                  note: "Kernel β-quot rule strips lift/mk definitionally."
                },
                {
                  id: "qp-b2",
                  buttonLabel: "2. Reduce 6 % 2",
                  leftExpr: "0",
                  rightExpr: "0",
                  tilt: "balanced",
                  rule: "Definitional rfl ✓",
                  note: "6 % 2 reduces to 0 — proved in one word by rfl!"
                }
              ],
              stamp: "≡ rfl"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Inspect the 4 Kernel Constants",
            caption:
              "Dial through Quot.mk, Quot.lift, Quot.ind, and Quot.sound — the four kernel primitives powering Quotient, Setoid, and even funext!",
            durationMs: 2800,
            highlightCode:
              "example (α : Type) (r : α → α → Prop) (P : Quot r → Prop)\n  (h : ∀ a, P (Quot.mk r a)) (q : Quot r) : P q :=\n  Quot.ind h q",
            leanCheck:
              "example (α : Type) (r : α → α → Prop) (P : Quot r → Prop) (h : ∀ a, P (Quot.mk r a)) (q : Quot r) : P q := Quot.ind h q",
            visual: {
              template: "dependent-dial",
              title: "THE 4 KERNEL QUOT CONSTANTS",
              signature: "Quot.mk / lift / ind / sound",
              inputParam: "Constant",
              cases: [
                {
                  id: "qp-d1",
                  inputValue: "Quot.mk",
                  inputBadge: "Intro",
                  resultingType: "α → Quot r",
                  sampleOutput: "Erased at run",
                  note: "Canonical projection into the quotient — zero runtime allocation.",
                  role: "value",
                  selected: true
                },
                {
                  id: "qp-d2",
                  inputValue: "Quot.lift",
                  inputBadge: "Elim",
                  resultingType: "Quot r → β",
                  sampleOutput: "Has β-quot rule",
                  note: "Lifts respect-preserving functions; reduces definitionally on Quot.mk!",
                  role: "type"
                },
                {
                  id: "qp-d3",
                  inputValue: "Quot.ind",
                  inputBadge: "Prop ind",
                  resultingType: "∀ q, P q",
                  sampleOutput: "Quot.ind h q",
                  note: "Proves any Prop predicate P q by proving P (Quot.mk r a) for all a.",
                  role: "proof"
                },
                {
                  id: "qp-d4",
                  inputValue: "Quot.sound",
                  inputBadge: "Axiom",
                  resultingType: "r a b → mk a=mk b",
                  sampleOutput: "Derives funext!",
                  note: "Single kernel quotient axiom — also implies function extensionality!",
                  role: "prop"
                }
              ]
            }
          }
        ]
      }
    }
  }
];
