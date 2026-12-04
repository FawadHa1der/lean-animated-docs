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
          "You can brainstorm or use helper moves to hunt for a proof, but Lean's tiny built-in rule-checker verifies every single step like an un-foolable referee!",
        analogy: {
          world: "The Un-Foolable Pocket Referee",
          setting:
            "Finding a winning strategy can take hours, yet a strict pocket referee checks every finished move in milliseconds.",
          icon: "scanner",
          bridge: [
            { realLife: "Math claim", inLean: "2 + 2 = 4" },
            { realLife: "Proof ticket", inLean: "rfl" },
            { realLife: "Pocket referee", inLean: "Lean rule-checker" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Click each visitor at the Pocket Referee Gate! Saying 'trust me!' never gets through — only a real checkable proof like rfl passes.",
            durationMs: 2900,
            highlightCode: "theorem two_plus_two_b1 : 2 + 2 = 4 := rfl",
            leanCheck: "theorem two_plus_two_b1 : 2 + 2 = 4 := rfl",
            funTip: "Even a 10,000-line AI-generated proof must still pass Lean's tiny built-in rule-checker!",
            visual: {
              template: "bouncer-gate",
              title: "Pocket Referee Gate",
              gateRule: "Every claim must show a genuine step-by-step proof certificate",
              scannerLabel: "Referee Scanner",
              visitors: [
                {
                  id: "v1",
                  name: "rfl : 2+2=4",
                  badge: "4 equals 4",
                  pass: true,
                  verdict: "Verified",
                  reason: "Both sides compute to 4, so the referee stamps this claim true!"
                },
                {
                  id: "v2",
                  name: "Trust me!",
                  badge: "No Proof",
                  pass: false,
                  verdict: "Blocked",
                  reason: "A promise without a step-by-step proof never gets past the gate!"
                },
                {
                  id: "v3",
                  name: "rfl : 2+2=5",
                  badge: "False Claim",
                  pass: false,
                  verdict: "Rejected",
                  reason: "4 does not match 5 — the referee catches the mistake instantly!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Unlock a Claim",
            caption:
              "Click the rfl key to unlock 3 * 4 = 12 — checking a finished proof is fast and mechanical even when finding it took hard thinking!",
            durationMs: 2800,
            highlightCode: "example : 3 * 4 = 12 := rfl",
            leanCheck: "example : 3 * 4 = 12 := rfl",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "Claim Lock",
              lockExpr: "3 * 4 = 12",
              keys: [
                { id: "k1", label: "rfl", fitsLabel: "Checks 12 equals 12", inserted: false, role: "proof" }
              ],
              unlocked: false,
              stampText: "VERIFIED ✓",
              funCaption: "Click rfl to watch Lean's rule-checker verify 3 * 4 = 12!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "This same tiny rule-checker (called Lean's kernel) even checks claims covering ALL numbers at once, like n + 0 = n for every whole number n!",
            durationMs: 2800,
            highlightCode: "theorem add_zero_b3 (n : Nat) : n + 0 = n := rfl",
            leanCheck: "theorem add_zero_b3 (n : Nat) : n + 0 = n := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Universal Rule Gate",
              gateRule: "Helper moves search freely, but the finished certificate must check every case",
              scannerLabel: "Kernel Gate",
              visitors: [
                {
                  id: "u1",
                  name: "n + 0 = n",
                  badge: "All Nat",
                  pass: true,
                  verdict: "Cleared",
                  reason: "Holds for every natural number n at once — verified in one step!"
                },
                {
                  id: "u2",
                  name: "Tested 5 cases",
                  badge: "Incomplete",
                  pass: false,
                  verdict: "Denied",
                  reason: "Checking 5 examples still leaves infinitely many numbers unchecked!"
                },
                {
                  id: "u3",
                  name: "Hand-wave",
                  badge: "Missing Step",
                  pass: false,
                  verdict: "Refused",
                  reason: "Every single step must be handed to Lean's rule-checker."
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Unit Tests Check 5 Inputs; Lean Certifies Infinity",
        takeaway:
          "A unit test checks a handful of samples and hopes edge cases hold. A Lean theorem is a compile-time proof artifact verified by a tiny trusted kernel across ALL inputs!",
        analogy: {
          world: "Unit Tests Check 5 Inputs; Lean Certifies Infinity",
          setting:
            "Replace finite test assertions with a tiny trusted verifier that certifies universal invariants at compile time.",
          icon: "scanner",
          bridge: [
            { realLife: "Sample tests", inLean: "Only 2 inputs", familiar: "Jest expect()" },
            { realLife: "Universal spec", inLean: "theorem add_zero", familiar: "ALL ∞ inputs" },
            { realLife: "Tiny verifier", inLean: "Lean Kernel", familiar: "Small TCB" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Gate",
            caption:
              "Scan three release candidates at the verification gate: passing unit tests only check samples, while add_zero_oop certifies every Nat to infinity!",
            durationMs: 2800,
            highlightCode: "theorem add_zero_oop (n : Nat) : n + 0 = n := rfl",
            leanCheck: "theorem add_zero_oop (n : Nat) : n + 0 = n := rfl",
            funTip: "Bugs in automation or tactics can NEVER sneak a false theorem past Lean's tiny kernel!",
            visual: {
              template: "bouncer-gate",
              title: "Release Verification Gate",
              gateRule: "Require a kernel-checked proof covering every possible input",
              scannerLabel: "Kernel Verifier",
              visitors: [
                {
                  id: "ut",
                  name: "3 Unit Tests",
                  badge: "Sampled",
                  pass: false,
                  verdict: "Insufficient",
                  reason: "Passing 3 test cases still leaves infinitely many inputs unverified."
                },
                {
                  id: "pf",
                  name: "∀ n, n+0=n",
                  badge: "Kernel Proof",
                  pass: true,
                  verdict: "Certified",
                  reason: "Covers every Nat from 0 to infinity in a single compile-time check!"
                },
                {
                  id: "bug",
                  name: "Buggy Tactic",
                  badge: "Ill-Typed",
                  pass: false,
                  verdict: "Blocked",
                  reason: "Even if a helper tactic has a bug, the kernel rejects bad proof terms."
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "o2",
            stepBadge: "2. OOP Bridge",
            caption:
              "Compare Jest or JUnit assertions with a universal Lean theorem checked once by the compiler.",
            durationMs: 2800,
            highlightCode: "theorem add_zero_check_oop (n : Nat) : n + 0 = n :=\n  Nat.add_zero n",
            leanCheck: "theorem add_zero_check_oop (n : Nat) : n + 0 = n := Nat.add_zero n",
            visual: {
              template: "mental-bridge",
              fromLang: "Unit Testing (Jest / JUnit)",
              toLang: "Lean 4 Formal Proof",
              fromCode: "expect(add(0, 0)).toBe(0);\nexpect(add(42, 0)).toBe(42); // only 2 cases!",
              toCode: "theorem add_zero (n : Nat) : n + 0 = n := rfl\n-- proved for ALL natural numbers!",
              mappings: [
                { fromTerm: "assert / expect", toTerm: "theorem ... := proof", note: "Checked at compile time for ALL inputs", active: true },
                { fromTerm: "Test runner", toTerm: "Lean Kernel", note: "Small trusted checker, zero false positives", active: true }
              ],
              insightBanner: "Interactive theorem proving delivers compiler-checked mathematical certainty."
            }
          },
          {
            id: "o3",
            stepBadge: "3. Kernel Lock",
            caption:
              "Click the proof term Nat.add_comm a b to unlock the kernel stamp for commutativity across all pairs (a, b).",
            durationMs: 2700,
            highlightCode: "example (a b : Nat) : a + b = b + a :=\n  Nat.add_comm a b",
            leanCheck: "example (a b : Nat) : a + b = b + a := Nat.add_comm a b",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "Universal Invariant",
              lockExpr: "a + b = b + a",
              keys: [
                { id: "ko", label: "Nat.add_comm a b", fitsLabel: "Valid proof term", inserted: false, role: "proof" }
              ],
              unlocked: false,
              stampText: "KERNEL OK ✓",
              funCaption: "Click the proof term to verify a + b = b + a for all Nat!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "LCF Architecture: Untrusted Search vs Tiny Type Kernel",
        takeaway:
          "Following LCF design, Lean cleanly separates untrusted elaboration and tactic search from a small pure CIC type checker that independently validates every proof AST.",
        analogy: {
          world: "LCF Architecture: Search vs Tiny Type Kernel",
          setting:
            "Arbitrary metaprograms generate candidate proof ASTs, but only the minimal dependent type checker grants soundness.",
          icon: "scanner",
          bridge: [
            { realLife: "Untrusted search", inLean: "Elaborator/By", familiar: "Proof generator" },
            { realLife: "Trusted checker", inLean: "CIC Kernel", familiar: "Pure verifier" },
            { realLife: "Exported proof", inLean: "term : Prop", familiar: "Checkable AST" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Kernel Boundary",
            caption:
              "Every tactic, elaborator, or metaprogram emits a raw CIC term checked at the kernel boundary — test valid vs ill-typed candidate terms below!",
            durationMs: 2800,
            highlightCode: "theorem comm_fp (a b : Nat) : a + b = b + a :=\n  Nat.add_comm a b",
            leanCheck: "theorem comm_fp (a b : Nat) : a + b = b + a := Nat.add_comm a b",
            funTip: "Lean proof terms can even be exported and re-verified by independent external kernels!",
            visual: {
              template: "bouncer-gate",
              title: "LCF Kernel Boundary",
              gateRule: "Type-check every elaborated CIC proof term before admitting it to the environment",
              scannerLabel: "CIC Type Kernel",
              visitors: [
                {
                  id: "c1",
                  name: "Nat.add_comm",
                  badge: "Valid Term",
                  pass: true,
                  verdict: "Admitted",
                  reason: "Elaborated term checks cleanly against a + b = b + a."
                },
                {
                  id: "c2",
                  name: "Nat.zero_add",
                  badge: "Valid Term",
                  pass: true,
                  verdict: "Accepted",
                  reason: "Inductive proof term type-checks against ∀ n, 0 + n = n."
                },
                {
                  id: "c3",
                  name: "Bad Tactic AST",
                  badge: "Type Error",
                  pass: false,
                  verdict: "Refused",
                  reason: "Untrusted metaprogram output fails kernel type-checking and is discarded."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Elaborate & Check",
            caption:
              "Click the elaborated proof term Nat.zero_add to watch the LCF kernel accept ∀ n : Nat, 0 + n = n.",
            durationMs: 2700,
            highlightCode: "example : ∀ n : Nat, 0 + n = n := Nat.zero_add",
            leanCheck: "example : ∀ n : Nat, 0 + n = n := Nat.zero_add",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "LCF Kernel Check",
              lockExpr: "∀ n : Nat, 0 + n = n",
              keys: [
                { id: "kf", label: "Nat.zero_add", fitsLabel: "CIC proof AST", inserted: false, role: "proof" }
              ],
              unlocked: false,
              stampText: "SOUND ✓",
              funCaption: "Click Nat.zero_add to verify the proof term in the LCF kernel!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Unified Checker",
            caption:
              "Under Curry-Howard, the program type checker and the proof kernel are literally the exact same pure type-checking algorithm.",
            durationMs: 2600,
            highlightCode: "example (p : Prop) (h : p) : p := h",
            leanCheck: "example (p : Prop) (h : p) : p := h",
            visual: {
              template: "curry-howard",
              leftTitle: "Program Checking",
              rightTitle: "Proof Checking",
              rows: [
                { leftCode: "term : T", leftLabel: "Type checker", rightCode: "proof : P", rightLabel: "Proof kernel", active: true },
                { leftCode: "AST check", leftLabel: "Mechanical", rightCode: "Exportable term", rightLabel: "Re-verifiable", active: true }
              ],
              bridgeLabel: "Soundness rests strictly on the minimal kernel",
              unified: true
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "De Bruijn Criterion & Zero-Axiom Kernel Audit",
        takeaway:
          "Lean enforces the de Bruijn criterion: untrusted tactics or SMT bridges must emit an explicit CIC proof object independently validated by a small kernel and auditable via #print axioms.",
        analogy: {
          world: "De Bruijn Criterion & Zero-Axiom Kernel Audit",
          setting:
            "Never trust a black-box solver — require an explicit proof object checked by a minimal TCB and audited for axiom hygiene.",
          icon: "scanner",
          bridge: [
            { realLife: "Minimal TCB", inLean: "CIC Kernel", familiar: "de Bruijn check" },
            { realLife: "Untrusted search", inLean: "Tactic / SMT", familiar: "Must emit term" },
            { realLife: "Axiom audit", inLean: "#print axioms", familiar: "Detect sorryAx" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. De Bruijn Gate",
            caption:
              "Inspect candidate certificates at the de Bruijn gate: explicit CIC terms pass cleanly, while unverified black-box UNSAT claims are rejected!",
            durationMs: 2800,
            highlightCode: "theorem pure_id_p (p : Prop) (h : p) : p := h",
            leanCheck: "theorem pure_id_p (p : Prop) (h : p) : p := h",
            funTip: "Run #print axioms on any theorem to certify zero sorryAx or unintended classical axioms!",
            visual: {
              template: "bouncer-gate",
              title: "De Bruijn Kernel Gate",
              gateRule: "Admit only explicit CIC proof terms validated by the minimal kernel",
              scannerLabel: "de Bruijn Check",
              visitors: [
                {
                  id: "d1",
                  name: "pure_id_p",
                  badge: "0 Axioms",
                  pass: true,
                  verdict: "Verified",
                  reason: "Explicit term fun p h => h checks cleanly with zero axioms."
                },
                {
                  id: "d2",
                  name: "rfl : n+0=n",
                  badge: "Kernel Term",
                  pass: true,
                  verdict: "Certified",
                  reason: "Definitional reduction verified directly inside the small kernel."
                },
                {
                  id: "d3",
                  name: "Oracle UNSAT",
                  badge: "No Proof Term",
                  pass: false,
                  verdict: "Rejected",
                  reason: "Black-box solver answers violate the de Bruijn criterion without a proof term."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Prover Bridge",
            caption:
              "Compare trusting an entire black-box ATP/SMT engine against verifying a compact proof object in an LCF/de Bruijn kernel.",
            durationMs: 2700,
            highlightCode: "example (n : Nat) : n + 0 = n := rfl",
            leanCheck: "example (n : Nat) : n + 0 = n := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Automated SMT / ATP",
              toLang: "Lean 4 (de Bruijn)",
              fromCode: "Black-box solver → \"UNSAT\" (trust whole solver)",
              toCode: "Tactic / Solver → Proof Term → Tiny Kernel ✓",
              mappings: [
                { fromTerm: "Huge solver TCB", toTerm: "Minimal CIC kernel", note: "Orders of magnitude smaller TCB", active: true },
                { fromTerm: "Unchecked claim", toTerm: "#print axioms", note: "Explicit per-theorem axiom audit", active: true }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Axiom Audit",
            caption:
              "Unlock pure_id_p3 and confirm via #guard_msgs + #print axioms that it depends on zero axioms!",
            durationMs: 2700,
            highlightCode: "theorem pure_id_p3 (p : Prop) (h : p) : p := h\n#print axioms pure_id_p3",
            leanCheck: "theorem pure_id_p3 (p : Prop) (h : p) : p := h\n/-- info: 'pure_id_p3' does not depend on any axioms -/\n#guard_msgs in\n#print axioms pure_id_p3",
            visual: {
              template: "lock-and-key",
              mode: "single",
              lockTitle: "Zero-Axiom Audit",
              lockExpr: "pure_id_p3 : ∀ p, p → p",
              keys: [
                { id: "kp", label: "fun _ h => h", fitsLabel: "0 axioms used!", inserted: false, role: "proof" }
              ],
              unlocked: false,
              stampText: "0 AXIOMS ✓",
              funCaption: "Click the pure proof term to audit axiom hygiene!"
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
      "A proof of ∀ x : α, p x is a function that takes any arbitrary x : α and produces a proof of p x.",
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
        title: "The Universal Key-Minting Booth (∀)",
        takeaway:
          "Proving 'for EVERY x, p x is true' means building a key-minting booth: hand it ANY visitor x, and it immediately prints a custom key proving p x!",
        analogy: {
          world: "The Universal Key-Minting Booth (∀)",
          setting:
            "Instead of keeping a separate key for every number on Earth, build one booth that mints a valid proof key for whoever walks up!",
          icon: "lock",
          bridge: [
            { realLife: "Any visitor", inLean: "x : Nat" },
            { realLife: "Key-minting rule", inLean: "∀ x : Nat, x = x" },
            { realLife: "Ask for #7's key", inLean: "h 7 : p 7" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Try clicking different visitors below! A proof of ∀ x : Nat, x = x is a magic booth that mints a fresh rfl key for EVERY number that walks up!",
            durationMs: 3100,
            highlightCode: "example : ∀ x : Nat, x = x := fun x => Eq.refl x",
            leanCheck: "example : ∀ x : Nat, x = x := fun x => Eq.refl x",
            funTip: "Tap any visitor (0, 7, 42, 999) to watch the ∀ booth print their custom key!",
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
              funCaption: "Pick any x — fun x => rfl hands back a valid proof of x = x!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Use the Booth",
            caption:
              "Using a ∀ proof works just like calling a function! Plug 7 into h : ∀ x : Nat, p x by writing h 7 to get a proof of p 7. Try other numbers below!",
            durationMs: 2800,
            highlightCode: "example (p : Nat → Prop) (h : ∀ x : Nat, p x) :\n  p 7 := h 7",
            leanCheck: "example (p : Nat → Prop) (h : ∀ x : Nat, p x) : p 7 := h 7",
            visual: {
              template: "function-pipe",
              machineName: "h",
              machineSignature: "∀ x : Nat, p x",
              input: { label: "7", type: "Nat", stage: "consumed" },
              stages: [{ label: "plug in x = 7", sublabel: "pick #7's key!", active: true, role: "proof" }],
              output: { label: "h 7", type: "p 7", visible: true, role: "proof" },
              interactiveInputs: [
                { label: "0", result: "h 0 : p 0", note: "Mints the custom proof for 0!" },
                { label: "7", result: "h 7 : p 7", note: "Mints the custom proof for 7!" },
                { label: "42", result: "h 42 : p 42", note: "Mints the custom proof for 42!" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "At the Universal Gate, a rule must work for EVERY number x — checking just one sample like x = 0 gets turned away!",
            durationMs: 2800,
            highlightCode: "example : ∀ x : Nat, x + 0 = x := fun _ => rfl",
            leanCheck: "example : ∀ x : Nat, x + 0 = x := fun _ => rfl",
            visual: {
              template: "bouncer-gate",
              title: "Universal Rule Gate (∀)",
              gateRule: "Proof must hold for an arbitrary x : Nat, never just a single sample",
              scannerLabel: "For-All Scanner",
              visitors: [
                {
                  id: "ok",
                  name: "fun x => rfl",
                  badge: "Any x : Nat",
                  pass: true,
                  verdict: "Approved",
                  reason: "Handles every possible whole number x with one clean rule!"
                },
                {
                  id: "one",
                  name: "Only x = 0",
                  badge: "1 Sample",
                  pass: false,
                  verdict: "Denied",
                  reason: "Checking 0 + 0 = 0 alone does not prove it for 7, 42, or 999!"
                },
                {
                  id: "bad",
                  name: "Skip odd n",
                  badge: "Partial Rule",
                  pass: false,
                  verdict: "Refused",
                  reason: "A ∀ proof cannot skip a single number — every visitor needs a key!"
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Generic Method Whose Return Type Depends on x",
        takeaway:
          "Proving ∀ x : α, p x is writing a generic function fun x => ... whose return type mentions the argument x — and applying it via h 7!",
        analogy: {
          world: "Generic Method Whose Return Type Depends on x",
          setting:
            "A universal proof behaves like a generic method returning a Proof<P(x)> tailored to whichever argument x you pass in.",
          icon: "scanner",
          bridge: [
            { realLife: "Universal proof", inLean: "∀ x : α, p x", familiar: "<T> Proof<P(x)>" },
            { realLife: "Call with 7", inLean: "h 7", familiar: "prove(7)" },
            { realLife: "Same core type", inLean: "(x : α) → p x", familiar: "Dependent arrow" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Gate",
            caption:
              "Proving ∀ x : Nat, x + 0 = x writes a lambda fun x => rfl whose return type mentions x! Test candidates at the generic contract gate.",
            durationMs: 2800,
            highlightCode: "example : ∀ x : Nat, x + 0 = x := fun _ => rfl",
            leanCheck: "example : ∀ x : Nat, x + 0 = x := fun _ => rfl",
            funTip: "In Lean's core, ∀ x : α, p x and dependent arrow (x : α) → p x are literally the same construct!",
            visual: {
              template: "bouncer-gate",
              title: "Generic Dependent Contract Gate",
              gateRule: "Accept proofs parametric in arbitrary x : Nat; reject hardcoded cases",
              scannerLabel: "Contract Check",
              visitors: [
                {
                  id: "g1",
                  name: "fun x => rfl",
                  badge: "∀ x, x+0=x",
                  pass: true,
                  verdict: "Verified",
                  reason: "Returns a valid Proof<x + 0 = x> for every arbitrary Nat argument x."
                },
                {
                  id: "g2",
                  name: "if x==0 then..",
                  badge: "Hardcoded 0",
                  pass: false,
                  verdict: "Rejected",
                  reason: "Fails to return Proof<x + 0 = x> for arbitrary x ≠ 0."
                },
                {
                  id: "g3",
                  name: "true : Bool",
                  badge: "Wrong Return",
                  pass: false,
                  verdict: "Blocked",
                  reason: "Bool flag is not a compile-time proof of x + 0 = x."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Call Any Input",
            caption:
              "Click visitors 0, 7, and 42 below to instantiate the universal proof for each concrete argument!",
            durationMs: 2800,
            highlightCode: "example (α : Type) (p : α → Prop) (h : ∀ x, p x) :\n  (x : α) → p x := h",
            leanCheck: "example (α : Type) (p : α → Prop) (h : ∀ x, p x) : (x : α) → p x := h",
            visual: {
              template: "lock-and-key",
              mode: "forall-gate",
              lockTitle: "Generic Proof Method",
              lockExpr: "(x : Nat) → x + 0 = x",
              keys: [
                { id: "ko", label: "fun _ => rfl", fitsLabel: "Return Proof<x+0=x>", inserted: true, role: "proof" }
              ],
              visitors: ["0", "7", "42"],
              unlocked: true,
              stampText: "GENERIC OK ✓",
              funCaption: "Click any argument to call the dependent proof method!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Core Equivalence",
            caption:
              "Dependent functions (x : α) → β x and universal quantifiers ∀ x : α, p x are unified inside Lean's core!",
            durationMs: 2700,
            highlightCode: "example (p : Nat → Prop) (h : ∀ n, p n) :\n  p 0 ∧ p 7 := ⟨h 0, h 7⟩",
            leanCheck: "example (p : Nat → Prop) (h : ∀ n, p n) : p 0 ∧ p 7 := ⟨h 0, h 7⟩",
            visual: {
              template: "curry-howard",
              leftTitle: "Dependent Function",
              rightTitle: "Universal Quantifier",
              rows: [
                { leftCode: "(x : α) → β x", leftLabel: "Pi type", rightCode: "∀ x : α, p x", rightLabel: "For-all Prop", active: true },
                { leftCode: "f 7", leftLabel: "Method call", rightCode: "h 7 : p 7", rightLabel: "Specialization", active: true }
              ],
              bridgeLabel: "Identical dependent arrow inside Lean's kernel!",
              unified: true
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Dependent Π-Types Targeting Prop",
        takeaway:
          "Universal quantification adds zero new primitives: ∀ x : α, p x is literally the dependent Π-type (x : α) → p x where intro is fun and elim is application!",
        analogy: {
          world: "Dependent Π-Types Targeting Prop",
          setting:
            "Introduce universally quantified variables with λ and eliminate them by ordinary curried function application.",
          icon: "lock",
          bridge: [
            { realLife: "∀-intro", inLean: "fun x => ...", familiar: "Lambda binder" },
            { realLife: "∀-elim", inLean: "h a", familiar: "Fn application" },
            { realLife: "Chaining", inLean: "h a ha", familiar: "Curried apply" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Click visitors a, b, and c below to watch curried Π-application h a ha specialize ∀ x, p x → q x!",
            durationMs: 2800,
            highlightCode: "example (α : Type) (p q : α → Prop)\n  (h : ∀ x, p x → q x) (a : α) (ha : p a) : q a := h a ha",
            leanCheck: "example (α : Type) (p q : α → Prop) (h : ∀ x, p x → q x) (a : α) (ha : p a) : q a := h a ha",
            funTip: "Notice h a ha applies a curried dependent function twice: first to a : α, then to ha : p a!",
            visual: {
              template: "lock-and-key",
              mode: "forall-gate",
              lockTitle: "Π-Elimination Gate",
              lockExpr: "∀ x : α, p x → q x",
              keys: [
                { id: "kf", label: "h x hx", fitsLabel: "Curried Π-apply", inserted: true, role: "proof" }
              ],
              visitors: ["a", "b", "c"],
              unlocked: true,
              stampText: "Π-ELIM ✓",
              funCaption: "Pick any visitor x — h x specializes the implication to p x → q x!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Chain Proofs",
            caption:
              "Equality combinators like Eq.trans are also universally quantified Π-functions — test chaining steps below!",
            durationMs: 2800,
            highlightCode: "example (a b c : Nat) (h1 : a = b) (h2 : b = c) :\n  a = c := Eq.trans h1 h2",
            leanCheck: "example (a b c : Nat) (h1 : a = b) (h2 : b = c) : a = c := Eq.trans h1 h2",
            visual: {
              template: "function-pipe",
              machineName: "Eq.trans",
              machineSignature: "∀ {a b c}, a = b → b = c → a = c",
              input: { label: "h1, h2", type: "a=b, b=c", stage: "inside" },
              stages: [{ label: "chain equalities", sublabel: "Π-application", active: true, role: "proof" }],
              output: { label: "a = c", type: "Prop", visible: true, role: "proof" },
              interactiveInputs: [
                { label: "a=b, b=c", result: "a = c", note: "Eq.trans chains a = b and b = c into a = c." },
                { label: "x=0, 0=y", result: "x = y", note: "Implicit arguments {a b c} are inferred cleanly!" },
                { label: "rfl, h", result: "a = c", note: "Works for any type α, not just Nat." }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Parametricity Gate",
            caption:
              "Universal symmetry ∀ a b : Nat, a = b → b = a passes only when parametric over arbitrary a and b.",
            durationMs: 2700,
            highlightCode: "example : ∀ a b : Nat, a = b → b = a :=\n  fun _ _ h => h.symm",
            leanCheck: "example : ∀ a b : Nat, a = b → b = a := fun _ _ h => h.symm",
            visual: {
              template: "bouncer-gate",
              title: "Universal Symmetry Gate",
              gateRule: "Proof must abstract over arbitrary a, b : Nat without specializing",
              scannerLabel: "Π-Type Check",
              visitors: [
                {
                  id: "sym",
                  name: "λ _ _ h=>symm",
                  badge: "Parametric",
                  pass: true,
                  verdict: "Accepted",
                  reason: "Applies h.symm uniformly for any a, b : Nat."
                },
                {
                  id: "fix",
                  name: "rfl (a=b only)",
                  badge: "Too Specific",
                  pass: false,
                  verdict: "Rejected",
                  reason: "Fails when a and b are only propositionally equal via h : a = b."
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Impredicative Π-Quantification Landing in Prop",
        takeaway:
          "Thanks to Lean's imax sort rule, quantifying over an arbitrarily high universe α : Type u with a Prop codomain still lands cleanly back inside Prop (Sort 0)!",
        analogy: {
          world: "Impredicative Π-Quantification Landing in Prop",
          setting:
            "Quantifying over huge universes still lands inside impredicative Sort 0, keeping universal theorems tiny and erased.",
          icon: "dolls",
          bridge: [
            { realLife: "Impredicative ∀", inLean: "∀ α:Type u, p α", familiar: "Sort 0 imax" },
            { realLife: "Elimination", inLean: "h a", familiar: "Π-application" },
            { realLife: "Transport", inLean: "h ▸ ha", familiar: "Eq.subst" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Universe Landing",
            caption:
              "Explore the tower: even when domain α inhabits Type u, ∀ (α : Type u) (x : α), x = x lands back down in Prop (Sort 0) via imax u 0 = 0!",
            durationMs: 2800,
            highlightCode: "example : Prop := ∀ (α : Type) (x : α), x = x",
            leanCheck: "example : Prop := ∀ (α : Type) (x : α), x = x",
            funTip: "Impredicativity of Prop (imax u 0 = 0) lets you quantify over ALL propositions or types inside Prop!",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Type u", subtitle: "Domain α lives high", items: ["α : Type u"], role: "type" },
                { name: "Prop (Sort 0)", subtitle: "Impredicative landing!", items: ["∀ α : Type u, ..."], active: true, highlightItem: "∀ α : Type u, ...", role: "proof" }
              ],
              elevator: { term: "∀ α, p α", levelIndex: 1, relationNote: "imax u 0 = 0 lands straight back in Sort 0!" }
            }
          },
          {
            id: "p2",
            stepBadge: "2. Sort Check Gate",
            caption:
              "Test where universal quantifications live: Prop codomains stay in Sort 0, while Type codomains stay predicatively lifted!",
            durationMs: 2800,
            highlightCode: "example : ∀ (α : Type) (x : α), x = x :=\n  fun _ _ => rfl",
            leanCheck: "example : ∀ (α : Type) (x : α), x = x := fun _ _ => rfl",
            visual: {
              template: "bouncer-gate",
              title: "Impredicative Sort 0 Gate",
              gateRule: "A Π-type inhabits Prop iff its codomain inhabits Prop (imax u 0 = 0)",
              scannerLabel: "imax Verifier",
              visitors: [
                {
                  id: "im1",
                  name: "∀ α x, x = x",
                  badge: "Prop (Sort 0)",
                  pass: true,
                  verdict: "In Sort 0",
                  reason: "Codomain x = x lives in Prop, so imax 1 0 = 0 keeps the whole ∀ in Prop!"
                },
                {
                  id: "im2",
                  name: "(α:Type) → α→α",
                  badge: "Type 1",
                  pass: false,
                  verdict: "Lifted Up",
                  reason: "Codomain α : Type 0 is not Prop, so imax 2 1 = 2 lifts this Π-type to Type 1!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. Transport Gate",
            caption:
              "Universal equality elimination Eq.subst (shorthand h ▸ ha) transports any predicate p a along h : a = b to p b!",
            durationMs: 2700,
            highlightCode: "example (α : Type) (p : α → Prop) (a b : α)\n  (h : a = b) (ha : p a) : p b := h ▸ ha",
            leanCheck: "example (α : Type) (p : α → Prop) (a b : α) (h : a = b) (ha : p a) : p b := h ▸ ha",
            visual: {
              template: "lock-and-key",
              mode: "forall-gate",
              lockTitle: "Universal Eq.subst Gate",
              lockExpr: "∀ p, a = b → p a → p b",
              keys: [
                { id: "kp", label: "h ▸ ha", fitsLabel: "Transport along Eq", inserted: true, role: "proof" }
              ],
              visitors: ["p", "q", "r"],
              unlocked: true,
              stampText: "TRANSPORTED ✓",
              funCaption: "Pick any predicate — h ▸ ha transports proof along a = b!"
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 5: Tactics — Entering Tactic Mode (Interactive Quest Workbench)    */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-tactics-workbench",
    conceptTag: "Tactic Mode (by)",
    summary:
      "Writing by opens an interactive goal workbench where tactics like intro, constructor, and exact chip away at goals step by step.",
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
        title: "Proof Quest Board: Move Clues Into Inventory!",
        takeaway:
          "Writing by opens a live quest board: your inventory of clues sits on top, your goal sits below, and each step shrinks the quest until nothing is left!",
        analogy: {
          world: "Proof Quest Board: Move Clues Into Inventory!",
          setting:
            "Every line after by is a game move that grabs clues into your backpack and checks off parts of your quest.",
          icon: "quest",
          bridge: [
            { realLife: "Start quest", inLean: ":= by" },
            { realLife: "Pick up clue", inLean: "intro h" },
            { realLife: "Finish quest", inLean: "exact ⟨h.2, h.1⟩" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Click through the 3 quest moves below! Watch intro h move the 'if' clue (p ∧ q) into your backpack, then exact ⟨h.2, h.1⟩ finishes the quest!",
            durationMs: 3000,
            highlightCode: "example (p q : Prop) : p ∧ q → q ∧ p := by\n  intro h\n  exact ⟨h.2, h.1⟩",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := by intro h; exact ⟨h.2, h.1⟩",
            funTip: "Think of each line inside a by block as a move on a live puzzle board!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "Interactive Proof Quest (by)",
              scenes: [
                {
                  id: "q0",
                  triggerLabel: "Start (by)",
                  contextItems: [],
                  goalOrResult: "⊢ p ∧ q → q ∧ p",
                  note: "Quest starts with an empty backpack and one goal: prove q ∧ p assuming p ∧ q."
                },
                {
                  id: "q1",
                  triggerLabel: "intro h",
                  contextItems: [
                    { name: "h", value: "p ∧ q", visible: true, highlight: true }
                  ],
                  goalOrResult: "⊢ q ∧ p",
                  note: "intro h grabs the 'if' clue p ∧ q off the goal and puts it in your backpack!"
                },
                {
                  id: "q2",
                  triggerLabel: "exact ⟨h.2,h.1⟩",
                  contextItems: [
                    { name: "h", value: "p ∧ q", visible: true }
                  ],
                  goalOrResult: "No goals! Quest Done ✓",
                  note: "Hand over the flipped pair ⟨h.right, h.left⟩ — quest complete!"
                }
              ],
              initialScene: 0,
              hint: "Click each move button to step through the proof quest"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Split the Quest",
            caption:
              "Need to prove a two-part goal q ∧ p one piece at a time? Click constructor below to split one big quest into two bite-sized mini-quests!",
            durationMs: 2900,
            highlightCode: "example (p q : Prop) : p ∧ q → q ∧ p := by\n  intro h\n  constructor\n  · exact h.right\n  · exact h.left",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := by\n  intro h\n  constructor\n  · exact h.right\n  · exact h.left",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "Splitting One Quest Into Two",
              scenes: [
                {
                  id: "s0",
                  triggerLabel: "After intro h",
                  contextItems: [
                    { name: "h", value: "p ∧ q", visible: true }
                  ],
                  goalOrResult: "⊢ q ∧ p",
                  note: "We have clue h : p ∧ q and want to prove both q and p."
                },
                {
                  id: "s1",
                  triggerLabel: "constructor",
                  contextItems: [
                    { name: "h.right", value: "q", visible: true, highlight: true },
                    { name: "h.left", value: "p", visible: true }
                  ],
                  goalOrResult: "Goal 1: ⊢ q  |  Goal 2: ⊢ p",
                  note: "constructor splits q ∧ p into two smaller quests: first q, then p!"
                },
                {
                  id: "s2",
                  triggerLabel: "Close both",
                  contextItems: [
                    { name: "h.right", value: "solves q", visible: true },
                    { name: "h.left", value: "solves p", visible: true }
                  ],
                  goalOrResult: "All mini-quests solved! ✓",
                  note: "exact h.right finishes Goal 1 and exact h.left finishes Goal 2!"
                }
              ],
              initialScene: 0,
              hint: "Click each step to watch constructor split the goal"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Follow the 3-step recipe from start to finish — click any station to see how each step prepares the final verified proof!",
            durationMs: 2800,
            highlightCode: "example (p q : Prop) (hp : p) (hq : q) : q ∧ p :=\n  by exact ⟨hq, hp⟩",
            leanCheck: "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := by exact ⟨hq, hp⟩",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "3-Step Proof Recipe",
              stations: [
                {
                  id: "r1",
                  label: "Grab Clue",
                  item: "intro h",
                  status: "ok",
                  note: "Moves the starting 'if' clue h : p ∧ q into your inventory."
                },
                {
                  id: "r2",
                  label: "Unpack Keys",
                  item: "h.2, h.1",
                  status: "ok",
                  note: "Pulls out the q key and the p key ready to reorder."
                },
                {
                  id: "r3",
                  label: "Finish Goal",
                  item: "No goals ✓",
                  status: "ok",
                  note: "Hands ⟨h.right, h.left⟩ to Lean and clears the quest board!"
                }
              ],
              interactiveStep: 0,
              hint: "Click any recipe station to inspect the proof step"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Step-Through Proof Debugger (Locals Above ⊢, Return Below)",
        takeaway:
          "Instead of writing one giant nested expression, by lets you build proofs step-by-step like an IDE debugger — and compiles down to the exact same pure lambda!",
        analogy: {
          world: "Step-Through Proof Debugger (Locals & Return TODOs)",
          setting:
            "Hypotheses above ⊢ behave like local watch variables, while goals below ⊢ track remaining return obligations.",
          icon: "quest",
          bridge: [
            { realLife: "Watch panel", inLean: "Hyps above ⊢", familiar: "Debugger Locals" },
            { realLife: "Return TODO", inLean: "Goal below ⊢", familiar: "Expected return" },
            { realLife: "Imperative step", inLean: "by ... block", familiar: "Compiles to fun" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Debugger",
            caption:
              "Step through the by block like a debugger: watch intro h populate Locals, constructor split return obligations, and exact satisfy each branch!",
            durationMs: 2900,
            highlightCode: "example (p q : Prop) : p ∧ q → q ∧ p := by\n  intro h\n  constructor\n  · exact h.2\n  · exact h.1",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := by\n  intro h\n  constructor\n  · exact h.2\n  · exact h.1",
            funTip: "Move your cursor line by line inside a by block in QED64 to watch the Infoview update live!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "Proof Debugger State (Infoview)",
              scenes: [
                {
                  id: "d0",
                  triggerLabel: "Line 1: by",
                  contextItems: [],
                  goalOrResult: "⊢ p ∧ q → q ∧ p",
                  note: "Cursor enters tactic debugger; no local hypotheses yet."
                },
                {
                  id: "d1",
                  triggerLabel: "Line 2: intro h",
                  contextItems: [
                    { name: "h", value: "p ∧ q", visible: true, highlight: true }
                  ],
                  goalOrResult: "⊢ q ∧ p",
                  note: "Local variable h : p ∧ q appears in Watch panel; return TODO shrinks to q ∧ p."
                },
                {
                  id: "d2",
                  triggerLabel: "Line 3: split",
                  contextItems: [
                    { name: "h.2", value: "q", visible: true, highlight: true },
                    { name: "h.1", value: "p", visible: true }
                  ],
                  goalOrResult: "TODO 1: q  |  TODO 2: p",
                  note: "constructor splits the return obligation into two independent fields."
                },
                {
                  id: "d3",
                  triggerLabel: "Lines 4-5: exact",
                  contextItems: [
                    { name: "h", value: "consumed", visible: true }
                  ],
                  goalOrResult: "0 TODOs remaining ✓",
                  note: "Both return fields filled — debugger reports Goals accomplished!"
                }
              ],
              initialScene: 0,
              hint: "Click lines to step the Infoview debugger"
            }
          },
          {
            id: "o2",
            stepBadge: "2. OOP Bridge",
            caption:
              "Map an IDE debugger watch panel directly onto Lean's Infoview tactic state above and below the turnstile ⊢.",
            durationMs: 2700,
            highlightCode: "example (p q : Prop) : p ∧ q → q ∧ p :=\n  fun h => ⟨h.2, h.1⟩",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := fun h => ⟨h.2, h.1⟩",
            visual: {
              template: "mental-bridge",
              fromLang: "IDE Debugger",
              toLang: "Lean by Tactic State",
              fromCode: "Watch window: h = { left: p, right: q }\nExpected return: Pair<Q, P>",
              toCode: "h : p ∧ q\n⊢ q ∧ p   -- shrinks as tactics run!",
              mappings: [
                { fromTerm: "Locals watch panel", toTerm: "Hypotheses above ⊢", note: "Facts currently in scope", active: true },
                { fromTerm: "Return obligations", toTerm: "Goals below ⊢", note: "Empty goal list = proof done!", active: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Same Compiled Term",
            caption:
              "Weigh the imperative by script against the one-line lambda fun h => ⟨h.2, h.1⟩ — both elaborate to the EXACT same proof by rfl!",
            durationMs: 2800,
            highlightCode: "theorem swap_tac_oop (p q : Prop) : p ∧ q → q ∧ p :=\n  by intro h; exact ⟨h.2, h.1⟩",
            leanCheck: "theorem swap_tac_oop (p q : Prop) : p ∧ q → q ∧ p := by intro h; exact ⟨h.2, h.1⟩\nexample (p q : Prop) : swap_tac_oop p q = (fun h => ⟨h.2, h.1⟩) := rfl",
            visual: {
              template: "balance-scale",
              title: "Tactic Script vs Direct Lambda",
              leftPan: { label: "by Script", expr: "swap_tac_oop", badge: "Tactic" },
              rightPan: { label: "Lambda Term", expr: "λ h=>⟨h.2,h.1⟩", badge: "Direct" },
              initialTilt: "balanced",
              steps: [
                {
                  id: "eq1",
                  buttonLabel: "Elaborate by",
                  leftExpr: "λ h=>⟨h.2,h.1⟩",
                  rightExpr: "λ h=>⟨h.2,h.1⟩",
                  tilt: "balanced",
                  rule: "Tactic → Term",
                  note: "by scripts are compile-time metaprograms that emit plain kernel terms."
                },
                {
                  id: "eq2",
                  buttonLabel: "Check by rfl",
                  leftExpr: "swap_tac_oop",
                  rightExpr: "λ h=>⟨h.2,h.1⟩",
                  tilt: "balanced",
                  rule: "Identical in Prop",
                  note: "Zero runtime difference and definitionally equal by rfl!"
                }
              ],
              stamp: "≡ Same Proof"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Incremental Metavariable Refinement (?m → Sub-Holes)",
        takeaway:
          "Every open tactic goal is a typed metavariable ?m : Goal; tactics incrementally assign ?m to partial terms with smaller holes until no metavariables remain.",
        analogy: {
          world: "Incremental Metavariable Refinement (?m → Sub-Holes)",
          setting:
            "Tactics refine typed holes top-down, instantiating ?m := And.intro ?left ?right until a closed kernel term emerges.",
          icon: "quest",
          bridge: [
            { realLife: "Open goal", inLean: "?m : Goal", familiar: "Typed hole" },
            { realLife: "Split hole", inLean: "constructor", familiar: "Assign ?l ?r" },
            { realLife: "Fill hole", inLean: "exact hp", familiar: "Close ?l := hp" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Refine Metavars",
            caption:
              "Click through metavariable refinement: constructor assigns ?m := And.intro ?left ?right, and exact fills both remaining holes!",
            durationMs: 2900,
            highlightCode: "example (p q : Prop) (hp : p) (hq : q) : p ∧ q :=\n  by constructor; exact hp; exact hq",
            leanCheck: "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by constructor; exact hp; exact hq",
            funTip: "A tactic state is simply a list of unassigned typed metavariables waiting to be filled!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "Metavariable Refinement",
              scenes: [
                {
                  id: "m0",
                  triggerLabel: "Hole ?m",
                  contextItems: [
                    { name: "hp", value: "p", visible: true },
                    { name: "hq", value: "q", visible: true }
                  ],
                  goalOrResult: "?m : p ∧ q",
                  note: "Initial goal is one unassigned metavariable ?m of type p ∧ q."
                },
                {
                  id: "m1",
                  triggerLabel: "constructor",
                  contextItems: [
                    { name: "?m", value: "⟨?l, ?r⟩", visible: true, highlight: true },
                    { name: "hp, hq", value: "p, q", visible: true }
                  ],
                  goalOrResult: "?l : p  |  ?r : q",
                  note: "constructor assigns ?m := And.intro ?l ?r, spawning two smaller holes."
                },
                {
                  id: "m2",
                  triggerLabel: "exact hp; hq",
                  contextItems: [
                    { name: "?l", value: ":= hp", visible: true, highlight: true },
                    { name: "?r", value: ":= hq", visible: true, highlight: true }
                  ],
                  goalOrResult: "Closed term: And.intro hp hq ✓",
                  note: "All metavariables assigned — closed kernel term ready!"
                }
              ],
              initialScene: 0,
              hint: "Click each tactic to watch ?m refine into a closed term"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Hole Tree",
            caption:
              "Inspect the clickable hole tree: constructor decomposes ?m into two independent leaf metavariables ?left and ?right.",
            durationMs: 2700,
            highlightCode: "example (p q : Prop) (hp : p) (hq : q) : p ∧ q :=\n  ⟨hp, hq⟩",
            leanCheck: "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := ⟨hp, hq⟩",
            visual: {
              template: "inductive-tree",
              rootLabel: "?m : p ∧ q",
              rootType: "And.intro ?left ?right",
              branches: [
                { ctor: "?left : p", payload: "assigned := hp", result: "closed!", active: true, role: "proof" },
                { ctor: "?right : q", payload: "assigned := hq", result: "closed!", role: "proof" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Backward Apply",
            caption:
              "Step through apply f vs exact hp: apply unifies the codomain of f : p → q with the goal ?m : q, leaving a new sub-hole ?sub : p!",
            durationMs: 2800,
            highlightCode: "example (p q : Prop) (f : p → q) (hp : p) : q :=\n  by apply f; exact hp",
            leanCheck: "example (p q : Prop) (f : p → q) (hp : p) : q := by apply f; exact hp",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "Backward Refinement with apply",
              scenes: [
                {
                  id: "a0",
                  triggerLabel: "Start (?m : q)",
                  contextItems: [
                    { name: "f", value: "p → q", visible: true },
                    { name: "hp", value: "p", visible: true }
                  ],
                  goalOrResult: "?m : q",
                  note: "Goal requires a term of type q."
                },
                {
                  id: "a1",
                  triggerLabel: "apply f",
                  contextItems: [
                    { name: "?m", value: ":= f ?sub", visible: true, highlight: true },
                    { name: "hp", value: "p", visible: true }
                  ],
                  goalOrResult: "?sub : p",
                  note: "apply f assigns ?m := f ?sub, working backwards from q to p!"
                },
                {
                  id: "a2",
                  triggerLabel: "exact hp",
                  contextItems: [
                    { name: "?sub", value: ":= hp", visible: true, highlight: true }
                  ],
                  goalOrResult: "Closed term: f hp ✓",
                  note: "exact hp fills the final hole, producing kernel term f hp."
                }
              ],
              initialScene: 0,
              hint: "Click through apply f followed by exact hp"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Backward Chaining With · Bullets & <;> Combinators",
        takeaway:
          "Lean 4 tactics structure subgoals with indentation-sensitive · bullets, broadcast solvers across every branch via <;>, and expose kernel terms with show_term.",
        analogy: {
          world: "Backward Chaining With · Bullets & <;> Combinators",
          setting:
            "Focus individual subgoals with clean · bullets or fire one tactic across every spawned subgoal simultaneously with <;>.",
          icon: "quest",
          bridge: [
            { realLife: "Goal focus", inLean: "· bullet", familiar: "Coq - / + bullet" },
            { realLife: "Broadcast run", inLean: "t1 <;> t2", familiar: "Coq Ltac t1; t2" },
            { realLife: "Inspect term", inLean: "show_term", familiar: "Coq Show Proof" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Interactive Quest",
            caption:
              "Step through intro ⟨hp, hq⟩, constructor, and <;> assumption — one broadcast combinator closes BOTH subgoals in a single shot!",
            durationMs: 2900,
            highlightCode: "example (p q : Prop) : p ∧ q → q ∧ p :=\n  by intro ⟨hp, hq⟩; constructor <;> assumption",
            leanCheck: "example (p q : Prop) : p ∧ q → q ∧ p := by intro ⟨hp, hq⟩; constructor <;> assumption",
            funTip: "Lean separates sequential ';' from broadcast '<;>' so you never trigger accidental exponential Ltac blowups!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "Combinator <;> Subgoal Broadcast",
              scenes: [
                {
                  id: "c0",
                  triggerLabel: "Start",
                  contextItems: [],
                  goalOrResult: "⊢ p ∧ q → q ∧ p",
                  note: "Initial backward-chaining goal."
                },
                {
                  id: "c1",
                  triggerLabel: "intro ⟨hp, hq⟩",
                  contextItems: [
                    { name: "hp", value: "p", visible: true, highlight: true },
                    { name: "hq", value: "q", visible: true, highlight: true }
                  ],
                  goalOrResult: "⊢ q ∧ p",
                  note: "Pattern intro destructures p ∧ q into hp and hq immediately."
                },
                {
                  id: "c2",
                  triggerLabel: "ctor <;> assum",
                  contextItems: [
                    { name: "hp", value: "closes ⊢ p", visible: true, highlight: true },
                    { name: "hq", value: "closes ⊢ q", visible: true, highlight: true }
                  ],
                  goalOrResult: "No goals! Both solved ✓",
                  note: "constructor spawns ⊢ q and ⊢ p; <;> assumption discharges both at once!"
                }
              ],
              initialScene: 0,
              hint: "Click each tactic combinator to trace goal dispatch"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Prover Bridge",
            caption:
              "Compare Coq Ltac's implicit broadcast semicolon against Lean 4's explicit ';' vs '<;>' and bullet structuring.",
            durationMs: 2700,
            highlightCode: "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := by\n  constructor\n  · exact hq\n  · exact hp",
            leanCheck: "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := by\n  constructor\n  · exact hq\n  · exact hp",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq Ltac",
              toLang: "Lean 4 Tactics",
              fromCode: "intros [Hp Hq]; split; assumption.",
              toCode: "intro ⟨hp, hq⟩; constructor <;> assumption",
              mappings: [
                { fromTerm: "t1; t2 (all goals)", toTerm: "t1 <;> t2", note: "Explicit broadcast vs sequential ';'", active: true },
                { fromTerm: "- / + bullets", toTerm: "· bullet", note: "Indentation-checked subgoal focus", active: true }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Parallel Subgoals",
            caption:
              "Watch <;> dispatch a tactic across parallel subgoal belts (case left, case right.left, case right.right) simultaneously!",
            durationMs: 2800,
            highlightCode: "example (p q r : Prop) (hp : p) (hq : q) (hr : r) :\n  p ∧ q ∧ r := by\n  constructor <;> first | exact hp | (constructor <;> assumption)",
            leanCheck: "example (p q r : Prop) (hp : p) (hq : q) (hr : r) : p ∧ q ∧ r := by constructor <;> first | exact hp | (constructor <;> assumption)",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "Broadcast <;> Across Parallel Goals",
              stations: [
                {
                  id: "pb1",
                  label: "Goal 1",
                  item: "⊢ p (exact hp)",
                  status: "ok",
                  note: "First branch matched immediately by exact hp."
                },
                {
                  id: "pb2",
                  label: "Goal 2",
                  item: "⊢ q (assum)",
                  status: "ok",
                  note: "Inner constructor <;> assumption discharges ⊢ q with hq."
                },
                {
                  id: "pb3",
                  label: "Goal 3",
                  item: "⊢ r (assum)",
                  status: "ok",
                  note: "Inner constructor <;> assumption discharges ⊢ r with hr."
                }
              ],
              interactiveStep: 0,
              hint: "Click any parallel subgoal belt to inspect its solver"
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 6: Interacting with Lean — Messages (Errors, Warnings, Info)       */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-interacting-messages",
    conceptTag: "Errors, Warnings & sorry",
    summary:
      "Errors halt invalid code, warnings (like sorry) flag incomplete spots while letting you continue, and info commands (#check, #eval, #print) report answers.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Interacting-with-Lean/",
      sectionId: "messages",
      quoteExact:
        "Warnings describe potential problems with the code, such as the presence of sorry.",
      fallbackIndex: 2
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Lean's Traffic-Light Feedback Board",
        takeaway:
          "Lean talks back with three message colors: Red Errors stop real mistakes, Yellow Warnings (like sorry) act as temporary sticky notes, and Blue Info (#check, #eval) answers questions!",
        analogy: {
          world: "Lean's Traffic-Light Feedback Board",
          setting:
            "Every line you type lights up as green clean, red stop-and-fix, yellow sticky-note warning, or blue info answer.",
          icon: "scanner",
          bridge: [
            { realLife: "Red light (Error)", inLean: "Stops bad code" },
            { realLife: "Yellow note", inLean: "sorry warning" },
            { realLife: "Blue answer", inLean: "#check / #eval" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Click each code card below to see what Lean accepts cleanly vs what triggers a Red Error!",
            durationMs: 2900,
            highlightCode: "def okMsgB : Nat := 2 + 2\n#check okMsgB",
            leanCheck: "def okMsgB : Nat := 2 + 2\n#check okMsgB",
            funTip: "Use sorry as a temporary bookmark while planning — just replace every sorry before finishing!",
            visual: {
              template: "shape-sorter",
              slotTitle: "Lean Checker",
              slotShape: "pill",
              slotType: "Error-Free Code",
              slotHint: "Click each card to see Lean's feedback",
              role: "proof",
              pegs: [
                {
                  id: "ok",
                  label: "2 + 2 = 4",
                  typeName: "Clean ✓",
                  fits: true,
                  reaction: "Green light! Lean verified this with zero errors and zero warnings!",
                  selected: true
                },
                {
                  id: "err",
                  label: "Nat := \"oops\"",
                  typeName: "Red Error",
                  fits: false,
                  reaction: "Red Error! Type mismatch: expected a Nat number, got a String word!"
                },
                {
                  id: "syn",
                  label: "def x := (1+2",
                  typeName: "Syntax Error",
                  fits: false,
                  reaction: "Red Error! Missing closing ) — Lean cannot finish reading this line!"
                }
              ],
              promptHint: "Test which cards pass Lean's checker without a Red Error:"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Three Message Types",
            caption:
              "Scan all four messages at Lean's Feedback Gate: clean proofs pass silently, #eval prints Blue Info, sorry raises a Yellow Warning bookmark, and type errors hit Red Stop!",
            durationMs: 2900,
            highlightCode: "/-- warning: declaration uses `sorry` -/\n#guard_msgs in\ntheorem bookmark_b : 2 + 2 = 4 := sorry",
            leanCheck: "/-- warning: declaration uses `sorry` -/\n#guard_msgs in\ntheorem bookmark_b : 2 + 2 = 4 := sorry",
            visual: {
              template: "bouncer-gate",
              title: "Traffic-Light Message Scanner",
              gateRule: "Errors halt a command; Warnings flag sorry without halting; Info prints answers",
              scannerLabel: "Message Router",
              visitors: [
                {
                  id: "m1",
                  name: "rfl : 2+2=4",
                  badge: "Clean ✓",
                  pass: true,
                  verdict: "Green Pass",
                  reason: "Zero errors and zero warnings — completely verified!"
                },
                {
                  id: "m2",
                  name: "#eval 6 * 7",
                  badge: "Blue Info",
                  pass: true,
                  verdict: "Info: 42",
                  reason: "Information message reporting 42 — no problem with the code at all!"
                },
                {
                  id: "m3",
                  name: ":= sorry",
                  badge: "Yellow Warn",
                  pass: true,
                  verdict: "Warning Note",
                  reason: "Lets you keep checking the rest of the file, but warns that a step is unfinished!"
                },
                {
                  id: "m4",
                  name: "Nat := \"oops\"",
                  badge: "Red Error",
                  pass: false,
                  verdict: "Halted!",
                  reason: "Real mistake — Lean refuses to accept this command until you fix it."
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Use #check, #eval, and #print for instant Blue Info answers — and #guard_msgs in to check that a command prints the exact message you expected!",
            durationMs: 2800,
            highlightCode: "/-- info: 42 -/\n#guard_msgs in\n#eval 6 * 7",
            leanCheck: "/-- info: 42 -/\n#guard_msgs in\n#eval 6 * 7",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Blue Info Commands & #guard_msgs",
              subtitle: "Ask Lean questions and verify its exact reply",
              toggleA: "#guard_msgs Check",
              toggleB: "Live Info Board",
              items: [
                {
                  id: "i1",
                  label: "#check Nat.add",
                  detail: "Blue Info prints the type of any expression without changing your file.",
                  badge: "Type Info",
                  active: true
                },
                {
                  id: "i2",
                  label: "#eval 6 * 7",
                  detail: "Blue Info computes the expression and prints 42 right in the editor!",
                  badge: "Runs Code"
                },
                {
                  id: "i3",
                  label: "#guard_msgs in",
                  detail: "Checks that the very next line emits the exact info, warning, or error shown above it!",
                  badge: "Self-Test"
                }
              ],
              hint: "Toggle views or click any command to see how Lean responds"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compiler Diagnostics, Typed TODO() Stubs & Golden Tests",
        takeaway:
          "Lean's three message channels match compiler errors, yellow TODO() warnings (sorry), and info queries — and #guard_msgs works like a built-in golden diagnostic test!",
        analogy: {
          world: "Compiler Diagnostics, TODO() Stubs & Golden Tests",
          setting:
            "Errors fail builds, sorry acts like a typed todo!() with a loud compiler warning, and #guard_msgs asserts exact compiler output.",
          icon: "scanner",
          bridge: [
            { realLife: "Hard error", inLean: "Red diagnostic", familiar: "Compiler error" },
            { realLife: "Typed stub", inLean: "sorry warning", familiar: "Rust todo!()" },
            { realLife: "Golden test", inLean: "#guard_msgs in", familiar: "UI expect-test" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Diagnostic Gate",
            caption:
              "Scan three diagnostics: red type errors reject compilation, yellow sorry lets top-down scaffolding proceed with a warning, and blue #eval emits info!",
            durationMs: 2900,
            highlightCode: "/-- warning: declaration uses `sorry` -/\n#guard_msgs in\ntheorem stub_oop : 1 + 1 = 2 := sorry",
            leanCheck: "/-- warning: declaration uses `sorry` -/\n#guard_msgs in\ntheorem stub_oop : 1 + 1 = 2 := sorry",
            funTip: "With #guard_msgs in, you can even write automated CI tests asserting that bad code produces the exact expected error!",
            visual: {
              template: "bouncer-gate",
              title: "Compiler Diagnostic Gate",
              gateRule: "Classify every command into Error (fail), Warning (stub), or Info (query)",
              scannerLabel: "Diag Engine",
              visitors: [
                {
                  id: "e1",
                  name: "Nat := \"oops\"",
                  badge: "Type Error",
                  pass: false,
                  verdict: "Build Failed",
                  reason: "Fatal type mismatch blocks elaboration of this declaration."
                },
                {
                  id: "e2",
                  name: ":= sorry",
                  badge: "Warning",
                  pass: true,
                  verdict: "Stub Allowed",
                  reason: "Compiles top-down scaffolding like todo!() while emitting a yellow warning."
                },
                {
                  id: "e3",
                  name: "#check 42",
                  badge: "Info",
                  pass: true,
                  verdict: "Info Emitted",
                  reason: "Non-diagnostic output reporting 42 : Nat cleanly."
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "o2",
            stepBadge: "2. Golden Tests",
            caption:
              "Use #guard_msgs in as a built-in golden diagnostic test! If the command produces the exact expected error or warning, Lean marks the test green!",
            durationMs: 2900,
            highlightCode: "/-- error: Type mismatch ... -/\n#guard_msgs in\nexample : Nat := \"oops\"",
            leanCheck: "/--\nerror: Type mismatch\n  \"oops\"\nhas type\n  String\nbut is expected to have type\n  Nat\n-/\n#guard_msgs in\nexample : Nat := \"oops\"",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "CI Golden Diagnostic Checks (#guard_msgs)",
              subtitle: "Verify exact compiler output right inside your source file",
              toggleA: "Expected Receipt",
              toggleB: "Live Compiler Log",
              items: [
                {
                  id: "g1",
                  label: "Guard Info",
                  detail: "/-- info: 42 : Nat -/ #guard_msgs in #check (42 : Nat) asserts exact type output.",
                  badge: "Info Test",
                  active: true
                },
                {
                  id: "g2",
                  label: "Guard Warning",
                  detail: "Captures the yellow sorry warning cleanly so intentional stub demos stay green.",
                  badge: "Warn Test"
                },
                {
                  id: "g3",
                  label: "Guard Error",
                  detail: "Asserts that ill-typed code like example : Nat := \"oops\" fails with the exact expected error!",
                  badge: "Negative Test"
                }
              ],
              hint: "Switch tabs or click rows to inspect #guard_msgs assertions"
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Map Rust's todo!() and compiler UI tests directly onto Lean's sorry warning and #guard_msgs command.",
            durationMs: 2700,
            highlightCode: "/-- info: 42 : Nat -/\n#guard_msgs in\n#check (42 : Nat)",
            leanCheck: "/-- info: 42 : Nat -/\n#guard_msgs in\n#check (42 : Nat)",
            visual: {
              template: "mental-bridge",
              fromLang: "Rust / Kotlin",
              toLang: "Lean 4 Messages",
              fromCode: "fn helper() -> Proof { todo!() } // panics at runtime\n// separate ui-test harness for expected errors",
              toCode: "theorem helper : P := sorry -- yellow warning!\n/-- info: 42 : Nat -/ #guard_msgs in #check (42 : Nat)",
              mappings: [
                { fromTerm: "todo!() / TODO()", toTerm: "sorry", note: "Typechecks any goal with loud warning", active: true },
                { fromTerm: "Compiler UI test", toTerm: "#guard_msgs in", note: "Inline golden test for info/warn/error!", active: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Severity Channels & Reproducible #guard_msgs Assertions",
        takeaway:
          "Lean routes diagnostics into three explicit channels (Error, Warning, Info), and #guard_msgs turns any expected message — even an error or sorry warning — into a verifiable inline expect-test!",
        analogy: {
          world: "Severity Channels & Reproducible #guard_msgs Tests",
          setting:
            "Inspect Error, Warning, and Info channels cleanly and pin expected outputs inline just like doctests.",
          icon: "notebook",
          bridge: [
            { realLife: "Error channel", inLean: "Type mismatch", familiar: "GHC type error" },
            { realLife: "Warning channel", inLean: "sorry / unused", familiar: "-Wall warning" },
            { realLife: "Expect-test", inLean: "#guard_msgs in", familiar: "Doctest check" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Severity Router",
            caption:
              "Click each command below to inspect how Lean routes output across Error, Warning, and Info channels.",
            durationMs: 2800,
            highlightCode: "/-- info: Nat.add : Nat → Nat → Nat -/\n#guard_msgs in\n#check Nat.add",
            leanCheck: "/-- info: Nat.add : Nat → Nat → Nat -/\n#guard_msgs in\n#check Nat.add",
            funTip: "Unlike GHC doctests needing external tools, #guard_msgs is built straight into Lean's core!",
            visual: {
              template: "bouncer-gate",
              title: "Message Severity Router",
              gateRule: "Route diagnostics cleanly to Error (halt), Warning (continue), or Info (report)",
              scannerLabel: "Channel Router",
              visitors: [
                {
                  id: "fc1",
                  name: "#check Nat.add",
                  badge: "Info Channel",
                  pass: true,
                  verdict: "Info Logged",
                  reason: "Prints Nat.add : Nat → Nat → Nat with zero diagnostic severity."
                },
                {
                  id: "fc2",
                  name: "draft := sorry",
                  badge: "Warn Channel",
                  pass: true,
                  verdict: "Warning Fired",
                  reason: "Elaborates remaining definitions while flagging declaration uses sorry."
                },
                {
                  id: "fc3",
                  name: "Nat := \"oops\"",
                  badge: "Error Channel",
                  pass: false,
                  verdict: "Error Halted",
                  reason: "Type mismatch aborts elaboration of the malformed declaration."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Guarded Output",
            caption:
              "Compare running a command directly vs wrapping it in #guard_msgs in: matching messages are absorbed and verified, while any drift turns into an immediate error!",
            durationMs: 2800,
            highlightCode: "/-- warning: declaration uses `sorry` -/\n#guard_msgs in\ntheorem draft_fp (p : Prop) : p → p := sorry",
            leanCheck: "/-- warning: declaration uses `sorry` -/\n#guard_msgs in\ntheorem draft_fp (p : Prop) : p → p := sorry",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Direct Command vs #guard_msgs Expect-Test",
              subtitle: "Capture and assert exact Info, Warning, or Error text",
              toggleA: "#guard_msgs Mode",
              toggleB: "Normal Command",
              items: [
                {
                  id: "fg1",
                  label: "Exact Match",
                  detail: "When emitted messages match the docstring, errors and warnings are disregarded cleanly!",
                  badge: "Green Pass",
                  active: true
                },
                {
                  id: "fg2",
                  label: "Message Drift",
                  detail: "If the output changes by even one line, #guard_msgs raises an error immediately.",
                  badge: "Drift Caught"
                },
                {
                  id: "fg3",
                  label: "Negative Tests",
                  detail: "Ideal for libraries checking that malformed terms trigger helpful error messages.",
                  badge: "Self-Checking"
                }
              ],
              hint: "Toggle modes or click rows to see how #guard_msgs behaves"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Message Slot",
            caption:
              "Test candidate docstrings against #guard_msgs in #eval (fun x => x + 5) 7 — only an exact match passes!",
            durationMs: 2700,
            highlightCode: "/-- info: 12 -/\n#guard_msgs in\n#eval (fun x => x + 5) 7",
            leanCheck: "/-- info: 12 -/\n#guard_msgs in\n#eval (fun x => x + 5) 7",
            visual: {
              template: "shape-sorter",
              slotTitle: "#guard_msgs",
              slotShape: "pill",
              slotType: "Expected: info 12",
              slotHint: "Must match actual command output",
              role: "proof",
              pegs: [
                {
                  id: "ok12",
                  label: "info: 12",
                  typeName: "Exact Match",
                  fits: true,
                  reaction: "Passes silently — output matches 'info: 12' verbatim!",
                  selected: true
                },
                {
                  id: "bad13",
                  label: "info: 13",
                  typeName: "Mismatch",
                  fits: false,
                  reaction: "Error! #guard_msgs reports diff: expected 13, got 12."
                },
                {
                  id: "empty",
                  label: "no docstring",
                  typeName: "Unexpected Msg",
                  fits: false,
                  reaction: "Error! #guard_msgs expected zero messages but received 'info: 12'."
                }
              ],
              promptHint: "Test which docstrings satisfy #guard_msgs for #eval (fun x => x + 5) 7:"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Message Log Inspection, sorryAx Audit & #guard_msgs",
        takeaway:
          "Errors reject invalid commands, warnings flag sorry (which injects sorryAx into the kernel dependency graph), Info reports #check/#print axioms, and #guard_msgs regression-tests all three!",
        analogy: {
          world: "Message Log Inspection, sorryAx Audit & #guard_msgs",
          setting:
            "Audit every theorem's diagnostic log and axiom footprint cleanly using sorry warnings, #print axioms, and #guard_msgs.",
          icon: "curtain",
          bridge: [
            { realLife: "Warning stub", inLean: "sorry (sorryAx)", familiar: "Coq Admitted" },
            { realLife: "Axiom info", inLean: "#print axioms", familiar: "Print Assump." },
            { realLife: "Msg regression", inLean: "#guard_msgs in", familiar: "Coq Fail test" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Diagnostic & Axiom Gate",
            caption:
              "Inspect how Lean classifies invalid commands (Error), unfinished sorry proofs (Warning + sorryAx taint), and complete proofs (0 axioms)!",
            durationMs: 2800,
            highlightCode: "/-- warning: declaration uses `sorry` -/\n#guard_msgs in\ntheorem wip_prover : True := sorry",
            leanCheck: "/-- warning: declaration uses `sorry` -/\n#guard_msgs in\ntheorem wip_prover : True := sorry",
            funTip: "Every sorry injects the synthetic axiom sorryAx, making incomplete proofs 100% auditable!",
            visual: {
              template: "bouncer-gate",
              title: "Message & Axiom Audit Gate",
              gateRule: "Distinguish fatal errors, sorryAx warning stubs, and axiom-clean theorems",
              scannerLabel: "Axiom Auditor",
              visitors: [
                {
                  id: "pa1",
                  name: "clean : True",
                  badge: "0 Axioms",
                  pass: true,
                  verdict: "Axiom-Free",
                  reason: "Zero warnings, zero errors, and #print axioms confirms zero dependencies."
                },
                {
                  id: "pa2",
                  name: "wip := sorry",
                  badge: "Warn: sorryAx",
                  pass: false,
                  verdict: "Tainted Stub",
                  reason: "Emits yellow warning and taints the theorem's axiom footprint with sorryAx!"
                },
                {
                  id: "pa3",
                  name: "Nat := \"oops\"",
                  badge: "Hard Error",
                  pass: false,
                  verdict: "Rejected",
                  reason: "Malformed term produces an Error and is never added to the environment."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Expose sorryAx",
            caption:
              "Pull the curtain on #print axioms: compare an unfinished theorem (tainted by sorryAx) against a finished proof (zero axioms)!",
            durationMs: 2800,
            highlightCode: "theorem clean_prover : True := trivial\n/-- info: 'clean_prover' does not depend on any axioms -/\n#guard_msgs in\n#print axioms clean_prover",
            leanCheck: "theorem clean_prover : True := trivial\n/-- info: 'clean_prover' does not depend on any axioms -/\n#guard_msgs in\n#print axioms clean_prover",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "Axiom Footprint Curtain (#print axioms)",
              scenes: [
                {
                  id: "sc1",
                  triggerLabel: "wip (sorry)",
                  contextItems: [
                    { name: "Severity", value: "Warning", visible: true, highlight: true },
                    { name: "Axioms", value: "[sorryAx]", visible: true, highlight: true }
                  ],
                  goalOrResult: "Info: depends on [sorryAx]",
                  note: "Any theorem (or lemma it calls!) using sorry shows sorryAx under #print axioms."
                },
                {
                  id: "sc2",
                  triggerLabel: "clean_prover",
                  contextItems: [
                    { name: "Severity", value: "Clean ✓", visible: true, highlight: true },
                    { name: "Axioms", value: "None (0)", visible: true, highlight: true }
                  ],
                  goalOrResult: "Info: does not depend on any axioms",
                  note: "Replacing sorry with trivial wipes sorryAx completely from the dependency graph!"
                }
              ],
              initialScene: 0,
              hint: "Toggle between wip and clean_prover to inspect #print axioms output"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Guard Both Messages",
            caption:
              "Combine #guard_msgs with sorry and #print axioms to lock down both expected warning text and exact axiom diagnostics in library CI!",
            durationMs: 2800,
            highlightCode: "/-- warning: declaration uses `sorry` -/\n#guard_msgs in\ntheorem audit_prover : 2 + 2 = 4 := sorry\n#print axioms audit_prover",
            leanCheck: "/-- warning: declaration uses `sorry` -/\n#guard_msgs in\ntheorem audit_prover : 2 + 2 = 4 := sorry\n/-- info: 'audit_prover' depends on axioms: [sorryAx] -/\n#guard_msgs in\n#print axioms audit_prover",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Auditing Diagnostics With #guard_msgs",
              subtitle: "Verify Info, Warning, and Error transcripts automatically",
              toggleA: "Guarded Transcript",
              toggleB: "Raw Message Log",
              items: [
                {
                  id: "pl1",
                  label: "Warning Guard",
                  detail: "Confirms audit_prover emits 'warning: declaration uses sorry' without failing CI.",
                  badge: "Warning",
                  active: true
                },
                {
                  id: "pl2",
                  label: "Axiom Guard",
                  detail: "Confirms #print axioms audit_prover prints '[sorryAx]' in Info channel.",
                  badge: "Info"
                },
                {
                  id: "pl3",
                  label: "Error Guard",
                  detail: "Like Coq Fail, #guard_msgs asserts exact failure diagnostics on invalid proof scripts.",
                  badge: "Error"
                }
              ],
              hint: "Toggle views or click rows to inspect guarded message auditing"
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
      "An inductive type defines a closed universe of values built strictly from its declared constructors — nothing else can sneak in.",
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
        title: "Custom LEGO Mold Kit (Only Listed Pieces Exist!)",
        takeaway:
          "An inductive declaration lists the ONLY molds that can build values of your new type — so Lean knows every possible shape a value could ever have!",
        analogy: {
          world: "Custom LEGO Mold Kit (Only Listed Pieces Exist!)",
          setting:
            "Every value must come out of one of your listed factory molds — no surprise piece can ever sneak into the box!",
          icon: "toybox",
          bridge: [
            { realLife: "Closed mold kit", inLean: "inductive Light" },
            { realLife: "One stamped piece", inLean: "Light.green" },
            { realLife: "Stacking mold", inLean: "Nat.succ n" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click each branch of Light below! A Light inductive type has ONLY three molds: red, yellow, and green — no surprise purple light can ever exist!",
            durationMs: 2800,
            highlightCode: "inductive LightB where | red | yellow | green\n#check LightB.green",
            leanCheck: "inductive LightB where | red | yellow | green\n#check LightB.green",
            funTip: "Click any constructor branch below to inspect its mold — Lean guarantees no other shapes exist!",
            visual: {
              template: "inductive-tree",
              rootLabel: "Light",
              rootType: "inductive",
              branches: [
                { ctor: "Light.red", payload: "stop!", result: "base piece", role: "effect" },
                { ctor: "Light.yellow", payload: "slow!", result: "base piece", role: "type" },
                { ctor: "Light.green", payload: "go!", result: "base piece", active: true, role: "value" }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Even Nat (ALL whole numbers!) is built from just TWO LEGO molds: Nat.zero (start at 0) and Nat.succ n (snap one block on top)! Click both branches or the probe button!",
            durationMs: 2900,
            highlightCode: "example : Nat.succ (Nat.succ (Nat.succ Nat.zero)) = 3 := rfl",
            leanCheck: "example : Nat.succ (Nat.succ (Nat.succ Nat.zero)) = 3 := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "Nat (Every Whole Number!)",
              rootType: "Recursive Inductive",
              probe: { label: "3 = succ (succ (succ zero))", targetBranchIndex: 1 },
              branches: [
                { ctor: "Nat.zero", payload: "0", result: "starting block", role: "type" },
                { ctor: "Nat.succ n", payload: "n + 1", result: "stacks on any smaller Nat!", active: true, role: "value" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Test pieces at the Mold Gate: listed constructors pass cleanly, while an unlisted color like purple is blocked before your code ever runs!",
            durationMs: 2800,
            highlightCode: "inductive ColorB where | red | blue\ndef isRedB : ColorB → Bool | .red => true | .blue => false",
            leanCheck: "inductive ColorB where | red | blue\ndef isRedB : ColorB → Bool | .red => true | .blue => false\nexample : isRedB .red = true := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Closed Mold Kit Gate",
              gateRule: "Only constructors declared inside inductive Light are allowed",
              scannerLabel: "Mold Scanner",
              visitors: [
                {
                  id: "l1",
                  name: "Light.red",
                  badge: "Listed Mold",
                  pass: true,
                  verdict: "Valid Mold",
                  reason: "Light.red is an official constructor of Light!"
                },
                {
                  id: "l2",
                  name: "Light.green",
                  badge: "Listed Mold",
                  pass: true,
                  verdict: "Verified",
                  reason: "Light.green matches the closed constructor list cleanly!"
                },
                {
                  id: "l3",
                  name: "Light.purple",
                  badge: "Unknown!",
                  pass: false,
                  verdict: "Blocked",
                  reason: "purple is not in Light's mold list — impossible to construct!"
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Sealed Enums / Tagged Unions With Exhaustive Match",
        takeaway:
          "Think of inductive as a Rust enum or Java sealed interface: exhaustive compiler-checked variants with typed payloads, direct recursion (no Box!), and automatic .rec eliminators.",
        analogy: {
          world: "Sealed Enums / Tagged Unions With Exhaustive Match",
          setting:
            "Declare a closed set of tagged data variants once and let Lean enforce exhaustive matching everywhere.",
          icon: "toybox",
          bridge: [
            { realLife: "Closed variants", inLean: "inductive Shape", familiar: "Rust enum" },
            { realLife: "Variant fields", inLean: "| circle (r:Nat)", familiar: "Tagged payload" },
            { realLife: "Auto visitor", inLean: "Shape.rec", familiar: "Exhaustive match" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Tree",
            caption:
              "Click each variant of ShapeOop below: forget class hierarchies and instanceof checks — inductive declares closed constructors checked exhaustively!",
            durationMs: 2800,
            highlightCode: "inductive ShapeOop where\n  | circle (r : Nat)\n  | rect (w h : Nat)",
            leanCheck: "inductive ShapeOop where | circle (r : Nat) | rect (w h : Nat)\n#check ShapeOop.circle 5",
            funTip: "Unlike Rust enums that require Box<T> for recursion, Lean inductive types recurse directly!",
            visual: {
              template: "inductive-tree",
              rootLabel: "ShapeOop",
              rootType: "Sealed Tagged Union",
              probe: { label: "ShapeOop.circle 5", targetBranchIndex: 0 },
              branches: [
                { ctor: ".circle r", payload: "r : Nat", result: "radius payload", active: true, role: "type" },
                { ctor: ".rect w h", payload: "w h : Nat", result: "width & height", role: "value" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Exhaustive Dispatch",
            caption:
              "Click branches of isCircleOop to see how dot-syntax pattern matching routes .circle 3 to true and .rect w h to false with zero missing cases!",
            durationMs: 2800,
            highlightCode: "def isCircleOop : Shape2Oop → Bool\n  | .circle _ => true\n  | .rect _ _ => false",
            leanCheck: "inductive Shape2Oop where | circle (r : Nat) | rect (w h : Nat)\ndef isCircleOop : Shape2Oop → Bool | .circle _ => true | .rect _ _ => false\nexample : isCircleOop (.circle 3) = true := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "isCircleOop",
              rootType: "Exhaustive Match",
              probe: { label: "isCircleOop (.circle 3)", targetBranchIndex: 0 },
              branches: [
                { ctor: ".circle r", payload: "r = 3", result: "returns true", active: true, role: "value" },
                { ctor: ".rect w h", payload: "w, h", result: "returns false", role: "neutral" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare Rust enums with Lean inductive types: Lean supports direct recursive trees like BinTreeOop and automatically generates BinTreeOop.rec!",
            durationMs: 2700,
            highlightCode: "inductive BinTreeOop where\n  | leaf\n  | node (l r : BinTreeOop)\n#check BinTreeOop.rec",
            leanCheck: "inductive BinTreeOop where | leaf | node (l r : BinTreeOop)\n#check BinTreeOop.rec",
            visual: {
              template: "mental-bridge",
              fromLang: "Rust Enum / Java Sealed",
              toLang: "Lean 4 inductive",
              fromCode: "enum Shape { Circle(u64), Rect(u64, u64) }\nenum Tree { Leaf, Node(Box<Tree>, Box<Tree>) }",
              toCode: "inductive BinTree where\n  | leaf\n  | node (l r : BinTree)",
              mappings: [
                { fromTerm: "Enum variant", toTerm: "Constructor | node", note: "Closed exhaustive variants", active: true },
                { fromTerm: "Manual Box<T>", toTerm: "Direct recursion", note: "Auto-generates .rec eliminator", active: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Strictly Positive ADTs + Kernel Eliminators",
        takeaway:
          "Like Haskell data, Lean's inductive builds ADTs — AND enforces strict positivity while generating dependent .rec eliminators unified across both Type and Prop!",
        analogy: {
          world: "Strictly Positive ADTs + Kernel Eliminators",
          setting:
            "Every algebraic data type obeys strict positivity for soundness and automatically ships with its dependent catamorphism (.rec).",
          icon: "toybox",
          bridge: [
            { realLife: "ADT decl", inLean: "inductive MyList", familiar: "Haskell data" },
            { realLife: "Positivity", inLean: "No Foo → Foo", familiar: "Guarantees total" },
            { realLife: "Eliminator", inLean: "MyList.rec", familiar: "Dependent fold" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Interactive ADT",
            caption:
              "Click the nil and cons branches of MyListFp α below — Lean automatically synthesizes MyListFp.rec (a dependent fold) from these two constructors!",
            durationMs: 2800,
            highlightCode: "inductive MyListFp (α : Type) where\n  | nil\n  | cons (hd : α) (tl : MyListFp α)\n#check MyListFp.rec",
            leanCheck: "inductive MyListFp (α : Type) where | nil | cons (hd : α) (tl : MyListFp α)\n#check MyListFp.rec",
            funTip: "Every constructor in Lean's core — Bool, Nat, List, And, Or, Eq — is built with inductive!",
            visual: {
              template: "inductive-tree",
              rootLabel: "MyListFp α",
              rootType: "Strictly Positive ADT",
              probe: { label: "cons 1 nil", targetBranchIndex: 1 },
              branches: [
                { ctor: "nil", payload: "empty list", result: "base case", role: "type" },
                { ctor: "cons hd tl", payload: "hd : α, tl : MyListFp α", result: "recursive step", active: true, role: "value" }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Positivity Gate",
            caption:
              "Scan candidate recursive constructors: positive occurrences like tl : MyList α pass cleanly, while negative self-reference (Foo → Foo) is blocked to prevent paradoxes!",
            durationMs: 2800,
            highlightCode: "#check @Nat.rec",
            leanCheck: "#check @Nat.rec",
            visual: {
              template: "bouncer-gate",
              title: "Strict Positivity Gate",
              gateRule: "Inductive type T may never appear to the left of an arrow inside its own constructor",
              scannerLabel: "Positivity Check",
              visitors: [
                {
                  id: "pos1",
                  name: "cons (tl:List)",
                  badge: "Positive",
                  pass: true,
                  verdict: "Admitted",
                  reason: "Self-reference appears strictly positively — guarantees total recursion!"
                },
                {
                  id: "pos2",
                  name: "succ (n : Nat)",
                  badge: "Positive",
                  pass: true,
                  verdict: "Accepted",
                  reason: "Classic strictly positive constructor yielding Peano Nat.rec."
                },
                {
                  id: "neg1",
                  name: "(Foo→Foo)→Foo",
                  badge: "Negative!",
                  pass: false,
                  verdict: "Forbidden",
                  reason: "Negative self-reference encodes untyped λ-calculus and proves False!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. Data & Logic Unified",
            caption:
              "Click both branches below: data ADTs (Bool, Nat, List) and logical connectives (And, Or, Eq, False) share the exact same inductive mechanism!",
            durationMs: 2700,
            highlightCode: "example : Or.inl (rfl : 1 = 1) = (Or.inl rfl : 1 = 1 ∨ False) := rfl",
            leanCheck: "example : Or.inl (rfl : 1 = 1) = (Or.inl rfl : 1 = 1 ∨ False) := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "Unified Inductives",
              rootType: "Type & Prop Core",
              branches: [
                { ctor: "Type ADTs", payload: "Bool, Nat, List, Sum", result: "computational data", role: "type" },
                { ctor: "Prop Connectives", payload: "And, Or, Eq, False", result: "logical proofs", active: true, role: "proof" }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Inductive Families, Strict Positivity & Dependent Recursors",
        takeaway:
          "Lean extends CIC with strictly positive inductive families whose kernel-generated .rec rules simultaneously provide primitive recursion (Type) and induction (Prop), plus automatic injectivity and disjointness!",
        analogy: {
          world: "Inductive Families & Dependent Recursors",
          setting:
            "One single kernel eliminator (.rec) parameterized by a motive drives recursion, induction, noConfusion, and constructor injectivity.",
          icon: "toybox",
          bridge: [
            { realLife: "Dep eliminator", inLean: "Nat.rec motive", familiar: "Coq nat_rect" },
            { realLife: "No-confusion", inLean: "Nat.succ.inj", familiar: "Disjoint ctors" },
            { realLife: "Indexed family", inLean: "Eq / Vect", familiar: "CIC inductive" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Interactive Recursor",
            caption:
              "Click the zero and succ branches of Nat.rec below: supplying a base term (motive 0) and step term ((n : Nat) → motive n → motive (n + 1)) eliminates any Nat!",
            durationMs: 2900,
            highlightCode: "#check @Nat.rec",
            leanCheck: "#check @Nat.rec",
            funTip: "Nat.rec's motive targets Sort u — covering BOTH Type (recursion) and Prop (induction) in one rule!",
            visual: {
              template: "inductive-tree",
              rootLabel: "Nat.rec {motive : Nat → Sort u}",
              rootType: "Dependent Recursor",
              probe: { label: "Nat.rec motive", targetBranchIndex: 1 },
              branches: [
                { ctor: "zero case", payload: "motive 0", result: "base obligation", role: "type" },
                { ctor: "succ n ih", payload: "motive n → motive (n+1)", result: "recursive step", active: true, role: "proof" }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. One Recursor, Two Worlds",
            caption:
              "Set motive : Nat → Type for primitive recursion, or motive : Nat → Prop for Peano induction — plus constructor injectivity via Nat.succ.inj!",
            durationMs: 2800,
            highlightCode: "example (n m : Nat) (h : n + 1 = m + 1) : n = m :=\n  Nat.succ.inj h",
            leanCheck: "example (n m : Nat) (h : n + 1 = m + 1) : n = m := Nat.succ.inj h",
            visual: {
              template: "curry-howard",
              leftTitle: "motive : Nat → Type",
              rightTitle: "motive : Nat → Prop",
              rows: [
                { leftCode: "Nat.rec base step", leftLabel: "Primitive rec", rightCode: "Nat.rec base step", rightLabel: "Peano induction", active: true },
                { leftCode: "Sort 1 target", leftLabel: "Computes data", rightCode: "Sort 0 target", rightLabel: "Builds proof", active: true }
              ],
              bridgeLabel: "One single kernel recursor serves both Sort 1 and Sort 0!",
              unified: true
            }
          },
          {
            id: "p3",
            stepBadge: "3. Disjointness Gate",
            caption:
              "Inspect how kernel-derived noConfusion separates distinct constructors (0 = n + 1 yields False) while succ.inj peels matching constructors!",
            durationMs: 2700,
            highlightCode: "example (n : Nat) (h : 0 = n + 1) : False :=\n  Nat.noConfusion h",
            leanCheck: "example (n : Nat) (h : 0 = n + 1) : False := Nat.noConfusion h",
            visual: {
              template: "bouncer-gate",
              title: "Constructor Injectivity & Disjointness",
              gateRule: "Distinct constructors are disjoint (noConfusion); matching constructors are injective",
              scannerLabel: "noConfusion",
              visitors: [
                {
                  id: "ci1",
                  name: "n+1 = m+1",
                  badge: "Same Ctor",
                  pass: true,
                  verdict: "Peels to n=m",
                  reason: "Nat.succ.inj extracts n = m cleanly from matching succ constructors."
                },
                {
                  id: "ci2",
                  name: "0 = n + 1",
                  badge: "Disjoint!",
                  pass: false,
                  verdict: "Contradiction",
                  reason: "Nat.noConfusion derives False immediately because zero ≠ succ n."
                }
              ],
              activeVisitor: 0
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
      "Every Nat is 0 or n + 1; proving the base case (0) and the domino rule (P n → P (n+1)) knocks down every number to infinity.",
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
          "Induction needs ONLY TWO things: knock over Domino 0 (the start), and prove every domino knocks over the next one (n → n + 1). Try pushing or breaking the chain below!",
        analogy: {
          world: "The Infinite Domino Chain",
          setting:
            "Line up one domino for every whole number 0, 1, 2, ... — push #0 and make sure each domino hits the next, and ALL of them tumble forever!",
          icon: "domino",
          bridge: [
            { realLife: "First domino", inLean: "Base case (0)" },
            { realLife: "Domino spacing", inLean: "Step n → n+1" },
            { realLife: "Endless fall", inLean: "Proved ∀ n" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Try clicking Push Base, Break Base, or Break Step below! Watch the entire line tumble when both pieces hold vs stop dead when either one breaks!",
            durationMs: 3200,
            highlightCode: "theorem zero_add_demo_b : ∀ n : Nat, 0 + n = n\n  | 0 => rfl\n  | n + 1 => congrArg Nat.succ (zero_add_demo_b n)",
            leanCheck: "theorem zero_add_demo_b : ∀ n : Nat, 0 + n = n\n  | 0 => rfl\n  | n + 1 => congrArg Nat.succ (zero_add_demo_b n)",
            funTip: "Hit Push Base to watch the infinite line tumble, then try Break Base or Break Step!",
            visual: {
              template: "domino-chain",
              title: "Proving 0 + n = n for ALL n",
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
            stepBadge: "2. Full Cascade",
            caption:
              "When Base (0) is pushed AND the Step rule connects every n to n + 1, the entire infinite line falls — proved forever in just 2 lines of Lean!",
            durationMs: 2800,
            highlightCode: "theorem add_zero_ind_b (n : Nat) : n + 0 = n := by\n  induction n with | zero => rfl | succ k _ => rfl",
            leanCheck: "theorem add_zero_ind_b (n : Nat) : n + 0 = n := by induction n with | zero => rfl | succ k _ => rfl",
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
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "The exact same 2-case pattern (0 vs n + 1) builds everyday functions too! Click both branches of doubleRecB below.",
            durationMs: 2800,
            highlightCode: "def doubleRecB : Nat → Nat\n  | 0 => 0\n  | n + 1 => doubleRecB n + 2",
            leanCheck: "def doubleRecB : Nat → Nat | 0 => 0 | n + 1 => doubleRecB n + 2\nexample : doubleRecB 4 = 8 := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "doubleRecB (n : Nat)",
              rootType: "2-Case Pattern Match",
              branches: [
                { ctor: "| 0 => 0", payload: "base number", result: "stops right away", role: "type" },
                { ctor: "| n + 1 => ...", payload: "peels 1 off", result: "doubleRecB n + 2", active: true, role: "value" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Structural Recursion = Guaranteed-Terminating Loop",
        takeaway:
          "Unlike while loops that can hang forever, Lean checks that every recursive call shrinks a constructor (n + 1 → n), proving termination at compile time!",
        analogy: {
          world: "Structural Recursion = Guaranteed-Terminating Loop",
          setting:
            "Every recursive branch peels one layer off n + 1 down to base 0 — like a loop whose counter is mathematically guaranteed to reach zero.",
          icon: "domino",
          bridge: [
            { realLife: "Loop exit", inLean: "| 0 => 1", familiar: "Base exit check" },
            { realLife: "Shrinking step", inLean: "fact (n+1) → n", familiar: "Decreasing i--" },
            { realLife: "Proof twin", inLean: "Inductive hyp", familiar: "Loop invariant" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Chain",
            caption:
              "Play with the fact 0..4 domino chain: each call peels n + 1 down to strictly smaller n until it hits base 0, guaranteeing termination!",
            durationMs: 2800,
            highlightCode: "def factOop : Nat → Nat\n  | 0 => 1\n  | n + 1 => (n + 1) * factOop n",
            leanCheck: "def factOop : Nat → Nat | 0 => 1 | n + 1 => (n + 1) * factOop n\nexample : factOop 4 = 24 := rfl",
            funTip: "Every inductive hypothesis in a proof plays the exact role of a loop invariant in OOP!",
            visual: {
              template: "domino-chain",
              title: "Guaranteed Termination (n+1 → n → 0)",
              baseLabel: "fact 0 = 1",
              stepRule: "fact (n+1) calls smaller fact n",
              dominoes: [
                { label: "f 0", note: "= 1", fallen: true },
                { label: "f 1", note: "= 1", fallen: true },
                { label: "f 2", note: "= 2", fallen: true },
                { label: "f 3", note: "= 6", fallen: true },
                { label: "f 4", note: "= 24", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          },
          {
            id: "o2",
            stepBadge: "2. OOP Bridge",
            caption:
              "Compare an imperative for-loop with Lean's pattern-matching sumToOop — the same syntax writes both recursive code and inductive proofs!",
            durationMs: 2700,
            highlightCode: "def sumToOop : Nat → Nat\n  | 0 => 0\n  | n + 1 => (n + 1) + sumToOop n",
            leanCheck: "def sumToOop : Nat → Nat | 0 => 0 | n + 1 => (n + 1) + sumToOop n\nexample : sumToOop 4 = 10 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Imperative Loop",
              toLang: "Lean Pattern Recursion",
              fromCode: "int s = 0;\nfor (int i = 1; i <= n; i++) s += i;",
              toCode: "def sumTo : Nat → Nat\n  | 0 => 0\n  | n + 1 => (n + 1) + sumTo n",
              mappings: [
                { fromTerm: "Loop invariant", toTerm: "Inductive hypothesis", note: "Proven on n, extended to n + 1!", active: true },
                { fromTerm: "for (i = n; i > 0; i--)", toTerm: "| n + 1 => ... f n", note: "Compile-time halting proof", active: true }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Termination Gate",
            caption:
              "Test candidate recursive functions at Lean's termination gate: shrinking n + 1 → n passes, while infinite loop n := loop n is rejected at compile time!",
            durationMs: 2700,
            highlightCode: "def countDownOop : Nat → Nat | 0 => 0 | n + 1 => countDownOop n\nexample : countDownOop 5 = 0 := rfl",
            leanCheck: "def countDownOop : Nat → Nat | 0 => 0 | n + 1 => countDownOop n\nexample : countDownOop 5 = 0 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Compile-Time Termination Gate",
              gateRule: "Every recursive call must strictly decrease an argument toward base 0",
              scannerLabel: "Halting Check",
              visitors: [
                {
                  id: "t1",
                  name: "n+1 calls n",
                  badge: "Shrinking",
                  pass: true,
                  verdict: "Terminates",
                  reason: "Strictly decreases Nat by 1 on every step — guaranteed to hit 0."
                },
                {
                  id: "t2",
                  name: "loop n:=loop n",
                  badge: "Infinite!",
                  pass: false,
                  verdict: "Rejected",
                  reason: "Argument never shrinks — Lean blocks potential infinite loops at compile time."
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Equation Compiler to brecOn & Well-Founded Fixpoints",
        takeaway:
          "Lean's equation compiler lowers ergonomic multi-clause pattern matches into total kernel recursors (casesOn / brecOn) or well-founded recursion — with zero partiality!",
        analogy: {
          world: "Equation Compiler to brecOn & Well-Founded Fixpoints",
          setting:
            "Write natural Haskell-style multi-clause equations; Lean compiles them into total course-of-values recursors automatically.",
          icon: "domino",
          bridge: [
            { realLife: "Course-of-val", inLean: "fib (n+2)", familiar: "Histomorphism" },
            { realLife: "Multi-clause", inLean: "| 0 | 1 | n+2", familiar: "Haskell clauses" },
            { realLife: "Total target", inLean: "Nat.brecOn", familiar: "Zero bottom ⊥" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Interactive Dominoes",
            caption:
              "Explore fibFp's course-of-values dominoes: even though fib (n + 2) calls BOTH n + 1 and n, Lean compiles it cleanly into Nat.brecOn!",
            durationMs: 2800,
            highlightCode: "def fibFp : Nat → Nat\n  | 0 => 0\n  | 1 => 1\n  | n + 2 => fibFp (n + 1) + fibFp n",
            leanCheck: "def fibFp : Nat → Nat | 0 => 0 | 1 => 1 | n + 2 => fibFp (n + 1) + fibFp n\nexample : fibFp 6 = 8 := rfl",
            funTip: "Course-of-values recursion (brecOn) hands you results for ALL smaller inputs automatically!",
            visual: {
              template: "domino-chain",
              title: "Course-of-Values (brecOn) Dominoes",
              baseLabel: "fib 0 = 0, fib 1 = 1",
              stepRule: "fib (n+2) uses both n+1 and n!",
              dominoes: [
                { label: "fib 0", note: "= 0", fallen: true },
                { label: "fib 1", note: "= 1", fallen: true },
                { label: "fib 2", note: "= 1", fallen: true },
                { label: "fib 3", note: "= 2", fallen: true },
                { label: "fib 4", note: "= 3", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          },
          {
            id: "f2",
            stepBadge: "2. Equation Clauses",
            caption:
              "Click each branch of the 3-clause fib2Fp tree to inspect how both recursive calls strictly decrease the pattern depth.",
            durationMs: 2700,
            highlightCode: "def fib2Fp : Nat → Nat | 0 => 0 | 1 => 1 | n + 2 => fib2Fp (n + 1) + fib2Fp n\nexample : fib2Fp 5 = 5 := rfl",
            leanCheck: "def fib2Fp : Nat → Nat | 0 => 0 | 1 => 1 | n + 2 => fib2Fp (n + 1) + fib2Fp n\nexample : fib2Fp 5 = 5 := rfl",
            visual: {
              template: "inductive-tree",
              rootLabel: "fib2Fp : Nat → Nat",
              rootType: "3-Clause Equation Tree",
              branches: [
                { ctor: "| 0 => 0", payload: "base 0", result: "0", role: "type" },
                { ctor: "| 1 => 1", payload: "base 1", result: "1", role: "type" },
                { ctor: "| n + 2 => ...", payload: "n+1 & n < n+2", result: "brecOn lookup", active: true, role: "value" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Compiler Lowering",
            caption:
              "Surface pattern equations compile cleanly down to total kernel terms (Nat.brecOn or WellFounded.fix) with zero bottom inhabitants.",
            durationMs: 2600,
            highlightCode: "#check @Nat.brecOn",
            leanCheck: "#check @Nat.brecOn",
            visual: {
              template: "typed-boxes",
              boxes: [
                { id: "eq", label: "Pattern Equations", typeBadge: "Surface Syntax", role: "type" },
                { id: "br", label: "brecOn / WellFounded.fix", typeBadge: "Kernel Total Term", role: "proof", highlight: true }
              ],
              arrows: [{ from: "eq", to: "br", label: "equation compiler" }],
              callout: "Ergonomic Haskell-style equations with 100% total kernel compilation!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Structural & Accessibility-Based (Acc.rec) Induction",
        takeaway:
          "Lean's equation compiler discharges structural and well-founded recursion via Acc.rec (keeping the kernel fixpoint-free!) and generates equational lemmas for rw and simp.",
        analogy: {
          world: "Structural & Accessibility-Based (Acc.rec) Induction",
          setting:
            "Every recursive definition or proof grounds out in accessibility (Acc) chains so circular reasoning is impossible.",
          icon: "domino",
          bridge: [
            { realLife: "Struct decrease", inLean: "zero_add_eq_p n", familiar: "Guarded fix" },
            { realLife: "WF foundation", inLean: "Acc.rec / WF.fix", familiar: "Coq Program Fix" },
            { realLife: "Eq lemmas", inLean: "Auto for rw/simp", familiar: "Unfolding eqs" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Accessibility Chain",
            caption:
              "Interact with the Acc accessibility domino chain: minimal elements are accessible directly, and accessibility propagates upward without any general fixpoint axiom!",
            durationMs: 2900,
            highlightCode: "theorem zero_add_eq_p : ∀ n : Nat, 0 + n = n\n  | 0 => rfl\n  | n + 1 => congrArg (· + 1) (zero_add_eq_p n)",
            leanCheck: "theorem zero_add_eq_p : ∀ n : Nat, 0 + n = n | 0 => rfl | n + 1 => congrArg (· + 1) (zero_add_eq_p n)",
            funTip: "WellFounded.fix compiles entirely to Acc.rec — zero primitive fixpoints in Lean's trusted kernel!",
            visual: {
              template: "domino-chain",
              title: "Well-Founded Accessibility (Acc)",
              baseLabel: "Minimal elements accessible",
              stepRule: "All smaller y accessible ⇒ x accessible",
              dominoes: [
                { label: "0", note: "Acc 0", fallen: true },
                { label: "1", note: "Acc 1", fallen: true },
                { label: "2", note: "Acc 2", fallen: true },
                { label: "k", note: "Acc k", fallen: true, highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          },
          {
            id: "p2",
            stepBadge: "2. Guarded Step",
            caption:
              "In recursive theorem proofs, calling the theorem on strictly smaller n provides the induction hypothesis ih without risk of circularity.",
            durationMs: 2700,
            highlightCode: "#check @WellFounded.fix",
            leanCheck: "#check @WellFounded.fix",
            visual: {
              template: "proof-board",
              scopeLabel: "Circularity prevented by structural decrease",
              hypotheses: [{ name: "ih", type: "0 + n = n (smaller n!)", used: true }],
              tactic: { name: "congrArg (· + 1) ih", note: "Guarded recursive call", active: true },
              goals: [{ expr: "0 + (n + 1) = n + 1 ✓", status: "solved" }]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Equational Lemmas",
            caption:
              "Weigh m + (n + 1) against (m + n) + 1 on the balance scale: Nat.add's defining recursion on the second argument makes this balance definitionally by rfl!",
            durationMs: 2700,
            highlightCode: "theorem add_succ_p (m n : Nat) :\n  m + (n + 1) = (m + n) + 1 := rfl",
            leanCheck: "theorem add_succ_p (m n : Nat) : m + (n + 1) = (m + n) + 1 := rfl",
            visual: {
              template: "balance-scale",
              title: "Definitional Recursion Equation",
              leftPan: { label: "LHS", expr: "m + (n + 1)", badge: "Nat.add" },
              rightPan: { label: "RHS", expr: "(m + n) + 1", badge: "Unfolded" },
              initialTilt: "balanced",
              steps: [
                {
                  id: "as1",
                  buttonLabel: "Unfold Nat.add",
                  leftExpr: "succ (m + n)",
                  rightExpr: "(m + n) + 1",
                  tilt: "balanced",
                  rule: "Recursion on 2nd arg",
                  note: "Nat.add recurses on its second argument, reducing m + succ n directly."
                },
                {
                  id: "as2",
                  buttonLabel: "Close by rfl",
                  leftExpr: "(m + n) + 1",
                  rightExpr: "(m + n) + 1",
                  tilt: "balanced",
                  rule: "Definitional rfl",
                  note: "Both sides match definitionally — no induction needed on this side!"
                }
              ],
              stamp: "≡ rfl ✓"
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
      "A structure is a one-constructor inductive type with named fields, automatic dot-projections (p.x), update syntax ({ p with x := ... }), and inheritance (extends).",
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
        title: "Named Compartment Box & Safe Clone Tool",
        takeaway:
          "A structure packs labeled pockets into one tidy box: read any pocket by name (p.x), or clone the box with one pocket changed ({ p with x := 10 }) while leaving the original untouched!",
        analogy: {
          world: "Named Compartment Box & Safe Clone Tool",
          setting:
            "Every field sits in its own labeled pocket so you never forget which slot is which, and updating makes a fresh copy safely.",
          icon: "parcel",
          bridge: [
            { realLife: "Labeled box", inLean: "structure Point" },
            { realLife: "Read a pocket", inLean: "p.x / p.y" },
            { realLife: "Safe clone edit", inLean: "{ p with x:=10 }" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Turn the dial on PointB Nat below! Read p.x or p.y directly, or build a fresh updated copy with { p with x := 10 }!",
            durationMs: 2900,
            highlightCode: "structure PointB (α : Type) where\n  x : α\n  y : α\ndef ptB : PointB Nat := { x := 3, y := 4 }",
            leanCheck: "structure PointB (α : Type) where\n  x : α\n  y : α\ndef ptB : PointB Nat := { x := 3, y := 4 }\nexample : ptB.x = 3 := rfl",
            funTip: "Use { p with x := 10 } to copy every other field automatically without retyping them!",
            visual: {
              template: "dependent-dial",
              title: "PointB Nat Pocket Inspector",
              signature: "p := { x := 3, y := 4 }",
              inputParam: "action",
              promptHint: "Dial an action to read or safely clone PointB:",
              cases: [
                {
                  id: "px",
                  inputValue: "p.x",
                  inputBadge: "Read",
                  resultingType: "Nat",
                  sampleOutput: "3",
                  note: "Dot-notation reads the x pocket straight out of p!",
                  role: "value",
                  selected: true
                },
                {
                  id: "py",
                  inputValue: "p.y",
                  inputBadge: "Read",
                  resultingType: "Nat",
                  sampleOutput: "4",
                  note: "Dot-notation reads the y pocket straight out of p!",
                  role: "value"
                },
                {
                  id: "ux",
                  inputValue: "x := 10",
                  inputBadge: "Clone",
                  resultingType: "PointB Nat",
                  sampleOutput: "{x:=10, y:=4}",
                  note: "Clones p with x changed to 10 while copying y = 4 automatically!",
                  role: "type"
                },
                {
                  id: "uy",
                  inputValue: "y := 99",
                  inputBadge: "Clone",
                  resultingType: "PointB Nat",
                  sampleOutput: "{x:=3, y:=99}",
                  note: "Clones p with y changed to 99 — the original p stays { 3, 4 }!",
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Original Stays Safe",
            caption:
              "Switch the curtain between original p2B and updated q2B := { p2B with x := 10 } — updating NEVER overwrites the original box!",
            durationMs: 2800,
            highlightCode: "def q2B := { p2B with x := 10 }\nexample : q2B.x = 10 ∧ q2B.y = 4 := ⟨rfl, rfl⟩",
            leanCheck: "structure Point2B (α : Type) where\n  x : α\n  y : α\ndef p2B : Point2B Nat := ⟨3, 4⟩\ndef q2B := { p2B with x := 10 }\nexample : q2B.x = 10 ∧ q2B.y = 4 := ⟨rfl, rfl⟩",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "Safe Copy-On-Update Curtain",
              scenes: [
                {
                  id: "orig",
                  triggerLabel: "Original p2B",
                  contextItems: [
                    { name: "p2B.x", value: "3", visible: true, highlight: true },
                    { name: "p2B.y", value: "4", visible: true }
                  ],
                  goalOrResult: "p2B = { x := 3, y := 4 }",
                  note: "Original p2B stays safely intact no matter how many copies you make!"
                },
                {
                  id: "clone",
                  triggerLabel: "Cloned q2B",
                  contextItems: [
                    { name: "q2B.x", value: "10 (new!)", visible: true, highlight: true },
                    { name: "q2B.y", value: "4 (kept)", visible: true }
                  ],
                  goalOrResult: "q2B = { x := 10, y := 4 }",
                  note: "Only x changed — y was copied automatically from p2B!"
                }
              ],
              initialScene: 0,
              hint: "Switch scenes to compare original p2B vs cloned q2B"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Under the hood, a structure is simply a tidy one-mold box where every slot gets a readable name instead of just .1 and .2!",
            durationMs: 2600,
            highlightCode: "example : (Prod.mk 3 4).1 = 3 := rfl",
            leanCheck: "example : (Prod.mk 3 4).1 = 3 := rfl",
            visual: {
              template: "typed-boxes",
              boxes: [
                {
                  id: "pt",
                  label: "p : PointB Nat",
                  typeBadge: "structure",
                  role: "type",
                  highlight: true,
                  nested: [
                    { label: "p.x = 3", typeBadge: "Nat", role: "value" },
                    { label: "p.y = 4", typeBadge: "Nat", role: "value" }
                  ]
                }
              ],
              callout: "Named pockets p.x and p.y beat mysterious numbered slots every time!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Immutable Records + Spread Clone + Proof Invariants",
        takeaway:
          "Lean's structure behaves like a readonly TypeScript interface or Java record with { p with x := 10 } spread updates, extends mixins, AND proof-invariant fields!",
        analogy: {
          world: "Immutable Records + Spread Clone + Proof Invariants",
          setting:
            "Zero getter/builder boilerplate, diamond-safe extends inheritance, and proof fields that make illegal states unrepresentable.",
          icon: "parcel",
          bridge: [
            { realLife: "Spread clone", inLean: "{ p with x:=10 }", familiar: "{ ...p, x: 10 }" },
            { realLife: "Mixin inherit", inLean: "extends Pt", familiar: "interface ext." },
            { realLife: "Invariant field", inLean: "pos : val > 0", familiar: "No bad states!" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Record Inspector",
            caption:
              "Turn the dial across PtOop, ColorPtOop extends PtOop, spread update, and PosBoxOop (a record carrying a proof field)!",
            durationMs: 2900,
            highlightCode: "structure PtOop where x : Nat; y : Nat\nstructure ColorPtOop extends PtOop where color : String",
            leanCheck: "structure PtOop where\n  x : Nat\n  y : Nat\nstructure ColorPtOop extends PtOop where\n  color : String\ndef cpOop : ColorPtOop := { x := 1, y := 2, color := \"teal\" }\nexample : cpOop.x = 1 := rfl",
            funTip: "A structure field can hold a Prop proof like val > 0, preventing invalid objects at compile time!",
            visual: {
              template: "dependent-dial",
              title: "OOP Structure Feature Dial",
              signature: "structure ... extends ...",
              inputParam: "pattern",
              promptHint: "Dial a structure pattern to inspect its fields:",
              cases: [
                {
                  id: "d1",
                  inputValue: "PtOop",
                  inputBadge: "Record",
                  resultingType: "{ x, y : Nat }",
                  sampleOutput: "cp.x = 1",
                  note: "Auto-generates constructor, dot getters, and immutable update.",
                  role: "type",
                  selected: true
                },
                {
                  id: "d2",
                  inputValue: "extends",
                  inputBadge: "Mixin",
                  resultingType: "ColorPtOop",
                  sampleOutput: "x, y, color",
                  note: "extends inherits parent fields x and y cleanly alongside color.",
                  role: "value"
                },
                {
                  id: "d3",
                  inputValue: "PosBox",
                  inputBadge: "Invariant",
                  resultingType: "val + (val > 0)",
                  sampleOutput: "⟨5, by decide⟩",
                  note: "Impossible to instantiate PosBox with val = 0 — compiler rejects it!",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Invariant Curtain",
            caption:
              "Compare a plain data record against PosBoxOop, which bundles a compile-time proof field pos : val > 0 right inside the struct!",
            durationMs: 2800,
            highlightCode: "structure PosBoxOop where\n  val : Nat\n  pos : val > 0\ndef fiveOop : PosBoxOop := ⟨5, by decide⟩",
            leanCheck: "structure PosBoxOop where\n  val : Nat\n  pos : val > 0\ndef fiveOop : PosBoxOop := ⟨5, by decide⟩",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "Inherited & Proof-Guarded Fields",
              scenes: [
                {
                  id: "inh",
                  triggerLabel: "ColorPt extends",
                  contextItems: [
                    { name: "x, y", value: "from Pt", visible: true },
                    { name: "color", value: "\"teal\"", visible: true, highlight: true }
                  ],
                  goalOrResult: "Flat access: cp.x, cp.y, cp.color",
                  note: "Inherited parent fields are directly accessible via dot-notation."
                },
                {
                  id: "inv",
                  triggerLabel: "PosBox invariant",
                  contextItems: [
                    { name: "val", value: "5 : Nat", visible: true },
                    { name: "pos", value: "val > 0 ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "Illegal val = 0 rejected at compile!",
                  note: "Proof field pos erases at runtime — zero memory overhead for a permanent invariant!"
                }
              ],
              initialScene: 0,
              hint: "Switch between extends inheritance and proof-guarded records"
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Map TypeScript readonly interfaces and object spread syntax directly onto Lean structures.",
            durationMs: 2700,
            highlightCode: "structure PtBridgeOop where x : Nat; y : Nat\nexample : ({ x := 1, y := 2 } : PtBridgeOop).y = 2 := rfl",
            leanCheck: "structure PtBridgeOop where\n  x : Nat\n  y : Nat\nexample : ({ x := 1, y := 2 } : PtBridgeOop).y = 2 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java",
              toLang: "Lean 4 structure",
              fromCode: "interface ColorPt extends Pt { readonly color: string; }\nconst q = { ...p, x: 10 };",
              toCode: "structure ColorPt extends Pt where color : String\ndef q := { p with x := 10 }",
              mappings: [
                { fromTerm: "{ ...p, x: 10 }", toTerm: "{ p with x := 10 }", note: "Immutable structural update", active: true },
                { fromTerm: "extends Interface", toTerm: "extends Pt", note: "Embeds parent fields cleanly", active: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Single-Constructor Product + Definitional η & Dot-Methods",
        takeaway:
          "Structures enjoy kernel η-equality (PFp.mk p.x p.y = p by rfl!), automatic namespace dot-methods (p.sum), default field values, and anonymous ⟨...⟩ syntax!",
        analogy: {
          world: "Single-Constructor Product + Definitional η",
          setting:
            "Every structure satisfies surjective pairing by rfl and opens a namespace for clean FP dot-method dispatch.",
          icon: "scale",
          bridge: [
            { realLife: "Structure η", inLean: "⟨p.x,p.y⟩ = p", familiar: "Surjective pair" },
            { realLife: "Dot-method", inLean: "p.sum", familiar: "NS dispatch" },
            { realLife: "Update sugar", inLean: "{ p with x:=10 }", familiar: "Record update" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Structure η Scale",
            caption:
              "Weigh PFp.mk p.x p.y against p on the balance scale: Lean's kernel builds structure η right in, balancing both pans by rfl!",
            durationMs: 2800,
            highlightCode: "structure PFp (α : Type) where x : α; y : α\nexample (p : PFp Nat) : PFp.mk p.x p.y = p := rfl",
            leanCheck: "structure PFp (α : Type) where\n  x : α\n  y : α\nexample (p : PFp Nat) : PFp.mk p.x p.y = p := rfl",
            funTip: "Structure η means you never need manual cases p just to prove ⟨p.x, p.y⟩ = p!",
            visual: {
              template: "balance-scale",
              title: "Definitional Structure η-Equality",
              leftPan: { label: "Reconstructed", expr: "⟨p.x, p.y⟩", badge: "PFp Nat" },
              rightPan: { label: "Original", expr: "p", badge: "PFp Nat" },
              initialTilt: "balanced",
              steps: [
                {
                  id: "fe1",
                  buttonLabel: "Project & rebuild",
                  leftExpr: "PFp.mk p.x p.y",
                  rightExpr: "p",
                  tilt: "balanced",
                  rule: "Surjective pairing",
                  note: "Single-constructor structures satisfy η-equivalence directly in the kernel."
                },
                {
                  id: "fe2",
                  buttonLabel: "Prove by rfl",
                  leftExpr: "⟨p.x, p.y⟩",
                  rightExpr: "p",
                  tilt: "balanced",
                  rule: "Definitional rfl",
                  note: "Balances immediately via rfl without destructuring p!"
                }
              ],
              stamp: "≡ Structure η"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Dot-Method Pipe",
            caption:
              "Defining PtSFp.sum inside the structure's namespace enables p.sum dot-notation — test different points below!",
            durationMs: 2800,
            highlightCode: "def PtSFp.sum (p : PtSFp) : Nat := p.x + p.y\nexample : (PtSFp.mk 2 3).sum = 5 := rfl",
            leanCheck: "structure PtSFp where\n  x : Nat\n  y : Nat\ndef PtSFp.sum (p : PtSFp) : Nat := p.x + p.y\nexample : (PtSFp.mk 2 3).sum = 5 := rfl",
            visual: {
              template: "function-pipe",
              machineName: "p.sum",
              machineSignature: "PtSFp → Nat",
              input: { label: "⟨2, 3⟩", type: "PtSFp", stage: "consumed" },
              stages: [{ label: "p.x + p.y", sublabel: "dot dispatch", active: true, role: "value" }],
              output: { label: "5", type: "Nat", visible: true, role: "value" },
              interactiveInputs: [
                { label: "⟨2, 3⟩", result: "5", note: "(PtSFp.mk 2 3).sum = 5" },
                { label: "⟨10, 5⟩", result: "15", note: "Dispatches cleanly to PtSFp.sum!" },
                { label: "⟨0, 7⟩", result: "7", note: "OO ergonomics on pure immutable data!" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Default Fields Dial",
            caption:
              "Structures also support default field values — dial empty {} vs overridden fields on ConfigFp!",
            durationMs: 2700,
            highlightCode: "structure ConfigFp where retries : Nat := 3\nexample : ({} : ConfigFp).retries = 3 := rfl",
            leanCheck: "structure ConfigFp where\n  retries : Nat := 3\nexample : ({} : ConfigFp).retries = 3 := rfl",
            visual: {
              template: "dependent-dial",
              title: "Default Fields & Anonymous ⟨...⟩",
              signature: "structure ConfigFp where retries := 3",
              inputParam: "syntax",
              promptHint: "Dial a construction form for ConfigFp:",
              cases: [
                {
                  id: "cf1",
                  inputValue: "{}",
                  inputBadge: "Default",
                  resultingType: "ConfigFp",
                  sampleOutput: "retries = 3",
                  note: "Omitted fields with defaults fill in automatically!",
                  role: "type",
                  selected: true
                },
                {
                  id: "cf2",
                  inputValue: "⟨7⟩",
                  inputBadge: "Override",
                  resultingType: "ConfigFp",
                  sampleOutput: "retries = 7",
                  note: "Anonymous angle-bracket syntax overrides defaults concisely.",
                  role: "value"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Bundled Algebraic Hierarchies With Primitive Projections",
        takeaway:
          "Mathematical algebras (Semigroup → Monoid → Group) bundle carrier, operations, and Prop laws inside structures with diamond-safe extends and kernel primitive projections.",
        analogy: {
          world: "Bundled Algebraic Hierarchies & Primitive Projections",
          setting:
            "Pack operations and equational axioms into one structure, share diamond ancestors cleanly via extends, and avoid term blow-up.",
          icon: "curtain",
          bridge: [
            { realLife: "Bundled alg", inLean: "MyMonoid α", familiar: "Ops + Prop laws" },
            { realLife: "Diamond safe", inLean: "extends", familiar: "Shared parents" },
            { realLife: "Prim. proj.", inLean: "(p.1, p.2) = p", familiar: "Coq Prim. Proj." }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Bundled Algebra",
            caption:
              "Inspect the bundled fields of MyMonoidP Nat: computational operations (op, e) live cleanly alongside equational Prop laws (left_id)!",
            durationMs: 2800,
            highlightCode: "structure MyMonoidP (α : Type) where\n  op : α → α → α\n  e : α\n  left_id : ∀ x, op e x = x",
            leanCheck: "structure MyMonoidP (α : Type) where\n  op : α → α → α\n  e : α\n  left_id : ∀ x, op e x = x\ndef natAddMonoidP : MyMonoidP Nat := ⟨Nat.add, 0, Nat.zero_add⟩",
            funTip: "Lean's diamond-safe extends merges shared ancestor structures automatically in algebraic hierarchies!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "Bundled MyMonoidP Nat Fields",
              scenes: [
                {
                  id: "alg1",
                  triggerLabel: "Data Ops",
                  contextItems: [
                    { name: "op", value: "Nat.add", visible: true, highlight: true },
                    { name: "e", value: "0", visible: true, highlight: true },
                    { name: "left_id", value: "Prop law", visible: false }
                  ],
                  goalOrResult: "Computational fields of MyMonoidP Nat",
                  note: "op and e define the computational monoid operations on Nat."
                },
                {
                  id: "alg2",
                  triggerLabel: "Ops + Laws",
                  contextItems: [
                    { name: "op", value: "Nat.add", visible: true },
                    { name: "e", value: "0", visible: true },
                    { name: "left_id", value: "zero_add", visible: true, highlight: true }
                  ],
                  goalOrResult: "Complete bundled algebra ⟨Nat.add, 0, Nat.zero_add⟩",
                  note: "Equational law left_id is bundled right inside the structure and checked once!"
                }
              ],
              initialScene: 0,
              hint: "Toggle curtain to inspect operations and bundled Prop axioms"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Primitive Projections",
            caption:
              "Weigh (p.1, p.2) against p: kernel primitive projections prevent exponential parameter duplication in deep algebraic towers and preserve definitional η!",
            durationMs: 2700,
            highlightCode: "example (p : Prod Nat Nat) : (p.1, p.2) = p := rfl",
            leanCheck: "example (p : Prod Nat Nat) : (p.1, p.2) = p := rfl",
            visual: {
              template: "balance-scale",
              title: "Primitive Projections + η",
              leftPan: { label: "Projected", expr: "(p.1, p.2)", badge: "Prim Proj" },
              rightPan: { label: "Original", expr: "p", badge: "Nat × Nat" },
              initialTilt: "balanced",
              steps: [
                {
                  id: "pp1",
                  buttonLabel: "No param blowup",
                  leftExpr: "p.1, p.2",
                  rightExpr: "p",
                  tilt: "balanced",
                  rule: "Kernel projection node",
                  note: "Primitive projections avoid repeating type parameters on every projection."
                },
                {
                  id: "pp2",
                  buttonLabel: "Confirm η by rfl",
                  leftExpr: "(p.1, p.2)",
                  rightExpr: "p",
                  tilt: "balanced",
                  rule: "Definitional rfl",
                  note: "Equates (p.1, p.2) = p definitionally in O(1) without unfolding!"
                }
              ],
              stamp: "≡ Prim Proj η"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Hierarchy Dial",
            caption:
              "Dial through an algebraic tower (Semigroup → Monoid → CommMonoid) to see how extends layers fields without diamond duplication.",
            durationMs: 2700,
            highlightCode: "structure MagmaP (α : Type) where op : α → α → α\nstructure UnitalP (α : Type) extends MagmaP α where\n  e : α\n  left_id : ∀ x, op e x = x",
            leanCheck: "structure MagmaP (α : Type) where\n  op : α → α → α\nstructure UnitalP (α : Type) extends MagmaP α where\n  e : α\n  left_id : ∀ x, op e x = x\ndef natUnitalP : UnitalP Nat := ⟨⟨Nat.add⟩, 0, Nat.zero_add⟩\nexample : natUnitalP.op natUnitalP.e 7 = 7 := natUnitalP.left_id 7",
            visual: {
              template: "dependent-dial",
              title: "Algebraic Hierarchy via extends",
              signature: "extends deduplicates shared parents",
              inputParam: "layer",
              promptHint: "Dial a layer of the algebraic hierarchy:",
              cases: [
                {
                  id: "al1",
                  inputValue: "Magma",
                  inputBadge: "Base",
                  resultingType: "op : α → α → α",
                  sampleOutput: "Nat.add",
                  note: "Carries the binary operation alone.",
                  role: "type",
                  selected: true
                },
                {
                  id: "al2",
                  inputValue: "Unital",
                  inputBadge: "extends",
                  resultingType: "op, e, left_id",
                  sampleOutput: "0 + x = x",
                  note: "Inherits Magma.op and adds identity element + proof law.",
                  role: "proof"
                },
                {
                  id: "al3",
                  inputValue: "Diamond",
                  inputBadge: "Multi-ext",
                  resultingType: "1 shared Magma",
                  sampleOutput: "Zero clash!",
                  note: "Multiple inheritance via extends shares one single copy of Magma!",
                  role: "value"
                }
              ]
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
    conceptTag: "Type Classes (class / instance)",
    summary:
      "A class defines a universal socket ([Add α]), and Lean automatically grabs the matching instance adapter off the shelf whenever you call + or double.",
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
        title: "Universal Wall Socket & Auto-Snapped Adapters!",
        takeaway:
          "Write ONE function def doubleB [Add α] (x : α) := x + x with an [Add α] socket — click any type below and watch Lean snap in the right adapter plug automatically!",
        analogy: {
          world: "Universal Wall Socket & Auto-Snapped Adapters",
          setting:
            "Build one gadget with a standard [Add α] wall socket; Lean pulls the matching adapter off the shelf for every type that supports +!",
          icon: "socket",
          bridge: [
            { realLife: "Wall socket", inLean: "[Add α]" },
            { realLife: "Snap-in plug", inLean: "instance:Add Nat" },
            { realLife: "Auto-powered", inLean: "doubleB 5 = 10" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Click each adapter on the shelf below! Nat, Int, and Float snap right into the [Add α] socket — while Bool has no Add adapter, so Lean warns you immediately!",
            durationMs: 3200,
            highlightCode: "def doubleB [Add α] (x : α) : α := x + x\nexample : doubleB (5 : Nat) = 10 := rfl",
            leanCheck: "def doubleB [Add α] (x : α) : α := x + x\nexample : doubleB (5 : Nat) = 10 := rfl",
            funTip: "Tap Nat, Int, Float, or Bool below to test Lean's automatic adapter lookup!",
            visual: {
              template: "adapter-socket",
              socketName: "[Add α]",
              socketSignature: "add : α → α → α",
              callExample: "doubleB x",
              adapters: [
                {
                  id: "nat",
                  typeName: "Nat",
                  instanceName: "instAddNat",
                  behavior: "Uses Nat.add (whole-number addition)",
                  sampleResult: "doubleB 5 = 10",
                  available: true,
                  selected: true
                },
                {
                  id: "int",
                  typeName: "Int",
                  instanceName: "instAddInt",
                  behavior: "Uses Int.add (signed integer addition)",
                  sampleResult: "doubleB (-3) = -6",
                  available: true
                },
                {
                  id: "flt",
                  typeName: "Float",
                  instanceName: "instAddFloat",
                  behavior: "Uses Float.add (decimal addition)",
                  sampleResult: "doubleB 2.5 = 5.0",
                  available: true
                },
                {
                  id: "bool",
                  typeName: "Bool",
                  behavior: "No Add Bool adapter on the shelf!",
                  sampleResult: "No Add Bool adapter found!",
                  available: false
                }
              ],
              promptHint: "Click any type to plug it into [Add α]:"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Add Your Own Plug",
            caption:
              "Want double to work on your OWN custom Vec2B point? Just put ONE local instance : Add Vec2B on the shelf — zero changes to double!",
            durationMs: 2800,
            highlightCode: "local instance : Add Vec2B where\n  add a b := ⟨a.x + b.x, a.y + b.y⟩",
            leanCheck: "structure Vec2B where\n  x : Nat\n  y : Nat\nlocal instance : Add Vec2B where add a b := ⟨a.x + b.x, a.y + b.y⟩\ndef dblB [Add α] (x : α) := x + x\nexample : (dblB (Vec2B.mk 1 2)).x = 2 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "[Add α]",
              socketSignature: "add : α → α → α",
              callExample: "dblB ⟨1, 2⟩",
              adapters: [
                {
                  id: "vec2",
                  typeName: "Vec2B",
                  instanceName: "instAddVec2B",
                  behavior: "Adds coordinates: ⟨a.x + b.x, a.y + b.y⟩",
                  sampleResult: "dblB ⟨1, 2⟩ = ⟨2, 4⟩",
                  available: true,
                  selected: true
                },
                {
                  id: "nat2",
                  typeName: "Nat",
                  instanceName: "instAddNat",
                  behavior: "Uses Nat.add",
                  sampleResult: "dblB 5 = 10",
                  available: true
                }
              ],
              promptHint: "Your custom Vec2B now snaps right into the same socket!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Test feeding different types into ONE single double function below — the matching adapter runs automatically every time!",
            durationMs: 2700,
            highlightCode: "example : (5 : Nat) + 5 = 10 ∧ (-3 : Int) + (-3) = -6 :=\n  ⟨rfl, rfl⟩",
            leanCheck: "example : (5 : Nat) + 5 = 10 ∧ (-3 : Int) + (-3) = -6 := ⟨rfl, rfl⟩",
            visual: {
              template: "function-pipe",
              machineName: "double",
              machineSignature: "[Add α] → α → α",
              input: { label: "5 : Nat", type: "α", stage: "inside" },
              stages: [{ label: "x + x", sublabel: "auto-snaps adapter!", active: true, role: "type" }],
              output: { label: "10", type: "Nat", visible: true, role: "value" },
              interactiveInputs: [
                { label: "5 : Nat", result: "10 : Nat", note: "Grabs Nat.add automatically!" },
                { label: "-3 : Int", result: "-6 : Int", note: "Grabs Int.add automatically!" },
                { label: "⟨1, 2⟩", result: "⟨2, 4⟩ : Vec2B", note: "Grabs your custom Vec2B adapter!" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compile-Time DI Adapters (Retroactive — No Class Edits!)",
        takeaway:
          "Unlike Java interfaces (which a class must implements upfront), Lean instances can be registered retroactively for any type and auto-injected recursively at compile time!",
        analogy: {
          world: "Compile-Time DI Adapters (No Class Edits!)",
          setting:
            "Register adapters outside the class definition and let Lean's compile-time DI container wire them — even recursively for compound types!",
          icon: "socket",
          bridge: [
            { realLife: "Adapter spec", inLean: "class Add α", familiar: "Java Interface" },
            { realLife: "DI registry", inLean: "instance : Add T", familiar: "Rust impl Add" },
            { realLife: "Auto-compose", inLean: "ToString (α×β)", familiar: "Recursive DI" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Socket",
            caption:
              "Click adapters for [Add α] below! Lean resolves the matching instance at compile time with zero virtual dispatch — and rejects String cleanly.",
            durationMs: 2800,
            highlightCode: "def doubleOop [Add α] (x : α) : α := x + x\nexample : doubleOop (7 : Nat) = 14 := rfl",
            leanCheck: "def doubleOop [Add α] (x : α) : α := x + x\nexample : doubleOop (7 : Nat) = 14 := rfl",
            funTip: "You can attach new class instances to third-party types without editing or subclassing them!",
            visual: {
              template: "adapter-socket",
              socketName: "[Add α]",
              socketSignature: "add : α → α → α",
              callExample: "doubleOop x",
              adapters: [
                {
                  id: "on",
                  typeName: "Nat",
                  instanceName: "instAddNat",
                  behavior: "Injected statically at compile time",
                  sampleResult: "doubleOop 7 = 14",
                  available: true,
                  selected: true
                },
                {
                  id: "oi",
                  typeName: "Int",
                  instanceName: "instAddInt",
                  behavior: "Injected statically for signed Int",
                  sampleResult: "doubleOop (-4) = -8",
                  available: true
                },
                {
                  id: "os",
                  typeName: "String",
                  behavior: "No Add String adapter (use ++ for Append!)",
                  sampleResult: "Compile-time DI miss",
                  available: false
                }
              ],
              promptHint: "Click a type to test compile-time DI resolution:"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Recursive DI",
            caption:
              "Instances compose automatically! Plug Nat × Bool or List Nat into [ToString α] and watch Lean synthesize compound adapters recursively!",
            durationMs: 2800,
            highlightCode: "/-- info: \"(1, true)\" -/\n#guard_msgs in\n#eval toString ((1 : Nat), true)",
            leanCheck: "/-- info: \"(1, true)\" -/\n#guard_msgs in\n#eval toString ((1 : Nat), true)",
            visual: {
              template: "adapter-socket",
              socketName: "[ToString α]",
              socketSignature: "toString : α → String",
              callExample: "toString val",
              adapters: [
                {
                  id: "ts1",
                  typeName: "Nat × Bool",
                  instanceName: "instToStringProd",
                  behavior: "Auto-composed from ToString Nat + ToString Bool",
                  sampleResult: "\"(1, true)\"",
                  available: true,
                  selected: true
                },
                {
                  id: "ts2",
                  typeName: "List Nat",
                  instanceName: "instToStringList",
                  behavior: "Auto-composed from ToString Nat",
                  sampleResult: "\"[1, 2]\"",
                  available: true
                },
                {
                  id: "ts3",
                  typeName: "Nat → Nat",
                  behavior: "Functions have no ToString instance",
                  sampleResult: "No ToString found",
                  available: false
                }
              ],
              promptHint: "Click a compound type to watch recursive adapter synthesis:"
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare Rust traits and Java interfaces with Lean's class / instance and inferInstance lookup.",
            durationMs: 2700,
            highlightCode: "#check (inferInstance : Add Nat)",
            leanCheck: "#check (inferInstance : Add Nat)",
            visual: {
              template: "mental-bridge",
              fromLang: "Java Interface / Rust Trait",
              toLang: "Lean 4 Type Class",
              fromCode: "trait Add { fn add(self, rhs: Self) -> Self; }\nfn double<T: Add + Copy>(x: T) -> T { x + x }",
              toCode: "def double [Add α] (x : α) : α := x + x",
              mappings: [
                { fromTerm: "trait / interface", toTerm: "class Add α", note: "Literally a structure marked for search", active: true },
                { fromTerm: "impl Add for T", toTerm: "instance : Add T", note: "Retroactive compile-time DI", active: true }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "First-Class Dictionary Passing & Tabled Synthesis",
        takeaway:
          "Unlike Haskell's separate constraint layer, a Lean class IS a first-class structure whose [...] arguments are synthesized by tabled Prolog-like search (with outParam for FunDeps)!",
        analogy: {
          world: "First-Class Dictionary Passing & Tabled Synthesis",
          setting:
            "Every type class is just a record dictionary passed implicitly via [...] — or explicitly via @ whenever you want!",
          icon: "socket",
          bridge: [
            { realLife: "Instance arg", inLean: "[Add α]", familiar: "Haskell Num a =>" },
            { realLife: "Dictionary", inLean: "class = struct", familiar: "First-class rec" },
            { realLife: "Output param", inLean: "outParam", familiar: "Haskell FunDeps" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Interactive Synthesis",
            caption:
              "Click compound types on [ToString α] below to watch Lean's tabled resolver synthesize List Nat, Nat × Bool, and Option Nat dictionaries recursively!",
            durationMs: 2800,
            highlightCode: "example : toString [1, 2] = \"[1, 2]\" := rfl",
            leanCheck: "example : toString [1, 2] = \"[1, 2]\" := rfl",
            funTip: "Because a class is just a structure, you can inspect or pass dictionaries explicitly with @ and inferInstance!",
            visual: {
              template: "adapter-socket",
              socketName: "[ToString α]",
              socketSignature: "toString : α → String",
              callExample: "toString x",
              adapters: [
                {
                  id: "fl",
                  typeName: "List Nat",
                  instanceName: "instToStringList",
                  behavior: "Recursively resolves ToString Nat",
                  sampleResult: "\"[1, 2]\"",
                  available: true,
                  selected: true
                },
                {
                  id: "fp",
                  typeName: "Nat × Bool",
                  instanceName: "instToStringProd",
                  behavior: "Pairs ToString Nat and ToString Bool",
                  sampleResult: "\"(1, true)\"",
                  available: true
                },
                {
                  id: "fo",
                  typeName: "Option Nat",
                  instanceName: "instToStringOpt",
                  behavior: "Resolves Option wrapper recursively",
                  sampleResult: "\"some 5\"",
                  available: true
                }
              ],
              promptHint: "Click any type to trace recursive dictionary synthesis:"
            }
          },
          {
            id: "f2",
            stepBadge: "2. FP Bridge",
            caption:
              "Compare Haskell's Num a => constraint syntax with Lean's square-bracket [Add α] binder and tabled diamond resolution.",
            durationMs: 2700,
            highlightCode: "example : (2 : Nat) + 3 = 5 := rfl",
            leanCheck: "example : (2 : Nat) + 3 = 5 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell Type Classes",
              toLang: "Lean 4 Type Classes",
              fromCode: "double :: Num a => a -> a\ndouble x = x + x",
              toCode: "def double [Add α] (x : α) : α := x + x",
              mappings: [
                { fromTerm: "Num a =>", toTerm: "[Add α]", note: "Square brackets invoke synthesis", active: true },
                { fromTerm: "FunctionalDependencies", toTerm: "outParam", note: "Guides unification cleanly", active: true }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Explicit Dictionary Dial",
            caption:
              "Dial between implicit synthesis (+), inferInstance, and explicit @Add.add Nat dictionary passing — it is all ordinary lambda application!",
            durationMs: 2700,
            highlightCode: "example : @Add.add Nat inferInstance 4 6 = 10 := rfl",
            leanCheck: "example : @Add.add Nat inferInstance 4 6 = 10 := rfl",
            visual: {
              template: "dependent-dial",
              title: "Implicit vs Explicit Dictionary Passing",
              signature: "@Add.add : {α} → [Add α] → α → α → α",
              inputParam: "passing style",
              promptHint: "Dial how the Add Nat dictionary is supplied:",
              cases: [
                {
                  id: "di1",
                  inputValue: "4 + 6",
                  inputBadge: "Implicit",
                  resultingType: "Nat",
                  sampleOutput: "10",
                  note: "Synthesizes instHAdd + instAddNat automatically.",
                  role: "value",
                  selected: true
                },
                {
                  id: "di2",
                  inputValue: "explicit",
                  inputBadge: "Explicit",
                  resultingType: "Add Nat",
                  sampleOutput: "@Add.add Nat",
                  note: "Passes the synthesized dictionary record explicitly as a normal value!",
                  role: "type"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Tabled Resolution, Decidable Automation & Prop-Class Coherence",
        takeaway:
          "Lean 4 uses tabled resolution to avoid exponential diamond blow-up, powers by decide via [Decidable p] instances, and gets automatic coherence on Prop classes via proof irrelevance!",
        analogy: {
          world: "Tabled Resolution, Decidable & Prop-Class Coherence",
          setting:
            "Cache intermediate instance subgoals in a table, synthesize decision procedures for by decide, and let Sort 0 eliminate Prop-class diamonds.",
          icon: "socket",
          bridge: [
            { realLife: "Decision socket", inLean: "[Decidable p]", familiar: "by decide" },
            { realLife: "Tabled search", inLean: "Cached subgoals", familiar: "Diamond-safe" },
            { realLife: "Coherent Prop", inLean: "Nonempty α", familiar: "Irrelevant inst" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Decidable Socket",
            caption:
              "Click decidable propositions below: by decide works purely by synthesizing a [Decidable p] instance and reducing it to isTrue h!",
            durationMs: 2800,
            highlightCode: "example : 17 + 25 = 42 ∧ 3 < 9 := by decide",
            leanCheck: "example : 17 + 25 = 42 ∧ 3 < 9 := by decide",
            funTip: "Tabled resolution caches repeated subgoals so deep Mathlib-style algebraic diamonds stay fast!",
            visual: {
              template: "adapter-socket",
              socketName: "[Decidable p]",
              socketSignature: "isTrue h | isFalse h",
              callExample: "by decide",
              adapters: [
                {
                  id: "d1",
                  typeName: "17+25=42",
                  instanceName: "instDecidableEq",
                  behavior: "Computes 42 == 42 → isTrue h",
                  sampleResult: "PROVED!",
                  available: true,
                  selected: true
                },
                {
                  id: "d2",
                  typeName: "3 < 9",
                  instanceName: "Nat.decLt",
                  behavior: "Computes 3 < 9 → isTrue h",
                  sampleResult: "PROVED!",
                  available: true
                },
                {
                  id: "d3",
                  typeName: "∀ p, p ∨ ¬p",
                  behavior: "Not constructively decidable without Classical",
                  sampleResult: "No Decidable inst",
                  available: false
                }
              ],
              promptHint: "Click a proposition to test [Decidable p] synthesis:"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Prop-Class Coherence",
            caption:
              "Weigh two distinct Nonempty Nat instances (⟨0⟩ vs ⟨42⟩) on the scale — definitional proof irrelevance balances them by rfl, preventing coherence bugs!",
            durationMs: 2800,
            highlightCode: "example : (⟨0⟩ : Nonempty Nat) = ⟨42⟩ := rfl",
            leanCheck: "example : (⟨0⟩ : Nonempty Nat) = ⟨42⟩ := rfl",
            visual: {
              template: "balance-scale",
              title: "Prop-Class Coherence by rfl",
              leftPan: { label: "Instance 1", expr: "⟨0⟩ : Nonempty", badge: "Prop class" },
              rightPan: { label: "Instance 2", expr: "⟨42⟩ : Nonempty", badge: "Prop class" },
              initialTilt: "balanced",
              steps: [
                {
                  id: "pc1",
                  buttonLabel: "Two paths found",
                  leftExpr: "⟨0⟩",
                  rightExpr: "⟨42⟩",
                  tilt: "balanced",
                  rule: "Both in Prop",
                  note: "Two different resolution paths produce different witnesses of Nonempty Nat."
                },
                {
                  id: "pc2",
                  buttonLabel: "Equate by rfl",
                  leftExpr: "⟨0⟩ : Prop",
                  rightExpr: "⟨42⟩ : Prop",
                  tilt: "balanced",
                  rule: "Proof irrelevance",
                  note: "Sort 0 irrelevance equates them definitionally — zero diamond mismatch!"
                }
              ],
              stamp: "≡ Coherent (rfl)"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Proof Board",
            caption:
              "Combining tabled typeclass resolution with Prop classes gives diamond-free algebraic and logical automation.",
            durationMs: 2600,
            highlightCode: "example : Nonempty Nat := ⟨0⟩",
            leanCheck: "example : Nonempty Nat := ⟨0⟩",
            visual: {
              template: "proof-board",
              scopeLabel: "Prop-valued classes are diamond-free",
              hypotheses: [{ name: "inst₁, inst₂", type: "Nonempty Nat", used: true }],
              tactic: { name: "rfl", note: "Definitional proof irrelevance!", active: true },
              goals: [{ expr: "inst₁ = inst₂ ✓", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 11: Conversion Tactic Mode — Surgical Zoom Microscope (conv)       */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-conv-zoom-microscope",
    conceptTag: "Conversion Mode (conv)",
    summary:
      "conv lets you zoom into one exact sub-expression inside a goal (even under a binder!) and rewrite just that spot without touching anything else.",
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
        title: "The Surgical Proof Microscope (conv)",
        takeaway:
          "When rw is too eager and edits the wrong spot, conv zooms a microscope straight onto the exact piece you want (lhs, arg 2) and changes ONLY what is inside the spotlight!",
        analogy: {
          world: "The Surgical Proof Microscope (conv)",
          setting:
            "Steer a magnifying lens straight to one tiny piece of a formula, swap just that piece, then zoom back out to see both sides match!",
          icon: "microscope",
          bridge: [
            { realLife: "Zoom left side", inLean: "lhs" },
            { realLife: "Pick 2nd piece", inLean: "arg 2" },
            { realLife: "Edit spotlight", inLean: "rw [Nat.mul_comm]" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Click the zoom buttons below! Steer the microscope from the whole equation into lhs, then arg 2 (just b * c), flip it to c * b, and zoom out!",
            durationMs: 3000,
            highlightCode: "example (a b c : Nat) : a * (b * c) = a * (c * b) := by\n  conv => lhs; arg 2; rw [Nat.mul_comm]",
            leanCheck: "example (a b c : Nat) : a * (b * c) = a * (c * b) := by\n  conv => lhs; arg 2; rw [Nat.mul_comm]",
            funTip: "Think of conv => lhs; arg 2 like clicking into folders: Left Side → 2nd Piece!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "Surgical Proof Microscope (conv)",
              scenes: [
                {
                  id: "z0",
                  triggerLabel: "Full Goal",
                  focusedExpr: "a*(b*c)=a*(c*b)",
                  contextItems: [
                    { name: "zoom", value: "top level", visible: true }
                  ],
                  goalOrResult: "a * (b * c) = a * (c * b)",
                  note: "We only want to flip b * c on the left — without touching anything else!"
                },
                {
                  id: "z1",
                  triggerLabel: "lhs",
                  focusedExpr: "a * (b * c)",
                  contextItems: [
                    { name: "path", value: "lhs", visible: true, highlight: true }
                  ],
                  goalOrResult: "Zoomed onto left side",
                  note: "lhs points the microscope at the left half of the equals sign."
                },
                {
                  id: "z2",
                  triggerLabel: "arg 2",
                  focusedExpr: "b * c",
                  contextItems: [
                    { name: "path", value: "lhs → arg 2", visible: true, highlight: true }
                  ],
                  goalOrResult: "Spotlight locked on b * c!",
                  note: "arg 2 zooms straight onto the 2nd part (b * c) and hides all distractions!"
                },
                {
                  id: "z3",
                  triggerLabel: "rw mul_comm",
                  focusedExpr: "c * b",
                  contextItems: [
                    { name: "result", value: "matches rhs!", visible: true, highlight: true }
                  ],
                  goalOrResult: "a * (c * b) = a * (c * b) ✓",
                  note: "Flips ONLY b * c → c * b; zoom back out and both sides match!"
                }
              ],
              initialScene: 0,
              hint: "Click each zoom button to steer the conv microscope"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Slide the Lens",
            caption:
              "Try the same surgical spotlight on addition: slide the lens onto b + c inside a + (b + c) = a + (c + b) and flip it cleanly!",
            durationMs: 2800,
            highlightCode: "example (a b c : Nat) : a + (b + c) = a + (c + b) := by\n  conv => lhs; arg 2; rw [Nat.add_comm]",
            leanCheck: "example (a b c : Nat) : a + (b + c) = a + (c + b) := by\n  conv => lhs; arg 2; rw [Nat.add_comm]",
            visual: {
              template: "rewrite-lens",
              title: "Spotlight Rewrite on b + c",
              goalBadge: "conv => lhs; arg 2",
              promptHint: "Click a step or tap the lens to rewrite inside the spotlight:",
              steps: [
                {
                  id: "rl1",
                  actionLabel: "1. Focus b + c",
                  ruleNote: "conv => lhs; arg 2 locks onto the inner sum.",
                  beforeExpr: "a + (",
                  focusExpr: "b + c",
                  afterExpr: ") = a + (c + b)",
                  status: "start",
                  selected: true
                },
                {
                  id: "rl2",
                  actionLabel: "2. rw [Nat.add_comm]",
                  ruleNote: "Flips ONLY the highlighted piece inside the lens!",
                  beforeExpr: "a + (",
                  focusExpr: "c + b",
                  afterExpr: ") = a + (c + b)",
                  status: "rewriting"
                },
                {
                  id: "rl3",
                  actionLabel: "3. Zoom out (rfl)",
                  ruleNote: "Both sides are now literally identical — proved!",
                  beforeExpr: "",
                  focusExpr: "a + (c + b) = a + (c + b)",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Once conv zooms back out, both pans of the equation read a * (c * b) and balance automatically!",
            durationMs: 2700,
            highlightCode: "example (a b c : Nat) : a * (b * c) = a * (c * b) := by\n  conv =>\n    lhs\n    arg 2\n    rw [Nat.mul_comm]",
            leanCheck: "example (a b c : Nat) : a * (b * c) = a * (c * b) := by\n  conv =>\n    lhs\n    arg 2\n    rw [Nat.mul_comm]",
            visual: {
              template: "balance-scale",
              title: "Zoomed Out: Both Sides Match!",
              leftPan: { label: "Left Side", expr: "a * (b * c)", badge: "Before conv" },
              rightPan: { label: "Right Side", expr: "a * (c * b)", badge: "Target" },
              initialTilt: "left",
              steps: [
                {
                  id: "cb1",
                  buttonLabel: "Edit inside conv",
                  leftExpr: "a * (c * b)",
                  rightExpr: "a * (c * b)",
                  tilt: "balanced",
                  rule: "lhs; arg 2; rw",
                  note: "Only the inner b * c flipped to c * b — outer a * (...) stayed untouched!"
                },
                {
                  id: "cb2",
                  buttonLabel: "Auto-close rfl",
                  leftExpr: "a * (c * b)",
                  rightExpr: "a * (c * b)",
                  tilt: "balanced",
                  rule: "Identical pans",
                  note: "Lean closes the matching equation automatically!"
                }
              ],
              stamp: "Solved ✓"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "AST Cursor Navigation (lhs, arg 2, ext x)",
        takeaway:
          "Think of conv as an AST cursor walking down expression nodes (ast.left → ast.args[1], or entering a closure body via ext x) to perform a scoped in-place rewrite!",
        analogy: {
          world: "AST Cursor Navigation (lhs, arg 2, ext x)",
          setting:
            "Navigate straight to any child node in the formula's syntax tree — even inside a lambda closure — and rewrite only that subtree.",
          icon: "microscope",
          bridge: [
            { realLife: "Left child", inLean: "lhs", familiar: "ast.left" },
            { realLife: "2nd operand", inLean: "arg 2", familiar: "ast.args[1]" },
            { realLife: "Enter closure", inLean: "ext x", familiar: "Step into fn" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Walk the AST",
            caption:
              "Click through AST cursor commands: start at root, descend to ast.left (lhs), pick ast.args[1] (arg 2), and apply rw [Nat.mul_comm] in place!",
            durationMs: 2800,
            highlightCode: "example (a b c : Nat) : a * (b * c) = a * (c * b) := by\n  conv => lhs; arg 2; rw [Nat.mul_comm]",
            leanCheck: "example (a b c : Nat) : a * (b * c) = a * (c * b) := by conv => lhs; arg 2; rw [Nat.mul_comm]",
            funTip: "Plain rw can't reach inside a lambda closure (fun x => ...) — conv => ext x steps right inside!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "AST Cursor Navigation",
              scenes: [
                {
                  id: "oa0",
                  triggerLabel: "root",
                  focusedExpr: "a*(b*c)=a*(c*b)",
                  contextItems: [
                    { name: "cursor", value: "Eq root", visible: true }
                  ],
                  goalOrResult: "Root equality node",
                  note: "Cursor begins at the top-level = AST node."
                },
                {
                  id: "oa1",
                  triggerLabel: "lhs (ast.left)",
                  focusedExpr: "a * (b * c)",
                  contextItems: [
                    { name: "cursor", value: "ast.left", visible: true, highlight: true }
                  ],
                  goalOrResult: "Mul node: a * (b * c)",
                  note: "Moves cursor to the left-hand child of =."
                },
                {
                  id: "oa2",
                  triggerLabel: "arg 2",
                  focusedExpr: "b * c",
                  contextItems: [
                    { name: "cursor", value: "args[1]", visible: true, highlight: true }
                  ],
                  goalOrResult: "Subtree b * c isolated",
                  note: "Descends to the 2nd operand of *."
                },
                {
                  id: "oa3",
                  triggerLabel: "rw mul_comm",
                  focusedExpr: "c * b",
                  contextItems: [
                    { name: "status", value: "rhs match ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "Subtree replaced in place ✓",
                  note: "Rewrites b * c to c * b while preserving every parent AST node."
                }
              ],
              initialScene: 0,
              hint: "Click cursor commands to walk the expression AST"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Step Into Closure",
            caption:
              "Use ext x to step INSIDE a lambda body (fun x => 0 + x) and rewrite 0 + x → x where ordinary rw cannot reach!",
            durationMs: 2800,
            highlightCode: "example : (fun x : Nat => 0 + x) = (fun x => x) := by\n  conv => lhs; ext x; rw [Nat.zero_add]",
            leanCheck: "example : (fun x : Nat => 0 + x) = (fun x => x) := by\n  conv => lhs; ext x; rw [Nat.zero_add]",
            visual: {
              template: "rewrite-lens",
              title: "Rewriting Inside a Lambda Closure",
              goalBadge: "conv => lhs; ext x",
              promptHint: "Step into the closure body to simplify 0 + x:",
              steps: [
                {
                  id: "cl1",
                  actionLabel: "1. lhs; ext x",
                  ruleNote: "Enters lambda body with x : Nat in scope!",
                  beforeExpr: "(fun x => ",
                  focusExpr: "0 + x",
                  afterExpr: ") = (fun x => x)",
                  status: "start",
                  selected: true
                },
                {
                  id: "cl2",
                  actionLabel: "2. rw [Nat.zero_add]",
                  ruleNote: "Rewrites 0 + x → x right inside the closure!",
                  beforeExpr: "(fun x => ",
                  focusExpr: "x",
                  afterExpr: ") = (fun x => x)",
                  status: "rewriting"
                },
                {
                  id: "cl3",
                  actionLabel: "3. Closed by rfl",
                  ruleNote: "Both closures are now identical!",
                  beforeExpr: "",
                  focusExpr: "(fun x => x) = (fun x => x)",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. AST Branches",
            caption:
              "Inspect the clickable AST branches: editing lhs → arg 1 rewrites ONLY (0 + x) while leaving + y and rhs completely untouched.",
            durationMs: 2700,
            highlightCode: "example (x y : Nat) : (0 + x) + y = x + y := by\n  conv => lhs; arg 1; rw [Nat.zero_add]",
            leanCheck: "example (x y : Nat) : (0 + x) + y = x + y := by conv => lhs; arg 1; rw [Nat.zero_add]",
            visual: {
              template: "inductive-tree",
              rootLabel: "(0 + x) + y = x + y",
              rootType: "Scoped AST Edit",
              branches: [
                { ctor: "lhs → arg 1", payload: "0 + x", result: "rewritten to x", active: true, role: "proof" },
                { ctor: "rhs", payload: "x + y", result: "untouched!", role: "neutral" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Zipper-Focused Congruence Rewriting",
        takeaway:
          "conv operates like a Huet zipper over the goal term, automatically synthesizing surrounding congrArg and funext wrappers — and lets you teleport straight to a subterm with pattern!",
        analogy: {
          world: "Zipper-Focused Congruence Rewriting",
          setting:
            "Descend into a term zipper (or teleport via pattern) while Lean automatically reconstructs the outer congrArg context.",
          icon: "microscope",
          bridge: [
            { realLife: "Zipper step", inLean: "lhs; arg 2", familiar: "Auto congrArg" },
            { realLife: "Teleport", inLean: "pattern b * c", familiar: "Subterm query" },
            { realLife: "Binder step", inLean: "ext x", familiar: "Auto funext" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Zipper & Pattern",
            caption:
              "Forget counting argument indices! Click through pattern b * c below to teleport the zipper straight to b * c and rewrite it in one command!",
            durationMs: 2800,
            highlightCode: "example (a b c : Nat) : a * (b * c) = a * (c * b) := by\n  conv => pattern b * c; rw [Nat.mul_comm]",
            leanCheck: "example (a b c : Nat) : a * (b * c) = a * (c * b) := by conv => pattern b * c; rw [Nat.mul_comm]",
            funTip: "pattern b * c teleports straight to the first matching subterm without counting arg indices!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "Zipper Focus & pattern Teleport",
              scenes: [
                {
                  id: "fz0",
                  triggerLabel: "Full Term",
                  focusedExpr: "a*(b*c)=a*(c*b)",
                  contextItems: [
                    { name: "context", value: "□ (empty)", visible: true }
                  ],
                  goalOrResult: "Zipper at root",
                  note: "Start at the root of the equality goal."
                },
                {
                  id: "fz1",
                  triggerLabel: "pattern b * c",
                  focusedExpr: "b * c",
                  contextItems: [
                    { name: "context", value: "a * □ = rhs", visible: true, highlight: true }
                  ],
                  goalOrResult: "Teleported directly to b * c!",
                  note: "pattern locates b * c automatically and saves the outer zipper hole a * □."
                },
                {
                  id: "fz2",
                  triggerLabel: "rw mul_comm",
                  focusedExpr: "c * b",
                  contextItems: [
                    { name: "congrArg", value: "synthesized!", visible: true, highlight: true }
                  ],
                  goalOrResult: "Zipper rebuilt → rfl ✓",
                  note: "Lean auto-wraps Nat.mul_comm inside congrArg (a * ·) when closing conv!"
                }
              ],
              initialScene: 0,
              hint: "Click buttons to watch pattern teleport the zipper focus"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Zero Boilerplate",
            caption:
              "Compare the manual congrArg (a * ·) (Nat.mul_comm b c) proof with sliding the zipper lens right onto b * c.",
            durationMs: 2800,
            highlightCode: "example (a b c : Nat) : a * (b * c) = a * (c * b) :=\n  congrArg (a * ·) (Nat.mul_comm b c)",
            leanCheck: "example (a b c : Nat) : a * (b * c) = a * (c * b) := congrArg (a * ·) (Nat.mul_comm b c)",
            visual: {
              template: "rewrite-lens",
              title: "Automatic congrArg Synthesis",
              goalBadge: "Zipper = congrArg (a * ·)",
              promptHint: "Step through the zipper rewrite:",
              steps: [
                {
                  id: "fr1",
                  actionLabel: "1. Focus hole □",
                  ruleNote: "Zipper isolates b * c inside outer frame a * □.",
                  beforeExpr: "a * (",
                  focusExpr: "b * c",
                  afterExpr: ") = a * (c * b)",
                  status: "start",
                  selected: true
                },
                {
                  id: "fr2",
                  actionLabel: "2. Apply mul_comm",
                  ruleNote: "Rewrites focus and lifts proof through congrArg (a * ·).",
                  beforeExpr: "a * (",
                  focusExpr: "c * b",
                  afterExpr: ") = a * (c * b)",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Compare manual congruence/funext plumbing against conv => lhs; ext x; rw [Nat.add_zero].",
            durationMs: 2700,
            highlightCode: "example : (fun x : Nat => x + 0) = id := by\n  conv => lhs; ext x; rw [Nat.add_zero]\n  rfl",
            leanCheck: "example : (fun x : Nat => x + 0) = id := by\n  conv => lhs; ext x; rw [Nat.add_zero]\n  rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Manual Congruence",
              toLang: "conv Zipper Mode",
              fromCode: "congrArg (fun t => a * t) (Nat.mul_comm b c)\nfunext (fun x => Nat.add_zero x)",
              toCode: "by conv => pattern b * c; rw [Nat.mul_comm]\nby (conv => lhs; ext x; rw [Nat.add_zero]); rfl",
              mappings: [
                { fromTerm: "congrArg (a * ·)", toTerm: "arg 2 / pattern", note: "Automatic congruence frame", active: true },
                { fromTerm: "funext", toTerm: "ext x", note: "Descends straight under binders", active: true }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Targeted Rewriting Under Binders & Hypotheses (conv at h)",
        takeaway:
          "conv constructs equality proofs e = ?e' via congruence lemmas (ext, enter, pattern) — effortlessly rewriting under fun/∀/∃ binders AND inside hypotheses via conv at h!",
        analogy: {
          world: "Targeted Rewriting Under Binders & Hypotheses",
          setting:
            "Descend under binders with ext x, edit local hypotheses surgically via conv at h, or jump multiple AST hops in one enter [1, 2] move.",
          icon: "microscope",
          bridge: [
            { realLife: "Under binder", inLean: "ext x", familiar: "funext/propext" },
            { realLife: "Edit hyp", inLean: "conv at h =>", familiar: "Scoped hyp rw" },
            { realLife: "Path jump", inLean: "enter [1, 2]", familiar: "Coq ssreflect" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Rewrite Under Binder",
            caption:
              "Click through lhs → ext x → rw [Nat.zero_add] → rfl to rewrite 0 + x right inside fun x : Nat => 0 + x using funext congruence!",
            durationMs: 2800,
            highlightCode: "example : (fun x : Nat => 0 + x) = id := by\n  conv => lhs; ext x; rw [Nat.zero_add]\n  rfl",
            leanCheck: "example : (fun x : Nat => 0 + x) = id := by\n  conv => lhs; ext x; rw [Nat.zero_add]\n  rfl",
            funTip: "conv at h => ... edits a single subterm inside hypothesis h without touching the goal or other hypotheses!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "Binder Traversal (conv => lhs; ext x)",
              scenes: [
                {
                  id: "pb0",
                  triggerLabel: "lhs",
                  focusedExpr: "fun x => 0 + x",
                  contextItems: [
                    { name: "binder", value: "closed", visible: true }
                  ],
                  goalOrResult: "Focus on lambda LHS",
                  note: "Plain rw refuses to look inside fun x => 0 + x."
                },
                {
                  id: "pb1",
                  triggerLabel: "ext x",
                  focusedExpr: "0 + x",
                  contextItems: [
                    { name: "x", value: "Nat (fresh)", visible: true, highlight: true }
                  ],
                  goalOrResult: "Inside binder body with x : Nat",
                  note: "ext x opens the binder using funext congruence!"
                },
                {
                  id: "pb2",
                  triggerLabel: "rw zero_add",
                  focusedExpr: "x",
                  contextItems: [
                    { name: "result", value: "λ x => x ≡ id", visible: true, highlight: true }
                  ],
                  goalOrResult: "(fun x => x) = id closed by rfl ✓",
                  note: "Body simplifies to x; zooming out matches id definitionally!"
                }
              ],
              initialScene: 0,
              hint: "Step through binder traversal inside conv"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Surgical Hypothesis Edit",
            caption:
              "Slide the lens inside hypothesis h : 0 + a = 5 using conv at h => lhs; rw [Nat.zero_add], leaving the main goal undisturbed!",
            durationMs: 2800,
            highlightCode: "example (a : Nat) (h : 0 + a = 5) : a = 5 := by\n  conv at h => lhs; rw [Nat.zero_add]\n  exact h",
            leanCheck: "example (a : Nat) (h : 0 + a = 5) : a = 5 := by\n  conv at h => lhs; rw [Nat.zero_add]\n  exact h",
            visual: {
              template: "rewrite-lens",
              title: "Scoped Hypothesis Rewrite (conv at h)",
              goalBadge: "conv at h => lhs",
              promptHint: "Click steps to simplify inside hypothesis h:",
              steps: [
                {
                  id: "hp1",
                  actionLabel: "1. Target h's lhs",
                  ruleNote: "Focuses strictly on 0 + a inside hypothesis h.",
                  beforeExpr: "h : ",
                  focusExpr: "0 + a",
                  afterExpr: " = 5",
                  status: "start",
                  selected: true
                },
                {
                  id: "hp2",
                  actionLabel: "2. rw [Nat.zero_add]",
                  ruleNote: "Rewrites h in place to a = 5.",
                  beforeExpr: "h : ",
                  focusExpr: "a",
                  afterExpr: " = 5",
                  status: "rewriting"
                },
                {
                  id: "hp3",
                  actionLabel: "3. exact h",
                  ruleNote: "Simplified hypothesis h now closes goal a = 5 directly!",
                  beforeExpr: "",
                  focusExpr: "a = 5",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Multi-Hop enter [1, 2]",
            caption:
              "Use enter [1, 2] to jump straight through lhs (arg 1 of =) and arg 2 (2nd factor of *) in a single coordinate hop!",
            durationMs: 2700,
            highlightCode: "example (a b c : Nat) : a * (b * c) = a * (c * b) := by\n  conv => enter [1, 2]; rw [Nat.mul_comm]",
            leanCheck: "example (a b c : Nat) : a * (b * c) = a * (c * b) := by\n  conv => enter [1, 2]; rw [Nat.mul_comm]",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "Coordinate Shorthand enter [1, 2]",
              scenes: [
                {
                  id: "en0",
                  triggerLabel: "Start",
                  focusedExpr: "a*(b*c)=a*(c*b)",
                  contextItems: [
                    { name: "path", value: "[]", visible: true }
                  ],
                  goalOrResult: "Root goal before jump",
                  note: "Equality has arg 1 = lhs and arg 2 = rhs."
                },
                {
                  id: "en1",
                  triggerLabel: "enter [1, 2]",
                  focusedExpr: "b * c",
                  contextItems: [
                    { name: "path", value: "[1, 2]", visible: true, highlight: true }
                  ],
                  goalOrResult: "Landed directly on b * c!",
                  note: "One enter [1, 2] replaces lhs; arg 2 cleanly."
                },
                {
                  id: "en2",
                  triggerLabel: "rw mul_comm",
                  focusedExpr: "c * b",
                  contextItems: [
                    { name: "done", value: "rfl ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "Goal closed immediately ✓",
                  note: "Compact, readable coordinate targeting for deep proof terms."
                }
              ],
              initialScene: 0,
              hint: "Click enter [1, 2] to jump straight into the nested subterm"
            }
          }
        ]
      }
    }
  },

  /* ---------------------------------------------------------------------- */
  /* Ch. 12: Axioms and Computation — Recipe Cookbook vs Sealed Oracle      */
  /* ---------------------------------------------------------------------- */
  {
    id: "tpil4-axioms-classical-vs-compute",
    conceptTag: "Axioms & Classical Logic",
    summary:
      "Lean's core is purely constructive and runnable, while 3 tiny standard axioms (propext, Quot.sound, Classical.choice) unlock full classical math (p ∨ ¬p) cleanly.",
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
        title: "Recipe Cookbook (Runnable!) vs Sealed-Envelope Oracle",
        takeaway:
          "Lean supports TWO worlds seamlessly: a Recipe Cookbook that computes a concrete runnable answer (#eval), and a Sealed-Envelope Oracle (Classical.em) that proves 'either p or not p' for ANY math claim!",
        analogy: {
          world: "Recipe Cookbook vs Sealed-Envelope Oracle",
          setting:
            "Follow a runnable recipe to hand over a concrete number (3), or open a math-only oracle that guarantees p or ¬p even when no step-by-step program exists!",
          icon: "notebook",
          bridge: [
            { realLife: "Recipe cookbook", inLean: "Runnable (#eval)" },
            { realLife: "Sealed oracle", inLean: "Classical.em p" },
            { realLife: "3 extra rules", inLean: "propext, choice" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Toggle between the Recipe Cookbook (runnable code!) and the Sealed-Envelope Oracle (math-only reasoning)! Lean keeps both worlds tidy and safe.",
            durationMs: 2900,
            highlightCode: "example : ∃ n : Nat, n * n = 9 := ⟨3, rfl⟩",
            leanCheck: "example : ∃ n : Nat, n * n = 9 := ⟨3, rfl⟩",
            funTip: "If a recipe uses the math-only oracle, Lean automatically tags it as math-only so you never try to run it!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Recipe Cookbook vs Sealed Oracle",
              subtitle: "Runnable answers vs pure mathematical truth",
              toggleA: "Sealed Oracle",
              toggleB: "Recipe Cookbook",
              items: [
                {
                  id: "ax1",
                  label: "Cook: ⟨3, rfl⟩",
                  detail: "Hands over the concrete answer 3 and checks 3 * 3 = 9 — #eval can run it!",
                  badge: "Runnable",
                  active: true
                },
                {
                  id: "ax2",
                  label: "Oracle: p ∨ ¬p",
                  detail: "Classical.em guarantees every claim is either true or false — even without an algorithm!",
                  badge: "Math-Only"
                },
                {
                  id: "ax3",
                  label: "3 Core Rules",
                  detail: "Lean's entire classical math world rests on just propext, Quot.sound, and Classical.choice.",
                  badge: "Safe Base"
                }
              ],
              hint: "Switch between Sealed Oracle and Recipe Cookbook or click any line"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Switch Modes",
            caption:
              "Turn the dial below to compare what Lean lets you do in Runnable Mode, Classical Proof Mode (always-true-or-false rule), and Math-Only Mode!",
            durationMs: 2900,
            highlightCode: "example (p : Prop) : p ∨ ¬p := Classical.em p",
            leanCheck: "example (p : Prop) : p ∨ ¬p := Classical.em p",
            visual: {
              template: "dependent-dial",
              title: "Two Superpowers in One Language",
              signature: "Constructive Core + Classical Math",
              inputParam: "mode",
              promptHint: "Turn the dial to compare runnable code vs math-only proofs:",
              cases: [
                {
                  id: "m1",
                  inputValue: "Cookbook",
                  inputBadge: "#eval OK",
                  resultingType: "Runnable Program",
                  sampleOutput: "3 * 3 = 9",
                  note: "Uses zero extra rules — computes concrete values you can run right away!",
                  role: "value",
                  selected: true
                },
                {
                  id: "m2",
                  inputValue: "Oracle",
                  inputBadge: "p ∨ ¬p",
                  resultingType: "Classical Proof",
                  sampleOutput: "Classical.em p",
                  note: "Uses the always-true-or-false rule inside theorems with zero runtime cost!",
                  role: "proof"
                },
                {
                  id: "m3",
                  inputValue: "MathOnly",
                  inputBadge: "Tagged",
                  resultingType: "Math-Only Def",
                  sampleOutput: "Not runnable",
                  note: "Lean marks choice-based definitions as math-only (not runnable) automatically!",
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Open and close the Cookbook Treasure Chest below: handing over the concrete answer 3 unlocks ∃ n : Nat, n * n = 9 constructively!",
            durationMs: 2800,
            highlightCode: "example : ∃ n : Nat, n + n = 6 := ⟨3, rfl⟩\n#check @Classical.em",
            leanCheck: "example : ∃ n : Nat, n + n = 6 := ⟨3, rfl⟩\n#check @Classical.em",
            visual: {
              template: "lock-and-key",
              mode: "exists-chest",
              lockTitle: "Cookbook Treasure Chest",
              lockExpr: "∃ n : Nat, n * n = 9",
              witnessValue: "n = 3",
              keys: [
                { id: "k1", label: "rfl : 3 * 3 = 9", fitsLabel: "Checks concrete 3!", inserted: true, role: "proof" }
              ],
              unlocked: true,
              stampText: "RUNNABLE ✓",
              funCaption: "Concrete answer 3 opens the chest — runnable with #eval!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compiled Executable def vs Zero-Cost Classical theorem",
        takeaway:
          "Classical proofs cost zero bytes because Prop erases at compile time, while Lean's noncomputable guard guarantees unrunnable Classical.choice never leaks into compiled C binaries!",
        analogy: {
          world: "Compiled Executable def vs Classical theorem",
          setting:
            "Keep your compiled runtime cleanly computable while using full classical proof-by-contradiction in erased specs.",
          icon: "notebook",
          bridge: [
            { realLife: "Runnable code", inLean: "Plain def", familiar: "Compiles to C" },
            { realLife: "Erased spec", inLean: "Classical.em", familiar: "0 bytes runtime" },
            { realLife: "Codegen guard", inLean: "noncomputable", familiar: "Blocks C emit" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Runtime vs Spec",
            caption:
              "Toggle between Erased Classical Spec (theorem) and Compiled Runtime (def): proofs vanish before codegen, so Classical.em never slows down executable code!",
            durationMs: 2900,
            highlightCode: "theorem em_demo_oop (p : Prop) : p ∨ ¬p :=\n  Classical.em p",
            leanCheck: "theorem em_demo_oop (p : Prop) : p ∨ ¬p := Classical.em p",
            funTip: "Think of noncomputable as a compiler fence ensuring pure-math choice never sneaks into production binaries!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Executable def vs Erased Classical Spec",
              subtitle: "Strict separation enforced by Lean's compiler",
              toggleA: "Classical theorem",
              toggleB: "Compiled def",
              items: [
                {
                  id: "oo1",
                  label: "Plain def",
                  detail: "Compiles directly to fast native C — zero Classical.choice permitted.",
                  badge: "Executable",
                  active: true
                },
                {
                  id: "oo2",
                  label: "Classical thm",
                  detail: "Freely uses Classical.em (p ∨ ¬p); erased completely to 0 bytes at compile time!",
                  badge: "Erased"
                },
                {
                  id: "oo3",
                  label: "noncomputable",
                  detail: "Explicit compiler tag required whenever a data def depends on Classical.choice.",
                  badge: "Codegen Fence"
                }
              ],
              hint: "Toggle modes or click items to compare runtime and proof worlds"
            }
          },
          {
            id: "o2",
            stepBadge: "2. The 3 Axioms Dial",
            caption:
              "Dial through Lean's 3 foundational axioms — propext, Quot.sound, and Classical.choice — to see what each one unlocks.",
            durationMs: 2800,
            highlightCode: "#check @propext\n#check @Quot.sound\n#check @Classical.choice",
            leanCheck: "#check @propext\n#check @Quot.sound\n#check @Classical.choice",
            visual: {
              template: "dependent-dial",
              title: "Lean's 3 Standard Axioms",
              signature: "propext · Quot.sound · Classical.choice",
              inputParam: "axiom",
              promptHint: "Dial one of Lean's 3 foundational axioms:",
              cases: [
                {
                  id: "oa1",
                  inputValue: "propext",
                  inputBadge: "Axiom 1",
                  resultingType: "(a ↔ b) → a = b",
                  sampleOutput: "Prop equality",
                  note: "Logically equivalent propositions are genuinely equal (rewritable with rw!).",
                  role: "proof",
                  selected: true
                },
                {
                  id: "oa2",
                  inputValue: "Quot",
                  inputBadge: "Axiom 2",
                  resultingType: "Quot.sound",
                  sampleOutput: "Proves funext!",
                  note: "Equates quotient classes — and remarkably derives function extensionality!",
                  role: "type"
                },
                {
                  id: "oa3",
                  inputValue: "choice",
                  inputBadge: "Axiom 3",
                  resultingType: "Nonempty α → α",
                  sampleOutput: "Derives em!",
                  note: "Picks an element from any nonempty type; compiler guards it via noncomputable.",
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Codegen Gate",
            caption:
              "Scan three declarations at Lean's code-generation boundary: executable def passes to C, classical theorem erases cleanly, and unannotated choice is blocked!",
            durationMs: 2800,
            highlightCode: "def fastSquareOop (n : Nat) : Nat := n * n\nexample : fastSquareOop 3 = 9 := rfl",
            leanCheck: "def fastSquareOop (n : Nat) : Nat := n * n\nexample : fastSquareOop 3 = 9 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Native Codegen Gate",
              gateRule: "Emit C only for computable defs; require noncomputable if Classical.choice is used",
              scannerLabel: "Codegen Guard",
              visitors: [
                {
                  id: "cg1",
                  name: "fastSquareOop",
                  badge: "Computable",
                  pass: true,
                  verdict: "Compiled",
                  reason: "Pure constructive arithmetic compiles straight to native machine code."
                },
                {
                  id: "cg2",
                  name: "em_demo_oop",
                  badge: "Prop Theorem",
                  pass: true,
                  verdict: "Erased OK",
                  reason: "Lives in Prop — verified at compile time and stripped before codegen."
                },
                {
                  id: "cg3",
                  name: "choice in def",
                  badge: "Missing Tag",
                  pass: false,
                  verdict: "Blocked",
                  reason: "Compiler demands noncomputable keyword because choice has no algorithm!"
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Constructive Core + 3 Axioms Deriving funext & em",
        takeaway:
          "Remarkably, funext is NOT a separate axiom in Lean — it is proved from Quot.sound! And by Diaconescu's theorem, propext + Quot.sound + Classical.choice derive Classical.em!",
        analogy: {
          world: "Constructive Core + 3 Axioms Deriving funext & em",
          setting:
            "Start with a purely normalizing core, then watch three tiny axioms derive both function extensionality and excluded middle.",
          icon: "notebook",
          bridge: [
            { realLife: "Quotient rule", inLean: "Quot.sound", familiar: "Derives funext!" },
            { realLife: "Diaconescu", inLean: "choice+propext", familiar: "Derives em!" },
            { realLife: "Double neg", inLean: "byContradiction", familiar: "¬¬p → p" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Core vs Derived",
            caption:
              "Toggle between Constructive Computation (closed Nat terms reduce to numerals) and Derived Classical Principles (funext and Classical.em)!",
            durationMs: 2800,
            highlightCode: "example (f g : Nat → Nat) (h : ∀ x, f x = g x) :\n  f = g := funext h",
            leanCheck: "example (f g : Nat → Nat) (h : ∀ x, f x = g x) : f = g := funext h",
            funTip: "funext is a THEOREM derived from Quot.sound — and Classical.em is derived via Diaconescu's theorem!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Constructive Core vs Axiom Derivations",
              subtitle: "Only 3 axioms needed — funext and em are theorems!",
              toggleA: "Derived Theorems",
              toggleB: "Constructive Core",
              items: [
                {
                  id: "fa1",
                  label: "funext (thm!)",
                  detail: "Proved directly from Quot.sound — equates pointwise-equal functions.",
                  badge: "From Quot",
                  active: true
                },
                {
                  id: "fa2",
                  label: "Classical.em",
                  detail: "Derived from propext + Quot.sound + Classical.choice via Diaconescu's theorem!",
                  badge: "Diaconescu"
                },
                {
                  id: "fa3",
                  label: "¬¬p → p (DNE)",
                  detail: "Immediate corollary of Classical.em giving ¬¬p → p cleanly.",
                  badge: "Classical"
                }
              ],
              hint: "Toggle modes or click lines to trace Lean's axiom derivations"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Derivation Chain",
            caption:
              "Dial through Lean's dependency chain from Quot.sound → funext → Classical.em → Classical.byContradiction!",
            durationMs: 2800,
            highlightCode: "example (p : Prop) (h : ¬¬p) : p :=\n  Classical.byContradiction (fun hnp => h hnp)",
            leanCheck: "example (p : Prop) (h : ¬¬p) : p := Classical.byContradiction (fun hnp => h hnp)",
            visual: {
              template: "dependent-dial",
              title: "Axiom Derivation Chain",
              signature: "3 Axioms → funext, em, byContradiction",
              inputParam: "step",
              promptHint: "Dial a step in Lean's derivation chain:",
              cases: [
                {
                  id: "fc1",
                  inputValue: "funext",
                  inputBadge: "Theorem",
                  resultingType: "∀ x, f x=g x→f=g",
                  sampleOutput: "[Quot.sound]",
                  note: "Derived purely from Quot.sound without needing Classical.choice!",
                  role: "type",
                  selected: true
                },
                {
                  id: "fc2",
                  inputValue: "em",
                  inputBadge: "Diaconescu",
                  resultingType: "∀ p, p ∨ ¬p",
                  sampleOutput: "[prop,ch,Quot]",
                  note: "Diaconescu derives excluded middle from choice + propext + funext.",
                  role: "proof"
                },
                {
                  id: "fc3",
                  inputValue: "¬¬p → p",
                  inputBadge: "Corollary",
                  resultingType: "byContradiction",
                  sampleOutput: "Classical QED",
                  note: "Double-negation elimination follows directly from Classical.em!",
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. funext Scale",
            caption:
              "Weigh fun x => x + 0 against fun x => 0 + x: they aren't syntactically identical, yet funext balances them cleanly!",
            durationMs: 2800,
            highlightCode: "example : (fun x : Nat => x + 0) = (fun x => 0 + x) :=\n  funext (fun x => (Nat.zero_add x).symm)",
            leanCheck: "example : (fun x : Nat => x + 0) = (fun x => 0 + x) := funext (fun x => (Nat.zero_add x).symm)",
            visual: {
              template: "balance-scale",
              title: "Function Extensionality (funext)",
              leftPan: { label: "Function f", expr: "fun x => x + 0", badge: "Nat → Nat" },
              rightPan: { label: "Function g", expr: "fun x => 0 + x", badge: "Nat → Nat" },
              initialTilt: "left",
              steps: [
                {
                  id: "fx1",
                  buttonLabel: "Pointwise check",
                  leftExpr: "x + 0 = x",
                  rightExpr: "0 + x = x",
                  tilt: "left",
                  rule: "∀ x, f x = g x",
                  note: "For every input x : Nat, both functions return x (via Nat.zero_add)."
                },
                {
                  id: "fx2",
                  buttonLabel: "Apply funext",
                  leftExpr: "fun x => x + 0",
                  rightExpr: "fun x => 0 + x",
                  tilt: "balanced",
                  rule: "funext (Quot.sound)",
                  note: "Pointwise equality lifts to true function equality f = g!"
                }
              ],
              stamp: "= funext ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Auditable 3-Axiom Foundation & Kernel Quot Reduction",
        takeaway:
          "Lean builds Quot computation (Quot.lift f h (Quot.mk r a) ≡ f a by rfl!) straight into the kernel, avoiding Coq Setoid boilerplate while auditing every theorem's axioms via #print axioms.",
        analogy: {
          world: "Auditable 3-Axiom Foundation & Kernel Quot",
          setting:
            "True quotients with definitional lift reduction beat Setoid boilerplate, and #print axioms reveals exact dependencies per theorem.",
          icon: "notebook",
          bridge: [
            { realLife: "Kernel Quot", inLean: "Quot.lift ≡ rfl", familiar: "Beats Setoids" },
            { realLife: "3-axiom TCB", inLean: "#print axioms", familiar: "Exact audit" },
            { realLife: "Local classic", inLean: "open Classical", familiar: "Scoped Decid." }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Constructive vs Classical",
            caption:
              "Toggle between Constructive Normalization (kernel Quot.lift reduces by rfl!) and Classical Extension (audited via #print axioms)!",
            durationMs: 2800,
            highlightCode: "#check @Quot.lift\n#check @Quot.sound",
            leanCheck: "#check @Quot.lift\n#check @Quot.sound",
            funTip: "Quot.lift f h (Quot.mk r a) reduces to f a definitionally by rfl right inside Lean's kernel!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Kernel Quot vs 3-Axiom Classical Audit",
              subtitle: "Every theorem's axiom footprint is transparent and auditable",
              toggleA: "3-Axiom Audit",
              toggleB: "Kernel Reduction",
              items: [
                {
                  id: "pr1",
                  label: "Quot.lift rfl",
                  detail: "Quot.lift f h (Quot.mk r a) ≡ f a holds definitionally without Setoid Proper boilerplate!",
                  badge: "By rfl!",
                  active: true
                },
                {
                  id: "pr2",
                  label: "Axiom Audit",
                  detail: "#print axioms lists the exact subset of {propext, Quot.sound, Classical.choice} used.",
                  badge: "Transparent"
                },
                {
                  id: "pr3",
                  label: "open Classical",
                  detail: "Locally activates Decidable instances for all Props inside a section without global pollution.",
                  badge: "Scoped"
                }
              ],
              hint: "Toggle modes or click rows to inspect kernel vs classical foundations"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Axiom Audit Dial",
            caption:
              "Dial through #print axioms footprints from rfl (0 axioms) to funext ([Quot.sound]) to Classical.em ([propext, Classical.choice, Quot.sound]) — verified live via #guard_msgs!",
            durationMs: 2900,
            highlightCode: "theorem em_audit_p (p : Prop) : p ∨ ¬p := Classical.em p\n#print axioms em_audit_p",
            leanCheck: "theorem em_audit_p (p : Prop) : p ∨ ¬p := Classical.em p\n/-- info: 'em_audit_p' depends on axioms: [propext, Classical.choice, Quot.sound] -/\n#guard_msgs in\n#print axioms em_audit_p",
            visual: {
              template: "dependent-dial",
              title: "#print axioms Footprint Inspector",
              signature: "Audited per theorem by Lean's kernel",
              inputParam: "theorem",
              promptHint: "Dial a theorem to inspect its exact #print axioms output:",
              cases: [
                {
                  id: "au1",
                  inputValue: "rfl",
                  inputBadge: "Pure CIC",
                  resultingType: "0 axioms",
                  sampleOutput: "0 axioms used",
                  note: "Pure constructive theorems depend on zero axioms.",
                  role: "value",
                  selected: true
                },
                {
                  id: "au2",
                  inputValue: "funext",
                  inputBadge: "Quotient",
                  resultingType: "[Quot.sound]",
                  sampleOutput: "1 axiom only",
                  note: "Uses Quot.sound without invoking Classical.choice!",
                  role: "type"
                },
                {
                  id: "au3",
                  inputValue: "em_audit",
                  inputBadge: "Classical",
                  resultingType: "[prop,ch,Quot]",
                  sampleOutput: "All 3 standard",
                  note: "Full classical logic uses exactly [propext, Classical.choice, Quot.sound].",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Prover Bridge",
            caption:
              "Compare Coq Setoids (custom Equivalence + Proper morphisms) against Lean's true kernel quotients and propext rewriting!",
            durationMs: 2700,
            highlightCode: "example (p q : Prop) (h : p ↔ q) : p = q :=\n  propext h",
            leanCheck: "example (p q : Prop) (h : p ↔ q) : p = q := propext h",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq Setoids",
              toLang: "Lean 4 Kernel Quot",
              fromCode: "Custom Equivalence + Proper rewriting boilerplate\n(* separate setoid_rewrite everywhere *)",
              toCode: "Quot r with definitional Quot.lift + Quot.sound\n-- ordinary rw works on = everywhere!",
              mappings: [
                { fromTerm: "Setoid equivalence", toTerm: "True Eq on Quot r", note: "Ordinary rw works everywhere", active: true },
                { fromTerm: "iff rewriting", toTerm: "propext : (p↔q)→p=q", note: "Logically equivalent Props are equal", active: true }
              ]
            }
          }
        ]
      }
    }
  }
];
