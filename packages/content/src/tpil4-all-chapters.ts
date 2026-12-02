import type { ParagraphExplanation } from "@lad/core";

export const TPIL4_ALL_CHAPTERS_EXPLANATIONS: readonly ParagraphExplanation[] = [
  /* ---------------------------------------------------------------------- */
  /* Ch. 1: Introduction — Formal Verification & Kernel Trust               */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-intro-kernel-referee",
    conceptTag: "Kernel-Checked Proofs",
    summary:
      "Finding a proof can be hard, but checking a proof in Lean's tiny trusted kernel is mechanical, fast, and airtight.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Introduction/",
      sectionId: "computers-and-theorem-proving",
      quoteExact:
        "The gold standard for supporting a mathematical claim is to provide a proof",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Un-Foolable Pocket Referee",
        takeaway:
          "You can brainstorm or use tactics to search for a proof, but Lean's tiny trusted kernel checks every single step like an un-foolable lock!",
        steps: [
          {
            id: "b1",
            caption:
              "A mathematical claim is like a locked box (`2 + 2 = 4`). Guessing “trust me!” never turns the lock.",
            durationMs: 2700,
            highlightCode: "theorem two_plus_two : 2 + 2 = 4 := ?",
            leanCheck: "theorem two_plus_two : 2 + 2 = 4 := rfl",
            funTip: "Even a 10,000-line AI-generated proof must still pass Lean's tiny kernel!",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "Claim to Verify",
              lockExpr: "2 + 2 = 4",
              keys: [
                { id: "k1", label: "rfl", fitsLabel: "Kernel checks 4 ≡ 4", inserted: false, role: "proof" }
              ],
              unlocked: false,
              funCaption: "Waiting for a real proof key that satisfies Lean's kernel..."
            }
          },
          {
            id: "b2",
            caption:
              "Hand over the proof `rfl` — Lean's tiny kernel checks it in milliseconds and stamps it VERIFIED!",
            durationMs: 2800,
            highlightCode: "theorem two_plus_two : 2 + 2 = 4 := rfl",
            leanCheck: "theorem two_plus_two_ok : 2 + 2 = 4 := rfl",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "Claim Verified!",
              lockExpr: "2 + 2 = 4",
              keys: [
                { id: "k1", label: "rfl", fitsLabel: "Kernel checks 4 ≡ 4", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "KERNEL OK ✓",
              funCaption: "Click! Checking a proof is simple even when finding it was hard!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Unit Tests Check Samples; Lean Checks ALL Inputs",
        takeaway:
          "A unit test checks 5 inputs and hopes the rest work. A Lean proof is a compile-time certificate covering every possible input to infinity!",
        steps: [
          {
            id: "o1",
            caption:
              "Testing `add(n, 0) == n` on 100 random numbers still leaves infinitely many untested inputs.",
            durationMs: 2700,
            highlightCode: "theorem add_zero (n : Nat) : n + 0 = n := rfl",
            leanCheck: "theorem add_zero_all (n : Nat) : n + 0 = n := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Unit Testing (Jest / JUnit)",
              toLang: "Lean 4 Formal Proof",
              fromCode: "expect(add(0, 0)).toBe(0);\nexpect(add(42, 0)).toBe(42); // only 2 cases!",
              toCode: "theorem add_zero (n : Nat) : n + 0 = n := rfl\n-- proved for ALL ∞ natural numbers!",
              mappings: [
                { fromTerm: "assert / expect", toTerm: "theorem ... := proof", note: "Checked at compile time for ALL inputs", active: true },
                { fromTerm: "Test runner", toTerm: "Lean Kernel", note: "Small trusted checker — zero false positives" }
              ],
              insightBanner: "Interactive theorem proving = compiler-checked mathematical certainty."
            }
          },
          {
            id: "o2",
            caption:
              "Every tactic or helper you use ultimately produces a checkable proof term inspected by the same tiny trusted kernel.",
            durationMs: 2600,
            highlightCode: "#print axioms add_zero_all",
            leanCheck: "theorem add_zero_check (n : Nat) : n + 0 = n := Nat.add_zero n",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "t", label: "Tactics / Automation", typeBadge: "Untrusted Search", role: "effect" },
                { id: "k", label: "Lean Kernel", typeBadge: "Tiny Trusted Checker", role: "proof", highlight: true }
              ],
              arrows: [{ from: "t", to: "k", label: "proof term" }],
              callout: "Bugs in tactics can never sneak a false theorem past the kernel!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "LCF Architecture: Small Trusted Kernel + Expressive Elaborator",
        takeaway:
          "Following the LCF tradition, Lean separates proof search (elaborator/tactics) from proof checking (a minimal dependent type checker).",
        steps: [
          {
            id: "f1",
            caption:
              "Even complex automation (`omega`, `simp`, metaprograms) must elaborate down to a raw kernel term checked by Lean's type theory.",
            durationMs: 2800,
            highlightCode: "theorem comm (a b : Nat) : a + b = b + a := Nat.add_comm a b",
            leanCheck: "theorem comm (a b : Nat) : a + b = b + a := Nat.add_comm a b",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "e", label: "Elaborator + Tactics", typeBadge: "Builds Term", role: "type" },
                { id: "k", label: "Kernel Type Checker", typeBadge: "Verifies Term : Prop", role: "proof", highlight: true }
              ],
              arrows: [{ from: "e", to: "k", label: "CIC term" }]
            }
          },
          {
            id: "f2",
            caption:
              "You can even export and independently re-verify Lean proof terms with external kernels!",
            durationMs: 2500,
            highlightCode: "example : ∀ n : Nat, 0 + n = n := Nat.zero_add",
            leanCheck: "example : ∀ n : Nat, 0 + n = n := Nat.zero_add",
            visual: {
              template: "curry-howard",
              leftTitle: "Program",
              rightTitle: "Proof",
              rows: [
                { leftCode: "Type Checker", leftLabel: "Verifies term : T", rightCode: "Proof Kernel", rightLabel: "Verifies proof : P", active: true }
              ],
              bridgeLabel: "Soundness rests purely on the small kernel"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "De Bruijn Criterion & Independent Verification",
        takeaway:
          "Lean satisfies the de Bruijn criterion: tactics and SMT bridges are untrusted term generators whose output is validated by a small CIC kernel.",
        steps: [
          {
            id: "p1",
            caption:
              "Unlike unverified SAT/SMT oracles, every Lean theorem carries an explicit kernel-checked term in dependent type theory.",
            durationMs: 2700,
            highlightCode: "example (n : Nat) : n + 0 = n := rfl",
            leanCheck: "example (n : Nat) : n + 0 = n := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Automated SMT / ATP",
              toLang: "Lean 4 (LCF / de Bruijn)",
              fromCode: "Black-box solver → \"UNSAT\" (trust whole solver)",
              toCode: "Tactic / Solver → Proof Term → Tiny Kernel ✓",
              mappings: [
                { fromTerm: "Trusted solver codebase", toTerm: "Minimal CIC kernel", note: "Orders of magnitude smaller TCB", active: true }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "Inspecting `#print axioms` immediately shows whether a proof used `sorryAx` or classical axioms.",
            durationMs: 2500,
            highlightCode: "theorem pure_id (p : Prop) (h : p) : p := h",
            leanCheck: "theorem pure_id (p : Prop) (h : p) : p := h",
            visual: {
              template: "proof-board",
              scopeLabel: "Zero axioms needed",
              hypotheses: [{ name: "h", type: "p", used: true }],
              tactic: { name: "exact h", note: "Pure kernel term", active: true },
              goals: [{ expr: "p ✓", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 4: Quantifiers and Equality — Universal Quantifier ∀               */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-quant-forall-gate",
    conceptTag: "Universal Quantifier (∀)",
    summary:
      "A proof of `∀ x : α, p x` is a function that takes any arbitrary `x : α` and produces a proof of `p x`.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Quantifiers-and-Equality/",
      sectionId: "the-universal-quantifier",
      quoteExact:
        "Given a proof of p x, in a context where x : α is arbitrary, we obtain a proof ∀ x : α, p x.",
      fallbackIndex: 2
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Universal VIP Gate (`∀ x, p x`)",
        takeaway:
          "Proving “for EVERY `x`, `p x` is true” means building a key-minting machine: hand it ANY visitor `x`, and it prints a custom key proving `p x`!",
        steps: [
          {
            id: "b1",
            caption:
              "Try clicking different visitors below! A `∀ x : Nat, x = x` proof is a magic booth that mints a fresh key (`rfl`) for EVERY number that walks up!",
            durationMs: 3100,
            highlightCode: "example : ∀ x : Nat, x = x := fun x => rfl",
            leanCheck: "example : ∀ x : Nat, x = x := fun x => rfl",
            funTip: "Tap any visitor (`0`, `7`, `42`, `999`) to see the `∀` machine print their proof!",
            visual: {
              template: "lock-and-key",
              mode: "forall-gate",
              lockTitle: "Universal Gate",
              lockExpr: "∀ x : Nat, x = x",
              keys: [
                { id: "k1", label: "fun x => rfl", fitsLabel: "Mints key for any x!", inserted: true, role: "proof" }
              ],
              visitors: ["0", "7", "42", "999"],
              unlocked: true,
              stampText: "WORKS FOR ALL!",
              funCaption: "Pick any x — `fun x => rfl` hands back a valid proof of `x = x`!"
            }
          },
          {
            id: "b2",
            caption:
              "And using a `∀` proof works just like calling a function! Plug `7` into `h : ∀ x : Nat, p x` by writing `h 7` to get a proof of `p 7`.",
            durationMs: 2800,
            highlightCode: "h : ∀ x : Nat, p x   ⊢   h 7 : p 7",
            leanCheck: "example (p : Nat → Prop) (h : ∀ x : Nat, p x) : p 7 := h 7",
            visual: {
              template: "function-pipe",
              machineName: "h",
              machineSignature: "∀ x : Nat, p x",
              input: { label: "7", type: "Nat", stage: "consumed" },
              stages: [{ label: "instantiate x := 7", sublabel: "specialize proof!", active: true, role: "proof" }],
              output: { label: "h 7", type: "p 7", visible: true, role: "proof" },
              interactiveInputs: [
                { label: "0", result: "h 0 : p 0", note: "Specialized for 0!" },
                { label: "7", result: "h 7 : p 7", note: "Specialized for 7!" },
                { label: "42", result: "h 42 : p 42", note: "Specialized for 42!" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "`∀ x : α, p x` Is Literally a Generic Function",
        takeaway:
          "Just like a generic method `<T> Result<T> prove(T x)`, a `∀` proof takes any `x` and returns a proof tailored to that exact `x`.",
        steps: [
          {
            id: "o1",
            caption:
              "Proving `∀ x : Nat, p x` is writing a lambda `fun x => ...` whose return *type* mentions `x`!",
            durationMs: 2800,
            highlightCode: "fun x : Nat => (rfl : x + 0 = x)",
            leanCheck: "example : ∀ x : Nat, x + 0 = x := fun x => rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript Generics",
              toLang: "Lean 4 Dependent ∀",
              fromCode: "function prove<T>(x: T): Proof<Eq<T, T>> { ... }",
              toCode: "def prove : ∀ (x : α), x = x := fun x => rfl",
              mappings: [
                { fromTerm: "forall parameter x", toTerm: "∀ x : α, ...", note: "Same syntax as dependent `(x : α) → ...`!", active: true },
                { fromTerm: "prove(7)", toTerm: "prove 7", note: "Instantiation is ordinary function call" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "In fact, `∀ x : α, p x` and `(x : α) → p x` are the EXACT same construct in Lean's core!",
            durationMs: 2600,
            highlightCode: "(∀ x : α, p x)  ≡  ((x : α) → p x)",
            leanCheck: "example (α : Type) (p : α → Prop) (h : ∀ x, p x) : (x : α) → p x := h",
            visual: {
              template: "curry-howard",
              leftTitle: "Dependent Function",
              rightTitle: "Universal Quantifier",
              rows: [
                { leftCode: "(x : α) → β x", leftLabel: "Pi type", rightCode: "∀ x : α, p x", rightLabel: "For-all proposition", active: true }
              ],
              bridgeLabel: "Identical inside Lean's kernel!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "`∀` Is Just Dependent Π-Types Targeting `Prop`",
        takeaway:
          "Universal quantification introduces no separate primitive: `∀ x : α, p x` is literally `(x : α) → p x` where `p : α → Prop`.",
        steps: [
          {
            id: "f1",
            caption:
              "Introduction is `fun x => ...` and elimination is ordinary function application `h a`.",
            durationMs: 2700,
            highlightCode: "example (p q : α → Prop) (h : ∀ x, p x → q x) (a : α) (ha : p a) : q a := h a ha",
            leanCheck: "example (α : Type) (p q : α → Prop) (h : ∀ x, p x → q x) (a : α) (ha : p a) : q a := h a ha",
            visual: {
              template: "proof-board",
              scopeLabel: "Dependent application",
              hypotheses: [
                { name: "h", type: "∀ x, p x → q x", used: true },
                { name: "ha", type: "p a", used: true }
              ],
              tactic: { name: "h a ha", note: "Apply to `a`, then to `ha`", active: true },
              goals: [{ expr: "q a ✓", status: "solved" }]
            }
          },
          {
            id: "f2",
            caption:
              "Even transitivity of `=` chains cleanly via `Eq.trans` or `calc` blocks!",
            durationMs: 2500,
            highlightCode: "Eq.trans : a = b → b = c → a = c",
            leanCheck: "example (a b c : Nat) (h1 : a = b) (h2 : b = c) : a = c := Eq.trans h1 h2",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "h1", label: "a = b", typeBadge: "h1", role: "proof" },
                { id: "h2", label: "b = c", typeBadge: "h2", role: "proof" },
                { id: "h3", label: "a = c", typeBadge: "Eq.trans h1 h2", role: "proof", highlight: true }
              ],
              arrows: [{ from: "h1", to: "h3" }, { from: "h2", to: "h3" }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Impredicative Π-Elimination into `Prop`",
        takeaway:
          "Because `Prop` is impredicative, `∀ (α : Type u), p α` still lives in `Prop` (`Sort 0`), regardless of universe `u`.",
        steps: [
          {
            id: "p1",
            caption:
              "Quantifying over arbitrarily high universes `α : Type u` still lands back in `Prop`!",
            durationMs: 2700,
            highlightCode: "∀ (α : Type u) (x : α), x = x  :  Prop",
            leanCheck: "example : Prop := ∀ (α : Type) (x : α), x = x",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Type u", subtitle: "Domain α lives high", items: ["α : Type u"], role: "type" },
                { name: "Prop (Sort 0)", subtitle: "Impredicative landing!", items: ["∀ α : Type u, ..."], active: true, highlightItem: "∀ α : Type u, ...", role: "proof" }
              ],
              elevator: { term: "∀ α, p α", levelIndex: 1, relationNote: "Lands back in Sort 0!" }
            }
          },
          {
            id: "p2",
            caption:
              "And `Eq.subst` (or `▸` / `rw`) transports any predicate `p a` along `h : a = b` to `p b`.",
            durationMs: 2500,
            highlightCode: "h ▸ ha : p b",
            leanCheck: "example (α : Type) (p : α → Prop) (a b : α) (h : a = b) (ha : p a) : p b := h ▸ ha",
            visual: {
              template: "proof-board",
              scopeLabel: "Substitution along equality",
              hypotheses: [
                { name: "h", type: "a = b", used: true },
                { name: "ha", type: "p a", used: true }
              ],
              tactic: { name: "h ▸ ha", note: "Eq.subst", active: true },
              goals: [{ expr: "p b ✓", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 5: Tactics — Entering Tactic Mode (Interactive Workbench)          */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-tactics-workbench",
    conceptTag: "Tactic Mode (`by`)",
    summary:
      "Writing `by` opens an interactive goal workbench where tactics like `intro`, `apply`, and `exact` chip away at goals step by step.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Tactics/",
      sectionId: "entering-tactic-mode",
      quoteExact:
        "Conceptually, stating a theorem or introducing a have statement creates a goal, namely, the goal of constructing a term with the expected type.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Solving a Proof Like a Video-Game Quest (`by`)",
        takeaway:
          "Tactic mode (`by`) turns proving into an interactive puzzle: your inventory of facts sits on top, your quest goal (`⊢`) sits at the bottom, and each tactic command shrinks the quest until `No goals`!",
        steps: [
          {
            id: "b1",
            caption:
              "Start a quest after `by`: our goal is `p ∧ q → q ∧ p`, and our inventory is empty so far.",
            durationMs: 2600,
            highlightCode: "example (p q : Prop) : p ∧ q → q ∧ p := by",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := by intro h; exact ⟨h.2, h.1⟩",
            funTip: "Think of tactics as moves on a whiteboard — Lean updates the board after every single line!",
            visual: {
              template: "proof-board",
              scopeLabel: "Step 1: Quest begins!",
              hypotheses: [],
              goals: [{ expr: "p ∧ q → q ∧ p", status: "open" }]
            }
          },
          {
            id: "b2",
            caption:
              "Move 1: `intro h` pulls the “if” part (`p ∧ q`) off the goal and puts it right into our inventory!",
            durationMs: 2800,
            highlightCode: "  intro h   -- grabs h : p ∧ q!",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := by\n  intro h\n  exact ⟨h.right, h.left⟩",
            visual: {
              template: "proof-board",
              scopeLabel: "Step 2: `intro h` moves premise to inventory",
              hypotheses: [{ name: "h", type: "p ∧ q", fresh: true }],
              tactic: { name: "intro h", note: "Picks up `h : p ∧ q`!", active: true },
              goals: [{ expr: "q ∧ p", status: "transforming" }]
            }
          },
          {
            id: "b3",
            caption:
              "Move 2: `exact ⟨h.right, h.left⟩` hands over the swapped twin keys — QUEST COMPLETE (`No goals`)!",
            durationMs: 2800,
            highlightCode: "  exact ⟨h.right, h.left⟩   -- Goals accomplished! 🎉",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := by\n  intro h\n  exact ⟨h.right, h.left⟩",
            visual: {
              template: "proof-board",
              scopeLabel: "Step 3: Goals accomplished!",
              hypotheses: [{ name: "h", type: "p ∧ q", used: true }],
              tactic: { name: "exact ⟨h.right, h.left⟩", note: "Closes goal!", active: true },
              goals: [{ expr: "q ∧ p  ✓", status: "solved" }]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Tactic Mode = Step-Through Debugger for Proofs",
        takeaway:
          "Instead of writing a giant nested expression in one shot, `by` lets you build the proof term imperatively line-by-line while inspecting live state at the cursor.",
        steps: [
          {
            id: "o1",
            caption:
              "Put your cursor on any line inside a `by` block in QED64 and the Infoview shows every local variable (`hypotheses`) and remaining return obligation (`⊢ goal`).",
            durationMs: 2800,
            highlightCode: "by\n  intro h\n  constructor\n  · exact h.2\n  · exact h.1",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := by\n  intro h\n  constructor\n  · exact h.2\n  · exact h.1",
            visual: {
              template: "mental-bridge",
              fromLang: "IDE Debugger",
              toLang: "Lean `by` Tactic State",
              fromCode: "Watch window: h = { left: p, right: q }\nExpected return: Pair<Q, P>",
              toCode: "h : p ∧ q\n⊢ q ∧ p   -- shrinks as tactics run!",
              mappings: [
                { fromTerm: "Local variables panel", toTerm: "Hypotheses above ⊢", note: "Available facts in scope", active: true },
                { fromTerm: "Remaining return TODOs", toTerm: "Goals below ⊢", note: "Empty list = proof complete!" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Under the hood, `by ...` still compiles down to a plain functional proof term — zero runtime difference!",
            durationMs: 2500,
            highlightCode: "by intro h; exact ⟨h.2, h.1⟩   ≡   fun h => ⟨h.2, h.1⟩",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := fun h => ⟨h.2, h.1⟩",
            visual: {
              template: "proof-board",
              scopeLabel: "Compiles to `fun h => ⟨h.2, h.1⟩`",
              hypotheses: [{ name: "h", type: "p ∧ q", used: true }],
              tactic: { name: "constructor; exact h.2; exact h.1", active: true },
              goals: [{ expr: "q ∧ p ✓", status: "solved" }]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Metaprogrammed Metavariable Refinement",
        takeaway:
          "Each open goal is a typed metavariable `?m : Goal`; tactics incrementally assign `?m` to partial terms with smaller sub-metavariables until none remain.",
        steps: [
          {
            id: "f1",
            caption:
              "`constructor` assigns `?m := And.intro ?left ?right`, splitting one hole into two smaller holes!",
            durationMs: 2800,
            highlightCode: "?m := And.intro ?left ?right",
            leanCheck: "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by constructor; exact hp; exact hq",
            visual: {
              template: "proof-board",
              scopeLabel: "Metavariable splitting",
              hypotheses: [
                { name: "hp", type: "p" },
                { name: "hq", type: "q" }
              ],
              tactic: { name: "constructor", note: "Creates ?left : p and ?right : q", active: true },
              goals: [
                { expr: "case left ⊢ p", status: "open" },
                { expr: "case right ⊢ q", status: "open" }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Closing both subgoals fills `?left := hp` and `?right := hq`, leaving a complete closed kernel term.",
            durationMs: 2500,
            highlightCode: "And.intro hp hq",
            leanCheck: "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := ⟨hp, hq⟩",
            visual: {
              template: "proof-board",
              scopeLabel: "All metavariables assigned",
              hypotheses: [
                { name: "hp", type: "p", used: true },
                { name: "hq", type: "q", used: true }
              ],
              tactic: { name: "exact hp; exact hq", active: true },
              goals: [{ expr: "p ∧ q ✓", status: "solved" }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Backward Chaining with Bullet Structuring (`·`)",
        takeaway:
          "Lean 4 tactics work backward from the goal with indentation-sensitive `·` bullets, combinators (`<;>`), and seamless `show_term` inspection.",
        steps: [
          {
            id: "p1",
            caption:
              "Focus subgoals cleanly with `·` or chain uniform solvers across all subgoals using `<;> assumption`!",
            durationMs: 2700,
            highlightCode: "by intro ⟨hp, hq⟩; constructor <;> assumption",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := by intro ⟨hp, hq⟩; constructor <;> assumption",
            visual: {
              template: "proof-board",
              scopeLabel: "Combinator `<;>` solves all branches",
              hypotheses: [
                { name: "hp", type: "p", used: true },
                { name: "hq", type: "q", used: true }
              ],
              tactic: { name: "constructor <;> assumption", active: true },
              goals: [{ expr: "q ∧ p ✓", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "Wrap any tactic block in `show_term` to print the exact underlying kernel proof term Lean synthesized.",
            durationMs: 2500,
            highlightCode: "by intro h; exact ⟨h.2, h.1⟩",
            leanCheck: "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := by exact ⟨hq, hp⟩",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq Ltac",
              toLang: "Lean 4 Tactics",
              fromCode: "intros [Hp Hq]; split; assumption.",
              toCode: "intro ⟨hp, hq⟩; constructor <;> assumption",
              mappings: [
                { fromTerm: "t1; t2 (all subgoals)", toTerm: "t1 <;> t2", note: "Explicit sequential vs broadcast", active: true },
                { fromTerm: "destruct H as [A B]", toTerm: "cases h with | intro a b =>", note: "Pattern-structured case split" }
              ]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 6: Interacting with Lean — Errors vs Warnings & sorry              */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-interacting-messages",
    conceptTag: "Errors, Warnings & `sorry`",
    summary:
      "Errors halt elaboration on invalid code, while warnings (like `sorry`) let you sketch and check the rest of your proof incrementally.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Interacting-with-Lean/",
      sectionId: "messages",
      quoteExact:
        "Warnings describe potential problems with the code, such as the presence of sorry.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Lean's Traffic Lights: Green ✓, Yellow `sorry`, Red ✕",
        takeaway:
          "Tap the code snippets below! Green means proved, Red means a real mistake, and Yellow (`sorry`) is a temporary sticky-note placeholder so you can work on other parts first!",
        steps: [
          {
            id: "b1",
            caption:
              "Try clicking each code card below to see how Lean's live feedback sorts valid code, placeholders, and real errors!",
            durationMs: 3000,
            highlightCode: "def ok : Nat := 2 + 2   -- ✓ Green!",
            leanCheck: "def ok : Nat := 2 + 2\n#check ok",
            funTip: "Use `sorry` as a temporary bookmark while planning — just remember to replace every `sorry` before finishing!",
            visual: {
              template: "shape-sorter",
              slotTitle: "Lean Checker",
              slotShape: "pill",
              slotType: "Valid Proof / Code",
              slotHint: "Click each snippet to see Lean's reaction",
              role: "proof",
              pegs: [
                {
                  id: "ok",
                  label: "example : 2 + 2 = 4 := rfl",
                  typeName: "✓ Clean",
                  fits: true,
                  reaction: "Green light! Kernel verified with zero warnings!",
                  selected: true
                },
                {
                  id: "err",
                  label: "example : Nat := \"oops\"",
                  typeName: "✕ Error",
                  fits: false,
                  reaction: "Red error! Type mismatch: expected Nat, got String!"
                },
                {
                  id: "miss",
                  label: "def x := (1 + 2",
                  typeName: "✕ Syntax Error",
                  fits: false,
                  reaction: "Red error! Missing closing `)` — Lean can't parse this line!"
                }
              ],
              promptHint: "Test what passes Lean's checker cleanly:"
            }
          },
          {
            id: "b2",
            caption:
              "Also try `#check`, `#eval`, and `#print` right inside the QED64 editor on the right — they give instant blue Info bubbles!",
            durationMs: 2600,
            highlightCode: "#check Nat.add   -- Info: Nat → Nat → Nat\n#eval 6 * 7      -- Info: 42",
            leanCheck: "#check Nat.add\n#eval 6 * 7",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "c", label: "#check expr", typeBadge: "Info: Shows Type", role: "type", highlight: true },
                { id: "e", label: "#eval expr", typeBadge: "Info: Runs Code", role: "value" },
                { id: "p", label: "#print name", typeBadge: "Info: Shows Def", role: "effect" }
              ],
              callout: "Try typing `#check Nat.add` in the QED64 editor on the right!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "`sorry` = Typed `TODO()` Stub + Live Diagnostics",
        takeaway:
          "Think of `sorry` like Kotlin's `TODO()` or Rust's `todo!()`, except Lean explicitly flags a yellow warning on every declaration using it.",
        steps: [
          {
            id: "o1",
            caption:
              "Just like `todo!()` typechecks against any expected return type, `sorry` lets you scaffold a big proof top-down while keeping the file compiling.",
            durationMs: 2700,
            highlightCode: "#check @Nat.add_comm",
            leanCheck: "#check @Nat.add_comm",
            visual: {
              template: "mental-bridge",
              fromLang: "Rust / Kotlin",
              toLang: "Lean 4",
              fromCode: "fn helper() -> Proof { todo!() } // compiles, panics at runtime",
              toCode: "theorem helper : P := sorry -- yellow warning: uses sorryAx!",
              mappings: [
                { fromTerm: "todo!() / TODO()", toTerm: "sorry", note: "Fills any type/goal with yellow warning", active: true },
                { fromTerm: "Compiler error", toTerm: "Red squiggle", note: "Blocks elaboration of this command" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Namespaces, `section`, `variable`, and `open` organize large Lean files cleanly just like modules and imports.",
            durationMs: 2500,
            highlightCode: "section Demo\n  variable (n : Nat)\n  #check n + 1\nend Demo",
            leanCheck: "section Demo\n  variable (n : Nat)\n  #check n + 1\nend Demo",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "s", label: "section ... end", typeBadge: "Scopes `variable` & `open`", role: "type", highlight: true },
                { id: "n", label: "namespace Foo", typeBadge: "Prefixes names `Foo.x`", role: "effect" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Typed Holes (`_`), `sorry`, & Implicit Arguments (`@`)",
        takeaway:
          "Lean's elaborator reports expected types for `_` holes, lets you inspect implicit binders via `@f`, and scopes `variable`/`open` cleanly inside `section`s.",
        steps: [
          {
            id: "f1",
            caption:
              "Prefixing `@` disables implicit argument insertion so you can inspect or supply every type parameter explicitly.",
            durationMs: 2700,
            highlightCode: "#check @List.cons   -- {α : Type u} → α → List α → List α",
            leanCheck: "#check @List.cons",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell TypeApplications",
              toLang: "Lean 4 Explicit / Named Args",
              fromCode: "id @Nat 42",
              toCode: "@id Nat 42   -- or id (α := Nat) 42",
              mappings: [
                { fromTerm: "@Type", toTerm: "(α := Type) or @fn", note: "Named implicit arguments are super clean!", active: true }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "`section` scopes `variable`s without changing declaration names, whereas `namespace` prefixes qualified names.",
            durationMs: 2500,
            highlightCode: "example : id (α := Nat) 42 = 42 := rfl",
            leanCheck: "example : id (α := Nat) 42 = 42 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "a", label: "id (α := Nat) 42", typeBadge: "Named Implicit", role: "type", highlight: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Axiom Hygiene, Options & Notation Scoping",
        takeaway:
          "Use `set_option pp.all true` to inspect raw kernel terms, `scoped notation` to avoid global clashes, and verify zero `sorryAx` via `#print axioms`.",
        steps: [
          {
            id: "p1",
            caption:
              "Lean's `set_option` works lexically with `in` so diagnostic flags never pollute the rest of a file.",
            durationMs: 2600,
            highlightCode: "set_option pp.explicit true in #check id 5",
            leanCheck: "set_option pp.explicit true in #check id 5",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "o", label: "set_option ... in", typeBadge: "Single-command scope", role: "effect", highlight: true },
                { id: "p", label: "pp.explicit / pp.universes", typeBadge: "Inspect raw terms", role: "type" }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "Every `sorry` injects `sorryAx`, making incomplete proofs immediately auditable.",
            durationMs: 2500,
            highlightCode: "theorem clean : True := trivial",
            leanCheck: "theorem clean : True := trivial",
            visual: {
              template: "proof-board",
              scopeLabel: "Axiom audit",
              hypotheses: [],
              tactic: { name: "trivial", note: "Zero axioms!", active: true },
              goals: [{ expr: "True ✓", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 7: Inductive Types — Constructors as Building Blocks               */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-inductive-constructors",
    conceptTag: "Inductive Types",
    summary:
      "An `inductive` type defines a closed universe of values built strictly from its declared constructors — nothing else can sneak in.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Inductive-Types/",
      sectionId: "inductive-types",
      quoteExact:
        "Intuitively, an inductive type is built up from a specified list of constructors.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Build Your Own LEGO Kit (`inductive`)",
        takeaway:
          "An `inductive` declaration lists the ONLY ways to build values of a new type — so when you inspect one, Lean knows EVERY possible shape it could ever have!",
        steps: [
          {
            id: "b1",
            caption:
              "A `TrafficLight` inductive type has ONLY three constructors: `red`, `yellow`, and `green`. No surprise `purple` light can ever exist!",
            durationMs: 2700,
            highlightCode: "inductive Light where | red | yellow | green",
            leanCheck: "inductive Light where | red | yellow | green\n#check Light.green",
            funTip: "Every constructor is a stamped mold — Lean guarantees no other values exist!",
            visual: {
              template: "inductive-tree",
              rootLabel: "Light",
              rootType: "inductive",
              branches: [
                { ctor: "Light.red", payload: "stop!", result: "no payload", role: "effect" },
                { ctor: "Light.yellow", payload: "slow!", result: "no payload", role: "type" },
                { ctor: "Light.green", payload: "go!", result: "no payload", active: true, role: "value" }
              ]
            }
          },
          {
            id: "b2",
            caption:
              "Even `Nat` (all natural numbers!) is built from just TWO LEGO pieces: `zero` and `succ (one bigger)`!",
            durationMs: 2900,
            highlightCode: "0 = Nat.zero   |   3 = succ (succ (succ zero))",
            leanCheck: "example : Nat.succ (Nat.succ (Nat.succ Nat.zero)) = 3 := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "Nat (Every Whole Number!)",
              rootType: "Recursive Inductive",
              probe: { label: "3", targetBranchIndex: 1 },
              branches: [
                { ctor: "Nat.zero", payload: "0", result: "base block", role: "type" },
                { ctor: "Nat.succ n", payload: "n + 1", result: "wraps any smaller Nat!", active: true, role: "value" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Sealed Enums / Tagged Unions on Steroids",
        takeaway:
          "Think of `inductive` as Java `sealed interface` or Rust `enum`: exhaustive compiler-checked variants that can carry typed payloads and reference themselves recursively!",
        steps: [
          {
            id: "o1",
            caption:
              "Forget giant class hierarchies + `instanceof`: an `inductive` type declares a closed set of constructors that `match` checks exhaustively!",
            durationMs: 2800,
            highlightCode: "inductive Shape where\n  | circle (r : Nat)\n  | rect (w h : Nat)",
            leanCheck: "inductive Shape where\n  | circle (r : Nat)\n  | rect (w h : Nat)\n#check Shape.circle 5",
            visual: {
              template: "mental-bridge",
              fromLang: "Rust Enum / Java Sealed",
              toLang: "Lean 4 `inductive`",
              fromCode: "enum Shape { Circle(u64), Rect(u64, u64) }",
              toCode: "inductive Shape where\n  | circle (r : Nat)\n  | rect (w h : Nat)",
              mappings: [
                { fromTerm: "Enum variant", toTerm: "Constructor (`| circle`)", note: "Tagged data + exhaustiveness", active: true },
                { fromTerm: "Recursive Box<T>", toTerm: "Direct recursion", note: "No manual `Box` needed!" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Every `inductive` type also automatically generates a recursor (`Shape.rec`) enabling both pattern matching and structural proofs!",
            durationMs: 2500,
            highlightCode: "def isCircle : Shape → Bool\n  | .circle _ => true\n  | .rect _ _ => false",
            leanCheck: "inductive Shape2 where | circle (r : Nat) | rect (w h : Nat)\ndef isCircle : Shape2 → Bool | .circle _ => true | .rect _ _ => false\nexample : isCircle (.circle 3) = true := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "Shape",
              rootType: "Sealed Variants",
              probe: { label: "Shape.circle 3", targetBranchIndex: 0 },
              branches: [
                { ctor: ".circle r", payload: "r = 3", result: "true", active: true, role: "value" },
                { ctor: ".rect w h", payload: "w, h", result: "false", role: "neutral" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "ADTs + Automatic Eliminators (`rec` / `casesOn`)",
        takeaway:
          "Like Haskell `data`, Lean's `inductive` builds algebraic data types — AND generates dependent eliminators (`rec`) enforcing strict positivity for soundness.",
        steps: [
          {
            id: "f1",
            caption:
              "Every constructor must obey strict positivity (no `Foo → Foo` negative self-reference), guaranteeing termination and logical consistency!",
            durationMs: 2800,
            highlightCode: "inductive MyList (α : Type) where\n  | nil\n  | cons (hd : α) (tl : MyList α)",
            leanCheck: "inductive MyList (α : Type) where\n  | nil\n  | cons (hd : α) (tl : MyList α)\n#check MyList.rec",
            visual: {
              template: "inductive-tree",
              rootLabel: "MyList α",
              rootType: "Strictly Positive ADT",
              branches: [
                { ctor: "nil", payload: "empty", result: "base case", role: "type" },
                { ctor: "cons hd tl", payload: "hd : α, tl : MyList α", result: "inductive step", active: true, role: "value" }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Notice `Option`, `Sum`, `Prod`, `Bool`, `Nat`, `And`, `Or`, and even `Eq` are ALL defined as `inductive` types in Lean's core!",
            durationMs: 2600,
            highlightCode: "#check @Nat.rec",
            leanCheck: "#check @Nat.rec",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "d", label: "Data: Bool, Nat, List", typeBadge: "inductive in Type", role: "type" },
                { id: "p", label: "Logic: And, Or, Eq, False", typeBadge: "inductive in Prop", role: "proof", highlight: true }
              ],
              callout: "Data AND logical connectives share ONE unified inductive mechanism!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Inductive Families, Strict Positivity & Dependent Recensors",
        takeaway:
          "Lean extends CIC with strictly positive inductive families whose kernel-generated `.rec` rules serve simultaneously as structural recursion and induction principles.",
        steps: [
          {
            id: "p1",
            caption:
              "`Nat.rec` is literally Peano induction when its motive targets `Prop`, and primitive recursion when its motive targets `Type`!",
            durationMs: 2800,
            highlightCode: "Nat.rec : {motive : Nat → Sort u} → motive 0 → ((n : Nat) → motive n → motive (n + 1)) → (t : Nat) → motive t",
            leanCheck: "#check @Nat.rec",
            visual: {
              template: "curry-howard",
              leftTitle: "Motive : Nat → Type",
              rightTitle: "Motive : Nat → Prop",
              rows: [
                { leftCode: "Nat.rec base step", leftLabel: "Primitive recursion", rightCode: "Nat.rec base step", rightLabel: "Mathematical induction!", active: true }
              ],
              bridgeLabel: "One single kernel recursor serves both!"
            }
          },
          {
            id: "p2",
            caption:
              "No-confusion and injectivity of constructors (`succ_inj`) are derived automatically by the kernel's inductive machinery.",
            durationMs: 2500,
            highlightCode: "example (n m : Nat) (h : n + 1 = m + 1) : n = m := Nat.succ.inj h",
            leanCheck: "example (n m : Nat) (h : n + 1 = m + 1) : n = m := Nat.succ.inj h",
            visual: {
              template: "proof-board",
              scopeLabel: "Constructor injectivity",
              hypotheses: [{ name: "h", type: "n + 1 = m + 1", used: true }],
              tactic: { name: "Nat.succ.inj h", active: true },
              goals: [{ expr: "n = m ✓", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 8: Induction and Recursion — Playable Domino Chain!                */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-induction-domino-chain",
    conceptTag: "Induction & Pattern Matching",
    summary:
      "Every `Nat` is `0` or `n + 1`; proving the base case (`0`) and the domino rule (`P n → P (n+1)`) knocks down EVERY number to infinity!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Induction-and-Recursion/",
      sectionId: "pattern-matching",
      quoteExact:
        "Every natural number is either zero or succ x, and so you can define a function from the natural numbers",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Infinite Domino Chain!",
        takeaway:
          "Induction needs ONLY TWO things: knock over Domino 0 (base case), and prove every domino knocks over the next one (`n → n + 1`). Try pushing or breaking the chain below!",
        steps: [
          {
            id: "b1",
            caption:
              "Try clicking **▶ Push Base**, **Break Base**, or **Break Step** below! Watch what happens when BOTH pieces hold vs when either one is missing!",
            durationMs: 3200,
            highlightCode: "theorem zero_add : ∀ n : Nat, 0 + n = n\n  | 0 => rfl\n  | n + 1 => congrArg Nat.succ (zero_add n)",
            leanCheck: "theorem zero_add_demo : ∀ n : Nat, 0 + n = n\n  | 0 => rfl\n  | n + 1 => congrArg Nat.succ (zero_add_demo n)",
            funTip: "Hit ▶ Push Base to watch the whole infinite line tumble, then try breaking the Base or Step!",
            visual: {
              template: "domino-chain",
              title: "Proving `0 + n = n` for ALL n",
              baseLabel: "0 + 0 = 0 (rfl)",
              stepRule: "0 + n = n  ⇒  0 + (n+1) = n+1",
              dominoes: [
                { label: "n = 0", note: "base!", fallen: false, highlight: true },
                { label: "n = 1", note: "from 0", fallen: false },
                { label: "n = 2", note: "from 1", fallen: false },
                { label: "n = 3", note: "from 2", fallen: false },
                { label: "n = ∞", note: "ALL fall!", fallen: false }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          },
          {
            id: "b2",
            caption:
              "When Base (`0`) is pushed AND the Step rule links every `n` to `n + 1`, the entire infinite line falls — proved forever in just 2 lines of Lean!",
            durationMs: 2800,
            highlightCode: "0 ✓ → 1 ✓ → 2 ✓ → 3 ✓ → ... → ALL Nat ✓",
            leanCheck: "theorem add_zero_ind (n : Nat) : n + 0 = n := by induction n with | zero => rfl | succ k _ => rfl",
            visual: {
              template: "domino-chain",
              title: "Every Domino Falls to Infinity!",
              baseLabel: "0 + 0 = 0 ✓",
              stepRule: "P n → P (n + 1) ✓",
              dominoes: [
                { label: "n = 0", note: "rfl", fallen: true },
                { label: "n = 1", note: "step", fallen: true },
                { label: "n = 2", note: "step", fallen: true },
                { label: "n = 3", note: "step", fallen: true },
                { label: "n = ∞", note: "PROVED!", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Structural Recursion = Guaranteed-Terminating Loop",
        takeaway:
          "Unlike `while` loops that can spin forever, Lean checks that every recursive call shrinks a constructor (like `n + 1` → `n`), proving termination automatically!",
        steps: [
          {
            id: "o1",
            caption:
              "Each recursive branch peels off one layer (`n + 1` → `n`) until it hits the base case `0`, so Lean knows it MUST halt.",
            durationMs: 2800,
            highlightCode: "def fact : Nat → Nat\n  | 0 => 1\n  | n + 1 => (n + 1) * fact n",
            leanCheck: "def fact : Nat → Nat\n  | 0 => 1\n  | n + 1 => (n + 1) * fact n\nexample : fact 4 = 24 := rfl",
            visual: {
              template: "domino-chain",
              title: "Guaranteed Termination (n+1 → n → 0)",
              baseLabel: "fact 0 = 1",
              stepRule: "fact (n+1) calls smaller `fact n`",
              dominoes: [
                { label: "fact 0", note: "= 1", fallen: true },
                { label: "fact 1", note: "= 1", fallen: true },
                { label: "fact 2", note: "= 2", fallen: true },
                { label: "fact 3", note: "= 6", fallen: true },
                { label: "fact 4", note: "= 24", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          },
          {
            id: "o2",
            caption:
              "The exact same equation-compiler pattern matching writes both recursive code (`def`) and inductive proofs (`theorem`)!",
            durationMs: 2600,
            highlightCode: "def sumTo : Nat → Nat | 0 => 0 | n + 1 => (n + 1) + sumTo n",
            leanCheck: "def sumTo : Nat → Nat | 0 => 0 | n + 1 => (n + 1) + sumTo n\nexample : sumTo 4 = 10 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Imperative Loop",
              toLang: "Lean Pattern Recursion",
              fromCode: "int s = 0; for (int i = 1; i <= n; i++) s += i;",
              toCode: "def sumTo : Nat → Nat\n  | 0 => 0\n  | n + 1 => (n + 1) + sumTo n",
              mappings: [
                { fromTerm: "Loop invariant", toTerm: "Inductive hypothesis", note: "Proven on `n`, extended to `n + 1`!", active: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Equation Compiler → `brecOn` & Well-Founded Recursion",
        takeaway:
          "Lean compiles ergonomic pattern-matching equations into kernel recursors (`casesOn` / `brecOn`) or automatic well-founded recursion (`termination_by`).",
        steps: [
          {
            id: "f1",
            caption:
              "Structural recursion on `n + 1` → `n` compiles directly to `.brecOn`; non-structural recursion (like `gcd` or division) uses well-founded `termination_by`!",
            durationMs: 2800,
            highlightCode: "def fib : Nat → Nat | 0 => 0 | 1 => 1 | n + 2 => fib (n + 1) + fib n",
            leanCheck: "def fib : Nat → Nat | 0 => 0 | 1 => 1 | n + 2 => fib (n + 1) + fib n\nexample : fib 6 = 8 := rfl",
            visual: {
              template: "domino-chain",
              title: "Course-of-Values (`brecOn`) Dominoes",
              baseLabel: "fib 0 = 0, fib 1 = 1",
              stepRule: "fib (n+2) uses both n+1 and n!",
              dominoes: [
                { label: "fib 0 = 0", fallen: true },
                { label: "fib 1 = 1", fallen: true },
                { label: "fib 2 = 1", fallen: true },
                { label: "fib 3 = 2", fallen: true },
                { label: "fib 4 = 3", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          },
          {
            id: "f2",
            caption:
              "Every pattern match compiles down to a clean total function with zero partiality!",
            durationMs: 2500,
            highlightCode: "example : fib 5 = 5 := rfl",
            leanCheck: "def fib2 : Nat → Nat | 0 => 0 | 1 => 1 | n + 2 => fib2 (n + 1) + fib2 n\nexample : fib2 5 = 5 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "eq", label: "Pattern Equations", typeBadge: "Surface Syntax", role: "type" },
                { id: "br", label: "brecOn / WellFounded.fix", typeBadge: "Kernel Total Term", role: "proof", highlight: true }
              ],
              arrows: [{ from: "eq", to: "br", label: "equation compiler" }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Structural vs Well-Founded Recursion (`termination_by`)",
        takeaway:
          "Lean's equation compiler automatically proves decreasing-measure obligations for structural and well-founded recursion, generating equational lemmas for `simp`/`rw`.",
        steps: [
          {
            id: "p1",
            caption:
              "Recursive theorem proofs written via pattern matching are checked by the same termination checker — ensuring no circular reasoning!",
            durationMs: 2800,
            highlightCode: "theorem zero_add_eq : ∀ n : Nat, 0 + n = n | 0 => rfl | n + 1 => congrArg (· + 1) (zero_add_eq n)",
            leanCheck: "theorem zero_add_eq : ∀ n : Nat, 0 + n = n | 0 => rfl | n + 1 => congrArg (· + 1) (zero_add_eq n)",
            visual: {
              template: "proof-board",
              scopeLabel: "Circularity prevented by structural decrease",
              hypotheses: [{ name: "ih", type: "0 + n = n (smaller n!)", used: true }],
              tactic: { name: "congrArg (· + 1) ih", active: true },
              goals: [{ expr: "0 + (n + 1) = n + 1 ✓", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "Well-founded recursion compiles via `Acc.rec`, keeping the trusted kernel completely free of general fixpoints.",
            durationMs: 2500,
            highlightCode: "#check @WellFounded.fix",
            leanCheck: "#check @WellFounded.fix",
            visual: {
              template: "domino-chain",
              title: "Well-Founded Accessibility (`Acc`)",
              baseLabel: "Minimal elements accessible",
              stepRule: "All smaller y accessible ⇒ x accessible",
              dominoes: [
                { label: "0", fallen: true },
                { label: "1", fallen: true },
                { label: "2", fallen: true },
                { label: "k", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 9: Structures and Records — Named Blueprint Boxes                  */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-structures-blueprint",
    conceptTag: "Structures & Records",
    summary:
      "A `structure` is a one-constructor inductive type with named fields, automatic dot-projections (`p.x`), update syntax (`{ p with x := ... }`), and inheritance (`extends`).",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Structures-and-Records/",
      sectionId: "structures-and-records",
      quoteExact:
        "Recall that a non-recursive inductive type that contains only one constructor is called a structure or record.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Named Compartment Boxes (`structure`)",
        takeaway:
          "A `structure` packs labeled fields into one neat box — grab any field by name (`p.x`), or make an updated copy with `{ p with x := 9 }`!",
        steps: [
          {
            id: "b1",
            caption:
              "Define a `Point` box with two named compartments (`x` and `y`). Every `Point` MUST fill both slots!",
            durationMs: 2700,
            highlightCode: "structure Point (α : Type) where\n  x : α\n  y : α",
            leanCheck: "structure Point (α : Type) where\n  x : α\n  y : α\ndef p : Point Nat := { x := 3, y := 4 }\nexample : p.x = 3 := rfl",
            funTip: "Use `{ p with x := 10 }` to copy all other fields automatically!",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "pt",
                  label: "p : Point Nat",
                  typeBadge: "structure",
                  role: "type",
                  highlight: true,
                  nested: [
                    { label: "p.x = 3", typeBadge: "Nat", role: "value" },
                    { label: "p.y = 4", typeBadge: "Nat", role: "value" }
                  ]
                }
              ],
              callout: "Read fields cleanly with dot-notation: `p.x` and `p.y`!"
            }
          },
          {
            id: "b2",
            caption:
              "Need a version with `x` changed to `10`? `{ p with x := 10 }` clones the box with ONLY `x` updated — the original `p` stays safely untouched!",
            durationMs: 2800,
            highlightCode: "{ p with x := 10 }   -- x = 10, y = 4!",
            leanCheck: "structure Point2 (α : Type) where\n  x : α\n  y : α\ndef p2 : Point2 Nat := ⟨3, 4⟩\ndef q2 := { p2 with x := 10 }\nexample : q2.x = 10 ∧ q2.y = 4 := ⟨rfl, rfl⟩",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "orig",
                  label: "p (unchanged)",
                  typeBadge: "Point Nat",
                  role: "neutral",
                  nested: [
                    { label: "x = 3", role: "value" },
                    { label: "y = 4", role: "value" }
                  ]
                },
                {
                  id: "upd",
                  label: "{ p with x := 10 }",
                  typeBadge: "New Point Nat",
                  role: "value",
                  highlight: true,
                  nested: [
                    { label: "x = 10 (updated!)", role: "effect" },
                    { label: "y = 4 (copied!)", role: "value" }
                  ]
                }
              ],
              arrows: [{ from: "orig", to: "upd", label: "with x := 10" }]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Immutable Records + Composition via `extends`",
        takeaway:
          "Lean's `structure` is like a Java `record` / TypeScript `readonly interface` with `{ ...p, x: 10 }` spread updates and multiple-mixin `extends`!",
        steps: [
          {
            id: "o1",
            caption:
              "Zero boilerplate getters, constructors, or builders — Lean auto-generates `Point.mk`, `Point.x`, `Point.y`, and `{ p with ... }`.",
            durationMs: 2700,
            highlightCode: "structure RGBPoint extends Point Nat where\n  color : String",
            leanCheck: "structure Pt where\n  x : Nat\n  y : Nat\nstructure ColorPt extends Pt where\n  color : String\ndef cp : ColorPt := { x := 1, y := 2, color := \"teal\" }\nexample : cp.x = 1 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java",
              toLang: "Lean 4 `structure`",
              fromCode: "interface ColorPt extends Pt { readonly color: string; }\nconst q = { ...p, x: 10 };",
              toCode: "structure ColorPt extends Pt where color : String\ndef q := { p with x := 10 }",
              mappings: [
                { fromTerm: "{ ...p, x: 10 }", toTerm: "{ p with x := 10 }", note: "Immutable structural update!", active: true },
                { fromTerm: "extends Interface", toTerm: "extends Pt", note: "Embeds parent structure cleanly" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Fields can even hold **proofs** (invariants!), making illegal states unrepresentable by construction.",
            durationMs: 2600,
            highlightCode: "structure PosBox where\n  val : Nat\n  pos : val > 0",
            leanCheck: "structure PosBox where\n  val : Nat\n  pos : val > 0\ndef five : PosBox := ⟨5, by decide⟩",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "pb",
                  label: "PosBox",
                  typeBadge: "Data + Proof Invariant",
                  role: "proof",
                  highlight: true,
                  nested: [
                    { label: "val : Nat", role: "value" },
                    { label: "pos : val > 0", role: "proof" }
                  ]
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Single-Constructor Product + η-Equality & Default Fields",
        takeaway:
          "Structures enjoy definitional η-equivalence (`⟨p.x, p.y⟩ ≡ p`), anonymous `⟨...⟩` syntax, default field values, and automatic projection namespaces.",
        steps: [
          {
            id: "f1",
            caption:
              "Because Lean has structure η-equality, rebuilding a `Point` from its projections is definitionally equal (`rfl`) to the original!",
            durationMs: 2700,
            highlightCode: "example (p : Point Nat) : ⟨p.x, p.y⟩ = p := rfl",
            leanCheck: "structure P (α : Type) where\n  x : α\n  y : α\nexample (p : P Nat) : P.mk p.x p.y = p := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "a", label: "⟨p.x, p.y⟩", typeBadge: "Rebuilt", role: "type" },
                { id: "b", label: "p", typeBadge: "Original (≡ by rfl!)", role: "proof", highlight: true }
              ],
              arrows: [{ from: "a", to: "b", label: "η-equal!" }]
            }
          },
          {
            id: "f2",
            caption:
              "Every `structure` also opens a namespace for dot-method syntax (`p.add q`), giving OO ergonomics in pure FP.",
            durationMs: 2500,
            highlightCode: "def Point.sum (p : Point Nat) := p.x + p.y   -- call as p.sum!",
            leanCheck: "structure PtS where\n  x : Nat\n  y : Nat\ndef PtS.sum (p : PtS) : Nat := p.x + p.y\nexample : (PtS.mk 2 3).sum = 5 := rfl",
            visual: {
              template: "function-pipe",
              machineName: "p.sum",
              machineSignature: "Point → Nat",
              input: { label: "⟨2, 3⟩", type: "Point", stage: "consumed" },
              stages: [{ label: "p.x + p.y", active: true, role: "value" }],
              output: { label: "5", type: "Nat", visible: true, role: "value" }
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Algebraic Hierarchies via Bundled Structures (`extends`)",
        takeaway:
          "Mathematical structures (Semigroup → Monoid → Group → Ring) are modeled as dependent `structure`s bundling carrier, ops, and equational laws.",
        steps: [
          {
            id: "p1",
            caption:
              "Bundling axioms directly as `Prop` fields inside a `structure` turns algebraic inheritance into clean diamond-safe `extends`.",
            durationMs: 2800,
            highlightCode: "structure MyMonoid (α : Type) where\n  op : α → α → α\n  e : α\n  left_id : ∀ x, op e x = x",
            leanCheck: "structure MyMonoid (α : Type) where\n  op : α → α → α\n  e : α\n  left_id : ∀ x, op e x = x\ndef natAddMonoid : MyMonoid Nat := ⟨Nat.add, 0, Nat.zero_add⟩",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "m",
                  label: "MyMonoid Nat",
                  typeBadge: "Bundled Algebra",
                  role: "proof",
                  highlight: true,
                  nested: [
                    { label: "op := Nat.add", role: "type" },
                    { label: "e := 0", role: "value" },
                    { label: "left_id := Nat.zero_add", role: "proof" }
                  ]
                }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "Primitive projections + structure η prevent term blow-up when unfolding nested algebraic towers.",
            durationMs: 2500,
            highlightCode: "example (p : Prod Nat Nat) : (p.1, p.2) = p := rfl",
            leanCheck: "example (p : Prod Nat Nat) : (p.1, p.2) = p := rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "Definitional η for structures",
              hypotheses: [{ name: "p", type: "Nat × Nat", used: true }],
              tactic: { name: "rfl", note: "Primitive projections!", active: true },
              goals: [{ expr: "(p.1, p.2) = p ✓", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 10: Type Classes — Playable Universal Power Socket!                */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-typeclasses-socket",
    conceptTag: "Type Classes (`class` / `instance`)",
    summary:
      "A `class` defines a universal socket (`[Add α]`), and Lean automatically grabs the matching `instance` adapter off the shelf whenever you call `+` or `double`!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Type-Classes/",
      sectionId: "type-classes",
      quoteExact:
        "The main idea behind type classes is to make arguments such as Add α implicit, and to use a database of user-defined instances",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Universal Power Sockets & Auto-Snapped Adapters!",
        takeaway:
          "Write ONE function `def double [Add α] (x : α) := x + x` with a `[Add α]` socket — click any type below and watch Lean automatically grab the right `instance` plug off the shelf!",
        steps: [
          {
            id: "b1",
            caption:
              "Click each adapter on the shelf below! `Nat`, `Int`, and `Float` snap right into the `[Add α]` socket — while `Bool` has no `Add` adapter, so Lean warns you immediately!",
            durationMs: 3200,
            highlightCode: "def double [Add α] (x : α) : α := x + x",
            leanCheck: "def double [Add α] (x : α) : α := x + x\nexample : double (5 : Nat) = 10 := rfl",
            funTip: "Tap `Nat`, `Int`, `Float`, or `Bool` below to test Lean's instance search!",
            visual: {
              template: "adapter-socket",
              socketName: "[Add α]",
              socketSignature: "add : α → α → α",
              callExample: "double x := x + x",
              adapters: [
                {
                  id: "nat",
                  typeName: "Nat",
                  instanceName: "instAddNat",
                  behavior: "Uses Nat.add (whole-number addition)",
                  sampleResult: "double 5 = 10",
                  available: true,
                  selected: true
                },
                {
                  id: "int",
                  typeName: "Int",
                  instanceName: "instAddInt",
                  behavior: "Uses Int.add (signed integer addition)",
                  sampleResult: "double (-3) = -6",
                  available: true
                },
                {
                  id: "flt",
                  typeName: "Float",
                  instanceName: "instAddFloat",
                  behavior: "Uses Float.add (floating-point addition)",
                  sampleResult: "double 2.5 = 5.0",
                  available: true
                },
                {
                  id: "bool",
                  typeName: "Bool",
                  behavior: "No `Add Bool` adapter on the shelf!",
                  sampleResult: "failed to synthesize Add Bool",
                  available: false
                }
              ],
              promptHint: "Click any type to plug it into `[Add α]`:"
            }
          },
          {
            id: "b2",
            caption:
              "Want `double` to work on your OWN custom type `Vec2`? Just put ONE `instance : Add Vec2` on the shelf — zero changes to `double`!",
            durationMs: 2800,
            highlightCode: "instance : Add Vec2 where add a b := ⟨a.x + b.x, a.y + b.y⟩",
            leanCheck: "structure Vec2 where\n  x : Nat\n  y : Nat\ninstance : Add Vec2 where add a b := ⟨a.x + b.x, a.y + b.y⟩\ndef dbl [Add α] (x : α) := x + x\nexample : (dbl (Vec2.mk 1 2)).x = 2 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "[Add α]",
              socketSignature: "add : α → α → α",
              callExample: "double ⟨1, 2⟩",
              adapters: [
                {
                  id: "vec2",
                  typeName: "Vec2 (yours!)",
                  instanceName: "instAddVec2",
                  behavior: "Adds coordinates: ⟨a.x + b.x, a.y + b.y⟩",
                  sampleResult: "double ⟨1, 2⟩ = ⟨2, 4⟩",
                  available: true,
                  selected: true
                },
                {
                  id: "nat2",
                  typeName: "Nat",
                  instanceName: "instAddNat",
                  behavior: "Uses Nat.add",
                  sampleResult: "double 5 = 10",
                  available: true
                }
              ],
              promptHint: "Your custom `Vec2` now snaps right into `double`!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compile-Time Dependency Injection Without Modifying the Class",
        takeaway:
          "Unlike Java interfaces (which a class must `implements` at definition time), Lean `instance`s can be added retro-actively for ANY existing type — and resolved at compile time!",
        steps: [
          {
            id: "o1",
            caption:
              "`[Add α]` is an implicit dictionary parameter that Lean auto-injects at compile time using your registered `instance` table!",
            durationMs: 2800,
            highlightCode: "def double [Add α] (x : α) : α := x + x",
            leanCheck: "def doubleOop [Add α] (x : α) : α := x + x\nexample : doubleOop (7 : Nat) = 14 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Java Interface / Rust Trait",
              toLang: "Lean 4 Type Class",
              fromCode: "trait Add { fn add(self, rhs: Self) -> Self; }\nfn double<T: Add + Copy>(x: T) -> T { x + x }",
              toCode: "def double [Add α] (x : α) : α := x + x",
              mappings: [
                { fromTerm: "trait / interface", toTerm: "class Add α", note: "Literally a `structure` marked for search!", active: true },
                { fromTerm: "impl Add for T", toTerm: "instance : Add T", note: "Auto-injected for `[Add α]`", active: true }
              ],
              insightBanner: "You can even add instances for types you didn't write (like `Prod α β`)!"
            }
          },
          {
            id: "o2",
            caption:
              "Instances compose automatically! Given `[ToString α]` and `[ToString β]`, Lean builds `ToString (α × β)` recursively!",
            durationMs: 2600,
            highlightCode: "#eval toString (1, true)   -- \"(1, true)\"",
            leanCheck: "#eval toString (1, true)",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "a", label: "ToString Nat", typeBadge: "instance", role: "type" },
                { id: "b", label: "ToString Bool", typeBadge: "instance", role: "type" },
                { id: "c", label: "ToString (Nat × Bool)", typeBadge: "Auto-Synthesized!", role: "proof", highlight: true }
              ],
              arrows: [{ from: "a", to: "c" }, { from: "b", to: "c" }]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "First-Class Dictionary Passing + Tabled Resolution",
        takeaway:
          "Unlike Haskell's separate type-class layer, a Lean `class` IS an ordinary `structure` whose `[...]` binders are synthesized by tabled Prolog-like search.",
        steps: [
          {
            id: "f1",
            caption:
              "You can even pass an explicit instance dictionary manually using `@double Nat inst 5` — no separate kind system needed!",
            durationMs: 2800,
            highlightCode: "@HAdd.hAdd Nat Nat Nat _ 2 3 = 5",
            leanCheck: "example : (2 : Nat) + 3 = 5 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell Type Classes",
              toLang: "Lean 4 Type Classes",
              fromCode: "double :: Num a => a -> a\ndouble x = x + x",
              toCode: "def double [Add α] (x : α) : α := x + x",
              mappings: [
                { fromTerm: "Num a =>", toTerm: "[Add α]", note: "Square brackets trigger instance search", active: true },
                { fromTerm: "FlexibleInstances", toTerm: "First-class `structure`s", note: "Tabled resolution handles diamonds cleanly!" }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "`outParam` tells Lean which class parameters are outputs (like `MonadReader ρ m`), guiding synthesis cleanly like Haskell functional dependencies.",
            durationMs: 2500,
            highlightCode: "example : toString [1, 2] = \"[1, 2]\" := rfl",
            leanCheck: "example : toString [1, 2] = \"[1, 2]\" := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "[ToString α]",
              socketSignature: "toString : α → String",
              callExample: "toString x",
              adapters: [
                { id: "l", typeName: "List Nat", instanceName: "instToStringList", behavior: "Recursively calls ToString Nat", sampleResult: "\"[1, 2]\"", available: true, selected: true },
                { id: "p", typeName: "Nat × Bool", instanceName: "instToStringProd", behavior: "Pairs both instances", sampleResult: "\"(1, true)\"", available: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Tabled Typeclass Synthesis & `Decidable` Automation",
        takeaway:
          "Lean 4 uses tabled resolution to handle deep algebraic diamonds without exponential blow-up — and powers `decide` via `Decidable` instances!",
        steps: [
          {
            id: "p1",
            caption:
              "`decide` works simply by synthesizing `[Decidable p]` and reducing it to `isTrue h`!",
            durationMs: 2700,
            highlightCode: "example : 17 + 25 = 42 ∧ 3 < 9 := by decide",
            leanCheck: "example : 17 + 25 = 42 ∧ 3 < 9 := by decide",
            visual: {
              template: "adapter-socket",
              socketName: "[Decidable p]",
              socketSignature: "isTrue h | isFalse h",
              callExample: "by decide",
              adapters: [
                { id: "d1", typeName: "17 + 25 = 42", instanceName: "instDecidableEqNat", behavior: "Computes 42 == 42 → isTrue", sampleResult: "PROVED!", available: true, selected: true },
                { id: "d2", typeName: "3 < 9", instanceName: "Nat.decLt", behavior: "Computes 3 < 9 → isTrue", sampleResult: "PROVED!", available: true }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "Every `Prop` class (like `IsSymm`, `Fact`, `Nonempty`) enjoys definitional proof irrelevance, preventing diamond coherence bugs automatically.",
            durationMs: 2500,
            highlightCode: "example : Nonempty Nat := ⟨0⟩",
            leanCheck: "example : Nonempty Nat := ⟨0⟩",
            visual: {
              template: "proof-board",
              scopeLabel: "Prop-valued classes are diamond-free",
              hypotheses: [{ name: "inst₁, inst₂", type: "Nonempty Nat", used: true }],
              tactic: { name: "rfl", note: "Proof irrelevance!", active: true },
              goals: [{ expr: "inst₁ = inst₂ ✓", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 11: Conversion Tactic Mode — Surgical Zoom Microscope (`conv`)     */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-conv-zoom-microscope",
    conceptTag: "Conversion Mode (`conv`)",
    summary:
      "`conv` lets you zoom into ONE exact sub-expression inside a goal (even under a binder!) and rewrite just that spot without touching anything else.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "The-Conversion-Tactic-Mode/",
      sectionId: "conv",
      quoteExact:
        "Inside a tactic block, one can use the keyword conv to enter conversion mode.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Surgical Proof Microscope (`conv`)",
        takeaway:
          "When `rw` is too eager and rewrites the wrong place, `conv` zooms right onto the exact sub-piece you want (`lhs`, `rhs`, `arg 2`) and edits ONLY inside the spotlight!",
        steps: [
          {
            id: "b1",
            caption:
              "Goal: `a * (b * c) = a * (c * b)`. We ONLY want to flip `b * c` inside the left side — not the outer multiplication!",
            durationMs: 2700,
            highlightCode: "example (a b c : Nat) : a * (b * c) = a * (c * b) := by",
            leanCheck: "example (a b c : Nat) : a * (b * c) = a * (c * b) := by\n  conv => lhs; arg 2; rw [Nat.mul_comm]",
            funTip: "Think of `conv => lhs; arg 2` like clicking into folders: Left Side → 2nd Argument!",
            visual: {
              template: "proof-board",
              scopeLabel: "Full expression before zoom",
              hypotheses: [{ name: "a, b, c", type: "Nat" }],
              goals: [{ expr: "a * (b * c) = a * (c * b)", status: "open" }]
            }
          },
          {
            id: "b2",
            caption:
              "`conv => lhs; arg 2` zooms our microscope straight onto `| b * c` — hiding all distractions!",
            durationMs: 2800,
            highlightCode: "  conv => lhs; arg 2   -- Target: | b * c",
            leanCheck: "example (a b c : Nat) : a * (b * c) = a * (c * b) := by\n  conv =>\n    lhs\n    arg 2\n    rw [Nat.mul_comm]",
            visual: {
              template: "proof-board",
              scopeLabel: "🔬 Zoomed inside `conv`!",
              hypotheses: [{ name: "zoom path", type: "lhs → arg 2", fresh: true }],
              tactic: { name: "rw [Nat.mul_comm]", note: "Rewrites ONLY b * c → c * b!", active: true },
              goals: [{ expr: "| b * c  ⇝  c * b", status: "transforming" }]
            }
          },
          {
            id: "b3",
            caption:
              "Zoom back out: both sides are now literally `a * (c * b) = a * (c * b)` — closed automatically!",
            durationMs: 2600,
            highlightCode: "  -- a * (c * b) = a * (c * b)  ✓ Done!",
            leanCheck: "example (a b c : Nat) : a * (b * c) = a * (c * b) := by\n  conv => lhs; arg 2; rw [Nat.mul_comm]",
            visual: {
              template: "proof-board",
              scopeLabel: "Zoomed back out — identical!",
              hypotheses: [{ name: "a, b, c", type: "Nat", used: true }],
              tactic: { name: "rfl (auto)", active: true },
              goals: [{ expr: "a * (c * b) = a * (c * b) ✓", status: "solved" }]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "AST Tree Navigation (`lhs`, `rhs`, `arg`, `enter`)",
        takeaway:
          "Think of `conv` as a cursor walking down the expression AST (`lhs`, `arg 2`, `ext x`) to perform a scoped in-place rewrite.",
        steps: [
          {
            id: "o1",
            caption:
              "Every formula is a syntax tree: `lhs` goes to the left child of `=`, and `arg 2` descends into the 2nd operand of `*`!",
            durationMs: 2800,
            highlightCode: "conv => lhs; arg 2; rw [Nat.mul_comm]",
            leanCheck: "example (a b c : Nat) : a * (b * c) = a * (c * b) := by conv => lhs; arg 2; rw [Nat.mul_comm]",
            visual: {
              template: "inductive-tree",
              rootLabel: "a * (b * c) = a * (c * b)",
              rootType: "AST Navigation",
              probe: { label: "lhs → arg 2", targetBranchIndex: 0 },
              branches: [
                { ctor: "lhs → arg 2", payload: "b * c", result: "rw [Nat.mul_comm] → c * b", active: true, role: "proof" },
                { ctor: "rhs", payload: "a * (c * b)", result: "untouched!", role: "neutral" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "`conv` can even step INSIDE a lambda (`fun x => ...`) using `ext x`, where plain `rw` can't reach!",
            durationMs: 2600,
            highlightCode: "example : (fun x : Nat => 0 + x) = (fun x => x) := by\n  conv => lhs; ext x; rw [Nat.zero_add]",
            leanCheck: "example : (fun x : Nat => 0 + x) = (fun x => x) := by\n  conv => lhs; ext x; rw [Nat.zero_add]",
            visual: {
              template: "proof-board",
              scopeLabel: "Rewriting under a lambda binder!",
              hypotheses: [{ name: "x", type: "Nat (via `ext x`)", fresh: true }],
              tactic: { name: "rw [Nat.zero_add]", active: true },
              goals: [{ expr: "(fun x => x) = (fun x => x) ✓", status: "solved" }]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Zipper-Focused Congruence Rewriting",
        takeaway:
          "`conv` acts like a zipper over the goal term, automatically synthesizing the surrounding `congrArg` / `funext` context when you rewrite at the focus.",
        steps: [
          {
            id: "f1",
            caption:
              "Instead of manually wrapping `congrArg (a * ·) (Nat.mul_comm b c)`, `conv` tracks the zipper context for you!",
            durationMs: 2700,
            highlightCode: "conv => lhs; arg 2; rw [Nat.mul_comm]",
            leanCheck: "example (a b c : Nat) : a * (b * c) = a * (c * b) := by conv => lhs; arg 2; rw [Nat.mul_comm]",
            visual: {
              template: "mental-bridge",
              fromLang: "Manual Congruence",
              toLang: "`conv` Zipper Mode",
              fromCode: "congrArg (fun t => a * t) (Nat.mul_comm b c)",
              toCode: "by conv => lhs; arg 2; rw [Nat.mul_comm]",
              mappings: [
                { fromTerm: "congrArg / funext", toTerm: "arg 2 / ext x", note: "Automatic congruence synthesis", active: true }
              ]
            }
          },
          {
            id: "f2",
            caption:
              "Use `pattern b * c` to jump directly to a matching subterm without counting argument indices!",
            durationMs: 2500,
            highlightCode: "conv => pattern b * c; rw [Nat.mul_comm]",
            leanCheck: "example (a b c : Nat) : a * (b * c) = a * (c * b) := by conv => pattern b * c; rw [Nat.mul_comm]",
            visual: {
              template: "proof-board",
              scopeLabel: "Jump by pattern!",
              hypotheses: [],
              tactic: { name: "pattern b * c; rw [Nat.mul_comm]", active: true },
              goals: [{ expr: "a * (c * b) = a * (c * b) ✓", status: "solved" }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Targeted Rewriting Under Binders & Hypotheses (`conv at h`)",
        takeaway:
          "`conv` builds equality proofs `e = ?e'` via congruence lemmas (`congr`, `ext`, `enter`, `pattern`), supporting both goals and hypotheses (`conv at h`).",
        steps: [
          {
            id: "p1",
            caption:
              "Rewriting inside a binder (`fun`, `∀`, `∃`) is trivial with `conv => ext x` (powered by `funext` / `propext`).",
            durationMs: 2700,
            highlightCode: "example : (fun x : Nat => 0 + x) = id := by\n  conv => lhs; ext x; rw [Nat.zero_add]\n  rfl",
            leanCheck: "example : (fun x : Nat => 0 + x) = id := by\n  conv => lhs; ext x; rw [Nat.zero_add]\n  rfl",
            visual: {
              template: "proof-board",
              scopeLabel: "Binder traversal",
              hypotheses: [{ name: "x", type: "Nat", fresh: true }],
              tactic: { name: "ext x; rw [Nat.zero_add]", active: true },
              goals: [{ expr: "(fun x => 0 + x) = id ✓", status: "solved" }]
            }
          },
          {
            id: "p2",
            caption:
              "Use `conv at h => ...` to surgically simplify inside a hypothesis without disturbing the main goal.",
            durationMs: 2500,
            highlightCode: "example (a : Nat) (h : 0 + a = 5) : a = 5 := by conv at h => lhs; rw [Nat.zero_add]; exact h",
            leanCheck: "example (a : Nat) (h : 0 + a = 5) : a = 5 := by\n  conv at h => lhs; rw [Nat.zero_add]\n  exact h",
            visual: {
              template: "proof-board",
              scopeLabel: "Surgical edit inside hypothesis `h`",
              hypotheses: [{ name: "h", type: "a = 5 (simplified!)", used: true }],
              tactic: { name: "exact h", active: true },
              goals: [{ expr: "a = 5 ✓", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 12: Axioms and Computation — Pure Code vs Classical Magic          */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-axioms-classical-vs-compute",
    conceptTag: "Axioms & Classical Logic",
    summary:
      "Lean's core is purely constructive and runnable, while 3 tiny standard axioms (`propext`, `Quot.sound`, `Classical.choice`) unlock full classical math (`p ∨ ¬p`) cleanly.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Axioms-and-Computation/",
      sectionId: "axioms-and-computation",
      quoteExact:
        "Lean is designed to support both computational and classical reasoning.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Two Superpowers: Runnable Math vs Classical Magic!",
        takeaway:
          "Constructive proofs actually compute an answer you can run (`#eval`); Classical proofs (`Classical.em`) unlock “either `p` or `¬p`” for ANY math statement — even uncomputable ones!",
        steps: [
          {
            id: "b1",
            caption:
              "Constructive world: to unlock an `∃ n, n * n = 9` chest, you hand over the actual witness `3` that Lean can compute with!",
            durationMs: 2800,
            highlightCode: "example : ∃ n : Nat, n * n = 9 := ⟨3, rfl⟩",
            leanCheck: "example : ∃ n : Nat, n * n = 9 := ⟨3, rfl⟩",
            funTip: "Constructive = you actually hand over the exact number (`3`)!",
            visual: {
              template: "lock-and-key",
              mode: "exists-chest",
              lockTitle: "Constructive Treasure Chest",
              lockExpr: "∃ n : Nat, n * n = 9",
              witnessValue: "n = 3",
              keys: [
                { id: "k1", label: "rfl : 3 * 3 = 9", fitsLabel: "Checks witness 3!", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "COMPUTABLE ✓",
              funCaption: "We produced the real witness `3` — `#eval` can run it!"
            }
          },
          {
            id: "b2",
            caption:
              "Classical world: `Classical.em p` lets you split ANY proposition into `p ∨ ¬p` (Law of Excluded Middle) — even when no algorithm could decide it!",
            durationMs: 2900,
            highlightCode: "example (p : Prop) : p ∨ ¬p := Classical.em p",
            leanCheck: "example (p : Prop) : p ∨ ¬p := Classical.em p",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "c", label: "Constructive Core", typeBadge: "Runnable (#eval!)", role: "value" },
                { id: "cl", label: "3 Standard Axioms", typeBadge: "propext · Quot.sound · choice", role: "proof", highlight: true }
              ],
              callout: "Lean marks `noncomputable` automatically if code depends on `Classical.choice`!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "`noncomputable` Guards Your Runtime Binary Automatically",
        takeaway:
          "You can freely use classical proof-by-contradiction in `theorem`s (since proofs erase to 0 bytes!), while Lean prevents `Classical.choice` from sneaking into compiled runtime `def`s unless marked `noncomputable`.",
        steps: [
          {
            id: "o1",
            caption:
              "Because `Prop` is erased at compile time, classical theorems cost ZERO runtime overhead and never break executable programs!",
            durationMs: 2800,
            highlightCode: "theorem em_demo (p : Prop) : p ∨ ¬p := Classical.em p",
            leanCheck: "theorem em_demo (p : Prop) : p ∨ ¬p := Classical.em p",
            visual: {
              template: "mental-bridge",
              fromLang: "Executable Code vs Math Spec",
              toLang: "Lean 4 `def` vs `noncomputable`",
              fromCode: "Runtime code must be computable;\nMath specs can use Law of Excluded Middle.",
              toCode: "def fastCode := ...          -- compiled to C!\ntheorem spec := Classical.em -- erased at runtime!",
              mappings: [
                { fromTerm: "Computable code", toTerm: "Plain `def`", note: "Zero `Classical.choice` allowed", active: true },
                { fromTerm: "Pure math existence", toTerm: "`noncomputable def`", note: "Explicitly flagged by compiler!" }
              ]
            }
          },
          {
            id: "o2",
            caption:
              "Lean's entire classical library rests on just 3 small, well-studied axioms: `propext`, `Quot.sound`, and `Classical.choice`.",
            durationMs: 2600,
            highlightCode: "#check @propext\n#check @Quot.sound\n#check @Classical.choice",
            leanCheck: "#check @propext\n#check @Quot.sound\n#check @Classical.choice",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "a1", label: "propext", typeBadge: "(a ↔ b) → a = b", role: "proof" },
                { id: "a2", label: "Quot.sound", typeBadge: "Quotients + funext!", role: "proof" },
                { id: "a3", label: "Classical.choice", typeBadge: "Nonempty α → α", role: "effect", highlight: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Funext Derived from Quotients + Diaconescu's Theorem (`choice → em`)",
        takeaway:
          "Remarkably, Lean derives `funext` from `Quot.sound` and derives Law of Excluded Middle (`Classical.em`) from `propext` + `Quot.sound` + `Classical.choice`!",
        steps: [
          {
            id: "f1",
            caption:
              "Function extensionality (`funext`) isn't even a separate axiom in Lean — it's a theorem proved from `Quot.sound`!",
            durationMs: 2800,
            highlightCode: "example (f g : Nat → Nat) (h : ∀ x, f x = g x) : f = g := funext h",
            leanCheck: "example (f g : Nat → Nat) (h : ∀ x, f x = g x) : f = g := funext h",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "q", label: "Quot.sound", typeBadge: "Axiom", role: "proof" },
                { id: "fe", label: "funext", typeBadge: "Derived Theorem!", role: "value", highlight: true }
              ],
              arrows: [{ from: "q", to: "fe", label: "proves" }]
            }
          },
          {
            id: "f2",
            caption:
              "And by Diaconescu's theorem, `Classical.choice` + `propext` + `funext` implies `Classical.em : ∀ p, p ∨ ¬p`!",
            durationMs: 2600,
            highlightCode: "example (p : Prop) : ¬¬p → p := Classical.byContradiction",
            leanCheck: "example (p : Prop) (h : ¬¬p) : p := Classical.byContradiction (fun hnp => h hnp)",
            visual: {
              template: "proof-board",
              scopeLabel: "Double negation elimination",
              hypotheses: [{ name: "h", type: "¬¬p", used: true }],
              tactic: { name: "Classical.byContradiction", active: true },
              goals: [{ expr: "p ✓", status: "solved" }]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "The 3-Axiom Standard Foundation & `noncomputable` Tracking",
        takeaway:
          "Lean's standard axioms (`propext`, `Quot.sound`, `Classical.choice`) are strictly audited per theorem via `#print axioms` and tracked by the compiler for code generation.",
        steps: [
          {
            id: "p1",
            caption:
              "Unlike Coq (where quotients require Setoids unless axiomatized), Lean builds `Quot` reduction (`Quot.lift f h (Quot.mk r a) ≡ f a`) into the kernel!",
            durationMs: 2800,
            highlightCode: "Quot.lift f h (Quot.mk r a)  ≡  f a   (by rfl!)",
            leanCheck: "#check @Quot.lift",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq Setoids",
              toLang: "Lean 4 Kernel `Quot`",
              fromCode: "Custom Equivalence + Proper rewriting boilerplate",
              toCode: "Quot r with definitional computation rule + Quot.sound",
              mappings: [
                { fromTerm: "Setoid equivalence", toTerm: "True `Eq` on `Quot r`", note: "Ordinary `rw` works everywhere!", active: true }
              ]
            }
          },
          {
            id: "p2",
            caption:
              "Using `open Classical` locally gives `Decidable` instances for all `Prop`s inside proofs without tainting executable code.",
            durationMs: 2500,
            highlightCode: "example (p : Prop) : p ∨ ¬p := Classical.em p",
            leanCheck: "example (p : Prop) : p ∨ ¬p := Classical.em p",
            visual: {
              template: "proof-board",
              scopeLabel: "Classical reasoning inside Prop",
              hypotheses: [],
              tactic: { name: "Classical.em p", note: "Uses propext, Quot.sound, Classical.choice", active: true },
              goals: [{ expr: "p ∨ ¬p ✓", status: "solved" }]
            }
          }
        ]
      }
    }
  }
];
