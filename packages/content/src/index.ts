import type { BookId, ParagraphExplanation } from "@lad/core";
import { BOOK_CATALOG, BOOK_PAGES } from "./books.js";
import { TPIL4_DTT_EXPLANATIONS } from "./tpil4-dependent-type-theory.js";
import { TPIL4_PROP_EXPLANATIONS } from "./tpil4-propositions-and-proofs.js";
import { TPIL4_ALL_CHAPTERS_EXPLANATIONS } from "./tpil4-all-chapters.js";
import { TPIL4_DENSE_CONCEPTS } from "./tpil4-dense-concepts.js";
import { TPIL4_DEEP_CH1_4 } from "./tpil4-deep-ch1-4.js";
import { TPIL4_DEEP_CH5_6 } from "./tpil4-deep-ch5-6.js";
import { TPIL4_DEEP_CH7_8 } from "./tpil4-deep-ch7-8.js";
import { TPIL4_DEEP_CH9_12 } from "./tpil4-deep-ch9-12.js";
import { FPIL_CH1_EXPLANATIONS } from "./fpil-getting-to-know.js";
import { FPIL_MONAD_EXPLANATIONS } from "./fpil-monads.js";
import { FPIL_ALL_CHAPTERS_EXPLANATIONS } from "./fpil-all-chapters.js";
import { FPIL_DENSE_CONCEPTS } from "./fpil-dense-concepts.js";
import { FPIL_DEEP_CH1_2 } from "./fpil-deep-ch1-2.js";
import { FPIL_DEEP_CH3 } from "./fpil-deep-ch3.js";
import { FPIL_DEEP_CH4_5 } from "./fpil-deep-ch4-5.js";
import { FPIL_DEEP_CH6_7 } from "./fpil-deep-ch6-7.js";
import { FPIL_DEEP_CH8 } from "./fpil-deep-ch8.js";

export { BOOK_CATALOG, BOOK_PAGES, type BookInfo } from "./books.js";
export { TPIL4_DTT_EXPLANATIONS } from "./tpil4-dependent-type-theory.js";
export { TPIL4_PROP_EXPLANATIONS } from "./tpil4-propositions-and-proofs.js";
export { TPIL4_ALL_CHAPTERS_EXPLANATIONS } from "./tpil4-all-chapters.js";
export { TPIL4_DENSE_CONCEPTS } from "./tpil4-dense-concepts.js";
export { TPIL4_DEEP_CH1_4 } from "./tpil4-deep-ch1-4.js";
export { TPIL4_DEEP_CH5_6 } from "./tpil4-deep-ch5-6.js";
export { TPIL4_DEEP_CH7_8 } from "./tpil4-deep-ch7-8.js";
export { TPIL4_DEEP_CH9_12 } from "./tpil4-deep-ch9-12.js";
export { FPIL_CH1_EXPLANATIONS } from "./fpil-getting-to-know.js";
export { FPIL_MONAD_EXPLANATIONS } from "./fpil-monads.js";
export { FPIL_ALL_CHAPTERS_EXPLANATIONS } from "./fpil-all-chapters.js";
export { FPIL_DENSE_CONCEPTS } from "./fpil-dense-concepts.js";
export { FPIL_DEEP_CH1_2 } from "./fpil-deep-ch1-2.js";
export { FPIL_DEEP_CH3 } from "./fpil-deep-ch3.js";
export { FPIL_DEEP_CH4_5 } from "./fpil-deep-ch4-5.js";
export { FPIL_DEEP_CH6_7 } from "./fpil-deep-ch6-7.js";
export { FPIL_DEEP_CH8 } from "./fpil-deep-ch8.js";

export const ALL_EXPLANATIONS: readonly ParagraphExplanation[] = [
  ...TPIL4_DTT_EXPLANATIONS,
  ...TPIL4_PROP_EXPLANATIONS,
  ...TPIL4_ALL_CHAPTERS_EXPLANATIONS,
  ...TPIL4_DENSE_CONCEPTS,
  ...TPIL4_DEEP_CH1_4,
  ...TPIL4_DEEP_CH5_6,
  ...TPIL4_DEEP_CH7_8,
  ...TPIL4_DEEP_CH9_12,
  ...FPIL_CH1_EXPLANATIONS,
  ...FPIL_MONAD_EXPLANATIONS,
  ...FPIL_ALL_CHAPTERS_EXPLANATIONS,
  ...FPIL_DENSE_CONCEPTS,
  ...FPIL_DEEP_CH1_2,
  ...FPIL_DEEP_CH3,
  ...FPIL_DEEP_CH4_5,
  ...FPIL_DEEP_CH6_7,
  ...FPIL_DEEP_CH8
];

export function getExplanationsForPage(
  book: BookId,
  pagePath: string
): ParagraphExplanation[] {
  const norm = pagePath.toLowerCase();
  return ALL_EXPLANATIONS.filter(
    (e) => e.anchor.book === book && e.anchor.pagePath.toLowerCase() === norm
  );
}

export function getExplanationCountsByPage(book: BookId): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const exp of ALL_EXPLANATIONS) {
    if (exp.anchor.book !== book) continue;
    const key = exp.anchor.pagePath.toLowerCase();
    counts[key] = (counts[key] ?? 0) + 1;
  }
  return counts;
}

export function getExplanationById(id: string): ParagraphExplanation | undefined {
  return ALL_EXPLANATIONS.find((e) => e.id === id);
}

export function getBookPageMeta(book: BookId, pagePath: string) {
  return BOOK_PAGES.find(
    (p) => p.book === book && p.pagePath.toLowerCase() === pagePath.toLowerCase()
  );
}

export function getBookInfo(book: BookId) {
  return BOOK_CATALOG[book];
}
