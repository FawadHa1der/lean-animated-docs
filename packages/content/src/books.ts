import type { BookId, BookPageMeta } from "@lad/core";

export interface BookInfo {
  book: BookId;
  title: string;
  shortTitle: string;
  subtitle: string;
  defaultPagePath: string;
  officialRootUrl: string;
  dedicatedSiteUrl: string;
  licenseName: string;
  licenseUrl: string;
  attribution: string;
}

export const BOOK_CATALOG: Record<BookId, BookInfo> = {
  tpil4: {
    book: "tpil4",
    title: "Theorem Proving in Lean 4",
    shortTitle: "TPIL4",
    subtitle: "Interactive Proofs, Dependent Types & Tactics",
    defaultPagePath: "Dependent-Type-Theory/",
    officialRootUrl: "https://leanprover.github.io/theorem_proving_in_lean4/",
    dedicatedSiteUrl: "https://tpil4-animated.pages.dev/",
    licenseName: "Apache License 2.0",
    licenseUrl:
      "https://github.com/leanprover/theorem_proving_in_lean4/blob/master/LICENSE",
    attribution:
      "Theorem Proving in Lean 4 by Jeremy Avigad, Leonardo de Moura, Soonho Kong, and Sebastian Ullrich (Apache 2.0)."
  },
  fpil: {
    book: "fpil",
    title: "Functional Programming in Lean",
    shortTitle: "FPIL",
    subtitle: "Pure Functions, Monads, Dependent Types & Performance",
    defaultPagePath: "Getting-to-Know-Lean/Evaluating-Expressions/",
    officialRootUrl: "https://lean-lang.org/functional_programming_in_lean/",
    dedicatedSiteUrl: "https://fpil-animated.pages.dev/",
    licenseName: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    attribution:
      "Functional Programming in Lean by David Thrane Christiansen (© Microsoft Corp. 2023 & Lean FRO, LLC 2023–2026, CC BY 4.0)."
  }
};

function makePage(
  book: BookId,
  pagePath: string,
  title: string,
  chapterLabel: string
): BookPageMeta {
  const info = BOOK_CATALOG[book];
  const cleanPath = pagePath === "/" ? "" : pagePath;
  return {
    book,
    pagePath,
    title,
    chapterLabel,
    officialUrl: `${info.officialRootUrl}${cleanPath}`,
    licenseName: info.licenseName,
    licenseUrl: info.licenseUrl,
    attribution: info.attribution
  };
}

export const BOOK_PAGES: readonly BookPageMeta[] = [
  /* ---------- TPIL4: All 12 Chapters ---------- */
  makePage("tpil4", "Introduction/", "1. Introduction", "TPIL4 · Ch. 1"),
  makePage("tpil4", "Dependent-Type-Theory/", "2. Dependent Type Theory", "TPIL4 · Ch. 2"),
  makePage("tpil4", "Propositions-and-Proofs/", "3. Propositions and Proofs", "TPIL4 · Ch. 3"),
  makePage("tpil4", "Quantifiers-and-Equality/", "4. Quantifiers and Equality", "TPIL4 · Ch. 4"),
  makePage("tpil4", "Tactics/", "5. Tactics", "TPIL4 · Ch. 5"),
  makePage("tpil4", "Interacting-with-Lean/", "6. Interacting with Lean", "TPIL4 · Ch. 6"),
  makePage("tpil4", "Inductive-Types/", "7. Inductive Types", "TPIL4 · Ch. 7"),
  makePage("tpil4", "Induction-and-Recursion/", "8. Induction and Recursion", "TPIL4 · Ch. 8"),
  makePage("tpil4", "Structures-and-Records/", "9. Structures and Records", "TPIL4 · Ch. 9"),
  makePage("tpil4", "Type-Classes/", "10. Type Classes", "TPIL4 · Ch. 10"),
  makePage("tpil4", "The-Conversion-Tactic-Mode/", "11. The Conversion Tactic Mode", "TPIL4 · Ch. 11"),
  makePage("tpil4", "Axioms-and-Computation/", "12. Axioms and Computation", "TPIL4 · Ch. 12"),

  /* ---------- FPIL: Every Chapter & Interlude ---------- */
  makePage("fpil", "Getting-to-Know-Lean/Evaluating-Expressions/", "1.1. Evaluating Expressions", "FPIL · Ch. 1.1"),
  makePage("fpil", "Getting-to-Know-Lean/Types/", "1.2. Types", "FPIL · Ch. 1.2"),
  makePage("fpil", "Getting-to-Know-Lean/Functions-and-Definitions/", "1.3. Functions and Definitions", "FPIL · Ch. 1.3"),
  makePage("fpil", "Getting-to-Know-Lean/Structures/", "1.4. Structures", "FPIL · Ch. 1.4"),
  makePage("fpil", "Getting-to-Know-Lean/Datatypes-and-Patterns/", "1.5. Datatypes and Patterns", "FPIL · Ch. 1.5"),
  makePage("fpil", "Getting-to-Know-Lean/Polymorphism/", "1.6. Polymorphism", "FPIL · Ch. 1.6"),
  makePage("fpil", "Hello___-World___/Step-By-Step/", "2.2. Step By Step", "FPIL · Ch. 2.2"),
  makePage("fpil", "Interlude___-Propositions___-Proofs___-and-Indexing/", "3. Interlude: Propositions, Proofs, and Indexing", "FPIL · Interlude 1"),
  makePage("fpil", "Overloading-and-Type-Classes/Positive-Numbers/", "4.1. Positive Numbers", "FPIL · Ch. 4.1"),
  makePage("fpil", "Monads/The-Monad-Type-Class/", "5.2. The Monad Type Class", "FPIL · Ch. 5.2"),
  makePage("fpil", "Monads/do--Notation-for-Monads/", "5.3. do-Notation for Monads", "FPIL · Ch. 5.3"),
  makePage("fpil", "Functors___-Applicative-Functors___-and-Monads/Applicative-Functors/", "6.2. Applicative Functors", "FPIL · Ch. 6.2"),
  makePage("fpil", "Monad-Transformers/A-Monad-Construction-Kit/", "7.2. A Monad Construction Kit", "FPIL · Ch. 7.2"),
  makePage("fpil", "Programming-with-Dependent-Types/Indexed-Families/", "8.1. Indexed Families", "FPIL · Ch. 8.1"),
  makePage("fpil", "Interlude___-Tactics___-Induction___-and-Proofs/", "9. Interlude: Tactics, Induction, and Proofs", "FPIL · Interlude 2"),
  makePage("fpil", "Programming___-Proving___-and-Performance/Tail-Recursion/", "10.1. Tail Recursion", "FPIL · Ch. 10.1")
] as const;
