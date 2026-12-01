import type { BookPageMeta } from "@lad/core";

export const BOOK_PAGES: readonly BookPageMeta[] = [
  {
    book: "tpil4",
    pagePath: "Dependent-Type-Theory/",
    title: "2. Dependent Type Theory",
    chapterLabel: "TPIL4 · Ch. 2",
    officialUrl:
      "https://leanprover.github.io/theorem_proving_in_lean4/Dependent-Type-Theory/",
    licenseName: "Apache License 2.0",
    licenseUrl:
      "https://github.com/leanprover/theorem_proving_in_lean4/blob/master/LICENSE",
    attribution:
      "Theorem Proving in Lean 4 by Jeremy Avigad, Leonardo de Moura, Soonho Kong, and Sebastian Ullrich (Apache 2.0)."
  },
  {
    book: "tpil4",
    pagePath: "Propositions-and-Proofs/",
    title: "3. Propositions and Proofs",
    chapterLabel: "TPIL4 · Ch. 3",
    officialUrl:
      "https://leanprover.github.io/theorem_proving_in_lean4/Propositions-and-Proofs/",
    licenseName: "Apache License 2.0",
    licenseUrl:
      "https://github.com/leanprover/theorem_proving_in_lean4/blob/master/LICENSE",
    attribution:
      "Theorem Proving in Lean 4 by Jeremy Avigad, Leonardo de Moura, Soonho Kong, and Sebastian Ullrich (Apache 2.0)."
  },
  {
    book: "fpil",
    pagePath: "Getting-to-Know-Lean/Types/",
    title: "1.2. Types",
    chapterLabel: "FPIL · Ch. 1.2",
    officialUrl:
      "https://lean-lang.org/functional_programming_in_lean/Getting-to-Know-Lean/Types/",
    licenseName: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    attribution:
      "Functional Programming in Lean by David Thrane Christiansen (© Microsoft Corp. 2023 & Lean FRO, LLC 2023–2026, CC BY 4.0)."
  },
  {
    book: "fpil",
    pagePath: "Getting-to-Know-Lean/Functions-and-Definitions/",
    title: "1.3. Functions and Definitions",
    chapterLabel: "FPIL · Ch. 1.3",
    officialUrl:
      "https://lean-lang.org/functional_programming_in_lean/Getting-to-Know-Lean/Functions-and-Definitions/",
    licenseName: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    attribution:
      "Functional Programming in Lean by David Thrane Christiansen (© Microsoft Corp. 2023 & Lean FRO, LLC 2023–2026, CC BY 4.0)."
  },
  {
    book: "fpil",
    pagePath: "Monads/The-Monad-Type-Class/",
    title: "4.2. The Monad Type Class",
    chapterLabel: "FPIL · Ch. 4.2",
    officialUrl:
      "https://lean-lang.org/functional_programming_in_lean/Monads/The-Monad-Type-Class/",
    licenseName: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    attribution:
      "Functional Programming in Lean by David Thrane Christiansen (© Microsoft Corp. 2023 & Lean FRO, LLC 2023–2026, CC BY 4.0)."
  }
] as const;
