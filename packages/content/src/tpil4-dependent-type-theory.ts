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
        analogy: {
          world: "Wooden Shape-Sorter Toy Box",
          setting:
            "Every toy piece has one exact shape, and each wooden cutout only welcomes matching pieces.",
          icon: "toybox",
          bridge: [
            { realLife: "Round number hole", inLean: "Nat" },
            { realLife: "Switch peg", inLean: "Bool" },
            { realLife: "Machine cutout", inLean: "Nat → Nat" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Try clicking the pegs below! Only pegs shaped like Nat (0, 1, 2, ...) drop cleanly into the Nat hole — words and true/false switches bonk right off!",
            durationMs: 3000,
            highlightCode: "42 : Nat   |   true : Bool   |   \"hi\" : String",
            leanCheck: "#check (42 : Nat)\n#check (true : Bool)\n#check (\"hi\" : String)",
            funTip: "Tap any peg chip below to test Lean's shape checker yourself!",
            visual: {
              template: "shape-sorter",
              slotTitle: "Nat Slot",
              slotShape: "circle",
              slotType: "Nat",
              slotHint: "Whole numbers 0, 1, 2, ...",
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
                  reaction: "Bonk! true is a Bool switch, not a Nat — Lean catches this immediately!"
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
                  reaction: "Click! Lean's Nat never runs out of digits — even 10 ^ 50 fits!"
                }
              ],
              promptHint: "Tap any peg to test if it fits the Nat slot:"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Everyday Picture",
            caption:
              "Even an unfinished sum like x + 0 already wears the Nat shape tag before you ever choose a number for x!",
            durationMs: 2800,
            highlightCode: "x + 0 : Nat",
            leanCheck: "example (x : Nat) : Nat := x + 0",
            funTip: "Read the single colon : out loud as 'has the shape' or 'belongs to'.",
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
              callout: "Whole expressions inherit a guaranteed shape before running!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Machines wear exact shape tags too! A machine that takes a Nat in and gives a Nat back has the shape Nat → Nat.",
            durationMs: 2800,
            highlightCode: "def doubleNat : Nat → Nat := fun n => n * 2",
            leanCheck: "def doubleNat : Nat → Nat := fun n => n * 2\n#check doubleNat",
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
                  reaction: "Bonk! Outputs a Bool switch, not a Nat!"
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
        title: "No any, No null, No Integer Overflow",
        takeaway:
          "Think of Lean's colon annotation like strict TypeScript or Java types, enforced on every expression with arbitrary-precision unsigned Nat and zero escape hatches.",
        analogy: {
          world: "Strict Static Type Gate (Zero any / Zero null)",
          setting:
            "A compiler checkpoint inspects every value and callback before a single byte executes.",
          icon: "scanner",
          bridge: [
            { realLife: "Type annotation", inLean: "x : Nat", familiar: "const x: bigint" },
            { realLife: "No overflow", inLean: "Nat", familiar: "BigInteger >= 0" },
            { realLife: "First-class fn", inLean: "Nat → Nat", familiar: "Function<A, B>" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Core Mental Model",
            caption:
              "Scan each expression at the compile-time gate: arbitrary-precision Nat and typed lambdas pass, while null and untyped casts are rejected outright.",
            durationMs: 2800,
            highlightCode: "def mOop : Nat := 42\n#check mOop",
            leanCheck: "def mOop : Nat := 42\n#check mOop",
            funTip: "Lean has no null, no any, and no silent 64-bit integer wraparound on Nat!",
            visual: {
              template: "bouncer-gate",
              title: "Compile-Time Type Gate",
              gateRule: "Every expression must carry a verified static type with zero escape hatches",
              scannerLabel: "Type Scanner",
              visitors: [
                {
                  id: "v42",
                  name: "42 : Nat",
                  badge: "Nat",
                  pass: true,
                  verdict: "Accepted",
                  reason: "Matches Nat cleanly with arbitrary-precision GMP storage at runtime."
                },
                {
                  id: "vnull",
                  name: "null",
                  badge: "Missing",
                  pass: false,
                  verdict: "Rejected",
                  reason: "Lean has no null reference — optional values must use Option Nat explicitly."
                },
                {
                  id: "vany",
                  name: "\"42\" as any",
                  badge: "String",
                  pass: false,
                  verdict: "Blocked",
                  reason: "Zero any escape hatch — String can never masquerade as Nat."
                },
                {
                  id: "vfn",
                  name: "fun n => n + 1",
                  badge: "Nat → Nat",
                  pass: true,
                  verdict: "Verified",
                  reason: "First-class function values carry exact arrow types without wrapper classes."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Side-by-Side",
            caption:
              "Compare Java or TypeScript annotations with Lean: functions are not methods trapped inside a class, and Nat behaves like an unbounded BigInteger >= 0.",
            durationMs: 2800,
            highlightCode: "def incOop : Nat → Nat := fun n => n + 1",
            leanCheck: "def incOop : Nat → Nat := fun n => n + 1\nexample : incOop 41 = 42 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4",
              fromCode: "const x: bigint = 42n;\nconst f: (n: bigint) => bigint = n => n + 1n;",
              toCode: "def x : Nat := 42\ndef f : Nat → Nat := fun n => n + 1",
              mappings: [
                { fromTerm: "bigint (>= 0)", toTerm: "Nat", note: "Arbitrary-precision unsigned int", active: true },
                { fromTerm: "Function<A, B>", toTerm: "A → B", note: "First-class arrow type", active: true }
              ],
              insightBanner: "Values, functions, types, and proofs all obey one uniform expr : Type rule."
            }
          },
          {
            id: "o3",
            stepBadge: "3. Interactive Lab",
            caption:
              "Test candidate callbacks against the Nat → Nat slot: Lean rejects wrong return types or bare numbers before compilation finishes.",
            durationMs: 2800,
            highlightCode: "example : (fun n : Nat => n + 1) 5 = 6 := rfl",
            leanCheck: "example : (fun n : Nat => n + 1) 5 = 6 := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "Callback Slot",
              slotShape: "hex",
              slotType: "Nat → Nat",
              slotHint: "Requires Nat parameter and Nat return",
              role: "type",
              pegs: [
                {
                  id: "inc",
                  label: "fun n => n + 1",
                  typeName: "Nat → Nat",
                  fits: true,
                  reaction: "Exact signature match — accepted with zero wrapper boilerplate!",
                  selected: true
                },
                {
                  id: "pred",
                  label: "fun n => n == 0",
                  typeName: "Nat → Bool",
                  fits: false,
                  reaction: "Return type mismatch: expected Nat, found Bool."
                },
                {
                  id: "num",
                  label: "42",
                  typeName: "Nat",
                  fits: false,
                  reaction: "Type mismatch: 42 is a scalar Nat, not a callable Nat → Nat."
                }
              ],
              promptHint: "Test which callbacks satisfy the Nat → Nat signature:"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Single Colon, Total Core, Unbounded Nat",
        takeaway:
          "Lean flips Haskell's colon convention — single colon means 'has type' — and every well-typed term in the core denotes a total, strict value with zero bottom.",
        analogy: {
          world: "Single-Colon Total Type Sorter",
          setting:
            "Every expression drops into one exact total type slot, with Peano semantics backed by GMP speed.",
          icon: "toybox",
          bridge: [
            { realLife: "Type judgment", inLean: "x : Nat", familiar: "x :: Natural" },
            { realLife: "Total value", inLean: "Nat.succ", familiar: "No undefined" },
            { realLife: "Big unsigned", inLean: "Nat", familiar: "Peano + GMP" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Try sorting values into the Nat slot: both Peano constructors like Nat.succ 0 and huge literals like 10 ^ 50 inhabit the same Nat type.",
            durationMs: 2800,
            highlightCode: "example (x : Nat) : Nat := x + 0",
            leanCheck: "example (x : Nat) : Nat := x + 0",
            funTip: "Syntax swap alert: Lean writes x : Nat for types and x :: xs for list cons!",
            visual: {
              template: "shape-sorter",
              slotTitle: "Total Nat Slot",
              slotShape: "circle",
              slotType: "Nat",
              slotHint: "Peano inductive with GMP runtime",
              role: "type",
              pegs: [
                {
                  id: "succ",
                  label: "Nat.succ 0",
                  typeName: "Nat",
                  fits: true,
                  reaction: "Valid Peano constructor of Nat (equals 1).",
                  selected: true
                },
                {
                  id: "pow",
                  label: "10 ^ 50",
                  typeName: "Nat",
                  fits: true,
                  reaction: "Compiled to GMP bigint — fast and arbitrary-precision!"
                },
                {
                  id: "str",
                  label: "\"hi\"",
                  typeName: "String",
                  fits: false,
                  reaction: "Rejected: String cannot unify with Nat."
                },
                {
                  id: "fls",
                  label: "false",
                  typeName: "Bool",
                  fits: false,
                  reaction: "Rejected: Bool is disjoint from Nat."
                }
              ],
              promptHint: "Test terms against Lean's Nat type:"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Syntax Bridge",
            caption:
              "Compare Haskell and Lean side by side: double-colon :: and single-colon : trade places, while Natural becomes built-in Nat.",
            durationMs: 2800,
            highlightCode: "#check (Nat.succ : Nat → Nat)",
            leanCheck: "#check (Nat.succ : Nat → Nat)\nexample : Nat.succ 2 = 3 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell",
              toLang: "Lean 4",
              fromCode: "x :: Natural\nf :: Natural -> Natural",
              toCode: "x : Nat\nf : Nat → Nat",
              mappings: [
                { fromTerm: "::", toTerm: ":", note: "Single colon is the typing judgment", active: true },
                { fromTerm: "Natural", toTerm: "Nat", note: "Inductive in logic, GMP at runtime", active: true }
              ],
              insightBanner: "Strict call-by-value evaluation + total kernel means no bottom inhabitants."
            }
          },
          {
            id: "f3",
            stepBadge: "3. Total Gate",
            caption:
              "Unlike Haskell's undefined or diverging terms, Lean's kernel gate admits only terminating, well-typed expressions.",
            durationMs: 2800,
            highlightCode: "def dblFp (n : Nat) : Nat := n + n\nexample : dblFp 6 = 12 := rfl",
            leanCheck: "def dblFp (n : Nat) : Nat := n + n\nexample : dblFp 6 = 12 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Total Kernel Gate",
              gateRule: "Accept total well-typed terms; reject bottom and type mismatches",
              scannerLabel: "Totality Check",
              visitors: [
                {
                  id: "dbl",
                  name: "dblFp : Nat→Nat",
                  badge: "Total Fn",
                  pass: true,
                  verdict: "Admitted",
                  reason: "Well-typed and guaranteed to terminate on every Nat input."
                },
                {
                  id: "undef",
                  name: "undefined",
                  badge: "Bottom ⊥",
                  pass: false,
                  verdict: "Denied",
                  reason: "Uninhabited bottom values would break logical soundness."
                },
                {
                  id: "bad",
                  name: "\"text\" : Nat",
                  badge: "Mismatch",
                  pass: false,
                  verdict: "Refused",
                  reason: "String does not match expected type Nat."
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "CIC Typing Judgments and GMP-Backed Nat",
        takeaway:
          "Just as in Coq and Agda, every term obeys Γ ⊢ e : τ up to definitional equality, while Nat pairs Peano inductive axioms with native GMP literals.",
        analogy: {
          world: "CIC Typing Judgment Gate (Γ ⊢ e : τ)",
          setting:
            "Every raw term passes a single uniform typing judgment before Prop or tactics ever enter the picture.",
          icon: "scanner",
          bridge: [
            { realLife: "Typing rule", inLean: "Γ ⊢ e : τ", familiar: "Coq Check / :" },
            { realLife: "Fast unary Nat", inLean: "Nat", familiar: "Coq nat + GMP" },
            { realLife: "Meta query", inLean: "#check", familiar: "Coq Check" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Core Judgment",
            caption:
              "Inspect candidate judgments at the kernel gate: Γ ⊢ e : τ validates data, big literals, and lambdas uniformly while rejecting ill-typed terms.",
            durationMs: 2800,
            highlightCode: "example (x : Nat) : Nat := x + 0",
            leanCheck: "example (x : Nat) : Nat := x + 0",
            funTip: "No N/Z binary boilerplate needed — 1000000 : Nat elaborates and reduces via GMP!",
            visual: {
              template: "bouncer-gate",
              title: "CIC Kernel Typing Gate",
              gateRule: "Verify Γ ⊢ e : τ up to definitional conversion",
              scannerLabel: "Kernel Checker",
              visitors: [
                {
                  id: "sum",
                  name: "x + 0 : Nat",
                  badge: "Γ ⊢ Nat",
                  pass: true,
                  verdict: "Derivable",
                  reason: "Under x : Nat, Nat.add x 0 has unique type Nat."
                },
                {
                  id: "big",
                  name: "1000000 : Nat",
                  badge: "GMP Nat",
                  pass: true,
                  verdict: "Accepted",
                  reason: "Kernel represents Nat literals with GMP bigints instead of 10^6 succ nodes."
                },
                {
                  id: "bad",
                  name: "\"hi\" : Nat",
                  badge: "String",
                  pass: false,
                  verdict: "Invalid",
                  reason: "String is not definitionally convertible to Nat."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Prover Bridge",
            caption:
              "Compare Coq and Agda syntax with Lean 4: meta-commands begin with #, and Nat avoids the classic unary performance cliff.",
            durationMs: 2800,
            highlightCode: "#check (1000000 : Nat)\n#check (fun n : Nat => n + 0)",
            leanCheck: "#check (1000000 : Nat)\n#check (fun n : Nat => n + 0)",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq / Agda",
              toLang: "Lean 4",
              fromCode: "Check (x + 0) : nat.  (* unary in kernel *)",
              toCode: "#check (x + 0 : Nat)  -- unary logic + GMP",
              mappings: [
                { fromTerm: "Check", toTerm: "#check", note: "Meta-commands begin with #", active: true },
                { fromTerm: "nat (unary)", toTerm: "Nat", note: "Peano induction + GMP arithmetic", active: true }
              ],
              insightBanner: "One typing judgment covers scalars, Π-types, and soon Prop proofs."
            }
          },
          {
            id: "p3",
            stepBadge: "3. Kernel Check",
            caption:
              "Test function judgments in the Nat → Nat slot: non-dependent arrows are simply the base case of dependent Π-types.",
            durationMs: 2600,
            highlightCode: "example : (fun n : Nat => n + 0) 7 = 7 := rfl",
            leanCheck: "example : (fun n : Nat => n + 0) 7 = 7 := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "Judgment Slot",
              slotShape: "hex",
              slotType: "Nat → Nat",
              slotHint: "Non-dependent arrow in Type 0",
              role: "type",
              pegs: [
                {
                  id: "id0",
                  label: "fun n => n + 0",
                  typeName: "Nat → Nat",
                  fits: true,
                  reaction: "Well-typed arrow term; applying to 7 reduces to 7 by rfl.",
                  selected: true
                },
                {
                  id: "prop",
                  label: "2 + 2 = 4",
                  typeName: "Prop",
                  fits: false,
                  reaction: "Lives in Prop (Sort 0), not Nat → Nat."
                },
                {
                  id: "lit",
                  label: "7",
                  typeName: "Nat",
                  fits: false,
                  reaction: "Ground Nat term, not a function type."
                }
              ],
              promptHint: "Test candidate terms against Γ ⊢ e : Nat → Nat:"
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
      fallbackIndex: 4
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Two Super-Bricks: Vending Machines & Lunchboxes",
        takeaway:
          "From any two types a and b, Lean lets you snap together a vending machine (a → b) or a two-slot lunchbox (a × b) — and nest them as deep as you like!",
        analogy: {
          world: "Snack Vending Machines & Two-Slot Lunchboxes",
          setting:
            "Start with simple pieces, then wire them into coin-fed machines or twin-compartment boxes.",
          icon: "vending",
          bridge: [
            { realLife: "Vending machine", inLean: "Nat → Bool" },
            { realLife: "Two-slot lunchbox", inLean: "Nat × Bool" },
            { realLife: "Combined machine", inLean: "(Nat×Bool) → Str" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Start with two basic building blocks: Nat (whole numbers) and Bool (true/false switches). Every bigger type is snapped together from pieces like these.",
            durationMs: 2500,
            highlightCode: "#check (Nat : Type)\n#check (Bool : Type)",
            leanCheck: "#check (Nat : Type)\n#check (Bool : Type)",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "a", label: "Nat", typeBadge: "Piece A", role: "type", highlight: true },
                { id: "b", label: "Bool", typeBadge: "Piece B", role: "type", highlight: true }
              ],
              callout: "Two simple pieces ready to wire with → or pack with ×!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Wire Nat and Bool with an arrow (Nat → Bool) to build a vending machine! Click any number coin below to see which true/false switch drops out.",
            durationMs: 2900,
            highlightCode: "def isZeroB : Nat → Bool := fun n => n == 0",
            leanCheck: "def isZeroB : Nat → Bool := fun n => n == 0\nexample : isZeroB 0 = true := rfl",
            funTip: "Read a → b as a machine taking an a coin in and dropping a b prize out!",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "Machine Type: Nat → Bool",
              machineLabel: "isZero : Nat → Bool",
              slots: [
                {
                  id: "s0",
                  coinLabel: "0",
                  coinType: "Nat",
                  outputLabel: "true",
                  outputType: "Bool",
                  chuteShape: "gem",
                  note: "Drop coin 0 in — 0 equals 0, so the machine dispenses true!"
                },
                {
                  id: "s7",
                  coinLabel: "7",
                  coinType: "Nat",
                  outputLabel: "false",
                  outputType: "Bool",
                  chuteShape: "box",
                  note: "Drop coin 7 in — 7 is not 0, so it dispenses false!"
                },
                {
                  id: "s42",
                  coinLabel: "42",
                  coinType: "Nat",
                  outputLabel: "false",
                  outputType: "Bool",
                  chuteShape: "box",
                  note: "Drop coin 42 in — every non-zero Nat dispenses false!"
                }
              ],
              activeSlot: 0,
              hint: "Click a coin slot to test the Nat → Bool machine"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Snap Nat and Bool together with × to make a two-slot lunchbox (Nat × Bool) — and feed whole lunchboxes into another machine! Try the inputs below.",
            durationMs: 2900,
            highlightCode: "def lunchboxB : Nat × Bool := (7, true)",
            leanCheck: "def lunchboxB : Nat × Bool := (7, true)\nexample : lunchboxB.1 = 7 ∧ lunchboxB.2 = true := ⟨rfl, rfl⟩",
            visual: {
              template: "function-pipe",
              machineName: "describe",
              machineSignature: "(Nat × Bool) → String",
              input: { label: "(7, true)", type: "Nat × Bool", stage: "inside" },
              stages: [{ label: "unpack .1 & .2", sublabel: "label lunchbox", active: true, role: "type" }],
              output: { label: "\"7:true\"", type: "String", visible: true, role: "value" },
              interactiveInputs: [
                { label: "(0, true)", result: "\"0:true\"", note: "Slot 1 is 0, slot 2 is true!" },
                { label: "(7, false)", result: "\"7:false\"", note: "Slot 1 is 7, slot 2 is false!" },
                { label: "(42, true)", result: "\"42:true\"", note: "Pairs travel cleanly into any arrow!" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Zero-Boilerplate Pipelines and Inline Tuples",
        takeaway:
          "a → b replaces Function<A, B> and a × b replaces a Pair<A, B> DTO record — directly inside Lean's type algebra with zero wrapper classes.",
        analogy: {
          world: "Zero-Boilerplate Pipelines & Inline Tuples",
          setting:
            "Compose callables and immutable pairs inline instead of defining throwaway DTO interfaces.",
          icon: "kitchen",
          bridge: [
            { realLife: "Function type", inLean: "a → b", familiar: "Function<A, B>" },
            { realLife: "Pair type", inLean: "a × b", familiar: "record Pair<A,B>" },
            { realLife: "Nested mapper", inLean: "(Nat×Bool)→Str", familiar: "DTO-free map" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Lab",
            caption:
              "Feed inline Nat × Bool pairs straight into describe : (Nat × Bool) → String — no Pair class declaration or functional interface needed.",
            durationMs: 2800,
            highlightCode: "def describeOop : (Nat × Bool) → String :=\n  fun (n, b) => s!\"{n}:{b}\"",
            leanCheck: "def describeOop : (Nat × Bool) → String := fun (n, b) => s!\"{n}:{b}\"\nexample : describeOop (7, true) = \"7:true\" := rfl",
            funTip: "Inline × and → eliminate endless PairDTO and BiFunction wrapper boilerplate!",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "DTO-Free Pair Mapper",
              machineLabel: "(Nat × Bool) → String",
              slots: [
                {
                  id: "p1",
                  coinLabel: "7,T",
                  coinType: "Nat × Bool",
                  outputLabel: "\"7:true\"",
                  outputType: "String",
                  chuteShape: "ticket",
                  note: "Tuple (7, true) unpacks directly inside fun (n, b) => ..."
                },
                {
                  id: "p2",
                  coinLabel: "0,F",
                  coinType: "Nat × Bool",
                  outputLabel: "\"0:false\"",
                  outputType: "String",
                  chuteShape: "ticket",
                  note: "Tuple (0, false) formats cleanly with zero intermediate objects."
                },
                {
                  id: "p3",
                  coinLabel: "42,T",
                  coinType: "Nat × Bool",
                  outputLabel: "\"42:true\"",
                  outputType: "String",
                  chuteShape: "ticket",
                  note: "Any (Nat × Bool) pair maps deterministically to a String."
                }
              ],
              activeSlot: 0,
              hint: "Click a tuple input to run describeOop"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Pipeline View",
            caption:
              "Click each station in the assembly line to trace how a pair builds, unpacks via .1 and .2, and formats into a String.",
            durationMs: 2800,
            highlightCode: "#check (Nat → Bool)\n#check (Nat × Bool)",
            leanCheck: "#check (Nat → Bool)\n#check (Nat × Bool)",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "Composite Type Pipeline",
              stations: [
                {
                  id: "st1",
                  label: "Pack Pair",
                  item: "(7, true)",
                  status: "ok",
                  note: "Builds an inline value of type Nat × Bool with zero class boilerplate."
                },
                {
                  id: "st2",
                  label: "Project",
                  item: "p.1 & p.2",
                  status: "ok",
                  note: "Dot projections p.1 : Nat and p.2 : Bool read both slots cleanly."
                },
                {
                  id: "st3",
                  label: "Format Out",
                  item: "\"7:true\"",
                  status: "ok",
                  note: "Arrow type (Nat × Bool) → String guarantees the exact output type."
                }
              ],
              interactiveStep: 0,
              hint: "Click any station to inspect the pipeline stage"
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare Java or TypeScript wrapper declarations against Lean's algebraic type constructors → and ×.",
            durationMs: 2800,
            highlightCode: "def swapOop (p : Nat × Bool) : Bool × Nat :=\n  (p.2, p.1)",
            leanCheck: "def swapOop (p : Nat × Bool) : Bool × Nat := (p.2, p.1)\nexample : swapOop (3, true) = (true, 3) := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4",
              fromCode: "interface Function<A, B> { B apply(A a); }\nrecord Pair<A, B>(A first, B second) {}",
              toCode: "a → b\na × b",
              mappings: [
                { fromTerm: "Function<A, B>", toTerm: "a → b", note: "Built-in function arrow", active: true },
                { fromTerm: "Pair<A, B>", toTerm: "a × b", note: "Built-in product tuple", active: true }
              ],
              insightBanner: "Types compose like algebra — no throwaway DTO classes needed."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Curried Exponentials (→) and Products (Prod)",
        takeaway:
          "Lean's arrow a → b is right-associative (curried) just like Haskell, and a × b is clean notation for Prod a b.",
        analogy: {
          world: "Curried Machine Dispenser & Algebraic Product",
          setting:
            "Dropping one argument into a multi-arg arrow dispenses a brand-new specialized machine!",
          icon: "vending",
          bridge: [
            { realLife: "Curried arrow", inLean: "Nat → Nat → Nat", familiar: "a -> b -> c" },
            { realLife: "Product sugar", inLean: "a × b", familiar: "Prod a b" },
            { realLife: "Partial apply", inLean: "Nat.add 3", familiar: "(+ 3)" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Watch currying in action! Nat.add : Nat → (Nat → Nat) takes a single Nat coin and dispenses a brand-new Nat → Nat mini-machine.",
            durationMs: 2900,
            highlightCode: "example : (Nat × Bool) = Prod Nat Bool := rfl",
            leanCheck: "example : (Nat × Bool) = Prod Nat Bool := rfl",
            funTip: "Arrows group to the right: Nat → Nat → Nat is literally Nat → (Nat → Nat)!",
            visual: {
              template: "vending-machine",
              mode: "curry",
              title: "Curried Dispenser: Nat → (Nat → Nat)",
              machineLabel: "Nat.add (Curried)",
              slots: [
                {
                  id: "c3",
                  coinLabel: "3",
                  coinType: "Nat",
                  outputLabel: "fun y=>3+y",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "Partially applying Nat.add to 3 dispenses the add-3 mini-machine!"
                },
                {
                  id: "c10",
                  coinLabel: "10",
                  coinType: "Nat",
                  outputLabel: "fun y=>10+y",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "Dropping 10 dispenses a specialized add-10 function waiting for y."
                },
                {
                  id: "c0",
                  coinLabel: "0",
                  coinType: "Nat",
                  outputLabel: "fun y=>0+y",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "Dropping 0 yields the add-0 machine — every coin spawns a function!"
                }
              ],
              activeSlot: 0,
              hint: "Click a first argument to dispense a curried mini-machine"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Feed the Result",
            caption:
              "Now feed a second Nat into the dispensed machine Nat.add 3 : Nat → Nat — click inputs below to evaluate it.",
            durationMs: 2800,
            highlightCode: "def addThreeFp : Nat → Nat := Nat.add 3\nexample : addThreeFp 4 = 7 := rfl",
            leanCheck: "def addThreeFp : Nat → Nat := Nat.add 3\nexample : addThreeFp 4 = 7 := rfl",
            visual: {
              template: "function-pipe",
              machineName: "Nat.add 3",
              machineSignature: "Nat → Nat",
              input: { label: "4", type: "Nat", stage: "inside" },
              stages: [{ label: "3 + y", sublabel: "bound x = 3", active: true, role: "type" }],
              output: { label: "7", type: "Nat", visible: true, role: "value" },
              nestedMachineNote: "Created by partially applying Nat.add to 3!",
              interactiveInputs: [
                { label: "0", result: "3", note: "addThreeFp 0 = 3" },
                { label: "4", result: "7", note: "addThreeFp 4 = 7" },
                { label: "9", result: "12", note: "addThreeFp 9 = 12" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Lean's a × b is syntax sugar for Prod a b (just like OCaml's a * b or Haskell's (a, b)), with Prod.fst / .1 and Prod.snd / .2.",
            durationMs: 2600,
            highlightCode: "example : Prod.fst (7, true) = 7 := rfl",
            leanCheck: "example : Prod.fst (7, true) = 7 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell / OCaml",
              toLang: "Lean 4",
              fromCode: "a -> b\n(a, b)   -- or a * b in OCaml",
              toCode: "a → b\na × b    -- Prod a b",
              mappings: [
                { fromTerm: "a -> b", toTerm: "a → b", note: "Right-associative exponential", active: true },
                { fromTerm: "(a, b) / a * b", toTerm: "a × b", note: "Desugars directly to Prod a b", active: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Computational Arrows and Products Before Prop Twins",
        takeaway:
          "Lean separates computational products (a × b : Type) from logical conjunction (p ∧ q : Prop), though both share identical introduction and projection structure.",
        analogy: {
          world: "Computational → and × Before Prop Twins",
          setting:
            "Every data constructor in Type foreshadows its exact logical twin in Prop.",
          icon: "vending",
          bridge: [
            { realLife: "Non-dep arrow", inLean: "a → b", familiar: "Coq A -> B" },
            { realLife: "Data product", inLean: "a × b (Prod)", familiar: "Coq A * B" },
            { realLife: "Projections", inLean: "p.1 / p.2", familiar: "fst / snd" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Interactive Lab",
            caption:
              "Prod is built straight into Lean's Init Prelude with (m, b) constructors and .1 / .2 projections. Click pair inputs below to watch projections swap components.",
            durationMs: 2800,
            highlightCode: "example (a b : Type) : (a × b) = Prod a b := rfl",
            leanCheck: "example (a b : Type) : (a × b) = Prod a b := rfl",
            funTip: "Unlike Agda stdlib, Prod (×) and projections .1 / .2 are built right into Init!",
            visual: {
              template: "function-pipe",
              machineName: "Prod.swap",
              machineSignature: "Nat × Bool → Bool × Nat",
              input: { label: "(5, false)", type: "Nat × Bool", stage: "inside" },
              stages: [{ label: "(p.2, p.1)", sublabel: "project & pack", active: true, role: "type" }],
              output: { label: "(false, 5)", type: "Bool × Nat", visible: true, role: "value" },
              interactiveInputs: [
                { label: "(0, true)", result: "(true, 0)", note: "p.1 = 0, p.2 = true swapped cleanly." },
                { label: "(5, false)", result: "(false, 5)", note: "p.1 = 5, p.2 = false swapped cleanly." },
                { label: "(9, true)", result: "(true, 9)", note: "Built-in projections avoid stdlib imports." }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Constructor Machine",
            caption:
              "Prod.mk pairs any two values into Prod Nat Bool, with definitional computation rules (m, b).1 ≡ m and (m, b).2 ≡ b.",
            durationMs: 2800,
            highlightCode: "example (m : Nat) (b : Bool) :\n  (m, b).1 = m ∧ (m, b).2 = b := ⟨rfl, rfl⟩",
            leanCheck: "example (m : Nat) (b : Bool) : (m, b).1 = m ∧ (m, b).2 = b := ⟨rfl, rfl⟩",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "Prod.mk Pair Builder",
              machineLabel: "Prod.mk : Nat→Bool→×",
              slots: [
                {
                  id: "pm1",
                  coinLabel: "1,T",
                  coinType: "Nat, Bool",
                  outputLabel: "(1, true)",
                  outputType: "Nat × Bool",
                  chuteShape: "capsule",
                  note: "Projections reduce by rfl: (1, true).1 = 1 and (1, true).2 = true."
                },
                {
                  id: "pm2",
                  coinLabel: "4,F",
                  coinType: "Nat, Bool",
                  outputLabel: "(4, false)",
                  outputType: "Nat × Bool",
                  chuteShape: "capsule",
                  note: "Prod.mk 4 false is definitionally equal to (4, false)."
                },
                {
                  id: "pm3",
                  coinLabel: "9,T",
                  coinType: "Nat, Bool",
                  outputLabel: "(9, true)",
                  outputType: "Nat × Bool",
                  chuteShape: "capsule",
                  note: "Eta law holds definitionally for Prod structures: (p.1, p.2) = p by rfl."
                }
              ],
              activeSlot: 0,
              hint: "Select inputs to construct a Prod capsule"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Curry-Howard Mirror",
            caption:
              "Simple type formers in Type (a → b, a × b) mirror their propositional twins in Prop (p → q, p ∧ q) — the backbone of Chapter 3.",
            durationMs: 2700,
            highlightCode: "example (α β : Type) (p : α × β) :\n  (p.1, p.2) = p := rfl",
            leanCheck: "example (α β : Type) (p : α × β) : (p.1, p.2) = p := rfl",
            visual: {
              template: "curry-howard",
              leftTitle: "Type (Data)",
              rightTitle: "Prop (Ch. 3 Logic)",
              rows: [
                { leftCode: "a → b", leftLabel: "Function type", rightCode: "p → q", rightLabel: "Implication", active: true },
                { leftCode: "a × b", leftLabel: "Prod a b", rightCode: "p ∧ q", rightLabel: "And p q", active: true }
              ],
              bridgeLabel: "Identical intro/elim algebra across Type and Prop",
              unified: true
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
      "In Lean, types like Nat and Bool are ordinary values whose own type is Type.",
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
        title: "Blueprints Are Real Objects You Can Pass Around!",
        takeaway:
          "In Lean, a type like Nat is not an invisible rule off to the side — it is a real blueprint sitting on the Type shelf that you can hand straight into a machine!",
        analogy: {
          world: "The Blueprint Factory",
          setting:
            "Every finished item comes from a blueprint, and blueprints themselves sit on a shelf called Type so machines can build new blueprints.",
          icon: "parcel",
          bridge: [
            { realLife: "Blueprint shelf", inLean: "Type" },
            { realLife: "One blueprint", inLean: "Nat : Type" },
            { realLife: "Blueprint maker", inLean: "List : Type → Type" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Normally, 5 sits inside the Nat box. In Lean, the Nat blueprint itself is ALSO a real object sitting on the bigger shelf called Type!",
            durationMs: 2700,
            highlightCode: "#check (5 : Nat)\n#check (Nat : Type)",
            leanCheck: "#check (5 : Nat)\n#check (Nat : Type)",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "natBox",
                  label: "Nat",
                  typeBadge: "Blueprint",
                  role: "value",
                  nested: [{ label: "5", typeBadge: "Number", role: "value" }]
                },
                {
                  id: "typeShelf",
                  label: "Type",
                  typeBadge: "Blueprint Shelf",
                  role: "type",
                  highlight: true,
                  nested: [
                    { label: "Nat", role: "value" },
                    { label: "Bool", role: "value" },
                    { label: "String", role: "value" }
                  ]
                }
              ],
              arrows: [{ from: "natBox", to: "typeShelf", label: "sits on" }],
              callout: "Blueprints are real items you can store and pass around!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Turn the dial below! Feed any blueprint (Nat, Bool, or String) into List : Type → Type and watch Lean build a brand-new list blueprint on the spot!",
            durationMs: 2900,
            highlightCode: "def listBlueprint (α : Type) : Type := List α",
            leanCheck: "def listBlueprint (α : Type) : Type := List α\nexample : listBlueprint Nat = List Nat := rfl",
            funTip: "Because Nat is a real value on the Type shelf, List is just a normal function!",
            visual: {
              template: "dependent-dial",
              title: "Blueprint Maker: List α",
              signature: "List : Type → Type",
              inputParam: "α : Type",
              promptHint: "Turn the dial to feed a blueprint into List:",
              cases: [
                {
                  id: "cNat",
                  inputValue: "Nat",
                  inputBadge: "Type",
                  resultingType: "List Nat",
                  sampleOutput: "[1, 2, 3]",
                  note: "Feed the Nat blueprint in — get a blueprint for lists of numbers!",
                  role: "type",
                  selected: true
                },
                {
                  id: "cBool",
                  inputValue: "Bool",
                  inputBadge: "Type",
                  resultingType: "List Bool",
                  sampleOutput: "[true, false]",
                  note: "Feed Bool in — get a blueprint for lists of true/false switches!",
                  role: "value"
                },
                {
                  id: "cStr",
                  inputValue: "String",
                  inputBadge: "Type",
                  resultingType: "List String",
                  sampleOutput: "[\"hi\", \"yo\"]",
                  note: "Feed String in — get a blueprint for lists of words!",
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Try another blueprint vending machine: Option : Type → Type wraps any blueprint into a maybe-empty box!",
            durationMs: 2800,
            highlightCode: "#check (Option Nat : Type)\nexample : (some 5 : Option Nat) = some 5 := rfl",
            leanCheck: "#check (Option Nat : Type)\nexample : (some 5 : Option Nat) = some 5 := rfl",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "Option Blueprint Machine",
              machineLabel: "Option : Type → Type",
              slots: [
                {
                  id: "oNat",
                  coinLabel: "Nat",
                  coinType: "Type",
                  outputLabel: "Option Nat",
                  outputType: "Type",
                  chuteShape: "box",
                  note: "Option Nat holds either some 5 or none!"
                },
                {
                  id: "oBool",
                  coinLabel: "Bool",
                  coinType: "Type",
                  outputLabel: "Option Bool",
                  outputType: "Type",
                  chuteShape: "capsule",
                  note: "Option Bool holds some true, some false, or none!"
                },
                {
                  id: "oStr",
                  coinLabel: "Str",
                  coinType: "Type",
                  outputLabel: "Option Str",
                  outputType: "Type",
                  chuteShape: "ticket",
                  note: "Option String safely represents optional text with zero surprises!"
                }
              ],
              activeSlot: 0,
              hint: "Click a blueprint coin to build an Option blueprint"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Generics Without Angle-Bracket Walls",
        takeaway:
          "Instead of a separate erased <T> generic meta-language, types in Lean are ordinary function parameters — so even an if-statement on a Bool can return different types!",
        analogy: {
          world: "Generics Without Angle-Bracket Walls",
          setting:
            "Remove the glass wall between runtime arguments and <T> type parameters: one function syntax handles both.",
          icon: "vending",
          bridge: [
            { realLife: "Type parameter", inLean: "(α : Type)", familiar: "<T> generic" },
            { realLife: "Type function", inLean: "List: Type→Type", familiar: "class List<T>" },
            { realLife: "Value-to-type", inLean: "Bool → Type", familiar: "Impossible OOP" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Play With It",
            caption:
              "Flip the Bool dial on pickTypeOop : Bool → Type! Because types are first-class values, a plain if-expression can return Nat for true and String for false!",
            durationMs: 2900,
            highlightCode: "def pickTypeOop (b : Bool) : Type :=\n  if b then Nat else String",
            leanCheck: "def pickTypeOop (b : Bool) : Type := if b then Nat else String\nexample : pickTypeOop true = Nat := rfl",
            funTip: "Returning a different type based on a Bool input is impossible in standard Java generics!",
            visual: {
              template: "dependent-dial",
              title: "Value-to-Type Function",
              signature: "pickTypeOop : Bool → Type",
              inputParam: "b : Bool",
              promptHint: "Flip b to compute a completely different return type:",
              cases: [
                {
                  id: "t",
                  inputValue: "true",
                  inputBadge: "Bool",
                  resultingType: "Nat",
                  sampleOutput: "42 : Nat",
                  note: "When b = true, pickTypeOop true evaluates to the type Nat!",
                  role: "type",
                  selected: true
                },
                {
                  id: "f",
                  inputValue: "false",
                  inputBadge: "Bool",
                  resultingType: "String",
                  sampleOutput: "\"ok\" : String",
                  note: "When b = false, pickTypeOop false evaluates to the type String!",
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Callable Generics",
            caption:
              "List is not special compiler syntax — it is an ordinary function Type → Type you can call by juxtaposition!",
            durationMs: 2800,
            highlightCode: "def αOop : Type := Nat\n#check (List αOop : Type)",
            leanCheck: "def αOop : Type := Nat\n#check (List αOop : Type)",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "List as an Ordinary Function",
              machineLabel: "List : Type → Type",
              slots: [
                {
                  id: "l1",
                  coinLabel: "Nat",
                  coinType: "Type",
                  outputLabel: "List Nat",
                  outputType: "Type",
                  chuteShape: "box",
                  note: "Applies List to Nat just like calling f(x) — no angle brackets."
                },
                {
                  id: "l2",
                  coinLabel: "Bool",
                  coinType: "Type",
                  outputLabel: "List Bool",
                  outputType: "Type",
                  chuteShape: "capsule",
                  note: "Applies List to Bool using the exact same call syntax."
                },
                {
                  id: "l3",
                  coinLabel: "Str",
                  coinType: "Type",
                  outputLabel: "List String",
                  outputType: "Type",
                  chuteShape: "ticket",
                  note: "Applies List to String — types are regular expressions."
                }
              ],
              activeSlot: 0,
              hint: "Click a type argument to invoke List"
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare Java/TypeScript <T> syntax with Lean's unified parameter passing: one def keyword handles both values and types.",
            durationMs: 2700,
            highlightCode: "def pairOfOop (α : Type) : Type := α × α",
            leanCheck: "def pairOfOop (α : Type) : Type := α × α\nexample : (1, 2) = ((1, 2) : pairOfOop Nat) := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4",
              fromCode: "class List<T> { ... }\ntype Pair<A, B> = [A, B];",
              toCode: "List : Type → Type\nProd : Type → Type → Type",
              mappings: [
                { fromTerm: "<T> generic param", toTerm: "(α : Type)", note: "Normal function argument", active: true },
                { fromTerm: "List<Nat>", toTerm: "List Nat", note: "Ordinary function application", active: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "One Lambda Calculus — Zero Term/Type/Kind Wall",
        takeaway:
          "Haskell splits terms, types, and kinds across DataKinds and TypeFamilies. Lean collapses them into one unified lambda calculus where def computes types directly!",
        analogy: {
          world: "One Lambda Calculus — Zero Term/Type/Kind Wall",
          setting:
            "Values, types, and type constructors live in one language and compute with plain def.",
          icon: "vending",
          bridge: [
            { realLife: "Type-level def", inLean: "def Pick:Bool→Type", familiar: "TypeFamilies" },
            { realLife: "Kind Type", inLean: "Type", familiar: "Haskell *" },
            { realLife: "Type ctor", inLean: "List: Type→Type", familiar: "data List a" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Dial PickFp (b : Bool) : Type between true and false: a single plain def replaces Haskell DataKinds, TypeFamilies, and singletons!",
            durationMs: 2800,
            highlightCode: "def PickFp (b : Bool) : Type :=\n  if b then Nat else String",
            leanCheck: "def PickFp (b : Bool) : Type := if b then Nat else String\nexample : PickFp false = String := rfl",
            funTip: "Zero GHC pragmas needed — ordinary if-then-else computes types directly in Lean!",
            visual: {
              template: "dependent-dial",
              title: "Plain def Replacing TypeFamilies",
              signature: "PickFp : Bool → Type",
              inputParam: "b : Bool",
              promptHint: "Switch b to reduce PickFp at the type level:",
              cases: [
                {
                  id: "t",
                  inputValue: "true",
                  inputBadge: "Bool",
                  resultingType: "Nat",
                  sampleOutput: "0 : Pick true",
                  note: "Reduces definitionally to Nat with zero singleton boilerplate.",
                  role: "type",
                  selected: true
                },
                {
                  id: "f",
                  inputValue: "false",
                  inputBadge: "Bool",
                  resultingType: "String",
                  sampleOutput: "\"a\" : String",
                  note: "Reduces definitionally to String inside the type checker!",
                  role: "value"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. First-Class Constructors",
            caption:
              "Bind List itself with def FFp : Type → Type := List and invoke it on any type coin!",
            durationMs: 2800,
            highlightCode: "def FFp : Type → Type := List\n#check (FFp Nat : Type)",
            leanCheck: "def FFp : Type → Type := List\n#check (FFp Nat : Type)",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "First-Class Type Function",
              machineLabel: "FFp : Type → Type",
              slots: [
                {
                  id: "fn1",
                  coinLabel: "Nat",
                  coinType: "Type",
                  outputLabel: "List Nat",
                  outputType: "Type",
                  chuteShape: "box",
                  note: "FFp Nat reduces definitionally to List Nat."
                },
                {
                  id: "fn2",
                  coinLabel: "Bool",
                  coinType: "Type",
                  outputLabel: "List Bool",
                  outputType: "Type",
                  chuteShape: "capsule",
                  note: "FFp Bool reduces definitionally to List Bool."
                },
                {
                  id: "fn3",
                  coinLabel: "Str",
                  coinType: "Type",
                  outputLabel: "List String",
                  outputType: "Type",
                  chuteShape: "ticket",
                  note: "FFp is literally an ordinary higher-order value of type Type → Type."
                }
              ],
              activeSlot: 0,
              hint: "Click a Type argument to apply FFp"
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Compare Haskell's type family + DataKinds against a single two-line Lean def.",
            durationMs: 2700,
            highlightCode: "example : (List : Type → Type) Nat = List Nat := rfl",
            leanCheck: "example : (List : Type → Type) Nat = List Nat := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell",
              toLang: "Lean 4",
              fromCode: "type family Pick (b :: Bool) :: Type where\n  Pick 'True  = Nat\n  Pick 'False = String",
              toCode: "def Pick (b : Bool) : Type :=\n  if b then Nat else String",
              mappings: [
                { fromTerm: "type family + DataKinds", toTerm: "plain def", note: "Unified term & type language!", active: true },
                { fromTerm: "kind Type", toTerm: "Type", note: "Types are first-class expressions", active: true }
              ],
              insightBanner: "No promotion ticks, no singletons, no extension soup."
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Unified PTS / CIC Sort 1 (Type = Type 0)",
        takeaway:
          "Lean's Type is shorthand for Type 0 (Sort 1), eliminating Coq's separate Set sort and making type formers ordinary universe-polymorphic Π-terms.",
        analogy: {
          world: "Unified PTS / CIC Sort 1 (Type = Type 0)",
          setting:
            "Every data type inhabits Sort 1, and every type constructor is an ordinary dependent function over sorts.",
          icon: "parcel",
          bridge: [
            { realLife: "Data universe", inLean: "Type (Sort 1)", familiar: "Coq Set / Agda" },
            { realLife: "Poly former", inLean: "Prod : Type u→", familiar: "Polymorphic Π" },
            { realLife: "Uniform def", inLean: "def G := Prod", familiar: "Single term AST" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Interactive Lab",
            caption:
              "Dial standard type formers (List, Option, Prod Nat) over α : Type to see every type constructor act as a uniform Π-term into Sort 1.",
            durationMs: 2800,
            highlightCode: "#check @Prod\n#check @List",
            leanCheck: "#check @Prod\n#check @List",
            funTip: "Lean merges Coq's Set and Type 0 into one clean Sort 1 (Type 0)!",
            visual: {
              template: "dependent-dial",
              title: "Sort 1 Type Formers",
              signature: "F : Type → Type",
              inputParam: "former F",
              promptHint: "Select a type former to inspect its application to Nat:",
              cases: [
                {
                  id: "dl",
                  inputValue: "List",
                  inputBadge: "Type→Type",
                  resultingType: "List Nat",
                  sampleOutput: "Type 0 (Sort1)",
                  note: "List.{0} : Type 0 → Type 0 maps Nat to List Nat.",
                  role: "type",
                  selected: true
                },
                {
                  id: "do",
                  inputValue: "Option",
                  inputBadge: "Type→Type",
                  resultingType: "Option Nat",
                  sampleOutput: "Type 0 (Sort1)",
                  note: "Option.{0} : Type 0 → Type 0 stays strictly at universe 0.",
                  role: "value"
                },
                {
                  id: "dp",
                  inputValue: "Prod Nat",
                  inputBadge: "Type→Type",
                  resultingType: "Nat × Bool",
                  sampleOutput: "Type 0 (Sort1)",
                  note: "Partially applied Prod Nat maps Bool to Nat × Bool.",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Apply Type Formers",
            caption:
              "Bind GProver := Prod via plain def and dispense product types from pairs of Type arguments.",
            durationMs: 2800,
            highlightCode: "def GProver : Type → Type → Type := Prod\nexample : GProver Nat Bool = (Nat × Bool) := rfl",
            leanCheck: "def GProver : Type → Type → Type := Prod\nexample : GProver Nat Bool = (Nat × Bool) := rfl",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "First-Class Prod Former",
              machineLabel: "GProver := Prod",
              slots: [
                {
                  id: "gp1",
                  coinLabel: "N,B",
                  coinType: "Type, Type",
                  outputLabel: "Nat × Bool",
                  outputType: "Type 0",
                  chuteShape: "box",
                  note: "GProver Nat Bool is definitionally equal to Nat × Bool by rfl."
                },
                {
                  id: "gp2",
                  coinLabel: "B,S",
                  coinType: "Type, Type",
                  outputLabel: "Bool × Str",
                  outputType: "Type 0",
                  chuteShape: "capsule",
                  note: "GProver Bool String produces Bool × String in Type 0."
                },
                {
                  id: "gp3",
                  coinLabel: "N,N",
                  coinType: "Type, Type",
                  outputLabel: "Nat × Nat",
                  outputType: "Type 0",
                  chuteShape: "gem",
                  note: "Type formers reduce under standard βδ conversion."
                }
              ],
              activeSlot: 0,
              hint: "Click a pair of Type arguments to apply GProver"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Prover Bridge",
            caption:
              "Compare Coq's Set/Prop and Agda's Set against Lean's unified Sort hierarchy (Prop = Sort 0, Type = Sort 1).",
            durationMs: 2600,
            highlightCode: "example : (Nat : Type 0) = Nat := rfl",
            leanCheck: "example : (Nat : Type 0) = Nat := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq / Agda",
              toLang: "Lean 4",
              fromCode: "(* Coq *) Check (nat : Set).\n-- Agda   ℕ : Set; List : Set → Set",
              toCode: "#check (Nat : Type)        -- Type = Sort 1\n#check (List : Type → Type)",
              mappings: [
                { fromTerm: "Set (Coq/Agda)", toTerm: "Type (Type 0)", note: "No separate Set vs Type 0", active: true },
                { fromTerm: "Prop", toTerm: "Prop (Sort 0)", note: "Impredicative proof-irrelevant sort", active: true }
              ]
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
      "Types live in an infinite tower of universes (Type 0 : Type 1 : Type 2 ...) to avoid logical paradoxes.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Dependent-Type-Theory/",
      sectionId: "types-as-objects",
      quoteExact:
        'Think of Type 0 as a universe of "small" or "ordinary" types. Type 1 is then a larger universe of types',
      fallbackIndex: 6
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Endless Apartment Tower (No Box Holds Itself!)",
        takeaway:
          "A box can never sit inside itself without causing a mind-bending puzzle — so Lean stacks shelves on higher and higher floors: Type 0, Type 1, Type 2, and up forever!",
        analogy: {
          world: "The Endless Apartment Tower",
          setting:
            "Every floor holds items from the floor strictly below it, and the staircase climbs forever so no shelf ever swallows itself.",
          icon: "dolls",
          bridge: [
            { realLife: "Ground floor", inLean: "Type 0" },
            { realLife: "Upstairs shelf", inLean: "Type 1" },
            { realLife: "Endless stairs", inLean: "Type 0 : Type 1" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Floor 0 (Type 0) holds everyday types like Nat, Bool, and String. Click any floor below — or press the Type : Type button to see why a box cannot hold itself!",
            durationMs: 2800,
            highlightCode: "#check (Nat : Type 0)\n#check (Bool : Type 0)",
            leanCheck: "#check (Nat : Type 0)\n#check (Bool : Type 0)",
            funTip: "Click the 'Try Type : Type!' alarm button on the tower to watch the box-inside-itself mirror loop!",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Type 2", subtitle: "Next shelf up", items: ["Type 1"] },
                { name: "Type 1", subtitle: "Blueprint shelf", items: ["Type 0", "Type 0 → Type 0"] },
                { name: "Type 0", subtitle: "Everyday types", items: ["Nat", "Bool", "String"], active: true, highlightItem: "Nat", role: "value" }
              ],
              elevator: { term: "Nat", levelIndex: 2, relationNote: "Everyday types live on Floor 0" }
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Wait — if every item needs a shelf, which shelf holds Type 0 itself? It cannot sit inside itself, so it rides the elevator one floor up into Type 1!",
            durationMs: 2800,
            highlightCode: "#check (Type 0 : Type 1)",
            leanCheck: "#check (Type 0 : Type 1)",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Type 2", subtitle: "Next shelf up", items: ["Type 1"] },
                { name: "Type 1", subtitle: "Holds Type 0!", items: ["Type 0", "Type 0 → Type 0"], active: true, highlightItem: "Type 0", role: "type" },
                { name: "Type 0", subtitle: "Everyday types", items: ["Nat", "Bool", "String"] }
              ],
              elevator: { term: "Type 0", levelIndex: 1, relationNote: "Type 0 lives strictly inside Type 1" }
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "And Type 1 lives in Type 2, climbing forever! This one-way staircase prevents the famous box-containing-itself puzzle (Russell's paradox).",
            durationMs: 2800,
            highlightCode: "#check (Type 1 : Type 2)\n#check (Type 2 : Type 3)",
            leanCheck: "#check (Type 1 : Type 2)\n#check (Type 2 : Type 3)",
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
        title: "Why Class.class Cannot Loop in a Proof Checker",
        takeaway:
          "Python's type(type) == type cycle is harmless for runtime reflection, but fatal for logic — so Lean stratifies Type 0 : Type 1 : Type 2 and gives you universe-polymorphic generics.",
        analogy: {
          world: "Why Class.class Cannot Loop in a Proof Checker",
          setting:
            "Every metaclass sits strictly one floor higher, while universe parameters let one generic function work on every floor.",
          icon: "dolls",
          bridge: [
            { realLife: "No cycle", inLean: "Type u:Type(u+1)", familiar: "Python type(type)" },
            { realLife: "Floor generic", inLean: "universe u", familiar: "Generic <T>" },
            { realLife: "Explicit lift", inLean: "ULift Nat", familiar: "Wrapper box" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Lab",
            caption:
              "Click floors or trigger the Type : Type paradox alarm! Allowing type(type) == type in a proof system breaks soundness and lets anyone prove False.",
            durationMs: 2800,
            highlightCode: "#check (Type 0 : Type 1)",
            leanCheck: "#check (Type 0 : Type 1)",
            funTip: "Hit the paradox button on the tower to see why Lean forbids circular metaclasses!",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Type 2", subtitle: "Meta-meta level", items: ["Type 1"], role: "effect" },
                { name: "Type 1", subtitle: "Holds Type 0", items: ["Type 0"], active: true, highlightItem: "Type 0", role: "type" },
                { name: "Type 0", subtitle: "Ordinary classes", items: ["Nat", "String"], role: "value" }
              ],
              elevator: { term: "Type 0", levelIndex: 1, relationNote: "Strictly higher — zero metaclass cycle!" }
            }
          },
          {
            id: "o2",
            stepBadge: "2. OOP Bridge",
            caption:
              "Compare Python reflection's loop with Lean's stratified hierarchy: breaking the cycle preserves mathematical soundness.",
            durationMs: 2800,
            highlightCode: "def idOop.{u} (α : Type u) (x : α) : α := x\n#check idOop Nat 3",
            leanCheck: "def idOop.{u} (α : Type u) (x : α) : α := x\n#check idOop Nat 3",
            visual: {
              template: "mental-bridge",
              fromLang: "Python / Java Reflection",
              toLang: "Lean 4 Universes",
              fromCode: "type(42)   # int\ntype(int)  # type\ntype(type) # type  <-- cycle!",
              toCode: "42     : Nat\nNat    : Type 0\nType 0 : Type 1   -- strictly higher!",
              mappings: [
                { fromTerm: "type(type) == type", toTerm: "Type u : Type (u+1)", note: "Prevents Girard's paradox", active: true },
                { fromTerm: "Generic <T>", toTerm: "def f.{u} (α : Type u)", note: "Works across every universe floor", active: true }
              ],
              insightBanner: "No circular metaclass means guaranteed logical consistency."
            }
          },
          {
            id: "o3",
            stepBadge: "3. Floor-Generic Code",
            caption:
              "Universe polymorphism (.{u}) lets a single definition like idPolyOop serve both Nat on Floor 0 and Type 0 on Floor 1!",
            durationMs: 2800,
            highlightCode: "def idPolyOop.{u} (α : Type u) (x : α) : α := x\n#check idPolyOop Type Nat",
            leanCheck: "def idPolyOop.{u} (α : Type u) (x : α) : α := x\n#check idPolyOop Type Nat",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Type (u+1)", subtitle: "Generic floor u+1", items: ["Type u"], active: true, highlightItem: "Type u", role: "effect" },
                { name: "Type u", subtitle: "Any floor u!", items: ["α", "List α"], active: true, highlightItem: "α", role: "type" },
                { name: "Type 0", subtitle: "Concrete u = 0", items: ["Nat", "String"], role: "value" }
              ],
              elevator: { term: "idPolyOop.{u}", levelIndex: 1, relationNote: "One generic definition works on every floor" }
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Predicative Levels Replacing Haskell's Type :: Type",
        takeaway:
          "GHC allows Type :: Type only because Haskell is partial; Lean uses predicative stratification Type u : Type (u + 1) plus universe polymorphism to stay total and sound.",
        analogy: {
          world: "Predicative Levels Replacing Haskell's Type :: Type",
          setting:
            "Every type universe sits one level up, while universe variables keep containers polymorphic across all levels.",
          icon: "dolls",
          bridge: [
            { realLife: "Predicative", inLean: "Type u:Type(u+1)", familiar: "GHC Type::Type" },
            { realLife: "Same-floor map", inLean: "List.{u}", familiar: "PolyKinds" },
            { realLife: "Max level", inLean: "Prod.{u,v}", familiar: "Universe max" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Interactive Lab",
            caption:
              "Explore Lean's predicative tower (Sort 1, Sort 2, Sort 3) and click the Type : Type button to witness Girard's paradox alarm!",
            durationMs: 2800,
            highlightCode: "#check (Type 0 : Type 1)\n#check (Type 1 : Type 2)",
            leanCheck: "#check (Type 0 : Type 1)\n#check (Type 1 : Type 2)",
            funTip: "GHC's Type :: Type is Girard-inconsistent — totally fine with bottom, fatal for Lean!",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Type 2", subtitle: "Sort 3", items: ["Type 1"], role: "effect" },
                { name: "Type 1", subtitle: "Sort 2", items: ["Type 0", "List"], active: true, highlightItem: "Type 0", role: "type" },
                { name: "Type 0", subtitle: "Sort 1 (default Type)", items: ["Nat", "List Nat"], active: true, highlightItem: "Nat", role: "value" }
              ],
              elevator: { term: "Type 0", levelIndex: 1, relationNote: "Strict predicative stratification" }
            }
          },
          {
            id: "f2",
            stepBadge: "2. Level Dial",
            caption:
              "Turn the universe dial on List.{u} : Type u → Type u: List preserves whichever floor u its element type inhabits!",
            durationMs: 2800,
            highlightCode: "#check @List\n#check (List (Type 0) : Type 1)",
            leanCheck: "#check @List\n#check (List (Type 0) : Type 1)",
            visual: {
              template: "dependent-dial",
              title: "Universe-Polymorphic List.{u}",
              signature: "List.{u} : Type u → Type u",
              inputParam: "level u",
              promptHint: "Dial universe level u to see where List α lives:",
              cases: [
                {
                  id: "u0",
                  inputValue: "u = 0",
                  inputBadge: "Type 0",
                  resultingType: "List Nat:Type 0",
                  sampleOutput: "[1, 2, 3]",
                  note: "Ordinary elements in Type 0 produce lists in Type 0.",
                  role: "value",
                  selected: true
                },
                {
                  id: "u1",
                  inputValue: "u = 1",
                  inputBadge: "Type 1",
                  resultingType: "List Type:Type 1",
                  sampleOutput: "[Nat, Bool]",
                  note: "A list of Type 0 blueprints lives cleanly one floor up in Type 1!",
                  role: "type"
                },
                {
                  id: "u2",
                  inputValue: "u = 2",
                  inputBadge: "Type 2",
                  resultingType: "List (Type 1)",
                  sampleOutput: "[Type 0]",
                  note: "Works identically at every universe level without duplicating List.",
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Multi-universe functions like constFp.{u, v} track independent levels cleanly without losing ergonomics.",
            durationMs: 2700,
            highlightCode: "def constFp.{u, v} (α : Type u) (β : Type v)\n  (a : α) (_ : β) : α := a",
            leanCheck: "def constFp.{u, v} (α : Type u) (β : Type v) (a : α) (_ : β) : α := a\n#check constFp Nat Type 7 Bool",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell (PolyKinds)",
              toLang: "Lean 4 (Universe Poly)",
              fromCode: "data List (a :: Type) = Nil | Cons a (List a)",
              toCode: "inductive List.{u} (α : Type u) : Type u",
              mappings: [
                { fromTerm: "Type :: Type", toTerm: "Type u : Type (u+1)", note: "Sound without losing polymorphism", active: true },
                { fromTerm: "PolyKinds", toTerm: ".{u, v} params", note: "Explicit & auto-inferred levels", active: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Non-Cumulative Sort u Tower (Prop = Sort 0)",
        takeaway:
          "Unlike Coq's cumulative universes, Lean uses non-cumulative explicit universe polymorphism (like Agda Set ℓ) atop an impredicative Prop = Sort 0.",
        analogy: {
          world: "Non-Cumulative Sort u Tower (Prop = Sort 0)",
          setting:
            "Every sort occupies one exact rung without implicit subtyping — lift explicitly with ULift or PLift when crossing floors.",
          icon: "dolls",
          bridge: [
            { realLife: "Bottom sort", inLean: "Prop = Sort 0", familiar: "Coq Prop" },
            { realLife: "Non-cumulative", inLean: "Type u", familiar: "Agda Set ℓ" },
            { realLife: "Explicit lift", inLean: "ULift.{1} Nat", familiar: "Universe lift" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Interactive Tower",
            caption:
              "Inspect Prop (Sort 0), Type 0 (Sort 1), and Type 1 (Sort 2) — and click the Type : Type alarm! Remember Nat : Type 0 is NOT automatically Nat : Type 1.",
            durationMs: 2900,
            highlightCode: "#check (Prop : Type 0)\n#check (Type 0 : Type 1)",
            leanCheck: "#check (Prop : Type 0)\n#check (Type 0 : Type 1)",
            funTip: "Key Coq contrast: Lean is non-cumulative (like Agda), so use ULift to raise a type!",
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
            stepBadge: "2. Prover Bridge",
            caption:
              "Compare Coq's implicit cumulativity Type@{0} <: Type@{1} with Lean and Agda's non-cumulative discipline and ULift.up / .down.",
            durationMs: 2800,
            highlightCode: "#check (ULift.up 42 : ULift.{1} Nat)\nexample : (ULift.up 42 : ULift.{1} Nat).down = 42 := rfl",
            leanCheck: "#check (ULift.up 42 : ULift.{1} Nat)\nexample : (ULift.up 42 : ULift.{1} Nat).down = 42 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq / Agda",
              toLang: "Lean 4",
              fromCode: "Coq:  nat : Type@{0} <: Type@{1} (cumulative)\nAgda: Set ℓ : Set (suc ℓ)        (non-cumul.)",
              toCode: "Lean: Type u : Type (u + 1)      (non-cumul.)\n      ULift.{1} Nat : Type 1",
              mappings: [
                { fromTerm: "Agda Set ℓ", toTerm: "Type u", note: "Identical non-cumulative discipline", active: true },
                { fromTerm: "Coq Prop", toTerm: "Prop (Sort 0)", note: "Impredicative + proof-irrelevant", active: true }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Sort & Lift Dial",
            caption:
              "Turn the dial across Sort 0, Sort 1, and Sort 2 to see how PLift bridges Prop into Type and ULift bridges Type u into Type (max u v).",
            durationMs: 2700,
            highlightCode: "#check (PLift True : Type 0)",
            leanCheck: "#check (PLift True : Type 0)",
            visual: {
              template: "dependent-dial",
              title: "Sort Hierarchy & Lifting",
              signature: "Sort u : Sort (u + 1)",
              inputParam: "sort level",
              promptHint: "Dial a sort to inspect its inhabitant and lift bridge:",
              cases: [
                {
                  id: "s0",
                  inputValue: "Sort 0",
                  inputBadge: "Prop",
                  resultingType: "True : Prop",
                  sampleOutput: "PLift True",
                  note: "PLift wraps any Prop into Type 0 when a Type-level API requires it.",
                  role: "prop",
                  selected: true
                },
                {
                  id: "s1",
                  inputValue: "Sort 1",
                  inputBadge: "Type 0",
                  resultingType: "Nat : Type 0",
                  sampleOutput: "ULift.{1} Nat",
                  note: "ULift raises a Type u value to any higher universe Type (max u v).",
                  role: "type"
                },
                {
                  id: "s2",
                  inputValue: "Sort 2",
                  inputBadge: "Type 1",
                  resultingType: "Type 0 : Type 1",
                  sampleOutput: "Sort 2:Sort 3",
                  note: "Every Sort u inhabits Sort (u + 1) with zero cumulative subtyping.",
                  role: "effect"
                }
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
      "Lambda abstraction turns any expression containing a variable x into a reusable function fun x => t.",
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
        title: "Build Your Own Number Vending Machine",
        takeaway:
          "Wrap any formula with a blank spot (like x + 5) inside fun x => x + 5 and you have built a reusable machine ready for any number!",
        analogy: {
          world: "Build Your Own Number Vending Machine",
          setting:
            "Start with a fill-in-the-blank recipe, seal it into a coin-fed machine, then drop any coin in and watch the answer pop out!",
          icon: "vending",
          bridge: [
            { realLife: "Blank recipe", inLean: "x + 5" },
            { realLife: "Sealed machine", inLean: "fun x => x + 5" },
            { realLife: "Drop coin 7", inLean: "(fun x=>x+5) 7" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Start with a formula that has one blank spot: x + 5. Try plugging different numbers into the blank spot below!",
            durationMs: 2600,
            highlightCode: "example (x : Nat) : Nat := x + 5",
            leanCheck: "example (x : Nat) : Nat := x + 5",
            visual: {
              template: "function-pipe",
              machineName: "Draft formula",
              machineSignature: "needs x : Nat",
              input: { label: "x = 7", type: "Nat", stage: "entering" },
              stages: [{ label: "x + 5", sublabel: "fill blank x", active: true, role: "type" }],
              output: { label: "12", type: "Nat", visible: true, role: "value" },
              interactiveInputs: [
                { label: "0", result: "5", note: "Put 0 in the blank: 0 + 5 = 5!" },
                { label: "3", result: "8", note: "Put 3 in the blank: 3 + 5 = 8!" },
                { label: "7", result: "12", note: "Put 7 in the blank: 7 + 5 = 12!" },
                { label: "42", result: "47", note: "Put 42 in the blank: 42 + 5 = 47!" }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Wrapping x + 5 inside fun x => x + 5 seals it into a standalone Nat → Nat vending machine! Click any coin slot below to dispense an answer.",
            durationMs: 2900,
            highlightCode: "#check (fun x : Nat => x + 5 : Nat → Nat)",
            leanCheck: "#check (fun x : Nat => x + 5 : Nat → Nat)",
            funTip: "Read fun x => x + 5 as 'give me any x, and I will hand back x + 5'!",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "Sealed Machine: fun x => x + 5",
              machineLabel: "fun x => x + 5",
              slots: [
                {
                  id: "v0",
                  coinLabel: "0",
                  coinType: "Nat",
                  outputLabel: "5",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "Drop 0 into the chute: 0 + 5 drops out 5!"
                },
                {
                  id: "v3",
                  coinLabel: "3",
                  coinType: "Nat",
                  outputLabel: "8",
                  outputType: "Nat",
                  chuteShape: "capsule",
                  note: "Drop 3 into the chute: 3 + 5 drops out 8!"
                },
                {
                  id: "v7",
                  coinLabel: "7",
                  coinType: "Nat",
                  outputLabel: "12",
                  outputType: "Nat",
                  chuteShape: "gem",
                  note: "Drop 7 into the chute: 7 + 5 drops out 12!"
                },
                {
                  id: "v42",
                  coinLabel: "42",
                  coinType: "Nat",
                  outputLabel: "47",
                  outputType: "Nat",
                  chuteShape: "ticket",
                  note: "Drop 42 into the chute: 42 + 5 drops out 47!"
                }
              ],
              activeSlot: 2,
              hint: "Click a coin slot to run fun x => x + 5"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Watch Lean check (fun x => x + 5) 7 = 12 on the balance scale! Click the two steps below to plug 7 in, add 7 + 5, and balance both pans!",
            durationMs: 2800,
            highlightCode: "example : (fun x : Nat => x + 5) 7 = 12 := rfl",
            leanCheck: "example : (fun x : Nat => x + 5) 7 = 12 := rfl",
            visual: {
              template: "balance-scale",
              title: "Plug 7 In & Compute!",
              leftPan: { label: "Machine Call", expr: "(fun x=>x+5) 7", badge: "Step 0" },
              rightPan: { label: "Target Answer", expr: "12", badge: "Nat" },
              initialTilt: "left",
              steps: [
                {
                  id: "s1",
                  buttonLabel: "1. Plug 7 in",
                  leftExpr: "7 + 5",
                  rightExpr: "12",
                  tilt: "left",
                  rule: "Substitute x = 7",
                  note: "Lean replaces the placeholder x with 7, turning the machine call into 7 + 5."
                },
                {
                  id: "s2",
                  buttonLabel: "2. Add 7 + 5",
                  leftExpr: "12",
                  rightExpr: "12",
                  tilt: "balanced",
                  rule: "Compute 7 + 5 = 12",
                  note: "Both pans read 12 — Lean proves they are identical in one word: rfl!"
                }
              ],
              stamp: "≡ rfl ✓"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Arrow Functions (=>) With Zero-Parens Calls",
        takeaway:
          "fun x : Nat => x + 5 is Lean's exact equivalent of TypeScript (x: number) => x + 5, except function calls use spaces instead of parentheses.",
        analogy: {
          world: "Arrow Functions (=>) With Zero-Parens Calls",
          setting:
            "Write inline lambdas with the familiar fat arrow => and pass them directly to higher-order collection methods.",
          icon: "vending",
          bridge: [
            { realLife: "Anon lambda", inLean: "fun x => x + 5", familiar: "(x) => x + 5" },
            { realLife: "Space call", inLean: "add5 7", familiar: "add5(7)" },
            { realLife: "Map callback", inLean: "xs.map (fun..)", familiar: "xs.map(x=>..)" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Play With It",
            caption:
              "Test add5Oop := fun x => x + 5 by clicking any input coin below — Lean calls it with a space (add5Oop 7) instead of parens.",
            durationMs: 2800,
            highlightCode: "def add5Oop : Nat → Nat := fun x => x + 5\nexample : add5Oop 7 = 12 := rfl",
            leanCheck: "def add5Oop : Nat → Nat := fun x => x + 5\nexample : add5Oop 7 = 12 := rfl",
            funTip: "Lean uses the exact same => fat arrow as JavaScript and C# arrow functions!",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "Lean Arrow Function add5Oop",
              machineLabel: "fun x => x + 5",
              slots: [
                {
                  id: "a0",
                  coinLabel: "0",
                  coinType: "Nat",
                  outputLabel: "5",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "add5Oop 0 evaluates to 5."
                },
                {
                  id: "a7",
                  coinLabel: "7",
                  coinType: "Nat",
                  outputLabel: "12",
                  outputType: "Nat",
                  chuteShape: "gem",
                  note: "add5Oop 7 evaluates to 12 — checked at compile time by rfl!"
                },
                {
                  id: "a15",
                  coinLabel: "15",
                  coinType: "Nat",
                  outputLabel: "20",
                  outputType: "Nat",
                  chuteShape: "capsule",
                  note: "add5Oop 15 evaluates to 20."
                },
                {
                  id: "a95",
                  coinLabel: "95",
                  coinType: "Nat",
                  outputLabel: "100",
                  outputType: "Nat",
                  chuteShape: "ticket",
                  note: "add5Oop 95 evaluates to 100."
                }
              ],
              activeSlot: 1,
              hint: "Click an input value to call add5Oop"
            }
          },
          {
            id: "o2",
            stepBadge: "2. OOP Bridge",
            caption:
              "Compare TypeScript arrow functions with Lean's fun x => ... (and mathematical alias λ x => ...).",
            durationMs: 2800,
            highlightCode: "#eval (fun x : Nat => x + 5) 7",
            leanCheck: "#eval (fun x : Nat => x + 5) 7",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java",
              toLang: "Lean 4",
              fromCode: "const add5 = (x: number) => x + 5;\nadd5(7); // 12",
              toCode: "def add5 := fun x : Nat => x + 5\n#eval add5 7 -- 12",
              mappings: [
                { fromTerm: "(x: number) => ...", toTerm: "fun x : Nat => ...", note: "Familiar fat arrow =>!", active: true },
                { fromTerm: "add5(7)", toTerm: "add5 7", note: "Space for calls, no parens needed", active: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Higher-Order Call",
            caption:
              "Pass anonymous lambdas straight into List.map just like Array.prototype.map — test different lists below!",
            durationMs: 2700,
            highlightCode: "example : [1, 2, 3].map (fun x => x + 5) = [6, 7, 8] := rfl",
            leanCheck: "example : [1, 2, 3].map (fun x => x + 5) = [6, 7, 8] := rfl",
            visual: {
              template: "function-pipe",
              machineName: "List.map",
              machineSignature: "(Nat → Nat) → List Nat → List Nat",
              input: { label: "[1, 2, 3]", type: "List Nat", stage: "inside" },
              stages: [{ label: "fun x => x + 5", sublabel: "applied per item", active: true, role: "type" }],
              output: { label: "[6, 7, 8]", type: "List Nat", visible: true, role: "value" },
              interactiveInputs: [
                { label: "[1, 2, 3]", result: "[6, 7, 8]", note: "Adds 5 to every item in the list." },
                { label: "[0, 5]", result: "[5, 10]", note: "Works cleanly on any List Nat." },
                { label: "[10]", result: "[15]", note: "Zero mutation — returns a fresh list." }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Fat-Arrow Terms (=>) & Compile-Time β-Reduction",
        takeaway:
          "Lean reserves → for types and => for lambda bodies, and runs β-reduction right inside the type checker so (fun x => x + 5) 7 equals 12 definitionally!",
        analogy: {
          world: "Fat-Arrow Terms (=>) & Compile-Time β-Reduction",
          setting:
            "Type arrows and term arrows never visually collide, and β-reduction balances both sides inside the kernel.",
          icon: "scale",
          bridge: [
            { realLife: "Term lambda", inLean: "fun x => t", familiar: "Haskell \\x -> t" },
            { realLife: "Type arrow", inLean: "Nat → Nat", familiar: "Nat -> Nat" },
            { realLife: "β-equality", inLean: "rfl", familiar: "Definitional eq" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Clean visual split: → always marks types (Nat → Nat), while => always marks term lambdas (fun x => x + 5). Click inputs below.",
            durationMs: 2800,
            highlightCode: "example : (fun x : Nat => x + 5) 7 = 12 := rfl",
            leanCheck: "example : (fun x : Nat => x + 5) 7 = 12 := rfl",
            funTip: "You can even write (· + 5) as centered-dot section sugar for fun x => x + 5!",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "Lambda Term (=>) vs Arrow Type (→)",
              machineLabel: "fun x => x + 5",
              slots: [
                {
                  id: "fp0",
                  coinLabel: "0",
                  coinType: "Nat",
                  outputLabel: "5",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "(fun x => x + 5) 0 β-reduces directly to 5."
                },
                {
                  id: "fp7",
                  coinLabel: "7",
                  coinType: "Nat",
                  outputLabel: "12",
                  outputType: "Nat",
                  chuteShape: "gem",
                  note: "(fun x => x + 5) 7 β-reduces to 12 inside the kernel."
                },
                {
                  id: "fp20",
                  coinLabel: "20",
                  coinType: "Nat",
                  outputLabel: "25",
                  outputType: "Nat",
                  chuteShape: "capsule",
                  note: "Works identically whether written fun x => or λ x =>."
                }
              ],
              activeSlot: 1,
              hint: "Click an argument to β-reduce the lambda"
            }
          },
          {
            id: "f2",
            stepBadge: "2. β-Reduction Scale",
            caption:
              "Step through live β-reduction on the scale: reduction happens inside the type checker itself, so both pans balance definitionally by rfl!",
            durationMs: 2800,
            highlightCode: "example : (λ x : Nat => x * 2) 6 = 12 := rfl",
            leanCheck: "example : (λ x : Nat => x * 2) 6 = 12 := rfl",
            visual: {
              template: "balance-scale",
              title: "Kernel β-Reduction",
              leftPan: { label: "Redex", expr: "(λ x=>x*2) 6", badge: "Unevaluated" },
              rightPan: { label: "Normal Form", expr: "12", badge: "Nat" },
              initialTilt: "left",
              steps: [
                {
                  id: "beta",
                  buttonLabel: "1. β-substitute",
                  leftExpr: "6 * 2",
                  rightExpr: "12",
                  tilt: "left",
                  rule: "(λ x => t) a ▷ t[a/x]",
                  note: "Substitutes 6 for bound variable x inside the kernel."
                },
                {
                  id: "norm",
                  buttonLabel: "2. Normalize",
                  leftExpr: "12",
                  rightExpr: "12",
                  tilt: "balanced",
                  rule: "Definitional rfl",
                  note: "Identical normal forms — proved without a single tactic!"
                }
              ],
              stamp: "≡ β-eq (rfl)"
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Compare Haskell's backslash lambda and OCaml's fun -> with Lean's fun => and centered-dot shorthand (· + 5).",
            durationMs: 2600,
            highlightCode: "example : [1, 2].map (· + 5) = [6, 7] := rfl",
            leanCheck: "example : [1, 2].map (· + 5) = [6, 7] := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell / OCaml",
              toLang: "Lean 4",
              fromCode: "(\\x -> x + 5) 7    -- Haskell\n(fun x -> x + 5) 7 -- OCaml",
              toCode: "(fun x => x + 5) 7 -- or λ x => x + 5\n[1, 2].map (· + 5) -- section sugar",
              mappings: [
                { fromTerm: "\\x -> ...", toTerm: "fun x => ...", note: "=> for terms, → for types", active: true },
                { fromTerm: "(+ 5)", toTerm: "(· + 5)", note: "Centered-dot anonymous lambda", active: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Π-Introduction (fun) = Future →-Introduction",
        takeaway:
          "Lambda abstraction fun x : α => t is the exact introduction rule for Π-types — and under Curry-Howard in Chapter 3, it immediately proves logical implication p → q!",
        analogy: {
          world: "Π-Introduction (fun) = Future →-Introduction",
          setting:
            "One single kernel binder constructs data functions, polymorphic combinators, and implication proofs alike.",
          icon: "vending",
          bridge: [
            { realLife: "Π-intro", inLean: "fun x : α => t", familiar: "Coq fun x => t" },
            { realLife: "β-conversion", inLean: "t[a/x] ≡ rfl", familiar: "Judgmental eq" },
            { realLife: "→-intro twin", inLean: "fun hp => hp", familiar: "Proof of p→p" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Interactive Lab",
            caption:
              "Polymorphic lambdas like fun _ => b operate uniformly across Nat, Bool, or Prop arguments with identical Π-introduction syntax.",
            durationMs: 2800,
            highlightCode: "example (α β : Type) (b : β) : α → β :=\n  fun _ => b",
            leanCheck: "example (α β : Type) (b : β) : α → β := fun _ => b",
            funTip: "Same fun x => t syntax as Coq (without trailing periods), plus λ and · shorthands!",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "Polymorphic Π-Introduction",
              machineLabel: "fun _ : α => b",
              slots: [
                {
                  id: "pr1",
                  coinLabel: "Nat",
                  coinType: "α",
                  outputLabel: "b : β",
                  outputType: "β",
                  chuteShape: "gem",
                  note: "Ignores any Nat input and returns the fixed witness b : β."
                },
                {
                  id: "pr2",
                  coinLabel: "Bool",
                  coinType: "α",
                  outputLabel: "b : β",
                  outputType: "β",
                  chuteShape: "capsule",
                  note: "Works identically for Bool — completely parametric in α."
                },
                {
                  id: "pr3",
                  coinLabel: "Prop",
                  coinType: "p",
                  outputLabel: "hq : q",
                  outputType: "q",
                  chuteShape: "ticket",
                  note: "In Prop, fun _ => hq immediately proves p → q from hq : q!"
                }
              ],
              activeSlot: 0,
              hint: "Select a domain to apply the constant Π-term"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Conversion Scale",
            caption:
              "Verify both α-equivalence (renaming bound variables) and β-conversion directly in Lean's kernel via rfl!",
            durationMs: 2800,
            highlightCode: "example : (fun x : Nat => x) = (fun y : Nat => y) := rfl",
            leanCheck: "example : (fun x : Nat => x) = (fun y : Nat => y) := rfl",
            visual: {
              template: "balance-scale",
              title: "α- & β-Conversion in Kernel",
              leftPan: { label: "Term A", expr: "fun x => x", badge: "de Bruijn #0" },
              rightPan: { label: "Term B", expr: "fun y => y", badge: "de Bruijn #0" },
              initialTilt: "balanced",
              steps: [
                {
                  id: "alpha",
                  buttonLabel: "α-equivalence",
                  leftExpr: "fun x => x",
                  rightExpr: "fun y => y",
                  tilt: "balanced",
                  rule: "Identical de Bruijn index",
                  note: "Bound variable names vanish internally — α-equivalent terms match by rfl."
                },
                {
                  id: "beta",
                  buttonLabel: "β-reduction",
                  leftExpr: "(fun x=>x+5) 7",
                  rightExpr: "12",
                  tilt: "balanced",
                  rule: "Kernel βδ-conversion",
                  note: "Application reduces judgmentally inside the kernel — also rfl!"
                }
              ],
              stamp: "≡ Kernel Eq"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Curry-Howard Twin",
            caption:
              "Under Curry-Howard, introducing x : Nat and introducing a hypothesis hp : p are literally the exact same fun constructor!",
            durationMs: 2700,
            highlightCode: "example (p : Prop) : p → p := fun hp => hp",
            leanCheck: "example (p : Prop) : p → p := fun hp => hp",
            visual: {
              template: "curry-howard",
              leftTitle: "Function (Type)",
              rightTitle: "Implication Proof (Prop)",
              rows: [
                { leftCode: "fun x : Nat => x", leftLabel: "Identity fn", rightCode: "fun hp : p => hp", rightLabel: "Proof of p → p", active: true },
                { leftCode: "fun _ => b", leftLabel: "Constant fn", rightCode: "fun _ => hq", rightLabel: "Proof of p → q", active: true }
              ],
              bridgeLabel: "Identical kernel lambda binder across Type and Prop",
              unified: true
            }
          }
        ]
      }
    }
  }
];
