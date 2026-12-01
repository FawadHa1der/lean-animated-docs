import type { BookId, ParagraphExplanation } from "@lad/core";
import { BOOK_PAGES } from "./books.js";
import { TPIL4_DTT_EXPLANATIONS } from "./tpil4-dependent-type-theory.js";
import { TPIL4_PROP_EXPLANATIONS } from "./tpil4-propositions-and-proofs.js";
import { FPIL_CH1_EXPLANATIONS } from "./fpil-getting-to-know.js";
import { FPIL_MONAD_EXPLANATIONS } from "./fpil-monads.js";

export { BOOK_PAGES } from "./books.js";
export { TPIL4_DTT_EXPLANATIONS } from "./tpil4-dependent-type-theory.js";
export { TPIL4_PROP_EXPLANATIONS } from "./tpil4-propositions-and-proofs.js";
export { FPIL_CH1_EXPLANATIONS } from "./fpil-getting-to-know.js";
export { FPIL_MONAD_EXPLANATIONS } from "./fpil-monads.js";

export const ALL_EXPLANATIONS: readonly ParagraphExplanation[] = [
  ...TPIL4_DTT_EXPLANATIONS,
  ...TPIL4_PROP_EXPLANATIONS,
  ...FPIL_CH1_EXPLANATIONS,
  ...FPIL_MONAD_EXPLANATIONS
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

export function getExplanationById(id: string): ParagraphExplanation | undefined {
  return ALL_EXPLANATIONS.find((e) => e.id === id);
}

export function getBookPageMeta(book: BookId, pagePath: string) {
  return BOOK_PAGES.find(
    (p) => p.book === book && p.pagePath.toLowerCase() === pagePath.toLowerCase()
  );
}
