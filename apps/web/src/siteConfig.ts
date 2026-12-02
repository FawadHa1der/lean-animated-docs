import type { BookId } from "@lad/core";
import { BOOK_CATALOG } from "@lad/content";

export type BookSiteMode = "all" | "tpil4" | "fpil";

const rawMode = (import.meta.env.VITE_BOOK_SITE ?? "all").toLowerCase();

export const SITE_MODE: BookSiteMode =
  rawMode === "tpil4" ? "tpil4" : rawMode === "fpil" ? "fpil" : "all";

export const DEFAULT_BOOK: BookId = SITE_MODE === "fpil" ? "fpil" : "tpil4";

export const IS_DEDICATED_SITE: boolean = SITE_MODE !== "all";

export function getSisterBookInfo(currentBook: BookId) {
  const other: BookId = currentBook === "tpil4" ? "fpil" : "tpil4";
  return BOOK_CATALOG[other];
}

export function getDedicatedUrlForBook(book: BookId): string {
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    // Preserve PR preview subdomains automatically (e.g. pr-3.tpil4-animated.pages.dev <-> pr-3.fpil-animated.pages.dev)
    const prMatch = host.match(/^(pr-\d+|preview-\d+)\.(tpil4-animated|fpil-animated|lean-animated-docs)\.pages\.dev$/i);
    if (prMatch) {
      const prefix = prMatch[1];
      const targetProj = book === "tpil4" ? "tpil4-animated" : "fpil-animated";
      return `https://${prefix}.${targetProj}.pages.dev/`;
    }
  }
  return BOOK_CATALOG[book].dedicatedSiteUrl;
}
