import type { ParagraphExplanation } from "@lad/core";

/**
 * Deep & wide real-life analogy animations for TPIL4 Ch. 5–6 (Concepts #20–#32).
 *
 * Chapter 5 (Tactics/): #20–#26 (7 concepts)
 * Chapter 6 (Interacting-with-Lean/): #27–#32 (6 concepts)
 */
export const TPIL4_DEEP_CH5_6: ParagraphExplanation[] = [
  // ===========================================================================
  // #20 — Ch. 5: Tactics — apply vs exact
  // ===========================================================================
  {
    id: "tpil4-tactics-apply-vs-exact",
    conceptTag: "apply vs exact",
    summary:
      "apply works backward from your target by matching a rule's conclusion and spawning fresh subgoals for missing inputs; exact hands over the finished proof term immediately.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Tactics/",
      sectionId: "entering-tactic-mode",
      quoteExact:
        "The apply tactic applies an expression, viewed as denoting a function with zero or more arguments. It unifies the conclusion with the expression in the current goal",
      fallbackIndex: 5
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Recipe Checklist (apply) vs Plated Dish (exact)",
        takeaway:
          "Use apply when a helpful rule matches the ending you want and you still need to gather its ingredients; use exact when the finished proof dish is already sitting on your tray!",
        analogy: {
          world: "Chef's Recipe Checklist vs Plated Dish",
          setting:
            "Imagine cooking backward from the dinner order! Picking a recipe card (apply) replaces the main order with a short checklist of missing ingredients, while sliding out a completed plate (exact) closes the ticket on the spot.",
          icon: "kitchen",
          bridge: [
            { realLife: "Pick a recipe checklist", inLean: "apply And.intro" },
            { realLife: "Serve the finished plate", inLean: "exact hp" },
            { realLife: "Trace steps backward", inLean: "apply h2; apply h1" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Walk Backward With apply",
            caption:
              "Click through the quest! We need r, and rule h2 turns q into r. Using apply h2 works backward: instead of needing r, now we only need q, then p, and exact hp finishes!",
            durationMs: 3100,
            highlightCode:
              "example (p q r : Prop) (h1 : p → q) (h2 : q → r) (hp : p) : r := by\n  apply h2\n  apply h1\n  exact hp",
            leanCheck:
              "example (p q r : Prop) (h1 : p → q) (h2 : q → r) (hp : p) : r := by\n  apply h2\n  apply h1\n  exact hp",
            funTip:
              "Think of apply as asking: what would be enough to produce my goal? It walks backward one step at a time until your goal matches a clue you already hold!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "WORKING BACKWARD TO YOUR CLUE",
              scenes: [
                {
                  id: "ae-b1-s1",
                  triggerLabel: "Start: Goal r",
                  focusedExpr: "Need r",
                  contextItems: [
                    { name: "h2", value: "q → r", visible: true, highlight: true },
                    { name: "hp", value: "p", visible: true }
                  ],
                  goalOrResult: "Goal: r",
                  note: "We want r, and h2 promises to build r if we bring it q!"
                },
                {
                  id: "ae-b1-s2",
                  triggerLabel: "apply h2",
                  focusedExpr: "Goal shrinks to q",
                  contextItems: [
                    { name: "h1", value: "p → q", visible: true, highlight: true },
                    { name: "hp", value: "p", visible: true }
                  ],
                  goalOrResult: "New Goal: q",
                  note: "apply h2 matched the ending r and asked us for its ingredient q."
                },
                {
                  id: "ae-b1-s3",
                  triggerLabel: "apply h1; exact hp",
                  focusedExpr: "Goal p matches hp",
                  contextItems: [
                    { name: "hp", value: "p (exact match!)", visible: true, highlight: true }
                  ],
                  goalOrResult: "0 goals — Solved!",
                  note: "apply h1 shifts the goal to p, and exact hp hands over the finished clue!"
                }
              ],
              initialScene: 0,
              hint: "Click each step to watch the target step backward toward hp!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. One Order Into Two Tasks",
            caption:
              "Click along the kitchen counter! Calling apply And.intro on a paired goal p ∧ q turns one big order into two tidy mini-tasks — one for p and one for q.",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  apply And.intro\n  · exact hp\n  · exact hq",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  apply And.intro\n  · exact hp\n  · exact hq",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "RECIPE CHECKLIST FOR A PAIR",
              stations: [
                {
                  id: "ae-b2-1",
                  label: "apply",
                  item: "And.intro",
                  status: "ok",
                  note: "Matches goal p ∧ q and writes two checklist tickets: p and q."
                },
                {
                  id: "ae-b2-2",
                  label: "Ticket 1",
                  item: "exact hp",
                  status: "ok",
                  note: "Hands over clue hp to complete the p half of the meal!"
                },
                {
                  id: "ae-b2-3",
                  label: "Ticket 2",
                  item: "exact hq",
                  status: "ok",
                  note: "Hands over clue hq to complete the q half — order done!"
                }
              ],
              interactiveStep: 0,
              hint: "Click each kitchen station to watch apply spawn tasks and exact close them!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Serving Window Check",
            caption:
              "Test who gets past the serving window! exact refuses an unfinished recipe like And.intro with missing pieces, while exact And.intro hp hq passes right through.",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  fail_if_success exact And.intro\n  exact And.intro hp hq",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  fail_if_success exact And.intro\n  exact And.intro hp hq",
            visual: {
              template: "bouncer-gate",
              title: "SERVING WINDOW INSPECTION",
              gateRule: "exact demands a finished answer with zero missing pieces; apply accepts missing pieces as new tasks",
              scannerLabel: "Dish Inspector",
              visitors: [
                {
                  id: "ae-b3-v1",
                  name: "Finished dish",
                  badge: "exact ⟨hp,hq⟩",
                  pass: true,
                  verdict: "Served right away",
                  reason: "And.intro hp hq already has both pieces filled in, so exact closes the goal at once!"
                },
                {
                  id: "ae-b3-v2",
                  name: "Half-made meal",
                  badge: "Missing inputs",
                  pass: false,
                  verdict: "Turned back to kitchen",
                  reason: "exact And.intro is missing both p and q, so exact refuses it immediately!"
                },
                {
                  id: "ae-b3-v3",
                  name: "Checklist slip",
                  badge: "apply + 2 jobs",
                  pass: true,
                  verdict: "Split into 2 orders",
                  reason: "apply And.intro is happy to open two fresh sub-orders for p and q."
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Return-Type Matcher: apply Spawns Arg TODOs vs exact Returns Now",
        takeaway:
          "Think of apply f as matching a method's return type against the expected return value and generating parameter TODOs; exact e is a strict return e; that must typecheck completely right now.",
        analogy: {
          world: "Return-Type Matcher vs Direct Return",
          setting:
            "In a strongly typed IDE, choosing a helper whose return type matches your method signature leaves red squiggles only for its missing arguments (apply), whereas a final return statement (exact) must already supply every argument.",
          icon: "quest",
          bridge: [
            {
              realLife: "Match return type, spawn param TODOs",
              inLean: "apply f",
              familiar: "IDE Fill-Arguments quick-fix"
            },
            {
              realLife: "Complete return expression",
              inLean: "exact e",
              familiar: "return expr; (strict check)"
            },
            {
              realLife: "Chain helper with partial arg",
              inLean: "apply Nat.le_trans h1",
              familiar: "Backward call-graph step"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Backward Call-Graph Step",
            caption:
              "Click through the goal stack! Passing h1 : a ≤ b to apply Nat.le_trans matches return type a ≤ c and leaves only one parameter TODO: b ≤ c.",
            durationMs: 2900,
            highlightCode:
              "example (a b c : Nat) (h1 : a ≤ b) (h2 : b ≤ c) : a ≤ c := by\n  apply Nat.le_trans h1\n  exact h2",
            leanCheck:
              "example (a b c : Nat) (h1 : a ≤ b) (h2 : b ≤ c) : a ≤ c := by\n  apply Nat.le_trans h1\n  exact h2",
            funTip:
              "Use exact whenever you already have the full expression — Lean reports much crisper type-mismatch diagnostics on exact than on apply!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "PARTIAL HELPER CALL STACK",
              scenes: [
                {
                  id: "ae-o1-s1",
                  triggerLabel: "Start: a ≤ c",
                  focusedExpr: "return a ≤ c",
                  contextItems: [
                    { name: "h1", value: "a ≤ b", visible: true, highlight: true },
                    { name: "h2", value: "b ≤ c", visible: true }
                  ],
                  goalOrResult: "Expected return: a ≤ c",
                  note: "We need a proof of a ≤ c and hold two transitive links h1 and h2."
                },
                {
                  id: "ae-o1-s2",
                  triggerLabel: "apply Nat.le_trans h1",
                  focusedExpr: "TODO: b ≤ c",
                  contextItems: [
                    { name: "h1", value: "used (a ≤ b)", visible: true },
                    { name: "h2", value: "b ≤ c", visible: true, highlight: true }
                  ],
                  goalOrResult: "Remaining TODO: b ≤ c",
                  note: "Supplying h1 pinned the middle value b, leaving just one argument TODO!"
                },
                {
                  id: "ae-o1-s3",
                  triggerLabel: "exact h2",
                  focusedExpr: "return h2",
                  contextItems: [
                    { name: "h2", value: "b ≤ c (returned)", visible: true, highlight: true }
                  ],
                  goalOrResult: "Method verified — 0 TODOs",
                  note: "exact h2 supplies the final argument and finishes the method cleanly."
                }
              ],
              initialScene: 0,
              hint: "Click each stage to see how apply queues missing parameters!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Strict Return Gate",
            caption:
              "Inspect each candidate at the return-type verifier! exact rejects uncalled constructors (missing arguments), while apply happily turns missing parameters into subgoals.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  fail_if_success exact And.intro\n  apply And.intro\n  · exact hp\n  · exact hq",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  fail_if_success exact And.intro\n  apply And.intro\n  · exact hp\n  · exact hq",
            visual: {
              template: "bouncer-gate",
              title: "RETURN-TYPE VERIFIER GATE",
              gateRule: "exact enforces exact type equality now; apply strips trailing arrows into subgoal TODOs",
              scannerLabel: "Return Verifier",
              visitors: [
                {
                  id: "ae-o2-v1",
                  name: "exact ⟨hp,hq⟩",
                  badge: "Full return",
                  pass: true,
                  verdict: "Type-checked immediately",
                  reason: "The pair term already has exact type p ∧ q, closing the goal in one line."
                },
                {
                  id: "ae-o2-v2",
                  name: "Incomplete ret",
                  badge: "0 args given",
                  pass: false,
                  verdict: "Rejected missing params",
                  reason: "And.intro has function type p → q → p ∧ q, which does not match p ∧ q for exact."
                },
                {
                  id: "ae-o2-v3",
                  name: "apply And.intro",
                  badge: "Spawns 2 TODOs",
                  pass: true,
                  verdict: "Queued argument subgoals",
                  reason: "apply matches the final return type p ∧ q and opens separate subgoals for p and q."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. OOP to Lean Bridge",
            caption:
              "Compare how chaining backward calls with apply and closing with exact maps cleanly onto typed method signatures in TypeScript or Java.",
            durationMs: 2900,
            highlightCode:
              "example (p q r : Prop) (f : p → q) (g : q → r) (hp : p) : r := by\n  exact g (f hp)",
            leanCheck:
              "example (p q r : Prop) (f : p → q) (g : q → r) (hp : p) : r := by\n  exact g (f hp)",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java",
              toLang: "Lean 4 Tactics",
              fromCode: "function proveR(hp: P): R {\n  // TODO: supply Q for g(?)\n  return g(f(hp));\n}",
              toCode: "by\n  apply g     -- goal becomes Q\n  apply f     -- goal becomes P\n  exact hp    -- closes P!",
              mappings: [
                {
                  fromTerm: "Call g(TODO)",
                  toTerm: "apply g",
                  note: "Matches return type R and turns missing argument into new goal Q",
                  active: true
                },
                {
                  fromTerm: "return hp;",
                  toTerm: "exact hp",
                  note: "Verifies exact type match and finishes the branch immediately",
                  active: true
                },
                {
                  fromTerm: "return g(f(hp));",
                  toTerm: "exact g (f hp)",
                  note: "Skips intermediate tactic steps when the full term is already clear"
                }
              ],
              insightBanner: "apply works top-down from the return type; exact closes a branch with zero leftover holes!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Backward Metavariable Refinement (?g := f ?a ?b vs ?g := e)",
        takeaway:
          "Under the hood, apply f assigns the current goal metavariable ?g := f ?a ?b by unifying f's codomain with ?g's target type, while exact e checks e directly against the expected type with no new metavariables.",
        analogy: {
          world: "Backward Metavariable Refinement",
          setting:
            "Every tactic goal is a typed hole ?g : T. Applying a curried function f : A → B → T refines ?g to f ?a ?b and exposes ?a, ?b as new holes, whereas exact e fills ?g directly via bidirectional checking.",
          icon: "lens",
          bridge: [
            {
              realLife: "Refine goal metavariable",
              inLean: "apply f",
              familiar: "Backward unification (?g := f ?a ?b)"
            },
            {
              realLife: "Close hole directly",
              inLean: "exact e",
              familiar: "Bidirectional type-check"
            },
            {
              realLife: "Curried partial lemma feed",
              inLean: "apply Nat.le_trans h1",
              familiar: "Partial application"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Metavariable Refinement",
            caption:
              "Step through the proof state! Watch goal metavariable ?g : r refine backward into h2 ?q, then h2 (h1 ?p), and finally close with hp.",
            durationMs: 2900,
            highlightCode:
              "example (p q r : Prop) (h1 : p → q) (h2 : q → r) (hp : p) : r := by\n  apply h2\n  apply h1\n  exact hp",
            leanCheck:
              "example (p q r : Prop) (h1 : p → q) (h2 : q → r) (hp : p) : r := by\n  apply h2\n  apply h1\n  exact hp",
            funTip:
              "Watch out when an earlier argument is referenced by a later dependent type: apply skips creating a separate subgoal for an argument that can be solved by unification later!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "GOAL METAVARIABLE REFINEMENT",
              scenes: [
                {
                  id: "ae-f1-s1",
                  triggerLabel: "Start: ?g : r",
                  focusedExpr: "?g : r",
                  contextItems: [
                    { name: "h2", value: "q → r", visible: true, highlight: true },
                    { name: "h1", value: "p → q", visible: true }
                  ],
                  goalOrResult: "?g : r",
                  note: "Proof term so far is a single open metavariable ?g of type r."
                },
                {
                  id: "ae-f1-s2",
                  triggerLabel: "apply h2",
                  focusedExpr: "?g := h2 ?q",
                  contextItems: [
                    { name: "term", value: "h2 ?q", visible: true, highlight: true },
                    { name: "h1", value: "p → q", visible: true }
                  ],
                  goalOrResult: "?q : q",
                  note: "Unifying codomain r assigns ?g := h2 ?q and leaves ?q : q."
                },
                {
                  id: "ae-f1-s3",
                  triggerLabel: "apply h1; exact hp",
                  focusedExpr: "h2 (h1 hp)",
                  contextItems: [
                    { name: "term", value: "h2 (h1 hp)", visible: true, highlight: true }
                  ],
                  goalOrResult: "Closed term h2 (h1 hp)",
                  note: "Each tactic refined a hole until zero metavariables remained!"
                }
              ],
              initialScene: 0,
              hint: "Click each refinement to watch the underlying proof term assemble!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Curried Partial Lemma Feed",
            caption:
              "Drop different coins into the curried Nat.le_trans machine! Passing 0, 1, or 2 arguments changes how many subgoal holes apply opens.",
            durationMs: 2900,
            highlightCode:
              "example (a b c : Nat) (h1 : a ≤ b) (h2 : b ≤ c) : a ≤ c := by\n  apply Nat.le_trans h1\n  exact h2",
            leanCheck:
              "example (a b c : Nat) (h1 : a ≤ b) (h2 : b ≤ c) : a ≤ c := by\n  apply Nat.le_trans h1\n  exact h2",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "CURRIED LEMMA APPLICATION",
              machineLabel: "Nat.le_trans Machine",
              slots: [
                {
                  id: "ae-f2-s1",
                  coinLabel: "h1",
                  coinType: "a ≤ b",
                  outputLabel: "Goal b ≤ c",
                  outputType: "1 subgoal",
                  chuteShape: "ticket",
                  note: "Partially applying h1 resolves the implicit midpoint b, leaving one clean goal b ≤ c."
                },
                {
                  id: "ae-f2-s2",
                  coinLabel: "h1 h2",
                  coinType: "both",
                  outputLabel: "Closed a ≤ c",
                  outputType: "0 subgoals",
                  chuteShape: "gem",
                  note: "Supplying both proofs lets exact Nat.le_trans h1 h2 close the goal outright."
                },
                {
                  id: "ae-f2-s3",
                  coinLabel: "0 arg",
                  coinType: "none",
                  outputLabel: "a≤?b & ?b≤c",
                  outputType: "2 subgoals",
                  chuteShape: "box",
                  note: "Bare apply Nat.le_trans spawns an unresolved midpoint metavariable ?b across two subgoals."
                }
              ],
              activeSlot: 0,
              hint: "Click each coin to compare 0-arg, partial, and full application!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Inspecting Term Synthesis",
            caption:
              "Watch the partial proof term transform step by step from an open hole ?g into the final closed term And.intro hp hq.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  exact And.intro hp hq",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  exact And.intro hp hq",
            visual: {
              template: "rewrite-lens",
              title: "PROOF TERM CONSTRUCTION",
              goalBadge: "Goal: p ∧ q",
              steps: [
                {
                  id: "ae-f3-1",
                  actionLabel: "Open Goal",
                  ruleNote: "Goal begins as an unassigned metavariable ?g : p ∧ q.",
                  beforeExpr: "proof := ",
                  focusExpr: "?g",
                  afterExpr: " : p ∧ q",
                  status: "start",
                  selected: true
                },
                {
                  id: "ae-f3-2",
                  actionLabel: "apply And.intro",
                  ruleNote: "Refines ?g := And.intro ?left ?right, producing two subgoals.",
                  beforeExpr: "proof := And.intro ",
                  focusExpr: "?left ?right",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "ae-f3-3",
                  actionLabel: "exact hp; exact hq",
                  ruleNote: "Both holes close deterministically, yielding And.intro hp hq.",
                  beforeExpr: "proof := ",
                  focusExpr: "And.intro hp hq",
                  afterExpr: " : p ∧ q",
                  status: "proved"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Coq-Style apply vs exact & Tight Bidirectional Elaboration",
        takeaway:
          "Lean's apply matches Coq's apply/eapply by unifying conclusions and spawning subgoals for remaining premises, while exact elaborates strictly against the expected goal type with zero open metavariables.",
        analogy: {
          world: "Coq apply/exact Meets Lean Bidirectional Elaboration",
          setting:
            "Coming from Coq/Rocq or Isabelle, apply handles backward chaining (and even eapply-like metavariable synthesis when needed), while exact enforces tight expected-type propagation that catches mismatches right at the failing subterm.",
          icon: "quest",
          bridge: [
            {
              realLife: "Unify conclusion backward",
              inLean: "apply h",
              familiar: "Coq apply H / eapply H"
            },
            {
              realLife: "Strict expected-type check",
              inLean: "exact t",
              familiar: "Coq exact t"
            },
            {
              realLife: "Explicit subgoal holes",
              inLean: "refine ⟨?_, hq⟩",
              familiar: "Coq refine (conj _ Hq)"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Backward Chaining State",
            caption:
              "Step through the proof state! Just like Coq apply, Lean unifies the target conclusion and pushes non-dependent premises as ordered subgoals.",
            durationMs: 2900,
            highlightCode:
              "example (p q r : Prop) (h1 : p → q) (h2 : q → r) (hp : p) : r := by\n  apply h2\n  apply h1\n  exact hp",
            leanCheck:
              "example (p q r : Prop) (h1 : p → q) (h2 : q → r) (hp : p) : r := by\n  apply h2\n  apply h1\n  exact hp",
            funTip:
              "Unlike Coq's separate apply vs eapply, Lean's single apply already creates metavariable subgoals when intermediate variables like b in Nat.le_trans are not fixed by the conclusion!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "BACKWARD RESOLUTION STATE",
              scenes: [
                {
                  id: "ae-p1-s1",
                  triggerLabel: "Initial ⊢ r",
                  focusedExpr: "⊢ r",
                  contextItems: [
                    { name: "h1", value: "p → q", visible: true },
                    { name: "h2", value: "q → r", visible: true, highlight: true }
                  ],
                  goalOrResult: "⊢ r",
                  note: "Conclusion r unifies with codomain of h2 : q → r."
                },
                {
                  id: "ae-p1-s2",
                  triggerLabel: "apply h2; apply h1",
                  focusedExpr: "⊢ p",
                  contextItems: [
                    { name: "hp", value: "p", visible: true, highlight: true }
                  ],
                  goalOrResult: "⊢ p",
                  note: "Two backward applications peel off both implications cleanly."
                },
                {
                  id: "ae-p1-s3",
                  triggerLabel: "exact hp",
                  focusedExpr: "QED",
                  contextItems: [
                    { name: "proof", value: "h2 (h1 hp)", visible: true, highlight: true }
                  ],
                  goalOrResult: "No goals remaining",
                  note: "exact hp checks hp against expected type p and closes the goal."
                }
              ],
              initialScene: 0,
              hint: "Click each tactic step to inspect the sequent state!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. apply vs exact vs refine",
            caption:
              "Turn the dial across apply, exact, and refine to compare how each tactic handles trailing arguments, metavariables, and error localization.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  refine ⟨?_, hq⟩\n  exact hp",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  refine ⟨?_, hq⟩\n  exact hp",
            visual: {
              template: "dependent-dial",
              title: "BACKWARD TACTIC SPECTRUM",
              signature: "apply / exact / refine",
              inputParam: "Tactic form",
              cases: [
                {
                  id: "ae-p2-c1",
                  inputValue: "apply",
                  inputBadge: "Auto-holes",
                  resultingType: "Unify + subgoals",
                  sampleOutput: "apply h2",
                  note: "Inserts metavariables for all trailing arguments and opens non-dependent ones as goals.",
                  role: "prop",
                  selected: true
                },
                {
                  id: "ae-p2-c2",
                  inputValue: "exact",
                  inputBadge: "Zero holes",
                  resultingType: "Strict type chk",
                  sampleOutput: "exact hp",
                  note: "Elaborates term with target as expected type; fails if any subgoal remains open.",
                  role: "proof"
                },
                {
                  id: "ae-p2-c3",
                  inputValue: "refine",
                  inputBadge: "Manual ?_",
                  resultingType: "Term + ?_ holes",
                  sampleOutput: "refine ⟨?_,hq⟩",
                  note: "Like exact, except every explicit ?_ placeholder becomes a new subgoal.",
                  role: "type"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Subgoal Tape vs Closed Board",
            caption:
              "Toggle between the apply subgoal tape and the exact closed board to compare how partial vs complete proof terms behave in Lean.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  fail_if_success exact And.intro\n  apply And.intro\n  · exact hp\n  · exact hq",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  fail_if_success exact And.intro\n  apply And.intro\n  · exact hp\n  · exact hq",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "APPLY TAPE VS EXACT CLOSURE",
              subtitle: "Compare backward subgoal spawning against strict goal closure",
              toggleA: "apply (Subgoals)",
              toggleB: "exact (Close Goal)",
              items: [
                {
                  id: "ae-p3-i1",
                  label: "Unify target",
                  detail: "apply matches the conclusion of a lemma against the current goal and instantiates implicits.",
                  badge: "Backward",
                  active: true
                },
                {
                  id: "ae-p3-i2",
                  label: "Spawn arg hole",
                  detail: "Remaining non-dependent arguments become ordered subgoals; exact rejects missing arguments.",
                  badge: "Subgoals"
                },
                {
                  id: "ae-p3-i3",
                  label: "Exact match",
                  detail: "exact enforces bidirectional type checking directly on the goal, giving pinpoint diagnostics.",
                  badge: "Strict"
                }
              ],
              hint: "Toggle between apply and exact modes and inspect each behavior!"
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #21 — Ch. 5: Tactics — intro, revert, and generalize
  // ===========================================================================
  {
    id: "tpil4-tactics-intro-revert-generalize",
    conceptTag: "intro, revert & generalize",
    summary:
      "intro pulls assumptions from the goal onto your desk, revert pushes a variable AND every clue depending on it back into the goal, and generalize h : e = x abstracts a term while keeping an equality receipt.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Tactics/",
      sectionId: "basic-tactics",
      quoteExact:
        "But revert is even more clever, in that it will revert not only an element of the context but also all the subsequent elements of the context that depend on it.",
      fallbackIndex: 19
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Desk-to-Whiteboard Door (intro / revert) & Receipt Tag (generalize)",
        takeaway:
          "intro pulls clues from the whiteboard onto your desk, revert slides a variable AND every sticky note mentioning it back onto the whiteboard, and generalize h : 2 + 1 = x swaps in a fresh name without throwing away the receipt!",
        analogy: {
          world: "Desk-to-Whiteboard Sliding Door + Receipt Tag",
          setting:
            "Picture your clues sitting on a desk and your goal written on a whiteboard. intro pulls items down onto the desk; revert slides an item back up along with every note attached to it; generalize trades a messy chunk for a clean nickname plus a receipt tag.",
          icon: "curtain",
          bridge: [
            { realLife: "Pull clues onto desk", inLean: "intro hp hq" },
            { realLife: "Push back WITH linked notes", inLean: "revert x" },
            { realLife: "Swap name + keep receipt", inLean: "generalize h : 2 + 1 = x" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Slide Clues Back With revert",
            caption:
              "Click through the sliding door! Notice how clue h : x = 5 mentions x — so calling revert x automatically lifts BOTH x and h back up into the whiteboard goal together!",
            durationMs: 3100,
            highlightCode:
              "example (x : Nat) (h : x = 5) : x + 1 = 6 := by\n  revert x\n  intro y hy\n  rw [hy]",
            leanCheck:
              "example (x : Nat) (h : x = 5) : x + 1 = 6 := by\n  revert x\n  intro y hy\n  rw [hy]",
            funTip:
              "Whenever revert x moves a number back into the goal, every clue that mentions x rides along like a paperclip chain — nothing gets left behind dangling!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "DESK TO WHITEBOARD SLIDING DOOR",
              scenes: [
                {
                  id: "irg-b1-s1",
                  triggerLabel: "Start on Desk",
                  focusedExpr: "x and h on desk",
                  contextItems: [
                    { name: "x", value: "Nat", visible: true, highlight: true },
                    { name: "h", value: "x = 5 (linked)", visible: true, highlight: true }
                  ],
                  goalOrResult: "x + 1 = 6",
                  note: "Both x and the linked clue h : x = 5 start out on your desk."
                },
                {
                  id: "irg-b1-s2",
                  triggerLabel: "revert x",
                  focusedExpr: "Both slide up!",
                  contextItems: [
                    { name: "x", value: "moved to goal", visible: false },
                    { name: "h", value: "moved with x!", visible: false }
                  ],
                  goalOrResult: "∀ x, x = 5 → x + 1 = 6",
                  note: "revert x lifts x AND its linked clue h back onto the whiteboard together!"
                },
                {
                  id: "irg-b1-s3",
                  triggerLabel: "intro y hy; rw [hy]",
                  focusedExpr: "Fresh names y, hy",
                  contextItems: [
                    { name: "y", value: "Nat", visible: true },
                    { name: "hy", value: "y = 5", visible: true, highlight: true }
                  ],
                  goalOrResult: "5 + 1 = 6 (Solved!)",
                  note: "intro pulls them back down as y and hy, and rw [hy] finishes the math!"
                }
              ],
              initialScene: 0,
              hint: "Click each button to slide x and its linked clue across the door!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Always Keep the Receipt Tag",
            caption:
              "Toggle between forgetting the receipt and keeping h : 2 + 1 = x! Without the receipt, x = 3 is impossible to prove because we forgot what x stood for.",
            durationMs: 3000,
            highlightCode:
              "example : 2 + 1 = 3 := by\n  generalize h : 2 + 1 = x\n  fail_if_success rfl\n  rw [← h]",
            leanCheck:
              "example : 2 + 1 = 3 := by\n  generalize h : 2 + 1 = x\n  fail_if_success rfl\n  rw [← h]",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "GENERALIZE WITH A RECEIPT TAG",
              subtitle: "Compare throwing away what x stood for vs saving receipt h : 2 + 1 = x",
              toggleA: "Without Receipt",
              toggleB: "With Receipt h :",
              items: [
                {
                  id: "irg-b2-i1",
                  label: "Swap 2+1 → x",
                  detail: "Replacing 2 + 1 with a blank nickname x turns 2 + 1 = 3 into x = 3.",
                  badge: "Swap",
                  active: true
                },
                {
                  id: "irg-b2-i2",
                  label: "Keep h: 2+1=x",
                  detail: "Writing h : before 2 + 1 = x hands you a receipt remembering that x really came from 2 + 1!",
                  badge: "Receipt"
                },
                {
                  id: "irg-b2-i3",
                  label: "Replay rw [←h]",
                  detail: "Using rw [← h] trades x back for 2 + 1 so Lean sees 2 + 1 = 3 is true!",
                  badge: "Solved"
                }
              ],
              hint: "Toggle the two modes to see why receipt h rescues the proof!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Balance Before & After Receipt",
            caption:
              "Step across the balance scale! Watch x = 3 look unbalanced at first because x is a mystery, then snap level the moment receipt h trades x back into 2 + 1.",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) : p → q → p ∧ q := by\n  intro hp hq\n  exact ⟨hp, hq⟩",
            leanCheck:
              "example (p q : Prop) : p → q → p ∧ q := by\n  intro hp hq\n  exact ⟨hp, hq⟩",
            visual: {
              template: "balance-scale",
              title: "RECEIPT RESTORES THE BALANCE",
              leftPan: { label: "Left Side", expr: "2 + 1", badge: "Original" },
              rightPan: { label: "Right Side", expr: "3", badge: "Target" },
              initialTilt: "balanced",
              steps: [
                {
                  id: "irg-b3-1",
                  buttonLabel: "1. generalize h : 2+1 = x",
                  leftExpr: "x",
                  rightExpr: "3",
                  tilt: "left",
                  rule: "Saved h : 2 + 1 = x",
                  note: "Now left reads x, so plain rfl cannot match x with 3 yet — good thing we kept receipt h!"
                },
                {
                  id: "irg-b3-2",
                  buttonLabel: "2. rw [← h]",
                  leftExpr: "2 + 1",
                  rightExpr: "3",
                  tilt: "balanced",
                  rule: "2 + 1 = 3 by rfl",
                  note: "Receipt h swaps x back to 2 + 1, and both pans balance at 3!"
                }
              ],
              stamp: "Receipt Saved!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Parameter Binding (intro), Dependent Scope Hoisting (revert), & Variable Extraction (generalize)",
        takeaway:
          "intro binds lambda parameters into local scope, revert hoists a local variable along with every assertion referencing it back into the signature, and generalize h : e = k extracts a local variable with an equality invariant.",
        analogy: {
          world: "Parameter Binding, Scope Hoisting & Variable Extraction",
          setting:
            "Refactoring a function moves parameters in (intro), hoists a variable plus every dependent check out to strengthen an invariant (revert), or extracts a subexpression into a named variable while preserving an equality assertion (generalize h : ...).",
          icon: "curtain",
          bridge: [
            {
              realLife: "Bind function params",
              inLean: "intro x h",
              familiar: "function(x, h) { ... }"
            },
            {
              realLife: "Hoist var + dependent checks",
              inLean: "revert x",
              familiar: "Strengthen loop invariant"
            },
            {
              realLife: "Extract var + equality guard",
              inLean: "generalize h : e = k",
              familiar: "const k = e; assert(e === k)"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Dependent Scope Hoisting",
            caption:
              "Flip the scope curtain! Notice how hoisting x via revert x automatically moves h : x = 5 with it so no local variable holds a dangling reference to x.",
            durationMs: 2900,
            highlightCode:
              "example (x : Nat) (h : x = 5) : x + 1 = 6 := by\n  revert x\n  intro y hy\n  rw [hy]",
            leanCheck:
              "example (x : Nat) (h : x = 5) : x + 1 = 6 := by\n  revert x\n  intro y hy\n  rw [hy]",
            funTip:
              "Hoisting a variable with revert before running induction is the classic trick for getting a stronger induction hypothesis that works for every value!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "DEPENDENT SCOPE HOISTING",
              scenes: [
                {
                  id: "irg-o1-s1",
                  triggerLabel: "Local Scope",
                  contextItems: [
                    { name: "x", value: "Nat", visible: true, highlight: true },
                    { name: "h", value: "x = 5", visible: true, highlight: true }
                  ],
                  goalOrResult: "Goal: x + 1 = 6",
                  note: "Both x and dependent assertion h live in the local block."
                },
                {
                  id: "irg-o1-s2",
                  triggerLabel: "revert x",
                  contextItems: [
                    { name: "x", value: "hoisted", visible: false },
                    { name: "h", value: "hoisted too", visible: false }
                  ],
                  goalOrResult: "∀ x, x = 5 → x + 1 = 6",
                  note: "Hoisting x automatically pulls dependent h into the quantifier signature."
                },
                {
                  id: "irg-o1-s3",
                  triggerLabel: "intro y hy",
                  contextItems: [
                    { name: "y", value: "Nat", visible: true },
                    { name: "hy", value: "y = 5", visible: true, highlight: true }
                  ],
                  goalOrResult: "Goal: y + 1 = 6",
                  note: "Re-binding via intro renames cleanly to y and hy in local scope."
                }
              ],
              initialScene: 0,
              hint: "Click each scope state to watch dependent variables move together!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Extract Variable With Guard",
            caption:
              "Compare bare extraction against guarded extraction! Extracting 2 + 1 into k with generalize h : 2 + 1 = k preserves the equation so rewriting finishes f (2 + 1) = 4.",
            durationMs: 2900,
            highlightCode:
              "example (f : Nat → Nat) (hf : ∀ n, f n = n + 1) : f (2 + 1) = 4 := by\n  generalize h : 2 + 1 = k\n  rw [hf k, ← h]",
            leanCheck:
              "example (f : Nat → Nat) (hf : ∀ n, f n = n + 1) : f (2 + 1) = 4 := by\n  generalize h : 2 + 1 = k\n  rw [hf k, ← h]",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "EXTRACTION: BARE VS GUARDED",
              subtitle: "Extracting a subexpression into a fresh local variable k",
              toggleA: "Bare generalize",
              toggleB: "Guarded h : e = k",
              items: [
                {
                  id: "irg-o2-i1",
                  label: "Extract 2+1→k",
                  detail: "Substitutes every occurrence of 2 + 1 in the goal with a fresh variable k : Nat.",
                  badge: "Refactor",
                  active: true
                },
                {
                  id: "irg-o2-i2",
                  label: "Guard h:2+1=k",
                  detail: "Without h, k could be any Nat and f k = 4 is false; with h, k stays tied to 2 + 1.",
                  badge: "Invariant"
                },
                {
                  id: "irg-o2-i3",
                  label: "rw [hf k, ←h]",
                  detail: "Applies the spec hf k to get k + 1 = 4, then substitutes h back to close 2 + 1 + 1 = 4.",
                  badge: "Verified"
                }
              ],
              hint: "Toggle between bare and guarded extraction to see why h is essential!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Compare All Three Tactics",
            caption:
              "Spin the dial across intro, revert, and generalize h : to see how each reshapes local bindings and the target signature.",
            durationMs: 2900,
            highlightCode:
              "example (n m : Nat) (h : n = m) : m = n := by\n  revert h\n  intro hnm\n  exact hnm.symm",
            leanCheck:
              "example (n m : Nat) (h : n = m) : m = n := by\n  revert h\n  intro hnm\n  exact hnm.symm",
            visual: {
              template: "dependent-dial",
              title: "LOCAL BINDING OPERATIONS",
              signature: "intro / revert / generalize",
              inputParam: "Context op",
              cases: [
                {
                  id: "irg-o3-c1",
                  inputValue: "intro",
                  inputBadge: "Bind in",
                  resultingType: "Goal → Local var",
                  sampleOutput: "intro hp hq",
                  note: "Moves leading arrows or ∀ parameters from the goal into local scope.",
                  role: "value",
                  selected: true
                },
                {
                  id: "irg-o3-c2",
                  inputValue: "revert",
                  inputBadge: "Hoist out",
                  resultingType: "Local+deps → Goal",
                  sampleOutput: "revert x",
                  note: "Moves a local variable AND every dependent hypothesis back into the goal.",
                  role: "type"
                },
                {
                  id: "irg-o3-c3",
                  inputValue: "gen h :",
                  inputBadge: "Extract",
                  resultingType: "Expr → var + eq",
                  sampleOutput: "generalize h:",
                  note: "Abstracts a term into a fresh variable while recording an equality witness h.",
                  role: "proof"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Moving Dependent Telescopes Across the Turnstile (⊢)",
        takeaway:
          "intro and revert are exact inverses across the sequent turnstile ⊢ — moving dependent telescopes between the local context Γ and the Π-type goal — while generalize h : e = x performs equality-preserving abstraction.",
        analogy: {
          world: "Dependent Telescopes Across the Turnstile",
          setting:
            "A proof state Γ ⊢ T is a dependent telescope on the left of ⊢ and a Π-type on the right. intro shifts binders left across ⊢; revert shifts a variable and its entire dependent suffix right; generalize abstracts an expression while keeping a propositional witness.",
          icon: "curtain",
          bridge: [
            {
              realLife: "Shift binder left across ⊢",
              inLean: "intro",
              familiar: "λ-abstraction intro"
            },
            {
              realLife: "Abstract dependent suffix",
              inLean: "revert x",
              familiar: "Telescope right-shift"
            },
            {
              realLife: "Witnessed term abstraction",
              inLean: "generalize h : e = x",
              familiar: "Equality-preserving abstract"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Telescope Shift Across ⊢",
            caption:
              "Click through the sequent! Because h : x = 5 lies in the dependent suffix of x in Γ, revert x shifts the entire dependent telescope (x : Nat) (h : x = 5) across ⊢.",
            durationMs: 2900,
            highlightCode:
              "example (x : Nat) (h : x = 5) : x + 1 = 6 := by\n  revert x\n  intro y hy\n  rw [hy]",
            leanCheck:
              "example (x : Nat) (h : x = 5) : x + 1 = 6 := by\n  revert x\n  intro y hy\n  rw [hy]",
            funTip:
              "In dependent type theory, you cannot move x across ⊢ without also moving h : x = 5, otherwise Γ would become ill-typed with a free variable x!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "DEPENDENT TELESCOPE ACROSS ⊢",
              scenes: [
                {
                  id: "irg-f1-s1",
                  triggerLabel: "Γ = [x, h : x=5]",
                  focusedExpr: "x, h ⊢ x + 1 = 6",
                  contextItems: [
                    { name: "x", value: "Nat", visible: true, highlight: true },
                    { name: "h", value: "x = 5 (dep on x)", visible: true, highlight: true }
                  ],
                  goalOrResult: "⊢ x + 1 = 6",
                  note: "h depends on x in context Γ, forming a dependent suffix."
                },
                {
                  id: "irg-f1-s2",
                  triggerLabel: "revert x",
                  focusedExpr: "∅ ⊢ ∀ x, x=5 → ...",
                  contextItems: [
                    { name: "x", value: "right of ⊢", visible: false },
                    { name: "h", value: "right of ⊢", visible: false }
                  ],
                  goalOrResult: "⊢ ∀ x, x = 5 → x + 1 = 6",
                  note: "Both binders cross ⊢ together to keep the sequent well-typed!"
                },
                {
                  id: "irg-f1-s3",
                  triggerLabel: "intro y hy; rw [hy]",
                  focusedExpr: "Closed via rfl",
                  contextItems: [
                    { name: "y", value: "Nat", visible: true },
                    { name: "hy", value: "y = 5", visible: true, highlight: true }
                  ],
                  goalOrResult: "⊢ 5 + 1 = 6 (Solved)",
                  note: "Re-introducing binders produces α-renamed y, hy and rw [hy] finishes."
                }
              ],
              initialScene: 0,
              hint: "Click each step to watch the dependent telescope slide across ⊢!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Witnessed Abstraction Balance",
            caption:
              "Step the scale! generalize h : 2 + 1 = x replaces the redex 2 + 1 with an abstract variable x, blocking definitional reduction until rw [← h] restores it.",
            durationMs: 2900,
            highlightCode:
              "example : 2 + 1 = 3 := by\n  generalize h : 2 + 1 = x\n  fail_if_success rfl\n  rw [← h]",
            leanCheck:
              "example : 2 + 1 = 3 := by\n  generalize h : 2 + 1 = x\n  fail_if_success rfl\n  rw [← h]",
            visual: {
              template: "balance-scale",
              title: "ABSTRACTION VS PROPOSITIONAL EQ",
              leftPan: { label: "LHS Term", expr: "2 + 1", badge: "Reduces to 3" },
              rightPan: { label: "RHS Term", expr: "3", badge: "Value" },
              initialTilt: "balanced",
              steps: [
                {
                  id: "irg-f2-1",
                  buttonLabel: "generalize h : 2+1 = x",
                  leftExpr: "x",
                  rightExpr: "3",
                  tilt: "left",
                  rule: "x opaque; h : 2+1=x",
                  note: "Abstracting 2 + 1 into free variable x blocks rfl — only h remembers its value."
                },
                {
                  id: "irg-f2-2",
                  buttonLabel: "rw [← h]",
                  leftExpr: "2 + 1",
                  rightExpr: "3",
                  tilt: "balanced",
                  rule: "Restored + rfl",
                  note: "Rewriting backward along h restores 2 + 1 = 3, which closes by rfl."
                }
              ],
              stamp: "Witness Preserved"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Abstracting Inside f (2 + 1)",
            caption:
              "Trace how generalize h : 2 + 1 = k abstracts the argument of f, applies universal spec hf k, and transports back via ← h.",
            durationMs: 2900,
            highlightCode:
              "example (f : Nat → Nat) (hf : ∀ n, f n = n + 1) : f (2 + 1) = 4 := by\n  generalize h : 2 + 1 = k\n  rw [hf k, ← h]",
            leanCheck:
              "example (f : Nat → Nat) (hf : ∀ n, f n = n + 1) : f (2 + 1) = 4 := by\n  generalize h : 2 + 1 = k\n  rw [hf k, ← h]",
            visual: {
              template: "rewrite-lens",
              title: "GENERALIZE + SPEC REWRITE",
              goalBadge: "hf : ∀ n, f n = n + 1",
              steps: [
                {
                  id: "irg-f3-1",
                  actionLabel: "Start",
                  ruleNote: "Goal has compound argument 2 + 1 inside f.",
                  beforeExpr: "f (",
                  focusExpr: "2 + 1",
                  afterExpr: ") = 4",
                  status: "start",
                  selected: true
                },
                {
                  id: "irg-f3-2",
                  actionLabel: "generalize h : 2+1 = k",
                  ruleNote: "Replaces 2 + 1 by variable k and saves h : 2 + 1 = k.",
                  beforeExpr: "",
                  focusExpr: "f k",
                  afterExpr: " = 4",
                  status: "rewriting"
                },
                {
                  id: "irg-f3-3",
                  actionLabel: "rw [hf k, ← h]",
                  ruleNote: "Rewrites f k → k + 1 and k → 2 + 1, closing 2 + 1 + 1 = 4 by rfl!",
                  beforeExpr: "",
                  focusExpr: "(2 + 1) + 1 = 4",
                  afterExpr: " (rfl)",
                  status: "proved"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Coq intros / revert / remember vs Lean intro / revert / generalize h :",
        takeaway:
          "Lean's intro and revert mirror Coq's intros and dependent revert, while generalize h : e = x gives you Coq's remember e as x eqn:H so abstraction never turns a provable goal into an unprovable one.",
        analogy: {
          world: "Coq intros, revert, and remember eqn:H in Lean",
          setting:
            "Every proof engineer knows bare generalize can destroy provability by forgetting what the abstracted term equaled. Lean's generalize h : e = x matches Coq's remember ... eqn:H while revert automatically carries dependent hypotheses.",
          icon: "quest",
          bridge: [
            {
              realLife: "Introduce leading binders",
              inLean: "intro hp hq",
              familiar: "Coq intros Hp Hq"
            },
            {
              realLife: "Dependent context push",
              inLean: "revert x",
              familiar: "Coq revert x"
            },
            {
              realLife: "Keep equality equation",
              inLean: "generalize h : 2 + 1 = x",
              familiar: "Coq remember (2+1) as x eqn:H"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Dependent revert in Action",
            caption:
              "Click through the sequent! Just like Coq's revert x, Lean detects that h : x = 5 depends on x and moves both into the quantified goal cleanly.",
            durationMs: 2900,
            highlightCode:
              "example (x : Nat) (h : x = 5) : x + 1 = 6 := by\n  revert x\n  intro y hy\n  rw [hy]",
            leanCheck:
              "example (x : Nat) (h : x = 5) : x + 1 = 6 := by\n  revert x\n  intro y hy\n  rw [hy]",
            funTip:
              "Notice Lean's generalize puts the equality name BEFORE the colon (generalize h : e = x) — equivalent to Coq's remember e as x eqn:h!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "SEQUENT CONTEXT ROUND-TRIP",
              scenes: [
                {
                  id: "irg-p1-s1",
                  triggerLabel: "Before revert",
                  focusedExpr: "x : Nat, h : x = 5",
                  contextItems: [
                    { name: "x", value: "Nat", visible: true, highlight: true },
                    { name: "h", value: "x = 5", visible: true, highlight: true }
                  ],
                  goalOrResult: "⊢ x + 1 = 6",
                  note: "x is referenced by h; reverting x must carry h along."
                },
                {
                  id: "irg-p1-s2",
                  triggerLabel: "revert x",
                  focusedExpr: "⊢ ∀ x, x=5 → x+1=6",
                  contextItems: [
                    { name: "x", value: "quantified", visible: false },
                    { name: "h", value: "implication", visible: false }
                  ],
                  goalOrResult: "⊢ ∀ x, x = 5 → x + 1 = 6",
                  note: "Zero manual revert h needed — Lean reverts the entire dependent closure."
                },
                {
                  id: "irg-p1-s3",
                  triggerLabel: "intro y hy; rw [hy]",
                  focusedExpr: "QED",
                  contextItems: [
                    { name: "y", value: "Nat", visible: true },
                    { name: "hy", value: "y = 5", visible: true, highlight: true }
                  ],
                  goalOrResult: "Solved (0 goals)",
                  note: "Re-introducing with fresh names and rewriting finishes cleanly."
                }
              ],
              initialScene: 0,
              hint: "Click each step to watch dependent closure under revert!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Provability Guard Gate",
            caption:
              "Test bare generalize vs generalize h : at the provability gate! Bare generalization of 2 + 1 = 3 turns it into false goal ∀ x, x = 3, while saving h keeps provability intact.",
            durationMs: 2900,
            highlightCode:
              "example : 2 + 1 = 3 := by\n  generalize h : 2 + 1 = x\n  fail_if_success rfl\n  rw [← h]",
            leanCheck:
              "example : 2 + 1 = 3 := by\n  generalize h : 2 + 1 = x\n  fail_if_success rfl\n  rw [← h]",
            visual: {
              template: "bouncer-gate",
              title: "PROVABILITY PRESERVATION GATE",
              gateRule: "Abstraction must preserve enough information to still prove the goal",
              scannerLabel: "Goal Provability",
              visitors: [
                {
                  id: "irg-p2-v1",
                  name: "generalize h :",
                  badge: "Keeps 2+1=x",
                  pass: true,
                  verdict: "Equality witness saved",
                  reason: "Adding h : 2 + 1 = x retains the exact definition of x so rw [← h] closes x = 3."
                },
                {
                  id: "irg-p2-v2",
                  name: "Bare generalize",
                  badge: "No receipt eq",
                  pass: false,
                  verdict: "Goal became unprovable",
                  reason: "Bare generalize (2 + 1) = x yields x : Nat ⊢ x = 3, which is genuinely false for x = 0!"
                },
                {
                  id: "irg-p2-v3",
                  name: "revert x",
                  badge: "Carries hyps",
                  pass: true,
                  verdict: "Dependent closure intact",
                  reason: "Reverting x automatically carries dependent hypotheses so nothing is lost."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. Coq remember vs Lean generalize h :",
            caption:
              "Toggle between bare generalize and equation-preserving generalize h : to see how Lean streamlines Coq's generalize/remember split into one command.",
            durationMs: 2900,
            highlightCode:
              "example (n m : Nat) (h : n = m) : m = n := by\n  revert h\n  intro hnm\n  exact hnm.symm",
            leanCheck:
              "example (n m : Nat) (h : n = m) : m = n := by\n  revert h\n  intro hnm\n  exact hnm.symm",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "BARE VS EQUATION GENERALIZE",
              subtitle: "Comparing Lean's two generalize forms against Coq's generalize and remember",
              toggleA: "generalize e = x",
              toggleB: "generalize h : e = x",
              items: [
                {
                  id: "irg-p3-i1",
                  label: "Replace e → x",
                  detail: "Replaces occurrences of e in the goal with a fresh variable x (like Coq generalize).",
                  badge: "Abstract",
                  active: true
                },
                {
                  id: "irg-p3-i2",
                  label: "Bind h : e = x",
                  detail: "Adds hypothesis h : e = x to the context (matching Coq remember e as x eqn:h).",
                  badge: "Witness"
                },
                {
                  id: "irg-p3-i3",
                  label: "Safe induction",
                  detail: "Essential before induction on a non-variable index expression so constraints survive.",
                  badge: "Induction"
                }
              ],
              hint: "Toggle between the two forms to inspect when h : is required!"
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #22 — Ch. 5: Tactics — cases, constructor, and contradiction
  // ===========================================================================
  {
    id: "tpil4-tactics-cases-constructor-contradiction",
    conceptTag: "cases, constructor & contradiction",
    summary:
      "constructor packs a goal using its first matching builder, cases slices open a clue into all its possible shapes, and contradiction closes any branch containing an impossible clash.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Tactics/",
      sectionId: "more-tactics",
      quoteExact:
        "The cases tactic can be used to decompose any element of an inductively defined type; constructor always applies the first applicable constructor",
      fallbackIndex: 10
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Box-Packer (constructor), Box-Cutter (cases), & Fire Alarm (contradiction)",
        takeaway:
          "Use constructor to pack a goal box from the outside in, cases to slice open a clue box and inspect every possibility inside, and contradiction to pull the fire alarm whenever two clues clash!",
        analogy: {
          world: "Shipping Room: Box-Packer, Box-Cutter & Fire Alarm",
          setting:
            "Working in a shipping room, you pack outgoing goal boxes with constructor, slice open mystery incoming clue boxes with cases, and pull the red contradiction fire alarm whenever an impossible shipment like 0 = 1 lands on the table.",
          icon: "toybox",
          bridge: [
            { realLife: "Pack an outgoing goal box", inLean: "constructor" },
            { realLife: "Slice open an incoming clue", inLean: "cases h with" },
            { realLife: "Pull impossible clash alarm", inLean: "contradiction" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Pick the Right Shipping Tool",
            caption:
              "Try each peg in the shipping sorter! When your goal is a treasure hunt like ∃ n : Nat, n + 2 = 5, constructor packs the box for you and lets Lean guess n = 3 from the proof!",
            durationMs: 3100,
            highlightCode:
              "example : ∃ n : Nat, n + 2 = 5 := by\n  constructor\n  · exact (rfl : 3 + 2 = 5)",
            leanCheck:
              "example : ∃ n : Nat, n + 2 = 5 := by\n  constructor\n  · exact (rfl : 3 + 2 = 5)",
            funTip:
              "When constructor packs a treasure-hunt goal (∃ n, ...), you do not even have to name n up front — solving 3 + 2 = 5 by rfl fills the hidden number slot automatically!",
            visual: {
              template: "shape-sorter",
              slotTitle: "PACK A GOAL BOX",
              slotShape: "hex",
              slotType: "Goal: ∃ n, n+2=5",
              slotHint: "Which tool starts building a goal box from the outside?",
              role: "proof",
              promptHint: "Click each tool peg to test which one packs the goal!",
              pegs: [
                {
                  id: "ccc-b1-p1",
                  label: "constructor",
                  typeName: "Box-Packer",
                  fits: true,
                  reaction: "Click! constructor opens the ∃ box and sets up the slot for n + 2 = 5!",
                  selected: true
                },
                {
                  id: "ccc-b1-p2",
                  label: "cases",
                  typeName: "Box-Cutter",
                  fits: false,
                  reaction: "Bonk! cases cuts open a clue on your desk — it does not pack a goal!"
                },
                {
                  id: "ccc-b1-p3",
                  label: "contradiction",
                  typeName: "Fire Alarm",
                  fits: false,
                  reaction: "Bonk! Nothing impossible has clashed here, so the fire alarm stays quiet."
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Slice Open an Either-Or Clue",
            caption:
              "Click both branches of the box-cutter tree! Clue h : p ∨ q could hold either p on the left or q on the right — cases h splits your proof into both rooms so you handle each safely.",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) (h : p ∨ q) : q ∨ p := by\n  cases h with\n  | inl hp => exact Or.inr hp\n  | inr hq => exact Or.inl hq",
            leanCheck:
              "example (p q : Prop) (h : p ∨ q) : q ∨ p := by\n  cases h with\n  | inl hp => exact Or.inr hp\n  | inr hq => exact Or.inl hq",
            visual: {
              template: "inductive-tree",
              rootLabel: "cases h with",
              rootType: "h : p ∨ q",
              probe: {
                label: "Open inl hp",
                targetBranchIndex: 0
              },
              branches: [
                {
                  ctor: "inl hp",
                  payload: "Left ticket holds hp : p",
                  result: "exact Or.inr hp (flips to right!)",
                  active: true,
                  role: "proof"
                },
                {
                  ctor: "inr hq",
                  payload: "Right ticket holds hq : q",
                  result: "exact Or.inl hq (flips to left!)",
                  role: "value"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Pack a Pair + Pull Fire Alarm",
            caption:
              "Unlock both locks of the p ∧ q vault! constructor splits the vault into two doors: hp opens the first lock, and hp clashing with ¬ p triggers contradiction to blast the second lock open!",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) (hp : p) (hnp : ¬ p) : p ∧ q := by\n  constructor\n  · exact hp\n  · contradiction",
            leanCheck:
              "example (p q : Prop) (hp : p) (hnp : ¬ p) : p ∧ q := by\n  constructor\n  · exact hp\n  · contradiction",
            visual: {
              template: "lock-and-key",
              mode: "and-vault",
              lockTitle: "PACK BOTH SIDES OF p ∧ q",
              lockExpr: "p ∧ q (with hp : p and hnp : ¬ p)",
              keys: [
                {
                  id: "ccc-b3-k1",
                  label: "exact hp",
                  fitsLabel: "Solves left side p",
                  inserted: true,
                  role: "proof"
                },
                {
                  id: "ccc-b3-k2",
                  label: "contradiction",
                  fitsLabel: "Clash hp vs ¬p solves q!",
                  inserted: true,
                  role: "effect"
                }
              ],
              unlocked: true,
              stampText: "Vault Packed!",
              funCaption: "Click the keys to see constructor split p ∧ q and contradiction close the impossible side!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Target Builder (constructor), Exhaustive switch (cases), & Dead-Branch Guard (contradiction)",
        takeaway:
          "constructor invokes the first applicable builder for your goal type, cases h performs an exhaustive discriminated switch over a union value, and contradiction proves a branch is unreachable (like TypeScript assertNever).",
        analogy: {
          world: "Target Builder, Exhaustive Switch & Dead-Branch Detector",
          setting:
            "Just as OOP builders construct target shapes, discriminated switch statements unpack every union variant, and unreachable dead branches get discharged statically, Lean unifies all three into constructor, cases, and contradiction.",
          icon: "toybox",
          bridge: [
            {
              realLife: "Instantiate target shape",
              inLean: "constructor",
              familiar: "new Pair(left, right)"
            },
            {
              realLife: "Exhaustive variant switch",
              inLean: "cases h with | inl | inr",
              familiar: "TypeScript discriminated switch"
            },
            {
              realLife: "Prove branch unreachable",
              inLean: "contradiction",
              familiar: "assertNever(deadBranch)"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Target Shape Builder",
            caption:
              "Test the sorter! Calling constructor on p ∧ q picks And.intro automatically and spawns two member subgoals without you typing the constructor name.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  constructor\n  · exact hp\n  · exact hq",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  constructor\n  · exact hp\n  · exact hq",
            funTip:
              "Because constructor always picks the FIRST applicable constructor of a type, it works cleanly on single-constructor types like And, Iff, and Exists — for Or, prefer left or right when you want a specific branch!",
            visual: {
              template: "shape-sorter",
              slotTitle: "INSTANTIATE GOAL TYPE",
              slotShape: "diamond",
              slotType: "Target: p ∧ q",
              slotHint: "Match the tactic that builds a pair from its two fields",
              role: "type",
              promptHint: "Try each tactic peg against the target type p ∧ q!",
              pegs: [
                {
                  id: "ccc-o1-p1",
                  label: "constructor",
                  typeName: "And.intro",
                  fits: true,
                  reaction: "Fits! Auto-selects And.intro and spawns field subgoals p and q.",
                  selected: true
                },
                {
                  id: "ccc-o1-p2",
                  label: "cases h",
                  typeName: "Switch input",
                  fits: false,
                  reaction: "Mismatch! cases unpacks a hypothesis variable, not the return target."
                },
                {
                  id: "ccc-o1-p3",
                  label: "rfl",
                  typeName: "Equality check",
                  fits: false,
                  reaction: "Mismatch! rfl only closes reflexive equalities a = a."
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Exhaustive Union Switch",
            caption:
              "Inspect both switch arms! cases h with forces you to handle both inl and inr of p ∨ q — the compiler guarantees zero missing branches.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (h : p ∨ q) : q ∨ p := by\n  cases h with\n  | inl hp => exact Or.inr hp\n  | inr hq => exact Or.inl hq",
            leanCheck:
              "example (p q : Prop) (h : p ∨ q) : q ∨ p := by\n  cases h with\n  | inl hp => exact Or.inr hp\n  | inr hq => exact Or.inl hq",
            visual: {
              template: "inductive-tree",
              rootLabel: "switch (h : p ∨ q)",
              rootType: "Exhaustive cases",
              probe: {
                label: "Check inr arm",
                targetBranchIndex: 1
              },
              branches: [
                {
                  ctor: "| inl hp",
                  payload: "hp : p in scope",
                  result: "return Or.inr hp",
                  role: "type"
                },
                {
                  ctor: "| inr hq",
                  payload: "hq : q in scope",
                  result: "return Or.inl hq",
                  active: true,
                  role: "value"
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Dead-Branch Detector Gate",
            caption:
              "Test three local contexts at the dead-branch detector! contradiction closes branches with opposing hypotheses (hp and ¬p) or impossible equalities (0 = 1), but refuses consistent states.",
            durationMs: 2900,
            highlightCode:
              "example (h : (0 : Nat) = 1) : False := by\n  contradiction",
            leanCheck:
              "example (h : (0 : Nat) = 1) : False := by\n  contradiction",
            visual: {
              template: "bouncer-gate",
              title: "UNREACHABLE BRANCH SCANNER",
              gateRule: "contradiction discharges any goal once an inconsistent hypothesis exists in local scope",
              scannerLabel: "Dead-Code Gate",
              visitors: [
                {
                  id: "ccc-o3-v1",
                  name: "hp & hnp",
                  badge: "p vs ¬p",
                  pass: true,
                  verdict: "Clash closes dead branch",
                  reason: "Holding both hp : p and hnp : ¬ p proves False immediately, discharging any goal."
                },
                {
                  id: "ccc-o3-v2",
                  name: "h : 0 = 1",
                  badge: "Distinct ctors",
                  pass: true,
                  verdict: "Impossible equality caught",
                  reason: "Nat.zero and Nat.succ 0 are distinct constructors, so contradiction closes the path!"
                },
                {
                  id: "ccc-o3-v3",
                  name: "hp & hq",
                  badge: "Consistent",
                  pass: false,
                  verdict: "No inconsistency present",
                  reason: "p and q can both be true simultaneously, so contradiction cannot fire here."
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Uniform ADT Intro (constructor), Elimination (cases), & False.elim (contradiction)",
        takeaway:
          "Because logical connectives in Lean are ordinary inductive ADTs in Prop, constructor applies generic intro rules, cases eliminates both data and propositions uniformly, and contradiction automates absurd / False.elim.",
        analogy: {
          world: "Generic ADT Introduction, Elimination & Absurd Explosion",
          setting:
            "In Curry-Howard style, And is a product type, Or is Either, and False is Void. Lean's constructor, cases, and contradiction act uniformly across every inductive type and proposition.",
          icon: "lock",
          bridge: [
            {
              realLife: "First matching intro rule",
              inLean: "constructor",
              familiar: "ADT data constructor"
            },
            {
              realLife: "Uniform data/Prop elim",
              inLean: "cases h with",
              familiar: "Haskell case of Either"
            },
            {
              realLife: "Vacuous explosion",
              inLean: "contradiction",
              familiar: "absurd :: Void -> a"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Eliminating Or Like Either",
            caption:
              "Click both branches! Eliminating h : p ∨ q via cases mirrors pattern matching on Either p q in Haskell or OCaml, producing two subgoals with fresh payloads hp and hq.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (h : p ∨ q) : q ∨ p := by\n  cases h with\n  | inl hp => exact Or.inr hp\n  | inr hq => exact Or.inl hq",
            leanCheck:
              "example (p q : Prop) (h : p ∨ q) : q ∨ p := by\n  cases h with\n  | inl hp => exact Or.inr hp\n  | inr hq => exact Or.inl hq",
            funTip:
              "Notice cases works on inductive families, data types like Option and Nat, AND propositions like ∧, ∨, and ∃ — all through the exact same eliminator mechanism!",
            visual: {
              template: "inductive-tree",
              rootLabel: "cases (h : Or p q)",
              rootType: "Or.elim / pattern split",
              probe: {
                label: "Match inl",
                targetBranchIndex: 0
              },
              branches: [
                {
                  ctor: "Or.inl hp",
                  payload: "hp : p",
                  result: "Or.inr hp : q ∨ p",
                  active: true,
                  role: "prop"
                },
                {
                  ctor: "Or.inr hq",
                  payload: "hq : q",
                  result: "Or.inl hq : q ∨ p",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. First Applicable Constructor",
            caption:
              "Click the OR-door keys! On p ∨ q, constructor always tries the FIRST constructor (Or.inl) — perfect when you hold hp : p, while Or.inr is chosen explicitly with right.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (hp : p) : p ∨ q := by\n  constructor\n  exact hp",
            leanCheck:
              "example (p q : Prop) (hp : p) : p ∨ q := by\n  constructor\n  exact hp",
            visual: {
              template: "lock-and-key",
              mode: "or-door",
              lockTitle: "DISJUNCTION INTRO (Or.inl vs Or.inr)",
              lockExpr: "p ∨ q",
              keys: [
                {
                  id: "ccc-f2-k1",
                  label: "constructor (Or.inl)",
                  fitsLabel: "First ctor: prove p",
                  inserted: true,
                  role: "proof"
                },
                {
                  id: "ccc-f2-k2",
                  label: "right (Or.inr)",
                  fitsLabel: "Second ctor: prove q",
                  inserted: false,
                  role: "prop"
                }
              ],
              unlocked: true,
              stampText: "Or.inl hp!",
              funCaption: "Try both keys! constructor commits to the first constructor Or.inl automatically."
            }
          },
          {
            id: "f3",
            stepBadge: "3. Intro vs Elim vs Absurd Dial",
            caption:
              "Rotate the dial across constructor, cases, and contradiction to compare how Lean's core ADT tactics discharge introduction, elimination, and False.elim.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (hp : p) (hnp : ¬ p) : q := by\n  contradiction",
            leanCheck:
              "example (p q : Prop) (hp : p) (hnp : ¬ p) : q := by\n  contradiction",
            visual: {
              template: "dependent-dial",
              title: "ADT PROOF TACTIC TRIAD",
              signature: "constructor / cases / contradiction",
              inputParam: "Proof move",
              cases: [
                {
                  id: "ccc-f3-c1",
                  inputValue: "ctor",
                  inputBadge: "Intro",
                  resultingType: "First ctor rule",
                  sampleOutput: "And.intro/inl",
                  note: "Applies the first constructor whose return type unifies with the current goal.",
                  role: "type",
                  selected: true
                },
                {
                  id: "ccc-f3-c2",
                  inputValue: "cases",
                  inputBadge: "Elim",
                  resultingType: "Inductive split",
                  sampleOutput: "| inl | inr",
                  note: "Decomposes any inductive hypothesis into one named subgoal per constructor.",
                  role: "value"
                },
                {
                  id: "ccc-f3-c3",
                  inputValue: "contra",
                  inputBadge: "Absurd",
                  resultingType: "False.elim goal",
                  sampleOutput: "0=1 or p & ¬p",
                  note: "Scans the context for False, complementary p / ¬p, or clashing constructors like 0 = 1.",
                  role: "effect"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Unifying Coq split / eexists / destruct / discriminate in Lean 4",
        takeaway:
          "Lean's constructor subsumes Coq's split and eexists (spawning witness metavariables for ∃), cases h with replaces destruct H as [...], and contradiction combines Coq's contradiction and discriminate in one tactic.",
        analogy: {
          world: "Coq split, eexists, destruct & discriminate Unified",
          setting:
            "Instead of remembering separate tactics for conjunctions (split), existentials (eexists), case analysis (destruct), and constructor clashes (discriminate), Lean folds them into three uniform inductive tactics.",
          icon: "quest",
          bridge: [
            {
              realLife: "First applicable intro",
              inLean: "constructor",
              familiar: "Coq split / eexists"
            },
            {
              realLife: "Named inductive split",
              inLean: "cases h with | inl =>",
              familiar: "Coq destruct H as [Hp | Hq]"
            },
            {
              realLife: "Close absurd context",
              inLean: "contradiction",
              familiar: "Coq contradiction + discriminate"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Exists Witness Metavariable",
            caption:
              "Step through the quest! Calling constructor on ∃ n : Nat, n + 2 = 5 behaves like Coq eexists — it leaves witness ?w as a metavariable solved automatically by exact (rfl : 3 + 2 = 5)!",
            durationMs: 2900,
            highlightCode:
              "example : ∃ n : Nat, n + 2 = 5 := by\n  constructor\n  · exact (rfl : 3 + 2 = 5)",
            leanCheck:
              "example : ∃ n : Nat, n + 2 = 5 := by\n  constructor\n  · exact (rfl : 3 + 2 = 5)",
            funTip:
              "Watch the goal order on constructor for ∃: the body ?w + 2 = 5 comes first, and solving it unifies ?w := 3 automatically so the witness goal vanishes!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "CONSTRUCTOR AS COQ EEXISTS",
              scenes: [
                {
                  id: "ccc-p1-s1",
                  triggerLabel: "Start: ∃ n, n+2=5",
                  focusedExpr: "⊢ ∃ n, n + 2 = 5",
                  contextItems: [
                    { name: "Target", value: "Exists.intro ?w ?h", visible: true, highlight: true }
                  ],
                  goalOrResult: "⊢ ∃ n : Nat, n + 2 = 5",
                  note: "Exists has one constructor Exists.intro, which constructor selects automatically."
                },
                {
                  id: "ccc-p1-s2",
                  triggerLabel: "constructor",
                  focusedExpr: "Spawns ?w : Nat",
                  contextItems: [
                    { name: "?w", value: "Nat (unassigned)", visible: true, highlight: true }
                  ],
                  goalOrResult: "⊢ ?w + 2 = 5",
                  note: "Like Coq eexists, witness ?w stays deferred until unified by the proof term."
                },
                {
                  id: "ccc-p1-s3",
                  triggerLabel: "exact (rfl : 3+2=5)",
                  focusedExpr: "?w := 3 unified!",
                  contextItems: [
                    { name: "?w", value: "3 (solved!)", visible: true, highlight: true }
                  ],
                  goalOrResult: "No goals — QED",
                  note: "Unifying ?w + 2 = 5 with 3 + 2 = 5 instantiates ?w := 3 and closes both goals."
                }
              ],
              initialScene: 0,
              hint: "Click through to see constructor unify the existential witness!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Matching Coq Habits to Lean",
            caption:
              "Test each Lean tactic peg against the elimination slot! cases h with replaces positional Coq intro patterns with constructor-named branches immune to field reordering.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (h : p ∨ q) : q ∨ p := by\n  cases h with\n  | inl hp => exact Or.inr hp\n  | inr hq => exact Or.inl hq",
            leanCheck:
              "example (p q : Prop) (h : p ∨ q) : q ∨ p := by\n  cases h with\n  | inl hp => exact Or.inr hp\n  | inr hq => exact Or.inl hq",
            visual: {
              template: "shape-sorter",
              slotTitle: "NAMED CASE ELIMINATION",
              slotShape: "pill",
              slotType: "Destruct h : p ∨ q",
              slotHint: "Choose the Lean tactic giving constructor-tagged branches",
              role: "prop",
              promptHint: "Test each peg to see which eliminates an inductive hypothesis!",
              pegs: [
                {
                  id: "ccc-p2-p1",
                  label: "cases h with",
                  typeName: "Named branches",
                  fits: true,
                  reaction: "Exact fit! Tags branches | inl hp and | inr hq explicitly by constructor.",
                  selected: true
                },
                {
                  id: "ccc-p2-p2",
                  label: "constructor",
                  typeName: "Intro only",
                  fits: false,
                  reaction: "Wrong side of ⊢! constructor acts on the goal, not hypothesis h."
                },
                {
                  id: "ccc-p2-p3",
                  label: "contradiction",
                  typeName: "Absurd closer",
                  fits: false,
                  reaction: "No clash in context! h : p ∨ q is satisfiable, not contradictory."
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. What contradiction Detects",
            caption:
              "Inspect what triggers contradiction! It subsumes Coq's contradiction AND discriminate on 0 = 1, while refusing to auto-destruct a compound conjunction h : p ∧ ¬ p until you split it.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (h : p ∧ ¬ p) : q := by\n  fail_if_success contradiction\n  cases h\n  contradiction",
            leanCheck:
              "example (p q : Prop) (h : p ∧ ¬ p) : q := by\n  fail_if_success contradiction\n  cases h\n  contradiction",
            visual: {
              template: "bouncer-gate",
              title: "CONTRADICTION DETECTOR LIMITS",
              gateRule: "contradiction checks atomic context clashes and distinct constructors without unpacking ∧",
              scannerLabel: "Absurd Scanner",
              visitors: [
                {
                  id: "ccc-p3-v1",
                  name: "hp & hnp",
                  badge: "Split hyps",
                  pass: true,
                  verdict: "Discharged by complementary hyps",
                  reason: "Separate hypotheses hp : p and hnp : ¬ p trigger contradiction immediately."
                },
                {
                  id: "ccc-p3-v2",
                  name: "h : 0 = 1",
                  badge: "Ctor clash",
                  pass: true,
                  verdict: "Discharged like discriminate",
                  reason: "Zero and succ differ at head constructor, so contradiction closes it directly."
                },
                {
                  id: "ccc-p3-v3",
                  name: "h : p ∧ ¬p",
                  badge: "Packed pair",
                  pass: false,
                  verdict: "Needs cases h first",
                  reason: "contradiction does not split conjunctions — run cases h first, then contradiction fires!"
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #23 — Ch. 5: Tactics — Structuring Proofs: · Bullets, have, let, show
  // ===========================================================================
  {
    id: "tpil4-tactics-structuring-bullets-have-let",
    conceptTag: "Bullets (·), have vs let",
    summary:
      "Focus bullets (·) shine a spotlight on one subgoal at a time, terms and by-blocks mix freely, and let keeps a local definition transparent while have seals it behind its type.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Tactics/",
      sectionId: "structuring-tactic-proofs",
      quoteExact:
        "One thing that is nice about Lean's proof-writing syntax is that it is possible to mix term-style and tactic-style proofs, and pass between the two freely.",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Stage Spotlight Bullets (·) & Clear Sticky Note (let) vs Sealed Memo (have)",
        takeaway:
          "Use a bullet dot (·) to put one subgoal under a bright stage spotlight until it is solved, and remember the golden rule: let is a clear sticky note Lean can read right through, while have is a sealed envelope showing only the type on the outside!",
        analogy: {
          world: "Stage Spotlight Bullets + Clear Sticky Note vs Sealed Memo",
          setting:
            "Organizing a multi-part proof is like running a neat stage show: each bullet (·) spotlights one task alone, let sticks a transparent note where everyone sees y is 2 + 2, and have hands you a sealed envelope stamped Nat that hides the math inside.",
          icon: "notebook",
          bridge: [
            { realLife: "Spotlight one subgoal", inLean: "· exact hp" },
            { realLife: "See-through sticky note", inLean: "let y := 2 + 2" },
            { realLife: "Sealed fact envelope", inLean: "have hq : q := h1 hp" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Spotlight One Goal With ·",
            caption:
              "Click through the spotlight! After constructor creates two goals (p and q), each bullet dot · hides the other goal so you finish one job cleanly before moving on.",
            durationMs: 3100,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  constructor\n  · exact hp\n  · exact hq",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  constructor\n  · exact hp\n  · exact hq",
            funTip:
              "Type the middle focus dot · with \\. — if a bullet block finishes without solving its spotlighted goal, Lean immediately underlines that exact dot so bugs never spill into the next section!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "STAGE SPOTLIGHT BULLETS (·)",
              scenes: [
                {
                  id: "sbh-b1-s1",
                  triggerLabel: "After constructor",
                  focusedExpr: "2 goals waiting",
                  contextItems: [
                    { name: "Goal 1", value: "p (waiting)", visible: true, highlight: true },
                    { name: "Goal 2", value: "q (waiting)", visible: true }
                  ],
                  goalOrResult: "2 open goals: p, q",
                  note: "Two subgoals sit on stage together — bullets let us handle them one by one!"
                },
                {
                  id: "sbh-b1-s2",
                  triggerLabel: "· exact hp",
                  focusedExpr: "Spotlight on Goal 1",
                  contextItems: [
                    { name: "Goal 1", value: "p (solved by hp!)", visible: true, highlight: true },
                    { name: "Goal 2", value: "dimmed backstage", visible: false }
                  ],
                  goalOrResult: "Bullet 1 complete!",
                  note: "The first dot focuses strictly on p and checks that p is completely finished."
                },
                {
                  id: "sbh-b1-s3",
                  triggerLabel: "· exact hq",
                  focusedExpr: "Spotlight on Goal 2",
                  contextItems: [
                    { name: "Goal 2", value: "q (solved by hq!)", visible: true, highlight: true }
                  ],
                  goalOrResult: "All goals solved!",
                  note: "The second dot spotlights q, closes it with exact hq, and ends the show!"
                }
              ],
              initialScene: 0,
              hint: "Click each bullet to move the stage spotlight from goal 1 to goal 2!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Clear Sticky Note vs Sealed Memo",
            caption:
              "Toggle between have and let! With let y := 2 + 2, Lean still sees y equals 4; with have y : Nat := 2 + 2, Lean only keeps the outer label y : Nat and seals away 2 + 2!",
            durationMs: 3000,
            highlightCode:
              "example : True := by\n  have y : Nat := 2 + 2\n  have _check : y = y := rfl\n  fail_if_success (have _bad : y = 4 := rfl)\n  trivial",
            leanCheck:
              "example : True := by\n  have y : Nat := 2 + 2\n  have _check : y = y := rfl\n  fail_if_success (have _bad : y = 4 := rfl)\n  trivial",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "SEALED HAVE VS CLEAR LET",
              subtitle: "Compare what Lean remembers after have vs let",
              toggleA: "have (Sealed Memo)",
              toggleB: "let (Clear Sticky)",
              items: [
                {
                  id: "sbh-b2-i1",
                  label: "have y : Nat",
                  detail: "Seals the value inside! Lean remembers y is a Nat, so y = y works, but y = 4 by rfl fails.",
                  badge: "Sealed",
                  active: true
                },
                {
                  id: "sbh-b2-i2",
                  label: "let y := 2+2",
                  detail: "Keeps the recipe visible! Lean reads straight through y and accepts y = 4 by rfl.",
                  badge: "Visible"
                },
                {
                  id: "sbh-b2-i3",
                  label: "Mix term + by",
                  detail: "You can drop ⟨by assumption, by exact hq⟩ right inside a normal formula anytime!",
                  badge: "Mixable"
                }
              ],
              hint: "Toggle the two views to compare sealed have against transparent let!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Weigh let on the Scale",
            caption:
              "Step the balance scale! Because let y := 2 + 2 stays transparent, Lean peeks inside y and balances y against 4 immediately with rfl.",
            durationMs: 3000,
            highlightCode:
              "example : ∃ x : Nat, x = 4 := by\n  let y := 2 + 2\n  exact ⟨y, rfl⟩",
            leanCheck:
              "example : ∃ x : Nat, x = 4 := by\n  let y := 2 + 2\n  exact ⟨y, rfl⟩",
            visual: {
              template: "balance-scale",
              title: "TRANSPARENT LET BALANCES RFL",
              leftPan: { label: "Left Pan", expr: "y", badge: "let y := 2+2" },
              rightPan: { label: "Right Pan", expr: "4", badge: "Goal RHS" },
              initialTilt: "left",
              steps: [
                {
                  id: "sbh-b3-1",
                  buttonLabel: "Peek inside let y",
                  leftExpr: "2 + 2",
                  rightExpr: "4",
                  tilt: "balanced",
                  rule: "let exposes 2 + 2",
                  note: "Because let kept the recipe readable, Lean unfolds y right to 2 + 2!"
                },
                {
                  id: "sbh-b3-2",
                  buttonLabel: "Close with ⟨y, rfl⟩",
                  leftExpr: "4",
                  rightExpr: "4",
                  tilt: "balanced",
                  rule: "exact ⟨y, rfl⟩",
                  note: "Both pans equal 4, so rfl proves y = 4 in one snap!"
                }
              ],
              stamp: "Clear Note = 4!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Scoped Sub-Task Blocks (· / {}), Local Helper Assertions (have), & Inline Constants (let)",
        takeaway:
          "Bullets · and braces { ... } create isolated subgoal blocks just like curly-brace scopes in Java or TypeScript, while let acts like a compile-time inline constant and have acts like a local typed variable whose initializer is abstracted away.",
        analogy: {
          world: "Scoped Blocks, Inline Constants & Local Assertions",
          setting:
            "Structuring a clean proof mirrors writing maintainable code: isolate sub-tasks in { ... } or · blocks, bind inline constants with let when callers need the exact value, and extract intermediate helper assertions with have.",
          icon: "curtain",
          bridge: [
            {
              realLife: "Scoped subgoal block",
              inLean: "· ... / { ... }",
              familiar: "Curly-brace block { ... }"
            },
            {
              realLife: "Inline constant alias",
              inLean: "let y := 2 + 2",
              familiar: "Compile-time const macro"
            },
            {
              realLife: "Abstracted helper fact",
              inLean: "have hq : q := h1 hp",
              familiar: "const hq: Q = step1(hp);"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Curly-Brace Subgoal Scopes",
            caption:
              "Flip the scope curtain! Just like { ... } blocks in TypeScript or Java, braces focus a single subgoal and enforce that it closes completely before leaving the block.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := by\n  constructor\n  { exact hq }\n  { exact hp }",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : q ∧ p := by\n  constructor\n  { exact hq }\n  { exact hp }",
            funTip:
              "Mix term mode and tactic mode freely: ⟨by assumption, by exact hq⟩ embeds mini by-blocks right inside an ordinary tuple literal!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "SCOPED SUBGOAL BLOCKS { ... }",
              scenes: [
                {
                  id: "sbh-o1-s1",
                  triggerLabel: "Before Braces",
                  contextItems: [
                    { name: "Goal 1", value: "q", visible: true, highlight: true },
                    { name: "Goal 2", value: "p", visible: true }
                  ],
                  goalOrResult: "2 open goals: q, p",
                  note: "constructor leaves two sibling subgoals in the queue."
                },
                {
                  id: "sbh-o1-s2",
                  triggerLabel: "{ exact hq }",
                  contextItems: [
                    { name: "Goal 1", value: "q (closed)", visible: true, highlight: true },
                    { name: "Goal 2", value: "isolated out", visible: false }
                  ],
                  goalOrResult: "Block 1 verified",
                  note: "Braces isolate Goal 1 so an unfinished tactic throws an error right at the closing }."
                },
                {
                  id: "sbh-o1-s3",
                  triggerLabel: "{ exact hp }",
                  contextItems: [
                    { name: "Goal 2", value: "p (closed)", visible: true, highlight: true }
                  ],
                  goalOrResult: "All blocks verified",
                  note: "Second block solves p cleanly — zero stray goals left."
                }
              ],
              initialScene: 0,
              hint: "Click each block to see curly-brace goal isolation!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Inline const (let) vs Typed Helper (have)",
            caption:
              "Toggle between have and let! Use have hq : q := h1 hp for proof steps (where you only care about the type q), and let y := 2 + 2 for data aliases whose value must stay unfolded.",
            durationMs: 2900,
            highlightCode:
              "example (p q r : Prop) (h1 : p → q) (h2 : q → r) (hp : p) : r := by\n  have hq : q := h1 hp\n  show r\n  exact h2 hq",
            leanCheck:
              "example (p q r : Prop) (h1 : p → q) (h2 : q → r) (hp : p) : r := by\n  have hq : q := h1 hp\n  show r\n  exact h2 hq",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "HAVE ASSERTION VS LET CONST",
              subtitle: "Choose have for proof steps and let for transparent data aliases",
              toggleA: "have (Type Only)",
              toggleB: "let (Keep Value)",
              items: [
                {
                  id: "sbh-o2-i1",
                  label: "have hq : q",
                  detail: "Stores an intermediate proven fact hq of type q — ideal for readable multi-step proofs.",
                  badge: "Helper",
                  active: true
                },
                {
                  id: "sbh-o2-i2",
                  label: "let y := 2+2",
                  detail: "Keeps the initializer 2 + 2 attached so downstream checks evaluate y to 4.",
                  badge: "Inline"
                },
                {
                  id: "sbh-o2-i3",
                  label: "show r",
                  detail: "Explicitly documents (or definitionally reformats) the current expected target r.",
                  badge: "Readable"
                }
              ],
              hint: "Toggle between have and let to compare value retention!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Structuring Syntax Dial",
            caption:
              "Turn the dial across bullets, braces, show, and inline by-blocks to see how cleanly term code and tactic scripts compose.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q :=\n  ⟨by assumption, by exact hq⟩",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q :=\n  ⟨by assumption, by exact hq⟩",
            visual: {
              template: "dependent-dial",
              title: "PROOF STRUCTURING TOOLKIT",
              signature: "· / { } / show / ⟨by, by⟩",
              inputParam: "Structure tool",
              cases: [
                {
                  id: "sbh-o3-c1",
                  inputValue: "· dot",
                  inputBadge: "Indent",
                  resultingType: "Focused subgoal",
                  sampleOutput: "· exact hp",
                  note: "Indentation-scoped focus bullet that must close the first goal cleanly.",
                  role: "type",
                  selected: true
                },
                {
                  id: "sbh-o3-c2",
                  inputValue: "{ ... }",
                  inputBadge: "Braces",
                  resultingType: "Delimited block",
                  sampleOutput: "{ exact hq }",
                  note: "Explicit curly-brace focus scope for single-line or nested subgoals.",
                  role: "value"
                },
                {
                  id: "sbh-o3-c3",
                  inputValue: "show T",
                  inputBadge: "Restate",
                  resultingType: "Def-eq goal view",
                  sampleOutput: "show r",
                  note: "Restates the current goal as any definitionally equal type for clarity.",
                  role: "prop"
                },
                {
                  id: "sbh-o3-c4",
                  inputValue: "⟨by,by⟩",
                  inputBadge: "Hybrid",
                  resultingType: "Tactics in term",
                  sampleOutput: "⟨by ..., by ...⟩",
                  note: "Embeds by tactic blocks directly inside an ordinary constructor expression.",
                  role: "proof"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Free Term/Tactic Interleaving & ζ-Transparent let vs Opaque β-have",
        takeaway:
          "In Lean's kernel, let y := e produces a ζ-reducible let-expression whose body stays unfolded during definitional equality, whereas have y : T := e elaborates as an applied lambda (fun y : T => ...) e that hides e behind type T.",
        analogy: {
          world: "ζ-Transparent let vs β-Abstracted have + Hybrid Terms",
          setting:
            "Every tactic script merely builds a kernel term, so terms and by-blocks interleave effortlessly. The subtle kernel split: let preserves a local definition for ζ-reduction, whereas have abstracts the variable so only its type survives.",
          icon: "scale",
          bridge: [
            {
              realLife: "Embed tactics inside terms",
              inLean: "⟨by assumption, by exact hq⟩",
              familiar: "Typed expression holes"
            },
            {
              realLife: "ζ-reducible binding",
              inLean: "let y := 2 + 2",
              familiar: "Transparent local def (letE)"
            },
            {
              realLife: "Opaque β-abstracted binding",
              inLean: "have y : Nat := 2 + 2",
              familiar: "(fun y => body) (2 + 2)"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. ζ-Reduction vs β-Abstraction",
            caption:
              "Toggle between β-opaque have and ζ-transparent let! Calling dsimp [y] reduces a let-bound y directly to 2 + 2, whereas have abstracts y into a free variable of type Nat.",
            durationMs: 2900,
            highlightCode:
              "example : let y := 2 + 2; y = 4 := by\n  intro y\n  dsimp [y]",
            leanCheck:
              "example : let y := 2 + 2; y = 4 := by\n  intro y\n  dsimp [y]",
            funTip:
              "Because propositions have proof irrelevance, hiding the proof term with have costs nothing for Prop — but for data like Nat, reach for let whenever downstream tactics need the value!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "OPAQUE HAVE VS ζ-REDUCIBLE LET",
              subtitle: "Compare kernel representation of have (lambda application) vs let (letE)",
              toggleA: "have (β-abstract)",
              toggleB: "let (ζ-transparent)",
              items: [
                {
                  id: "sbh-f1-i1",
                  label: "have y : Nat",
                  detail: "Elaborates to (fun y : Nat => ...) (2 + 2): inside the body, y has no definition.",
                  badge: "Opaque",
                  active: true
                },
                {
                  id: "sbh-f1-i2",
                  label: "let y := 2+2",
                  detail: "Elaborates to let y := 2 + 2 in ...: ζ-reduction and dsimp [y] unfold y to 2 + 2.",
                  badge: "ζ-red"
                },
                {
                  id: "sbh-f1-i3",
                  label: "Prop irrelev.",
                  detail: "For Prop hypotheses, all proofs are def-eq anyway, so have is clean and idiomatic.",
                  badge: "Prop"
                }
              ],
              hint: "Toggle between β-abstracted have and ζ-transparent let!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Definitional Equality Contrast",
            caption:
              "Step the scale! Watch y = 4 fail rfl under have y : Nat := 2 + 2 because y is opaque, then snap balanced under let y := 2 + 2 because ζ-reduction sees 2 + 2.",
            durationMs: 2900,
            highlightCode:
              "example : True := by\n  have y : Nat := 2 + 2\n  fail_if_success (have _bad : y = 4 := rfl)\n  let z := 2 + 2\n  have _ok : z = 4 := rfl\n  trivial",
            leanCheck:
              "example : True := by\n  have y : Nat := 2 + 2\n  fail_if_success (have _bad : y = 4 := rfl)\n  let z := 2 + 2\n  have _ok : z = 4 := rfl\n  trivial",
            visual: {
              template: "balance-scale",
              title: "DEFINITIONAL EQUALITY: HAVE VS LET",
              leftPan: { label: "Local Binding", expr: "y (have)", badge: "Opaque Nat" },
              rightPan: { label: "Target", expr: "4", badge: "Literal" },
              initialTilt: "left",
              steps: [
                {
                  id: "sbh-f2-1",
                  buttonLabel: "have y : Nat := 2 + 2",
                  leftExpr: "y (opaque)",
                  rightExpr: "4",
                  tilt: "left",
                  rule: "rfl fails on y = 4",
                  note: "Inside the body, y is an abstract lambda parameter — Lean cannot unfold it to 4."
                },
                {
                  id: "sbh-f2-2",
                  buttonLabel: "let z := 2 + 2",
                  leftExpr: "z → 2 + 2",
                  rightExpr: "4",
                  tilt: "balanced",
                  rule: "ζ-reduction + rfl",
                  note: "let retains the defining expression 2 + 2, so z = 4 closes by rfl!"
                }
              ],
              stamp: "ζ-Reduced rfl!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Seamless Term/Tactic Mix",
            caption:
              "Step through the hybrid term ⟨by assumption, by exact hq⟩! Each field of an anonymous constructor can drop into tactic mode and return directly to term mode.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q :=\n  ⟨by assumption, by exact hq⟩",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q :=\n  ⟨by assumption, by exact hq⟩",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "HYBRID TERM ↔ TACTIC MODE",
              scenes: [
                {
                  id: "sbh-f3-s1",
                  triggerLabel: "Outer Term ⟨_, _⟩",
                  focusedExpr: "⟨?1, ?2⟩ : p ∧ q",
                  contextItems: [
                    { name: "hp", value: "p", visible: true },
                    { name: "hq", value: "q", visible: true }
                  ],
                  goalOrResult: "Term-mode pair with 2 holes",
                  note: "Anonymous constructor ⟨..., ...⟩ splits the product in pure term mode."
                },
                {
                  id: "sbh-f3-s2",
                  triggerLabel: "by assumption",
                  focusedExpr: "Hole 1 solved",
                  contextItems: [
                    { name: "hp", value: "fills ?1 : p", visible: true, highlight: true },
                    { name: "hq", value: "waiting", visible: true }
                  ],
                  goalOrResult: "⟨hp, ?2⟩",
                  note: "The first by-block fills ?1 with hp and hands control right back to term mode."
                },
                {
                  id: "sbh-f3-s3",
                  triggerLabel: "by exact hq",
                  focusedExpr: "⟨hp, hq⟩",
                  contextItems: [
                    { name: "term", value: "And.intro hp hq", visible: true, highlight: true }
                  ],
                  goalOrResult: "Closed kernel term!",
                  note: "Both tactic blocks evaporate into the clean term And.intro hp hq."
                }
              ],
              initialScene: 0,
              hint: "Click each step to trace term/tactic interleaving!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Whitespace Bullets (· vs Coq -/+/*) & CIC pose (let) vs assert (have)",
        takeaway:
          "Lean uses one uniform indentation-sensitive focus bullet · (no juggling -, +, * levels like Coq), maps show directly to Coq's change, and splits local entries cleanly into CIC let-defs (let / pose) vs abstracted assertions (have / assert).",
        analogy: {
          world: "Uniform · Bullets & CIC pose vs assert in Lean",
          setting:
            "Instead of Coq's escalating bullet hierarchy (-, +, *, --, ++), Lean nests the single symbol · by indentation, while let and have mirror Coq's pose and assert directly in the local CIC context.",
          icon: "quest",
          bridge: [
            {
              realLife: "Uniform nested bullet",
              inLean: "· (indentation nested)",
              familiar: "Coq - / + / * bullets"
            },
            {
              realLife: "Restate def-eq goal",
              inLean: "show r",
              familiar: "Coq change r"
            },
            {
              realLife: "Transparent vs opaque entry",
              inLean: "let vs have",
              familiar: "Coq pose vs assert"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Single Uniform Bullet ·",
            caption:
              "Click through the nested goals! Unlike Coq where each nesting depth requires a different bullet symbol, Lean reuses · at every level using layout indentation.",
            durationMs: 2900,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hq : q) (hr : r) : p ∧ (q ∧ r) := by\n  constructor\n  · exact hp\n  · constructor\n    · exact hq\n    · exact hr",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hq : q) (hr : r) : p ∧ (q ∧ r) := by\n  constructor\n  · exact hp\n  · constructor\n    · exact hq\n    · exact hr",
            funTip:
              "Inside any tactic proof you can still write { ... } braces (just like Coq's curly-brace focusing) whenever you prefer explicit delimiters over indentation!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "INDENTATION-NESTED · BULLETS",
              scenes: [
                {
                  id: "sbh-p1-s1",
                  triggerLabel: "Outer · (p)",
                  focusedExpr: "Level 1: ⊢ p",
                  contextItems: [
                    { name: "hp", value: "p", visible: true, highlight: true }
                  ],
                  goalOrResult: "⊢ p (closed by exact hp)",
                  note: "First outer bullet focuses strictly on p and leaves q ∧ r untouched."
                },
                {
                  id: "sbh-p1-s2",
                  triggerLabel: "Inner · (q)",
                  focusedExpr: "Level 2: ⊢ q",
                  contextItems: [
                    { name: "hq", value: "q", visible: true, highlight: true }
                  ],
                  goalOrResult: "⊢ q (indented ·)",
                  note: "Indented · reuses the exact same dot symbol — no + or * switch required!"
                },
                {
                  id: "sbh-p1-s3",
                  triggerLabel: "Inner · (r)",
                  focusedExpr: "Level 2: ⊢ r",
                  contextItems: [
                    { name: "hr", value: "r", visible: true, highlight: true }
                  ],
                  goalOrResult: "0 goals — QED",
                  note: "Second inner bullet discharges r and closes the outer bullet automatically."
                }
              ],
              initialScene: 0,
              hint: "Click each bullet level to watch uniform indentation scoping!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Coq-to-Lean Structuring Map",
            caption:
              "Turn the dial across ·, have, let, and show to match each Lean structuring command to its exact Coq/Rocq counterpart.",
            durationMs: 2900,
            highlightCode:
              "example (p q r : Prop) (h1 : p → q) (h2 : q → r) (hp : p) : r := by\n  have hq : q := h1 hp\n  show r\n  exact h2 hq",
            leanCheck:
              "example (p q r : Prop) (h1 : p → q) (h2 : q → r) (hp : p) : r := by\n  have hq : q := h1 hp\n  show r\n  exact h2 hq",
            visual: {
              template: "dependent-dial",
              title: "COQ TO LEAN STRUCTURING",
              signature: "· / have / let / show",
              inputParam: "Lean command",
              cases: [
                {
                  id: "sbh-p2-c1",
                  inputValue: "·",
                  inputBadge: "Focus",
                  resultingType: "Coq - / + / *",
                  sampleOutput: "Indent nested",
                  note: "Focuses the head subgoal and enforces closure before the next sibling.",
                  role: "type",
                  selected: true
                },
                {
                  id: "sbh-p2-c2",
                  inputValue: "have",
                  inputBadge: "Opaque",
                  resultingType: "Coq assert",
                  sampleOutput: "have hq : q :=",
                  note: "Introduces a local hypothesis via Expr.lam, abstracting its defining body.",
                  role: "prop"
                },
                {
                  id: "sbh-p2-c3",
                  inputValue: "let",
                  inputBadge: "ζ-open",
                  resultingType: "Coq pose",
                  sampleOutput: "let y := 2+2",
                  note: "Introduces a local definition via Expr.letE whose value stays ζ-reducible.",
                  role: "value"
                },
                {
                  id: "sbh-p2-c4",
                  inputValue: "show",
                  inputBadge: "Def-eq",
                  resultingType: "Coq change",
                  sampleOutput: "show r",
                  note: "Replaces the goal with a definitionally equal type (or selects a matching goal).",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. CIC Context: Expr.lam vs Expr.letE",
            caption:
              "Toggle between have (Expr.lam) and let (Expr.letE) to verify why a Prop assertion wants have while a computational witness wants let.",
            durationMs: 2900,
            highlightCode:
              "example : ∃ x : Nat, x = 4 := by\n  let y := 2 + 2\n  exact ⟨y, rfl⟩",
            leanCheck:
              "example : ∃ x : Nat, x = 4 := by\n  let y := 2 + 2\n  exact ⟨y, rfl⟩",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "CIC CONTEXT: HAVE VS LET",
              subtitle: "Local context entries with vs without attached value bodies",
              toggleA: "have (Expr.lam)",
              toggleB: "let (Expr.letE)",
              items: [
                {
                  id: "sbh-p3-i1",
                  label: "x : T (no val)",
                  detail: "have adds a plain cdecl entry (like Coq assert) — clean for proofs where body is irrelevant.",
                  badge: "cdecl",
                  active: true
                },
                {
                  id: "sbh-p3-i2",
                  label: "x : T := val",
                  detail: "let adds a ldecl entry (like Coq pose) — rfl and dsimp unfold val on demand.",
                  badge: "ldecl"
                },
                {
                  id: "sbh-p3-i3",
                  label: "Hybrid terms",
                  detail: "Any term position accepts by ..., avoiding tactic-mode boilerplate for short proofs.",
                  badge: "By-expr"
                }
              ],
              hint: "Toggle between cdecl (have) and ldecl (let) context entries!"
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #24 — Ch. 5: Tactics — Tactic Combinators (<;>, first, try, repeat)
  // ===========================================================================
  {
    id: "tpil4-tactics-combinators-pipeline",
    conceptTag: "Tactic Combinators (<;>)",
    summary:
      "The <;> combinator fans out a follow-up tactic across every newly created subgoal in parallel, while first, try, repeat, all_goals, and any_goals compose resilient proof pipelines.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Tactics/",
      sectionId: "tactic-combinators",
      quoteExact:
        "In t₁ <;> t₂, the <;> operator provides a parallel version of the sequencing operation: t₁ is applied to the current goal, and then t₂ is applied to all the resulting subgoals",
      fallbackIndex: 2
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Parallel Kitchen Sprinkler (<;>) & Auto-Fallback Train Switch (first / try)",
        takeaway:
          "Use <;> to spray the same finishing move across EVERY new subgoal at once, first | a | b to automatically try backup tracks until one works, and try to shrug off a harmless slip without crashing your proof!",
        analogy: {
          world: "Parallel Sprinkler (<;>) & Fallback Train Switch (first)",
          setting:
            "Instead of watering each new goal pot one by one, <;> turns on an overhead sprinkler that hits every freshly created pot together — and first | a | b acts like a smart railway switch that smoothly redirects onto track B if track A is blocked!",
          icon: "train",
          bridge: [
            { realLife: "Spray every new goal", inLean: "constructor <;> assumption" },
            { realLife: "Fallback track switch", inLean: "first | a | b" },
            { realLife: "Shrug off harmless slip", inLean: "try exact hq" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Spray All Goals With <;>",
            caption:
              "Click along the parallel conveyor belts! constructor splits p ∧ q onto two belts, and <;> assumption immediately checks both belts at once — finishing the whole proof in one tidy line!",
            durationMs: 3100,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  constructor <;> assumption",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  constructor <;> assumption",
            funTip:
              "Whenever splitting a goal creates several tiny goals that all finish the exact same way (like assumption, rfl, or simp), fuse them into one line with <;>!",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "PARALLEL SPRINKLER PIPELINE (<;>)",
              stations: [
                {
                  id: "cp-b1-1",
                  label: "Belt 1",
                  item: "p → assumption",
                  status: "ok",
                  note: "Subgoal p grabs clue hp from your desk and finishes instantly!"
                },
                {
                  id: "cp-b1-2",
                  label: "Belt 2",
                  item: "q → assumption",
                  status: "ok",
                  note: "Subgoal q grabs clue hq from your desk at the very same step!"
                },
                {
                  id: "cp-b1-3",
                  label: "Done",
                  item: "Both closed!",
                  status: "ok",
                  note: "Zero leftover bullets needed — <;> swept every spawned subgoal clean!"
                }
              ],
              interactiveStep: 0,
              hint: "Click each parallel belt to watch <;> assumption sweep every spawned subgoal!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Auto-Fallback Train Switch",
            caption:
              "Click the track switch! For p ∨ q when we only hold hq : q, first tries the left track (Or.inl; assumption), sees it cannot finish, and automatically switches to the right track (Or.inr; assumption)!",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) (hq : q) : p ∨ q := by\n  first | (apply Or.inl; assumption) | (apply Or.inr; assumption)",
            leanCheck:
              "example (p q : Prop) (hq : q) : p ∨ q := by\n  first | (apply Or.inl; assumption) | (apply Or.inr; assumption)",
            visual: {
              template: "monad-railway",
              monadName: "first | Left | Right",
              happyLabel: "First Track (Or.inl)",
              bypassLabel: "Fallback Track: Or.inr; assumption wins!",
              stations: [
                {
                  label: "Try Left",
                  op: "Or.inl; assum",
                  status: "short-circuit"
                },
                {
                  label: "Track Switch",
                  op: "first | fallback",
                  status: "active"
                },
                {
                  label: "Try Right",
                  op: "Or.inr; assum",
                  status: "pass"
                }
              ],
              token: {
                label: "p ∨ q goal",
                track: "bypass",
                atStation: 1
              },
              interactiveDetourAt: 0,
              detourLabel: "Try next!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Pick Your Combo Button",
            caption:
              "Spin the combo dial! Compare <;> (spray new goals), first (backup track), try (ignore harmless misses), and repeat (keep splitting until finished).",
            durationMs: 3000,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  constructor\n  · try exact hq\n    exact hp\n  · exact hq",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  constructor\n  · try exact hq\n    exact hp\n  · exact hq",
            visual: {
              template: "dependent-dial",
              title: "EVERYDAY COMBO BUTTONS",
              signature: "<;> / first / try / repeat",
              inputParam: "Combo button",
              cases: [
                {
                  id: "cp-b3-c1",
                  inputValue: "<;>",
                  inputBadge: "Sprinkler",
                  resultingType: "All new goals",
                  sampleOutput: "ctor <;> assum",
                  note: "Runs the right tactic on every new goal produced by the left tactic.",
                  role: "effect",
                  selected: true
                },
                {
                  id: "cp-b3-c2",
                  inputValue: "first",
                  inputBadge: "Backup",
                  resultingType: "First winner",
                  sampleOutput: "first | a | b",
                  note: "Tries plans in order and keeps the very first plan that succeeds!",
                  role: "value"
                },
                {
                  id: "cp-b3-c3",
                  inputValue: "try",
                  inputBadge: "Soft net",
                  resultingType: "Never crashes",
                  sampleOutput: "try exact hq",
                  note: "If the inner step misses, try simply does nothing and lets the next line run.",
                  role: "proof"
                },
                {
                  id: "cp-b3-c4",
                  inputValue: "repeat",
                  inputBadge: "Auto-loop",
                  resultingType: "Loop til done",
                  sampleOutput: "repeat ctor",
                  note: "Repeats a step over and over until it can no longer make progress.",
                  role: "type"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Fan-Out .forEach (<;>), try/catch Fallback (first), & Infinite-Loop Guard",
        takeaway:
          "Think of t1 <;> t2 as spawning subgoals and running subgoals.forEach(t2), first | a | b as a try/catch fallback chain, and NEVER wrap try inside repeat because try always succeeds and loops forever!",
        analogy: {
          world: "Fan-Out .forEach, try/catch Fallback & Loop Guard",
          setting:
            "Tactic combinators behave like clean control flow: <;> fans out a handler across every spawned child task, first chains try/catch fallbacks, and any_goals sweeps a collection without aborting on non-matching elements.",
          icon: "kitchen",
          bridge: [
            {
              realLife: "Map handler across spawned goals",
              inLean: "t1 <;> t2",
              familiar: "subgoals.forEach(t2)"
            },
            {
              realLife: "Fallback try/catch chain",
              inLean: "first | t1 | t2",
              familiar: "try { t1() } catch { t2() }"
            },
            {
              realLife: "Swallow a single failure",
              inLean: "try t",
              familiar: "try { t() } catch {}"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Fan-Out Across Spawned Tasks",
            caption:
              "Step across the parallel lanes! constructor creates two subgoal tasks, and <;> fans out assumption onto every child task in a single expression.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  constructor <;> assumption",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  constructor <;> assumption",
            funTip:
              "Never write repeat (try t)! Because try t always reports success (even when t failed), repeat (try t) behaves just like while (true) {}!",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "FAN-OUT SUBGOAL DISPATCH (<;>)",
              stations: [
                {
                  id: "cp-o1-1",
                  label: "Split",
                  item: "constructor",
                  status: "ok",
                  note: "Spawns an array of two open subgoals: [p, q]."
                },
                {
                  id: "cp-o1-2",
                  label: "Task 1",
                  item: "p → assum",
                  status: "ok",
                  note: "<;> invokes assumption on child goal 1 and resolves p via hp."
                },
                {
                  id: "cp-o1-3",
                  label: "Task 2",
                  item: "q → assum",
                  status: "ok",
                  note: "<;> invokes assumption on child goal 2 and resolves q via hq."
                }
              ],
              interactiveStep: 0,
              hint: "Click each lane to inspect how <;> fans out across spawned goals!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. try / catch Fallback Chain",
            caption:
              "Test the fallback railway! first | (apply Or.inl; assumption) | (apply Or.inr; assumption) rolls back the failed first block cleanly and executes the second block.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (hq : q) : p ∨ q := by\n  first | (apply Or.inl; assumption) | (apply Or.inr; assumption)",
            leanCheck:
              "example (p q : Prop) (hq : q) : p ∨ q := by\n  first | (apply Or.inl; assumption) | (apply Or.inr; assumption)",
            visual: {
              template: "monad-railway",
              monadName: "first (try/catch chain)",
              happyLabel: "Try Branch 1",
              bypassLabel: "Rollback Branch 1 → Execute Branch 2!",
              stations: [
                {
                  label: "Branch 1",
                  op: "apply Or.inl",
                  status: "short-circuit"
                },
                {
                  label: "Catch Fail",
                  op: "first | catch",
                  status: "active"
                },
                {
                  label: "Branch 2",
                  op: "Or.inr; assum",
                  status: "pass"
                }
              ],
              token: {
                label: "Goal p ∨ q",
                track: "bypass",
                atStation: 1
              },
              interactiveDetourAt: 0,
              detourLabel: "Catch fail"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Infinite-Loop Safety Gate",
            caption:
              "Test three pipelines at the safety gate! repeat constructor shrinks left-nested goals and terminates, any_goals rfl sweeps once, while repeat (try t) hangs forever!",
            durationMs: 2900,
            highlightCode:
              "example (x : Nat) : (x + 0 = x) ∧ (0 + x = x) := by\n  constructor\n  any_goals rfl\n  exact Nat.zero_add x",
            leanCheck:
              "example (x : Nat) : (x + 0 = x) ∧ (0 + x = x) := by\n  constructor\n  any_goals rfl\n  exact Nat.zero_add x",
            visual: {
              template: "bouncer-gate",
              title: "COMBINATOR TERMINATION GATE",
              gateRule: "Safe combinators must either strictly shrink goals or execute a bounded single sweep",
              scannerLabel: "Loop Safety Gate",
              visitors: [
                {
                  id: "cp-o3-v1",
                  name: "repeat ctor",
                  badge: "Shrinks goal",
                  pass: true,
                  verdict: "Terminates cleanly",
                  reason: "Each constructor peels one layer of ∧ until no constructor applies, then stops."
                },
                {
                  id: "cp-o3-v2",
                  name: "repeat (try t)",
                  badge: "Never fails",
                  pass: false,
                  verdict: "Infinite loop halted",
                  reason: "Because try t always reports success, repeat never sees a failure signal to exit!"
                },
                {
                  id: "cp-o3-v3",
                  name: "any_goals rfl",
                  badge: "Single sweep",
                  pass: true,
                  verdict: "Solves matching goals",
                  reason: "any_goals tries rfl once on each open goal, closing x + 0 = x and skipping 0 + x = x."
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Monadic & Alternative Tactic Combinators (<;>, first, all_goals, any_goals)",
        takeaway:
          "Lean tactics live in a backtracking state monad (TacticM): <;> maps over newly spawned goal metavariables, first is Alternative (<|>), all_goals requires every goal to succeed, and any_goals keeps partial successes.",
        analogy: {
          world: "Monadic & Alternative Tactic Combinators",
          setting:
            "Every tactic combinator has an exact algebraic meaning in TacticM: <;> is child-list fan-out, first is backtracking Alternative choice, try is t <|> pure (), and repeat (any_goals ...) iterates a fixpoint across all branches.",
          icon: "train",
          bridge: [
            {
              realLife: "Broadcast across child goals",
              inLean: "t1 <;> t2",
              familiar: "Traversable / fan-out map"
            },
            {
              realLife: "Backtracking choice",
              inLean: "first | t1 | t2",
              familiar: "Alternative (<|>)"
            },
            {
              realLife: "Fixpoint across all branches",
              inLean: "repeat (any_goals ...)",
              familiar: "Many combinator over goal list"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Alternative (<|>) Backtracking",
            caption:
              "Toggle the railway! first | t1 | t2 runs t1 inside a transactional state snapshot; if t1 throws, TacticM restores the exact prior goal state before attempting t2.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (hq : q) : p ∨ q := by\n  first | (apply Or.inl; assumption) | (apply Or.inr; assumption)",
            leanCheck:
              "example (p q : Prop) (hq : q) : p ∨ q := by\n  first | (apply Or.inl; assumption) | (apply Or.inr; assumption)",
            funTip:
              "Watch the difference between all_goals (fails if ANY goal fails) and any_goals (succeeds as long as AT LEAST ONE goal succeeds — leaving harder goals untouched for the next step)!",
            visual: {
              template: "monad-railway",
              monadName: "TacticM Alternative (<|>)",
              happyLabel: "Branch 1 (Or.inl)",
              bypassLabel: "State Rollback → Branch 2 (Or.inr) Succeeds!",
              stations: [
                {
                  label: "Left Branch",
                  op: "Or.inl; assum",
                  status: "short-circuit"
                },
                {
                  label: "Alt (<|>)",
                  op: "first | restore",
                  status: "active"
                },
                {
                  label: "Right Branch",
                  op: "Or.inr; assum",
                  status: "pass"
                }
              ],
              token: {
                label: "TacticM p∨q",
                track: "bypass",
                atStation: 1
              },
              interactiveDetourAt: 0,
              detourLabel: "Backtrack!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Unfolding Nested Conjunctions",
            caption:
              "Step across all three parallel belts! repeat constructor unwinds left-nested (p ∧ q) ∧ r into three atomic goals, and all_goals assumption traverses them all in one pass.",
            durationMs: 2900,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hq : q) (hr : r) : (p ∧ q) ∧ r := by\n  repeat constructor\n  all_goals assumption",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hq : q) (hr : r) : (p ∧ q) ∧ r := by\n  repeat constructor\n  all_goals assumption",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "TRAVERSING ALL ATOMIC GOALS",
              stations: [
                {
                  id: "cp-f2-1",
                  label: "Goal 1",
                  item: "p → assum",
                  status: "ok",
                  note: "First leaf goal p discharges with hp : p."
                },
                {
                  id: "cp-f2-2",
                  label: "Goal 2",
                  item: "q → assum",
                  status: "ok",
                  note: "Second leaf goal q discharges with hq : q."
                },
                {
                  id: "cp-f2-3",
                  label: "Goal 3",
                  item: "r → assum",
                  status: "ok",
                  note: "Third leaf goal r discharges with hr : r — zero goals left!"
                }
              ],
              interactiveStep: 0,
              hint: "Click each goal lane to trace all_goals assumption!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Combinator Algebra Dial",
            caption:
              "Rotate the dial across <;>, first, all_goals, and any_goals! Notice why right-nested p ∧ (q ∧ r) pairs repeat with any_goals apply And.intro so every branch splits cleanly.",
            durationMs: 2900,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hq : q) (hr : r) : p ∧ (q ∧ r) := by\n  repeat (any_goals apply And.intro)\n  all_goals assumption",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hq : q) (hr : r) : p ∧ (q ∧ r) := by\n  repeat (any_goals apply And.intro)\n  all_goals assumption",
            visual: {
              template: "dependent-dial",
              title: "TACTICM COMBINATOR ALGEBRA",
              signature: "<;> / first / all_goals / any_goals",
              inputParam: "Combinator",
              cases: [
                {
                  id: "cp-f3-c1",
                  inputValue: "<;>",
                  inputBadge: "Fan-out",
                  resultingType: "Broadcast map",
                  sampleOutput: "t1 <;> t2",
                  note: "Applies t2 strictly to the subgoals newly spawned by t1.",
                  role: "effect",
                  selected: true
                },
                {
                  id: "cp-f3-c2",
                  inputValue: "first",
                  inputBadge: "Choice",
                  resultingType: "Alternative <|>",
                  sampleOutput: "first | a | b",
                  note: "Backtracking choice over ordered tactic alternatives.",
                  role: "value"
                },
                {
                  id: "cp-f3-c3",
                  inputValue: "all_g",
                  inputBadge: "Strict",
                  resultingType: "Traverse all",
                  sampleOutput: "all_goals asm",
                  note: "Runs a tactic on every currently open goal and fails if any fails.",
                  role: "proof"
                },
                {
                  id: "cp-f3-c4",
                  inputValue: "any_g",
                  inputBadge: "Lenient",
                  resultingType: "Filter-map ok",
                  sampleOutput: "any_goals rfl",
                  note: "Applies wherever possible; succeeds if at least one goal changed.",
                  role: "type"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Lean ; vs <;> (Contrasted With Coq Ltac ;) & repeat Focused-Goal Semantics",
        takeaway:
          "Biggest Coq-to-Lean gotcha: Lean's semicolon ; only runs sequentially on the focused goal (like Coq's period .), whereas Lean's <;> is Coq Ltac's broadcasting semicolon ; — and Lean's repeat only visits the first goal unless wrapped around any_goals!",
        analogy: {
          world: "Lean ; vs <;> (Coq Ltac ;) & Focused repeat Semantics",
          setting:
            "Every Coq/Rocq veteran trips on these two syntax contrasts once: Coq's t1; t2 maps to Lean's t1 <;> t2, and Coq's repeat split on right-nested A /\\ (B /\\ C) maps to Lean's repeat (any_goals apply And.intro)!",
          icon: "quest",
          bridge: [
            {
              realLife: "Sequential on focused goal",
              inLean: "t1; t2",
              familiar: "Coq t1. t2."
            },
            {
              realLife: "Broadcast to spawned goals",
              inLean: "t1 <;> t2",
              familiar: "Coq Ltac t1; t2"
            },
            {
              realLife: "Repeat across all branches",
              inLean: "repeat (any_goals ...)",
              familiar: "Coq repeat split"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. <;> Is Coq Ltac's Semicolon",
            caption:
              "Step across the parallel belts! Writing constructor <;> assumption mirrors Coq's split; assumption — applying assumption across every subgoal created by constructor.",
            durationMs: 2900,
            highlightCode:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  constructor <;> assumption",
            leanCheck:
              "example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  constructor <;> assumption",
            funTip:
              "If you ever write constructor; assumption in Lean out of Coq muscle memory, assumption only touches the FIRST goal p and leaves q open — switch ; to <;> to broadcast!",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "LEAN <;> EQUALS COQ LTAC ;",
              stations: [
                {
                  id: "cp-p1-1",
                  label: "Subgoal p",
                  item: "assumption",
                  status: "ok",
                  note: "Left child goal p receives assumption and closes via hp."
                },
                {
                  id: "cp-p1-2",
                  label: "Subgoal q",
                  item: "assumption",
                  status: "ok",
                  note: "Right child goal q receives assumption and closes via hq."
                }
              ],
              interactiveStep: 0,
              hint: "Click both subgoals to see <;> match Coq's broadcasting semicolon!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Lean ; vs <;> vs any_goals",
            caption:
              "Toggle between Lean's sequential ; and broadcasting <;> to lock in the exact contrast with Coq Ltac!",
            durationMs: 2900,
            highlightCode:
              "example (x : Nat) : (x + 0 = x) ∧ (0 + x = x) := by\n  constructor\n  any_goals rfl\n  exact Nat.zero_add x",
            leanCheck:
              "example (x : Nat) : (x + 0 = x) ∧ (0 + x = x) := by\n  constructor\n  any_goals rfl\n  exact Nat.zero_add x",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "LEAN ; VS <;> (COQ CONTRAST)",
              subtitle: "Keep sequential ; distinct from parallel broadcast <;>",
              toggleA: "Lean ; (Focused)",
              toggleB: "Lean <;> (Coq ;)",
              items: [
                {
                  id: "cp-p2-i1",
                  label: "t1; t2 (seq)",
                  detail: "Runs t2 ONLY on the head goal (equivalent to a newline or Coq's period separator).",
                  badge: "Focused",
                  active: true
                },
                {
                  id: "cp-p2-i2",
                  label: "t1 <;> t2",
                  detail: "Broadcasts t2 to every subgoal spawned by t1 (exact equivalent of Coq Ltac t1; t2).",
                  badge: "Broadcast"
                },
                {
                  id: "cp-p2-i3",
                  label: "any_goals t",
                  detail: "Applies t across all open goals, ignoring goals where t fails (like Coq all: try t).",
                  badge: "Sweep"
                }
              ],
              hint: "Toggle between sequential ; and broadcasting <;>!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Why repeat Needs any_goals Here",
            caption:
              "Step through right-nested p ∧ (q ∧ r)! Bare repeat (apply And.intro) stops immediately on atomic first goal ⊢ p, leaving ⊢ q ∧ r unsplit — wrapping any_goals lets repeat split the entire tree!",
            durationMs: 2900,
            highlightCode:
              "example (p q r : Prop) (hp : p) (hq : q) (hr : r) : p ∧ (q ∧ r) := by\n  repeat (any_goals apply And.intro)\n  all_goals assumption",
            leanCheck:
              "example (p q r : Prop) (hp : p) (hq : q) (hr : r) : p ∧ (q ∧ r) := by\n  repeat (any_goals apply And.intro)\n  all_goals assumption",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "RIGHT-NESTED REPEAT WITH ANY_GOALS",
              scenes: [
                {
                  id: "cp-p3-s1",
                  triggerLabel: "Start: p ∧ (q ∧ r)",
                  focusedExpr: "⊢ p ∧ (q ∧ r)",
                  contextItems: [
                    { name: "Goal 1", value: "p ∧ (q ∧ r)", visible: true, highlight: true }
                  ],
                  goalOrResult: "1 compound goal",
                  note: "Right-associative ∧ places atomic p first and compound q ∧ r second!"
                },
                {
                  id: "cp-p3-s2",
                  triggerLabel: "Iter 1 + Iter 2",
                  focusedExpr: "any_goals splits q ∧ r",
                  contextItems: [
                    { name: "Goal 1", value: "p (skipped)", visible: true },
                    { name: "Goal 2", value: "q ∧ r → q, r!", visible: true, highlight: true }
                  ],
                  goalOrResult: "3 atomic goals: p, q, r",
                  note: "Bare repeat would stop at Goal 1 (p); any_goals reaches past p to split q ∧ r!"
                },
                {
                  id: "cp-p3-s3",
                  triggerLabel: "all_goals assumption",
                  focusedExpr: "All 3 closed",
                  contextItems: [
                    { name: "Closed", value: "hp, hq, hr", visible: true, highlight: true }
                  ],
                  goalOrResult: "0 goals — QED",
                  note: "all_goals assumption closes all three leaf goals in one shot!"
                }
              ],
              initialScene: 0,
              hint: "Click each step to see why any_goals unlocks right-nested repeat!"
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #25 — Ch. 5: Tactics — simp and Ordered Rewriting
  // ===========================================================================
  {
    id: "tpil4-tactics-simp-ordered-rewriting",
    conceptTag: "simp & Ordered Rewriting",
    summary:
      "Normally, adding commutativity a + b = b + a to a rewriter causes an infinite ping-pong loop — Lean's simplifier uses ordered rewriting to only swap arguments when the result moves closer to a fixed canonical order.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Tactics/",
      sectionId: "using-the-simplifier",
      quoteExact:
        "But the simplifier detects identities that permute their arguments, and uses a technique known as ordered rewriting.",
      fallbackIndex: 4
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Alphabetical Bookshelf Sorter (Why a + b = b + a Never Loops Forever!)",
        takeaway:
          "Lean's simplifier never ping-pongs b + a → a + b → b + a forever because it sorts terms like books on an alphabetical shelf: it ONLY swaps two items when doing so puts them in tidier order, then stops!",
        analogy: {
          world: "Alphabetical Bookshelf Sorter",
          setting:
            "Imagine tidying books labeled a, b, c on a shelf. If a rule says any two neighbors can swap, a silly robot would swap a and b forever! Lean's smart sorter only swaps when a book moves closer to A-B-C order — so both sides of a messy math problem end up sorted the exact same way!",
          icon: "scale",
          bridge: [
            { realLife: "Only swap if tidier", inLean: "simp [Nat.add_comm]" },
            { realLife: "Sort a 3-book shelf", inLean: "simp [Nat.mul_comm, Nat.mul_left_comm]" },
            { realLife: "Tidy clues + goal together", inLean: "simp_all" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Swap Once, Then Stop!",
            caption:
              "Click through the lens! Seeing b + a, the simplifier notices a belongs before b, swaps them to a + b, and then REFUSES to swap back — zero infinite loop!",
            durationMs: 3100,
            highlightCode:
              "example (a b : Nat) : b + a = a + b := by\n  simp [Nat.add_comm]",
            leanCheck:
              "example (a b : Nat) : b + a = a + b := by\n  simp [Nat.add_comm]",
            funTip:
              "You never have to worry about Nat.add_comm or Nat.mul_comm sending simp into an endless spin — Lean automatically guards every swap rule with its built-in order check!",
            visual: {
              template: "rewrite-lens",
              title: "ALPHABETICAL BOOKSHELF SWAP",
              goalBadge: "Goal: b + a = a + b",
              promptHint: "Click each step to watch ordered rewriting sort and stop!",
              steps: [
                {
                  id: "sor-b1-1",
                  actionLabel: "Unsorted",
                  ruleNote: "Left side reads b + a (out of alphabetical order!).",
                  beforeExpr: "",
                  focusExpr: "b + a",
                  afterExpr: " = a + b",
                  status: "start",
                  selected: true
                },
                {
                  id: "sor-b1-2",
                  actionLabel: "Ordered Swap",
                  ruleNote: "a comes before b, so simp applies Nat.add_comm ONCE to get a + b!",
                  beforeExpr: "",
                  focusExpr: "a + b",
                  afterExpr: " = a + b",
                  status: "rewriting"
                },
                {
                  id: "sor-b1-3",
                  actionLabel: "Stop & Match!",
                  ruleNote: "a + b is already tidy so simp stops — both sides match identically!",
                  beforeExpr: "",
                  focusExpr: "a + b = a + b",
                  afterExpr: " (done!)",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Sort a 3-Book Shelf",
            caption:
              "Step the balance scale! Giving simp both swap rules (Nat.mul_comm and Nat.mul_left_comm) sorts scrambled c * (b * a) smoothly into tidy a * (b * c) so both pans match!",
            durationMs: 3000,
            highlightCode:
              "example (a b c : Nat) : c * (b * a) = a * (b * c) := by\n  simp [Nat.mul_comm, Nat.mul_left_comm]",
            leanCheck:
              "example (a b c : Nat) : c * (b * a) = a * (b * c) := by\n  simp [Nat.mul_comm, Nat.mul_left_comm]",
            visual: {
              template: "balance-scale",
              title: "SORTING THREE MULTIPLIED BOOKS",
              leftPan: { label: "Left Shelf", expr: "c * (b * a)", badge: "Mixed" },
              rightPan: { label: "Right Shelf", expr: "a * (b * c)", badge: "Tidy" },
              initialTilt: "left",
              steps: [
                {
                  id: "sor-b2-1",
                  buttonLabel: "1. Bubble a to front",
                  leftExpr: "a * (c * b)",
                  rightExpr: "a * (b * c)",
                  tilt: "left",
                  rule: "mul_left_comm + mul_comm",
                  note: "Ordered swaps pull a to the very front of the shelf!"
                },
                {
                  id: "sor-b2-2",
                  buttonLabel: "2. Swap c * b → b * c",
                  leftExpr: "a * (b * c)",
                  rightExpr: "a * (b * c)",
                  tilt: "balanced",
                  rule: "Ordered swap + match!",
                  note: "Now both shelves read a * (b * c) — perfectly balanced!"
                }
              ],
              stamp: "Sorted Match!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Shelf Order Gate + simp_all",
            caption:
              "Test expressions at the shelf guard! Unsorted terms pass through for a tidy swap, while already-sorted terms halt cleanly so simp never loops — and simp_all tidies clues and goal together!",
            durationMs: 3000,
            highlightCode:
              "example (a b : Nat) (h1 : a = 0) (h2 : b = a + 1) : b = 1 := by\n  simp_all",
            leanCheck:
              "example (a b : Nat) (h1 : a = 0) (h2 : b = a + 1) : b = 1 := by\n  simp_all",
            visual: {
              template: "bouncer-gate",
              title: "ORDERED REWRITING LOOP GUARD",
              gateRule: "A swap rule only fires when the new order is strictly smaller than the old order",
              scannerLabel: "Shelf Order Guard",
              visitors: [
                {
                  id: "sor-b3-v1",
                  name: "b + a",
                  badge: "Out of order",
                  pass: true,
                  verdict: "Swapped to alphabetical",
                  reason: "a comes before b, so flipping b + a into a + b strictly improves the shelf!"
                },
                {
                  id: "sor-b3-v2",
                  name: "a + b",
                  badge: "Already tidy",
                  pass: false,
                  verdict: "Halted to prevent loop",
                  reason: "Flipping a + b back to b + a would go backward, so the guard refuses and stops!"
                },
                {
                  id: "sor-b3-v3",
                  name: "c * (b * a)",
                  badge: "3 books mixed",
                  pass: true,
                  verdict: "Sorted into a * (b * c)",
                  reason: "Ordered swaps bubble a, b, c into canonical order in a finite number of steps!"
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Deterministic AST Canonicalizer (Compare-and-Swap Order, simp only, simp_all, dsimp)",
        takeaway:
          "Lean's simplifier avoids infinite rewrite cycles by acting like a deterministic AST compare-and-swap sort: it rewrites associative/commutative expressions on BOTH sides into one canonical normal form, with simp only, simp_all, dsimp, and ac_rfl as precision modes.",
        analogy: {
          world: "Deterministic AST Canonicalizer & Simplifier Modes",
          setting:
            "To check whether two differently parenthesized, differently ordered expressions are equal, Lean sorts both ASTs using a strict total comparator — just like normalizing two JSON objects before running deepEquals.",
          icon: "scale",
          bridge: [
            {
              realLife: "Compare-and-swap ordering",
              inLean: "Ordered rewriting",
              familiar: "Deterministic AST sort"
            },
            {
              realLife: "Propagate constants everywhere",
              inLean: "simp_all",
              familiar: "Global constant propagation"
            },
            {
              realLife: "Pure inline without lemmas",
              inLean: "dsimp",
              familiar: "Compile-time inline pass"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Whitelisted AST Sort (simp only)",
            caption:
              "Click through the microscope! Passing only Nat.add_comm and Nat.add_left_comm to simp only canonicalizes both (a + b) + c and c + (b + a) into the exact same sorted tree.",
            durationMs: 2900,
            highlightCode:
              "example (a b c : Nat) : (a + b) + c = c + (b + a) := by\n  simp only [Nat.add_comm, Nat.add_left_comm]",
            leanCheck:
              "example (a b c : Nat) : (a + b) + c = c + (b + a) := by\n  simp only [Nat.add_comm, Nat.add_left_comm]",
            funTip:
              "Prefer simp only [...] in production libraries: it runs faster and never breaks when a dependency adds new global @[simp] rules later!",
            visual: {
              template: "rewrite-lens",
              title: "WHITELISTED AST CANONICALIZATION",
              goalBadge: "simp only [add_comm, add_left_comm]",
              steps: [
                {
                  id: "sor-o1-1",
                  actionLabel: "Input ASTs",
                  ruleNote: "Both sides contain a, b, c in different nesting and order.",
                  beforeExpr: "",
                  focusExpr: "(a + b) + c = c + (b + a)",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "sor-o1-2",
                  actionLabel: "Sort Both Sides",
                  ruleNote: "Compare-and-swap rules bubble variables into identical canonical trees.",
                  beforeExpr: "",
                  focusExpr: "a + (b + c) = a + (b + c)",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "sor-o1-3",
                  actionLabel: "Structural Match",
                  ruleNote: "Normalized trees match identically — closed by rfl!",
                  beforeExpr: "",
                  focusExpr: "Verified Equal",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Compare-and-Swap Termination Gate",
            caption:
              "Inspect the comparator gate! Enabling local AC rules inside a section normalizes x * y + z * w * x and x * w * z + y * x to the exact same canonical AST without leaking outside end.",
            durationMs: 2900,
            highlightCode:
              "section ACOop2\n  attribute [local simp] Nat.mul_comm Nat.mul_assoc Nat.mul_left_comm\n  attribute [local simp] Nat.add_assoc Nat.add_comm Nat.add_left_comm\n  example (w x y z : Nat) : x * y + z * w * x = x * w * z + y * x := by simp\nend ACOop2",
            leanCheck:
              "section ACOop2\n  attribute [local simp] Nat.mul_comm Nat.mul_assoc Nat.mul_left_comm\n  attribute [local simp] Nat.add_assoc Nat.add_comm Nat.add_left_comm\n  example (w x y z : Nat) : x * y + z * w * x = x * w * z + y * x := by simp\nend ACOop2",
            visual: {
              template: "bouncer-gate",
              title: "AST ORDER COMPARATOR GATE",
              gateRule: "Permutative rules execute iff the resulting AST ranks strictly lower",
              scannerLabel: "Order Comparator",
              visitors: [
                {
                  id: "sor-o2-v1",
                  name: "b + a → a + b",
                  badge: "Rank drops",
                  pass: true,
                  verdict: "Compare-and-swap applied",
                  reason: "Target AST a + b ranks strictly lower than b + a, making finite progress."
                },
                {
                  id: "sor-o2-v2",
                  name: "a + b → b + a",
                  badge: "Rank rises",
                  pass: false,
                  verdict: "Cycle stopped cold",
                  reason: "Reversing a sorted pair increases rank, so the comparator blocks the rewrite."
                },
                {
                  id: "sor-o2-v3",
                  name: "x*y + z*w*x",
                  badge: "AC canonical",
                  pass: true,
                  verdict: "Normalized both sides",
                  reason: "Local AC rules sort both sums and products into one unique normal form."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. Five Simplifier Modes Dial",
            caption:
              "Turn the dial across simp, simp only, simp_all, dsimp, and ac_rfl to pick the cleanest tool for each job.",
            durationMs: 2900,
            highlightCode:
              "example (x : Nat) : (let y := x + 1; y) = x + 1 := by\n  dsimp",
            leanCheck:
              "example (x : Nat) : (let y := x + 1; y) = x + 1 := by\n  dsimp",
            visual: {
              template: "dependent-dial",
              title: "SIMPLIFIER PRECISION MODES",
              signature: "simp / only / simp_all / dsimp / ac_rfl",
              inputParam: "Simp variant",
              cases: [
                {
                  id: "sor-o3-c1",
                  inputValue: "simp",
                  inputBadge: "Default",
                  resultingType: "Full rule sweep",
                  sampleOutput: "simp [rule]",
                  note: "Applies all active simp lemmas plus any extra rules in brackets.",
                  role: "effect",
                  selected: true
                },
                {
                  id: "sor-o3-c2",
                  inputValue: "only",
                  inputBadge: "Pinned",
                  resultingType: "Exact whitelist",
                  sampleOutput: "simp only [..]",
                  note: "Ignores global simp-set and uses strictly the listed lemmas.",
                  role: "type"
                },
                {
                  id: "sor-o3-c3",
                  inputValue: "simp_all",
                  inputBadge: "Context",
                  resultingType: "Hyps + goal sync",
                  sampleOutput: "simp_all",
                  note: "Mutually simplifies every hypothesis and the goal until fixed point.",
                  role: "proof"
                },
                {
                  id: "sor-o3-c4",
                  inputValue: "dsimp",
                  inputBadge: "Def-eq",
                  resultingType: "Pure unfold only",
                  sampleOutput: "dsimp",
                  note: "Reduces β/ζ/ι definitional steps only — emits zero Eq.rec rewrite proofs!",
                  role: "value"
                },
                {
                  id: "sor-o3-c5",
                  inputValue: "ac_rfl",
                  inputBadge: "AC core",
                  resultingType: "Built-in AC eq",
                  sampleOutput: "ac_rfl",
                  note: "Directly proves equalities up to registered associativity & commutativity.",
                  role: "prop"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Term-Order-Guided Permutative TRS & Confluent AC Normal Forms",
        takeaway:
          "A naive permutative term-rewriting system (TRS) containing x * y → y * x is non-terminating; Lean detects permutative rules and restricts them via a well-founded term order so {assoc, comm, left_comm} yields a terminating, confluent AC normal form.",
        analogy: {
          world: "Term-Order-Guided Permutative TRS",
          setting:
            "In term rewriting theory, associativity + commutativity + left-commutativity form a classic complete AC rewrite system once guarded by a strict term ordering — guaranteeing every equivalent expression converges to one canonical normal form.",
          icon: "microscope",
          bridge: [
            {
              realLife: "Decreasing term ordering",
              inLean: "Ordered permutative rewrite",
              familiar: "Terminating ordered TRS"
            },
            {
              realLife: "Scoped AC rewrite theory",
              inLean: "attribute [local simp] ...",
              familiar: "Local rewrite rule pack"
            },
            {
              realLife: "Definitional normalizer",
              inLean: "dsimp",
              familiar: "β/ζ/ι-reduction only"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Confluent AC Rewrite Pack",
            caption:
              "Click through the rewrite lens! Adding the three local AC rules for Nat.mul and Nat.add lets simp at * normalize BOTH hypothesis h and the goal to the same normal form so assumption closes immediately.",
            durationMs: 2900,
            highlightCode:
              "section ACFp1\n  attribute [local simp] Nat.mul_comm Nat.mul_assoc Nat.mul_left_comm\n  attribute [local simp] Nat.add_assoc Nat.add_comm Nat.add_left_comm\n  example (w x y z : Nat) (p : Nat → Prop)\n      (h : p (x * y + z * w * x)) : p (x * w * z + y * x) := by\n    simp at *\n    assumption\nend ACFp1",
            leanCheck:
              "section ACFp1\n  attribute [local simp] Nat.mul_comm Nat.mul_assoc Nat.mul_left_comm\n  attribute [local simp] Nat.add_assoc Nat.add_comm Nat.add_left_comm\n  example (w x y z : Nat) (p : Nat → Prop)\n      (h : p (x * y + z * w * x)) : p (x * w * z + y * x) := by\n    simp at *\n    assumption\nend ACFp1",
            funTip:
              "Why is left-commutativity x * (y * z) = y * (x * z) needed alongside comm and assoc? Because right-associated trees hide the middle operand y inside the right subtree — left_comm lets y bubble past x!",
            visual: {
              template: "rewrite-lens",
              title: "CONFLUENT AC NORMALIZATION",
              goalBadge: "simp at *; assumption",
              steps: [
                {
                  id: "sor-f1-1",
                  actionLabel: "Start",
                  ruleNote: "Hypothesis h and goal wrap different AC permutations inside predicate p.",
                  beforeExpr: "p (",
                  focusExpr: "x * w * z + y * x",
                  afterExpr: ")",
                  status: "start",
                  selected: true
                },
                {
                  id: "sor-f1-2",
                  actionLabel: "Right-Assoc + Sort",
                  ruleNote: "mul_assoc right-associates; ordered mul_comm & mul_left_comm sort factors.",
                  beforeExpr: "p (",
                  focusExpr: "w * (x * z) + x * y",
                  afterExpr: ")",
                  status: "rewriting"
                },
                {
                  id: "sor-f1-3",
                  actionLabel: "Canonical Match",
                  ruleNote: "Both h and goal converge to identical normal form — assumption closes!",
                  beforeExpr: "",
                  focusExpr: "h matches goal",
                  afterExpr: " (QED)",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Dedicated AC Equivalence (ac_rfl)",
            caption:
              "Step the balance scale! When a goal is purely an AC rearrangement like (a * b) * c = c * (b * a), Init's built-in ac_rfl checks canonical equivalence directly without touching the simp set!",
            durationMs: 2900,
            highlightCode:
              "example (a b c : Nat) : (a * b) * c = c * (b * a) := by\n  ac_rfl",
            leanCheck:
              "example (a b c : Nat) : (a * b) * c = c * (b * a) := by\n  ac_rfl",
            visual: {
              template: "balance-scale",
              title: "CONFLUENCE VIA AC_RFL",
              leftPan: { label: "LHS Term", expr: "(a * b) * c", badge: "Left-assoc" },
              rightPan: { label: "RHS Term", expr: "c * (b * a)", badge: "Reversed" },
              initialTilt: "left",
              steps: [
                {
                  id: "sor-f2-1",
                  buttonLabel: "Flatten AC multiset",
                  leftExpr: "{a, b, c}",
                  rightExpr: "{a, b, c}",
                  tilt: "balanced",
                  rule: "Std.Associative + Commutative",
                  note: "ac_rfl flattens both associative-commutative trees into identical sorted bags."
                },
                {
                  id: "sor-f2-2",
                  buttonLabel: "Close by ac_rfl",
                  leftExpr: "a * (b * c)",
                  rightExpr: "a * (b * c)",
                  tilt: "balanced",
                  rule: "ac_rfl verified",
                  note: "Discharges the equality cleanly using Init's AC instances alone."
                }
              ],
              stamp: "AC Confluent!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Zooming on Term Order",
            caption:
              "Zoom the AST reticle across three rewrite candidates to see Lean's term-order gate in action on commutativity vs pure β/ζ reduction.",
            durationMs: 2900,
            highlightCode:
              "example (a b : Nat) : b + a = a + b := by\n  simp [Nat.add_comm]",
            leanCheck:
              "example (a b : Nat) : b + a = a + b := by\n  simp [Nat.add_comm]",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "TERM ORDER UNDER THE MICROSCOPE",
              scenes: [
                {
                  id: "sor-f3-s1",
                  triggerLabel: "Permute b + a",
                  focusedExpr: "b + a (b > a)",
                  contextItems: [
                    { name: "Order check", value: "a + b < b + a", visible: true, highlight: true },
                    { name: "Action", value: "Apply add_comm", visible: true }
                  ],
                  goalOrResult: "Rewrites to a + b",
                  note: "Strictly decreasing term order permits the permutative step."
                },
                {
                  id: "sor-f3-s2",
                  triggerLabel: "Fixed Point a + b",
                  focusedExpr: "a + b (a < b)",
                  contextItems: [
                    { name: "Order check", value: "b + a > a + b", visible: true, highlight: true },
                    { name: "Action", value: "Reject swap", visible: true }
                  ],
                  goalOrResult: "Normal form reached!",
                  note: "No strictly smaller permutation exists, guaranteeing termination."
                },
                {
                  id: "sor-f3-s3",
                  triggerLabel: "Pure dsimp",
                  focusedExpr: "let y := x+1; y",
                  contextItems: [
                    { name: "Reduction", value: "ζ-only (no Eq)", visible: true, highlight: true }
                  ],
                  goalOrResult: "Def-eq x + 1",
                  note: "dsimp performs purely definitional reductions without rewriting proofs."
                }
              ],
              initialScene: 0,
              hint: "Zoom across each AST node to inspect order-guarded rewriting!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Isabelle-Style ac_simps Ordered Rewriting, ac_rfl, & Unused-Arg Hygiene",
        takeaway:
          "Lean's simplifier inherits Isabelle's ordered permutative rewriting (ac_simps), pairs it with Init's ac_rfl decision tactic, and warns on redundant simp arguments — put {comm, assoc, left_comm} in attribute [local simp] inside a section, or pass just [comm, left_comm] directly to simp!",
        analogy: {
          world: "Isabelle ac_simps Ordered Rewriting & Lean Linter Hygiene",
          setting:
            "If you know Isabelle's simp add: ac_simps, Lean's ordered rewriter works the exact same way — right-associating and sorting terms canonically — while Lean's unusedSimpArgs linter keeps direct simp [...] lists crisp and warning-free.",
          icon: "scale",
          bridge: [
            {
              realLife: "AC canonical normalizer",
              inLean: "attribute [local simp] ...comm/assoc",
              familiar: "Isabelle simp add: ac_simps"
            },
            {
              realLife: "Built-in AC equality",
              inLean: "ac_rfl",
              familiar: "AC reflection tactic"
            },
            {
              realLife: "Definitional simplifier",
              inLean: "dsimp",
              familiar: "Coq cbn / simpl"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Scoped AC Rule Pack",
            caption:
              "Step the scale! Scoping attribute [local simp] for Nat.mul and Nat.add AC rules inside a section reproduces Isabelle's ac_simps power with zero global pollution after end.",
            durationMs: 2900,
            highlightCode:
              "section ACProver1\n  attribute [local simp] Nat.mul_comm Nat.mul_assoc Nat.mul_left_comm\n  attribute [local simp] Nat.add_assoc Nat.add_comm Nat.add_left_comm\n  example (w x y z : Nat) : x * y + z * w * x = x * w * z + y * x := by simp\nend ACProver1",
            leanCheck:
              "section ACProver1\n  attribute [local simp] Nat.mul_comm Nat.mul_assoc Nat.mul_left_comm\n  attribute [local simp] Nat.add_assoc Nat.add_comm Nat.add_left_comm\n  example (w x y z : Nat) : x * y + z * w * x = x * w * z + y * x := by simp\nend ACProver1",
            funTip:
              "Subtle Lean 4 linter win: inside attribute [local simp], listing all three AC lemmas triggers 0 warnings, whereas direct simp [Nat.mul_comm, Nat.mul_assoc, Nat.mul_left_comm] flags Nat.mul_assoc as unused when comm + left_comm alone finish!",
            visual: {
              template: "balance-scale",
              title: "ISABELLE-STYLE AC CANONICAL FORM",
              leftPan: { label: "LHS Poly", expr: "x*y + z*w*x", badge: "Unordered" },
              rightPan: { label: "RHS Poly", expr: "x*w*z + y*x", badge: "Unordered" },
              initialTilt: "left",
              steps: [
                {
                  id: "sor-p1-1",
                  buttonLabel: "Right-assoc + sort products",
                  leftExpr: "x*y + w*(x*z)",
                  rightExpr: "w*(x*z) + x*y",
                  tilt: "left",
                  rule: "mul AC local simp",
                  note: "Both inner products collapse to canonical right-associated order."
                },
                {
                  id: "sor-p1-2",
                  buttonLabel: "Sort outer sum (+)",
                  leftExpr: "w*(x*z) + x*y",
                  rightExpr: "w*(x*z) + x*y",
                  tilt: "balanced",
                  rule: "add AC + rfl",
                  note: "Ordered add_comm sorts both sums identically — closed with zero warnings!"
                }
              ],
              stamp: "ac_simps QED"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Lean 4 unusedSimpArgs Hygiene",
            caption:
              "Click through the lens! Passing just [Nat.add_comm, Nat.add_left_comm] to simp only normalizes (a + b) + c = c + (b + a) cleanly with zero unused-argument warnings.",
            durationMs: 2900,
            highlightCode:
              "example (a b c : Nat) : (a + b) + c = c + (b + a) := by\n  simp only [Nat.add_comm, Nat.add_left_comm]",
            leanCheck:
              "example (a b c : Nat) : (a + b) + c = c + (b + a) := by\n  simp only [Nat.add_comm, Nat.add_left_comm]",
            visual: {
              template: "rewrite-lens",
              title: "MINIMAL SIMP ONLY LIST",
              goalBadge: "Zero unusedSimpArgs warnings",
              steps: [
                {
                  id: "sor-p2-1",
                  actionLabel: "Start Goal",
                  ruleNote: "Left-associated (a + b) + c vs right-associated c + (b + a).",
                  beforeExpr: "",
                  focusExpr: "(a + b) + c = c + (b + a)",
                  afterExpr: "",
                  status: "start",
                  selected: true
                },
                {
                  id: "sor-p2-2",
                  actionLabel: "comm + left_comm",
                  ruleNote: "Ordered rewriting needs only comm & left_comm here — omitting add_assoc avoids linter noise!",
                  beforeExpr: "",
                  focusExpr: "a + (b + c) = a + (b + c)",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Cross-Prover Simplifier Matrix",
            caption:
              "Spin the dial to compare Lean's simp, dsimp, simp_all, and ac_rfl directly against Coq and Isabelle tactics.",
            durationMs: 2900,
            highlightCode:
              "example (a b c : Nat) : (a * b) * c = c * (b * a) := by\n  ac_rfl",
            leanCheck:
              "example (a b c : Nat) : (a * b) * c = c * (b * a) := by\n  ac_rfl",
            visual: {
              template: "dependent-dial",
              title: "CROSS-PROVER SIMP MATRIX",
              signature: "simp / dsimp / simp_all / ac_rfl",
              inputParam: "Lean tactic",
              cases: [
                {
                  id: "sor-p3-c1",
                  inputValue: "simp",
                  inputBadge: "Ordered",
                  resultingType: "Isabelle simp",
                  sampleOutput: "simp [rules]",
                  note: "Conditional, contextual, ordered rewriting over the active simp set.",
                  role: "effect",
                  selected: true
                },
                {
                  id: "sor-p3-c2",
                  inputValue: "dsimp",
                  inputBadge: "Def-eq",
                  resultingType: "Coq cbn / simpl",
                  sampleOutput: "dsimp",
                  note: "Strictly definitional simplification (no propositional rewrite proofs).",
                  role: "value"
                },
                {
                  id: "sor-p3-c3",
                  inputValue: "simp_all",
                  inputBadge: "Fixpoint",
                  resultingType: "Isabelle simp_all",
                  sampleOutput: "simp_all",
                  note: "Mutually simplifies all hypotheses and the goal to fixpoint.",
                  role: "proof"
                },
                {
                  id: "sor-p3-c4",
                  inputValue: "ac_rfl",
                  inputBadge: "AC proc",
                  resultingType: "AC reflection",
                  sampleOutput: "ac_rfl",
                  note: "Solves pure associative-commutative equalities via typeclass instances.",
                  role: "prop"
                }
              ]
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #26 — Ch. 5: Tactics — split Tactic and Local Tactic Macros
  // ===========================================================================
  {
    id: "tpil4-tactics-split-and-macros",
    conceptTag: "split Tactic & Custom Macros",
    summary:
      "The split tactic breaks if-then-else and match expressions (in goals or hypotheses) into separate branches, while local syntax and local macro_rules let you bottle repeated tactic patterns into clean custom commands.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Tactics/",
      sectionId: "split-tactic",
      quoteExact:
        "The split tactic is useful for breaking nested if-then-else and match expressions in cases.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Road-Fork Splitter (split) & Custom 1-Button Macro (local macro_rules)",
        takeaway:
          "Whenever an if-or-else or match expression sits in your goal or clues, split forks the road into one neat branch per outcome — and when you repeat the same tactic combo often, local syntax + local macro_rules turns it into a custom one-button shortcut!",
        analogy: {
          world: "Road-Fork Splitter & Custom Shortcut Button",
          setting:
            "Hitting an if-then-else in a proof is like walking up to a fork in the trail: split separates the left trail (condition true) and right trail (condition false) so you solve each clearly — and a local tactic macro lets you wire your own shortcut button right inside a section!",
          icon: "kitchen",
          bridge: [
            { realLife: "Fork the trail on if / match", inLean: "split" },
            { realLife: "Fork a clue on your desk too", inLean: "split at h" },
            { realLife: "Custom one-word shortcut", inLean: "local syntax / local macro_rules" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Split an if-then-else Fork",
            caption:
              "Click both trails on the road-fork tree! Unfolding myMaxB1 reveals if a ≤ b then b else a; calling split hands you two clean trails — when a ≤ b is true, the clue solves it; otherwise a ≤ a is obvious!",
            durationMs: 3100,
            highlightCode:
              "def myMaxB1 (a b : Nat) : Nat := if a ≤ b then b else a\nexample (a b : Nat) : a ≤ myMaxB1 a b := by\n  unfold myMaxB1\n  split\n  · assumption\n  · exact Nat.le_refl a",
            leanCheck:
              "def myMaxB1 (a b : Nat) : Nat := if a ≤ b then b else a\nexample (a b : Nat) : a ≤ myMaxB1 a b := by\n  unfold myMaxB1\n  split\n  · assumption\n  · exact Nat.le_refl a",
            funTip:
              "split automatically gives you the condition as a brand-new clue on each branch (a ≤ b on the true road, and ¬ a ≤ b on the false road) — zero manual setup!",
            visual: {
              template: "inductive-tree",
              rootLabel: "split (if a ≤ b)",
              rootType: "myMaxB1 a b",
              probe: {
                label: "Take true trail",
                targetBranchIndex: 0
              },
              branches: [
                {
                  ctor: "True branch (a ≤ b)",
                  payload: "New clue h : a ≤ b; goal becomes a ≤ b",
                  result: "Solved instantly by assumption!",
                  active: true,
                  role: "proof"
                },
                {
                  ctor: "False branch (¬ a ≤ b)",
                  payload: "Goal simplifies to a ≤ a",
                  result: "Solved by exact Nat.le_refl a!",
                  role: "value"
                }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Split a Clue With split at h",
            caption:
              "Click through the quest! Adding at h forks an if-expression living inside clue h : (if x = 0 then 1 else 2) = 1 — turning the impossible 2 = 1 branch into an instant contradiction!",
            durationMs: 3000,
            highlightCode:
              "example (x : Nat) (h : (if x = 0 then 1 else 2) = 1) : x = 0 := by\n  split at h\n  · assumption\n  · contradiction",
            leanCheck:
              "example (x : Nat) (h : (if x = 0 then 1 else 2) = 1) : x = 0 := by\n  split at h\n  · assumption\n  · contradiction",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "FORKING A CLUE WITH SPLIT AT H",
              scenes: [
                {
                  id: "sm-b2-s1",
                  triggerLabel: "Start: if inside h",
                  focusedExpr: "h has an if-else",
                  contextItems: [
                    { name: "h", value: "(if x=0 ..) = 1", visible: true, highlight: true }
                  ],
                  goalOrResult: "Goal: x = 0",
                  note: "The if-choice is locked inside clue h — split at h pries it open!"
                },
                {
                  id: "sm-b2-s2",
                  triggerLabel: "Branch 1 (x = 0)",
                  focusedExpr: "Clue hx : x = 0!",
                  contextItems: [
                    { name: "hx", value: "x = 0 (matches!)", visible: true, highlight: true },
                    { name: "h", value: "1 = 1", visible: true }
                  ],
                  goalOrResult: "Solved by assumption!",
                  note: "On the true branch, x = 0 lands straight on your desk!"
                },
                {
                  id: "sm-b2-s3",
                  triggerLabel: "Branch 2 (¬ x = 0)",
                  focusedExpr: "h becomes 2 = 1!",
                  contextItems: [
                    { name: "h", value: "2 = 1 (clash!)", visible: true, highlight: true }
                  ],
                  goalOrResult: "Closed by contradiction!",
                  note: "On the false branch, clue h turns into 2 = 1 — contradiction ends it!"
                }
              ],
              initialScene: 0,
              hint: "Click each branch to watch split at h crack open clue h!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Press Your Own Custom Button",
            caption:
              "Drop a coin into your custom tactic machine! Inside a section, local syntax and local macro_rules let you invent a brand-new tactic name triv_pair that expands to constructor <;> assumption!",
            durationMs: 3000,
            highlightCode:
              "section LocalMacroB3\n  local syntax \"triv_pair\" : tactic\n  local macro_rules\n    | `(tactic| triv_pair) => `(tactic| constructor <;> assumption)\n\n  example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n    triv_pair\nend LocalMacroB3",
            leanCheck:
              "section LocalMacroB3\n  local syntax \"triv_pair\" : tactic\n  local macro_rules\n    | `(tactic| triv_pair) => `(tactic| constructor <;> assumption)\n\n  example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n    triv_pair\nend LocalMacroB3",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "CUSTOM 1-BUTTON TACTIC SHORTCUT",
              machineLabel: "Custom Macro Button",
              slots: [
                {
                  id: "sm-b3-s1",
                  coinLabel: "triv",
                  coinType: "custom",
                  outputLabel: "ctor<;>assum",
                  outputType: "p ∧ q done",
                  chuteShape: "gem",
                  note: "Pressing triv_pair automatically runs constructor <;> assumption inside the section!"
                },
                {
                  id: "sm-b3-s2",
                  coinLabel: "split",
                  coinType: "built-in",
                  outputLabel: "2 case goals",
                  outputType: "if / match",
                  chuteShape: "ticket",
                  note: "Built-in split breaks any if-then-else or match into clean separate branches."
                }
              ],
              activeSlot: 0,
              hint: "Click both buttons to see custom macros and built-in split in action!"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Branch-Coverage Splitter (split) & Scoped Custom Tactic Macro (local macro_rules)",
        takeaway:
          "split automatically generates one verification branch per if/switch path (just like exhaustive branch coverage), while local syntax + local macro_rules lets you define zero-leak custom proof macros scoped cleanly to a section.",
        analogy: {
          world: "Branch-Coverage Splitter & Section-Scoped Tactic Macro",
          setting:
            "Proving a property about code with if or switch branches mirrors 100% branch-coverage testing: split isolates every path cleanly, and local macro_rules packages repeated boilerplate into a reusable block-scoped helper command.",
          icon: "vending",
          bridge: [
            {
              realLife: "Fork every if / switch path",
              inLean: "split",
              familiar: "Branch-coverage case split"
            },
            {
              realLife: "Narrow a local guard variable",
              inLean: "split at h",
              familiar: "Type-guard branch narrowing"
            },
            {
              realLife: "Bottle repeated steps locally",
              inLean: "local macro_rules",
              familiar: "Scoped hygienic IDE macro"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Split a match Expression + <;>",
            caption:
              "Inspect both branches of the match tree! Calling split <;> exact Nat.zero_le _ splits Option Nat into none and some n and proves ≥ 0 across both branches in a single line!",
            durationMs: 2900,
            highlightCode:
              "example (x : Option Nat) : (match x with | none => 0 | some n => n + 1) ≥ 0 := by\n  split <;> exact Nat.zero_le _",
            leanCheck:
              "example (x : Option Nat) : (match x with | none => 0 | some n => n + 1) ≥ 0 := by\n  split <;> exact Nat.zero_le _",
            funTip:
              "Always prefer local syntax and local macro_rules inside section ... end for helper tactics — they stay 100% isolated to your section and never clash with other files!",
            visual: {
              template: "inductive-tree",
              rootLabel: "split (match x : Option Nat)",
              rootType: "Branch coverage",
              probe: {
                label: "Check some n",
                targetBranchIndex: 1
              },
              branches: [
                {
                  ctor: "| none => 0",
                  payload: "Goal reduces to 0 ≥ 0",
                  result: "Closed by Nat.zero_le _",
                  role: "value"
                },
                {
                  ctor: "| some n => n + 1",
                  payload: "Goal reduces to n + 1 ≥ 0",
                  result: "Closed by Nat.zero_le _",
                  active: true,
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Local Tactic Macro Pipeline",
            caption:
              "Step across the 3-stage recipe! Declaring local syntax registers the keyword, local macro_rules defines its expansion, and calling triv_pair inside by runs constructor <;> assumption.",
            durationMs: 2900,
            highlightCode:
              "section LocalMacroO2\n  local syntax \"triv_pair\" : tactic\n  local macro_rules\n    | `(tactic| triv_pair) => `(tactic| constructor <;> assumption)\n\n  example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n    triv_pair\nend LocalMacroO2",
            leanCheck:
              "section LocalMacroO2\n  local syntax \"triv_pair\" : tactic\n  local macro_rules\n    | `(tactic| triv_pair) => `(tactic| constructor <;> assumption)\n\n  example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n    triv_pair\nend LocalMacroO2",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "DEFINING A SCOPED TACTIC MACRO",
              stations: [
                {
                  id: "sm-o2-1",
                  label: "local syntax",
                  item: "triv_pair",
                  status: "ok",
                  note: "Extends the tactic parser strictly inside this section with token triv_pair."
                },
                {
                  id: "sm-o2-2",
                  label: "macro_rules",
                  item: "ctor<;>assum",
                  status: "ok",
                  note: "Maps the custom syntax node to constructor <;> assumption hygienically."
                },
                {
                  id: "sm-o2-3",
                  label: "Invoke in by",
                  item: "triv_pair",
                  status: "ok",
                  note: "Expands cleanly during elaboration and discharges both conjunction goals."
                }
              ],
              interactiveStep: 0,
              hint: "Click each station to trace syntax declaration through invocation!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Zero Global Leakage After end",
            caption:
              "Flip the scope curtain! Once end LocalMacroO3 closes, local syntax disappears completely — zero global parser pollution and safe to reuse the same name elsewhere.",
            durationMs: 2900,
            highlightCode:
              "def myMaxO3 (a b : Nat) : Nat := if a ≤ b then b else a\nexample (a b : Nat) : a ≤ myMaxO3 a b := by\n  unfold myMaxO3\n  split\n  · assumption\n  · exact Nat.le_refl a",
            leanCheck:
              "def myMaxO3 (a b : Nat) : Nat := if a ≤ b then b else a\nexample (a b : Nat) : a ≤ myMaxO3 a b := by\n  unfold myMaxO3\n  split\n  · assumption\n  · exact Nat.le_refl a",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "SECTION-LOCAL MACRO HYGIENE",
              scenes: [
                {
                  id: "sm-o3-s1",
                  triggerLabel: "Inside Section",
                  contextItems: [
                    { name: "triv_pair", value: "active tactic", visible: true, highlight: true },
                    { name: "split", value: "built-in", visible: true }
                  ],
                  goalOrResult: "triv_pair parses and expands",
                  note: "Inside section ... end, local syntax extends the tactic grammar safely."
                },
                {
                  id: "sm-o3-s2",
                  triggerLabel: "After end",
                  contextItems: [
                    { name: "triv_pair", value: "out of scope", visible: false },
                    { name: "split", value: "built-in", visible: true, highlight: true }
                  ],
                  goalOrResult: "Clean global parser state!",
                  note: "Closing the section tears down local syntax automatically — zero leaks!"
                }
              ],
              initialScene: 0,
              hint: "Toggle inside vs after section to verify zero global parser leakage!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Eliminating ite / match Splitters & Hygienic Quasi-Quoted Syntax Macros",
        takeaway:
          "split automatically locates the generated splitter theorem for ite, dite, or compiled match expressions, while Lean 4's built-in hygienic macro system lets you extend the tactic grammar with local syntax and quasi-quoted local macro_rules.",
        analogy: {
          world: "Compiled Match Splitters & Hygienic Quasi-Quoted Macros",
          setting:
            "In Lean 4, every match expression compiles with a helper splitter lemma that split invokes automatically; meanwhile, tactics themselves are just extensible syntax macros rewritten via hygienic quasi-quotations.",
          icon: "microscope",
          bridge: [
            {
              realLife: "Invoke compiled splitter",
              inLean: "split / split at h",
              familiar: "Decidable / match eliminator"
            },
            {
              realLife: "Extend tactic grammar",
              inLean: "local syntax ... : tactic",
              familiar: "Extensible parser production"
            },
            {
              realLife: "Quasi-quoted macro rewrite",
              inLean: "local macro_rules",
              familiar: "Hygienic Scheme/Template macro"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Eliminating ite via split",
            caption:
              "Click both branches of the ite eliminator! After unfolding myMaxF1, split applies Lean's built-in if-splitter, yielding the positive branch (h : a ≤ b) and negative branch (h : ¬ a ≤ b).",
            durationMs: 2900,
            highlightCode:
              "def myMaxF1 (a b : Nat) : Nat := if a ≤ b then b else a\nexample (a b : Nat) : a ≤ myMaxF1 a b := by\n  unfold myMaxF1\n  split\n  · assumption\n  · exact Nat.le_refl a",
            leanCheck:
              "def myMaxF1 (a b : Nat) : Nat := if a ≤ b then b else a\nexample (a b : Nat) : a ≤ myMaxF1 a b := by\n  unfold myMaxF1\n  split\n  · assumption\n  · exact Nat.le_refl a",
            funTip:
              "Lean 4 generates a specialized .split theorem for every match expression so split produces at most n cases — even when overlapping wildcard patterns would cause naive cases to explode!",
            visual: {
              template: "inductive-tree",
              rootLabel: "ite Splitter (a ≤ b)",
              rootType: "Decidable (a ≤ b)",
              probe: {
                label: "Inspect isFalse",
                targetBranchIndex: 1
              },
              branches: [
                {
                  ctor: "isTrue (h : a ≤ b)",
                  payload: "Target simplifies to a ≤ b",
                  result: "assumption closes via h",
                  role: "proof"
                },
                {
                  ctor: "isFalse (h : ¬ a ≤ b)",
                  payload: "Target simplifies to a ≤ a",
                  result: "Nat.le_refl a closes",
                  active: true,
                  role: "value"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. AST Zoom: Macro Expansion",
            caption:
              "Zoom through the AST stages! Watch the surface syntax node triv_pair expand hygienically via local macro_rules into constructor <;> assumption and elaborate to ⟨hp, hq⟩.",
            durationMs: 2900,
            highlightCode:
              "section LocalMacroF2\n  local syntax \"triv_pair\" : tactic\n  local macro_rules\n    | `(tactic| triv_pair) => `(tactic| constructor <;> assumption)\n\n  example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n    triv_pair\nend LocalMacroF2",
            leanCheck:
              "section LocalMacroF2\n  local syntax \"triv_pair\" : tactic\n  local macro_rules\n    | `(tactic| triv_pair) => `(tactic| constructor <;> assumption)\n\n  example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n    triv_pair\nend LocalMacroF2",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "HYGIENIC MACRO AST EXPANSION",
              scenes: [
                {
                  id: "sm-f2-s1",
                  triggerLabel: "1. Surface Syntax",
                  focusedExpr: "triv_pair",
                  contextItems: [
                    { name: "Category", value: "tactic syntax", visible: true, highlight: true }
                  ],
                  goalOrResult: "Parsed by local syntax rule",
                  note: "Parser recognizes triv_pair as a tactic-category AST node."
                },
                {
                  id: "sm-f2-s2",
                  triggerLabel: "2. Macro Rewrite",
                  focusedExpr: "ctor <;> assum",
                  contextItems: [
                    { name: "Rule", value: "local macro_rules", visible: true, highlight: true }
                  ],
                  goalOrResult: "Expanded tactic syntax tree",
                  note: "Quasi-quoted macro_rules rewrites the node into constructor <;> assumption."
                },
                {
                  id: "sm-f2-s3",
                  triggerLabel: "3. Kernel Term",
                  focusedExpr: "⟨hp, hq⟩ : p ∧ q",
                  contextItems: [
                    { name: "Result", value: "Kernel-checked", visible: true, highlight: true }
                  ],
                  goalOrResult: "0 goals — verified proof term",
                  note: "Macro expansion preserves soundness because the kernel still checks the final term!"
                }
              ],
              initialScene: 0,
              hint: "Zoom through surface syntax, macro expansion, and kernel term!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Composing split With Combinators",
            caption:
              "Test both slots in the macro dispenser! Built-in split composes cleanly with <;> across match arms, just like any user-defined macro.",
            durationMs: 2900,
            highlightCode:
              "example (x : Option Nat) : (match x with | none => 0 | some n => n + 1) ≥ 0 := by\n  split <;> exact Nat.zero_le _",
            leanCheck:
              "example (x : Option Nat) : (match x with | none => 0 | some n => n + 1) ≥ 0 := by\n  split <;> exact Nat.zero_le _",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "EXTENSIBLE TACTIC DISPENSER",
              machineLabel: "Hygienic Tactic Macro",
              slots: [
                {
                  id: "sm-f3-s1",
                  coinLabel: "pair",
                  coinType: "macro",
                  outputLabel: "ctor<;>assum",
                  outputType: "tactic AST",
                  chuteShape: "capsule",
                  note: "User macros expand directly into core tactic syntax trees with zero C++ plugins."
                },
                {
                  id: "sm-f3-s2",
                  coinLabel: "if",
                  coinType: "splitter",
                  outputLabel: "match arms",
                  outputType: "n subgoals",
                  chuteShape: "ticket",
                  note: "split <;> exact Nat.zero_le _ handles every Option Nat arm uniformly."
                }
              ],
              activeSlot: 0,
              hint: "Drop a coin to inspect macro expansion vs splitter dispatch!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Replacing Manual destruct (dec ...) With split & Native Extensible Tactics",
        takeaway:
          "Instead of Coq's verbose destruct (Nat.eq_dec x 0) eqn:H boilerplate, Lean's split / split at h splits ite and match automatically, while local syntax + local macro_rules replaces external Ltac2 plugins with first-class in-language syntax macros.",
        analogy: {
          world: "Automatic split (vs Coq destruct dec) & In-Language Tactic Macros",
          setting:
            "Provers coming from Coq/Rocq or Isabelle immediately love two ergonomics here: split handles nested if/match terms without naming decidability witnesses, and local macro_rules lets you write lightweight tactic DSLs in three lines right inside a section.",
          icon: "quest",
          bridge: [
            {
              realLife: "Auto-split if / match",
              inLean: "split / split at h",
              familiar: "Coq destruct (dec ...) eqn:H"
            },
            {
              realLife: "Sweep every match arm",
              inLean: "split <;> ...",
              familiar: "Case-split + uniform discharge"
            },
            {
              realLife: "Zero-plugin tactic DSL",
              inLean: "local syntax + local macro_rules",
              familiar: "Ltac2 / Eisbach in-language"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. split at h Without Naming dec",
            caption:
              "Click through the sequent! Calling split at h splits the embedded if x = 0 inside hypothesis h without manually naming a decidability lemma — closing the false branch by contradiction.",
            durationMs: 2900,
            highlightCode:
              "example (x : Nat) (h : (if x = 0 then 1 else 2) = 1) : x = 0 := by\n  split at h\n  · assumption\n  · contradiction",
            leanCheck:
              "example (x : Nat) (h : (if x = 0 then 1 else 2) = 1) : x = 0 := by\n  split at h\n  · assumption\n  · contradiction",
            funTip:
              "Unlike Coq's Ltac (which had a separate non-hygienic language), Lean 4 tactic macros share the exact same parser and hygienic macro expander as ordinary notation!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "SPLIT AT H WITHOUT DEC BOILERPLATE",
              scenes: [
                {
                  id: "sm-p1-s1",
                  triggerLabel: "Start: if inside h",
                  focusedExpr: "h : (if x=0 ..)=1",
                  contextItems: [
                    { name: "h", value: "(if x=0 ..) = 1", visible: true, highlight: true }
                  ],
                  goalOrResult: "⊢ x = 0",
                  note: "In Coq you would name Nat.eq_dec x 0; in Lean, just write split at h."
                },
                {
                  id: "sm-p1-s2",
                  triggerLabel: "isTrue branch",
                  focusedExpr: "h_1 : x = 0",
                  contextItems: [
                    { name: "h_1", value: "x = 0", visible: true, highlight: true },
                    { name: "h", value: "1 = 1", visible: true }
                  ],
                  goalOrResult: "⊢ x = 0 (assumption)",
                  note: "True branch injects x = 0 directly into local context."
                },
                {
                  id: "sm-p1-s3",
                  triggerLabel: "isFalse branch",
                  focusedExpr: "h : 2 = 1",
                  contextItems: [
                    { name: "h", value: "2 = 1 (absurd)", visible: true, highlight: true }
                  ],
                  goalOrResult: "Closed via contradiction",
                  note: "False branch reduces h to 2 = 1, discharged immediately."
                }
              ],
              initialScene: 0,
              hint: "Click each branch to compare split at h against manual destruct!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Sweeping Match Branches With <;>",
            caption:
              "Inspect both Option arms! split <;> exact Nat.zero_le _ splits the match and uniformly discharges every resulting arm in one line.",
            durationMs: 2900,
            highlightCode:
              "example (x : Option Nat) : (match x with | none => 0 | some n => n + 1) ≥ 0 := by\n  split <;> exact Nat.zero_le _",
            leanCheck:
              "example (x : Option Nat) : (match x with | none => 0 | some n => n + 1) ≥ 0 := by\n  split <;> exact Nat.zero_le _",
            visual: {
              template: "inductive-tree",
              rootLabel: "split <;> exact Nat.zero_le _",
              rootType: "match x : Option Nat",
              probe: {
                label: "Inspect none arm",
                targetBranchIndex: 0
              },
              branches: [
                {
                  ctor: "| none => 0",
                  payload: "Subgoal: 0 ≥ 0",
                  result: "Discharged by Nat.zero_le _",
                  active: true,
                  role: "proof"
                },
                {
                  ctor: "| some n => n + 1",
                  payload: "Subgoal: n + 1 ≥ 0",
                  result: "Discharged by Nat.zero_le _",
                  role: "value"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Scoped Tactic DSL With Zero Leak",
            caption:
              "Flip the scope curtain! Wrapping local syntax and local macro_rules in section ... end keeps custom proof shortcuts strictly confined to that section.",
            durationMs: 2900,
            highlightCode:
              "section LocalMacroP3\n  local syntax \"triv_pair\" : tactic\n  local macro_rules\n    | `(tactic| triv_pair) => `(tactic| constructor <;> assumption)\n\n  example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n    triv_pair\nend LocalMacroP3",
            leanCheck:
              "section LocalMacroP3\n  local syntax \"triv_pair\" : tactic\n  local macro_rules\n    | `(tactic| triv_pair) => `(tactic| constructor <;> assumption)\n\n  example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n    triv_pair\nend LocalMacroP3",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "SCOPED LOCAL MACRO_RULES",
              scenes: [
                {
                  id: "sm-p3-s1",
                  triggerLabel: "section LocalMacroP3",
                  contextItems: [
                    { name: "triv_pair", value: "scoped macro", visible: true, highlight: true }
                  ],
                  goalOrResult: "triv_pair closes p ∧ q",
                  note: "Macro operates cleanly inside the section without altering global syntax."
                },
                {
                  id: "sm-p3-s2",
                  triggerLabel: "end LocalMacroP3",
                  contextItems: [
                    { name: "triv_pair", value: "unregistered", visible: false }
                  ],
                  goalOrResult: "Global grammar untouched!",
                  note: "Downstream sections and imports see zero stray tactic extensions."
                }
              ],
              initialScene: 0,
              hint: "Toggle section open vs closed to verify strict local isolation!"
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #27 — Ch. 6: Interacting with Lean — protected, export, open & _root_
  // ===========================================================================
  {
    id: "tpil4-interact-protected-export-open",
    conceptTag: "protected, open & export",
    summary:
      "Marking a declaration protected forces callers to keep its namespace prefix even after open (and even after export!), while selective open, hiding, renaming, and _root_ give fine-grained control over names.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Interacting-with-Lean/",
      sectionId: "more-on-namespaces",
      quoteExact:
        "We can prevent the shorter alias from being created by using the protected keyword",
      fallbackIndex: 4
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "VIP Full-Name Badge Guard (protected) & Speed-Dial Controls (open / export / _root_)",
        takeaway:
          "Opening a namespace creates handy short nicknames — unless a name wears a protected VIP badge, which ALWAYS insists on its full last name (BadgeB1.secret) so common names never bump into each other!",
        analogy: {
          world: "VIP Full-Name Badge Guard & Speed-Dial Controls",
          setting:
            "Picture a conference hall where opening a team's door lets everyone go by first names (greet) — EXCEPT VIP guards marked protected, who refuse bare nicknames (secret) and insist on their full badge (BadgeB1.secret)!",
          icon: "curtain",
          bridge: [
            { realLife: "Must wear full last name", inLean: "protected def secret" },
            { realLife: "Pick speed-dial names", inLean: "open BadgeB2 (greet)" },
            { realLife: "Jump to top-level shelf", inLean: "_root_.Nat" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. VIP Full-Name Badge Gate",
            caption:
              "Scan all three guests after open BadgeB1! Regular greet walks right in by nickname, bare secret gets turned away because it is protected, and full BadgeB1.secret sails right through!",
            durationMs: 3100,
            highlightCode:
              "namespace BadgeB1\n  def greet : Nat := 1\n  protected def secret : Nat := 2\nend BadgeB1\n\nsection OpenB1\n  open BadgeB1\n  example : greet = 1 := rfl\n  example : BadgeB1.secret = 2 := rfl\nend OpenB1",
            leanCheck:
              "namespace BadgeB1\n  def greet : Nat := 1\n  protected def secret : Nat := 2\nend BadgeB1\n\nsection OpenB1\n  open BadgeB1\n  example : greet = 1 := rfl\n  example : BadgeB1.secret = 2 := rfl\n  /--\nerror: Unknown identifier `secret`\n-/\n  #guard_msgs in\n  #check secret\nend OpenB1",
            funTip:
              "Notice that protected does NOT mean hidden or private! Anyone can still use BadgeB1.secret — Lean just asks you to say its family name out loud so it never collides with another secret!",
            visual: {
              template: "bouncer-gate",
              title: "VIP FULL-NAME BADGE CHECK",
              gateRule: "After open BadgeB1, normal names work short, but protected names require the BadgeB1 prefix",
              scannerLabel: "VIP Badge Scanner",
              visitors: [
                {
                  id: "peo-b1-v1",
                  name: "greet",
                  badge: "Regular name",
                  pass: true,
                  verdict: "Short name welcomed",
                  reason: "greet is a normal definition, so open BadgeB1 creates the handy short nickname!"
                },
                {
                  id: "peo-b1-v2",
                  name: "secret",
                  badge: "Missing prefix",
                  pass: false,
                  verdict: "Nickname turned away",
                  reason: "secret is marked protected, so open BadgeB1 refuses to create a bare short nickname!"
                },
                {
                  id: "peo-b1-v3",
                  name: "BadgeB1.secret",
                  badge: "Full VIP tag",
                  pass: true,
                  verdict: "Full badge accepted",
                  reason: "Saying the full name BadgeB1.secret works anywhere — protected is public, just full-name only!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Pick, Hide, or Rename Speed-Dials",
            caption:
              "Flip the scope curtain! Instead of opening an entire namespace, you can cherry-pick open BadgeB2 (greet), skip one with hiding wave, or give it a fresh nickname with renaming greet → hi!",
            durationMs: 3000,
            highlightCode:
              "namespace BadgeB2\n  def greet : Nat := 1\n  def wave : Nat := 3\nend BadgeB2\n\nsection ControlsB2\n  open BadgeB2 (greet)\n  example : greet = 1 := rfl\nend ControlsB2\n\nsection RenameB2\n  open BadgeB2 renaming greet → hi\n  example : hi = 1 := rfl\nend RenameB2",
            leanCheck:
              "namespace BadgeB2\n  def greet : Nat := 1\n  def wave : Nat := 3\nend BadgeB2\n\nsection ControlsB2\n  open BadgeB2 (greet)\n  example : greet = 1 := rfl\nend ControlsB2\n\nsection HideB2\n  open BadgeB2 hiding wave\n  example : greet = 1 := rfl\nend HideB2\n\nsection RenameB2\n  open BadgeB2 renaming greet → hi\n  example : hi = 1 := rfl\nend RenameB2",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "SPEED-DIAL CONTROLS FOR OPEN",
              scenes: [
                {
                  id: "peo-b2-s1",
                  triggerLabel: "open (greet)",
                  contextItems: [
                    { name: "greet", value: "1 (picked!)", visible: true, highlight: true },
                    { name: "wave", value: "stayed closed", visible: false }
                  ],
                  goalOrResult: "Only greet enters scope",
                  note: "Parentheses pick strictly the names you want on your speed-dial!"
                },
                {
                  id: "peo-b2-s2",
                  triggerLabel: "hiding wave",
                  contextItems: [
                    { name: "greet", value: "1 (visible)", visible: true, highlight: true },
                    { name: "wave", value: "hidden away", visible: false }
                  ],
                  goalOrResult: "All except wave open",
                  note: "hiding opens everything except a clashing name you want to skip."
                },
                {
                  id: "peo-b2-s3",
                  triggerLabel: "renaming → hi",
                  contextItems: [
                    { name: "hi", value: "alias for 1", visible: true, highlight: true },
                    { name: "wave", value: "3 (visible)", visible: true }
                  ],
                  goalOrResult: "hi = 1 works directly!",
                  note: "renaming gives greet a friendly local nickname hi right on the spot!"
                }
              ],
              initialScene: 0,
              hint: "Click each open style to see which names appear on your desk!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Re-Export & Top-Shelf _root_",
            caption:
              "Try each plug in the lookup socket! Inside a room, export shares a name under the new room's address, and if a local name shadows Nat, _root_.Nat reaches straight up to the real built-in Nat!",
            durationMs: 3000,
            highlightCode:
              "namespace ShadowB3\n  def Nat := String\n  example : (_root_.Nat) = _root_.Nat := rfl\nend ShadowB3",
            leanCheck:
              "namespace SrcB3\n  def greet : Nat := 1\nend SrcB3\n\nnamespace BoxB3\n  export SrcB3 (greet)\n  example : BoxB3.greet = 1 := rfl\nend BoxB3\n\nnamespace ShadowB3\n  def Nat := String\n  example : (_root_.Nat) = _root_.Nat := rfl\nend ShadowB3",
            visual: {
              template: "adapter-socket",
              socketName: "Name Lookup",
              socketSignature: "export & _root_ escape",
              callExample: "_root_.Nat",
              promptHint: "Click each plug to test export, _root_, and bare protected names!",
              adapters: [
                {
                  id: "peo-b3-a1",
                  typeName: "export greet",
                  instanceName: "BoxB3.greet",
                  behavior: "Copies greet into BoxB3 so callers find BoxB3.greet",
                  sampleResult: "1 (Found!)",
                  available: true,
                  selected: true
                },
                {
                  id: "peo-b3-a2",
                  typeName: "_root_.Nat",
                  instanceName: "Top shelf",
                  behavior: "Jumps past local ShadowB3.Nat straight to real Nat",
                  sampleResult: "Built-in Nat",
                  available: true
                },
                {
                  id: "peo-b3-a3",
                  typeName: "bare secret",
                  instanceName: "No prefix",
                  behavior: "Protected VIP refuses short nickname even after open",
                  sampleResult: "Unknown id!",
                  available: false
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Import Hygiene: Qualified-Only protected, Selective/Renamed Imports, & Barrel export",
        takeaway:
          "Think of protected as a namespace-required static member (never flattened by open), open M (a) / hiding / renaming as TypeScript named and aliased imports, and export inside a namespace as a barrel index.ts re-export!",
        analogy: {
          world: "Import Hygiene: Qualified-Only Statics & Barrel Re-Exports",
          setting:
            "Large codebases avoid global identifier collisions with qualified statics, selective aliased imports (import { greet as hi }), and curated barrel re-export files — Lean builds all three directly into namespaces.",
          icon: "scanner",
          bridge: [
            {
              realLife: "Qualified-only symbol",
              inLean: "protected def secret",
              familiar: "Namespace-required static"
            },
            {
              realLife: "Selective or aliased import",
              inLean: "open M (a) / renaming a → hi",
              familiar: "import { a as hi } from M"
            },
            {
              realLife: "Re-export facade",
              inLean: "export Src (greet)",
              familiar: "Barrel index.ts re-export"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Qualified-Only Import Guard",
            caption:
              "Test all three references after open BadgeO1! Non-protected greet flattens into local scope, while protected secret refuses unqualified access until qualified as BadgeO1.secret.",
            durationMs: 2900,
            highlightCode:
              "namespace BadgeO1\n  def greet : Nat := 1\n  protected def secret : Nat := 2\nend BadgeO1\n\nsection OpenO1\n  open BadgeO1\n  example : greet = 1 := rfl\n  example : BadgeO1.secret = 2 := rfl\nend OpenO1",
            leanCheck:
              "namespace BadgeO1\n  def greet : Nat := 1\n  protected def secret : Nat := 2\nend BadgeO1\n\nsection OpenO1\n  open BadgeO1\n  example : greet = 1 := rfl\n  example : BadgeO1.secret = 2 := rfl\n  /--\nerror: Unknown identifier `secret`\n-/\n  #guard_msgs in\n  #check secret\nend OpenO1",
            funTip:
              "Unlike Java or C# where protected means subclass-only visibility, Lean's protected is 100% public — it ONLY prevents open from creating an unqualified short alias!",
            visual: {
              template: "bouncer-gate",
              title: "QUALIFIED-ONLY STATIC GUARD",
              gateRule: "protected allows public qualified calls (BadgeO1.secret) while refusing bare open flattening",
              scannerLabel: "Import Guard",
              visitors: [
                {
                  id: "peo-o1-v1",
                  name: "greet",
                  badge: "Public export",
                  pass: true,
                  verdict: "Unqualified import ok",
                  reason: "Standard declarations flatten cleanly into scope on open BadgeO1."
                },
                {
                  id: "peo-o1-v2",
                  name: "secret",
                  badge: "protected def",
                  pass: false,
                  verdict: "Prefix required here",
                  reason: "protected blocks the short alias so common names never shadow outer symbols."
                },
                {
                  id: "peo-o1-v3",
                  name: "BadgeO1.secret",
                  badge: "Qualified ref",
                  pass: true,
                  verdict: "Qualified symbol resolved",
                  reason: "Qualified BadgeO1.secret compiles cleanly — protected is not private!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Selective, Hiding & Aliased Opens",
            caption:
              "Flip through the scope curtain! Just like destructured ES imports, Lean lets you whitelist specific names, exclude collisions with hiding, or alias with renaming.",
            durationMs: 2900,
            highlightCode:
              "namespace BadgeO2\n  def greet : Nat := 1\n  def wave : Nat := 3\nend BadgeO2\n\nsection OpenO2\n  open BadgeO2 renaming greet → hi\n  example : hi = 1 := rfl\nend OpenO2",
            leanCheck:
              "namespace BadgeO2\n  def greet : Nat := 1\n  def wave : Nat := 3\nend BadgeO2\n\nsection PickO2\n  open BadgeO2 (greet)\n  example : greet = 1 := rfl\nend PickO2\n\nsection HideO2\n  open BadgeO2 hiding wave\n  example : greet = 1 := rfl\nend HideO2\n\nsection RenameO2\n  open BadgeO2 renaming greet → hi\n  example : hi = 1 := rfl\nend RenameO2",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "SELECTIVE & ALIASED IMPORTS",
              scenes: [
                {
                  id: "peo-o2-s1",
                  triggerLabel: "open (greet)",
                  contextItems: [
                    { name: "greet", value: "imported", visible: true, highlight: true },
                    { name: "wave", value: "excluded", visible: false }
                  ],
                  goalOrResult: "import { greet } from BadgeO2",
                  note: "Imports only the named symbols without polluting local scope."
                },
                {
                  id: "peo-o2-s2",
                  triggerLabel: "renaming → hi",
                  contextItems: [
                    { name: "hi", value: "greet alias", visible: true, highlight: true },
                    { name: "wave", value: "imported", visible: true }
                  ],
                  goalOrResult: "import { greet as hi }",
                  note: "Resolves name clashes by aliasing right at the open statement."
                }
              ],
              initialScene: 0,
              hint: "Switch import styles to inspect what enters local scope!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Barrel Re-Export & Namespace Dial",
            caption:
              "Rotate the dial across selective open, hiding, renaming, and barrel export inside a facade namespace!",
            durationMs: 2900,
            highlightCode:
              "namespace SrcO3\n  def greet : Nat := 1\n  protected def secret : Nat := 2\nend SrcO3\n\nnamespace FacadeO3\n  export SrcO3 (greet secret)\n  example : FacadeO3.greet = 1 := rfl\n  example : FacadeO3.secret = 2 := rfl\nend FacadeO3",
            leanCheck:
              "namespace SrcO3\n  def greet : Nat := 1\n  protected def secret : Nat := 2\nend SrcO3\n\nnamespace FacadeO3\n  export SrcO3 (greet secret)\n  example : FacadeO3.greet = 1 := rfl\n  example : FacadeO3.secret = 2 := rfl\nend FacadeO3",
            visual: {
              template: "dependent-dial",
              title: "NAMESPACE IMPORT & FACADE TOOLS",
              signature: "open (..) / hiding / renaming / export",
              inputParam: "Namespace tool",
              cases: [
                {
                  id: "peo-o3-c1",
                  inputValue: "open (a)",
                  inputBadge: "Pick",
                  resultingType: "Selective import",
                  sampleOutput: "open M (greet)",
                  note: "Brings only explicitly listed identifiers into the current section.",
                  role: "value",
                  selected: true
                },
                {
                  id: "peo-o3-c2",
                  inputValue: "hiding",
                  inputBadge: "Exclude",
                  resultingType: "Blacklist symbol",
                  sampleOutput: "hiding wave",
                  note: "Opens all non-protected names except the listed exclusions.",
                  role: "type"
                },
                {
                  id: "peo-o3-c3",
                  inputValue: "renaming",
                  inputBadge: "Alias",
                  resultingType: "Alias on import",
                  sampleOutput: "greet → hi",
                  note: "Rebinds a symbol under a fresh local name to avoid collisions.",
                  role: "effect"
                },
                {
                  id: "peo-o3-c4",
                  inputValue: "export",
                  inputBadge: "Barrel",
                  resultingType: "Re-export facade",
                  sampleOutput: "export M (g)",
                  note: "Permanently exposes aliases in the enclosing namespace (preserving protected!).",
                  role: "prop"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Qualified-Only Exports (protected Survives export!), Selective Opens, & _root_",
        takeaway:
          "Lean's protected mirrors Haskell's qualified-only APIs and even survives re-exporting via export inside a facade namespace; combine with hiding, renaming, and _root_ for collision-free module namespaces.",
        analogy: {
          world: "Qualified-Only Exports, Selective Opens & Root Disambiguation",
          setting:
            "Just as Haskell modules rely on qualified imports and hiding lists while OCaml uses explicit module paths, Lean pairs qualified-only protected bindings with lexical open controls and _root_ escape hatches.",
          icon: "curtain",
          bridge: [
            {
              realLife: "Resist unqualified open",
              inLean: "protected def",
              familiar: "Haskell qualified-only export"
            },
            {
              realLife: "Exclude or alias on open",
              inLean: "hiding / renaming",
              familiar: "Haskell import hiding"
            },
            {
              realLife: "Absolute root escape",
              inLean: "_root_.Nat",
              familiar: "OCaml top-level path"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Lexical open Controls & _root_",
            caption:
              "Flip the scope curtain! Watch open ... hiding and _root_.Nat resolve name shadowing cleanly inside a local namespace without affecting surrounding modules.",
            durationMs: 2900,
            highlightCode:
              "namespace ShadowF1\n  def Nat := String\n  example : (_root_.Nat) = _root_.Nat := rfl\nend ShadowF1",
            leanCheck:
              "namespace ModF1\n  def greet : Nat := 1\n  def wave : Nat := 3\nend ModF1\n\nsection OpenF1\n  open ModF1 hiding wave\n  example : greet = 1 := rfl\nend OpenF1\n\nnamespace ShadowF1\n  def Nat := String\n  example : (_root_.Nat) = _root_.Nat := rfl\nend ShadowF1",
            funTip:
              "Subtle Lean 4 fact: re-exporting a protected symbol via export Src (secret) inside BoxF2 creates BoxF2.secret — AND preserves its protected flag so opening BoxF2 STILL requires BoxF2.secret!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "SHADOWING & _ROOT_ DISAMBIGUATION",
              scenes: [
                {
                  id: "peo-f1-s1",
                  triggerLabel: "Inside ShadowF1",
                  contextItems: [
                    { name: "Nat", value: "String (shadow)", visible: true, highlight: true },
                    { name: "_root_.Nat", value: "Init Nat", visible: true }
                  ],
                  goalOrResult: "Unqualified Nat resolves to String",
                  note: "Local ShadowF1.Nat shadows the top-level Nat inside this namespace."
                },
                {
                  id: "peo-f1-s2",
                  triggerLabel: "Use _root_.Nat",
                  contextItems: [
                    { name: "_root_.Nat", value: "Init Nat ✓", visible: true, highlight: true }
                  ],
                  goalOrResult: "Bypasses all local shadows!",
                  note: "_root_ anchors lookup at the absolute root namespace regardless of nesting."
                }
              ],
              initialScene: 0,
              hint: "Toggle local lookup vs _root_ escape to see shadow resolution!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. protected Survives export!",
            caption:
              "Scan all three lookups after open BoxF2! BoxF2 re-exported both greet and secret from SrcF2 — greet works bare, yet protected secret STILL insists on BoxF2.secret!",
            durationMs: 2900,
            highlightCode:
              "namespace SrcF2\n  def greet : Nat := 1\n  protected def secret : Nat := 2\nend SrcF2\n\nnamespace BoxF2\n  export SrcF2 (greet secret)\nend BoxF2\n\nsection OpenBoxF2\n  open BoxF2\n  example : greet = 1 := rfl\n  example : BoxF2.secret = 2 := rfl\nend OpenBoxF2",
            leanCheck:
              "namespace SrcF2\n  def greet : Nat := 1\n  protected def secret : Nat := 2\nend SrcF2\n\nnamespace BoxF2\n  export SrcF2 (greet secret)\nend BoxF2\n\nsection OpenBoxF2\n  open BoxF2\n  example : greet = 1 := rfl\n  example : BoxF2.secret = 2 := rfl\n  /--\nerror: Unknown identifier `secret`\n-/\n  #guard_msgs in\n  #check secret\nend OpenBoxF2",
            visual: {
              template: "bouncer-gate",
              title: "PROTECTED SURVIVES RE-EXPORT",
              gateRule: "export copies aliases into the new namespace while preserving the protected flag",
              scannerLabel: "Export Protector",
              visitors: [
                {
                  id: "peo-f2-v1",
                  name: "greet",
                  badge: "Re-exported",
                  pass: true,
                  verdict: "Short alias active",
                  reason: "Non-protected greet opens directly as a short name through BoxF2."
                },
                {
                  id: "peo-f2-v2",
                  name: "secret",
                  badge: "Kept protected",
                  pass: false,
                  verdict: "Qualification still mandatory",
                  reason: "Even after export SrcF2 (secret) and open BoxF2, bare secret is still unknown!"
                },
                {
                  id: "peo-f2-v3",
                  name: "BoxF2.secret",
                  badge: "Facade prefix",
                  pass: true,
                  verdict: "Facade prefix resolved",
                  reason: "BoxF2.secret (or SrcF2.secret) qualifies the alias cleanly and compiles."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. Temporary open vs Persistent export",
            caption:
              "Toggle between open (temporary lexical convenience inside a section) and export (persistent namespace alias exposed to downstream users)!",
            durationMs: 2900,
            highlightCode:
              "namespace ApiF3\n  def greet : Nat := 1\nend ApiF3\n\nsection UseApiF3\n  open ApiF3 renaming greet → hi\n  example : hi = 1 := rfl\nend UseApiF3",
            leanCheck:
              "namespace ApiF3\n  def greet : Nat := 1\nend ApiF3\n\nsection UseApiF3\n  open ApiF3 renaming greet → hi\n  example : hi = 1 := rfl\nend UseApiF3",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "TEMPORARY OPEN VS PERSISTENT EXPORT",
              subtitle: "Always place export inside a dedicated namespace, never at global root!",
              toggleA: "open (Section)",
              toggleB: "export (Namespace)",
              items: [
                {
                  id: "peo-f3-i1",
                  label: "Temp alias",
                  detail: "open lasts strictly until the enclosing section or file ends — invisible to importers.",
                  badge: "Lexical",
                  active: true
                },
                {
                  id: "peo-f3-i2",
                  label: "Re-export API",
                  detail: "export inside a namespace permanently publishes aliases for every downstream importer.",
                  badge: "Public"
                },
                {
                  id: "peo-f3-i3",
                  label: "_root_.Nat",
                  detail: "Prefixing _root_ bypasses both open aliases and local shadowed declarations.",
                  badge: "Absolute"
                }
              ],
              hint: "Toggle between lexical open and persistent namespace export!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Keeping Core Eliminators Collision-Free (Nat.rec, And.intro, Prod.rec Are protected)",
        takeaway:
          "Lean marks every inductive eliminator and ubiquitous constructor (like Nat.rec, Prod.rec, And.intro) protected so opening Nat, List, and Prod together never creates an ambiguous bare rec or intro clash!",
        analogy: {
          world: "Collision-Proof Core Eliminators & Scoped Exports",
          setting:
            "In Coq, importing two modules can silently shadow generic names like rec, intro, or add. Lean prevents that class of bugs at the declaration site via protected — keeping qualified eliminators unambiguous even when many namespaces are open.",
          icon: "scanner",
          bridge: [
            {
              realLife: "Collision-proof recursors",
              inLean: "protected",
              familiar: "Prevents Coq Import clashes"
            },
            {
              realLife: "Scoped module re-export",
              inLean: "namespace B; export A (...)",
              familiar: "Coq Export inside Module"
            },
            {
              realLife: "Absolute root path",
              inLean: "_root_.Nat",
              familiar: "Coq top-level qualification"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Why Core Eliminators Are protected",
            caption:
              "Scan three identifiers after open CoreP1! Marking generic names like secret or rec protected guarantees that opening multiple namespaces never leaves an ambiguous bare name.",
            durationMs: 2900,
            highlightCode:
              "namespace CoreP1\n  def helper : Nat := 1\n  protected def secret : Nat := 2\nend CoreP1\n\nsection UseCoreP1\n  open CoreP1\n  example : helper = 1 := rfl\n  example : CoreP1.secret = 2 := rfl\nend UseCoreP1",
            leanCheck:
              "namespace CoreP1\n  def helper : Nat := 1\n  protected def secret : Nat := 2\nend CoreP1\n\nsection UseCoreP1\n  open CoreP1\n  example : helper = 1 := rfl\n  example : CoreP1.secret = 2 := rfl\n  /--\nerror: Unknown identifier `secret`\n-/\n  #guard_msgs in\n  #check secret\nend UseCoreP1",
            funTip:
              "Lean's inductive elaborator automatically marks every generated .rec, .casesOn, and .noConfusion protected — that is why open Nat never brings bare rec into scope!",
            visual: {
              template: "bouncer-gate",
              title: "COLLISION-PROOF ELIMINATOR GATE",
              gateRule: "Generic names marked protected stay qualified across open so multiple theories coexist cleanly",
              scannerLabel: "Clash Preventer",
              visitors: [
                {
                  id: "peo-p1-v1",
                  name: "Nat.rec",
                  badge: "Qualified elim",
                  pass: true,
                  verdict: "Eliminator resolved safely",
                  reason: "Auto-protected eliminators stay crisp and unambiguous even with many namespaces open."
                },
                {
                  id: "peo-p1-v2",
                  name: "bare secret",
                  badge: "No namespace",
                  pass: false,
                  verdict: "Collision risk refused",
                  reason: "Unqualified secret is not injected by open CoreP1, preventing silent shadowing."
                },
                {
                  id: "peo-p1-v3",
                  name: "CoreP1.secret",
                  badge: "Explicit ns",
                  pass: true,
                  verdict: "Scoped name disambiguated",
                  reason: "Qualified CoreP1.secret resolves unambiguously anywhere in the proof development."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Scoped Export & Open Modifiers",
            caption:
              "Step through the curtain! Combine namespace-local export with selective open, hiding, and renaming to expose clean theory APIs without leaking into global scope.",
            durationMs: 2900,
            highlightCode:
              "namespace TheoryP2\n  def addOne (n : Nat) : Nat := n + 1\n  def extra : Nat := 9\nend TheoryP2\n\nnamespace BundleP2\n  export TheoryP2 (addOne)\nend BundleP2\n\nsection CheckP2\n  open BundleP2 renaming addOne → inc\n  example : inc 4 = 5 := rfl\nend CheckP2",
            leanCheck:
              "namespace TheoryP2\n  def addOne (n : Nat) : Nat := n + 1\n  def extra : Nat := 9\nend TheoryP2\n\nnamespace BundleP2\n  export TheoryP2 (addOne)\nend BundleP2\n\nsection CheckP2\n  open BundleP2 renaming addOne → inc\n  example : inc 4 = 5 := rfl\nend CheckP2",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "THEORY BUNDLE EXPORT & RENAMING",
              scenes: [
                {
                  id: "peo-p2-s1",
                  triggerLabel: "BundleP2 export",
                  contextItems: [
                    { name: "BundleP2.add", value: "re-exported", visible: true, highlight: true },
                    { name: "extra", value: "not exported", visible: false }
                  ],
                  goalOrResult: "Curated namespace facade",
                  note: "export inside BundleP2 exposes only addOne without polluting top-level root."
                },
                {
                  id: "peo-p2-s2",
                  triggerLabel: "open renaming",
                  contextItems: [
                    { name: "inc", value: "addOne alias", visible: true, highlight: true }
                  ],
                  goalOrResult: "inc 4 = 5 by rfl",
                  note: "renaming adapts imported lemma names locally inside CheckP2."
                }
              ],
              initialScene: 0,
              hint: "Click both stages to see curated export + local renaming!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Escaping Shadowed Names With _root_",
            caption:
              "Test each peg in the sorter! Inside a namespace that defines its own Nat, only _root_.Nat reaches the kernel's top-level Init Nat.",
            durationMs: 2900,
            highlightCode:
              "namespace ShadowP3\n  def Nat := String\n  example : (_root_.Nat) = _root_.Nat := rfl\nend ShadowP3",
            leanCheck:
              "namespace ShadowP3\n  def Nat := String\n  example : (_root_.Nat) = _root_.Nat := rfl\nend ShadowP3",
            visual: {
              template: "shape-sorter",
              slotTitle: "RESOLVE TOP-LEVEL INIT NAT",
              slotShape: "circle",
              slotType: "Real Init Nat",
              slotHint: "Inside namespace ShadowP3 where def Nat := String, pick the real Nat!",
              role: "type",
              promptHint: "Click each peg to test how Lean resolves shadowed names!",
              pegs: [
                {
                  id: "peo-p3-p1",
                  label: "_root_.Nat",
                  typeName: "Root path",
                  fits: true,
                  reaction: "Exact match! _root_ jumps straight past local shadows to top-level Nat.",
                  selected: true
                },
                {
                  id: "peo-p3-p2",
                  label: "Nat (local)",
                  typeName: "ShadowP3.Nat",
                  fits: false,
                  reaction: "Shadowed! Inside ShadowP3, bare Nat resolves to String instead."
                },
                {
                  id: "peo-p3-p3",
                  label: "open ShadowP3",
                  typeName: "More shadows",
                  fits: false,
                  reaction: "Still shadowed! Opening ShadowP3 does not escape to the global root."
                }
              ]
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #28 — Ch. 6: Interacting with Lean — Attributes: Global vs local vs scoped
  // ===========================================================================
  {
    id: "tpil4-interact-attributes-local-global",
    conceptTag: "Attributes: local vs scoped",
    summary:
      "Plain attributes like @[simp] stick globally across every importing file, whereas attribute [local simp] peels off at the end of a section and @[scoped simp] activates strictly when its namespace is opened.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Interacting-with-Lean/",
      sectionId: "attributes",
      quoteExact:
        "Most of these commands have global effects, which is to say, they remain in effect not only in the current file, but also in any file that imports it.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Permanent Ink Stamp (@[simp]) vs Sticky Note (local) vs Room Pass (scoped)",
        takeaway:
          "Plain @[simp] is permanent ink that stays active in every file that imports yours — reach for attribute [local simp] (a removable sticky note that peels off at end) or @[scoped simp] (a room pass that wakes up only when someone opens that namespace)!",
        analogy: {
          world: "Permanent Ink Stamp vs Removable Sticky Note vs Room Pass",
          setting:
            "Attaching a helper rule to simp can work in three ways: permanent ink (@[simp]) follows the book everywhere, a removable sticky note (local) peels cleanly off when the section ends, and a room pass (scoped) turns on only when you step inside that namespace!",
          icon: "notebook",
          bridge: [
            { realLife: "Removable sticky note", inLean: "attribute [local simp]" },
            { realLife: "Wakes up inside open room", inLean: "@[scoped simp]" },
            { realLife: "Peels off cleanly at end", inLean: "end SectionName" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Sticky Note Peels Off at end",
            caption:
              "Flip the scope curtain! Inside section LocalB1, attribute [local simp] bumpB1_eq teaches simp how to simplify bumpB1 x; the instant end LocalB1 closes, the sticky note peels right off!",
            durationMs: 3100,
            highlightCode:
              "def bumpB1 (x : Nat) : Nat := x + 1\ntheorem bumpB1_eq (x : Nat) : bumpB1 x = x + 1 := rfl\n\nsection LocalB1\n  attribute [local simp] bumpB1_eq\n  example (x : Nat) : bumpB1 x + 0 = x + 1 := by simp\nend LocalB1",
            leanCheck:
              "def bumpB1 (x : Nat) : Nat := x + 1\ntheorem bumpB1_eq (x : Nat) : bumpB1 x = x + 1 := rfl\n\nsection LocalB1\n  attribute [local simp] bumpB1_eq\n  example (x : Nat) : bumpB1 x + 0 = x + 1 := by simp\nend LocalB1",
            funTip:
              "Testing whether a local rule truly peeled off is super easy: right after end, plain simp cannot simplify bumpB1 x anymore unless you hand it bumpB1_eq by name!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "REMOVABLE LOCAL STICKY NOTE",
              scenes: [
                {
                  id: "alg-b1-s1",
                  triggerLabel: "Inside LocalB1",
                  contextItems: [
                    { name: "bumpB1_eq", value: "active in simp!", visible: true, highlight: true }
                  ],
                  goalOrResult: "bumpB1 x + 0 = x + 1 (by simp!)",
                  note: "The sticky note is stuck on the board, so plain simp knows bumpB1_eq!"
                },
                {
                  id: "alg-b1-s2",
                  triggerLabel: "After end LocalB1",
                  contextItems: [
                    { name: "bumpB1_eq", value: "peeled off!", visible: false }
                  ],
                  goalOrResult: "Plain simp ignores bumpB1!",
                  note: "Closing the section peels off the sticky note — zero surprise side effects!"
                }
              ],
              initialScene: 0,
              hint: "Click both stages to watch the local sticky note stick and peel off!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Permanent Ink vs Sticky Note",
            caption:
              "Toggle between permanent global ink and a removable local sticky note! Right after end LocalB2, fail_if_success simp proves the sticky note is genuinely gone.",
            durationMs: 3000,
            highlightCode:
              "def bumpB2 (x : Nat) : Nat := x + 1\ntheorem bumpB2_eq (x : Nat) : bumpB2 x = x + 1 := rfl\n\nsection LocalB2\n  attribute [local simp] bumpB2_eq\n  example (x : Nat) : bumpB2 x = x + 1 := by simp\nend LocalB2\n\nexample (x : Nat) : bumpB2 x = x + 1 := by\n  fail_if_success simp\n  simp [bumpB2_eq]",
            leanCheck:
              "def bumpB2 (x : Nat) : Nat := x + 1\ntheorem bumpB2_eq (x : Nat) : bumpB2 x = x + 1 := rfl\n\nsection LocalB2\n  attribute [local simp] bumpB2_eq\n  example (x : Nat) : bumpB2 x = x + 1 := by simp\nend LocalB2\n\nexample (x : Nat) : bumpB2 x = x + 1 := by\n  fail_if_success simp\n  simp [bumpB2_eq]",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "PERMANENT INK VS STICKY NOTE",
              subtitle: "Choose how long a simp shortcut stays active",
              toggleA: "Global Ink Stamp",
              toggleB: "Local Sticky Note",
              items: [
                {
                  id: "alg-b2-i1",
                  label: "@[simp] global",
                  detail: "Permanent ink: stays active in the rest of this file AND every other file that imports it!",
                  badge: "Forever",
                  active: true
                },
                {
                  id: "alg-b2-i2",
                  label: "local simp",
                  detail: "Removable sticky note: works only until the current section or namespace ends.",
                  badge: "Section"
                },
                {
                  id: "alg-b2-i3",
                  label: "scoped simp",
                  detail: "Room pass: sleeps quietly until someone explicitly writes open RoomName!",
                  badge: "Opt-in"
                }
              ],
              hint: "Toggle the two tabs to compare permanent stamps against removable notes!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Room Pass Gate (@[scoped simp])",
            caption:
              "Scan all three states at the room-pass gate! Marking dbl_zero with @[scoped simp] inside RoomB3 keeps it asleep outside, then wakes it up the moment you write open RoomB3!",
            durationMs: 3000,
            highlightCode:
              "namespace RoomB3\n  def dbl (x : Nat) : Nat := x + x\n  @[scoped simp] theorem dbl_zero : dbl 0 = 0 := rfl\nend RoomB3\n\nexample : RoomB3.dbl 0 = 0 := by\n  fail_if_success simp\n  simp [RoomB3.dbl_zero]\n\nsection OpenRoomB3\n  open RoomB3\n  example : dbl 0 = 0 := by simp\nend OpenRoomB3",
            leanCheck:
              "namespace RoomB3\n  def dbl (x : Nat) : Nat := x + x\n  @[scoped simp] theorem dbl_zero : dbl 0 = 0 := rfl\nend RoomB3\n\nexample : RoomB3.dbl 0 = 0 := by\n  fail_if_success simp\n  simp [RoomB3.dbl_zero]\n\nsection OpenRoomB3\n  open RoomB3\n  example : dbl 0 = 0 := by simp\nend OpenRoomB3",
            visual: {
              template: "bouncer-gate",
              title: "ROOM PASS ACTIVATION (@[scoped simp])",
              gateRule: "A scoped rule stays dormant until its namespace is opened with open RoomB3",
              scannerLabel: "Room Pass Scanner",
              visitors: [
                {
                  id: "alg-b3-v1",
                  name: "open RoomB3",
                  badge: "Door unlocked",
                  pass: true,
                  verdict: "Scoped rule wakes up",
                  reason: "Opening RoomB3 activates dbl_zero automatically so plain simp closes dbl 0 = 0!"
                },
                {
                  id: "alg-b3-v2",
                  name: "Closed room",
                  badge: "Not opened",
                  pass: false,
                  verdict: "Rule stays fast asleep",
                  reason: "Outside RoomB3 without open, plain simp does not see dbl_zero — zero clutter!"
                },
                {
                  id: "alg-b3-v3",
                  name: "Local section",
                  badge: "Inside block",
                  pass: true,
                  verdict: "Sticky note active now",
                  reason: "Inside its own section, a local simp rule helps cleanly until end."
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Global Registry Pollution vs Block-Scoped Config (local) & Opt-In Feature Flags (scoped)",
        takeaway:
          "Global @[simp] mutates a shared singleton registry visible to every downstream file; attribute [local simp] acts like a block-scoped DI override, and @[scoped simp] works like an opt-in feature flag activated strictly via open.",
        analogy: {
          world: "Global Registry vs Block-Scoped Override & Opt-In Feature Flag",
          setting:
            "Every senior engineer avoids mutating global singletons! Lean gives you the exact architectural controls: local attributes stay confined to one section block, and scoped attributes stay off until callers explicitly opt in with open.",
          icon: "curtain",
          bridge: [
            {
              realLife: "Global registry mutation",
              inLean: "@[simp]",
              familiar: "Global singleton registration"
            },
            {
              realLife: "Block-scoped config",
              inLean: "attribute [local simp]",
              familiar: "Scoped DI override"
            },
            {
              realLife: "Opt-in namespace pack",
              inLean: "@[scoped simp]",
              familiar: "Explicit feature-flag using"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Block-Scoped Override (local)",
            caption:
              "Flip the scope curtain! Registering bumpO1_eq with attribute [local simp] behaves like a try/finally scoped config — guaranteed to tear down cleanly at end LocalO1.",
            durationMs: 2900,
            highlightCode:
              "def bumpO1 (x : Nat) : Nat := x + 1\ntheorem bumpO1_eq (x : Nat) : bumpO1 x = x + 1 := rfl\n\nsection LocalO1\n  attribute [local simp] bumpO1_eq\n  example (x : Nat) : bumpO1 x + 0 = x + 1 := by simp\nend LocalO1\n\nexample (x : Nat) : bumpO1 x = x + 1 := by\n  fail_if_success simp\n  simp [bumpO1_eq]",
            leanCheck:
              "def bumpO1 (x : Nat) : Nat := x + 1\ntheorem bumpO1_eq (x : Nat) : bumpO1 x = x + 1 := rfl\n\nsection LocalO1\n  attribute [local simp] bumpO1_eq\n  example (x : Nat) : bumpO1 x + 0 = x + 1 := by simp\nend LocalO1\n\nexample (x : Nat) : bumpO1 x = x + 1 := by\n  fail_if_success simp\n  simp [bumpO1_eq]",
            funTip:
              "You can even attach attributes retroactively after a theorem is declared using attribute [local simp] myLemma — no need to touch the original definition!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "BLOCK-SCOPED ATTRIBUTE LIFECYCLE",
              scenes: [
                {
                  id: "alg-o1-s1",
                  triggerLabel: "Inside LocalO1",
                  contextItems: [
                    { name: "bumpO1_eq", value: "registered", visible: true, highlight: true }
                  ],
                  goalOrResult: "simp resolves bumpO1 x + 0",
                  note: "Local attribute takes effect strictly for declarations inside LocalO1."
                },
                {
                  id: "alg-o1-s2",
                  triggerLabel: "Past end LocalO1",
                  contextItems: [
                    { name: "bumpO1_eq", value: "torn down", visible: false }
                  ],
                  goalOrResult: "fail_if_success simp confirms clean state!",
                  note: "Teardown is automatic at end — zero state leaks to downstream code."
                }
              ],
              initialScene: 0,
              hint: "Toggle inside vs past end to inspect block-scoped teardown!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Opt-In Feature Flag Gate (scoped)",
            caption:
              "Test all three scopes at the registry gate! @[scoped simp] inside FeatureO2 acts like an opt-in namespace plugin: dormant by default, enabled on open FeatureO2.",
            durationMs: 2900,
            highlightCode:
              "namespace FeatureO2\n  def dbl (x : Nat) : Nat := x + x\n  @[scoped simp] theorem dbl_zero : dbl 0 = 0 := rfl\nend FeatureO2\n\nsection UseFeatureO2\n  open FeatureO2\n  example : dbl 0 = 0 := by simp\nend UseFeatureO2",
            leanCheck:
              "namespace FeatureO2\n  def dbl (x : Nat) : Nat := x + x\n  @[scoped simp] theorem dbl_zero : dbl 0 = 0 := rfl\nend FeatureO2\n\nexample : FeatureO2.dbl 0 = 0 := by\n  fail_if_success simp\n  simp [FeatureO2.dbl_zero]\n\nsection UseFeatureO2\n  open FeatureO2\n  example : dbl 0 = 0 := by simp\nend UseFeatureO2",
            visual: {
              template: "bouncer-gate",
              title: "REGISTRY SCOPE ENFORCEMENT",
              gateRule: "local stays inside one section; scoped stays off until open activates its namespace",
              scannerLabel: "Registry Scope",
              visitors: [
                {
                  id: "alg-o2-v1",
                  name: "local inside",
                  badge: "Active block",
                  pass: true,
                  verdict: "Override live in block",
                  reason: "Inside its section, attribute [local simp] applies cleanly without touching other files."
                },
                {
                  id: "alg-o2-v2",
                  name: "local after",
                  badge: "Past end",
                  pass: false,
                  verdict: "Teardown cleared override",
                  reason: "Once the section closes, the override vanishes — zero registry pollution."
                },
                {
                  id: "alg-o2-v3",
                  name: "open FeatureO2",
                  badge: "Opt-in flag",
                  pass: true,
                  verdict: "Feature pack activated",
                  reason: "Explicit open FeatureO2 enables all @[scoped simp] rules in that namespace."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. Attribute Visibility Dial",
            caption:
              "Spin the dial across global @[simp], local, and scoped attributes to match each scope to the right engineering trade-off.",
            durationMs: 2900,
            highlightCode:
              "def bumpO3 (x : Nat) : Nat := x + 1\ntheorem bumpO3_eq (x : Nat) : bumpO3 x = x + 1 := rfl\nsection LocalO3\n  attribute [local simp] bumpO3_eq\n  example : bumpO3 4 = 5 := by simp\nend LocalO3",
            leanCheck:
              "def bumpO3 (x : Nat) : Nat := x + 1\ntheorem bumpO3_eq (x : Nat) : bumpO3 x = x + 1 := rfl\nsection LocalO3\n  attribute [local simp] bumpO3_eq\n  example : bumpO3 4 = 5 := by simp\nend LocalO3",
            visual: {
              template: "dependent-dial",
              title: "ATTRIBUTE VISIBILITY MATRIX",
              signature: "global / local / scoped",
              inputParam: "Attribute mode",
              cases: [
                {
                  id: "alg-o3-c1",
                  inputValue: "@[simp]",
                  inputBadge: "Global",
                  resultingType: "Global registry",
                  sampleOutput: "Every importer",
                  note: "Persists across the entire file and all transitive importing modules.",
                  role: "effect",
                  selected: true
                },
                {
                  id: "alg-o3-c2",
                  inputValue: "local",
                  inputBadge: "Block",
                  resultingType: "Section only",
                  sampleOutput: "Ends at end",
                  note: "Confined strictly to the current section or namespace; never exported.",
                  role: "value"
                },
                {
                  id: "alg-o3-c3",
                  inputValue: "scoped",
                  inputBadge: "Opt-in",
                  resultingType: "Open-activated",
                  sampleOutput: "open Feature",
                  note: "Exported dormant; wakes up only inside sections that open its namespace.",
                  role: "type"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Environment Extension Attributes & Lexical Scope Hygiene",
        takeaway:
          "Attributes attach metadata to Lean's immutable environment extensions (such as the simp-lemma discrimination tree); choosing local or scoped bounds those extensions lexically instead of mutating every downstream module's default state.",
        analogy: {
          world: "Environment Extension Attributes & Lexical Scope Hygiene",
          setting:
            "Every Lean attribute updates a pure environment extension table. Default global attributes persist in .olean exports forever; local attributes discard at section end; scoped attributes bind to a namespace key activated on open.",
          icon: "curtain",
          bridge: [
            {
              realLife: "Exported metadata tag",
              inLean: "@[simp]",
              familiar: "Global compiler pragma"
            },
            {
              realLife: "Section-local extension",
              inLean: "attribute [local simp]",
              familiar: "Lexically bounded rule"
            },
            {
              realLife: "Namespace-activated tag",
              inLean: "@[scoped simp]",
              familiar: "Activated on open Ns"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Lexical Bounds on Env Extensions",
            caption:
              "Flip the scope curtain! Watch how ScopedF1's @[scoped simp] lemma stays inactive in the environment until open ScopedF1 brings the namespace scope into view.",
            durationMs: 2900,
            highlightCode:
              "namespace ScopedF1\n  def dbl (x : Nat) : Nat := x + x\n  @[scoped simp] theorem dbl_zero : dbl 0 = 0 := rfl\nend ScopedF1\n\nsection OpenF1\n  open ScopedF1\n  example : dbl 0 = 0 := by simp\nend OpenF1",
            leanCheck:
              "namespace ScopedF1\n  def dbl (x : Nat) : Nat := x + x\n  @[scoped simp] theorem dbl_zero : dbl 0 = 0 := rfl\nend ScopedF1\n\nexample : ScopedF1.dbl 0 = 0 := by\n  fail_if_success simp\n  simp [ScopedF1.dbl_zero]\n\nsection OpenF1\n  open ScopedF1\n  example : dbl 0 = 0 := by simp\nend OpenF1",
            funTip:
              "You can open ONLY a namespace's scoped attributes without bringing its identifiers into scope by writing open scoped MyNs!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "SCOPED ENVIRONMENT EXTENSION",
              scenes: [
                {
                  id: "alg-f1-s1",
                  triggerLabel: "Namespace Closed",
                  contextItems: [
                    { name: "dbl_zero", value: "dormant tag", visible: false }
                  ],
                  goalOrResult: "simp does NOT fire dbl_zero",
                  note: "The discrimination tree ignores scoped entries whose namespace is closed."
                },
                {
                  id: "alg-f1-s2",
                  triggerLabel: "open ScopedF1",
                  contextItems: [
                    { name: "dbl_zero", value: "active in simp", visible: true, highlight: true }
                  ],
                  goalOrResult: "dbl 0 = 0 closes via simp!",
                  note: "Opening ScopedF1 activates all scoped attributes keyed under ScopedF1."
                }
              ],
              initialScene: 0,
              hint: "Toggle closed vs open namespace to see scoped attribute activation!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Global .olean vs Local Section State",
            caption:
              "Toggle between global environment attributes and lexically scoped local/scoped attributes to see what survives into downstream imports.",
            durationMs: 2900,
            highlightCode:
              "def bumpF2 (x : Nat) : Nat := x + 1\ntheorem bumpF2_eq (x : Nat) : bumpF2 x = x + 1 := rfl\n\nsection LocalF2\n  attribute [local simp] bumpF2_eq\n  example (x : Nat) : bumpF2 x + 0 = x + 1 := by simp\nend LocalF2",
            leanCheck:
              "def bumpF2 (x : Nat) : Nat := x + 1\ntheorem bumpF2_eq (x : Nat) : bumpF2 x = x + 1 := rfl\n\nsection LocalF2\n  attribute [local simp] bumpF2_eq\n  example (x : Nat) : bumpF2 x + 0 = x + 1 := by simp\nend LocalF2",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "ENVIRONMENT EXTENSION LIFETIMES",
              subtitle: "Compare serialized global tags against section-local and scoped tags",
              toggleA: "Global Attribute",
              toggleB: "Local / Scoped Tag",
              items: [
                {
                  id: "alg-f2-i1",
                  label: "Global @[simp]",
                  detail: "Serialized into the module's .olean environment and active for every transitive importer.",
                  badge: "Global",
                  active: true
                },
                {
                  id: "alg-f2-i2",
                  label: "local simp",
                  detail: "Transient section-level state; automatically popped at end and never serialized.",
                  badge: "Local"
                },
                {
                  id: "alg-f2-i3",
                  label: "scoped simp",
                  detail: "Serialized under its namespace key; enabled strictly inside open or open scoped blocks.",
                  badge: "Scoped"
                }
              ],
              hint: "Toggle between global and local/scoped environment lifetimes!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Inside vs Outside Rewrite Trace",
            caption:
              "Click through the rewrite lens! Watch simp reduce bumpF3 x + 0 inside section LocalF3, while outside end LocalF3 bare simp gets stuck until you explicitly pass [bumpF3_eq].",
            durationMs: 2900,
            highlightCode:
              "def bumpF3 (x : Nat) : Nat := x + 1\ntheorem bumpF3_eq (x : Nat) : bumpF3 x = x + 1 := rfl\n\nsection LocalF3\n  attribute [local simp] bumpF3_eq\n  example (x : Nat) : bumpF3 x + 0 = x + 1 := by simp\nend LocalF3\n\nexample (x : Nat) : bumpF3 x = x + 1 := by\n  fail_if_success simp\n  simp [bumpF3_eq]",
            leanCheck:
              "def bumpF3 (x : Nat) : Nat := x + 1\ntheorem bumpF3_eq (x : Nat) : bumpF3 x = x + 1 := rfl\n\nsection LocalF3\n  attribute [local simp] bumpF3_eq\n  example (x : Nat) : bumpF3 x + 0 = x + 1 := by simp\nend LocalF3\n\nexample (x : Nat) : bumpF3 x = x + 1 := by\n  fail_if_success simp\n  simp [bumpF3_eq]",
            visual: {
              template: "rewrite-lens",
              title: "LOCAL SIMP REWRITE BOUNDARY",
              goalBadge: "Inside vs Outside Section",
              steps: [
                {
                  id: "alg-f3-1",
                  actionLabel: "Inside Section",
                  ruleNote: "attribute [local simp] bumpF3_eq is active: simp rewrites bumpF3 x + 0 → x + 1!",
                  beforeExpr: "",
                  focusExpr: "bumpF3 x + 0",
                  afterExpr: " = x + 1",
                  status: "rewriting",
                  selected: true
                },
                {
                  id: "alg-f3-2",
                  actionLabel: "After end (Stuck)",
                  ruleNote: "Outside end LocalF3, bare simp has no rule for bumpF3 and fails!",
                  beforeExpr: "",
                  focusExpr: "bumpF3 x = x + 1",
                  afterExpr: " (stuck)",
                  status: "stuck"
                },
                {
                  id: "alg-f3-3",
                  actionLabel: "simp [bumpF3_eq]",
                  ruleNote: "Passing the lemma explicitly restores the rewrite cleanly without global state!",
                  beforeExpr: "",
                  focusExpr: "x + 1 = x + 1",
                  afterExpr: " (proved)",
                  status: "proved"
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Controlling Proof-Search Pollution (global / scoped / local vs Coq Hint DBs)",
        takeaway:
          "Uncontrolled global @[simp] rules degrade proof search across an entire library just like reckless Coq Global Hints; Lean gives you local (like Coq Local Hint) plus first-class @[scoped simp] namespace-gated hint sets!",
        analogy: {
          world: "Proof-Search Hygiene: global, local & scoped Hint Sets",
          setting:
            "Veteran Coq and Isabelle users carefully guard their rewrite databases so niche lemmas never loop or slow down unrelated proofs. Lean makes scoped hint activation native to namespaces via @[scoped simp] and attribute [local simp].",
          icon: "curtain",
          bridge: [
            {
              realLife: "Global simp-set entry",
              inLean: "@[simp]",
              familiar: "Coq Global Hint Rewrite"
            },
            {
              realLife: "Section-only simp rule",
              inLean: "attribute [local simp]",
              familiar: "Coq Local Hint"
            },
            {
              realLife: "Open-gated simp bundle",
              inLean: "@[scoped simp]",
              familiar: "Lean-native scoped hint DB"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Section-Local vs Scoped Hints",
            caption:
              "Flip the scope curtain! Just like Coq's Local Hint, attribute [local simp] confines a rewrite rule strictly to the enclosing section, disappearing completely at end.",
            durationMs: 2900,
            highlightCode:
              "def bumpP1 (x : Nat) : Nat := x + 1\ntheorem bumpP1_eq (x : Nat) : bumpP1 x = x + 1 := rfl\n\nsection LocalP1\n  attribute [local simp] bumpP1_eq\n  example (x : Nat) : bumpP1 x + 0 = x + 1 := by simp\nend LocalP1\n\nexample (x : Nat) : bumpP1 x = x + 1 := by\n  fail_if_success simp\n  simp [bumpP1_eq]",
            leanCheck:
              "def bumpP1 (x : Nat) : Nat := x + 1\ntheorem bumpP1_eq (x : Nat) : bumpP1 x = x + 1 := rfl\n\nsection LocalP1\n  attribute [local simp] bumpP1_eq\n  example (x : Nat) : bumpP1 x + 0 = x + 1 := by simp\nend LocalP1\n\nexample (x : Nat) : bumpP1 x = x + 1 := by\n  fail_if_success simp\n  simp [bumpP1_eq]",
            funTip:
              "Even for existing library lemmas, attribute [-simp] locally disables a noisy global simp lemma inside your section without touching the library!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "COQ LOCAL HINT IN LEAN 4",
              scenes: [
                {
                  id: "alg-p1-s1",
                  triggerLabel: "Inside LocalP1",
                  contextItems: [
                    { name: "bumpP1_eq", value: "local simp", visible: true, highlight: true }
                  ],
                  goalOrResult: "simp discharges bumpP1 x + 0",
                  note: "Active only within section LocalP1 — exact analogue of Coq Local Hint."
                },
                {
                  id: "alg-p1-s2",
                  triggerLabel: "After end",
                  contextItems: [
                    { name: "bumpP1_eq", value: "evicted", visible: false }
                  ],
                  goalOrResult: "fail_if_success simp verifies isolation!",
                  note: "Proof search stays lean and predictable everywhere outside the section."
                }
              ],
              initialScene: 0,
              hint: "Switch inside vs outside the section to verify hint isolation!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Open-Gated Scoped Hint Gate",
            caption:
              "Test all three states at the simp-set gate! @[scoped simp] bundles theory-specific rewrites inside TheoryP2 so importers pay zero search cost unless they open TheoryP2.",
            durationMs: 2900,
            highlightCode:
              "namespace TheoryP2\n  def dbl (x : Nat) : Nat := x + x\n  @[scoped simp] theorem dbl_zero : dbl 0 = 0 := rfl\nend TheoryP2\n\nexample : TheoryP2.dbl 0 = 0 := by\n  fail_if_success simp\n  simp [TheoryP2.dbl_zero]\n\nsection UseTheoryP2\n  open TheoryP2\n  example : dbl 0 = 0 := by simp\nend UseTheoryP2",
            leanCheck:
              "namespace TheoryP2\n  def dbl (x : Nat) : Nat := x + x\n  @[scoped simp] theorem dbl_zero : dbl 0 = 0 := rfl\nend TheoryP2\n\nexample : TheoryP2.dbl 0 = 0 := by\n  fail_if_success simp\n  simp [TheoryP2.dbl_zero]\n\nsection UseTheoryP2\n  open TheoryP2\n  example : dbl 0 = 0 := by simp\nend UseTheoryP2",
            visual: {
              template: "bouncer-gate",
              title: "SIMP-SET POLLUTION GUARD",
              gateRule: "Scoped simp lemmas activate strictly inside open TheoryP2 blocks",
              scannerLabel: "Simp-Set Gate",
              visitors: [
                {
                  id: "alg-p2-v1",
                  name: "open TheoryP2",
                  badge: "@[scoped simp]",
                  pass: true,
                  verdict: "Scoped hint DB enabled",
                  reason: "Opening TheoryP2 loads dbl_zero into simp automatically for this block."
                },
                {
                  id: "alg-p2-v2",
                  name: "Unopened ns",
                  badge: "Closed theory",
                  pass: false,
                  verdict: "Zero search pollution",
                  reason: "Without open TheoryP2, unrelated proofs never trigger dbl_zero."
                },
                {
                  id: "alg-p2-v3",
                  name: "local simp",
                  badge: "In section",
                  pass: true,
                  verdict: "Section-only hint active",
                  reason: "Local hints assist the current proof block and expire automatically at end."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. Hint Lifetime Comparison Dial",
            caption:
              "Spin the dial across global, local, and scoped attributes to match each Lean scope to Coq and Isabelle hint management patterns.",
            durationMs: 2900,
            highlightCode:
              "namespace TheoryP3\n  def inc (x : Nat) : Nat := x + 1\n  @[scoped simp] theorem inc_zero : inc 0 = 1 := rfl\nend TheoryP3\n\nsection UseP3\n  open scoped TheoryP3\n  example : TheoryP3.inc 0 = 1 := by simp\nend UseP3",
            leanCheck:
              "namespace TheoryP3\n  def inc (x : Nat) : Nat := x + 1\n  @[scoped simp] theorem inc_zero : inc 0 = 1 := rfl\nend TheoryP3\n\nsection UseP3\n  open scoped TheoryP3\n  example : TheoryP3.inc 0 = 1 := by simp\nend UseP3",
            visual: {
              template: "dependent-dial",
              title: "HINT LIFETIME COMPARISON",
              signature: "global / local / scoped",
              inputParam: "Hint lifetime",
              cases: [
                {
                  id: "alg-p3-c1",
                  inputValue: "global",
                  inputBadge: "Default",
                  resultingType: "Coq Global Hint",
                  sampleOutput: "@[simp] thm",
                  note: "Active everywhere downstream; reserve for confluent canonical normalizers.",
                  role: "effect",
                  selected: true
                },
                {
                  id: "alg-p3-c2",
                  inputValue: "local",
                  inputBadge: "Section",
                  resultingType: "Coq Local Hint",
                  sampleOutput: "local simp",
                  note: "Private to the current section or file — zero export to importers.",
                  role: "value"
                },
                {
                  id: "alg-p3-c3",
                  inputValue: "scoped",
                  inputBadge: "Opt-in",
                  resultingType: "Open-gated DB",
                  sampleOutput: "@[scoped simp]",
                  note: "Opt-in via open Ns or open scoped Ns (attributes only, no name import!).",
                  role: "prop"
                }
              ]
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #29 — Ch. 6: Interacting with Lean — Weak Implicit Arguments {{α}} / ⦃α⦄
  // ===========================================================================
  {
    id: "tpil4-interact-weak-implicits",
    conceptTag: "Weak Implicits {{α}} / ⦃α⦄",
    summary:
      "Regular implicit {α} inserts a placeholder immediately even with no explicit argument after it, whereas weak implicit {{α}} (or ⦃α⦄) waits politely until an explicit argument follows — letting you pass one generic function into a helper that reuses it at multiple types!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Interacting-with-Lean/",
      sectionId: "more-on-implicit-arguments",
      quoteExact:
        "Lean offers a weaker annotation which specifies that a placeholder should only be added before a subsequent explicit argument.",
      fallbackIndex: 2
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Over-Eager Waiter ({α}) vs Polite Waiter ({{α}} / ⦃α⦄)",
        takeaway:
          "Single braces {α} act like an over-eager waiter who immediately locks in one dish type the second you mention the function; double braces {{α}} (or ⦃α⦄) act like a polite waiter who waits until you hand over a real item (like 7 or true), so the same helper can serve BOTH!",
        analogy: {
          world: "Over-Eager Waiter ({α}) vs Polite Waiter ({{α}} / ⦃α⦄)",
          setting:
            "Imagine handing a helper tool to a friend who wants to test it on BOTH a number (7) and a yes/no switch (true). An over-eager {α} helper guesses ONE type right away and gets stuck, while a polite {{α}} helper stays flexible until each real input arrives!",
          icon: "vending",
          bridge: [
            { realLife: "Eager waiter locks type early", inLean: "{α : Type}" },
            { realLife: "Polite waiter waits for input", inLean: "{{α : Type}} / ⦃α : Type⦄" },
            { realLife: "Reuses one helper on 7 & true", inLean: "applyBothB2 idWeakB2" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Polite Machine Waits for Input",
            caption:
              "Test all three coins in the polite vending machine! With {{α : Type}}, mentioning idWeakB1 alone keeps it ready for ANY type — then feeding 7 picks Nat and feeding true picks Bool!",
            durationMs: 3100,
            highlightCode:
              "def idEagerB1 {α : Type} (x : α) : α := x\ndef idWeakB1 {{α : Type}} (x : α) : α := x\ndef idWeakUniB1 ⦃α : Type⦄ (x : α) : α := x\n\nexample : idEagerB1 5 = 5 ∧ idWeakB1 5 = 5 ∧ idWeakUniB1 5 = 5 :=\n  ⟨rfl, rfl, rfl⟩",
            leanCheck:
              "def idEagerB1 {α : Type} (x : α) : α := x\ndef idWeakB1 {{α : Type}} (x : α) : α := x\ndef idWeakUniB1 ⦃α : Type⦄ (x : α) : α := x\n\nexample : idEagerB1 5 = 5 ∧ idWeakB1 5 = 5 ∧ idWeakUniB1 5 = 5 :=\n  ⟨rfl, rfl, rfl⟩",
            funTip:
              "When you pass a real argument right away (like idWeakB1 5), {α}, {{α}}, and ⦃α⦄ all behave identically — the magic difference appears the moment you pass the function itself to another function!",
            visual: {
              template: "vending-machine",
              mode: "curry",
              title: "POLITE {{α}} STAYS REUSABLE",
              machineLabel: "Polite Waiter {{α}}",
              slots: [
                {
                  id: "wi-b1-s1",
                  coinLabel: "wait",
                  coinType: "no arg",
                  outputLabel: "Ready to use",
                  outputType: "∀ {{α}}...",
                  chuteShape: "mini-machine",
                  note: "With no input yet, idWeakB1 stays a flexible helper — not locked to one type!"
                },
                {
                  id: "wi-b1-s2",
                  coinLabel: "7",
                  coinType: "Nat",
                  outputLabel: "7 (as Nat)",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "Once 7 arrives, the polite waiter fills α = Nat and hands back 7!"
                },
                {
                  id: "wi-b1-s3",
                  coinLabel: "true",
                  coinType: "Bool",
                  outputLabel: "true (Bool)",
                  outputType: "Bool",
                  chuteShape: "gem",
                  note: "When true arrives next, the exact same helper fills α = Bool and hands back true!"
                }
              ],
              activeSlot: 0,
              hint: "Click each slot to see {{α}} stay flexible until a real input arrives!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Dual-Order Gate (7 AND true!)",
            caption:
              "Test who passes the dual-order gate! applyBothB2 calls f on BOTH 7 and true — polite idWeakB2 and idWeakUniB2 pass cleanly, while over-eager idEagerB2 gets locked to one type too early!",
            durationMs: 3000,
            highlightCode:
              "def idWeakB2 {{α : Type}} (x : α) : α := x\ndef idWeakUniB2 ⦃α : Type⦄ (x : α) : α := x\ndef applyBothB2 (f : ∀ {{α : Type}}, α → α) : Nat × Bool :=\n  (f 7, f true)\n\nexample : applyBothB2 idWeakB2 = (7, true) := rfl\nexample : applyBothB2 idWeakUniB2 = (7, true) := rfl",
            leanCheck:
              "def idEagerB2 {α : Type} (x : α) : α := x\ndef idWeakB2 {{α : Type}} (x : α) : α := x\ndef idWeakUniB2 ⦃α : Type⦄ (x : α) : α := x\ndef applyBothB2 (f : ∀ {{α : Type}}, α → α) : Nat × Bool :=\n  (f 7, f true)\n\nexample : applyBothB2 idWeakB2 = (7, true) := rfl\nexample : applyBothB2 idWeakUniB2 = (7, true) := rfl\nexample : applyBothB2 (fun {{α}} => @idEagerB2 α) = (7, true) := rfl",
            visual: {
              template: "bouncer-gate",
              title: "DUAL-ORDER HELPER CHECK",
              gateRule: "applyBothB2 needs a helper that stays open for BOTH Nat (7) and Bool (true)",
              scannerLabel: "Dual-Order Check",
              visitors: [
                {
                  id: "wi-b2-v1",
                  name: "idWeakB2",
                  badge: "Polite {{α}}",
                  pass: true,
                  verdict: "Serves both 7 and true",
                  reason: "Double braces wait for each real input, so f 7 picks Nat and f true picks Bool!"
                },
                {
                  id: "wi-b2-v2",
                  name: "idEagerB2",
                  badge: "Eager {α}",
                  pass: false,
                  verdict: "Locked into one type",
                  reason: "Single braces immediately slam in ONE blank slot before seeing 7 or true!"
                },
                {
                  id: "wi-b2-v3",
                  name: "idWeakUniB2",
                  badge: "Unicode ⦃α⦄",
                  pass: true,
                  verdict: "Waits politely for each",
                  reason: "Unicode ⦃α⦄ means the exact same thing as {{α}} — just nicer to read!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b3",
            stepBadge: "3. Compare All Four Brace Styles",
            caption:
              "Spin the dial across {α}, {{α}}, ⦃α⦄, and @ to see how each brace style controls when Lean fills in hidden type blanks!",
            durationMs: 3000,
            highlightCode:
              "def idEagerB3 {α : Type} (x : α) : α := x\ndef applyBothB3 (f : ∀ {{α : Type}}, α → α) : Nat × Bool :=\n  (f 7, f true)\nexample : applyBothB3 (fun {{α}} => @idEagerB3 α) = (7, true) := rfl",
            leanCheck:
              "def idEagerB3 {α : Type} (x : α) : α := x\ndef applyBothB3 (f : ∀ {{α : Type}}, α → α) : Nat × Bool :=\n  (f 7, f true)\nexample : applyBothB3 (fun {{α}} => @idEagerB3 α) = (7, true) := rfl",
            visual: {
              template: "dependent-dial",
              title: "BRACE STYLES FOR HIDDEN SLOTS",
              signature: "{α} / {{α}} / ⦃α⦄ / @f",
              inputParam: "Brace style",
              cases: [
                {
                  id: "wi-b3-c1",
                  inputValue: "{α}",
                  inputBadge: "Eager",
                  resultingType: "Eager auto-fill",
                  sampleOutput: "Fills at once",
                  note: "Immediately adds a hidden blank as soon as you write the function's name.",
                  role: "type",
                  selected: true
                },
                {
                  id: "wi-b3-c2",
                  inputValue: "{{α}}",
                  inputBadge: "Polite",
                  resultingType: "Waits for input",
                  sampleOutput: "applyBoth ok",
                  note: "Only adds the hidden blank right before a real argument like 7 or true!",
                  role: "value"
                },
                {
                  id: "wi-b3-c3",
                  inputValue: "⦃α⦄",
                  inputBadge: "Pretty",
                  resultingType: "Same as {{α}}",
                  sampleOutput: "Type \\{{ \\}}",
                  note: "Pretty shortcut for {{α}} — type \\{{ and \\}} in your editor!",
                  role: "proof"
                },
                {
                  id: "wi-b3-c4",
                  inputValue: "@f",
                  inputBadge: "Manual",
                  resultingType: "Manual control",
                  sampleOutput: "@idEager α",
                  note: "Turns off auto-fill completely so you can re-wrap an eager helper by hand.",
                  role: "effect"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Eager Generic Lock-In ({T}) vs Deferred Generic Callback ({{T}})",
        takeaway:
          "Single-brace {α} instantiates generic type parameter T the moment you reference a method, breaking higher-order callbacks that must work on multiple types; double-brace {{α}} defers instantiation until each call site supplies an argument!",
        analogy: {
          world: "Eager Generic Lock-In vs Deferred Generic Callback",
          setting:
            "In TypeScript or Java, passing a generic identity function to a callback expecting both f(7) and f(true) fails if T gets eagerly inferred once at the call site. Lean's {{α}} lets a generic callback remain uninstantiated until each actual argument arrives.",
          icon: "vending",
          bridge: [
            {
              realLife: "Instant generic lock-in",
              inLean: "{α : Type}",
              familiar: "Immediate <T> inference"
            },
            {
              realLife: "Deferred generic callback",
              inLean: "{{α : Type}}",
              familiar: "Higher-rank generic callback"
            },
            {
              realLife: "Manual re-wrap closure",
              inLean: "fun {{α}} => @idEager α",
              familiar: "Explicit generic wrapper lambda"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Generic Callback Gate",
            caption:
              "Inspect three callbacks passed to applyBothO1! Weak idWeakO1 stays generic across (f 7, f true), bare eager idEagerO1 locks T too early, and fun {{α}} => @idEagerO1 α re-wraps it cleanly.",
            durationMs: 2900,
            highlightCode:
              "def idEagerO1 {α : Type} (x : α) : α := x\ndef idWeakO1 {{α : Type}} (x : α) : α := x\ndef applyBothO1 (f : ∀ {{α : Type}}, α → α) : Nat × Bool :=\n  (f 7, f true)\n\nexample : applyBothO1 idWeakO1 = (7, true) := rfl\nexample : applyBothO1 (fun {{α}} => @idEagerO1 α) = (7, true) := rfl",
            leanCheck:
              "def idEagerO1 {α : Type} (x : α) : α := x\ndef idWeakO1 {{α : Type}} (x : α) : α := x\ndef applyBothO1 (f : ∀ {{α : Type}}, α → α) : Nat × Bool :=\n  (f 7, f true)\n\nexample : applyBothO1 idWeakO1 = (7, true) := rfl\nexample : applyBothO1 (fun {{α}} => @idEagerO1 α) = (7, true) := rfl",
            funTip:
              "Weak implicits only trigger when a trailing explicit argument follows — that is why def idWeak {{α : Type}} (x : α) works cleanly whenever you pass x!",
            visual: {
              template: "bouncer-gate",
              title: "HIGHER-ORDER GENERIC CALLBACK CHECK",
              gateRule: "applyBothO1 requires f to instantiate freshly at Nat for 7 and at Bool for true",
              scannerLabel: "Callback Checker",
              visitors: [
                {
                  id: "wi-o1-v1",
                  name: "idWeakO1",
                  badge: "{{α}} deferred",
                  pass: true,
                  verdict: "Callback stays generic",
                  reason: "Deferred {{α}} does not commit to a single type until f 7 and f true are called."
                },
                {
                  id: "wi-o1-v2",
                  name: "idEagerO1",
                  badge: "{α} instant",
                  pass: false,
                  verdict: "Instantiated too early",
                  reason: "Passing bare idEagerO1 inserts a single ?α immediately, rejecting multi-type reuse."
                },
                {
                  id: "wi-o1-v3",
                  name: "fun {{α}}=>@id",
                  badge: "Manual wrap",
                  pass: true,
                  verdict: "Re-wrapped generic ok",
                  reason: "Disabling auto-insert with @ and re-abstracting {{α}} restores deferred behavior."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Deferred Call-Site Inference",
            caption:
              "Test all three calls on the deferred generic machine! Leaving the argument off preserves the generic function value; passing 7 or true resolves α on demand.",
            durationMs: 2900,
            highlightCode:
              "def idWeakO2 {{α : Type}} (x : α) : α := x\nexample : idWeakO2 7 = 7 ∧ idWeakO2 true = true := ⟨rfl, rfl⟩",
            leanCheck:
              "def idWeakO2 {{α : Type}} (x : α) : α := x\nexample : idWeakO2 7 = 7 ∧ idWeakO2 true = true := ⟨rfl, rfl⟩",
            visual: {
              template: "vending-machine",
              mode: "curry",
              title: "DEFERRED GENERIC RESOLUTION",
              machineLabel: "Deferred Generic Fn",
              slots: [
                {
                  id: "wi-o2-s1",
                  coinLabel: "none",
                  coinType: "ref only",
                  outputLabel: "Still open",
                  outputType: "∀ {{α}}",
                  chuteShape: "mini-machine",
                  note: "Referencing idWeakO2 without an argument keeps α uninstantiated."
                },
                {
                  id: "wi-o2-s2",
                  coinLabel: "7",
                  coinType: "Nat",
                  outputLabel: "f 7 = 7",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "Passing explicit 7 triggers α := Nat right at this call site."
                },
                {
                  id: "wi-o2-s3",
                  coinLabel: "true",
                  coinType: "Bool",
                  outputLabel: "f true=true",
                  outputType: "Bool",
                  chuteShape: "gem",
                  note: "Passing explicit true triggers α := Bool independently at the second site."
                }
              ],
              activeSlot: 0,
              hint: "Click each slot to compare uninstantiated reference vs typed call sites!"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Generic Binding Strategy Dial",
            caption:
              "Spin the dial across {α}, {{α}}, and @id to pick the right generic inference policy for ordinary helpers vs higher-order callbacks.",
            durationMs: 2900,
            highlightCode:
              "theorem myReflWeakO3 {{α : Type}} (x : α) : x = x := rfl\ntheorem usePolyReflO3 (h : ∀ {{α : Type}} (x : α), x = x) : 3 = 3 ∧ true = true :=\n  ⟨h 3, h true⟩\nexample : usePolyReflO3 myReflWeakO3 = ⟨rfl, rfl⟩ := rfl",
            leanCheck:
              "theorem myReflWeakO3 {{α : Type}} (x : α) : x = x := rfl\ntheorem usePolyReflO3 (h : ∀ {{α : Type}} (x : α), x = x) : 3 = 3 ∧ true = true :=\n  ⟨h 3, h true⟩\nexample : usePolyReflO3 myReflWeakO3 = ⟨rfl, rfl⟩ := rfl",
            visual: {
              template: "dependent-dial",
              title: "GENERIC INSTANTIATION POLICIES",
              signature: "{α} / {{α}} / @id",
              inputParam: "Generic mode",
              cases: [
                {
                  id: "wi-o3-c1",
                  inputValue: "{α}",
                  inputBadge: "Default",
                  resultingType: "Eager infer <T>",
                  sampleOutput: "idEager 5",
                  note: "Best for normal calls; immediately inserts a fresh type metavariable.",
                  role: "type",
                  selected: true
                },
                {
                  id: "wi-o3-c2",
                  inputValue: "{{α}}",
                  inputBadge: "Deferred",
                  resultingType: "Rank-2 callback",
                  sampleOutput: "applyBoth idW",
                  note: "Best when passing polymorphic helpers or theorems into higher-order functions.",
                  role: "value"
                },
                {
                  id: "wi-o3-c3",
                  inputValue: "@id",
                  inputBadge: "Explicit",
                  resultingType: "Explicit <T>",
                  sampleOutput: "@idEager Nat",
                  note: "Disables implicit insertion so you supply or re-bind every type parameter manually.",
                  role: "effect"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Maximal ({α}) vs Non-Maximal ({{α}} / ⦃α⦄) Implicits for Rank-2 Polymorphism",
        takeaway:
          "Single braces {α} perform maximal implicit insertion (immediately inserting ?α even when unapplied), breaking rank-2 function arguments; double braces {{α}} / ⦃α⦄ perform non-maximal insertion only when a subsequent explicit argument appears.",
        analogy: {
          world: "Maximal vs Non-Maximal Implicits for Rank-2 Polymorphism",
          setting:
            "In System F / Haskell RankNTypes, a parameter f : (forall a. a -> a) must remain universally quantified when passed as a value. Lean's ⦃α⦄ keeps bare idWeak universally quantified until each explicit application site.",
          icon: "lens",
          bridge: [
            {
              realLife: "Insert ?α eagerly",
              inLean: "{α : Type}",
              familiar: "Maximal implicit insertion"
            },
            {
              realLife: "Wait for explicit arg",
              inLean: "⦃α : Type⦄",
              familiar: "Rank-2 forall a. a -> a value"
            },
            {
              realLife: "Multi-type call site",
              inLean: "(f 7, f true)",
              familiar: "Haskell RankNTypes instantiation"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Maximal vs Non-Maximal Dial",
            caption:
              "Rotate the dial across {α}, ⦃α⦄, and @fn to compare exactly when the elaborator synthesizes implicit metavariables ?α.",
            durationMs: 2900,
            highlightCode:
              "def idEagerF1 {α : Type} (x : α) : α := x\ndef idWeakUniF1 ⦃α : Type⦄ (x : α) : α := x\nexample : idEagerF1 5 = 5 ∧ idWeakUniF1 5 = 5 := ⟨rfl, rfl⟩",
            leanCheck:
              "def idEagerF1 {α : Type} (x : α) : α := x\ndef idWeakUniF1 ⦃α : Type⦄ (x : α) : α := x\nexample : idEagerF1 5 = 5 ∧ idWeakUniF1 5 = 5 := ⟨rfl, rfl⟩",
            funTip:
              "Remember the rule from TPIL4: with f : (x : Nat) → {{y : Nat}} → (z : Nat) → Nat, f 7 parses with NO placeholder yet, while f 7 3 parses as @f 7 _ 3 because explicit 3 follows!",
            visual: {
              template: "dependent-dial",
              title: "ELABORATOR INSERTION RULES",
              signature: "{α} / ⦃α⦄ / @fn",
              inputParam: "Implicit kind",
              cases: [
                {
                  id: "wi-f1-c1",
                  inputValue: "{α}",
                  inputBadge: "Maximal",
                  resultingType: "Maximal insert",
                  sampleOutput: "Inserts ?α now",
                  note: "Elaborator inserts ?α immediately upon encountering the identifier, even unapplied.",
                  role: "type",
                  selected: true
                },
                {
                  id: "wi-f1-c2",
                  inputValue: "⦃α⦄",
                  inputBadge: "Weak",
                  resultingType: "Non-maximal",
                  sampleOutput: "Waits for x",
                  note: "Inserts ?α strictly before a subsequent explicit argument; bare term stays polymorphic!",
                  role: "value"
                },
                {
                  id: "wi-f1-c3",
                  inputValue: "@fn",
                  inputBadge: "Raw",
                  resultingType: "Disable insert",
                  sampleOutput: "fun {{α}}=>@f",
                  note: "Suppresses all implicit elaboration so you can adapt maximal functions to rank-2 types.",
                  role: "effect"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Rank-2 Argument Type Gate",
            caption:
              "Test all three values against applyBothF2 : (∀ {{α : Type}}, α → α) → Nat × Bool! Bare idWeakUniF2 passes directly while eager idEagerF2 requires η-reabstraction via @.",
            durationMs: 2900,
            highlightCode:
              "def idEagerF2 {α : Type} (x : α) : α := x\ndef idWeakUniF2 ⦃α : Type⦄ (x : α) : α := x\ndef applyBothF2 (f : ∀ {{α : Type}}, α → α) : Nat × Bool :=\n  (f 7, f true)\n\nexample : applyBothF2 idWeakUniF2 = (7, true) := rfl\nexample : applyBothF2 (fun {{α}} => @idEagerF2 α) = (7, true) := rfl",
            leanCheck:
              "def idEagerF2 {α : Type} (x : α) : α := x\ndef idWeakUniF2 ⦃α : Type⦄ (x : α) : α := x\ndef applyBothF2 (f : ∀ {{α : Type}}, α → α) : Nat × Bool :=\n  (f 7, f true)\n\nexample : applyBothF2 idWeakUniF2 = (7, true) := rfl\nexample : applyBothF2 (fun {{α}} => @idEagerF2 α) = (7, true) := rfl",
            visual: {
              template: "bouncer-gate",
              title: "RANK-2 ARGUMENT CHECKER",
              gateRule: "Expected type ∀ {{α : Type}}, α → α requires an uninstantiated universal binder",
              scannerLabel: "Rank-2 Type Gate",
              visitors: [
                {
                  id: "wi-f2-v1",
                  name: "idWeakUniF2",
                  badge: "⦃α : Type⦄",
                  pass: true,
                  verdict: "Rank-2 value preserved",
                  reason: "Non-maximal ⦃α⦄ stays uninstantiated when passed bare to applyBothF2."
                },
                {
                  id: "wi-f2-v2",
                  name: "idEagerF2",
                  badge: "{α : Type}",
                  pass: false,
                  verdict: "Eager ?α broke rank-2",
                  reason: "Maximal {α} elaborates to @idEagerF2 ?α : ?α → ?α, losing universal quantification!"
                },
                {
                  id: "wi-f2-v3",
                  name: "fun {{α}}=>@id",
                  badge: "Eta re-wrap",
                  pass: true,
                  verdict: "Deferred via @ wrapper",
                  reason: "Wrapping @idEagerF2 α under a weak binder restores full rank-2 compatibility."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. Curried Non-Maximal Machine",
            caption:
              "Drop 0 arguments, 7, or true into the curried ⦃α⦄ vending machine to observe deferred instantiation across multiple types!",
            durationMs: 2900,
            highlightCode:
              "theorem myReflWeakF3 ⦃α : Type⦄ (x : α) : x = x := rfl\ntheorem usePolyReflF3 (h : ∀ {{α : Type}} (x : α), x = x) : 3 = 3 ∧ true = true :=\n  ⟨h 3, h true⟩\nexample : usePolyReflF3 myReflWeakF3 = ⟨rfl, rfl⟩ := rfl",
            leanCheck:
              "theorem myReflWeakF3 ⦃α : Type⦄ (x : α) : x = x := rfl\ntheorem usePolyReflF3 (h : ∀ {{α : Type}} (x : α), x = x) : 3 = 3 ∧ true = true :=\n  ⟨h 3, h true⟩\nexample : usePolyReflF3 myReflWeakF3 = ⟨rfl, rfl⟩ := rfl",
            visual: {
              template: "vending-machine",
              mode: "curry",
              title: "NON-MAXIMAL ⦃α⦄ INSTANTIATION",
              machineLabel: "Non-Maximal ⦃α⦄ Fn",
              slots: [
                {
                  id: "wi-f3-s1",
                  coinLabel: "0 arg",
                  coinType: "unapplied",
                  outputLabel: "∀ ⦃α⦄, α→α",
                  outputType: "Rank-2 fn",
                  chuteShape: "mini-machine",
                  note: "Bare identifier keeps its ∀ ⦃α⦄ binder intact for higher-order passing."
                },
                {
                  id: "wi-f3-s2",
                  coinLabel: "7",
                  coinType: "Nat",
                  outputLabel: "7 (α := Nat)",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "Explicit 7 triggers ?α := Nat and evaluates cleanly."
                },
                {
                  id: "wi-f3-s3",
                  coinLabel: "true",
                  coinType: "Bool",
                  outputLabel: "true (Bool)",
                  outputType: "Bool",
                  chuteShape: "gem",
                  note: "Explicit true triggers ?α := Bool independently on the same term."
                }
              ],
              activeSlot: 0,
              hint: "Click each slot to inspect unapplied vs applied ⦃α⦄ elaboration!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Coq Maximally Inserted {A} vs Non-Maximally Inserted [A] for Lemma Passing",
        takeaway:
          "Lean's {α} corresponds directly to Coq's maximally inserted {A} and Lean's {{α}} / ⦃α⦄ corresponds to Coq's non-maximally inserted [A] — indispensable when passing universally quantified theorems like myReflWeak to higher-order lemmas!",
        analogy: {
          world: "Coq {A} Maximal vs [A] Non-Maximal Implicits in Lean 4",
          setting:
            "Every Coq/Rocq author has fought with Arguments foo [A] vs {A} when passing polymorphic lemmas to combinators. Lean encodes that exact distinction cleanly right in the binder syntax: {α} vs {{α}} / ⦃α⦄.",
          icon: "lock",
          bridge: [
            {
              realLife: "Maximally inserted binder",
              inLean: "{α : Type}",
              familiar: "Coq {A : Type}"
            },
            {
              realLife: "Non-maximally inserted",
              inLean: "{{α : Type}} / ⦃α : Type⦄",
              familiar: "Coq [A : Type]"
            },
            {
              realLife: "Pass polymorphic theorem",
              inLean: "usePolyReflP2 myReflWeakP2",
              familiar: "Higher-order lemma arg"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Coq {A} vs [A] Binder Map",
            caption:
              "Rotate the dial across {α}, {{α}}, and ⦃α⦄ to align Lean's binder annotations directly with Coq's Arguments maximal/non-maximal conventions.",
            durationMs: 2900,
            highlightCode:
              "def idEagerP1 {α : Type} (x : α) : α := x\ndef idWeakP1 {{α : Type}} (x : α) : α := x\nexample : idEagerP1 5 = 5 ∧ idWeakP1 5 = 5 := ⟨rfl, rfl⟩",
            leanCheck:
              "def idEagerP1 {α : Type} (x : α) : α := x\ndef idWeakP1 {{α : Type}} (x : α) : α := x\nexample : idEagerP1 5 = 5 ∧ idWeakP1 5 = 5 := ⟨rfl, rfl⟩",
            funTip:
              "Watch out for one Lean 4 detail: if you write ∀ {{α}} {{x : α}}, x = x with NO trailing explicit argument after {{x}}, bare h never triggers implicit insertion — always keep a trailing explicit argument when you want call-site inference!",
            visual: {
              template: "dependent-dial",
              title: "COQ TO LEAN IMPLICIT BINDERS",
              signature: "{α} / {{α}} / ⦃α⦄",
              inputParam: "Binder syntax",
              cases: [
                {
                  id: "wi-p1-c1",
                  inputValue: "{α}",
                  inputBadge: "Maximal",
                  resultingType: "Coq {A} maximal",
                  sampleOutput: "Inserts ?α now",
                  note: "Inserted immediately even when the lemma has no following explicit arguments.",
                  role: "type",
                  selected: true
                },
                {
                  id: "wi-p1-c2",
                  inputValue: "{{α}}",
                  inputBadge: "Non-max",
                  resultingType: "Coq [A] non-max",
                  sampleOutput: "myReflWeak",
                  note: "Inserted strictly before a subsequent explicit argument — ideal for lemma arguments.",
                  role: "proof"
                },
                {
                  id: "wi-p1-c3",
                  inputValue: "⦃α⦄",
                  inputBadge: "Unicode",
                  resultingType: "Unicode {{α}}",
                  sampleOutput: "usePolyRefl",
                  note: "Identical semantics to {{α}}, mirroring Mathlib and TPIL4 notation.",
                  role: "prop"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Passing a Polymorphic Theorem",
            caption:
              "Test three lemma arguments at the gate! Passing myReflWeakP2 directly to usePolyReflP2 succeeds because {{α}} stays deferred until h 3 and h true supply explicit arguments.",
            durationMs: 2900,
            highlightCode:
              "theorem myReflWeakP2 {{α : Type}} (x : α) : x = x := rfl\ntheorem usePolyReflP2 (h : ∀ {{α : Type}} (x : α), x = x) : 3 = 3 ∧ true = true :=\n  ⟨h 3, h true⟩\nexample : usePolyReflP2 myReflWeakP2 = ⟨rfl, rfl⟩ := rfl",
            leanCheck:
              "theorem myReflWeakP2 {{α : Type}} (x : α) : x = x := rfl\ntheorem usePolyReflP2 (h : ∀ {{α : Type}} (x : α), x = x) : 3 = 3 ∧ true = true :=\n  ⟨h 3, h true⟩\nexample : usePolyReflP2 myReflWeakP2 = ⟨rfl, rfl⟩ := rfl",
            visual: {
              template: "bouncer-gate",
              title: "POLYMORPHIC LEMMA ARGUMENT GATE",
              gateRule: "usePolyReflP2 instantiates h at both Nat (3) and Bool (true)",
              scannerLabel: "Lemma Arg Gate",
              visitors: [
                {
                  id: "wi-p2-v1",
                  name: "myReflWeakP2",
                  badge: "{{α}} (x : α)",
                  pass: true,
                  verdict: "Instantiated at 3 & true",
                  reason: "Weak {{α}} remains quantified as an argument, then infers Nat at h 3 and Bool at h true."
                },
                {
                  id: "wi-p2-v2",
                  name: "eagerReflP2",
                  badge: "{α} eager",
                  pass: false,
                  verdict: "Unified to single ?α",
                  reason: "Maximal {α} instantiates ?α at the call boundary before usePolyReflP2 receives h."
                },
                {
                  id: "wi-p2-v3",
                  name: "idWeakUniP2",
                  badge: "⦃α⦄ (x : α)",
                  pass: true,
                  verdict: "Deferred until explicit x",
                  reason: "Unicode ⦃α⦄ followed by explicit (x : α) preserves full universal polymorphism."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. Eager {α} vs Deferred {{α}} Rules",
            caption:
              "Toggle between maximal {α} and non-maximal {{α}} to check how trailing explicit arguments govern placeholder insertion.",
            durationMs: 2900,
            highlightCode:
              "def idEagerP3 {α : Type} (x : α) : α := x\ndef applyBothP3 (f : ∀ {{α : Type}}, α → α) : Nat × Bool :=\n  (f 7, f true)\nexample : applyBothP3 (fun {{α}} => @idEagerP3 α) = (7, true) := rfl",
            leanCheck:
              "def idEagerP3 {α : Type} (x : α) : α := x\ndef applyBothP3 (f : ∀ {{α : Type}}, α → α) : Nat × Bool :=\n  (f 7, f true)\nexample : applyBothP3 (fun {{α}} => @idEagerP3 α) = (7, true) := rfl",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "MAXIMAL {α} VS NON-MAXIMAL {{α}}",
              subtitle: "Compare insertion timing when an explicit argument is absent vs present",
              toggleA: "Eager {α} (Max)",
              toggleB: "Weak {{α}} (Non-Max)",
              items: [
                {
                  id: "wi-p3-i1",
                  label: "No arg after",
                  detail: "f 7 with {y} immediately parses as @f 7 _; with {{y}} it stays uninstantiated as f 7!",
                  badge: "Deferred",
                  active: true
                },
                {
                  id: "wi-p3-i2",
                  label: "With arg x",
                  detail: "f 7 3 parses as @f 7 _ 3 under BOTH {y} and {{y}} because explicit 3 follows.",
                  badge: "Same call"
                },
                {
                  id: "wi-p3-i3",
                  label: "Trailing arg!",
                  detail: "Always keep a trailing explicit argument after {{α}} if you want call-site inference.",
                  badge: "Design tip"
                }
              ],
              hint: "Toggle between maximal {α} and non-maximal {{α}} insertion rules!"
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #30 — Ch. 6: Interacting with Lean — Notation and Precedence
  // ===========================================================================
  {
    id: "tpil4-interact-notation-precedence",
    conceptTag: "Notation & Precedence",
    summary:
      "Precedence numbers measure how tightly an operator pulls its neighbors (higher beats lower!), while infixl and infixr settle left-vs-right ties — and wrapping local notation in a section keeps custom symbols completely leak-free.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Interacting-with-Lean/",
      sectionId: "notations-and-precedence",
      quoteExact:
        "The precedence is a natural number describing how “tightly” an operator binds to its arguments, encoding the order of operations.",
      fallbackIndex: 2
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Magnet Strength Numbers (75 Beats 65!) & Left/Right Tug-of-War (infixl vs infixr)",
        takeaway:
          "Think of precedence as magnet strength: a 75-strength symbol grabs its neighbors BEFORE a 65-strength symbol — and when two identical symbols pull equally hard, infixl groups left-to-right while infixr groups right-to-left!",
        analogy: {
          world: "Magnet Strength Numbers & Left/Right Tug-of-War",
          setting:
            "Every math symbol wears a magnet-strength number! When a ⊞ (strength 75) sits next to a ⊟ (strength 65), ⊞ grabs b and c first — just like multiplication grabs tighter than addition — and local rules stay neatly inside one section!",
          icon: "microscope",
          bridge: [
            { realLife: "Stronger magnet grabs first", inLean: "local infixr:75 beats infixl:65" },
            { realLife: "Left-to-right tug-of-war", inLean: "10 ⊟ 3 ⊟ 2 = (10 ⊟ 3) ⊟ 2" },
            { realLife: "Custom bracket shortcut", inLean: "local notation:70 ⟪a, b⟫" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Zoom In: Stronger Magnet Wins!",
            caption:
              "Zoom the lens across a ⊟ b ⊞ c! Because ⊞ has magnet strength 75 and ⊟ has strength 65, Lean automatically hugs (b ⊞ c) together first — no extra parentheses required!",
            durationMs: 3100,
            highlightCode:
              "section LocalOpsB1\n  local infixl:65 \" ⊟ \" => fun (a b : Nat) => a - b\n  local infixr:75 \" ⊞ \" => fun (a b : Nat) => a * b + 1\n  local notation:70 \"⟪\" a \", \" b \"⟫\" => (a, b)\n\n  example (a b c : Nat) : (a ⊟ b ⊞ c) = (a ⊟ (b ⊞ c)) := rfl\n  example : ⟪1, 2⟫ = (1, 2) := rfl\nend LocalOpsB1",
            leanCheck:
              "section LocalOpsB1\n  local infixl:65 \" ⊟ \" => fun (a b : Nat) => a - b\n  local infixr:75 \" ⊞ \" => fun (a b : Nat) => a * b + 1\n  local notation:70 \"⟪\" a \", \" b \"⟫\" => (a, b)\n\n  example (a b c : Nat) : (a ⊟ b ⊞ c) = (a ⊟ (b ⊞ c)) := rfl\n  example : ⟪1, 2⟫ = (1, 2) := rfl\nend LocalOpsB1",
            funTip:
              "Notice that 75 > 65 is the exact same rule you learned in school math where * (strength 70 in Lean!) hugs tighter than + (strength 65)!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "MAGNET STRENGTH GROUPING",
              scenes: [
                {
                  id: "np-b1-s1",
                  triggerLabel: "1. Raw Expression",
                  focusedExpr: "a ⊟ b ⊞ c",
                  contextItems: [
                    { name: "⊟ strength", value: "65 (weaker)", visible: true },
                    { name: "⊞ strength", value: "75 (stronger!)", visible: true, highlight: true }
                  ],
                  goalOrResult: "Who grabs b first?",
                  note: "Both ⊟ and ⊞ sit next to b — Lean checks their magnet numbers!"
                },
                {
                  id: "np-b1-s2",
                  triggerLabel: "2. 75 Grabs First!",
                  focusedExpr: "a ⊟ (b ⊞ c)",
                  contextItems: [
                    { name: "Winner", value: "⊞ (75 > 65)", visible: true, highlight: true }
                  ],
                  goalOrResult: "Matches a ⊟ (b ⊞ c) by rfl!",
                  note: "Strength 75 beats 65, so Lean secretly wraps (b ⊞ c) first!"
                },
                {
                  id: "np-b1-s3",
                  triggerLabel: "3. Custom Brackets",
                  focusedExpr: "⟪1, 2⟫ = (1, 2)",
                  contextItems: [
                    { name: "local notation", value: "⟪a, b⟫ → (a, b)", visible: true, highlight: true }
                  ],
                  goalOrResult: "Shortcut works identically!",
                  note: "You can invent custom bracket notations too — and keep them local to a section!"
                }
              ],
              initialScene: 0,
              hint: "Click each step to watch magnet strength wrap parentheses automatically!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Left vs Right Tug-of-War",
            caption:
              "Test both groupings on the balance scale! For subtraction 10 ⊟ 3 ⊟ 2, left-leaning infixl gives (10 - 3) - 2 = 5, whereas right-leaning would give 10 - (3 - 2) = 9!",
            durationMs: 3000,
            highlightCode:
              "section LocalOpsB2\n  local infixl:65 \" ⊟ \" => fun (a b : Nat) => a - b\n  example : (10 ⊟ 3 ⊟ 2) = ((10 ⊟ 3) ⊟ 2) := rfl\n  example : (10 ⊟ 3 ⊟ 2) = 5 := rfl\nend LocalOpsB2",
            leanCheck:
              "section LocalOpsB2\n  local infixl:65 \" ⊟ \" => fun (a b : Nat) => a - b\n  example : (10 ⊟ 3 ⊟ 2) = ((10 ⊟ 3) ⊟ 2) := rfl\n  example : (10 ⊟ 3 ⊟ 2) = 5 := rfl\nend LocalOpsB2",
            visual: {
              template: "balance-scale",
              title: "LEFT-TO-RIGHT INFIXL TUG-OF-WAR",
              leftPan: { label: "10 ⊟ 3 ⊟ 2", expr: "10 ⊟ 3 ⊟ 2", badge: "infixl:65" },
              rightPan: { label: "Value", expr: "5", badge: "Goal" },
              initialTilt: "left",
              steps: [
                {
                  id: "np-b2-1",
                  buttonLabel: "Group left: (10 ⊟ 3) ⊟ 2",
                  leftExpr: "(10 - 3) - 2",
                  rightExpr: "5",
                  tilt: "balanced",
                  rule: "infixl groups left!",
                  note: "Left-to-right grouping computes 7 - 2 = 5, matching normal subtraction!"
                },
                {
                  id: "np-b2-2",
                  buttonLabel: "What if right? 10 - (3-2)",
                  leftExpr: "10 - (3 - 2)",
                  rightExpr: "5",
                  tilt: "right",
                  rule: "9 ≠ 5 (wrong side!)",
                  note: "Right grouping would give 9 instead of 5 — that is why subtraction uses infixl!"
                }
              ],
              stamp: "Left Wins = 5!"
            }
          },
          {
            id: "b3",
            stepBadge: "3. Three Ways to Build Symbols",
            caption:
              "Spin the dial across infixl, infixr, and local notation to see which shortcut fits left-leaning math, right-leaning chains, or custom bracket pairs!",
            durationMs: 3000,
            highlightCode:
              "section LocalOpsB3\n  local infixr:75 \" ⊞ \" => fun (a b : Nat) => a * b + 1\n  example (a b c : Nat) : (a ⊞ b ⊞ c) = (a ⊞ (b ⊞ c)) := rfl\nend LocalOpsB3",
            leanCheck:
              "section LocalOpsB3\n  local infixr:75 \" ⊞ \" => fun (a b : Nat) => a * b + 1\n  example (a b c : Nat) : (a ⊞ b ⊞ c) = (a ⊞ (b ⊞ c)) := rfl\nend LocalOpsB3",
            visual: {
              template: "dependent-dial",
              title: "CUSTOM SYMBOL SHORTCUTS",
              signature: "infixl / infixr / notation",
              inputParam: "Symbol rule",
              cases: [
                {
                  id: "np-b3-c1",
                  inputValue: "infixl",
                  inputBadge: "Left tug",
                  resultingType: "Left tug-of-war",
                  sampleOutput: "(10⊟3)⊟2 = 5",
                  note: "Groups chains from the left — great for + and - operations!",
                  role: "value",
                  selected: true
                },
                {
                  id: "np-b3-c2",
                  inputValue: "infixr",
                  inputBadge: "Right tug",
                  resultingType: "Right tug-of-war",
                  sampleOutput: "a ⊞ (b ⊞ c)",
                  note: "Groups chains from the right — just like arrows A → B → C!",
                  role: "type"
                },
                {
                  id: "np-b3-c3",
                  inputValue: "notation",
                  inputBadge: "Mixfix",
                  resultingType: "Custom brackets",
                  sampleOutput: "⟪1, 2⟫=(1,2)",
                  note: "Lets you design any multi-part bracket or symbol pattern you like!",
                  role: "effect"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "In-Language Operator Precedence Table & Section-Scoped DSL Operators",
        takeaway:
          "Instead of baking a fixed operator precedence table into the compiler like Java or TypeScript, Lean exposes a numeric Pratt-parser binding power right in user code — and prefixing local keeps custom DSL operators safely scoped to a section!",
        analogy: {
          world: "In-Language Precedence Table & Section-Scoped DSLs",
          setting:
            "Every programming language has an operator precedence chart in its docs. Lean turns that chart into live, extensible, section-scoped syntax declarations: higher number binds tighter, infixl/infixr choose associativity, and local prevents global parser leaks.",
          icon: "microscope",
          bridge: [
            {
              realLife: "Numeric binding power",
              inLean: "local infixr:75",
              familiar: "Operator precedence table"
            },
            {
              realLife: "Left vs right associativity",
              inLean: "infixl vs infixr",
              familiar: "((a - b) - c) vs a ^ (b ^ c)"
            },
            {
              realLife: "Block-scoped DSL syntax",
              inLean: "section ... local infixl",
              familiar: "Zero global parser leak"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. AST Binding-Power Precedence",
            caption:
              "Zoom through the parsed AST! Declaring ⊞ at precedence 75 and ⊟ at 65 instructs Lean's parser to build a ⊟ (b ⊞ c) automatically with zero extra parentheses.",
            durationMs: 2900,
            highlightCode:
              "section LocalOpsO1\n  local infixl:65 \" ⊟ \" => fun (a b : Nat) => a - b\n  local infixr:75 \" ⊞ \" => fun (a b : Nat) => a * b + 1\n  example (a b c : Nat) : (a ⊟ b ⊞ c) = (a ⊟ (b ⊞ c)) := rfl\nend LocalOpsO1",
            leanCheck:
              "section LocalOpsO1\n  local infixl:65 \" ⊟ \" => fun (a b : Nat) => a - b\n  local infixr:75 \" ⊞ \" => fun (a b : Nat) => a * b + 1\n  example (a b c : Nat) : (a ⊟ b ⊞ c) = (a ⊟ (b ⊞ c)) := rfl\nend LocalOpsO1",
            funTip:
              "Spaces inside \" ⊟ \" matter for pretty-printing! Including spaces tells Lean's formatter to print a ⊟ b cleanly rather than jamming tokens together as a⊟b.",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "PRATT PARSER PRECEDENCE AST",
              scenes: [
                {
                  id: "np-o1-s1",
                  triggerLabel: "Token Stream",
                  focusedExpr: "a ⊟ b ⊞ c",
                  contextItems: [
                    { name: "⊟ prec", value: "65 (left)", visible: true },
                    { name: "⊞ prec", value: "75 (right)", visible: true, highlight: true }
                  ],
                  goalOrResult: "Parser compares 65 vs 75",
                  note: "Higher binding power (75) steals operand b before 65 can reduce."
                },
                {
                  id: "np-o1-s2",
                  triggerLabel: "Parsed Tree",
                  focusedExpr: "a ⊟ (b ⊞ c)",
                  contextItems: [
                    { name: "Root op", value: "⊟ (lower prec)", visible: true, highlight: true }
                  ],
                  goalOrResult: "Higher prec sits deeper in AST!",
                  note: "Exact same AST shape as a - (b * c) in C, Java, or TypeScript."
                },
                {
                  id: "np-o1-s3",
                  triggerLabel: "Left-Assoc Chain",
                  focusedExpr: "(10 ⊟ 3) ⊟ 2",
                  contextItems: [
                    { name: "infixl:65", value: "Evaluates to 5", visible: true, highlight: true }
                  ],
                  goalOrResult: "Left-associative parse tree",
                  note: "Equal precedence ties break left-to-right under infixl."
                }
              ],
              initialScene: 0,
              hint: "Click each parse stage to inspect the resulting AST!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Associativity Check on the Scale",
            caption:
              "Compare left-associative 10 ⊟ 3 ⊟ 2 against right-associative a ⊞ b ⊞ c on the balance scale!",
            durationMs: 2900,
            highlightCode:
              "section LocalOpsO2\n  local infixl:65 \" ⊟ \" => fun (a b : Nat) => a - b\n  local infixr:75 \" ⊞ \" => fun (a b : Nat) => a * b + 1\n  example : (10 ⊟ 3 ⊟ 2) = 5 := rfl\n  example (a b c : Nat) : (a ⊞ b ⊞ c) = (a ⊞ (b ⊞ c)) := rfl\nend LocalOpsO2",
            leanCheck:
              "section LocalOpsO2\n  local infixl:65 \" ⊟ \" => fun (a b : Nat) => a - b\n  local infixr:75 \" ⊞ \" => fun (a b : Nat) => a * b + 1\n  example : (10 ⊟ 3 ⊟ 2) = 5 := rfl\n  example (a b c : Nat) : (a ⊞ b ⊞ c) = (a ⊞ (b ⊞ c)) := rfl\nend LocalOpsO2",
            visual: {
              template: "balance-scale",
              title: "INFIXL VS INFIXR ASSOCIATIVITY",
              leftPan: { label: "Chained Call", expr: "10 ⊟ 3 ⊟ 2", badge: "infixl:65" },
              rightPan: { label: "Expected", expr: "5", badge: "((10-3)-2)" },
              initialTilt: "left",
              steps: [
                {
                  id: "np-o2-1",
                  buttonLabel: "infixl:65 ((10-3)-2)",
                  leftExpr: "(10 ⊟ 3) ⊟ 2",
                  rightExpr: "5",
                  tilt: "balanced",
                  rule: "Left-associative rfl",
                  note: "infixl folds left-to-right just like JS/Java subtraction."
                },
                {
                  id: "np-o2-2",
                  buttonLabel: "infixr:75 (a⊞(b⊞c))",
                  leftExpr: "a ⊞ (b ⊞ c)",
                  rightExpr: "a ⊞ b ⊞ c",
                  tilt: "balanced",
                  rule: "Right-associative rfl",
                  note: "infixr folds right-to-left just like exponentiation or assignment chains."
                }
              ],
              stamp: "Associativity OK"
            }
          },
          {
            id: "o3",
            stepBadge: "3. Scoped DSL Syntax Dial",
            caption:
              "Turn the dial across infixl, infixr, and section-local scoping to build clean domain-specific notation with zero global side effects.",
            durationMs: 2900,
            highlightCode:
              "section LocalOpsO3\n  local notation:70 \"⟪\" a \", \" b \"⟫\" => (a, b)\n  example : ⟪1, 2⟫ = (1, 2) := rfl\nend LocalOpsO3",
            leanCheck:
              "section LocalOpsO3\n  local notation:70 \"⟪\" a \", \" b \"⟫\" => (a, b)\n  example : ⟪1, 2⟫ = (1, 2) := rfl\nend LocalOpsO3",
            visual: {
              template: "dependent-dial",
              title: "EXTENSIBLE PARSER DECLARATIONS",
              signature: "local infixl / infixr / notation",
              inputParam: "Parser rule",
              cases: [
                {
                  id: "np-o3-c1",
                  inputValue: "infixl",
                  inputBadge: "Left",
                  resultingType: "Left-assoc power",
                  sampleOutput: "((10-3)-2)=5",
                  note: "Parses a op b op c as (a op b) op c at binding power p.",
                  role: "value",
                  selected: true
                },
                {
                  id: "np-o3-c2",
                  inputValue: "infixr",
                  inputBadge: "Right",
                  resultingType: "Right-assoc pwr",
                  sampleOutput: "a ⊞ (b ⊞ c)",
                  note: "Parses a op b op c as a op (b op c) at binding power p.",
                  role: "type"
                },
                {
                  id: "np-o3-c3",
                  inputValue: "local",
                  inputBadge: "Hygiene",
                  resultingType: "Section-only DSL",
                  sampleOutput: "Zero file leak",
                  note: "Prefixing local keeps custom operators confined strictly inside section ... end.",
                  role: "effect"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Extensible Mixfix Syntax Macros (infixl:p RHS=p+1, infixr:p RHS=p) & local Hygiene",
        takeaway:
          "infixl:p unfolds directly into notation:p lhs:p \"op\" rhs:(p+1) (forcing right operand precedence p+1 so equal ops associate left), while infixr:p sets rhs:p so equal ops associate right — and local keeps the grammar extension lexically scoped!",
        analogy: {
          world: "Pratt Binding-Power Desugaring (p vs p+1) & Mixfix Macros",
          setting:
            "Every infixl/infixr declaration in Lean is pure syntactic sugar over a general mixfix notation macro specifying left and right binding powers — giving Haskell-like fixity plus Agda-like mixfix brackets in one unified system.",
          icon: "microscope",
          bridge: [
            {
              realLife: "Left-assoc power p / p+1",
              inLean: "local infixl:65",
              familiar: "Haskell infixl 6"
            },
            {
              realLife: "Right-assoc power p / p",
              inLean: "local infixr:75",
              familiar: "Haskell infixr 7"
            },
            {
              realLife: "Macro-expanded mixfix",
              inLean: "local notation:70 ⟪a, b⟫",
              familiar: "Agda mixfix syntax"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Pratt Binding Powers (p vs p+1)",
            caption:
              "Zoom into the Pratt parser! Why does infixl:65 associate left while infixr:75 associates right? Because infixl requires right-hand precedence p+1 = 66, blocking a second 65 on the right!",
            durationMs: 2900,
            highlightCode:
              "section LocalOpsF1\n  local infixl:65 \" ⊟ \" => fun (a b : Nat) => a - b\n  local infixr:75 \" ⊞ \" => fun (a b : Nat) => a * b + 1\n  example (a b c : Nat) : (a ⊟ b ⊞ c) = (a ⊟ (b ⊞ c)) := rfl\n  example (a b c : Nat) : (a ⊞ b ⊞ c) = (a ⊞ (b ⊞ c)) := rfl\nend LocalOpsF1",
            leanCheck:
              "section LocalOpsF1\n  local infixl:65 \" ⊟ \" => fun (a b : Nat) => a - b\n  local infixr:75 \" ⊞ \" => fun (a b : Nat) => a * b + 1\n  example (a b c : Nat) : (a ⊟ b ⊞ c) = (a ⊟ (b ⊞ c)) := rfl\n  example (a b c : Nat) : (a ⊞ b ⊞ c) = (a ⊞ (b ⊞ c)) := rfl\nend LocalOpsF1",
            funTip:
              "In TPIL4 Ch. 6, you can literally see infixl:65 unfold to notation:65 lhs:65 \" ⊟ \" rhs:66 — that +1 on rhs is the entire secret of left associativity in Pratt parsing!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "PRATT RHS BINDING POWER (P VS P+1)",
              scenes: [
                {
                  id: "np-f1-s1",
                  triggerLabel: "Mixed 65 vs 75",
                  focusedExpr: "a ⊟ b ⊞ c",
                  contextItems: [
                    { name: "⊟ rhs min", value: "66 (p+1)", visible: true },
                    { name: "⊞ prec", value: "75 ≥ 66!", visible: true, highlight: true }
                  ],
                  goalOrResult: "75 fits inside ⊟'s rhs!",
                  note: "Since 75 ≥ 66, b ⊞ c parses as the right operand of ⊟."
                },
                {
                  id: "np-f1-s2",
                  triggerLabel: "Left-Assoc 65/65",
                  focusedExpr: "(a ⊟ b) ⊟ c",
                  contextItems: [
                    { name: "⊟ rhs min", value: "66 (p+1)", visible: true, highlight: true },
                    { name: "Next ⊟", value: "65 < 66 (stop!)", visible: true }
                  ],
                  goalOrResult: "Forces left grouping!",
                  note: "Second ⊟ (65) cannot nest inside rhs:66, so (a ⊟ b) closes first!"
                },
                {
                  id: "np-f1-s3",
                  triggerLabel: "Right-Assoc 75/75",
                  focusedExpr: "a ⊞ (b ⊞ c)",
                  contextItems: [
                    { name: "⊞ rhs min", value: "75 (p)", visible: true, highlight: true },
                    { name: "Next ⊞", value: "75 ≥ 75 (nest!)", visible: true }
                  ],
                  goalOrResult: "Nests cleanly on the right!",
                  note: "Because infixr sets rhs:p (not p+1), the second ⊞ nests right!"
                }
              ],
              initialScene: 0,
              hint: "Zoom each case to see how +1 on rhs governs associativity!"
            }
          },
          {
            id: "f2",
            stepBadge: "2. Mixfix Desugaring Lens",
            caption:
              "Step through the rewrite lens! Watch local notation:70 ⟪a, b⟫ desugar directly into a clean pair constructor (a, b) with zero runtime overhead.",
            durationMs: 2900,
            highlightCode:
              "section LocalOpsF2\n  local notation:70 \"⟪\" a \", \" b \"⟫\" => (a, b)\n  example : ⟪1, 2⟫ = (1, 2) := rfl\nend LocalOpsF2",
            leanCheck:
              "section LocalOpsF2\n  local notation:70 \"⟪\" a \", \" b \"⟫\" => (a, b)\n  example : ⟪1, 2⟫ = (1, 2) := rfl\nend LocalOpsF2",
            visual: {
              template: "rewrite-lens",
              title: "MIXFIX NOTATION MACRO EXPANSION",
              goalBadge: "local notation:70",
              steps: [
                {
                  id: "np-f2-1",
                  actionLabel: "Surface Syntax",
                  ruleNote: "Parser matches custom mixfix delimiters ⟪ ... , ... ⟫.",
                  beforeExpr: "",
                  focusExpr: "⟪1, 2⟫",
                  afterExpr: " = (1, 2)",
                  status: "start",
                  selected: true
                },
                {
                  id: "np-f2-2",
                  actionLabel: "Macro Expand",
                  ruleNote: "Notation macro expands hygienically into Prod.mk 1 2.",
                  beforeExpr: "",
                  focusExpr: "(1, 2)",
                  afterExpr: " = (1, 2)",
                  status: "rewriting"
                },
                {
                  id: "np-f2-3",
                  actionLabel: "Def-Eq rfl",
                  ruleNote: "Identical underlying ASTs close immediately by rfl!",
                  beforeExpr: "",
                  focusExpr: "(1, 2) = (1, 2)",
                  afterExpr: " (rfl)",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Local Scope Restores Init Sum ⊕",
            caption:
              "Flip the scope curtain! Overloading ⊕ locally inside a section leaves Init's Sum type Nat ⊕ Bool completely intact the instant end closes!",
            durationMs: 2900,
            highlightCode:
              "section TypedOplusF3\n  local infixl:65 \" ⊕ \" => fun (a b : Nat) => a + b + 1\n  local infixr:75 \" ⊗ \" => fun (a b : Nat) => a * b\n  example (a b c : Nat) : (a ⊕ b ⊗ c) = (a ⊕ (b ⊗ c)) := rfl\nend TypedOplusF3\nexample : (Sum.inl 1 : Nat ⊕ Bool) = Sum.inl 1 := rfl",
            leanCheck:
              "section TypedOplusF3\n  local infixl:65 \" ⊕ \" => fun (a b : Nat) => a + b + 1\n  local infixr:75 \" ⊗ \" => fun (a b : Nat) => a * b\n  example (a b c : Nat) : (a ⊕ b ⊗ c) = (a ⊕ (b ⊗ c)) := rfl\nend TypedOplusF3\nexample : (Sum.inl 1 : Nat ⊕ Bool) = Sum.inl 1 := rfl",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "LEXICAL NOTATION TEARDOWN",
              scenes: [
                {
                  id: "np-f3-s1",
                  triggerLabel: "Inside TypedOplusF3",
                  contextItems: [
                    { name: "⊕ (Nat)", value: "a + b + 1", visible: true, highlight: true },
                    { name: "⊗ (Nat)", value: "a * b (75)", visible: true }
                  ],
                  goalOrResult: "a ⊕ b ⊗ c = a ⊕ (b ⊗ c)",
                  note: "Local infix rules resolve cleanly on explicitly typed Nat variables."
                },
                {
                  id: "np-f3-s2",
                  triggerLabel: "After end",
                  contextItems: [
                    { name: "Nat ⊕ Bool", value: "Init Sum!", visible: true, highlight: true },
                    { name: "⊗ (local)", value: "removed", visible: false }
                  ],
                  goalOrResult: "Sum.inl 1 : Nat ⊕ Bool works!",
                  note: "Closing the section cleanly restores Init's Sum notation with zero leakage."
                }
              ],
              initialScene: 0,
              hint: "Toggle inside vs after section to watch local notation tear down!"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Lean 4 Pratt Precedence (Inverted vs Coq Levels!) & Delayed Overload Resolution",
        takeaway:
          "Crucial Coq-to-Lean warning: in Coq, LOWER level numbers bind tighter (level 40 beats 50), whereas in Lean HIGHER precedence numbers bind tighter (75 beats 65)! Also prefer fresh symbols like ⊟/⊞ or typed variables when overloading Init's Sum ⊕.",
        analogy: {
          world: "Lean Higher-Is-Tighter Precedence (vs Coq) & Overload Hygiene",
          setting:
            "Every Coq veteran instinctively flips operator levels once — in Lean, higher binds tighter (just like Haskell/Isabelle). And because Lean supports delayed type-directed notation overloading, knowing when fresh symbols avoid Sum ⊕ clashes saves debugging time!",
          icon: "microscope",
          bridge: [
            {
              realLife: "Higher number = tighter",
              inLean: "local infixr:75 > infixl:65",
              familiar: "Coq levels are inverted (40 < 50)!"
            },
            {
              realLife: "Fresh non-Init symbols",
              inLean: "⊟ / ⊞ / ⟪a, b⟫",
              familiar: "Zero Sum ⊕ overload clash"
            },
            {
              realLife: "Type-directed overload",
              inLean: "(a b c : Nat) : a ⊕ b ⊗ c",
              familiar: "Delayed overload resolution"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Lean vs Coq Precedence Direction",
            caption:
              "Zoom through the precedence comparison! In Lean, 75 > 65 means ⊞ binds tighter than ⊟ — the exact opposite direction of Coq's Notation at level numbers!",
            durationMs: 2900,
            highlightCode:
              "section LocalOpsP1\n  local infixl:65 \" ⊟ \" => fun (a b : Nat) => a - b\n  local infixr:75 \" ⊞ \" => fun (a b : Nat) => a * b + 1\n  example (a b c : Nat) : (a ⊟ b ⊞ c) = (a ⊟ (b ⊞ c)) := rfl\nend LocalOpsP1",
            leanCheck:
              "section LocalOpsP1\n  local infixl:65 \" ⊟ \" => fun (a b : Nat) => a - b\n  local infixr:75 \" ⊞ \" => fun (a b : Nat) => a * b + 1\n  example (a b c : Nat) : (a ⊟ b ⊞ c) = (a ⊟ (b ⊞ c)) := rfl\nend LocalOpsP1",
            funTip:
              "Quick mental anchor for Lean standard library precedences: = is 50, + and - are 65, * and / are 70, ^ is 80, and function application is 1024!",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "HIGHER BINDS TIGHTER (VS COQ!)",
              scenes: [
                {
                  id: "np-p1-s1",
                  triggerLabel: "Lean Scale",
                  focusedExpr: "75 > 65 (tight)",
                  contextItems: [
                    { name: "Lean + / *", value: "65 / 70 (up)", visible: true, highlight: true }
                  ],
                  goalOrResult: "Higher number = tighter binding!",
                  note: "Lean's Pratt parser gives tightly binding operators larger numbers."
                },
                {
                  id: "np-p1-s2",
                  triggerLabel: "Parsed Result",
                  focusedExpr: "a ⊟ (b ⊞ c)",
                  contextItems: [
                    { name: "⊞ (75)", value: "Binds first", visible: true, highlight: true }
                  ],
                  goalOrResult: "(a ⊟ b ⊞ c) = (a ⊟ (b ⊞ c))",
                  note: "⊞ at 75 binds tighter than ⊟ at 65, verified definitionally by rfl."
                },
                {
                  id: "np-p1-s3",
                  triggerLabel: "Coq Contrast",
                  focusedExpr: "Coq: lower=tight",
                  contextItems: [
                    { name: "Coq + / *", value: "50 / 40 (down)", visible: true, highlight: true }
                  ],
                  goalOrResult: "Remember to flip the inequality!",
                  note: "When porting Coq Notation levels to Lean, invert the numeric direction."
                }
              ],
              initialScene: 0,
              hint: "Click through to compare Lean binding powers against Coq levels!"
            }
          },
          {
            id: "p2",
            stepBadge: "2. Left vs Right Associativity Scale",
            caption:
              "Step the balance scale to check infixl:65 (10 ⊟ 3 ⊟ 2 = 5) vs infixr:75 (a ⊞ b ⊞ c = a ⊞ (b ⊞ c)).",
            durationMs: 2900,
            highlightCode:
              "section LocalOpsP2\n  local infixl:65 \" ⊟ \" => fun (a b : Nat) => a - b\n  local infixr:75 \" ⊞ \" => fun (a b : Nat) => a * b + 1\n  example : (10 ⊟ 3 ⊟ 2) = 5 := rfl\n  example (a b c : Nat) : (a ⊞ b ⊞ c) = (a ⊞ (b ⊞ c)) := rfl\nend LocalOpsP2",
            leanCheck:
              "section LocalOpsP2\n  local infixl:65 \" ⊟ \" => fun (a b : Nat) => a - b\n  local infixr:75 \" ⊞ \" => fun (a b : Nat) => a * b + 1\n  example : (10 ⊟ 3 ⊟ 2) = 5 := rfl\n  example (a b c : Nat) : (a ⊞ b ⊞ c) = (a ⊞ (b ⊞ c)) := rfl\nend LocalOpsP2",
            visual: {
              template: "balance-scale",
              title: "DEFINITIONAL ASSOCIATIVITY CHECK",
              leftPan: { label: "Chained Expr", expr: "10 ⊟ 3 ⊟ 2", badge: "infixl:65" },
              rightPan: { label: "Canonical", expr: "(10 ⊟ 3) ⊟ 2", badge: "= 5" },
              initialTilt: "left",
              steps: [
                {
                  id: "np-p2-1",
                  buttonLabel: "Check infixl:65",
                  leftExpr: "(10 ⊟ 3) ⊟ 2",
                  rightExpr: "5",
                  tilt: "balanced",
                  rule: "rfl (def-eq!)",
                  note: "Left-associative parse tree matches ((10 - 3) - 2) = 5 definitionally."
                },
                {
                  id: "np-p2-2",
                  buttonLabel: "Check infixr:75",
                  leftExpr: "a ⊞ b ⊞ c",
                  rightExpr: "a ⊞ (b ⊞ c)",
                  tilt: "balanced",
                  rule: "rfl (def-eq!)",
                  note: "Right-associative parse tree matches a ⊞ (b ⊞ c) definitionally."
                }
              ],
              stamp: "Parse Def-Eq!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Overload Clash Gate (Init Sum ⊕)",
            caption:
              "Scan three notation uses! Init binds ⊕ to Sum (expecting Type), so overloading ⊕ on untyped numerals 1 ⊕ 2 hits an OfNat clash — fix it with fresh symbols (⊟/⊞) or typed variables (a b c : Nat)!",
            durationMs: 2900,
            highlightCode:
              "section TypedOplusP3\n  local infixl:65 \" ⊕ \" => fun (a b : Nat) => a + b + 1\n  local infixr:75 \" ⊗ \" => fun (a b : Nat) => a * b\n  example (a b c : Nat) : (a ⊕ b ⊗ c) = (a ⊕ (b ⊗ c)) := rfl\nend TypedOplusP3\nexample : (Sum.inl 1 : Nat ⊕ Bool) = Sum.inl 1 := rfl",
            leanCheck:
              "section TypedOplusP3\n  local infixl:65 \" ⊕ \" => fun (a b : Nat) => a + b + 1\n  local infixr:75 \" ⊗ \" => fun (a b : Nat) => a * b\n  example (a b c : Nat) : (a ⊕ b ⊗ c) = (a ⊕ (b ⊗ c)) := rfl\nend TypedOplusP3\nexample : (Sum.inl 1 : Nat ⊕ Bool) = Sum.inl 1 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "OVERLOAD RESOLUTION & SUM ⊕ TRAP",
              gateRule: "Lean resolves notation overloads by argument types — ambiguous polymorphic literals fail",
              scannerLabel: "Overload Scanner",
              visitors: [
                {
                  id: "np-p3-v1",
                  name: "10 ⊟ 3 ⊟ 2",
                  badge: "Fresh symbol",
                  pass: true,
                  verdict: "Zero Init ambiguity",
                  reason: "Fresh symbols ⊟ and ⊞ have no competing Init notation, working on numerals and vars alike."
                },
                {
                  id: "np-p3-v2",
                  name: "1 ⊕ 2 raw",
                  badge: "Sum ⊕ clash",
                  pass: false,
                  verdict: "OfNat Type clash hit",
                  reason: "Init's Sum ⊕ expects Type, competing with your local ⊕ on polymorphic numeral literals!"
                },
                {
                  id: "np-p3-v3",
                  name: "a ⊕ b (Nat)",
                  badge: "Typed vars",
                  pass: true,
                  verdict: "Type-directed overload ok",
                  reason: "With typed (a b c : Nat), Lean's delayed overload resolution selects your local ⊕ cleanly!"
                }
              ],
              activeVisitor: 0
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #31 — Ch. 6: Interacting with Lean — autoImplicit & relaxedAutoImplicit
  // ===========================================================================
  {
    id: "tpil4-interact-auto-implicit",
    conceptTag: "autoImplicit & Typo Safety",
    summary:
      "autoImplicit lets you write concise generic headers like def compose (g : β → γ) (f : α → β) without listing {α β γ} — yet by default a spelling typo like Nta silently turns into a mystery type variable unless you guard it with relaxedAutoImplicit false or autoImplicit false!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Interacting-with-Lean/",
      sectionId: "auto-bound-implicit-arguments",
      quoteExact:
        "Lean 4 supports a new feature called auto bound implicit arguments. It makes functions such as compose much more convenient to write.",
      fallbackIndex: 2
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Auto-Invite Guest List (autoImplicit: Super Short vs Sneaky Typo Party Crasher!)",
        takeaway:
          "autoImplicit automatically adds short letters like α, β, γ to your function's guest list so code stays super tidy — just beware that by default a spelling slip like Nta instead of Nat ALSO sneaks onto the guest list unless you turn on the stricter door check!",
        analogy: {
          world: "Auto-Invite Guest List vs Sneaky Spelling-Mistake Crasher",
          setting:
            "Imagine a party door that automatically welcomes any unfamiliar name on the spot! That saves time for quick guests α, β, γ — until someone misspells Nat as Nta and the overly friendly door lets Nta sneak right in as a surprise mystery guest!",
          icon: "scanner",
          bridge: [
            { realLife: "Auto-invite short letters", inLean: "set_option autoImplicit true in" },
            { realLife: "Catch multi-letter typos like Nta", inLean: "set_option relaxedAutoImplicit false in" },
            { realLife: "Check every single ID at door", inLean: "set_option autoImplicit false in" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Party Door Guest Check",
            caption:
              "Scan all three guests at the door! Under autoImplicit true, writing def composeB1 (g : β → γ) (f : α → β) (x : α) skips tedious curly braces — while turning autoImplicit false catches typo Nta right at the door!",
            durationMs: 3100,
            highlightCode:
              "set_option autoImplicit true in\ndef composeB1 (g : β → γ) (f : α → β) (x : α) : γ := g (f x)\nexample : composeB1 (· + 1) (· * 2) 3 = 7 := rfl",
            leanCheck:
              "set_option autoImplicit true in\ndef composeB1 (g : β → γ) (f : α → β) (x : α) : γ := g (f x)\nexample : composeB1 (· + 1) (· * 2) 3 = 7 := rfl\n\nset_option autoImplicit true in\nset_option relaxedAutoImplicit true in\ndef typoSneaksB1 (x : Nta) : Nta := x",
            funTip:
              "Notice we ALWAYS write set_option ... in (with the tiny word in at the end) so the setting applies ONLY to the very next definition and never surprises later code!",
            visual: {
              template: "bouncer-gate",
              title: "AUTO-INVITE GUEST LIST DOOR",
              gateRule: "Friendly autoImplicit saves typing α β γ, while strict mode catches typos like Nta!",
              scannerLabel: "Guest List Door",
              visitors: [
                {
                  id: "ai-b1-v1",
                  name: "Letter α",
                  badge: "1-char guest",
                  pass: true,
                  verdict: "Short guest auto-invited",
                  reason: "With autoImplicit enabled, a clean 1-letter placeholder like α joins automatically!"
                },
                {
                  id: "ai-b1-v2",
                  name: "Typo Nta",
                  badge: "Strict door",
                  pass: false,
                  verdict: "Misspelled guest caught",
                  reason: "With autoImplicit false (or relaxedAutoImplicit false), typo Nta triggers an instant error!"
                },
                {
                  id: "ai-b1-v3",
                  name: "Explicit {α}",
                  badge: "Written badge",
                  pass: true,
                  verdict: "Always welcome everywhere",
                  reason: "Listing {α β γ} explicitly works cleanly under EVERY door setting!"
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Three Door Settings on the Dial",
            caption:
              "Spin the dial across default, 1-char-only (relaxedAutoImplicit false), and strict (autoImplicit false) to see how Lean stops typo Nta in its tracks!",
            durationMs: 3000,
            highlightCode:
              "set_option autoImplicit false in\ndef typoFailB2 (x : Nta) : Nat := 0\n-- Error: Unknown identifier Nta!",
            leanCheck:
              "/--\nerror: Unknown identifier `Nta`\n\nNote: It is not possible to treat `Nta` as an implicitly bound variable here because the `autoImplicit` option is set to `false`.\n-/\n#guard_msgs in\nset_option autoImplicit false in\ndef typoFailB2 (x : Nta) : Nat := 0",
            visual: {
              template: "dependent-dial",
              title: "THREE AUTO-IMPLICIT DOOR MODES",
              signature: "default / relaxed=false / auto=false",
              inputParam: "Door setting",
              cases: [
                {
                  id: "ai-b2-c1",
                  inputValue: "default",
                  inputBadge: "Relaxed",
                  resultingType: "Auto-binds Nta!",
                  sampleOutput: "Typo sneaks in",
                  note: "Both α and multi-letter Nta get silently accepted as mystery placeholders!",
                  role: "effect",
                  selected: true
                },
                {
                  id: "ai-b2-c2",
                  inputValue: "1-char",
                  inputBadge: "Balanced",
                  resultingType: "α ok, Nta caught",
                  sampleOutput: "relaxed=false",
                  note: "Sweet spot: single letters like α still work fast, while multi-letter typos like Nta error!",
                  role: "value"
                },
                {
                  id: "ai-b2-c3",
                  inputValue: "strict",
                  inputBadge: "ID check",
                  resultingType: "Must list all",
                  sampleOutput: "autoImp=false",
                  note: "Every placeholder must be declared upfront — zero surprise guests ever!",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Test the Balanced 1-Char Sorter",
            caption:
              "Drop each peg into the balanced 1-char sorter (relaxedAutoImplicit false)! Single letter α and real built-in Nat click right in, while typo Nta bounces right back out!",
            durationMs: 3000,
            highlightCode:
              "set_option autoImplicit true in\nset_option relaxedAutoImplicit false in\ndef singleCharB3 (x : α) : α := x",
            leanCheck:
              "/--\nerror: Unknown identifier `Nta`\n\nNote: It is not possible to treat `Nta` as an implicitly bound variable here because it has multiple characters while the `relaxedAutoImplicit` option is set to `false`.\n-/\n#guard_msgs in\nset_option autoImplicit true in\nset_option relaxedAutoImplicit false in\ndef typoCaughtB3 (x : Nta) : Nat := 0\n\nset_option autoImplicit true in\nset_option relaxedAutoImplicit false in\ndef singleCharB3 (x : α) : α := x",
            visual: {
              template: "shape-sorter",
              slotTitle: "BALANCED 1-CHAR MODE",
              slotShape: "hex",
              slotType: "Safe 1-char mode",
              slotHint: "Accepts known types (Nat) and 1-char letters (α), rejects multi-char typos!",
              role: "type",
              promptHint: "Click each peg to test relaxedAutoImplicit false!",
              pegs: [
                {
                  id: "ai-b3-p1",
                  label: "α (1 letter)",
                  typeName: "Auto-bound",
                  fits: true,
                  reaction: "Click! Single-letter α still auto-binds cleanly without curly braces!",
                  selected: true
                },
                {
                  id: "ai-b3-p2",
                  label: "Nta (typo!)",
                  typeName: "3-char typo",
                  fits: false,
                  reaction: "Bonk! Multi-letter Nta is caught immediately instead of sneaking in!"
                },
                {
                  id: "ai-b3-p3",
                  label: "Nat (known)",
                  typeName: "Built-in type",
                  fits: true,
                  reaction: "Click! Known types in scope like Nat always pass straight through!"
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Implicit Generic Inference Without <A, B, C> vs Strict Compiler Typo Guard",
        takeaway:
          "autoImplicit lets you omit <A, B, C> generic declarations on helper functions — just like strict TypeScript forbids noImplicitAny, large Lean projects disable autoImplicit or relaxedAutoImplicit so a typo like Nta never silently compiles as a generic parameter!",
        analogy: {
          world: "Auto-Inferred Generics vs Strict Compiler Typo Guard",
          setting:
            "Imagine if misspelling String as Strnig in TypeScript silently created a brand-new generic <Strnig> instead of a compiler error! That is exactly why Lean provides set_option relaxedAutoImplicit false and set_option autoImplicit false.",
          icon: "scanner",
          bridge: [
            {
              realLife: "Skip <A, B, C> boilerplate",
              inLean: "def compose (g : β → γ)...",
              familiar: "Auto-inferred generics"
            },
            {
              realLife: "Block typo type names",
              inLean: "set_option autoImplicit false in",
              familiar: "TypeScript strict / noImplicitAny"
            },
            {
              realLife: "1-char generic compromise",
              inLean: "set_option relaxedAutoImplicit false in",
              familiar: "Allow T/U, reject Nta"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Compiler Typo Guard Gate",
            caption:
              "Scan all three signatures! Default autoImplicit keeps composeO1 concise without {α β γ}, while autoImplicit false stops typo x : Nta with a crisp compile-time error.",
            durationMs: 2900,
            highlightCode:
              "set_option autoImplicit true in\ndef composeO1 (g : β → γ) (f : α → β) (x : α) : γ := g (f x)\nexample : composeO1 (· + 1) (· * 2) 3 = 7 := rfl",
            leanCheck:
              "set_option autoImplicit true in\ndef composeO1 (g : β → γ) (f : α → β) (x : α) : γ := g (f x)\nexample : composeO1 (· + 1) (· * 2) 3 = 7 := rfl\n\n/--\nerror: Unknown identifier `Nta`\n\nNote: It is not possible to treat `Nta` as an implicitly bound variable here because the `autoImplicit` option is set to `false`.\n-/\n#guard_msgs in\nset_option autoImplicit false in\ndef typoFailO1 (x : Nta) : Nat := 0",
            funTip:
              "You can configure autoImplicit = false globally for an entire Lake project in lakefile.toml (just like strict: true in tsconfig.json) so every team file catches type typos automatically!",
            visual: {
              template: "bouncer-gate",
              title: "COMPILER TYPO GUARD",
              gateRule: "Choose between concise auto-generics and strict compile-time identifier checking",
              scannerLabel: "Typo Guard Gate",
              visitors: [
                {
                  id: "ai-o1-v1",
                  name: "compose α β γ",
                  badge: "autoImplicit",
                  pass: true,
                  verdict: "Zero <A,B,C> boilerplate",
                  reason: "Unbound header letters α, β, γ automatically become implicit type parameters."
                },
                {
                  id: "ai-o1-v2",
                  name: "x : Nta",
                  badge: "autoImp=false",
                  pass: false,
                  verdict: "Compile error caught typo",
                  reason: "Setting autoImplicit false forces Nta to fail immediately as an unknown identifier."
                },
                {
                  id: "ai-o1-v3",
                  name: "x : α (1-char)",
                  badge: "relaxed=false",
                  pass: true,
                  verdict: "Single-letter generic ok",
                  reason: "relaxedAutoImplicit false allows single-letter generics while rejecting multi-char typos."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Compiler Flag Matrix Dial",
            caption:
              "Spin the dial across default, relaxedAutoImplicit false, and autoImplicit false to pick the best compiler strictness flag for your codebase.",
            durationMs: 2900,
            highlightCode:
              "set_option autoImplicit true in\nset_option relaxedAutoImplicit false in\ndef singleCharO2 (x : α) : α := x",
            leanCheck:
              "/--\nerror: Unknown identifier `Nta`\n\nNote: It is not possible to treat `Nta` as an implicitly bound variable here because it has multiple characters while the `relaxedAutoImplicit` option is set to `false`.\n-/\n#guard_msgs in\nset_option autoImplicit true in\nset_option relaxedAutoImplicit false in\ndef typoCaughtO2 (x : Nta) : Nat := 0\n\nset_option autoImplicit true in\nset_option relaxedAutoImplicit false in\ndef singleCharO2 (x : α) : α := x",
            visual: {
              template: "dependent-dial",
              title: "STRICTNESS FLAG COMPARISON",
              signature: "autoImplicit / relaxedAutoImplicit",
              inputParam: "Compiler flag",
              cases: [
                {
                  id: "ai-o2-c1",
                  inputValue: "default",
                  inputBadge: "Permissive",
                  resultingType: "All unknown ids",
                  sampleOutput: "Nta → generic!",
                  note: "Both options default to true in Lean 4 — convenient for quick scratchpads, risky in big teams.",
                  role: "effect",
                  selected: true
                },
                {
                  id: "ai-o2-c2",
                  inputValue: "1-char",
                  inputBadge: "Pragmatic",
                  resultingType: "Only 1-char ids",
                  sampleOutput: "α ok, Nta err",
                  note: "relaxedAutoImplicit false permits single-char T/α while flagging multi-char typos.",
                  role: "value"
                },
                {
                  id: "ai-o2-c3",
                  inputValue: "strict",
                  inputBadge: "Production",
                  resultingType: "Explicit only",
                  sampleOutput: "Zero auto-bind",
                  note: "autoImplicit false matches TypeScript strict: every generic must be declared explicitly.",
                  role: "type"
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Prototyping vs Production Config",
            caption:
              "Toggle between permissive prototyping and strict production settings — and always use set_option ... in when overriding locally for a single declaration!",
            durationMs: 2900,
            highlightCode:
              "set_option autoImplicit true in\nset_option relaxedAutoImplicit true in\ndef typoSneaksO3 (x : Nta) : Nta := x",
            leanCheck:
              "set_option autoImplicit true in\nset_option relaxedAutoImplicit true in\ndef typoSneaksO3 (x : Nta) : Nta := x",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "PROTOTYPING VS STRICT PRODUCTION",
              subtitle: "Balance quick generic ergonomics against bulletproof typo detection",
              toggleA: "Permissive Draft",
              toggleB: "Strict Production",
              items: [
                {
                  id: "ai-o3-i1",
                  label: "Skip {α β γ}",
                  detail: "In drafts, autoImplicit trims noisy type-variable lists from short functions.",
                  badge: "Concise",
                  active: true
                },
                {
                  id: "ai-o3-i2",
                  label: "Catch typo Nta",
                  detail: "In production, autoImplicit false prevents misspelled type names from silently compiling.",
                  badge: "Safe"
                },
                {
                  id: "ai-o3-i3",
                  label: "set_option in",
                  detail: "Appending in limits the option strictly to the next declaration — zero file-wide leak!",
                  badge: "Scoped"
                }
              ],
              hint: "Toggle between permissive draft and strict production trade-offs!"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Haskell-Style Implicit Type-Var Generalization vs Typo-Safe relaxedAutoImplicit false",
        takeaway:
          "autoImplicit brings Haskell's implicit header generalization (compose :: (b -> c) -> (a -> b) -> a -> c) to Lean 4; because Lean shares one namespace for types and variables, relaxedAutoImplicit false restricts generalization to single-character identifiers like α!",
        analogy: {
          world: "Haskell-Style Header Generalization & Single-Char Guard",
          setting:
            "Haskell avoids typo bugs by distinguishing lowercase type variables (a) from capitalized constructors (Int). Since Lean identifiers share case conventions, relaxedAutoImplicit false uses length-1 identifiers (α, β, γ) as the clean boundary!",
          icon: "scanner",
          bridge: [
            {
              realLife: "Free header vars generalized",
              inLean: "set_option autoImplicit true in",
              familiar: "Haskell implicit forall a b c."
            },
            {
              realLife: "Single-char Greek/Latin only",
              inLean: "set_option relaxedAutoImplicit false in",
              familiar: "Allows α, rejects multi-char Nta"
            },
            {
              realLife: "Explicit quantification only",
              inLean: "set_option autoImplicit false in",
              familiar: "Explicit {α β γ : Type}"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Three Generalization Modes",
            caption:
              "Rotate the dial across autoImplicit true, relaxedAutoImplicit false, and autoImplicit false to compare implicit universal quantification policies.",
            durationMs: 2900,
            highlightCode:
              "set_option autoImplicit true in\ndef composeF1 (g : β → γ) (f : α → β) (x : α) : γ := g (f x)\nexample : composeF1 (· + 1) (· * 2) 3 = 7 := rfl",
            leanCheck:
              "set_option autoImplicit true in\ndef composeF1 (g : β → γ) (f : α → β) (x : α) : γ := g (f x)\nexample : composeF1 (· + 1) (· * 2) 3 = 7 := rfl",
            funTip:
              "Haskell avoids auto-binding typo Int as Nta only because type variables must be lowercase — Lean's dependent types mix lowercase and uppercase identifiers, making relaxedAutoImplicit false a huge win!",
            visual: {
              template: "dependent-dial",
              title: "HEADER GENERALIZATION POLICIES",
              signature: "autoImplicit / relaxedAutoImplicit",
              inputParam: "Option setting",
              cases: [
                {
                  id: "ai-f1-c1",
                  inputValue: "auto=T",
                  inputBadge: "Default",
                  resultingType: "Haskell-style ∀",
                  sampleOutput: "composeAuto",
                  note: "Generalizes every unbound identifier in a declaration header into an implicit binder.",
                  role: "type",
                  selected: true
                },
                {
                  id: "ai-f1-c2",
                  inputValue: "rel=F",
                  inputBadge: "1-char",
                  resultingType: "1-char α β only",
                  sampleOutput: "Rejects Nta",
                  note: "Generalizes single-char identifiers (plus numeric subscripts) while rejecting multi-char typos.",
                  role: "value"
                },
                {
                  id: "ai-f1-c3",
                  inputValue: "auto=F",
                  inputBadge: "Explicit",
                  resultingType: "Explicit {α β}",
                  sampleOutput: "No implicit ∀",
                  note: "Disables header generalization completely; every type variable must be bound.",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Header Binder Classification Gate",
            caption:
              "Test α, typo Nta, and explicit {α β γ} under relaxedAutoImplicit false! Single-character α generalizes seamlessly while multi-character Nta is caught immediately.",
            durationMs: 2900,
            highlightCode:
              "set_option autoImplicit true in\nset_option relaxedAutoImplicit false in\ndef singleCharF2 (x : α) : α := x",
            leanCheck:
              "/--\nerror: Unknown identifier `Nta`\n\nNote: It is not possible to treat `Nta` as an implicitly bound variable here because it has multiple characters while the `relaxedAutoImplicit` option is set to `false`.\n-/\n#guard_msgs in\nset_option autoImplicit true in\nset_option relaxedAutoImplicit false in\ndef typoCaughtF2 (x : Nta) : Nat := 0\n\nset_option autoImplicit true in\nset_option relaxedAutoImplicit false in\ndef singleCharF2 (x : α) : α := x",
            visual: {
              template: "bouncer-gate",
              title: "RELAXEDAUTOIMPLICIT = FALSE GATE",
              gateRule: "Only single-character unbound identifiers (or explicit binders) generalize automatically",
              scannerLabel: "Header Binder",
              visitors: [
                {
                  id: "ai-f2-v1",
                  name: "α : Type",
                  badge: "1-char Greek",
                  pass: true,
                  verdict: "Generalized to ∀ {α}",
                  reason: "Single-character α auto-binds cleanly as an implicit universal type variable."
                },
                {
                  id: "ai-f2-v2",
                  name: "Nta (typo)",
                  badge: "Multi-char",
                  pass: false,
                  verdict: "Rejected under relaxed=false",
                  reason: "Multi-character unbound Nta is flagged as an unknown identifier immediately."
                },
                {
                  id: "ai-f2-v3",
                  name: "{α β γ} header",
                  badge: "Explicit",
                  pass: true,
                  verdict: "Valid in every option mode",
                  reason: "Explicitly declared implicit binders never depend on autoImplicit flags."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. Sorting Valid vs Typo Header Tokens",
            caption:
              "Test all three tokens in the relaxedAutoImplicit false sorter — and remember why Lean 4.36 defaults to relaxedAutoImplicit true unless explicitly guarded!",
            durationMs: 2900,
            highlightCode:
              "set_option autoImplicit false in\ndef explicitIdF3 {α : Type} (x : α) : α := x\nexample : explicitIdF3 42 = 42 := rfl",
            leanCheck:
              "/--\nerror: Unknown identifier `Nta`\n\nNote: It is not possible to treat `Nta` as an implicitly bound variable here because the `autoImplicit` option is set to `false`.\n-/\n#guard_msgs in\nset_option autoImplicit false in\ndef typoFailF3 (x : Nta) : Nat := 0\n\nset_option autoImplicit false in\ndef explicitIdF3 {α : Type} (x : α) : α := x\nexample : explicitIdF3 42 = 42 := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "HEADER TOKEN FILTER",
              slotShape: "diamond",
              slotType: "relaxedAuto=false",
              slotHint: "Checks whether an identifier in a function signature is accepted!",
              role: "type",
              promptHint: "Click each peg to test how Lean elaborates header tokens!",
              pegs: [
                {
                  id: "ai-f3-p1",
                  label: "α (1-char)",
                  typeName: "Implicit var",
                  fits: true,
                  reaction: "Fits! Auto-bound as {α : Sort u} cleanly.",
                  selected: true
                },
                {
                  id: "ai-f3-p2",
                  label: "Nta (3-char)",
                  typeName: "Typo token",
                  fits: false,
                  reaction: "Rejected! Multi-char unbound identifier fails compilation."
                },
                {
                  id: "ai-f3-p3",
                  label: "Nat (in env)",
                  typeName: "Known constant",
                  fits: true,
                  reaction: "Fits! Already resolved in the current environment."
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Automatic Header Generalization & Mathlib-Style set_option autoImplicit false Rigor",
        takeaway:
          "While autoImplicit echoes Isabelle/Agda's automatic free-variable generalization, a single typo in a theorem statement (like writing Nta or misspelling a predicate) can turn a theorem into a vacuously quantified statement over a bogus variable — which is why Mathlib enforces autoImplicit false!",
        analogy: {
          world: "Mathlib-Style Statement Rigor & Zero-Leak set_option ... in",
          setting:
            "In mechanized mathematics, proving a theorem whose statement contains a silent typo variable is worse than a failed proof! Disabling autoImplicit (or scoping overrides with set_option ... in) keeps every theorem statement 100% audited.",
          icon: "scanner",
          bridge: [
            {
              realLife: "Auto-bind header variables",
              inLean: "set_option autoImplicit true in",
              familiar: "Isabelle / Agda implicit vars"
            },
            {
              realLife: "Mathlib statement rigor",
              inLean: "set_option autoImplicit false in",
              familiar: "Zero silent typo quantifiers"
            },
            {
              realLife: "Single-decl option scope",
              inLean: "set_option ... in",
              familiar: "Zero downstream option leak"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Theorem Statement Audit Gate",
            caption:
              "Audit all three theorem signatures! Under autoImplicit false, misspelling Nat as Nta fails at the statement line instead of silently quantifying ∀ (Nta : Sort u)!",
            durationMs: 2900,
            highlightCode:
              "set_option autoImplicit false in\ndef typoFailP1 (x : Nta) : Nat := 0\n-- Caught before any proof is written!",
            leanCheck:
              "/--\nerror: Unknown identifier `Nta`\n\nNote: It is not possible to treat `Nta` as an implicitly bound variable here because the `autoImplicit` option is set to `false`.\n-/\n#guard_msgs in\nset_option autoImplicit false in\ndef typoFailP1 (x : Nta) : Nat := 0",
            funTip:
              "Never write bare set_option autoImplicit false at top level inside a shared tutorial or scratch file when you only want to guard one declaration — append in so the option resets cleanly afterward!",
            visual: {
              template: "bouncer-gate",
              title: "THEOREM STATEMENT RIGOR GATE",
              gateRule: "Prevent misspelled types or predicates from silently becoming universally quantified variables",
              scannerLabel: "Statement Audit",
              visitors: [
                {
                  id: "ai-p1-v1",
                  name: "{α} explicit",
                  badge: "Mathlib rigor",
                  pass: true,
                  verdict: "Theorem statement airtight",
                  reason: "Every bound variable is visible in the header — zero risk of silent typos."
                },
                {
                  id: "ai-p1-v2",
                  name: "Typo Nta",
                  badge: "autoImp=false",
                  pass: false,
                  verdict: "Silent false-var prevented",
                  reason: "Caught immediately as Unknown identifier Nta instead of quantifying over Nta."
                },
                {
                  id: "ai-p1-v3",
                  name: "Single α",
                  badge: "relaxed=false",
                  pass: true,
                  verdict: "Concise 1-char allowed",
                  reason: "Allows traditional 1-char math letters while blocking multi-char spelling slips."
                }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Rigor Policy Dial",
            caption:
              "Turn the dial across default, relaxedAutoImplicit false, and Mathlib's strict autoImplicit false to evaluate proof-library safety.",
            durationMs: 2900,
            highlightCode:
              "set_option autoImplicit true in\nset_option relaxedAutoImplicit false in\ndef singleCharP2 (x : α) : α := x",
            leanCheck:
              "/--\nerror: Unknown identifier `Nta`\n\nNote: It is not possible to treat `Nta` as an implicitly bound variable here because it has multiple characters while the `relaxedAutoImplicit` option is set to `false`.\n-/\n#guard_msgs in\nset_option autoImplicit true in\nset_option relaxedAutoImplicit false in\ndef typoCaughtP2 (x : Nta) : Nat := 0\n\nset_option autoImplicit true in\nset_option relaxedAutoImplicit false in\ndef singleCharP2 (x : α) : α := x",
            visual: {
              template: "dependent-dial",
              title: "PROOF LIBRARY RIGOR POLICIES",
              signature: "default / relaxed=false / auto=false",
              inputParam: "Rigor policy",
              cases: [
                {
                  id: "ai-p2-c1",
                  inputValue: "default",
                  inputBadge: "Open",
                  resultingType: "Auto-binds all",
                  sampleOutput: "Silent Nta var",
                  note: "Permissive default; a misspelled hypothesis or type silently becomes a free implicit.",
                  role: "effect",
                  selected: true
                },
                {
                  id: "ai-p2-c2",
                  inputValue: "rel=F",
                  inputBadge: "Guarded",
                  resultingType: "1-char α only",
                  sampleOutput: "Stops Nta typo",
                  note: "Matches Isabelle-style single-letter convenience without multi-char typo hazards.",
                  role: "value"
                },
                {
                  id: "ai-p2-c3",
                  inputValue: "auto=F",
                  inputBadge: "Strict",
                  resultingType: "Mathlib strict",
                  sampleOutput: "All vars bound",
                  note: "Gold standard for formal libraries: zero implicit header surprises.",
                  role: "proof"
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Zero-Leak set_option ... in Scope",
            caption:
              "Flip the scope curtain! Using set_option autoImplicit true in scopes the option strictly to composeP3 alone so subsequent declarations keep their clean environment settings.",
            durationMs: 2900,
            highlightCode:
              "set_option autoImplicit true in\ndef composeP3 (g : β → γ) (f : α → β) (x : α) : γ := g (f x)\nexample : composeP3 (· + 1) (· * 2) 3 = 7 := rfl",
            leanCheck:
              "set_option autoImplicit true in\ndef composeP3 (g : β → γ) (f : α → β) (x : α) : γ := g (f x)\nexample : composeP3 (· + 1) (· * 2) 3 = 7 := rfl",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "SINGLE-DECLARATION SET_OPTION IN",
              scenes: [
                {
                  id: "ai-p3-s1",
                  triggerLabel: "set_option ... in",
                  contextItems: [
                    { name: "composeP3", value: "uses override", visible: true, highlight: true }
                  ],
                  goalOrResult: "Applies strictly to composeP3",
                  note: "The trailing in keyword restricts the option change to exactly one command."
                },
                {
                  id: "ai-p3-s2",
                  triggerLabel: "Next Declaration",
                  contextItems: [
                    { name: "override", value: "popped cleanly", visible: false }
                  ],
                  goalOrResult: "Surrounding options untouched!",
                  note: "Zero risk of accidentally weakening typo checks for the rest of the file."
                }
              ],
              initialScene: 0,
              hint: "Toggle between the guarded declaration and the next command!"
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #32 — Ch. 6: Interacting with Lean — Dot Sugar (·) & Named Arguments
  // ===========================================================================
  {
    id: "tpil4-interact-dot-sugar-and-named-args",
    conceptTag: "Dot Sugar (·) & Named Args",
    summary:
      "Anonymous dot placeholders like (· + 1) turn the nearest enclosing parentheses into a tiny function without writing fun, while named arguments like (y := 5) and wildcard .. drop values directly into labeled slots in any order!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Interacting-with-Lean/",
      sectionId: "sugar-for-simple-functions",
      quoteExact:
        "Lean includes a notation for describing simple functions using anonymous placeholders rather than fun. When · occurs as part of a term, the nearest enclosing parentheses become a function",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Fill-in-the-Blank Stencil ((· + 1)) & Labeled Mail Slots ((y := 5))",
        takeaway:
          "Putting a centered dot · inside parentheses makes an instant fill-in-the-blank function without typing fun — and naming parameters like (y := 5) (x := 4) lets you drop values into labeled mail slots in ANY order and let defaults fill the rest!",
        analogy: {
          world: "Fill-in-the-Blank Stencil & Labeled Mail Slots",
          setting:
            "Instead of writing a full recipe header every time you just want add one, you slip a fill-in-the-blank stencil (· + 1) into parentheses — and when a helper has several inputs with defaults, labeled mail slots like (y := 5) deliver each number straight to its mailbox!",
          icon: "parcel",
          bridge: [
            { realLife: "One-blank stencil", inLean: "(· + 1)" },
            { realLife: "Two-blank stencil", inLean: "(· + ·)" },
            { realLife: "Labeled mail slot", inLean: "weightedB3 (y := 5) (x := 4)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Drop Values Into Stencils",
            caption:
              "Click each coin on the stencil machine! Writing (· + 1) means add 1 to whatever drops into the blank, List.map (· * 2) doubles a whole list, and (· + ·) takes TWO blanks from left to right!",
            durationMs: 3100,
            highlightCode:
              "example : (· + 1) 4 = 5 := rfl\nexample : List.map (· * 2) [1, 2, 3] = [2, 4, 6] := rfl\nexample : (· + ·) 3 4 = 7 := rfl",
            leanCheck:
              "example : (· + 1) 4 = 5 := rfl\nexample : List.map (· * 2) [1, 2, 3] = [2, 4, 6] := rfl\nexample : (· + ·) 3 4 = 7 := rfl",
            funTip:
              "Type the middle dot · with \\. in your editor! Every dot inside the same pair of parentheses becomes an input in left-to-right order.",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "FILL-IN-THE-BLANK STENCILS (·)",
              machineLabel: "Stencil Machine (·)",
              slots: [
                {
                  id: "ds-b1-s1",
                  coinLabel: "4",
                  coinType: "(· + 1)",
                  outputLabel: "5 (4 + 1)",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "4 drops into the single blank · inside (· + 1), producing 4 + 1 = 5!"
                },
                {
                  id: "ds-b1-s2",
                  coinLabel: "1,2,3",
                  coinType: "map (·*2)",
                  outputLabel: "[2, 4, 6]",
                  outputType: "List Nat",
                  chuteShape: "capsule",
                  note: "List.map (· * 2) runs the doubling stencil on every item in the list!"
                },
                {
                  id: "ds-b1-s3",
                  coinLabel: "3 & 4",
                  coinType: "(· + ·)",
                  outputLabel: "7 (3 + 4)",
                  outputType: "Nat",
                  chuteShape: "gem",
                  note: "Two dots inside one pair of parens read left-to-right: first 3, then 4!"
                }
              ],
              activeSlot: 0,
              hint: "Click each coin to watch dot stencils turn into tiny functions!"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Nearest Parentheses Rule!",
            caption:
              "Click through the lens! A dot · belongs strictly to its NEAREST enclosing parentheses — so ((· + 1) ·) makes an inner add-1 stencil AND feeds the outer blank right into it, turning 9 into 10!",
            durationMs: 3000,
            highlightCode:
              "example : ((· + 1) ·) 9 = 10 := rfl\nexample : (·, ·) 1 true = (1, true) := rfl",
            leanCheck:
              "example : ((· + 1) ·) 9 = 10 := rfl\nexample : (·, ·) 1 true = (1, true) := rfl",
            visual: {
              template: "rewrite-lens",
              title: "NEAREST PARENTHESES RULE",
              goalBadge: "((· + 1) ·) 9 = 10",
              promptHint: "Click each step to watch nested parentheses unfold!",
              steps: [
                {
                  id: "ds-b2-1",
                  actionLabel: "Nested Stencil",
                  ruleNote: "Inner (· + 1) has its own parentheses, separate from the outer ·!",
                  beforeExpr: "(",
                  focusExpr: "(· + 1)",
                  afterExpr: " ·) 9",
                  status: "start",
                  selected: true
                },
                {
                  id: "ds-b2-2",
                  actionLabel: "Unfold Both",
                  ruleNote: "Inner becomes (fun y => y + 1); outer becomes fun x => (fun y => y + 1) x!",
                  beforeExpr: "(fun x => (fun y => y + 1) x) ",
                  focusExpr: "9",
                  afterExpr: "",
                  status: "rewriting"
                },
                {
                  id: "ds-b2-3",
                  actionLabel: "Plug In 9",
                  ruleNote: "9 enters x, then enters y, returning 9 + 1 = 10 by rfl!",
                  beforeExpr: "",
                  focusExpr: "10 = 10",
                  afterExpr: " (done!)",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. Labeled Mail Slots & Defaults",
            caption:
              "Plug values into the labeled mail slots! With weightedB3 (x := 1) (y := 2) (z := 3), you can fill y BEFORE x with (y := 5) (x := 4), jump straight to (z := 9), or fill the rest with ..!",
            durationMs: 3000,
            highlightCode:
              "def weightedB3 (x : Nat := 1) (y : Nat := 2) (z : Nat := 3) : Nat :=\n  100 * x + 10 * y + z\n\nexample : weightedB3 (y := 5) (x := 4) = 453 := rfl\nexample : weightedB3 (z := 9) = 129 := rfl\nexample : weightedB3 (y := 7) .. = 173 := rfl",
            leanCheck:
              "def weightedB3 (x : Nat := 1) (y : Nat := 2) (z : Nat := 3) : Nat :=\n  100 * x + 10 * y + z\n\nexample : weightedB3 (y := 5) (x := 4) = 453 := rfl\nexample : weightedB3 (z := 9) = 129 := rfl\nexample : weightedB3 (y := 7) .. = 173 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "Mail Slots",
              socketSignature: "weightedB3 (x:=1)(y:=2)(z:=3)",
              callExample: "weightedB3 ..",
              promptHint: "Click each mail slot combination to see defaults fill automatically!",
              adapters: [
                {
                  id: "ds-b3-a1",
                  typeName: "(y:=5)(x:=4)",
                  instanceName: "Out of order",
                  behavior: "Sets x=4, y=5, and lets default z=3 fill itself!",
                  sampleResult: "453",
                  available: true,
                  selected: true
                },
                {
                  id: "ds-b3-a2",
                  typeName: "(z := 9)",
                  instanceName: "Last slot only",
                  behavior: "Keeps defaults x=1, y=2 and sets only z=9!",
                  sampleResult: "129",
                  available: true
                },
                {
                  id: "ds-b3-a3",
                  typeName: "(y := 7) ..",
                  instanceName: "Wildcard tail",
                  behavior: "Sets y=7 and lets .. fill every remaining slot!",
                  sampleResult: "173",
                  available: true
                },
                {
                  id: "ds-b3-a4",
                  typeName: "(w := 1)",
                  instanceName: "Unknown label",
                  behavior: "No mailbox named w exists on weightedB3!",
                  sampleResult: "Slot error!",
                  available: false
                }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Ultra-Short Placeholder Lambdas (Scala _ / Kotlin it) & Python Keyword Args",
        takeaway:
          "Centered-dot syntax (· * 2) works just like Scala's _ * 2 or Kotlin's it * 2 for inline map callbacks, while (y := 5) (x := 4) brings Python/Kotlin named keyword arguments and default parameters straight into Lean!",
        analogy: {
          world: "Placeholder Lambdas (Scala _ / Kotlin it) & Keyword Arguments",
          setting:
            "Modern languages eliminate boilerplate in two beloved ways: concise placeholder lambdas inside .map(...) calls and order-independent keyword arguments with defaults. Lean unifies both with · and (param := val)!",
          icon: "parcel",
          bridge: [
            {
              realLife: "Inline placeholder lambda",
              inLean: "List.map (· * 2)",
              familiar: "Scala _ * 2 / Kotlin it * 2"
            },
            {
              realLife: "Order-independent keyword args",
              inLean: "weightedO2 (y := 5) (x := 4)",
              familiar: "Python f(y=5, x=4)"
            },
            {
              realLife: "Fill remaining defaults",
              inLean: "weightedO2 (y := 7) ..",
              familiar: "Default params + omit rest"
            }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Placeholder Lambdas in Callbacks",
            caption:
              "Click through the callback machine! Pass (· + 1), (· * 2), or (·, ·) inline without naming temporary lambda variables.",
            durationMs: 2900,
            highlightCode:
              "example : (· + 1) 4 = 5 := rfl\nexample : List.map (· * 2) [1, 2, 3] = [2, 4, 6] := rfl\nexample : (·, ·) 1 true = (1, true) := rfl",
            leanCheck:
              "example : (· + 1) 4 = 5 := rfl\nexample : List.map (· * 2) [1, 2, 3] = [2, 4, 6] := rfl\nexample : (·, ·) 1 true = (1, true) := rfl",
            funTip:
              "Unlike Kotlin's it (which only gives you one argument), Lean lets you place multiple · placeholders in the same parentheses — (·, ·) creates a 2-argument pair builder!",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "CONCISE PLACEHOLDER LAMBDAS",
              machineLabel: "Placeholder Lambda",
              slots: [
                {
                  id: "ds-o1-s1",
                  coinLabel: "4",
                  coinType: "(· + 1)",
                  outputLabel: "5 (· + 1)",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "Single placeholder behaves like x => x + 1 in TypeScript or it + 1 in Kotlin."
                },
                {
                  id: "ds-o1-s2",
                  coinLabel: "list",
                  coinType: "map (·*2)",
                  outputLabel: "[2, 4, 6]",
                  outputType: "List Nat",
                  chuteShape: "capsule",
                  note: "Ideal for short collection transforms like List.map (· * 2) xs."
                },
                {
                  id: "ds-o1-s3",
                  coinLabel: "1,T",
                  coinType: "(·, ·)",
                  outputLabel: "(1, true)",
                  outputType: "Nat×Bool",
                  chuteShape: "gem",
                  note: "Multiple dots bind left-to-right just like Scala's (_, _)."
                }
              ],
              activeSlot: 0,
              hint: "Click each slot to test 1-arg, map callback, and 2-arg placeholders!"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Python/Kotlin Keyword Arguments",
            caption:
              "Test all four keyword-argument calls! Lean supports default parameter values, out-of-order (y := 5) (x := 4) keyword arguments, and the .. wildcard for remaining defaults.",
            durationMs: 2900,
            highlightCode:
              "def weightedO2 (x : Nat := 1) (y : Nat := 2) (z : Nat := 3) : Nat :=\n  100 * x + 10 * y + z\n\nexample : weightedO2 (y := 5) (x := 4) = 453 := rfl\nexample : weightedO2 (z := 9) = 129 := rfl\nexample : weightedO2 (y := 7) .. = 173 := rfl",
            leanCheck:
              "def weightedO2 (x : Nat := 1) (y : Nat := 2) (z : Nat := 3) : Nat :=\n  100 * x + 10 * y + z\n\nexample : weightedO2 (y := 5) (x := 4) = 453 := rfl\nexample : weightedO2 (z := 9) = 129 := rfl\nexample : weightedO2 (y := 7) .. = 173 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "Keyword Args",
              socketSignature: "weightedO2 (x:=1)(y:=2)(z:=3)",
              callExample: "weightedO2 ..",
              promptHint: "Click each keyword call to verify parameter matching!",
              adapters: [
                {
                  id: "ds-o2-a1",
                  typeName: "(y:=5)(x:=4)",
                  instanceName: "Reordered",
                  behavior: "Matches parameters by name regardless of declaration order",
                  sampleResult: "453",
                  available: true,
                  selected: true
                },
                {
                  id: "ds-o2-a2",
                  typeName: "(z := 9)",
                  instanceName: "Skip prefix",
                  behavior: "Skips x and y cleanly using their declared defaults",
                  sampleResult: "129",
                  available: true
                },
                {
                  id: "ds-o2-a3",
                  typeName: "(y := 7) ..",
                  instanceName: "Omit tail",
                  behavior: "Trailing .. asks Lean to fill remaining inferable/default args",
                  sampleResult: "173",
                  available: true
                },
                {
                  id: "ds-o2-a4",
                  typeName: "(bad := 0)",
                  instanceName: "Invalid key",
                  behavior: "Compile-time error — parameter name bad does not exist",
                  sampleResult: "Compile err",
                  available: false
                }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Scoping Nested Parentheses",
            caption:
              "Step through the lens to verify how Lean's nearest-enclosing-parentheses rule handles nested placeholder expressions like ((· + 1) ·)!",
            durationMs: 2900,
            highlightCode:
              "example : ((· + 1) ·) 9 = 10 := rfl\nexample : (· + ·) 3 4 = 7 := rfl",
            leanCheck:
              "example : ((· + 1) ·) 9 = 10 := rfl\nexample : (· + ·) 3 4 = 7 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "DESUGARING NESTED PLACEHOLDERS",
              goalBadge: "Nearest-parens scope boundary",
              steps: [
                {
                  id: "ds-o3-1",
                  actionLabel: "Source Sugar",
                  ruleNote: "Two nested paren pairs each trap only their own immediate · tokens.",
                  beforeExpr: "",
                  focusExpr: "((· + 1) ·)",
                  afterExpr: " 9",
                  status: "start",
                  selected: true
                },
                {
                  id: "ds-o3-2",
                  actionLabel: "Desugar Lambdas",
                  ruleNote: "Expands strictly to fun x => (fun y => y + 1) x (1 outer arg, not 2!).",
                  beforeExpr: "",
                  focusExpr: "fun x => (fun y => y + 1) x",
                  afterExpr: " 9",
                  status: "rewriting"
                },
                {
                  id: "ds-o3-3",
                  actionLabel: "Evaluate",
                  ruleNote: "Applying 9 evaluates cleanly to 10.",
                  beforeExpr: "",
                  focusExpr: "10",
                  afterExpr: " : Nat",
                  status: "proved"
                }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Centered-Dot Operator Sections (Nearest-Parens Scope) & Named Implicit Pinning",
        takeaway:
          "Centered-dot syntax generalizes Haskell operator sections (+ 1) and (,) to arbitrary expressions scoped to the nearest enclosing parentheses, while named arguments (param := val) pin BOTH explicit defaults AND implicit type parameters like id (α := Nat) without positional @ boilerplate!",
        analogy: {
          world: "Generalized Operator Sections & OCaml-Style Labeled Arguments",
          setting:
            "Haskell sections only work on binary operators, and OCaml labels require tilde markers. Lean gives every term centered-dot sections AND makes every function parameter (explicit OR implicit!) addressable by name via (name := value)!",
          icon: "socket",
          bridge: [
            {
              realLife: "Generalized operator section",
              inLean: "(· + 1) / (·, ·)",
              familiar: "Haskell (+ 1) / (,)"
            },
            {
              realLife: "Nearest-parens binder scope",
              inLean: "((· + 1) ·)",
              familiar: "fun x => (fun y => y + 1) x"
            },
            {
              realLife: "Named explicit or implicit pin",
              inLean: "(y := 5) / (α := Nat)",
              familiar: "OCaml labeled ~y:5 + TypeApps"
            }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Nearest-Parens Section Desugaring",
            caption:
              "Click through the rewrite lens! Unlike Haskell where sections only wrap a single operator, Lean desugars any · occurrence directly at the nearest enclosing parentheses.",
            durationMs: 2900,
            highlightCode:
              "example : ((· + 1) ·) 9 = 10 := rfl\nexample : (·, ·) 1 true = (1, true) := rfl",
            leanCheck:
              "example : ((· + 1) ·) 9 = 10 := rfl\nexample : (·, ·) 1 true = (1, true) := rfl",
            funTip:
              "Named arguments work on IMPLICIT binders too! Writing id (α := Nat) pins the implicit type parameter directly — just like Haskell TypeApplications (@Int) with named clarity!",
            visual: {
              template: "rewrite-lens",
              title: "CENTERED-DOT SECTION ELABORATION",
              goalBadge: "Nearest enclosing (...) becomes fun",
              steps: [
                {
                  id: "ds-f1-1",
                  actionLabel: "Surface Term",
                  ruleNote: "Inner · belongs to (· + 1); outer · belongs to ((...) ·).",
                  beforeExpr: "",
                  focusExpr: "((· + 1) ·)",
                  afterExpr: " : Nat → Nat",
                  status: "start",
                  selected: true
                },
                {
                  id: "ds-f1-2",
                  actionLabel: "Inner Closure",
                  ruleNote: "Inner parens close over their dot: fun y => y + 1.",
                  beforeExpr: "(",
                  focusExpr: "(fun y => y + 1)",
                  afterExpr: " ·)",
                  status: "rewriting"
                },
                {
                  id: "ds-f1-3",
                  actionLabel: "Outer Closure",
                  ruleNote: "Outer parens close over the remaining dot: fun x => (fun y => y + 1) x!",
                  beforeExpr: "",
                  focusExpr: "fun x => (fun y => y + 1) x",
                  afterExpr: "",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Section Dispenser Machine",
            caption:
              "Test all three operator sections! Single-dot (· + 1), binary (· + ·), and tuple section (·, ·) all elaborate to zero-cost lambdas.",
            durationMs: 2900,
            highlightCode:
              "example : (· + 1) 4 = 5 := rfl\nexample : (· + ·) 3 4 = 7 := rfl\nexample : List.map (· * 2) [1, 2, 3] = [2, 4, 6] := rfl",
            leanCheck:
              "example : (· + 1) 4 = 5 := rfl\nexample : (· + ·) 3 4 = 7 := rfl\nexample : List.map (· * 2) [1, 2, 3] = [2, 4, 6] := rfl",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "OPERATOR SECTION DISPENSER",
              machineLabel: "Operator Section (·)",
              slots: [
                {
                  id: "ds-f2-s1",
                  coinLabel: "4",
                  coinType: "(· + 1)",
                  outputLabel: "(· + 1) 4=5",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "Unary right section equivalent to Haskell (+ 1)."
                },
                {
                  id: "ds-f2-s2",
                  coinLabel: "3, 4",
                  coinType: "(· + ·)",
                  outputLabel: "(· + ·)=7",
                  outputType: "Nat",
                  chuteShape: "capsule",
                  note: "Binary section equivalent to (+) with left-to-right binder order."
                },
                {
                  id: "ds-f2-s3",
                  coinLabel: "1,T",
                  coinType: "(·, ·)",
                  outputLabel: "(·, ·)=(1,T)",
                  outputType: "Nat×Bool",
                  chuteShape: "gem",
                  note: "Tuple section equivalent to Haskell (,) — works inside any syntactic constructor!"
                }
              ],
              activeSlot: 0,
              hint: "Click each slot to inspect unary, binary, and tuple dot sections!"
            }
          },
          {
            id: "f3",
            stepBadge: "3. Named Explicit & Implicit Pinning",
            caption:
              "Try each socket adapter! Pin explicit defaults out of order with (y := 5) (x := 4), pin implicit type parameters with id (α := Nat), or fill tails with ..!",
            durationMs: 2900,
            highlightCode:
              "def weightedF3 (x : Nat := 1) (y : Nat := 2) (z : Nat := 3) : Nat :=\n  100 * x + 10 * y + z\n\nexample : weightedF3 (y := 5) (x := 4) = 453 := rfl\nexample : id (α := Nat) 7 = 7 := rfl\nexample : weightedF3 (y := 7) .. = 173 := rfl",
            leanCheck:
              "def weightedF3 (x : Nat := 1) (y : Nat := 2) (z : Nat := 3) : Nat :=\n  100 * x + 10 * y + z\n\nexample : weightedF3 (y := 5) (x := 4) = 453 := rfl\nexample : id (α := Nat) 7 = 7 := rfl\nexample : weightedF3 (y := 7) .. = 173 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "Named Pinning",
              socketSignature: "Explicit & implicit (p := v)",
              callExample: "id (α := Nat)",
              promptHint: "Click each adapter to compare explicit, implicit, and wildcard pinning!",
              adapters: [
                {
                  id: "ds-f3-a1",
                  typeName: "(y:=5)(x:=4)",
                  instanceName: "Explicit args",
                  behavior: "Overrides named parameters in arbitrary order, keeping default z := 3",
                  sampleResult: "453",
                  available: true,
                  selected: true
                },
                {
                  id: "ds-f3-a2",
                  typeName: "(α := Nat)",
                  instanceName: "Implicit pin",
                  behavior: "Pins implicit type arg α cleanly without switching to @id!",
                  sampleResult: "id 7 = 7",
                  available: true
                },
                {
                  id: "ds-f3-a3",
                  typeName: "(y := 7) ..",
                  instanceName: "Wildcard tail",
                  behavior: "Synthesizes remaining default/implicit parameters automatically",
                  sampleResult: "173",
                  available: true
                },
                {
                  id: "ds-f3-a4",
                  typeName: "(k := 2)",
                  instanceName: "Unknown param",
                  behavior: "Type-checker rejects unknown parameter label k immediately",
                  sampleResult: "No param k",
                  available: false
                }
              ]
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Concise Term-Proof Sections (congrArg (· + 1)) & Named Instantiation Replacing @f _ _",
        takeaway:
          "Centered-dot sections make term-mode congruence proofs like congrArg (· + 1) h effortless, while named arguments (α := Nat) / (y := 5) eliminate fragile positional @lemma _ _ _ x _ underscores when instantiating deep library theorems!",
        analogy: {
          world: "Term-Proof Sections & Fragile-Free Named Theorem Instantiation",
          setting:
            "In Coq, supplying one deep implicit argument often means counting underscores (@lemma _ _ _ x) or writing lemma (x:=v). Lean's (param := val) + .. + centered-dot sections keep proof terms both compact and refactor-proof!",
          icon: "socket",
          bridge: [
            {
              realLife: "Inline congruence function",
              inLean: "congrArg (· + 1) h",
              familiar: "Compact fun x => x + 1"
            },
            {
              realLife: "Named parameter override",
              inLean: "f (y := 5) (x := 4)",
              familiar: "Avoids positional @f _ _ y"
            },
            {
              realLife: "Default + wildcard tail",
              inLean: "weightedP2 (y := 7) ..",
              familiar: "Refactor-safe partial instantiation"
            }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Term-Proof Sections (congrArg)",
            caption:
              "Click through the lens! Passing (· + 1) directly into congrArg proves a + 1 = b + 1 from h : a = b in four clean tokens — no fun x => x + 1 noise needed!",
            durationMs: 2900,
            highlightCode:
              "example (a b : Nat) (h : a = b) : a + 1 = b + 1 :=\n  congrArg (· + 1) h",
            leanCheck:
              "example (a b : Nat) (h : a = b) : a + 1 = b + 1 :=\n  congrArg (· + 1) h",
            funTip:
              "Whenever a theorem signature gains a new implicit argument in a future upgrade, positional @thm _ _ _ x breaks immediately — whereas named thm (x := val) keeps compiling untouched!",
            visual: {
              template: "rewrite-lens",
              title: "CONCISE TERM-PROOF SECTION",
              goalBadge: "congrArg (· + 1) h",
              steps: [
                {
                  id: "ds-p1-1",
                  actionLabel: "Dot Section",
                  ruleNote: "congrArg expects a function f : Nat → Nat and proof h : a = b.",
                  beforeExpr: "congrArg ",
                  focusExpr: "(· + 1)",
                  afterExpr: " h",
                  status: "start",
                  selected: true
                },
                {
                  id: "ds-p1-2",
                  actionLabel: "Elaborated Term",
                  ruleNote: "Centered-dot desugars to fun x => x + 1 right inside the proof term.",
                  beforeExpr: "congrArg ",
                  focusExpr: "(fun x => x + 1)",
                  afterExpr: " h",
                  status: "rewriting"
                },
                {
                  id: "ds-p1-3",
                  actionLabel: "Kernel Type",
                  ruleNote: "Produces a clean, tactic-free proof of a + 1 = b + 1!",
                  beforeExpr: "",
                  focusExpr: "a + 1 = b + 1",
                  afterExpr: " (QED)",
                  status: "proved"
                }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Named Instantiation vs @f _ _",
            caption:
              "Compare named instantiation adapters against brittle positional underscores! Passing (y := 5) (x := 4) or id (α := Nat) never breaks if parameter order shifts.",
            durationMs: 2900,
            highlightCode:
              "def weightedP2 (x : Nat := 1) (y : Nat := 2) (z : Nat := 3) : Nat :=\n  100 * x + 10 * y + z\n\nexample : weightedP2 (y := 5) (x := 4) = 453 := rfl\nexample : id (α := Nat) 9 = 9 := rfl\nexample : weightedP2 (y := 7) .. = 173 := rfl",
            leanCheck:
              "def weightedP2 (x : Nat := 1) (y : Nat := 2) (z : Nat := 3) : Nat :=\n  100 * x + 10 * y + z\n\nexample : weightedP2 (y := 5) (x := 4) = 453 := rfl\nexample : id (α := Nat) 9 = 9 := rfl\nexample : weightedP2 (y := 7) .. = 173 := rfl",
            visual: {
              template: "adapter-socket",
              socketName: "Named Inst.",
              socketSignature: "Pin params without @f _ _",
              callExample: "weightedP2 ..",
              promptHint: "Compare clean named instantiation against fragile positional underscores!",
              adapters: [
                {
                  id: "ds-p2-a1",
                  typeName: "(y:=5)(x:=4)",
                  instanceName: "Order-free",
                  behavior: "Pins y and x explicitly while keeping z at its default",
                  sampleResult: "453",
                  available: true,
                  selected: true
                },
                {
                  id: "ds-p2-a2",
                  typeName: "(α := Nat)",
                  instanceName: "Implicit pin",
                  behavior: "Directly specifies one implicit binder without @id Nat",
                  sampleResult: "id 9 = 9",
                  available: true
                },
                {
                  id: "ds-p2-a3",
                  typeName: "(y := 7) ..",
                  instanceName: "Wildcard ..",
                  behavior: "Fills every remaining inferable or default argument automatically",
                  sampleResult: "173",
                  available: true
                },
                {
                  id: "ds-p2-a4",
                  typeName: "@f _ _ _ ?",
                  instanceName: "Positional",
                  behavior: "Fragile underscore counting breaks whenever an implicit is added",
                  sampleResult: "Brittle!",
                  available: false
                }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Syntax Sugar Reference Dial",
            caption:
              "Spin the dial across 1-arg sections, 2-arg sections, named overrides, and wildcard .. to lock in all four Lean 4 proof-term ergonomics!",
            durationMs: 2900,
            highlightCode:
              "example : ((· + 1) ·) 9 = 10 := rfl\nexample : (· + ·) 3 4 = 7 := rfl",
            leanCheck:
              "example : ((· + 1) ·) 9 = 10 := rfl\nexample : (· + ·) 3 4 = 7 := rfl",
            visual: {
              template: "dependent-dial",
              title: "TERM-PROOF SUGAR REFERENCE",
              signature: "(· + 1) / (· + ·) / (y := 5) / ..",
              inputParam: "Sugar form",
              cases: [
                {
                  id: "ds-p3-c1",
                  inputValue: "(· + 1)",
                  inputBadge: "1-arg",
                  resultingType: "1-arg section",
                  sampleOutput: "congrArg (·+1)",
                  note: "Creates fun x => x + 1 scoped strictly to its nearest enclosing parentheses.",
                  role: "value",
                  selected: true
                },
                {
                  id: "ds-p3-c2",
                  inputValue: "(· + ·)",
                  inputBadge: "2-arg",
                  resultingType: "Left-to-right 2",
                  sampleOutput: "fun a b => a+b",
                  note: "Multiple dots inside one paren group bind arguments left-to-right.",
                  role: "type"
                },
                {
                  id: "ds-p3-c3",
                  inputValue: "(y:=5)",
                  inputBadge: "Named",
                  resultingType: "Named override",
                  sampleOutput: "No @f _ _ y!",
                  note: "Targets any explicit or implicit parameter by name cleanly and safely.",
                  role: "proof"
                },
                {
                  id: "ds-p3-c4",
                  inputValue: ".. tail",
                  inputBadge: "Wildcard",
                  resultingType: "Fill remaining",
                  sampleOutput: "f (y := 7) ..",
                  note: "Inserts placeholders/defaults for every remaining unspecified parameter.",
                  role: "effect"
                }
              ]
            }
          }
        ]
      }
    }
  }
];
