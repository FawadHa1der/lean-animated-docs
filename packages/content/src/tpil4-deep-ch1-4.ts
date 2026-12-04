import type { ParagraphExplanation } from "@lad/core";

/**
 * Deep & wide real-life analogy animations for TPIL4 Ch. 1–4 (Concepts #1–#19).
 * 19 verified concepts × 4 personas = 76 interactive scenes × 3 steps = 228 steps.
 */
export const TPIL4_DEEP_CH1_4: ParagraphExplanation[] = [
  /* ======================================================================== */
  /* #1. ATP vs ITP — Automated Guessing vs Step-by-Step Verification         */
  /* ======================================================================== */
  {
    id: "tpil4-intro-atp-vs-itp",
    conceptTag: "ATP vs ITP Soundness",
    summary:
      "Interactive theorem provers trade blind automated speed for kernel-checked proof objects that anyone can independently verify.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Introduction/",
      sectionId: "computers-and-theorem-proving",
      quoteExact:
        "Automated reasoning systems strive for power and efficiency, often at the expense of guaranteed soundness.",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Magic Answer Hat vs Stamped Court Transcript",
        takeaway:
          "Fast guessers shout answers you must take on faith, while Lean demands a complete step-by-step transcript checked by one tiny, un-foolable referee.",
        analogy: {
          world: "Magic Answer Hat vs Stamped Court Transcript",
          setting:
            "At the Courthouse Gate, a Magician pulls quick guesses from a hat while Lean's clerk insists on a full stamped transcript.",
          icon: "scanner",
          bridge: [
            { realLife: "Fast guesser hat", inLean: "Blind auto-solver" },
            { realLife: "Stamped transcript", inLean: "Proof object" },
            { realLife: "Tiny gate referee", inLean: "Lean kernel" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Tap each visitor at the Courthouse Gate! Claims backed by a real checkable transcript walk right in, while vague 'trust me' guesses bounce right back.",
            durationMs: 3000,
            highlightCode: "example : 2 + 2 = 4 := by decide",
            leanCheck: "example : 2 + 2 = 4 := by decide",
            funTip:
              "Even fast Lean helpers like decide and omega must hand a real stamped transcript to the tiny referee!",
            visual: {
              template: "bouncer-gate",
              title: "Courthouse Proof Gate",
              gateRule: "Every claim needs a real step-by-step transcript",
              scannerLabel: "Tiny Referee",
              visitors: [
                {
                  id: "v-decide",
                  name: "2 + 2 = 4",
                  badge: "by decide",
                  pass: true,
                  verdict: "Admitted: Stamped Transcript",
                  reason:
                    "decide builds a real checkable transcript that the tiny referee confirms line by line."
                },
                {
                  id: "v-hat",
                  name: "Magic Hat",
                  badge: "Trust Me!",
                  pass: false,
                  verdict: "Barred: Unchecked Guess",
                  reason:
                    "A black-box answer with no written steps could hide a bug — the gate never takes a guess on faith."
                },
                {
                  id: "v-omega",
                  name: "a<b → a+1≤b",
                  badge: "by omega",
                  pass: true,
                  verdict: "Cleared: Verified Receipt",
                  reason:
                    "omega works fast behind the scenes, then hands the referee a complete checkable proof."
                },
                {
                  id: "v-false",
                  name: "2 + 2 = 5",
                  badge: "Broken Claim",
                  pass: false,
                  verdict: "Denied: Invalid Math",
                  reason:
                    "No valid transcript can prove a false equation, so the referee stops it cold."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Sort Transcripts",
            caption:
              "Try dropping different answers into the Referee Stamp Slot! Real Lean proofs snap right in, while hand-wavy shortcuts bonk off the wooden slot.",
            durationMs: 2800,
            highlightCode: "example (a b : Nat) (h : a < b) : a + 1 ≤ b := by omega",
            leanCheck: "example (a b : Nat) (h : a < b) : a + 1 ≤ b := by omega",
            visual: {
              template: "shape-sorter",
              slotTitle: "Referee Stamp Slot",
              slotShape: "hex",
              slotType: "Checked Proof",
              slotHint: "Only full step-by-step transcripts fit",
              role: "proof",
              pegs: [
                {
                  id: "peg-rfl",
                  label: "rfl",
                  typeName: "Proof",
                  fits: true,
                  reaction: "Snap! Both sides match by direct calculation — stamped!",
                  selected: true
                },
                {
                  id: "peg-hat",
                  label: "Magic Hat Yes",
                  typeName: "Guess",
                  fits: false,
                  reaction: "Bonk! A fast guess without written steps cannot enter the court record!"
                },
                {
                  id: "peg-omega",
                  label: "by omega",
                  typeName: "Proof",
                  fits: true,
                  reaction: "Snap! omega hands over a real transcript for the tiny referee to verify!"
                },
                {
                  id: "peg-skip",
                  label: "Skip Check",
                  typeName: "Missing",
                  fits: false,
                  reaction: "Bonk! Skipping verification breaks the courthouse guarantee!"
                }
              ],
              promptHint: "Click any peg to test whether the tiny referee stamps it:"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Whether you write every step by hand or let a helper like decide do the legwork, BOTH land in Lean with a clean, independently checkable transcript!",
            durationMs: 2800,
            highlightCode:
              "theorem courtB3 : 10 + 15 = 25 := by decide\n#print axioms courtB3",
            leanCheck:
              "theorem courtB3 : 10 + 15 = 25 := by decide\n#print axioms courtB3",
            visual: {
              template: "balance-scale",
              title: "Hand-Written vs Helper Transcript",
              leftPan: {
                label: "Manual Proof",
                expr: "rfl",
                badge: "0 extra tricks"
              },
              rightPan: {
                label: "Helper Proof",
                expr: "by decide",
                badge: "0 extra tricks"
              },
              initialTilt: "left",
              steps: [
                {
                  id: "s1",
                  buttonLabel: "Before Check",
                  leftExpr: "rfl",
                  rightExpr: "by decide",
                  tilt: "left",
                  rule: "Both produce real proof terms",
                  note: "Helper tactics are NOT magic hats — they still build a real step-by-step transcript."
                },
                {
                  id: "s2",
                  buttonLabel: "Referee Stamps Both",
                  leftExpr: "Checked (0 ax)",
                  rightExpr: "Checked (0 ax)",
                  tilt: "balanced",
                  rule: "#print axioms shows clean proof",
                  note: "The tiny referee checks both transcripts with the exact same strict standard!"
                }
              ],
              stamp: "✓ Zero Shortcuts"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Black-Box Linter vs Signed Reproducible Build",
        takeaway:
          "Automated provers behave like complex heuristic analyzers you must trust wholesale, while Lean emits a replayable proof artifact verified by a tiny trusted kernel.",
        analogy: {
          world: "Heuristic Linter vs Signed Build Attestation",
          setting:
            "Your CI pipeline stops trusting opaque 'green checkmarks' and demands a cryptographically verifiable build proof inspected by a tiny verifier.",
          icon: "scanner",
          bridge: [
            {
              realLife: "Opaque analyzer",
              inLean: "ATP solver",
              familiar: "Black-box linter"
            },
            {
              realLife: "Signed artifact",
              inLean: "Proof object",
              familiar: "Build attestation"
            },
            {
              realLife: "Minimal verifier",
              inLean: "Lean kernel",
              familiar: "Tiny TCB checker"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Core Mental Model",
            caption:
              "Inspect each CI artifact at the Minimal Verifier Gate! Lean automation like omega is allowed ONLY because it outputs a kernel-verified proof object.",
            durationMs: 3000,
            highlightCode: "example (a b : Nat) (h : a < b) : a + 1 ≤ b := by omega",
            leanCheck: "example (a b : Nat) (h : a < b) : a + 1 ≤ b := by omega",
            funTip:
              "Lean separates untrusted proof search from the tiny trusted verifier — like separating a compiler from a tiny bytecode verifier!",
            visual: {
              template: "bouncer-gate",
              title: "CI Minimal Verifier Gate",
              gateRule: "Reject unverified flags; accept replayable proof objects",
              scannerLabel: "Kernel Verifier",
              visitors: [
                {
                  id: "o-term",
                  name: "And.intro term",
                  badge: "Explicit Term",
                  pass: true,
                  verdict: "Admitted: Replayable Proof",
                  reason:
                    "An explicit proof term checks directly in the minimal kernel with zero hidden heuristics."
                },
                {
                  id: "o-linter",
                  name: "Static Linter",
                  badge: "Exit Code 0",
                  pass: false,
                  verdict: "Refused: Unverified Flag",
                  reason:
                    "A complex analyzer returning true with no proof trace can silently harbor soundness bugs."
                },
                {
                  id: "o-omega",
                  name: "omega Output",
                  badge: "Checked Term",
                  pass: true,
                  verdict: "Cleared: Audited Object",
                  reason:
                    "Even automated tactics must emit a concrete proof object that the tiny kernel re-checks."
                },
                {
                  id: "o-cast",
                  name: "unsafeCast",
                  badge: "Bypass Rule",
                  pass: false,
                  verdict: "Blocked: Trust Violation",
                  reason:
                    "Bypassing type verification breaks the end-to-end soundness contract."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Artifact Sorter",
            caption:
              "Sort candidate CI deliverables into the Kernel-Audited slot to see why explicit proof objects can even be exported to external checkers.",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := And.intro hq hp",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := And.intro hq hp",
            visual: {
              template: "shape-sorter",
              slotTitle: "Audited Release Slot",
              slotShape: "diamond",
              slotType: "Kernel Proof Obj",
              slotHint: "Replayable, zero-trust proof artifacts",
              role: "proof",
              pegs: [
                {
                  id: "op1",
                  label: "And.intro",
                  typeName: "Proof Term",
                  fits: true,
                  reaction: "Accepted! Pure proof object ready for independent re-checking.",
                  selected: true
                },
                {
                  id: "op2",
                  label: "by decide",
                  typeName: "Proof Term",
                  fits: true,
                  reaction: "Accepted! Automation emits a verified term, not just a boolean!"
                },
                {
                  id: "op3",
                  label: "Lint Green",
                  typeName: "Heuristic",
                  fits: false,
                  reaction: "Rejected! A green log with no proof artifact cannot be audited."
                }
              ],
              promptHint: "Test which CI outputs pass the minimal kernel gate:"
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare trusting a million-line static analyzer against Lean's theorem + #print axioms audit trail.",
            durationMs: 2800,
            highlightCode:
              "theorem buildAuditO3 : 10 + 15 = 25 := by decide\n#print axioms buildAuditO3",
            leanCheck:
              "theorem buildAuditO3 : 10 + 15 = 25 := by decide\n#print axioms buildAuditO3",
            visual: {
              template: "mental-bridge",
              fromLang: "CI / Static Analysis",
              toLang: "Lean 4 ITP",
              fromCode: "// Complex analyzer returns OK\nassert(linter.check(src) == true);",
              toCode: "theorem buildAuditO3 : 10 + 15 = 25 := by decide\n#print axioms buildAuditO3",
              mappings: [
                {
                  fromTerm: "Opaque analyzer",
                  toTerm: "ATP / SMT oracle",
                  note: "Fast search, but bugs in the solver can silently accept false claims.",
                  active: true
                },
                {
                  fromTerm: "Signed attestation",
                  toTerm: "Proof object",
                  note: "Complete term checkable by external tools.",
                  active: true
                },
                {
                  fromTerm: "Dependency audit",
                  toTerm: "#print axioms",
                  note: "Lists every foundational axiom used by a theorem."
                }
              ],
              insightBanner:
                "ITP = interactive effort upfront in exchange for a small, independently auditable trust core."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Unverified SMT Oracle vs LCF Proof-Producing Kernel",
        takeaway:
          "In the LCF tradition, tactics and search engines are untrusted metaprograms; soundness rests solely on a tiny kernel checking fully elaborated proof terms.",
        analogy: {
          world: "Untrusted Oracle vs LCF Proof-Term Checker",
          setting:
            "Search tactics propose candidate typed ASTs, while the tiny LCF kernel refuses everything that fails strict type checking.",
          icon: "toybox",
          bridge: [
            {
              realLife: "Untrusted oracle",
              inLean: "Raw SMT solver",
              familiar: "No proof object"
            },
            {
              realLife: "Elaborated AST",
              inLean: "Proof term",
              familiar: "LCF kernel term"
            },
            {
              realLife: "Axiom audit",
              inLean: "#print axioms",
              familiar: "TCB inspection"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Audit candidate verdicts at the LCF Kernel Gate! Tactics like decide and omega succeed only when the term they elaborate actually type-checks in the kernel.",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := And.intro hq hp",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := And.intro hq hp",
            funTip:
              "Even a buggy tactic in Lean can NEVER prove False — the tiny kernel rejects any ill-typed term it emits!",
            visual: {
              template: "bouncer-gate",
              title: "LCF Kernel Soundness Gate",
              gateRule: "Untrusted search may propose; only typed kernel terms enter",
              scannerLabel: "LCF Kernel",
              visitors: [
                {
                  id: "f-term",
                  name: "And.intro term",
                  badge: "Typed AST",
                  pass: true,
                  verdict: "Admitted: Well-Typed Term",
                  reason:
                    "Constructs a pure λ-calculus proof term verified directly against the foundational rules."
                },
                {
                  id: "f-smt",
                  name: "Raw SMT unsat",
                  badge: "No Proof Term",
                  pass: false,
                  verdict: "Refused: Uncertified Oracle",
                  reason:
                    "Without proof reconstruction, trusting a large C++ solver expands the TCB massively."
                },
                {
                  id: "f-decide",
                  name: "by decide",
                  badge: "Reconstructed",
                  pass: true,
                  verdict: "Cleared: Kernel Checked",
                  reason:
                    "Elaborates to a kernel-verified decision proof with zero unverified axioms."
                },
                {
                  id: "f-sorry",
                  name: "sorry stub",
                  badge: "sorryAx Taint",
                  pass: false,
                  verdict: "Blocked: Axiom Escape",
                  reason:
                    "sorry injects sorryAx, immediately flagged by #print axioms."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. LCF Sorter",
            caption:
              "Sort terms into the Kernel-Checked Proof slot — notice that Lean combines interactive search with strict proof-object construction.",
            durationMs: 2800,
            highlightCode: "example (a b : Nat) (h : a < b) : a + 1 ≤ b := by omega",
            leanCheck: "example (a b : Nat) (h : a < b) : a + 1 ≤ b := by omega",
            visual: {
              template: "shape-sorter",
              slotTitle: "Kernel AST Slot",
              slotShape: "hex",
              slotType: "Elaborated Proof",
              slotHint: "Must pass kernel type checker",
              role: "proof",
              pegs: [
                {
                  id: "fp1",
                  label: "rfl",
                  typeName: "Eq.refl",
                  fits: true,
                  reaction: "Type-checks! Pure conversion proof with zero axioms.",
                  selected: true
                },
                {
                  id: "fp2",
                  label: "by omega",
                  typeName: "Kernel Term",
                  fits: true,
                  reaction: "Type-checks! Linear arithmetic search reconstructed into a kernel term."
                },
                {
                  id: "fp3",
                  label: "SAT says yes",
                  typeName: "Unchecked",
                  fits: false,
                  reaction: "Rejected! No proof term exists for the kernel to inspect."
                }
              ],
              promptHint: "Drop each proof strategy into the LCF kernel slot:"
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Side-by-side: untrusted search programs vs the small, auditable kernel verifying exported proof terms.",
            durationMs: 2800,
            highlightCode:
              "theorem lcfAuditF3 : 10 + 15 = 25 := by decide\n#print axioms lcfAuditF3",
            leanCheck:
              "theorem lcfAuditF3 : 10 + 15 = 25 := by decide\n#print axioms lcfAuditF3",
            visual: {
              template: "curry-howard",
              leftTitle: "Automated Reasoning (ATP)",
              rightTitle: "Interactive Proving (Lean ITP)",
              bridgeLabel: "Soundness Trade-Off",
              unified: false,
              rows: [
                {
                  leftCode: "SAT / SMT Search",
                  leftLabel: "Push-button speed",
                  rightCode: "Tactics + Terms",
                  rightLabel: "Guided deep proofs",
                  active: true
                },
                {
                  leftCode: "Huge C++ Engine",
                  leftLabel: "Large trust base",
                  rightCode: "Tiny Kernel + AST",
                  rightLabel: "Exportable proof object",
                  active: true
                },
                {
                  leftCode: "Answer: unsat",
                  leftLabel: "Hard to double-check",
                  rightCode: "#print axioms",
                  rightLabel: "Exact axiom audit"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Z3/Vampire TCB vs the de Bruijn Criterion",
        takeaway:
          "Lean satisfies the de Bruijn criterion: every inference reduces to a fully elaborated proof term re-checked by a small kernel and exportable to external checkers.",
        analogy: {
          world: "Black-Box Solver TCB vs de Bruijn Criterion",
          setting:
            "Every tactic invocation is untrusted elaboration; only proof terms surviving kernel type-checking and axiom inspection earn acceptance.",
          icon: "scanner",
          bridge: [
            {
              realLife: "Large solver TCB",
              inLean: "ATP (Z3/Vampire)",
              familiar: "Unchecked C++ core"
            },
            {
              realLife: "Small checker",
              inLean: "de Bruijn kernel",
              familiar: "Exportable proof term"
            },
            {
              realLife: "Axiom audit",
              inLean: "#print axioms",
              familiar: "Coq Print Assumptions"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Kernel Gate",
            caption:
              "Evaluate trust boundaries at the de Bruijn Gate! Lean's omega and decide remain inside the de Bruijn boundary because they emit checkable kernel terms.",
            durationMs: 3000,
            highlightCode:
              "theorem dbAuditP1 : 10 + 15 = 25 := by decide\n#print axioms dbAuditP1",
            leanCheck:
              "theorem dbAuditP1 : 10 + 15 = 25 := by decide\n#print axioms dbAuditP1",
            funTip:
              "#print axioms works just like Coq's Print Assumptions — run it anytime to verify zero sorryAx or rogue axioms!",
            visual: {
              template: "bouncer-gate",
              title: "de Bruijn Trust Boundary",
              gateRule: "Accept only kernel-checked, exportable proof objects",
              scannerLabel: "de Bruijn Gate",
              visitors: [
                {
                  id: "p-omega",
                  name: "omega Term",
                  badge: "0 Extra Axioms",
                  pass: true,
                  verdict: "Admitted: de Bruijn Clean",
                  reason:
                    "Proof term checked independently by Lean's kernel and exportable to external verifiers."
                },
                {
                  id: "p-z3",
                  name: "Raw Z3 unsat",
                  badge: "No Reconstruct",
                  pass: false,
                  verdict: "Barred: Unchecked TCB",
                  reason:
                    "Accepting an unverified SMT verdict puts hundreds of thousands of C++ lines into your TCB."
                },
                {
                  id: "p-term",
                  name: "And.intro term",
                  badge: "Pure CIC Term",
                  pass: true,
                  verdict: "Cleared: Pure Kernel Term",
                  reason:
                    "Direct CIC proof object requiring zero axioms beyond core type theory."
                },
                {
                  id: "p-sorry",
                  name: "sorryAx Proof",
                  badge: "Axiom Taint",
                  pass: false,
                  verdict: "Denied: Unsound Axiom",
                  reason:
                    "sorryAx is flagged immediately by #print axioms and external kernel checkers."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Prover Bridge",
            caption:
              "Contrast ATP black-box trust with ITP proof reconstruction — Lean's tactics play the role of untrusted proof producers checked by a minimal kernel.",
            durationMs: 2800,
            highlightCode: "example (a b : Nat) (h : a < b) : a + 1 ≤ b := by omega",
            leanCheck: "example (a b : Nat) (h : a < b) : a + 1 ≤ b := by omega",
            visual: {
              template: "mental-bridge",
              fromLang: "ATP / Coq / Isabelle",
              toLang: "Lean 4 Kernel",
              fromCode: "(* Coq: Print Assumptions thm. *)\n(* Z3:  (check-sat) -> unsat   *)",
              toCode: "theorem dbAuditP2 : 2 + 2 = 4 := by decide\n#print axioms dbAuditP2",
              mappings: [
                {
                  fromTerm: "ATP (Vampire / Z3)",
                  toTerm: "Untrusted search",
                  note: "High automation, but unverified unless reconstructed into proof objects.",
                  active: true
                },
                {
                  fromTerm: "Coq Print Assumptions",
                  toTerm: "#print axioms",
                  note: "Audits exact foundational dependencies (propext, Quot.sound, Classical.choice).",
                  active: true
                },
                {
                  fromTerm: "Independent checker",
                  toTerm: "Exported proof term",
                  note: "External Lean kernels (lean4checker, nanoda) can replay every theorem."
                }
              ],
              insightBanner:
                "Lean meets the de Bruijn criterion: tactics search freely, while only kernel-verified terms become theorems."
            }
          },
          {
            id: "p3",
            stepBadge: "3. Audit Sorter",
            caption:
              "Filter proof certificates by de Bruijn compliance — pure terms and standard axioms pass; unchecked oracles and sorryAx bonk.",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := And.intro hq hp",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := And.intro hq hp",
            visual: {
              template: "shape-sorter",
              slotTitle: "de Bruijn Audit Slot",
              slotShape: "hex",
              slotType: "Exportable Term",
              slotHint: "Must survive independent kernel replay",
              role: "proof",
              pegs: [
                {
                  id: "pp1",
                  label: "0 axioms term",
                  typeName: "Pure CIC",
                  fits: true,
                  reaction: "Verified! Pure constructive proof object with empty axiom set.",
                  selected: true
                },
                {
                  id: "pp2",
                  label: "by omega",
                  typeName: "Reconstructed",
                  fits: true,
                  reaction: "Verified! Automation emits a complete kernel-checked proof term."
                },
                {
                  id: "pp3",
                  label: "sorryAx",
                  typeName: "Unsound",
                  fits: false,
                  reaction: "Rejected! #print axioms flags sorryAx as an unproven hole."
                },
                {
                  id: "pp4",
                  label: "Raw Oracle",
                  typeName: "Unchecked",
                  fits: false,
                  reaction: "Rejected! Violates the de Bruijn criterion — no exportable proof term."
                }
              ],
              promptHint: "Test which certificates satisfy the de Bruijn criterion:"
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #2. 4-in-1 Lean — Program, Specification, Proof & Custom Shortcut        */
  /* ======================================================================== */
  {
    id: "tpil4-intro-program-and-prover",
    conceptTag: "Program · Spec · Proof · Macro",
    summary:
      "Lean unifies a runnable programming language, a formal specification logic, a proof checker, and its own extensible syntax system in one language.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Introduction/",
      sectionId: "computers-and-theorem-proving",
      quoteExact:
        "Lean's underlying logic has a computational interpretation, and Lean can be viewed equally well as a programming language.",
      fallbackIndex: 5
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The 4-in-1 Swiss-Army Kitchen",
        takeaway:
          "One Lean file lets you cook a runnable program, state a safety promise, prove it forever, and even build your own custom kitchen shortcut!",
        analogy: {
          world: "The 4-in-1 Swiss-Army Kitchen",
          setting:
            "Instead of four separate shops that get out of sync, one Lean kitchen cooks the dish, checks the safety promise, and invents custom shortcut buttons.",
          icon: "kitchen",
          bridge: [
            { realLife: "Cook the meal", inLean: "def doubleB" },
            { realLife: "Safety promise", inLean: "theorem spec" },
            { realLife: "Shortcut button", inLean: "twice!(7)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Click each station in the Swiss-Army Kitchen! First we write a real runnable function doubleB, then we prove it always equals 2 × n, then we invent a shortcut button twice!(7)!",
            durationMs: 3000,
            highlightCode:
              "def doubleB1 (n : Nat) : Nat := n + n\ntheorem doubleB1_spec (n : Nat) : doubleB1 n = 2 * n := by\n  unfold doubleB1; omega",
            leanCheck:
              "def doubleB1 (n : Nat) : Nat := n + n\ntheorem doubleB1_spec (n : Nat) : doubleB1 n = 2 * n := by\n  unfold doubleB1\n  omega",
            funTip:
              "Because the code and its proof live in the exact same language, your safety promise can never drift out of date!",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "One Kitchen, Four Superpowers",
              stations: [
                {
                  id: "st-code",
                  label: "1. Cook Code",
                  item: "def doubleB",
                  status: "ok",
                  note: "Write an actual runnable program: doubleB 7 computes 14!"
                },
                {
                  id: "st-proof",
                  label: "2. Prove Rule",
                  item: "doubleB = 2n",
                  status: "ok",
                  note: "Prove right below the code that doubleB n always equals 2 × n for EVERY number!"
                },
                {
                  id: "st-short",
                  label: "3. Add Button",
                  item: "twice!(7)",
                  status: "ok",
                  note: "Invent your own custom Lean shorthand right inside the same file!"
                }
              ],
              interactiveStep: 0,
              hint: "Click each kitchen station to step through all superpowers in one file:"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Switch Hats",
            caption:
              "Turn the Kitchen Hat Dial to see how the exact same Lean workspace switches smoothly from running numbers to checking promises to expanding shortcuts!",
            durationMs: 2800,
            highlightCode: "#eval doubleB2 7  -- 14",
            leanCheck:
              "def doubleB2 (n : Nat) : Nat := n + n\n#eval doubleB2 7\nexample : doubleB2 7 = 14 := rfl",
            visual: {
              template: "dependent-dial",
              title: "Swiss-Army Kitchen Hat Dial",
              signature: "One Lean File → Four Roles",
              inputParam: "Kitchen Hat",
              promptHint: "Turn the dial to pick a Lean superpower:",
              cases: [
                {
                  id: "hat-prog",
                  inputValue: "Program",
                  inputBadge: "def",
                  resultingType: "Nat → Nat",
                  sampleOutput: "doubleB 7 = 14",
                  note: "Runs like a fast modern programming language!",
                  role: "value",
                  selected: true
                },
                {
                  id: "hat-spec",
                  inputValue: "Promise",
                  inputBadge: "Prop",
                  resultingType: "doubleB n = 2n",
                  sampleOutput: "For every Nat",
                  note: "States exact mathematical promises about your own code!",
                  role: "prop"
                },
                {
                  id: "hat-proof",
                  inputValue: "Proof",
                  inputBadge: "theorem",
                  resultingType: "Checked Proof",
                  sampleOutput: "by omega",
                  note: "Verifies the promise for infinitely many inputs at once!",
                  role: "proof"
                },
                {
                  id: "hat-btn",
                  inputValue: "Shortcut",
                  inputBadge: "twice!",
                  resultingType: "Custom Syntax",
                  sampleOutput: "twice!(7) → 14",
                  note: "Builds your own reusable syntax gadgets right inside Lean!",
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Test our brand-new twice!(n) shortcut machine! Drop any number coin in and Lean expands your custom button into doubleB3 and computes the result cleanly.",
            durationMs: 2800,
            highlightCode:
              "section\nlocal macro \"twice!(\" x:term \")\" : term => `(doubleB3 $x)\nexample : twice!(7) = 14 := rfl\nend",
            leanCheck:
              "def doubleB3 (n : Nat) : Nat := n + n\nsection TwiceB3\nlocal macro \"twice!(\" x:term \")\" : term => `(doubleB3 $x)\nexample : twice!(0) = 0 := rfl\nexample : twice!(4) = 8 := rfl\nexample : twice!(7) = 14 := rfl\nend TwiceB3",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "Custom twice!(n) Shortcut Machine",
              machineLabel: "twice!(n) → doubleB n",
              slots: [
                {
                  id: "s0",
                  coinLabel: "0",
                  coinType: "Nat",
                  outputLabel: "0",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "twice!(0) expands to doubleB 0 and computes 0!"
                },
                {
                  id: "s4",
                  coinLabel: "4",
                  coinType: "Nat",
                  outputLabel: "8",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "twice!(4) expands to doubleB 4 and computes 8!"
                },
                {
                  id: "s7",
                  coinLabel: "7",
                  coinType: "Nat",
                  outputLabel: "14",
                  outputType: "Nat",
                  chuteShape: "gem",
                  note: "twice!(7) expands to doubleB 7 = 14 — verified by rfl!"
                }
              ],
              activeSlot: 2,
              hint: "Insert a number coin into your custom Lean shortcut button:"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Zero-Drift Single-Language Stack (Code + Spec + Plugin)",
        takeaway:
          "Instead of juggling Java + TLA+ + JUnit + annotation processors that drift apart, Lean runs your implementation, checks your spec, and hosts macros in one unified language.",
        analogy: {
          world: "Zero-Drift Single-Language Engineering Stack",
          setting:
            "Production code, formal contract proofs, and compiler extensions live in one repo with one AST — zero spec drift ever.",
          icon: "kitchen",
          bridge: [
            {
              realLife: "Runnable code",
              inLean: "def doubleO",
              familiar: "Java/TS method"
            },
            {
              realLife: "Formal spec",
              inLean: "theorem spec",
              familiar: "No TLA+ drift"
            },
            {
              realLife: "Compiler plugin",
              inLean: "local macro",
              familiar: "Zero external plugin"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Lab",
            caption:
              "Click through all three engineering stages inside ONE Lean module: runnable implementation, machine-checked contract, and scoped syntax macro.",
            durationMs: 3000,
            highlightCode:
              "def doubleO1 (n : Nat) : Nat := n + n\ntheorem doubleO1_spec (n : Nat) : doubleO1 n = 2 * n := by\n  unfold doubleO1; omega",
            leanCheck:
              "def doubleO1 (n : Nat) : Nat := n + n\ntheorem doubleO1_spec (n : Nat) : doubleO1 n = 2 * n := by\n  unfold doubleO1\n  omega",
            funTip:
              "If you edit doubleO1 to n + 1 by mistake, doubleO1_spec refuses to compile immediately — zero spec drift!",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "Single-AST Code + Contract + DSL",
              stations: [
                {
                  id: "os1",
                  label: "1. Impl",
                  item: "def doubleO",
                  status: "ok",
                  note: "Compiles to native code via Lean's runtime with exact semantics."
                },
                {
                  id: "os2",
                  label: "2. Contract",
                  item: "theorem spec",
                  status: "ok",
                  note: "Proves doubleO n = 2 × n for all Nat — stronger than any finite unit test suite."
                },
                {
                  id: "os3",
                  label: "3. Macro DSL",
                  item: "local macro",
                  status: "ok",
                  note: "Extends syntax cleanly in Lean itself without a separate compiler plugin repo."
                }
              ],
              interactiveStep: 0,
              hint: "Click each stage to trace how one file replaces four disconnected tools:"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Role Dial",
            caption:
              "Spin the Lean Compiler Role Dial to see how def, theorem, local macro, and #eval interoperate seamlessly.",
            durationMs: 2800,
            highlightCode:
              "section TwiceO2\nlocal macro \"twice!(\" x:term \")\" : term => `(doubleO2 $x)\nexample : twice!(7) = 14 := rfl\nend TwiceO2",
            leanCheck:
              "def doubleO2 (n : Nat) : Nat := n + n\nsection TwiceO2\nlocal macro \"twice!(\" x:term \")\" : term => `(doubleO2 $x)\nexample : twice!(7) = 14 := rfl\nend TwiceO2",
            visual: {
              template: "dependent-dial",
              title: "Single-Language Compiler Roles",
              signature: "Lean 4 Unified Core",
              inputParam: "Artifact Role",
              promptHint: "Dial a role to inspect what Lean builds from one source file:",
              cases: [
                {
                  id: "r-def",
                  inputValue: "def",
                  inputBadge: "Runtime",
                  resultingType: "Executable Fn",
                  sampleOutput: "doubleO 7 → 14",
                  note: "Compiles to efficient executable code you can #eval or ship.",
                  role: "value",
                  selected: true
                },
                {
                  id: "r-thm",
                  inputValue: "theorem",
                  inputBadge: "Contract",
                  resultingType: "Erased Proof",
                  sampleOutput: "0 runtime cost",
                  note: "Verified at compile time against the real def — stripped from binary.",
                  role: "proof"
                },
                {
                  id: "r-mac",
                  inputValue: "macro",
                  inputBadge: "Metaprog",
                  resultingType: "Syntax Ext",
                  sampleOutput: "twice!(7)",
                  note: "Scoped metaprogramming directly in Lean — no annotation processor jar!",
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare a traditional four-tool enterprise stack against Lean 4's unified implementation + proof + macro pipeline.",
            durationMs: 2800,
            highlightCode: "def doubleO3 (n : Nat) : Nat := n + n\n#eval doubleO3 12",
            leanCheck:
              "def doubleO3 (n : Nat) : Nat := n + n\n#eval doubleO3 12\nexample : doubleO3 12 = 24 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Split OOP Tooling",
              toLang: "Lean 4 Unified",
              fromCode: "Java impl + TLA+ spec\n+ JUnit tests + Compiler Plugin",
              toCode: "def doubleO (n : Nat) := n + n\ntheorem spec : doubleO n = 2 * n\nlocal macro \"twice!(\" x \")\" => ...",
              mappings: [
                {
                  fromTerm: "Java/TS method",
                  toTerm: "def doubleO",
                  note: "Executable function with precise formal semantics.",
                  active: true
                },
                {
                  fromTerm: "External TLA+ / tests",
                  toTerm: "theorem spec",
                  note: "Proved directly against doubleO — impossible to go stale.",
                  active: true
                },
                {
                  fromTerm: "Babel / APT plugin",
                  toTerm: "local macro",
                  note: "Hygienic syntax extension authored inside Lean itself."
                }
              ],
              insightBanner:
                "Lean's computational logic makes programming, verification, and metaprogramming one coherent system."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Strict Pure FP + Dependent Specs + Self-Hosted Macros",
        takeaway:
          "Lean 4 fuses strict total functional programming, equational proof checking, and hygienic self-hosted macros without splitting into Haskell + QuickCheck + Template Haskell.",
        analogy: {
          world: "Self-Hosted Dependent FP Workshop",
          setting:
            "Pure total functions, universally quantified laws, and hygienic macro_rules all live in the same dependently typed core.",
          icon: "kitchen",
          bridge: [
            {
              realLife: "Pure function",
              inLean: "def doubleF",
              familiar: "Total strict fn"
            },
            {
              realLife: "Equational law",
              inLean: "theorem spec",
              familiar: "Checked QuickCheck"
            },
            {
              realLife: "Hygienic DSL",
              inLean: "local syntax",
              familiar: "No TH split"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Dial through Lean's four integrated layers — from pure def and #eval through universally quantified laws to hygienic local syntax/macro_rules.",
            durationMs: 3000,
            highlightCode:
              "def doubleF1 (n : Nat) : Nat := n + n\ntheorem doubleF1_spec (n : Nat) : doubleF1 n = 2 * n := by\n  unfold doubleF1; omega",
            leanCheck:
              "def doubleF1 (n : Nat) : Nat := n + n\ntheorem doubleF1_spec (n : Nat) : doubleF1 n = 2 * n := by\n  unfold doubleF1\n  omega",
            funTip:
              "Lean's hygienic macros prevent accidental variable capture automatically — no gensym plumbing needed!",
            visual: {
              template: "dependent-dial",
              title: "Unified Dependent FP Stack",
              signature: "Same Language Across All 4 Layers",
              inputParam: "Layer",
              promptHint: "Select a layer of Lean's self-hosted FP system:",
              cases: [
                {
                  id: "fp-def",
                  inputValue: "def",
                  inputBadge: "Term",
                  resultingType: "Nat → Nat",
                  sampleOutput: "doubleF 3 = 6",
                  note: "Strict pure FP with full computational evaluation.",
                  role: "value",
                  selected: true
                },
                {
                  id: "fp-law",
                  inputValue: "theorem",
                  inputBadge: "Law",
                  resultingType: "∀ n, eq law",
                  sampleOutput: "by omega",
                  note: "Replaces random property tests with universal proofs.",
                  role: "proof"
                },
                {
                  id: "fp-syn",
                  inputValue: "syntax",
                  inputBadge: "Macro",
                  resultingType: "Hygienic AST",
                  sampleOutput: "quad!(3) = 12",
                  note: "Extends the parser and elaborator inside Lean itself!",
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Unified Pipeline",
            caption:
              "Walk the pipeline from pure definition to equational theorem to local syntax/macro_rules computing quad!(3) = 12 by rfl.",
            durationMs: 2800,
            highlightCode:
              "section QuadF2\nlocal syntax \"quad!(\" term \")\" : term\nlocal macro_rules | `(quad!($x)) => `($x + $x + $x + $x)\nexample : quad!(3) = 12 := rfl\nend QuadF2",
            leanCheck:
              "section QuadF2\nlocal syntax \"quad!(\" term \")\" : term\nlocal macro_rules\n  | `(quad!($x)) => `($x + $x + $x + $x)\nexample : quad!(3) = 12 := rfl\nend QuadF2",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "Pure Def → Law → Hygienic Macro",
              stations: [
                {
                  id: "fs1",
                  label: "1. Pure Def",
                  item: "n + n",
                  status: "ok",
                  note: "Total computable expression with clear reduction semantics."
                },
                {
                  id: "fs2",
                  label: "2. Law Proof",
                  item: "∀ n, eq",
                  status: "ok",
                  note: "Equational reasoning checked directly against the real definition."
                },
                {
                  id: "fs3",
                  label: "3. Macro",
                  item: "quad!(3)",
                  status: "ok",
                  note: "Hygienic macro_rules rewrite quad!(3) into 3 + 3 + 3 + 3 = 12!"
                }
              ],
              interactiveStep: 2,
              hint: "Click any pipeline stage to inspect how syntax meets semantics:"
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Map Haskell's split ecosystem (GHC + QuickCheck + Template Haskell) onto Lean 4's unified language.",
            durationMs: 2800,
            highlightCode: "def doubleF3 (n : Nat) : Nat := n + n\nexample : doubleF3 5 = 10 := rfl",
            leanCheck:
              "def doubleF3 (n : Nat) : Nat := n + n\nexample : doubleF3 5 = 10 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell Ecosystem",
              toLang: "Lean 4",
              fromCode: "double n = n + n\n-- QuickCheck prop + TH splice",
              toCode: "def doubleF3 (n : Nat) := n + n\ntheorem spec ... := by omega\nlocal syntax \"quad!(\" term \")\" : term",
              mappings: [
                {
                  fromTerm: "Haskell fn",
                  toTerm: "def",
                  note: "Strict, total by default, compiles to fast C.",
                  active: true
                },
                {
                  fromTerm: "QuickCheck",
                  toTerm: "theorem",
                  note: "Proves properties for ALL inputs instead of sampling 100 cases.",
                  active: true
                },
                {
                  fromTerm: "Template Haskell",
                  toTerm: "local macro_rules",
                  note: "First-class hygienic syntax extensions in the same language."
                }
              ],
              insightBanner:
                "Lean 4 turns your programming language, proof assistant, and macro engine into one tool."
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Unified DTT Eliminating the Coq/OCaml Plugin Split",
        takeaway:
          "Unlike Coq's split between Gallina, Ltac, and OCaml plugins, Lean 4 is self-hosted: object code, proofs, tactics, and macros are all written in Lean.",
        analogy: {
          world: "Self-Hosted DTT Eliminating the ML Plugin Split",
          setting:
            "Object-level definitions, propositions, tactics, and elaborator macros share a single unified language and compiler.",
          icon: "kitchen",
          bridge: [
            {
              realLife: "Computable fn",
              inLean: "def",
              familiar: "No OCaml extraction"
            },
            {
              realLife: "Formal proof",
              inLean: "theorem",
              familiar: "Coq Lemma"
            },
            {
              realLife: "Native macro",
              inLean: "local macro_rules",
              familiar: "No ML plugin"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Interactive Lab",
            caption:
              "Dial through Object Fn, Prop Spec, Term Proof, and Native Macro Rule — notice you never drop out of Lean into OCaml or SML!",
            durationMs: 3000,
            highlightCode:
              "def doubleP1 (n : Nat) : Nat := n + n\ntheorem doubleP1_spec (n : Nat) : doubleP1 n = 2 * n := by\n  unfold doubleP1; omega",
            leanCheck:
              "def doubleP1 (n : Nat) : Nat := n + n\ntheorem doubleP1_spec (n : Nat) : doubleP1 n = 2 * n := by\n  unfold doubleP1\n  omega",
            funTip:
              "Lean 4's entire compiler and elaborator are written in Lean 4 itself — tactics and macros are ordinary Lean code!",
            visual: {
              template: "dependent-dial",
              title: "Self-Hosted Prover Architecture",
              signature: "Zero ML / OCaml Boundary",
              inputParam: "DTT Layer",
              promptHint: "Dial a layer to compare Lean's unified core with multi-language provers:",
              cases: [
                {
                  id: "pr-obj",
                  inputValue: "Object",
                  inputBadge: "def",
                  resultingType: "Computable Fn",
                  sampleOutput: "doubleP 7 = 14",
                  note: "Compiles natively without fragile extraction to OCaml/Haskell.",
                  role: "value",
                  selected: true
                },
                {
                  id: "pr-prop",
                  inputValue: "Prop",
                  inputBadge: "theorem",
                  resultingType: "Proof in Sort 0",
                  sampleOutput: "by omega",
                  note: "Reasons directly over the actual compiled definition.",
                  role: "proof"
                },
                {
                  id: "pr-meta",
                  inputValue: "Meta",
                  inputBadge: "macro",
                  resultingType: "Self-Hosted Ext",
                  sampleOutput: "quad!(3) = 12",
                  note: "Syntax and automation extensions written directly in Lean!",
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Pipeline View",
            caption:
              "Trace a self-contained module defining a computable function, its theorem, and a hygienic local macro inside one elaborator.",
            durationMs: 2800,
            highlightCode:
              "section QuadP2\nlocal syntax \"quad!(\" term \")\" : term\nlocal macro_rules | `(quad!($x)) => `($x + $x + $x + $x)\nexample : quad!(3) = 12 := rfl\nend QuadP2",
            leanCheck:
              "section QuadP2\nlocal syntax \"quad!(\" term \")\" : term\nlocal macro_rules\n  | `(quad!($x)) => `($x + $x + $x + $x)\nexample : quad!(3) = 12 := rfl\nend QuadP2",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "Single-Elaborator Pipeline",
              stations: [
                {
                  id: "ps1",
                  label: "1. Object",
                  item: "def doubleP",
                  status: "ok",
                  note: "Lives in Type with computational reduction and native compilation."
                },
                {
                  id: "ps2",
                  label: "2. Logic",
                  item: "theorem spec",
                  status: "ok",
                  note: "Lives in Prop (Sort 0), verified by the exact same kernel."
                },
                {
                  id: "ps3",
                  label: "3. Meta",
                  item: "macro_rules",
                  status: "ok",
                  note: "Extends Lean's parser and elaborator without leaving Lean."
                }
              ],
              interactiveStep: 1,
              hint: "Inspect how object code, logic, and metaprogramming share one pipeline:"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Prover Bridge",
            caption:
              "Compare Coq's three-language stack (Gallina + Ltac2 + OCaml) with Lean 4's unified self-hosted architecture.",
            durationMs: 2800,
            highlightCode:
              "def doubleP3 (n : Nat) : Nat := n + n\nexample : doubleP3 6 = 12 := rfl",
            leanCheck:
              "def doubleP3 (n : Nat) : Nat := n + n\nexample : doubleP3 6 = 12 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq / Isabelle Split",
              toLang: "Lean 4 Self-Hosted",
              fromCode: "Gallina (terms) + Ltac2 (tactics)\n+ OCaml / SML (compiler plugins)",
              toCode: "Lean 4: def + theorem\n+ tactic + local macro_rules",
              mappings: [
                {
                  fromTerm: "Gallina + Extraction",
                  toTerm: "Native Lean def",
                  note: "Run and prove properties of the same executable code.",
                  active: true
                },
                {
                  fromTerm: "Ltac / Eisbach",
                  toTerm: "Lean tactic / macro",
                  note: "Typed, hygienic metaprogramming in the host language.",
                  active: true
                },
                {
                  fromTerm: "OCaml / ML plugin",
                  toTerm: "Lean MetaM",
                  note: "Extend Lean's elaborator directly in Lean itself."
                }
              ],
              insightBanner:
                "Lean 4 collapses language, logic, and metaprogramming into one self-hosted dependent type theory."
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #3. Currying & Partial Application (Right-Associative Arrows)            */
  /* ======================================================================== */
  {
    id: "tpil4-dtt-currying-partial-apply",
    conceptTag: "Currying & Partial Apply",
    summary:
      "Function arrows associate to the right (Nat → (Nat → Nat)), so giving Nat.add just one input returns a ready-to-use Nat → Nat mini-machine.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Dependent-Type-Theory/",
      sectionId: "simple-type-theory",
      quoteExact:
        "when writing type expressions, arrows associate to the right; for example, the type of Nat.add is Nat → Nat → Nat",
      quotePrefix: "(e.g., Nat.succ 2). Second,",
      fallbackIndex: 7
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Two-Stage Coffee Machine (Pre-Load +3!)",
        takeaway:
          "Nat → Nat → Nat means a machine that takes ONE number and hands you a brand-new mini-machine waiting for the second number!",
        analogy: {
          world: "Two-Stage Vending Machine",
          setting:
            "Drop your first number coin into Nat.add, and instead of a final answer, a pre-loaded mini-machine pops down the chute ready for coin #2!",
          icon: "vending",
          bridge: [
            { realLife: "Two-stage machine", inLean: "Nat → Nat → Nat" },
            { realLife: "Pre-load coin #1", inLean: "Nat.add 3" },
            { realLife: "Mini-machine out", inLean: "Nat → Nat" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Tap a first coin (3, 10, or 0) to drop into Nat.add! Watch a pre-loaded mini-machine slide down the chute, already remembering your first number!",
            durationMs: 3000,
            highlightCode: "def addThreeB1 : Nat → Nat := Nat.add 3",
            leanCheck:
              "def addThreeB1 : Nat → Nat := Nat.add 3\n#check addThreeB1",
            funTip:
              "Feeding just ONE number into Nat.add builds a brand-new mini-machine waiting for the second number!",
            visual: {
              template: "vending-machine",
              mode: "curry",
              title: "Pre-Load Nat.add With One Coin!",
              machineLabel: "Nat.add : Nat→Nat→Nat",
              slots: [
                {
                  id: "c3",
                  coinLabel: "3",
                  coinType: "Nat",
                  outputLabel: "add 3",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "Drops a ready-made '+3' mini-machine! Feed it 4 later to get 7."
                },
                {
                  id: "c10",
                  coinLabel: "10",
                  coinType: "Nat",
                  outputLabel: "add 10",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "Drops a '+10' mini-machine! Feed it 5 later to get 15."
                },
                {
                  id: "c0",
                  coinLabel: "0",
                  coinType: "Nat",
                  outputLabel: "add 0",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "Drops a '+0' mini-machine that leaves any second number unchanged."
                }
              ],
              activeSlot: 0,
              hint: "Click a coin to pre-load Nat.add and dispense a mini-machine:"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Use Mini-Machine",
            caption:
              "Now try feeding second numbers into your pre-loaded addThree mini-machine! Every coin you click gets +3 added immediately.",
            durationMs: 2800,
            highlightCode: "example : (Nat.add 3) 4 = 7 := rfl",
            leanCheck:
              "def addThreeB2 : Nat → Nat := Nat.add 3\nexample : addThreeB2 0 = 3 := rfl\nexample : addThreeB2 4 = 7 := rfl\nexample : addThreeB2 9 = 12 := rfl",
            visual: {
              template: "function-pipe",
              machineName: "addThree (Nat.add 3)",
              machineSignature: "Nat → Nat",
              input: { label: "4", type: "Nat", stage: "inside" },
              stages: [
                { label: "Saved 3", sublabel: "Pre-loaded!", active: true, role: "type" },
                { label: "Add input", sublabel: "3 + n", active: true, role: "value" }
              ],
              output: { label: "7", type: "Nat", visible: true, role: "value" },
              nestedMachineNote: "Nat.add 3 4 means (Nat.add 3) 4!",
              interactiveInputs: [
                { label: "0", result: "3", note: "addThree 0 = 3" },
                { label: "4", result: "7", note: "addThree 4 = 7" },
                { label: "9", result: "12", note: "addThree 9 = 12" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Lean groups arrows from the right automatically, so Nat → Nat → Nat and Nat → (Nat → Nat) are the exact same type on the balance scale!",
            durationMs: 2800,
            highlightCode: "example : (Nat → Nat → Nat) = (Nat → (Nat → Nat)) := rfl",
            leanCheck: "example : (Nat → Nat → Nat) = (Nat → (Nat → Nat)) := rfl",
            visual: {
              template: "balance-scale",
              title: "Right-Grouped Arrows Match Automatically",
              leftPan: { label: "No Parens", expr: "Nat → Nat → Nat" },
              rightPan: { label: "Right Parens", expr: "Nat→(Nat→Nat)" },
              initialTilt: "left",
              steps: [
                {
                  id: "ar1",
                  buttonLabel: "Read Arrow",
                  leftExpr: "Nat → Nat → Nat",
                  rightExpr: "Nat→(Nat→Nat)",
                  tilt: "left",
                  rule: "Arrows group from the right",
                  note: "First input gives back a whole Nat → Nat mini-machine."
                },
                {
                  id: "ar2",
                  buttonLabel: "Check with rfl",
                  leftExpr: "Nat→(Nat→Nat)",
                  rightExpr: "Nat→(Nat→Nat)",
                  tilt: "balanced",
                  rule: "Identical types in Lean!",
                  note: "rfl confirms both writings name the exact same two-stage machine!"
                }
              ],
              stamp: "✓ Same Type"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Auto-Curried Factory Without .bind() Boilerplate",
        takeaway:
          "Because arrows associate right (Nat → (Nat → Nat)), every multi-argument Lean function is automatically curried — just pass the first argument to spawn a specialized closure.",
        analogy: {
          world: "Auto-Curried Closure Factory",
          setting:
            "No Function.prototype.bind or wrapper lambdas needed: supplying argument 1 returns a strongly typed single-argument function object.",
          icon: "vending",
          bridge: [
            {
              realLife: "Closure factory",
              inLean: "Nat → (Nat → Nat)",
              familiar: "a => b => a + b"
            },
            {
              realLife: "Pre-bound method",
              inLean: "Nat.add 3",
              familiar: "add.bind(null, 3)"
            },
            {
              realLife: "Pass to map",
              inLean: "xs.map (Nat.add 3)",
              familiar: "No wrapper lambda"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Play With It",
            caption:
              "Supply just the first argument to Nat.add! Instead of an arity error, Lean hands back a ready-to-call Nat → Nat closure with zero .bind() syntax.",
            durationMs: 3000,
            highlightCode: "def addThreeO1 : Nat → Nat := Nat.add 3",
            leanCheck:
              "def addThreeO1 : Nat → Nat := Nat.add 3\nexample : addThreeO1 4 = 7 := rfl",
            funTip:
              "In JS/Java you write xs.map(x => add(3, x)); in Lean you just write xs.map (Nat.add 3)!",
            visual: {
              template: "vending-machine",
              mode: "curry",
              title: "Auto-Curried Closure Factory",
              machineLabel: "Nat.add : Nat→Nat→Nat",
              slots: [
                {
                  id: "oc3",
                  coinLabel: "3",
                  coinType: "arg1",
                  outputLabel: "Nat.add 3",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "Spawns a reusable +3 callback ready for List.map!"
                },
                {
                  id: "oc5",
                  coinLabel: "5",
                  coinType: "arg1",
                  outputLabel: "Nat.add 5",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "Spawns a +5 closure without writing a wrapper arrow function."
                },
                {
                  id: "oc100",
                  coinLabel: "100",
                  coinType: "arg1",
                  outputLabel: "Nat.add 100",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "Pre-configures a +100 offset function in one expression."
                }
              ],
              activeSlot: 0,
              hint: "Click a first argument to spawn a specialized Nat → Nat closure:"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Map Pipeline",
            caption:
              "Plug Nat.add 3 directly into List.map! Click sample lists below to transform every element with zero wrapper boilerplate.",
            durationMs: 2800,
            highlightCode: "example : [1, 2].map (Nat.add 3) = [4, 5] := rfl",
            leanCheck:
              "example : [1, 2].map (Nat.add 3) = [4, 5] := rfl\nexample : [0, 7].map (Nat.add 3) = [3, 10] := rfl",
            visual: {
              template: "function-pipe",
              machineName: "List.map (Nat.add 3)",
              machineSignature: "List Nat → List Nat",
              input: { label: "[1, 2]", type: "List Nat", stage: "inside" },
              stages: [
                { label: "Nat.add 3", sublabel: "Pre-bound fn", active: true, role: "type" },
                { label: "List.map", sublabel: "Apply each", active: true, role: "value" }
              ],
              output: { label: "[4, 5]", type: "List Nat", visible: true, role: "value" },
              interactiveInputs: [
                { label: "[1, 2]", result: "[4, 5]", note: "Each element shifted by +3" },
                { label: "[0, 7]", result: "[3, 10]", note: "No x => Nat.add 3 x needed" },
                { label: "[10]", result: "[13]", note: "Works on any list length" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare JS/Java's uncurried two-argument method + .bind() with Lean's built-in right-associative currying.",
            durationMs: 2800,
            highlightCode: "example : (Nat → Nat → Nat) = (Nat → (Nat → Nat)) := rfl",
            leanCheck: "example : (Nat → Nat → Nat) = (Nat → (Nat → Nat)) := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "JavaScript / TypeScript",
              toLang: "Lean 4",
              fromCode: "const add = (a: number, b: number) => a + b;\nconst add3 = add.bind(null, 3);",
              toCode: "def addThree : Nat → Nat := Nat.add 3\n#eval [1, 2].map addThree",
              mappings: [
                {
                  fromTerm: "(a, b) => a + b",
                  toTerm: "Nat → Nat → Nat",
                  note: "Curried by default: takes one argument at a time.",
                  active: true
                },
                {
                  fromTerm: "add.bind(null, 3)",
                  toTerm: "Nat.add 3",
                  note: "Partial application is just normal function call syntax.",
                  active: true
                },
                {
                  fromTerm: "xs.map(x => add(3, x))",
                  toTerm: "xs.map (Nat.add 3)",
                  note: "Clean, point-free higher-order calls."
                }
              ],
              insightBanner:
                "Right-associative → makes every multi-arg Lean function an automatic closure factory."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Right-Associative Exponentials vs Uncurried Products",
        takeaway:
          "Arrow → associates right while application associates left: f a b parses as (f a) b, and Function.curry bridges Nat × Nat → Nat to Nat → Nat → Nat.",
        analogy: {
          world: "Curried Exponentials Dispenser",
          setting:
            "Every arrow a → b → c is an exponential object a → (b → c), cleanly isomorphic to (a × b) → c via Function.curry.",
          icon: "vending",
          bridge: [
            {
              realLife: "Right-assoc →",
              inLean: "a → (b → c)",
              familiar: "Haskell a -> b -> c"
            },
            {
              realLife: "Partial apply",
              inLean: "Nat.add 3",
              familiar: "Section (3 +)"
            },
            {
              realLife: "Curry iso",
              inLean: "Function.curry",
              familiar: "(a, b) -> c iso"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Dispense partial applications from Nat.add : Nat → (Nat → Nat). Remember the golden pairing: → groups right, application groups left!",
            durationMs: 3000,
            highlightCode:
              "example : (Nat → Nat → Nat) = (Nat → (Nat → Nat)) := rfl",
            leanCheck:
              "example : (Nat → Nat → Nat) = (Nat → (Nat → Nat)) := rfl",
            funTip:
              "Arrow → associates right (a → (b → c)) while application associates left ((f a) b) — they cancel each other cleanly!",
            visual: {
              template: "vending-machine",
              mode: "curry",
              title: "Partial Application of Nat.add",
              machineLabel: "Nat → (Nat → Nat)",
              slots: [
                {
                  id: "fc3",
                  coinLabel: "3",
                  coinType: "Nat",
                  outputLabel: "Nat.add 3",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "First elimination peels the outer Nat → leaving Nat → Nat."
                },
                {
                  id: "fc7",
                  coinLabel: "7",
                  coinType: "Nat",
                  outputLabel: "Nat.add 7",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "Equivalent to fun n => Nat.add 7 n by η-equivalence."
                },
                {
                  id: "fc20",
                  coinLabel: "20",
                  coinType: "Nat",
                  outputLabel: "Nat.add 20",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "Avoids constructing intermediate Nat × Nat tuples."
                }
              ],
              activeSlot: 0,
              hint: "Feed a first Nat to inspect the partially applied residual function:"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Curry Bridge",
            caption:
              "Convert an uncurried pair function pairAddF : Nat × Nat → Nat into a curried machine with Function.curry, then partially apply 3!",
            durationMs: 2800,
            highlightCode:
              "def pairAddF2 : Nat × Nat → Nat := fun p => p.1 + p.2\nexample : Function.curry pairAddF2 3 4 = 7 := rfl",
            leanCheck:
              "def pairAddF2 : Nat × Nat → Nat := fun p => p.1 + p.2\nexample : Function.curry pairAddF2 3 4 = 7 := rfl\nexample : Function.curry pairAddF2 3 10 = 13 := rfl",
            visual: {
              template: "function-pipe",
              machineName: "Function.curry pairAddF2 3",
              machineSignature: "Nat → Nat",
              input: { label: "4", type: "Nat", stage: "inside" },
              stages: [
                { label: "curry", sublabel: "Pair → Arrows", active: true, role: "type" },
                { label: "pairAdd", sublabel: "(3, n) ↦ 3+n", active: true, role: "value" }
              ],
              output: { label: "7", type: "Nat", visible: true, role: "value" },
              interactiveInputs: [
                { label: "4", result: "7", note: "Function.curry pairAddF2 3 4 = 7" },
                { label: "10", result: "13", note: "Function.curry pairAddF2 3 10 = 13" },
                { label: "0", result: "3", note: "Function.curry pairAddF2 3 0 = 3" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Compare Haskell's curry/uncurry with Lean's Function.curry / Function.uncurry over Nat × Nat.",
            durationMs: 2800,
            highlightCode:
              "example : Function.uncurry Nat.add (3, 4) = 7 := rfl",
            leanCheck: "example : Function.uncurry Nat.add (3, 4) = 7 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell",
              toLang: "Lean 4",
              fromCode: "curry :: ((a, b) -> c) -> a -> b -> c\nadd3 = (+) 3",
              toCode: "Function.curry : (α × β → γ) → α → β → γ\ndef add3 : Nat → Nat := Nat.add 3",
              mappings: [
                {
                  fromTerm: "a -> b -> c",
                  toTerm: "α → β → γ",
                  note: "Identical right-associative arrow convention.",
                  active: true
                },
                {
                  fromTerm: "curry / uncurry",
                  toTerm: "Function.curry / uncurry",
                  note: "Exact adjunction between × and →.",
                  active: true
                },
                {
                  fromTerm: "f a b = (f a) b",
                  toTerm: "Nat.add 3 4 = (Nat.add 3) 4",
                  note: "Left-associative juxtaposition matches right-associative types."
                }
              ],
              insightBanner:
                "Currying is the default in dependent type theory because later argument types can depend on earlier arguments!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Curried Π-Types & Partial Lemma Instantiation",
        takeaway:
          "Because → associates right in both Type and Prop, applying h : p → q → r to hp : p specializes the lemma in-place to h hp : q → r.",
        analogy: {
          world: "Partial Lemma Specialization Dispenser",
          setting:
            "Feeding one premise into a multi-premise lemma immediately produces a specialized implication ready for reuse.",
          icon: "vending",
          bridge: [
            {
              realLife: "Right-assoc Π",
              inLean: "p → (q → r)",
              familiar: "Coq P -> Q -> R"
            },
            {
              realLife: "Partial lemma",
              inLean: "h hp : q → r",
              familiar: "specialize h hp"
            },
            {
              realLife: "Left-assoc app",
              inLean: "(h hp) hq",
              familiar: "Elim order"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Interactive Lab",
            caption:
              "Feed a premise into h : p → q → r! Just like Nat.add 3 returns Nat → Nat, supplying hp : p yields the specialized lemma h hp : q → r.",
            durationMs: 3000,
            highlightCode:
              "example (p q r : Prop) (h : p → q → r) (hp : p) : q → r := h hp",
            leanCheck:
              "example (p q r : Prop) (h : p → q → r) (hp : p) : q → r := h hp",
            funTip:
              "Partial application specializes multi-hypothesis lemmas inline — no extra Coq specialize step required!",
            visual: {
              template: "vending-machine",
              mode: "curry",
              title: "Specializing h : p → q → r",
              machineLabel: "h : p → (q → r)",
              slots: [
                {
                  id: "pc1",
                  coinLabel: "hp",
                  coinType: "p",
                  outputLabel: "h hp",
                  outputType: "q → r",
                  chuteShape: "mini-machine",
                  note: "Specializes h with hp : p, leaving a focused q → r implication!"
                },
                {
                  id: "pc2",
                  coinLabel: "3",
                  coinType: "Nat",
                  outputLabel: "Nat.add 3",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "The exact same partial-application rule works in Type and Prop."
                }
              ],
              activeSlot: 0,
              hint: "Insert a first premise/argument to specialize the Π-type:"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Apply Chain",
            caption:
              "Complete the elimination chain: apply the specialized h hp : q → r to hq : q to derive r cleanly as (h hp) hq.",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) (h : p → q → r) (hp : p) (hq : q) : r := (h hp) hq",
            leanCheck:
              "example (p q r : Prop) (h : p → q → r) (hp : p) (hq : q) : r := (h hp) hq",
            visual: {
              template: "function-pipe",
              machineName: "h hp",
              machineSignature: "q → r",
              input: { label: "hq", type: "q", stage: "inside" },
              stages: [
                { label: "h hp", sublabel: "Specialized", active: true, role: "proof" },
                { label: "Apply hq", sublabel: "(h hp) hq", active: true, role: "prop" }
              ],
              output: { label: "r", type: "Prop", visible: true, role: "proof" },
              interactiveInputs: [
                { label: "hq : q", result: "h hp hq : r", note: "Discharges remaining premise q" },
                { label: "4 : Nat", result: "Nat.add 3 4 : Nat", note: "Same left-assoc app in Type" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Curry-Howard",
            caption:
              "Under Curry-Howard, currying in Type ((α × β) → γ ≃ α → β → γ) is the exact mirror of exportation in Prop ((p ∧ q) → r ↔ (p → q → r))!",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) : ((p ∧ q) → r) ↔ (p → q → r) :=\n  ⟨fun h hp hq => h ⟨hp, hq⟩, fun h hpq => h hpq.1 hpq.2⟩",
            leanCheck:
              "example (p q r : Prop) : ((p ∧ q) → r) ↔ (p → q → r) :=\n  ⟨fun h hp hq => h ⟨hp, hq⟩, fun h hpq => h hpq.1 hpq.2⟩",
            visual: {
              template: "curry-howard",
              leftTitle: "Type (Data Currying)",
              rightTitle: "Prop (Exportation Law)",
              bridgeLabel: "Currying Adjunction",
              unified: true,
              rows: [
                {
                  leftCode: "(α × β) → γ",
                  leftLabel: "Pair input fn",
                  rightCode: "(p ∧ q) → r",
                  rightLabel: "Conjunction premise",
                  active: true
                },
                {
                  leftCode: "α → (β → γ)",
                  leftLabel: "Curried fn",
                  rightCode: "p → (q → r)",
                  rightLabel: "Nested implication",
                  active: true
                },
                {
                  leftCode: "Function.curry",
                  leftLabel: "Data bijection",
                  rightCode: "fun h hp hq => h ⟨hp, hq⟩",
                  rightLabel: "Logical ↔ proof"
                }
              ]
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #4. α-Equivalence & Definitional Equality                                */
  /* ======================================================================== */
  {
    id: "tpil4-dtt-alpha-and-def-eq",
    conceptTag: "α-Eq & Definitional Eq",
    summary:
      "Lean's type checker automatically normalizes expressions and ignores bound-variable names, treating any two terms with the same reduced form as definitionally equal.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Dependent-Type-Theory/",
      sectionId: "function-abstraction-and-evaluation",
      quoteExact:
        "every term has a computational behavior, and supports a notion of normalization. In principle, two terms that reduce to the same value are called definitionally equal.",
      quotePrefix: "For now, notice that this is an important feature of dependent type theory:",
      fallbackIndex: 15
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Cashier's Coin Scale (Two Quarters = 50¢ Automatically!)",
        takeaway:
          "Renaming a blank sticker or running a quick calculation leaves the value unchanged — Lean weighs both sides and stamps them equal automatically with rfl!",
        analogy: {
          world: "Cashier's Coin Scale",
          setting:
            "Put two quarters on the left pan and a 50-cent coin on the right — the cashier's scale knows immediately they weigh the exact same value!",
          icon: "scale",
          bridge: [
            { realLife: "Renamed sticker", inLean: "fun x=>x = fun y=>y" },
            { realLife: "Run & simplify", inLean: "(fun x=>x+5) 7" },
            { realLife: "Auto-matches!", inLean: "rfl" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Test the Cashier's Scale! Changing the placeholder sticker from x to y does not change what the machine does — Lean balances both pans instantly with rfl.",
            durationMs: 3000,
            highlightCode: "example : (fun x : Nat => x) = (fun y : Nat => y) := rfl",
            leanCheck: "example : (fun x : Nat => x) = (fun y : Nat => y) := rfl",
            funTip:
              "Two recipes that simplify to the exact same answer are treated as already equal by Lean — one word (rfl) seals the deal!",
            visual: {
              template: "balance-scale",
              title: "Renaming the Sticker Changes Nothing",
              leftPan: { label: "Sticker x", expr: "fun x => x" },
              rightPan: { label: "Sticker y", expr: "fun y => y" },
              initialTilt: "left",
              steps: [
                {
                  id: "a1",
                  buttonLabel: "Compare Labels",
                  leftExpr: "fun x => x",
                  rightExpr: "fun y => y",
                  tilt: "left",
                  rule: "Different letter, same blank spot",
                  note: "Both machines simply hand back whatever input you drop in."
                },
                {
                  id: "a2",
                  buttonLabel: "Weigh With rfl",
                  leftExpr: "fun _ => _",
                  rightExpr: "fun _ => _",
                  tilt: "balanced",
                  rule: "Lean ignores dummy variable names",
                  note: "Both pans level right away — confirmed in one word: rfl!"
                }
              ],
              stamp: "✓ Equal by rfl"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Calculate Scale",
            caption:
              "Now drop 7 into the +5 machine on the left pan! Click through the steps to watch Lean plug in 7, calculate 7 + 5, and balance 12 automatically!",
            durationMs: 2800,
            highlightCode: "example : (fun x : Nat => x + 5) 7 = 12 := rfl",
            leanCheck: "example : (fun x : Nat => x + 5) 7 = 12 := rfl",
            visual: {
              template: "balance-scale",
              title: "Plug In & Simplify on the Scale",
              leftPan: { label: "Run Machine", expr: "(fun x=>x+5) 7" },
              rightPan: { label: "Target Value", expr: "12" },
              initialTilt: "left",
              steps: [
                {
                  id: "c1",
                  buttonLabel: "1. Plug In 7",
                  leftExpr: "7 + 5",
                  rightExpr: "12",
                  tilt: "left",
                  rule: "Replace x with 7",
                  note: "Lean plugs 7 right into the formula body x + 5."
                },
                {
                  id: "c2",
                  buttonLabel: "2. Add Coins",
                  leftExpr: "12",
                  rightExpr: "12",
                  tilt: "balanced",
                  rule: "7 + 5 simplifies to 12",
                  note: "Both sides reach 12 — Lean's scale stamps them equal automatically!"
                }
              ],
              stamp: "✓ 12 = 12 (rfl)"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Peek through the magnifying glass as Lean unfolds a custom shortcut name sqB3 4 into 4 × 4 and calculates 16 — all automatically behind rfl!",
            durationMs: 2800,
            highlightCode:
              "def sqB3 (n : Nat) : Nat := n * n\nexample : sqB3 4 = 16 := rfl",
            leanCheck:
              "def sqB3 (n : Nat) : Nat := n * n\nexample : sqB3 4 = 16 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "Inside Lean's Auto-Simplifier",
              goalBadge: "sqB3 4 = 16",
              promptHint: "Click each lens step to watch Lean simplify sqB3 4:",
              steps: [
                {
                  id: "l1",
                  actionLabel: "Start",
                  ruleNote: "Lean sees sqB3 4 and checks its recipe.",
                  beforeExpr: "",
                  focusExpr: "sqB3 4",
                  afterExpr: " = 16",
                  status: "start",
                  selected: true
                },
                {
                  id: "l2",
                  actionLabel: "Open Recipe",
                  ruleNote: "Unfold sqB3 n into n × n with n = 4.",
                  beforeExpr: "",
                  focusExpr: "4 × 4",
                  afterExpr: " = 16",
                  status: "rewriting"
                },
                {
                  id: "l3",
                  actionLabel: "Multiply!",
                  ruleNote: "Both sides are 16 — rfl finishes instantly!",
                  beforeExpr: "",
                  focusExpr: "16 = 16",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compile-Time Constant Folding + Parameter Renaming",
        takeaway:
          "Lean's type checker renames parameters freely and executes constant folding right inside the type checker, so expressions reducing to the same value match by rfl.",
        analogy: {
          world: "Type-Time Constant Folding Engine",
          setting:
            "Unlike Java or TypeScript where inlining happens only during optimization, Lean evaluates and folds pure expressions right during type checking.",
          icon: "scale",
          bridge: [
            {
              realLife: "Rename param",
              inLean: "fun x=>x = fun y=>y",
              familiar: "IDE rename refactor"
            },
            {
              realLife: "Inline & fold",
              inLean: "sqO 4 = 16",
              familiar: "Constant folding"
            },
            {
              realLife: "Type-time check",
              inLean: "rfl",
              familiar: "Zero runtime cost"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Scale",
            caption:
              "Step the scale through Lean inlining sqO1 4 at type-checking time! Because both sides fold to 16, rfl proves equality with zero runtime checks.",
            durationMs: 3000,
            highlightCode:
              "def sqO1 (n : Nat) : Nat := n * n\nexample : sqO1 4 = 16 := rfl",
            leanCheck:
              "def sqO1 (n : Nat) : Nat := n * n\nexample : sqO1 4 = 16 := rfl",
            funTip:
              "In TypeScript, sq(4) === 16 runs at runtime; in Lean, the type checker itself verifies sqO1 4 = 16 before any binary runs!",
            visual: {
              template: "balance-scale",
              title: "Type-Checker Constant Folding",
              leftPan: { label: "Call Site", expr: "sqO1 4" },
              rightPan: { label: "Literal", expr: "16" },
              initialTilt: "left",
              steps: [
                {
                  id: "os1",
                  buttonLabel: "1. Inline def",
                  leftExpr: "4 * 4",
                  rightExpr: "16",
                  tilt: "left",
                  rule: "Inline sqO1 body",
                  note: "The type checker unfolds sqO1 4 into 4 × 4."
                },
                {
                  id: "os2",
                  buttonLabel: "2. Fold Const",
                  leftExpr: "16",
                  rightExpr: "16",
                  tilt: "balanced",
                  rule: "Definitional equality (rfl)",
                  note: "Both sides normalize to 16 — accepted automatically by rfl!"
                }
              ],
              stamp: "✓ Compile Folded"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Reduction Lens",
            caption:
              "Watch Lean inline a local let binding (let a := 3; a + a) and fold it to 6 during type checking.",
            durationMs: 2800,
            highlightCode: "example : (let a := 3; a + a) = 6 := rfl",
            leanCheck: "example : (let a := 3; a + a) = 6 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "Local Const Inlining in Types",
              goalBadge: "(let a := 3; a + a) = 6",
              promptHint: "Click to trace compile-time inlining of let:",
              steps: [
                {
                  id: "ol1",
                  actionLabel: "Local Binding",
                  ruleNote: "let a := 3 binds a local compile-time constant.",
                  beforeExpr: "",
                  focusExpr: "let a := 3; a + a",
                  afterExpr: " = 6",
                  status: "start",
                  selected: true
                },
                {
                  id: "ol2",
                  actionLabel: "Inline a → 3",
                  ruleNote: "Lean substitutes 3 for a automatically.",
                  beforeExpr: "",
                  focusExpr: "3 + 3",
                  afterExpr: " = 6",
                  status: "rewriting"
                },
                {
                  id: "ol3",
                  actionLabel: "Fold 3 + 3",
                  ruleNote: "6 = 6 closes immediately via rfl!",
                  beforeExpr: "",
                  focusExpr: "6 = 6",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare IDE parameter renaming and backend constant folding against Lean's type-level normalization.",
            durationMs: 2800,
            highlightCode:
              "example : (fun x : Nat => x) = (fun y : Nat => y) := rfl",
            leanCheck:
              "example : (fun x : Nat => x) = (fun y : Nat => y) := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4 Type Checker",
              fromCode: "// Renaming x -> y is cosmetic\n// Constant folding happens AFTER typing",
              toCode: "example : (fun x : Nat => x) = (fun y : Nat => y) := rfl\nexample : (fun x : Nat => x + 5) 7 = 12 := rfl",
              mappings: [
                {
                  fromTerm: "Rename param",
                  toTerm: "α-equivalence",
                  note: "Bound parameter names never affect equality.",
                  active: true
                },
                {
                  fromTerm: "Backend const fold",
                  toTerm: "Definitional equality",
                  note: "Runs inside the type checker itself so types can depend on computed values.",
                  active: true
                },
                {
                  fromTerm: "assertEquals",
                  toTerm: "rfl",
                  note: "Zero-cost compile-time proof when normal forms match."
                }
              ],
              insightBanner:
                "Every term in Lean computes — and terms with the same normal form are identical to the type checker."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "α-Equivalence & β/δ/ζ/ι Normalization in the Kernel",
        takeaway:
          "Lean's definitional equality automatically applies α-renaming plus β (lambda), δ (def), ζ (let), and ι (match) reductions to compare normal forms.",
        analogy: {
          world: "Four-Rule λ-Calculus Normalization Scale",
          setting:
            "Every λ-term reduces via β, δ, ζ, and ι rules inside the type checker — identical normal forms balance automatically under rfl.",
          icon: "scale",
          bridge: [
            {
              realLife: "α-renaming",
              inLean: "fun x=>x ≡ fun y=>y",
              familiar: "Bound var rename"
            },
            {
              realLife: "β/δ/ζ/ι steps",
              inLean: "Normal form",
              familiar: "Eval inside types"
            },
            {
              realLife: "Conversion check",
              inLean: "rfl",
              familiar: "Zero proof work"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Click through all four kernel reductions (β, δ, ζ, ι) on the Normalization Scale — every single one equates to its normal form via rfl!",
            durationMs: 3000,
            highlightCode:
              "example : (fun x : Nat => x + 5) 7 = 12 := rfl\nexample : (let a := 3; a + a) = 6 := rfl",
            leanCheck:
              "def sqF1 (n : Nat) : Nat := n * n\nexample : (fun x : Nat => x + 5) 7 = 12 := rfl\nexample : sqF1 4 = 16 := rfl\nexample : (let a := 3; a + a) = 6 := rfl",
            funTip:
              "Memorize the Greek quartet: β = apply lambda, δ = unfold def, ζ = expand let, ι = reduce match/recursor!",
            visual: {
              template: "balance-scale",
              title: "β / δ / ζ / ι Normalization Scale",
              leftPan: { label: "Redex Term", expr: "(fun x=>x+5) 7" },
              rightPan: { label: "Normal Form", expr: "12" },
              initialTilt: "left",
              steps: [
                {
                  id: "r-beta",
                  buttonLabel: "β: Lambda App",
                  leftExpr: "7 + 5 → 12",
                  rightExpr: "12",
                  tilt: "balanced",
                  rule: "β-reduction substitutes 7 for x",
                  note: "(fun x => x + 5) 7 reduces directly to 12."
                },
                {
                  id: "r-delta",
                  buttonLabel: "δ: Unfold def",
                  leftExpr: "sqF1 4 → 16",
                  rightExpr: "16",
                  tilt: "balanced",
                  rule: "δ-reduction unfolds sqF1",
                  note: "Definition names unfold to their bodies during conversion."
                },
                {
                  id: "r-zeta",
                  buttonLabel: "ζ: Expand let",
                  leftExpr: "let a:=3; a+a",
                  rightExpr: "6",
                  tilt: "balanced",
                  rule: "ζ-reduction substitutes local let",
                  note: "let bindings stay transparent to definitional equality."
                }
              ],
              stamp: "✓ αβδζι ≡ rfl"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Reduction Lens",
            caption:
              "Inspect ι-reduction through the lens: pattern matching on constructor true reduces directly to branch 1 at type-checking time!",
            durationMs: 2800,
            highlightCode:
              "example : (match true with | true => 1 | false => 0) = 1 := rfl",
            leanCheck:
              "example : (match true with | true => 1 | false => 0) = 1 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "ι-Reduction on Match Constructor",
              goalBadge: "match true ... = 1",
              promptHint: "Step the lens to trigger ι-reduction on Bool.true:",
              steps: [
                {
                  id: "fl1",
                  actionLabel: "Match Redex",
                  ruleNote: "Scrutinee is concrete constructor Bool.true.",
                  beforeExpr: "",
                  focusExpr: "match true with | true => 1 | false => 0",
                  afterExpr: " = 1",
                  status: "start",
                  selected: true
                },
                {
                  id: "fl2",
                  actionLabel: "ι-Reduce",
                  ruleNote: "Recursor selects the true branch directly.",
                  beforeExpr: "",
                  focusExpr: "1",
                  afterExpr: " = 1",
                  status: "rewriting"
                },
                {
                  id: "fl3",
                  actionLabel: "Close (rfl)",
                  ruleNote: "Both sides are syntactically identical: 1 = 1.",
                  beforeExpr: "",
                  focusExpr: "1 = 1",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Compare Haskell's runtime-only reduction with Lean's type-level normalization (which powers dependent types and rfl).",
            durationMs: 2800,
            highlightCode: "example : (fun x : Nat => x) = (fun y : Nat => y) := rfl",
            leanCheck: "example : (fun x : Nat => x) = (fun y : Nat => y) := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell",
              toLang: "Lean 4 Kernel",
              fromCode: "-- Terms reduce at runtime;\n-- type-level eval needs TypeFamilies",
              toCode: "example : (fun x : Nat => x + 5) 7 = 12 := rfl\nexample : (match true with | true => 1 | false => 0) = 1 := rfl",
              mappings: [
                {
                  fromTerm: "Alpha-equivalent λ",
                  toTerm: "fun x=>x ≡ fun y=>y",
                  note: "Bound variable names erased via de Bruijn indices.",
                  active: true
                },
                {
                  fromTerm: "TypeFamilies",
                  toTerm: "Ordinary βδζι defs",
                  note: "Regular term functions compute directly inside types!",
                  active: true
                },
                {
                  fromTerm: "Refl (GADT)",
                  toTerm: "rfl",
                  note: "Kernel automatically reduces both sides before comparing."
                }
              ],
              insightBanner:
                "Normalization is built into Lean's core type checker — no separate type-level language needed."
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "CIC Judgmental Equality (≡) vs Propositional Eq",
        takeaway:
          "Lean's kernel conversion rule identifies terms up to de Bruijn α-equivalence, β/δ/ζ/ι reduction, and η — closing rfl with zero extra proof terms.",
        analogy: {
          world: "Kernel WHNF Conversion Scale",
          setting:
            "Judgmental equality (≡) is decided silently inside the kernel's conversion checker using αβδζι + η reduction.",
          icon: "scale",
          bridge: [
            {
              realLife: "de Bruijn α-eq",
              inLean: "fun x=>x ≡ fun y=>y",
              familiar: "Identical core AST"
            },
            {
              realLife: "WHNF conv",
              inLean: "βδζι-reduction",
              familiar: "Coq reflexivity"
            },
            {
              realLife: "Judgmental ≡",
              inLean: "rfl",
              familiar: "Conv rule (0 term)"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Conversion Scale",
            caption:
              "Step the kernel conversion scale across α-equivalence and β/δ/ζ/ι WHNF normalization — all verified silently by Lean's conversion rule!",
            durationMs: 3000,
            highlightCode:
              "example : (fun x : Nat => x) = (fun y : Nat => y) := rfl\nexample : (fun x : Nat => x + 5) 7 = 12 := rfl",
            leanCheck:
              "example : (fun x : Nat => x) = (fun y : Nat => y) := rfl\nexample : (fun x : Nat => x + 5) 7 = 12 := rfl",
            funTip:
              "Definitional equality ≡ emits zero proof steps in the kernel — the conversion rule simply checks WHNF equivalence!",
            visual: {
              template: "balance-scale",
              title: "Kernel Conversion Rule (≡)",
              leftPan: { label: "LHS Term", expr: "(fun x=>x+5) 7" },
              rightPan: { label: "RHS Term", expr: "12" },
              initialTilt: "left",
              steps: [
                {
                  id: "pc-a",
                  buttonLabel: "α (de Bruijn)",
                  leftExpr: "fun #0 => #0",
                  rightExpr: "fun #0 => #0",
                  tilt: "balanced",
                  rule: "de Bruijn indices erase binder names",
                  note: "fun x => x and fun y => y have identical kernel ASTs."
                },
                {
                  id: "pc-b",
                  buttonLabel: "β + ι WHNF",
                  leftExpr: "12",
                  rightExpr: "12",
                  tilt: "balanced",
                  rule: "WHNF normal forms coincide",
                  note: "Conversion accepts Eq.refl 12 at type (fun x => x + 5) 7 = 12."
                }
              ],
              stamp: "✓ Conv ≡ rfl"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Reduction Lens",
            caption:
              "Trace a chained ζ + δ + ι reduction: (let a := 3; sqP2 a) → sqP2 3 → 3 × 3 → 9 inside a single rfl.",
            durationMs: 2800,
            highlightCode:
              "def sqP2 (n : Nat) : Nat := n * n\nexample : (let a := 3; sqP2 a) = 9 := rfl",
            leanCheck:
              "def sqP2 (n : Nat) : Nat := n * n\nexample : (let a := 3; sqP2 a) = 9 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "Chained ζ → δ → ι Kernel Trace",
              goalBadge: "(let a := 3; sqP2 a) = 9",
              promptHint: "Step through chained kernel reductions:",
              steps: [
                {
                  id: "pl1",
                  actionLabel: "Start",
                  ruleNote: "Nested let + def application.",
                  beforeExpr: "",
                  focusExpr: "let a := 3; sqP2 a",
                  afterExpr: " = 9",
                  status: "start",
                  selected: true
                },
                {
                  id: "pl2",
                  actionLabel: "ζ-reduce",
                  ruleNote: "Substitute local let a := 3.",
                  beforeExpr: "",
                  focusExpr: "sqP2 3",
                  afterExpr: " = 9",
                  status: "rewriting"
                },
                {
                  id: "pl3",
                  actionLabel: "δ-reduce",
                  ruleNote: "Unfold sqP2 to 3 × 3.",
                  beforeExpr: "",
                  focusExpr: "3 * 3",
                  afterExpr: " = 9",
                  status: "rewriting"
                },
                {
                  id: "pl4",
                  actionLabel: "ι + Conv ✓",
                  ruleNote: "Kernel Nat reduction yields 9 ≡ 9.",
                  beforeExpr: "",
                  focusExpr: "9 = 9",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Prover Bridge",
            caption:
              "Compare Coq's cbv/reflexivity conversion rules with Lean 4's kernel conversion (αβδζι + η + proof irrelevance).",
            durationMs: 2800,
            highlightCode:
              "example : (match true with | true => 1 | false => 0) = 1 := rfl",
            leanCheck:
              "example : (match true with | true => 1 | false => 0) = 1 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq / Agda",
              toLang: "Lean 4 Kernel",
              fromCode: "(* Coq: reflexivity uses beta delta zeta iota *)\n(* Agda: refl uses definitional normalization *)",
              toCode: "example : (fun x : Nat => x + 5) 7 = 12 := rfl\nexample : (let a := 3; a + a) = 6 := rfl",
              mappings: [
                {
                  fromTerm: "Coq reflexivity",
                  toTerm: "rfl",
                  note: "Invokes kernel conversion via αβδζι + function/structure η.",
                  active: true
                },
                {
                  fromTerm: "Coq SProp / Agda Prop",
                  toTerm: "Lean Prop conversion",
                  note: "Lean also equates any two proofs of p : Prop definitionally!",
                  active: true
                },
                {
                  fromTerm: "Opaque constant",
                  toTerm: "opaque / theorem",
                  note: "Blocks δ-unfolding in the kernel when abstraction is desired."
                }
              ],
              insightBanner:
                "Lean's judgmental equality combines αβδζι, η for functions and structures, and definitional proof irrelevance."
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #5. def vs abbrev vs opaque — Reducibility & Transparency                */
  /* ======================================================================== */
  {
    id: "tpil4-dtt-def-vs-abbrev-reducibility",
    conceptTag: "def vs abbrev Transparency",
    summary:
      "abbrev marks a transparent nickname Lean unfolds during automatic lookup, whereas def is semireducible and keeps automation from peeking through accidentally.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Dependent-Type-Theory/",
      sectionId: "definitions",
      quoteExact:
        "When a name is defined using def, it is called semireducible: Lean will unfold it when absolutely necessary",
      fallbackIndex: 17
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Frosted Glass Folder (def) vs Clear Plastic Sleeve (abbrev)",
        takeaway:
          "Use abbrev for a clear plastic sleeve so Lean sees Nat right through it and shares + automatically; use def for a frosted folder when you want a separate name!",
        analogy: {
          world: "Clear Plastic Sleeve vs Frosted Glass Folder",
          setting:
            "Put Nat in a clear sleeve (abbrev) and Lean's automatic + helper spots it immediately; put Nat in a frosted folder (def) and Lean waits until you open it!",
          icon: "lens",
          bridge: [
            { realLife: "Clear sleeve", inLean: "abbrev ClearNat" },
            { realLife: "Frosted folder", inLean: "def FrostedNat" },
            { realLife: "Locked safe", inLean: "opaque SecretNum" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Turn the Folder Cover Dial between abbrev, def, and opaque! Watch how easily Lean can peek inside to reuse + and whole numbers automatically.",
            durationMs: 3000,
            highlightCode:
              "abbrev ClearB1 := Nat\nexample : (2 : ClearB1) + (3 : ClearB1) = 5 := rfl",
            leanCheck:
              "abbrev ClearB1 := Nat\nexample : (2 : ClearB1) + (3 : ClearB1) = 5 := rfl",
            funTip:
              "Want a friendly nickname for Nat that STILL works with + and numbers out of the box? Reach for abbrev!",
            visual: {
              template: "dependent-dial",
              title: "How Much Can Lean Peek Through?",
              signature: "Folder Cover → Auto-Lookup Power",
              inputParam: "Cover Type",
              promptHint: "Turn the dial to test abbrev, def, and opaque covers:",
              cases: [
                {
                  id: "cov-abbrev",
                  inputValue: "abbrev",
                  inputBadge: "Clear",
                  resultingType: "Peeks Right In!",
                  sampleOutput: "(2:Clear) + 3",
                  note: "Clear sleeve! Lean sees Nat right away and shares + automatically.",
                  role: "type",
                  selected: true
                },
                {
                  id: "cov-def",
                  inputValue: "def",
                  inputBadge: "Frosted",
                  resultingType: "Stays Closed",
                  sampleOutput: "Needs helper",
                  note: "Frosted glass! Auto-lookup stops at the folder unless you open it.",
                  role: "effect"
                },
                {
                  id: "cov-opaque",
                  inputValue: "opaque",
                  inputBadge: "Safe",
                  resultingType: "Always Locked",
                  sampleOutput: "Cannot unfold",
                  note: "Locked safe! Not even rfl can peek inside the hidden number.",
                  role: "neutral"
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Peek Gate",
            caption:
              "Test expressions at the Auto-Helper Gate! Clear sleeve nicknames glide right through to find +, while frosted folders and locked safes stop at the gate.",
            durationMs: 2800,
            highlightCode:
              "def FrostedB2 := Nat\n#guard_msgs in #check (2 : FrostedB2)",
            leanCheck:
              "def FrostedB2 := Nat\n/--\nerror: failed to synthesize instance of type class\n  OfNat FrostedB2 2\nnumerals are polymorphic in Lean, but the numeral `2` cannot be used in a context where the expected type is\n  FrostedB2\ndue to the absence of the instance above\n\nHint: Type class instance resolution failures can be inspected with the `set_option trace.Meta.synthInstance true` command.\n-/\n#guard_msgs in\n#check (2 : FrostedB2)",
            visual: {
              template: "bouncer-gate",
              title: "Automatic + & Number Lookup Gate",
              gateRule: "Auto-lookup peeks through abbrev, stops at def & opaque",
              scannerLabel: "Sleeve Scanner",
              visitors: [
                {
                  id: "bv-clear",
                  name: "ClearB + 3",
                  badge: "abbrev sleeve",
                  pass: true,
                  verdict: "Admitted: Peeks Straight Through",
                  reason:
                    "Because ClearB is an abbrev, Lean looks straight inside to Nat and borrows its + sign!"
                },
                {
                  id: "bv-frost",
                  name: "(2 : FrostedB)",
                  badge: "def folder",
                  pass: false,
                  verdict: "Stopped: Frosted Cover Closed",
                  reason:
                    "FrostedB is a def, so Lean's automatic number finder politely refuses to unwrap it."
                },
                {
                  id: "bv-local",
                  name: "Custom Add",
                  badge: "Added helper",
                  pass: true,
                  verdict: "Cleared: Explicit Helper Given",
                  reason:
                    "Once you attach your own + helper to a def folder, addition works smoothly!"
                },
                {
                  id: "bv-safe",
                  name: "SecretVal = 7",
                  badge: "opaque safe",
                  pass: false,
                  verdict: "Denied: Locked Safe Sealed",
                  reason:
                    "opaque seals the value permanently so even rfl cannot peek inside."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Compare both folders on the scale: abbrev unlocks + automatically, while a def folder lets you decide if and when to attach your own custom + rule!",
            durationMs: 2800,
            highlightCode:
              "def FrostedB3 := Nat\nsection\nlocal instance : Add FrostedB3 := ⟨Nat.add⟩\nexample (a b : FrostedB3) : FrostedB3 := a + b\nend",
            leanCheck:
              "def FrostedB3 := Nat\nsection FrostB3\nlocal instance : Add FrostedB3 := ⟨Nat.add⟩\nexample (a b : FrostedB3) : FrostedB3 := a + b\nend FrostB3",
            visual: {
              template: "balance-scale",
              title: "Clear Sleeve vs Frosted Folder",
              leftPan: { label: "abbrev Sleeve", expr: "2 + 3 = 5" },
              rightPan: { label: "def + Helper", expr: "a + b works" },
              initialTilt: "left",
              steps: [
                {
                  id: "bs1",
                  buttonLabel: "Bare def",
                  leftExpr: "Clear: 2 + 3",
                  rightExpr: "Frost: no +",
                  tilt: "left",
                  rule: "def stays neatly separated",
                  note: "Bare def keeps Nat's + hidden so you never mix up two separate units by mistake."
                },
                {
                  id: "bs2",
                  buttonLabel: "Add Local Rule",
                  leftExpr: "Clear: 2 + 3",
                  rightExpr: "Frost: a + b",
                  tilt: "balanced",
                  rule: "Attach custom Add when ready",
                  note: "With a local helper, your frosted folder gets exact addition on your own terms!"
                }
              ],
              stamp: "✓ Safe Reuse"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "TypeScript type Alias (abbrev) vs Branded Newtype (def)",
        takeaway:
          "abbrev behaves like a transparent TypeScript type alias, def acts like a lightweight branded type that stops accidental operator reuse, and opaque hides the body completely.",
        analogy: {
          world: "Transparent Alias vs Branded Domain Type",
          setting:
            "Choose abbrev when you want a zero-friction alias, def when you want Meters and Seconds kept distinct from raw Nat operators, and opaque for strict encapsulation.",
          icon: "lens",
          bridge: [
            {
              realLife: "Transparent alias",
              inLean: "abbrev ClearO",
              familiar: "TS type Alias ="
            },
            {
              realLife: "Branded barrier",
              inLean: "def FrostedO",
              familiar: "Branded type"
            },
            {
              realLife: "Sealed impl",
              inLean: "opaque SealedO",
              familiar: "private impl"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Dial",
            caption:
              "Dial between abbrev, def, and opaque to pick the exact encapsulation level you want for domain types like Meters or UserId.",
            durationMs: 3000,
            highlightCode:
              "abbrev ClearO1 := Nat\nexample : (2 : ClearO1) + (3 : ClearO1) = 5 := rfl",
            leanCheck:
              "abbrev ClearO1 := Nat\nexample : (2 : ClearO1) + (3 : ClearO1) = 5 := rfl",
            funTip:
              "Want to prevent accidentally adding UserId + PortNumber? Define them with def so Lean blocks raw Nat addition!",
            visual: {
              template: "dependent-dial",
              title: "Encapsulation Dial: abbrev / def / opaque",
              signature: "Keyword → Transparency Level",
              inputParam: "Keyword",
              promptHint: "Dial a keyword to compare transparency against OOP patterns:",
              cases: [
                {
                  id: "od-ab",
                  inputValue: "abbrev",
                  inputBadge: "Alias",
                  resultingType: "TS type Alias",
                  sampleOutput: "(2:ClearO) + 3",
                  note: "Completely transparent to operator and literal lookup.",
                  role: "type",
                  selected: true
                },
                {
                  id: "od-def",
                  inputValue: "def",
                  inputBadge: "Branded",
                  resultingType: "Blocks Auto +",
                  sampleOutput: "Opt-in Add",
                  note: "Semireducible: stops accidental operator reuse while still allowing explicit proofs.",
                  role: "effect"
                },
                {
                  id: "od-opq",
                  inputValue: "opaque",
                  inputBadge: "Sealed",
                  resultingType: "Hidden Body",
                  sampleOutput: "SealedO ≠≡ 7",
                  note: "Strict private implementation: callers cannot rely on the underlying value.",
                  role: "neutral"
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Brand Gate",
            caption:
              "Scan operations at the Operator Resolution Gate! Notice how bare FrostedO2 + FrostedO2 is blocked until you explicitly opt in with a local instance.",
            durationMs: 2800,
            highlightCode:
              "def FrostedO2 := Nat\n#guard_msgs in set_option pp.mvars false in\nexample (a b : FrostedO2) : FrostedO2 := a + b",
            leanCheck:
              "def FrostedO2 := Nat\n/--\nerror: failed to synthesize instance of type class\n  HAdd FrostedO2 FrostedO2 ?_\n\nHint: Type class instance resolution failures can be inspected with the `set_option trace.Meta.synthInstance true` command.\n-/\n#guard_msgs in\nset_option pp.mvars false in\nexample (a b : FrostedO2) : FrostedO2 := a + b",
            visual: {
              template: "bouncer-gate",
              title: "Operator Resolution Gate",
              gateRule: "Operators resolve through abbrev or explicit instances only",
              scannerLabel: "Brand Checker",
              visitors: [
                {
                  id: "ov1",
                  name: "ClearO + 3",
                  badge: "abbrev alias",
                  pass: true,
                  verdict: "Admitted: Transparent Alias",
                  reason:
                    "abbrev unfolds automatically so HAdd Nat Nat Nat is found immediately."
                },
                {
                  id: "ov2",
                  name: "FrostO + b",
                  badge: "bare def",
                  pass: false,
                  verdict: "Refused: Missing Instance",
                  reason:
                    "Semireducible def prevents unintended inheritance of Nat operators."
                },
                {
                  id: "ov3",
                  name: "Opt-In Add",
                  badge: "local instance",
                  pass: true,
                  verdict: "Cleared: Scoped Opt-In",
                  reason:
                    "Providing local instance : Add FrostedO explicitly authorizes + in this scope."
                },
                {
                  id: "ov4",
                  name: "SealedO = 7",
                  badge: "opaque body",
                  pass: false,
                  verdict: "Blocked: Encapsulated Value",
                  reason:
                    "opaque hides the implementation even from rfl equality checks."
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Map TypeScript aliases, branded domain wrappers, and private fields directly onto abbrev, def, and opaque.",
            durationMs: 2800,
            highlightCode:
              "opaque SealedO3 : Nat := 7\n#guard_msgs in set_option pp.mvars false in\nexample : SealedO3 = 7 := rfl",
            leanCheck:
              "opaque SealedO3 : Nat := 7\n/--\nerror: Type mismatch\n  rfl\nhas type\n  ?_ = ?_\nbut is expected to have type\n  SealedO3 = 7\n-/\n#guard_msgs in\nset_option pp.mvars false in\nexample : SealedO3 = 7 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / OOP",
              toLang: "Lean 4 Reducibility",
              fromCode: "type Clear = number;           // transparent\ntype Frosted = number & Brand; // blocks raw +",
              toCode: "abbrev Clear := Nat            -- reducible\ndef Frosted := Nat             -- semireducible\nopaque Sealed : Nat := 7       -- irreducible",
              mappings: [
                {
                  fromTerm: "TS type alias",
                  toTerm: "abbrev (@[reducible])",
                  note: "Automatically unfolded by typeclass lookup and automation.",
                  active: true
                },
                {
                  fromTerm: "Branded type",
                  toTerm: "def (semireducible)",
                  note: "Unfolds for explicit def-eq, stays folded during TC search.",
                  active: true
                },
                {
                  fromTerm: "Private sealed field",
                  toTerm: "opaque",
                  note: "Kernel refuses to unfold even for rfl."
                }
              ],
              insightBanner:
                "Pick abbrev for aliases that should inherit typeclasses, def for clean abstraction boundaries."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Transparent type Synonym (abbrev) vs Semi-Opaque def",
        takeaway:
          "Typeclass synthesis unfolds @[reducible] (abbrev) definitions automatically, while default @[semireducible] (def) definitions stop instance search cleanly.",
        analogy: {
          world: "Typeclass Adapter Socket & Reducibility Filter",
          setting:
            "Instance search only peeks through @[reducible] synonyms (abbrev), keeping @[semireducible] definitions (def) cleanly isolated like lightweight newtypes.",
          icon: "socket",
          bridge: [
            {
              realLife: "Type synonym",
              inLean: "abbrev (@[reducible])",
              familiar: "Haskell type"
            },
            {
              realLife: "Stops TC search",
              inLean: "def (semireducible)",
              familiar: "Light newtype"
            },
            {
              realLife: "Scoped adapter",
              inLean: "local instance",
              familiar: "Scoped instance"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Dial the three reducibility hints (@[reducible], @[semireducible], opaque) to observe how Lean's typeclass synthesizer treats each one.",
            durationMs: 3000,
            highlightCode:
              "abbrev ClearF1 := Nat\nexample : (2 : ClearF1) + (3 : ClearF1) = 5 := rfl",
            leanCheck:
              "abbrev ClearF1 := Nat\nexample : (2 : ClearF1) + (3 : ClearF1) = 5 := rfl",
            funTip:
              "Remember the rule of thumb: abbrev is literally def + @[reducible]!",
            visual: {
              template: "dependent-dial",
              title: "Reducibility & Instance Synthesis",
              signature: "Hint → Synth & Kernel Behavior",
              inputParam: "Reducibility",
              promptHint: "Dial a reducibility level to inspect TC synthesis:",
              cases: [
                {
                  id: "fd-red",
                  inputValue: "abbrev",
                  inputBadge: "reducible",
                  resultingType: "Unfolds in TC",
                  sampleOutput: "OfNat/HAdd ok",
                  note: "Typeclass search unfolds ClearF to Nat transparently.",
                  role: "type",
                  selected: true
                },
                {
                  id: "fd-semi",
                  inputValue: "def",
                  inputBadge: "semired",
                  resultingType: "Stops TC Search",
                  sampleOutput: "Needs Add inst",
                  note: "Automation leaves def folded unless forced by unification or kernel.",
                  role: "effect"
                },
                {
                  id: "fd-opq",
                  inputValue: "opaque",
                  inputBadge: "opaque",
                  resultingType: "Never Unfolds",
                  sampleOutput: "Blocked in rfl",
                  note: "Opaque in both elaborator and kernel.",
                  role: "neutral"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Adapter Socket",
            caption:
              "Plug types into the Add typeclass socket! Nat and ClearF (abbrev) connect immediately; bare FrostedF (def) has no plug until you wire a local instance!",
            durationMs: 2800,
            highlightCode:
              "def FrostedF2 := Nat\nsection FrostF2\nlocal instance : Add FrostedF2 := ⟨Nat.add⟩\nexample (a b : FrostedF2) : FrostedF2 := a + b\nend FrostF2",
            leanCheck:
              "def FrostedF2 := Nat\nsection FrostF2\nlocal instance : Add FrostedF2 := ⟨Nat.add⟩\nexample (a b : FrostedF2) : FrostedF2 := a + b\nend FrostF2",
            visual: {
              template: "adapter-socket",
              socketName: "Add α Socket",
              socketSignature: "class Add (α : Type) where add : α → α → α",
              callExample: "a + b",
              promptHint: "Click each type adapter to test whether Add resolves:",
              adapters: [
                {
                  id: "ad-nat",
                  typeName: "Nat",
                  instanceName: "instAddNat",
                  behavior: "Direct core instance found immediately.",
                  sampleResult: "2 + 3 = 5",
                  available: true,
                  selected: true
                },
                {
                  id: "ad-clear",
                  typeName: "ClearF",
                  instanceName: "abbrev → Nat",
                  behavior: "Unfolds @[reducible] synonym to Nat and reuses instAddNat!",
                  sampleResult: "(2:ClearF)+3 = 5",
                  available: true
                },
                {
                  id: "ad-frost",
                  typeName: "FrostedF",
                  instanceName: "def (no inst)",
                  behavior: "Semireducible def stops TC search — no Add instance found!",
                  sampleResult: "Error: no HAdd",
                  available: false
                },
                {
                  id: "ad-loc",
                  typeName: "Frost+Local",
                  instanceName: "local instance",
                  behavior: "Explicit local instance wires Nat.add cleanly inside this section.",
                  sampleResult: "a + b compiles!",
                  available: true
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Compare Haskell's type / newtype distinction with Lean's abbrev / def / opaque spectrum.",
            durationMs: 2800,
            highlightCode:
              "def FrostedF3 := Nat\n#guard_msgs in #check (2 : FrostedF3)",
            leanCheck:
              "def FrostedF3 := Nat\n/--\nerror: failed to synthesize instance of type class\n  OfNat FrostedF3 2\nnumerals are polymorphic in Lean, but the numeral `2` cannot be used in a context where the expected type is\n  FrostedF3\ndue to the absence of the instance above\n\nHint: Type class instance resolution failures can be inspected with the `set_option trace.Meta.synthInstance true` command.\n-/\n#guard_msgs in\n#check (2 : FrostedF3)",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell",
              toLang: "Lean 4",
              fromCode: "type Clear = Int         -- inherits Num\nnewtype Frost = Frost Int -- isolates Num",
              toCode: "abbrev Clear := Nat       -- @[reducible]\ndef Frost := Nat          -- @[semireducible]",
              mappings: [
                {
                  fromTerm: "type synonym",
                  toTerm: "abbrev",
                  note: "Transparent to typeclass synthesis just like Haskell type.",
                  active: true
                },
                {
                  fromTerm: "newtype isolation",
                  toTerm: "def (semireducible)",
                  note: "Blocks unintended TC reuse without wrapper constructor noise.",
                  active: true
                },
                {
                  fromTerm: "Abstract module type",
                  toTerm: "opaque",
                  note: "Hides implementation even from definitional equality."
                }
              ],
              insightBanner:
                "Lean's reducibility attributes give you fine-grained control over when automation unfolds a definition."
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Elaborator Reducibility Hints vs Kernel δ-Reduction",
        takeaway:
          "Crucial distinction: def is semireducible in the elaborator (blocking TC search) yet STILL δ-reducible in the kernel — only opaque blocks kernel δ-reduction.",
        analogy: {
          world: "Two-Stage Transparency: Elaborator vs Kernel",
          setting:
            "Elaborator hints (@[reducible], @[semireducible]) steer typeclass search and unification, while the kernel still unfolds every non-opaque def via δ-reduction.",
          icon: "lens",
          bridge: [
            {
              realLife: "@[reducible]",
              inLean: "abbrev",
              familiar: "Transparent TC"
            },
            {
              realLife: "@[semireducible]",
              inLean: "def",
              familiar: "Kernel still δ-unfolds"
            },
            {
              realLife: "Opaque constant",
              inLean: "opaque",
              familiar: "Coq Opaque"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Reducibility Dial",
            caption:
              "Dial through reducible, semireducible, and opaque to separate elaborator TC behavior from kernel δ-reduction!",
            durationMs: 3000,
            highlightCode:
              "def FrostedP1 := Nat\nexample : FrostedP1 = Nat := rfl",
            leanCheck:
              "def FrostedP1 := Nat\nexample : FrostedP1 = Nat := rfl",
            funTip:
              "Subtlety alert: FrostedP1 = Nat STILL proves by rfl in the kernel — semireducible only restricts elaborator heuristics like TC search!",
            visual: {
              template: "dependent-dial",
              title: "Elaborator Hint vs Kernel δ-Reduction",
              signature: "Declaration → TC Search / Kernel rfl",
              inputParam: "Decl Kind",
              promptHint: "Dial a declaration kind to inspect elaborator vs kernel unfolding:",
              cases: [
                {
                  id: "pd-ab",
                  inputValue: "abbrev",
                  inputBadge: "reducible",
                  resultingType: "TC:Yes | rfl:Yes",
                  sampleOutput: "(2:ClearP) + 3",
                  note: "Unfolded eagerly by typeclass synthesis, simp heuristics, and kernel.",
                  role: "type",
                  selected: true
                },
                {
                  id: "pd-def",
                  inputValue: "def",
                  inputBadge: "semired",
                  resultingType: "TC:No | rfl:Yes",
                  sampleOutput: "FrostP = Nat",
                  note: "Skipped by TC synthesis, yet still δ-reduces to Nat in kernel rfl!",
                  role: "effect"
                },
                {
                  id: "pd-opq",
                  inputValue: "opaque",
                  inputBadge: "opaque",
                  resultingType: "TC: No | rfl: No",
                  sampleOutput: "No δ-unfold",
                  note: "Kernel refuses δ-reduction; body is inaccessible to proofs.",
                  role: "neutral"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Synthesis Gate",
            caption:
              "Audit four probes across the Elaborator & Kernel Gate: def passes kernel rfl (FrostedP = Nat) yet fails TC synthesis (2 : FrostedP)!",
            durationMs: 2800,
            highlightCode:
              "opaque SealedP2 : Nat := 7\n#guard_msgs in set_option pp.mvars false in\nexample : SealedP2 = 7 := rfl",
            leanCheck:
              "opaque SealedP2 : Nat := 7\n/--\nerror: Type mismatch\n  rfl\nhas type\n  ?_ = ?_\nbut is expected to have type\n  SealedP2 = 7\n-/\n#guard_msgs in\nset_option pp.mvars false in\nexample : SealedP2 = 7 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "Elaborator TC vs Kernel δ Gate",
              gateRule: "Compare which checks unfold abbrev, def, and opaque",
              scannerLabel: "Kernel + Elab",
              visitors: [
                {
                  id: "pv1",
                  name: "ClearP TC Add",
                  badge: "abbrev TC",
                  pass: true,
                  verdict: "Admitted: Reducible Unfolds",
                  reason:
                    "Elaborator unfolds @[reducible] abbrev during instance synthesis."
                },
                {
                  id: "pv2",
                  name: "FrostP = Nat",
                  badge: "def kernel rfl",
                  pass: true,
                  verdict: "Cleared: Kernel δ-Unfolds",
                  reason:
                    "Kernel conversion unfolds semireducible def via δ-reduction to prove rfl."
                },
                {
                  id: "pv3",
                  name: "(2 : FrostP)",
                  badge: "def TC search",
                  pass: false,
                  verdict: "Refused: TC Skips Semireducible",
                  reason:
                    "Typeclass search does not unfold semireducible definitions by default."
                },
                {
                  id: "pv4",
                  name: "SealedP = 7",
                  badge: "opaque rfl",
                  pass: false,
                  verdict: "Denied: Kernel Blocks δ",
                  reason:
                    "opaque disables kernel δ-reduction completely — rfl fails."
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "p3",
            stepBadge: "3. Prover Bridge",
            caption:
              "Compare Coq's Hint Transparent / Typeclasses Opaque / Qed opacity model with Lean 4's abbrev / def / opaque.",
            durationMs: 2800,
            highlightCode:
              "abbrev ClearP3 := Nat\nexample : (2 : ClearP3) + (3 : ClearP3) = 5 := rfl",
            leanCheck:
              "abbrev ClearP3 := Nat\nexample : (2 : ClearP3) + (3 : ClearP3) = 5 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq Transparency",
              toLang: "Lean 4 Reducibility",
              fromCode: "Hint Transparent / Typeclasses Transparent\nTypeclasses Opaque / Opaque",
              toCode: "abbrev (@[reducible])\ndef (@[semireducible])\nopaque (kernel opaque)",
              mappings: [
                {
                  fromTerm: "Typeclasses Transparent",
                  toTerm: "abbrev",
                  note: "Unfolded during instance synthesis and reducible-only tactics.",
                  active: true
                },
                {
                  fromTerm: "Typeclasses Opaque",
                  toTerm: "def (default)",
                  note: "Default semireducible keeps TC search fast and predictable.",
                  active: true
                },
                {
                  fromTerm: "Opaque / Qed",
                  toTerm: "opaque / theorem",
                  note: "Blocks kernel δ-unfolding altogether."
                }
              ],
              insightBanner:
                "Reducibility annotations control elaborator tactics & TC search; only opaque/theorem seal definitions from the kernel."
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #6. Variables and Sections — Scoped Auto-Inserted Parameters             */
  /* ======================================================================== */
  {
    id: "tpil4-dtt-variables-and-sections",
    conceptTag: "Variables & Sections",
    summary:
      "Inside a section, variable declares reusable parameters that Lean automatically inserts ONLY into definitions that actually mention them, cleaning up at end.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Dependent-Type-Theory/",
      sectionId: "variables-and-sections",
      quoteExact:
        "The variable command instructs Lean to insert the declared variables as bound variables in definitions that refer to them by name.",
      fallbackIndex: 4
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Workshop Tool Rack (section ... end)",
        takeaway:
          "Hang shared inputs on a workshop rack with variable inside section ... end — each recipe only packs the tools it actually touches, and end clears the rack cleanly!",
        analogy: {
          world: "The Workshop Tool Rack",
          setting:
            "Inside a section, shared variables hang neatly on the pegboard; each recipe borrows only what it touches, and closing end pulls the curtain shut.",
          icon: "curtain",
          bridge: [
            { realLife: "Tool pegboard", inLean: "variable (n : Nat)" },
            { realLife: "Workshop curtain", inLean: "section ... end" },
            { realLife: "Pack only used", inLean: "Auto-added input" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Flip the Workshop Curtain between Inside Section and After end! Inside, tools α, x, and n hang ready on the rack; after end, the rack disappears so other recipes stay tidy.",
            durationMs: 3000,
            highlightCode:
              "section RackB1\nvariable (α : Type) (x : α) (n : Nat)\ndef rackIdB1 := x\ndef rackIncB1 := n + 1\nend RackB1",
            leanCheck:
              "section RackB1\nvariable (α : Type) (x : α) (n : Nat)\ndef rackIdB1 := x\ndef rackIncB1 := n + 1\n#check @rackIdB1\n#check @rackIncB1\nend RackB1",
            funTip:
              "Every recipe ONLY packs the rack tools it actually mentions — rackIncB1 never drags along α or x!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "Workshop Tool Rack Scope",
              scenes: [
                {
                  id: "sc-in",
                  triggerLabel: "Inside Section",
                  contextItems: [
                    { name: "α", value: "Type", visible: true, highlight: true },
                    { name: "x", value: "α", visible: true, highlight: true },
                    { name: "n", value: "Nat", visible: true, highlight: true }
                  ],
                  goalOrResult: "rackIncB1 := n + 1",
                  note: "All 3 rack tools hang in reach! Just write n + 1 without repeating (n : Nat) every time."
                },
                {
                  id: "sc-end",
                  triggerLabel: "After end",
                  contextItems: [
                    { name: "α", value: "cleared", visible: false },
                    { name: "x", value: "cleared", visible: false },
                    { name: "n", value: "cleared", visible: false },
                    { name: "rackIncB1", value: "Nat → Nat", visible: true, highlight: true }
                  ],
                  goalOrResult: "rackIncB1 4 = 5",
                  note: "The curtain closes! Rack tools α, x, n vanish, while rackIncB1 stays ready everywhere!"
                }
              ],
              initialScene: 0,
              hint: "Click to open or close the section ... end workshop curtain:"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Tool Picker",
            caption:
              "Dial between rackIdB2 and rackIncB2! Notice how smart Lean's backpack packer is: rackIdB2 packs ONLY (α, x), and rackIncB2 packs ONLY (n)!",
            durationMs: 2800,
            highlightCode:
              "example : rackIncB2 4 = 5 := rfl\nexample : rackIdB2 Nat 9 = 9 := rfl",
            leanCheck:
              "section RackB2\nvariable (α : Type) (x : α) (n : Nat)\ndef rackIdB2 := x\ndef rackIncB2 := n + 1\nend RackB2\nexample : rackIncB2 4 = 5 := rfl\nexample : rackIdB2 Nat 9 = 9 := rfl",
            visual: {
              template: "dependent-dial",
              title: "Smart Tool-Backpack Packer",
              signature: "Recipe → Only Mentioned Inputs",
              inputParam: "Recipe",
              promptHint: "Pick a recipe to see which rack variables Lean packed:",
              cases: [
                {
                  id: "tp-id",
                  inputValue: "rackIdB",
                  inputBadge: "uses x",
                  resultingType: "(α:Type)→α→α",
                  sampleOutput: "rackId Nat 9",
                  note: "Uses x (which needs α), so Lean skips n completely!",
                  role: "type",
                  selected: true
                },
                {
                  id: "tp-inc",
                  inputValue: "rackIncB",
                  inputBadge: "uses n",
                  resultingType: "Nat → Nat",
                  sampleOutput: "rackInc 4 = 5",
                  note: "Uses ONLY n — Lean never adds unused α or x!",
                  role: "value"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "After end closes the section, rackIncB3 still lives outside at the normal name (no prefix added!) — drop coins in to see it work anywhere!",
            durationMs: 2800,
            highlightCode: "example : rackIncB3 4 = 5 := rfl",
            leanCheck:
              "section RackB3\nvariable (n : Nat)\ndef rackIncB3 := n + 1\nend RackB3\nexample : rackIncB3 0 = 1 := rfl\nexample : rackIncB3 4 = 5 := rfl\nexample : rackIncB3 9 = 10 := rfl",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "Using rackIncB3 Outside the Section",
              machineLabel: "rackIncB3 : Nat → Nat",
              slots: [
                {
                  id: "rs0",
                  coinLabel: "0",
                  coinType: "Nat",
                  outputLabel: "1",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "rackIncB3 0 = 1 — section did NOT hide or rename rackIncB3!"
                },
                {
                  id: "rs4",
                  coinLabel: "4",
                  coinType: "Nat",
                  outputLabel: "5",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "rackIncB3 4 = 5 — n was permanently baked into its input slot!"
                },
                {
                  id: "rs9",
                  coinLabel: "9",
                  coinType: "Nat",
                  outputLabel: "10",
                  outputType: "Nat",
                  chuteShape: "gem",
                  note: "rackIncB3 9 = 10 — clean, reusable function with zero leftover clutter!"
                }
              ],
              activeSlot: 1,
              hint: "Test calling rackIncB3 outside the closed section:"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Auto-Injected Method Parameters Scoped to a Block",
        takeaway:
          "section + variable injects shared parameters into functions without creating stateful class instances or adding name prefixes, and automatically tree-shakes unused variables.",
        analogy: {
          world: "Stateless Scoped Parameter Injection",
          setting:
            "Declare shared parameters once at the top of a section; Lean injects only the parameters each function references and discards the scope at end.",
          icon: "curtain",
          bridge: [
            {
              realLife: "Shared params",
              inLean: "variable (...)",
              familiar: "DRY class fields"
            },
            {
              realLife: "Lexical block",
              inLean: "section ... end",
              familiar: "Scope block"
            },
            {
              realLife: "Zero unused args",
              inLean: "Only referenced",
              familiar: "Tree-shaken params"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Curtain",
            caption:
              "Toggle the section curtain! Unlike an OOP class, section creates zero heap object and adds zero name prefix — it strictly scopes variable declarations.",
            durationMs: 3000,
            highlightCode:
              "section RackO1\nvariable (α : Type) (x : α) (n : Nat)\ndef rackIdO1 := x\ndef rackIncO1 := n + 1\nend RackO1",
            leanCheck:
              "section RackO1\nvariable (α : Type) (x : α) (n : Nat)\ndef rackIdO1 := x\ndef rackIncO1 := n + 1\nend RackO1\n#check @rackIdO1\n#check @rackIncO1",
            funTip:
              "Unlike Java/C# class fields, section variables create ZERO runtime object state and are automatically omitted from any function that ignores them!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "Scoped Parameter Injection (section)",
              scenes: [
                {
                  id: "osc-in",
                  triggerLabel: "Inside section",
                  contextItems: [
                    { name: "α", value: "Type", visible: true, highlight: true },
                    { name: "x", value: "α", visible: true, highlight: true },
                    { name: "n", value: "Nat", visible: true, highlight: true }
                  ],
                  goalOrResult: "def rackIncO1 := n + 1",
                  note: "Functions can reference α, x, n directly without repeating parameter lists."
                },
                {
                  id: "osc-out",
                  triggerLabel: "After end",
                  contextItems: [
                    { name: "α", value: "out of scope", visible: false },
                    { name: "x", value: "out of scope", visible: false },
                    { name: "n", value: "out of scope", visible: false },
                    { name: "rackIncO1", value: "Nat → Nat", visible: true, highlight: true }
                  ],
                  goalOrResult: "rackIncO1 : Nat → Nat",
                  note: "rackIncO1 is exported at top level with ONLY (n : Nat) in its signature!"
                }
              ],
              initialScene: 0,
              hint: "Toggle inside vs outside section ... end:"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Signature Dial",
            caption:
              "Inspect the compiled signatures of three functions in the same section — notice how Lean tree-shakes every unreferenced parameter!",
            durationMs: 2800,
            highlightCode:
              "def rackBothO2 := (x, n)\nexample : rackBothO2 Bool true 4 = (true, 4) := rfl",
            leanCheck:
              "section RackO2\nvariable (α : Type) (x : α) (n : Nat)\ndef rackIdO2 := x\ndef rackIncO2 := n + 1\ndef rackBothO2 := (x, n)\nend RackO2\nexample : rackIncO2 4 = 5 := rfl\nexample : rackBothO2 Bool true 4 = (true, 4) := rfl",
            visual: {
              template: "dependent-dial",
              title: "Compiled Signatures After Tree-Shaking",
              signature: "Function Body → Injected Params",
              inputParam: "Function",
              promptHint: "Dial a function to inspect its compiled parameter list:",
              cases: [
                {
                  id: "osig-x",
                  inputValue: "rackIdO",
                  inputBadge: "uses x",
                  resultingType: "(α:Type)→α→α",
                  sampleOutput: "2 params only",
                  note: "Pulls x and its type dependency α; drops n.",
                  role: "type",
                  selected: true
                },
                {
                  id: "osig-n",
                  inputValue: "rackIncO",
                  inputBadge: "uses n",
                  resultingType: "Nat → Nat",
                  sampleOutput: "1 param only",
                  note: "Pulls ONLY n; drops α and x completely.",
                  role: "value"
                },
                {
                  id: "osig-b",
                  inputValue: "rackBoth",
                  inputBadge: "uses x,n",
                  resultingType: "(α)→α→Nat→α×Nat",
                  sampleOutput: "All 3 params",
                  note: "References both x and n, so Lean injects α, x, and n in order.",
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare OOP class field sharing with Lean's stateless, name-preserving section + variable mechanism.",
            durationMs: 2800,
            highlightCode:
              "section RackO3\nvariable (n : Nat)\ndef twiceO3 := n + n\nend RackO3\nexample : twiceO3 6 = 12 := rfl",
            leanCheck:
              "section RackO3\nvariable (n : Nat)\ndef twiceO3 := n + n\nend RackO3\nexample : twiceO3 6 = 12 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / C# Class Fields",
              toLang: "Lean section + variable",
              fromCode: "class MathCtx {\n  final int n;\n  int inc() { return n + 1; }\n}",
              toCode: "section MathCtx\nvariable (n : Nat)\ndef inc := n + 1\nend MathCtx",
              mappings: [
                {
                  fromTerm: "Class fields",
                  toTerm: "variable (n : Nat)",
                  note: "Eliminates repetitive parameter lists across helper definitions.",
                  active: true
                },
                {
                  fromTerm: "Class name prefix",
                  toTerm: "No prefix in section!",
                  note: "section does NOT prefix names — use namespace for prefixes.",
                  active: true
                },
                {
                  fromTerm: "Always allocates this",
                  toTerm: "Zero object allocation",
                  note: "Pure compile-time parameter abstraction."
                }
              ],
              insightBanner:
                "section gives you DRY parameter sharing with zero class boilerplate and automatic unused-arg trimming."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Lexical Auto-Abstraction Over Free Section Variables",
        takeaway:
          "variable registers lexical binders that Lean auto-abstracts minimally over each def; section delimits their scope without prefixing declaration names.",
        analogy: {
          world: "Lexical Free-Variable Auto-Abstraction Curtain",
          setting:
            "Section variables act as ambient λ-binders lifted minimally onto each definition, then neatly discarded at end.",
          icon: "curtain",
          bridge: [
            {
              realLife: "Free-var binder",
              inLean: "variable (α : Type)",
              familiar: "Scoped λ params"
            },
            {
              realLife: "No name prefix",
              inLean: "section ... end",
              familiar: "Not a module"
            },
            {
              realLife: "Minimal closure",
              inLean: "Used-only insert",
              familiar: "Free-var scan"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Toggle the lexical scope curtain! Inside section, free occurrences of α, x, n are abstracted in declaration order — outside end, the ambient context empties.",
            durationMs: 3000,
            highlightCode:
              "section RackF1\nvariable (α : Type) (x : α) (n : Nat)\ndef rackIdF1 := x\ndef rackIncF1 := n + 1\nend RackF1",
            leanCheck:
              "section RackF1\nvariable (α : Type) (x : α) (n : Nat)\ndef rackIdF1 := x\ndef rackIncF1 := n + 1\nend RackF1\n#check @rackIdF1\n#check @rackIncF1",
            funTip:
              "Remember the sharp split: section scopes variable/open/local with NO name prefix; namespace adds a name prefix (and ALSO scopes)!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "Ambient Binder Scope (section ... end)",
              scenes: [
                {
                  id: "fsc-in",
                  triggerLabel: "Inside section",
                  contextItems: [
                    { name: "α", value: "Type", visible: true, highlight: true },
                    { name: "x", value: "α", visible: true, highlight: true },
                    { name: "n", value: "Nat", visible: true, highlight: true }
                  ],
                  goalOrResult: "rackIdF1 := x (auto-binds α, x)",
                  note: "Lean computes the minimal dependency closure of free section variables."
                },
                {
                  id: "fsc-out",
                  triggerLabel: "After end",
                  contextItems: [
                    { name: "α", value: "popped", visible: false },
                    { name: "x", value: "popped", visible: false },
                    { name: "n", value: "popped", visible: false },
                    { name: "rackIdF1", value: "(α)→α→α", visible: true, highlight: true }
                  ],
                  goalOrResult: "rackIdF1 & rackIncF1 stay unprefixed",
                  note: "Closing section pops the variable stack while keeping definitions at outer namespace."
                }
              ],
              initialScene: 0,
              hint: "Click to slide the lexical scope curtain:"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Binder Dial",
            caption:
              "Inspect @rackIdF2 vs @rackIncF2 — Lean computes transitive dependencies (mentioning x : α automatically pulls in α : Type!).",
            durationMs: 2800,
            highlightCode:
              "example : rackIdF2 String \"ok\" = \"ok\" := rfl\nexample : rackIncF2 8 = 9 := rfl",
            leanCheck:
              "section RackF2\nvariable (α : Type) (x : α) (n : Nat)\ndef rackIdF2 := x\ndef rackIncF2 := n + 1\nend RackF2\nexample : rackIdF2 String \"ok\" = \"ok\" := rfl\nexample : rackIncF2 8 = 9 := rfl",
            visual: {
              template: "dependent-dial",
              title: "Minimal Transitive Binder Closure",
              signature: "Body Free Vars → Abstracted Π-Type",
              inputParam: "Definition",
              promptHint: "Dial a definition to inspect its auto-abstracted binders:",
              cases: [
                {
                  id: "fb-id",
                  inputValue: "rackIdF",
                  inputBadge: "FV={x}",
                  resultingType: "(α:Type)→α→α",
                  sampleOutput: "Pulls α via x!",
                  note: "Body mentions only x, whose type mentions α — Lean pulls both in order.",
                  role: "type",
                  selected: true
                },
                {
                  id: "fb-inc",
                  inputValue: "rackIncF",
                  inputBadge: "FV={n}",
                  resultingType: "Nat → Nat",
                  sampleOutput: "Skips α and x",
                  note: "Minimal binder list avoids polluting signatures with unused type variables.",
                  role: "value"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Compare repeating polymorphic type signatures across a Haskell module with Lean's section + variable shorthand.",
            durationMs: 2800,
            highlightCode:
              "section RackF3\nvariable {α β : Type} (f : α → β)\ndef mapPairF3 (p : α × α) : β × β := (f p.1, f p.2)\nend RackF3\nexample : mapPairF3 (· + 1) (2, 5) = (3, 6) := rfl",
            leanCheck:
              "section RackF3\nvariable {α β : Type} (f : α → β)\ndef mapPairF3 (p : α × α) : β × β := (f p.1, f p.2)\nend RackF3\nexample : mapPairF3 (· + 1) (2, 5) = (3, 6) := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell Polymorphism",
              toLang: "Lean section + variable",
              fromCode: "mapPair :: (a -> b) -> (a, a) -> (b, b)\n-- repeat (a -> b) on every sibling fn",
              toCode: "section\nvariable {α β : Type} (f : α → β)\ndef mapPair (p : α × α) : β × β := (f p.1, f p.2)\nend",
              mappings: [
                {
                  fromTerm: "Repeated forall params",
                  toTerm: "variable {α β} (f)",
                  note: "Declare implicit and explicit binders once per section.",
                  active: true
                },
                {
                  fromTerm: "Implicit binder {α}",
                  toTerm: "variable {α : Type}",
                  note: "Binder style ({}, (), []) is preserved when auto-abstracted!",
                  active: true
                },
                {
                  fromTerm: "Module scope",
                  toTerm: "section ... end",
                  note: "Can be nested freely inside any file or namespace."
                }
              ],
              insightBanner:
                "Lean preserves explicit (), implicit {}, and typeclass [] binder styles on every section variable."
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Coq Section/Variable With Type-Only Theorem Scanning",
        takeaway:
          "Lean's section/variable mirrors Coq's Section/Variable — with one crucial Lean 4 rule: theorem scans its TYPE only for section variables unless you write include hp in!",
        analogy: {
          world: "Section Context Discharge & Type-Only Theorem Guard",
          setting:
            "Declarations discharge used section variables on exit, while theorem skips body-only hypotheses unless marked with include.",
          icon: "curtain",
          bridge: [
            {
              realLife: "Section context",
              inLean: "section ... end",
              familiar: "Coq Section"
            },
            {
              realLife: "Auto-discharge",
              inLean: "variable",
              familiar: "Coq Variable"
            },
            {
              realLife: "Body-only hyp",
              inLean: "include hp in",
              familiar: "Coq Proof using"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Interactive Curtain",
            caption:
              "Toggle the section curtain! Inside VarThmP1, theorem only scans its statement type (: p) — so hp : p needs include hp in to be discharged cleanly!",
            durationMs: 3000,
            highlightCode:
              "section VarThmP1\nvariable (p q : Prop) (hp : p) (hq : q)\ninclude hp in\ntheorem rackThmP1 : p := hp\nend VarThmP1",
            leanCheck:
              "section VarThmP1\nvariable (p q : Prop) (hp : p) (hq : q)\ninclude hp in\ntheorem rackThmP1 : p := hp\n#check @rackThmP1\nend VarThmP1",
            funTip:
              "Classic Lean 4 gotcha: theorem inspects its TYPE (not its proof body) for section variables — add include hp in whenever a hypothesis is body-only!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "Theorem Section-Variable Discharge",
              scenes: [
                {
                  id: "psc-no",
                  triggerLabel: "Without include",
                  contextItems: [
                    { name: "p", value: "Prop", visible: true, highlight: true },
                    { name: "hp", value: "skipped!", visible: false },
                    { name: "hq", value: "skipped", visible: false }
                  ],
                  goalOrResult: "theorem t : p := hp (Error!)",
                  note: "Because hp is absent from the type ': p', Lean omits hp from theorem's signature!"
                },
                {
                  id: "psc-inc",
                  triggerLabel: "With include hp",
                  contextItems: [
                    { name: "p", value: "Prop", visible: true, highlight: true },
                    { name: "hp", value: "p", visible: true, highlight: true },
                    { name: "hq", value: "omitted", visible: false }
                  ],
                  goalOrResult: "rackThmP1 : ∀ (p : Prop), p → p",
                  note: "include hp in forces hp into the signature while still omitting unused q and hq!"
                }
              ],
              initialScene: 1,
              hint: "Compare theorem elaboration with and without include hp in:"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Discharge Gate",
            caption:
              "Audit declarations at the Section Discharge Gate: def scans type + body, while theorem requires the variable in its type OR an explicit include!",
            durationMs: 2800,
            highlightCode:
              "section VarThmP2\nvariable (p : Prop) (hp : p)\n#guard_msgs in theorem badP2 : p := hp\nend VarThmP2",
            leanCheck:
              "section VarThmP2\nvariable (p : Prop) (hp : p)\n/--\nerror: Unknown identifier `hp`\n-/\n#guard_msgs in\ntheorem badP2 : p := hp\nend VarThmP2",
            visual: {
              template: "bouncer-gate",
              title: "Section Variable Discharge Gate",
              gateRule: "def scans type+body; theorem scans type only (or include)",
              scannerLabel: "Binder Scanner",
              visitors: [
                {
                  id: "pv-def",
                  name: "def d := hp",
                  badge: "Scans Body",
                  pass: true,
                  verdict: "Admitted: Body Scanned",
                  reason:
                    "def inspects both signature and body, so hp is automatically abstracted."
                },
                {
                  id: "pv-inc",
                  name: "include hp thm",
                  badge: "Explicit Incl",
                  pass: true,
                  verdict: "Cleared: Explicitly Included",
                  reason:
                    "include hp in adds hp to the theorem's context so proof checking can run in parallel!"
                },
                {
                  id: "pv-bare",
                  name: "bare thm := hp",
                  badge: "Body-Only Hyp",
                  pass: false,
                  verdict: "Stopped: Omitted From Type",
                  reason:
                    "Lean elaborates theorem bodies asynchronously, so type-absent variables are not auto-added."
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "p3",
            stepBadge: "3. Prover Bridge",
            caption:
              "Compare Coq's Section / Variable / Proof using with Lean 4's section / variable / include (and omit).",
            durationMs: 2800,
            highlightCode:
              "section VarThmP3\nvariable (p q : Prop) (hp : p)\ninclude hp in\ntheorem keepP3 : q → p := fun _ => hp\nend VarThmP3",
            leanCheck:
              "section VarThmP3\nvariable (p q : Prop) (hp : p)\ninclude hp in\ntheorem keepP3 : q → p := fun _ => hp\nend VarThmP3\n#check @keepP3",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq Section / Proof using",
              toLang: "Lean 4 section / include",
              fromCode: "Section S.\n  Variable (p : Prop) (hp : p).\n  Lemma t : p. Proof using hp. exact hp. Qed.\nEnd S.",
              toCode: "section S\nvariable (p : Prop) (hp : p)\ninclude hp in\ntheorem t : p := hp\nend S",
              mappings: [
                {
                  fromTerm: "Section / End",
                  toTerm: "section / end",
                  note: "Scopes variables without prefixing names.",
                  active: true
                },
                {
                  fromTerm: "Proof using hp",
                  toTerm: "include hp in",
                  note: "Enables parallel proof elaboration because the theorem type is fixed upfront!",
                  active: true
                },
                {
                  fromTerm: "Automatic discharge",
                  toTerm: "Auto-abstracted on end",
                  note: "Cleanly discharges only referenced/included binders."
                }
              ],
              insightBanner:
                "Type-only theorem scanning is why Lean 4 can elaborate independent theorem proofs in parallel!"
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #7. Namespaces and open — Qualified Names, Speed-Dial & Reopening        */
  /* ======================================================================== */
  {
    id: "tpil4-dtt-namespaces-open",
    conceptTag: "Namespaces & open",
    summary:
      "Namespaces group definitions under a dotted prefix to prevent name clashes, can be reopened anywhere, and open brings short names into a local scope.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Dependent-Type-Theory/",
      sectionId: "namespaces",
      quoteExact:
        "The open command brings the shorter names into the current context. Often, when you import a module, you will want to open one or more of the namespaces",
      fallbackIndex: 2
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Country Code vs Speed-Dial Contacts",
        takeaway:
          "A namespace adds a tidy family prefix like PhoneBook.callHome so names never clash — and open acts like a temporary speed-dial button!",
        analogy: {
          world: "Country Code vs Speed-Dial Contacts",
          setting:
            "Dialing outside the neighborhood needs the full name PhoneBook.callHome, while open PhoneBook puts the short name on speed-dial!",
          icon: "curtain",
          bridge: [
            { realLife: "Full phone number", inLean: "PhoneBook.callHome" },
            { realLife: "Speed-dial button", inLean: "open PhoneBook" },
            { realLife: "Hang up speed-dial", inLean: "end" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Click the 3 neighborhood views on the curtain! Inside PhoneBook or with speed-dial open, callHome works short; outside, use the full name PhoneBook.callHome.",
            durationMs: 3000,
            highlightCode:
              "namespace PhoneBookB1\ndef callHome (ext : Nat) : Nat := 555000 + ext\nend PhoneBookB1\nexample : PhoneBookB1.callHome 42 = 555042 := rfl",
            leanCheck:
              "namespace PhoneBookB1\ndef callHome (ext : Nat) : Nat := 555000 + ext\nend PhoneBookB1\nexample : PhoneBookB1.callHome 42 = 555042 := rfl",
            funTip:
              "Put open inside a section ... end so your speed-dial turns back off cleanly when you finish!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "PhoneBook Prefix & Speed-Dial Curtain",
              scenes: [
                {
                  id: "nb-in",
                  triggerLabel: "Inside namespace",
                  contextItems: [
                    { name: "callHome", value: "555000+ext", visible: true, highlight: true }
                  ],
                  goalOrResult: "callHome 42 = 555042",
                  note: "Inside namespace PhoneBook, you can use the short local name callHome!"
                },
                {
                  id: "nb-out",
                  triggerLabel: "Outside (Full)",
                  contextItems: [
                    { name: "callHome", value: "hidden", visible: false },
                    { name: "PhoneBook.fn", value: "Full Name", visible: true, highlight: true }
                  ],
                  goalOrResult: "PhoneBook.callHome 42 = 555042",
                  note: "Outside, the full family prefix keeps callHome from colliding with any other folder!"
                },
                {
                  id: "nb-open",
                  triggerLabel: "With open",
                  contextItems: [
                    { name: "callHome", value: "Speed-Dial!", visible: true, highlight: true }
                  ],
                  goalOrResult: "open PhoneBook → callHome 42",
                  note: "Speed-dial enabled! Short name callHome works again inside this section."
                }
              ],
              initialScene: 0,
              hint: "Click a scene to switch between Inside, Full Name, and Speed-Dial:"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Dial Test",
            caption:
              "Plug different scopes into the Phone Lookup Socket to see when the short name callHome connects and when you need the full country code!",
            durationMs: 2800,
            highlightCode:
              "section DialB2\nopen PhoneBookB2\nexample : callHome 42 = 555042 := rfl\nend DialB2",
            leanCheck:
              "namespace PhoneBookB2\ndef callHome (ext : Nat) : Nat := 555000 + ext\nend PhoneBookB2\nsection DialB2\nopen PhoneBookB2\nexample : callHome 42 = 555042 := rfl\nend DialB2",
            visual: {
              template: "adapter-socket",
              socketName: "Name Lookup",
              socketSignature: "Resolve identifier callHome",
              callExample: "callHome 42",
              promptHint: "Click a scope to see whether short callHome connects:",
              adapters: [
                {
                  id: "na-in",
                  typeName: "Inside NS",
                  instanceName: "namespace",
                  behavior: "Short name resolves directly inside PhoneBook.",
                  sampleResult: "555042",
                  available: true,
                  selected: true
                },
                {
                  id: "na-open",
                  typeName: "open Scope",
                  instanceName: "section; open",
                  behavior: "Speed-dial brings callHome into this section only!",
                  sampleResult: "555042",
                  available: true
                },
                {
                  id: "na-out",
                  typeName: "Outside",
                  instanceName: "no open",
                  behavior: "Short name is unknown — dial PhoneBook.callHome instead!",
                  sampleResult: "Use full name",
                  available: false
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Best trick of all: you can REOPEN namespace PhoneBook later to add a new contact callOffice right beside callHome!",
            durationMs: 2800,
            highlightCode:
              "namespace PhoneBookB3\ndef callOffice (ext : Nat) : Nat := callHome ext + 1\nend PhoneBookB3\nexample : PhoneBookB3.callOffice 42 = 555043 := rfl",
            leanCheck:
              "namespace PhoneBookB3\ndef callHome (ext : Nat) : Nat := 555000 + ext\nend PhoneBookB3\nnamespace PhoneBookB3\ndef callOffice (ext : Nat) : Nat := callHome ext + 1\nend PhoneBookB3\nexample : PhoneBookB3.callOffice 42 = 555043 := rfl",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "Reopened PhoneBook Contacts",
              machineLabel: "PhoneBook Contacts",
              slots: [
                {
                  id: "pb1",
                  coinLabel: "42",
                  coinType: "Home",
                  outputLabel: "555042",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "Original contact PhoneBook.callHome 42 = 555042."
                },
                {
                  id: "pb2",
                  coinLabel: "42+",
                  coinType: "Office",
                  outputLabel: "555043",
                  outputType: "Nat",
                  chuteShape: "gem",
                  note: "Added later by reopening namespace PhoneBook — sees callHome directly!"
                }
              ],
              activeSlot: 1,
              hint: "Click a speed-dial slot to call original and reopened contacts:"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Reopenable C# namespace + Block-Scoped using",
        takeaway:
          "Lean's namespace works like C#'s reopenable namespace prefix, and wrapping open inside section ... end acts like a clean block-scoped using directive.",
        analogy: {
          world: "Reopenable Namespace & Scoped Import Table",
          setting:
            "Organize APIs under dotted prefixes, reopen namespaces across sections to extend them, and contain short imports inside section ... end.",
          icon: "curtain",
          bridge: [
            {
              realLife: "Qualified prefix",
              inLean: "namespace ... end",
              familiar: "C# namespace"
            },
            {
              realLife: "Short import",
              inLean: "open Foo",
              familiar: "using / import static"
            },
            {
              realLife: "Scoped using",
              inLean: "section; open",
              familiar: "Block-scoped using"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Curtain",
            caption:
              "Flip through namespace definition, qualified call, and section-scoped open — notice how clean symbol isolation stays once end closes!",
            durationMs: 3000,
            highlightCode:
              "namespace BillingO1\ndef tax (n : Nat) : Nat := n + 10\nend BillingO1\nsection\nopen BillingO1\nexample : tax 5 = 15 := rfl\nend",
            leanCheck:
              "namespace BillingO1\ndef tax (n : Nat) : Nat := n + 10\nend BillingO1\nsection UseBillO1\nopen BillingO1\nexample : tax 5 = 15 := rfl\nend UseBillO1",
            funTip:
              "Wrap open inside section ... end so short aliases never pollute downstream files or collide with another library's names!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "Namespace Prefix & Scoped open",
              scenes: [
                {
                  id: "no-ns",
                  triggerLabel: "namespace Billing",
                  contextItems: [
                    { name: "tax", value: "n + 10", visible: true, highlight: true }
                  ],
                  goalOrResult: "Defines Billing.tax",
                  note: "Every declaration inside receives the dotted prefix Billing."
                },
                {
                  id: "no-qual",
                  triggerLabel: "Qualified Only",
                  contextItems: [
                    { name: "Billing.tax", value: "Nat → Nat", visible: true, highlight: true },
                    { name: "tax", value: "not imported", visible: false }
                  ],
                  goalOrResult: "Billing.tax 5 = 15",
                  note: "Zero risk of colliding with Shipping.tax or Math.tax."
                },
                {
                  id: "no-open",
                  triggerLabel: "section; open",
                  contextItems: [
                    { name: "tax", value: "Billing.tax", visible: true, highlight: true }
                  ],
                  goalOrResult: "tax 5 = 15 (scoped!)",
                  note: "Short alias active ONLY until end — then disappears cleanly."
                }
              ],
              initialScene: 2,
              hint: "Click to inspect how namespace and section; open manage symbol tables:"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Lookup Socket",
            caption:
              "Test short vs qualified symbol lookup across all four contexts — even when two namespaces both define fee, qualified names never clash!",
            durationMs: 2800,
            highlightCode:
              "namespace BillingO2\ndef fee (n : Nat) : Nat := n + 2\nend BillingO2\nnamespace ShippingO2\ndef fee (n : Nat) : Nat := n + 5\nend ShippingO2\nexample : BillingO2.fee 10 + ShippingO2.fee 10 = 27 := rfl",
            leanCheck:
              "namespace BillingO2\ndef fee (n : Nat) : Nat := n + 2\nend BillingO2\nnamespace ShippingO2\ndef fee (n : Nat) : Nat := n + 5\nend ShippingO2\nexample : BillingO2.fee 10 + ShippingO2.fee 10 = 27 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "Symbol Table",
              socketSignature: "Resolve fee without name collision",
              callExample: "Billing.fee 10",
              promptHint: "Test how Lean resolves duplicate symbol names across namespaces:",
              adapters: [
                {
                  id: "oa-bill",
                  typeName: "Billing.fee",
                  instanceName: "Qualified",
                  behavior: "Unambiguously selects BillingO2.fee (10 + 2 = 12).",
                  sampleResult: "12",
                  available: true,
                  selected: true
                },
                {
                  id: "oa-ship",
                  typeName: "Shipping.fee",
                  instanceName: "Qualified",
                  behavior: "Unambiguously selects ShippingO2.fee (10 + 5 = 15).",
                  sampleResult: "15",
                  available: true
                },
                {
                  id: "oa-bare",
                  typeName: "bare fee",
                  instanceName: "Unopened",
                  behavior: "Not in scope at top level — prevents silent shadowing!",
                  sampleResult: "Unknown ident",
                  available: false
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare C# reopenable namespaces & Java static imports against Lean's namespace, reopening, and scoped open.",
            durationMs: 2800,
            highlightCode:
              "namespace BillingO3\ndef baseFee : Nat := 10\nend BillingO3\nnamespace BillingO3\ndef totalFee : Nat := baseFee + 5\nend BillingO3\nexample : BillingO3.totalFee = 15 := rfl",
            leanCheck:
              "namespace BillingO3\ndef baseFee : Nat := 10\nend BillingO3\nnamespace BillingO3\ndef totalFee : Nat := baseFee + 5\nend BillingO3\nexample : BillingO3.totalFee = 15 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "C# / Java",
              toLang: "Lean 4 Namespaces",
              fromCode: "namespace Billing { int BaseFee() => 10; }\nusing static Billing;",
              toCode: "namespace Billing\ndef baseFee : Nat := 10\nend Billing\nsection; open Billing; ...; end",
              mappings: [
                {
                  fromTerm: "C# namespace",
                  toTerm: "namespace ... end",
                  note: "Reopenable anywhere to add new helpers under the same prefix.",
                  active: true
                },
                {
                  fromTerm: "using / import static",
                  toTerm: "open Billing",
                  note: "Brings short identifiers into lexical scope.",
                  active: true
                },
                {
                  fromTerm: "File-wide pollution",
                  toTerm: "section; open ...; end",
                  note: "Confines short aliases strictly to one local block."
                }
              ],
              insightBanner:
                "Lean namespaces organize APIs cleanly while keeping reopening and scoped imports effortless."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Hierarchical Qualified Paths vs Scoped open",
        takeaway:
          "Lean decouples files from namespaces: any namespace can be reopened anywhere to add dot-notation helpers, and section; open gives OCaml let-open hygiene.",
        analogy: {
          world: "Extensible Qualified Name Tree",
          setting:
            "Namespaces form an open hierarchical trie independent of module files — open them locally like OCaml let open M in without leaking identifiers.",
          icon: "curtain",
          bridge: [
            {
              realLife: "Qualified path",
              inLean: "List.map",
              familiar: "import qualified"
            },
            {
              realLife: "Local open",
              inLean: "section; open",
              familiar: "OCaml let open"
            },
            {
              realLife: "Reopenable",
              inLean: "namespace Foo",
              familiar: "Extensible prefix"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Slide the curtain across Closed, Scoped open, and Reopened states to watch Lean's hierarchical name resolution in action!",
            durationMs: 3000,
            highlightCode:
              "namespace VecF1\ndef scale (k n : Nat) : Nat := k * n\nend VecF1\nnamespace VecF1\ndef double (n : Nat) : Nat := scale 2 n\nend VecF1\nexample : VecF1.double 6 = 12 := rfl",
            leanCheck:
              "namespace VecF1\ndef scale (k n : Nat) : Nat := k * n\nend VecF1\nnamespace VecF1\ndef double (n : Nat) : Nat := scale 2 n\nend VecF1\nexample : VecF1.double 6 = 12 := rfl",
            funTip:
              "Because namespaces are reopenable across files, you can reopen Nat or List anywhere to add custom dot-notation helpers!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "Hierarchical Namespace Trie & Reopening",
              scenes: [
                {
                  id: "nf-closed",
                  triggerLabel: "Closed (Qualified)",
                  contextItems: [
                    { name: "VecF1.scale", value: "Nat→Nat→Nat", visible: true, highlight: true },
                    { name: "scale", value: "not in scope", visible: false }
                  ],
                  goalOrResult: "VecF1.scale 2 6 = 12",
                  note: "Qualified lookup is always available with zero namespace pollution."
                },
                {
                  id: "nf-open",
                  triggerLabel: "Scoped open",
                  contextItems: [
                    { name: "scale", value: "VecF1.scale", visible: true, highlight: true }
                  ],
                  goalOrResult: "scale 2 6 = 12",
                  note: "Inside section; open VecF1, short names work just like OCaml let open."
                },
                {
                  id: "nf-reopen",
                  triggerLabel: "Reopened NS",
                  contextItems: [
                    { name: "scale", value: "Visible!", visible: true },
                    { name: "double", value: "scale 2 n", visible: true, highlight: true }
                  ],
                  goalOrResult: "VecF1.double 6 = 12",
                  note: "Reopening namespace VecF1 restores short access AND extends VecF1 with double!"
                }
              ],
              initialScene: 2,
              hint: "Explore Closed, Scoped open, and Reopened namespace states:"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Visibility Gate",
            caption:
              "Verify zero scope leakage at the Identifier Visibility Gate: shortFnF2 is visible inside namespace and inside section; open, yet blocked immediately after end!",
            durationMs: 2800,
            highlightCode:
              "namespace BoxF2\ndef shortFnF2 : Nat := 7\nend BoxF2\nsection OpenF2\nopen BoxF2\nexample : shortFnF2 = 7 := rfl\nend OpenF2\n#guard_msgs in #check shortFnF2",
            leanCheck:
              "namespace BoxF2\ndef shortFnF2 : Nat := 7\nend BoxF2\nsection OpenF2\nopen BoxF2\nexample : shortFnF2 = 7 := rfl\nend OpenF2\n/--\nerror: Unknown identifier `shortFnF2`\n-/\n#guard_msgs in\n#check shortFnF2",
            visual: {
              template: "bouncer-gate",
              title: "Identifier Scope Leakage Gate",
              gateRule: "Short name resolves only inside namespace or open section",
              scannerLabel: "Scope Resolver",
              visitors: [
                {
                  id: "nfv1",
                  name: "Inside BoxF",
                  badge: "namespace body",
                  pass: true,
                  verdict: "Admitted: Local Namespace",
                  reason:
                    "Inside namespace BoxF, shortFnF2 resolves directly."
                },
                {
                  id: "nfv2",
                  name: "section open",
                  badge: "open BoxF",
                  pass: true,
                  verdict: "Cleared: Scoped Import",
                  reason:
                    "open BoxF inside section temporarily exposes shortFnF2."
                },
                {
                  id: "nfv3",
                  name: "After end",
                  badge: "outer scope",
                  pass: false,
                  verdict: "Stopped: Scope Closed",
                  reason:
                    "Once end closes the section, shortFnF2 leaves scope so outer names stay conflict-free!"
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Map Haskell qualified imports and OCaml let open directly onto Lean's namespace + section; open.",
            durationMs: 2800,
            highlightCode:
              "namespace BoxF3\ndef pick (n : Nat) : Nat := n + 1\nend BoxF3\nexample : BoxF3.pick 9 = 10 := rfl",
            leanCheck:
              "namespace BoxF3\ndef pick (n : Nat) : Nat := n + 1\nend BoxF3\nexample : BoxF3.pick 9 = 10 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "OCaml / Haskell",
              toLang: "Lean 4 Namespaces",
              fromCode: "(* OCaml: let open Box in shortFn *)\n-- Haskell: import qualified Box as B",
              toCode: "section\nopen Box\nexample : shortFn = 7 := rfl\nend",
              mappings: [
                {
                  fromTerm: "import qualified",
                  toTerm: "Box.shortFn",
                  note: "Default behavior before open — zero ambiguity.",
                  active: true
                },
                {
                  fromTerm: "OCaml let open M in",
                  toTerm: "section; open M; ...; end",
                  note: "Strictly local short-name opening with zero outer leakage.",
                  active: true
                },
                {
                  fromTerm: "Closed module file",
                  toTerm: "Reopenable namespace",
                  note: "Any file can reopen a namespace to add lemmas or helpers."
                }
              ],
              insightBanner:
                "Lean separates module compilation units from namespaces so libraries compose seamlessly."
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Lightweight Extensible Namespaces vs Coq Module",
        takeaway:
          "Unlike Coq's heavyweight Module/Module Type functor system, Lean namespaces are lightweight reopenable prefixes with local opening via section; open.",
        analogy: {
          world: "Lightweight Extensible Proof Prefix Curtain",
          setting:
            "Prefix lemmas cleanly, reopen any namespace later to attach new theorems, and confine open commands inside section ... end.",
          icon: "curtain",
          bridge: [
            {
              realLife: "Name prefixing",
              inLean: "namespace Foo",
              familiar: "No functor weight"
            },
            {
              realLife: "Scoped import",
              inLean: "section; open",
              familiar: "Coq Local Import"
            },
            {
              realLife: "Reopen & extend",
              inLean: "namespace Foo",
              familiar: "Open extension"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Interactive Curtain",
            caption:
              "Toggle between initial namespace, qualified theorem lookup, and reopening the namespace later to prove a follow-up lemma using short names!",
            durationMs: 3000,
            highlightCode:
              "namespace ArithP1\ndef bump (n : Nat) : Nat := n + 1\nend ArithP1\nnamespace ArithP1\ntheorem bump_pos (n : Nat) : bump n > 0 := Nat.succ_pos n\nend ArithP1",
            leanCheck:
              "namespace ArithP1\ndef bump (n : Nat) : Nat := n + 1\nend ArithP1\nnamespace ArithP1\ntheorem bump_pos (n : Nat) : bump n > 0 := Nat.succ_pos n\nend ArithP1\n#check ArithP1.bump_pos",
            funTip:
              "Reopening a namespace like Nat or List lets you prove new dot-notation lemmas right in downstream files!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "Extensible Theorem Namespaces",
              scenes: [
                {
                  id: "np-def",
                  triggerLabel: "1. Define Arith",
                  contextItems: [
                    { name: "bump", value: "n + 1", visible: true, highlight: true }
                  ],
                  goalOrResult: "Defines ArithP1.bump",
                  note: "First block creates ArithP1.bump under the ArithP1 prefix."
                },
                {
                  id: "np-re",
                  triggerLabel: "2. Reopen & Prove",
                  contextItems: [
                    { name: "bump", value: "In scope!", visible: true },
                    { name: "bump_pos", value: "bump n > 0", visible: true, highlight: true }
                  ],
                  goalOrResult: "ArithP1.bump_pos : ∀ n, bump n > 0",
                  note: "Reopening namespace ArithP1 extends it with a theorem using short bump!"
                }
              ],
              initialScene: 1,
              hint: "Click to step from initial namespace to reopening with a theorem:"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Leak Guard",
            caption:
              "Confirm with #guard_msgs that wrapping open inside section ... end acts exactly like Coq's Local Import — zero outer-scope leakage!",
            durationMs: 2800,
            highlightCode:
              "namespace ArithP2\ndef stepP2 : Nat := 9\nend ArithP2\nsection LocalOpenP2\nopen ArithP2\nexample : stepP2 = 9 := rfl\nend LocalOpenP2\n#guard_msgs in #check stepP2",
            leanCheck:
              "namespace ArithP2\ndef stepP2 : Nat := 9\nend ArithP2\nsection LocalOpenP2\nopen ArithP2\nexample : stepP2 = 9 := rfl\nend LocalOpenP2\n/--\nerror: Unknown identifier `stepP2`\n-/\n#guard_msgs in\n#check stepP2",
            visual: {
              template: "bouncer-gate",
              title: "Scoped open Leak Guard",
              gateRule: "Short name valid inside section; open, rejected outside end",
              scannerLabel: "Namespace Guard",
              visitors: [
                {
                  id: "npv1",
                  name: "ArithP2.stepP2",
                  badge: "Qualified",
                  pass: true,
                  verdict: "Admitted: Always Accessible",
                  reason:
                    "Fully qualified identifier works cleanly anywhere in the file."
                },
                {
                  id: "npv2",
                  name: "stepP2 (open)",
                  badge: "Inside Section",
                  pass: true,
                  verdict: "Cleared: Local Import Active",
                  reason:
                    "Short name resolves cleanly while inside section LocalOpenP2."
                },
                {
                  id: "npv3",
                  name: "stepP2 (after)",
                  badge: "After end",
                  pass: false,
                  verdict: "Denied: Outer Context Clean",
                  reason:
                    "Lean raises Unknown identifier stepP2 immediately after end — zero namespace leak!"
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "p3",
            stepBadge: "3. Prover Bridge",
            caption:
              "Compare Coq's Module / Local Import with Lean 4's reopenable namespace and scoped open.",
            durationMs: 2800,
            highlightCode:
              "namespace ArithP3\ntheorem zero_lt_one : 0 < 1 := by decide\nend ArithP3\nexample : 0 < 1 := ArithP3.zero_lt_one",
            leanCheck:
              "namespace ArithP3\ntheorem zero_lt_one : 0 < 1 := by decide\nend ArithP3\nexample : 0 < 1 := ArithP3.zero_lt_one",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq Module / Import",
              toLang: "Lean 4 namespace / open",
              fromCode: "Module Arith.\n  Lemma zero_lt_one : 0 < 1. ...\nEnd Arith.\n(* Cannot reopen Module Arith later! *)",
              toCode: "namespace Arith\ntheorem zero_lt_one : 0 < 1 := by decide\nend Arith\n-- Reopen namespace Arith anytime!",
              mappings: [
                {
                  fromTerm: "Closed Coq Module",
                  toTerm: "Reopenable namespace",
                  note: "Pure naming prefix — reopen anywhere with zero functor ceremony.",
                  active: true
                },
                {
                  fromTerm: "Local Import M",
                  toTerm: "section; open M; ...; end",
                  note: "Restricts short identifiers cleanly to the enclosing section.",
                  active: true
                },
                {
                  fromTerm: "Selective Import",
                  toTerm: "open M (f g)",
                  note: "Import only specific names when avoiding collisions."
                }
              ],
              insightBanner:
                "Namespaces give Lean lightweight hierarchical organization plus effortless cross-file extension."
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #8. Dependent Pairs / Sigma Types (Σ a : α, β a  or  (a : α) × β a)      */
  /* ======================================================================== */
  {
    id: "tpil4-dtt-sigma-dependent-pair",
    conceptTag: "Dependent Pairs (Σ)",
    summary:
      "A dependent pair (Σ a : α, β a) bundles a first value with a second value whose very TYPE depends on the first value.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Dependent-Type-Theory/",
      sectionId: "what-makes-dependent-type-theory-dependent",
      quoteExact:
        "dependent Cartesian product types (a : α) × β a generalize the Cartesian product α × β in the same way. Dependent products are also called sigma types",
      quotePrefix: "generalize the notion of a function type α → β by allowing β to depend on a,",
      fallbackIndex: 6
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Mystery Bento Box Whose Tray Shape Matches Its Sticker (Σ)",
        takeaway:
          "In a normal pair (Nat × String), both tray shapes are fixed forever; in a Σ bento box, the sticker in slot 1 decides the shape of slot 2!",
        analogy: {
          world: "Mystery Shapeshifting Bento Box (Σ)",
          setting:
            "Pick the sticker in compartment 1 (true or false) and compartment 2 automatically morphs its cutout shape to hold a number or a word!",
          icon: "parcel",
          bridge: [
            { realLife: "Front sticker", inLean: ".1 : Bool" },
            { realLife: "Morphing tray", inLean: "BentoTray b" },
            { realLife: "Packed bento", inLean: "⟨true, 42⟩" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Drop a sticker coin (true or false) into the Mystery Bento Machine! Picking true morphs tray 2 into a Nat number tray (42); picking false morphs tray 2 into a String word tray (\"sushi\")!",
            durationMs: 3000,
            highlightCode:
              "abbrev BentoB1 : Bool → Type | true => Nat | false => String\ndef boxNumB1 : Σ b : Bool, BentoB1 b := ⟨true, 42⟩\ndef boxStrB1 : Σ b : Bool, BentoB1 b := ⟨false, \"sushi\"⟩",
            leanCheck:
              "abbrev BentoB1 : Bool → Type\n  | true => Nat\n  | false => String\ndef boxNumB1 : Σ b : Bool, BentoB1 b := ⟨true, 42⟩\ndef boxStrB1 : Σ b : Bool, BentoB1 b := ⟨false, \"sushi\"⟩\nexample : boxNumB1.1 = true := rfl\nexample : boxNumB1.2 = (42 : Nat) := rfl\nexample : boxStrB1.2 = \"sushi\" := rfl",
            funTip:
              "Notice BOTH ⟨true, 42⟩ AND ⟨false, \"sushi\"⟩ share the exact same Σ bento box type — even though their second compartments have different shapes!",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "Mystery Bento Box Dispenser (Σ)",
              machineLabel: "Σ b : Bool, Bento b",
              slots: [
                {
                  id: "sb-t",
                  coinLabel: "true",
                  coinType: "Bool",
                  outputLabel: "⟨true, 42⟩",
                  outputType: "Bento true",
                  chuteShape: "gem",
                  note: "Sticker true → tray 2 morphs into Nat and holds 42!"
                },
                {
                  id: "sb-f",
                  coinLabel: "false",
                  coinType: "Bool",
                  outputLabel: "⟨false,\"hi\"⟩",
                  outputType: "String",
                  chuteShape: "capsule",
                  note: "Sticker false → tray 2 morphs into String and holds a word!"
                },
                {
                  id: "sb-4",
                  coinLabel: "4",
                  coinType: "Size",
                  outputLabel: "⟨4, slot 3⟩",
                  outputType: "Fin 5",
                  chuteShape: "box",
                  note: "Sticker 4 → tray 2 guarantees a slot strictly smaller than 5!"
                }
              ],
              activeSlot: 0,
              hint: "Click a sticker coin to watch compartment 2 morph its shape:"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Morph Dial",
            caption:
              "Turn the Bento Sticker Dial to inspect how compartment 1 (.1) controls the exact allowed shape of compartment 2 (.2)!",
            durationMs: 2800,
            highlightCode:
              "def boundedB2 : Σ n : Nat, Fin (n + 1) := ⟨4, ⟨3, by decide⟩⟩\nexample : boundedB2.1 = 4 ∧ boundedB2.2.val = 3 := ⟨rfl, rfl⟩",
            leanCheck:
              "def boundedB2 : Σ n : Nat, Fin (n + 1) := ⟨4, ⟨3, by decide⟩⟩\nexample : boundedB2.1 = 4 ∧ boundedB2.2.val = 3 := ⟨rfl, rfl⟩",
            visual: {
              template: "dependent-dial",
              title: "How Sticker .1 Controls Tray .2",
              signature: "Σ a : α, Tray a",
              inputParam: "Sticker (.1)",
              promptHint: "Dial a sticker value to see compartment 2's shape change:",
              cases: [
                {
                  id: "bd-t",
                  inputValue: "true",
                  inputBadge: "Bool",
                  resultingType: "Nat (Number)",
                  sampleOutput: "42",
                  note: "When .1 is true, .2 MUST be a whole number!",
                  role: "type",
                  selected: true
                },
                {
                  id: "bd-f",
                  inputValue: "false",
                  inputBadge: "Bool",
                  resultingType: "String (Word)",
                  sampleOutput: "\"sushi\"",
                  note: "When .1 is false, .2 MUST be text!",
                  role: "value"
                },
                {
                  id: "bd-4",
                  inputValue: "n = 4",
                  inputBadge: "Nat",
                  resultingType: "Fin 5 (0..4)",
                  sampleOutput: "3 < 5 ✓",
                  note: "The box carries its own size limit right on sticker .1!",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Unpack any Σ bento box with .1 (the sticker) and .2 (the item inside)! Click both boxes below to inspect what pops out.",
            durationMs: 2800,
            highlightCode:
              "def bagB3 : (α : Type) × List α := ⟨Nat, [1, 2, 3]⟩\nexample : bagB3.2.length = 3 := rfl",
            leanCheck:
              "def bagB3 : (α : Type) × List α := ⟨Nat, [1, 2, 3]⟩\nexample : bagB3.2.length = 3 := rfl",
            visual: {
              template: "function-pipe",
              machineName: "Unpack Σ Bento (.1 / .2)",
              machineSignature: "Σ b, Bento b → Sticker & Tray",
              input: { label: "⟨true, 42⟩", type: "Σ b, Bento b", stage: "inside" },
              stages: [
                { label: "Read .1", sublabel: "Sticker = true", active: true, role: "type" },
                { label: "Open .2", sublabel: "Tray : Nat", active: true, role: "value" }
              ],
              output: { label: "42 : Nat", type: "Bento true", visible: true, role: "value" },
              interactiveInputs: [
                { label: "⟨true, 42⟩", result: ".1=true, .2=42", note: "Sticker true guarantees .2 is a Nat!" },
                { label: "⟨false, \"sushi\"⟩", result: ".1=false, .2=\"sushi\"", note: "Sticker false guarantees .2 is a String!" },
                { label: "⟨Nat, [1,2,3]⟩", result: "length = 3", note: "Even a type itself can be sticker .1!" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compiler-Native Discriminated Union { tag, payload }",
        takeaway:
          "Sigma types (Σ a : α, β a) generalize TypeScript discriminated unions to arbitrary runtime values — bundling a tag with a payload whose type is computed from that tag.",
        analogy: {
          world: "Compiler-Checked { tag, payload } Container",
          setting:
            "Instead of manually writing tagged union interfaces, Lean lets any value (Bool, Nat length, or even a Type) serve as field .1 computing the exact type of field .2.",
          icon: "parcel",
          bridge: [
            {
              realLife: "Tag field",
              inLean: "pair.1",
              familiar: "discriminant tag"
            },
            {
              realLife: "Typed payload",
              inLean: "pair.2 : β pair.1",
              familiar: "PayloadFor<T>"
            },
            {
              realLife: "Packed struct",
              inLean: "⟨tag, payload⟩",
              familiar: "{ tag, payload }"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Lab",
            caption:
              "Dial tag values true, false, or length 4 to watch Lean compute the exact payload type of field .2 from field .1 automatically!",
            durationMs: 3000,
            highlightCode:
              "abbrev PayloadO1 : Bool → Type | true => Nat | false => String\ndef msgNumO1 : Σ b : Bool, PayloadO1 b := ⟨true, 42⟩",
            leanCheck:
              "abbrev PayloadO1 : Bool → Type\n  | true => Nat\n  | false => String\ndef msgNumO1 : Σ b : Bool, PayloadO1 b := ⟨true, 42⟩\ndef msgStrO1 : Σ b : Bool, PayloadO1 b := ⟨false, \"ok\"⟩\nexample : msgNumO1.1 = true := rfl\nexample : msgNumO1.2 = (42 : Nat) := rfl\nexample : msgStrO1.2 = \"ok\" := rfl",
            funTip:
              "Sigma types go beyond TypeScript discriminated unions: your tag can be a runtime array length n guaranteeing index .2 : Fin (n + 1) is always in bounds!",
            visual: {
              template: "dependent-dial",
              title: "Discriminated Union Payload Type",
              signature: "Σ tag, PayloadFor tag",
              inputParam: "Tag (.1)",
              promptHint: "Dial a tag value to inspect the computed payload type:",
              cases: [
                {
                  id: "od-t",
                  inputValue: "true",
                  inputBadge: "Bool",
                  resultingType: "Nat",
                  sampleOutput: "⟨true, 42⟩",
                  note: "Tag true requires a numeric payload; a String won't compile!",
                  role: "type",
                  selected: true
                },
                {
                  id: "od-f",
                  inputValue: "false",
                  inputBadge: "Bool",
                  resultingType: "String",
                  sampleOutput: "⟨false, \"ok\"⟩",
                  note: "Tag false requires a String payload.",
                  role: "value"
                },
                {
                  id: "od-len",
                  inputValue: "len = 4",
                  inputBadge: "Nat",
                  resultingType: "Fin 5",
                  sampleOutput: "⟨4, idx 3⟩",
                  note: "Tag is a runtime length bounding the payload index at compile time!",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Dispenser",
            caption:
              "Even a Type itself can be the tag! Pack heterogeneous lists into ONE uniform type (α : Type) × List α without casting to Object or any.",
            durationMs: 2800,
            highlightCode:
              "def dynListO2 : (α : Type) × List α := ⟨Nat, [1, 2, 3]⟩\nexample : dynListO2.2.length = 3 := rfl",
            leanCheck:
              "def dynListO2 : (α : Type) × List α := ⟨Nat, [1, 2, 3]⟩\ndef dynBoolO2 : (α : Type) × List α := ⟨Bool, [true]⟩\nexample : dynListO2.2.length = 3 := rfl\nexample : dynBoolO2.2.length = 1 := rfl",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "Type-Tagged List Container",
              machineLabel: "(α : Type) × List α",
              slots: [
                {
                  id: "so-nat",
                  coinLabel: "Nat",
                  coinType: "Type",
                  outputLabel: "⟨Nat,[1,2]⟩",
                  outputType: "List Nat",
                  chuteShape: "gem",
                  note: "Stores Nat alongside a statically typed List Nat — zero unsafe casts!"
                },
                {
                  id: "so-bool",
                  coinLabel: "Bool",
                  coinType: "Type",
                  outputLabel: "⟨Bool,[T]⟩",
                  outputType: "List Bool",
                  chuteShape: "capsule",
                  note: "Stores Bool alongside a List Bool under the exact same container type!"
                }
              ],
              activeSlot: 0,
              hint: "Click a Type tag to dispense a strongly typed (α : Type) × List α pair:"
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare TypeScript discriminated unions and Java Object[] wrappers with Lean's compiler-verified Sigma types.",
            durationMs: 2800,
            highlightCode:
              "def boundedO3 : Σ n : Nat, Fin (n + 1) := ⟨4, ⟨3, by decide⟩⟩\nexample : boundedO3.2.val = 3 := rfl",
            leanCheck:
              "def boundedO3 : Σ n : Nat, Fin (n + 1) := ⟨4, ⟨3, by decide⟩⟩\nexample : boundedO3.2.val = 3 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript Discriminated Union",
              toLang: "Lean 4 Sigma Type (Σ)",
              fromCode: "type Box = { tag: true; val: number }\n         | { tag: false; val: string };",
              toCode: "abbrev Payload : Bool → Type | true => Nat | false => String\ndef box : Σ b : Bool, Payload b := ⟨true, 42⟩",
              mappings: [
                {
                  fromTerm: "box.tag",
                  toTerm: "box.1",
                  note: "First projection carries the discriminant value.",
                  active: true
                },
                {
                  fromTerm: "box.val (narrowed)",
                  toTerm: "box.2 : Payload box.1",
                  note: "Type checker narrows .2 automatically from .1!",
                  active: true
                },
                {
                  fromTerm: "List<Object>",
                  toTerm: "List ((α : Type) × List α)",
                  note: "Heterogeneous collections with preserved static type info."
                }
              ],
              insightBanner:
                "Sigma types generalize tagged unions from finite enums to any type-computing function β : α → Type."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Dependent Sum Σ — Existential GADT Without Boilerplate",
        takeaway:
          "Sigma types (a : α) × β a are dependent sums: they generalize Cartesian products α × β just as Π generalizes →, replacing existential GADT wrappers in one line.",
        analogy: {
          world: "Dependent Sum Dispenser (Σ / (a : α) × β a)",
          setting:
            "Bundle any witness value (or type) a with a payload of type β a using ⟨a, b⟩, and project back computationally with .1 and .2.",
          icon: "parcel",
          bridge: [
            {
              realLife: "Dependent sum",
              inLean: "(a : α) × β a",
              familiar: "Existential GADT"
            },
            {
              realLife: "Constructor",
              inLean: "⟨a, b⟩ / Sigma.mk",
              familiar: "Pair intro"
            },
            {
              realLife: "Projections",
              inLean: ".1 and .2",
              familiar: "Dependent fst/snd"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Pack heterogeneous typed lists into ONE Lean type (α : Type) × List α! Click Nat, Bool, or Str to dispense a dependent sum pair without defining a single GADT!",
            durationMs: 3000,
            highlightCode:
              "def dynListF1 : List ((α : Type) × List α) :=\n  [⟨Nat, [1, 2, 3]⟩, ⟨Bool, [true]⟩, ⟨String, [\"a\"]⟩]",
            leanCheck:
              "def dynListF1 : List ((α : Type) × List α) :=\n  [⟨Nat, [1, 2, 3]⟩, ⟨Bool, [true]⟩, ⟨String, [\"a\"]⟩]\nexample : dynListF1.length = 3 := rfl",
            funTip:
              "(α : Type) × List α and Σ α : Type, List α are literally the exact same Lean type!",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "One-Line Existential GADT: (α : Type) × List α",
              machineLabel: "(α : Type) × List α",
              slots: [
                {
                  id: "sf-nat",
                  coinLabel: "Nat",
                  coinType: "Type",
                  outputLabel: "⟨Nat,[1,2]⟩",
                  outputType: "List Nat",
                  chuteShape: "gem",
                  note: "Packs witness type Nat with [1, 2, 3] : List Nat."
                },
                {
                  id: "sf-bool",
                  coinLabel: "Bool",
                  coinType: "Type",
                  outputLabel: "⟨Bool,[T]⟩",
                  outputType: "List Bool",
                  chuteShape: "capsule",
                  note: "Packs witness type Bool with [true] : List Bool."
                },
                {
                  id: "sf-str",
                  coinLabel: "Str",
                  coinType: "Type",
                  outputLabel: "⟨Str,[\"a\"]⟩",
                  outputType: "List Str",
                  chuteShape: "box",
                  note: "Packs witness type String with [\"a\"] : List String."
                }
              ],
              activeSlot: 0,
              hint: "Choose a witness type α to pack a dependent sum pair:"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Sigma Dial",
            caption:
              "Inspect dependent projections: .1 has type α, while .2 has the dependent type β pair.1 (generalizing snd : α × β → β)!",
            durationMs: 2800,
            highlightCode:
              "abbrev BentoF2 : Bool → Type | true => Nat | false => String\ndef pF2 : Σ b : Bool, BentoF2 b := ⟨true, 42⟩\n#check (pF2.2 : BentoF2 pF2.1)",
            leanCheck:
              "abbrev BentoF2 : Bool → Type\n  | true => Nat\n  | false => String\ndef pF2 : Σ b : Bool, BentoF2 b := ⟨true, 42⟩\n#check (pF2.2 : BentoF2 pF2.1)\nexample : pF2.2 = (42 : Nat) := rfl",
            visual: {
              template: "dependent-dial",
              title: "Dependent Second Projection (.2 : β p.1)",
              signature: "p.2 : β p.1",
              inputParam: "p.1 value",
              promptHint: "Dial p.1 to inspect the dependent type of p.2:",
              cases: [
                {
                  id: "fs-t",
                  inputValue: "true",
                  inputBadge: "Bool",
                  resultingType: "Bento true = Nat",
                  sampleOutput: "p.2 = 42",
                  note: "Since Bento is abbrev, Bento true reduces to Nat cleanly.",
                  role: "type",
                  selected: true
                },
                {
                  id: "fs-f",
                  inputValue: "false",
                  inputBadge: "Bool",
                  resultingType: "Bento false",
                  sampleOutput: "p.2 = \"sushi\"",
                  note: "p.2 carries type String when p.1 = false.",
                  role: "value"
                },
                {
                  id: "fs-n",
                  inputValue: "n = 4",
                  inputBadge: "Nat",
                  resultingType: "Fin (4 + 1)",
                  sampleOutput: "p.2 = ⟨3, _⟩",
                  note: "Classic indexed dependent sum Σ n, Fin (n + 1).",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Compare Haskell's existential GADT wrapper with Lean's built-in Sigma syntax (a : α) × β a and Σ a, β a.",
            durationMs: 2800,
            highlightCode:
              "def boundedF3 : Σ n : Nat, Fin (n + 1) := ⟨4, ⟨3, by decide⟩⟩\nexample : boundedF3.1 = 4 := rfl",
            leanCheck:
              "def boundedF3 : Σ n : Nat, Fin (n + 1) := ⟨4, ⟨3, by decide⟩⟩\nexample : boundedF3.1 = 4 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell Existential GADT",
              toLang: "Lean 4 Sigma (Σ)",
              fromCode: "data DynList where\n  DynList :: [a] -> DynList\n-- type a is erased on pack!",
              toCode: "def DynList := (α : Type) × List α\ndef xs : DynList := ⟨Nat, [1, 2, 3]⟩",
              mappings: [
                {
                  fromTerm: "α × β (non-dep)",
                  toTerm: "(a : α) × β a",
                  note: "Special case when β ignores a is ordinary product α × β.",
                  active: true
                },
                {
                  fromTerm: "Existential GADT",
                  toTerm: "Σ α : Type, List α",
                  note: "Built-in dependent sum with first-class .1 and .2 projections.",
                  active: true
                },
                {
                  fromTerm: "MkPair a b",
                  toTerm: "⟨a, b⟩ or Sigma.mk a b",
                  note: "Anonymous angle brackets work for any single-constructor structure."
                }
              ],
              insightBanner:
                "Just as Π generalizes → to dependent functions, Σ generalizes × to dependent pairs."
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Computational Sigma (Type) Foreshadowing Exists (Prop)",
        takeaway:
          "Sigma (Σ a : α, β a) lives in Type with computational projections .1/.2 (matching Coq's sigT), whereas Exists (∃) lives in Prop and hides its witness.",
        analogy: {
          world: "Computational Dependent Sum (sigT / Σ)",
          setting:
            "Unlike Prop's ∃, Type-level Σ retains both witness .1 and dependent evidence .2 computationally so both reduce by rfl.",
          icon: "parcel",
          bridge: [
            {
              realLife: "Type-level Σ",
              inLean: "Σ a, β a",
              familiar: "Coq sigT"
            },
            {
              realLife: "Witness proj",
              inLean: "s.1 / s.2",
              familiar: "projT1 / projT2"
            },
            {
              realLife: "Product syntax",
              inLean: "(a : α) × β a",
              familiar: "Agda Σ"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Dependent Dial",
            caption:
              "Dial Σ n : Nat, Fin (n + 1) across n = 0, 2, 4! Because Σ lives in Type, both s.1 and s.2 compute directly and verify by rfl.",
            durationMs: 3000,
            highlightCode:
              "def boundP1 : Σ n : Nat, Fin (n + 1) := ⟨4, ⟨3, by decide⟩⟩\nexample : boundP1.1 = 4 ∧ boundP1.2.val = 3 := ⟨rfl, rfl⟩",
            leanCheck:
              "def boundP1 : Σ n : Nat, Fin (n + 1) := ⟨4, ⟨3, by decide⟩⟩\nexample : boundP1.1 = 4 ∧ boundP1.2.val = 3 := ⟨rfl, rfl⟩",
            funTip:
              "Memorize the duality: Σ a, β a lives in Type (Coq sigT, computable .1/.2), while ∃ a, p a lives in Prop (Coq ex, witness erased)!",
            visual: {
              template: "dependent-dial",
              title: "Computational Projections of Σ n, Fin (n+1)",
              signature: "s : Σ n : Nat, Fin (n + 1)",
              inputParam: "Witness s.1",
              promptHint: "Dial witness n to see the fiber Fin (n + 1):",
              cases: [
                {
                  id: "ps-0",
                  inputValue: "n = 0",
                  inputBadge: "s.1",
                  resultingType: "Fin 1",
                  sampleOutput: "⟨0, ⟨0, _⟩⟩",
                  note: "Only 0 fits below 1; s.1 = 0 and s.2.val = 0 both reduce by rfl.",
                  role: "type",
                  selected: true
                },
                {
                  id: "ps-2",
                  inputValue: "n = 2",
                  inputBadge: "s.1",
                  resultingType: "Fin 3",
                  sampleOutput: "⟨2, ⟨1, _⟩⟩",
                  note: "s.2 has dependent type Fin (s.1 + 1) = Fin 3.",
                  role: "value"
                },
                {
                  id: "ps-4",
                  inputValue: "n = 4",
                  inputBadge: "s.1",
                  resultingType: "Fin 5",
                  sampleOutput: "⟨4, ⟨3, _⟩⟩",
                  note: "projT1/projT2 in Coq become concise s.1 / s.2 in Lean 4!",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Dispenser",
            caption:
              "Construct Sigma.mk capsules for both indexed families and type-carrying pairs — every projection computes definitionally.",
            durationMs: 2800,
            highlightCode:
              "def pairP2 : (α : Type) × List α := Sigma.mk Nat [1, 2, 3]\nexample : pairP2.1 = Nat ∧ pairP2.2.length = 3 := ⟨rfl, rfl⟩",
            leanCheck:
              "def pairP2 : (α : Type) × List α := Sigma.mk Nat [1, 2, 3]\nexample : pairP2.1 = Nat ∧ pairP2.2.length = 3 := ⟨rfl, rfl⟩",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "Sigma.mk Capsules in Type",
              machineLabel: "Sigma.mk : (a:α)→β a→Σ",
              slots: [
                {
                  id: "sp-nat",
                  coinLabel: "Nat",
                  coinType: "α",
                  outputLabel: "⟨Nat,[1,2]⟩",
                  outputType: "Type 1",
                  chuteShape: "gem",
                  note: "(α : Type) × List α lives in Type 1 because α : Type 0."
                },
                {
                  id: "sp-4",
                  coinLabel: "4",
                  coinType: "Nat",
                  outputLabel: "⟨4, Fin 5⟩",
                  outputType: "Type 0",
                  chuteShape: "capsule",
                  note: "Σ n : Nat, Fin (n + 1) lives in Type 0 with computable .1 and .2."
                }
              ],
              activeSlot: 0,
              hint: "Click a witness to construct a computational Sigma.mk pair:"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Curry-Howard",
            caption:
              "Preview the Curry-Howard bridge ahead in Ch. 4: Σ in Type mirrors ∃ in Prop, with universe level controlling witness visibility!",
            durationMs: 2800,
            highlightCode:
              "example : (Σ n : Nat, Fin (n + 1)) := ⟨2, ⟨1, by decide⟩⟩",
            leanCheck:
              "example : (Σ n : Nat, Fin (n + 1)) := ⟨2, ⟨1, by decide⟩⟩\nexample : (∃ n : Nat, n < 3) := ⟨2, by decide⟩",
            visual: {
              template: "curry-howard",
              leftTitle: "Type: Sigma (Σ / sigT)",
              rightTitle: "Prop: Exists (∃ / ex)",
              bridgeLabel: "Computational vs Erased Witness",
              unified: false,
              rows: [
                {
                  leftCode: "Σ a : α, β a",
                  leftLabel: "Lives in Type (max u v)",
                  rightCode: "∃ a : α, p a",
                  rightLabel: "Lives in Prop (Sort 0)",
                  active: true
                },
                {
                  leftCode: "Sigma.mk a b / ⟨a, b⟩",
                  leftLabel: "Retains witness a",
                  rightCode: "Exists.intro a h / ⟨a, h⟩",
                  rightLabel: "Hides witness a",
                  active: true
                },
                {
                  leftCode: "s.1 and s.2",
                  leftLabel: "Computable projections",
                  rightCode: "Exists.elim (Prop only)",
                  rightLabel: "No data extraction"
                }
              ]
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #9. Implication & Modus Ponens (p → q = Function on Proofs)              */
  /* ======================================================================== */
  {
    id: "tpil4-prop-implication-modus-ponens",
    conceptTag: "Implication & Modus Ponens",
    summary:
      "Implication p → q is literally a function transforming any proof of p into a proof of q, so Modus Ponens is plain function application (hpq hp).",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Propositions-and-Proofs/",
      sectionId: "propositions-as-types",
      quoteExact:
        "implication between propositions p and q corresponds to having a function that takes any element of p to an element of q.",
      quotePrefix: "pass back and forth between Implies p q and p → q. In other words,",
      fallbackIndex: 11
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Ticket-Exchange Kiosk (p → q)",
        takeaway:
          "An 'if p then q' rule in Lean (p → q) is literally a ticket-exchange machine: drop in a valid p-ticket and a shiny q-ticket drops right out!",
        analogy: {
          world: "Ticket-Exchange Kiosk (p → q)",
          setting:
            "At the carnival kiosk labeled p → q, you never argue about logic — you simply feed a p-ticket into the slot and collect a fresh q-ticket!",
          icon: "vending",
          bridge: [
            { realLife: "Exchange kiosk", inLean: "hpq : p → q" },
            { realLife: "Trade ticket in", inLean: "hpq hp : q" },
            { realLife: "Build a kiosk", inLean: "fun hp => ..." }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Drop a valid ticket coin into the p → q Ticket-Exchange Kiosk! Feeding hp : p into hpq : p → q immediately hands you hpq hp : q!",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) (hp : p) (hpq : p → q) : q := hpq hp",
            leanCheck:
              "example (p q : Prop) (hp : p) (hpq : p → q) : q := hpq hp",
            funTip:
              "Using an 'if p then q' rule needs NO special command in Lean — just put the rule next to the ticket: hpq hp!",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "Trade a p-Ticket for a q-Ticket!",
              machineLabel: "hpq : p → q Kiosk",
              slots: [
                {
                  id: "tk-hp",
                  coinLabel: "hp",
                  coinType: "p",
                  outputLabel: "hpq hp",
                  outputType: "q",
                  chuteShape: "ticket",
                  note: "Drop your p-ticket into hpq and collect a guaranteed q-ticket!"
                },
                {
                  id: "tk-rfl",
                  coinLabel: "rfl",
                  coinType: "2=2",
                  outputLabel: "f rfl",
                  outputType: "True",
                  chuteShape: "ticket",
                  note: "Works for ANY statement — feed a real proof in, get the promised proof out!"
                },
                {
                  id: "tk-const",
                  coinLabel: "any",
                  coinType: "p",
                  outputLabel: "hq",
                  outputType: "q",
                  chuteShape: "gem",
                  note: "A constant kiosk (fun _ => hq) hands out your spare q-ticket no matter what enters!"
                }
              ],
              activeSlot: 0,
              hint: "Click a ticket coin to trade it through the p → q kiosk:"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Forge a Chain",
            caption:
              "Strike the forge to weld two kiosks together! First hpq turns p into q, then hqr turns q into r — giving a brand-new p → r machine: fun hp => hqr (hpq hp)!",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) (hpq : p → q) (hqr : q → r) : p → r :=\n  fun hp => hqr (hpq hp)",
            leanCheck:
              "example (p q r : Prop) (hpq : p → q) (hqr : q → r) : p → r :=\n  fun hp => hqr (hpq hp)",
            visual: {
              template: "lock-and-key",
              mode: "forge",
              lockTitle: "Weld Two Ticket Kiosks Into p → r",
              lockExpr: "fun hp => hqr (hpq hp)",
              keys: [
                {
                  id: "fk1",
                  label: "hpq : p → q",
                  fitsLabel: "Turns p into q",
                  inserted: true,
                  role: "proof"
                },
                {
                  id: "fk2",
                  label: "hqr : q → r",
                  fitsLabel: "Turns q into r",
                  inserted: true,
                  role: "proof"
                }
              ],
              unlocked: true,
              forgeOutput: "p → r Ticket",
              funCaption: "Click the forge to weld p → q and q → r into one p → r ticket maker!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Send a ticket all the way through the two-kiosk pipe! Try both tickets below to watch each exchange happen step by step.",
            durationMs: 2800,
            highlightCode: "example (p q : Prop) (hq : q) : p → q := fun _ => hq",
            leanCheck:
              "example (p q : Prop) (hq : q) : p → q := fun _ => hq\nexample (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r := hqr (hpq hp)",
            visual: {
              template: "function-pipe",
              machineName: "Two-Kiosk Relay (hqr ∘ hpq)",
              machineSignature: "p → r",
              input: { label: "hp", type: "p", stage: "inside" },
              stages: [
                { label: "Kiosk 1", sublabel: "hpq : p → q", active: true, role: "proof" },
                { label: "Kiosk 2", sublabel: "hqr : q → r", active: true, role: "proof" }
              ],
              output: { label: "hqr (hpq hp)", type: "r", visible: true, role: "proof" },
              interactiveInputs: [
                { label: "hp : p", result: "hqr (hpq hp) : r", note: "p → q → r in two exchanges!" },
                { label: "spare hq", result: "fun _ => hq : p → q", note: "Ignores input and returns hq!" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Implication = Typed Method Q transform(P proof)",
        takeaway:
          "Lean does not need a separate Implies connective: p → q is literally Function<P, Q>, and Modus Ponens is simply calling hpq(hp).",
        analogy: {
          world: "Typed Proof-Transformer Interface",
          setting:
            "Every implication p → q behaves identically to a strongly typed converter method Q apply(P proof) that chains via composition.",
          icon: "vending",
          bridge: [
            {
              realLife: "Implication",
              inLean: "hpq : p → q",
              familiar: "Function<P, Q>"
            },
            {
              realLife: "Modus Ponens",
              inLean: "hpq hp",
              familiar: "hpq.apply(hp)"
            },
            {
              realLife: "Compose rules",
              inLean: "fun hp => hqr (hpq hp)",
              familiar: "hpq.andThen(hqr)"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Play With It",
            caption:
              "Invoke hpq hp just like calling a typed converter method! Pass a P proof object in, and Lean guarantees a Q proof object out.",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) (hp : p) (hpq : p → q) : q := hpq hp",
            leanCheck:
              "example (p q : Prop) (hp : p) (hpq : p → q) : q := hpq hp",
            funTip:
              "In Lean, Modus Ponens is NOT a special theorem-proving command — it is literally calling a function!",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "Invoke hpq : Function<P, Q>",
              machineLabel: "hpq : p → q",
              slots: [
                {
                  id: "ok1",
                  coinLabel: "hp",
                  coinType: "P",
                  outputLabel: "hpq hp",
                  outputType: "Q",
                  chuteShape: "ticket",
                  note: "Equivalent to Q q = hpq.apply(hp) — Modus Ponens in 6 characters!"
                },
                {
                  id: "ok2",
                  coinLabel: "hq",
                  coinType: "Q",
                  outputLabel: "hqr hq",
                  outputType: "R",
                  chuteShape: "gem",
                  note: "Calling hqr with Q produces R with compile-time type safety."
                }
              ],
              activeSlot: 0,
              hint: "Click a proof argument to invoke the implication function:"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Chain Forge",
            caption:
              "Compose hpq : p → q and hqr : q → r into a single reusable p → r transformer — exact equivalent of Java's hpq.andThen(hqr).",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) (hpq : p → q) (hqr : q → r) : p → r :=\n  fun hp => hqr (hpq hp)",
            leanCheck:
              "example (p q r : Prop) (hpq : p → q) (hqr : q → r) : p → r :=\n  fun hp => hqr (hpq hp)",
            visual: {
              template: "lock-and-key",
              mode: "forge",
              lockTitle: "Compose Transformers (andThen)",
              lockExpr: "fun hp => hqr (hpq hp)",
              keys: [
                {
                  id: "of1",
                  label: "hpq : p → q",
                  fitsLabel: "Stage 1: P → Q",
                  inserted: true,
                  role: "proof"
                },
                {
                  id: "of2",
                  label: "hqr : q → r",
                  fitsLabel: "Stage 2: Q → R",
                  inserted: true,
                  role: "proof"
                }
              ],
              unlocked: true,
              forgeOutput: "p → r Method",
              funCaption: "Tap the forge to compose two typed proof methods into one!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Map Java/TypeScript typed callbacks and method composition directly onto Lean's implication proofs.",
            durationMs: 2800,
            highlightCode: "example (p q : Prop) (hq : q) : p → q := fun _ => hq",
            leanCheck: "example (p q : Prop) (hq : q) : p → q := fun _ => hq",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4 Propositions",
              fromCode: "const hpq: (hp: P) => Q;\nconst hpr = (hp: P): R => hqr(hpq(hp));",
              toCode: "example (hpq : p → q) (hqr : q → r) : p → r :=\n  fun hp => hqr (hpq hp)",
              mappings: [
                {
                  fromTerm: "(hp: P) => Q",
                  toTerm: "p → q",
                  note: "Implies p q is redundant because Lean's function arrow already does the job.",
                  active: true
                },
                {
                  fromTerm: "hpq(hp)",
                  toTerm: "hpq hp",
                  note: "Modus Ponens IS function call.",
                  active: true
                },
                {
                  fromTerm: "(_) => hq",
                  toTerm: "fun _ => hq",
                  note: "Constant function proves weakening: q → (p → q)."
                }
              ],
              insightBanner:
                "Proving p → q simply means implementing a total function from a proof of p to a proof of q."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Implication IS →, Modus Ponens IS Application",
        takeaway:
          "Under Curry-Howard, →-introduction is λ-abstraction (fun hp => ...), →-elimination (Modus Ponens) is juxtaposition (hpq hp), and syllogism is function composition (hqr ∘ hpq).",
        analogy: {
          world: "Curry-Howard Function Forge in Prop",
          setting:
            "Every combinator you already know in Type (id, const, flip (∘)) doubles immediately as a valid propositional theorem in Prop!",
          icon: "vending",
          bridge: [
            {
              realLife: "→-intro",
              inLean: "fun hp => ...",
              familiar: "Lambda \\hp ->"
            },
            {
              realLife: "→-elim (MP)",
              inLean: "hpq hp",
              familiar: "Application ($)"
            },
            {
              realLife: "Syllogism",
              inLean: "hqr ∘ hpq",
              familiar: "Function (.)"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Forge p → r by composing hpq : p → q and hqr : q → r! Hypothetical syllogism is literally Function.comp (hqr ∘ hpq)!",
            durationMs: 3000,
            highlightCode:
              "example (p q r : Prop) (hpq : p → q) (hqr : q → r) : p → r :=\n  hqr ∘ hpq",
            leanCheck:
              "example (p q r : Prop) (hpq : p → q) (hqr : q → r) : p → r :=\n  hqr ∘ hpq",
            funTip:
              "The K combinator (fun hq _ => hq) proves weakening, id proves p → p, and (∘) proves transitivity of implication!",
            visual: {
              template: "lock-and-key",
              mode: "forge",
              lockTitle: "Composition = Hypothetical Syllogism",
              lockExpr: "hqr ∘ hpq : p → r",
              keys: [
                {
                  id: "ff1",
                  label: "hpq : p → q",
                  fitsLabel: "Inner arrow",
                  inserted: true,
                  role: "proof"
                },
                {
                  id: "ff2",
                  label: "hqr : q → r",
                  fitsLabel: "Outer arrow",
                  inserted: true,
                  role: "proof"
                }
              ],
              unlocked: true,
              forgeOutput: "hqr ∘ hpq",
              funCaption: "Click to compose arrows directly inside Prop!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Apply Machine",
            caption:
              "Feed proof terms into implication arrows — plain juxtaposition hpq hp eliminates → with zero extra connective rules!",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (hp : p) (hpq : p → q) : q := hpq hp",
            leanCheck:
              "example (p q : Prop) (hp : p) (hpq : p → q) : q := hpq hp\nexample (p : Prop) : p → p := id",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "→-Elimination via Function Application",
              machineLabel: "Apply : (p→q) → p → q",
              slots: [
                {
                  id: "fm1",
                  coinLabel: "hp",
                  coinType: "p",
                  outputLabel: "hpq hp",
                  outputType: "q",
                  chuteShape: "ticket",
                  note: "Application hpq hp IS Modus Ponens!"
                },
                {
                  id: "fm2",
                  coinLabel: "id",
                  coinType: "p→p",
                  outputLabel: "id hp",
                  outputType: "p",
                  chuteShape: "gem",
                  note: "Standard library id : α → α works identically on Prop!"
                }
              ],
              activeSlot: 0,
              hint: "Click a proof term to apply an arrow in Prop:"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Curry-Howard",
            caption:
              "Side-by-side: every function combinator in Type is simultaneously an intuitionistic implication theorem in Prop.",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) : q → p → q := fun hq _ => hq",
            leanCheck:
              "example (p q : Prop) : q → p → q := fun hq _ => hq",
            visual: {
              template: "curry-howard",
              leftTitle: "Functions in Type",
              rightTitle: "Implications in Prop",
              bridgeLabel: "Identical Arrow Constructor →",
              unified: true,
              rows: [
                {
                  leftCode: "α → β",
                  leftLabel: "Function type",
                  rightCode: "p → q",
                  rightLabel: "Implication",
                  active: true
                },
                {
                  leftCode: "f x",
                  leftLabel: "Function application",
                  rightCode: "hpq hp",
                  rightLabel: "Modus Ponens (→E)",
                  active: true
                },
                {
                  leftCode: "g ∘ f / const",
                  leftLabel: "Composition / K",
                  rightCode: "hqr ∘ hpq / fun hq _ => hq",
                  rightLabel: "Syllogism / Weakening"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Natural Deduction →I / →E Collapsed Onto λ & App",
        takeaway:
          "Because Prop = Sort 0 shares dependent type theory's Π-formation, λ-abstraction, and application rules, Implies is redundant — →I is fun and →E is application.",
        analogy: {
          world: "Natural Deduction Collapsed Onto Π / λ / App",
          setting:
            "Zero extra kernel rules are needed for logical implication: λ-abstraction IS →I and application IS →E.",
          icon: "lock",
          bridge: [
            {
              realLife: "→-intro (→I)",
              inLean: "fun hp => ...",
              familiar: "Coq intro hp"
            },
            {
              realLife: "→-elim (→E)",
              inLean: "hpq hp",
              familiar: "Coq apply hpq"
            },
            {
              realLife: "Weakening (K)",
              inLean: "fun _ => hq",
              familiar: "Discard hyp"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Forge →I",
            caption:
              "Synthesize p → r directly in term mode via λ-abstraction (→I) wrapping nested application (→E) — no tactic script required.",
            durationMs: 3000,
            highlightCode:
              "example (p q r : Prop) (hpq : p → q) (hqr : q → r) : p → r :=\n  fun hp => hqr (hpq hp)",
            leanCheck:
              "example (p q r : Prop) (hpq : p → q) (hqr : q → r) : p → r :=\n  fun hp => hqr (hpq hp)",
            funTip:
              "Because → in Prop is just non-dependent Π in Sort 0, Lean's kernel needs ZERO dedicated rules for implication!",
            visual: {
              template: "lock-and-key",
              mode: "forge",
              lockTitle: "→I + →E Term Synthesis",
              lockExpr: "Γ ⊢ fun hp => hqr (hpq hp) : p → r",
              keys: [
                {
                  id: "pf1",
                  label: "hpq : p → q",
                  fitsLabel: "First →E step",
                  inserted: true,
                  role: "proof"
                },
                {
                  id: "pf2",
                  label: "hqr : q → r",
                  fitsLabel: "Second →E step",
                  inserted: true,
                  role: "proof"
                }
              ],
              unlocked: true,
              forgeOutput: "⊢ p → r ✓",
              funCaption: "Click to synthesize the term proof via →I and →E!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Apply →E",
            caption:
              "Trace forward →E chaining in term mode across both modus ponens and weakening (K-rule).",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (hp : p) (hpq : p → q) : q := hpq hp\nexample (p q : Prop) (hq : q) : p → q := fun _ => hq",
            leanCheck:
              "example (p q : Prop) (hp : p) (hpq : p → q) : q := hpq hp\nexample (p q : Prop) (hq : q) : p → q := fun _ => hq",
            visual: {
              template: "function-pipe",
              machineName: "Forward →E Deduction",
              machineSignature: "hp : p ⊢ hqr (hpq hp) : r",
              input: { label: "hp", type: "p", stage: "inside" },
              stages: [
                { label: "→E (hpq)", sublabel: "hpq hp : q", active: true, role: "proof" },
                { label: "→E (hqr)", sublabel: "hqr (hpq hp)", active: true, role: "proof" }
              ],
              output: { label: "r", type: "Prop", visible: true, role: "proof" },
              interactiveInputs: [
                { label: "hp : p", result: "hqr (hpq hp) : r", note: "Two forward →E eliminations" },
                { label: "hq : q", result: "fun _ => hq : p → q", note: "K-combinator proves weakening" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Term Board",
            caption:
              "Inspect the proof board: hypotheses hp, hpq, hqr close goal r cleanly in one term expression without dropping into tactics.",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  hqr (hpq hp)",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  hqr (hpq hp)",
            visual: {
              template: "proof-board",
              scopeLabel: "Term-Mode Natural Deduction",
              hypotheses: [
                { name: "hp", type: "p", used: true },
                { name: "hpq", type: "p → q", used: true },
                { name: "hqr", type: "q → r", used: true }
              ],
              tactic: {
                name: "hqr (hpq hp)",
                note: "Direct →E application term",
                active: true
              },
              goals: [{ expr: "r", status: "solved" }]
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #10. Proof Irrelevance (Any Two Proofs of p : Prop Are Equal by rfl)     */
  /* ======================================================================== */
  {
    id: "tpil4-prop-proof-irrelevance",
    conceptTag: "Proof Irrelevance",
    summary:
      "For any proposition p : Prop, Lean's kernel treats any two proofs h₁ h₂ : p as definitionally equal (rfl), because proofs only witness truth and carry zero runtime data.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Propositions-and-Proofs/",
      sectionId: "propositions-as-types",
      quoteExact:
        "Lean's kernel treats any two elements t1 t2 : p as being definitionally equal",
      quotePrefix: "Indeed, if p : Prop is any proposition,",
      fallbackIndex: 15
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Concert Entry Wristband (Prop) vs Bank Balance (Nat)",
        takeaway:
          "Whether you paid cash or card, both concert wristbands give identical entry — Lean treats EVERY valid proof of p : Prop as 100% identical (rfl), unlike numbers in Nat!",
        analogy: {
          world: "Concert Entry Wristband vs Bank Balance",
          setting:
            "At the concert door, all valid wristbands are identical (Paid = Paid!), whereas in your bank account, 0 dollars and 1 dollar stay strictly different!",
          icon: "scale",
          bridge: [
            { realLife: "Same entry pass", inLean: "h₁ = h₂ := rfl" },
            { realLife: "Different balances", inLean: "(0 : Nat) ≠ 1" },
            { realLife: "Two valid proofs", inLean: "rfl vs decide" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Weigh two totally different proofs of 2 + 2 = 4 (one via rfl, one via by decide) on the Concert Wristband Scale! Lean stamps them 100% identical immediately!",
            durationMs: 3000,
            highlightCode:
              "theorem bandA : 2 + 2 = 4 := rfl\ntheorem bandB : 2 + 2 = 4 := by decide\nexample : bandA = bandB := rfl",
            leanCheck:
              "theorem bandA : 2 + 2 = 4 := rfl\ntheorem bandB : 2 + 2 = 4 := by decide\nexample : bandA = bandB := rfl",
            funTip:
              "Because Lean only cares THAT a statement is true — never HOW you proved it — any two proofs of p balance by rfl!",
            visual: {
              template: "balance-scale",
              title: "Two Different Proofs, One Wristband!",
              leftPan: { label: "Proof A (rfl)", expr: "bandA" },
              rightPan: { label: "Proof B (dec)", expr: "bandB" },
              initialTilt: "left",
              steps: [
                {
                  id: "pi1",
                  buttonLabel: "Different Routes",
                  leftExpr: "rfl",
                  rightExpr: "by decide",
                  tilt: "left",
                  rule: "Paid cash vs paid card",
                  note: "We wrote two completely different proof recipes for 2 + 2 = 4."
                },
                {
                  id: "pi2",
                  buttonLabel: "Check Wristband",
                  leftExpr: "bandA : Prop",
                  rightExpr: "bandB : Prop",
                  tilt: "balanced",
                  rule: "All proofs of p match by rfl!",
                  note: "On the Prop wristband scale, both weigh identically — bandA = bandB := rfl!"
                }
              ],
              stamp: "✓ Paid = Paid!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Contrast Data",
            caption:
              "Toggle between Concert Wristband (Prop) and Bank Balance (Nat)! Wristbands are all interchangeable and tossed at the door, while numbers stay strictly distinct!",
            durationMs: 2800,
            highlightCode: "example : (0 : Nat) ≠ 1 := by decide",
            leanCheck: "example : (0 : Nat) ≠ 1 := by decide",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Wristband (Prop) vs Bank Balance (Nat)",
              subtitle: "Toggle to compare proof wristbands against real numbers",
              toggleA: "Wristband (Prop)",
              toggleB: "Bank Balance (Nat)",
              items: [
                {
                  id: "l1",
                  label: "Two items",
                  detail: "In Prop, h₁ and h₂ are always equal; in Nat, 0 and 1 are strictly different!",
                  badge: "Key Rule",
                  active: true
                },
                {
                  id: "l2",
                  label: "Running code",
                  detail: "Lean discards Prop wristbands before running — zero memory cost!",
                  badge: "0 Bytes"
                },
                {
                  id: "l3",
                  label: "Branch on it?",
                  detail: "You can inspect a Nat (0 vs 1), but you can never tell two proofs of p apart.",
                  badge: "Safe"
                }
              ],
              hint: "Click the toggle buttons to compare Prop proofs vs Nat data:"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "This works for ANY true statement p : Prop — weigh two unknown proofs h₁ and h₂ of ANY p, and rfl balances them on the spot!",
            durationMs: 2800,
            highlightCode:
              "example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl",
            leanCheck:
              "example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl",
            visual: {
              template: "balance-scale",
              title: "Any Proposition p vs Any Number Nat",
              leftPan: { label: "Left Item", expr: "h₁ : p" },
              rightPan: { label: "Right Item", expr: "h₂ : p" },
              initialTilt: "balanced",
              steps: [
                {
                  id: "gb1",
                  buttonLabel: "In Prop (p)",
                  leftExpr: "h₁ : p",
                  rightExpr: "h₂ : p",
                  tilt: "balanced",
                  rule: "h₁ = h₂ := rfl works for ANY p!",
                  note: "Every valid proof of p counts identically — zero extra proof steps!"
                },
                {
                  id: "gb2",
                  buttonLabel: "In Data (Nat)",
                  leftExpr: "0 : Nat",
                  rightExpr: "1 : Nat",
                  tilt: "right",
                  rule: "0 ≠ 1 in Nat!",
                  note: "Real data values keep their identities — 0 and 1 never collapse together!"
                }
              ],
              stamp: "✓ h₁ = h₂ (rfl)"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Zero-Byte Compile-Time Gate vs Distinct Runtime Values",
        takeaway:
          "Because Lean's kernel equates any two proofs of p : Prop definitionally, no program can branch on which proof was supplied — letting the compiler erase all proofs to 0 bytes.",
        analogy: {
          world: "Zero-Byte Compile-Time Assertion Gate",
          setting:
            "Every proof of p : Prop behaves like a compile-time assertion erased completely before release — interchangeable at compile time, 0 bytes at runtime.",
          icon: "scale",
          bridge: [
            {
              realLife: "Interchangeable",
              inLean: "h₁ = h₂ := rfl",
              familiar: "Erased assertion"
            },
            {
              realLife: "Distinct data",
              inLean: "(0 : Nat) ≠ 1",
              familiar: "Runtime values"
            },
            {
              realLife: "0 runtime bytes",
              inLean: "Prop erasure",
              familiar: "Stripped at build"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Scale",
            caption:
              "Weigh two distinct proof objects piWayO1A and piWayO1B of 2 + 2 = 4! Lean treats them as identical at compile time and strips both from the compiled binary.",
            durationMs: 3000,
            highlightCode:
              "theorem piWayO1A : 2 + 2 = 4 := rfl\ntheorem piWayO1B : 2 + 2 = 4 := by decide\nexample : piWayO1A = piWayO1B := rfl",
            leanCheck:
              "theorem piWayO1A : 2 + 2 = 4 := rfl\ntheorem piWayO1B : 2 + 2 = 4 := by decide\nexample : piWayO1A = piWayO1B := rfl",
            funTip:
              "Proof irrelevance is why carrying proof fields in a Subtype struct adds ZERO runtime memory overhead!",
            visual: {
              template: "balance-scale",
              title: "Compile-Time Proof Equivalence",
              leftPan: { label: "Proof Impl A", expr: "piWayO1A" },
              rightPan: { label: "Proof Impl B", expr: "piWayO1B" },
              initialTilt: "left",
              steps: [
                {
                  id: "opi1",
                  buttonLabel: "Compare Terms",
                  leftExpr: "rfl",
                  rightExpr: "by decide",
                  tilt: "left",
                  rule: "Two different proof scripts",
                  note: "Both prove the exact same Prop (2 + 2 = 4)."
                },
                {
                  id: "opi2",
                  buttonLabel: "Kernel Equates",
                  leftExpr: "piWayO1A",
                  rightExpr: "piWayO1B",
                  tilt: "balanced",
                  rule: "Definitional proof irrelevance",
                  note: "Identical to the type checker and erased to 0 bytes at codegen!"
                }
              ],
              stamp: "✓ 0-Byte Prop"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Ledger Compare",
            caption:
              "Toggle between Prop (Erased Gate) and Type (Runtime Value) to inspect memory footprint, equality semantics, and branching rules.",
            durationMs: 2800,
            highlightCode:
              "example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl\nexample : (0 : Nat) ≠ 1 := by decide",
            leanCheck:
              "example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl\nexample : (0 : Nat) ≠ 1 := by decide",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Prop (Erased Gate) vs Type (Runtime Data)",
              subtitle: "Compare compiled binary behavior of Prop vs Type",
              toggleA: "Prop (Erased)",
              toggleB: "Type (Runtime)",
              items: [
                {
                  id: "ol1",
                  label: "Memory cost",
                  detail: "Prop compiles to 0 bytes; Type allocates ordinary runtime values.",
                  badge: "0 Bytes",
                  active: true
                },
                {
                  id: "ol2",
                  label: "Equality check",
                  detail: "Any two proofs of p : Prop equate via rfl; Nat values compare data.",
                  badge: "rfl"
                },
                {
                  id: "ol3",
                  label: "Subtype .prop",
                  detail: "Two PositiveInt structs with the same .val are equal regardless of proof!",
                  badge: "Clean =="
                }
              ],
              hint: "Toggle between Prop and Type to compare runtime behavior:"
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare C++/Java release-stripped assert() with Lean's mathematically guaranteed, kernel-checked Prop erasure.",
            durationMs: 2800,
            highlightCode:
              "example (a b : { n : Nat // n > 0 }) (h : a.val = b.val) : a = b :=\n  Subtype.ext h",
            leanCheck:
              "example (a b : { n : Nat // n > 0 }) (h : a.val = b.val) : a = b :=\n  Subtype.ext h",
            visual: {
              template: "mental-bridge",
              fromLang: "C++ / Java Assertions",
              toLang: "Lean 4 Prop Erasure",
              fromCode: "// assert() stripped in release builds,\n// but could have hidden bugs at runtime!",
              toCode: "example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl\n-- Verified at compile time, 0 bytes at runtime!",
              mappings: [
                {
                  fromTerm: "assert(n > 0)",
                  toTerm: "h : n > 0 (in Prop)",
                  note: "Proven statically for all paths, then erased completely.",
                  active: true
                },
                {
                  fromTerm: "Value equality on struct",
                  toTerm: "Subtype.ext (ignores proof)",
                  note: "Because all proofs of n > 0 are equal by rfl!",
                  active: true
                },
                {
                  fromTerm: "Runtime enum/int",
                  toTerm: "Nat : Type",
                  note: "Data in Type is NEVER collapsed or erased."
                }
              ],
              insightBanner:
                "Proof irrelevance guarantees both clean Subtype equality and zero-overhead runtime erasure."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Every p : Prop Is a Kernel Subsingleton (≤ 1 Inhabitant)",
        takeaway:
          "Every p : Prop is definitionally a subsingleton: any h₁ h₂ : p satisfy h₁ = h₂ by rfl (and Subsingleton.elim), making Prop erasure parametrically sound.",
        analogy: {
          world: "Subsingleton Balance Scale (≤ 1 Inhabitant)",
          setting:
            "Up to definitional equality, every Prop holds either 0 inhabitants (false) or 1 collapsed inhabitant (true) — never two distinguishable values.",
          icon: "scale",
          bridge: [
            {
              realLife: "Subsingleton",
              inLean: "Subsingleton.elim",
              familiar: "≤ 1 inhabitant"
            },
            {
              realLife: "Definitional PI",
              inLean: "h₁ = h₂ := rfl",
              familiar: "No eq axiom"
            },
            {
              realLife: "Safe erasure",
              inLean: "Prop ≠ Type",
              familiar: "Parametric erase"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Test both rfl and Subsingleton.elim h₁ h₂ on arbitrary proofs h₁ h₂ : p! Lean's kernel equates them without invoking a single extra axiom.",
            durationMs: 3000,
            highlightCode:
              "example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl\nexample (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := Subsingleton.elim h₁ h₂",
            leanCheck:
              "example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl\nexample (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := Subsingleton.elim h₁ h₂",
            funTip:
              "Because no function f : p → Nat can ever distinguish h₁ from h₂, proofs can never leak information into runtime values!",
            visual: {
              template: "balance-scale",
              title: "Kernel Subsingleton Property of Prop",
              leftPan: { label: "Proof 1", expr: "h₁ : p" },
              rightPan: { label: "Proof 2", expr: "h₂ : p" },
              initialTilt: "left",
              steps: [
                {
                  id: "fpi1",
                  buttonLabel: "By Subsingleton",
                  leftExpr: "h₁ : p",
                  rightExpr: "h₂ : p",
                  tilt: "balanced",
                  rule: "Subsingleton.elim h₁ h₂",
                  note: "Every p : Prop automatically satisfies the Subsingleton typeclass."
                },
                {
                  id: "fpi2",
                  buttonLabel: "Directly by rfl",
                  leftExpr: "h₁ ≡ h₂",
                  rightExpr: "h₁ ≡ h₂",
                  tilt: "balanced",
                  rule: "Definitional in Sort 0!",
                  note: "Even stronger: h₁ and h₂ are already definitionally equal (rfl)!"
                }
              ],
              stamp: "✓ Subsingleton"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Data vs Prop",
            caption:
              "Contrast Nat (infinitely many distinguishable inhabitants: 0 ≠ 1) with Prop (collapsed to at most 1 inhabitant up to ≡).",
            durationMs: 2800,
            highlightCode:
              "theorem piWayF2A : 2 + 2 = 4 := rfl\ntheorem piWayF2B : 2 + 2 = 4 := by decide\nexample : piWayF2A = piWayF2B := rfl\nexample : (0 : Nat) ≠ 1 := by decide",
            leanCheck:
              "theorem piWayF2A : 2 + 2 = 4 := rfl\ntheorem piWayF2B : 2 + 2 = 4 := by decide\nexample : piWayF2A = piWayF2B := rfl\nexample : (0 : Nat) ≠ 1 := by decide",
            visual: {
              template: "balance-scale",
              title: "Nat (Data) vs Prop (Proof Irrelevance)",
              leftPan: { label: "Left Term", expr: "0 : Nat" },
              rightPan: { label: "Right Term", expr: "1 : Nat" },
              initialTilt: "right",
              steps: [
                {
                  id: "fdp1",
                  buttonLabel: "Compare in Nat",
                  leftExpr: "0 : Nat",
                  rightExpr: "1 : Nat",
                  tilt: "right",
                  rule: "Distinct data constructors",
                  note: "In Type, different inhabitants remain strictly distinguishable (0 ≠ 1)."
                },
                {
                  id: "fdp2",
                  buttonLabel: "Compare in Prop",
                  leftExpr: "piWayF2A",
                  rightExpr: "piWayF2B",
                  tilt: "balanced",
                  rule: "Collapsed in Sort 0",
                  note: "In Prop, rfl equates two totally different proof derivations immediately!"
                }
              ],
              stamp: "✓ Prop Collapses"
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Compare proof-relevant data types in Type with proof-irrelevant subsingletons in Prop.",
            durationMs: 2800,
            highlightCode:
              "example (p : Prop) (f : p → Nat) (h₁ h₂ : p) : f h₁ = f h₂ := rfl",
            leanCheck:
              "example (p : Prop) (f : p → Nat) (h₁ h₂ : p) : f h₁ = f h₂ := rfl",
            visual: {
              template: "curry-howard",
              leftTitle: "Type (Proof-Relevant Data)",
              rightTitle: "Prop (Proof-Irrelevant Logic)",
              bridgeLabel: "Inhabitant Cardinality",
              unified: false,
              rows: [
                {
                  leftCode: "Nat : Type",
                  leftLabel: "0, 1, 2, ... all distinct",
                  rightCode: "p : Prop",
                  rightLabel: "0 or 1 value (up to ≡)",
                  active: true
                },
                {
                  leftCode: "f : Nat → Nat",
                  leftLabel: "Can branch on 0 vs 1",
                  rightCode: "f : p → Nat",
                  rightLabel: "f h₁ = f h₂ := rfl!",
                  active: true
                },
                {
                  leftCode: "Kept at runtime",
                  leftLabel: "Computes values",
                  rightCode: "Erased at codegen",
                  rightLabel: "Zero runtime bits"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Definitional Proof Irrelevance (Sort 0 ≈ Coq SProp)",
        takeaway:
          "Unlike Coq's standard Prop (which requires Axiom proof_irrelevance), Lean builds proof irrelevance directly into kernel conversion — just like Coq's SProp!",
        analogy: {
          world: "Built-In SProp Conversion Scale",
          setting:
            "Every proposition in Lean's Sort 0 carries judgmental proof irrelevance out of the box — zero axioms, seamless Subtype.ext, and automatic rfl.",
          icon: "scale",
          bridge: [
            {
              realLife: "Judgmental PI",
              inLean: "h₁ ≡ h₂ (rfl)",
              familiar: "Coq SProp"
            },
            {
              realLife: "0 extra axioms",
              inLean: "#print axioms",
              familiar: "No PI axiom"
            },
            {
              realLife: "Subtype eq",
              inLean: "Subtype.ext",
              familiar: "Ignore .property"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Kernel Scale",
            caption:
              "Verify with #print axioms that proof irrelevance requires ZERO axioms in Lean 4 — h₁ = h₂ closes directly by rfl in the kernel!",
            durationMs: 3000,
            highlightCode:
              "theorem piZeroAxP1 (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl\n#print axioms piZeroAxP1",
            leanCheck:
              "theorem piZeroAxP1 (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl\n#print axioms piZeroAxP1",
            funTip:
              "Because proof irrelevance is judgmental in Lean 4, Subtype equality only compares .val — you never fight proof-carrying transport hell!",
            visual: {
              template: "balance-scale",
              title: "Judgmental Proof Irrelevance in Sort 0",
              leftPan: { label: "Proof Term 1", expr: "h₁ : p" },
              rightPan: { label: "Proof Term 2", expr: "h₂ : p" },
              initialTilt: "left",
              steps: [
                {
                  id: "ppi1",
                  buttonLabel: "Check Kernel",
                  leftExpr: "h₁ : p",
                  rightExpr: "h₂ : p",
                  tilt: "balanced",
                  rule: "Sort 0 conversion rule",
                  note: "Kernel equates any two inhabitants of p : Prop judgmentally."
                },
                {
                  id: "ppi2",
                  buttonLabel: "Audit Axioms",
                  leftExpr: "0 axioms",
                  rightExpr: "0 axioms",
                  tilt: "balanced",
                  rule: "#print axioms = empty!",
                  note: "Unlike Coq Prop, no classical ProofIrrelevance axiom is needed."
                }
              ],
              stamp: "✓ Conv PI (0 ax)"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Prover Bridge",
            caption:
              "Compare Coq's standard Prop (proof-relevant unless axiomatized) and Coq's opt-in SProp against Lean 4's default Sort 0.",
            durationMs: 2800,
            highlightCode:
              "theorem piWayP2A : 2 + 2 = 4 := rfl\ntheorem piWayP2B : 2 + 2 = 4 := by decide\nexample : piWayP2A = piWayP2B := rfl",
            leanCheck:
              "theorem piWayP2A : 2 + 2 = 4 := rfl\ntheorem piWayP2B : 2 + 2 = 4 := by decide\nexample : piWayP2A = piWayP2B := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq Prop / SProp",
              toLang: "Lean 4 Prop (Sort 0)",
              fromCode: "(* Coq Prop needs: Axiom proof_irrelevance *)\n(* Coq SProp has definitional PI, opt-in *)",
              toCode: "theorem piZeroAx (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl\n-- Built into kernel conversion by default!",
              mappings: [
                {
                  fromTerm: "Coq Prop + PI axiom",
                  toTerm: "Lean Prop (0 axioms)",
                  note: "Proof irrelevance holds definitionally without an axiom.",
                  active: true
                },
                {
                  fromTerm: "Coq SProp",
                  toTerm: "Lean Sort 0 (default)",
                  note: "Every Lean proposition enjoys SProp-style definitional collapse.",
                  active: true
                },
                {
                  fromTerm: "eq_sig / subset eq",
                  toTerm: "Subtype.ext",
                  note: "Proof components match by rfl, keeping subset proofs effortless."
                }
              ],
              insightBanner:
                "Lean 4 makes definitional proof irrelevance the universal default for Prop, eliminating Coq's Prop/SProp split."
            }
          },
          {
            id: "p3",
            stepBadge: "3. Subsingleton Check",
            caption:
              "Compare Subsingleton.elim and rfl on Fin/Subtype values whose numeric fields coincide — proof fields equate automatically!",
            durationMs: 2800,
            highlightCode:
              "example (a b : Fin 5) (h : a.val = b.val) : a = b := Fin.ext h",
            leanCheck:
              "example (a b : Fin 5) (h : a.val = b.val) : a = b := Fin.ext h\nexample (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := Subsingleton.elim h₁ h₂",
            visual: {
              template: "balance-scale",
              title: "Fin Equality Ignores Proof Field",
              leftPan: { label: "Fin Left", expr: "⟨3, h₁⟩" },
              rightPan: { label: "Fin Right", expr: "⟨3, h₂⟩" },
              initialTilt: "left",
              steps: [
                {
                  id: "fin1",
                  buttonLabel: "Compare .val",
                  leftExpr: "3 = 3",
                  rightExpr: "h₁ vs h₂",
                  tilt: "left",
                  rule: "Values match (3 = 3)",
                  note: "Only the proof fields h₁ and h₂ of 3 < 5 could differ."
                },
                {
                  id: "fin2",
                  buttonLabel: "PI Collapses Proofs",
                  leftExpr: "⟨3, h₁⟩",
                  rightExpr: "⟨3, h₂⟩",
                  tilt: "balanced",
                  rule: "h₁ ≡ h₂ in Prop!",
                  note: "Proof irrelevance equates h₁ and h₂ automatically — Fin.ext needs only a.val = b.val!"
                }
              ],
              stamp: "✓ Clean Fin.ext"
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #11. Logical Equivalence (p ↔ q — Two-Way Bridge: .mp & .mpr)            */
  /* ======================================================================== */
  {
    id: "tpil4-prop-iff-two-way-bridge",
    conceptTag: "If and Only If (↔)",
    summary:
      "A logical equivalence p ↔ q packs both directions (p → q and q → p) via Iff.intro or ⟨f, g⟩, unpacked with h.mp and h.mpr and usable directly in rw [h].",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Propositions-and-Proofs/",
      sectionId: "logical-equivalence",
      quoteExact:
        "The expression Iff.intro h1 h2 produces a proof of p ↔ q from h1 : p → q and h2 : q → p.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Two-Way Toll Bridge (p ↔ q)",
        takeaway:
          "Proving 'p if and only if q' (p ↔ q) means building BOTH bridge lanes — outbound (p → q) AND return (q → p) — so you can drive either way with .mp and .mpr!",
        analogy: {
          world: "The Two-Way Toll Bridge (p ↔ q)",
          setting:
            "A two-way bridge only opens when BOTH the outbound lane (p → q) and the return lane (q → p) are built and locked in place!",
          icon: "lock",
          bridge: [
            { realLife: "Two-way bridge", inLean: "p ↔ q" },
            { realLife: "Build both lanes", inLean: "Iff.intro / ⟨f,g⟩" },
            { realLife: "Drive either way", inLean: "h.mp / h.mpr" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Click BOTH lane keys below to unlock the p ↔ q Two-Way Bridge! One lane goes forward (p → q), the other comes right back (q → p).",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) : (p ∧ q) ↔ (q ∧ p) :=\n  Iff.intro (fun h => ⟨h.2, h.1⟩) (fun h => ⟨h.2, h.1⟩)",
            leanCheck:
              "example (p q : Prop) : (p ∧ q) ↔ (q ∧ p) :=\n  Iff.intro (fun h => ⟨h.2, h.1⟩) (fun h => ⟨h.2, h.1⟩)",
            funTip:
              "Just like And (∧), angle brackets ⟨forward, backward⟩ build p ↔ q in one clean stroke!",
            visual: {
              template: "lock-and-key",
              mode: "and-vault",
              lockTitle: "Open Both Lanes of p ↔ q!",
              lockExpr: "Iff.intro (p → q) (q → p)",
              keys: [
                {
                  id: "biff1",
                  label: "Outbound: p → q",
                  fitsLabel: "Forward lane (.mp)",
                  inserted: true,
                  role: "proof"
                },
                {
                  id: "biff2",
                  label: "Return: q → p",
                  fitsLabel: "Return lane (.mpr)",
                  inserted: false,
                  role: "proof"
                }
              ],
              unlocked: false,
              stampText: "Two-Way Bridge Open!",
              funCaption: "Click BOTH lane keys to open the p ↔ q two-way toll bridge!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Drive Both Ways",
            caption:
              "Once you hold h : p ↔ q, drive left-to-right with h.mp (turns p into q) or right-to-left with h.mpr (turns q back into p)!",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (h : p ↔ q) (hp : p) : q := h.mp hp\nexample (p q : Prop) (h : p ↔ q) (hq : q) : p := h.mpr hq",
            leanCheck:
              "example (p q : Prop) (h : p ↔ q) (hp : p) : q := h.mp hp\nexample (p q : Prop) (h : p ↔ q) (hq : q) : p := h.mpr hq",
            visual: {
              template: "function-pipe",
              machineName: "Two-Way Bridge (h : p ↔ q)",
              machineSignature: "h.mp : p → q  |  h.mpr : q → p",
              input: { label: "hp : p", type: "Left Side", stage: "inside" },
              stages: [
                { label: "Pick Lane", sublabel: ".mp or .mpr", active: true, role: "proof" },
                { label: "Cross!", sublabel: "Instant trade", active: true, role: "prop" }
              ],
              output: { label: "h.mp hp : q", type: "Right Side", visible: true, role: "proof" },
              interactiveInputs: [
                { label: "hp via h.mp", result: "h.mp hp : q", note: "Outbound lane drives p → q!" },
                { label: "hq via h.mpr", result: "h.mpr hq : p", note: "Return lane drives q → p!" },
                { label: "Flip h.symm", result: "q ↔ p", note: "h.symm swaps both bridge signs!" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Best bonus: whenever you hold h : p ↔ q, you can swap p straight into q inside a bigger statement using rw [h]!",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (h : p ↔ q) : (p ∧ True) ↔ (q ∧ True) := by\n  rw [h]",
            leanCheck:
              "example (p q : Prop) (h : p ↔ q) : (p ∧ True) ↔ (q ∧ True) := by\n  rw [h]",
            visual: {
              template: "balance-scale",
              title: "Swap Matching Sides With rw [h]!",
              leftPan: { label: "Before Swap", expr: "p ∧ True" },
              rightPan: { label: "Target Side", expr: "q ∧ True" },
              initialTilt: "left",
              steps: [
                {
                  id: "ifb1",
                  buttonLabel: "Hold h : p ↔ q",
                  leftExpr: "p ∧ True",
                  rightExpr: "q ∧ True",
                  tilt: "left",
                  rule: "p and q are two-way equivalent",
                  note: "We know p ↔ q, so anywhere p appears we can swap in q!"
                },
                {
                  id: "ifb2",
                  buttonLabel: "Run rw [h]",
                  leftExpr: "q ∧ True",
                  rightExpr: "q ∧ True",
                  tilt: "balanced",
                  rule: "rw [h] closes both sides!",
                  note: "One tiny command rw [h] turns p ∧ True into q ∧ True and finishes!"
                }
              ],
              stamp: "✓ Swapped by rw"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Bidirectional Converter Struct { mp, mpr }",
        takeaway:
          "Iff p q is a simple two-field struct holding encode (mp : p → q) and decode (mpr : q → p), with dot-notation h.mp, h.mpr, and h.symm.",
        analogy: {
          world: "Bidirectional Proof Codec { mp, mpr }",
          setting:
            "Just like a Codec<P, Q> interface requires both to(P) and from(Q), constructing Iff.intro requires both conversion functions.",
          icon: "lock",
          bridge: [
            {
              realLife: "Converter struct",
              inLean: "Iff p q (p ↔ q)",
              familiar: "Codec<P, Q>"
            },
            {
              realLife: "Forward method",
              inLean: "h.mp",
              familiar: "codec.encode(p)"
            },
            {
              realLife: "Reverse method",
              inLean: "h.mpr",
              familiar: "codec.decode(q)"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Struct",
            caption:
              "Populate both required fields of Iff (mp and mpr) to instantiate the bidirectional converter for (p ∧ q) ↔ (q ∧ p)!",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) : (p ∧ q) ↔ (q ∧ p) :=\n  ⟨fun h => ⟨h.2, h.1⟩, fun h => ⟨h.2, h.1⟩⟩",
            leanCheck:
              "example (p q : Prop) : (p ∧ q) ↔ (q ∧ p) :=\n  ⟨fun h => ⟨h.2, h.1⟩, fun h => ⟨h.2, h.1⟩⟩",
            funTip:
              "Mnemonic for field names: mp = Modus Ponens (left → right), mpr = Modus Ponens Reverse (right → left)!",
            visual: {
              template: "lock-and-key",
              mode: "and-vault",
              lockTitle: "Instantiate Iff<P, Q> Struct",
              lockExpr: "structure Iff (p q : Prop) := (mp : p→q) (mpr : q→p)",
              keys: [
                {
                  id: "oiff1",
                  label: "mp : p → q",
                  fitsLabel: "Forward converter",
                  inserted: true,
                  role: "proof"
                },
                {
                  id: "oiff2",
                  label: "mpr : q → p",
                  fitsLabel: "Reverse converter",
                  inserted: false,
                  role: "proof"
                }
              ],
              unlocked: false,
              stampText: "Iff Struct Built!",
              funCaption: "Click both converter methods to satisfy Iff.intro!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Run Codec",
            caption:
              "Use dot-notation h.mp hp (forward), h.mpr hq (reverse), and h.symm (swap fields) cleanly on any Iff value!",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (h : p ↔ q) : q ↔ p := h.symm",
            leanCheck:
              "example (p q : Prop) (h : p ↔ q) (hp : p) : q := h.mp hp\nexample (p q : Prop) (h : p ↔ q) (hq : q) : p := h.mpr hq\nexample (p q : Prop) (h : p ↔ q) : q ↔ p := h.symm",
            visual: {
              template: "function-pipe",
              machineName: "Iff Dot-Notation Codec",
              machineSignature: "h : p ↔ q",
              input: { label: "hp : p", type: "Input", stage: "inside" },
              stages: [
                { label: "h.mp / h.mpr", sublabel: "Field access", active: true, role: "proof" },
                { label: "Convert", sublabel: "Zero overhead", active: true, role: "prop" }
              ],
              output: { label: "q / p", type: "Converted", visible: true, role: "proof" },
              interactiveInputs: [
                { label: "h.mp hp", result: "q", note: "Forward conversion P → Q" },
                { label: "h.mpr hq", result: "p", note: "Reverse conversion Q → P" },
                { label: "h.symm", result: "q ↔ p", note: "Returns swapped Codec<Q, P>" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare a Java/TS BiConverter<P, Q> interface with Lean's Iff structure and out-of-the-box rw [h] substitution.",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (h : p ↔ q) : (p ∧ True) ↔ (q ∧ True) := by rw [h]",
            leanCheck:
              "example (p q : Prop) (h : p ↔ q) : (p ∧ True) ↔ (q ∧ True) := by rw [h]",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4 Iff (↔)",
              fromCode: "interface BiConverter<P, Q> {\n  Q mp(P p);\n  P mpr(Q q);\n}",
              toCode: "structure Iff (a b : Prop) : Prop where\n  mp : a → b\n  mpr : b → a",
              mappings: [
                {
                  fromTerm: "new BiConverter(f, g)",
                  toTerm: "Iff.intro f g  or  ⟨f, g⟩",
                  note: "Constructs the two-way proof object.",
                  active: true
                },
                {
                  fromTerm: "conv.mp(hp) / conv.mpr(hq)",
                  toTerm: "h.mp hp / h.mpr hq",
                  note: "Dot-notation invokes either direction cleanly.",
                  active: true
                },
                {
                  fromTerm: "Manual wrapper swap",
                  toTerm: "by rw [h]",
                  note: "Rewrites p into q directly inside larger propositions!"
                }
              ],
              insightBanner:
                "Iff is literally a two-field Prop structure with first-class rewrite support."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Structure Isomorphic to (p → q) × (q → p) in Prop",
        takeaway:
          "Iff is a single-constructor structure in Prop bundling mp : p → q and mpr : q → p — so ⟨f, g⟩, dot projections .mp/.mpr, and rw [h] all work uniformly.",
        analogy: {
          world: "Single-Constructor Prop Product (Iff)",
          setting:
            "Like a pair of inverse morphisms in Prop, Iff supports anonymous ⟨f, g⟩ construction, pattern destructuring, and direct rewriting.",
          icon: "lock",
          bridge: [
            {
              realLife: "Prop product",
              inLean: "structure Iff",
              familiar: "(p -> q, q -> p)"
            },
            {
              realLife: "Anon ctor",
              inLean: "⟨f, g⟩",
              familiar: "Iff.intro f g"
            },
            {
              realLife: "Flip pair",
              inLean: "h.symm",
              familiar: "swap (f, g)"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Build (p ∧ q) ↔ (q ∧ p) by packing both functions into anonymous angle brackets ⟨f, g⟩ — identical syntax to pairing!",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) : (p ∧ q) ↔ (q ∧ p) :=\n  ⟨fun h => ⟨h.2, h.1⟩, fun h => ⟨h.2, h.1⟩⟩",
            leanCheck:
              "example (p q : Prop) : (p ∧ q) ↔ (q ∧ p) :=\n  ⟨fun h => ⟨h.2, h.1⟩, fun h => ⟨h.2, h.1⟩⟩",
            funTip:
              "Because Iff is a single-constructor structure, ⟨f, g⟩ constructs it and let ⟨mp, mpr⟩ := h destructures it!",
            visual: {
              template: "lock-and-key",
              mode: "and-vault",
              lockTitle: "Pack ⟨mp, mpr⟩ Into Iff",
              lockExpr: "(p ∧ q) ↔ (q ∧ p)",
              keys: [
                {
                  id: "fiff1",
                  label: "fun h => ⟨h.2, h.1⟩",
                  fitsLabel: "mp : p∧q → q∧p",
                  inserted: true,
                  role: "proof"
                },
                {
                  id: "fiff2",
                  label: "fun h => ⟨h.2, h.1⟩",
                  fitsLabel: "mpr : q∧p → p∧q",
                  inserted: false,
                  role: "proof"
                }
              ],
              unlocked: false,
              stampText: "⟨mp, mpr⟩ Packed!",
              funCaption: "Click both morphism keys to construct the Iff structure!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Structure Tree",
            caption:
              "Inspect the Iff p q structure anatomy: click each accessor branch (Iff.intro, .mp, .mpr) to view its exact signature.",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (h : p ↔ q) : q ↔ p :=\n  let ⟨fwd, bwd⟩ := h\n  ⟨bwd, fwd⟩",
            leanCheck:
              "example (p q : Prop) (h : p ↔ q) : q ↔ p :=\n  let ⟨fwd, bwd⟩ := h\n  ⟨bwd, fwd⟩",
            visual: {
              template: "inductive-tree",
              rootLabel: "Iff p q  (p ↔ q)",
              rootType: "structure : Prop",
              probe: { label: "Inspect .mp", targetBranchIndex: 1 },
              branches: [
                {
                  ctor: "Iff.intro",
                  payload: "(mp : p → q) (mpr : q → p)",
                  result: "p ↔ q",
                  active: true,
                  role: "proof"
                },
                {
                  ctor: "h.mp",
                  payload: "p",
                  result: "q",
                  role: "value"
                },
                {
                  ctor: "h.mpr",
                  payload: "q",
                  result: "p",
                  role: "value"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Rewrite Power",
            caption:
              "Watch rw [h] rewrite p into q inside (p ∧ True) ↔ (q ∧ True) — closing the resulting reflexivity automatically!",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (h : p ↔ q) : (p ∧ True) ↔ (q ∧ True) := by rw [h]",
            leanCheck:
              "example (p q : Prop) (h : p ↔ q) : (p ∧ True) ↔ (q ∧ True) := by rw [h]",
            visual: {
              template: "rewrite-lens",
              title: "Rewriting Directly With h : p ↔ q",
              goalBadge: "(p ∧ True) ↔ (q ∧ True)",
              promptHint: "Click to step through rw [h]:",
              steps: [
                {
                  id: "rwi1",
                  actionLabel: "Start Goal",
                  ruleNote: "Hold h : p ↔ q in local context.",
                  beforeExpr: "(",
                  focusExpr: "p",
                  afterExpr: " ∧ True) ↔ (q ∧ True)",
                  status: "start",
                  selected: true
                },
                {
                  id: "rwi2",
                  actionLabel: "rw [h]",
                  ruleNote: "Rewrites p → q using propext under the hood.",
                  beforeExpr: "(",
                  focusExpr: "q",
                  afterExpr: " ∧ True) ↔ (q ∧ True)",
                  status: "rewriting"
                },
                {
                  id: "rwi3",
                  actionLabel: "Iff.rfl ✓",
                  ruleNote: "Both sides match identically — goal solved!",
                  beforeExpr: "",
                  focusExpr: "(q ∧ True) ↔ (q ∧ True)",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Iff With Seamless rw [h] via propext",
        takeaway:
          "Lean's Iff mirrors Coq's iff (Iff.intro = conj, .mp/.mpr = proj1/proj2), plus propext turns every h : p ↔ q into p = q automatically so rw [h] needs zero Setoid boilerplate!",
        analogy: {
          world: "Zero-Setoid Equivalence Rewriter (Iff + propext)",
          setting:
            "Build ↔ with ⟨f, g⟩, eliminate with .mp/.mpr, and rewrite directly inside arbitrary contexts via rw [h] with no Coq Morphisms setup.",
          icon: "lock",
          bridge: [
            {
              realLife: "↔-intro",
              inLean: "Iff.intro / ⟨,⟩",
              familiar: "Coq split / iff"
            },
            {
              realLife: "Projections",
              inLean: "h.mp / h.mpr",
              familiar: "Coq proj1 / proj2"
            },
            {
              realLife: "Direct rw",
              inLean: "by rw [h]",
              familiar: "Zero Setoid setup"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Interactive ↔",
            caption:
              "Construct (p ∧ q) ↔ (q ∧ p) by supplying both mp and mpr to Iff.intro (just like Coq's split).",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) : (p ∧ q) ↔ (q ∧ p) :=\n  Iff.intro (fun h => ⟨h.2, h.1⟩) (fun h => ⟨h.2, h.1⟩)",
            leanCheck:
              "example (p q : Prop) : (p ∧ q) ↔ (q ∧ p) :=\n  Iff.intro (fun h => ⟨h.2, h.1⟩) (fun h => ⟨h.2, h.1⟩)",
            funTip:
              "Thanks to propext (p ↔ q → p = q), rw [h] works on any ↔ hypothesis in any context — zero Coq Proper/Setoid instances needed!",
            visual: {
              template: "lock-and-key",
              mode: "and-vault",
              lockTitle: "Iff.intro Proof Vault",
              lockExpr: "⊢ (p ∧ q) ↔ (q ∧ p)",
              keys: [
                {
                  id: "piff1",
                  label: "mp : p∧q → q∧p",
                  fitsLabel: "Coq proj1 direction",
                  inserted: true,
                  role: "proof"
                },
                {
                  id: "piff2",
                  label: "mpr : q∧p → p∧q",
                  fitsLabel: "Coq proj2 direction",
                  inserted: false,
                  role: "proof"
                }
              ],
              unlocked: false,
              stampText: "QED: ↔ Proved!",
              funCaption: "Click both directions to close Iff.intro!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Rewrite Lens",
            caption:
              "Step the lens through by rw [h]: propext converts h : p ↔ q into p = q behind the scenes, rewriting inside arbitrary predicates cleanly!",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (h : p ↔ q) : (p ∧ True) ↔ (q ∧ True) := by\n  rw [h]",
            leanCheck:
              "example (p q : Prop) (h : p ↔ q) : (p ∧ True) ↔ (q ∧ True) := by\n  rw [h]",
            visual: {
              template: "rewrite-lens",
              title: "propext-Powered rw [h] Without Setoids",
              goalBadge: "(p ∧ True) ↔ (q ∧ True)",
              promptHint: "Step through rw [h] using propext:",
              steps: [
                {
                  id: "prw1",
                  actionLabel: "Given h : p ↔ q",
                  ruleNote: "rw lifts h via propext h : p = q automatically.",
                  beforeExpr: "(",
                  focusExpr: "p",
                  afterExpr: " ∧ True) ↔ (q ∧ True)",
                  status: "start",
                  selected: true
                },
                {
                  id: "prw2",
                  actionLabel: "Substitute p → q",
                  ruleNote: "Zero Proper / Morphisms typeclass boilerplate required!",
                  beforeExpr: "(",
                  focusExpr: "q",
                  afterExpr: " ∧ True) ↔ (q ∧ True)",
                  status: "rewriting"
                },
                {
                  id: "prw3",
                  actionLabel: "Closed by Iff.rfl",
                  ruleNote: "Identical propositions close automatically.",
                  beforeExpr: "",
                  focusExpr: "(q ∧ True) ↔ (q ∧ True)",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Prover Bridge",
            caption:
              "Map Coq iff + Setoid rewriting and Isabelle iff directly onto Lean 4's Iff, .mp/.mpr/.symm, and propext-backed rw [h].",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (h : p ↔ q) : p = q := propext h",
            leanCheck:
              "example (p q : Prop) (h : p ↔ q) : p = q := propext h\nexample (p q : Prop) (h : p ↔ q) : q ↔ p := h.symm",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq iff / Setoid",
              toLang: "Lean 4 Iff + propext",
              fromCode: "Require Import Setoid.\n(* Need Proper (iff ==> iff) instances for rw *)",
              toCode: "example (h : p ↔ q) : (p ∧ True) ↔ (q ∧ True) := by\n  rw [h]  -- propext handles every context!",
              mappings: [
                {
                  fromTerm: "Coq split / conj",
                  toTerm: "Iff.intro / ⟨f, g⟩",
                  note: "Constructs bidirectional logical equivalence.",
                  active: true
                },
                {
                  fromTerm: "proj1 / proj2",
                  toTerm: "h.mp / h.mpr",
                  note: "Concise dot-notation forward and reverse projections.",
                  active: true
                },
                {
                  fromTerm: "Setoid Morphisms",
                  toTerm: "propext h : p = q",
                  note: "Turns ↔ into genuine propositional equality for universal rewriting."
                }
              ],
              insightBanner:
                "With propext, logical equivalence ↔ gains full Leibniz substitutivity everywhere in Lean."
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #12. Auxiliary Subgoals — have (Forward) vs suffices (Backward)          */
  /* ======================================================================== */
  {
    id: "tpil4-prop-have-and-suffices",
    conceptTag: "have vs suffices",
    summary:
      "have h : p := s; t introduces a forward stepping stone (desugaring to (fun h => t) s), while suffices reverses the order so you explain the finish line before proving the midpoint.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Propositions-and-Proofs/",
      sectionId: "introducing-auxiliary-subgoals",
      quoteExact:
        "Internally, the expression have h : p := s; t produces the term (fun (h : p) => t) s.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Mountain Climb: Build Halfway Camp (have) vs Plan Summit Rope (suffices)",
        takeaway:
          "have climbs forward (build halfway camp q first, then reach summit r); suffices plans backward (show how camp q reaches summit r first, then climb to camp q)!",
        analogy: {
          world: "Mountain Climb: Halfway Camp vs Summit Plan",
          setting:
            "Both routes reach the exact same mountain summit r via halfway camp q — you simply choose whether to build the camp first (have) or map the summit rope first (suffices)!",
          icon: "quest",
          bridge: [
            { realLife: "Build camp first", inLean: "have hq : q := ..." },
            { realLife: "Plan summit first", inLean: "suffices hq : q" },
            { realLife: "Same summit!", inLean: "Both prove r!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Click the 3 forward climbing stations for have! First start at base p, then set up halfway camp hq : q, then finish the climb to summit r!",
            durationMs: 3000,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  have hq : q := hpq hp\n  hqr hq",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  have hq : q := hpq hp\n  hqr hq",
            funTip:
              "Read 'have hq : q := ...' out loud as 'First, let me establish stepping-stone fact q — then I will use it!'",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "Forward Climb With have (Base → Camp → Summit)",
              stations: [
                {
                  id: "hc1",
                  label: "1. Base p",
                  item: "hp : p",
                  status: "ok",
                  note: "We start at base camp holding our given ticket hp : p."
                },
                {
                  id: "hc2",
                  label: "2. Camp q",
                  item: "have hq : q",
                  status: "ok",
                  note: "Build halfway camp hq := hpq hp before looking at the summit!"
                },
                {
                  id: "hc3",
                  label: "3. Summit r",
                  item: "hqr hq : r",
                  status: "ok",
                  note: "From camp hq, finish the final stretch straight to summit r!"
                }
              ],
              interactiveStep: 1,
              hint: "Click each climbing station to trace forward have reasoning:"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Flip the Order",
            caption:
              "Look through the lens to flip the route! Under the hood, have and suffices glue the EXACT same two pieces together — just written in opposite order!",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  suffices hq : q from hqr hq\n  hpq hp",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  suffices hq : q from hqr hq\n  hpq hp",
            visual: {
              template: "rewrite-lens",
              title: "have vs suffices: Same Pieces, Flipped Order!",
              goalBadge: "Prove r from p → q → r",
              promptHint: "Click to switch between forward have and backward suffices:",
              steps: [
                {
                  id: "hs1",
                  actionLabel: "Forward (have)",
                  ruleNote: "Build camp q first, then walk camp → summit.",
                  beforeExpr: "",
                  focusExpr: "have hq : q := hpq hp; hqr hq",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "hs2",
                  actionLabel: "Under the Hood",
                  ruleNote: "Both build the exact same machine call: (fun hq => hqr hq) (hpq hp)!",
                  beforeExpr: "",
                  focusExpr: "(fun hq : q => hqr hq) (hpq hp)",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "hs3",
                  actionLabel: "Backward (suffices)",
                  ruleNote: "Promise the summit rope (from hqr hq) FIRST, then climb to camp q!",
                  beforeExpr: "",
                  focusExpr: "suffices hq : q from hqr hq; hpq hp",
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
              "Now trace suffices station by station: start by looking at summit r, lay down the rope from q → r, and finish by proving the simpler goal q!",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r := by\n  suffices hq : q by exact hqr hq\n  exact hpq hp",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r := by\n  suffices hq : q by exact hqr hq\n  exact hpq hp",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "Backward Plan With suffices (Summit → Plan → Camp)",
              stations: [
                {
                  id: "sc1",
                  label: "1. Eye Goal",
                  item: "Goal : r",
                  status: "ok",
                  note: "We want summit r — it would be enough if we just had camp q!"
                },
                {
                  id: "sc2",
                  label: "2. Rope Plan",
                  item: "from hqr hq",
                  status: "ok",
                  note: "Show right away that any camp hq : q finishes summit r."
                },
                {
                  id: "sc3",
                  label: "3. Reach q",
                  item: "hpq hp : q",
                  status: "ok",
                  note: "Now only the easier goal q remains — solved cleanly by hpq hp!"
                }
              ],
              interactiveStep: 1,
              hint: "Click each station to trace backward suffices planning:"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Local const Helper (have) vs Early-Return Guard (suffices)",
        takeaway:
          "Use have like a bottom-up local const intermediate variable, and suffices like a top-down guard reducing a complex return goal to a simpler sub-condition.",
        analogy: {
          world: "Bottom-Up const vs Top-Down Guard Clause",
          setting:
            "Structure long proofs just like readable functions: compute a named midpoint with have, or state the final reduction upfront with suffices.",
          icon: "quest",
          bridge: [
            {
              realLife: "Forward const",
              inLean: "have hq : q := s",
              familiar: "const mid = f(x)"
            },
            {
              realLife: "Top-down guard",
              inLean: "suffices hq from t",
              familiar: "if (mid) return"
            },
            {
              realLife: "Desugared IIFE",
              inLean: "(fun h => t) s",
              familiar: "((h) => t)(s)"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Lab",
            caption:
              "Step through bottom-up staging with have: bind intermediate fact hq : q like a local const, then pass hq to the final step.",
            durationMs: 3000,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  have hq : q := hpq hp\n  hqr hq",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  have hq : q := hpq hp\n  hqr hq",
            funTip:
              "Think of have h : p := s; t as an immediately invoked arrow function ((h: p) => t)(s)!",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "Bottom-Up Local Staging (have)",
              stations: [
                {
                  id: "oh1",
                  label: "1. Input",
                  item: "hp : p",
                  status: "ok",
                  note: "Initial input hypothesis available in method scope."
                },
                {
                  id: "oh2",
                  label: "2. const hq",
                  item: "hpq hp : q",
                  status: "ok",
                  note: "have hq : q := hpq hp computes and checks the midpoint."
                },
                {
                  id: "oh3",
                  label: "3. Return r",
                  item: "hqr hq : r",
                  status: "ok",
                  note: "Uses hq cleanly without deeply nested parentheses!"
                }
              ],
              interactiveStep: 1,
              hint: "Click through the three staged proof steps:"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Direction Lens",
            caption:
              "Compare have (compute midpoint first) against suffices (declare the return reduction first, then compute the midpoint).",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  suffices hq : q from hqr hq\n  hpq hp",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  suffices hq : q from hqr hq\n  hpq hp",
            visual: {
              template: "rewrite-lens",
              title: "Top-Down Reduction With suffices",
              goalBadge: "Goal: r",
              promptHint: "Click to compare IIFE desugaring of have and suffices:",
              steps: [
                {
                  id: "ohs1",
                  actionLabel: "Bottom-Up have",
                  ruleNote: "Prove q first, then map q → r.",
                  beforeExpr: "",
                  focusExpr: "have hq : q := hpq hp; hqr hq",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "ohs2",
                  actionLabel: "IIFE Kernel Term",
                  ruleNote: "Both compile to ((hq) => hqr(hq))(hpq(hp)).",
                  beforeExpr: "",
                  focusExpr: "(fun hq : q => hqr hq) (hpq hp)",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "ohs3",
                  actionLabel: "Top-Down suffices",
                  ruleNote: "Reads cleanly top-down: suffices q to get r, now prove q.",
                  beforeExpr: "",
                  focusExpr: "suffices hq : q from hqr hq; hpq hp",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Map local const helpers and top-down guard clauses onto Lean's have and suffices.",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r := by\n  suffices hq : q by exact hqr hq\n  exact hpq hp",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r := by\n  suffices hq : q by exact hqr hq\n  exact hpq hp",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java",
              toLang: "Lean 4 have / suffices",
              fromCode: "const hq: Q = hpq(hp); // bottom-up\nreturn hqr(hq);",
              toCode: "have hq : q := hpq hp; hqr hq\n-- or top-down:\nsuffices hq : q from hqr hq; hpq hp",
              mappings: [
                {
                  fromTerm: "const hq = hpq(hp)",
                  toTerm: "have hq : q := hpq hp",
                  note: "Breaks long expressions into readable checked checkpoints.",
                  active: true
                },
                {
                  fromTerm: "((h) => t)(s)",
                  toTerm: "(fun h => t) s",
                  note: "Exact desugaring Lean produces under the hood!",
                  active: true
                },
                {
                  fromTerm: "Top-down decomposition",
                  toTerm: "suffices hq : q from ...",
                  note: "States the reduction strategy before proving the sub-goal."
                }
              ],
              insightBanner:
                "Readable proofs mix have (forward checkpoints) and suffices (backward goal reductions)."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Opaque β-Redex (fun h => t) s (have) vs Transparent let",
        takeaway:
          "have h : p := s; t desugars to the β-redex (fun h : p => t) s — so inside t, h is an abstract variable (opaque to rfl), unlike let which stays ζ-transparent!",
        analogy: {
          world: "Opaque β-Redex vs ζ-Transparent let",
          setting:
            "Inside its body, let a := 3 remembers the definition 3 for rfl, whereas have a := 3 hides 3 behind a λ-binder (fun a => ...)!",
          icon: "lens",
          bridge: [
            {
              realLife: "Opaque β-redex",
              inLean: "have h : p := s; t",
              familiar: "(λ h => t) s"
            },
            {
              realLife: "Flipped redex",
              inLean: "suffices h from t; s",
              familiar: "Same λ-app swapped"
            },
            {
              realLife: "Body opacity",
              inLean: "Not ζ-unfolded",
              familiar: "Unlike let a := 3"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Step the lens to inspect why TPIL4 emphasizes (fun (h : p) => t) s! Both have and suffices desugar to this exact β-redex — hiding s inside t!",
            durationMs: 3000,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  have hq : q := hpq hp\n  hqr hq",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  have hq : q := hpq hp\n  hqr hq",
            funTip:
              "Rule of thumb: use have for proofs (where the value is irrelevant anyway) and let for data values you need to unfold inside the body!",
            visual: {
              template: "rewrite-lens",
              title: "have Desugars to β-Redex (fun h => t) s",
              goalBadge: "have vs suffices vs let",
              promptHint: "Step through the λ-calculus desugaring of have:",
              steps: [
                {
                  id: "fhs1",
                  actionLabel: "Surface have",
                  ruleNote: "Readable forward binding.",
                  beforeExpr: "",
                  focusExpr: "have hq : q := hpq hp; hqr hq",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "fhs2",
                  actionLabel: "Kernel β-Redex",
                  ruleNote: "hq is a λ-bound parameter inside t — its RHS is hidden from t!",
                  beforeExpr: "",
                  focusExpr: "(fun hq : q => hqr hq) (hpq hp)",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "fhs3",
                  actionLabel: "Surface suffices",
                  ruleNote: "Identical β-redex with function body written before argument!",
                  beforeExpr: "",
                  focusExpr: "suffices hq : q from hqr hq; hpq hp",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Order Pipeline",
            caption:
              "Trace the three parts of the β-redex pipeline: argument s, λ-body fun h => t, and applied result.",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  suffices hq : q from hqr hq\n  hpq hp",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  suffices hq : q from hqr hq\n  hpq hp",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "Inside (fun hq : q => hqr hq) (hpq hp)",
              stations: [
                {
                  id: "fh1",
                  label: "1. Arg s",
                  item: "hpq hp : q",
                  status: "ok",
                  note: "Supplies the proof of the auxiliary proposition q."
                },
                {
                  id: "fh2",
                  label: "2. λ Body",
                  item: "fun hq => t",
                  status: "ok",
                  note: "Body t sees ONLY hq : q, keeping proof details cleanly abstracted!"
                },
                {
                  id: "fh3",
                  label: "3. Apply",
                  item: "(λ hq=>t) s",
                  status: "ok",
                  note: "Application combines both halves into a proof of r."
                }
              ],
              interactiveStep: 1,
              hint: "Inspect how argument and λ-body form the have/suffices redex:"
            }
          },
          {
            id: "f3",
            stepBadge: "3. have vs let",
            caption:
              "Test body-level rfl at the Transparency Gate! Inside let a := 3, a = 3 passes rfl; inside have a := 3, a is λ-bound so a = 3 is blocked by rfl!",
            durationMs: 2800,
            highlightCode:
              "example : True := let a := 3; have _ : a = 3 := rfl; trivial\n#guard_msgs in example : True := have a := 3; have _ : a = 3 := rfl; trivial",
            leanCheck:
              "example : True :=\n  let a := 3\n  have _ : a = 3 := rfl\n  trivial\n/--\nerror: Type mismatch\n  rfl\nhas type\n  ?_ = ?_\nbut is expected to have type\n  a = 3\n-/\n#guard_msgs in\nset_option pp.mvars false in\nexample : True :=\n  have a := 3\n  have _ : a = 3 := rfl\n  trivial",
            visual: {
              template: "bouncer-gate",
              title: "Inside Body: let (ζ) vs have (λ-Opaque)",
              gateRule: "Inside body, rfl unfolds let bindings but NOT have bindings",
              scannerLabel: "ζ-Transparency",
              visitors: [
                {
                  id: "hl-let",
                  name: "let a := 3",
                  badge: "ζ-Transparent",
                  pass: true,
                  verdict: "Admitted: let Unfolds to 3",
                  reason:
                    "let keeps a := 3 in the local context, so have _ : a = 3 := rfl succeeds inside the body!"
                },
                {
                  id: "hl-have",
                  name: "have a := 3",
                  badge: "λ-Abstracted",
                  pass: false,
                  verdict: "Stopped: Value Hidden by λ",
                  reason:
                    "Inside (fun a : Nat => ...), a is just an arbitrary Nat — rfl cannot prove a = 3!"
                }
              ],
              activeVisitor: 1
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Forward (have) vs Backward (suffices) Structured Cuts",
        takeaway:
          "have corresponds to Coq's assert / Isar's have (forward cut), while suffices corresponds to Coq's enough (backward cut) — and both work seamlessly in term AND tactic mode.",
        analogy: {
          world: "Forward Cut (have) vs Backward Cut (suffices)",
          setting:
            "Every structured lemma is an instance of the cut rule (fun h : q => t) s: prove the cut formula first (have) or prove the consequence first (suffices).",
          icon: "quest",
          bridge: [
            {
              realLife: "Forward cut",
              inLean: "have hq : q := s",
              familiar: "Coq assert / Isar"
            },
            {
              realLife: "Backward cut",
              inLean: "suffices hq from t",
              familiar: "Coq enough"
            },
            {
              realLife: "Dual modes",
              inLean: "term & by tactic",
              familiar: "Unified syntax"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Interactive Lens",
            caption:
              "Step between term-mode have, term-mode suffices ... from, and tactic-mode suffices ... by — all constructing the exact same cut term!",
            durationMs: 3000,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r := by\n  suffices hq : q by exact hqr hq\n  exact hpq hp",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  suffices hq : q from hqr hq\n  hpq hp\nexample (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r := by\n  suffices hq : q by exact hqr hq\n  exact hpq hp",
            funTip:
              "Unlike Coq where assert/enough live strictly in Ltac, Lean's have and suffices are first-class in BOTH term mode and tactic mode!",
            visual: {
              template: "rewrite-lens",
              title: "Structured Cut Rule: Term vs Tactic Mode",
              goalBadge: "Cut via intermediate q",
              promptHint: "Click to compare term-mode and tactic-mode cuts:",
              steps: [
                {
                  id: "pc1",
                  actionLabel: "Term have",
                  ruleNote: "Forward cut in pure term mode.",
                  beforeExpr: "",
                  focusExpr: "have hq : q := hpq hp; hqr hq",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "pc2",
                  actionLabel: "Term suffices",
                  ruleNote: "Backward cut in pure term mode (from).",
                  beforeExpr: "",
                  focusExpr: "suffices hq : q from hqr hq; hpq hp",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "pc3",
                  actionLabel: "Tactic suffices",
                  ruleNote: "Backward cut in tactic mode (by) — same kernel cut term!",
                  beforeExpr: "",
                  focusExpr: "by suffices hq : q by exact hqr hq; exact hpq hp",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Cut Pipeline",
            caption:
              "Visualize the sequent-calculus cut rule: Γ ⊢ s : q and Γ, hq : q ⊢ t : r combine cleanly into (fun hq : q => t) s : r.",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  (fun hq : q => hqr hq) (hpq hp)",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  (fun hq : q => hqr hq) (hpq hp)",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "Sequent Cut Rule = (fun h => t) s",
              stations: [
                {
                  id: "ph1",
                  label: "1. Cut Lemma",
                  item: "Γ ⊢ s : q",
                  status: "ok",
                  note: "Establishes intermediate cut formula q."
                },
                {
                  id: "ph2",
                  label: "2. Main Body",
                  item: "Γ, h:q ⊢ t:r",
                  status: "ok",
                  note: "Derives goal r using h : q without leaking s's internals."
                },
                {
                  id: "ph3",
                  label: "3. Cut Term",
                  item: "(λ h => t) s",
                  status: "ok",
                  note: "Clean β-redex cut term verified directly by the kernel."
                }
              ],
              interactiveStep: 2,
              hint: "Trace how cut elimination maps onto have and suffices:"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Prover Bridge",
            caption:
              "Map Coq assert/enough and Isabelle/Isar have/show onto Lean 4's have and suffices.",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r := by\n  have hq : q := hpq hp\n  exact hqr hq",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r := by\n  have hq : q := hpq hp\n  exact hqr hq",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq / Isabelle Isar",
              toLang: "Lean 4",
              fromCode: "(* Coq: assert (hq : q). ... *)\n(* Coq: enough (hq : q). ... *)",
              toCode: "have hq : q := hpq hp; hqr hq\nsuffices hq : q from hqr hq; hpq hp",
              mappings: [
                {
                  fromTerm: "Coq assert / Isar have",
                  toTerm: "have hq : q := s",
                  note: "Forward structured subgoal in term or tactic mode.",
                  active: true
                },
                {
                  fromTerm: "Coq enough",
                  toTerm: "suffices hq : q from t",
                  note: "Backward reduction stating how q implies goal first.",
                  active: true
                },
                {
                  fromTerm: "Coq set / pose",
                  toTerm: "let x := e",
                  note: "Use let (not have) whenever unfolding x's value is needed."
                }
              ],
              insightBanner:
                "Lean's have and suffices unify Coq's assert/enough and Isar's structured style across term and tactic modes."
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #13. Typed Holes (_) — Interactive Proof-Drafting Flashlight             */
  /* ======================================================================== */
  {
    id: "tpil4-prop-typed-holes-underscore",
    conceptTag: "Typed Holes (_)",
    summary:
      "Placing an underscore _ inside an unfinished proof asks Lean to report the exact missing goal shape and every hypothesis available on your desk without tainting the build with sorry.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Propositions-and-Proofs/",
      sectionId: "examples-of-propositional-validities",
      quoteExact:
        "Instead of using sorry, you can use an underscore _ as a placeholder.",
      quotePrefix: "Here is another useful trick.",
      fallbackIndex: 23
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Jigsaw Puzzle Flashlight (_ Shows the Missing Piece!)",
        takeaway:
          "Drop an underscore _ into any blank spot and Lean shines a flashlight showing the exact missing puzzle shape plus every piece already sitting on your desk!",
        analogy: {
          world: "The Jigsaw Puzzle Flashlight (_)",
          setting:
            "Stuck halfway through a puzzle? Drop _ into the empty cutout and Lean lights up the exact missing shape and lists every piece on your desk!",
          icon: "toybox",
          bridge: [
            { realLife: "Empty cutout", inLean: "_ placeholder" },
            { realLife: "Flashlight shape", inLean: "⊢ q (missing)" },
            { realLife: "Pieces on desk", inLean: "hp : p, hq : q" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Shine the _ flashlight on ⟨_, hp⟩ for q ∧ p! Lean lights up the empty left cutout (⊢ q) — click pieces on your desk to snap the matching one in!",
            durationMs: 3000,
            highlightCode:
              "#guard_msgs in\nexample (p q : Prop) (hp : p) (hq : q) : q ∧ p := ⟨_, hp⟩",
            leanCheck:
              "/--\nerror: don't know how to synthesize placeholder for argument `left`\ncontext:\np q : Prop\nhp : p\nhq : q\n⊢ q\n-/\n#guard_msgs in\nexample (p q : Prop) (hp : p) (hq : q) : q ∧ p := ⟨_, hp⟩",
            funTip:
              "Whenever a big expression feels scary, build the outer shell with _ inside each blank and fill one glowing cutout at a time!",
            visual: {
              template: "shape-sorter",
              slotTitle: "Glowing _ Cutout",
              slotShape: "diamond",
              slotType: "Missing: q",
              slotHint: "Lean's _ flashlight says: fill me with q!",
              role: "proof",
              pegs: [
                {
                  id: "hb1",
                  label: "hq",
                  typeName: "q",
                  fits: true,
                  reaction: "Click! hq fills the glowing _ cutout so ⟨hq, hp⟩ finishes q ∧ p!",
                  selected: true
                },
                {
                  id: "hb2",
                  label: "hp",
                  typeName: "p",
                  fits: false,
                  reaction: "Bonk! hp has shape p, not q — Lean's flashlight asked for q!"
                },
                {
                  id: "hb3",
                  label: "42",
                  typeName: "Nat",
                  fits: false,
                  reaction: "Bonk! 42 is a number, not a proof of q!"
                }
              ],
              promptHint: "Tap a piece on your desk to plug into the glowing _ gap:"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Inspect Desk",
            caption:
              "Flip between Before Filling _ (Lean shows your desk pieces hp, hq and missing target ⊢ q) and After Filling hq (puzzle complete!).",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := ⟨hq, hp⟩",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := ⟨hq, hp⟩",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "What Lean's _ Flashlight Prints",
              scenes: [
                {
                  id: "th-open",
                  triggerLabel: "With _ Hole",
                  contextItems: [
                    { name: "hp", value: "p", visible: true },
                    { name: "hq", value: "q", visible: true, highlight: true }
                  ],
                  goalOrResult: "Missing cutout: ⊢ q",
                  note: "Lean prints every piece on your desk (hp, hq) and highlights exact target ⊢ q!"
                },
                {
                  id: "th-done",
                  triggerLabel: "Filled With hq",
                  contextItems: [
                    { name: "⟨hq, hp⟩", value: "q ∧ p ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "Puzzle Complete — 0 Holes Left!",
                  note: "Replace _ with hq and Lean turns completely green!"
                }
              ],
              initialScene: 0,
              hint: "Click to compare the _ flashlight report vs the finished proof:"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Try one more flashlight gap: in ⟨hp, _⟩ : p ∧ True, Lean lights up ⊢ True — tap trivial to snap the last piece home!",
            durationMs: 2800,
            highlightCode:
              "#guard_msgs in example (p : Prop) (hp : p) : p ∧ True := ⟨hp, _⟩\nexample (p : Prop) (hp : p) : p ∧ True := ⟨hp, trivial⟩",
            leanCheck:
              "/--\nerror: don't know how to synthesize placeholder for argument `right`\ncontext:\np : Prop\nhp : p\n⊢ True\n-/\n#guard_msgs in\nexample (p : Prop) (hp : p) : p ∧ True := ⟨hp, _⟩\nexample (p : Prop) (hp : p) : p ∧ True := ⟨hp, trivial⟩",
            visual: {
              template: "shape-sorter",
              slotTitle: "Right Cutout in ⟨hp, _⟩",
              slotShape: "circle",
              slotType: "Missing: True",
              slotHint: "Lean asks for a proof of True",
              role: "proof",
              pegs: [
                {
                  id: "hb4",
                  label: "trivial",
                  typeName: "True",
                  fits: true,
                  reaction: "Snap! trivial fills the True cutout cleanly — ⟨hp, trivial⟩ compiles!",
                  selected: true
                },
                {
                  id: "hb5",
                  label: "hp",
                  typeName: "p",
                  fits: false,
                  reaction: "Bonk! hp proves p, while the right cutout expects True!"
                }
              ],
              promptHint: "Click the piece that fits the right _ cutout:"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Type-Directed Hole Query (Like IDE Expected-Type Inspector)",
        takeaway:
          "Unlike sorry (which silently compiles with an unsafe warning), placing _ causes a clean compile error reporting the exact expected return type and every in-scope local.",
        analogy: {
          world: "IDE Expected-Type Hole Inspector (_)",
          setting:
            "Drop _ into an incomplete expression and Lean responds like an ultra-precise IDE hover showing the exact expected interface and every local variable.",
          icon: "scanner",
          bridge: [
            {
              realLife: "Placeholder hole",
              inLean: "_",
              familiar: "TODO return hole"
            },
            {
              realLife: "Expected type",
              inLean: "⊢ q",
              familiar: "IDE expected type"
            },
            {
              realLife: "Local variables",
              inLean: "context: hp, hq",
              familiar: "In-scope locals"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Lab",
            caption:
              "Drop _ inside ⟨_, hp⟩ — Lean reports expected type q along with every in-scope variable (hp : p, hq : q) so you can fill the slot immediately!",
            durationMs: 3000,
            highlightCode:
              "#guard_msgs in\nexample (p q : Prop) (hp : p) (hq : q) : q ∧ p := ⟨_, hp⟩",
            leanCheck:
              "/--\nerror: don't know how to synthesize placeholder for argument `left`\ncontext:\np q : Prop\nhp : p\nhq : q\n⊢ q\n-/\n#guard_msgs in\nexample (p q : Prop) (hp : p) (hq : q) : q ∧ p := ⟨_, hp⟩",
            funTip:
              "Never leave sorry in production proofs — use _ while drafting so CI fails loud and clear until every hole is filled!",
            visual: {
              template: "shape-sorter",
              slotTitle: "Expected Slot Type",
              slotShape: "hex",
              slotType: "Expected: q",
              slotHint: "Reported by Lean at placeholder _",
              role: "proof",
              pegs: [
                {
                  id: "ho1",
                  label: "hq",
                  typeName: "q",
                  fits: true,
                  reaction: "Compiles! Exact match for expected type q.",
                  selected: true
                },
                {
                  id: "ho2",
                  label: "hp",
                  typeName: "p",
                  fits: false,
                  reaction: "Type mismatch: expected q, got p."
                },
                {
                  id: "ho3",
                  label: "true",
                  typeName: "Bool",
                  fits: false,
                  reaction: "Type mismatch: expected Prop proof q, got Bool."
                }
              ],
              promptHint: "Select an in-scope variable to fill placeholder _:"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Hole vs Sorry",
            caption:
              "Audit drafts at the Clean-Build Gate: completed terms pass cleanly, while unfilled _ holes and sorry stubs are blocked before merge!",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := ⟨hq, hp⟩",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := ⟨hq, hp⟩\nexample (a b : Nat) (h : a = b) : b = a := h.symm",
            visual: {
              template: "bouncer-gate",
              title: "CI Clean-Build Proof Gate",
              gateRule: "Merge only fully solved proofs with zero holes or sorry",
              scannerLabel: "Build Scanner",
              visitors: [
                {
                  id: "ho-ok1",
                  name: "⟨hq, hp⟩",
                  badge: "Solved Term",
                  pass: true,
                  verdict: "Admitted: Complete Proof",
                  reason:
                    "Every placeholder has been filled with a type-checked term."
                },
                {
                  id: "ho-ok2",
                  name: "h.symm",
                  badge: "Solved Eq",
                  pass: true,
                  verdict: "Cleared: Clean Build",
                  reason:
                    "Zero warnings, zero holes, zero unverified axioms."
                },
                {
                  id: "ho-hole",
                  name: "Unfilled _",
                  badge: "Draft Hole",
                  pass: false,
                  verdict: "Stopped: Missing Implementation",
                  reason:
                    "Lean intentionally fails compilation and prints the exact expected type so you never ship an unfinished stub!"
                },
                {
                  id: "ho-sorry",
                  name: "sorry Stub",
                  badge: "Warning Taint",
                  pass: false,
                  verdict: "Barred: Unproven Escape",
                  reason:
                    "sorry suppresses errors at the cost of injecting sorryAx — blocked by strict CI."
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare TypeScript's expected-type error diagnostics with Lean's incremental _ hole workflow.",
            durationMs: 2800,
            highlightCode:
              "#guard_msgs in example (a b : Nat) (h : a = b) : b = a := _",
            leanCheck:
              "/--\nerror: don't know how to synthesize placeholder\ncontext:\na b : Nat\nh : a = b\n⊢ b = a\n-/\n#guard_msgs in\nexample (a b : Nat) (h : a = b) : b = a := _",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java IDE",
              toLang: "Lean 4 Typed Holes (_)",
              fromCode: "function swap(p: P, q: Q): [Q, P] {\n  return [TODO, p]; // IDE hover: expected Q\n}",
              toCode: "example (hp : p) (hq : q) : q ∧ p := ⟨_, hp⟩\n-- Lean prints: context: hp : p, hq : q ⊢ q",
              mappings: [
                {
                  fromTerm: "IDE expected-type hover",
                  toTerm: "_ placeholder",
                  note: "Asks Lean to infer and display the exact missing type.",
                  active: true
                },
                {
                  fromTerm: "throw new TodoError()",
                  toTerm: "sorry (avoid!)",
                  note: "sorry compiles with an unsound warning; _ keeps builds strictly honest.",
                  active: true
                },
                {
                  fromTerm: "Incremental refinement",
                  toTerm: "⟨_, _⟩ → ⟨hq, hp⟩",
                  note: "Sculpt nested structures top-down one hole at a time."
                }
              ],
              insightBanner:
                "Typed holes turn Lean's type checker into an interactive pair programmer that shows every missing type."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Haskell -XTypedHoles (_) Without sorryAx Pollution",
        takeaway:
          "Lean's _ works just like GHC's -XTypedHoles and Agda's ? goals — printing the local context and expected type cleanly without introducing sorryAx.",
        analogy: {
          world: "Type-Driven Hole Refinement (-XTypedHoles)",
          setting:
            "Write a structural skeleton with _ holes, let Lean report the exact goal and relevant bindings, and refine each hole cleanly.",
          icon: "toybox",
          bridge: [
            {
              realLife: "Typed hole",
              inLean: "_",
              familiar: "GHC -XTypedHoles"
            },
            {
              realLife: "Goal + context",
              inLean: "context ... ⊢ b = a",
              familiar: "Relevant bindings"
            },
            {
              realLife: "Clean refine",
              inLean: "h.symm",
              familiar: "No undefined"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Drop candidate terms into the _ hole of example (a b : Nat) (h : a = b) : b = a := _! Lean prints context h : a = b and target ⊢ b = a — h.symm snaps right in!",
            durationMs: 3000,
            highlightCode:
              "#guard_msgs in example (a b : Nat) (h : a = b) : b = a := _\nexample (a b : Nat) (h : a = b) : b = a := h.symm",
            leanCheck:
              "/--\nerror: don't know how to synthesize placeholder\ncontext:\na b : Nat\nh : a = b\n⊢ b = a\n-/\n#guard_msgs in\nexample (a b : Nat) (h : a = b) : b = a := _\nexample (a b : Nat) (h : a = b) : b = a := h.symm",
            funTip:
              "Lean tries to infer _ automatically first (like implicit arguments); ONLY when synthesis fails does it print your custom hole goal!",
            visual: {
              template: "shape-sorter",
              slotTitle: "Typed Hole (_ : b = a)",
              slotShape: "diamond",
              slotType: "⊢ b = a",
              slotHint: "Context: a b : Nat, h : a = b",
              role: "proof",
              pegs: [
                {
                  id: "hf1",
                  label: "h.symm",
                  typeName: "b = a",
                  fits: true,
                  reaction: "Exact fit! Eq.symm flips a = b into b = a cleanly!",
                  selected: true
                },
                {
                  id: "hf2",
                  label: "h",
                  typeName: "a = b",
                  fits: false,
                  reaction: "Direction mismatch: h proves a = b, not b = a!"
                },
                {
                  id: "hf3",
                  label: "rfl",
                  typeName: "a = a",
                  fits: false,
                  reaction: "Fails: a and b are not definitionally equal without h!"
                }
              ],
              promptHint: "Refine the typed hole _ with the matching term:"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Refine Gate",
            caption:
              "Test refined terms vs incomplete drafts at the Type-Driven Refinement Gate — notice how _ keeps builds 100% free of sorryAx!",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (hp : p) (hpq : p → q) : q := hpq hp",
            leanCheck:
              "example (p q : Prop) (hp : p) (hpq : p → q) : q := hpq hp\nexample (p q : Prop) (hp : p) (hq : q) : q ∧ p := ⟨hq, hp⟩",
            visual: {
              template: "bouncer-gate",
              title: "Hole-Driven Refinement Gate",
              gateRule: "Refine every _ hole into a pure term; reject sorryAx",
              scannerLabel: "Hole Auditor",
              visitors: [
                {
                  id: "hfg1",
                  name: "h.symm",
                  badge: "Refined Term",
                  pass: true,
                  verdict: "Admitted: Pure Refinement",
                  reason:
                    "Replaces _ with an exact type-checked term and 0 axioms."
                },
                {
                  id: "hfg2",
                  name: "hpq hp",
                  badge: "Modus Ponens",
                  pass: true,
                  verdict: "Cleared: Type-Checked",
                  reason:
                    "Cleanly discharges expected type q from local bindings."
                },
                {
                  id: "hfg3",
                  name: "Leftover _",
                  badge: "Open Hole",
                  pass: false,
                  verdict: "Refused: Unsolved Placeholder",
                  reason:
                    "Elaboration fails cleanly and reports the exact subgoal still needing refinement."
                },
                {
                  id: "hfg4",
                  name: "sorry",
                  badge: "Undefined Stub",
                  pass: false,
                  verdict: "Denied: Axiom Pollution",
                  reason:
                    "Like Haskell undefined, sorry bypasses totality and taints #print axioms."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Map GHC's -XTypedHoles and Agda's ? interaction points directly onto Lean 4's _ placeholder.",
            durationMs: 2800,
            highlightCode:
              "#guard_msgs in example (p : Prop) (hp : p) : p ∧ True := ⟨hp, _⟩",
            leanCheck:
              "/--\nerror: don't know how to synthesize placeholder for argument `right`\ncontext:\np : Prop\nhp : p\n⊢ True\n-/\n#guard_msgs in\nexample (p : Prop) (hp : p) : p ∧ True := ⟨hp, _⟩",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell / Agda",
              toLang: "Lean 4 Typed Holes",
              fromCode: "-- Haskell: f x = _   (prints Found hole _ :: B)\n-- Agda:    f x = ?   (opens interaction goal)",
              toCode: "example (p q : Prop) (hp : p) (hq : q) : q ∧ p :=\n  ⟨_, hp⟩  -- prints context + ⊢ q",
              mappings: [
                {
                  fromTerm: "GHC _ / Agda ?",
                  toTerm: "Lean _ placeholder",
                  note: "Reports expected type plus all in-scope bindings.",
                  active: true
                },
                {
                  fromTerm: "undefined / postulate",
                  toTerm: "sorry",
                  note: "Avoid sorry during drafting — _ catches missing subgoals cleanly.",
                  active: true
                },
                {
                  fromTerm: "Term skeleton",
                  toTerm: "⟨_, _⟩",
                  note: "Splits a composite goal into smaller typed holes immediately."
                }
              ],
              insightBanner:
                "Top-down term sculpting with _ gives Haskell/Agda type-driven development natively in Lean 4."
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Unsolved Elaboration Metavariable (?m) Printing Γ ⊢ ?m : T",
        takeaway:
          "Each _ creates an elaboration metavariable ?m; if unification cannot solve ?m, Lean prints its exact local context Γ and goal type T — zero sorryAx needed!",
        analogy: {
          world: "Metavariable Goal Printer (Γ ⊢ ?m : T)",
          setting:
            "Use _ inside partial term skeletons just like Coq refine or Agda ? holes to inspect unsolved metavariables directly in term mode.",
          icon: "scanner",
          bridge: [
            {
              realLife: "Hole metavar",
              inLean: "_ (?m)",
              familiar: "Coq ?goal / Agda ?"
            },
            {
              realLife: "Local context",
              inLean: "Γ ⊢ q",
              familiar: "Goal state"
            },
            {
              realLife: "Term sculpting",
              inLean: "⟨_, hp⟩",
              familiar: "Coq refine (_, hp)"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Metavar Gate",
            caption:
              "Inspect how _ behaves at the Elaborator Metavariable Gate: resolved placeholders pass silently, while unresolved _ prints Γ ⊢ T and fails cleanly (no sorryAx)!",
            durationMs: 3000,
            highlightCode:
              "#guard_msgs in\nexample (p q : Prop) (hp : p) (hq : q) : q ∧ p := ⟨_, hp⟩",
            leanCheck:
              "/--\nerror: don't know how to synthesize placeholder for argument `left`\ncontext:\np q : Prop\nhp : p\nhq : q\n⊢ q\n-/\n#guard_msgs in\nexample (p q : Prop) (hp : p) (hq : q) : q ∧ p := ⟨_, hp⟩",
            funTip:
              "Fun detail: _ is ALSO how implicit arguments work — Lean creates a metavariable ?m and only reports an error if unification leaves ?m unsolved!",
            visual: {
              template: "bouncer-gate",
              title: "Elaborator Metavariable Gate",
              gateRule: "All metavariables must unify or be filled before kernel check",
              scannerLabel: "Metavar Checker",
              visitors: [
                {
                  id: "hp-ok1",
                  name: "⟨hq, hp⟩",
                  badge: "0 Metavars",
                  pass: true,
                  verdict: "Admitted: Ground Term",
                  reason:
                    "Zero unsolved metavariables — kernel accepts the closed proof term."
                },
                {
                  id: "hp-ok2",
                  name: "Inferred _",
                  badge: "Unified ?m",
                  pass: true,
                  verdict: "Cleared: Solved by Unif",
                  reason:
                    "When unification uniquely determines _ (like @id _ 5), Lean fills ?m automatically!"
                },
                {
                  id: "hp-un",
                  name: "Unsolved _",
                  badge: "Open ?m : q",
                  pass: false,
                  verdict: "Stopped: Open Metavariable",
                  reason:
                    "Elaborator prints Γ ⊢ q cleanly and refuses to pass an open term to the kernel."
                },
                {
                  id: "hp-sr",
                  name: "sorry",
                  badge: "sorryAx",
                  pass: false,
                  verdict: "Barred: Axiom Taint",
                  reason:
                    "Synthesizes sorryAx instead of reporting an elaboration error."
                }
              ],
              activeVisitor: 2
            }
          },
          {
            id: "p2",
            stepBadge: "2. Context Sorter",
            caption:
              "Match local context inhabitants from Γ = { hp : p, hq : q, hpq : p → q } against the unsolved metavariable goal ⊢ q!",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (hp : p) (hpq : p → q) : q ∧ p := ⟨hpq hp, hp⟩",
            leanCheck:
              "example (p q : Prop) (hp : p) (hpq : p → q) : q ∧ p := ⟨hpq hp, hp⟩",
            visual: {
              template: "shape-sorter",
              slotTitle: "Metavariable ?m : q",
              slotShape: "hex",
              slotType: "Γ ⊢ ?m : q",
              slotHint: "Unify ?m with a term of type q",
              role: "proof",
              pegs: [
                {
                  id: "hpp1",
                  label: "hpq hp",
                  typeName: "q",
                  fits: true,
                  reaction: "Unifies! ?m := hpq hp closes Γ ⊢ q cleanly.",
                  selected: true
                },
                {
                  id: "hpp2",
                  label: "hp",
                  typeName: "p",
                  fits: false,
                  reaction: "Fails unification: p does not match expected type q."
                },
                {
                  id: "hpp3",
                  label: "hpq",
                  typeName: "p → q",
                  fits: false,
                  reaction: "Fails unification: needs argument hp : p to yield q."
                }
              ],
              promptHint: "Select a Γ-term that unifies with ?m : q:"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Prover Bridge",
            caption:
              "Compare Coq's refine (_, hp) and Agda's ? holes with Lean's _ metavariable holes (and tactic-mode refine).",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := by\n  refine ⟨?_, hp⟩\n  exact hq",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := by\n  refine ⟨?_, hp⟩\n  exact hq",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq / Agda",
              toLang: "Lean 4 _ / ?_",
              fromCode: "(* Coq:  refine (_, hp). *)\n(* Agda: ⟨ ? , hp ⟩      *)",
              toCode: "example (hp : p) (hq : q) : q ∧ p := ⟨_, hp⟩\n-- or tactic mode: refine ⟨?_, hp⟩; exact hq",
              mappings: [
                {
                  fromTerm: "Agda ? goal",
                  toTerm: "_ in term mode",
                  note: "Prints Γ ⊢ T directly in the editor infoview.",
                  active: true
                },
                {
                  fromTerm: "Coq refine (_, hp)",
                  toTerm: "by refine ⟨?_, hp⟩",
                  note: "Turns ?_ holes into tactic subgoals cleanly.",
                  active: true
                },
                {
                  fromTerm: "Coq Admitted",
                  toTerm: "sorry",
                  note: "Use _ / ?_ during exploration so builds stay strictly verified."
                }
              ],
              insightBanner:
                "Placeholders _ and ?_ make top-down term refinement effortless while keeping sorryAx out of your codebase."
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #14. Impredicative Prop — Sort (imax i 0) = Sort 0 = Prop                */
  /* ======================================================================== */
  {
    id: "tpil4-quant-impredicative-prop",
    conceptTag: "Impredicative Prop (imax)",
    summary:
      "Whereas dependent data functions climb universes to Sort (max i j), any universal proposition ∀ x : α, β (where β : Prop) stays in Prop (Sort 0) no matter how high α lives!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Quantifiers-and-Equality/",
      sectionId: "the-universal-quantifier",
      quoteExact:
        "Suppose, however, that β is of Sort 0, that is, an element of Prop. In that case, (x : α) → β is an element of Sort 0 as well",
      quotePrefix: "the universe whose index is the maximum of i and j.",
      fallbackIndex: 21
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Ground-Floor Gravity Well (YES/NO Stays on Floor 0!)",
        takeaway:
          "Data blueprints climb higher up the tower when they talk about big shelves, but ANY YES/NO question gets pulled straight back to the Ground Floor (Prop) — no matter how high it asks!",
        analogy: {
          world: "The Ground-Floor Gravity Well (Prop)",
          setting:
            "Inside Lean's Type Tower, data recipes climb upward when talking about upper floors, while YES/NO questions always drop safely onto Floor 0 (Prop)!",
          icon: "dolls",
          bridge: [
            { realLife: "Data climbs up", inLean: "(α:Type 0)→α→α : Type 1" },
            { realLife: "YES/NO gravity", inLean: "∀ α:Type 2, α→True : Prop" },
            { realLife: "Ground floor", inLean: "Prop (Sort 0)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Click the floors of Lean's Tower! A data machine about Floor 0 rises up to Floor 1 (Type 1), yet a YES/NO question about Floor 2 STILL lands right on Floor 0 (Prop)!",
            durationMs: 3000,
            highlightCode:
              "#check ((∀ (α : Type 2), α → True) : Prop)\n#check (((α : Type 0) → α → α) : Type 1)",
            leanCheck:
              "#check ((∀ (α : Type 2), α → True) : Prop)\n#check (((α : Type 0) → α → α) : Type 1)",
            funTip:
              "Ask a YES/NO question about ANY floor — even Floor 2 or Floor 0 itself — and the whole question still lives neatly on Floor 0 (Prop)!",
            visual: {
              template: "universe-tower",
              levels: [
                {
                  name: "Type 2 (Floor 3)",
                  subtitle: "Huge blueprint shelf",
                  items: ["Type 1", "Big shelves"],
                  role: "type"
                },
                {
                  name: "Type 1 (Floor 2)",
                  subtitle: "Data machines about Type 0",
                  items: ["Type 0", "(α : Type 0) → α → α"],
                  role: "type"
                },
                {
                  name: "Type 0 (Floor 1)",
                  subtitle: "Everyday data types",
                  items: ["Nat", "Bool", "String"],
                  role: "value"
                },
                {
                  name: "Prop (Ground Floor)",
                  subtitle: "Gravity Well for ALL YES/NO questions!",
                  items: ["2 + 2 = 4", "∀ α : Type 2, α → True", "∀ P : Prop, P → P"],
                  active: true,
                  highlightItem: "∀ α : Type 2, α → True",
                  role: "prop"
                }
              ],
              elevator: {
                term: "∀ α : Type 2, α → True",
                levelIndex: 3,
                relationNote: "Pulled straight to Ground Floor (Prop)!"
              }
            }
          },
          {
            id: "b2",
            stepBadge: "2. Gravity Dial",
            caption:
              "Turn the Floor Dial to pick what kind of answer comes out! Whenever the answer is a YES/NO question (Prop), gravity pulls the whole statement to Floor 0!",
            durationMs: 2800,
            highlightCode:
              "example : ∀ (α : Type 2), α → True := fun _ _ => trivial",
            leanCheck:
              "example : ∀ (α : Type 2), α → True := fun _ _ => trivial",
            visual: {
              template: "dependent-dial",
              title: "Which Floor Does (x : α) → β Land On?",
              signature: "Return Kind → Final Tower Floor",
              inputParam: "Return Kind",
              promptHint: "Dial what comes out to see whether it climbs or drops to Prop:",
              cases: [
                {
                  id: "gd-prop",
                  inputValue: "Prop out",
                  inputBadge: "YES/NO",
                  resultingType: "Prop (Floor 0!)",
                  sampleOutput: "Floor 0 (Prop)",
                  note: "Even when asking about huge Floor 2 shelves, a YES/NO result drops to Prop!",
                  role: "prop",
                  selected: true
                },
                {
                  id: "gd-nat",
                  inputValue: "Data out",
                  inputBadge: "Nat → Nat",
                  resultingType: "Type 0 (Floor 1)",
                  sampleOutput: "Floor 1 (Type)",
                  note: "Everyday data in and data out lives on Floor 1 (Type 0).",
                  role: "value"
                },
                {
                  id: "gd-t0",
                  inputValue: "Any α",
                  inputBadge: "α : Type 0",
                  resultingType: "Type 1 (Floor 2)",
                  sampleOutput: "Climbs 1 floor",
                  note: "Data machines taking ANY Type 0 shelf climb up one floor to Type 1!",
                  role: "type"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Even a YES/NO question about ALL YES/NO questions — ∀ P : Prop, P → P — sits right inside Prop itself safely, and is proved in one line!",
            durationMs: 2800,
            highlightCode:
              "#check ((∀ (P : Prop), P → P) : Prop)\nexample : ∀ (P : Prop), P → P := fun _ hp => hp",
            leanCheck:
              "#check ((∀ (P : Prop), P → P) : Prop)\nexample : ∀ (P : Prop), P → P := fun _ hp => hp",
            visual: {
              template: "universe-tower",
              levels: [
                {
                  name: "Type 1 (Floor 2)",
                  subtitle: "Data machines about Type 0",
                  items: ["Type 0", "(α : Type 0) → α → α"],
                  role: "type"
                },
                {
                  name: "Type 0 (Floor 1)",
                  subtitle: "Ordinary data types",
                  items: ["Nat", "Bool"],
                  role: "value"
                },
                {
                  name: "Prop (Ground Floor)",
                  subtitle: "Can even talk about ALL of Prop safely!",
                  items: ["True", "∀ P : Prop, P → P"],
                  active: true,
                  highlightItem: "∀ P : Prop, P → P",
                  role: "prop"
                }
              ],
              elevator: {
                term: "∀ P : Prop, P → P",
                levelIndex: 2,
                relationNote: "Lives right inside Prop with zero paradox!"
              }
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Universal Invariants Never Blow Up Your Type Level",
        takeaway:
          "Generic data functions over Type 0 climb into Type 1, whereas universal invariants returning Prop stay flat in Sort 0 (Prop) with zero runtime cost.",
        analogy: {
          world: "Zero-Escalation Invariant Tower",
          setting:
            "Generic data factories climb higher type levels, while universal assertions over ANY universe level flatten cleanly back into zero-byte Prop.",
          icon: "dolls",
          bridge: [
            {
              realLife: "Generic factory",
              inLean: "(α : Type 0) → α → α",
              familiar: "Climbs to Type 1"
            },
            {
              realLife: "Global invariant",
              inLean: "∀ α : Type 2, α → True",
              familiar: "Stays in Prop"
            },
            {
              realLife: "0 runtime bytes",
              inLean: "Sort 0 (Prop)",
              familiar: "Compile-only"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Tower",
            caption:
              "Click floors to compare generic data functions (which climb from Type 0 to Type 1) against global assertions over Type 2 (which stay flat in Prop)!",
            durationMs: 3000,
            highlightCode:
              "#check ((∀ (α : Type 2), α → True) : Prop)\n#check (((α : Type 0) → α → α) : Type 1)",
            leanCheck:
              "#check ((∀ (α : Type 2), α → True) : Prop)\n#check (((α : Type 0) → α → α) : Type 1)",
            funTip:
              "You can state a universal invariant quantifying over ALL types in Type 2 and it STILL compiles as a flat, zero-byte Prop!",
            visual: {
              template: "universe-tower",
              levels: [
                {
                  name: "Type 2 (Sort 3)",
                  subtitle: "Higher-kinded type families",
                  items: ["Type 1"],
                  role: "type"
                },
                {
                  name: "Type 1 (Sort 2)",
                  subtitle: "Generic data factories climb here",
                  items: ["Type 0", "(α : Type 0) → α → α"],
                  role: "type"
                },
                {
                  name: "Type 0 (Sort 1)",
                  subtitle: "Runtime classes & primitives",
                  items: ["Nat", "String", "Bool"],
                  role: "value"
                },
                {
                  name: "Prop (Sort 0)",
                  subtitle: "ALL invariants flatten here (0 bytes)",
                  items: ["∀ α : Type 2, α → True", "∀ P : Prop, P → P"],
                  active: true,
                  highlightItem: "∀ α : Type 2, α → True",
                  role: "prop"
                }
              ],
              elevator: {
                term: "∀ α : Type 2, α → True",
                levelIndex: 3,
                relationNote: "Quantifies over Type 2, yet lives in Prop!"
              }
            }
          },
          {
            id: "o2",
            stepBadge: "2. Floor Dial",
            caption:
              "Dial the return type (Prop vs data α) to watch whether a generic signature climbs one universe or collapses to Prop!",
            durationMs: 2800,
            highlightCode:
              "example : ∀ (P : Prop), P → P := fun _ hp => hp",
            leanCheck:
              "example : ∀ (P : Prop), P → P := fun _ hp => hp\nexample : (α : Type 0) → α → α := fun _ x => x",
            visual: {
              template: "dependent-dial",
              title: "Data Factory vs Universal Invariant Level",
              signature: "Codomain → Resulting Universe",
              inputParam: "Codomain",
              promptHint: "Dial a codomain to inspect the resulting universe level:",
              cases: [
                {
                  id: "od-inv",
                  inputValue: "Prop",
                  inputBadge: "Invariant",
                  resultingType: "Prop (Sort 0)",
                  sampleOutput: "0 bytes erased",
                  note: "Quantifying over Type 2 still yields a plain Prop!",
                  role: "prop",
                  selected: true
                },
                {
                  id: "od-dat",
                  inputValue: "α : Type",
                  inputBadge: "Data",
                  resultingType: "Type 1 (Sort 2)",
                  sampleOutput: "Climbs 1 level",
                  note: "Returning data of arbitrary α : Type 0 must climb to Type 1 to prevent paradoxes.",
                  role: "type"
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare runtime generic containers against zero-cost universal invariants living in Lean's Prop.",
            durationMs: 2800,
            highlightCode:
              "#check ((∀ (P : Prop), P → P) : Prop)",
            leanCheck:
              "#check ((∀ (P : Prop), P → P) : Prop)\nexample : ∀ (α : Type 2), α → True := fun _ _ => trivial",
            visual: {
              template: "mental-bridge",
              fromLang: "Generics & Assertions",
              toLang: "Lean Impredicative Prop",
              fromCode: "// Generic <T>(x: T) => x climbs type rank;\n// Invariant over all types needs no level bump",
              toCode: "#check (((α : Type 0) → α → α) : Type 1)\n#check ((∀ (α : Type 2), α → True) : Prop)",
              mappings: [
                {
                  fromTerm: "Generic data factory",
                  toTerm: "(α : Type 0) → α → α : Type 1",
                  note: "Data-returning generics climb to max(input, output) level.",
                  active: true
                },
                {
                  fromTerm: "Universal contract",
                  toTerm: "∀ α : Type 2, ... : Prop",
                  note: "Prop-returning ∀ stays flat in Sort 0 regardless of input level!",
                  active: true
                },
                {
                  fromTerm: "Self-referential logic",
                  toTerm: "∀ P : Prop, P → P : Prop",
                  note: "Safe because Prop is proof-irrelevant and cannot decode back into Type."
                }
              ],
              insightBanner:
                "Impredicative Prop lets you quantify over arbitrary types and propositions while staying cleanly inside Prop."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Predicative Type (max u v) vs Impredicative Prop (imax u 0 = 0)",
        takeaway:
          "Lean's Type u hierarchy is predicative (Sort (max u v)), while Prop = Sort 0 is impredicative (Sort (imax u 0) = Sort 0) — giving System F quantification inside Prop!",
        analogy: {
          world: "Predicative Type Tower vs Impredicative Prop Floor",
          setting:
            "Dependent arrows into Type u climb by max u v, whereas dependent arrows into Prop collapse to Sort 0 via imax u 0 = 0.",
          icon: "dolls",
          bridge: [
            {
              realLife: "Predicative Π",
              inLean: "Sort (max u v)",
              familiar: "Universe rises"
            },
            {
              realLife: "Impredicative ∀",
              inLean: "Sort (imax u 0)",
              familiar: "System F in Prop"
            },
            {
              realLife: "Self-quantify",
              inLean: "∀ P : Prop, P → P",
              familiar: "Stays in Prop"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Explore Lean's universe tower! Notice (α : Type 0) → α → α climbs to Type 1 (max 2 2 = 2), while ∀ (P : Prop), P → P stays right inside Prop (imax 1 0 = 0)!",
            durationMs: 3000,
            highlightCode:
              "#check ((∀ (P : Prop), P → P) : Prop)\n#check (((α : Type 0) → α → α) : Type 1)",
            leanCheck:
              "#check ((∀ (P : Prop), P → P) : Prop)\n#check (((α : Type 0) → α → α) : Type 1)",
            funTip:
              "Prop gives you full System F impredicativity (Church encodings of ∧, ∨, ∃ live in Prop!) while Type u stays safely predicative!",
            visual: {
              template: "universe-tower",
              levels: [
                {
                  name: "Type 2 (Sort 3)",
                  subtitle: "imax 3 0 still drops to 0!",
                  items: ["Type 1"],
                  role: "type"
                },
                {
                  name: "Type 1 (Sort 2)",
                  subtitle: "Predicative: max(2, 2) = 2",
                  items: ["Type 0", "(α : Type 0) → α → α"],
                  role: "type"
                },
                {
                  name: "Type 0 (Sort 1)",
                  subtitle: "Small data types",
                  items: ["Nat", "Bool", "List Nat"],
                  role: "value"
                },
                {
                  name: "Prop (Sort 0)",
                  subtitle: "Impredicative: imax u 0 = 0",
                  items: ["∀ P : Prop, P → P", "∀ α : Type 2, α → True"],
                  active: true,
                  highlightItem: "∀ P : Prop, P → P",
                  role: "prop"
                }
              ],
              elevator: {
                term: "∀ P : Prop, P → P",
                levelIndex: 3,
                relationNote: "imax 1 0 = 0 → stays in Prop!"
              }
            }
          },
          {
            id: "f2",
            stepBadge: "2. imax Dial",
            caption:
              "Dial (u, v) pairs in Sort (imax u v) to see the rule in action: whenever codomain v = 0 (Prop), imax u 0 = 0; otherwise imax u v = max u v!",
            durationMs: 2800,
            highlightCode:
              "#check ((∀ (α : Type 2), α → True) : Prop)",
            leanCheck:
              "#check ((∀ (α : Type 2), α → True) : Prop)\nexample : ∀ (P : Prop), P → P := fun _ hp => hp",
            visual: {
              template: "dependent-dial",
              title: "Sort (imax u v) Universe Calculator",
              signature: "Π (x : Sort u), Sort v : Sort (imax u v)",
              inputParam: "(u, v) pair",
              promptHint: "Dial a (u, v) pair to compute imax u v:",
              cases: [
                {
                  id: "im-10",
                  inputValue: "(1, 0)",
                  inputBadge: "Prop → Prop",
                  resultingType: "Sort 0 (Prop)",
                  sampleOutput: "∀ P:Prop, P→P",
                  note: "v = 0 triggers imax 1 0 = 0: self-quantification stays in Prop!",
                  role: "prop",
                  selected: true
                },
                {
                  id: "im-30",
                  inputValue: "(3, 0)",
                  inputBadge: "Type2→Prop",
                  resultingType: "Sort 0 (Prop)",
                  sampleOutput: "∀ α:Type 2,...",
                  note: "Even u = 3 collapses to Sort 0 when v = 0 (imax 3 0 = 0)!",
                  role: "prop"
                },
                {
                  id: "im-22",
                  inputValue: "(2, 2)",
                  inputBadge: "Type0→Type0",
                  resultingType: "Sort 2 (Type 1)",
                  sampleOutput: "(α:Type)→α→α",
                  note: "v ≠ 0 uses max 2 2 = 2: polymorphic data climbs to Type 1!",
                  role: "type"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Compare System F's impredicative forall a. a -> a with Lean's split between impredicative Prop and predicative Type u.",
            durationMs: 2800,
            highlightCode:
              "example : ∀ (P : Prop), (P → False) → ¬P := fun _ h => h",
            leanCheck:
              "example : ∀ (P : Prop), (P → False) → ¬P := fun _ h => h",
            visual: {
              template: "mental-bridge",
              fromLang: "System F / Haskell",
              toLang: "Lean 4 imax Rule",
              fromCode: "-- System F: (forall a. a -> a) :: *\n-- (impredicative polymorphism)",
              toCode: "#check ((∀ (P : Prop), P → P) : Prop)       -- imax 1 0 = 0\n#check (((α : Type 0) → α → α) : Type 1)    -- max 2 2 = 2",
              mappings: [
                {
                  fromTerm: "System F impredicative ∀",
                  toTerm: "∀ P : Prop, ... : Prop",
                  note: "Allowed in Sort 0 without Girard's paradox because Prop is proof-irrelevant.",
                  active: true
                },
                {
                  fromTerm: "Predicative universe",
                  toTerm: "(α : Type u) → ... : Type (u+1)",
                  note: "Type u prevents self-containment by climbing one universe.",
                  active: true
                },
                {
                  fromTerm: "Single Π-rule",
                  toTerm: "Sort (imax u v)",
                  note: "Unifies both Type and Prop typing rules in one formula!"
                }
              ],
              insightBanner:
                "imax u v elegantly merges System F impredicativity (v = 0) with predicative Type universes (v > 0)."
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "CIC Sort (imax i j) Rule vs Agda's Predicative Set 0",
        takeaway:
          "Lean's Π-formation rule assigns (x : α) → β type Sort (imax i j): matching Coq's impredicative Prop (imax i 0 = 0) while contrasting with Agda's predicative Set 0.",
        analogy: {
          world: "CIC Π-Formation Rule: Sort (imax i j)",
          setting:
            "One single kernel rule governs all Π-types: Sort (imax i j) evaluates to 0 when j = 0 (impredicative Prop) and max i j when j > 0 (predicative Type).",
          icon: "dolls",
          bridge: [
            {
              realLife: "CIC Π-rule",
              inLean: "Sort (imax i j)",
              familiar: "Coq impredicative Prop"
            },
            {
              realLife: "j = 0 collapse",
              inLean: "imax i 0 = 0",
              familiar: "Unlike Agda Set 0"
            },
            {
              realLife: "Data Π-rule",
              inLean: "imax i (j+1) = max",
              familiar: "Predicative Type"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Interactive Tower",
            caption:
              "Click Sort 0 through Sort 3 to verify Lean's Π-rule: ∀ α : Type 2, α → True collapses via imax 3 0 = 0 straight into Sort 0 (Prop)!",
            durationMs: 3000,
            highlightCode:
              "#check ((∀ (α : Type 2), α → True) : Prop)\n#check ((∀ (P : Prop), P → P) : Prop)",
            leanCheck:
              "#check ((∀ (α : Type 2), α → True) : Prop)\n#check ((∀ (P : Prop), P → P) : Prop)",
            funTip:
              "Universe-polymorphic lemmas like ∀ {α : Sort u} (p : α → Prop), ... rely directly on Sort (imax u 0) = Prop!",
            visual: {
              template: "universe-tower",
              levels: [
                {
                  name: "Sort 3 (Type 2)",
                  subtitle: "Quantification domain α : Type 2",
                  items: ["Type 1", "α : Type 2"],
                  role: "type"
                },
                {
                  name: "Sort 2 (Type 1)",
                  subtitle: "imax 2 2 = 2 (predicative)",
                  items: ["Type 0", "(α : Type 0) → α → α"],
                  role: "type"
                },
                {
                  name: "Sort 1 (Type 0)",
                  subtitle: "Small inductive data types",
                  items: ["Nat", "Bool"],
                  role: "value"
                },
                {
                  name: "Sort 0 (Prop)",
                  subtitle: "Impredicative: imax i 0 = 0 for all i!",
                  items: ["∀ α : Type 2, α → True", "∀ P : Prop, P → P"],
                  active: true,
                  highlightItem: "∀ α : Type 2, α → True",
                  role: "prop"
                }
              ],
              elevator: {
                term: "∀ α : Type 2, α → True",
                levelIndex: 3,
                relationNote: "Sort (imax 3 0) = Sort 0 = Prop!"
              }
            }
          },
          {
            id: "p2",
            stepBadge: "2. imax Table Dial",
            caption:
              "Inspect all three canonical Sort (imax i j) regimes — including universe-polymorphic Sort u quantifying into Prop!",
            durationMs: 2800,
            highlightCode:
              "universe u\n#check ((∀ (α : Sort u), α → True) : Prop)",
            leanCheck:
              "universe u\n#check ((∀ (α : Sort u), α → True) : Prop)\n#check (((α : Type 0) → α → α) : Type 1)",
            visual: {
              template: "dependent-dial",
              title: "Kernel Π-Formation: Sort (imax i j)",
              signature: "α : Sort i, β : α → Sort j ⊢ (x:α)→β : Sort (imax i j)",
              inputParam: "Regime (i, j)",
              promptHint: "Dial a universe regime to inspect the kernel Π-formation output:",
              cases: [
                {
                  id: "pr-10",
                  inputValue: "(1, 0)",
                  inputBadge: "Prop→Prop",
                  resultingType: "Sort 0 (Prop)",
                  sampleOutput: "∀ P:Prop, P→P",
                  note: "Impredicative quantification over Prop stays in Prop.",
                  role: "prop",
                  selected: true
                },
                {
                  id: "pr-u0",
                  inputValue: "(u, 0)",
                  inputBadge: "Sort u→Prop",
                  resultingType: "Sort 0 (Prop)",
                  sampleOutput: "∀ α:Sort u,...",
                  note: "Universe-polymorphic imax u 0 simplifies identically to 0!",
                  role: "prop"
                },
                {
                  id: "pr-22",
                  inputValue: "(2, 2)",
                  inputBadge: "Type→Type",
                  resultingType: "Sort 2 (Type 1)",
                  sampleOutput: "(α:Type)→α→α",
                  note: "Predicative branch: imax 2 2 = max 2 2 = 2 (avoids Girard paradox).",
                  role: "type"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Prover Bridge",
            caption:
              "Contrast Agda's predicative Set 0 (which bumps universe levels on ∀ P : Set 0) with Coq and Lean's impredicative Prop (Sort 0).",
            durationMs: 2800,
            highlightCode:
              "example : ∀ (P : Prop), P → P := fun _ hp => hp",
            leanCheck:
              "example : ∀ (P : Prop), P → P := fun _ hp => hp",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq Prop / Agda Set",
              toLang: "Lean 4 Sort (imax i j)",
              fromCode: "(* Coq:  (forall P : Prop, P -> P) : Prop *)\n-- Agda: ((P : Set) -> P -> P) : Set₁",
              toCode: "#check ((∀ (P : Prop), P → P) : Prop)\n#check ((∀ (α : Type 2), α → True) : Prop)",
              mappings: [
                {
                  fromTerm: "Coq Prop",
                  toTerm: "Lean Prop (Sort 0)",
                  note: "Both are impredicative (and Lean adds definitional proof irrelevance).",
                  active: true
                },
                {
                  fromTerm: "Agda Set 0",
                  toTerm: "Lean Type 0 (Sort 1)",
                  note: "Both are strictly predicative — quantifying over Type 0 climbs to Type 1.",
                  active: true
                },
                {
                  fromTerm: "Coq Sort rule",
                  toTerm: "imax i j",
                  note: "Handles universe-polymorphic binders cleanly without case splits."
                }
              ],
              insightBanner:
                "Impredicative Prop lets mathematical logic quantify over arbitrarily large types while remaining inside Prop."
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #15. Reflexivity (rfl) — Definitional vs Propositional Equality          */
  /* ======================================================================== */
  {
    id: "tpil4-quant-eq-rfl-def-vs-prop",
    conceptTag: "rfl: Def vs Prop Equality",
    summary:
      "rfl reduces both sides computationally before checking equality — closing 2 + 2 = 4 and n + 0 = n instantly, while 0 + n = n is stuck on unknown n and needs Nat.zero_add n.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Quantifiers-and-Equality/",
      sectionId: "equality",
      quoteExact:
        "Reflexivity is more powerful than it looks. Recall that terms in the Calculus of Constructions have a computational interpretation",
      fallbackIndex: 6
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Auto-Calculating Mirror (rfl Reduces Both Sides!)",
        takeaway:
          "rfl does NOT just check identical typing — it calculates BOTH sides first! When both simplify to the exact same answer (like n + 0 = n), rfl wins instantly; when stuck (like 0 + n = n), use a helper recipe like Nat.zero_add n!",
        analogy: {
          world: "The Auto-Calculating Mirror (rfl)",
          setting:
            "Hold any equation up to Lean's magic rfl mirror: it runs the calculations on BOTH sides automatically, and glows green whenever they simplify to the exact same thing!",
          icon: "scale",
          bridge: [
            { realLife: "Auto-calculates!", inLean: "2 + 2 = 4 := rfl" },
            { realLife: "Stuck on unknown n", inLean: "0 + n = n" },
            { realLife: "Helper recipe", inLean: "Nat.zero_add n" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Hold (2 + 3, true).1 = 5 up to the Auto-Calculating Mirror! Click the steps to watch rfl pull item .1 out of the pair, add 2 + 3, and balance 5 = 5 automatically!",
            durationMs: 3000,
            highlightCode:
              "example : 2 + 2 = 4 := rfl\nexample : (2 + 3, true).1 = 5 := rfl",
            leanCheck:
              "example : 2 + 2 = 4 := rfl\nexample : (2 + 3, true).1 = 5 := rfl",
            funTip:
              "rfl is short for reflexivity — and in Lean, it packs a built-in calculator that simplifies BOTH sides before comparing!",
            visual: {
              template: "balance-scale",
              title: "The Auto-Calculating rfl Mirror",
              leftPan: { label: "Left Side", expr: "(2+3, true).1" },
              rightPan: { label: "Right Side", expr: "5" },
              initialTilt: "left",
              steps: [
                {
                  id: "rm1",
                  buttonLabel: "1. Unpack .1",
                  leftExpr: "2 + 3",
                  rightExpr: "5",
                  tilt: "left",
                  rule: "Pull first item from pair",
                  note: "rfl automatically opens (2 + 3, true).1 to get 2 + 3!"
                },
                {
                  id: "rm2",
                  buttonLabel: "2. Add 2 + 3",
                  leftExpr: "5",
                  rightExpr: "5",
                  tilt: "balanced",
                  rule: "Both sides match: 5 = 5!",
                  note: "The mirror glows green — rfl proves the whole equation in one word!"
                }
              ],
              stamp: "✓ Instant rfl!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Mirror Sorter",
            caption:
              "Test equations in the Instant rfl Mirror Slot! Surprise: n + 0 = n snaps straight in, while 0 + n = n bonks because Lean's + counts down the SECOND number!",
            durationMs: 2800,
            highlightCode:
              "example (n : Nat) : n + 0 = n := rfl\n#guard_msgs in set_option pp.mvars false in\nexample (n : Nat) : 0 + n = n := rfl",
            leanCheck:
              "example (n : Nat) : n + 0 = n := rfl\n/--\nerror: Type mismatch\n  rfl\nhas type\n  ?_ = ?_\nbut is expected to have type\n  0 + n = n\n-/\n#guard_msgs in\nset_option pp.mvars false in\nexample (n : Nat) : 0 + n = n := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "Instant rfl Mirror Slot",
              slotShape: "circle",
              slotType: "Solved by rfl",
              slotHint: "Both sides must simplify to identical forms",
              role: "proof",
              pegs: [
                {
                  id: "rp1",
                  label: "2 + 2 = 4",
                  typeName: "Auto-calc",
                  fits: true,
                  reaction: "Snap! 2 + 2 calculates to 4 = 4 immediately!",
                  selected: true
                },
                {
                  id: "rp2",
                  label: "n + 0 = n",
                  typeName: "Base case!",
                  fits: true,
                  reaction: "Snap! Lean's + checks the RIGHT number first: seeing 0 gives n right away!"
                },
                {
                  id: "rp3",
                  label: "0 + n = n",
                  typeName: "Stuck on n",
                  fits: false,
                  reaction: "Bonk! The RIGHT number is unknown n, so Lean's calculator pauses — use Nat.zero_add n!"
                }
              ],
              promptHint: "Drop each equation into Lean's rfl mirror slot:"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Look through the lens at how cleanly Nat.zero_add n finishes 0 + n = n whenever the auto-calculator pauses on an unknown variable!",
            durationMs: 2800,
            highlightCode: "example (n : Nat) : 0 + n = n := Nat.zero_add n",
            leanCheck:
              "example (n : Nat) : n + 0 = n := rfl\nexample (n : Nat) : 0 + n = n := Nat.zero_add n",
            visual: {
              template: "rewrite-lens",
              title: "When rfl Pauses, Use a Proof Helper!",
              goalBadge: "0 + n = n",
              promptHint: "Step the lens to solve 0 + n = n:",
              steps: [
                {
                  id: "rz1",
                  actionLabel: "Try rfl",
                  ruleNote: "Right side of + is unknown n — auto-calculator cannot step yet!",
                  beforeExpr: "",
                  focusExpr: "0 + n = n",
                  afterExpr: " (stuck!)",
                  status: "stuck",
                  selected: true
                },
                {
                  id: "rz2",
                  actionLabel: "Use Nat.zero_add",
                  ruleNote: "Nat.zero_add n already proved 0 + n = n for EVERY whole number n!",
                  beforeExpr: "",
                  focusExpr: "Nat.zero_add n",
                  afterExpr: " : 0 + n = n",
                  status: "proved"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compile-Time Partial Evaluator vs Symbolic Algebra Proof",
        takeaway:
          "rfl triggers Lean's compile-time partial evaluator: it handles concrete expressions and right-argument base cases (n + 0 = n), while symbolic identities stuck on unknown variables (0 + n = n) require a lemma like Nat.zero_add.",
        analogy: {
          world: "Compile-Time Partial Evaluator Scale",
          setting:
            "rfl evaluates everything concrete or matching a base-case branch; whenever recursion blocks on an unknown runtime parameter, you invoke a proven lemma.",
          icon: "scale",
          bridge: [
            {
              realLife: "Const eval",
              inLean: "(2+3, true).1 = 5",
              familiar: "Evaluates at compile"
            },
            {
              realLife: "Base-case match",
              inLean: "n + 0 = n := rfl",
              familiar: "Recurses on arg 2"
            },
            {
              realLife: "Symbolic rule",
              inLean: "Nat.zero_add n",
              familiar: "Proven algebra lemma"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Scale",
            caption:
              "Compare n + 0 = n vs 0 + n = n on the evaluator scale! Because Nat.add switches on its SECOND parameter, n + 0 hits the base case immediately while 0 + n blocks on unknown n!",
            durationMs: 3000,
            highlightCode:
              "example (n : Nat) : n + 0 = n := rfl\nexample (n : Nat) : 0 + n = n := Nat.zero_add n",
            leanCheck:
              "example (n : Nat) : n + 0 = n := rfl\nexample (n : Nat) : 0 + n = n := Nat.zero_add n",
            funTip:
              "Why does n + 0 = n pass rfl while 0 + n = n fails? Look at Nat.add's match statement — it recurses on its SECOND parameter!",
            visual: {
              template: "balance-scale",
              title: "Why n + 0 Passes rfl While 0 + n Blocks",
              leftPan: { label: "Expression", expr: "n + 0" },
              rightPan: { label: "Target", expr: "n" },
              initialTilt: "balanced",
              steps: [
                {
                  id: "or1",
                  buttonLabel: "Eval n + 0",
                  leftExpr: "n + 0 → n",
                  rightExpr: "n",
                  tilt: "balanced",
                  rule: "Nat.add matches arg 2 (0)",
                  note: "Second argument is concrete 0 — hits base case immediately, so rfl succeeds!"
                },
                {
                  id: "or2",
                  buttonLabel: "Eval 0 + n",
                  leftExpr: "0 + n (stuck)",
                  rightExpr: "n",
                  tilt: "left",
                  rule: "Arg 2 is unknown n!",
                  note: "Evaluator cannot branch on symbolic n — call Nat.zero_add n instead!"
                }
              ],
              stamp: "✓ Arg-2 Base"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Eval Sorter",
            caption:
              "Classify equations by whether compile-time partial evaluation (rfl) closes them directly or a symbolic lemma is needed.",
            durationMs: 2800,
            highlightCode:
              "example : (2 + 3, true).1 = 5 := rfl\n#guard_msgs in set_option pp.mvars false in\nexample (n : Nat) : 0 + n = n := rfl",
            leanCheck:
              "example : (2 + 3, true).1 = 5 := rfl\n/--\nerror: Type mismatch\n  rfl\nhas type\n  ?_ = ?_\nbut is expected to have type\n  0 + n = n\n-/\n#guard_msgs in\nset_option pp.mvars false in\nexample (n : Nat) : 0 + n = n := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "Compile-Time rfl Check",
              slotShape: "hex",
              slotType: "Reduces to Equal",
              slotHint: "Partial evaluator reduces both sides identically",
              role: "proof",
              pegs: [
                {
                  id: "or-p1",
                  label: "(2+3,T).1 = 5",
                  typeName: "Concrete",
                  fits: true,
                  reaction: "Evaluates completely at compile time to 5 = 5!",
                  selected: true
                },
                {
                  id: "or-p2",
                  label: "n + 0 = n",
                  typeName: "Base Match",
                  fits: true,
                  reaction: "Matches arg-2 base case even for symbolic n!"
                },
                {
                  id: "or-p3",
                  label: "0 + n = n",
                  typeName: "Symbolic",
                  fits: false,
                  reaction: "Stuck on unknown arg-2 n — requires Nat.zero_add n (induction)."
                }
              ],
              promptHint: "Test which equalities compile with rfl alone:"
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Map concrete compile-time evaluation (rfl) vs symbolic algebraic theorems (Nat.zero_add) to familiar compiler concepts.",
            durationMs: 2800,
            highlightCode: "example : 2 + 2 = 4 := rfl",
            leanCheck: "example : 2 + 2 = 4 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Compiler Evaluation",
              toLang: "Lean 4 Def vs Prop Eq",
              fromCode: "// Const fold: (2+3) == 5 works automatically\n// Symbolic:   0 + n == n needs algebraic rule",
              toCode: "example (n : Nat) : n + 0 = n := rfl\nexample (n : Nat) : 0 + n = n := Nat.zero_add n",
              mappings: [
                {
                  fromTerm: "Compile-time eval",
                  toTerm: "Definitional eq (rfl)",
                  note: "Free whenever reduction reaches identical normal forms.",
                  active: true
                },
                {
                  fromTerm: "Switch on arg 2",
                  toTerm: "Nat.add n 0 = n",
                  note: "Determines which symbolic identities simplify automatically!",
                  active: true
                },
                {
                  fromTerm: "Algebraic theorem",
                  toTerm: "Propositional eq (Nat.zero_add)",
                  note: "Explicit proof needed whenever evaluation is blocked by a variable."
                }
              ],
              insightBanner:
                "Definitional equality (rfl) is automatic computation; propositional equality (=) proves truths that computation alone cannot simplify."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Definitional ≡ (rfl) vs Propositional Eq & Right-Arg Recursion",
        takeaway:
          "rfl succeeds iff both sides share a common βδζι normal form — because Lean's Nat.add recurses on arg 2, n + 0 ι-reduces to n while 0 + n is a stuck neutral term needing induction (Nat.zero_add).",
        analogy: {
          world: "Normal-Form vs Stuck-Neutral Scale",
          setting:
            "Every ι-reducible redex collapses automatically behind rfl, while neutral terms blocked on a free variable require propositional induction.",
          icon: "scale",
          bridge: [
            {
              realLife: "βδζι reduction",
              inLean: "Eq.refl / rfl",
              familiar: "Common reduct"
            },
            {
              realLife: "Right-arg base",
              inLean: "n + 0 ≡ n",
              familiar: "add n 0 = n"
            },
            {
              realLife: "Stuck neutral",
              inLean: "0 + n ≠≡ n",
              familiar: "Needs induction"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Compare n + 0 (ι-reduces cleanly on constructor Nat.zero) against 0 + n (stuck neutral term on free variable n — rejected by rfl, proved by Nat.zero_add n)!",
            durationMs: 3000,
            highlightCode:
              "example (n : Nat) : n + 0 = n := rfl\nexample (n : Nat) : 0 + n = n := Nat.zero_add n",
            leanCheck:
              "example (n : Nat) : n + 0 = n := rfl\nexample (n : Nat) : 0 + n = n := Nat.zero_add n",
            funTip:
              "Whenever rfl refuses a seemingly trivial identity like 0 + n = n, inspect WHICH argument the recursive function matches on!",
            visual: {
              template: "balance-scale",
              title: "ι-Redex (n + 0) vs Stuck Neutral (0 + n)",
              leftPan: { label: "LHS Term", expr: "n + 0" },
              rightPan: { label: "RHS Term", expr: "n" },
              initialTilt: "balanced",
              steps: [
                {
                  id: "fr1",
                  buttonLabel: "n + 0 (ι-Redex)",
                  leftExpr: "n + 0 ≡ n",
                  rightExpr: "n",
                  tilt: "balanced",
                  rule: "Nat.add n Nat.zero ↦ n",
                  note: "Constructor Nat.zero in the recursive slot fires ι-reduction immediately!"
                },
                {
                  id: "fr2",
                  buttonLabel: "0 + n (Neutral)",
                  leftExpr: "0 + n (stuck)",
                  rightExpr: "n",
                  tilt: "left",
                  rule: "Variable n blocks ι-rule",
                  note: "Neutral term cannot reduce further — needs propositional proof Nat.zero_add n."
                }
              ],
              stamp: "✓ Common Reduct"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Reduction Lens",
            caption:
              "Watch (2 + 3, true).1 normalize straight to 5 (rfl!), contrasted with 0 + n stalling on neutral variable n until Nat.zero_add n resolves it.",
            durationMs: 2800,
            highlightCode:
              "example : (2 + 3, true).1 = 5 := rfl\n#guard_msgs in set_option pp.mvars false in\nexample (n : Nat) : 0 + n = n := rfl",
            leanCheck:
              "example : (2 + 3, true).1 = 5 := rfl\n/--\nerror: Type mismatch\n  rfl\nhas type\n  ?_ = ?_\nbut is expected to have type\n  0 + n = n\n-/\n#guard_msgs in\nset_option pp.mvars false in\nexample (n : Nat) : 0 + n = n := rfl",
            visual: {
              template: "rewrite-lens",
              title: "Reducing (2 + 3, true).1 vs Stuck 0 + n",
              goalBadge: "Common Reduct vs Propositional Proof",
              promptHint: "Step through reduction vs stuck neutral terms:",
              steps: [
                {
                  id: "frl1",
                  actionLabel: "Pair Projection",
                  ruleNote: "Projection .1 reduces on constructor Prod.mk.",
                  beforeExpr: "",
                  focusExpr: "(2 + 3, true).1",
                  afterExpr: " = 5",
                  status: "start",
                  selected: true
                },
                {
                  id: "frl2",
                  actionLabel: "Reduces to 5 = 5",
                  ruleNote: "Common reduct found — closed directly by rfl!",
                  beforeExpr: "",
                  focusExpr: "5 = 5",
                  afterExpr: " (rfl ✓)",
                  status: "proved"
                },
                {
                  id: "frl3",
                  actionLabel: "Compare 0 + n",
                  ruleNote: "Neutral variable n stalls ι-reduction — needs Nat.zero_add n!",
                  beforeExpr: "",
                  focusExpr: "0 + n",
                  afterExpr: " = n (stuck on n)",
                  status: "stuck"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Compare Haskell's typical left-argument Peano (+) against Lean's right-argument Nat.add!",
            durationMs: 2800,
            highlightCode:
              "example (n m : Nat) : n + (m + 1) = (n + m) + 1 := rfl",
            leanCheck:
              "example (n m : Nat) : n + (m + 1) = (n + m) + 1 := rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell Peano Nat",
              toLang: "Lean 4 Nat.add",
              fromCode: "add Zero     m = m          -- recurses on arg 1\nadd (Succ n) m = Succ (add n m)",
              toCode: "Nat.add n Nat.zero     = n  -- recurses on arg 2!\nNat.add n (Nat.succ m) = Nat.succ (Nat.add n m)",
              mappings: [
                {
                  fromTerm: "0 + n = n (base)",
                  toTerm: "n + 0 = n := rfl",
                  note: "Lean's right-recursion matches Peano's classic mathematical definition!",
                  active: true
                },
                {
                  fromTerm: "n + 0 = n (induction)",
                  toTerm: "0 + n = n := Nat.zero_add n",
                  note: "Propositional equality proved once by induction on n.",
                  active: true
                },
                {
                  fromTerm: "n + (m + 1) = (n + m) + 1",
                  toTerm: "rfl!",
                  note: "Even successor-step associativity holds definitionally by rfl!"
                }
              ],
              insightBanner:
                "Knowing which argument a function recurses on lets you predict instantly what rfl can prove for free."
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Kernel Conversion Inside Eq.refl & the Coq/Lean Nat.add Flip",
        takeaway:
          "Eq.refl checks kernel conversion (≡): Coq veterans watch out — Coq's Nat.add recurses on arg 1 (0 + n ≡ n), whereas Lean's Nat.add recurses on arg 2 (n + 0 ≡ n)!",
        analogy: {
          world: "Coq-vs-Lean Conversion Asymmetry Scale",
          setting:
            "Both provers close definitional equalities via Eq.refl / reflexivity, yet Nat.add flips which side reduces definitionally!",
          icon: "scale",
          bridge: [
            {
              realLife: "Conversion rule",
              inLean: "rfl : a = b",
              familiar: "Coq reflexivity"
            },
            {
              realLife: "Right recursion",
              inLean: "n + 0 = n := rfl",
              familiar: "Opposite of Coq!"
            },
            {
              realLife: "Propositional",
              inLean: "Nat.zero_add n",
              familiar: "Coq Nat.add_0_l"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Kernel Scale",
            caption:
              "Test the famous Coq-vs-Lean flip on the Kernel Scale! In Lean, n + 0 = n closes by rfl, whereas 0 + n = n requires Nat.zero_add n!",
            durationMs: 3000,
            highlightCode:
              "example (n : Nat) : n + 0 = n := rfl\nexample (n : Nat) : 0 + n = n := Nat.zero_add n",
            leanCheck:
              "example (n : Nat) : n + 0 = n := rfl\nexample (n : Nat) : 0 + n = n := Nat.zero_add n",
            funTip:
              "Coq veterans rejoice once you memorize this flip: in Lean, n + 0 = n and n + (m + 1) = (n + m) + 1 are BOTH rfl!",
            visual: {
              template: "balance-scale",
              title: "Lean Nat.add (Arg 2) vs Coq Nat.add (Arg 1)",
              leftPan: { label: "Lean LHS", expr: "n + 0" },
              rightPan: { label: "Lean RHS", expr: "n" },
              initialTilt: "balanced",
              steps: [
                {
                  id: "pr-n0",
                  buttonLabel: "Lean: n + 0 = n",
                  leftExpr: "n + 0 ≡ n",
                  rightExpr: "n",
                  tilt: "balanced",
                  rule: "Lean recurses on 2nd arg (rfl!)",
                  note: "Matches Peano's traditional textbook definition — closes by Eq.refl!"
                },
                {
                  id: "pr-0n",
                  buttonLabel: "Lean: 0 + n = n",
                  leftExpr: "0 + n (neutral)",
                  rightExpr: "n",
                  tilt: "left",
                  rule: "Not def-eq in Lean!",
                  note: "Requires propositional lemma Nat.zero_add n (unlike Coq reflexivity!)."
                }
              ],
              stamp: "✓ Arg-2 Def-Eq"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Conversion Sorter",
            caption:
              "Sort equalities between kernel conversion (rfl) and propositional lemmas (Nat.zero_add, Eq.symm, Eq.trans).",
            durationMs: 2800,
            highlightCode:
              "example (n m : Nat) : n + (m + 1) = (n + m) + 1 := rfl\n#guard_msgs in set_option pp.mvars false in\nexample (n : Nat) : 0 + n = n := rfl",
            leanCheck:
              "example (n m : Nat) : n + (m + 1) = (n + m) + 1 := rfl\n/--\nerror: Type mismatch\n  rfl\nhas type\n  ?_ = ?_\nbut is expected to have type\n  0 + n = n\n-/\n#guard_msgs in\nset_option pp.mvars false in\nexample (n : Nat) : 0 + n = n := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "Kernel Eq.refl (rfl)",
              slotShape: "hex",
              slotType: "Judgmental a ≡ b",
              slotHint: "Must equate under kernel WHNF conversion",
              role: "proof",
              pegs: [
                {
                  id: "prp1",
                  label: "n + 0 = n",
                  typeName: "Def-Eq",
                  fits: true,
                  reaction: "Closed by rfl! Arg-2 base case reduces definitionally.",
                  selected: true
                },
                {
                  id: "prp2",
                  label: "n+(m+1)=...",
                  typeName: "Def-Eq",
                  fits: true,
                  reaction: "Closed by rfl! Arg-2 succ case unfolds n + (m + 1) ≡ (n + m) + 1."
                },
                {
                  id: "prp3",
                  label: "0 + n = n",
                  typeName: "Prop-Eq",
                  fits: false,
                  reaction: "Not judgmentally equal in Lean — prove propositionally via Nat.zero_add n."
                }
              ],
              promptHint: "Test which equalities close by kernel conversion (rfl):"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Prover Bridge",
            caption:
              "Compare Coq's reflexivity / Nat.add_0_r with Lean 4's rfl / Nat.zero_add and core Eq combinators (Eq.symm, Eq.trans).",
            durationMs: 2800,
            highlightCode:
              "example (a b c : Nat) (h1 : a = b) (h2 : b = c) : c = a :=\n  (Eq.trans h1 h2).symm",
            leanCheck:
              "example (a b c : Nat) (h1 : a = b) (h2 : b = c) : c = a :=\n  (Eq.trans h1 h2).symm",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq Equality",
              toLang: "Lean 4 Equality",
              fromCode: "(* Coq:  0 + n = n  is reflexivity   *)\n(* Coq:  n + 0 = n  is Nat.add_0_r n *)",
              toCode: "example (n : Nat) : n + 0 = n := rfl\nexample (n : Nat) : 0 + n = n := Nat.zero_add n",
              mappings: [
                {
                  fromTerm: "Coq reflexivity",
                  toTerm: "rfl (Eq.refl _)",
                  note: "Exploits full kernel βδζι + η + PI conversion.",
                  active: true
                },
                {
                  fromTerm: "Coq Nat.add_0_r",
                  toTerm: "rfl in Lean!",
                  note: "Flipped recursion argument makes n + 0 = n definitional.",
                  active: true
                },
                {
                  fromTerm: "eq_sym / eq_trans",
                  toTerm: "h.symm / h1.trans h2",
                  note: "Dot-notation equivalence combinators on Eq."
                }
              ],
              insightBanner:
                "Eq is an inductive Prop whose single constructor Eq.refl bridges computational ≡ into propositional =."
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #16. Eq.subst (▸) and congrArg — Substitution & Congruence               */
  /* ======================================================================== */
  {
    id: "tpil4-quant-eq-subst-and-congr",
    conceptTag: "Eq.subst (▸) & congrArg",
    summary:
      "Equality is more than an equivalence relation: Eq.subst (h ▸ ha) lets you substitute equal values in any assertion, and congrArg f h proves f a = f b from a = b.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Quantifiers-and-Equality/",
      sectionId: "equality",
      quoteExact:
        "It has the important property that every assertion respects the equivalence, in the sense that we can substitute equal expressions without changing the truth value.",
      quotePrefix: "Equality is much more than an equivalence relation, however.",
      fallbackIndex: 8
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Identical Twins Wearing the Same Badge (▸ & congrArg)",
        takeaway:
          "If a and b are the exact same value (h : a = b), then any badge a wears fits b too (h ▸ ha), and dropping both into the same machine f gives identical outputs (congrArg f h)!",
        analogy: {
          world: "Identical Twins Badge Swap & Twin Machine",
          setting:
            "Once you prove a = b, every truth badge on a slides cleanly onto b (h ▸ ha), and putting a and b through any machine f gives identical results (congrArg f h)!",
          icon: "lens",
          bridge: [
            { realLife: "Twin badge swap", inLean: "h ▸ ha : p b" },
            { realLife: "Same machine out", inLean: "congrArg f h" },
            { realLife: "Proof twins match", inLean: "h : a = b" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Step the magnifying lens! Holding h : a = b and badge ha : p a, the little triangle h ▸ ha slides the truth badge straight from a onto twin b (p b)!",
            durationMs: 3000,
            highlightCode:
              "example (α : Type) (p : α → Prop) (a b : α) (h : a = b) (ha : p a) : p b :=\n  h ▸ ha",
            leanCheck:
              "example (α : Type) (p : α → Prop) (a b : α) (h : a = b) (ha : p a) : p b :=\n  Eq.subst h ha\nexample (α : Type) (p : α → Prop) (a b : α) (h : a = b) (ha : p a) : p b :=\n  h ▸ ha",
            funTip:
              "Type \\t (or \\r>) to write the triangle ▸ — read 'h ▸ ha' out loud as 'use equation h to swap a for b inside proof ha!'",
            visual: {
              template: "rewrite-lens",
              title: "Slide the Truth Badge From a to b (h ▸ ha)",
              goalBadge: "Turn ha : p a into p b",
              promptHint: "Click to watch h : a = b swap a for b inside p a:",
              steps: [
                {
                  id: "tb1",
                  actionLabel: "Hold ha : p a",
                  ruleNote: "We know badge p fits a, and we hold h : a = b.",
                  beforeExpr: "p ",
                  focusExpr: "a",
                  afterExpr: "  (using h : a = b)",
                  status: "start",
                  selected: true
                },
                {
                  id: "tb2",
                  actionLabel: "Apply h ▸ ha",
                  ruleNote: "Eq.subst swaps every a into its equal twin b!",
                  beforeExpr: "p ",
                  focusExpr: "b",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "tb3",
                  actionLabel: "Badge Fits b ✓",
                  ruleNote: "Now we have a genuine proof of p b!",
                  beforeExpr: "",
                  focusExpr: "h ▸ ha : p b",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Twin Machine",
            caption:
              "What if you drop identical twins a = b into ANY machine f? Click different machines below — congrArg f h guarantees f a = f b every single time!",
            durationMs: 2800,
            highlightCode:
              "example (α β : Type) (f : α → β) (a b : α) (h : a = b) : f a = f b :=\n  congrArg f h",
            leanCheck:
              "example (α β : Type) (f : α → β) (a b : α) (h : a = b) : f a = f b :=\n  congrArg f h\nexample (a b : Nat) (h : a = b) : a + 1 = b + 1 := congrArg (· + 1) h",
            visual: {
              template: "function-pipe",
              machineName: "congrArg f (Twin Machine)",
              machineSignature: "(a = b) → (f a = f b)",
              input: { label: "h : a = b", type: "Equal Inputs", stage: "inside" },
              stages: [
                { label: "Wrap With f", sublabel: "Same machine", active: true, role: "type" },
                { label: "congrArg f h", sublabel: "Equal outputs!", active: true, role: "proof" }
              ],
              output: { label: "f a = f b", type: "Proof", visible: true, role: "proof" },
              interactiveInputs: [
                { label: "f = (· + 1)", result: "a + 1 = b + 1", note: "Adding 1 to equal numbers gives equal sums!" },
                { label: "f = (· × 2)", result: "a × 2 = b × 2", note: "Doubling equal numbers gives equal results!" },
                { label: "f = toString", result: "toString a = toString b", note: "Works for ANY Lean machine f!" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Put both sides on the balance scale! Starting from a = b, wrapping both pans with the exact same machine f keeps the scale perfectly level!",
            durationMs: 2800,
            highlightCode:
              "example (a b : Nat) (h : a = b) (ha : a + 1 = 5) : b + 1 = 5 :=\n  h ▸ ha",
            leanCheck:
              "example (a b : Nat) (h : a = b) (ha : a + 1 = 5) : b + 1 = 5 :=\n  h ▸ ha",
            visual: {
              template: "balance-scale",
              title: "Equal Inputs → Equal Machine Outputs!",
              leftPan: { label: "Left Twin", expr: "a" },
              rightPan: { label: "Right Twin", expr: "b" },
              initialTilt: "balanced",
              steps: [
                {
                  id: "sc-eq1",
                  buttonLabel: "Start: a = b",
                  leftExpr: "a",
                  rightExpr: "b",
                  tilt: "balanced",
                  rule: "Given h : a = b",
                  note: "Both pans already match identically."
                },
                {
                  id: "sc-eq2",
                  buttonLabel: "Wrap Both With f",
                  leftExpr: "f a",
                  rightExpr: "f b",
                  tilt: "balanced",
                  rule: "congrArg f h : f a = f b",
                  note: "Applying the exact same machine f to both pans keeps them balanced!"
                }
              ],
              stamp: "✓ congrArg f h"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Referential Transparency Made Mathematical (▸ & congrArg)",
        takeaway:
          "Because every Lean function is pure, equal inputs guarantee equal outputs (congrArg f h) and equal values substitute cleanly inside any assertion (h ▸ ha).",
        analogy: {
          world: "Mathematical Referential Transparency Engine",
          setting:
            "No hidden mutable state means a = b guarantees p(a) → p(b) via h ▸ ha and f(a) = f(b) via congrArg f h!",
          icon: "lens",
          bridge: [
            {
              realLife: "Swap equal ref",
              inLean: "h ▸ ha",
              familiar: "Substitute a === b"
            },
            {
              realLife: "Pure fn eq",
              inLean: "congrArg f h",
              familiar: "a===b => f(a)===f(b)"
            },
            {
              realLife: "Equal callbacks",
              inLean: "congrFun hf a",
              familiar: "f===g => f(a)===g(a)"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Lens",
            caption:
              "Step the lens to substitute a → b inside a + 1 = 5 using h : a = b! One compact operator h ▸ ha delivers b + 1 = 5 cleanly.",
            durationMs: 3000,
            highlightCode:
              "example (a b : Nat) (h : a = b) (ha : a + 1 = 5) : b + 1 = 5 :=\n  h ▸ ha",
            leanCheck:
              "example (a b : Nat) (h : a = b) (ha : a + 1 = 5) : b + 1 = 5 :=\n  h ▸ ha",
            funTip:
              "In OOP with side effects, f(a) === f(b) can fail even when a === b; in Lean's pure world, congrArg f h makes it a universal law!",
            visual: {
              template: "rewrite-lens",
              title: "Substitute Equal Value Inside Assertion",
              goalBadge: "a + 1 = 5  →  b + 1 = 5",
              promptHint: "Step through h ▸ ha substituting a → b:",
              steps: [
                {
                  id: "osub1",
                  actionLabel: "Given ha",
                  ruleNote: "We hold ha : a + 1 = 5 and h : a = b.",
                  beforeExpr: "",
                  focusExpr: "a",
                  afterExpr: " + 1 = 5",
                  status: "start",
                  selected: true
                },
                {
                  id: "osub2",
                  actionLabel: "Apply h ▸ ha",
                  ruleNote: "Triangle macro infers predicate fun x => x + 1 = 5 automatically!",
                  beforeExpr: "",
                  focusExpr: "b",
                  afterExpr: " + 1 = 5",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Pure Pipe",
            caption:
              "Compare Lean's three congruence helpers: congrArg (equal inputs), congrFun (equal callbacks), and congr (both equal at once)!",
            durationMs: 2800,
            highlightCode:
              "example (α β : Type) (f g : α → β) (a b : α) (hf : f = g) (ha : a = b) : f a = g b :=\n  congr hf ha",
            leanCheck:
              "example (α β : Type) (f : α → β) (a b : α) (h : a = b) : f a = f b := congrArg f h\nexample (α β : Type) (f g : α → β) (a : α) (h : f = g) : f a = g a := congrFun h a\nexample (α β : Type) (f g : α → β) (a b : α) (hf : f = g) (ha : a = b) : f a = g b := congr hf ha",
            visual: {
              template: "function-pipe",
              machineName: "Congruence Trio (congr)",
              machineSignature: "Pure Calls Preserve Equality",
              input: { label: "hf / ha", type: "Equalities", stage: "inside" },
              stages: [
                { label: "Pure Call", sublabel: "Zero side effects", active: true, role: "type" },
                { label: "Lift Eq", sublabel: "congrArg/Fun", active: true, role: "proof" }
              ],
              output: { label: "f a = g b", type: "Equal Results", visible: true, role: "proof" },
              interactiveInputs: [
                { label: "congrArg f ha", result: "f a = f b", note: "Same function, equal args" },
                { label: "congrFun hf a", result: "f a = g a", note: "Equal functions, same arg" },
                { label: "congr hf ha", result: "f a = g b", note: "Both function AND arg equal!" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Map referential transparency and pure method guarantees directly onto Eq.subst, ▸, and congrArg.",
            durationMs: 2800,
            highlightCode:
              "example (α : Type) (p : α → Prop) (a b : α) (h : a = b) (ha : p a) : p b :=\n  Eq.subst h ha",
            leanCheck:
              "example (α : Type) (p : α → Prop) (a b : α) (h : a = b) (ha : p a) : p b :=\n  Eq.subst h ha",
            visual: {
              template: "mental-bridge",
              fromLang: "Referential Transparency",
              toLang: "Lean 4 Eq.subst & congr",
              fromCode: "// If a === b and f is pure:\n// p(a) implies p(b), and f(a) === f(b)",
              toCode: "Eq.subst h ha   -- or h ▸ ha : p b\ncongrArg f h    -- : f a = f b",
              mappings: [
                {
                  fromTerm: "Substitute in predicate",
                  toTerm: "Eq.subst h ha  /  h ▸ ha",
                  note: "Transports any property p a cleanly onto equal value b.",
                  active: true
                },
                {
                  fromTerm: "Pure call on equal args",
                  toTerm: "congrArg f h",
                  note: "Proves f a = f b directly from h : a = b.",
                  active: true
                },
                {
                  fromTerm: "Equal functions & args",
                  toTerm: "congrFun / congr",
                  note: "Composes function equality with argument equality."
                }
              ],
              insightBanner:
                "Eq.subst and congrArg turn equality into a universal substitution powerhouse across every pure function and predicate."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Leibniz Substitution (Eq.subst / ▸) & Functorial congrArg",
        takeaway:
          "Eq.subst is Leibniz transport along h : a = b (with h ▸ ha inferring the motive automatically), and congrArg f acts like fmap over equality paths: (a = b) → (f a = f b).",
        analogy: {
          world: "Leibniz Transport & Functorial Path Map",
          setting:
            "Transport proofs across equalities via Eq.subst / ▸, and map functions over equality proofs via congrArg / congrFun / congr.",
          icon: "lens",
          bridge: [
            {
              realLife: "Leibniz transport",
              inLean: "Eq.subst h ha",
              familiar: "subst / transport"
            },
            {
              realLife: "Triangle macro",
              inLean: "h ▸ ha",
              familiar: "Auto motive infer"
            },
            {
              realLife: "Map over Eq",
              inLean: "congrArg f h",
              familiar: "ap / cong"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Trace Leibniz substitution: Eq.subst h ha transports p a to p b, while the ▸ macro automatically infers predicates like fun x => x + 1 = 5!",
            durationMs: 3000,
            highlightCode:
              "example (α : Type) (p : α → Prop) (a b : α) (h : a = b) (ha : p a) : p b :=\n  Eq.subst h ha\nexample (a b : Nat) (h : a = b) (ha : a + 1 = 5) : b + 1 = 5 := h ▸ ha",
            leanCheck:
              "example (α : Type) (p : α → Prop) (a b : α) (h : a = b) (ha : p a) : p b :=\n  Eq.subst h ha\nexample (a b : Nat) (h : a = b) (ha : a + 1 = 5) : b + 1 = 5 := h ▸ ha",
            funTip:
              "Think of congrArg f as fmap (or HoTT ap) over equality: it lifts any morphism f : α → β to a map (a = b) → (f a = f b)!",
            visual: {
              template: "rewrite-lens",
              title: "Leibniz Transport: Eq.subst vs h ▸ ha",
              goalBadge: "a + 1 = 5  ⊢  b + 1 = 5",
              promptHint: "Step through Leibniz transport along h : a = b:",
              steps: [
                {
                  id: "fls1",
                  actionLabel: "Source Fiber",
                  ruleNote: "ha inhabits fiber (fun x => x + 1 = 5) a.",
                  beforeExpr: "(fun x => x + 1 = 5) ",
                  focusExpr: "a",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "fls2",
                  actionLabel: "Transport (h ▸ ha)",
                  ruleNote: "▸ extracts motive fun x => x + 1 = 5 and applies Eq.subst!",
                  beforeExpr: "(fun x => x + 1 = 5) ",
                  focusExpr: "b",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "fls3",
                  actionLabel: "Target Fiber ✓",
                  ruleNote: "Reduces to b + 1 = 5 — Leibniz indiscernibility in action!",
                  beforeExpr: "",
                  focusExpr: "b + 1 = 5",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Congruence Pipe",
            caption:
              "Explore the functorial congruence family (congrArg, congrFun, congr) lifting equalities through function application.",
            durationMs: 2800,
            highlightCode:
              "example (α β : Type) (f : α → β) (a b : α) (h : a = b) : f a = f b :=\n  congrArg f h",
            leanCheck:
              "example (α β : Type) (f : α → β) (a b : α) (h : a = b) : f a = f b := congrArg f h\nexample (α β : Type) (f g : α → β) (a : α) (h : f = g) : f a = g a := congrFun h a\nexample (α β : Type) (f g : α → β) (a b : α) (hf : f = g) (ha : a = b) : f a = g b := congr hf ha",
            visual: {
              template: "function-pipe",
              machineName: "Functorial Eq Combinators",
              machineSignature: "Lift Equality Across Application",
              input: { label: "h : a = b", type: "Path", stage: "inside" },
              stages: [
                { label: "congrArg", sublabel: "fmap f h", active: true, role: "type" },
                { label: "congr", sublabel: "ap / app", active: true, role: "proof" }
              ],
              output: { label: "f a = g b", type: "Lifted Path", visible: true, role: "proof" },
              interactiveInputs: [
                { label: "congrArg f h", result: "f a = f b", note: "Defined directly as h ▸ rfl!" },
                { label: "congrFun hf a", result: "f a = g a", note: "Evaluates equal functions at point a" },
                { label: "congr hf ha", result: "f a = g b", note: "Combines congrFun and congrArg" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Map Haskell's Data.Type.Equality (gcastWith / apply) and Agda's subst / cong directly onto Lean 4's Eq.subst, ▸, and congrArg.",
            durationMs: 2800,
            highlightCode:
              "example (α β : Type) (f : α → β) (a b : α) (h : a = b) : f a = f b :=\n  h ▸ rfl",
            leanCheck:
              "example (α β : Type) (f : α → β) (a b : α) (h : a = b) : f a = f b :=\n  h ▸ rfl",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell / Agda",
              toLang: "Lean 4 Eq Combinators",
              fromCode: "-- Agda: subst P eq pa  |  cong f eq\n-- GHC:  gcastWith eq x |  apply Refl eq",
              toCode: "Eq.subst h ha   -- or h ▸ ha\ncongrArg f h    -- (equivalently h ▸ rfl)",
              mappings: [
                {
                  fromTerm: "Agda subst / gcastWith",
                  toTerm: "Eq.subst h ha / h ▸ ha",
                  note: "Leibniz transport along propositional equality.",
                  active: true
                },
                {
                  fromTerm: "Agda cong f h",
                  toTerm: "congrArg f h",
                  note: "Functorial action of f on equality proofs.",
                  active: true
                },
                {
                  fromTerm: "cong₂ / ap₂",
                  toTerm: "congr (congrArg f ha) hb",
                  note: "Curried congr scales cleanly to arbitrary arity!"
                }
              ],
              insightBanner:
                "congrArg f h itself is provable in 3 characters as h ▸ rfl — Leibniz substitution generates all congruence rules!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Eq.subst Motive Unification vs Heuristic h ▸ e Macro",
        takeaway:
          "Raw Eq.subst relies on higher-order unification to guess the motive p : α → Prop; when concrete expressions like a + 1 = 5 complicate unification, use Eq.subst (motive := ...) or the heuristic h ▸ ha macro!",
        analogy: {
          world: "Explicit Motive Eq.subst vs Smart ▸ Rewriter",
          setting:
            "Compare providing an explicit motive to Eq.subst (like Coq eq_rect) against Lean's heuristic ▸ macro and congruence lemmas (congrArg/congrFun/congr).",
          icon: "lens",
          bridge: [
            {
              realLife: "Explicit motive",
              inLean: "Eq.subst (motive:=)",
              familiar: "Coq eq_rect"
            },
            {
              realLife: "Smart transport",
              inLean: "h ▸ ha",
              familiar: "Heuristic rewrite"
            },
            {
              realLife: "Congruence",
              inLean: "congrArg / congr",
              familiar: "Coq f_equal / cong"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Transport Lens",
            caption:
              "Compare explicit-motive Eq.subst (motive := fun x => x + 1 = 5) h ha with Lean's heuristic triangle macro h ▸ ha!",
            durationMs: 3000,
            highlightCode:
              "example (a b : Nat) (h : a = b) (ha : a + 1 = 5) : b + 1 = 5 :=\n  Eq.subst (motive := fun x => x + 1 = 5) h ha",
            leanCheck:
              "example (a b : Nat) (h : a = b) (ha : a + 1 = 5) : b + 1 = 5 :=\n  Eq.subst (motive := fun x => x + 1 = 5) h ha\nexample (a b : Nat) (h : a = b) (ha : a + 1 = 5) : b + 1 = 5 :=\n  h ▸ ha",
            funTip:
              "When higher-order unification stalls on raw Eq.subst h ha, reach for h ▸ ha (which heuristically abstracts occurrences of a) or pass (motive := ...) explicitly!",
            visual: {
              template: "rewrite-lens",
              title: "Explicit Motive vs Heuristic h ▸ ha",
              goalBadge: "a + 1 = 5  ⊢  b + 1 = 5",
              promptHint: "Compare explicit motive synthesis vs ▸ macro:",
              steps: [
                {
                  id: "pm1",
                  actionLabel: "Raw Eq.subst",
                  ruleNote: "Unifying p a =?= (a + 1 = 5) is ambiguous without a motive hint.",
                  beforeExpr: "Eq.subst ",
                  focusExpr: "(motive := fun x => x + 1 = 5)",
                  afterExpr: " h ha",
                  status: "start",
                  selected: true
                },
                {
                  id: "pm2",
                  actionLabel: "Heuristic h ▸ ha",
                  ruleNote: "▸ matches occurrences of a against expected target b + 1 = 5 automatically!",
                  beforeExpr: "",
                  focusExpr: "h ▸ ha",
                  afterExpr: " : b + 1 = 5",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Congruence Scale",
            caption:
              "Step the congruence scale through congrFun, congrArg, and combined congr to level f a = g b from hf : f = g and ha : a = b!",
            durationMs: 2800,
            highlightCode:
              "example (α β : Type) (f g : α → β) (a b : α) (hf : f = g) (ha : a = b) : f a = g b :=\n  congr hf ha",
            leanCheck:
              "example (α β : Type) (f : α → β) (a b : α) (h : a = b) : f a = f b := congrArg f h\nexample (α β : Type) (f g : α → β) (a : α) (h : f = g) : f a = g a := congrFun h a\nexample (α β : Type) (f g : α → β) (a b : α) (hf : f = g) (ha : a = b) : f a = g b := congr hf ha",
            visual: {
              template: "balance-scale",
              title: "Congruence Chain: f a → g a → g b",
              leftPan: { label: "Left App", expr: "f a" },
              rightPan: { label: "Right App", expr: "g b" },
              initialTilt: "left",
              steps: [
                {
                  id: "cg1",
                  buttonLabel: "1. congrFun hf a",
                  leftExpr: "g a",
                  rightExpr: "g b",
                  tilt: "left",
                  rule: "hf : f = g gives f a = g a",
                  note: "First rewrite the function position from f to g."
                },
                {
                  id: "cg2",
                  buttonLabel: "2. congrArg g ha",
                  leftExpr: "g b",
                  rightExpr: "g b",
                  tilt: "balanced",
                  rule: "ha : a = b gives g a = g b",
                  note: "Combined as one call: congr hf ha : f a = g b!"
                }
              ],
              stamp: "✓ congr hf ha"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Prover Bridge",
            caption:
              "Map Coq's eq_rect / f_equal and Agda's subst / cong directly onto Lean 4's Eq.subst, ▸, congrArg, congrFun, and congr.",
            durationMs: 2800,
            highlightCode:
              "example (α : Type) (p : α → Prop) (a b : α) (h : a = b) (ha : p a) : p b :=\n  Eq.subst h ha",
            leanCheck:
              "example (α : Type) (p : α → Prop) (a b : α) (h : a = b) (ha : p a) : p b :=\n  Eq.subst h ha",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq / Agda",
              toLang: "Lean 4 Equality",
              fromCode: "(* Coq:  eq_rect / f_equal / rewrite h *)\n-- Agda: subst / cong",
              toCode: "Eq.subst (motive := ...) h ha  -- or h ▸ ha\ncongrArg f h  |  congrFun hf a  |  congr hf ha",
              mappings: [
                {
                  fromTerm: "Coq eq_rect / Agda subst",
                  toTerm: "Eq.subst / h ▸ ha",
                  note: "▸ even auto-tries h.symm if the direction is reversed!",
                  active: true
                },
                {
                  fromTerm: "Coq f_equal / Agda cong",
                  toTerm: "congrArg f h",
                  note: "Clean term-mode congruence without invoking tactic mode.",
                  active: true
                },
                {
                  fromTerm: "Coq f_equal2",
                  toTerm: "congr hf ha",
                  note: "Composes function and argument equalities directly."
                }
              ],
              insightBanner:
                "Term-mode h ▸ ha and congrArg/congr keep equational proofs fast, concise, and fully transparent."
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #17. Exists.elim — Information Hiding & Witness Escape Guard             */
  /* ======================================================================== */
  {
    id: "tpil4-quant-exists-elim-info-hiding",
    conceptTag: "Exists.elim Witness Hiding",
    summary:
      "Exists.intro hides the chosen witness behind ∃, and Exists.elim lets you inspect that hidden value inside a private proof room ONLY if the final conclusion is a Prop that never leaks it out.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Quantifiers-and-Equality/",
      sectionId: "the-existential-quantifier",
      quoteExact:
        "We can view Exists.intro as an information-hiding operation, since it hides the witness to the body of the assertion.",
      fallbackIndex: 4
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Sealed Secret-Santa Envelope (Exists.elim)",
        takeaway:
          "Inside Exists.elim (or let ⟨w, hw⟩ := h), you may open the sealed envelope and use the secret item w to prove another YES/NO fact — but the door guard NEVER lets you smuggle w itself out as a number!",
        analogy: {
          world: "The Sealed Secret-Santa Envelope (Exists.elim)",
          setting:
            "Peek inside the sealed envelope in a private workroom to verify a YES/NO conclusion, while the exit guard blocks anyone trying to carry the secret item itself outside!",
          icon: "lock",
          bridge: [
            { realLife: "Sealed envelope", inLean: "h : ∃ n, n > 5" },
            { realLife: "Workroom peek", inLean: "fun w hw => ..." },
            { realLife: "No smuggling out!", inLean: "Output must be Prop" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Test what can leave the Secret-Santa Room at the Exit Gate! YES/NO conclusions (like ∃ m, m > 0) walk right out, while smuggling out the secret number w : Nat gets stopped!",
            durationMs: 3000,
            highlightCode:
              "example (h : ∃ n : Nat, n > 5) : ∃ m : Nat, m > 0 :=\n  Exists.elim h (fun w hw => ⟨w, Nat.lt_trans (by decide : 0 < 5) hw⟩)",
            leanCheck:
              "example (h : ∃ n : Nat, n > 5) : ∃ m : Nat, m > 0 :=\n  Exists.elim h (fun w hw => ⟨w, Nat.lt_trans (by decide : 0 < 5) hw⟩)",
            funTip:
              "Think of ∃ as a one-way privacy seal: you can open it to prove another YES/NO statement, NEVER to extract a runnable number!",
            visual: {
              template: "bouncer-gate",
              title: "Secret-Santa Room Exit Gate",
              gateRule: "Only YES/NO claims (Prop) may exit — never leak secret w!",
              scannerLabel: "Privacy Guard",
              visitors: [
                {
                  id: "eb1",
                  name: "∃ m, m > 0",
                  badge: "YES/NO Prop",
                  pass: true,
                  verdict: "Admitted: Safe Prop Result",
                  reason:
                    "Proves a fresh YES/NO statement without revealing which secret number was inside!"
                },
                {
                  id: "eb2",
                  name: "Secret w : Nat",
                  badge: "Smuggled Data",
                  pass: false,
                  verdict: "Stopped: Number Leaked Out",
                  reason:
                    "Cannot return a runnable Nat out of ∃ — Lean keeps the secret number sealed!"
                },
                {
                  id: "eb3",
                  name: "∃ m, m+1 = 5",
                  badge: "YES/NO Prop",
                  pass: true,
                  verdict: "Cleared: Sealed Conclusion",
                  reason:
                    "Uses w privately inside the workroom to pack a brand-new sealed envelope!"
                },
                {
                  id: "eb4",
                  name: "Print w : Str",
                  badge: "String Leak",
                  pass: false,
                  verdict: "Barred: Text Escape Blocked",
                  reason:
                    "Converting w to text would reveal the secret outside the room, so Lean stops it!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Envelope Chest",
            caption:
              "Open the sealed chest with let ⟨w, hw⟩ := h! Inside the private room, w = 4 lets you prove w + 1 = 5 and seal up a fresh envelope ⟨w, congrArg (· + 1) hw⟩!",
            durationMs: 2800,
            highlightCode:
              "example (h : ∃ n : Nat, n = 4) : ∃ m : Nat, m + 1 = 5 :=\n  let ⟨w, hw⟩ := h\n  ⟨w, congrArg (· + 1) hw⟩",
            leanCheck:
              "example (h : ∃ n : Nat, n = 4) : ∃ m : Nat, m + 1 = 5 :=\n  let ⟨w, hw⟩ := h\n  ⟨w, congrArg (· + 1) hw⟩",
            visual: {
              template: "lock-and-key",
              mode: "exists-chest",
              lockTitle: "Open Sealed Envelope Inside Workroom",
              lockExpr: "let ⟨w, hw⟩ := h; ⟨w, congrArg (· + 1) hw⟩",
              keys: [
                {
                  id: "ec1",
                  label: "Open h (let ⟨w, hw⟩)",
                  fitsLabel: "Gives secret w & receipt hw",
                  inserted: true,
                  role: "proof"
                }
              ],
              unlocked: true,
              witnessValue: "secret w",
              stampText: "Re-Sealed Into Prop!",
              funCaption: "Click the chest to peek at w privately and seal a new Prop proof!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Test outputs in the Exists.elim Exit Slot! Only Prop statements snap cleanly in — raw data types like Nat or String bonk off (verified by Lean itself!).",
            durationMs: 2800,
            highlightCode:
              "#guard_msgs in\nexample (h : ∃ n : Nat, n > 0) : Nat :=\n  @Exists.elim Nat (fun n => n > 0) Nat h (fun n _ => n)",
            leanCheck:
              "/--\nerror: Application type mismatch: The last\n  Nat\nargument has type\n  Type\nof sort `Type 1` but is expected to have type\n  Prop\nof sort `Type` in the application\n  @Exists.elim Nat (fun n => n > 0) Nat\n-/\n#guard_msgs in\nexample (h : ∃ n : Nat, n > 0) : Nat :=\n  @Exists.elim Nat (fun n => n > 0) Nat h (fun n _ => n)",
            visual: {
              template: "shape-sorter",
              slotTitle: "Exists.elim Return Slot",
              slotShape: "hex",
              slotType: "Must Be Prop",
              slotHint: "Cannot return data like Nat or String",
              role: "prop",
              pegs: [
                {
                  id: "ep1",
                  label: "∃ m, m > 0",
                  typeName: "Prop",
                  fits: true,
                  reaction: "Snap! A YES/NO claim fits Exists.elim cleanly!",
                  selected: true
                },
                {
                  id: "ep2",
                  label: "True",
                  typeName: "Prop",
                  fits: true,
                  reaction: "Snap! Any YES/NO claim without w fits cleanly!"
                },
                {
                  id: "ep3",
                  label: "Nat",
                  typeName: "Type",
                  fits: false,
                  reaction: "Bonk! Exists.elim refuses to hand a runnable Nat out of a sealed Prop!"
                },
                {
                  id: "ep4",
                  label: "String",
                  typeName: "Type",
                  fits: false,
                  reaction: "Bonk! Cannot leak text data out of a sealed ∃ envelope!"
                }
              ],
              promptHint: "Drop candidate return types into Exists.elim's exit slot:"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Scoped Callback withSecret(h, (w, hw) => result) With No Leak",
        takeaway:
          "Exists.elim behaves like a scoped callback withSecret(h, (w, hw) => q) whose return type is strictly enforced by the compiler to be an erased Prop that never leaks w.",
        analogy: {
          world: "Scoped Callback With Return-Type Firewall",
          setting:
            "Inside the callback you receive local parameters (w, hw), while Lean's type system blocks returning w or any runtime data type outside the closure.",
          icon: "scanner",
          bridge: [
            {
              realLife: "Scoped callback",
              inLean: "Exists.elim h fn",
              familiar: "withSecret(h, cb)"
            },
            {
              realLife: "Local params",
              inLean: "w, hw",
              familiar: "Closure-scoped args"
            },
            {
              realLife: "Return firewall",
              inLean: "q : Prop",
              familiar: "Cannot return w"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Gate",
            caption:
              "Audit callback return types at the Escape Firewall! Returning another Prop passes compilation, whereas attempting to return Nat or Bool triggers a hard type error.",
            durationMs: 3000,
            highlightCode:
              "example (h : ∃ n : Nat, n > 5) : ∃ m : Nat, m > 0 :=\n  Exists.elim h (fun w hw => ⟨w, Nat.lt_trans (by decide : 0 < 5) hw⟩)",
            leanCheck:
              "example (h : ∃ n : Nat, n > 5) : ∃ m : Nat, m > 0 :=\n  Exists.elim h (fun w hw => ⟨w, Nat.lt_trans (by decide : 0 < 5) hw⟩)",
            funTip:
              "Remember why Lean blocks returning Nat from ∃: proofs in Prop are erased to 0 bytes at runtime, so the secret w does not even exist in the compiled binary!",
            visual: {
              template: "bouncer-gate",
              title: "Callback Return-Type Escape Firewall",
              gateRule: "Callback return type must be Prop (never runtime data)",
              scannerLabel: "Escape Firewall",
              visitors: [
                {
                  id: "eo1",
                  name: "∃ m, m > 0",
                  badge: "Return: Prop",
                  pass: true,
                  verdict: "Admitted: Erased Prop Return",
                  reason:
                    "Compile-time Prop conclusion needs zero runtime representation of w."
                },
                {
                  id: "eo2",
                  name: "Return w : Nat",
                  badge: "Return: Type",
                  pass: false,
                  verdict: "Refused: Runtime Data Leak",
                  reason:
                    "∃ is erased before codegen, so returning w : Nat is physically impossible!"
                },
                {
                  id: "eo3",
                  name: "∃ m, m+1 = 5",
                  badge: "Return: Prop",
                  pass: true,
                  verdict: "Cleared: Scoped Prop Output",
                  reason:
                    "Uses w locally inside callback and returns an erased proposition."
                },
                {
                  id: "eo4",
                  name: "Return Bool",
                  badge: "Return: Type",
                  pass: false,
                  verdict: "Denied: Branching On Proof",
                  reason:
                    "Extracting a Bool from ∃ would violate proof irrelevance!"
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "o2",
            stepBadge: "2. Return Sorter",
            caption:
              "Test which return types compile with let ⟨w, hw⟩ := h (Lean's clean destructuring sugar for Exists.elim)!",
            durationMs: 2800,
            highlightCode:
              "example (h : ∃ n : Nat, n = 4) : ∃ m : Nat, m + 1 = 5 :=\n  let ⟨w, hw⟩ := h\n  ⟨w, congrArg (· + 1) hw⟩",
            leanCheck:
              "example (h : ∃ n : Nat, n = 4) : ∃ m : Nat, m + 1 = 5 :=\n  let ⟨w, hw⟩ := h\n  ⟨w, congrArg (· + 1) hw⟩",
            visual: {
              template: "shape-sorter",
              slotTitle: "Destructuring Target Type",
              slotShape: "diamond",
              slotType: "Target : Prop",
              slotHint: "let ⟨w, hw⟩ := h requires a Prop goal",
              role: "prop",
              pegs: [
                {
                  id: "eop1",
                  label: "∃ m, m+1 = 5",
                  typeName: "Prop",
                  fits: true,
                  reaction: "Compiles! Clean destructuring inside a Prop target.",
                  selected: true
                },
                {
                  id: "eop2",
                  label: "Nat",
                  typeName: "Type",
                  fits: false,
                  reaction: "Compile error! Cannot eliminate Prop ∃ into runtime Type Nat."
                },
                {
                  id: "eop3",
                  label: "Option Nat",
                  typeName: "Type",
                  fits: false,
                  reaction: "Compile error! Use Subtype or Sigma if you need runtime data!"
                }
              ],
              promptHint: "Test which return types work with let ⟨w, hw⟩ := h:"
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare scoped resource callbacks with Lean's Exists.elim and let ⟨w, hw⟩ := h syntax.",
            durationMs: 2800,
            highlightCode:
              "#guard_msgs in\nexample (h : ∃ n : Nat, n > 0) : Nat :=\n  @Exists.elim Nat (fun n => n > 0) Nat h (fun n _ => n)",
            leanCheck:
              "/--\nerror: Application type mismatch: The last\n  Nat\nargument has type\n  Type\nof sort `Type 1` but is expected to have type\n  Prop\nof sort `Type` in the application\n  @Exists.elim Nat (fun n => n > 0) Nat\n-/\n#guard_msgs in\nexample (h : ∃ n : Nat, n > 0) : Nat :=\n  @Exists.elim Nat (fun n => n > 0) Nat h (fun n _ => n)",
            visual: {
              template: "mental-bridge",
              fromLang: "Scoped Callback Pattern",
              toLang: "Lean 4 Exists.elim",
              fromCode: "withSecret(h, (w, hw) => {\n  // use w & hw locally; cannot return w!\n});",
              toCode: "Exists.elim h (fun w hw => ...)\n-- or syntactic sugar:\nlet ⟨w, hw⟩ := h; ...",
              mappings: [
                {
                  fromTerm: "Opaque wrapper",
                  toTerm: "Exists.intro w hw",
                  note: "Hides witness w behind an existential Prop boundary.",
                  active: true
                },
                {
                  fromTerm: "Scoped callback",
                  toTerm: "Exists.elim h / let ⟨w, hw⟩ := h",
                  note: "Unpacks w and hw strictly within the proof scope.",
                  active: true
                },
                {
                  fromTerm: "No escape return",
                  toTerm: "Target q : Prop only",
                  note: "Compiler blocks extracting runtime data (use Subtype/Σ for data)."
                }
              ],
              insightBanner:
                "Exists.elim enforces strict information hiding at the type level so Prop proofs remain safely erasable."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Continuation-Passing Existential Unpacking & Skolem Guard",
        takeaway:
          "Exists.elim is Rank-2 CPS elimination (∃ x, p x) → (∀ w, p w → q) → q with two guards: q must live in Prop AND w cannot appear free in q (no Skolem escape)!",
        analogy: {
          world: "Rank-2 CPS Unpacker & Skolem Escape Guard",
          setting:
            "Every existential unpack runs inside a universally quantified continuation (∀ w, p w → q) whose return type q : Prop is independent of w.",
          icon: "scanner",
          bridge: [
            {
              realLife: "CPS eliminator",
              inLean: "Exists.elim",
              familiar: "Rank-2 CPS"
            },
            {
              realLife: "Skolem guard",
              inLean: "q : Prop, w ∉ FV(q)",
              familiar: "No rigid var escape"
            },
            {
              realLife: "Pattern sugar",
              inLean: "let ⟨w, hw⟩ := h",
              familiar: "Existential match"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Enforce the Rank-2 CPS + Prop-only boundary at the Skolem Guard Gate: Prop continuations independent of w pass, while Type targets or escaping w get stopped!",
            durationMs: 3000,
            highlightCode:
              "example (h : ∃ n : Nat, n > 5) : ∃ m : Nat, m > 0 :=\n  Exists.elim h (fun w hw => ⟨w, Nat.lt_trans (by decide : 0 < 5) hw⟩)",
            leanCheck:
              "example (h : ∃ n : Nat, n > 5) : ∃ m : Nat, m > 0 :=\n  Exists.elim h (fun w hw => ⟨w, Nat.lt_trans (by decide : 0 < 5) hw⟩)",
            funTip:
              "Notice Exists.elim's type: ∀ {q : Prop}, (∃ x, p x) → (∀ w, p w → q) → q — literally Church/CPS elimination restricted to q : Prop!",
            visual: {
              template: "bouncer-gate",
              title: "Rank-2 CPS & Prop-Only Boundary Gate",
              gateRule: "Target q must satisfy q : Prop AND w ∉ FV(q)",
              scannerLabel: "Skolem Guard",
              visitors: [
                {
                  id: "ef1",
                  name: "q = ∃ m, m > 0",
                  badge: "Prop, closed",
                  pass: true,
                  verdict: "Admitted: Closed Prop Target",
                  reason:
                    "q lives in Prop and does not mention the locally bound witness w."
                },
                {
                  id: "ef2",
                  name: "q = Nat",
                  badge: "Sort Type",
                  pass: false,
                  verdict: "Stopped: Non-Prop Sort",
                  reason:
                    "Exists.elim restricts q to Prop so existential witnesses remain erasable."
                },
                {
                  id: "ef3",
                  name: "q = ∃ m, m+1=5",
                  badge: "Prop, closed",
                  pass: true,
                  verdict: "Cleared: Valid CPS Target",
                  reason:
                    "Re-packages witness w cleanly into a fresh existential Prop."
                },
                {
                  id: "ef4",
                  name: "q = (w > 0)",
                  badge: "w ∈ FV(q)",
                  pass: false,
                  verdict: "Barred: Skolem Escape",
                  reason:
                    "Rigid witness variable w cannot escape its binder into the outer return type q!"
                }
              ],
              activeVisitor: 3
            }
          },
          {
            id: "f2",
            stepBadge: "2. Target Sorter",
            caption:
              "Sort candidate CPS elimination targets — both Prop-ness AND absence of free w are mandatory!",
            durationMs: 2800,
            highlightCode:
              "example (h : ∃ n : Nat, n = 4) : ∃ m : Nat, m + 1 = 5 :=\n  let ⟨w, hw⟩ := h\n  ⟨w, congrArg (· + 1) hw⟩",
            leanCheck:
              "example (h : ∃ n : Nat, n = 4) : ∃ m : Nat, m + 1 = 5 :=\n  let ⟨w, hw⟩ := h\n  ⟨w, congrArg (· + 1) hw⟩",
            visual: {
              template: "shape-sorter",
              slotTitle: "CPS Target q",
              slotShape: "hex",
              slotType: "q : Prop (w ∉ FV)",
              slotHint: "Must be Prop with no free w",
              role: "prop",
              pegs: [
                {
                  id: "efp1",
                  label: "∃ m, m+1 = 5",
                  typeName: "Closed Prop",
                  fits: true,
                  reaction: "Type-checks! Closed Prop accepted by Exists.elim.",
                  selected: true
                },
                {
                  id: "efp2",
                  label: "Nat",
                  typeName: "Type 0",
                  fits: false,
                  reaction: "Rejected! Exists cannot eliminate into Type."
                },
                {
                  id: "efp3",
                  label: "w > 0",
                  typeName: "Free w",
                  fits: false,
                  reaction: "Rejected! Skolem variable w escapes its local binder!"
                }
              ],
              promptHint: "Test candidate target types q for Exists.elim:"
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Compare Haskell's Rank-2 CPS existential elimination with Lean 4's Exists.elim and let ⟨w, hw⟩ := h.",
            durationMs: 2800,
            highlightCode:
              "#guard_msgs in\nexample (h : ∃ n : Nat, n > 0) : Nat :=\n  @Exists.elim Nat (fun n => n > 0) Nat h (fun n _ => n)",
            leanCheck:
              "/--\nerror: Application type mismatch: The last\n  Nat\nargument has type\n  Type\nof sort `Type 1` but is expected to have type\n  Prop\nof sort `Type` in the application\n  @Exists.elim Nat (fun n => n > 0) Nat\n-/\n#guard_msgs in\nexample (h : ∃ n : Nat, n > 0) : Nat :=\n  @Exists.elim Nat (fun n => n > 0) Nat h (fun n _ => n)",
            visual: {
              template: "mental-bridge",
              fromLang: "Haskell Rank-2 Existential",
              toLang: "Lean 4 Exists.elim",
              fromCode: "withEx :: Exists p -> (forall w. p w -> q) -> q\n-- Rigid type variable w cannot escape q!",
              toCode: "Exists.elim : (∃ x, p x) → (∀ w, p w → q) → q\n-- where q : Prop (no elimination into Type!)",
              mappings: [
                {
                  fromTerm: "forall w. p w -> q",
                  toTerm: "fun w hw => ...",
                  note: "Universal continuation prevents leaking the hidden witness.",
                  active: true
                },
                {
                  fromTerm: "Skolem escape error",
                  toTerm: "w ∉ FV(q)",
                  note: "Conclusion q must not mention local witness w.",
                  active: true
                },
                {
                  fromTerm: "Any q :: Type",
                  toTerm: "Strict q : Prop only",
                  note: "Lean adds the Prop-only restriction for proof erasure (use Σ for Type)."
                }
              ],
              insightBanner:
                "Exists.elim combines classic Rank-2 CPS information hiding with Prop-only elimination for erasure soundness."
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Natural Deduction ∃E (w ∉ FV(q)) & No Large Elimination",
        takeaway:
          "Because Exists can be inhabited by multiple distinct witnesses (e.g. ⟨1, _⟩ and ⟨2, _⟩), it fails subsingleton elimination — so Lean restricts Exists.elim strictly to Prop motives (Coq ex_ind, never ex_rect)!",
        analogy: {
          world: "Subsingleton Elimination Guard (ex_ind Only)",
          setting:
            "Eliminating ∃ into Type would distinguish ⟨1, _⟩ from ⟨2, _⟩, contradicting definitional proof irrelevance — so Lean forbids large elimination of Exists.",
          icon: "scanner",
          bridge: [
            {
              realLife: "∃E rule",
              inLean: "Exists.elim",
              familiar: "Coq ex_ind"
            },
            {
              realLife: "No large elim",
              inLean: "motive : Prop only",
              familiar: "No Coq ex_rect"
            },
            {
              realLife: "Destruct sugar",
              inLean: "let ⟨w, hw⟩ := h",
              familiar: "Coq destruct H"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Large-Elim Gate",
            caption:
              "Audit motive sorts at the Subsingleton Elimination Gate! Prop motives (Sort 0) pass, while Nat : Type (Sort 1) is rejected outright by @Exists.elim (#guard_msgs verified!).",
            durationMs: 3000,
            highlightCode:
              "#guard_msgs in\nexample (h : ∃ n : Nat, n > 0) : Nat :=\n  @Exists.elim Nat (fun n => n > 0) Nat h (fun n _ => n)",
            leanCheck:
              "/--\nerror: Application type mismatch: The last\n  Nat\nargument has type\n  Type\nof sort `Type 1` but is expected to have type\n  Prop\nof sort `Type` in the application\n  @Exists.elim Nat (fun n => n > 0) Nat\n-/\n#guard_msgs in\nexample (h : ∃ n : Nat, n > 0) : Nat :=\n  @Exists.elim Nat (fun n => n > 0) Nat h (fun n _ => n)",
            funTip:
              "Why does Lean forbid eliminating ∃ into Nat? Because proof irrelevance equates ⟨1, _⟩ = ⟨2, _⟩ in Prop — extracting the witness would prove 1 = 2!",
            visual: {
              template: "bouncer-gate",
              title: "Subsingleton Large-Elimination Gate",
              gateRule: "Exists is NOT a subsingleton-eliminable Prop — motive must be Sort 0",
              scannerLabel: "Elim Gate",
              visitors: [
                {
                  id: "epg1",
                  name: "Motive : Prop",
                  badge: "Sort 0 ex_ind",
                  pass: true,
                  verdict: "Admitted: Small Prop Elim",
                  reason:
                    "Eliminating ∃ into Prop preserves definitional proof irrelevance."
                },
                {
                  id: "epg2",
                  name: "Motive : Nat",
                  badge: "Sort 1 (Type)",
                  pass: false,
                  verdict: "Denied: Large Elim Blocked",
                  reason:
                    "Extracting Nat would turn ⟨1,_⟩ = ⟨2,_⟩ into 1 = 2 — inconsistent with Prop PI!"
                },
                {
                  id: "epg3",
                  name: "Eq/False elim",
                  badge: "Subsingleton",
                  pass: true,
                  verdict: "Cleared: Subsingleton Prop",
                  reason:
                    "Contrast: False and Eq ARE subsingleton-eliminable into Type because they carry no non-Prop choice!"
                },
                {
                  id: "epg4",
                  name: "Motive : Bool",
                  badge: "Sort 1 (Type)",
                  pass: false,
                  verdict: "Refused: Type Extraction",
                  reason:
                    "Non-subsingleton inductive Props never generate a Type-valued recursor."
                }
              ],
              activeVisitor: 1
            }
          },
          {
            id: "p2",
            stepBadge: "2. Prover Bridge",
            caption:
              "Compare Coq's destruct H as [w Hw] / ex_ind (and forbidden ex_rect) with Lean 4's Exists.elim and let ⟨w, hw⟩ := h.",
            durationMs: 2800,
            highlightCode:
              "example (h : ∃ n : Nat, n > 5) : ∃ m : Nat, m > 0 :=\n  Exists.elim h (fun w hw => ⟨w, Nat.lt_trans (by decide : 0 < 5) hw⟩)",
            leanCheck:
              "example (h : ∃ n : Nat, n > 5) : ∃ m : Nat, m > 0 :=\n  Exists.elim h (fun w hw => ⟨w, Nat.lt_trans (by decide : 0 < 5) hw⟩)",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq ex_ind / destruct",
              toLang: "Lean 4 Exists.elim",
              fromCode: "(* Coq: destruct H as [w Hw]. (Prop goal only!) *)\n(* Error in Set/Type: Incorrect elimination of H *)",
              toCode: "let ⟨w, hw⟩ := h\n⟨w, Nat.lt_trans (by decide : 0 < 5) hw⟩",
              mappings: [
                {
                  fromTerm: "Coq ex_ind",
                  toTerm: "Exists.elim (motive : Prop)",
                  note: "Identical small elimination rule restricted to Sort 0.",
                  active: true
                },
                {
                  fromTerm: "Incorrect elimination of ex",
                  toTerm: "Expected Prop, got Type",
                  note: "Both Coq and Lean protect Prop erasure and PI by banning ex_rect.",
                  active: true
                },
                {
                  fromTerm: "Classical choice (if needed)",
                  toTerm: "Classical.choose (noncomputable)",
                  note: "Extracts a noncomputable witness in Type using axiom Classical.choice."
                }
              ],
              insightBanner:
                "Exists hides its witness by design; whenever you need computable witness extraction, use Subtype or Sigma!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Motive Sorter",
            caption:
              "Sort candidate elimination motives for Exists.elim (remember both Sort 0 and eigenvector freshness w ∉ FV(q))!",
            durationMs: 2800,
            highlightCode:
              "example (h : ∃ n : Nat, n = 4) : ∃ m : Nat, m + 1 = 5 :=\n  let ⟨w, hw⟩ := h\n  ⟨w, congrArg (· + 1) hw⟩",
            leanCheck:
              "example (h : ∃ n : Nat, n = 4) : ∃ m : Nat, m + 1 = 5 :=\n  let ⟨w, hw⟩ := h\n  ⟨w, congrArg (· + 1) hw⟩",
            visual: {
              template: "shape-sorter",
              slotTitle: "Valid Exists.elim Motive",
              slotShape: "hex",
              slotType: "q : Prop, w ∉ FV",
              slotHint: "Must reside in Sort 0 without free w",
              role: "prop",
              pegs: [
                {
                  id: "epp1",
                  label: "∃ m, m+1 = 5",
                  typeName: "Sort 0",
                  fits: true,
                  reaction: "Valid! Closed Prop motive accepted by Exists.elim.",
                  selected: true
                },
                {
                  id: "epp2",
                  label: "Nat : Type",
                  typeName: "Sort 1",
                  fits: false,
                  reaction: "Forbidden! Large elimination of Exists violates proof irrelevance."
                },
                {
                  id: "epp3",
                  label: "p w (free w)",
                  typeName: "Escaping",
                  fits: false,
                  reaction: "Forbidden! Eigenvariable w violates side condition w ∉ FV(q)."
                }
              ],
              promptHint: "Test candidate motives against Exists.elim's kernel rule:"
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #18. Exists (∃ in Prop) vs Subtype ({n // p n}) vs Sigma (Σ in Type)     */
  /* ======================================================================== */
  {
    id: "tpil4-quant-exists-vs-sigma",
    conceptTag: "∃ (Prop) vs Subtype vs Σ (Type)",
    summary:
      "∃ n, p n lives in Prop (witness locked behind glass), { n // p n } keeps runtime value .val with an erased proof, and Σ n, β n keeps both parts computationally in Type.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Quantifiers-and-Equality/",
      sectionId: "the-existential-quantifier",
      quoteExact:
        "Notice that an existential proposition is very similar to a sigma type, as described in dependent types section. The difference is that existential propositions are propositions, while sigma types are types.",
      fallbackIndex: 6
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Museum Glass Display (∃) vs Take-Home Box (Subtype & Σ)",
        takeaway:
          "All three use the exact same ⟨7, ...⟩ wrapper — but ∃ locks the number behind museum glass (proofs only!), while Subtype and Σ hand you a take-home box you can unpack with .val or .1!",
        analogy: {
          world: "Museum Glass Display vs Take-Home Box",
          setting:
            "Need only a YES/NO certificate that a positive number exists? Put it behind Museum Glass (∃). Need to actually run math on that number later? Pack a Take-Home Box ({ n // n > 0 } or Σ)!",
          icon: "notebook",
          bridge: [
            { realLife: "Museum glass", inLean: "∃ n, n > 0 : Prop" },
            { realLife: "Tagged take-home", inLean: "{ n // n > 0 }" },
            { realLife: "Twin data box", inLean: "Σ n, Fin (n+1)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Toggle between Museum Glass (∃) and Take-Home Box (Subtype / Σ)! Museum glass only proves a number exists (no taking it home to #eval!), while take-home boxes hand .val and .1 straight to your code!",
            durationMs: 3000,
            highlightCode:
              "theorem exB1 : ∃ n : Nat, n > 0 := ⟨7, by decide⟩\ndef subB1 : { n : Nat // n > 0 } := ⟨7, by decide⟩\ndef sigB1 : Σ n : Nat, Fin (n + 1) := ⟨7, ⟨3, by decide⟩⟩",
            leanCheck:
              "theorem exB1 : ∃ n : Nat, n > 0 := ⟨7, by decide⟩\ndef subB1 : { n : Nat // n > 0 } := ⟨7, by decide⟩\ndef sigB1 : Σ n : Nat, Fin (n + 1) := ⟨7, ⟨3, by decide⟩⟩\nexample : subB1.val = 7 := rfl\nexample : sigB1.1 = 7 := rfl",
            funTip:
              "Planning to print or add the number later? ALWAYS pack a Take-Home Box ({ n // n > 0 } or Σ), NEVER museum-glass ∃!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Museum Glass (∃) vs Take-Home Box (Σ / Subtype)",
              subtitle: "Toggle to see what you can carry home and compute with!",
              toggleA: "Museum Glass (∃)",
              toggleB: "Take-Home (Σ / //)",
              items: [
                {
                  id: "exl1",
                  label: "Can #eval?",
                  detail: "Museum glass ∃ locks 7 away (proofs only); Take-Home boxes return 7 via .val or .1!",
                  badge: "Key Split",
                  active: true
                },
                {
                  id: "exl2",
                  label: "Which floor?",
                  detail: "∃ lives on Ground Floor (Prop); Subtype and Σ live on Data Floor (Type)!",
                  badge: "Prop vs Type"
                },
                {
                  id: "exl3",
                  label: "Same brackets",
                  detail: "All three pack cleanly with angle brackets ⟨7, ...⟩!",
                  badge: "⟨a, b⟩"
                }
              ],
              hint: "Click the toggle buttons to compare Museum Glass vs Take-Home Box:"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Box Selector",
            caption:
              "Turn the Box Selector Dial to compare all three cousins side by side: ∃ (glass only), { n // n > 0 } (number + safety sticker), and Σ (two runnable items)!",
            durationMs: 2800,
            highlightCode:
              "def subB2 : { n : Nat // n > 0 } := ⟨7, by decide⟩\ndef sigB2 : Σ n : Nat, Fin (n + 1) := ⟨7, ⟨3, by decide⟩⟩\n#eval subB2.val + sigB2.1",
            leanCheck:
              "def subB2 : { n : Nat // n > 0 } := ⟨7, by decide⟩\ndef sigB2 : Σ n : Nat, Fin (n + 1) := ⟨7, ⟨3, by decide⟩⟩\n#eval subB2.val + sigB2.1\nexample : subB2.val + sigB2.1 = 14 := rfl",
            visual: {
              template: "dependent-dial",
              title: "Pick the Right Box: ∃ vs Subtype vs Σ",
              signature: "Box Kind → What You Can Unpack",
              inputParam: "Box Kind",
              promptHint: "Turn the dial to compare all three cousin boxes:",
              cases: [
                {
                  id: "bx-ex",
                  inputValue: "∃ (Prop)",
                  inputBadge: "Glass",
                  resultingType: "Proofs Only",
                  sampleOutput: "Cannot #eval!",
                  note: "Behind museum glass — proves truth, zero runtime data!",
                  role: "prop",
                  selected: true
                },
                {
                  id: "bx-sub",
                  inputValue: "{n // p}",
                  inputBadge: "Subtype",
                  resultingType: "Data + Sticker",
                  sampleOutput: ".val = 7 ✓",
                  note: "Take-home number .val with its proof sticker erased at runtime!",
                  role: "value"
                },
                {
                  id: "bx-sig",
                  inputValue: "Σ (Type)",
                  inputBadge: "Twin Box",
                  resultingType: "Data + Data",
                  sampleOutput: ".1=7, .2=3 ✓",
                  note: "Both compartments come home and run in #eval!",
                  role: "type"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Check how subB3.val = 7 and sigB3.2.val = 3 calculate right away by rfl, while exB3 stays safely in Prop!",
            durationMs: 2800,
            highlightCode:
              "example : sigB3.1 = 7 ∧ sigB3.2.val = 3 := ⟨rfl, rfl⟩",
            leanCheck:
              "theorem exB3 : ∃ n : Nat, n > 0 := ⟨7, by decide⟩\ndef sigB3 : Σ n : Nat, Fin (n + 1) := ⟨7, ⟨3, by decide⟩⟩\n#check exB3\nexample : sigB3.1 = 7 ∧ sigB3.2.val = 3 := ⟨rfl, rfl⟩",
            visual: {
              template: "lock-and-key",
              mode: "exists-chest",
              lockTitle: "Compare Packed ⟨7, ...⟩ Chests",
              lockExpr: "sub.val = 7  |  sig.1 = 7  |  ex : Prop",
              keys: [
                {
                  id: "ek3",
                  label: "Take-Home Box (.val / .1)",
                  fitsLabel: "Unpacks 7 directly!",
                  inserted: true,
                  role: "value"
                }
              ],
              unlocked: true,
              witnessValue: "val = 7",
              stampText: "7 Ready for #eval!",
              funCaption: "Click the chest to see Take-Home boxes unpack 7 cleanly!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Erased Certificate (∃) vs Validated Wrapper ({n // p n}) vs Typed Tuple (Σ)",
        takeaway:
          "Pick the exact runtime representation you need: ∃ compiles to 0 bytes (proofs only), { n : Nat // n > 0 } is a zero-overhead validated PositiveInt (.val kept, .property erased), and Σ keeps both fields at runtime.",
        analogy: {
          world: "Runtime Footprint Ledger: ∃ vs Subtype vs Σ",
          setting:
            "Compare three dependent-pair containers by what survives compilation: 0 fields (∃), 1 validated field (Subtype), or 2 linked fields (Σ).",
          icon: "notebook",
          bridge: [
            {
              realLife: "0-byte cert",
              inLean: "∃ n, n > 0",
              familiar: "Compile-only check"
            },
            {
              realLife: "Validated value",
              inLean: "{ n // n > 0 }",
              familiar: "PositiveInt.val"
            },
            {
              realLife: "Linked tuple",
              inLean: "Σ n, Fin (n+1)",
              familiar: "Data + data pair"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Ledger",
            caption:
              "Toggle between Erased Cert (∃) and Runtime Wrappers (Subtype / Σ) to compare memory layout, field extraction, and #eval support!",
            durationMs: 3000,
            highlightCode:
              "theorem exO1 : ∃ n : Nat, n > 0 := ⟨7, by decide⟩\ndef subO1 : { n : Nat // n > 0 } := ⟨7, by decide⟩\ndef sigO1 : Σ n : Nat, Fin (n + 1) := ⟨7, ⟨3, by decide⟩⟩",
            leanCheck:
              "theorem exO1 : ∃ n : Nat, n > 0 := ⟨7, by decide⟩\ndef subO1 : { n : Nat // n > 0 } := ⟨7, by decide⟩\ndef sigO1 : Σ n : Nat, Fin (n + 1) := ⟨7, ⟨3, by decide⟩⟩\n#eval subO1.val + sigO1.1\nexample : subO1.val = 7 := rfl",
            funTip:
              "{ n : Nat // n > 0 } is the dream validated domain type: full compile-time invariant guarantee AND identical runtime memory layout to a raw Nat!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Erased Cert (∃) vs Runtime Wrappers (Subtype / Σ)",
              subtitle: "Compare what survives erasure in compiled binaries",
              toggleA: "Erased Cert (∃)",
              toggleB: "Runtime (// & Σ)",
              items: [
                {
                  id: "eol1",
                  label: "Runtime bytes",
                  detail: "∃ erases to 0 bytes; Subtype keeps ONLY .val; Σ keeps both .1 and .2.",
                  badge: "Memory",
                  active: true
                },
                {
                  id: "eol2",
                  label: "Field access",
                  detail: "No .1 on ∃; use sub.val on Subtype and sig.1 / sig.2 on Sigma.",
                  badge: "API"
                },
                {
                  id: "eol3",
                  label: "#eval runnable",
                  detail: "subO1.val + sigO1.1 evaluates cleanly to 14!",
                  badge: "Runnable"
                }
              ],
              hint: "Toggle between Erased Cert and Runtime Wrapper views:"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Container Dial",
            caption:
              "Turn the Container Dial across Exists, Subtype, and Sigma to inspect exact field accessors and runtime survival.",
            durationMs: 2800,
            highlightCode:
              "def subO2 : { n : Nat // n > 0 } := ⟨7, by decide⟩\nexample : subO2.val = 7 ∧ subO2.property = (by decide : 7 > 0) := ⟨rfl, rfl⟩",
            leanCheck:
              "def subO2 : { n : Nat // n > 0 } := ⟨7, by decide⟩\nexample : subO2.val = 7 := rfl\nexample : subO2.property = (by decide : 7 > 0) := rfl",
            visual: {
              template: "dependent-dial",
              title: "Dependent Pair Containers Compared",
              signature: "Container → Runtime Fields & Accessors",
              inputParam: "Container",
              promptHint: "Dial a container to compare API and runtime layout:",
              cases: [
                {
                  id: "oc-ex",
                  inputValue: "Exists",
                  inputBadge: "∃ n, p n",
                  resultingType: "0 Runtime Fields",
                  sampleOutput: "Exists.elim",
                  note: "Pure proof certificate in Prop — zero runtime representation.",
                  role: "prop",
                  selected: true
                },
                {
                  id: "oc-sub",
                  inputValue: "Subtype",
                  inputBadge: "{n // p}",
                  resultingType: "1 Runtime Field",
                  sampleOutput: "s.val = 7",
                  note: "Stores n at runtime; proof field s.property erases to 0 bytes!",
                  role: "value"
                },
                {
                  id: "oc-sig",
                  inputValue: "Sigma",
                  inputBadge: "Σ n, β n",
                  resultingType: "2 Runtime Fields",
                  sampleOutput: "s.1=7, s.2=3",
                  note: "Both tag .1 and dependent payload .2 survive at runtime.",
                  role: "type"
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Map a validated OOP PositiveInt wrapper class onto Lean's zero-overhead Subtype { n : Nat // n > 0 }.",
            durationMs: 2800,
            highlightCode:
              "def sigO3 : Σ n : Nat, Fin (n + 1) := ⟨7, ⟨3, by decide⟩⟩\nexample : sigO3.1 = 7 ∧ sigO3.2.val = 3 := ⟨rfl, rfl⟩",
            leanCheck:
              "def sigO3 : Σ n : Nat, Fin (n + 1) := ⟨7, ⟨3, by decide⟩⟩\nexample : sigO3.1 = 7 ∧ sigO3.2.val = 3 := ⟨rfl, rfl⟩",
            visual: {
              template: "mental-bridge",
              fromLang: "OOP Validated Value Object",
              toLang: "Lean 4 Subtype & Sigma",
              fromCode: "class PositiveInt {\n  final int val; // checked at runtime in ctor!\n}",
              toCode: "def PositiveNat := { n : Nat // n > 0 }\ndef p : PositiveNat := ⟨7, by decide⟩ -- 0 runtime check!",
              mappings: [
                {
                  fromTerm: "Boolean exists check",
                  toTerm: "∃ n, n > 0 (Prop)",
                  note: "Proof only — does not carry the value into runtime code.",
                  active: true
                },
                {
                  fromTerm: "Validated PositiveInt",
                  toTerm: "{ n : Nat // n > 0 }",
                  note: "Unboxed .val at runtime with compile-time proof .property!",
                  active: true
                },
                {
                  fromTerm: "Tagged pair { tag, val }",
                  toTerm: "Σ n : Nat, Fin (n + 1)",
                  note: "Both components are runtime data with dependent typing."
                }
              ],
              insightBanner:
                "Choose ∃ for pure logic, Subtype for validated runtime data, and Σ for dependent data pairs."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Curry-Howard Trio: Exists (Prop) vs Subtype vs Sigma (Type)",
        takeaway:
          "Exists, Subtype, and Sigma are the exact same dependent-pair pattern instantiated across (Prop, Prop), (Type, Prop), and (Type, Type) — all constructed with ⟨a, b⟩!",
        analogy: {
          world: "Curry-Howard Dependent-Pair Universe Trio",
          setting:
            "Same ⟨a, b⟩ constructor syntax across all three; the target universe (Prop vs Type) alone decides whether projections .val / .1 / .2 exist computationally.",
          icon: "notebook",
          bridge: [
            {
              realLife: "Prop existential",
              inLean: "∃ n, p n",
              familiar: "No data extract"
            },
            {
              realLife: "Refinement type",
              inLean: "{ n // p n }",
              familiar: "Liquid refinement"
            },
            {
              realLife: "Dependent sum",
              inLean: "Σ n, β n",
              familiar: "Data + data"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Dial the Curry-Howard dependent-pair trio! Notice every single one is constructed with ⟨7, ...⟩, yet only Subtype and Sigma inhabit Type!",
            durationMs: 3000,
            highlightCode:
              "theorem exF1 : ∃ n : Nat, n > 0 := ⟨7, by decide⟩\ndef subF1 : { n : Nat // n > 0 } := ⟨7, by decide⟩\ndef sigF1 : Σ n : Nat, Fin (n + 1) := ⟨7, ⟨3, by decide⟩⟩",
            leanCheck:
              "theorem exF1 : ∃ n : Nat, n > 0 := ⟨7, by decide⟩\ndef subF1 : { n : Nat // n > 0 } := ⟨7, by decide⟩\ndef sigF1 : Σ n : Nat, Fin (n + 1) := ⟨7, ⟨3, by decide⟩⟩\nexample : subF1.val = 7 ∧ sigF1.1 = 7 := ⟨rfl, rfl⟩",
            funTip:
              "Liquid Haskell refinement types {v: Int | v > 0} map directly onto Lean's built-in Subtype { n : Nat // n > 0 }!",
            visual: {
              template: "dependent-dial",
              title: "The Dependent-Pair Universe Trio",
              signature: "∃ (Prop)  |  Subtype (Type×Prop)  |  Σ (Type×Type)",
              inputParam: "Pair Family",
              promptHint: "Dial a pair family to inspect its universe and projections:",
              cases: [
                {
                  id: "fc-ex",
                  inputValue: "Exists",
                  inputBadge: "∃ n, p n",
                  resultingType: "Sort 0 (Prop)",
                  sampleOutput: "Exists.elim",
                  note: "Both witness and proof are hidden behind Prop erasure.",
                  role: "prop",
                  selected: true
                },
                {
                  id: "fc-sub",
                  inputValue: "Subtype",
                  inputBadge: "{n // p}",
                  resultingType: "Type Refinement",
                  sampleOutput: "s.val : Nat",
                  note: "Refinement type: computational value .val + erased proof .property.",
                  role: "value"
                },
                {
                  id: "fc-sig",
                  inputValue: "Sigma",
                  inputBadge: "Σ n, β n",
                  resultingType: "Type (Dep Sum)",
                  sampleOutput: "s.1 & s.2 both",
                  note: "Full dependent sum: both components compute freely.",
                  role: "type"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Erasure Ledger",
            caption:
              "Toggle between the Prop World (∃) and the Type World (Subtype & Σ) to see exactly how universe choice governs #eval computability!",
            durationMs: 2800,
            highlightCode:
              "def subF2 : { n : Nat // n > 0 } := ⟨7, by decide⟩\n#eval subF2.val + 1",
            leanCheck:
              "def subF2 : { n : Nat // n > 0 } := ⟨7, by decide⟩\n#eval subF2.val + 1\nexample : subF2.val + 1 = 8 := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Prop World (∃) vs Type World (Subtype / Σ)",
              subtitle: "Universe choice controls erasure vs computation",
              toggleA: "Prop World (∃)",
              toggleB: "Type World (// & Σ)",
              items: [
                {
                  id: "efl1",
                  label: "Projection .1",
                  detail: "Forbidden on ∃ (Prop); computational on Subtype (.val) and Sigma (.1/.2).",
                  badge: "Computable",
                  active: true
                },
                {
                  id: "efl2",
                  label: "Curry-Howard",
                  detail: "∃ is literally the Prop shadow of Type's Σ!",
                  badge: "Mirror"
                },
                {
                  id: "efl3",
                  label: "Forget data",
                  detail: "Easy one-way map: Subtype → Exists drops computability via ⟨s.val, s.property⟩.",
                  badge: "One-Way"
                }
              ],
              hint: "Toggle Prop World vs Type World to compare erasure semantics:"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Constructor Tree",
            caption:
              "Click each branch of the dependent-pair family (Exists, Subtype, Sigma) to compare constructors and permitted projections.",
            durationMs: 2800,
            highlightCode:
              "example (s : { n : Nat // n > 0 }) : ∃ n : Nat, n > 0 := ⟨s.val, s.property⟩",
            leanCheck:
              "example (s : { n : Nat // n > 0 }) : ∃ n : Nat, n > 0 := ⟨s.val, s.property⟩",
            visual: {
              template: "inductive-tree",
              rootLabel: "Dependent Pair Trio ⟨a, b⟩",
              rootType: "Prop vs Type",
              probe: { label: "Inspect Subtype", targetBranchIndex: 1 },
              branches: [
                {
                  ctor: "Exists.intro",
                  payload: "a : α, h : p a  →  ∃ x, p x : Prop",
                  result: "Exists.elim only (erased)",
                  role: "prop"
                },
                {
                  ctor: "Subtype.mk",
                  payload: "val : α, prop : p val  →  {x // p x} : Type",
                  result: ".val (data) + .property (Prop)",
                  active: true,
                  role: "value"
                },
                {
                  ctor: "Sigma.mk",
                  payload: "fst : α, snd : β fst  →  Σ x, β x : Type",
                  result: ".1 (data) + .2 (data)",
                  role: "type"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Coq ex / sig / sigT Mapped Directly to Lean",
        takeaway:
          "Lean's triad maps 1-to-1 onto Coq's existential hierarchy: ∃ (Exists) = Coq ex, { x // p x } (Subtype) = Coq sig, and Σ (Sigma) = Coq sigT — all unified under ⟨a, b⟩!",
        analogy: {
          world: "The Classic ex / sig / sigT Universe Triad",
          setting:
            "Every dependent-pair construction in CIC picks one of three sort combinations: (Type, Prop) → Prop (∃), (Type, Prop) → Type (Subtype), or (Type, Type) → Type (Σ).",
          icon: "notebook",
          bridge: [
            {
              realLife: "Coq ex",
              inLean: "Exists (∃)",
              familiar: "→ Prop (erased)"
            },
            {
              realLife: "Coq sig",
              inLean: "Subtype ({x // p})",
              familiar: "Type × Prop → Type"
            },
            {
              realLife: "Coq sigT",
              inLean: "Sigma (Σ)",
              familiar: "Type × Type → Type"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Sort Trio Dial",
            caption:
              "Dial the exact CIC universe triad: Exists (Sort 0), Subtype (Type u with erased Prop), and Sigma (Type (max u v))!",
            durationMs: 3000,
            highlightCode:
              "theorem exP1 : ∃ n : Nat, n > 0 := ⟨7, by decide⟩\ndef subP1 : { n : Nat // n > 0 } := ⟨7, by decide⟩\ndef sigP1 : Σ n : Nat, Fin (n + 1) := ⟨7, ⟨3, by decide⟩⟩",
            leanCheck:
              "theorem exP1 : ∃ n : Nat, n > 0 := ⟨7, by decide⟩\ndef subP1 : { n : Nat // n > 0 } := ⟨7, by decide⟩\ndef sigP1 : Σ n : Nat, Fin (n + 1) := ⟨7, ⟨3, by decide⟩⟩\nexample : subP1.val = 7 ∧ sigP1.2.val = 3 := ⟨rfl, rfl⟩",
            funTip:
              "One-way forgetful maps always hold (Subtype → Exists via ⟨s.val, s.property⟩), whereas going backwards (Exists → Subtype) requires Classical.choice!",
            visual: {
              template: "dependent-dial",
              title: "CIC Sort Triad: ex / sig / sigT",
              signature: "Coq Triad ↔ Lean 4 Equivalent",
              inputParam: "Inductive",
              promptHint: "Dial Exists, Subtype, or Sigma to check sorts and projections:",
              cases: [
                {
                  id: "pr-ex",
                  inputValue: "Exists",
                  inputBadge: "Coq ex",
                  resultingType: "Sort 0 (Prop)",
                  sampleOutput: "Exists.elim",
                  note: "Inductive in Prop — non-subsingleton, no Type extraction.",
                  role: "prop",
                  selected: true
                },
                {
                  id: "pr-sub",
                  inputValue: "Subtype",
                  inputBadge: "Coq sig",
                  resultingType: "Type u (no prop)",
                  sampleOutput: "s.val / .prop",
                  note: "Equivalent to Coq's { x : A | P x } with proj1_sig = .val!",
                  role: "value"
                },
                {
                  id: "pr-sig",
                  inputValue: "Sigma",
                  inputBadge: "Coq sigT",
                  resultingType: "Type (max u v)",
                  sampleOutput: "s.1 / s.2",
                  note: "Equivalent to Coq's { x : A & B x } with projT1 = .1, projT2 = .2!",
                  role: "type"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Ledger Compare",
            caption:
              "Toggle Prop (ex / ∃) vs Type (sig / sigT) to compare code extraction, #eval reduction, and proof-irrelevance equality!",
            durationMs: 2800,
            highlightCode:
              "def subP2 : { n : Nat // n > 0 } := ⟨7, by decide⟩\ndef sigP2 : Σ n : Nat, Fin (n + 1) := ⟨7, ⟨3, by decide⟩⟩\n#eval subP2.val + sigP2.1",
            leanCheck:
              "def subP2 : { n : Nat // n > 0 } := ⟨7, by decide⟩\ndef sigP2 : Σ n : Nat, Fin (n + 1) := ⟨7, ⟨3, by decide⟩⟩\n#eval subP2.val + sigP2.1\nexample : subP2.val + sigP2.1 = 14 := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Prop (ex / ∃) vs Type (sig / sigT)",
              subtitle: "Compare extraction and definitional projection rules",
              toggleA: "Prop (ex / ∃)",
              toggleB: "Type (sig / sigT)",
              items: [
                {
                  id: "epl1",
                  label: "Extraction",
                  detail: "∃ erases completely; Subtype extracts to raw α; Sigma extracts to pair.",
                  badge: "Codegen",
                  active: true
                },
                {
                  id: "epl2",
                  label: "Equality rule",
                  detail: "In Prop, any two proofs of ∃ equate by rfl; Subtype.ext compares .val only!",
                  badge: "PI"
                },
                {
                  id: "epl3",
                  label: "Forgetful map",
                  detail: "Subtype → Exists is constructive; Exists → Subtype requires Classical.choice.",
                  badge: "Axiom Split"
                }
              ],
              hint: "Toggle Prop vs Type to inspect CIC extraction rules:"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Prover Bridge",
            caption:
              "Complete side-by-side dictionary between Coq ex / sig / sigT and Lean 4 Exists / Subtype / Sigma.",
            durationMs: 2800,
            highlightCode:
              "example (s : { n : Nat // n > 0 }) : ∃ n : Nat, n > 0 := ⟨s.val, s.property⟩",
            leanCheck:
              "example (s : { n : Nat // n > 0 }) : ∃ n : Nat, n > 0 := ⟨s.val, s.property⟩",
            visual: {
              template: "mental-bridge",
              fromLang: "Coq ex / sig / sigT",
              toLang: "Lean 4 ∃ / Subtype / Σ",
              fromCode: "(* ex:   exists n, n > 0   (Prop) *)\n(* sig:  { n : nat | n > 0 }       *)\n(* sigT: { n : nat & Fin (n+1) }   *)",
              toCode: "∃ n : Nat, n > 0            -- Exists (Prop)\n{ n : Nat // n > 0 }        -- Subtype (.val)\nΣ n : Nat, Fin (n + 1)      -- Sigma (.1, .2)",
              mappings: [
                {
                  fromTerm: "ex / ex_intro",
                  toTerm: "Exists (∃) / ⟨a, h⟩",
                  note: "Lives in Prop; witness erased, small elimination only.",
                  active: true
                },
                {
                  fromTerm: "sig / proj1_sig",
                  toTerm: "{ x // p x } / s.val",
                  note: "Computational witness with erased proof component.",
                  active: true
                },
                {
                  fromTerm: "sigT / projT1, projT2",
                  toTerm: "Σ x, β x / s.1, s.2",
                  note: "Full dependent sum in Type with both projections computable."
                }
              ],
              insightBanner:
                "Exact 1-to-1 correspondence with Coq — plus unified ⟨a, b⟩ constructor syntax across all three!"
            }
          }
        ]
      }
    }
  },

  /* ======================================================================== */
  /* #19. Proof Language — Anonymous this & French Quotes ‹p›                 */
  /* ======================================================================== */
  {
    id: "tpil4-quant-french-quotes-this",
    conceptTag: "this & French Quotes ‹p›",
    summary:
      "Anonymous have : q binds the name this for the very next step, and French quotes ‹p› ask Lean to grab any matching proof of p from the local context by type alone.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Quantifiers-and-Equality/",
      sectionId: "more-on-the-proof-language",
      quoteExact:
        "We can also ask Lean to fill in the proof by writing ‹p›, where p is the proposition whose proof we want Lean to find in the context.",
      fallbackIndex: 5
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Sticky-Note Chain (this) & Shout-Out By Shape (‹p›)",
        takeaway:
          "Stop inventing throwaway names like h1, h2, h3! Anonymous 'have : q' puts your newest fact on the top sticky note (this), and French quotes ‹p› shout 'hand me whichever proof on the desk matches p!'",
        analogy: {
          world: "Sticky-Note Chain (this) & Desk Shout-Out (‹p›)",
          setting:
            "Stack nameless facts with 'have : q' so 'this' always grabs the newest sticky note, or shout ‹p› to summon any matching proof straight from your desk!",
          icon: "socket",
          bridge: [
            { realLife: "Top sticky note", inLean: "this" },
            { realLife: "Shout for shape p", inLean: "‹p›" },
            { realLife: "Nameless fact", inLean: "have : q := ..." }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Play With It",
            caption:
              "Shout ‹p› or ‹q› into the room! Click each requested shape below — Lean automatically scans your desk and grabs the matching proof even if you never named it!",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) (_ : p) (_ : q) : q ∧ p := ⟨‹q›, ‹p›⟩",
            leanCheck:
              "example (p q : Prop) (_ : p) (_ : q) : q ∧ p := ⟨‹q›, ‹p›⟩",
            funTip:
              "Type \\f< and \\f> in Lean for French quotes ‹p› — read it out loud as 'grab whichever proof of p is sitting on my desk!'",
            visual: {
              template: "adapter-socket",
              socketName: "Desk Shout-Out",
              socketSignature: "Write ‹T› to grab any matching proof on the desk",
              callExample: "⟨‹q›, ‹p›⟩",
              promptHint: "Click a shape to shout ‹...› and watch Lean grab it from your desk:",
              adapters: [
                {
                  id: "fq-q",
                  typeName: "‹q›",
                  instanceName: "Found (_ : q)",
                  behavior: "Spots the unnamed proof of q sitting on your desk right away!",
                  sampleResult: "Grabs q proof ✓",
                  available: true,
                  selected: true
                },
                {
                  id: "fq-p",
                  typeName: "‹p›",
                  instanceName: "Found (_ : p)",
                  behavior: "Spots the unnamed proof of p sitting on your desk right away!",
                  sampleResult: "Grabs p proof ✓",
                  available: true
                },
                {
                  id: "fq-r",
                  typeName: "‹r›",
                  instanceName: "Not on desk",
                  behavior: "No proof of r is on your desk yet — Lean alerts you immediately!",
                  sampleResult: "Not found yet!",
                  available: false
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Sticky-Note Chain",
            caption:
              "Click through the 3 sticky-note scenes! Each anonymous 'have : ...' drops a fresh sticky note named 'this' on top of your desk — ready for the very next line!",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  have : q := hpq ‹p›\n  have : r := hqr this\n  this",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  have : q := hpq ‹p›\n  have : r := hqr this\n  this",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "How this Tracks the Newest Sticky Note",
              scenes: [
                {
                  id: "sn1",
                  triggerLabel: "1. have : q",
                  contextItems: [
                    { name: "this", value: "q (new!)", visible: true, highlight: true },
                    { name: "hp", value: "p", visible: true }
                  ],
                  goalOrResult: "have : q := hpq ‹p›",
                  note: "Writing 'have : q' with NO name automatically calls the fresh sticky note 'this'!"
                },
                {
                  id: "sn2",
                  triggerLabel: "2. have : r",
                  contextItems: [
                    { name: "this", value: "r (updated!)", visible: true, highlight: true },
                    { name: "old this", value: "q (covered)", visible: false }
                  ],
                  goalOrResult: "have : r := hqr this",
                  note: "Feed the old sticky note 'this' (q) into hqr — now 'this' updates to r!"
                },
                {
                  id: "sn3",
                  triggerLabel: "3. Return this",
                  contextItems: [
                    { name: "this", value: "r ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "Done: this : r!",
                  note: "Hand in the top sticky note 'this' — zero throwaway h1/h2 names needed!"
                }
              ],
              initialScene: 0,
              hint: "Click each step to watch sticky note 'this' update automatically:"
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Combine show ... from with ‹q› and ‹p› so anyone reading your proof sees the exact shapes at a glance!",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p :=\n  show q ∧ p from ⟨‹q›, ‹p›⟩",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p :=\n  show q ∧ p from ⟨‹q›, ‹p›⟩",
            visual: {
              template: "adapter-socket",
              socketName: "Readable Proof",
              socketSignature: "show q ∧ p from ⟨‹q›, ‹p›⟩",
              callExample: "⟨‹q›, ‹p›⟩",
              promptHint: "Inspect how ‹q› and ‹p› resolve even when inputs are named hp/hq:",
              adapters: [
                {
                  id: "fqb1",
                  typeName: "‹q› → hq",
                  instanceName: "Matches q",
                  behavior: "Finds hq : q by its shape — still works even if you rename hq later!",
                  sampleResult: "hq : q",
                  available: true,
                  selected: true
                },
                {
                  id: "fqb2",
                  typeName: "‹p› → hp",
                  instanceName: "Matches p",
                  behavior: "Finds hp : p by its shape — self-documenting and rename-proof!",
                  sampleResult: "hp : p",
                  available: true
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compile-Time Dependency Injection By Type (‹p›) + Implicit this",
        takeaway:
          "French quotes ‹p› act like compile-time dependency injection by type (container.get<P>()), and anonymous have binds an implicit local variable this — making proofs immune to upstream hypothesis renaming!",
        analogy: {
          world: "Compile-Time DI Container By Type (‹p›)",
          setting:
            "Instead of coupling your proof to brittle parameter names h1, h2, h3, request dependencies by type with ‹p› and chain intermediate results through implicit this!",
          icon: "socket",
          bridge: [
            {
              realLife: "DI by type",
              inLean: "‹p›",
              familiar: "container.get<P>()"
            },
            {
              realLife: "Last temp var",
              inLean: "this",
              familiar: "Implicit prev result"
            },
            {
              realLife: "Refactor-safe",
              inLean: "(_ : p) + ‹p›",
              familiar: "Rename-proof code"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Interactive Socket",
            caption:
              "Resolve dependencies by type from the local scope container using ‹p› and ‹q›! Even if upstream parameter names change, ‹p› never breaks!",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) (_ : p) (_ : q) : q ∧ p := ⟨‹q›, ‹p›⟩",
            leanCheck:
              "example (p q : Prop) (_ : p) (_ : q) : q ∧ p := ⟨‹q›, ‹p›⟩",
            funTip:
              "Calling ‹p› is zero-runtime-cost dependency injection by type — renaming h1 to myHypothesis upstream NEVER breaks downstream lines!",
            visual: {
              template: "adapter-socket",
              socketName: "Type DI Lookup",
              socketSignature: "Resolve local proof by type signature ‹T›",
              callExample: "‹q›, ‹p›",
              promptHint: "Click a requested type to query the compile-time DI scope:",
              adapters: [
                {
                  id: "di-p",
                  typeName: "‹p›",
                  instanceName: "Scope has (_:p)",
                  behavior: "Injects the in-scope proof of p without referencing a variable name.",
                  sampleResult: "Resolved p ✓",
                  available: true,
                  selected: true
                },
                {
                  id: "di-q",
                  typeName: "‹q›",
                  instanceName: "Scope has (_:q)",
                  behavior: "Injects the in-scope proof of q — self-documenting at the call site!",
                  sampleResult: "Resolved q ✓",
                  available: true
                },
                {
                  id: "di-s",
                  typeName: "‹s›",
                  instanceName: "Unregistered",
                  behavior: "Compile error: no proof of s exists in the local scope.",
                  sampleResult: "Missing dep!",
                  available: false
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Scope Curtain",
            caption:
              "Watch anonymous have : q bind the implicit local variable this, letting you pipeline sequential proof steps without inventing temp1, temp2, temp3!",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  have : q := hpq hp\n  hqr this",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  have : q := hpq hp\n  hqr this",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "Implicit Local Variable this in Sequential Steps",
              scenes: [
                {
                  id: "do1",
                  triggerLabel: "Before have",
                  contextItems: [
                    { name: "hp", value: "p", visible: true },
                    { name: "hpq", value: "p → q", visible: true }
                  ],
                  goalOrResult: "Need r via q",
                  note: "Starting scope with hp : p and converters hpq, hqr."
                },
                {
                  id: "do2",
                  triggerLabel: "After have : q",
                  contextItems: [
                    { name: "this", value: "q", visible: true, highlight: true },
                    { name: "hqr", value: "q → r", visible: true }
                  ],
                  goalOrResult: "hqr this : r ✓",
                  note: "Anonymous have automatically names its result 'this' for immediate reuse!"
                }
              ],
              initialScene: 1,
              hint: "Toggle before vs after anonymous have : q:"
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP Bridge",
            caption:
              "Compare Spring/TypeScript dependency injection by type with Lean's ‹p› + this + show ... from.",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r := by\n  have : q := hpq hp\n  exact hqr this",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r := by\n  have : q := hpq hp\n  exact hqr this",
            visual: {
              template: "mental-bridge",
              fromLang: "DI Container / Fluent Chain",
              toLang: "Lean 4 ‹p› & this",
              fromCode: "const q = hpq(container.get<P>());\nreturn hqr(q);",
              toCode: "have : q := hpq ‹p›\nhqr this",
              mappings: [
                {
                  fromTerm: "container.get<P>()",
                  toTerm: "‹p›",
                  note: "Type-directed lookup in the local proof context at compile time.",
                  active: true
                },
                {
                  fromTerm: "Implicit previous result",
                  toTerm: "this",
                  note: "Auto-bound by anonymous have : q := ... in term and tactic modes.",
                  active: true
                },
                {
                  fromTerm: "Self-documenting return",
                  toTerm: "show q ∧ p from ...",
                  note: "States the exact target proposition inline for human readers."
                }
              ],
              insightBanner:
                "‹p› and this eliminate throwaway hypothesis names and make proofs read like clear prose."
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "‹p› Desugars to (by assumption : p) — Type-Directed Lookup",
        takeaway:
          "French quotes ‹p› are lightweight syntax sugar for (by assumption : p), searching the local typing context Γ by type, while anonymous have : q binds this cleanly.",
        analogy: {
          world: "Type-Directed Context Lookup Macro (‹p›)",
          setting:
            "Every ‹p› expands straight into (by assumption : p), letting you write concise, name-free, self-documenting proof pipelines.",
          icon: "socket",
          bridge: [
            {
              realLife: "Desugared macro",
              inLean: "‹p›",
              familiar: "(by assumption : p)"
            },
            {
              realLife: "Anon bind chain",
              inLean: "have : q; ... this",
              familiar: "Anonymous let-chain"
            },
            {
              realLife: "Wildcard binder",
              inLean: "(_ : p)",
              familiar: "No name needed"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Play With It",
            caption:
              "Click requested types (‹p›, ‹q›, ‹p → q›, or missing ‹r›) to see how (by assumption : T) searches the local context by unification!",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) (_ : p) (_ : p → q) : q := ‹p → q› ‹p›",
            leanCheck:
              "example (p q : Prop) (_ : p) (_ : p → q) : q := ‹p → q› ‹p›",
            funTip:
              "Look at ‹p → q› ‹p› — you can even pull an implication straight out of context by type and apply it immediately!",
            visual: {
              template: "adapter-socket",
              socketName: "by assumption",
              socketSignature: "‹T› ≡ (by assumption : T)",
              callExample: "‹p → q› ‹p›",
              promptHint: "Click a type to run (by assumption : T) against local context:",
              adapters: [
                {
                  id: "fa-p",
                  typeName: "‹p›",
                  instanceName: "Matches (_ : p)",
                  behavior: "Tactic assumption finds the anonymous hypothesis of type p.",
                  sampleResult: "by assumption ✓",
                  available: true,
                  selected: true
                },
                {
                  id: "fa-pq",
                  typeName: "‹p → q›",
                  instanceName: "Matches (_:p→q)",
                  behavior: "Even function types resolve cleanly via ‹p → q›!",
                  sampleResult: "Applies to ‹p›!",
                  available: true
                },
                {
                  id: "fa-r",
                  typeName: "‹r›",
                  instanceName: "No match in Γ",
                  behavior: "Tactic assumption fails cleanly when no hypothesis unifies with r.",
                  sampleResult: "Tactic failed",
                  available: false
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Chain Curtain",
            caption:
              "Trace a fully point-free anonymous pipeline: have : q := hpq ‹p› → have : r := hqr this → this!",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  have : q := hpq ‹p›\n  have : r := hqr this\n  this",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r :=\n  have : q := hpq ‹p›\n  have : r := hqr this\n  this",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "Anonymous Pipeline: ‹p› → this → this",
              scenes: [
                {
                  id: "fc1",
                  triggerLabel: "Step 1: ‹p›",
                  contextItems: [
                    { name: "hp", value: "p (found)", visible: true, highlight: true },
                    { name: "this", value: "q", visible: true }
                  ],
                  goalOrResult: "have : q := hpq ‹p›",
                  note: "‹p› resolves hp : p by type; anonymous have shadows this := q."
                },
                {
                  id: "fc2",
                  triggerLabel: "Step 2: hqr this",
                  contextItems: [
                    { name: "this", value: "r (shadowed)", visible: true, highlight: true }
                  ],
                  goalOrResult: "have : r := hqr this; this",
                  note: "Lexical shadowing cleanly rebinds this to r, closing the pipeline!"
                }
              ],
              initialScene: 0,
              hint: "Step through lexical shadowing of this across anonymous have bindings:"
            }
          },
          {
            id: "f3",
            stepBadge: "3. FP Bridge",
            caption:
              "Compare noisy manual hypothesis threading (h1, h2, h3) against self-documenting ‹p› + this pipelines.",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p :=\n  show q ∧ p from ⟨(by assumption : q), (by assumption : p)⟩",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p :=\n  show q ∧ p from ⟨(by assumption : q), (by assumption : p)⟩",
            visual: {
              template: "mental-bridge",
              fromLang: "Manual Binder Threading",
              toLang: "Lean 4 ‹p› & this",
              fromCode: "let hq := hpq hp\nlet hr := hqr hq\nhr",
              toCode: "have : q := hpq ‹p›\nhave : r := hqr this\nthis",
              mappings: [
                {
                  fromTerm: "(by assumption : p)",
                  toTerm: "‹p›",
                  note: "Exact macro expansion of Lean's French quote notation!",
                  active: true
                },
                {
                  fromTerm: "let h1 := ...; let h2 := ...",
                  toTerm: "have : q := ...; ... this",
                  note: "Avoids naming single-use intermediate facts.",
                  active: true
                },
                {
                  fromTerm: "Type annotation (e : T)",
                  toTerm: "show T from e",
                  note: "Annotates expected goal type cleanly in structured proofs."
                }
              ],
              insightBanner:
                "‹p› is pure syntactic sugar for (by assumption : p) — zero kernel complexity, huge readability win."
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Isabelle/Isar-Style this & Fact References (‹p›)",
        takeaway:
          "Lean brings Isabelle/Isar's celebrated structured proof ergonomics into dependent type theory: anonymous have binds this, show ... from annotates goals, and ‹p› mirrors Isar fact references!",
        analogy: {
          world: "Isar-Style Structured Context Socket (this & ‹p›)",
          setting:
            "Query local context Γ by proposition via ‹p› and chain deductions via this — enjoying full Isabelle/Isar readability inside Lean's term mode!",
          icon: "socket",
          bridge: [
            {
              realLife: "Isar this",
              inLean: "this",
              familiar: "Isabelle this"
            },
            {
              realLife: "Isar fact ref",
              inLean: "‹p›",
              familiar: "Isabelle fact ref"
            },
            {
              realLife: "Readable goal",
              inLean: "show q ∧ p from",
              familiar: "Isar show"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Context Socket",
            caption:
              "Query local context Γ by proposition using ‹p› and ‹q› — notice Lean's unused-variable linter even recognizes that ‹p› used hp : p (0 warnings)!",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p :=\n  show q ∧ p from ⟨‹q›, ‹p›⟩",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p :=\n  show q ∧ p from ⟨‹q›, ‹p›⟩",
            funTip:
              "Nice Lean 4 polish: referencing hp : p solely via ‹p› marks hp as used, triggering ZERO unused-variable linter warnings!",
            visual: {
              template: "adapter-socket",
              socketName: "Γ Context Find",
              socketSignature: "Search Γ for term unifying with T (‹T›)",
              callExample: "show q∧p from",
              promptHint: "Click a proposition to query local context Γ via ‹T›:",
              adapters: [
                {
                  id: "pa-q",
                  typeName: "‹q›",
                  instanceName: "Γ ∋ hq : q",
                  behavior: "Finds hq : q in Γ by unification and marks hq as used.",
                  sampleResult: "hq : q ✓",
                  available: true,
                  selected: true
                },
                {
                  id: "pa-p",
                  typeName: "‹p›",
                  instanceName: "Γ ∋ hp : p",
                  behavior: "Finds hp : p in Γ — works identically in term and tactic modes.",
                  sampleResult: "hp : p ✓",
                  available: true
                },
                {
                  id: "pa-f",
                  typeName: "‹False›",
                  instanceName: "Not in Γ",
                  behavior: "Unification finds no False inhabitant in Γ — fails immediately.",
                  sampleResult: "No assumption",
                  available: false
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Context Curtain",
            caption:
              "Step through an Isar-style structured chain in BOTH term mode and tactic mode: have : q := hpq ‹p› updates this : q, then have : r := hqr this updates this : r!",
            durationMs: 2800,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r := by\n  have : q := hpq ‹p›\n  have : r := hqr this\n  exact this",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hpq : p → q) (hqr : q → r) : r := by\n  have : q := hpq ‹p›\n  have : r := hqr this\n  exact this",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "Isar-Style Chaining With this & ‹p›",
              scenes: [
                {
                  id: "pc-1",
                  triggerLabel: "have : q := hpq ‹p›",
                  contextItems: [
                    { name: "this", value: "q", visible: true, highlight: true },
                    { name: "hqr", value: "q → r", visible: true }
                  ],
                  goalOrResult: "Γ updated with this : q",
                  note: "‹p› fetches hp : p; anonymous have binds this : q."
                },
                {
                  id: "pc-2",
                  triggerLabel: "have : r := hqr this",
                  contextItems: [
                    { name: "this", value: "r", visible: true, highlight: true }
                  ],
                  goalOrResult: "exact this closes ⊢ r ✓",
                  note: "Rebinds this : r and closes the goal cleanly!"
                }
              ],
              initialScene: 0,
              hint: "Step through Γ updates across the Isar-style deduction chain:"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Prover Bridge",
            caption:
              "Map Isabelle/Isar's iconic proof-language trio (have, this, show, fact reference) directly onto Lean 4.",
            durationMs: 2800,
            highlightCode:
              "example (p q : Prop) (_ : p) (_ : q) : q ∧ p := ⟨‹q›, ‹p›⟩",
            leanCheck:
              "example (p q : Prop) (_ : p) (_ : q) : q ∧ p := ⟨‹q›, ‹p›⟩",
            visual: {
              template: "mental-bridge",
              fromLang: "Isabelle / Isar",
              toLang: "Lean 4 Structured Proofs",
              fromCode: "have \"q\" using hp hpq by simp\nthen have \"r\" using hqr by simp\nthen show \"r\" .",
              toCode: "have : q := hpq ‹p›\nhave : r := hqr this\nshow r from this",
              mappings: [
                {
                  fromTerm: "Isar anonymous have",
                  toTerm: "have : q := ...",
                  note: "Automatically binds the local identifier this.",
                  active: true
                },
                {
                  fromTerm: "Isar fact reference",
                  toTerm: "‹p›  (by assumption : p)",
                  note: "Type-directed lookup by proposition text (typed with \\f< and \\f>).",
                  active: true
                },
                {
                  fromTerm: "Isar show",
                  toTerm: "show T from e",
                  note: "Explicitly documents the conclusion (and resolves def-eq target)."
                }
              ],
              insightBanner:
                "Lean 4 combines Isabelle/Isar's human-readable structured proof style with full dependent type theory."
            }
          }
        ]
      }
    }
  }
];
