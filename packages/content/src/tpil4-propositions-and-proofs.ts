import type { ParagraphExplanation } from "@lad/core";

export const TPIL4_PROP_EXPLANATIONS: readonly ParagraphExplanation[] = [
  /* ---------------------------------------------------------------------- */
  /* 6. Propositions as Types (coding trick / inhabited vs empty)            */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-prop-as-types",
    conceptTag: "Propositions as Types",
    summary:
      "Each proposition `p` is encoded as a type: empty if `p` is false, inhabited by a single canonical element if `p` is true.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Propositions-and-Proofs/",
      sectionId: "propositions-as-types",
      quoteExact:
        "Those not inclined to this ideology can view it, rather, as a simple coding trick. To each proposition p we associate a type that is empty if p is false",
      fallbackIndex: 14
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Truth = Can You Put Something in the Box?",
        takeaway:
          "Think of a statement `p` as a locked vault: if you can hand Lean a valid key (`hp : p`), the statement is **True**! If the vault can never hold anything (`False`), no key exists.",
        steps: [
          {
            id: "b1",
            caption:
              "Take any mathematical claim `p` (like `2 + 2 = 4`) and picture it as a specially shaped vault.",
            durationMs: 2600,
            highlightCode: "p : Prop",
            leanCheck: "#check (2 + 2 = 4 : Prop)",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "trueBox", label: "2 + 2 = 4", typeBadge: "Prop (Claim)", role: "prop", highlight: true },
                { id: "falseBox", label: "2 + 2 = 5", typeBadge: "Prop (Claim)", role: "prop" }
              ],
              callout: "A claim is just a type waiting for evidence."
            }
          },
          {
            id: "b2",
            caption:
              "For a **true** claim (`2 + 2 = 4`), we can place a valid evidence ticket (`rfl`) inside the vault — it's inhabited!",
            durationMs: 2800,
            highlightCode: "rfl : 2 + 2 = 4",
            leanCheck: "example : 2 + 2 = 4 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "trueBox",
                  label: "2 + 2 = 4",
                  typeBadge: "Inhabited → TRUE!",
                  role: "proof",
                  highlight: true,
                  nested: [{ label: "rfl (proof ticket)", typeBadge: "Evidence", role: "value" }]
                },
                {
                  id: "falseBox",
                  label: "2 + 2 = 5",
                  typeBadge: "Empty → FALSE",
                  role: "neutral",
                  muted: true
                }
              ]
            }
          },
          {
            id: "b3",
            caption:
              "Lean's type checker now does double duty: checking whether your proof is valid is literally checking whether your ticket fits the vault!",
            durationMs: 2800,
            highlightCode: "hp : p   means   “hp is a proof of p”",
            leanCheck: "example (p : Prop) (hp : p) : p := hp",
            visual: {
              template: "curry-howard",
              leftTitle: "Data World",
              rightTitle: "Logic World",
              rows: [
                { leftCode: "Nat", leftLabel: "Type", rightCode: "p : Prop", rightLabel: "Proposition", active: true },
                { leftCode: "42 : Nat", leftLabel: "Value in box", rightCode: "hp : p", rightLabel: "Proof of p", active: true }
              ],
              bridgeLabel: "One single type checker checks BOTH!",
              unified: true
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compile-Time Proof Tokens (Like Branded Types / `never`)",
        takeaway:
          "Think of `p : Prop` like a TypeScript branded witness type: a provable claim has an instance (`hp : p`), while a false claim is `never` (unconstructible!).",
        steps: [
          {
            id: "o1",
            caption:
              "In TypeScript, `never` has zero values — you can never construct one. Lean generalizes that idea to every mathematical statement!",
            durationMs: 2800,
            highlightCode: "False ≈ never   |   True ≈ Unit   |   hp : p ≈ Witness<P>",
            leanCheck: "example : True := trivial",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java",
              toLang: "Lean 4",
              fromCode: "type Impossible = never;       // 0 values\ntype Verified<P> = Witness<P>; // proves P!",
              toCode: "False : Prop   -- empty type (0 proofs)\nhp : p         -- proof witness of p",
              mappings: [
                { fromTerm: "never (uninhabited)", toTerm: "False / false Prop", note: "Impossible to instantiate", active: true },
                { fromTerm: "Witness<P> instance", toTerm: "hp : p", note: "If it compiles, P is proved!", active: true }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Better yet: because Lean only cares *whether* a proof exists (not *which* proof), every proof in `Prop` is erased at runtime — zero memory cost!",
            durationMs: 2800,
            highlightCode: "theorem ok : 2 + 2 = 4 := rfl  -- 0 bytes at runtime",
            leanCheck: "theorem ok : 2 + 2 = 4 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "p",
                  label: "hp : p",
                  typeBadge: "Compile-time verified",
                  role: "proof",
                  highlight: true,
                  nested: [{ label: "Erased in compiled binary", typeBadge: "0 runtime cost", role: "value" }]
                }
              ],
              callout: "Like unit tests that are mathematically exhaustive AND run at compile time!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Curry-Howard With Proof Irrelevance (`Void` vs `()`)",
        takeaway:
          "Like `Void` (false) and `()` (true) in Haskell, except Lean's `Prop` enforces **proof irrelevance**: any two proofs `h₁ h₂ : p` are definitionally equal!",
        steps: [
          {
            id: "f1",
            caption:
              "Every `p : Prop` acts like either `Void` (0 inhabitants) or `()` (at most 1 canonical inhabitant up to definitional equality).",
            durationMs: 2800,
            highlightCode: "h₁ h₂ : p   ⊢   h₁ = h₂   (by rfl!)",
            leanCheck: "example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl",
            visual: {
              template: "curry-howard",
              leftTitle: "Type (Haskell-like)",
              rightTitle: "Prop (Proof-Irrelevant)",
              rows: [
                { leftCode: "Empty / Void", leftLabel: "0 values", rightCode: "False", rightLabel: "Unprovable", active: true },
                { leftCode: "Unit / ()", leftLabel: "1 value", rightCode: "Provable p", rightLabel: "All proofs equal!", active: true }
              ],
              bridgeLabel: "Proof irrelevance collapses all proofs of p into a subsingleton"
            }
          },
          {
            id: "f2",
            caption:
              "That's why Lean calls it a practical coding trick: type checking = proof checking, and because all proofs of `p` are equal, proofs never leak into runtime data.",
            durationMs: 2700,
            highlightCode: "example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl",
            leanCheck: "example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "sub",
                  label: "p : Prop",
                  typeBadge: "Subsingleton",
                  role: "proof",
                  highlight: true,
                  nested: [
                    { label: "h₁ ≡ h₂", typeBadge: "rfl!", role: "value" }
                  ]
                }
              ],
              callout: "Definitional proof irrelevance is built directly into Lean's kernel."
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Definitional Proof Irrelevance in `Prop` (`Sort 0`)",
        takeaway:
          "Unlike Coq's standard `Prop` (where proof irrelevance is an axiom, unless using `SProp`), Lean's `Prop` has **kernel-level definitional proof irrelevance**!",
        steps: [
          {
            id: "p1",
            caption:
              "In Coq `Prop`, `h1 = h2` requires an axiom (only `SProp` is definitionally irrelevant). In Lean 4, `Prop` itself makes `h₁ ≡ h₂` by `rfl`!",
            durationMs: 2900,
            highlightCode: "example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl",
            leanCheck: "example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq / Agda",
              toLang: "Lean 4",
              fromCode: "(* Coq *)  Axiom proof_irrelevance : forall (P:Prop)(p q:P), p = q.\n(* SProp has definitional irrelevance *)",
              toCode: "-- Built right into Lean's Prop kernel!\nexample (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl",
              mappings: [
                { fromTerm: "Coq SProp / Agda Prop", toTerm: "Lean Prop (Sort 0)", note: "Definitional proof irrelevance by default!", active: true },
                { fromTerm: "Large elimination guard", toTerm: "Subsingleton elim", note: "Cannot extract data from `p ∨ q` into `Type`" }
              ],
              insightBanner: "Every `p : Prop` behaves like a strict proposition (subsingleton) automatically."
            }
          },
          {
            id: "p2",
            caption:
              "Consequence: eliminating from `Prop` into `Type` is restricted to subsingleton inductives (like `Eq`, `Acc`, `False`), preserving extraction & erasure.",
            durationMs: 2700,
            highlightCode: "Prop : Type 0   (impredicative + erased)",
            leanCheck: "#check (Prop : Type 0)",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Type 0", subtitle: "Computational data", items: ["Nat", "Bool", "Sum α β"], role: "type" },
                { name: "Prop (Sort 0)", subtitle: "Definitionally proof-irrelevant", items: ["False (empty)", "p (≤ 1 elem)"], active: true, highlightItem: "p (≤ 1 elem)", role: "proof" }
              ],
              elevator: { term: "h₁ ≡ h₂", levelIndex: 1, relationNote: "All inhabitants of p : Prop are definitionally identical" }
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* 7. theorem is really a version of def (p → q → p)                       */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-prop-theorem-as-def",
    conceptTag: "Proving = Writing a Function",
    summary:
      "Proving `theorem t1 : p → q → p` is structurally identical to defining the constant function `fun hp hq => hp`.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Propositions-and-Proofs/",
      sectionId: "working-with-propositions-as-types",
      quoteExact:
        "Note that the theorem command is really a version of the def command: under the propositions and types correspondence, proving the theorem",
      fallbackIndex: 2
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Proving “If P and Q, Then P” Is a Simple Relay",
        takeaway:
          "Proving `p → q → p` is literally building a small machine: someone hands you a proof of `p` and a proof of `q`, and you simply hand back the proof of `p`!",
        steps: [
          {
            id: "b1",
            caption:
              "Our goal is `p → q → p`: “Given proof `hp` of `p`, and proof `hq` of `q`, produce a proof of `p`.”",
            durationMs: 2600,
            highlightCode: "theorem t1 (p q : Prop) : p → q → p",
            leanCheck: "theorem t1 (p q : Prop) : p → q → p := fun hp _hq => hp",
            visual: {
              template: "proof-board",
              scopeLabel: "Goal to prove",
              hypotheses: [],
              goals: [{ expr: "p → q → p", status: "open" }]
            }
          },
          {
            id: "b2",
            caption:
              "Write `fun hp : p => fun hq : q => ...` to accept both proofs onto your desk as green available facts!",
            durationMs: 2800,
            highlightCode: "fun hp : p => fun hq : q => ?",
            leanCheck: "example (p q : Prop) : p → q → p := fun hp _ => hp",
            visual: {
              template: "proof-board",
              scopeLabel: "Inside `fun hp => fun hq =>`",
              hypotheses: [
                { name: "hp", type: "p", fresh: true },
                { name: "hq", type: "q", fresh: true }
              ],
              tactic: { name: "fun hp hq =>", note: "Assumptions move upstairs!", active: true },
              goals: [{ expr: "p", status: "transforming" }]
            }
          },
          {
            id: "b3",
            caption:
              "Now return `hp`! The goal `p` matches `hp : p` exactly — proof complete!",
            durationMs: 2800,
            highlightCode: "theorem t1 (p q : Prop) : p → q → p := fun hp _ => hp",
            leanCheck: "theorem t1_done (p q : Prop) : p → q → p := fun hp _ => hp",
            visual: {
              template: "proof-board",
              scopeLabel: "Goal solved!",
              hypotheses: [
                { name: "hp", type: "p", used: true },
                { name: "hq", type: "q", dim: true }
              ],
              tactic: { name: "return hp", note: "Exact match for goal p!", active: true },
              goals: [{ expr: "p  ✓", status: "solved" }]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "A Theorem Is Literally a Pure Function Returning a Proof",
        takeaway:
          "`theorem` and `def` write the exact same lambda body — `theorem` just tells Lean “this returns a `Prop` proof, so don't unfold its implementation details.”",
        steps: [
          {
            id: "o1",
            caption:
              "Compare the generic function `first<A, B>(a: A, b: B): A => a` with the theorem `t1(hp: p, hq: q): p => hp`. They have the **exact same code**!",
            durationMs: 2800,
            highlightCode: "def first (x : α) (y : β) : α := x\ntheorem t1 (hp : p) (hq : q) : p := hp",
            leanCheck: "def first (x : α) (_ : β) : α := x\ntheorem t1_oop (p q : Prop) (hp : p) (_ : q) : p := hp",
            visual: {
              template: "curry-howard",
              leftTitle: "Generic Function (`def`)",
              rightTitle: "Logical Theorem (`theorem`)",
              rows: [
                { leftCode: "def first : α → β → α", leftLabel: "Return 1st arg", rightCode: "theorem t1 : p → q → p", rightLabel: "Implication", active: true },
                { leftCode: ":= fun x y => x", leftLabel: "Lambda body", rightCode: ":= fun hp hq => hp", rightLabel: "Same lambda!", active: true }
              ],
              bridgeLabel: "Identical implementation — `theorem` marks it opaque & erased",
              unified: true
            }
          },
          {
            id: "o2",
            caption:
              "Think of `theorem` like an `interface`-only contract: callers only care about the signature (`p → q → p`), never the private proof body.",
            durationMs: 2600,
            highlightCode: "theorem t1 : p → q → p := fun hp _ => hp",
            leanCheck: "theorem t1_sig (p q : Prop) : p → q → p := fun hp _ => hp",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java",
              toLang: "Lean 4",
              fromCode: "function first<A, B>(a: A, b: B): A { return a; }",
              toCode: "theorem t1 {p q : Prop} : p → q → p := fun hp _ => hp",
              mappings: [
                { fromTerm: "function body", toTerm: "proof term", note: "Type-checking the return proves the theorem!", active: true },
                { fromTerm: "encapsulated impl", toTerm: "`theorem` opacity", note: "Lean never unfolds theorem bodies" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Proving `p → q → p` Is Literally the `const` Combinator!",
        takeaway:
          "The K combinator (`const :: a -> b -> a`) IS the proof of `p → q → p`! `theorem` is just `def` restricted to `Prop` and marked opaque.",
        steps: [
          {
            id: "f1",
            caption:
              "Recognize `fun x y => x`? That's Haskell's `const` (the K combinator)! Under Curry-Howard, `const` is simultaneously the proof of `p → q → p`.",
            durationMs: 2800,
            highlightCode: "const : α → β → α   ≅   t1 : p → q → p",
            leanCheck: "theorem k_comb (p q : Prop) : p → q → p := fun hp _ => hp",
            visual: {
              template: "curry-howard",
              leftTitle: "Combinator (`def`)",
              rightTitle: "Hilbert Axiom K (`theorem`)",
              rows: [
                { leftCode: "const : α → β → α", leftLabel: "K combinator", rightCode: "t1 : p → q → p", rightLabel: "Weakening axiom", active: true },
                { leftCode: "fun x _ => x", leftLabel: "Ignore 2nd arg", rightCode: "fun hp _ => hp", rightLabel: "Ignore hq!", active: true }
              ],
              bridgeLabel: "Every polymorphic combinator is a tautology!",
              unified: true
            }
          },
          {
            id: "f2",
            caption:
              "Why have `theorem` separately from `def`? Because theorems are never unfolded during normalization and can be checked in parallel!",
            durationMs: 2600,
            highlightCode: "theorem t1 : p → q → p := fun hp _ => hp",
            leanCheck: "theorem t1_par (p q : Prop) : p → q → p := fun hp _ => hp",
            visual: {
              template: "proof-board",
              scopeLabel: "Kernel checks body once, then seals it opaque",
              hypotheses: [
                { name: "hp", type: "p", used: true },
                { name: "hq", type: "q", dim: true }
              ],
              tactic: { name: "exact hp", note: "Sealed as opaque Prop", active: true },
              goals: [{ expr: "p → q → p  ✓", status: "solved" }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "`theorem` = Opaque `Prop`-Valued `def` (Like Coq `Qed`)",
        takeaway:
          "In Lean, writing `theorem` instead of `def` automatically gives you Coq's `Qed` opacity (plus parallel proof checking!) without needing a separate `Defined`/`Qed` terminator.",
        steps: [
          {
            id: "p1",
            caption:
              "Coq chooses transparency at the *end* (`Defined.` vs `Qed.`). Lean chooses it up front: `def` is transparent/computational, `theorem` is opaque in `Prop`!",
            durationMs: 2900,
            highlightCode: "theorem t1 (p q : Prop) : p → q → p := fun hp _ => hp",
            leanCheck: "theorem t1_qed (p q : Prop) : p → q → p := fun hp _ => hp",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq / Rocq",
              toLang: "Lean 4",
              fromCode: "Theorem t1 (p q : Prop) : p -> q -> p.\nProof. exact (fun hp _ => hp). Qed.",
              toCode: "theorem t1 (p q : Prop) : p → q → p :=\n  fun hp _ => hp",
              mappings: [
                { fromTerm: "Theorem ... Qed.", toTerm: "theorem ... :=", note: "Opaque by keyword, no Qed needed", active: true },
                { fromTerm: "Definition ... Defined.", toTerm: "def ... :=", note: "Transparent for reduction", active: true }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "And because Lean's `Prop` is definitionally proof-irrelevant, opacity never hurts rewriting or `rfl` on equalities between proof terms!",
            durationMs: 2700,
            highlightCode: "t1 p q = fun hp _ => hp  (irrelevant in Prop!)",
            leanCheck: "theorem t1_irrel (p q : Prop) : p → q → p := fun hp _ => hp\nexample (p q : Prop) (h : p → q → p) : h = t1_irrel p q := rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "Term-mode proof (zero tactic overhead)",
              hypotheses: [
                { name: "hp", type: "p", used: true },
                { name: "hq", type: "q", dim: true }
              ],
              tactic: { name: "fun hp _ => hp", note: "Checked in parallel by Lean 4", active: true },
              goals: [{ expr: "p → q → p  ✓", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* 8. Conjunction (And.intro h1 h2 builds p ∧ q)                           */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-prop-conjunction-intro",
    conceptTag: "Conjunction (p ∧ q)",
    summary:
      "`And.intro h1 h2` (or `⟨h1, h2⟩`) pairs two proofs into a proof of `p ∧ q`, and `.left`/`.right` unpack them.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Propositions-and-Proofs/",
      sectionId: "conjunction",
      quoteExact:
        "The expression And.intro h1 h2 builds a proof of p ∧ q using proofs h1 : p and h2 : q.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Two-Key Vault (`p ∧ q`)",
        takeaway:
          "Think of `p ∧ q` as a bank vault with TWO keyholes! Hand Lean both keys (`h1 : p` and `h2 : q`) via `And.intro h1 h2` (or `⟨h1, h2⟩`) to pop it open!",
        steps: [
          {
            id: "b1",
            caption:
              "To open the `p ∧ q` vault, ONE key isn't enough — you need both the `p` key (`h1`) AND the `q` key (`h2`)!",
            durationMs: 2600,
            highlightCode: "h1 : p   and   h2 : q",
            leanCheck: "example (p q : Prop) (h1 : p) (h2 : q) : p ∧ q := And.intro h1 h2",
            funTip: "A proposition is a lock; a proof is a key that actually turns it!",
            visual: {
              template: "lock-and-key",
              mode: "and-vault",
              lockTitle: "Twin Vault",
              lockExpr: "p ∧ q",
              keys: [
                { id: "k1", label: "h1 : p", fitsLabel: "Keyhole 1", inserted: true, role: "proof" },
                { id: "k2", label: "h2 : q", fitsLabel: "Keyhole 2", inserted: false, role: "proof" }
              ],
              unlocked: false,
              funCaption: "One key in — still locked! Both keys must turn together."
            }
          },
          {
            id: "b2",
            caption:
              "Insert both keys with `And.intro h1 h2` (shorthand `⟨h1, h2⟩`) — CLICK! The `p ∧ q` vault unlocks!",
            durationMs: 2800,
            highlightCode: "And.intro h1 h2 : p ∧ q   -- or ⟨h1, h2⟩",
            leanCheck: "example (p q : Prop) (h1 : p) (h2 : q) : p ∧ q := ⟨h1, h2⟩",
            visual: {
              template: "lock-and-key",
              mode: "and-vault",
              lockTitle: "Twin Vault",
              lockExpr: "p ∧ q",
              keys: [
                { id: "k1", label: "h1 : p", fitsLabel: "Keyhole 1", inserted: true, role: "proof" },
                { id: "k2", label: "h2 : q", fitsLabel: "Keyhole 2", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "PROVED!",
              funCaption: "Both keys snapped into `⟨h1, h2⟩` — vault unlocked!"
            }
          },
          {
            id: "b3",
            caption:
              "Going backward works too: from a bundle `h : p ∧ q`, pull out the left key with `h.left` and the right key with `h.right`!",
            durationMs: 2700,
            highlightCode: "h.left : p   |   h.right : q",
            leanCheck: "example (p q : Prop) (h : p ∧ q) : q ∧ p := ⟨h.right, h.left⟩",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "andBox",
                  label: "h : p ∧ q",
                  typeBadge: "Key Ring",
                  role: "proof",
                  highlight: true,
                  nested: [
                    { label: "h.left : p", role: "value" },
                    { label: "h.right : q", role: "value" }
                  ]
                }
              ],
              callout: "Swapping `p ∧ q` into `q ∧ p` is just flipping the key ring: `⟨h.right, h.left⟩`!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "`And` Is Just a 2-Field Struct of Proofs",
        takeaway:
          "`And.intro h1 h2` is a constructor `new And(h1, h2)`, and `h.left` / `h.right` are field getters — identical to a `Pair` struct!",
        steps: [
          {
            id: "o1",
            caption:
              "Under the hood, `And` is literally a struct with two fields (`left : a`, `right : b`) and one constructor `And.intro`!",
            durationMs: 2800,
            highlightCode: "structure And (a b : Prop) : Prop where\n  intro :: (left : a) (right : b)",
            leanCheck: "example (p q : Prop) (h : p ∧ q) : q ∧ p := And.intro h.right h.left",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4",
              fromCode: "record Both<P, Q>(P left, Q right) {}\nnew Both<>(h.right(), h.left());",
              toCode: "And.intro h.right h.left\n-- shorthand: ⟨h.right, h.left⟩",
              mappings: [
                { fromTerm: "new Both(a, b)", toTerm: "And.intro a b", note: "Single constructor `⟨a, b⟩`", active: true },
                { fromTerm: "h.left / h.right", toTerm: "h.left / h.right", note: "Dot-notation field access!", active: true }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Swap fields and construct a new `And` to prove `p ∧ q → q ∧ p` in one line — no loops, no assertions, pure type-checked construction.",
            durationMs: 2600,
            highlightCode: "fun h : p ∧ q => ⟨h.right, h.left⟩",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := fun h => ⟨h.right, h.left⟩",
            visual: {
              template: "function-pipe",
              machineName: "swap",
              machineSignature: "(p ∧ q) → (q ∧ p)",
              input: { label: "⟨hp, hq⟩", type: "p ∧ q", stage: "inside" },
              stages: [{ label: "⟨h.right, h.left⟩", sublabel: "re-pack fields", active: true, role: "proof" }],
              output: { label: "⟨hq, hp⟩", type: "q ∧ p", visible: true, role: "proof" }
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Conjunction `p ∧ q` = Tuple `(a, b)` Inside `Prop`",
        takeaway:
          "`And.intro` / `⟨h1, h2⟩` mirrors `(,)`, and `And.left`/`And.right` mirror `fst`/`snd` — logical `∧` is literally a product type in `Prop`!",
        steps: [
          {
            id: "f1",
            caption:
              "Data pairs `(x, y) : α × β` and proof pairs `⟨h1, h2⟩ : p ∧ q` are exact mirrors — even pattern matching works identically!",
            durationMs: 2800,
            highlightCode: "fun ⟨hp, hq⟩ => ⟨hq, hp⟩",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := fun ⟨hp, hq⟩ => ⟨hq, hp⟩",
            visual: {
              template: "curry-howard",
              leftTitle: "Product in Type (`×`)",
              rightTitle: "Conjunction in Prop (`∧`)",
              rows: [
                { leftCode: "Prod.mk x y  /  (x, y)", leftLabel: "Pair intro", rightCode: "And.intro h1 h2  /  ⟨h1, h2⟩", rightLabel: "And intro", active: true },
                { leftCode: "p.1 / p.2", leftLabel: "Projections", rightCode: "h.left / h.right", rightLabel: "And elim", active: true }
              ],
              bridgeLabel: "Conjunction IS the categorical product in Prop",
              unified: true
            }
          },
          {
            id: "f2",
            caption:
              "Notice `⟨...⟩` (anonymous constructor syntax) works for ANY single-constructor structure in Lean, including `And`, `Prod`, and `Exists`.",
            durationMs: 2600,
            highlightCode: "⟨h1, h2⟩ : p ∧ q",
            leanCheck: "example (p q : Prop) (h1 : p) (h2 : q) : p ∧ q := ⟨h1, h2⟩",
            visual: {
              template: "inductive-tree",
              rootLabel: "And p q (p ∧ q)",
              rootType: "structure : Prop",
              probe: { label: "h1 : p, h2 : q", targetBranchIndex: 0 },
              branches: [
                { ctor: "And.intro ⟨h1, h2⟩", payload: "left : p, right : q", result: "builds p ∧ q", active: true, role: "proof" },
                { ctor: "h.left / h.right", payload: "destructures h", result: "extracts p or q", role: "value" }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "`And.intro` (`⟨_, _⟩`) + Dot-Projection Notation",
        takeaway:
          "Same inductive `and`/`conj` as Coq, plus Lean's anonymous constructor `⟨h1, h2⟩` and dot-projections `h.1`/`h.2` (or `h.left`/`h.right`) make term proofs ultra-compact.",
        steps: [
          {
            id: "p1",
            caption:
              "Compare Coq's `conj h1 h2` and `proj1`/`proj2` with Lean's `And.intro h1 h2`, `⟨h1, h2⟩`, and dot-notation `h.left` / `h.1`.",
            durationMs: 2800,
            highlightCode: "⟨h1, h2⟩   |   h.left   |   h.1",
            leanCheck: "example (p q : Prop) (h : p ∧ q) : q ∧ p := ⟨h.2, h.1⟩",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq / Isabelle",
              toLang: "Lean 4",
              fromCode: "Coq:      conj (proj2 H) (proj1 H)\nIsabelle: conjI (conjunct2 H) (conjunct1 H)",
              toCode: "Lean:     And.intro h.right h.left\n          -- or simply: ⟨h.2, h.1⟩",
              mappings: [
                { fromTerm: "conj / conjI", toTerm: "And.intro / ⟨_, _⟩", note: "Anonymous constructor sugar", active: true },
                { fromTerm: "proj1 H", toTerm: "h.left / h.1", note: "Generalized field dot-notation", active: true }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "And because `And` is a `structure` (single constructor), Lean supports η-like destructuring directly in binders: `fun ⟨hp, hq⟩ => ⟨hq, hp⟩`.",
            durationMs: 2700,
            highlightCode: "example : p ∧ q → q ∧ p := fun ⟨hp, hq⟩ => ⟨hq, hp⟩",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := fun ⟨hp, hq⟩ => ⟨hq, hp⟩",
            visual: {
              template: "proof-board",
              scopeLabel: "Term-mode ∧-elim & ∧-intro",
              hypotheses: [
                { name: "hp", type: "p", used: true },
                { name: "hq", type: "q", used: true }
              ],
              tactic: { name: "fun ⟨hp, hq⟩ => ⟨hq, hp⟩", note: "Zero tactic boilerplate", active: true },
              goals: [{ expr: "q ∧ p  ✓", status: "solved" }]
            }
          }
        ]
      }
    }
  }
];
