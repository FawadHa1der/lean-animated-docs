import type { ParagraphExplanation } from "@lad/core";

/**
 * Deep & wide real-life analogy animations for TPIL4 Ch. 7–8 (Concepts #33–#46).
 *
 * Chapter 7 (Inductive-Types/): #33–#39 (7 concepts)
 * Chapter 8 (Induction-and-Recursion/): #40–#46 (7 concepts)
 */
export const TPIL4_DEEP_CH7_8: ParagraphExplanation[] = [
  // ===========================================================================
  // #33 — Ch. 7: Inductive Types — Enumerated Types & Weekday.rec
  // ===========================================================================
  {
    id: "tpil4-ind-enumerated-match-recursor",
    conceptTag: "Enums & Recursor",
    summary:
      "Declaring an enumerated type like Weekday gives you a sealed set of variants plus an automatic eliminator (Weekday.rec) that proves properties across every day by checking all 7 slots.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Inductive-Types/",
      sectionId: "enumerated-types",
      quoteExact:
        "The elimination principle, Weekday.rec, is defined along with the type Weekday and its constructors. It is also known as a recursor",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The 7-Day Pill Organizer (Weekday & Weekday.rec)",
        takeaway:
          "Because every Weekday MUST sit in one of 7 sealed compartments (Sun–Sat), checking all 7 slots proves a rule for EVERY day with zero surprises!",
        analogy: {
          world: "7-Compartment Weekly Pill Organizer",
          setting:
            "Picture a plastic pill box with exactly 7 snap-shut compartments labeled Sun through Sat. Nothing else can sneak in, so inspecting all 7 lids guarantees a rule holds for the whole week.",
          icon: "toybox",
          bridge: [
            { realLife: "7 sealed day compartments", inLean: "inductive Weekday" },
            { realLife: "Check all 7 lids one by one", inLean: "Weekday.rec / cases d" },
            { realLife: "Move forward then back", inLean: "next (previous d) = d" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click any day compartment in the tree! An enumerated type seals the full list of allowed choices — there is no mystery 8th day hiding anywhere.",
            durationMs: 3000,
            highlightCode:
              "inductive Day7 where | sun | mon | tue | wed | thu | fri | sat\n#check Day7.rec",
            leanCheck:
              "inductive Day7B1 where | sun | mon | tue | wed | thu | fri | sat\n#check @Day7B1.rec",
            funTip:
              "Whenever you write an inductive type, Lean automatically mints a matching .rec inspection kit right alongside it!",
            visual: {
              template: "inductive-tree",
              rootLabel: "Day7 (7 sealed compartments)",
              rootType: "inductive Day7 : Type",
              probe: { label: "Day7.sun", targetBranchIndex: 0 },
              branches: [
                { ctor: "sun", payload: "Slot 1", result: "0", active: true, role: "value" },
                { ctor: "mon", payload: "Slot 2", result: "1", role: "value" },
                { ctor: "tue", payload: "Slot 3", result: "2", role: "value" },
                { ctor: "wed .. sat", payload: "Slots 4–7", result: "3..6", role: "value" }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Drop items into the Weekday sorter! Real days snap cleanly into their matching slot; an out-of-range string or number bounces off before the program even runs.",
            durationMs: 3000,
            highlightCode:
              "def nextDay : Day7 → Day7\n  | .sun => .mon | .mon => .tue | .tue => .wed | .wed => .thu\n  | .thu => .fri | .fri => .sat | .sat => .sun",
            leanCheck:
              "inductive Day7B2 where | sun | mon | tue | wed | thu | fri | sat\ndef nextDayB2 : Day7B2 → Day7B2\n  | .sun => .mon | .mon => .tue | .tue => .wed | .wed => .thu\n  | .thu => .fri | .fri => .sat | .sat => .sun\nexample : nextDayB2 .sat = .sun := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "Weekday Slot",
              slotShape: "pill",
              slotType: "Day7",
              slotHint: "Only the 7 stamped days fit!",
              role: "type",
              pegs: [
                { id: "p-mon", label: ".mon", typeName: "Day7", fits: true, reaction: "Snaps right into compartment 2!", selected: true },
                { id: "p-sat", label: ".sat", typeName: "Day7", fits: true, reaction: "Snaps cleanly into compartment 7!" },
                { id: "p-8", label: "\"Funday\"", typeName: "String", fits: false, reaction: "Bonk! No 8th compartment exists in Day7." }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Step through the balance scale! Proving next (prev d) = d for EVERY day needs just one line: cases d <;> rfl opens all 7 lids and sees both sides match!",
            durationMs: 3000,
            highlightCode:
              "theorem next_prev (d : Day7) : nextDay (prevDay d) = d := by\n  cases d <;> rfl",
            leanCheck:
              "inductive Day7B3 where | sun | mon | tue | wed | thu | fri | sat\ndef nextDayB3 : Day7B3 → Day7B3\n  | .sun => .mon | .mon => .tue | .tue => .wed | .wed => .thu\n  | .thu => .fri | .fri => .sat | .sat => .sun\ndef prevDayB3 : Day7B3 → Day7B3\n  | .sun => .sat | .mon => .sun | .tue => .mon | .wed => .tue\n  | .thu => .wed | .fri => .thu | .sat => .fri\ntheorem next_prevB3 (d : Day7B3) : nextDayB3 (prevDayB3 d) = d := by cases d <;> rfl",
            visual: {
              template: "balance-scale",
              title: "CHECK ALL 7 LIDS AT ONCE",
              leftPan: { label: "Round-Trip", expr: "next (prev d)" },
              rightPan: { label: "Original Day", expr: "d" },
              initialTilt: "left",
              steps: [
                { id: "s1", buttonLabel: "Symbolic d", leftExpr: "next (prev d)", rightExpr: "d", tilt: "left", rule: "Unknown slot", note: "Before opening the organizer, d could be any of the 7 days." },
                { id: "s2", buttonLabel: "cases d", leftExpr: "next (prev .mon)", rightExpr: ".mon", tilt: "left", rule: "7 subgoals", note: "cases d uses Day7.rec to open all 7 compartments cleanly." },
                { id: "s3", buttonLabel: "<;> rfl", leftExpr: ".mon", rightExpr: ".mon", tilt: "balanced", rule: "All 7 match!", note: "Every compartment simplifies identically — theorem proved!" }
              ],
              stamp: "7/7 rfl"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Closed Enums Without default: throw Impossible()",
        takeaway:
          "Unlike C++/Java integer enums where illegal ints can sneak past a switch, a Lean inductive enum is closed at the type level and generates an exhaustive Weekday.rec eliminator.",
        analogy: {
          world: "Tamper-Proof Enum vs Unchecked Integer Switch",
          setting:
            "Imagine a factory switchboard wired to exactly 7 physical relays. You never need a defensive default: throw new IllegalStateException() because no 8th wire exists.",
          icon: "toybox",
          bridge: [
            { realLife: "7 physical relays", inLean: "inductive Weekday", familiar: "sealed enum" },
            { realLife: "Exhaustive visitor", inLean: "Weekday.rec / match", familiar: "Visitor pattern" },
            { realLife: "Auto toString/print", inLean: "deriving Repr", familiar: "enum.toString()" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Sealed Variants",
            caption:
              "Compare classic OOP switch statements with Lean's closed enum: missing even ONE day is a compile-time error, and adding deriving Repr auto-generates debug printing.",
            durationMs: 2900,
            highlightCode:
              "inductive Status where | idle | running | done deriving Repr",
            leanCheck:
              "inductive StatusO1 where | idle | running | done deriving Repr\n#check (StatusO1.idle : StatusO1)",
            funTip:
              "Attach deriving Repr, BEq, DecidableEq to any enum to get printing and == for free in one line.",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4 Enum",
              fromCode: "switch (day) {\n  case MON: ...\n  default: throw Error('impossible');\n}",
              toCode: "match day with\n| .sun => ... | .sat => ...\n-- compiler proves zero missing cases!",
              mappings: [
                { fromTerm: "enum Weekday", toTerm: "inductive Weekday", note: "Closed finite set of constructors", active: true },
                { fromTerm: "Visitor interface", toTerm: "Weekday.rec", note: "Generated automatically by Lean" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Test inputs at the enum bouncer! Valid variants enter immediately; raw integers or rogue strings are rejected before codegen.",
            durationMs: 2900,
            highlightCode:
              "def isWeekend : Day → Bool | .sun | .sat => true | _ => false",
            leanCheck:
              "inductive DayO2 where | sun | mon | tue | wed | thu | fri | sat\ndef isWeekendO2 : DayO2 → Bool | .sun | .sat => true | _ => false\nexample : isWeekendO2 .sun = true := rfl",
            visual: {
              template: "bouncer-gate",
              title: "SEALED ENUM TYPE GATE",
              gateRule: "Only declared constructors of Day pass — no raw int casts!",
              scannerLabel: "Enum Guard",
              visitors: [
                { id: "v1", name: "Day.fri", badge: "Day", pass: true, verdict: "PASS", reason: "Declared constructor of Day." },
                { id: "v2", name: "Day.sun", badge: "Day", pass: true, verdict: "PASS", reason: "Declared constructor of Day." },
                { id: "v3", name: "(99 : Day)", badge: "Int", pass: false, verdict: "DENIED", reason: "Cannot cast arbitrary integers into a Lean enum." }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. Exhaustive Proof",
            caption:
              "Because the enum is sealed, the same Weekday.rec visitor that computes values ALSO proves unit-test-free universal invariants across every case!",
            durationMs: 2900,
            highlightCode:
              "example (b : Bool) : (!(!b)) = b := by cases b <;> rfl",
            leanCheck:
              "example (b : Bool) : (!(!b)) = b := by cases b <;> rfl",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "EXHAUSTIVE ENUM INVARIANT",
              scenes: [
                { id: "sc1", triggerLabel: "Goal: !(!b) = b", focusedExpr: "b : Bool", contextItems: [{ name: "b", value: "Bool", visible: true, highlight: true }], goalOrResult: "!(!b) = b", note: "Must hold for every Bool — not just one test input!" },
                { id: "sc2", triggerLabel: "cases b", focusedExpr: "2 branches", contextItems: [{ name: "false", value: "!(!false) = false", visible: true, highlight: true }, { name: "true", value: "!(!true) = true", visible: true, highlight: true }], goalOrResult: "2 concrete goals", note: "Bool.rec splits the invariant into all possible enum values." },
                { id: "sc3", triggerLabel: "<;> rfl", focusedExpr: "Both reduce identically", contextItems: [{ name: "QED", value: "100% branch proof", visible: true, highlight: true }], goalOrResult: "0 goals — Proved!", note: "Every enum variant verified at compile time." }
              ],
              initialScene: 0
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Nullary Sum Types: Kernel .rec vs Fast Jump Tables",
        takeaway:
          "Every pattern match over an enum elaborates to Weekday.rec in the kernel for logical soundness, while the compiler lowers it to a flat tag jump table at runtime.",
        analogy: {
          world: "Dual-Use Blueprint (Sound Kernel Fold + Fast Tag Table)",
          setting:
            "Think of a subway token chart: logically it is an exhaustive 7-way fold (Weekday.rec), while the runtime compiles it to a single O(1) integer switch.",
          icon: "toybox",
          bridge: [
            { realLife: "7-way fold eliminator", inLean: "Weekday.rec", familiar: "Haskell case / catamorphism" },
            { realLife: "O(1) tag dispatch", inLean: "compiled match", familiar: "C switch on tag" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Sum Representation",
            caption:
              "Click through the constructor tree! A nullary inductive type has 7 zero-arity constructors — logically a 7-fold coproduct 1 + 1 + 1 + 1 + 1 + 1 + 1.",
            durationMs: 2800,
            highlightCode: "inductive Suit where | club | diamond | heart | spade",
            leanCheck: "inductive SuitF1 where | club | diamond | heart | spade\n#check @SuitF1.rec",
            funTip:
              "Use Weekday.casesOn when you only inspect constructors without recursion — same elimination power, cleaner argument order.",
            visual: {
              template: "inductive-tree",
              rootLabel: "Suit (Nullary Coproduct)",
              rootType: "inductive Suit : Type",
              probe: { label: "Suit.heart", targetBranchIndex: 2 },
              branches: [
                { ctor: "club", payload: "tag 0", result: "black", role: "value" },
                { ctor: "diamond", payload: "tag 1", result: "red", role: "value" },
                { ctor: "heart", payload: "tag 2", result: "red", active: true, role: "value" },
                { ctor: "spade", payload: "tag 3", result: "black", role: "value" }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Toggle the eliminator's motive! The exact same Suit.rec computes a String label when motive targets Type, and proves an equality when motive targets Prop.",
            durationMs: 2900,
            highlightCode:
              "def suitName (s : Suit) : String := Suit.rec \"♣\" \"♦\" \"♥\" \"♠\" s",
            leanCheck:
              "inductive SuitF2 where | club | diamond | heart | spade\nnoncomputable def suitNameF2 (s : SuitF2) : String := SuitF2.rec \"C\" \"D\" \"H\" \"S\" s\nexample : suitNameF2 .heart = \"H\" := rfl",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "ONE ELIMINATOR, DATA OR PROOF",
              machineLabel: "Suit.rec",
              slots: [
                { id: "v1", coinLabel: "motive := String", coinType: "Type", outputLabel: "\"H\"", outputType: "String", chuteShape: "box", note: "Target Type → Suit.rec acts as a total pattern-matching function!" },
                { id: "v2", coinLabel: "motive := f (f s) = s", coinType: "Prop", outputLabel: "rfl × 4", outputType: "Proof", chuteShape: "gem", note: "Target Prop → the exact same Suit.rec proves a universal theorem!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. Reduction Rules",
            caption:
              "Check definitional computation! Applying Suit.rec to a concrete constructor reduces immediately by iota-reduction (rfl).",
            durationMs: 2800,
            highlightCode:
              "example : Suit.rec 1 2 3 4 .heart = 3 := rfl",
            leanCheck:
              "inductive SuitF3 where | club | diamond | heart | spade\nexample : SuitF3.rec 1 2 3 4 .heart = 3 := rfl",
            visual: {
              template: "balance-scale",
              title: "IOTA REDUCTION ON CONSTRUCTORS",
              leftPan: { label: "Recursor App", expr: "Suit.rec 1 2 3 4 .heart" },
              rightPan: { label: "Branch 3", expr: "3" },
              initialTilt: "left",
              steps: [
                { id: "b1", buttonLabel: "Before ι", leftExpr: "Suit.rec 1 2 3 4 .heart", rightExpr: "3", tilt: "left", rule: "Select 3rd minor", note: ".heart selects the 3rd branch argument." },
                { id: "b2", buttonLabel: "ι-reduce", leftExpr: "3", rightExpr: "3", tilt: "balanced", rule: "rfl", note: "Definitional equality holds immediately with rfl." }
              ],
              stamp: "≡ rfl"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Closed-World Generation & Large Elimination via Weekday.rec",
        takeaway:
          "Declaring an inductive type adds its type former, constructors, and dependent eliminator Weekday.rec.{u} directly to the kernel, powering both computation (Sort u) and case proofs (Prop).",
        analogy: {
          world: "Kernel Axiomatic Package (Former + Constructors + Eliminator)",
          setting:
            "Like Coq's auto-generated Weekday_rect/Weekday_ind, Lean emits a single universe-polymorphic recursor Weekday.rec.{u} whose motive ranges over any Sort u.",
          icon: "toybox",
          bridge: [
            { realLife: "Unified eliminator", inLean: "Weekday.rec.{u}", familiar: "Coq _rect / _ind / _rec" },
            { realLife: "Computation rule", inLean: "ι-reduction (rfl)", familiar: "match-beta reduction" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Kernel Signature",
            caption:
              "Inspect the recursor's dependent motive: motive : Weekday → Sort u lets one principle unify data elimination (u ≥ 1) and logical case analysis (u = 0).",
            durationMs: 2900,
            highlightCode:
              "Weekday.rec.{u} {motive : Weekday → Sort u}\n  (sun : motive .sun) ... (t : Weekday) : motive t",
            leanCheck:
              "inductive WdP1 where | sun | mon | tue\n#check @WdP1.rec",
            funTip:
              "Unlike Coq's three separate _ind/_rec/_rect principles, Lean uses one universe-polymorphic .rec.{u} over Sort u!",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "UNIVERSE-POLYMORPHIC ELIMINATOR",
              machineLabel: "Wd.rec.{u}",
              slots: [
                { id: "s0", coinLabel: "u = 0 (Prop)", coinType: "Sort 0", outputLabel: "Case proof", outputType: "motive t : Prop", chuteShape: "gem", note: "Corresponds to Coq's Wd_ind for proving propositions." },
                { id: "s1", coinLabel: "u = 1 (Type)", coinType: "Sort 1", outputLabel: "Data map", outputType: "motive t : Type", chuteShape: "box", note: "Corresponds to Coq's Wd_rect for computing values." }
              ],
              activeSlot: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Step through tactic lowering: cases d <;> rfl elaborates directly to Wd.casesOn (defined via Wd.rec) with one rfl per minor premise.",
            durationMs: 2900,
            highlightCode:
              "theorem flip_invol (d : Wd) : flip (flip d) = d := by\n  cases d <;> rfl",
            leanCheck:
              "inductive WdP2 where | a | b | c\ndef flipP2 : WdP2 → WdP2 | .a => .b | .b => .a | .c => .c\ntheorem flip_involP2 (d : WdP2) : flipP2 (flipP2 d) = d := by cases d <;> rfl",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "CASES TACTIC → .casesOn",
              scenes: [
                { id: "p2s1", triggerLabel: "Goal", focusedExpr: "flip (flip d) = d", contextItems: [{ name: "d", value: "Wd", visible: true, highlight: true }], goalOrResult: "flip (flip d) = d", note: "Open goal quantified over d : Wd." },
                { id: "p2s2", triggerLabel: "cases d", focusedExpr: "3 minor premises", contextItems: [{ name: "a", value: "flip (flip .a) = .a", visible: true, highlight: true }, { name: "b", value: "flip (flip .b) = .b", visible: true }, { name: "c", value: "flip (flip .c) = .c", visible: true }], goalOrResult: "3 closed subgoals", note: "Applies Wd.casesOn to split all 3 constructors." },
                { id: "p2s3", triggerLabel: "<;> rfl", focusedExpr: "ι-reduction", contextItems: [{ name: "kernel", value: "All 3 equal by rfl", visible: true, highlight: true }], goalOrResult: "QED", note: "Each minor premise closes definitionally." }
              ],
              initialScene: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. Definitional Check",
            caption:
              "Verify that both term-mode Wd.rec and tactic-mode cases produce kernel terms reducing definitionally on closed constructors.",
            durationMs: 2800,
            highlightCode:
              "example : Wd.casesOn .b 10 20 30 = 20 := rfl",
            leanCheck:
              "inductive WdP3 where | a | b | c\nexample : WdP3.casesOn (motive := fun _ => Nat) .b 10 20 30 = 20 := rfl",
            visual: {
              template: "balance-scale",
              title: "DEFINITIONAL IOTA COMPUTATION",
              leftPan: { label: "casesOn .b", expr: "Wd.casesOn .b 10 20 30" },
              rightPan: { label: "Minor 2", expr: "20" },
              initialTilt: "left",
              steps: [
                { id: "p3s1", buttonLabel: "Apply .b", leftExpr: "Wd.casesOn .b 10 20 30", rightExpr: "20", tilt: "left", rule: "Constructor match", note: "Major premise is constructor .b." },
                { id: "p3s2", buttonLabel: "ι-step", leftExpr: "20", rightExpr: "20", tilt: "balanced", rule: "DefEq (rfl)", note: "Kernel reduces Wd.casesOn .b to 20." }
              ],
              stamp: "≡ rfl"
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #34 — Ch. 7: Inductive Types — Option, Sum, Prod & No Partial Functions
  // ===========================================================================
  {
    id: "tpil4-ind-sum-prod-option-partial",
    conceptTag: "Total Functions & Option",
    summary:
      "Dependent type theory has no built-in partial functions or null crashes: when an answer might not exist, Lean wraps it honestly in Option β (some prize vs none).",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Inductive-Types/",
      sectionId: "constructors-with-arguments",
      quoteExact:
        "In the semantics of dependent type theory, there is no built-in notion of a partial function.",
      fallbackIndex: 20
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Honest Gift Box (Option: some Prize vs none)",
        takeaway:
          "Lean forbids crashes and null surprises — every function MUST return an answer, so when something might be missing, you hand back an Option box: either some value or honestly empty none!",
        analogy: {
          world: "Honest Gift Box (Prize Inside or Clearly Labeled Empty)",
          setting:
            "Imagine asking a claw machine for the first toy in an empty bin. Instead of exploding, Lean hands you a labeled box: either 'some toy' or 'none (empty)' — and forces you to check the lid before using it!",
          icon: "parcel",
          bridge: [
            { realLife: "Box with a prize inside", inLean: "Option.some x" },
            { realLife: "Honestly empty box", inLean: "Option.none" },
            { realLife: "Two-way choice envelope", inLean: "Sum α β (inl / inr)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click the failure switch on the railway! Finding the first item of [10, 20] rides smoothly with some 10, while an empty list [] switches cleanly onto the safe none track instead of crashing!",
            durationMs: 3000,
            highlightCode:
              "def first? : List Nat → Option Nat\n  | [] => none\n  | x :: _ => some x",
            leanCheck:
              "def firstB1 : List Nat → Option Nat | [] => none | x :: _ => some x\nexample : firstB1 [10, 20] = some 10 := rfl\nexample : firstB1 [] = none := rfl",
            funTip:
              "Lean's naming convention puts a question mark on functions returning Option (like List.head?) — a friendly reminder to open the box!",
            visual: {
              template: "monad-railway",
              monadName: "Option Nat",
              happyLabel: "Prize Track (some x)",
              bypassLabel: "Honest Empty Track (none)",
              stations: [
                { label: "Input [10, 20]", op: "xs", status: "pass" },
                { label: "first?", op: "Option", status: "active" },
                { label: "add 5", op: "map (+5)", status: "idle" }
              ],
              token: { label: "some 10", track: "happy", atStation: 1 },
              interactiveDetourAt: 1,
              detourLabel: "Test Empty List []"
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Push coins into the safe-division vending machine! Dividing 12 by 3 drops out some 4, while dividing by 0 calmly returns none instead of crashing your program.",
            durationMs: 3000,
            highlightCode:
              "def safeDiv (a b : Nat) : Option Nat :=\n  if b == 0 then none else some (a / b)",
            leanCheck:
              "def safeDivB2 (a b : Nat) : Option Nat := if b == 0 then none else some (a / b)\nexample : safeDivB2 12 3 = some 4 := rfl\nexample : safeDivB2 12 0 = none := rfl",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "CRASH-PROOF DIVISION MACHINE",
              machineLabel: "safeDiv",
              slots: [
                { id: "d1", coinLabel: "12 ÷ 3", coinType: "Nat × Nat", outputLabel: "some 4", outputType: "Option Nat", chuteShape: "box", note: "Non-zero divisor! Returns a gift box holding 4." },
                { id: "d2", coinLabel: "12 ÷ 0", coinType: "Nat × Nat", outputLabel: "none", outputType: "Option Nat", chuteShape: "capsule", note: "Zero divisor! Calmly returns empty box none — zero crash!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Test values in the Prod & Sum sorter! Prod pairs TWO items together (a, b), while Sum picks EITHER a left envelope (inl a) OR a right envelope (inr b).",
            durationMs: 3000,
            highlightCode:
              "#check (Prod.mk 7 \"hi\" : Nat × String)\n#check (Sum.inl 7 : Nat ⊕ String)",
            leanCheck:
              "example : (Prod.mk 7 \"hi\").1 = 7 := rfl\nexample : (Sum.inl 7 : Nat ⊕ String) = Sum.inl 7 := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "Sum Envelope",
              slotShape: "diamond",
              slotType: "Nat ⊕ String",
              slotHint: "Accepts either a left Nat OR a right String!",
              role: "type",
              pegs: [
                { id: "sp1", label: "inl 7", typeName: "Nat ⊕ String", fits: true, reaction: "Left ticket fits cleanly!", selected: true },
                { id: "sp2", label: "inr \"ok\"", typeName: "Nat ⊕ String", fits: true, reaction: "Right ticket fits cleanly!" },
                { id: "sp3", label: "(7, \"ok\")", typeName: "Nat × String", fits: false, reaction: "Bonk! That's a BOTH pair (Prod), not an EITHER choice (Sum)!" }
              ]
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Rust Option/Result Without Hidden Exceptions or null",
        takeaway:
          "Lean's Option β and Sum α β mirror Rust's Option<T> and Either<A, B> — except the compiler forbids null references and uncaught exceptions everywhere.",
        analogy: {
          world: "Typed Return Contract (Zero NullPointerException)",
          setting:
            "Imagine an API where every method signature is legally forced to declare whether it might come back empty (Option) or with an alternate payload (Sum) — no hidden throws or null.",
          icon: "parcel",
          bridge: [
            { realLife: "Optional return box", inLean: "Option β", familiar: "Rust Option<T> / Java Optional" },
            { realLife: "Tagged union choice", inLean: "Sum α β (α ⊕ β)", familiar: "Result / discriminated union" },
            { realLife: "Tuple / record pair", inLean: "Prod α β (α × β)", familiar: "Pair<A, B>" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. OOP Bridge",
            caption:
              "Because dependent type theory requires total functions, partial lookups return Option β (or require a proof witness) instead of throwing or returning null.",
            durationMs: 2800,
            highlightCode:
              "def lookup? : List (String × Nat) → String → Option Nat\n  | [], _ => none\n  | (k, v) :: rest, q => if k == q then some v else lookup? rest q",
            leanCheck:
              "def lookupO1 : List (String × Nat) → String → Option Nat\n  | [], _ => none\n  | (k, v) :: rest, q => if k == q then some v else lookupO1 rest q\nexample : lookupO1 [(\"a\", 1)] \"a\" = some 1 := rfl",
            funTip:
              "Use Option.getD opt defaultValue just like Rust's .unwrap_or(default) or JS's ?? operator.",
            visual: {
              template: "mental-bridge",
              fromLang: "Java / TypeScript",
              toLang: "Lean 4 Total Types",
              fromCode: "Integer x = map.get(k); // null trap!\nif (x != null) return x + 1;",
              toCode: "match lookup? xs k with\n| some x => x + 1\n| none => 0 -- compiler requires this!",
              mappings: [
                { fromTerm: "T | null", toTerm: "Option T", note: "Forced compile-time unwrap", active: true },
                { fromTerm: "A | B tagged union", toTerm: "Sum A B (A ⊕ B)", note: "Explicit inl / inr tags" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Test what passes the strict total-API gate! Returning Option.none is accepted; leaving an unhandled empty branch fails compilation.",
            durationMs: 2900,
            highlightCode:
              "def headOrZero (xs : List Nat) : Nat := xs.head?.getD 0",
            leanCheck:
              "def headOrZeroO2 (xs : List Nat) : Nat := xs.head?.getD 0\nexample : headOrZeroO2 [] = 0 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "TOTALITY API GATEKEEPER",
              gateRule: "Every code path must return a valid typed value — zero null or throw!",
              scannerLabel: "Totality Check",
              visitors: [
                { id: "vo1", name: "some x / none", badge: "Option Nat", pass: true, verdict: "PASS", reason: "Honest total return covering empty input." },
                { id: "vo2", name: "xs.head?.getD 0", badge: "Nat", pass: true, verdict: "PASS", reason: "Explicit fallback covers the none case." },
                { id: "vo3", name: "missing [] arm", badge: "Partial!", pass: false, verdict: "DENIED", reason: "Compiler rejects non-exhaustive match." }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. Composing Boxes",
            caption:
              "Flip the switch on Option chaining! When step 1 returns none, downstream Option.map skips cleanly without nested if-null pyramids.",
            durationMs: 2800,
            highlightCode:
              "example : ([4, 9].head?.map (· * 2)) = some 8 := rfl",
            leanCheck:
              "example : ([4, 9].head?.map (· * 2)) = some 8 := rfl\nexample : (([] : List Nat).head?.map (· * 2)) = none := rfl",
            visual: {
              template: "monad-railway",
              monadName: "Option",
              happyLabel: "some value",
              bypassLabel: "none bypass",
              stations: [
                { label: "head?", op: "List → Option", status: "active" },
                { label: "map (*2)", op: "Option.map", status: "idle" }
              ],
              token: { label: "some 4", track: "happy", atStation: 0 },
              interactiveDetourAt: 0,
              detourLabel: "Pass []"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Eliminating ⊥: Totalizing Partial Maps via Option & Sum",
        takeaway:
          "Because CIC excludes general recursion's ⊥ (undefined), partial maps f : α ⇀ β are encoded cleanly as total morphisms α → Option β alongside algebraic products (×) and coproducts (⊕).",
        analogy: {
          world: "Algebraic Data Constructors Without Bottom (⊥)",
          setting:
            "Unlike Haskell where every type secretly contains ⊥ (error/loop), Lean types are strictly inhabited by finite canonical values — Option β explicitly adjoins a single failure point.",
          icon: "parcel",
          bridge: [
            { realLife: "Adjoined failure point", inLean: "Option β", familiar: "Haskell Maybe b (strict)" },
            { realLife: "Categorical product", inLean: "Prod α β (α × β)", familiar: "(a, b)" },
            { realLife: "Categorical coproduct", inLean: "Sum α β (α ⊕ β)", familiar: "Either a b" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Total Morphism",
            caption:
              "Test the Option vending machine: partiality becomes an explicit algebraic functor Option : Type u → Type u rather than an unchecked runtime bottom.",
            durationMs: 2800,
            highlightCode:
              "def pred? : Nat → Option Nat | 0 => none | n + 1 => some n",
            leanCheck:
              "def predF1 : Nat → Option Nat | 0 => none | n + 1 => some n\nexample : predF1 0 = none := rfl\nexample : predF1 5 = some 4 := rfl",
            funTip:
              "Prod.fst / Prod.snd are projections out of α × β, while Sum.elim is the universal coproduct eliminator out of α ⊕ β.",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "TOTALIZED PARTIAL FUNCTION",
              machineLabel: "pred?",
              slots: [
                { id: "fp1", coinLabel: "5", coinType: "Nat", outputLabel: "some 4", outputType: "Option Nat", chuteShape: "box", note: "Defined input wraps result in some." },
                { id: "fp2", coinLabel: "0", coinType: "Nat", outputLabel: "none", outputType: "Option Nat", chuteShape: "capsule", note: "Undefined domain point returns explicit none — no ⊥!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Flip between Prod (universal mapping INTO pair) and Sum (universal mapping OUT OF choice) using Sum.elim.",
            durationMs: 2900,
            highlightCode:
              "example : Sum.elim (· + 1) String.length (.inr \"lean\" : Nat ⊕ String) = 4 := rfl",
            leanCheck:
              "example : Sum.elim (· + 1) String.length (.inr \"lean\" : Nat ⊕ String) = 4 := rfl\nexample : Sum.elim (· + 1) String.length (.inl 9 : Nat ⊕ String) = 10 := rfl",
            visual: {
              template: "dependent-dial",
              title: "COPRODUCT ELIMINATION (Sum.elim)",
              signature: "Sum.elim (· + 1) String.length",
              inputParam: "Tagged Input",
              cases: [
                { id: "fc1", inputValue: ".inl 9", resultingType: "Nat", sampleOutput: "10", note: "Left tag dispatches to (· + 1).", role: "value", selected: true },
                { id: "fc2", inputValue: ".inr \"lean\"", resultingType: "Nat", sampleOutput: "4", note: "Right tag dispatches to String.length.", role: "type" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Partiality Options",
            caption:
              "Check the 3 total encodings TPIL4 highlights: Option β (codomain), Inhabited β (default fallback), or Subtype {x // P x} (domain restriction).",
            durationMs: 2800,
            highlightCode:
              "def divPos (a : Nat) (b : {n : Nat // n > 0}) : Nat := a / b.val",
            leanCheck:
              "def divPosF3 (a : Nat) (b : {n : Nat // n > 0}) : Nat := a / b.val\nexample : divPosF3 10 ⟨2, by decide⟩ = 5 := rfl",
            visual: {
              template: "balance-scale",
              title: "OPTION vs DOMAIN RESTRICTION",
              leftPan: { label: "Option Codomain", expr: "Nat → Nat → Option Nat" },
              rightPan: { label: "Subtype Domain", expr: "Nat → {n // n > 0} → Nat" },
              initialTilt: "balanced",
              steps: [
                { id: "fs1", buttonLabel: "Option β", leftExpr: "Returns none on 0", rightExpr: "Any Nat accepted", tilt: "left", rule: "Caller handles none", note: "Totalizes by widening the output type." },
                { id: "fs2", buttonLabel: "Subtype", leftExpr: "Proof b.val > 0", rightExpr: "Direct Nat result", tilt: "balanced", rule: "Caller proves > 0", note: "Totalizes by restricting the input domain!" }
              ],
              stamp: "100% Total"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Total CIC Semantics: Option, Inhabited, and Domain Subtypes",
        takeaway:
          "Because every function in CIC must be total to preserve logical consistency, partial operations are represented via Option β, default witnesses (Inhabited β), or proof-restricted domains.",
        analogy: {
          world: "Three Totalization Strategies in CIC",
          setting:
            "Without totality, a diverging term f : False would render logic inconsistent. Lean's three idioms mirror Coq/Agda: lift the codomain (Option), supply a default (Inhabited), or restrict the domain (Subtype).",
          icon: "parcel",
          bridge: [
            { realLife: "Codomain lift", inLean: "α → Option β", familiar: "Coq option / Agda Maybe" },
            { realLife: "Default fallback", inLean: "[Inhabited β]", familiar: "Totalized division (x / 0 = 0)" },
            { realLife: "Domain precondition", inLean: "(h : P x) → β", familiar: "Proof-carrying partiality" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Soundness Guard",
            caption:
              "Test why totality is mandatory in CIC: an unchecked partial function returning False would prove any proposition!",
            durationMs: 2900,
            highlightCode:
              "example (xs : List Nat) (h : xs ≠ []) : Nat := xs.head h",
            leanCheck:
              "example (xs : List Nat) (h : xs ≠ []) : Nat := xs.head h",
            funTip:
              "Mathlib and Lean Core frequently use totalized conventions (like n / 0 = 0) when algebraic convenience beats carrying h : b ≠ 0 everywhere!",
            visual: {
              template: "bouncer-gate",
              title: "CONSISTENCY TOTALITY GUARD",
              gateRule: "Every term in CIC must terminate on its declared domain to protect False.",
              scannerLabel: "CIC Kernel",
              visitors: [
                { id: "vp1", name: "List.head?", badge: "Option α", pass: true, verdict: "SOUND", reason: "Total by returning none on empty list." },
                { id: "vp2", name: "List.head h", badge: "h : xs ≠ []", pass: true, verdict: "SOUND", reason: "Total by ruling out [] via proof h." },
                { id: "vp3", name: "loop : False", badge: "Diverges", pass: false, verdict: "BLOCKED", reason: "Non-terminating proof would break consistency!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Compare the three totalization signatures side by side on the dial.",
            durationMs: 2900,
            highlightCode:
              "def defaultHead [Inhabited α] : List α → α | [] => default | x :: _ => x",
            leanCheck:
              "def defaultHeadP2 [Inhabited α] : List α → α | [] => default | x :: _ => x\nexample : defaultHeadP2 ([] : List Nat) = 0 := rfl",
            visual: {
              template: "dependent-dial",
              title: "THREE TOTALIZATION PATTERNS",
              signature: "head on List α",
              inputParam: "Strategy",
              cases: [
                { id: "pc1", inputValue: "Option α", resultingType: "List α → Option α", sampleOutput: "none on []", note: "Best for runtime error propagation.", role: "value", selected: true },
                { id: "pc2", inputValue: "Inhabited α", resultingType: "[Inhabited α] → List α → α", sampleOutput: "default on []", note: "Zero proof clutter (like Nat.div by 0 = 0).", role: "type" },
                { id: "pc3", inputValue: "Precondition", resultingType: "(xs : List α) → xs ≠ [] → α", sampleOutput: "Exact head", note: "Carries proof h : xs ≠ [] eliminating [].", role: "proof" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Inductives All the Way Down",
            caption:
              "Notice that Prod, Sum, and Option are all ordinary inductive declarations — none are built-in primitives of the kernel!",
            durationMs: 2800,
            highlightCode:
              "example (p : Nat × Bool) : (p.1, p.2) = p := rfl",
            leanCheck:
              "example (p : Nat × Bool) : (p.1, p.2) = p := rfl",
            visual: {
              template: "balance-scale",
              title: "ETA FOR STRUCTURES (Prod)",
              leftPan: { label: "Rebuilt Pair", expr: "(p.1, p.2)" },
              rightPan: { label: "Original", expr: "p" },
              initialTilt: "balanced",
              steps: [
                { id: "ps1", buttonLabel: "Structure η", leftExpr: "(p.1, p.2)", rightExpr: "p", tilt: "balanced", rule: "DefEq (rfl)", note: "Prod enjoys definitional η-equality in Lean 4!" }
              ],
              stamp: "≡ rfl"
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #35 — Ch. 7: Inductive Types — Nat.rec & The Motive
  // ===========================================================================
  {
    id: "tpil4-ind-nat-recursor-motive",
    conceptTag: "Nat.rec & Motive",
    summary:
      "The implicit motive argument of Nat.rec tells Lean what you want at each step n: pick a data type like Nat to get recursion, or a proposition like 0 + n = n to get mathematical induction!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Inductive-Types/",
      sectionId: "defining-the-natural-numbers",
      quoteExact:
        "The implicit argument, motive, is the codomain of the function being defined. In type theory it is common to say motive is the motive for the elimination/recursion",
      fallbackIndex: 3
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "One Climbing Machine, Two Modes (Data vs Proof!)",
        takeaway:
          "Nat.rec is ONE stair-climbing engine with a 'motive' dial: aim it at numbers and it computes a formula; aim it at a claim and it proves induction for every number!",
        analogy: {
          world: "Dual-Mode Stair Climber (Calculator Mode vs Proof Mode)",
          setting:
            "Imagine one robot that climbs stairs 0, 1, 2, 3... using a starting rule (step 0) and a climbing rule (step n → n+1). Flip its 'motive' switch to Numbers to add up values, or flip it to Claims to prove a theorem for all stairs!",
          icon: "vending",
          bridge: [
            { realLife: "What you want at stair n", inLean: "motive : Nat → Sort u" },
            { realLife: "Numbers mode (calculator)", inLean: "motive := fun _ => Nat" },
            { realLife: "Claims mode (induction)", inLean: "motive := fun n => 0 + n = n" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Push each coin into Nat.rec! Notice how the EXACT SAME climbing machine outputs a computed number in Data Mode and a finished proof in Induction Mode!",
            durationMs: 3100,
            highlightCode:
              "-- Same Nat.rec!\n-- motive := fun _ => Nat        → computes 2 * n\n-- motive := fun n => 0 + n = n  → proves ∀ n, 0 + n = n",
            leanCheck:
              "def doubleRecB1 (n : Nat) : Nat := Nat.rec 0 (fun _ acc => acc + 2) n\nexample : doubleRecB1 4 = 8 := rfl",
            funTip:
              "That's why recursion and induction are literally two faces of the exact same machine in Lean!",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "ONE MACHINE, TWO MOTIVES",
              machineLabel: "Nat.rec",
              slots: [
                { id: "m1", coinLabel: "Data Motive", coinType: "fun _ => Nat", outputLabel: "double 4 = 8", outputType: "Nat", chuteShape: "box", note: "Start at 0, add 2 each stair → computes 2 * n!" },
                { id: "m2", coinLabel: "Proof Motive", coinType: "fun n => 0+n=n", outputLabel: "∀ n, 0+n = n", outputType: "Proof", chuteShape: "gem", note: "Start with 0+0=0, add 1 each stair → proves it for EVERY n!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Turn the motive dial to compare what base case and step rule Nat.rec asks for in each mode!",
            durationMs: 3000,
            highlightCode:
              "theorem zero_add_rec (n : Nat) : 0 + n = n :=\n  Nat.rec (motive := fun k => 0 + k = k) rfl\n    (fun k ih => by simp [Nat.add_succ, ih]) n",
            leanCheck:
              "theorem zero_add_recB2 (n : Nat) : 0 + n = n :=\n  Nat.rec (motive := fun k => 0 + k = k) rfl (fun k ih => by rw [Nat.add_succ, ih]) n",
            visual: {
              template: "dependent-dial",
              title: "FLIP THE MOTIVE DIAL",
              signature: "Nat.rec (motive := ?) base step n",
              inputParam: "motive",
              cases: [
                { id: "mc1", inputValue: "fun _ => Nat", inputBadge: "Data", resultingType: "Nat", sampleOutput: "base: 0, step: acc + 2", note: "Every stair holds a number — classic recursion!", role: "value", selected: true },
                { id: "mc2", inputValue: "fun n => 0 + n = n", inputBadge: "Proof", resultingType: "0 + n = n", sampleOutput: "base: rfl, step: ih → succ", note: "Stair n holds the proof that 0 + n = n — induction!", role: "proof" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Push the dominoes! Whether computing double 4 or proving 0 + n = n, Nat.rec starts at 0 and knocks forward one stair at a time.",
            durationMs: 2900,
            highlightCode:
              "example (n : Nat) : 0 + n = n :=\n  Nat.recOn n rfl (fun _ ih => congrArg Nat.succ ih)",
            leanCheck:
              "example (n : Nat) : 0 + n = n := Nat.recOn n rfl (fun _ ih => congrArg Nat.succ ih)",
            visual: {
              template: "domino-chain",
              title: "NAT.REC CLIMBING FROM 0",
              baseLabel: "Stair 0 (base)",
              stepRule: "Stair k → Stair k+1",
              dominoes: [
                { label: "0", note: "base = rfl", fallen: true },
                { label: "1", note: "step 0", fallen: true },
                { label: "2", note: "step 1", fallen: true },
                { label: "n", note: "motive n!", highlight: true }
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
        title: "One Generic Fold Whose Return Type Can Be a Value OR an Invariant Proof",
        takeaway:
          "Think of Nat.rec as a dependent Array.reduce/fold where the return type motive(n) can depend on n — yielding both loops/recursion and formal induction proofs.",
        analogy: {
          world: "Dependent Fold Engine (Returns Value OR Proof)",
          setting:
            "In Java/TS, fold(init, step, n) returns a fixed type T. In Lean, motive(n) lets the return type vary with n — so the same fold produces either a computed number or a verified invariant.",
          icon: "vending",
          bridge: [
            { realLife: "Target type per iteration", inLean: "motive : Nat → Sort u", familiar: "Generic return type T" },
            { realLife: "Accumulator init", inLean: "zero : motive 0", familiar: "reduce initialValue" },
            { realLife: "Iteration step", inLean: "succ : ∀ n, motive n → motive (n+1)", familiar: "reducer(n, acc)" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Fold Analogy",
            caption:
              "Compare a standard fixed-type fold with Lean's dependent Nat.rec: when motive ignores n (fun _ => Nat), you get ordinary iteration; when motive uses n, you get induction!",
            durationMs: 2900,
            highlightCode:
              "def sumUpTo (n : Nat) : Nat :=\n  Nat.rec 0 (fun k acc => acc + (k + 1)) n",
            leanCheck:
              "def sumUpToO1 (n : Nat) : Nat := Nat.rec 0 (fun k acc => acc + (k + 1)) n\nexample : sumUpToO1 4 = 10 := rfl",
            funTip:
              "Nat.recOn is identical to Nat.rec, just putting the target number n FIRST (like an OOP receiver!).",
            visual: {
              template: "mental-bridge",
              fromLang: "TypeScript / Java",
              toLang: "Lean 4 Nat.rec",
              fromCode: "let acc = init;\nfor (let k = 0; k < n; k++) acc = step(k, acc);",
              toCode: "Nat.rec (motive := fun _ => Nat)\n  init (fun k acc => step k acc) n",
              mappings: [
                { fromTerm: "Return type T", toTerm: "motive : Nat → Sort u", note: "Can depend on the index n!", active: true },
                { fromTerm: "init / step", toTerm: "zero / succ branches", note: "Checked for all n at compile time" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Switch the motive between a constant value type and an indexed invariant proof.",
            durationMs: 2900,
            highlightCode:
              "theorem add_zero_eq (n : Nat) : n + 0 = n := Nat.rec rfl (fun _ _ => rfl) n",
            leanCheck:
              "theorem add_zero_eqO2 (n : Nat) : n + 0 = n := Nat.rec (motive := fun k => k + 0 = k) rfl (fun _ _ => rfl) n",
            visual: {
              template: "dependent-dial",
              title: "DEPENDENT RETURN TYPE MOTIVE",
              signature: "Nat.rec {motive}",
              inputParam: "motive(n)",
              cases: [
                { id: "oc1", inputValue: "const Nat", resultingType: "Nat", sampleOutput: "sumUpTo 4 = 10", note: "Constant motive = ordinary loop/recursion.", role: "value", selected: true },
                { id: "oc2", inputValue: "0 + n = n", resultingType: "Prop", sampleOutput: "Verified for ∀ n", note: "Indexed Prop motive = mathematical induction.", role: "proof" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Proof Execution",
            caption:
              "See Nat.recOn verify 0 + n = n step by step without a single runtime test loop.",
            durationMs: 2800,
            highlightCode:
              "example (n : Nat) : 0 + n = n := Nat.recOn n rfl (fun _ ih => congrArg Nat.succ ih)",
            leanCheck:
              "example (n : Nat) : 0 + n = n := Nat.recOn n rfl (fun _ ih => congrArg Nat.succ ih)",
            visual: {
              template: "balance-scale",
              title: "INDUCTIVE STEP BALANCE",
              leftPan: { label: "LHS", expr: "0 + (k + 1)" },
              rightPan: { label: "RHS", expr: "k + 1" },
              initialTilt: "left",
              steps: [
                { id: "os1", buttonLabel: "Def of +", leftExpr: "(0 + k) + 1", rightExpr: "k + 1", tilt: "left", rule: "Nat.add_succ", note: "Unfolds + on the right argument." },
                { id: "os2", buttonLabel: "Apply ih", leftExpr: "k + 1", rightExpr: "k + 1", tilt: "balanced", rule: "congrArg succ ih", note: "Uses inductive hypothesis 0 + k = k." }
              ],
              stamp: "QED"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Dependent Catamorphism: Unifying Fold and Peano Induction",
        takeaway:
          "Nat.rec is the dependent catamorphism for Nat: non-dependent motives recover primitive recursion (foldNat), while dependent motives into Prop yield Peano induction.",
        analogy: {
          world: "Dependent Catamorphism (Fold + Induction in One)",
          setting:
            "In Haskell, a fold collapses Nat to a fixed type r. Dependent types generalize r to motive : Nat → Sort u so the carrier type can track the index n itself.",
          icon: "vending",
          bridge: [
            { realLife: "Indexed algebra carrier", inLean: "motive : Nat → Sort u", familiar: "F-algebra carrier r" },
            { realLife: "Non-dependent fold", inLean: "motive := fun _ => α", familiar: "foldNat" },
            { realLife: "Dependent induction", inLean: "motive : Nat → Prop", familiar: "Peano induction" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Catamorphism",
            caption:
              "Test both motives in the Nat.rec machine: choosing Sort 1 produces a primitive recursive function; choosing Sort 0 produces an inductive proof.",
            durationMs: 2900,
            highlightCode:
              "def factRec (n : Nat) : Nat := Nat.rec 1 (fun k acc => (k + 1) * acc) n",
            leanCheck:
              "def factRecF1 (n : Nat) : Nat := Nat.rec 1 (fun k acc => (k + 1) * acc) n\nexample : factRecF1 4 = 24 := rfl",
            funTip:
              "Because Nat.rec hands the step function BOTH k and acc (a paramorphism!), factorial needs no tuple-pairing trick.",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "PARAMORPHISM / INDUCTION ENGINE",
              machineLabel: "Nat.rec",
              slots: [
                { id: "fm1", coinLabel: "Sort 1 (Type)", coinType: "fun _ => Nat", outputLabel: "fact 4 = 24", outputType: "Nat", chuteShape: "box", note: "Primitive recursion with access to both k and acc!" },
                { id: "fm2", coinLabel: "Sort 0 (Prop)", coinType: "fun n => P n", outputLabel: "∀ n, P n", outputType: "Proof", chuteShape: "gem", note: "Peano induction with access to k and ih : P k!" }
              ],
              activeSlot: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Explore the type of Nat.recOn: moving the major premise n first makes higher-order proofs read cleanly top-down.",
            durationMs: 2800,
            highlightCode:
              "example (n : Nat) : n + 0 = n := Nat.recOn n rfl (fun _ _ => rfl)",
            leanCheck:
              "example (n : Nat) : n + 0 = n := Nat.recOn (motive := fun k => k + 0 = k) n rfl (fun _ _ => rfl)",
            visual: {
              template: "dependent-dial",
              title: "Nat.rec vs Nat.recOn",
              signature: "Argument Order",
              inputParam: "Variant",
              cases: [
                { id: "fd1", inputValue: "Nat.rec", resultingType: "base → step → (n : Nat) → motive n", sampleOutput: "Point-free style", note: "Major premise n comes last.", role: "type", selected: true },
                { id: "fd2", inputValue: "Nat.recOn", resultingType: "(n : Nat) → base → step → motive n", sampleOutput: "Inline proof style", note: "Major premise n comes first — great for explicit motives!", role: "value" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Computation",
            caption:
              "Step through iota-reduction of Nat.rec on succ k.",
            durationMs: 2800,
            highlightCode:
              "example : Nat.rec 1 (fun k acc => (k + 1) * acc) 3 = 6 := rfl",
            leanCheck:
              "example : Nat.rec 1 (fun k acc => (k + 1) * acc) 3 = 6 := rfl",
            visual: {
              template: "balance-scale",
              title: "IOTA REDUCTION ON NAT.REC",
              leftPan: { label: "Nat.rec 3", expr: "3 * (2 * (1 * 1))" },
              rightPan: { label: "Normal Form", expr: "6" },
              initialTilt: "left",
              steps: [
                { id: "fb1", buttonLabel: "Unroll ×3", leftExpr: "3 * (2 * (1 * 1))", rightExpr: "6", tilt: "left", rule: "ι-succ × 3, ι-zero", note: "Each succ invokes the step function; zero returns 1." },
                { id: "fb2", buttonLabel: "Evaluate", leftExpr: "6", rightExpr: "6", tilt: "balanced", rule: "rfl", note: "Reduces definitionally to 6." }
              ],
              stamp: "≡ rfl"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Anatomy of Nat.rec: Motive, Minor Premises, and Major Premise",
        takeaway:
          "Nat.rec.{u} takes an implicit motive : Nat → Sort u, two minor premises (zero : motive 0 and succ : ∀ n, motive n → motive (n+1)), and the major premise t : Nat.",
        analogy: {
          world: "Eliminator Blueprint (Motive + Minors + Major)",
          setting:
            "Directly parallels Coq's nat_rect/nat_ind and Agda's eliminator terminology — mastering motive inference is the key to understanding every tactic error involving induction.",
          icon: "vending",
          bridge: [
            { realLife: "Target family", inLean: "{motive : Nat → Sort u}", familiar: "Coq return-clause P" },
            { realLife: "Branch obligations", inLean: "zero / succ minor premises", familiar: "Minor premises" },
            { realLife: "Scrutinee", inLean: "(t : Nat) major premise", familiar: "Eliminee" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Eliminator Roles",
            caption:
              "Toggle the motive to see how higher-order unification infers motive from the goal — or when you pass (motive := ...) explicitly.",
            durationMs: 2900,
            highlightCode:
              "theorem add_assoc_rec (m n k : Nat) : m + n + k = m + (n + k) :=\n  Nat.recOn (motive := fun k => m + n + k = m + (n + k)) k\n    rfl (fun _ ih => congrArg Nat.succ ih)",
            leanCheck:
              "theorem add_assoc_recP1 (m n k : Nat) : m + n + k = m + (n + k) :=\n  Nat.recOn (motive := fun k => m + n + k = m + (n + k)) k rfl (fun _ ih => congrArg Nat.succ ih)",
            funTip:
              "The induction tactic simply abstracts the goal into motive and applies Nat.recOn behind the scenes!",
            visual: {
              template: "dependent-dial",
              title: "NAT.REC ARGUMENT ANATOMY",
              signature: "Nat.rec.{u} {motive} zero succ t",
              inputParam: "Component",
              cases: [
                { id: "pm1", inputValue: "motive", resultingType: "Nat → Sort u", sampleOutput: "fun k => m+n+k = m+(n+k)", note: "Specifies the dependent return family.", role: "type", selected: true },
                { id: "pm2", inputValue: "minors", resultingType: "motive 0 & ∀ k, motive k → motive (k+1)", sampleOutput: "rfl & congrArg succ ih", note: "One proof obligation per constructor.", role: "proof" },
                { id: "pm3", inputValue: "major", resultingType: "t : Nat", sampleOutput: "k", note: "The scrutinee being eliminated.", role: "value" }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Watch how induction k produces the exact two minor-premise subgoals of Nat.recOn.",
            durationMs: 2900,
            highlightCode:
              "example (m n k : Nat) : m + n + k = m + (n + k) := by\n  induction k with\n  | zero => rfl\n  | succ k ih => exact congrArg Nat.succ ih",
            leanCheck:
              "example (m n k : Nat) : m + n + k = m + (n + k) := by\n  induction k with\n  | zero => rfl\n  | succ k ih => exact congrArg Nat.succ ih",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "INDUCTION TACTIC = NAT.RECON",
              scenes: [
                { id: "ps1", triggerLabel: "Original Goal", focusedExpr: "m + n + k = m + (n + k)", contextItems: [{ name: "k", value: "Nat", visible: true, highlight: true }], goalOrResult: "m + n + k = m + (n + k)", note: "Abstracts k to form motive." },
                { id: "ps2", triggerLabel: "zero minor", focusedExpr: "m + n + 0 = m + (n + 0)", contextItems: [{ name: "rfl", value: "motive 0", visible: true, highlight: true }], goalOrResult: "Closed by rfl", note: "Base minor premise discharges immediately." },
                { id: "ps3", triggerLabel: "succ minor", focusedExpr: "ih → motive (k+1)", contextItems: [{ name: "ih", value: "m + n + k = m + (n + k)", visible: true, highlight: true }], goalOrResult: "Closed by congrArg succ ih", note: "Step minor premise closes the proof." }
              ],
              initialScene: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. Custom Recursor",
            caption:
              "Check how the same motive mechanism works on Nat.add_comm using Nat.recOn.",
            durationMs: 2800,
            highlightCode:
              "example (n : Nat) : 0 + n = n := Nat.recOn n rfl (fun _ ih => congrArg Nat.succ ih)",
            leanCheck:
              "example (n : Nat) : 0 + n = n := Nat.recOn n rfl (fun _ ih => congrArg Nat.succ ih)",
            visual: {
              template: "domino-chain",
              title: "PEANO INDUCTION CHAIN",
              baseLabel: "motive 0",
              stepRule: "∀ k, motive k → motive (k+1)",
              dominoes: [
                { label: "P 0", note: "zero minor", fallen: true },
                { label: "P 1", note: "succ 0", fallen: true },
                { label: "P k", note: "ih", fallen: true },
                { label: "P (k+1)", note: "succ k ih", highlight: true }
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

  // ===========================================================================
  // #36 — Ch. 7: Inductive Types — Constructor Injectivity & Disjointness
  // ===========================================================================
  {
    id: "tpil4-ind-cases-induction-injection",
    conceptTag: "injection & noConfusion",
    summary:
      "Inductive constructors are freely generated: matching wrappers must contain equal insides (injection), and mismatched wrappers are impossible (contradiction / noConfusion).",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Inductive-Types/",
      sectionId: "tactics-for-inductive-types",
      quoteExact:
        "By design, the elements of an inductive type are freely generated, which is to say, the constructors are injective and have disjoint ranges.",
      fallbackIndex: 25
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Tamper-Proof Gift Wrappers (injection & contradiction)",
        takeaway:
          "If two identically wrapped boxes are equal (succ m = succ n), the gifts inside MUST match (m = n); if two differently wrapped boxes claim to be equal (0 = succ n), that's impossible!",
        analogy: {
          world: "Tamper-Proof Gift Wrappers",
          setting:
            "Picture two sealed boxes stamped with unique brand labels. Two 'Next-Box' packages can only be identical if the items inside them are identical (injection), and a 'Zero-Box' can NEVER equal a 'Next-Box' (contradiction)!",
          icon: "parcel",
          bridge: [
            { realLife: "Peel matching wrapper", inLean: "injection h with h'" },
            { realLife: "Mismatched labels = impossible!", inLean: "contradiction / cases h" },
            { realLife: "Unique tamper-proof stamps", inLean: "freely generated constructors" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click through the rewrite lens! When you know Nat.succ m = Nat.succ n, injection peels off the matching succ wrapper and hands you m = n cleanly.",
            durationMs: 3000,
            highlightCode:
              "example (m n : Nat) (h : Nat.succ m = Nat.succ n) : m = n := by\n  injection h",
            leanCheck:
              "example (m n : Nat) (h : Nat.succ m = Nat.succ n) : m = n := by\n  injection h",
            funTip:
              "Think of injection as 'unwrap both sides' — it even peels nested wrappers in one shot!",
            visual: {
              template: "rewrite-lens",
              title: "PEELING MATCHING WRAPPERS",
              goalBadge: "Goal: m = n",
              steps: [
                { id: "inj1", actionLabel: "Given h", ruleNote: "Both sides wear the same Nat.succ wrapper.", beforeExpr: "h : ", focusExpr: "Nat.succ m = Nat.succ n", afterExpr: "", status: "start", selected: true },
                { id: "inj2", actionLabel: "injection h", ruleNote: "Same wrapper ⇒ equal insides!", beforeExpr: "h' : ", focusExpr: "m = n", afterExpr: " ✓", status: "proved" }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Test equations at the wrapper inspector! Same-wrapper equations unwrap cleanly; mismatched-wrapper equations (0 = succ n) explode as impossible!",
            durationMs: 3000,
            highlightCode:
              "example (n : Nat) (h : 0 = Nat.succ n) : False := by\n  contradiction",
            leanCheck:
              "example (n : Nat) (h : 0 = Nat.succ n) : False := by\n  contradiction",
            visual: {
              template: "bouncer-gate",
              title: "TAMPER-PROOF WRAPPER INSPECTOR",
              gateRule: "Same constructor ⇒ peel fields (injection); different constructors ⇒ impossible (contradiction)!",
              scannerLabel: "Wrapper Scan",
              visitors: [
                { id: "wv1", name: "succ m = succ n", badge: "Same tag", pass: true, verdict: "UNWRAP → m = n", reason: "injection peels off succ to give m = n!" },
                { id: "wv2", name: "some a = some b", badge: "Same tag", pass: true, verdict: "UNWRAP → a = b", reason: "injection peels off some to give a = b!" },
                { id: "wv3", name: "0 = succ n", badge: "Clash!", pass: false, verdict: "IMPOSSIBLE!", reason: "zero and succ are disjoint — contradiction wins instantly!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Watch how cases h on a mismatched list equality ([] = x :: xs) automatically triggers noConfusion and closes ANY goal immediately!",
            durationMs: 2900,
            highlightCode:
              "example (x : Nat) (xs : List Nat) (h : [] = x :: xs) : 2 + 2 = 5 := by\n  cases h",
            leanCheck:
              "example (x : Nat) (xs : List Nat) (h : [] = x :: xs) : 2 + 2 = 5 := by\n  cases h",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "DISJOINTNESS CLOSES ANY GOAL",
              scenes: [
                { id: "nc1", triggerLabel: "Impossible Clue", focusedExpr: "h : [] = x :: xs", contextItems: [{ name: "h", value: "[] = x :: xs", visible: true, highlight: true }], goalOrResult: "Goal: 2 + 2 = 5", note: "Even an absurd goal is provable from a false equality!" },
                { id: "nc2", triggerLabel: "cases h", focusedExpr: "List.noConfusion", contextItems: [{ name: "nil ≠ cons", value: "0 valid cases", visible: true, highlight: true }], goalOrResult: "0 goals — Proved!", note: "nil and cons have disjoint ranges, so cases h leaves zero goals!" }
              ],
              initialScene: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Guaranteed Value-Class Structural Equality & Unreachable Tags",
        takeaway:
          "Every Lean inductive type acts like an immutable value class where equal variants guarantee equal fields (injection) and mismatched enum tags prove a branch dead (contradiction).",
        analogy: {
          world: "Structural Value Objects With Proven Tag Disjointness",
          setting:
            "Imagine Kotlin data classes / Rust enums where the compiler mathematically proves that two Some(a) == Some(b) objects have a == b, and None == Some(x) is unreachable dead code.",
          icon: "parcel",
          bridge: [
            { realLife: "Equal variant ⇒ equal fields", inLean: "injection h", familiar: "Structural equality" },
            { realLife: "Different tags ⇒ dead branch", inLean: "contradiction / nomatch", familiar: "Unreachable branch" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Structural Unwrap",
            caption:
              "Use injection to extract field equalities from a multi-field constructor equality in one step.",
            durationMs: 2900,
            highlightCode:
              "example (a b c d : Nat) (h : (a, b) = (c, d)) : a = c ∧ b = d := by\n  injection h with h1 h2\n  exact ⟨h1, h2⟩",
            leanCheck:
              "example (a b c d : Nat) (h : (a, b) = (c, d)) : a = c ∧ b = d := by\n  injection h with h1 h2\n  exact ⟨h1, h2⟩",
            funTip:
              "You can pass names right to injection: injection h with hHead hTail.",
            visual: {
              template: "rewrite-lens",
              title: "FIELD EXTRACTION VIA INJECTION",
              goalBadge: "a = c ∧ b = d",
              steps: [
                { id: "oi1", actionLabel: "Pair equality", ruleNote: "Same Prod.mk constructor.", beforeExpr: "h : ", focusExpr: "(a, b) = (c, d)", afterExpr: "", status: "start", selected: true },
                { id: "oi2", actionLabel: "injection h", ruleNote: "Extracts both field equalities!", beforeExpr: "", focusExpr: "h1 : a = c, h2 : b = d", afterExpr: " ✓", status: "proved" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Test equalities in the structural tag inspector.",
            durationMs: 2800,
            highlightCode:
              "example (x : Nat) (h : none = some x) : False := by contradiction",
            leanCheck:
              "example (x : Nat) (h : none = some x) : False := by contradiction",
            visual: {
              template: "bouncer-gate",
              title: "ENUM TAG & FIELD CHECKER",
              gateRule: "Matching constructors yield field equalities; mismatched tags prove False.",
              scannerLabel: "noConfusion",
              visitors: [
                { id: "ov1", name: "a::as = b::bs", badge: "cons = cons", pass: true, verdict: "a=b ∧ as=bs", reason: "injection unwraps both head and tail equalities." },
                { id: "ov2", name: "none = some x", badge: "Tag clash", pass: false, verdict: "DEAD CODE", reason: "Option.noConfusion discharges any goal." }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. Multi-Layer Unwrap",
            caption:
              "Chain injection to peel nested constructors cleanly.",
            durationMs: 2800,
            highlightCode:
              "example (m n : Nat) (h : some (m + 1) = some (n + 1)) : m = n := by\n  injection h with h1\n  injection h1",
            leanCheck:
              "example (m n : Nat) (h : some (m + 1) = some (n + 1)) : m = n := by\n  injection h with h1\n  injection h1",
            visual: {
              template: "balance-scale",
              title: "TWO-LAYER UNWRAP",
              leftPan: { label: "LHS", expr: "some (m + 1)" },
              rightPan: { label: "RHS", expr: "some (n + 1)" },
              initialTilt: "balanced",
              steps: [
                { id: "ob1", buttonLabel: "Peel some", leftExpr: "m + 1", rightExpr: "n + 1", tilt: "balanced", rule: "injection h", note: "Unwraps Option.some." },
                { id: "ob2", buttonLabel: "Peel succ", leftExpr: "m", rightExpr: "n", tilt: "balanced", rule: "injection h1", note: "Unwraps Nat.succ — m = n proved!" }
              ],
              stamp: "m = n"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Free-Algebra Axioms of ADTs: Injectivity & Disjointness",
        takeaway:
          "Because ADTs are initial (free) algebras, constructors are provably injective (Nat.succ.inj) and disjoint (Nat.noConfusion) — derived directly from .rec without extra axioms!",
        analogy: {
          world: "Initial Algebra Free-Term Tree",
          setting:
            "Every value of an ADT has a unique syntax tree of constructors. Two trees are equal iff their root tags match AND every child subtree is equal.",
          icon: "parcel",
          bridge: [
            { realLife: "Same root ⇒ equal subtrees", inLean: "injection (T.noConfusion)", familiar: "Constructor injectivity" },
            { realLife: "Different roots ⇒ empty", inLean: "contradiction / nomatch", familiar: "Disjoint coproduct" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Free Algebra",
            caption:
              "Test how Lean proves constructor injectivity and disjointness solely from the recursor (using noConfusionType).",
            durationMs: 2900,
            highlightCode:
              "example (a b : Nat) (as bs : List Nat) (h : a :: as = b :: bs) : as = bs := by\n  injection h",
            leanCheck:
              "example (a b : Nat) (as bs : List Nat) (h : a :: as = b :: bs) : as = bs := by\n  injection h",
            funTip:
              "You can inspect the auto-generated noConfusion theorem on any inductive type with #check @List.noConfusion.",
            visual: {
              template: "shape-sorter",
              slotTitle: "Free Algebra Rule",
              slotShape: "hex",
              slotType: "T.noConfusion",
              slotHint: "Click an equality to see injectivity vs disjointness!",
              role: "proof",
              pegs: [
                { id: "fp1", label: "a::as = b::bs", typeName: "Injective", fits: true, reaction: "Yields a = b and as = bs!", selected: true },
                { id: "fp2", label: "[] = a::as", typeName: "Disjoint", fits: false, reaction: "Contradiction! Disjoint constructors close the goal." }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Step through how injection applies T.noConfusion under the hood.",
            durationMs: 2800,
            highlightCode:
              "example (m n : Nat) (h : m + 1 = n + 1) : m = n :=\n  Nat.noConfusion h id",
            leanCheck:
              "example (m n : Nat) (h : m + 1 = n + 1) : m = n := Nat.noConfusion h id",
            visual: {
              template: "rewrite-lens",
              title: "DERIVED FROM .noConfusion",
              goalBadge: "m = n",
              steps: [
                { id: "fi1", actionLabel: "h : m+1 = n+1", ruleNote: "Feed h into Nat.noConfusion.", beforeExpr: "Nat.noConfusion h : ", focusExpr: "(m = n → P) → P", afterExpr: "", status: "start", selected: true },
                { id: "fi2", actionLabel: "Pass id", ruleNote: "Set P := (m = n) and pass id.", beforeExpr: "Nat.noConfusion h id : ", focusExpr: "m = n", afterExpr: " ✓", status: "proved" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Disjointness in Action",
            caption:
              "Use nomatch h in term mode to refute impossible constructor equalities concisely.",
            durationMs: 2800,
            highlightCode:
              "example (n : Nat) (h : 0 = n + 1) : False := nomatch h",
            leanCheck:
              "example (n : Nat) (h : 0 = n + 1) : False := nomatch h",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "TERM-MODE REFUTATION (nomatch)",
              scenes: [
                { id: "fs1", triggerLabel: "h : 0 = n + 1", focusedExpr: "Goal: False", contextItems: [{ name: "h", value: "0 = n + 1", visible: true, highlight: true }], goalOrResult: "False", note: "Zero and succ are disjoint constructors." },
                { id: "fs2", triggerLabel: "nomatch h", focusedExpr: "Empty match", contextItems: [{ name: "noConfusion", value: "0 valid arms", visible: true, highlight: true }], goalOrResult: "Proved!", note: "nomatch compiles via Nat.noConfusion with zero cases." }
              ],
              initialScene: 0
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Coq injection & discriminate Unified via .noConfusion",
        takeaway:
          "Lean derives both constructor injectivity (Coq's injection) and disjointness (Coq's discriminate) automatically via a single generated .noConfusion construction.",
        analogy: {
          world: "Unified Peano 3rd & 4th Axiom Generator (.noConfusion)",
          setting:
            "Instead of treating injectivity and disjointness as primitive axioms, Lean synthesizes T.noConfusionType via large elimination on T and proves T.noConfusion via Eq.rec!",
          icon: "parcel",
          bridge: [
            { realLife: "Coq injection", inLean: "injection h", familiar: "Peano injectivity" },
            { realLife: "Coq discriminate", inLean: "contradiction / cases h", familiar: "Peano disjointness" },
            { realLife: "Backing theorem", inLean: "T.noConfusion", familiar: "Large elim + Eq.rec" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. noConfusionType",
            caption:
              "Toggle constructor pairs on the dial to see what Nat.noConfusionType P x y computes to!",
            durationMs: 3000,
            highlightCode:
              "#check @Nat.noConfusionType\n#check @Nat.noConfusion",
            leanCheck:
              "#check @Nat.noConfusionType\n#check @Nat.noConfusion",
            funTip:
              "Large elimination (Type-valued motive) is essential to define noConfusionType — which is why Prop inductives with 2 constructors don't get disjointness!",
            visual: {
              template: "dependent-dial",
              title: "WHAT noConfusionType P x y COMPUTES",
              signature: "Nat.noConfusionType P x y",
              inputParam: "(x, y)",
              cases: [
                { id: "pn1", inputValue: "(0, 0)", resultingType: "P → P", sampleOutput: "Trivial", note: "Equal nullary constructors give P → P.", role: "type", selected: true },
                { id: "pn2", inputValue: "(m+1, n+1)", resultingType: "(m = n → P) → P", sampleOutput: "Injectivity!", note: "Matching succ constructors hand you m = n!", role: "proof" },
                { id: "pn3", inputValue: "(0, n+1)", resultingType: "P", sampleOutput: "Disjointness!", note: "Mismatched constructors prove ANY P directly!", role: "effect" }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Watch injection and contradiction dispatch both cases cleanly in tactic mode.",
            durationMs: 2800,
            highlightCode:
              "example (m n : Nat) (h : m + 1 = n + 1) : m = n := by injection h",
            leanCheck:
              "example (m n : Nat) (h : m + 1 = n + 1) : m = n := by injection h",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "UNIFIED INJECTION / DISCRIMINATE",
              scenes: [
                { id: "pp1", triggerLabel: "h : m+1 = n+1", focusedExpr: "Goal: m = n", contextItems: [{ name: "h", value: "Nat.succ m = Nat.succ n", visible: true, highlight: true }], goalOrResult: "m = n", note: "Same constructor on both sides." },
                { id: "pp2", triggerLabel: "injection h", focusedExpr: "Nat.noConfusion", contextItems: [{ name: "h'", value: "m = n", visible: true, highlight: true }], goalOrResult: "Closed!", note: "Automatically proves m = n via Nat.noConfusion." }
              ],
              initialScene: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. Multi-Ctor Disjointness",
            caption:
              "Test disjointness across any custom inductive type.",
            durationMs: 2800,
            highlightCode:
              "inductive Color where | red | blue\nexample (h : Color.red = Color.blue) : False := Color.noConfusion h",
            leanCheck:
              "inductive ColorP3 where | red | blue\nexample (h : ColorP3.red = ColorP3.blue) : False := ColorP3.noConfusion h",
            visual: {
              template: "bouncer-gate",
              title: "CUSTOM INDUCTIVE DISJOINTNESS",
              gateRule: "Every Type-valued inductive auto-generates T.noConfusion.",
              scannerLabel: "Color.noConfusion",
              visitors: [
                { id: "pv1", name: "red = red", badge: "rfl", pass: true, verdict: "CONSISTENT", reason: "Same constructor." },
                { id: "pv2", name: "red = blue", badge: "Disjoint", pass: false, verdict: "FALSE", reason: "Color.noConfusion h proves False." }
              ],
              activeVisitor: 1
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #37 — Ch. 7: Inductive Types — Inductive Families (Vect & Eq)
  // ===========================================================================
  {
    id: "tpil4-ind-families-vect-and-eq",
    conceptTag: "Inductive Families (Vect & Eq)",
    summary:
      "An inductive family constructs a whole indexed shelf of types at once — like length-stamped cartons Vect α n or equality Eq a x, which astonishingly has only ONE constructor: Eq.refl!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Inductive-Types/",
      sectionId: "inductive-families",
      quoteExact:
        "For each fixed α : Sort u and a : α, this definition constructs a family of types Eq a x, indexed by x : α. Notably, however, there is only one constructor, refl",
      fallbackIndex: 5
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Length-Stamped Cartons (Vect) & The Single-Bullseye Target (Eq)",
        takeaway:
          "Inductive families build a whole family of related types stamped by a value — like 0-egg, 1-egg, 2-egg cartons (Vect α n), and even '=' itself has just ONE bullseye: Eq.refl (a = a)!",
        analogy: {
          world: "Length-Stamped Egg Cartons & One-Bullseye Archery Target",
          setting:
            "Picture a grocery shelf of egg cartons stamped with their exact count (0, 1, 2...). Adding an egg moves you from a 2-carton to a 3-carton! Even '=' is an indexed family whose target ONLY has a bullseye when both ends are identical (Eq.refl)!",
          icon: "toybox",
          bridge: [
            { realLife: "Shelf of n-egg cartons", inLean: "Vect α : Nat → Type" },
            { realLife: "Add 1 egg → n+1 carton", inLean: "cons : α → Vect α n → Vect α (n+1)" },
            { realLife: "Single bullseye a = a", inLean: "Eq.refl a : Eq a a" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Try dropping cartons into the 2-Egg Carton slot! Only a carton holding EXACTLY 2 items snaps in — a 1-egg or 3-egg carton bonks right off!",
            durationMs: 3000,
            highlightCode:
              "inductive Vect (α : Type) : Nat → Type where\n  | nil : Vect α 0\n  | cons : α → Vect α n → Vect α (n + 1)",
            leanCheck:
              "inductive VectB1 (α : Type) : Nat → Type where\n  | nil : VectB1 α 0\n  | cons : α → VectB1 α n → VectB1 α (n + 1)\n#check VectB1.cons 1 (VectB1.cons 2 VectB1.nil)",
            funTip:
              "Notice that 'α' stays fixed on the left of ':' (parameter), while the count 'Nat' sits on the right of ':' so every constructor can pick a different count (index)!",
            visual: {
              template: "shape-sorter",
              slotTitle: "2-Egg Carton Slot",
              slotShape: "carton",
              slotType: "Vect Nat 2",
              slotHint: "Must hold EXACTLY 2 numbers!",
              role: "type",
              cartonSlots: ["slot 1", "slot 2"],
              pegs: [
                { id: "vc1", label: "[10, 20]", typeName: "Vect Nat 2", fits: true, reaction: "Exact 2-item fit! Snaps cleanly into Vect Nat 2!", selected: true },
                { id: "vc2", label: "[10]", typeName: "Vect Nat 1", fits: false, reaction: "Bonk! Only 1 item — wrong carton size!" },
                { id: "vc3", label: "[]", typeName: "Vect Nat 0", fits: false, reaction: "Bonk! Empty 0-carton can't fit a 2-carton slot!" }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Turn the dial on Eq 5 x! Equality is ALSO an inductive family indexed by x — and it only has ONE bullseye constructor, Eq.refl, when x is 5!",
            durationMs: 3100,
            highlightCode:
              "-- Eq 5 x is an indexed family with ONLY ONE constructor:\n-- Eq.refl : Eq 5 5",
            leanCheck:
              "example : Eq 5 5 := Eq.refl 5\nexample : Eq 5 (2 + 3) := Eq.refl 5",
            visual: {
              template: "dependent-dial",
              title: "THE SINGLE-BULLSEYE FAMILY (Eq 5 x)",
              signature: "Eq 5 x : Prop",
              inputParam: "Target x",
              cases: [
                { id: "eq1", inputValue: "x = 5", inputBadge: "Bullseye!", resultingType: "Eq 5 5", sampleOutput: "Eq.refl 5 ✓", note: "Direct hit! Eq.refl lives right here!", role: "proof", selected: true },
                { id: "eq2", inputValue: "x = 2 + 3", inputBadge: "Same value!", resultingType: "Eq 5 (2 + 3)", sampleOutput: "Eq.refl 5 ✓", note: "2 + 3 simplifies to 5 — still the exact same bullseye!", role: "value" },
                { id: "eq3", inputValue: "x = 6", inputBadge: "Miss!", resultingType: "Eq 5 6", sampleOutput: "Empty (no constructor!)", note: "No constructor can ever build Eq 5 6!", role: "effect" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Click through the balance scale! From that ONE tiny bullseye constructor Eq.refl alone, Lean automatically gets symmetry (a = b → b = a) and substitution!",
            durationMs: 3000,
            highlightCode:
              "theorem mySymm {a b : α} (h : a = b) : b = a :=\n  match h with | rfl => rfl",
            leanCheck:
              "theorem mySymmB3 {a b : α} (h : a = b) : b = a := match h with | rfl => rfl",
            visual: {
              template: "balance-scale",
              title: "ALL EQUALITY FROM ONE BULLSEYE",
              leftPan: { label: "Given", expr: "h : a = b" },
              rightPan: { label: "Goal", expr: "b = a" },
              initialTilt: "left",
              steps: [
                { id: "eb1", buttonLabel: "Match h", leftExpr: "h = rfl (so b IS a!)", rightExpr: "a = a", tilt: "left", rule: "Only 1 ctor: rfl", note: "Matching h forces b to unify with a!" },
                { id: "eb2", buttonLabel: "Return rfl", leftExpr: "a", rightExpr: "a", tilt: "balanced", rule: "rfl", note: "Goal becomes a = a — solved immediately!" }
              ],
              stamp: "Eq.refl"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Value-Indexed Generics Vect<T, N> & Equality as a 1-Constructor Class",
        takeaway:
          "Inductive families generalize C++ non-type template parameters (Vect<T, N>) so constructors change N dynamically — and Lean defines equality itself as a 1-constructor indexed type!",
        analogy: {
          world: "Compile-Time Length-Tracking Container & Singleton Witness",
          setting:
            "Imagine std::array<T, N> where push() returns std::array<T, N+1> — and imagine defining == itself as a generic class Eq<A, B> whose ONLY constructor requires A and B to be identical!",
          icon: "toybox",
          bridge: [
            { realLife: "Fixed-length vector family", inLean: "Vect α : Nat → Type", familiar: "std::array<T, N>" },
            { realLife: "Type-level push N → N+1", inLean: "Vect.cons", familiar: "Sized prepend" },
            { realLife: "Equality as a class", inLean: "inductive Eq a : α → Prop", familiar: "Single-ctor witness" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Indexed Generics",
            caption:
              "Compare Vect α n with fixed-length arrays: each constructor chooses its exact index n on the right side of the colon.",
            durationMs: 2900,
            highlightCode:
              "inductive MyVec (α : Type) : Nat → Type where\n  | nil : MyVec α 0\n  | cons : α → MyVec α n → MyVec α (n + 1)",
            leanCheck:
              "inductive MyVecO1 (α : Type) : Nat → Type where\n  | nil : MyVecO1 α 0\n  | cons : α → MyVecO1 α n → MyVecO1 α (n + 1)\ndef twoO1 : MyVecO1 String 2 := .cons \"a\" (.cons \"b\" .nil)",
            funTip:
              "Parameters (before ':') stay identical in every constructor; indices (after ':') vary per constructor!",
            visual: {
              template: "dependent-dial",
              title: "CONSTRUCTOR CHANGES THE INDEX N",
              signature: "MyVec String : Nat → Type",
              inputParam: "Expression",
              cases: [
                { id: "ov1", inputValue: ".nil", resultingType: "MyVec String 0", sampleOutput: "Length 0", note: "Base constructor stamps index 0.", role: "type", selected: true },
                { id: "ov2", inputValue: ".cons \"a\" .nil", resultingType: "MyVec String 1", sampleOutput: "Length 1", note: "Prepends 1 element, lifting index 0 → 1.", role: "value" },
                { id: "ov3", inputValue: ".cons \"b\" (...)", resultingType: "MyVec String 2", sampleOutput: "Length 2", note: "Compile-time length strictly tracked.", role: "proof" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Test what fits a Vect<Nat, 2> parameter — mismatched lengths are caught at compile time with zero runtime bounds checks.",
            durationMs: 2800,
            highlightCode:
              "def vecHead {n : Nat} : MyVec α (n + 1) → α | .cons x _ => x",
            leanCheck:
              "inductive MyVecO2 (α : Type) : Nat → Type where\n  | nil : MyVecO2 α 0\n  | cons : α → MyVecO2 α n → MyVecO2 α (n + 1)\ndef vecHeadO2 {α : Type} {n : Nat} : MyVecO2 α (n + 1) → α | .cons x _ => x\nexample : vecHeadO2 (.cons 9 .nil) = 9 := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "Non-Empty Vector",
              slotShape: "carton",
              slotType: "MyVec Nat (n + 1)",
              slotHint: "Length must be at least 1!",
              role: "type",
              cartonSlots: ["head", "..."],
              pegs: [
                { id: "op1", label: ".cons 9 .nil", typeName: "MyVec Nat 1", fits: true, reaction: "Length 1 = 0 + 1 — vecHead returns 9 safely!", selected: true },
                { id: "op2", label: ".nil", typeName: "MyVec Nat 0", fits: false, reaction: "Compile error! 0 cannot match n + 1!" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Eq Is Just an Indexed Type",
            caption:
              "Even equality needs NO special compiler axiom — Eq.subst derives directly by pattern matching on its lone constructor Eq.refl!",
            durationMs: 2900,
            highlightCode:
              "theorem mySubst {P : α → Prop} {a b : α} (h : a = b) (pa : P a) : P b :=\n  match h with | rfl => pa",
            leanCheck:
              "theorem mySubstO3 {α : Type} {P : α → Prop} {a b : α} (h : a = b) (pa : P a) : P b := match h with | rfl => pa",
            visual: {
              template: "rewrite-lens",
              title: "EQ.SUBST FROM ONE CONSTRUCTOR",
              goalBadge: "Goal: P b",
              steps: [
                { id: "or1", actionLabel: "Given h : a = b", ruleNote: "Match on h's only constructor rfl.", beforeExpr: "Goal: ", focusExpr: "P b", afterExpr: " (have pa : P a)", status: "start", selected: true },
                { id: "or2", actionLabel: "h = rfl", ruleNote: "Index b unifies with a — pa fits directly!", beforeExpr: "Goal: ", focusExpr: "P a", afterExpr: " := pa ✓", status: "proved" }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "GADTs on Steroids: Parameters vs Indices in Vect & Eq",
        takeaway:
          "Inductive families generalize Haskell GADTs to value-indexed types: parameters stay uniform across constructors while indices vary, defining both Vect α n and Leibniz equality Eq a x.",
        analogy: {
          world: "Full Dependent GADTs (Fixed Parameter, Varying Index)",
          setting:
            "In Haskell GADTs, constructors refine type parameters; in Lean inductive families, constructors refine arbitrary value indices like n : Nat or x : α.",
          icon: "toybox",
          bridge: [
            { realLife: "Uniform parameter", inLean: "(α : Type) before :", familiar: "Uniform GADT param" },
            { realLife: "Varying value index", inLean: ": Nat → Type after :", familiar: "DataKinds + GADT index" },
            { realLife: "Identity GADT", inLean: "Eq a : α → Prop", familiar: "Data.Type.Equality (:~:)" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Params vs Indices",
            caption:
              "Flip between parameter α and index n to see why Eq puts a as a parameter and x as an index!",
            durationMs: 2900,
            highlightCode:
              "inductive MyEq {α : Sort u} (a : α) : α → Prop where\n  | refl : MyEq a a",
            leanCheck:
              "inductive MyEqF1 {α : Sort u} (a : α) : α → Prop where | refl : MyEqF1 a a\nexample : MyEqF1 3 (1 + 2) := .refl",
            funTip:
              "Making `a` a parameter (before `:`) instead of an index gives Lean Paulin-Mohring's streamlined single-endpoint J-eliminator (`Eq.rec`)!",
            visual: {
              template: "dependent-dial",
              title: "PARAMETER vs INDEX IN Eq",
              signature: "inductive MyEq (a : α) : α → Prop",
              inputParam: "Slot",
              cases: [
                { id: "ff1", inputValue: "(a : α) param", resultingType: "Fixed across ctors", sampleOutput: "Left endpoint fixed", note: "Stays constant in MyEq.rec's motive!", role: "type", selected: true },
                { id: "ff2", inputValue: ": α → Prop index", resultingType: "Varies per ctor", sampleOutput: "Right endpoint x", note: "Motive quantifies over x and h : MyEq a x!", role: "proof" }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Drop vectors into the GADT-indexed zip slot — matching lengths guarantee zip never drops trailing elements!",
            durationMs: 2900,
            highlightCode:
              "def vzip : Vect α n → Vect β n → Vect (α × β) n\n  | .nil, .nil => .nil\n  | .cons a as, .cons b bs => .cons (a, b) (vzip as bs)",
            leanCheck:
              "inductive VectF2 (α : Type) : Nat → Type where\n  | nil : VectF2 α 0\n  | cons : α → VectF2 α n → VectF2 α (n + 1)\ndef vzipF2 : {n : Nat} → VectF2 α n → VectF2 β n → VectF2 (α × β) n\n  | 0, .nil, .nil => .nil\n  | _ + 1, .cons a as, .cons b bs => .cons (a, b) (vzipF2 as bs)\n#check @vzipF2",
            visual: {
              template: "shape-sorter",
              slotTitle: "Matched-Length Zip",
              slotShape: "carton",
              slotType: "Vect α n × Vect β n",
              slotHint: "Both vectors must share the SAME index n!",
              role: "type",
              cartonSlots: ["n = 2", "n = 2"],
              pegs: [
                { id: "fg1", label: "len 2 & len 2", typeName: "n = 2", fits: true, reaction: "Both share n = 2 — zero impossible nil/cons cases!", selected: true },
                { id: "fg2", label: "len 2 & len 1", typeName: "2 ≠ 1", fits: false, reaction: "Type error! Indices don't unify!" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Derived Transitivity",
            caption:
              "Watch transitivity fall out of matching on a single Eq.refl constructor.",
            durationMs: 2800,
            highlightCode:
              "theorem myTrans {a b c : α} (h1 : a = b) (h2 : b = c) : a = c :=\n  match h2 with | rfl => h1",
            leanCheck:
              "theorem myTransF3 {α : Type} {a b c : α} (h1 : a = b) (h2 : b = c) : a = c := match h2 with | rfl => h1",
            visual: {
              template: "balance-scale",
              title: "TRANSITIVITY VIA SINGLE REFL",
              leftPan: { label: "Given", expr: "h1 : a = b, h2 : b = c" },
              rightPan: { label: "Goal", expr: "a = c" },
              initialTilt: "left",
              steps: [
                { id: "ft1", buttonLabel: "Match h2", leftExpr: "c unifies with b", rightExpr: "Goal becomes a = b", tilt: "left", rule: "h2 = rfl", note: "Eliminating h2 replaces c with b." },
                { id: "ft2", buttonLabel: "Return h1", leftExpr: "a = b", rightExpr: "a = b", tilt: "balanced", rule: "exact h1", note: "h1 closes the goal immediately!" }
              ],
              stamp: "QED"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Martin-Löf Identity Type (Paulin-Mohring Eq) & Indexed Families",
        takeaway:
          "Eq a : α → Prop is a Paulin-Mohring inductive family with one constructor Eq.refl — its single eliminator Eq.rec derives symmetry, transitivity, and Leibniz substitution.",
        analogy: {
          world: "Paulin-Mohring J-Eliminator",
          setting:
            "With a fixed as a parameter and x as an index, Eq.rec quantifies over a unary motive (x : α) → a = x → Sort u — strictly cleaner than Martin-Löf's two-endpoint J while proving the same rules.",
          icon: "toybox",
          bridge: [
            { realLife: "Indexed family", inLean: "inductive Eq (a : α) : α → Prop", familiar: "Coq eq / Agda _≡_" },
            { realLife: "Singleton eliminator", inLean: "Eq.rec.{u}", familiar: "Paulin-Mohring J" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. J-Rule Motive",
            caption:
              "Inspect Eq.rec's dependent motive: fixing left endpoint `a` lets you substitute across `a = b` in a single step.",
            durationMs: 2900,
            highlightCode:
              "theorem eq_symm_j {a b : α} (h : a = b) : b = a :=\n  Eq.rec (motive := fun x _ => x = a) rfl h",
            leanCheck:
              "theorem eq_symm_jP1 {α : Sort u} {a b : α} (h : a = b) : b = a :=\n  Eq.rec (motive := fun x _ => x = a) rfl h",
            funTip:
              "Because Eq lives in Prop and has only one constructor whose arguments are indices, Eq.rec eliminates into arbitrary Sort u (even Type!) via singleton elimination.",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "PAULIN-MOHRING J-ELIMINATOR",
              scenes: [
                { id: "pj1", triggerLabel: "Motive", focusedExpr: "fun x _ => x = a", contextItems: [{ name: "a", value: "fixed param", visible: true, highlight: true }, { name: "x", value: "varying index", visible: true }], goalOrResult: "b = a", note: "Abstracts right endpoint b as index x." },
                { id: "pj2", triggerLabel: "Base (x := a)", focusedExpr: "a = a", contextItems: [{ name: "rfl", value: "motive a rfl", visible: true, highlight: true }], goalOrResult: "Closed by rfl!", note: "Only one minor premise needed!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Verify that Eq.rec can transport Type-level data (large elimination), e.g., casting Vect α n along h : n = m!",
            durationMs: 2900,
            highlightCode:
              "def castVec {α : Type} {n m : Nat} (h : n = m) (v : List α) : List α :=\n  Eq.rec (motive := fun _ _ => List α) v h",
            leanCheck:
              "def castFinP2 {n m : Nat} (h : n = m) (x : Fin n) : Fin m := Eq.rec (motive := fun k _ => Fin k) x h\nexample : castFinP2 rfl ⟨0, by decide⟩ = (⟨0, by decide⟩ : Fin 1) := rfl",
            visual: {
              template: "dependent-dial",
              title: "EQ.REC TRANSPORT INTO TYPE",
              signature: "Eq.rec (motive := fun k _ => Fin k) x h",
              inputParam: "Equality h",
              cases: [
                { id: "pp1", inputValue: "h = rfl", resultingType: "Fin n", sampleOutput: "Reduces to x!", note: "On rfl, transport computes definitionally to x.", role: "value", selected: true },
                { id: "pp2", inputValue: "h : n = m", resultingType: "Fin m", sampleOutput: "Type-safe cast", note: "Transports Fin n across any propositional equality.", role: "proof" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. K / UIP in Lean",
            caption:
              "Because Eq lives in proof-irrelevant Prop, Axiom K / UIP (every proof of a = a equals rfl) holds definitionally in Lean!",
            durationMs: 2800,
            highlightCode:
              "example {a : α} (h : a = a) : h = rfl := rfl",
            leanCheck:
              "example {α : Type} {a : α} (h : a = a) : h = rfl := rfl",
            visual: {
              template: "balance-scale",
              title: "DEFINITIONAL UIP IN PROP",
              leftPan: { label: "Any Proof", expr: "h : a = a" },
              rightPan: { label: "Canonical", expr: "rfl" },
              initialTilt: "balanced",
              steps: [
                { id: "pk1", buttonLabel: "Proof Irrel.", leftExpr: "h", rightExpr: "rfl", tilt: "balanced", rule: "rfl", note: "Two proofs of a = a are definitionally equal in Lean!" }
              ],
              stamp: "≡ rfl"
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #38 — Ch. 7: Inductive Types — Strict Positivity & Singleton Elimination
  // ===========================================================================
  {
    id: "tpil4-ind-strict-positivity-singleton",
    conceptTag: "Positivity & Singleton Elim",
    summary:
      "Lean's kernel enforces strict positivity so inductives can't build paradoxes, and allows erased Prop proofs to eliminate into Type ONLY when they have at most 1 constructor carrying zero data bits.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Inductive-Types/",
      sectionId: "axiomatic-details",
      quoteExact:
        "we are allowed to eliminate from an inductively defined Prop to an arbitrary Sort when there is only one constructor and each constructor argument is either in Prop or an index.",
      fallbackIndex: 8
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "No Self-Eating Snakes & The Zero-Secret VIP Pass",
        takeaway:
          "A type blueprint can't swallow itself as an input (or logic breaks!), and erased Prop proofs normally can't steer runtime data — EXCEPT 0- or 1-door proofs (False, Eq, Acc) that carry zero hidden choices!",
        analogy: {
          world: "Soundness Bouncer (Positivity + Zero-Bit VIP Gate)",
          setting:
            "Imagine a club bouncer protecting two sacred rules: (1) No paradoxical 'Self-Eating Blueprints', and (2) Erased paper-only Prop receipts can't pick runtime outputs UNLESS there's only 0 or 1 possible receipt (zero secret bits)!",
          icon: "scanner",
          bridge: [
            { realLife: "No self-eating arrow", inLean: "Strict positivity" },
            { realLife: "2 doors = hides 1 bit (blocked!)", inLean: "Or : Prop ↛ Type" },
            { realLife: "0 or 1 door = 0 bits (VIP pass!)", inLean: "False / Eq / Acc → Type" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Test Prop types at the Large-Elimination Bouncer! False (0 doors) and Eq (1 door) sail straight into Type, while Or (2 doors!) gets stopped because runtime code already erased which door was used!",
            durationMs: 3100,
            highlightCode:
              "-- False (0 ctors) → Type ✓   Eq (1 ctor) → Type ✓\n-- Or (2 ctors) → Type ✗ (erased choice!)",
            leanCheck:
              "example (h : False) : Nat := False.elim h\nexample {a b : Nat} (h : a = b) (x : Fin a) : Fin b := Eq.rec x h",
            funTip:
              "Need to branch at runtime on an either/or choice? Use Sum (α ⊕ β) or Bool/Decidable in Type instead of Or in Prop!",
            visual: {
              template: "bouncer-gate",
              title: "PROP → TYPE VIP BOUNCER",
              gateRule: "A Prop can eliminate into Type ONLY if it has ≤ 1 constructor with no Type fields (0 secret bits)!",
              scannerLabel: "Kernel Gate",
              visitors: [
                { id: "sp1", name: "False (0 doors)", badge: "0 bits", pass: true, verdict: "VIP PASS", reason: "0 constructors — False.elim builds any Type!" },
                { id: "sp2", name: "Eq (1 door: rfl)", badge: "0 bits", pass: true, verdict: "VIP PASS", reason: "1 constructor, index only — Eq.rec transports Types!" },
                { id: "sp3", name: "Or (2 doors)", badge: "1 secret bit!", pass: false, verdict: "BLOCKED", reason: "Runtime erased inl vs inr — cannot return a Nat!" },
                { id: "sp4", name: "Exists (hides x)", badge: "Data field!", pass: false, verdict: "BLOCKED", reason: "Witness x : Type is erased — cannot extract to Type!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Check which inductive blueprints pass the Strict Positivity sorter! Putting the type on the LEFT of an arrow (`Bad → False`) lets a snake eat its own tail and gets blocked!",
            durationMs: 3000,
            highlightCode:
              "-- GOOD: Nat occurs strictly positively\n-- BAD:  inductive Bad | mk : (Bad → False) → Bad  -- rejected!",
            leanCheck:
              "inductive GoodTreeB2 where | leaf : GoodTreeB2 | branch : (Nat → GoodTreeB2) → GoodTreeB2\n#check GoodTreeB2.leaf",
            visual: {
              template: "shape-sorter",
              slotTitle: "Positivity Checker",
              slotShape: "hex",
              slotType: "Strictly Positive",
              slotHint: "The type being defined may NEVER appear to the left of an arrow!",
              role: "proof",
              pegs: [
                { id: "pos1", label: "Nat → Tree", typeName: "Right of →", fits: true, reaction: "Fits! Tree only sits on the output side — 100% sound!", selected: true },
                { id: "pos2", label: "(Bad → False) → Bad", typeName: "Left of →!", fits: false, reaction: "Bonk! Self-eating negative cycle could prove False!" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "See why subsingleton elimination matters in real programs: Acc (well-foundedness) is a 1-door Prop, so Acc.rec can safely drive REAL runtime recursion!",
            durationMs: 2900,
            highlightCode:
              "example {p q : Prop} (h : p ∧ q) : p := h.1\n-- And has 1 ctor with Prop fields → can even eliminate to Type!",
            leanCheck:
              "example {p q : Prop} (h : p ∧ q) : Nat := And.rec (fun _ _ => 42) h",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "PROOF ERASURE vs ZERO-BIT RECEIPTS",
              subtitle: "Why 0/1-door Props survive erasure",
              items: [
                { id: "rl1", label: "False / Eq / And", detail: "At most 1 possible shape — compiler doesn't need runtime bits to know which branch fired.", badge: "→ Type ✓", active: true },
                { id: "rl2", label: "Or / Exists", detail: "Hides a branch choice or witness erased at compile time — restricted to → Prop only.", badge: "→ Prop only" }
              ],
              toggleA: "0/1-Door VIP",
              toggleB: "Multi-Door Erased"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Why Compile-Time Proofs Can Cast Types (Eq) But Cannot Branch Runtime Data (Or)",
        takeaway:
          "Because Prop proofs are erased to 0 bytes at runtime, Lean allows casting with Eq or proving termination with Acc, while blocking runtime branching on erased Or/Exists.",
        analogy: {
          world: "Zero-Byte Erased Metadata Rules",
          setting:
            "Like TypeScript type assertions that vanish in JS output: you can't inspect an erased `Or` at runtime to return `1` vs `2`, but a 1-branch witness (`Eq`, `False`, `Acc`) needs zero runtime bits!",
          icon: "scanner",
          bridge: [
            { realLife: "Zero runtime bits needed", inLean: "Singleton elimination", familiar: "Erased type cast" },
            { realLife: "Needs a runtime tag", inLean: "Sum / Decidable (in Type)", familiar: "Discriminated union" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Runtime Erasure",
            caption:
              "Test which erased Prop proofs are allowed to build runtime values at the compiler gate.",
            durationMs: 2900,
            highlightCode:
              "example (h : False) : String := False.elim h",
            leanCheck:
              "example (h : False) : String := False.elim h",
            funTip:
              "If you want `if` branching in runtime code, Lean uses `[Decidable p]` (in Type), never `p ∨ ¬p` (in Prop)!",
            visual: {
              template: "bouncer-gate",
              title: "ERASURE-SAFE ELIMINATION",
              gateRule: "Erased Props cannot leak runtime choices — only 0/1-ctor Props eliminate to Type.",
              scannerLabel: "Codegen Guard",
              visitors: [
                { id: "ov1", name: "Eq.rec (cast)", badge: "0 runtime bits", pass: true, verdict: "OK → Type", reason: "No-op cast at runtime." },
                { id: "ov2", name: "Acc.rec (WF)", badge: "0 runtime bits", pass: true, verdict: "OK → Type", reason: "Drives terminating recursion with zero overhead." },
                { id: "ov3", name: "Or.elim → Nat", badge: "Needs 1 bit!", pass: false, verdict: "REJECTED", reason: "Erased proof has no tag to branch on!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Compare the Type-level Sum vs Prop-level Or when computing a runtime Nat.",
            durationMs: 2800,
            highlightCode:
              "def pickTag : Nat ⊕ String → Nat | .inl _ => 1 | .inr _ => 2",
            leanCheck:
              "def pickTagO2 : Nat ⊕ String → Nat | .inl _ => 1 | .inr _ => 2\nexample : pickTagO2 (.inr \"ok\") = 2 := rfl",
            visual: {
              template: "dependent-dial",
              title: "RUNTIME CHOICE (Sum) vs ERASED PROOF (Or)",
              signature: "Eliminating into Nat",
              inputParam: "Type",
              cases: [
                { id: "oo1", inputValue: "Sum (α ⊕ β)", resultingType: "Type → Nat ✓", sampleOutput: "1 or 2", note: "Keeps a 1-byte tag at runtime so branching works.", role: "value", selected: true },
                { id: "oo2", inputValue: "Or (p ∨ q)", resultingType: "Prop → Nat ✗", sampleOutput: "Blocked!", note: "Erased to 0 bytes — can only prove another Prop.", role: "effect" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Positivity Prevents Recursion Paradox",
            caption:
              "Even in OOP/FP, allowing negative self-reference `type Bad = Bad => Nothing` builds an untyped Y-combinator loop — strict positivity keeps Lean's logic sound.",
            durationMs: 2900,
            highlightCode:
              "inductive SafeNode where | nil | mk : (Bool → SafeNode) → SafeNode",
            leanCheck:
              "inductive SafeNodeO3 where | nil | mk : (Bool → SafeNodeO3) → SafeNodeO3\n#check SafeNodeO3.nil",
            visual: {
              template: "shape-sorter",
              slotTitle: "Sound Recursion Gate",
              slotShape: "hex",
              slotType: "Strictly Positive",
              slotHint: "Self-type allowed in return positions, never input positions!",
              role: "proof",
              pegs: [
                { id: "os1", label: "(Bool → Node) → Node", typeName: "Positive", fits: true, reaction: "Infinitely branching safe tree — accepted!", selected: true },
                { id: "os2", label: "(Node → Bool) → Node", typeName: "Negative!", fits: false, reaction: "Rejected! Negative self-reference breaks consistency." }
              ]
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Strict Positivity & Subsingleton Elimination Without Breaking Erasure",
        takeaway:
          "Strict positivity blocks Curry's fixpoint paradox, while subsingleton elimination permits Eq/False/And/Acc (≤ 1 ctor, Prop/index args only) to eliminate into Sort u.",
        analogy: {
          world: "Curry-Paradox Firewall & Subsingleton Proof Erasure",
          setting:
            "In Haskell, `newtype Fix = Fix (Fix -> a)` builds `fix` without recursion! Lean forbids negative occurrences and restricts Prop → Type elimination to subsingletons.",
          icon: "scanner",
          bridge: [
            { realLife: "Blocks Fix (Fix -> a)", inLean: "Strict positivity", familiar: "No negative recursion" },
            { realLife: "Subsingleton Prop", inLean: "Eq / False / Acc / And", familiar: "Proof-irrelevant large elim" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Positivity Rule",
            caption:
              "Test positive vs negative occurrences of T in constructor arguments — notice even double negation ((T → False) → False) → T is rejected (strictly positive, not just positive!).",
            durationMs: 3000,
            highlightCode:
              "inductive WTree where | leaf | node : (Nat → WTree) → WTree",
            leanCheck:
              "inductive WTreeF1 where | leaf | node : (Nat → WTreeF1) → WTreeF1\n#check WTreeF1.leaf",
            funTip:
              "Even strictly positive arrows like (Nat → WTree) are allowed — giving infinitely branching Brouwer ordinals!",
            visual: {
              template: "bouncer-gate",
              title: "STRICT POSITIVITY FILTER",
              gateRule: "T must never appear to the left of ANY arrow inside a constructor argument.",
              scannerLabel: "Kernel Check",
              visitors: [
                { id: "fv1", name: "(Nat → T) → T", badge: "Strictly +", pass: true, verdict: "PASS", reason: "T is only on the right of → (covariant functor)." },
                { id: "fv2", name: "(T → False) → T", badge: "Negative", pass: false, verdict: "REJECTED", reason: "Derives False via Curry's paradox!" },
                { id: "fv3", name: "((T→Bool)→Bool)→T", badge: "Non-strict +", pass: false, verdict: "REJECTED", reason: "Violates Cantor cardinality in set models!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Check which Prop inductives satisfy the singleton elimination predicate.",
            durationMs: 2900,
            highlightCode:
              "example {p : Prop} (h : Acc (· < ·) 0) : Nat := Acc.rec (fun _ _ _ => 7) h",
            leanCheck:
              "example (h : Acc (· < ·) 0) : Nat := Acc.rec (fun _ _ _ => 7) h",
            visual: {
              template: "dependent-dial",
              title: "LARGE ELIMINATION CHECKLIST",
              signature: "inductive P : ... → Prop",
              inputParam: "Prop Inductive",
              cases: [
                { id: "fl1", inputValue: "Acc r x", resultingType: "Sort u ✓", sampleOutput: "Allows WF recursion!", note: "1 ctor (Acc.intro), only Prop arg → large elim allowed!", role: "proof", selected: true },
                { id: "fl2", inputValue: "Exists p", resultingType: "Prop only", sampleOutput: "Witness erased", note: "1 ctor, BUT carries Type-level witness a : α → blocked!", role: "effect" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Universe Rule for Data",
            caption:
              "Check the companion universe constraint: every data constructor field in Sort v requires the inductive type to live in Sort u with u ≥ v (except impredicative Prop!).",
            durationMs: 2800,
            highlightCode:
              "inductive Box.{u} (α : Type u) : Type u where | mk : α → Box α",
            leanCheck:
              "inductive BoxF3.{u} (α : Type u) : Type u where | mk : α → BoxF3 α\n#check BoxF3.mk 5",
            visual: {
              template: "universe-tower",
              levels: [
                { name: "Prop", subtitle: "Sort 0 (impredicative)", items: ["∀ α : Type, ...", "∃ x : Type, ..."], role: "prop" },
                { name: "Type 0", subtitle: "Sort 1 (small data)", items: ["Nat", "Box Nat"], role: "type" },
                { name: "Type 1", subtitle: "Sort 2 (u ≥ v required!)", items: ["Box (Type 0)"], active: true, highlightItem: "Box (Type 0)", role: "type" }
              ],
              elevator: { term: "Box (Type 0)", levelIndex: 2, relationNote: "Data constructors must stay at or below target Sort!" }
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "CIC Kernel Axioms: Strict Positivity, Predicativity & Singleton Elimination",
        takeaway:
          "Lean's kernel implements Coq-style strict positivity, predicative Type universes, impredicative Prop, and singleton elimination (≤ 1 constructor with only Prop/index arguments).",
        analogy: {
          world: "CIC Kernel Soundness Triad",
          setting:
            "Every proof assistant in the Coq/Lean family relies on these three exact checks: strict positivity (cardinality/termination), universe stratification (no Girard paradox), and singleton elimination (compatible with proof irrelevance).",
          icon: "scanner",
          bridge: [
            { realLife: "Cardinality guard", inLean: "Strict positivity", familiar: "Coq Positivity / Agda" },
            { realLife: "Singleton Prop rule", inLean: "Eq/False/And/Acc → Sort u", familiar: "Coq singleton elimination" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Singleton Criterion",
            caption:
              "Inspect the exact kernel rule: an inductive Prop eliminates into Sort u iff it has 0 constructors OR 1 constructor whose non-parameter arguments are all in Prop or indices.",
            durationMs: 3000,
            highlightCode:
              "inductive MyAcc {α : Sort u} (r : α → α → Prop) : α → Prop where\n  | intro (x : α) (h : ∀ y, r y x → MyAcc r y) : MyAcc r x",
            leanCheck:
              "inductive MyAccP1 {α : Sort u} (r : α → α → Prop) : α → Prop where\n  | intro (x : α) (h : ∀ y, r y x → MyAccP1 r y) : MyAccP1 r x\n#check @MyAccP1.rec",
            funTip:
              "Notice `x` in `Acc.intro` is an index (NOT an extra unindexed Type payload), which is why `Acc.rec.{u}` targets arbitrary `Sort u`!",
            visual: {
              template: "bouncer-gate",
              title: "SINGLETON ELIMINATION KERNEL RULE",
              gateRule: "≤ 1 constructor AND every non-index field lives in Prop ⇒ Sort u motive allowed.",
              scannerLabel: "Kernel Check",
              visitors: [
                { id: "pp1", name: "Acc r x", badge: "1 ctor, x=idx", pass: true, verdict: "Sort u ✓", reason: "h : ∀ y, r y x → Acc r y is in Prop!" },
                { id: "pp2", name: "Eq a x", badge: "1 ctor, no args", pass: true, verdict: "Sort u ✓", reason: "0 non-param fields → large elim allowed!" },
                { id: "pp3", name: "Exists p", badge: "x : Type field", pass: false, verdict: "Prop only", reason: "x is not an index and lives in Type!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Why is Or blocked when Prop has definitional proof irrelevance? Because eliminating Or into Bool would prove true = false!",
            durationMs: 3000,
            highlightCode:
              "-- If elim : (True ∨ True) → Bool sent inl↦true, inr↦false,\n-- proof irrelevance (inl trivial = inr trivial) would give true = false!",
            leanCheck:
              "example : (Or.inl trivial : True ∨ True) = Or.inr trivial := rfl",
            visual: {
              template: "balance-scale",
              title: "PROOF IRRELEVANCE vs OR → BOOL",
              leftPan: { label: "Left Proof", expr: "Or.inl trivial" },
              rightPan: { label: "Right Proof", expr: "Or.inr trivial" },
              initialTilt: "balanced",
              steps: [
                { id: "pb1", buttonLabel: "In Prop", leftExpr: "Or.inl trivial", rightExpr: "Or.inr trivial", tilt: "balanced", rule: "Proof irrelevance (rfl)", note: "Both proofs are definitionally equal in Prop!" },
                { id: "pb2", buttonLabel: "If → Bool", leftExpr: "true", rightExpr: "false (CONTRADICTION!)", tilt: "left", rule: "Blocked by kernel!", note: "Large elim on Or would equate true and false!" }
              ],
              stamp: "Consistent!"
            }
          },
          {
            id: "p3",
            stepBadge: "3. Verify Subsingleton",
            caption:
              "Confirm that And.rec eliminates into Type cleanly because its 1 constructor holds only Prop fields.",
            durationMs: 2800,
            highlightCode:
              "example (h : True ∧ True) : Nat := And.rec (fun _ _ => 1) h",
            leanCheck:
              "example (h : True ∧ True) : Nat := And.rec (fun _ _ => 1) h",
            visual: {
              template: "dependent-dial",
              title: "PROP ELIMINATORS IN LEAN 4",
              signature: "Target Sort of .rec",
              inputParam: "Prop Type",
              cases: [
                { id: "pd1", inputValue: "And p q", resultingType: "Sort u ✓", sampleOutput: "Large elim allowed", note: "1 ctor, both fields in Prop.", role: "proof", selected: true },
                { id: "pd2", inputValue: "Or p q", resultingType: "Prop only", sampleOutput: "Small elim only", note: "2 ctors — protects proof irrelevance.", role: "effect" }
              ]
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #39 — Ch. 7: Inductive Types — Mutual & Nested Inductive Types
  // ===========================================================================
  {
    id: "tpil4-ind-mutual-and-nested",
    conceptTag: "Mutual & Nested Inductives",
    summary:
      "Mutual inductives let two types reference each other (Even ↔ Odd), while nested inductives let a Tree store children inside a standard List (Tree α) by compiling a hidden helper type automatically.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Inductive-Types/",
      sectionId: "mutual-and-nested-inductive-types",
      quoteExact:
        "This is known as a nested inductive type. It falls outside the strict specification of an inductive type given in the last section because Tree does not occur strictly positively",
      fallbackIndex: 7
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Ping-Pong Definitions & Matryoshka Inside a Shopping Bag",
        takeaway:
          "Mutual types pass the ball back and forth (Even ↔ Odd), and nested types let a Tree hold a real List of child Trees — Lean secretly builds a sound helper blueprint behind the curtain so you keep all List tools!",
        analogy: {
          world: "Matryoshka Dolls Inside a Standard Shopping Bag",
          setting:
            "Imagine a folder tree where every folder holds a regular List of subfolders (`List (Tree α)`). Behind the curtain, Lean translates it into a sound twin blueprint so the kernel stays safe while you still use normal List operations!",
          icon: "dolls",
          bridge: [
            { realLife: "Two types trading turns", inLean: "mutual inductive Even / Odd" },
            { realLife: "Dolls inside a regular bag", inLean: "Tree.node a (List (Tree α))" },
            { realLife: "Hidden sound translation", inLean: "Nested inductive compiler" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Click nodes in the nested Tree! Each branch carries a label AND a completely ordinary List of child Trees — like folders inside folders on your computer.",
            durationMs: 3000,
            highlightCode:
              "inductive RoseTree (α : Type) where\n  | node : α → List (RoseTree α) → RoseTree α",
            leanCheck:
              "inductive RoseTreeB1 (α : Type) where | node : α → List (RoseTreeB1 α) → RoseTreeB1 α\n#check RoseTreeB1.node \"root\" [RoseTreeB1.node \"a\" [], RoseTreeB1.node \"b\" []]",
            funTip:
              "Because children are a real List (RoseTree α), you can call children.length or children.map right on them!",
            visual: {
              template: "inductive-tree",
              rootLabel: "RoseTree α (nested inside List)",
              rootType: "RoseTree.node : α → List (RoseTree α) → RoseTree α",
              probe: { label: "node \"root\" [a, b]", targetBranchIndex: 1 },
              branches: [
                { ctor: "node a []", payload: "empty List", result: "leaf (size 1)", role: "value" },
                { ctor: "node b [c]", payload: "List (RoseTree α)", result: "compiled via hidden mutual list", active: true, role: "type" }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Walk along the parallel kitchen belts! In a mutual inductive block, Even and Odd build each other step by step — 0 is Even, 1 is Odd, 2 is Even!",
            durationMs: 3000,
            highlightCode:
              "mutual\n  inductive MyEven : Nat → Prop | zero : MyEven 0 | succ : MyOdd n → MyEven (n+1)\n  inductive MyOdd  : Nat → Prop | succ : MyEven n → MyOdd (n+1)\nend",
            leanCheck:
              "mutual\n  inductive MyEvenB2 : Nat → Prop | zero : MyEvenB2 0 | succ : MyOddB2 n → MyEvenB2 (n + 1)\n  inductive MyOddB2 : Nat → Prop | succ : MyEvenB2 n → MyOddB2 (n + 1)\nend\nexample : MyEvenB2 2 := .succ (.succ .zero)",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "PING-PONG BELTS: EVEN ↔ ODD",
              stations: [
                { id: "eo1", label: "Even 0", item: ".zero", status: "ok", note: "Starts on the Even belt at 0!" },
                { id: "eo2", label: "Odd 1", item: ".succ Even0", status: "ok", note: "Tosses over to the Odd belt at 1!" },
                { id: "eo3", label: "Even 2", item: ".succ Odd1", status: "ok", note: "Tosses back to Even 2 — proven!" }
              ],
              interactiveStep: 0
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Peek behind the curtain! Even though List wraps RoseTree, Lean compiles a hidden mutual TreeList helper inside the kernel so both safety AND List convenience work together.",
            durationMs: 3000,
            highlightCode:
              "def treeSize : RoseTree α → Nat\n  | .node _ cs => 1 + (cs.map treeSize).foldl (· + ·) 0",
            leanCheck:
              "inductive RoseTreeB3 (α : Type) where | node : α → List (RoseTreeB3 α) → RoseTreeB3 α\ndef treeSizeB3 : RoseTreeB3 α → Nat\n  | .node _ [] => 1\n  | .node a (c :: cs) => treeSizeB3 c + treeSizeB3 (.node a cs)\nexample : treeSizeB3 (.node 1 [.node 2 [], .node 3 []]) = 3 := by simp [treeSizeB3]",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "BEHIND THE NESTED INDUCTIVE CURTAIN",
              scenes: [
                { id: "nc1", triggerLabel: "What You Write", focusedExpr: "List (RoseTree α)", contextItems: [{ name: "children", value: "Standard List!", visible: true, highlight: true }], goalOrResult: "Use List.length / map", note: "Clean everyday List API in your code." },
                { id: "nc2", triggerLabel: "Kernel View", focusedExpr: "Hidden TreeList mutual", contextItems: [{ name: "Tree ↔ TreeList", value: "Strictly positive!", visible: true, highlight: true }], goalOrResult: "Sound kernel proof", note: "Lean secretly verifies an isomorphic mutual type!" }
              ],
              initialScene: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Mutually Recursive ASTs & Rose Trees (class Node { List<Node> children; })",
        takeaway:
          "Mutual inductives model mutually recursive AST nodes (Expr ↔ Stmt), while nested inductives let you write classic `List<Node>` rose trees that still verify cleanly in the kernel.",
        analogy: {
          world: "AST Grammar (Expr ↔ Stmt) & Composite Tree Pattern",
          setting:
            "Every compiler has Expr referencing Stmt and DOM nodes holding `List<Node>`. Lean compiles both automatically into sound, terminating inductive types.",
          icon: "dolls",
          bridge: [
            { realLife: "Mutually referencing classes", inLean: "mutual inductive A / B", familiar: "Expr ↔ Stmt AST" },
            { realLife: "Composite children list", inLean: "List (Node α)", familiar: "List<Node> children" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Composite Pattern",
            caption:
              "Inspect a rose tree using Lean's built-in List — no custom linked-list boilerplate needed.",
            durationMs: 2800,
            highlightCode:
              "inductive DomNode where | text (s : String) | elem (tag : String) (kids : List DomNode)",
            leanCheck:
              "inductive DomNodeO1 where | text (s : String) | elem (tag : String) (kids : List DomNodeO1)\n#check DomNodeO1.elem \"div\" [.text \"hi\"]",
            funTip:
              "Nested inductives work inside any strictly positive container like List, Array, or Option!",
            visual: {
              template: "inductive-tree",
              rootLabel: "DomNode (Composite DOM Tree)",
              rootType: "DomNode.elem : String → List DomNode → DomNode",
              probe: { label: "<div> children", targetBranchIndex: 1 },
              branches: [
                { ctor: "text \"hi\"", payload: "String leaf", result: "1 node", role: "value" },
                { ctor: "elem \"div\" [..]", payload: "List DomNode", result: "uses full List API!", active: true, role: "type" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Step through a mutual Expr ↔ Stmt grammar in parallel.",
            durationMs: 2900,
            highlightCode:
              "mutual\n  inductive Expr | lit (n : Nat) | block (s : Stmt)\n  inductive Stmt | ret (e : Expr)\nend",
            leanCheck:
              "mutual\n  inductive ExprO2 | lit (n : Nat) | block (s : StmtO2)\n  inductive StmtO2 | ret (e : ExprO2)\nend\n#check ExprO2.block (.ret (.lit 7))",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "MUTUAL AST GRAMMAR",
              stations: [
                { id: "ast1", label: "Expr.lit", item: "7", status: "ok", note: "Base expression literal." },
                { id: "ast2", label: "Stmt.ret", item: "ret (lit 7)", status: "ok", note: "Statement wraps an Expr." },
                { id: "ast3", label: "Expr.block", item: "block (ret ...)", status: "ok", note: "Expression wraps a Stmt!" }
              ],
              interactiveStep: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. Sound Compilation",
            caption:
              "Peek at how Lean lowers nested `List DomNode` into an internal mutual type automatically.",
            durationMs: 2800,
            highlightCode:
              "example : (DomNode.elem \"p\" [.text \"a\", .text \"b\"]).rec ...",
            leanCheck:
              "inductive DomNodeO3 where | text (s : String) | elem (tag : String) (kids : List DomNodeO3)\n#check @DomNodeO3.rec",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "AUTOMATIC KERNEL LOWERING",
              scenes: [
                { id: "os1", triggerLabel: "Source", focusedExpr: "kids : List DomNode", contextItems: [{ name: "API", value: "Full List methods", visible: true, highlight: true }], goalOrResult: "Ergonomic code", note: "Write natural OOP/FP composite trees." },
                { id: "os2", triggerLabel: "Compiled", focusedExpr: "Mutual DomNode/List", contextItems: [{ name: "Kernel", value: "Strictly positive", visible: true, highlight: true }], goalOrResult: "100% sound", note: "Zero custom list duplication needed." }
              ],
              initialScene: 0
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Mutual Blocks & Strictly Positive Nested Containers",
        takeaway:
          "Nested inductives elaborate via isomorphic mutual types in the kernel, letting rose trees use standard List/Array while preserving induction and totality.",
        analogy: {
          world: "Functorial Container Nesting (Rose Trees)",
          setting:
            "Because List is strictly positive in its type parameter, nesting `Tree α` inside `List` preserves strict positivity — Lean automates the isomorphism to an auxiliary mutual family.",
          icon: "dolls",
          bridge: [
            { realLife: "Mutual ADTs", inLean: "mutual inductive ... end", familiar: "OCaml type ... and ..." },
            { realLife: "Rose tree", inLean: "node : α → List (Tree α) → Tree α", familiar: "Data.Tree.Tree" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Rose Tree",
            caption:
              "Click nodes of a classic Data.Tree rose tree defined directly with List.",
            durationMs: 2800,
            highlightCode:
              "inductive RTree (α : Type) where | mk : α → List (RTree α) → RTree α",
            leanCheck:
              "inductive RTreeF1 (α : Type) where | mk : α → List (RTreeF1 α) → RTreeF1 α\n#check RTreeF1.mk 1 []",
            funTip:
              "Even Array works as a nested container because Array is a structure wrapping List!",
            visual: {
              template: "inductive-tree",
              rootLabel: "RTree α (Functorial Rose Tree)",
              rootType: "RTree.mk : α → List (RTree α) → RTree α",
              probe: { label: "mk 1 [mk 2 [], mk 3 []]", targetBranchIndex: 1 },
              branches: [
                { ctor: "mk 2 []", payload: "α × []", result: "leaf", role: "value" },
                { ctor: "mk 1 [..]", payload: "α × List (RTree α)", result: "elaborated via auxiliary type", active: true, role: "type" }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Check which containers allow nesting `T` inside them!",
            durationMs: 2900,
            highlightCode:
              "-- List T ✓, Option T ✓, Array T ✓ — all strictly positive in T!",
            leanCheck:
              "inductive OptTreeF2 where | mk : Option OptTreeF2 → OptTreeF2\n#check OptTreeF2.mk (some (.mk none))",
            visual: {
              template: "bouncer-gate",
              title: "NESTED CONTAINER CHECK",
              gateRule: "Outer container F must be inductive and strictly positive in its type argument!",
              scannerLabel: "Nesting Check",
              visitors: [
                { id: "fn1", name: "List T", badge: "Covariant", pass: true, verdict: "ALLOWED", reason: "List is strictly positive in α." },
                { id: "fn2", name: "Option T", badge: "Covariant", pass: true, verdict: "ALLOWED", reason: "Option is strictly positive in α." },
                { id: "fn3", name: "(T → Nat)", badge: "Contravariant", pass: false, verdict: "REJECTED", reason: "Negative occurrence breaks positivity." }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. Size Proof",
            caption:
              "Verify recursive traversal over a nested inductive compiles cleanly.",
            durationMs: 2800,
            highlightCode:
              "def countLeaves : RTree α → Nat\n  | .mk _ [] => 1\n  | .mk a (c :: cs) => countLeaves c + countLeaves (.mk a cs)",
            leanCheck:
              "inductive RTreeF3 (α : Type) where | mk : α → List (RTreeF3 α) → RTreeF3 α\ndef countF3 : RTreeF3 α → Nat\n  | .mk _ [] => 1\n  | .mk a (c :: cs) => countF3 c + countF3 (.mk a cs)\nexample : countF3 (.mk 0 [.mk 1 []]) = 2 := by simp [countF3]",
            visual: {
              template: "balance-scale",
              title: "NESTED RECURSION REDUCES",
              leftPan: { label: "count", expr: "count (.mk 0 [.mk 1 []])" },
              rightPan: { label: "Result", expr: "2" },
              initialTilt: "left",
              steps: [
                { id: "fb1", buttonLabel: "Split child", leftExpr: "count (.mk 1 []) + count (.mk 0 [])", rightExpr: "2", tilt: "left", rule: "Nested match", note: "Recursively counts child + remaining sibling list." },
                { id: "fb2", buttonLabel: "Sum", leftExpr: "1 + 1 = 2", rightExpr: "2", tilt: "balanced", rule: "rfl", note: "Terminates and reduces definitionally!" }
              ],
              stamp: "≡ 2"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Kernel Elaboration of Mutual & Nested Inductives (Fixing Coq's Weak Tree_ind)",
        takeaway:
          "Lean's kernel compiles nested inductives automatically into isomorphic mutual types and synthesizes strong mutual recursors — avoiding Coq's notorious weak default Tree_ind.",
        analogy: {
          world: "Automatic Mutual Isomorphism Compiler",
          setting:
            "In Coq, `Inductive tree := Node : list tree -> tree` generates a useless `tree_ind` lacking IHs for children! Lean automatically compiles the mutual `Tree`/`List Tree` elimination principle.",
          icon: "dolls",
          bridge: [
            { realLife: "Mutual inductive block", inLean: "mutual inductive ... end", familiar: "Coq Inductive ... with ..." },
            { realLife: "Nested inductive", inLean: "Auto auxiliary mutual + iso", familiar: "Strong rose-tree induction" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Kernel Translation",
            caption:
              "Step behind the curtain to see how Lean's kernel reduces nested inductives to pure mutual inductives without enlarging the core theory.",
            durationMs: 3000,
            highlightCode:
              "inductive NTree (α : Type) where | node : α → List (NTree α) → NTree α\n#check @NTree.rec",
            leanCheck:
              "inductive NTreeP1 (α : Type) where | node : α → List (NTreeP1 α) → NTreeP1 α\n#check @NTreeP1.rec",
            funTip:
              "Inspect `@NTree.rec` — Lean gives you TWO motives (`motive_1` for `NTree` and `motive_2` for `List (NTree α)`) right out of the box!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "TWO MOTIVES FROM ONE NESTED TYPE",
              scenes: [
                { id: "ps1", triggerLabel: "Surface Type", focusedExpr: "NTree α uses List (NTree α)", contextItems: [{ name: "NTree.node", value: "α → List (NTree α) → NTree α", visible: true, highlight: true }], goalOrResult: "Standard List API", note: "No manual Forest/TreeList boilerplate." },
                { id: "ps2", triggerLabel: "Generated .rec", focusedExpr: "motive_1 (NTree) & motive_2 (List)", contextItems: [{ name: "motive_1", value: "NTree α → Sort u", visible: true, highlight: true }, { name: "motive_2", value: "List (NTree α) → Sort u", visible: true, highlight: true }], goalOrResult: "Strong child IHs!", note: "Automatically handles children induction unlike Coq's default tree_ind." }
              ],
              initialScene: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Compare Even ↔ Odd mutual proofs stepping in lockstep.",
            durationMs: 2800,
            highlightCode:
              "mutual\n  inductive Ev : Nat → Prop | z : Ev 0 | s : Od n → Ev (n+1)\n  inductive Od : Nat → Prop | s : Ev n → Od (n+1)\nend",
            leanCheck:
              "mutual\n  inductive EvP2 : Nat → Prop | z : EvP2 0 | s : OdP2 n → EvP2 (n + 1)\n  inductive OdP2 : Nat → Prop | s : EvP2 n → OdP2 (n + 1)\nend\nexample : OdP2 3 := .s (.s (.s .z))",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "MUTUAL INDUCTIVE PREDICATES",
              stations: [
                { id: "pm1", label: "Ev 0", item: "Ev.z", status: "ok", note: "Base witness for 0." },
                { id: "pm2", label: "Od 1", item: "Od.s", status: "ok", note: "Lifts Ev 0 → Od 1." },
                { id: "pm3", label: "Od 3", item: "Od.s (Ev.s ...)", status: "ok", note: "Alternating derivation chain." }
              ],
              interactiveStep: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. Strong Induction Ready",
            caption:
              "Every node in a nested rose tree is structurally reachable by Lean's equation compiler.",
            durationMs: 2800,
            highlightCode:
              "inductive BTree where | mk : List BTree → BTree\ndef depth : BTree → Nat | .mk [] => 0 | .mk (t :: ts) => max (depth t + 1) (depth (.mk ts))",
            leanCheck:
              "inductive BTreeP3 where | mk : List BTreeP3 → BTreeP3\ndef depthP3 : BTreeP3 → Nat | .mk [] => 0 | .mk (t :: ts) => max (depthP3 t + 1) (depthP3 (.mk ts))\nexample : depthP3 (.mk [.mk []]) = 1 := by simp [depthP3]",
            visual: {
              template: "inductive-tree",
              rootLabel: "Nested Tree Kernel Reduction",
              rootType: "depth (.mk [.mk []]) = 1",
              probe: { label: "depth (.mk [child])", targetBranchIndex: 1 },
              branches: [
                { ctor: ".mk []", payload: "base leaf", result: "depth = 0", role: "value" },
                { ctor: ".mk [child]", payload: "List (BTree)", result: "depth = 1 (kernel recursor!)", active: true, role: "proof" }
              ]
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #40 — Ch. 8: Induction & Recursion — Wildcards & Overlapping Patterns
  // ===========================================================================
  {
    id: "tpil4-rec-wildcards-overlap",
    conceptTag: "Overlapping Patterns & _",
    summary:
      "When multiple pattern arms could match the same input, Lean always picks the first matching arm top-to-bottom — and wildcard _ acts as a clean catch-all chute at the bottom.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Induction-and-Recursion/",
      sectionId: "wildcards-and-overlapping-patterns",
      quoteExact:
        "In the second presentation, the patterns overlap; for example, the pair of arguments 0, 0 matches all three cases. But Lean handles the ambiguity by using the first applicable equation",
      fallbackIndex: 2
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Coin-Sorting Funnel (Top Matching Slot Wins!)",
        takeaway:
          "Drop any input into a match funnel: even if several rows match it, the FIRST matching row from the top catches it, and _ scoops up every leftover!",
        analogy: {
          world: "Top-Down Coin-Sorting Funnel",
          setting:
            "Picture a coin sorter stacked vertically. Drop (0, 0) in at the top: even though rows 1, 2, and 3 could all fit it, row 1 catches it first! A wide _ bucket at the bottom catches everything else.",
          icon: "toybox",
          bridge: [
            { realLife: "Top matching chute grabs first", inLean: "First-match priority" },
            { realLife: "Catch-all bottom bucket", inLean: "| _, _ => fallback" },
            { realLife: "Missing slot alarm", inLean: "Exhaustiveness error" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Drop pairs into the overlapping funnel! Notice (0, 0) could fit row 1, row 2, OR row 3 — yet row 1 ALWAYS wins because Lean checks top-to-bottom!",
            durationMs: 3000,
            highlightCode:
              "def foo : Nat → Nat → Nat\n  | 0, _ => 1\n  | _, 0 => 2\n  | _, _ => 3",
            leanCheck:
              "def fooB1 : Nat → Nat → Nat | 0, _ => 1 | _, 0 => 2 | _, _ => 3\nexample : fooB1 0 0 = 1 := rfl\nexample : fooB1 5 0 = 2 := rfl\nexample : fooB1 5 6 = 3 := rfl",
            funTip:
              "Put specific patterns (like 0, 0) ABOVE general wildcard rows (_, _), or the general row will shadow them!",
            visual: {
              template: "dependent-dial",
              title: "COIN-SORTING FUNNEL (TOP WINS!)",
              signature: "foo : Nat → Nat → Nat",
              inputParam: "Drop Pair",
              cases: [
                { id: "wo1", inputValue: "(0, 0)", inputBadge: "Fits 3 rows!", resultingType: "Row 1 wins!", sampleOutput: "1", note: "Matches | 0, _ first — rows 2 and 3 are never tried!", role: "value", selected: true },
                { id: "wo2", inputValue: "(5, 0)", inputBadge: "Skips row 1", resultingType: "Row 2 wins!", sampleOutput: "2", note: "First number isn't 0, so it falls into | _, 0!", role: "type" },
                { id: "wo3", inputValue: "(5, 6)", inputBadge: "Leftover", resultingType: "Row 3 (_) wins!", sampleOutput: "3", note: "Falls cleanly into the bottom catch-all bucket | _, _!", role: "proof" }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Test what the Exhaustiveness Bouncer accepts! Leaving a gap with no catch-all gets stopped immediately before your program can run.",
            durationMs: 2900,
            highlightCode:
              "def isZero : Nat → Bool | 0 => true | _ => false",
            leanCheck:
              "def isZeroB2 : Nat → Bool | 0 => true | _ => false\nexample : isZeroB2 9 = false := rfl",
            visual: {
              template: "bouncer-gate",
              title: "EXHAUSTIVENESS FUNNEL CHECK",
              gateRule: "Every possible input must hit at least one row — zero cracks allowed!",
              scannerLabel: "Coverage Guard",
              visitors: [
                { id: "ev1", name: "| 0 => .. | _ => ..", badge: "Covered", pass: true, verdict: "PASS", reason: "0 hits row 1, all other numbers hit _!" },
                { id: "ev2", name: "| 0 => .. | n+1 => ..", badge: "Covered", pass: true, verdict: "PASS", reason: "Every Nat is either 0 or n+1!" },
                { id: "ev3", name: "| 0 => .. (no else!)", badge: "Missing n+1", pass: false, verdict: "BLOCKED", reason: "Lean tells you the exact missing case: Nat.succ _!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Watch how Lean checks (5, 0) against the funnel rows step by step to yield 2.",
            durationMs: 2800,
            highlightCode:
              "example : foo 5 0 = 2 := rfl",
            leanCheck:
              "def fooB3 : Nat → Nat → Nat | 0, _ => 1 | _, 0 => 2 | _, _ => 3\nexample : fooB3 5 0 = 2 := rfl",
            visual: {
              template: "balance-scale",
              title: "FIRST-MATCH EVALUATION",
              leftPan: { label: "Call", expr: "foo 5 0" },
              rightPan: { label: "Output", expr: "2" },
              initialTilt: "left",
              steps: [
                { id: "wb1", buttonLabel: "Try Row 1", leftExpr: "5 ≠ 0 → skip", rightExpr: "2", tilt: "left", rule: "| 0, _ misses", note: "First coordinate is 5, not 0." },
                { id: "wb2", buttonLabel: "Hit Row 2", leftExpr: "2", rightExpr: "2", tilt: "balanced", rule: "| _, 0 hits!", note: "Row 2 matches and returns 2 immediately!" }
              ],
              stamp: "≡ 2"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Ordered switch Without Silent Fallthrough or Missing-Case Bugs",
        takeaway:
          "Lean pattern matching checks arms top-to-bottom like an if/else-if chain, never falls through silently, and guarantees compile-time exhaustiveness.",
        analogy: {
          world: "Zero-Fallthrough Ordered Switch",
          setting:
            "Like Rust's `match` or modern Java exhaustive `switch` expressions: earlier cases take priority over later wildcards, and the compiler refuses missing cases.",
          icon: "toybox",
          bridge: [
            { realLife: "Top-to-bottom match", inLean: "Ordered pattern arms", familiar: "Rust match / Java switch" },
            { realLife: "Default catch-all", inLean: "| _ => ...", familiar: "default:" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. OOP Bridge",
            caption:
              "Notice that `_` in a pattern ignores an unused argument cleanly (just like Rust's `_`), without binding a variable.",
            durationMs: 2800,
            highlightCode:
              "def classify : Nat → Nat → String\n  | 0, 0 => \"origin\"\n  | 0, _ => \"y-axis\"\n  | _, 0 => \"x-axis\"\n  | _, _ => \"quadrant\"",
            leanCheck:
              "def classifyO1 : Nat → Nat → String | 0, 0 => \"origin\" | 0, _ => \"y-axis\" | _, 0 => \"x-axis\" | _, _ => \"quadrant\"\nexample : classifyO1 0 0 = \"origin\" := rfl",
            funTip:
              "Lean warns you if an earlier wildcard makes a later arm unreachable dead code!",
            visual: {
              template: "dependent-dial",
              title: "ORDERED MULTI-ARG DISPATCH",
              signature: "classify : Nat → Nat → String",
              inputParam: "Point (x, y)",
              cases: [
                { id: "oc1", inputValue: "(0, 0)", resultingType: "\"origin\"", sampleOutput: "Arm 1", note: "Specific (0, 0) comes first.", role: "value", selected: true },
                { id: "oc2", inputValue: "(0, 4)", resultingType: "\"y-axis\"", sampleOutput: "Arm 2", note: "Catches remaining x = 0.", role: "type" },
                { id: "oc3", inputValue: "(3, 4)", resultingType: "\"quadrant\"", sampleOutput: "Arm 4 (_)", note: "Wildcard handles all nonzero pairs.", role: "proof" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Verify how exhaustive patterns reject gaps at compile time.",
            durationMs: 2800,
            highlightCode:
              "def safeHead [Inhabited α] : List α → α | x :: _ => x | [] => default",
            leanCheck:
              "def safeHeadO2 [Inhabited α] : List α → α | x :: _ => x | [] => default\nexample : safeHeadO2 ([] : List Nat) = 0 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "COMPILER EXHAUSTIVENESS",
              gateRule: "Every constructor combination must be reachable and covered.",
              scannerLabel: "Match Check",
              visitors: [
                { id: "ov1", name: "x :: _ and []", badge: "Complete", pass: true, verdict: "OK", reason: "Both List constructors covered." },
                { id: "ov2", name: "x :: _ only", badge: "Missing []", pass: false, verdict: "ERROR", reason: "Compiler reports missing case []." }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. Clean Evaluation",
            caption:
              "Test concrete inputs on classify to verify first-match semantics.",
            durationMs: 2700,
            highlightCode:
              "example : classify 3 0 = \"x-axis\" := rfl",
            leanCheck:
              "def classifyO3 : Nat → Nat → String | 0, 0 => \"origin\" | 0, _ => \"y-axis\" | _, 0 => \"x-axis\" | _, _ => \"quadrant\"\nexample : classifyO3 3 0 = \"x-axis\" := rfl",
            visual: {
              template: "balance-scale",
              title: "FIRST-MATCH DISPATCH",
              leftPan: { label: "Call", expr: "classify 3 0" },
              rightPan: { label: "Result", expr: "\"x-axis\"" },
              initialTilt: "balanced",
              steps: [
                { id: "ob1", buttonLabel: "Arm 3 hits", leftExpr: "\"x-axis\"", rightExpr: "\"x-axis\"", tilt: "balanced", rule: "| _, 0 => \"x-axis\"", note: "Skips arms 1–2 and selects arm 3." }
              ],
              stamp: "≡ rfl"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "First-Match Split-Tree Compilation & Pattern Wildcards",
        takeaway:
          "Lean's equation compiler turns overlapping equations into a disjoint decision tree of casesOn splits — note that `_` in a pattern is an unnamed binder, NOT an implicit-arg placeholder!",
        analogy: {
          world: "Split-Tree Compiler (Overlapping → Disjoint)",
          setting:
            "Just like Haskell/OCaml pattern matching, you write concise overlapping rows, and the compiler synthesizes the minimal disjoint case-split tree automatically.",
          icon: "toybox",
          bridge: [
            { realLife: "Overlapping equations", inLean: "Compiled to disjoint casesOn", familiar: "Maranget decision tree" },
            { realLife: "Pattern wildcard", inLean: "_ (unnamed pattern var)", familiar: "Haskell _" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Decision Tree",
            caption:
              "Inspect how overlapping arms compile into disjoint constructor splits.",
            durationMs: 2900,
            highlightCode:
              "def f : Nat → Nat → Nat | 0, _ => 1 | _, 0 => 2 | _, _ => 3",
            leanCheck:
              "def fF1 : Nat → Nat → Nat | 0, _ => 1 | _, 0 => 2 | _, _ => 3\nexample (n : Nat) : fF1 (n + 1) 0 = 2 := rfl",
            funTip:
              "Notice `f (n + 1) 0 = 2` holds by `rfl`, whereas `f n 0 = 2` does NOT hold without knowing `n ≠ 0`!",
            visual: {
              template: "dependent-dial",
              title: "DISJOINT SPLIT-TREE REDUCTION",
              signature: "f n 0 under symbolic n",
              inputParam: "Scrutinee",
              cases: [
                { id: "fd1", inputValue: "f (n + 1) 0", resultingType: "2 (by rfl!)", sampleOutput: "Reduces immediately", note: "Constructor n + 1 proves arm 1 fails → arm 2 reduces by rfl!", role: "value", selected: true },
                { id: "fd2", inputValue: "f n 0", resultingType: "Stuck on n", sampleOutput: "Needs cases n", note: "Symbolic n might be 0 (arm 1) or succ (arm 2)!", role: "effect" }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Check how `cases n` unblocks symbolic reduction on overlapping arms.",
            durationMs: 2800,
            highlightCode:
              "example (n : Nat) : f n 0 ≤ 2 := by cases n <;> decide",
            leanCheck:
              "def fF2 : Nat → Nat → Nat | 0, _ => 1 | _, 0 => 2 | _, _ => 3\nexample (n : Nat) : fF2 n 0 ≤ 2 := by cases n <;> simp [fF2]",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "SPLITTING SYMBOLIC OVERLAP",
              scenes: [
                { id: "fs1", triggerLabel: "Goal: f n 0 ≤ 2", focusedExpr: "Stuck on n", contextItems: [{ name: "n", value: "Nat (unknown)", visible: true, highlight: true }], goalOrResult: "f n 0 ≤ 2", note: "Cannot choose between arm 1 and arm 2 yet." },
                { id: "fs2", triggerLabel: "cases n <;> decide", focusedExpr: "1 ≤ 2 and 2 ≤ 2", contextItems: [{ name: "0", value: "f 0 0 = 1 ≤ 2", visible: true, highlight: true }, { name: "succ", value: "f (k+1) 0 = 2 ≤ 2", visible: true, highlight: true }], goalOrResult: "Proved!", note: "Both disjoint branches close cleanly." }
              ],
              initialScene: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. Equational Lemmas",
            caption:
              "Lean auto-generates equational theorems for every arm so `simp [f]` knows all disjoint cases automatically.",
            durationMs: 2800,
            highlightCode:
              "example (m n : Nat) : f (m + 1) (n + 1) = 3 := by simp [f]",
            leanCheck:
              "def fF3 : Nat → Nat → Nat | 0, _ => 1 | _, 0 => 2 | _, _ => 3\nexample (m n : Nat) : fF3 (m + 1) (n + 1) = 3 := by simp [fF3]",
            visual: {
              template: "balance-scale",
              title: "DISJOINT EQUATIONAL LEMMA",
              leftPan: { label: "LHS", expr: "f (m+1) (n+1)" },
              rightPan: { label: "RHS", expr: "3" },
              initialTilt: "balanced",
              steps: [
                { id: "fb1", buttonLabel: "simp [f]", leftExpr: "3", rightExpr: "3", tilt: "balanced", rule: "rfl", note: "Both arguments are succ — arm 3 fires definitionally." }
              ],
              stamp: "≡ 3"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Overlapping Arms: Definitional vs Propositional Reduction",
        takeaway:
          "Because overlapping equations compile to disjoint casesOn splits, non-first arms only reduce definitionally once earlier patterns are ruled out by constructors (otherwise use generated equational lemmas).",
        analogy: {
          world: "Disjoint Kernel Case-Tree Compilation",
          setting:
            "Like Coq's match compilation: overlapping wildcard rows are syntactic sugar expanded into mutually disjoint constructor arms so the kernel never sees ambiguity.",
          icon: "toybox",
          bridge: [
            { realLife: "Disjoint kernel split", inLean: "Nat.casesOn tree", familiar: "Coq match expansion" },
            { realLife: "Auto equation lemmas", inLean: "f.eq_1 / f.eq_2 / simp [f]", familiar: "Equations rewrite lemmas" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Disjoint Expansion",
            caption:
              "Compare how the 2nd arm `| _, 0 => 2` expands into `| Nat.succ _, 0 => 2` in the kernel so arm 1 (`0, _`) and arm 2 never overlap.",
            durationMs: 2900,
            highlightCode:
              "def g : Nat → Nat → Nat | 0, _ => 1 | _, 0 => 2 | _, _ => 3\n#check g.eq_2",
            leanCheck:
              "def gP1 : Nat → Nat → Nat | 0, _ => 1 | _, 0 => 2 | _, _ => 3\n#check @gP1.eq_2",
            funTip:
              "Check `@f.eq_1`, `@f.eq_2`, ... whenever you want to see the exact disjoint side-conditions Lean generated!",
            visual: {
              template: "rewrite-lens",
              title: "OVERLAP → DISJOINT KERNEL ARMS",
              goalBadge: "Disjoint equations",
              steps: [
                { id: "pr1", actionLabel: "Surface arm 2", ruleNote: "Looks like any first arg works.", beforeExpr: "| ", focusExpr: "_, 0 => 2", afterExpr: "", status: "start", selected: true },
                { id: "pr2", actionLabel: "Compiled arm 2", ruleNote: "Excludes 0 so arm 1 stays disjoint!", beforeExpr: "| ", focusExpr: "Nat.succ _, 0 => 2", afterExpr: " ✓", status: "proved" }
              ]
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Test definitional vs stuck reduction on symbolic arguments.",
            durationMs: 2800,
            highlightCode:
              "example (k : Nat) : g (k + 1) 0 = 2 := rfl",
            leanCheck:
              "def gP2 : Nat → Nat → Nat | 0, _ => 1 | _, 0 => 2 | _, _ => 3\nexample (k : Nat) : gP2 (k + 1) 0 = 2 := rfl",
            visual: {
              template: "dependent-dial",
              title: "DEFINITIONAL REDUCTION CHECK",
              signature: "g x 0",
              inputParam: "x",
              cases: [
                { id: "pp1", inputValue: "x = k + 1", resultingType: "2 (DefEq)", sampleOutput: "rfl ✓", note: "Rules out arm 1 immediately.", role: "proof", selected: true },
                { id: "pp2", inputValue: "x = k", resultingType: "Blocked", sampleOutput: "Needs cases k", note: "Kernel waits to inspect k's constructor.", role: "effect" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Split Tactic Synergy",
            caption:
              "Use `split` or `fun_cases` on overlapping definitions to mirror the exact disjoint decision tree automatically.",
            durationMs: 2800,
            highlightCode:
              "example (a b : Nat) : g a b ≥ 1 := by fun_cases g a b <;> decide",
            leanCheck:
              "def gP3 : Nat → Nat → Nat | 0, _ => 1 | _, 0 => 2 | _, _ => 3\nexample (a b : Nat) : gP3 a b ≥ 1 := by fun_cases gP3 a b <;> decide",
            visual: {
              template: "balance-scale",
              title: "FUN_CASES MIRRORS DISJOINT TREE",
              leftPan: { label: "3 Disjoint Arms", expr: "1 ≥ 1, 2 ≥ 1, 3 ≥ 1" },
              rightPan: { label: "All True", expr: "decide" },
              initialTilt: "balanced",
              steps: [
                { id: "pb1", buttonLabel: "fun_cases + decide", leftExpr: "3 goals closed", rightExpr: "QED", tilt: "balanced", rule: "Disjoint split", note: "Every branch discharges in one line!" }
              ],
              stamp: "QED"
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #41 — Ch. 8: Induction & Recursion — Course-of-Values (Nat.below / brecOn)
  // ===========================================================================
  {
    id: "tpil4-rec-course-of-values-brecon",
    conceptTag: "Nat.below & brecOn",
    summary:
      "Functions like fib (n + 2) look back more than one step: Lean compiles deep structural patterns automatically using Nat.below (a backpack of all smaller answers) and Nat.brecOn.",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Induction-and-Recursion/",
      sectionId: "structural-recursion-and-induction",
      quoteExact:
        "The type @Nat.below C (3 : Nat) is a data structure that stores elements of C 0, C 1, and C 2. The course-of-values recursion is implemented by Nat.brecOn.",
      fallbackIndex: 16
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Memory Backpack (Nat.below Carries ALL Earlier Answers!)",
        takeaway:
          "Plain recursion only remembers yesterday (n); fib (n + 2) needs yesterday AND two days ago! Lean automatically hands it a Nat.below backpack holding answers for 0, 1, ..., n so it finishes safely!",
        analogy: {
          world: "Hiker's Memory Backpack (All Earlier Trail Stops)",
          setting:
            "Imagine climbing a trail where step 3 needs clues from BOTH step 2 AND step 1! Lean's Nat.below is a neat backpack that packs every earlier stop (0, 1, 2) so step 3 can grab whichever past stop it needs — guaranteed to terminate!",
          icon: "parcel",
          bridge: [
            { realLife: "Backpack of stops 0..n-1", inLean: "Nat.below C n" },
            { realLife: "Climb using the backpack", inLean: "Nat.brecOn" },
            { realLife: "Reach back 2 steps safely", inLean: "fib (n + 2) := fib (n+1) + fib n" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Turn the dial to peek inside the Nat.below backpack at n = 0, 1, 2, 3! At step 3, the backpack holds EVERY earlier answer (C 0, C 1, C 2) ready to grab!",
            durationMs: 3100,
            highlightCode:
              "def fib : Nat → Nat\n  | 0 => 1\n  | 1 => 1\n  | n + 2 => fib (n + 1) + fib n",
            leanCheck:
              "def fibB1 : Nat → Nat | 0 => 1 | 1 => 1 | n + 2 => fibB1 (n + 1) + fibB1 n\nexample : fibB1 5 = 8 := rfl",
            funTip:
              "You never have to pack Nat.below by hand — writing `| n + 2 => ...` triggers Lean's automatic course-of-values compiler!",
            visual: {
              template: "dependent-dial",
              title: "PEEK INSIDE THE NAT.BELOW BACKPACK",
              signature: "Nat.below C n",
              inputParam: "Step n",
              cases: [
                { id: "bl0", inputValue: "n = 0", resultingType: "PUnit", sampleOutput: "Empty backpack", note: "Base step 0 needs zero past answers!", role: "type", selected: true },
                { id: "bl1", inputValue: "n = 1", resultingType: "C 0", sampleOutput: "Holds: [0]", note: "Carries step 0's answer.", role: "value" },
                { id: "bl2", inputValue: "n = 2", resultingType: "C 1 × C 0", sampleOutput: "Holds: [1, 0]", note: "Carries BOTH step 1 and step 0 — enough for fib 2!", role: "value" },
                { id: "bl3", inputValue: "n = 3", resultingType: "C 2 × C 1 × C 0", sampleOutput: "Holds: [2, 1, 0]", note: "Carries ALL smaller answers so fib 3 grabs 2 and 1!", role: "proof" }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Compare a single-note climber (Nat.rec) against the backpack climber (Nat.brecOn) on the kitchen board!",
            durationMs: 3000,
            highlightCode:
              "def sub2 : Nat → Nat\n  | 0 => 0 | 1 => 0 | n + 2 => n",
            leanCheck:
              "def sub2B2 : Nat → Nat | 0 => 0 | 1 => 0 | n + 2 => n\nexample : sub2B2 5 = 3 := rfl",
            visual: {
              template: "kitchen-assembly",
              mode: "stack-vs-bowl",
              title: "1-STEP NOTE vs FULL BACKPACK (Nat.below)",
              stations: [
                { id: "bk1", label: "n = 0, 1", item: "Base cases", status: "ok", note: "Packed first into the Nat.below history." },
                { id: "bk2", label: "n + 2", item: "Grab n+1 & n", status: "ok", note: "Reads TWO slots from the backpack safely!" },
                { id: "bk3", label: "Result", item: "fib 5 = 8", status: "ok", note: "Proven terminating in the kernel!" }
              ],
              comparison: {
                leftLabel: "Plain Nat.rec",
                leftDepths: [1, 1, 1, 1],
                leftNote: "Only hands you the 1 previous step (n+1) — can't directly see n!",
                rightLabel: "Nat.brecOn Backpack",
                rightDepths: [0, 1, 2, 3],
                rightNote: "Packs ALL earlier steps 0..n so deep patterns like n+2 work cleanly!"
              },
              interactiveStep: 1
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Check that fib 6 = 13 computes cleanly by rfl even though it looks 2 steps back!",
            durationMs: 2800,
            highlightCode:
              "example : fib 6 = 13 := rfl",
            leanCheck:
              "def fibB3 : Nat → Nat | 0 => 1 | 1 => 1 | n + 2 => fibB3 (n + 1) + fibB3 n\nexample : fibB3 6 = 13 := rfl",
            visual: {
              template: "balance-scale",
              title: "FIBONACCI DEFINITIONAL REDUCTION",
              leftPan: { label: "fib 6", expr: "fib 5 + fib 4" },
              rightPan: { label: "Value", expr: "13" },
              initialTilt: "left",
              steps: [
                { id: "fb1", buttonLabel: "Step back ×2", leftExpr: "8 + 5", rightExpr: "13", tilt: "left", rule: "brecOn lookup", note: "Reads fib 5 = 8 and fib 4 = 5." },
                { id: "fb2", buttonLabel: "Add", leftExpr: "13", rightExpr: "13", tilt: "balanced", rule: "rfl", note: "Both sides equal 13!" }
              ],
              stamp: "≡ 13"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Compile-Time Strong-Recursion Table (Zero Runtime Memo Overhead!)",
        takeaway:
          "Lean uses Nat.below / Nat.brecOn only in the logical kernel to prove deep patterns like `n + 2` terminate — compiled native code still executes ordinary direct recursion with zero tuple allocation!",
        analogy: {
          world: "Logical Memo Table (Erased at Native Codegen)",
          setting:
            "Think of Nat.below as a compile-time proof table of all smaller subproblems 0..n-1 verifying termination, while the native compiler emits clean direct code.",
          icon: "parcel",
          bridge: [
            { realLife: "Smaller-results proof table", inLean: "Nat.below C n", familiar: "Strong induction table" },
            { realLife: "Direct native calls", inLean: "Compiled fib(n)", familiar: "Normal runtime recursion" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Two Worlds",
            caption:
              "Inspect the separation between kernel verification (`Nat.brecOn`) and compiled execution (`#eval` / native C).",
            durationMs: 2900,
            highlightCode:
              "def tribonacci : Nat → Nat\n  | 0 => 0 | 1 => 1 | 2 => 1\n  | n + 3 => tribonacci (n+2) + tribonacci (n+1) + tribonacci n",
            leanCheck:
              "def tribO1 : Nat → Nat | 0 => 0 | 1 => 1 | 2 => 1 | n + 3 => tribO1 (n+2) + tribO1 (n+1) + tribO1 n\nexample : tribO1 5 = 7 := rfl",
            funTip:
              "Works for ANY fixed lookback (`n + 2`, `n + 3`, nested list patterns `x :: y :: xs`) automatically!",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "KERNEL PROOF vs RUNTIME CODE",
              subtitle: "How Lean compiles fib (n + 2)",
              items: [
                { id: "ro1", label: "Kernel (Nat.brecOn)", detail: "Lowers n + 2 to pure Nat.rec via Nat.below tuple — keeps kernel tiny & sound!", badge: "Compile-time", active: true },
                { id: "ro2", label: "Compiler (IR/C)", detail: "Compiles your original recursive arms directly — zero Nat.below tuple allocated at runtime!", badge: "Fast runtime" }
              ],
              toggleA: "Kernel Proof",
              toggleB: "Runtime Speed"
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect what Nat.below stores for tribonacci at n = 3.",
            durationMs: 2800,
            highlightCode:
              "#check @Nat.below\n#check @Nat.brecOn",
            leanCheck:
              "#check @Nat.below\n#check @Nat.brecOn",
            visual: {
              template: "dependent-dial",
              title: "NAT.BELOW LOOKBACK DEPTH",
              signature: "Nat.below C n",
              inputParam: "n",
              cases: [
                { id: "oo1", inputValue: "n = 2", resultingType: "C 1 × C 0", sampleOutput: "2 prior answers", note: "Covers fib (n + 2).", role: "value", selected: true },
                { id: "oo2", inputValue: "n = 3", resultingType: "C 2 × C 1 × C 0", sampleOutput: "3 prior answers", note: "Covers tribonacci (n + 3)!", role: "proof" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. List Pairwise Recursion",
            caption:
              "Course-of-values (`List.brecOn`) ALSO works on lists when matching two elements at once (`a :: b :: rest`)!",
            durationMs: 2800,
            highlightCode:
              "def adjSum : List Nat → List Nat\n  | a :: b :: rest => (a + b) :: adjSum (b :: rest)\n  | _ => []",
            leanCheck:
              "def adjSumO3 : List Nat → List Nat | a :: b :: rest => (a + b) :: adjSumO3 (b :: rest) | _ => []\nexample : adjSumO3 [1, 2, 4] = [3, 6] := rfl",
            visual: {
              template: "balance-scale",
              title: "PAIRWISE LIST LOOKBACK",
              leftPan: { label: "adjSum", expr: "adjSum [1, 2, 4]" },
              rightPan: { label: "Output", expr: "[3, 6]" },
              initialTilt: "balanced",
              steps: [
                { id: "ob1", buttonLabel: "Reduce", leftExpr: "[1+2, 2+4] = [3, 6]", rightExpr: "[3, 6]", tilt: "balanced", rule: "List.brecOn", note: "Matching a :: b :: rest compiles automatically!" }
              ],
              stamp: "≡ [3, 6]"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Course-of-Values Recursion (Histomorphism) via Nat.below",
        takeaway:
          "Nat.below is the cofree comonad / histomorphism carrier over Nat: it builds a nested tuple of all previous results so Nat.brecOn justifies nested structural patterns purely from Nat.rec.",
        analogy: {
          world: "Histomorphism Cofree History Tuple",
          setting:
            "In recursion schemes, a catamorphism sees only `f (n)`, while a histomorphism hands you the entire annotated history `Cofree` (`Nat.below`) of all subterms!",
          icon: "parcel",
          bridge: [
            { realLife: "History tuple", inLean: "Nat.below C n", familiar: "Histomorphism / Cofree" },
            { realLife: "Course-of-values fold", inLean: "Nat.brecOn", familiar: "histo" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Histomorphism",
            caption:
              "Inspect the inductive definition of Nat.below: each successor prepends `C n` onto `Nat.below C n`.",
            durationMs: 2900,
            highlightCode:
              "-- Nat.below C 0 = PUnit\n-- Nat.below C (n+1) = PProd (C n) (Nat.below C n)",
            leanCheck:
              "example : Nat.below (motive := fun _ => Nat) 0 = PUnit := rfl",
            funTip:
              "Every inductive type automatically gets `.below` and `.brecOn` generated from its base `.rec`!",
            visual: {
              template: "dependent-dial",
              title: "COFREE HISTORY TUPLE (Nat.below)",
              signature: "Nat.below (motive := C) n",
              inputParam: "n",
              cases: [
                { id: "ff1", inputValue: "0", resultingType: "PUnit", sampleOutput: "⟨⟩", note: "Empty history at base.", role: "type", selected: true },
                { id: "ff2", inputValue: "n + 1", resultingType: "PProd (C n) (Nat.below C n)", sampleOutput: "⟨res n, rest⟩", note: "Nested right-associated history tuple!", role: "value" }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Test how `fib` extracts both `C (n+1)` and `C n` from `Nat.below`.",
            durationMs: 2800,
            highlightCode:
              "def fibHisto : Nat → Nat | 0 => 0 | 1 => 1 | n + 2 => fibHisto (n+1) + fibHisto n",
            leanCheck:
              "def fibHistoF2 : Nat → Nat | 0 => 0 | 1 => 1 | n + 2 => fibHistoF2 (n+1) + fibHistoF2 n\nexample : fibHistoF2 7 = 13 := rfl",
            visual: {
              template: "kitchen-assembly",
              mode: "stack-vs-bowl",
              title: "CATAMORPHISM vs HISTOMORPHISM",
              stations: [
                { id: "fh1", label: "Lookup 1", item: "below.1 (n+1)", status: "ok", note: "Reads immediate predecessor." },
                { id: "fh2", label: "Lookup 2", item: "below.2.1 (n)", status: "ok", note: "Reads grandparent predecessor!" }
              ],
              comparison: {
                leftLabel: "Nat.rec (cata)",
                leftDepths: [1, 1, 1],
                leftNote: "Sees depth-1 predecessor only.",
                rightLabel: "Nat.brecOn (histo)",
                rightDepths: [1, 2, 3],
                rightNote: "Sees arbitrary structural depth!"
              },
              interactiveStep: 0
            }
          },
          {
            id: "f3",
            stepBadge: "3. Purely Definitional",
            caption:
              "Verify that `brecOn` definitions still compute definitionally on concrete numerals.",
            durationMs: 2700,
            highlightCode:
              "example : fibHisto 6 = 8 := rfl",
            leanCheck:
              "def fibHistoF3 : Nat → Nat | 0 => 0 | 1 => 1 | n + 2 => fibHistoF3 (n+1) + fibHistoF3 n\nexample : fibHistoF3 6 = 8 := rfl",
            visual: {
              template: "balance-scale",
              title: "DEFINITIONAL HISTO REDUCTION",
              leftPan: { label: "fibHisto 6", expr: "fibHisto 6" },
              rightPan: { label: "8", expr: "8" },
              initialTilt: "balanced",
              steps: [
                { id: "fb1", buttonLabel: "ι-reduce", leftExpr: "8", rightExpr: "8", tilt: "balanced", rule: "rfl", note: "brecOn reduces via ordinary Nat.rec!" }
              ],
              stamp: "≡ 8"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Tiny Trusted Kernel: Why Lean Uses .brecOn Instead of Coq's Guard Checker",
        takeaway:
          "Instead of baking a complex syntactic Fixpoint guard checker into the kernel like Coq, Lean keeps the kernel minimal (only .rec!) and elaborates nested structural recursion into Nat.brecOn.",
        analogy: {
          world: "Minimal Kernel Philosophy (.rec Only + .brecOn Elaboration)",
          setting:
            "Coq's kernel must trust a subtle syntactic guard checker for `Fixpoint`. Lean's kernel only trusts primitive `.rec`, and the elaborator compiles deep structural recursion to `.brecOn`!",
          icon: "parcel",
          bridge: [
            { realLife: "Elaborator lowering", inLean: "Nat.brecOn (defined via Nat.rec)", familiar: "Coq Fixpoint guard checker" },
            { realLife: "Smaller TCB", inLean: "Kernel checks pure .rec", familiar: "Minimal trusted code base" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. TCB Architecture",
            caption:
              "Step behind the curtain to see how `def fib` elaborates to pure `Nat.rec` via `Nat.brecOn` with zero extra kernel primitives!",
            durationMs: 3000,
            highlightCode:
              "def fibKernel : Nat → Nat | 0 => 1 | 1 => 1 | n + 2 => fibKernel (n+1) + fibKernel n\n#print fibKernel",
            leanCheck:
              "def fibKernelP1 : Nat → Nat | 0 => 1 | 1 => 1 | n + 2 => fibKernelP1 (n+1) + fibKernelP1 n\nexample : fibKernelP1 4 = 5 := rfl",
            funTip:
              "Run `#print fib` in QED64 and you'll literally see `Nat.brecOn` inside the kernel term!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "SMALL KERNEL VIA .brecOn",
              scenes: [
                { id: "pk1", triggerLabel: "User Syntax", focusedExpr: "| n + 2 => fib (n+1) + fib n", contextItems: [{ name: "Ergonomics", value: "Natural nested patterns", visible: true, highlight: true }], goalOrResult: "Readable definition", note: "Looks just like Haskell/Agda." },
                { id: "pk2", triggerLabel: "Kernel Term", focusedExpr: "Nat.brecOn (using Nat.rec)", contextItems: [{ name: "TCB", value: "ZERO guard-checker bugs!", visible: true, highlight: true }], goalOrResult: "Pure primitive .rec", note: "Soundness relies ONLY on Nat.rec!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Compare the 3 recursion compilation backends Lean chooses automatically.",
            durationMs: 2900,
            highlightCode:
              "-- 1. Structural (.brecOn)  2. Well-founded (WellFounded.fix)  3. partial (unsafe)",
            leanCheck:
              "#check @Nat.brecOn\n#check @WellFounded.fix",
            visual: {
              template: "dependent-dial",
              title: "LEAN'S RECURSION COMPILERS",
              signature: "Elaboration strategy",
              inputParam: "Recursion Kind",
              cases: [
                { id: "pp1", inputValue: "Structural (n+2)", resultingType: ".brecOn", sampleOutput: "DefEq on closed terms", note: "Fast, reduces definitionally, zero proof obligations!", role: "proof", selected: true },
                { id: "pp2", inputValue: "Non-structural", resultingType: "WellFounded.fix", sampleOutput: "Uses termination_by", note: "Fallback when recursive args aren't subterms.", role: "type" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Strong Induction",
            caption:
              "Strong induction (`Nat.strongRecOn`) is the Prop cousin of `Nat.brecOn`, letting proofs invoke IH for ANY `m < n`.",
            durationMs: 2800,
            highlightCode:
              "theorem strong_demo (n : Nat) : n = n :=\n  Nat.strongRecOn n (fun _ _ => rfl)",
            leanCheck:
              "theorem strong_demoP3 (n : Nat) : n = n := Nat.strongRecOn n (fun _ _ => rfl)",
            visual: {
              template: "balance-scale",
              title: "STRONG INDUCTION = COURSE-OF-VALUES",
              leftPan: { label: "Data", expr: "Nat.brecOn" },
              rightPan: { label: "Proof", expr: "Nat.strongRecOn" },
              initialTilt: "balanced",
              steps: [
                { id: "pb1", buttonLabel: "Same idea", leftExpr: "All C k (k < n)", rightExpr: "∀ k < n, P k", tilt: "balanced", rule: "Course-of-values", note: "Both supply all strictly smaller results!" }
              ],
              stamp: "QED"
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #42 — Ch. 8: Induction & Recursion — Lexicographic Order & Ackermann
  // ===========================================================================
  {
    id: "tpil4-rec-lexicographic-ackermann",
    conceptTag: "Lexicographic WF (Ackermann)",
    summary:
      "Even when a second argument jumps UP (ack (m+1) 0 → ack m 1), a lexicographic pair measure (m, n) still shrinks like a digital countdown clock (3:00 → 2:59), proving termination!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Induction-and-Recursion/",
      sectionId: "well-founded-recursion-and-induction",
      quoteExact:
        "Ackermann's function can be defined directly, because it is justified by the well-foundedness of the lexicographic order on the natural numbers.",
      fallbackIndex: 16
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "The Digital Countdown Clock (Hours Drop Even When Minutes Jump!)",
        takeaway:
          "When a countdown timer flips from 3:00 to 2:59, the minutes jumped UP (0 → 59), yet the hours ticked DOWN (3 → 2) — so the clock is STILL guaranteed to hit 0:00! That's lexicographic termination!",
        analogy: {
          world: "Digital Countdown Clock (Hours : Minutes)",
          setting:
            "Watch a kitchen timer go from 2:00 → 1:59 → 1:58... Even when the right number leaps upward, as long as the left number drops by 1, the clock can NEVER run forever!",
          icon: "domino",
          bridge: [
            { realLife: "Left digit drops (hours)", inLean: "m + 1 → m (minutes can jump!)" },
            { realLife: "Left ties, right drops", inLean: "(m + 1, n + 1) → (m + 1, n)" },
            { realLife: "Clock pair measure", inLean: "termination_by (m, n)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Push the countdown dominoes! Notice (2, 0) → (1, 1): the second number jumped UP from 0 to 1, yet the FIRST number dropped 2 → 1 — just like 2:00 ticking down to 1:59!",
            durationMs: 3100,
            highlightCode:
              "def ack : Nat → Nat → Nat\n  | 0, y => y + 1\n  | x + 1, 0 => ack x 1\n  | x + 1, y + 1 => ack x (ack (x + 1) y)",
            leanCheck:
              "def ackB1 : Nat → Nat → Nat\n  | 0, y => y + 1\n  | x + 1, 0 => ackB1 x 1\n  | x + 1, y + 1 => ackB1 x (ackB1 (x + 1) y)\nexample : ackB1 2 1 = 5 := by simp [ackB1]",
            funTip:
              "Lean checks BOTH recursive calls in Ackermann automatically using the lexicographic pair (x, y) — you don't even need a manual proof!",
            visual: {
              template: "domino-chain",
              title: "COUNTDOWN CLOCK: (2, 0) → (0, 3)",
              baseLabel: "(0, y) stops!",
              stepRule: "Either x drops, OR x ties & y drops",
              dominoes: [
                { label: "(2, 0)", note: "Start", fallen: true },
                { label: "(1, 1)", note: "x drops! y↑", fallen: true },
                { label: "(1, 0)", note: "y drops!", fallen: true },
                { label: "(0, 1)", note: "x drops → 0!", highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true,
              customStatus: {
                pushed: "Every step ticks the (x, y) clock strictly down toward x = 0 — guaranteed to stop!",
                brokenBase: "Without a 0 stop rule, the clock would run past zero!",
                brokenStep: "If NEITHER x nor y dropped, the clock would freeze forever!"
              }
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Click each of Ackermann's 3 recursive calls on the dial to see WHY the clock strictly decreases in every single arm!",
            durationMs: 3000,
            highlightCode:
              "-- Arm 2: (x+1, 0) → (x, 1)       [x dropped!]\n-- Arm 3a: (x+1, y+1) → (x+1, y)  [y dropped!]\n-- Arm 3b: (x+1, y+1) → (x, big)  [x dropped!]",
            leanCheck:
              "def ackB2 : Nat → Nat → Nat\n  | 0, y => y + 1 | x + 1, 0 => ackB2 x 1 | x + 1, y + 1 => ackB2 x (ackB2 (x + 1) y)\nexample : ackB2 1 2 = 4 := by simp [ackB2]",
            visual: {
              template: "dependent-dial",
              title: "CHECK ALL 3 ACKERMANN CALLS",
              signature: "Compare (x, y) → (x', y')",
              inputParam: "Recursive Call",
              cases: [
                { id: "ak1", inputValue: "(x+1, 0) → (x, 1)", inputBadge: "Arm 2", resultingType: "Decreases ✓", sampleOutput: "x+1 > x", note: "1st number drops — 2nd number can safely jump to 1!", role: "value", selected: true },
                { id: "ak2", inputValue: "(x+1, y+1) → (x+1, y)", inputBadge: "Arm 3 inner", resultingType: "Decreases ✓", sampleOutput: "x ties, y+1 > y", note: "1st number ties, 2nd number drops by 1!", role: "type" },
                { id: "ak3", inputValue: "(x+1, y+1) → (x, huge)", inputBadge: "Arm 3 outer", resultingType: "Decreases ✓", sampleOutput: "x+1 > x", note: "Even if the inner call returns 9999, x still dropped!", role: "proof" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Watch ack 1 1 reduce cleanly to 3 on the scale!",
            durationMs: 2800,
            highlightCode:
              "example : ack 1 1 = 3 := rfl",
            leanCheck:
              "def ackB3 : Nat → Nat → Nat\n  | 0, y => y + 1 | x + 1, 0 => ackB3 x 1 | x + 1, y + 1 => ackB3 x (ackB3 (x + 1) y)\nexample : ackB3 1 1 = 3 := by simp [ackB3]",
            visual: {
              template: "balance-scale",
              title: "TRACE ack 1 1 = 3",
              leftPan: { label: "Ackermann", expr: "ack 1 1" },
              rightPan: { label: "Result", expr: "3" },
              initialTilt: "left",
              steps: [
                { id: "ab1", buttonLabel: "Arm 3", leftExpr: "ack 0 (ack 1 0)", rightExpr: "3", tilt: "left", rule: "Expand (1, 1)", note: "Inner ack 1 0 → ack 0 1 = 2." },
                { id: "ab2", buttonLabel: "Arm 1", leftExpr: "ack 0 2 = 3", rightExpr: "3", tilt: "balanced", rule: "rfl", note: "Terminates and equals 3!" }
              ],
              stamp: "≡ 3"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Multi-Variable Loop Termination Metrics (termination_by (m, n))",
        takeaway:
          "When nested loops or two-parameter recursion reset an inner counter while decrementing an outer counter, Lean's tuple metric `termination_by (m, n)` proves termination automatically via `omega`!",
        analogy: {
          world: "Nested Loop Tuple Variant (outer, inner)",
          setting:
            "Every nested `for (m = M; m >= 0; m--) for (n = N; n >= 0; n--)` resets `n` whenever `m` drops — a lexicographic pair `(m, n)` is the exact formal variant proving it can't infinite-loop!",
          icon: "domino",
          bridge: [
            { realLife: "Outer/inner loop counter", inLean: "termination_by (m, n)", familiar: "Lexicographic variant" },
            { realLife: "Auto inequality solver", inLean: "decreasing_by (omega)", familiar: "Static loop verifier" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Explicit Tuple Metric",
            caption:
              "You can write `termination_by (x, y)` explicitly on any multi-parameter recursive function — Lean checks lexicographic decrease automatically!",
            durationMs: 2900,
            highlightCode:
              "def ackExp (x y : Nat) : Nat :=\n  match x, y with\n  | 0, y => y + 1\n  | x + 1, 0 => ackExp x 1\n  | x + 1, y + 1 => ackExp x (ackExp (x + 1) y)\ntermination_by (x, y)",
            leanCheck:
              "def ackExpO1 (x y : Nat) : Nat :=\n  match x, y with\n  | 0, y => y + 1\n  | x + 1, 0 => ackExpO1 x 1\n  | x + 1, y + 1 => ackExpO1 x (ackExpO1 (x + 1) y)\ntermination_by (x, y)\nexample : ackExpO1 2 2 = 7 := by simp [ackExpO1]",
            funTip:
              "Tuple metrics even work for upward-counting loops: use `termination_by (arr.size - i)`!",
            visual: {
              template: "bouncer-gate",
              title: "TERMINATION METRIC CHECKER",
              gateRule: "Every recursive call must strictly decrease (x, y) in lexicographic order.",
              scannerLabel: "decreasing_tactic",
              visitors: [
                { id: "ov1", name: "(x, 1) < (x+1, 0)", badge: "x drops", pass: true, verdict: "DECREASES", reason: "First component strictly smaller." },
                { id: "ov2", name: "(x+1, y) < (x+1, y+1)", badge: "y drops", pass: true, verdict: "DECREASES", reason: "First equal, second strictly smaller." },
                { id: "ov3", name: "(x+1, y+2) vs (x+1, y+1)", badge: "y grows!", pass: false, verdict: "REJECTED", reason: "Neither component decreased — possible infinite loop!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Trace the tuple counter ticking down to zero.",
            durationMs: 2800,
            highlightCode:
              "example : ackExp 2 1 = 5 := rfl",
            leanCheck:
              "def ackExpO2 : Nat → Nat → Nat | 0, y => y + 1 | x + 1, 0 => ackExpO2 x 1 | x + 1, y + 1 => ackExpO2 x (ackExpO2 (x + 1) y)\nexample : ackExpO2 2 1 = 5 := by simp [ackExpO2]",
            visual: {
              template: "domino-chain",
              title: "LEXICOGRAPHIC TUPLE VARIANT",
              baseLabel: "x = 0 terminates",
              stepRule: "(x', y') <ₗₑₓ (x, y)",
              dominoes: [
                { label: "(2, 1)", note: "Start", fallen: true },
                { label: "(2, 0)", note: "y: 1→0", fallen: true },
                { label: "(1, 1)", note: "x: 2→1", fallen: true },
                { label: "(0, 2)", note: "Done!", highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          },
          {
            id: "o3",
            stepBadge: "3. Guaranteed Safe",
            caption:
              "Unlike C/Python where Ackermann can accidentally loop forever on a typo, Lean proves termination statically before running a single instruction.",
            durationMs: 2800,
            highlightCode:
              "example : ackExp 0 9 = 10 := rfl",
            leanCheck:
              "def ackExpO3 : Nat → Nat → Nat | 0, y => y + 1 | x + 1, 0 => ackExpO3 x 1 | x + 1, y + 1 => ackExpO3 x (ackExpO3 (x + 1) y)\nexample : ackExpO3 0 9 = 10 := by simp [ackExpO3]",
            visual: {
              template: "balance-scale",
              title: "STATIC TERMINATION VERIFIED",
              leftPan: { label: "ackExp 0 9", expr: "0 + 9 + 1" },
              rightPan: { label: "10", expr: "10" },
              initialTilt: "balanced",
              steps: [
                { id: "ob1", buttonLabel: "Base arm", leftExpr: "10", rightExpr: "10", tilt: "balanced", rule: "rfl", note: "Base case finishes immediately." }
              ],
              stamp: "Total ✓"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Type-Class Synthesized WellFoundedRelation (α × β) for Non-Primitive Recursion",
        takeaway:
          "Ackermann is famously NOT primitive recursive in a single argument, yet Lean proves it total automatically by synthesizing `WellFoundedRelation (Nat × Nat)` via `Prod.Lex`!",
        analogy: {
          world: "Product of Well-Founded Orders (ω × ω)",
          setting:
            "Just as ordinals up to ω² have no infinite descending chains, `Prod.Lex` pairs two well-founded relations so any nested recursion decreasing lexicographically is provably total.",
          icon: "domino",
          bridge: [
            { realLife: "Ordinal ω·m + n", inLean: "Prod.Lex (<) (<)", familiar: "Lexicographic WF order" },
            { realLife: "Auto WF lookup", inLean: "WellFoundedRelation (α × β)", familiar: "Type-class instance" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Beyond Nat.rec",
            caption:
              "Notice why Ackermann needs well-founded recursion: the outer call `ack x (ack (x+1) y)` passes an arbitrarily huge 2nd argument, yet `(x, big) <ₗₑₓ (x+1, y+1)`!",
            durationMs: 3000,
            highlightCode:
              "#check (inferInstance : WellFoundedRelation (Nat × Nat))",
            leanCheck:
              "#check (inferInstance : WellFoundedRelation (Nat × Nat))",
            funTip:
              "Because `WellFoundedRelation` chains over `Prod`, `(a, b, c)` automatically gives 3-tuple lexicographic termination (`ω³`) too!",
            visual: {
              template: "dependent-dial",
              title: "PROD.LEX ORDINAL ORDER (ω²)",
              signature: "Prod.Lex (· < ·) (· < ·)",
              inputParam: "Case",
              cases: [
                { id: "fl1", inputValue: "Prod.Lex.left", resultingType: "a' < a (any b'!)", sampleOutput: "(x, big) < (x+1, y+1)", note: "Left drop dominates any right growth.", role: "proof", selected: true },
                { id: "fl2", inputValue: "Prod.Lex.right", resultingType: "a' = a ∧ b' < b", sampleOutput: "(x+1, y) < (x+1, y+1)", note: "Tie on left, strict drop on right.", role: "value" }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Step through `Prod.Lex` justifying Ackermann's descent.",
            durationMs: 2800,
            highlightCode:
              "example (x y z : Nat) : Prod.Lex (· < ·) (· < ·) (x, z) (x + 1, y) :=\n  Prod.Lex.left z y (Nat.lt_succ_self x)",
            leanCheck:
              "example (x y z : Nat) : Prod.Lex (· < ·) (· < ·) (x, z) (x + 1, y) :=\n  Prod.Lex.left z y (Nat.lt_succ_self x)",
            visual: {
              template: "domino-chain",
              title: "WELL-FOUNDED DESCENT ON ω²",
              baseLabel: "(0, y) minimal in x",
              stepRule: "Prod.Lex.left / Prod.Lex.right",
              dominoes: [
                { label: "ω·2 + 0", note: "(2, 0)", fallen: true },
                { label: "ω·1 + 1", note: "Lex.left", fallen: true },
                { label: "ω·1 + 0", note: "Lex.right", fallen: true },
                { label: "ω·0 + 1", note: "Base!", highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          },
          {
            id: "f3",
            stepBadge: "3. Clean Evaluation",
            caption:
              "Verify Ackermann evaluates cleanly via `rfl` on small inputs.",
            durationMs: 2800,
            highlightCode:
              "example : ack 2 2 = 7 := rfl",
            leanCheck:
              "def ackF3 : Nat → Nat → Nat | 0, y => y + 1 | x + 1, 0 => ackF3 x 1 | x + 1, y + 1 => ackF3 x (ackF3 (x + 1) y)\nexample : ackF3 2 2 = 7 := by simp [ackF3]",
            visual: {
              template: "balance-scale",
              title: "ACKERMANN REDUCTION",
              leftPan: { label: "ack 2 2", expr: "ack 2 2" },
              rightPan: { label: "7", expr: "7" },
              initialTilt: "balanced",
              steps: [
                { id: "fb1", buttonLabel: "Compute", leftExpr: "7", rightExpr: "7", tilt: "balanced", rule: "rfl", note: "WF-compiled functions still reduce cleanly!" }
              ],
              stamp: "≡ 7"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Automatic Lexicographic WF Synthesis (vs Coq Program Fixpoint)",
        takeaway:
          "Lean infers lexicographic tuple measures (`termination_by (x, y)`) and discharges `Prod.Lex` obligations via `decreasing_tactic`, matching Coq `Equations`/`Program Fixpoint` with zero boilerplate.",
        analogy: {
          world: "Automated WellFounded.fix + Prod.Lex Elaboration",
          setting:
            "In Coq, defining Ackermann requires nested `Fixpoint` or `Equations` `wf` annotations; in Lean 4, the elaborator searches lexicographic tuples over arguments and proves `Prod.Lex` automatically.",
          icon: "domino",
          bridge: [
            { realLife: "Measure tuple", inLean: "termination_by (x, y)", familiar: "Coq Equations by wf" },
            { realLife: "Proof discharger", inLean: "decreasing_by / decreasing_tactic", familiar: "Obligation tactic" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Elaboration Pipeline",
            caption:
              "Step through how Lean compiles Ackermann to `WellFounded.fix` over `Prod.Lex`.",
            durationMs: 2900,
            highlightCode:
              "def ackP (x y : Nat) : Nat :=\n  match x, y with\n  | 0, y => y + 1 | x+1, 0 => ackP x 1 | x+1, y+1 => ackP x (ackP (x+1) y)\ntermination_by (x, y)\ndecreasing_by all_goals (simp_wf; omega)",
            leanCheck:
              "def ackPP1 (x y : Nat) : Nat :=\n  match x, y with\n  | 0, y => y + 1 | x+1, 0 => ackPP1 x 1 | x+1, y+1 => ackPP1 x (ackPP1 (x+1) y)\ntermination_by (x, y)\ndecreasing_by all_goals (simp_wf; omega)\nexample : ackPP1 1 2 = 4 := by simp [ackPP1]",
            funTip:
              "Notice `simp_wf` unfolds `WellFoundedRelation.rel` into concrete `Prod.Lex` arithmetic goals that `omega` solves instantly!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "WF OBLIGATION DISCHARGE",
              scenes: [
                { id: "ps1", triggerLabel: "termination_by (x,y)", focusedExpr: "3 recursive calls", contextItems: [{ name: "rel", value: "Prod.Lex (<) (<)", visible: true, highlight: true }], goalOrResult: "3 descent goals", note: "Translates recursive calls to WF proof obligations." },
                { id: "ps2", triggerLabel: "simp_wf; omega", focusedExpr: "x < x+1, y < y+1", contextItems: [{ name: "omega", value: "All 3 linear goals solved", visible: true, highlight: true }], goalOrResult: "0 goals — Accepted!", note: "Builds kernel WellFounded.fix term automatically." }
              ],
              initialScene: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect how `WellFounded.fix` relies solely on `Acc.rec` (singleton elimination from Prop to Type!).",
            durationMs: 2800,
            highlightCode:
              "#check @WellFounded.fix",
            leanCheck:
              "#check @WellFounded.fix",
            visual: {
              template: "bouncer-gate",
              title: "WELL-FOUNDED SOUNDNESS",
              gateRule: "WellFounded r = ∀ x, Acc r x (finite descent from every starting point).",
              scannerLabel: "WF Kernel",
              visitors: [
                { id: "pv1", name: "Prod.Lex (<) (<)", badge: "WellFounded ✓", pass: true, verdict: "SOUND", reason: "Proven well-founded from Nat.lt_wfRel." },
                { id: "pv2", name: "Int (<)", badge: "Not WF!", pass: false, verdict: "UNBOUNDED", reason: "0 > -1 > -2 > ... descends forever!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. Equational Theorem",
            caption:
              "Because `WellFounded.fix` doesn't unfold on symbolic variables, Lean generates equational lemmas so `rw [ack]` and `simp [ack]` still rewrite symbolically!",
            durationMs: 2800,
            highlightCode:
              "example (x : Nat) : ackP (x + 1) 0 = ackP x 1 := by rw [ackP]",
            leanCheck:
              "def ackPP3 : Nat → Nat → Nat | 0, y => y + 1 | x+1, 0 => ackPP3 x 1 | x+1, y+1 => ackPP3 x (ackPP3 (x+1) y)\nexample (x : Nat) : ackPP3 (x + 1) 0 = ackPP3 x 1 := by rw [ackPP3]",
            visual: {
              template: "balance-scale",
              title: "SYMBOLIC UNFOLDING VIA EQ LEMMA",
              leftPan: { label: "LHS", expr: "ack (x + 1) 0" },
              rightPan: { label: "RHS", expr: "ack x 1" },
              initialTilt: "left",
              steps: [
                { id: "pb1", buttonLabel: "rw [ack]", leftExpr: "ack x 1", rightExpr: "ack x 1", tilt: "balanced", rule: "ack.eq_2", note: "Unfolds symbolic WF call cleanly!" }
              ],
              stamp: "QED"
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #43 — Ch. 8: Induction & Recursion — Functional Induction (fun_induction)
  // ===========================================================================
  {
    id: "tpil4-rec-functional-induction",
    conceptTag: "Functional Induction",
    summary:
      "Lean automatically generates bespoke induction principles matching a recursive function's exact call structure — so `fun_induction f args` turns painful manual proofs into clean one-liners!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Induction-and-Recursion/",
      sectionId: "functional-induction",
      quoteExact:
        "Lean generates bespoke induction principles for recursive functions. These induction principles follow the recursive structure of the function's definition, rather than the structure of the datatype.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Tracing the Function's Own Footprints (fun_induction)",
        takeaway:
          "Instead of forcing a complex function onto plain 0, 1, 2 dominoes, `fun_induction` steps in the EXACT footprints your function already walked — handing you the exact cases and helper facts automatically!",
        analogy: {
          world: "Walking in the Function's Own Snow Footprints",
          setting:
            "Imagine trying to follow a hiker who leaps two rocks at a time (like Ackermann or `div`). Trying to step one inch at a time fights their path — `fun_induction` lets you step straight into their exact footprints!",
          icon: "quest",
          bridge: [
            { realLife: "Plain 1-inch steps", inLean: "induction n (datatype shape)" },
            { realLife: "Exact hiker footprints", inLean: "fun_induction f x y" },
            { realLife: "Ready-made helper facts", inLean: "ih for every recursive call" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Step through the quest! Watch `fun_induction ack x y` automatically split the proof into Ackermann's EXACT 3 arms and hand you BOTH recursive facts (`ih1` and `ih2`) on arm 3!",
            durationMs: 3100,
            highlightCode:
              "theorem ack_pos (x y : Nat) : 0 < ack x y := by\n  fun_induction ack x y <;> omega",
            leanCheck:
              "def ackFI1 : Nat → Nat → Nat | 0, y => y + 1 | x + 1, 0 => ackFI1 x 1 | x + 1, y + 1 => ackFI1 x (ackFI1 (x + 1) y)\ntheorem ack_posB1 (x y : Nat) : 0 < ackFI1 x y := by\n  fun_induction ackFI1 x y <;> omega",
            funTip:
              "One line (`fun_induction ack x y <;> omega`) proves `0 < ack x y` for ALL numbers — try doing that by hand with plain `induction`!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "WALKING IN ACKERMANN'S FOOTPRINTS",
              scenes: [
                { id: "fi1", triggerLabel: "Goal: 0 < ack x y", focusedExpr: "fun_induction ack x y", contextItems: [{ name: "x, y", value: "Nat", visible: true, highlight: true }], goalOrResult: "0 < ack x y", note: "Plain induction fights Ackermann's 2-argument jumps!" },
                { id: "fi2", triggerLabel: "3 Exact Cases", focusedExpr: "Arm 1, Arm 2 (ih), Arm 3 (ih1, ih2)", contextItems: [{ name: "case 1", value: "0 < y + 1", visible: true, highlight: true }, { name: "case 2", value: "ih : 0 < ack x 1", visible: true, highlight: true }, { name: "case 3", value: "ih2 : 0 < ack x (ack (x+1) y)", visible: true, highlight: true }], goalOrResult: "Exact match!", note: "Every case ALREADY unfolds ack and hands you the exact IH!" },
                { id: "fi3", triggerLabel: "<;> omega", focusedExpr: "All 3 cases solved!", contextItems: [{ name: "QED", value: "1-line proof!", visible: true, highlight: true }], goalOrResult: "0 goals — Proved!", note: "All 3 footprints close immediately!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Click nodes in the call tree to see how `fun_induction` mirrors a function's branches 1-for-1 (even for jumping recursion like `n - 2`!).",
            durationMs: 3000,
            highlightCode:
              "def half : Nat → Nat | 0 => 0 | 1 => 0 | n + 2 => half n + 1\ntheorem half_le (n : Nat) : half n ≤ n := by fun_induction half n <;> omega",
            leanCheck:
              "def halfB2 : Nat → Nat | 0 => 0 | 1 => 0 | n + 2 => halfB2 n + 1\ntheorem half_leB2 (n : Nat) : halfB2 n ≤ n := by fun_induction halfB2 n <;> omega",
            visual: {
              template: "inductive-tree",
              rootLabel: "half n (3 bespoke call footprints)",
              rootType: "fun_induction half n",
              probe: { label: "n + 2 branch", targetBranchIndex: 2 },
              branches: [
                { ctor: "n = 0", payload: "base case 1", result: "0 ≤ 0", role: "value" },
                { ctor: "n = 1", payload: "base case 2", result: "0 ≤ 1", role: "value" },
                { ctor: "n + 2", payload: "ih : half n ≤ n", result: "half n + 1 ≤ n + 2", active: true, role: "proof" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Need just the branches without recursion? `fun_cases` splits a function's `if`/`match` branches cleanly too!",
            durationMs: 2800,
            highlightCode:
              "def clamp10 (n : Nat) : Nat := if n ≤ 10 then n else 10\nexample (n : Nat) : clamp10 n ≤ 10 := by fun_cases clamp10 n <;> omega",
            leanCheck:
              "def clamp10B3 (n : Nat) : Nat := if n ≤ 10 then n else 10\nexample (n : Nat) : clamp10B3 n ≤ 10 := by fun_cases clamp10B3 n <;> omega",
            visual: {
              template: "balance-scale",
              title: "fun_cases SPLITS IF-BRANCHES",
              leftPan: { label: "clamp10 n", expr: "n (if ≤ 10) or 10" },
              rightPan: { label: "Bound", expr: "≤ 10" },
              initialTilt: "balanced",
              steps: [
                { id: "hb1", buttonLabel: "Branch 1", leftExpr: "n ≤ 10", rightExpr: "10", tilt: "balanced", rule: "h : n ≤ 10", note: "Then-branch gets hypothesis n ≤ 10." },
                { id: "hb2", buttonLabel: "Branch 2", leftExpr: "10 ≤ 10", rightExpr: "10", tilt: "balanced", rule: "omega", note: "Else-branch reduces to 10 ≤ 10!" }
              ],
              stamp: "QED"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Auto-Generated Proof Skeleton Matching Your Control-Flow Graph",
        takeaway:
          "`fun_induction` and `fun_cases` automatically synthesize a custom proof skeleton matching your function's exact `if`/`match` branches and recursive calls — including negated prior-branch guards!",
        analogy: {
          world: "Control-Flow-Graph Proof Skeleton Generator",
          setting:
            "Instead of manually mirroring every `if`/`else if`/`switch` branch in your proof, `fun_induction` reads your function's CFG and hands you every branch + guard + recursive postcondition!",
          icon: "quest",
          bridge: [
            { realLife: "CFG branch + recursion skeleton", inLean: "fun_induction f args", familiar: "CFG path verification" },
            { realLife: "Non-recursive branch split", inLean: "fun_cases f args", familiar: "Branch coverage split" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Branch Alignment",
            caption:
              "Watch `fun_induction` align the proof with a 3-branch conditional function automatically.",
            durationMs: 2900,
            highlightCode:
              "def stepDown (n : Nat) : Nat := if n < 2 then 0 else stepDown (n - 2)\nexample (n : Nat) : stepDown n = 0 := by fun_induction stepDown n <;> assumption",
            leanCheck:
              "def stepDownO1 (n : Nat) : Nat := if n < 2 then 0 else stepDownO1 (n - 2)\nexample (n : Nat) : stepDownO1 n = 0 := by fun_induction stepDownO1 n <;> first | rfl | assumption",
            funTip:
              "Whenever a function has `if`/`else`, `fun_induction` automatically puts `h : cond` in the then-case and `h : ¬cond` in the else-case!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "CFG-MATCHED PROOF SKELETON",
              scenes: [
                { id: "os1", triggerLabel: "fun_induction stepDown n", focusedExpr: "Mirrors if n < 2", contextItems: [{ name: "Branch 1", value: "n < 2 → 0 = 0", visible: true, highlight: true }, { name: "Branch 2", value: "¬(n<2), ih : stepDown (n-2) = 0", visible: true, highlight: true }], goalOrResult: "2 aligned goals", note: "Zero manual generalizing or `split` boilerplate!" },
                { id: "os2", triggerLabel: "Close both", focusedExpr: "rfl & exact ih", contextItems: [{ name: "Result", value: "Proved for ∀ n", visible: true, highlight: true }], goalOrResult: "QED", note: "Both CFG paths verified cleanly!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Compare datatype induction vs `fun_induction` on the dial.",
            durationMs: 2800,
            highlightCode:
              "example (x y : Nat) : y < ack x y := by fun_induction ack x y <;> omega",
            leanCheck:
              "def ackO2 : Nat → Nat → Nat | 0, y => y + 1 | x + 1, 0 => ackO2 x 1 | x + 1, y + 1 => ackO2 x (ackO2 (x + 1) y)\nexample (x y : Nat) : y < ackO2 x y := by fun_induction ackO2 x y <;> omega",
            visual: {
              template: "dependent-dial",
              title: "DATA INDUCTION vs FUN_INDUCTION",
              signature: "Proving y < ack x y",
              inputParam: "Tactic",
              cases: [
                { id: "od1", inputValue: "induction x", resultingType: "Manual generalize y!", sampleOutput: "10+ lines", note: "Must manually generalize y and unfold ack carefully.", role: "effect", selected: true },
                { id: "od2", inputValue: "fun_induction ack x y", resultingType: "1-liner!", sampleOutput: "<;> omega ✓", note: "Generates exact 3 Ackermann cases + nested IHs automatically!", role: "proof" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Non-Recursive Branching",
            caption:
              "Use `fun_cases` on non-recursive conditionals for instant case-by-case proofs.",
            durationMs: 2800,
            highlightCode:
              "def absDiff (a b : Nat) : Nat := if a ≤ b then b - a else a - b\nexample (a b : Nat) : absDiff a b = absDiff b a := by fun_cases absDiff a b <;> simp [absDiff] <;> omega",
            leanCheck:
              "def absDiffO3 (a b : Nat) : Nat := if a ≤ b then b - a else a - b\nexample (a b : Nat) : absDiffO3 a b = absDiffO3 b a := by fun_cases absDiffO3 a b <;> simp [absDiffO3] <;> omega",
            visual: {
              template: "balance-scale",
              title: "SYMMETRY VIA fun_cases",
              leftPan: { label: "LHS", expr: "absDiff a b" },
              rightPan: { label: "RHS", expr: "absDiff b a" },
              initialTilt: "balanced",
              steps: [
                { id: "ob1", buttonLabel: "Split & omega", leftExpr: "b - a / a - b", rightExpr: "b - a / a - b", tilt: "balanced", rule: "fun_cases + omega", note: "Both branches match identically." }
              ],
              stamp: "QED"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Auto-Derived Call-Graph Induction & Case-Splitting Principles",
        takeaway:
          "For every recursive function `f`, Lean lazily derives `f.induct` (and `f.fun_cases`) following the recursive call graph — handling nested calls, non-structural WF calls, and varying accumulators cleanly.",
        analogy: {
          world: "Call-Graph Induction Schema (f.induct)",
          setting:
            "Tail-recursive accumulators and nested calls (like `ack x (ack (x+1) y)`) notoriously break naive structural induction because accumulators change across calls — `fun_induction` tracks every changing argument automatically!",
          icon: "quest",
          bridge: [
            { realLife: "Call-graph induction", inLean: "fun_induction f args", familiar: "f.induct theorem" },
            { realLife: "Accumulator tracking", inLean: "Auto-generalized params", familiar: "No manual generalizing" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Accumulator Magic",
            caption:
              "Watch `fun_induction` prove a tail-recursive accumulator loop with ZERO manual `generalizing acc`!",
            durationMs: 3000,
            highlightCode:
              "def sumAcc : List Nat → Nat → Nat\n  | [], acc => acc | x :: xs, acc => sumAcc xs (acc + x)\ntheorem sumAcc_eq (xs : List Nat) (acc : Nat) :\n    sumAcc xs acc = acc + xs.sum := by\n  fun_induction sumAcc xs acc <;> simp_all [Nat.add_assoc]",
            leanCheck:
              "def sumAccF1 : List Nat → Nat → Nat | [], acc => acc | x :: xs, acc => sumAccF1 xs (acc + x)\ntheorem sumAcc_eqF1 (xs : List Nat) (acc : Nat) : sumAccF1 xs acc = acc + xs.sum := by\n  fun_induction sumAccF1 xs acc <;> simp_all [Nat.add_assoc]",
            funTip:
              "Notice we didn't even have to remember `generalizing acc` — `fun_induction sumAcc xs acc` instantiated `ih` directly at `acc + x`!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "TAIL-RECURSIVE ACCUMULATOR PROOF",
              scenes: [
                { id: "ff1", triggerLabel: "fun_induction sumAcc xs acc", focusedExpr: "Auto-instantiates acc + x!", contextItems: [{ name: "Base []", value: "acc = acc + 0", visible: true, highlight: true }, { name: "Step x::xs", value: "ih : sumAcc xs (acc+x) = (acc+x) + xs.sum", visible: true, highlight: true }], goalOrResult: "2 clean subgoals", note: "IH matches the exact recursive call `sumAcc xs (acc + x)`!" },
                { id: "ff2", triggerLabel: "simp_all [Nat.add_assoc]", focusedExpr: "Both close!", contextItems: [{ name: "QED", value: "Zero generalizing!", visible: true, highlight: true }], goalOrResult: "Proved!", note: "Proved in a single line!" }
              ],
              initialScene: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect the generated `sumAcc.induct` call-tree branches.",
            durationMs: 2800,
            highlightCode:
              "#check @sumAcc.induct",
            leanCheck:
              "def sumAccF2 : List Nat → Nat → Nat | [], acc => acc | x :: xs, acc => sumAccF2 xs (acc + x)\n#check @sumAccF2.induct",
            visual: {
              template: "inductive-tree",
              rootLabel: "sumAcc.induct (Tail-Call Graph)",
              rootType: "sumAcc xs acc",
              probe: { label: "x :: xs step", targetBranchIndex: 1 },
              branches: [
                { ctor: "[]", payload: "accumulator acc", result: "returns acc", role: "value" },
                { ctor: "x :: xs", payload: "ih at (xs, acc + x)", result: "auto-generalizes acc!", active: true, role: "proof" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Nested Calls Included",
            caption:
              "Even doubly-nested calls like `ack x (ack (x+1) y)` yield TWO IHs automatically.",
            durationMs: 2800,
            highlightCode:
              "example (x y : Nat) : x + y < ack x y := by fun_induction ack x y <;> omega",
            leanCheck:
              "def ackF3 : Nat → Nat → Nat | 0, y => y + 1 | x+1, 0 => ackF3 x 1 | x+1, y+1 => ackF3 x (ackF3 (x+1) y)\nexample (x y : Nat) : x + y < ackF3 x y := by fun_induction ackF3 x y <;> omega",
            visual: {
              template: "balance-scale",
              title: "NESTED CALLS → TWO IHS",
              leftPan: { label: "Lower Bound", expr: "x + y" },
              rightPan: { label: "Ackermann", expr: "< ack x y" },
              initialTilt: "balanced",
              steps: [
                { id: "fb1", buttonLabel: "fun_induction + omega", leftExpr: "x + y", rightExpr: "< ack x y ✓", tilt: "balanced", rule: "ih1 + ih2", note: "Both inner and outer IHs feed directly into omega!" }
              ],
              stamp: "QED"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Lean 4's Native f.induct (Isabelle induct rule: f.induct / Coq Equations funelim)",
        takeaway:
          "Lean 4.36 builds functional induction (`fun_induction`, `fun_cases`, `f.induct`) directly into `Init` — unifying Isabelle's `f.induct` and Coq `Equations`' `funelim` with zero external plugins.",
        analogy: {
          world: "Built-In Functional Induction Eliminator",
          setting:
            "Every `def` (structural OR well-founded!) automatically gets a sound `f.induct` theorem proved from its own termination witness (`.brecOn` or `WellFounded.fix`), ready for `fun_induction`!",
          icon: "quest",
          bridge: [
            { realLife: "Built-in funelim", inLean: "fun_induction f x y", familiar: "Isabelle f.induct / Coq funelim" },
            { realLife: "Case splitter", inLean: "fun_cases f x y", familiar: "Branch eliminator" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Proof of f.induct",
            caption:
              "Inspect how Lean derives `f.induct` cleanly in `Init` from the same WF/structural witness that proved `f` terminates — zero extra axioms!",
            durationMs: 2900,
            highlightCode:
              "def gcdStep (a b : Nat) : Nat :=\n  if h : b = 0 then a else gcdStep b (a % b)\ntermination_by b\n#check @gcdStep.induct",
            leanCheck:
              "def gcdStepP1 (a b : Nat) : Nat := if h : b = 0 then a else gcdStepP1 b (a % b)\ntermination_by b\ndecreasing_by exact Nat.mod_lt a (Nat.pos_of_ne_zero h)\n#check @gcdStepP1.induct",
            funTip:
              "Pass `with | case1 ... => ...` to `fun_induction` just like `induction`, or pipe straight into `<;> simp` / `<;> omega`!",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "WELL-FOUNDED GCD INDUCTION",
              scenes: [
                { id: "pg1", triggerLabel: "gcdStep.induct", focusedExpr: "b = 0 vs b ≠ 0 (ih at b, a%b)", contextItems: [{ name: "Case 1", value: "b = 0", visible: true, highlight: true }, { name: "Case 2", value: "b ≠ 0, ih : P b (a % b)", visible: true, highlight: true }], goalOrResult: "Exact Euclid induction!", note: "Derived automatically from `termination_by b`!" },
                { id: "pg2", triggerLabel: "Apply in proof", focusedExpr: "fun_induction gcdStep a b", contextItems: [{ name: "Soundness", value: "Zero extra axioms", visible: true, highlight: true }], goalOrResult: "Proved!", note: "Works identically for structural and WF definitions." }
              ],
              initialScene: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Compare `fun_induction` across structural, WF, and `if`-guard functions.",
            durationMs: 2800,
            highlightCode:
              "theorem gcdStep_pos (a b : Nat) (h : 0 < a ∨ 0 < b) : 0 < gcdStep a b := by\n  fun_induction gcdStep a b <;> omega",
            leanCheck:
              "def gcdStepP2 (a b : Nat) : Nat := if h : b = 0 then a else gcdStepP2 b (a % b)\ntermination_by b\ndecreasing_by exact Nat.mod_lt a (Nat.pos_of_ne_zero h)\ntheorem gcdStep_posP2 (a b : Nat) (h : 0 < a ∨ 0 < b) : 0 < gcdStepP2 a b := by\n  fun_induction gcdStepP2 a b <;> omega",
            visual: {
              template: "dependent-dial",
              title: "ONE TACTIC FOR ALL RECURSION KINDS",
              signature: "fun_induction f args",
              inputParam: "Function Kind",
              cases: [
                { id: "pp1", inputValue: "Structural (.brecOn)", resultingType: "Matches nested patterns", sampleOutput: "half_le ✓", note: "Automatically handles n + 2, a :: b :: xs.", role: "value", selected: true },
                { id: "pp2", inputValue: "Well-founded (WF)", resultingType: "Matches custom measures", sampleOutput: "gcdStep_pos ✓", note: "Reuse termination_by proof automatically!", role: "proof" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Clean Unfolding",
            caption:
              "Note that `fun_induction` automatically unfolds the target call `f args` in each branch — saving manual `rw [f]` steps too!",
            durationMs: 2800,
            highlightCode:
              "example (a : Nat) : gcdStep a 0 = a := by fun_cases gcdStep a 0 <;> simp_all",
            leanCheck:
              "def gcdStepP3 (a b : Nat) : Nat := if h : b = 0 then a else gcdStepP3 b (a % b)\ntermination_by b\ndecreasing_by exact Nat.mod_lt a (Nat.pos_of_ne_zero h)\nexample (a : Nat) : gcdStepP3 a 0 = a := by fun_cases gcdStepP3 a 0 <;> simp_all",
            visual: {
              template: "balance-scale",
              title: "AUTO-UNFOLDING IN EVERY CASE",
              leftPan: { label: "Target", expr: "gcdStep a 0" },
              rightPan: { label: "Reduced", expr: "a" },
              initialTilt: "balanced",
              steps: [
                { id: "pb1", buttonLabel: "fun_cases", leftExpr: "a", rightExpr: "a", tilt: "balanced", rule: "b = 0 branch", note: "Unfolds automatically on matching branch." }
              ],
              stamp: "QED"
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #44 — Ch. 8: Induction & Recursion — Mutual Recursion
  // ===========================================================================
  {
    id: "tpil4-rec-mutual-recursion",
    conceptTag: "Mutual Recursion",
    summary:
      "Inside a `mutual ... end` block, functions like `even` and `odd` can call each other freely — Lean compiles them into a single terminating function over a Sum type!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Induction-and-Recursion/",
      sectionId: "mutual-recursion",
      quoteExact:
        "Under the hood, this is compiled as a single recursive definition. The internally defined function takes, as argument, an element of a sum type",
      fallbackIndex: 1
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Two Relay Runners Passing One Shrinking Baton (even ↔ odd)",
        takeaway:
          "Even though `even` calls `odd` and `odd` calls `even`, Lean secretly puts BOTH runners on ONE relay track where the baton drops by 1 every handoff until it hits 0!",
        analogy: {
          world: "Two-Lane Relay Race Passing One Shrinking Baton",
          setting:
            "Picture runner Even and runner Odd tossing a countdown baton back and forth: Even 4 → Odd 3 → Even 2 → Odd 1 → Even 0 (finish!). Because the baton shrinks by 1 on every toss, they MUST reach the finish line!",
          icon: "domino",
          bridge: [
            { realLife: "Two runners calling each other", inLean: "mutual def even / def odd end" },
            { realLife: "Combined single relay track", inLean: "Sum Nat Nat (internal)" },
            { realLife: "Baton drops by 1 per handoff", inLean: "Guaranteed termination!" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Walk along the parallel relay belts! Start with `isEven 4`: it tosses 3 to `isOdd`, which tosses 2 back to `isEven`, until `isEven 0` crosses the finish line with `true`!",
            durationMs: 3000,
            highlightCode:
              "mutual\n  def isEven : Nat → Bool | 0 => true | n + 1 => isOdd n\n  def isOdd  : Nat → Bool | 0 => false | n + 1 => isEven n\nend",
            leanCheck:
              "mutual\n  def isEvenB1 : Nat → Bool | 0 => true | n + 1 => isOddB1 n\n  def isOddB1 : Nat → Bool | 0 => false | n + 1 => isEvenB1 n\nend\nexample : isEvenB1 4 = true := rfl\nexample : isOddB1 3 = true := rfl",
            funTip:
              "Wrap any two (or more!) mutually recursive definitions inside `mutual ... end` so they can see each other's names!",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "RELAY HANDOFF: EVEN ↔ ODD",
              stations: [
                { id: "mr1", label: "isEven 4", item: "→ isOdd 3", status: "ok", note: "Even hands baton 3 to Odd!" },
                { id: "mr2", label: "isOdd 3", item: "→ isEven 2", status: "ok", note: "Odd hands baton 2 back to Even!" },
                { id: "mr3", label: "isEven 0", item: "true ✓", status: "ok", note: "Baton hits 0 — finish line reached!" }
              ],
              interactiveStep: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Push the shrinking baton dominoes! Every handoff shrinks the number by 1, so `mutual` recursion can NEVER loop forever.",
            durationMs: 2900,
            highlightCode:
              "example : isEven 5 = false := rfl",
            leanCheck:
              "mutual\n  def isEvenB2 : Nat → Bool | 0 => true | n + 1 => isOddB2 n\n  def isOddB2 : Nat → Bool | 0 => false | n + 1 => isEvenB2 n\nend\nexample : isEvenB2 5 = false := rfl",
            visual: {
              template: "domino-chain",
              title: "SHRINKING BATON RELAY",
              baseLabel: "0 stops either runner!",
              stepRule: "Handoff shrinks n + 1 → n",
              dominoes: [
                { label: "Even 4", note: "Start", fallen: true },
                { label: "Odd 3", note: "n=3", fallen: true },
                { label: "Even 2", note: "n=2", fallen: true },
                { label: "Odd 1", note: "n=1", fallen: true },
                { label: "Even 0", note: "true!", highlight: true }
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
              "Peek behind the curtain! Lean merges `isEven` and `isOdd` into ONE internal function taking `Sum Nat Nat` (`inl n` = Even lane, `inr n` = Odd lane) so the kernel checks termination in one go!",
            durationMs: 3000,
            highlightCode:
              "-- Internal single function on Sum Nat Nat:\n-- inl (n+1) → inr n   |   inr (n+1) → inl n",
            leanCheck:
              "def combinedB3 : Nat ⊕ Nat → Bool\n  | .inl 0 => true | .inl (n + 1) => combinedB3 (.inr n)\n  | .inr 0 => false | .inr (n + 1) => combinedB3 (.inl n)\nexample : combinedB3 (.inl 4) = true := by simp [combinedB3]",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "HOW LEAN MERGES TWO RUNNERS INTO ONE",
              scenes: [
                { id: "mc1", triggerLabel: "What You Write", focusedExpr: "mutual def isEven / def isOdd", contextItems: [{ name: "isEven", value: "Nat → Bool", visible: true, highlight: true }, { name: "isOdd", value: "Nat → Bool", visible: true, highlight: true }], goalOrResult: "Clean 2-function API", note: "Each function reads naturally." },
                { id: "mc2", triggerLabel: "Under the Hood", focusedExpr: "1 function on Nat ⊕ Nat", contextItems: [{ name: "inl n", value: "Even lane", visible: true, highlight: true }, { name: "inr n", value: "Odd lane", visible: true, highlight: true }], goalOrResult: "1 WF termination check", note: "Unified tagged-union dispatcher proves totality!" }
              ],
              initialScene: 0
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Mutually Recursive AST Walkers Lowered Into One Tagged Dispatcher",
        takeaway:
          "Walking mutually recursive structures (like `evalExpr` ↔ `evalList`) goes inside `mutual ... end`, where Lean lowers them into a single verified tagged-union dispatcher.",
        analogy: {
          world: "Mutually Recursive Tree Walkers",
          setting:
            "Just like recursive-descent parsers (`parseExpr` calling `parseTerm` calling `parseExpr`) — except Lean verifies statically that the mutual cycle shrinks toward a base case!",
          icon: "domino",
          bridge: [
            { realLife: "Mutually calling methods", inLean: "mutual def f / def g end", familiar: "Recursive-descent methods" },
            { realLife: "Internal tagged union", inLean: "Sum domain lowering", familiar: "Single state dispatcher" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Mutual AST Eval",
            caption:
              "Walk a rose tree and its list of children using two clean mutual functions.",
            durationMs: 2900,
            highlightCode:
              "inductive Node | mk (v : Nat) (kids : List Node)\nmutual\n  def sumNode : Node → Nat | .mk v ks => v + sumList ks\n  def sumList : List Node → Nat | [] => 0 | k :: ks => sumNode k + sumList ks\nend",
            leanCheck:
              "inductive NodeO1 | mk (v : Nat) (kids : List NodeO1)\nmutual\n  def sumNodeO1 : NodeO1 → Nat | .mk v ks => v + sumListO1 ks\n  def sumListO1 : List NodeO1 → Nat | [] => 0 | k :: ks => sumNodeO1 k + sumListO1 ks\nend\nexample : sumNodeO1 (.mk 1 [.mk 2 [], .mk 3 []]) = 6 := rfl",
            funTip:
              "Use `mutual ... end` whenever you traverse nested inductives like `List Node` — Lean tracks sizes across BOTH functions automatically!",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "MUTUAL AST TRAVERSAL",
              stations: [
                { id: "om1", label: "sumNode", item: "1 + sumList [2, 3]", status: "ok", note: "Delegates children to sumList." },
                { id: "om2", label: "sumList", item: "sumNode 2 + sumNode 3", status: "ok", note: "Calls back into sumNode for each child." },
                { id: "om3", label: "Result", item: "1 + 2 + 3 = 6", status: "ok", note: "Both walkers terminate cleanly!" }
              ],
              interactiveStep: 0
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect how the compiler merges `sumNode` and `sumList` into one Sum-typed function.",
            durationMs: 2800,
            highlightCode:
              "-- Internal domain: Node ⊕ List Node (size strictly shrinks every call!)",
            leanCheck:
              "mutual\n  def evO2 : Nat → Bool | 0 => true | n+1 => odO2 n\n  def odO2 : Nat → Bool | 0 => false | n+1 => evO2 n\nend\nexample : evO2 6 = true := rfl",
            visual: {
              template: "dependent-dial",
              title: "SUM-TYPE DISPATCHER",
              signature: "Node ⊕ List Node → Nat",
              inputParam: "Lane",
              cases: [
                { id: "od1", inputValue: ".inl node", resultingType: "Runs sumNode", sampleOutput: "v + kids", note: "Unwraps node, strictly reducing sizeOf!", role: "value", selected: true },
                { id: "od2", inputValue: ".inr list", resultingType: "Runs sumList", sampleOutput: "head + tail", note: "Unwraps cons cell, strictly reducing sizeOf!", role: "type" }
              ]
            }
          },
          {
            id: "o3",
            stepBadge: "3. Guaranteed Termination",
            caption:
              "Confirm that mutual definitions still reduce cleanly by `rfl`.",
            durationMs: 2700,
            highlightCode:
              "example : sumNode (.mk 10 [.mk 5 []]) = 15 := rfl",
            leanCheck:
              "inductive NodeO3 | mk (v : Nat) (kids : List NodeO3)\nmutual\n  def sumNodeO3 : NodeO3 → Nat | .mk v ks => v + sumListO3 ks\n  def sumListO3 : List NodeO3 → Nat | [] => 0 | k :: ks => sumNodeO3 k + sumListO3 ks\nend\nexample : sumNodeO3 (.mk 10 [.mk 5 []]) = 15 := rfl",
            visual: {
              template: "balance-scale",
              title: "MUTUAL REDUCTION",
              leftPan: { label: "sumNode", expr: "10 + (5 + 0)" },
              rightPan: { label: "Result", expr: "15" },
              initialTilt: "balanced",
              steps: [
                { id: "ob1", buttonLabel: "Evaluate", leftExpr: "15", rightExpr: "15", tilt: "balanced", rule: "rfl", note: "Evaluates cleanly!" }
              ],
              stamp: "≡ 15"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Coproduct Lowering (`Sum`) & Equational Lemmas for `mutual def`",
        takeaway:
          "A `mutual` block compiles to a single well-founded function on the coproduct (`α ⊕ β`) of the input domains, then projects out each function along with clean equational lemmas for `simp`.",
        analogy: {
          world: "Coproduct-Domain Unification",
          setting:
            "Instead of adding mutual fixpoints to the kernel, Lean takes the coproduct `A ⊕ B` of the arguments, defines ONE recursive function, and exposes `f x := h (.inl x)` and `g y := h (.inr y)`!",
          icon: "domino",
          bridge: [
            { realLife: "Coproduct merging", inLean: "A ⊕ B → C", familiar: "OCaml let rec ... and ..." },
            { realLife: "Auto rewrite rules", inLean: "simp [even, odd]", familiar: "Equational lemmas" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Coproduct Trick",
            caption:
              "Compare the mutual definitions with their single `Nat ⊕ Nat` coproduct lowering.",
            durationMs: 2900,
            highlightCode:
              "mutual\n  def evenF : Nat → Bool | 0 => true | n + 1 => oddF n\n  def oddF  : Nat → Bool | 0 => false | n + 1 => evenF n\nend",
            leanCheck:
              "mutual\n  def evenFF1 : Nat → Bool | 0 => true | n + 1 => oddFF1 n\n  def oddFF1 : Nat → Bool | 0 => false | n + 1 => evenFF1 n\nend\nexample (n : Nat) : evenFF1 (n + 2) = evenFF1 n := by simp [evenFF1, oddFF1]",
            funTip:
              "Notice `simp [even, odd]` rewrites `even (n + 2)` → `odd (n + 1)` → `even n` cleanly via auto-generated equational lemmas!",
            visual: {
              template: "rewrite-lens",
              title: "MUTUAL SIMP STEPPING",
              goalBadge: "even (n + 2) = even n",
              steps: [
                { id: "fr1", actionLabel: "even.eq_2", ruleNote: "Unfolds even (n + 2).", beforeExpr: "", focusExpr: "odd (n + 1)", afterExpr: " = even n", status: "start", selected: true },
                { id: "fr2", actionLabel: "odd.eq_2", ruleNote: "Unfolds odd (n + 1) → even n!", beforeExpr: "", focusExpr: "even n = even n", afterExpr: " ✓", status: "proved" }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Walk the coproduct handoff chain `inl 4 → inr 3 → inl 2 → inr 1 → inl 0`.",
            durationMs: 2800,
            highlightCode:
              "example : evenF 4 = true := rfl",
            leanCheck:
              "mutual\n  def evenFF2 : Nat → Bool | 0 => true | n + 1 => oddFF2 n\n  def oddFF2 : Nat → Bool | 0 => false | n + 1 => evenFF2 n\nend\nexample : evenFF2 4 = true := rfl",
            visual: {
              template: "domino-chain",
              title: "COPRODUCT DESCENT ON Nat ⊕ Nat",
              baseLabel: "inl 0 / inr 0",
              stepRule: "sizeOf strictly drops on each flip",
              dominoes: [
                { label: "inl 4", note: "even 4", fallen: true },
                { label: "inr 3", note: "odd 3", fallen: true },
                { label: "inl 2", note: "even 2", fallen: true },
                { label: "inl 0", note: "true!", highlight: true }
              ],
              baseProved: true,
              stepProved: true,
              interactive: true
            }
          },
          {
            id: "f3",
            stepBadge: "3. Custom Measures",
            caption:
              "When two mutual functions don't shrink on every call (e.g., `f n` calls `g n`), attach explicit `termination_by (n, 1)` vs `(n, 0)`!",
            durationMs: 2900,
            highlightCode:
              "mutual\n  def ping (n : Nat) : Nat := pong n\n  termination_by (n, 1)\n  def pong : Nat → Nat | 0 => 0 | n+1 => ping n\n  termination_by n => (n, 0)\nend",
            leanCheck:
              "mutual\n  def pingF3 (n : Nat) : Nat := pongF3 n\n  termination_by (n, 1)\n  def pongF3 : Nat → Nat | 0 => 0 | n + 1 => pingF3 n\n  termination_by n => (n, 0)\nend\nexample : pingF3 3 = 0 := by simp [pingF3, pongF3]",
            visual: {
              template: "balance-scale",
              title: "TIE-BREAKER MEASURE (n, 1) > (n, 0)",
              leftPan: { label: "ping n", expr: "(n, 1)" },
              rightPan: { label: "pong n", expr: "(n, 0)" },
              initialTilt: "left",
              steps: [
                { id: "fb1", buttonLabel: "ping → pong", leftExpr: "(n, 1) > (n, 0)", rightExpr: "Drops 2nd coord!", tilt: "left", rule: "Lex.right", note: "Even with same n, (n, 0) < (n, 1)!" },
                { id: "fb2", buttonLabel: "pong → ping", leftExpr: "(n+1, 0) > (n, 1)", rightExpr: "Drops 1st coord!", tilt: "balanced", rule: "Lex.left", note: "And n+1 → n strictly drops the 1st coord!" }
              ],
              stamp: "Total ✓"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Mutual Definitions & Mutual Theorems Without Kernel Mutual Fixpoints",
        takeaway:
          "Lean compiles BOTH `mutual def` AND `mutual theorem` into single well-founded/structural kernel definitions over a `Sum`/`PSum` domain — zero kernel extensions required!",
        analogy: {
          world: "PSum Domain Lowering for Both Data & Proofs",
          setting:
            "Unlike Coq's kernel `Fixpoint ... with ...`, Lean's kernel stays free of mutual fixpoint rules by elaborating mutual definitions AND mutual inductive theorems over `PSum`.",
          icon: "domino",
          bridge: [
            { realLife: "Mutual proof block", inLean: "mutual theorem ... end", familiar: "Coq Lemma ... with ..." },
            { realLife: "Kernel lowering", inLean: "Single WF / brecOn on PSum", familiar: "Zero extra kernel rules" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Mutual Theorems",
            caption:
              "Prove two interdependent propositions cleanly inside `mutual theorem ... end`!",
            durationMs: 3000,
            highlightCode:
              "mutual\n  def evP : Nat → Bool | 0 => true | n+1 => odP n\n  def odP : Nat → Bool | 0 => false | n+1 => evP n\nend\nmutual\n  theorem ev_not_od : ∀ n, evP n = !odP n | 0 => rfl | n+1 => by simp [evP, odP, od_not_ev n]\n  theorem od_not_ev : ∀ n, odP n = !evP n | 0 => rfl | n+1 => by simp [evP, odP, ev_not_od n]\nend",
            leanCheck:
              "mutual\n  def evPP1 : Nat → Bool | 0 => true | n + 1 => odPP1 n\n  def odPP1 : Nat → Bool | 0 => false | n + 1 => evPP1 n\nend\nmutual\n  theorem ev_not_odP1 : ∀ n, evPP1 n = !odPP1 n\n    | 0 => rfl\n    | n + 1 => by simp [evPP1, odPP1, od_not_evP1 n]\n  theorem od_not_evP1 : ∀ n, odPP1 n = !evPP1 n\n    | 0 => rfl\n    | n + 1 => by simp [evPP1, odPP1, ev_not_odP1 n]\nend",
            funTip:
              "Mutual theorems use the exact same decreasing-argument discipline as mutual defs — making simultaneous induction effortless!",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "MUTUAL INDUCTIVE THEOREMS",
              stations: [
                { id: "mp1", label: "ev_not_od (n+1)", item: "uses od_not_ev n", status: "ok", note: "Calls partner theorem on smaller n." },
                { id: "mp2", label: "od_not_ev (n+1)", item: "uses ev_not_od n", status: "ok", note: "Calls partner theorem on smaller n." },
                { id: "mp3", label: "Base 0", item: "rfl & rfl", status: "ok", note: "Both base cases close immediately." }
              ],
              interactiveStep: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Inspect how `mutual` compiles to a single `PSum`-indexed kernel term.",
            durationMs: 2800,
            highlightCode:
              "-- Kernel sees ONE well-founded recursion over PSum!",
            leanCheck:
              "example : PSum.inl (3 : Nat) = (PSum.inl 3 : PSum Nat Nat) := rfl",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "KERNEL PSUM COMPILATION",
              scenes: [
                { id: "ps1", triggerLabel: "Surface mutual", focusedExpr: "2 theorems calling each other", contextItems: [{ name: "ev_not_od", value: "calls od_not_ev", visible: true, highlight: true }, { name: "od_not_ev", value: "calls ev_not_od", visible: true, highlight: true }], goalOrResult: "Readable mutual proof", note: "Clean parallel proof statements." },
                { id: "ps2", triggerLabel: "Kernel term", focusedExpr: "1 WF proof on PSum", contextItems: [{ name: "TCB", value: "Zero mutual kernel rules", visible: true, highlight: true }], goalOrResult: "Minimal kernel!", note: "Same WellFounded.fix foundation." }
              ],
              initialScene: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. Equational Rewriting",
            caption:
              "Verify both mutual functions unfold cleanly in proofs.",
            durationMs: 2700,
            highlightCode:
              "example (n : Nat) : evP (n + 1) = odP n := rfl",
            leanCheck:
              "mutual\n  def evPP3 : Nat → Bool | 0 => true | n + 1 => odPP3 n\n  def odPP3 : Nat → Bool | 0 => false | n + 1 => evPP3 n\nend\nexample (n : Nat) : evPP3 (n + 1) = odPP3 n := rfl",
            visual: {
              template: "balance-scale",
              title: "MUTUAL DEFINITIONAL EQUATION",
              leftPan: { label: "LHS", expr: "ev (n + 1)" },
              rightPan: { label: "RHS", expr: "od n" },
              initialTilt: "balanced",
              steps: [
                { id: "pb1", buttonLabel: "DefEq", leftExpr: "od n", rightExpr: "od n", tilt: "balanced", rule: "rfl", note: "Holds definitionally!" }
              ],
              stamp: "≡ rfl"
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #45 — Ch. 8: Induction & Recursion — Dependent Pattern Matching
  // ===========================================================================
  {
    id: "tpil4-rec-dependent-pattern-matching",
    conceptTag: "Dependent Pattern Matching",
    summary:
      "Matching on an indexed type like `Vect α (n + 1)` automatically slams impossible branches (`nil`, length 0) shut — so `head` and `tail` need zero error handling and can never crash!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Induction-and-Recursion/",
      sectionId: "dependent-pattern-matching",
      quoteExact:
        "The difficulty in defining tail is to maintain the relationships between the indices. The hypothesis m = n + 1 in tailAux is used to communicate the relationship",
      fallbackIndex: 5
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Self-Locking Impossible Doors (Vect.tail Doesn't Need a nil Case!)",
        takeaway:
          "Ask for the tail of a non-empty (n + 1)-egg carton (`Vect α (n + 1)`): could it EVER be the empty 0-carton? IMPOSSIBLE (0 ≠ n + 1)! Lean locks that door automatically so `head` and `tail` can NEVER crash!",
        analogy: {
          world: "Self-Locking Impossible Doors on Egg Cartons",
          setting:
            "Picture two doors for a carton: Door 1 is 'Empty (0 eggs)' and Door 2 is 'At least 1 egg (n + 1)'. When your input type already guarantees `n + 1` eggs, Lean bolts Door 1 shut automatically — you ONLY write the `cons` case!",
          icon: "lock",
          bridge: [
            { realLife: "Non-empty carton guarantee", inLean: "Vect α (n + 1)" },
            { realLife: "Empty door bolted shut!", inLean: "0 = n + 1 impossible → no nil arm" },
            { realLife: "Crash-proof head & tail", inLean: "| .cons a as => as" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Try testing both carton shapes at the Non-Empty Door! Only `.cons a as` fits `Vect α (n + 1)` — `.nil` (size 0) is mathematically locked out!",
            durationMs: 3100,
            highlightCode:
              "def vtail : Vect α (n + 1) → Vect α n\n  | .cons _ as => as   -- NO nil case needed!",
            leanCheck:
              "inductive VectB1 (α : Type) : Nat → Type where\n  | nil : VectB1 α 0\n  | cons : α → VectB1 α n → VectB1 α (n + 1)\ndef vtailB1 : VectB1 α (n + 1) → VectB1 α n | .cons _ as => as\nexample : vtailB1 (.cons 1 (.cons 2 .nil)) = .cons 2 .nil := rfl",
            funTip:
              "Not only is the `nil` case omitted — if you tried to pass `.nil` to `vtail`, Lean refuses it BEFORE your code ever runs!",
            visual: {
              template: "bouncer-gate",
              title: "SELF-LOCKING IMPOSSIBLE DOOR",
              gateRule: "Input has length (n + 1): can a constructor of length 0 enter?",
              scannerLabel: "Index Lock",
              visitors: [
                { id: "dp1", name: ".cons a as", badge: "Length n + 1", pass: true, verdict: "DOOR OPEN", reason: "Matches (n + 1) — returns tail as of length n!" },
                { id: "dp2", name: ".nil", badge: "Length 0", pass: false, verdict: "DOOR BOLTED", reason: "0 ≠ n + 1! Lean deletes this branch automatically!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Try fitting pairs of cartons into `vadd` (adding two vectors element-by-element)! Because BOTH share the exact same count `n`, mismatched `(nil, cons)` cases are ALSO locked shut automatically!",
            durationMs: 3000,
            highlightCode:
              "def vadd : {n : Nat} → Vect Nat n → Vect Nat n → Vect Nat n\n  | 0, .nil, .nil => .nil\n  | _ + 1, .cons a as, .cons b bs => .cons (a + b) (vadd as bs)",
            leanCheck:
              "inductive VectB2 (α : Type) : Nat → Type where\n  | nil : VectB2 α 0\n  | cons : α → VectB2 α n → VectB2 α (n + 1)\ndef vaddB2 : {n : Nat} → VectB2 Nat n → VectB2 Nat n → VectB2 Nat n\n  | 0, .nil, .nil => .nil\n  | _ + 1, .cons a as, .cons b bs => .cons (a + b) (vaddB2 as bs)\nexample : vaddB2 (.cons 1 .nil) (.cons 4 .nil) = .cons 5 .nil := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "Matched-Size Pair",
              slotShape: "carton",
              slotType: "Vect n & Vect n",
              slotHint: "Both cartons share ONE count n!",
              role: "type",
              cartonSlots: ["carton A", "carton B"],
              pegs: [
                { id: "va1", label: "(.nil, .nil)", typeName: "n = 0", fits: true, reaction: "Both empty (0 = 0) → returns .nil!", selected: true },
                { id: "va2", label: "(.cons, .cons)", typeName: "n = k + 1", fits: true, reaction: "Both non-empty → adds heads & recurses!" },
                { id: "va3", label: "(.nil, .cons)", typeName: "0 ≠ k + 1", fits: false, reaction: "Locked out! Impossible when both have length n!" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Verify that `vhead` and `vtail` reconstruct the exact original vector with zero Option unwrapping!",
            durationMs: 2800,
            highlightCode:
              "example (v : Vect α (n + 1)) : Vect.cons (vhead v) (vtail v) = v := by\n  cases v; rfl",
            leanCheck:
              "inductive VectB3 (α : Type) : Nat → Type where\n  | nil : VectB3 α 0\n  | cons : α → VectB3 α n → VectB3 α (n + 1)\ndef vheadB3 : VectB3 α (n + 1) → α | .cons a _ => a\ndef vtailB3 : VectB3 α (n + 1) → VectB3 α n | .cons _ as => as\nexample (v : VectB3 Nat (n + 1)) : VectB3.cons (vheadB3 v) (vtailB3 v) = v := by cases v; rfl",
            visual: {
              template: "balance-scale",
              title: "ONLY ONE POSSIBLE CASE (.cons)",
              leftPan: { label: "Rebuilt", expr: "cons (vhead v) (vtail v)" },
              rightPan: { label: "Original", expr: "v" },
              initialTilt: "balanced",
              steps: [
                { id: "vb1", buttonLabel: "cases v; rfl", leftExpr: "cons a as", rightExpr: "cons a as", tilt: "balanced", rule: "nil impossible!", note: "`cases v` produces ONLY the `.cons` subgoal!" }
              ],
              stamp: "≡ rfl"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Mathematically Eliminating Dead switch Branches (No Runtime Checks!)",
        takeaway:
          "Dependent pattern matching proves impossible enum branches unreachable via index unification (`0 ≠ n + 1`), giving you crash-proof `head`/`tail`/`zip` with zero runtime bounds checks.",
        analogy: {
          world: "Compile-Time Dead-Branch Eliminator",
          setting:
            "Imagine `head()` on `NonEmptyArray<T>` where the compiler proves `length == 0` is mathematically impossible — so you don't even write an `if (empty) throw` branch!",
          icon: "lock",
          bridge: [
            { realLife: "Dead branch eliminated", inLean: "No .nil arm on Vect α (n+1)", familiar: "Impossible case pruned" },
            { realLife: "Crash-free indexing", inLean: "vhead : Vect α (n+1) → α", familiar: "Non-empty guarantee" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Zero Boilerplate",
            caption:
              "Compare raw manual `tailAux` equality plumbing with Lean's clean 1-line dependent `match`!",
            durationMs: 2900,
            highlightCode:
              "def vhead : Vect α (n + 1) → α | .cons a _ => a\ndef vtail : Vect α (n + 1) → Vect α n | .cons _ as => as",
            leanCheck:
              "inductive VectO1 (α : Type) : Nat → Type where\n  | nil : VectO1 α 0\n  | cons : α → VectO1 α n → VectO1 α (n + 1)\ndef vheadO1 : VectO1 α (n + 1) → α | .cons a _ => a\nexample : vheadO1 (.cons \"ok\" .nil) = \"ok\" := rfl",
            funTip:
              "Behind the scenes, Lean writes the equality-generalization (`m = n + 1`) and `Nat.noConfusion` proof for you automatically!",
            visual: {
              template: "mental-bridge",
              fromLang: "Manual Defensive Code",
              toLang: "Lean Dependent Match",
              fromCode: "if (v.length == 0) throw Error('unreachable');\nreturn v.slice(1);",
              toCode: "def vtail : Vect α (n + 1) → Vect α n\n  | .cons _ as => as -- 0 == n+1 eliminated!",
              mappings: [
                { fromTerm: "Runtime guard + throw", toTerm: "Index (n + 1)", note: "Verified statically at compile time", active: true },
                { fromTerm: "Dead empty branch", toTerm: "Auto-pruned by compiler", note: "Zero unreachable code!" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Test which vector constructors survive index unification against `n + 1`.",
            durationMs: 2800,
            highlightCode:
              "-- Unify index: nil has 0 (fails 0 = n+1); cons has k+1 (succeeds k = n!)",
            leanCheck:
              "example (n : Nat) (h : 0 = n + 1) : False := Nat.noConfusion h",
            visual: {
              template: "bouncer-gate",
              title: "INDEX UNIFICATION FILTER",
              gateRule: "Match constructor index against expected type index (n + 1).",
              scannerLabel: "Index Unifier",
              visitors: [
                { id: "ov1", name: ".cons a as", badge: "k + 1 = n + 1", pass: true, verdict: "k = n ✓", reason: "Injective succ refines k := n!" },
                { id: "ov2", name: ".nil", badge: "0 = n + 1", pass: false, verdict: "PRUNED", reason: "Disjoint constructors via Nat.noConfusion!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. Safe Zip",
            caption:
              "Zip two equal-length vectors cleanly without dropping elements or checking lengths at runtime.",
            durationMs: 2800,
            highlightCode:
              "def vzip : {n : Nat} → Vect α n → Vect β n → Vect (α × β) n\n  | 0, .nil, .nil => .nil\n  | _ + 1, .cons a as, .cons b bs => .cons (a, b) (vzip as bs)",
            leanCheck:
              "inductive VectO3 (α : Type) : Nat → Type where\n  | nil : VectO3 α 0\n  | cons : α → VectO3 α n → VectO3 α (n + 1)\ndef vzipO3 : {n : Nat} → VectO3 α n → VectO3 β n → VectO3 (α × β) n\n  | 0, .nil, .nil => .nil\n  | _ + 1, .cons a as, .cons b bs => .cons (a, b) (vzipO3 as bs)\nexample : vzipO3 (.cons 1 .nil) (.cons true .nil) = .cons (1, true) .nil := rfl",
            visual: {
              template: "balance-scale",
              title: "EQUAL-LENGTH ZIP",
              leftPan: { label: "vzip", expr: "vzip [1] [true]" },
              rightPan: { label: "Paired", expr: "[(1, true)]" },
              initialTilt: "balanced",
              steps: [
                { id: "ob1", buttonLabel: "Match both", leftExpr: "[(1, true)]", rightExpr: "[(1, true)]", tilt: "balanced", rule: "rfl", note: "Zero mismatched cases to handle!" }
              ],
              stamp: "Safe ✓"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Index Refinement Across Branches (Automating the Convoy Pattern)",
        takeaway:
          "Writing `tail` with raw `Vect.casesOn` requires generalizing `m = n + 1` and passing a convoy function; Lean's dependent pattern matcher automates all index refinement & `noConfusion` plumbing!",
        analogy: {
          world: "Automated Index-Refining GADT Matcher",
          setting:
            "Like Haskell GADT pattern matching refining type equalities inside branches, extended to arbitrary term indices (`0 ≠ n + 1`, `k + 1 = n + 1 ⇒ k = n`)!",
          icon: "lock",
          bridge: [
            { realLife: "Manual convoy + noConfusion", inLean: "tailAux (h : m = n + 1)", familiar: "Raw eliminator plumbing" },
            { realLife: "Automated refinement", inLean: "| .cons _ as => as", familiar: "Dependent match compiler" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Why Raw casesOn Fails",
            caption:
              "Inspect why naive `Vect.casesOn` gets stuck: its motive expects a free variable `m`, not `n + 1` — so you'd have to carry `h : m = n + 1` by hand!",
            durationMs: 3000,
            highlightCode:
              "def tailAux {m : Nat} (v : Vect α m) : m = n + 1 → Vect α n :=\n  Vect.casesOn v (fun h => nomatch h) (fun _ as h => by cases h; exact as)",
            leanCheck:
              "inductive VectF1 (α : Type) : Nat → Type where\n  | nil : VectF1 α 0\n  | cons : α → VectF1 α n → VectF1 α (n + 1)\ndef tailAuxF1 {α : Type} {n m : Nat} (v : VectF1 α m) : m = n + 1 → VectF1 α n :=\n  VectF1.casesOn (motive := fun m _ => m = n + 1 → VectF1 α n) v\n    (fun h => nomatch h) (fun _ as h => by injection h with h'; subst h'; exact as)\nexample : tailAuxF1 (.cons 7 .nil) rfl = .nil := rfl",
            funTip:
              "You never need to hand-write `tailAux` — Lean's dependent pattern matcher synthesizes that exact equality-refining term for you!",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "CONVOY PATTERN AUTOMATED",
              scenes: [
                { id: "fc1", triggerLabel: "Manual tailAux", focusedExpr: "Carry h : m = n + 1", contextItems: [{ name: "nil arm", value: "nomatch (0 = n+1)", visible: true, highlight: true }, { name: "cons arm", value: "injection h; subst; as", visible: true, highlight: true }], goalOrResult: "Verbose boilerplate", note: "Raw casesOn needs explicit equality plumbing." },
                { id: "fc2", triggerLabel: "Dependent match", focusedExpr: "| .cons _ as => as", contextItems: [{ name: "Compiler", value: "Synthesizes tailAux automatically!", visible: true, highlight: true }], goalOrResult: "1 clean line!", note: "Lean generates all equality & noConfusion steps." }
              ],
              initialScene: 0
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Test vector indexing with `Fin n` — dependent matching proves the index never goes out of bounds!",
            durationMs: 2900,
            highlightCode:
              "def vget : {n : Nat} → Vect α n → Fin n → α\n  | _ + 1, .cons a _, ⟨0, _⟩ => a\n  | _ + 1, .cons _ as, ⟨k + 1, h⟩ => vget as ⟨k, Nat.lt_of_succ_lt_succ h⟩",
            leanCheck:
              "inductive VectF2 (α : Type) : Nat → Type where\n  | nil : VectF2 α 0\n  | cons : α → VectF2 α n → VectF2 α (n + 1)\ndef vgetF2 : {n : Nat} → VectF2 α n → Fin n → α\n  | _ + 1, .cons a _, ⟨0, _⟩ => a\n  | _ + 1, .cons _ as, ⟨k + 1, h⟩ => vgetF2 as ⟨k, Nat.lt_of_succ_lt_succ h⟩\nexample : vgetF2 (.cons 10 (.cons 20 .nil)) ⟨1, by decide⟩ = 20 := rfl",
            visual: {
              template: "shape-sorter",
              slotTitle: "Total Vect Lookup",
              slotShape: "carton",
              slotType: "Vect α n → Fin n → α",
              slotHint: "Can n = 0 ever happen with a Fin 0?",
              role: "proof",
              cartonSlots: ["10", "20"],
              pegs: [
                { id: "fg1", label: "idx 1 on len 2", typeName: "Fin 2", fits: true, reaction: "Returns 20 safely!", selected: true },
                { id: "fg2", label: "idx on len 0", typeName: "Fin 0 (empty!)", fits: false, reaction: "Empty! No Fin 0 exists, so nil arm is auto-pruned!" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Clean Computation",
            caption:
              "Verify dependent `vtail` computes cleanly by `rfl` on concrete vectors.",
            durationMs: 2700,
            highlightCode:
              "example : vtail (.cons 1 (.cons 2 .nil)) = .cons 2 .nil := rfl",
            leanCheck:
              "inductive VectF3 (α : Type) : Nat → Type where\n  | nil : VectF3 α 0\n  | cons : α → VectF3 α n → VectF3 α (n + 1)\ndef vtailF3 : VectF3 α (n + 1) → VectF3 α n | .cons _ as => as\nexample : vtailF3 (.cons 1 (.cons 2 .nil)) = .cons 2 .nil := rfl",
            visual: {
              template: "balance-scale",
              title: "DEPENDENT MATCH REDUCES",
              leftPan: { label: "vtail", expr: "vtail [1, 2]" },
              rightPan: { label: "Tail", expr: "[2]" },
              initialTilt: "balanced",
              steps: [
                { id: "fb1", buttonLabel: "rfl", leftExpr: "[2]", rightExpr: "[2]", tilt: "balanced", rule: "DefEq", note: "Zero cast overhead on closed vectors!" }
              ],
              stamp: "≡ rfl"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Automating Coq's Convoy Pattern (Generalization + NoConfusion + K)",
        takeaway:
          "Lean's equation compiler automates Coq's notorious 'convoy pattern' (generalizing index expressions via `m = n + 1`, discharging impossible branches via `noConfusion`, and unifying indices via `Eq.rec`/K).",
        analogy: {
          world: "Convoy-Pattern Eliminator Compiler",
          setting:
            "In Coq, writing `Vector.tl` requires `match v in Vector _ m return m = S n -> Vector A n`. Lean 4's dependent pattern matcher performs the exact same index unification automatically!",
          icon: "lock",
          bridge: [
            { realLife: "Coq convoy pattern", inLean: "Synthesized automatically", familiar: "match ... in ... return ..." },
            { realLife: "Index unification", inLean: "Eq.noConfusion + K (in Prop)", familiar: "Agda / Coq Equations" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Equation Compiler Steps",
            caption:
              "Trace the 3 steps Lean's dependent pattern matcher executes behind `| .cons _ as => as`.",
            durationMs: 2900,
            highlightCode:
              "def vtailP : {n : Nat} → Vect α (n + 1) → Vect α n | _, .cons _ as => as",
            leanCheck:
              "inductive VectP1 (α : Type) : Nat → Type where\n  | nil : VectP1 α 0\n  | cons : α → VectP1 α n → VectP1 α (n + 1)\ndef vtailP1 : {n : Nat} → VectP1 α (n + 1) → VectP1 α n | _, .cons _ as => as\n#check @vtailP1",
            funTip:
              "Unlike Coq without UIP/K, Lean's proof-irrelevant `Eq : Prop` makes K definitional — so dependent pattern matching on `Vect` and `Eq` never gets blocked on K!",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "DEPENDENT MATCH COMPILATION",
              stations: [
                { id: "dp1", label: "1. Abstract", item: "m := n + 1, h : m = n+1", status: "ok", note: "Generalizes non-variable index n + 1." },
                { id: "dp2", label: "2. Split", item: "Vect.casesOn", status: "ok", note: "Splits nil (0 = n+1) and cons (k+1 = n+1)." },
                { id: "dp3", label: "3. Discharge", item: "noConfusion + subst", status: "ok", note: "Prunes nil and refines k := n automatically!" }
              ],
              interactiveStep: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Test how `cases` in tactic mode uses the exact same dependent unification!",
            durationMs: 2800,
            highlightCode:
              "example (v : Vect α 0) : v = .nil := by cases v; rfl",
            leanCheck:
              "inductive VectP2 (α : Type) : Nat → Type where\n  | nil : VectP2 α 0\n  | cons : α → VectP2 α n → VectP2 α (n + 1)\nexample (v : VectP2 Nat 0) : v = .nil := by cases v; rfl",
            visual: {
              template: "bouncer-gate",
              title: "DEPENDENT CASES ON VECT α 0",
              gateRule: "Match v : Vect α 0 — only length-0 constructors survive!",
              scannerLabel: "Dependent cases",
              visitors: [
                { id: "pv1", name: ".nil", badge: "0 = 0", pass: true, verdict: "SURVIVES", reason: "Proves .nil = .nil by rfl!" },
                { id: "pv2", name: ".cons a as", badge: "k + 1 = 0", pass: false, verdict: "PRUNED", reason: "k + 1 = 0 discharged automatically!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "p3",
            stepBadge: "3. Definitional Reduction",
            caption:
              "Confirm that the compiled `vtail` reduces definitionally on `.cons`.",
            durationMs: 2700,
            highlightCode:
              "example (a : α) (as : Vect α n) : vtail (.cons a as) = as := rfl",
            leanCheck:
              "inductive VectP3 (α : Type) : Nat → Type where\n  | nil : VectP3 α 0\n  | cons : α → VectP3 α n → VectP3 α (n + 1)\ndef vtailP3 : {n : Nat} → VectP3 α (n + 1) → VectP3 α n | _, .cons _ as => as\nexample (a : Nat) (as : VectP3 Nat n) : vtailP3 (.cons a as) = as := rfl",
            visual: {
              template: "balance-scale",
              title: "SYMBOLIC DEFINITIONAL REDUCTION",
              leftPan: { label: "LHS", expr: "vtail (.cons a as)" },
              rightPan: { label: "RHS", expr: "as" },
              initialTilt: "balanced",
              steps: [
                { id: "pb1", buttonLabel: "DefEq", leftExpr: "as", rightExpr: "as", tilt: "balanced", rule: "rfl", note: "Holds definitionally even for symbolic a, as!" }
              ],
              stamp: "≡ rfl"
            }
          }
        ]
      }
    }
  },

  // ===========================================================================
  // #46 — Ch. 8: Induction & Recursion — Inaccessible (Dot) Patterns .(t)
  // ===========================================================================
  {
    id: "tpil4-rec-inaccessible-patterns",
    conceptTag: "Inaccessible Patterns .(t)",
    summary:
      "When another pattern's type already forces an argument to be `f a`, an inaccessible dot pattern `.(f a)` (or `_`) tells Lean: don't match on `f a` — its value is already locked in!",
    defaultPersona: "beginner",
    anchor: {
      book: "tpil4",
      pagePath: "Induction-and-Recursion/",
      sectionId: "inaccessible-patterns",
      quoteExact:
        "Sometimes an argument in a dependent matching pattern is not essential to the definition, but nonetheless has to be included to specialize the type of the expression appropriately.",
      fallbackIndex: 0
    },
    variants: {
      beginner: {
        kind: "scene",
        title: "Auto-Filled Lock-Step Shadows (.(f a) = Already Forced!)",
        takeaway:
          "If you hold a photo `imf a` proving 'b came from f a', then `b` MUST already equal `f a`! Writing `.(f a)` tells Lean: 'Don't try to match `f a` — it's an automatic shadow locked in by `imf a`!'",
        analogy: {
          world: "Auto-Filled Receipt Shadow (Locked by the Proof Ticket)",
          setting:
            "Imagine a dry-cleaning claim ticket stamped 'This bag holds shirt #a'. Once you inspect the ticket (`imf a`), you don't need to guess what's in the bag — the label `.(f a)` is automatically locked in!",
          icon: "lens",
          bridge: [
            { realLife: "Proof ticket naming the source", inLean: "ImageOf.imf a : ImageOf f (f a)" },
            { realLife: "Locked-in shadow label", inLean: ".(f a) (inaccessible pattern)" },
            { realLife: "Shortcut for shadow", inLean: "_ (Lean infers .(f a)!)" }
          ]
        },
        steps: [
          {
            id: "b1",
            stepBadge: "1. Everyday Picture",
            caption:
              "Turn the dial! Normally you can't pattern-match on a function call `f a` — EXCEPT when a partner proof (`imf a`) ALREADY guarantees the argument equals `f a`! Wrapping it in `.(f a)` marks it as forced!",
            durationMs: 3100,
            highlightCode:
              "inductive ImageOf {α β : Type} (f : α → β) : β → Type where\n  | imf : (a : α) → ImageOf f (f a)\ndef inverse {f : α → β} : (b : β) → ImageOf f b → α\n  | .(f a), .imf a => a",
            leanCheck:
              "inductive ImageOfB1 {α β : Type} (f : α → β) : β → Type where\n  | imf : (a : α) → ImageOfB1 f (f a)\ndef inverseB1 {α β : Type} {f : α → β} : (b : β) → ImageOfB1 f b → α\n  | .(f a), .imf a => a\nexample : inverseB1 6 (ImageOfB1.imf (f := (· * 2)) 3) = 3 := rfl",
            funTip:
              "You can even write `| _, .imf a => a` — Lean fills in `.(f a)` for you automatically, while `.(f a)` serves as crystal-clear documentation!",
            visual: {
              template: "dependent-dial",
              title: "HOW .imf a LOCKS IN .(f a)",
              signature: "inverse : (b : β) → ImageOf f b → α",
              inputParam: "Match Pattern",
              cases: [
                { id: "ip1", inputValue: "| f a, .imf a", inputBadge: "Error!", resultingType: "Cannot match function f!", sampleOutput: "Invalid pattern", note: "A function call f a isn't a constructor you can split on!", role: "effect", selected: true },
                { id: "ip2", inputValue: "| .(f a), .imf a", inputBadge: "Forced ✓", resultingType: "Valid! Returns a", sampleOutput: "inverse 6 (imf 3) = 3", note: "The dot .(f a) says: already forced by .imf a — no split needed!", role: "proof" },
                { id: "ip3", inputValue: "| _, .imf a", inputBadge: "Shorthand ✓", resultingType: "Also valid!", sampleOutput: "Lean infers .(f a)", note: "Wildcard _ works too once .imf a locks b!", role: "value" }
              ]
            }
          },
          {
            id: "b2",
            stepBadge: "2. Play With It",
            caption:
              "Step through the rewrite lens to watch matching `.imf 3` specialize `b` straight into `.(double 3)` = `6`!",
            durationMs: 2900,
            highlightCode:
              "-- Given b = 6 and ticket (.imf 3 : ImageOf double 6):\n-- inverse 6 (.imf 3) immediately extracts 3!",
            leanCheck:
              "inductive ImageOfB2 {α β : Type} (f : α → β) : β → Type where\n  | imf : (a : α) → ImageOfB2 f (f a)\ndef inverseB2 {α β : Type} {f : α → β} : (b : β) → ImageOfB2 f b → α\n  | _, .imf a => a\nexample : inverseB2 10 (ImageOfB2.imf (f := (· + 7)) 3) = 3 := rfl",
            visual: {
              template: "rewrite-lens",
              title: "LOCK-STEP INDEX SPECIALIZATION",
              goalBadge: "Extract a from ImageOf f b",
              steps: [
                { id: "ir1", actionLabel: "Before match", ruleNote: "b is an unknown output of f.", beforeExpr: "inverse ", focusExpr: "b (.imf a)", afterExpr: "", status: "start", selected: true },
                { id: "ir2", actionLabel: "Match .imf a", ruleNote: "Type of .imf a forces b := .(f a)!", beforeExpr: "inverse ", focusExpr: ".(f a) (.imf a) = a", afterExpr: " ✓", status: "proved" }
              ]
            }
          },
          {
            id: "b3",
            stepBadge: "3. In Lean 4",
            caption:
              "Check another classic use: in `vadd`, matching `.cons a as` ALREADY forces the length `n` to be `.(_ + 1)` — skipping any redundant match on `n`!",
            durationMs: 2900,
            highlightCode:
              "def vaddDot : {n : Nat} → Vect Nat n → Vect Nat n → Vect Nat n\n  | .(0), .nil, .nil => .nil\n  | .(_ + 1), .cons a as, .cons b bs => .cons (a + b) (vaddDot as bs)",
            leanCheck:
              "inductive VectB3 (α : Type) : Nat → Type where\n  | nil : VectB3 α 0\n  | cons : α → VectB3 α n → VectB3 α (n + 1)\ndef vaddDotB3 : {n : Nat} → VectB3 Nat n → VectB3 Nat n → VectB3 Nat n\n  | .(0), .nil, .nil => .nil\n  | .(_ + 1), .cons a as, .cons b bs => .cons (a + b) (vaddDotB3 as bs)\nexample : vaddDotB3 (.cons 2 .nil) (.cons 3 .nil) = .cons 5 .nil := rfl",
            visual: {
              template: "balance-scale",
              title: "SKIPPING REDUNDANT LENGTH MATCHES",
              leftPan: { label: "Vect Match", expr: ".cons a as" },
              rightPan: { label: "Forced Index", expr: ".(k + 1)" },
              initialTilt: "balanced",
              steps: [
                { id: "ib1", buttonLabel: "Auto-forced", leftExpr: ".cons forces k+1", rightExpr: "Zero extra check on n!", tilt: "balanced", rule: "Inaccessible pattern", note: "Matching the vector already determines n uniquely!" }
              ],
              stamp: "Forced ✓"
            }
          }
        ]
      },
      oop: {
        kind: "scene",
        title: "Read-Only Derived Parameters & Skipping Redundant Runtime Branches",
        takeaway:
          "An inaccessible pattern `.(expr)` marks a parameter whose value is already uniquely determined by another argument's type — avoiding both invalid non-constructor matches and redundant branching!",
        analogy: {
          world: "Derived Read-Only Parameter Determined by Proof Object",
          setting:
            "If you pass `(output, receipt)` where `receipt` already contains `input` and proves `output == f(input)`, you never need to re-inspect `output` at runtime — `.(f input)` documents the invariant cleanly.",
          icon: "lens",
          bridge: [
            { realLife: "Derived read-only param", inLean: ".(f a)", familiar: "Uniquely determined param" },
            { realLife: "Zero extra branch on n", inLean: "| .(0), .nil => ...", familiar: "Dead check eliminated" }
          ]
        },
        steps: [
          {
            id: "o1",
            stepBadge: "1. Skipping Redundant Checks",
            caption:
              "Notice how putting `{n : Nat}` after `:` lets you match `.(0)` and `.(_ + 1)` — documenting that the vector constructor itself drives the branch, not `n`!",
            durationMs: 2900,
            highlightCode:
              "def vmap {α β : Type} (g : α → β) : {n : Nat} → Vect α n → Vect β n\n  | .(0), .nil => .nil\n  | .(_ + 1), .cons a as => .cons (g a) (vmap g as)",
            leanCheck:
              "inductive VectO1 (α : Type) : Nat → Type where\n  | nil : VectO1 α 0\n  | cons : α → VectO1 α n → VectO1 α (n + 1)\ndef vmapO1 {α β : Type} (g : α → β) : {n : Nat} → VectO1 α n → VectO1 β n\n  | .(0), .nil => .nil\n  | .(_ + 1), .cons a as => .cons (g a) (vmapO1 g as)\nexample : vmapO1 (· + 1) (.cons 4 .nil) = .cons 5 .nil := rfl",
            funTip:
              "Parameters declared BEFORE `:` are fixed across arms; putting `{n : Nat}` AFTER `:` makes `n` an implicit match discriminant!",
            visual: {
              template: "dependent-dial",
              title: "BEFORE vs AFTER THE COLON",
              signature: "Where {n : Nat} is placed",
              inputParam: "Placement",
              cases: [
                { id: "oo1", inputValue: "Before : (fixed)", resultingType: "Cannot refine per arm", sampleOutput: "Fixed n", note: "Good for uniform type parameters like α, β.", role: "type", selected: true },
                { id: "oo2", inputValue: "After : (discriminant)", resultingType: "Refines to .(0) / .(_+1)", sampleOutput: "Flexible n!", note: "Allows each arm to specialize n automatically!", role: "value" }
              ]
            }
          },
          {
            id: "o2",
            stepBadge: "2. Play With It",
            caption:
              "Verify which non-constructor expressions are legal inside `.(...)`.",
            durationMs: 2800,
            highlightCode:
              "inductive Img (f : α → β) : β → Type | mk (a : α) : Img f (f a)\ndef inv {f : α → β} : (b : β) → Img f b → α | .(f a), .mk a => a",
            leanCheck:
              "inductive ImgO2 {α β : Type} (f : α → β) : β → Type | mk (a : α) : ImgO2 f (f a)\ndef invO2 {α β : Type} {f : α → β} : (b : β) → ImgO2 f b → α | .(f a), .mk a => a\nexample : invO2 9 (.mk (f := (· * 3)) 3) = 3 := rfl",
            visual: {
              template: "bouncer-gate",
              title: "INACCESSIBLE PATTERN CHECKER",
              gateRule: ".(expr) is valid iff index unification from another argument forces that exact expr!",
              scannerLabel: "Unifier",
              visitors: [
                { id: "ov1", name: "| .(f a), .mk a", badge: "Forced by .mk a", pass: true, verdict: "VALID", reason: "Img.mk a forces b = f a." },
                { id: "ov2", name: "| f a, .mk a", badge: "No dot!", pass: false, verdict: "SYNTAX ERR", reason: "Can't pattern-match on function application f a without .(…)!" }
              ],
              activeVisitor: 0
            }
          },
          {
            id: "o3",
            stepBadge: "3. Zero Runtime Cost",
            caption:
              "Confirm `inv` simply returns `a` directly with zero inspection of `b`.",
            durationMs: 2700,
            highlightCode:
              "example : inv 9 (.mk (f := (· * 3)) 3) = 3 := rfl",
            leanCheck:
              "inductive ImgO3 {α β : Type} (f : α → β) : β → Type | mk (a : α) : ImgO3 f (f a)\ndef invO3 {α β : Type} {f : α → β} : (b : β) → ImgO3 f b → α | .(f a), .mk a => a\nexample : invO3 9 (.mk (f := (· * 3)) 3) = 3 := rfl",
            visual: {
              template: "balance-scale",
              title: "DIRECT EXTRACTION",
              leftPan: { label: "inv", expr: "inv 9 (.mk 3)" },
              rightPan: { label: "Result", expr: "3" },
              initialTilt: "balanced",
              steps: [
                { id: "ob1", buttonLabel: "Evaluate", leftExpr: "3", rightExpr: "3", tilt: "balanced", rule: "rfl", note: "Extracts a directly!" }
              ],
              stamp: "≡ 3"
            }
          }
        ]
      },
      fp: {
        kind: "scene",
        title: "Forced (Dot) Patterns `.(t)`: Unification Without Case Splitting",
        takeaway:
          "Inaccessible patterns `.(t)` (Agda's dot patterns) let non-constructor expressions like `f a` appear in patterns whenever index unification from another pattern already forces them.",
        analogy: {
          world: "Unification-Forced Term Annotation",
          setting:
            "In standard FP, patterns can ONLY contain constructors and variables. With indexed families, matching a constructor can unify another argument with an arbitrary term `f a` — written `.(f a)`!",
          icon: "lens",
          bridge: [
            { realLife: "Forced non-ctor term", inLean: ".(f a)", familiar: "Agda dot pattern .t" },
            { realLife: "Omit forced term", inLean: "_", familiar: "Inferred dot pattern" }
          ]
        },
        steps: [
          {
            id: "f1",
            stepBadge: "1. Beyond Constructor Patterns",
            caption:
              "Compare constructor patterns (`0`, `n + 1`) with forced dot patterns `.(f a)` on the dial.",
            durationMs: 2900,
            highlightCode:
              "inductive ImageOf {α β : Type} (f : α → β) : β → Type | imf (a : α) : ImageOf f (f a)\ndef inv {f : α → β} : (b : β) → ImageOf f b → α | .(f a), .imf a => a",
            leanCheck:
              "inductive ImageOfF1 {α β : Type} (f : α → β) : β → Type | imf (a : α) : ImageOfF1 f (f a)\ndef invF1 {α β : Type} {f : α → β} : (b : β) → ImageOfF1 f b → α | .(f a), .imf a => a\nexample : invF1 5 (.imf (f := (· + 1)) 4) = 4 := rfl",
            funTip:
              "In Lean 4, `.(t)` is checked for definitional equality with the forced term — catching subtle index mistakes immediately!",
            visual: {
              template: "dependent-dial",
              title: "CONSTRUCTOR vs FORCED DOT PATTERNS",
              signature: "Pattern Syntax",
              inputParam: "Kind",
              cases: [
                { id: "ff1", inputValue: "Constructor (.cons a as)", resultingType: "Drives case split", sampleOutput: "Binds a, as", note: "Inspects tag and binds fresh pattern variables.", role: "value", selected: true },
                { id: "ff2", inputValue: "Inaccessible .(f a)", resultingType: "No case split!", sampleOutput: "Asserts b ≡ f a", note: "Arbitrary term forced by another pattern's index!", role: "proof" }
              ]
            }
          },
          {
            id: "f2",
            stepBadge: "2. Play With It",
            caption:
              "Watch `.(a)` appear in a classic equality match `| a, .(a), rfl => ...`!",
            durationMs: 2800,
            highlightCode:
              "def symmDot : (a b : α) → a = b → b = a\n  | a, .(a), rfl => rfl",
            leanCheck:
              "def symmDotF2 {α : Type} : (a b : α) → a = b → b = a | a, .(a), rfl => rfl\nexample : symmDotF2 1 1 rfl = rfl := rfl",
            visual: {
              template: "rewrite-lens",
              title: "EQUALITY FORCES SECOND ARG",
              goalBadge: "symmDot : b = a",
              steps: [
                { id: "fr1", actionLabel: "Match rfl", ruleNote: "rfl forces b to equal a!", beforeExpr: "| a, ", focusExpr: ".(a), rfl", afterExpr: " => rfl", status: "start", selected: true },
                { id: "fr2", actionLabel: "Goal specializes", ruleNote: "b = a becomes a = a!", beforeExpr: "Goal: ", focusExpr: "a = a", afterExpr: " := rfl ✓", status: "proved" }
              ]
            }
          },
          {
            id: "f3",
            stepBadge: "3. Clean Implicit Discriminants",
            caption:
              "Remember you can omit forced implicit indices completely when writing `| .nil => ...` if you don't need to name them.",
            durationMs: 2800,
            highlightCode:
              "def vlen : {n : Nat} → Vect α n → Nat | .(0), .nil => 0 | .(k + 1), .cons _ _ => k + 1",
            leanCheck:
              "inductive VectF3 (α : Type) : Nat → Type where\n  | nil : VectF3 α 0 | cons : α → VectF3 α n → VectF3 α (n + 1)\ndef vlenF3 : {n : Nat} → VectF3 α n → Nat | .(0), .nil => 0 | .(k + 1), @VectF3.cons _ k _ _ => k + 1\nexample : vlenF3 (.cons 1 (.cons 2 .nil)) = 2 := rfl",
            visual: {
              template: "balance-scale",
              title: "FORCED INDEX BINDING",
              leftPan: { label: "vlen", expr: "vlen [1, 2]" },
              rightPan: { label: "2", expr: "2" },
              initialTilt: "balanced",
              steps: [
                { id: "fb1", buttonLabel: "Evaluate", leftExpr: "2", rightExpr: "2", tilt: "balanced", rule: "rfl", note: "Index k+1 automatically specializes to 2!" }
              ],
              stamp: "≡ 2"
            }
          }
        ]
      },
      prover: {
        kind: "scene",
        title: "Agda/Epigram Forced Dot Patterns & Implicit Discriminants in Lean 4",
        takeaway:
          "Lean's `.(t)` directly mirrors Agda's inaccessible dot patterns (and Epigram's forced terms), verifying that index unification uniquely forces `t` without performing redundant case splits.",
        analogy: {
          world: "Agda Dot Patterns Inside Lean's Equation Compiler",
          setting:
            "Just as Agda writes `inv .(f a) (imf a) = a` to distinguish forced index terms from splitting patterns, Lean writes `| .(f a), .imf a => a` (or lets `_` infer the forced term automatically).",
          icon: "lens",
          bridge: [
            { realLife: "Agda dot pattern", inLean: ".(f a)", familiar: "Agda .(f a) / Epigram" },
            { realLife: "Implicit discriminant", inLean: ": {n : Nat} → ...", familiar: "Varied index after :" }
          ]
        },
        steps: [
          {
            id: "p1",
            stepBadge: "1. Agda Parity",
            caption:
              "Compare Agda's dot pattern syntax with Lean 4's `.(t)` — both verify definitional constraint satisfaction during unification.",
            durationMs: 2900,
            highlightCode:
              "inductive ImageOf {α β : Type} (f : α → β) : β → Type | imf (a : α) : ImageOf f (f a)\ndef inverse {f : α → β} : (b : β) → ImageOf f b → α | .(f a), .imf a => a",
            leanCheck:
              "inductive ImageOfP1 {α β : Type} (f : α → β) : β → Type | imf (a : α) : ImageOfP1 f (f a)\ndef inverseP1 {α β : Type} {f : α → β} : (b : β) → ImageOfP1 f b → α | .(f a), .imf a => a\nexample : inverseP1 8 (.imf (f := (· * 2)) 4) = 4 := rfl",
            funTip:
              "In Lean 4, you can also omit `.(...)` on simple non-linear constructor repeats or use `_` when you don't need explicit forced-term documentation.",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "UNIFICATION CONSTRAINT CHECK",
              scenes: [
                { id: "pp1", triggerLabel: "Match .imf a", focusedExpr: "Constraint: b =?= f a", contextItems: [{ name: "a", value: "α (bound)", visible: true, highlight: true }, { name: "b", value: "forced := f a", visible: true, highlight: true }], goalOrResult: "b unified with f a", note: "No case split performed on b." },
                { id: "pp2", triggerLabel: "Check .(f a)", focusedExpr: "f a ≡ f a ✓", contextItems: [{ name: "Return", value: "a : α", visible: true, highlight: true }], goalOrResult: "Accepted!", note: "Verifies your annotation matches the forced term." }
              ],
              initialScene: 0
            }
          },
          {
            id: "p2",
            stepBadge: "2. Play With It",
            caption:
              "Check how `Eq.refl` forces non-linear equality patterns cleanly.",
            durationMs: 2800,
            highlightCode:
              "def substDot {P : α → Prop} : (a b : α) → a = b → P a → P b\n  | a, .(a), rfl, pa => pa",
            leanCheck:
              "def substDotP2 {α : Type} {P : α → Prop} : (a b : α) → a = b → P a → P b | a, .(a), rfl, pa => pa\nexample : substDotP2 3 3 rfl (rfl : 3 = 3) = rfl := rfl",
            visual: {
              template: "dependent-dial",
              title: "DOT PATTERNS ON Eq",
              signature: "substDot : (a b : α) → a = b → P a → P b",
              inputParam: "Second Arg",
              cases: [
                { id: "pd1", inputValue: "| a, .(a), rfl, pa", resultingType: "Valid ✓", sampleOutput: "Returns pa", note: "Clearly documents that rfl unified b with a!", role: "proof", selected: true },
                { id: "pd2", inputValue: "| a, _, rfl, pa", resultingType: "Valid ✓", sampleOutput: "Inferred .(a)", note: "Wildcard shorthand inferred identically.", role: "value" }
              ]
            }
          },
          {
            id: "p3",
            stepBadge: "3. Reduced Term",
            caption:
              "Verify definitional equality on `inverse`.",
            durationMs: 2700,
            highlightCode:
              "example (a : α) : inverse (f a) (.imf a) = a := rfl",
            leanCheck:
              "inductive ImageOfP3 {α β : Type} (f : α → β) : β → Type | imf (a : α) : ImageOfP3 f (f a)\ndef inverseP3 {α β : Type} {f : α → β} : (b : β) → ImageOfP3 f b → α | .(f a), .imf a => a\nexample (f : Nat → Nat) (a : Nat) : inverseP3 (f a) (.imf a) = a := rfl",
            visual: {
              template: "balance-scale",
              title: "SYMBOLIC INVERSE IDENTITY",
              leftPan: { label: "LHS", expr: "inverse (f a) (.imf a)" },
              rightPan: { label: "RHS", expr: "a" },
              initialTilt: "balanced",
              steps: [
                { id: "pb1", buttonLabel: "DefEq", leftExpr: "a", rightExpr: "a", tilt: "balanced", rule: "rfl", note: "Holds definitionally for arbitrary f and a!" }
              ],
              stamp: "≡ rfl"
            }
          }
        ]
      }
    }
  }
];

