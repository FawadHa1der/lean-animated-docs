import type { ParagraphExplanation } from "@lad/core";

export const TPIL4_PROP_EXPLANATIONS: readonly ParagraphExplanation[] = [
  /* ---------------------------------------------------------------------- */
  /* 6. Propositions as Types (coding trick / valid key vs empty vault)      */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-prop-as-types",
    conceptTag: "Propositions as Types",
    summary:
      "Each proposition p is encoded as a type: empty if p is false, and holding a proof element if p is true.",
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
        title: "Truth Vaults: If a Key Fits, the Claim Is True!",
        takeaway:
          "Picture any math claim p as a locked vault: if you can hand Lean a real key (hp : p), the claim is True! If the claim is False, no key can ever fit inside.",
        analogy: {
          world: "Truth Vaults: If a Key Fits, It Is True!",
          setting:
            "Every mathematical statement is a lock waiting for evidence; true statements accept a proof key while false ones stay sealed forever.",
          icon: "lock",
          bridge: [
            { realLife: "True claim", inLean: "2 + 2 = 4 : Prop" },
            { realLife: "Valid key", inLean: "rfl : 2 + 2 = 4" },
            { realLife: "Impossible lock", inLean: "False (empty)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Click the rfl key below to unlock the claim 2 + 2 = 4! Because a matching key fits this lock, Lean stamps the statement TRUE!",
            durationMs: 2800,
            highlightCode: "example : 2 + 2 = 4 := rfl",
            leanCheck: "example : 2 + 2 = 4 := rfl",
            funTip: "A claim is just a lock; a proof is the key that actually opens it!",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "Math Claim Vault",
              lockExpr: "2 + 2 = 4",
              keys: [
                { id: "k1", label: "rfl", fitsLabel: "Checks 4 equals 4", inserted: false, role: "proof" }
              ],
              unlocked: false,
              stampText: "TRUE · KEY FITS!",
              funCaption: "Click the rfl key to unlock 2 + 2 = 4!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Test Claims",
            caption:
              "Now test four statements in the Provable Claim sorter! True claims hold a valid ticket (rfl or trivial), while false claims like 2 + 2 = 5 have zero keys and bonk right off!",
            durationMs: 2900,
            highlightCode: "#check (2 + 2 = 4 : Prop)\nexample : True := trivial",
            leanCheck: "#check (2 + 2 = 4 : Prop)\nexample : True := trivial",
            visual: {
              template: "shape-sorter",
              slotTitle: "Provable Claim",
              slotShape: "diamond",
              slotType: "Has a Key → TRUE!",
              slotHint: "Only true claims hold a valid ticket",
              role: "proof",
              pegs: [
                {
                  id: "eq4",
                  label: "rfl : 2+2=4",
                  typeName: "Valid Key",
                  fits: true,
                  reaction: "Click! Both sides equal 4, so the ticket snaps right in!",
                  selected: true
                },
                {
                  id: "triv",
                  label: "trivial:True",
                  typeName: "Valid Key",
                  fits: true,
                  reaction: "Click! True always holds the built-in ticket called trivial!"
                },
                {
                  id: "eq5",
                  label: "2 + 2 = 5",
                  typeName: "Empty Vault",
                  fits: false,
                  reaction: "Bonk! No valid ticket can ever open 2 + 2 = 5!"
                },
                {
                  id: "fls",
                  label: "False",
                  typeName: "Empty Vault",
                  fits: false,
                  reaction: "Bonk! False is the permanently empty vault — zero keys exist!"
                }
              ],
              promptHint: "Tap each claim to see whether a valid proof key exists:"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "That is Lean's clever coding trick: checking whether your proof opens a claim uses the EXACT same shape checker as checking 42 : Nat!",
            durationMs: 2800,
            highlightCode: "example (p : Prop) (hp : p) : p := hp",
            leanCheck: "example (p : Prop) (hp : p) : p := hp",
            visual: {
              template: "curry-howard",
              leftTitle: "Data World",
              rightTitle: "Logic World",
              rows: [
                { leftCode: "Nat", leftLabel: "Box shape", rightCode: "p : Prop", rightLabel: "Claim vault", active: true },
                { leftCode: "42 : Nat", leftLabel: "Item in box", rightCode: "hp : p", rightLabel: "Key for p", active: true }
              ],
              bridgeLabel: "One single checker verifies BOTH!",
              unified: true
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compile-Time Witness Tokens (True ≈ Unit, False ≈ never)",
        takeaway:
          "Think of p : Prop like a TypeScript branded witness type: provable claims accept a zero-cost compile-time token, while false claims behave like never and cannot be instantiated.",
        analogy: {
          world: "Compile-Time Witness Tokens (True ≈ Unit, False ≈ never)",
          setting:
            "Every assertion becomes a branded compile-time type that erases to zero runtime bytes once checked.",
          icon: "scanner",
          bridge: [
            { realLife: "False claim", inLean: "False : Prop", familiar: "TS never type" },
            { realLife: "Proof token", inLean: "hp : p", familiar: "Witness<P>" },
            { realLife: "Zero overhead", inLean: "Prop erasure", familiar: "0 bytes runtime" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Play With It",
            caption:
              "Test candidate witness tokens in the Witness<P> slot: trivial and rfl satisfy their contracts at compile time, while never (False) has zero constructors.",
            durationMs: 2800,
            highlightCode: "example : True := trivial",
            leanCheck: "example : True := trivial",
            funTip: "Think of Prop proofs as mathematically exhaustive unit tests that compile to 0 runtime bytes!",
            visual: {
              template: "shape-sorter",
              slotTitle: "Witness<P> Slot",
              slotShape: "diamond",
              slotType: "Compile Witness",
              slotHint: "Must compile as a valid Prop proof",
              role: "proof",
              pegs: [
                {
                  id: "oTriv",
                  label: "trivial:True",
                  typeName: "Unit-like",
                  fits: true,
                  reaction: "Compiles cleanly — True has a single trivial witness.",
                  selected: true
                },
                {
                  id: "oRfl",
                  label: "rfl : 2+2=4",
                  typeName: "Eq Witness",
                  fits: true,
                  reaction: "Type checks at compile time and erases completely from the binary!"
                },
                {
                  id: "oNever",
                  label: "never:False",
                  typeName: "Empty Type",
                  fits: false,
                  reaction: "Compile error — False is like TypeScript never and cannot be constructed!"
                }
              ],
              promptHint: "Click a token to test compile-time witness checking:"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Erasure Gate",
            caption:
              "Because Lean only cares whether a proof exists (not which proof you built), valid Prop witnesses pass the compiler gate and disappear at runtime!",
            durationMs: 2800,
            highlightCode: "theorem okOop : 2 + 2 = 4 := rfl",
            leanCheck: "theorem okOop : 2 + 2 = 4 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Compile-Time Proof Gate",
              gateRule: "Verify witness at compile time, then erase Prop to 0 runtime bytes",
              scannerLabel: "Witness Check",
              visitors: [
                {
                  id: "ok",
                  name: "rfl : 2+2=4",
                  badge: "Valid Prop",
                  pass: true,
                  verdict: "Verified",
                  reason: "Type-checked by the compiler and erased to 0 bytes in native code."
                },
                {
                  id: "triv",
                  name: "trivial : True",
                  badge: "True Witness",
                  pass: true,
                  verdict: "Cleared",
                  reason: "Proves True statically without allocating any runtime object."
                },
                {
                  id: "bad",
                  name: "rfl : 2+2=5",
                  badge: "False Claim",
                  pass: false,
                  verdict: "Rejected",
                  reason: "Build fails immediately — 4 is not equal to 5, so no witness exists."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Map TypeScript's never and branded Witness<P> directly onto Lean's False and hp : p.",
            durationMs: 2700,
            highlightCode: "example (p : Prop) (hp : p) : p := hp",
            leanCheck: "example (p : Prop) (hp : p) : p := hp",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java",
              toLang: "Lean 4",
              fromCode: "type Impossible = never;       // 0 values\ntype Verified<P> = Witness<P>; // proves P!",
              toCode: "False : Prop   -- empty type (0 proofs)\nhp : p         -- proof witness of p",
              mappings: [
                { fromTerm: "never (empty)", toTerm: "False : Prop", note: "Unconstructible at compile time", active: true },
                { fromTerm: "Witness<P> token", toTerm: "hp : p", note: "Compiles iff P holds; 0 runtime cost", active: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Void vs Unit With Kernel Proof Irrelevance",
        takeaway:
          "Every p : Prop behaves like Haskell Void (0 values) or Unit (at most 1 value), because Lean's kernel makes any two proofs h₁ h₂ : p equal by rfl!",
        analogy: {
          world: "Void vs Unit With Kernel Proof Irrelevance",
          setting:
            "Every proposition collapses to either an empty Void or a single-element subsingleton where all proofs weigh the same.",
          icon: "scale",
          bridge: [
            { realLife: "Empty type", inLean: "False", familiar: "Haskell Void" },
            { realLife: "Subsingleton", inLean: "Provable p", familiar: "Unit ()" },
            { realLife: "Irrelevance", inLean: "h₁ = h₂ (rfl)", familiar: "All proofs eq" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Under Curry-Howard, unlocking p : Prop simply means exhibiting an inhabitant hp : p. Click the key below to witness p!",
            durationMs: 2800,
            highlightCode: "example (p : Prop) (hp : p) : p := hp",
            leanCheck: "example (p : Prop) (hp : p) : p := hp",
            funTip: "Any two proofs h₁ h₂ : p of the same Prop are definitionally identical by rfl!",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "Prop Subsingleton",
              lockExpr: "p : Prop",
              keys: [
                { id: "kf", label: "hp : p", fitsLabel: "Any proof unlocks p", inserted: false, role: "proof" }
              ],
              unlocked: false,
              stampText: "INHABITED ✓",
              funCaption: "Click hp : p to inhabit p — every proof unlocks it identically!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Proof Irrelevance",
            caption:
              "Weigh two completely separate proofs h₁ : p and h₂ : p on the balance scale — Lean's kernel declares them definitionally equal by rfl!",
            durationMs: 2800,
            highlightCode: "example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl",
            leanCheck: "example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl",
            visual: {
              template: "balance-scale",
              title: "Kernel Proof Irrelevance",
              leftPan: { label: "Proof 1", expr: "h₁ : p", badge: "Prop" },
              rightPan: { label: "Proof 2", expr: "h₂ : p", badge: "Prop" },
              initialTilt: "balanced",
              steps: [
                {
                  id: "s1",
                  buttonLabel: "Compare h₁ vs h₂",
                  leftExpr: "h₁",
                  rightExpr: "h₂",
                  tilt: "balanced",
                  rule: "Prop subsingleton",
                  note: "Regardless of how h₁ and h₂ were constructed, Prop erases their internal structure."
                },
                {
                  id: "s2",
                  buttonLabel: "Close with rfl",
                  leftExpr: "h₁ : p",
                  rightExpr: "h₂ : p",
                  tilt: "balanced",
                  rule: "h₁ ≡ h₂ by rfl",
                  note: "Definitional equality succeeds immediately with zero axioms!"
                }
              ],
              stamp: "≡ rfl (Prop)"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Type vs Prop",
            caption:
              "Compare Haskell's Void/Unit in Type with Lean's False and subsingleton Prop — and note False.elim plays absurd's role.",
            durationMs: 2700,
            highlightCode: "example (h : False) : Nat := False.elim h",
            leanCheck: "example (h : False) : Nat := False.elim h",
            visual: {
              template: "curry-howard",
              leftTitle: "Type (Data)",
              rightTitle: "Prop (Subsingleton)",
              rows: [
                { leftCode: "Empty / Void", leftLabel: "0 values", rightCode: "False", rightLabel: "Unprovable", active: true },
                { leftCode: "Unit / ()", leftLabel: "1 value", rightCode: "Provable p", rightLabel: "h₁ ≡ h₂", active: true }
              ],
              bridgeLabel: "Proof irrelevance prevents proofs from leaking into data",
              unified: true
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Definitional Proof Irrelevance in Prop (Sort 0)",
        takeaway:
          "Unlike Coq's standard Prop (where proof irrelevance needs an axiom), Lean 4's Prop behaves like Coq SProp by default: h₁ ≡ h₂ definitionally by rfl!",
        analogy: {
          world: "Definitional Proof Irrelevance in Prop (Sort 0)",
          setting:
            "Every proposition inhabits a strict, impredicative Sort 0 where all proof objects equate judgmentally.",
          icon: "scale",
          bridge: [
            { realLife: "Strict Prop", inLean: "Prop = Sort 0", familiar: "Coq SProp" },
            { realLife: "Judgmental eq", inLean: "h₁ = h₂ := rfl", familiar: "No PI axiom" },
            { realLife: "Elim guard", inLean: "Subsingleton", familiar: "Large elim rule" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Irrelevance Scale",
            caption:
              "Weigh arbitrary h₁ h₂ : p on the kernel scale: unlike standard Coq Prop, Lean proves h₁ = h₂ by rfl without asserting a proof_irrelevance axiom!",
            durationMs: 2900,
            highlightCode: "example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl",
            leanCheck: "example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl",
            funTip: "Lean's default Prop gives you Coq SProp's definitional irrelevance everywhere automatically!",
            visual: {
              template: "balance-scale",
              title: "Sort 0 Definitional Irrelevance",
              leftPan: { label: "Term h₁", expr: "h₁ : p", badge: "Sort 0" },
              rightPan: { label: "Term h₂", expr: "h₂ : p", badge: "Sort 0" },
              initialTilt: "balanced",
              steps: [
                {
                  id: "ir1",
                  buttonLabel: "Check sort of p",
                  leftExpr: "p : Prop",
                  rightExpr: "Sort 0",
                  tilt: "balanced",
                  rule: "Kernel sort check",
                  note: "Kernel detects that p inhabits Sort 0 (Prop)."
                },
                {
                  id: "ir2",
                  buttonLabel: "Equate h₁ ≡ h₂",
                  leftExpr: "h₁",
                  rightExpr: "h₂",
                  tilt: "balanced",
                  rule: "Judgmental rfl",
                  note: "Kernel equates any two inhabitants of the same Prop immediately!"
                }
              ],
              stamp: "≡ SProp-style"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Sort 0 vs Sort 1",
            caption:
              "Explore the clickable tower: separating computational Type 0 from proof-irrelevant Prop (Sort 0) enables sound erasure and restricts large elimination to subsingletons.",
            durationMs: 2800,
            highlightCode: "#check (Prop : Type 0)\n#check (False : Prop)",
            leanCheck: "#check (Prop : Type 0)\n#check (False : Prop)",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Type 0 (Sort 1)", subtitle: "Computational data", items: ["Nat", "Bool", "Sum α β"], role: "type" },
                { name: "Prop (Sort 0)", subtitle: "Proof-irrelevant & erased", items: ["False (empty)", "p (≤ 1 elem)"], active: true, highlightItem: "p (≤ 1 elem)", role: "proof" }
              ],
              elevator: { term: "h₁ ≡ h₂", levelIndex: 1, relationNote: "Subsingleton elimination guards Prop → Type" }
            }
          },
          {
            id: "p3",
            stepBadge: "3. Prover Bridge",
            caption:
              "Compare Coq Prop + proof_irrelevance axiom and Coq SProp against Lean 4's built-in Prop and False.elim.",
            durationMs: 2700,
            highlightCode: "example (p : Prop) (h : False) : p := h.elim",
            leanCheck: "example (p : Prop) (h : False) : p := h.elim",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq / Agda",
              toLang: "Lean 4",
              fromCode: "(* Coq *) Axiom proof_irrelevance : ...\n(* SProp has definitional irrelevance *)",
              toCode: "-- Built right into Lean's Prop kernel!\nexample (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl",
              mappings: [
                { fromTerm: "Coq SProp", toTerm: "Lean Prop (Sort 0)", note: "Definitional irrelevance by default", active: true },
                { fromTerm: "Large elim guard", toTerm: "Subsingleton elim", note: "Allows Eq, Acc, False; blocks Or → Type", active: true }
              ]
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
      "Proving theorem t1 : p → q → p is structurally identical to defining the constant function fun hp hq => hp.",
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
        title: "The Coat-Check Counter: Same Relay, Sealed Receipt",
        takeaway:
          "Proving p → q → p uses the exact same relay as def (accept hp and hq, hand back hp) — theorem simply stamps and seals the finished receipt!",
        analogy: {
          world: "The Coat-Check Counter: Open Recipe vs Sealed Receipt",
          setting:
            "Both def and theorem follow the exact same relay rule, except def stays open to run while theorem stamps a sealed proof receipt.",
          icon: "notebook",
          bridge: [
            { realLife: "Hand in tickets", inLean: "hp : p, hq : q" },
            { realLife: "Hand back first", inLean: "fun hp _ => hp" },
            { realLife: "Sealed receipt", inLean: "theorem t1" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Toggle between Open Recipe (def) and Sealed Receipt (theorem)! Both write the exact same hand-back-the-first-item rule — theorem simply seals it after checking.",
            durationMs: 2900,
            highlightCode: "def firstB (x : Nat) (_ : Bool) : Nat := x\nexample : firstB 7 true = 7 := rfl",
            leanCheck: "def firstB (x : Nat) (_ : Bool) : Nat := x\nexample : firstB 7 true = 7 := rfl",
            funTip: "A theorem is just a def whose job is to hand back a checked proof instead of a number!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Open Recipe (def) vs Sealed Receipt (theorem)",
              subtitle: "Same relay body — different seal!",
              toggleA: "Sealed Receipt",
              toggleB: "Open Recipe (def)",
              items: [
                {
                  id: "r1",
                  label: "Input 1: hp / x",
                  detail: "Takes the first item (a number x in def, or a proof hp of p in theorem).",
                  badge: "Kept",
                  active: true
                },
                {
                  id: "r2",
                  label: "Input 2: hq / y",
                  detail: "Accepts the second item and safely ignores it with an underscore _.",
                  badge: "Ignored"
                },
                {
                  id: "r3",
                  label: "Output: hp / x",
                  detail: "def stays open so you can run firstB 7 true; theorem seals the verified proof!",
                  badge: "Same Body"
                }
              ],
              hint: "Switch tabs or click any line to compare def and theorem"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Forge the Key",
            caption:
              "Now strike the anvil to forge theorem t1B : p → q → p! Given a key for p and a key for q, the forged relay simply hands back the key for p.",
            durationMs: 2800,
            highlightCode: "theorem t1B (p q : Prop) : p → q → p :=\n  fun hp _ => hp",
            leanCheck: "theorem t1B (p q : Prop) : p → q → p := fun hp _ => hp",
            visual: {
              template: "lock-and-key",
              mode: "forge",
              lockTitle: "Implication Forge",
              lockExpr: "p → q → p",
              keys: [
                { id: "k1", label: "hp : p", fitsLabel: "First ticket", inserted: true, role: "proof" },
                { id: "k2", label: "hq : q", fitsLabel: "Second ticket", inserted: true, role: "neutral" }
              ],
              unlocked: true,
              forgeOutput: "fun hp _=>hp",
              stampText: "FORGED ✓",
              funCaption: "Strike the anvil to forge the relay key proving p → q → p!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Test the relay pipe with different pairs of claims below — whatever p and q are, handing back the first proof always opens the goal p!",
            durationMs: 2800,
            highlightCode: "example (p q : Prop) (hp : p) (hq : q) : p :=\n  (fun a _ => a) hp hq",
            leanCheck: "example (p q : Prop) (hp : p) (hq : q) : p := (fun a _ => a) hp hq",
            visual: {
              template: "function-pipe",
              machineName: "t1B relay",
              machineSignature: "p → q → p",
              input: { label: "(hp, hq)", type: "Proofs", stage: "inside" },
              stages: [{ label: "return 1st proof", sublabel: "fun hp _ => hp", active: true, role: "proof" }],
              output: { label: "hp", type: "p", visible: true, role: "proof" },
              interactiveInputs: [
                { label: "hp, hq", result: "hp : p", note: "Returns the proof of p immediately!" },
                { label: "rfl, trivial", result: "rfl : 2+2=4", note: "Works for concrete math claims too!" },
                { label: "trivial, rfl", result: "trivial : True", note: "Always hands back the first proof!" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Public Interface Contract vs Transparent Helper",
        takeaway:
          "theorem and def share the exact same lambda body — theorem marks the result as an opaque, zero-runtime-cost Prop contract so callers depend only on its signature.",
        analogy: {
          world: "Public Interface Contract vs Transparent Helper",
          setting:
            "Compare a compiled helper method against an interface-only proof guarantee whose private body is sealed and erased.",
          icon: "notebook",
          bridge: [
            { realLife: "Open helper", inLean: "def first", familiar: "Public method" },
            { realLife: "Sealed contract", inLean: "theorem t1", familiar: "Interface spec" },
            { realLife: "Erased proof", inLean: "Prop body", familiar: "0 bytes binary" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Compare",
            caption:
              "Toggle between Opaque Contract (theorem) and Transparent Helper (def): both write fun x _ => x, but theorem seals the implementation and compiles to zero bytes!",
            durationMs: 2900,
            highlightCode: "def firstOop (x : α) (_ : β) : α := x\ntheorem t1Oop (p q : Prop) (hp : p) (_ : q) : p := hp",
            leanCheck: "def firstOop (x : α) (_ : β) : α := x\ntheorem t1Oop (p q : Prop) (hp : p) (_ : q) : p := hp",
            funTip: "Think of theorem as an interface guarantee whose private body callers can never inspect!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "theorem Contract vs def Helper",
              subtitle: "Identical lambda, opposite visibility",
              toggleA: "theorem (Sealed)",
              toggleB: "def (Compiled)",
              items: [
                {
                  id: "o1i",
                  label: "Same lambda body",
                  detail: "Both firstOop and t1Oop literally write fun a _ => a.",
                  badge: "Identical",
                  active: true
                },
                {
                  id: "o2i",
                  label: "Opacity boundary",
                  detail: "Lean unfolds def during typechecking, but never unfolds a theorem body.",
                  badge: "Encapsulated"
                },
                {
                  id: "o3i",
                  label: "Runtime output",
                  detail: "def compiles to native machine code; theorem erases to 0 bytes!",
                  badge: "Zero Cost"
                }
              ],
              hint: "Toggle modes or click rows to inspect theorem vs def"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Forge Contract",
            caption:
              "Strike the forge to build theorem t1SigOop : p → q → p using the exact same lambda syntax as any generic method.",
            durationMs: 2800,
            highlightCode: "theorem t1SigOop (p q : Prop) : p → q → p :=\n  fun hp _ => hp",
            leanCheck: "theorem t1SigOop (p q : Prop) : p → q → p := fun hp _ => hp",
            visual: {
              template: "lock-and-key",
              mode: "forge",
              lockTitle: "Contract Forge",
              lockExpr: "p → q → p",
              keys: [
                { id: "ok1", label: "hp : p", fitsLabel: "Arg 1 (returned)", inserted: true, role: "proof" },
                { id: "ok2", label: "_ : q", fitsLabel: "Arg 2 (unused)", inserted: true, role: "neutral" }
              ],
              unlocked: true,
              forgeOutput: "fun hp _=>hp",
              stampText: "SEALED ✓",
              funCaption: "Strike the anvil to forge the compile-time contract!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Side-by-Side",
            caption:
              "Every generic selector first : α → β → α corresponds 1-to-1 with theorem t1 : p → q → p.",
            durationMs: 2600,
            highlightCode: "def firstValOop (x : α) (_ : β) : α := x\nexample : firstValOop \"hi\" 42 = \"hi\" := rfl",
            leanCheck: "def firstValOop (x : α) (_ : β) : α := x\nexample : firstValOop \"hi\" 42 = \"hi\" := rfl",
            visual: {
              template: "curry-howard",
              leftTitle: "Generic Function (def)",
              rightTitle: "Theorem (theorem)",
              rows: [
                { leftCode: "def first : α → β → α", leftLabel: "Return 1st arg", rightCode: "theorem t1 : p → q → p", rightLabel: "Implication", active: true },
                { leftCode: "fun x _ => x", leftLabel: "Lambda body", rightCode: "fun hp _ => hp", rightLabel: "Same lambda!", active: true }
              ],
              bridgeLabel: "Identical implementation — theorem adds opacity and erasure",
              unified: true
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "The K Combinator (const) Sealed as an Opaque Theorem",
        takeaway:
          "Haskell's const (the K combinator) IS the proof of Hilbert Axiom K (p → q → p); theorem simply marks a Prop-valued def opaque and parallel-checkable!",
        analogy: {
          world: "The K Combinator (const) Sealed as a Theorem",
          setting:
            "The exact same K combinator computes const on data and proves weakening in logic, with theorem preventing δ-unfolding.",
          icon: "notebook",
          bridge: [
            { realLife: "K combinator", inLean: "fun hp _ => hp", familiar: "Haskell const" },
            { realLife: "Opaque seal", inLean: "theorem", familiar: "No δ-unfolding" },
            { realLife: "Parallel check", inLean: "theorem body", familiar: "Off main path" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Interactive Compare",
            caption:
              "Toggle between Opaque Theorem (kCombFp) and Transparent Combinator (const): theorem skips δ-unfolding so Lean can verify proof bodies in parallel!",
            durationMs: 2900,
            highlightCode: "theorem kCombFp (p q : Prop) : p → q → p :=\n  fun hp _ => hp",
            leanCheck: "theorem kCombFp (p q : Prop) : p → q → p := fun hp _ => hp",
            funTip: "Every polymorphic combinator you know from FP is already a logical tautology!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "const Combinator vs Opaque Theorem",
              subtitle: "K combinator in Type vs Prop",
              toggleA: "theorem (Opaque)",
              toggleB: "def const (Open)",
              items: [
                {
                  id: "f1i",
                  label: "K Combinator",
                  detail: "fun hp _ => hp is literally Haskell's const :: a -> b -> a.",
                  badge: "Hilbert K",
                  active: true
                },
                {
                  id: "f2i",
                  label: "δ-reduction",
                  detail: "def const reduces on #eval; theorem stays opaque during typechecking.",
                  badge: "No Unfold"
                },
                {
                  id: "f3i",
                  label: "Parallelism",
                  detail: "Because downstream code never unfolds theorem bodies, Lean checks them in parallel!",
                  badge: "Fast Builds"
                }
              ],
              hint: "Toggle between opaque theorem and transparent def"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Forge Axiom K",
            caption:
              "Strike the forge to synthesize Hilbert Axiom K directly from the const combinator.",
            durationMs: 2800,
            highlightCode: "def constFp (a : α) (_ : β) : α := a\nexample : constFp 5 \"x\" = 5 := rfl",
            leanCheck: "def constFp (a : α) (_ : β) : α := a\nexample : constFp 5 \"x\" = 5 := rfl",
            visual: {
              template: "lock-and-key",
              mode: "forge",
              lockTitle: "Hilbert Axiom K Forge",
              lockExpr: "p → q → p",
              keys: [
                { id: "fk1", label: "hp : p", fitsLabel: "Preserved", inserted: true, role: "proof" },
                { id: "fk2", label: "hq : q", fitsLabel: "Dropped", inserted: true, role: "neutral" }
              ],
              unlocked: true,
              forgeOutput: "const hp hq",
              stampText: "AXIOM K ✓",
              funCaption: "Strike the anvil — const proves p → q → p!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Curry-Howard View",
            caption:
              "const : α → β → α in Type and t1ParFp : p → q → p in Prop are the exact same K combinator.",
            durationMs: 2600,
            highlightCode: "theorem t1ParFp (p q : Prop) : p → q → p :=\n  fun hp _ => hp",
            leanCheck: "theorem t1ParFp (p q : Prop) : p → q → p := fun hp _ => hp",
            visual: {
              template: "curry-howard",
              leftTitle: "Combinator (def)",
              rightTitle: "Hilbert K (theorem)",
              rows: [
                { leftCode: "const : α → β → α", leftLabel: "K combinator", rightCode: "t1 : p → q → p", rightLabel: "Weakening", active: true },
                { leftCode: "fun x _ => x", leftLabel: "Drop 2nd arg", rightCode: "fun hp _ => hp", rightLabel: "Drop hq!", active: true }
              ],
              bridgeLabel: "Polymorphic combinators correspond 1-to-1 with tautologies",
              unified: true
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Upfront Qed Opacity (theorem vs def)",
        takeaway:
          "Coq chooses transparency at the end (Defined vs Qed); Lean chooses upfront: def is transparent, while theorem is opaque in Prop and parallel-checked — without breaking rfl thanks to proof irrelevance!",
        analogy: {
          world: "Upfront Qed Opacity (theorem vs def)",
          setting:
            "Declare opacity in the header keyword so the elaborator skips unfolding while proof irrelevance preserves definitional equality.",
          icon: "notebook",
          bridge: [
            { realLife: "Opaque Prop", inLean: "theorem ... :=", familiar: "Coq Theorem Qed" },
            { realLife: "Transparent", inLean: "def ... :=", familiar: "Coq Defined." },
            { realLife: "PI synergy", inLean: "h = t1 by rfl", familiar: "Never blocks eq" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Interactive Compare",
            caption:
              "Unlike Coq where transparency is chosen at the end (Defined vs Qed), Lean picks it upfront: toggle theorem (opaque, parallel-checked) vs def (transparent).",
            durationMs: 2900,
            highlightCode: "theorem t1QedP (p q : Prop) : p → q → p :=\n  fun hp _ => hp",
            leanCheck: "theorem t1QedP (p q : Prop) : p → q → p := fun hp _ => hp",
            funTip: "Upfront opacity lets Lean check theorem bodies in parallel without waiting on earlier proofs!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Upfront Qed (theorem) vs Defined (def)",
              subtitle: "Header keyword fixes opacity immediately",
              toggleA: "theorem (Qed)",
              toggleB: "def (Defined)",
              items: [
                {
                  id: "p1i",
                  label: "Keyword choice",
                  detail: "theorem commits to Qed-style opacity upfront; def stays transparent for δ-reduction.",
                  badge: "Upfront",
                  active: true
                },
                {
                  id: "p2i",
                  label: "Parallel kernel",
                  detail: "Other declarations depend only on the type of theorem, enabling async checking.",
                  badge: "Async"
                },
                {
                  id: "p3i",
                  label: "No rfl friction",
                  detail: "Definitional proof irrelevance equates any two proofs of p → q → p despite opacity!",
                  badge: "Sort 0 PI"
                }
              ],
              hint: "Toggle modes to contrast Lean theorem and def"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Opacity + Irrelevance",
            caption:
              "Weigh an arbitrary proof h against the opaque theorem t1IrrelP p q: even though t1IrrelP never unfolds, proof irrelevance balances them by rfl!",
            durationMs: 2800,
            highlightCode: "theorem t1IrrelP (p q : Prop) : p → q → p := fun hp _ => hp\nexample (p q : Prop) (h : p → q → p) : h = t1IrrelP p q := rfl",
            leanCheck: "theorem t1IrrelP (p q : Prop) : p → q → p := fun hp _ => hp\nexample (p q : Prop) (h : p → q → p) : h = t1IrrelP p q := rfl",
            visual: {
              template: "balance-scale",
              title: "Opaque Theorem Still Balances by rfl",
              leftPan: { label: "Any Proof h", expr: "h : p → q → p", badge: "Prop" },
              rightPan: { label: "Opaque Theorem", expr: "t1IrrelP p q", badge: "Sealed" },
              initialTilt: "balanced",
              steps: [
                {
                  id: "q1",
                  buttonLabel: "Check opacity",
                  leftExpr: "h",
                  rightExpr: "t1IrrelP p q",
                  tilt: "balanced",
                  rule: "No unfolding needed",
                  note: "Kernel never unfolds t1IrrelP because it is declared with theorem."
                },
                {
                  id: "q2",
                  buttonLabel: "Apply Sort 0 PI",
                  leftExpr: "h : Prop",
                  rightExpr: "t1IrrelP : Prop",
                  tilt: "balanced",
                  rule: "rfl succeeds!",
                  note: "Both inhabit the same Prop type, so rfl closes h = t1IrrelP p q directly!"
                }
              ],
              stamp: "≡ rfl (Opaque!)"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Term-Mode Board",
            caption:
              "In term mode, fun hp _ => hp closes p → q → p directly with zero tactic overhead.",
            durationMs: 2700,
            highlightCode: "example (p q : Prop) : p → q → p := fun hp _ => hp",
            leanCheck: "example (p q : Prop) : p → q → p := fun hp _ => hp",
            visual: {
              template: "proof-board",
              scopeLabel: "Term-mode proof (zero tactic overhead)",
              hypotheses: [
                { name: "hp", type: "p", used: true },
                { name: "hq", type: "q", dim: true }
              ],
              tactic: { name: "fun hp _ => hp", note: "Checked in parallel by Lean 4", active: true },
              goals: [{ expr: "p → q → p ✓", status: "solved" }]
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
      "And.intro h1 h2 (or ⟨h1, h2⟩) pairs two proofs into a proof of p ∧ q, and .left / .right unpack them.",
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
        title: "The Two-Key Bank Vault (p ∧ q)",
        takeaway:
          "Picture p ∧ q as a bank vault with TWO keyholes! Hand Lean both keys (h1 : p and h2 : q) via And.intro h1 h2 (or ⟨h1, h2⟩) to pop it open!",
        analogy: {
          world: "The Two-Key Bank Vault (p ∧ q)",
          setting:
            "A twin-lock vault stays shut until both keys turn together — and once bundled, you can pull either key back out anytime.",
          icon: "lock",
          bridge: [
            { realLife: "Two keyholes", inLean: "p ∧ q" },
            { realLife: "Turn both keys", inLean: "⟨h1, h2⟩" },
            { realLife: "Pull one key out", inLean: "h.left / h.right" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "To open the p ∧ q bank vault, ONE key is not enough — click both the p key (h1) AND the q key (h2) below to see the lock turn!",
            durationMs: 2800,
            highlightCode: "example (p q : Prop) (h1 : p) (h2 : q) : p ∧ q :=\n  And.intro h1 h2",
            leanCheck: "example (p q : Prop) (h1 : p) (h2 : q) : p ∧ q := And.intro h1 h2",
            funTip: "A claim is a lock; And.intro snaps two keys together to open a twin lock!",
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
              funCaption: "One key in — still locked! Click Keyhole 2 to turn both keys together."
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Insert both keys with And.intro h1 h2 (or compact angle brackets ⟨h1, h2⟩) — CLICK! Both bolts slide open and the p ∧ q vault unlocks!",
            durationMs: 2800,
            highlightCode: "example (p q : Prop) (h1 : p) (h2 : q) : p ∧ q :=\n  ⟨h1, h2⟩",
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
              funCaption: "Both keys snapped into ⟨h1, h2⟩ — vault unlocked!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Going backward is just as easy: pull either key off a bundle h : p ∧ q using h.left and h.right, and snap them back in reverse order! Try inputs below.",
            durationMs: 2800,
            highlightCode: "example (p q : Prop) (h : p ∧ q) : q ∧ p :=\n  ⟨h.right, h.left⟩",
            leanCheck: "example (p q : Prop) (h : p ∧ q) : q ∧ p := ⟨h.right, h.left⟩",
            visual: {
              template: "function-pipe",
              machineName: "Key-Ring Swapper",
              machineSignature: "(p ∧ q) → (q ∧ p)",
              input: { label: "⟨h1, h2⟩", type: "p ∧ q", stage: "inside" },
              stages: [{ label: "⟨h.right, h.left⟩", sublabel: "flip the two keys", active: true, role: "proof" }],
              output: { label: "⟨h2, h1⟩", type: "q ∧ p", visible: true, role: "proof" },
              interactiveInputs: [
                { label: "⟨h1, h2⟩", result: "⟨h2, h1⟩ : q ∧ p", note: "Pulls h.right first and h.left second!" },
                { label: "⟨rfl, trivial⟩", result: "⟨trivial, rfl⟩", note: "Works on any concrete pair of proofs!" },
                { label: "⟨hp, hq⟩", result: "⟨hq, hp⟩ : q ∧ p", note: "Every twin key-ring flips cleanly!" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "A Two-Field Proof Record (new And(h1, h2))",
        takeaway:
          "Under the hood, And is an immutable two-field record with constructor And.intro (⟨h1, h2⟩) and getters h.left and h.right — identical to a Java record Both<P, Q>!",
        analogy: {
          world: "A Two-Field Proof Record (new And(h1, h2))",
          setting:
            "Supplying both required constructor fields instantiates the proof record, and dot getters read each field immutably.",
          icon: "lock",
          bridge: [
            { realLife: "Constructor", inLean: "And.intro h1 h2", familiar: "new Both(h1,h2)" },
            { realLife: "Field getters", inLean: "h.left / h.right", familiar: "h.left()" },
            { realLife: "Immutable swap", inLean: "⟨h.right,h.left⟩", familiar: "new Both(r, l)" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Record",
            caption:
              "Fill both required constructor fields (left : p and right : q) to instantiate And! Missing either field fails compilation just like a non-nullable record.",
            durationMs: 2800,
            highlightCode: "example (p q : Prop) (h : p ∧ q) : q ∧ p :=\n  And.intro h.right h.left",
            leanCheck: "example (p q : Prop) (h : p ∧ q) : q ∧ p := And.intro h.right h.left",
            funTip: "And is literally defined as a 2-field structure with constructor And.intro!",
            visual: {
              template: "lock-and-key",
              mode: "and-vault",
              lockTitle: "Record And<P, Q>",
              lockExpr: "And.intro left right",
              keys: [
                { id: "ok1", label: "left : p", fitsLabel: "Field 1", inserted: true, role: "proof" },
                { id: "ok2", label: "right : q", fitsLabel: "Field 2", inserted: false, role: "proof" }
              ],
              unlocked: false,
              stampText: "CONSTRUCTED ✓",
              funCaption: "Click both required fields to instantiate And p q!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Immutable Swap",
            caption:
              "Read both fields via dot-notation (h.right, h.left) and pack a new swapped record — click different bundles below to test swap.",
            durationMs: 2700,
            highlightCode: "example (p q : Prop) : p ∧ q → q ∧ p :=\n  fun h => ⟨h.right, h.left⟩",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := fun h => ⟨h.right, h.left⟩",
            visual: {
              template: "function-pipe",
              machineName: "swap",
              machineSignature: "(p ∧ q) → (q ∧ p)",
              input: { label: "⟨hp, hq⟩", type: "p ∧ q", stage: "inside" },
              stages: [{ label: "⟨h.right, h.left⟩", sublabel: "re-pack fields", active: true, role: "proof" }],
              output: { label: "⟨hq, hp⟩", type: "q ∧ p", visible: true, role: "proof" },
              interactiveInputs: [
                { label: "⟨hp, hq⟩", result: "⟨hq, hp⟩", note: "Reads h.right and h.left via dot-notation." },
                { label: "⟨rfl, trivial⟩", result: "⟨trivial, rfl⟩", note: "Swaps 1 = 1 ∧ True into True ∧ 1 = 1." }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare a Java generic record Both<P, Q> directly with Lean's And structure and ⟨...⟩ constructor shorthand.",
            durationMs: 2600,
            highlightCode: "example : 1 = 1 ∧ True := ⟨rfl, trivial⟩",
            leanCheck: "example : 1 = 1 ∧ True := ⟨rfl, trivial⟩",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4",
              fromCode: "record Both<P, Q>(P left, Q right) {}\nnew Both<>(h.right(), h.left());",
              toCode: "And.intro h.right h.left\n-- shorthand: ⟨h.right, h.left⟩",
              mappings: [
                { fromTerm: "new Both(a, b)", toTerm: "And.intro a b", note: "Single constructor ⟨a, b⟩", active: true },
                { fromTerm: "h.left() / h.right()", toTerm: "h.left / h.right", note: "Built-in field dot projections", active: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Product Tuple (a, b) Inside Prop",
        takeaway:
          "Logical conjunction p ∧ q is literally the categorical product inside Prop: ⟨h1, h2⟩ mirrors (,), h.left/h.right mirror fst/snd, and pattern binders destructure it directly!",
        analogy: {
          world: "Product Tuple (a, b) Inside Prop",
          setting:
            "Every tuple operation you know from Prod works identically on logical conjunction inside Prop.",
          icon: "lock",
          bridge: [
            { realLife: "Pair intro", inLean: "⟨h1, h2⟩", familiar: "(x, y) / (,)" },
            { realLife: "Projections", inLean: "h.left / h.right", familiar: "fst / snd" },
            { realLife: "Binder match", inLean: "fun ⟨hp, hq⟩=>", familiar: "fun (x, y) ->" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Interactive Product",
            caption:
              "Click both proof components hp : p and hq : q below to form the Prop tuple ⟨hp, hq⟩ — and notice fun ⟨hp, hq⟩ => ⟨hq, hp⟩ pattern-matches straight in the binder!",
            durationMs: 2800,
            highlightCode: "example (p q : Prop) : p ∧ q → q ∧ p :=\n  fun ⟨hp, hq⟩ => ⟨hq, hp⟩",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := fun ⟨hp, hq⟩ => ⟨hq, hp⟩",
            funTip: "Angle brackets ⟨...⟩ work for ANY single-constructor structure — And, Prod, or Exists!",
            visual: {
              template: "lock-and-key",
              mode: "and-vault",
              lockTitle: "Prop Product p ∧ q",
              lockExpr: "⟨hp, hq⟩",
              keys: [
                { id: "fk1", label: "hp : p", fitsLabel: "fst in Prop", inserted: true, role: "proof" },
                { id: "fk2", label: "hq : q", fitsLabel: "snd in Prop", inserted: false, role: "proof" }
              ],
              unlocked: false,
              stampText: "TUPLE BUILT ✓",
              funCaption: "Click both proof terms to construct the Prop product!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Structure Tree",
            caption:
              "Click either branch of the And structure tree to inspect how And.intro constructs p ∧ q and .left / .right project it back out.",
            durationMs: 2700,
            highlightCode: "example (p q : Prop) (h1 : p) (h2 : q) : p ∧ q :=\n  ⟨h1, h2⟩",
            leanCheck: "example (p q : Prop) (h1 : p) (h2 : q) : p ∧ q := ⟨h1, h2⟩",
            visual: {
              template: "inductive-tree",
              rootLabel: "And p q (p ∧ q)",
              rootType: "structure : Prop",
              branches: [
                { ctor: "And.intro h1 h2", payload: "left : p, right : q", result: "builds p ∧ q", active: true, role: "proof" },
                { ctor: "h.left / h.right", payload: "projections", result: "extracts p or q", role: "value" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Categorical Mirror",
            caption:
              "Prod (×) in Type and And (∧) in Prop obey the exact same universal property — and right-nested ⟨a, b, c⟩ packs nested conjunctions cleanly!",
            durationMs: 2700,
            highlightCode: "example (p q r : Prop) (h : (p ∧ q) ∧ r) :\n  p ∧ (q ∧ r) := ⟨h.1.1, h.1.2, h.2⟩",
            leanCheck: "example (p q r : Prop) (h : (p ∧ q) ∧ r) : p ∧ (q ∧ r) := ⟨h.1.1, h.1.2, h.2⟩",
            visual: {
              template: "curry-howard",
              leftTitle: "Product in Type (×)",
              rightTitle: "Conjunction in Prop (∧)",
              rows: [
                { leftCode: "(x, y) / Prod.mk", leftLabel: "Pair intro", rightCode: "⟨h1, h2⟩ / And.intro", rightLabel: "And intro", active: true },
                { leftCode: "p.1 / p.2", leftLabel: "Projections", rightCode: "h.left / h.right", rightLabel: "And elim", active: true }
              ],
              bridgeLabel: "Conjunction IS the categorical product inside Prop",
              unified: true
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Anonymous Constructor ⟨_, _⟩ & Dot Projections",
        takeaway:
          "Same inductive conjunction as Coq's conj and Isabelle's conjI, enhanced with anonymous ⟨h.2, h.1⟩ syntax, dot projections, binder destructuring, and structure η by rfl.",
        analogy: {
          world: "Anonymous Constructor ⟨_, _⟩ & Dot Projections",
          setting:
            "Term-mode conjunction proofs collapse verbose conj/proj boilerplate into crisp anonymous constructors and dot projections.",
          icon: "lock",
          bridge: [
            { realLife: "∧-intro", inLean: "And.intro / ⟨,⟩", familiar: "Coq conj/conjI" },
            { realLife: "∧-elim", inLean: "h.left / h.1", familiar: "Coq proj1" },
            { realLife: "Binder split", inLean: "fun ⟨hp,hq⟩ =>", familiar: "Inline destruct" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Interactive ∧-Intro",
            caption:
              "Snap h.2 : q and h.1 : p into the twin-key ∧-intro vault to produce ⟨h.2, h.1⟩ : q ∧ p in a single term expression!",
            durationMs: 2800,
            highlightCode: "example (p q : Prop) (h : p ∧ q) : q ∧ p :=\n  ⟨h.2, h.1⟩",
            leanCheck: "example (p q : Prop) (h : p ∧ q) : q ∧ p := ⟨h.2, h.1⟩",
            funTip: "Numeric projections h.1 / h.2 and named projections h.left / h.right are interchangeable!",
            visual: {
              template: "lock-and-key",
              mode: "and-vault",
              lockTitle: "∧-Intro Vault (q ∧ p)",
              lockExpr: "⟨h.2, h.1⟩",
              keys: [
                { id: "pk1", label: "h.2 : q", fitsLabel: "Left slot (q)", inserted: true, role: "proof" },
                { id: "pk2", label: "h.1 : p", fitsLabel: "Right slot (p)", inserted: false, role: "proof" }
              ],
              unlocked: false,
              stampText: "QED (TERM) ✓",
              funCaption: "Click both projected proofs to close q ∧ p!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Prover Bridge",
            caption:
              "Compare Coq conj/proj and Isabelle conjI/conjunct against Lean's ⟨h.2, h.1⟩ and binder destructuring fun ⟨hp, hq⟩ => ⟨hq, hp⟩.",
            durationMs: 2800,
            highlightCode: "example (p q : Prop) : p ∧ q → q ∧ p :=\n  fun ⟨hp, hq⟩ => ⟨hq, hp⟩",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := fun ⟨hp, hq⟩ => ⟨hq, hp⟩",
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
            id: "p3",
            stepBadge: "3. Structure η in Prop",
            caption:
              "Because And is a structure in Sort 0, rebuilding ⟨h.1, h.2⟩ balances h definitionally on the scale by rfl!",
            durationMs: 2700,
            highlightCode: "example (p q : Prop) (h : p ∧ q) :\n  ⟨h.1, h.2⟩ = h := rfl",
            leanCheck: "example (p q : Prop) (h : p ∧ q) : ⟨h.1, h.2⟩ = h := rfl",
            visual: {
              template: "balance-scale",
              title: "Structure η + Proof Irrelevance",
              leftPan: { label: "Re-packed", expr: "⟨h.1, h.2⟩", badge: "p ∧ q" },
              rightPan: { label: "Original", expr: "h", badge: "p ∧ q" },
              initialTilt: "balanced",
              steps: [
                {
                  id: "eta1",
                  buttonLabel: "Check structure η",
                  leftExpr: "⟨h.1, h.2⟩",
                  rightExpr: "h",
                  tilt: "balanced",
                  rule: "Structure η",
                  note: "Single-constructor structures satisfy η-expansion in Lean's kernel."
                },
                {
                  id: "eta2",
                  buttonLabel: "Verify by rfl",
                  leftExpr: "⟨h.1, h.2⟩",
                  rightExpr: "h",
                  tilt: "balanced",
                  rule: "Definitional rfl",
                  note: "Closes immediately with rfl — zero tactic steps needed."
                }
              ],
              stamp: "≡ η-eq (rfl)"
            }
          }
        ]
      }
    }
  }
];
