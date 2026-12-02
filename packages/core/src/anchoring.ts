import type {
  AnimationAsset,
  BookId,
  ParagraphExplanation,
  PersonaId
} from "./schema.js";

export type AnchorMatchQuality =
  | "exact-section"
  | "fuzzy-section"
  | "exact-page"
  | "fallback-index";

export interface ResolvedAnchor {
  explanation: ParagraphExplanation;
  element: HTMLElement;
  matchQuality: AnchorMatchQuality;
  score: number;
}

export interface VersoLocation {
  book: BookId;
  pagePath: string;
}

/**
 * Normalize paragraph prose for resilient cross-version matching.
 * Collapses whitespace, normalizes smart quotes/dashes/arrows, and strips Verso permalink icons.
 */
export function normalizeText(input: string): string {
  return input
    .replace(/\u00a0/g, " ")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[—–]/g, "-")
    .replace(/->/g, "→")
    .replace(/🔗/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function getBigrams(str: string): Map<string, number> {
  const counts = new Map<string, number>();
  for (let i = 0; i < str.length - 1; i += 1) {
    const bg = str.slice(i, i + 2);
    counts.set(bg, (counts.get(bg) ?? 0) + 1);
  }
  return counts;
}

/**
 * Sorensen-Dice bigram similarity coefficient in [0, 1].
 */
export function diceSimilarity(a: string, b: string): number {
  const na = normalizeText(a);
  const nb = normalizeText(b);
  if (!na.length || !nb.length) return 0;
  if (na === nb) return 1;
  if (na.length < 2 || nb.length < 2) return na === nb ? 1 : 0;

  const bigramsA = getBigrams(na);
  const bigramsB = getBigrams(nb);
  let overlap = 0;
  for (const [bg, countA] of bigramsA.entries()) {
    const countB = bigramsB.get(bg);
    if (countB) overlap += Math.min(countA, countB);
  }
  return (2 * overlap) / (na.length - 1 + (nb.length - 1));
}

/**
 * Detect whether a DOM pointer target lies inside a Verso interactive code tooltip token
 * or Tippy popup, so hover-intent animations yield cleanly to Lean's native type tooltips.
 */
export function isInsideVersoTooltipToken(target: EventTarget | null): boolean {
  if (!target || typeof target !== "object") return false;
  const maybeNode = target as Node;
  const el: Element | null =
    maybeNode.nodeType === 1
      ? (maybeNode as Element)
      : maybeNode.parentElement ?? null;
  if (!el || typeof el.closest !== "function") return false;
  return Boolean(
    el.closest(
      ".hl.lean, [data-verso-hover], .tippy-box, .permalink-widget, a"
    )
  );
}

/**
 * Detect official TPIL4 / FPIL Verso URLs (or local synced reader paths).
 */
export function detectVersoLocation(urlString: string): VersoLocation | null {
  let url: URL;
  try {
    url = new URL(urlString);
  } catch {
    return null;
  }

  const host = url.hostname.toLowerCase();
  const pathname = url.pathname;

  const normalizePage = (raw: string): string => {
    let cleaned = raw.replace(/^\/+/, "");
    if (cleaned.endsWith("index.html")) {
      cleaned = cleaned.slice(0, -"index.html".length);
    } else if (cleaned.endsWith(".html")) {
      cleaned = cleaned.slice(0, -".html".length) + "/";
    }
    if (cleaned && !cleaned.endsWith("/")) {
      cleaned += "/";
    }
    return cleaned || "Introduction/";
  };

  if (
    (host === "leanprover.github.io" || host === "lean-lang.org") &&
    pathname.startsWith("/theorem_proving_in_lean4/")
  ) {
    return {
      book: "tpil4",
      pagePath: normalizePage(pathname.slice("/theorem_proving_in_lean4/".length))
    };
  }

  if (
    (host === "lean-lang.org" || host === "leanprover.github.io") &&
    pathname.startsWith("/functional_programming_in_lean/")
  ) {
    return {
      book: "fpil",
      pagePath: normalizePage(
        pathname.slice("/functional_programming_in_lean/".length)
      )
    };
  }

  return null;
}

interface IndexedParagraph {
  element: HTMLElement;
  sectionId: string;
  indexInSection: number;
  normalizedText: string;
}

function indexVersoParagraphs(root: ParentNode): IndexedParagraph[] {
  const container = root.querySelector("main") ?? root;
  const nodes = container.querySelectorAll(
    "h1[id], h2[id], h3[id], h4[id], h5[id], p"
  );
  const indexed: IndexedParagraph[] = [];
  let currentSection = "root";
  let sectionIdx = 0;

  nodes.forEach((node) => {
    const tag = node.tagName.toLowerCase();
    if (tag.startsWith("h")) {
      const id = node.getAttribute("id");
      if (id) {
        currentSection = id;
        sectionIdx = 0;
      }
      return;
    }

    if (tag === "p") {
      // Ignore paragraphs inside proof state widgets, nav buttons, or our own injected UI
      if (
        node.closest(
          ".prev-next-buttons, .lad-ignore, [data-lad-root], nav, footer"
        )
      ) {
        return;
      }
      const normalizedText = normalizeText(node.textContent ?? "");
      if (normalizedText.length < 15) return;

      indexed.push({
        element: node as HTMLElement,
        sectionId: currentSection,
        indexInSection: sectionIdx,
        normalizedText
      });
      sectionIdx += 1;
    }
  });

  return indexed;
}

/**
 * 4-tier resilient paragraph anchoring against Verso DOM:
 * 1. Exact normalized quote match inside target sectionId
 * 2. Fuzzy Dice similarity (>= 0.72) inside target sectionId
 * 3. Exact normalized quote match anywhere in <main>
 * 4. Fallback paragraph index inside target sectionId
 */
export function resolveAnchors(
  root: ParentNode,
  explanations: readonly ParagraphExplanation[],
  filter?: { book?: BookId; pagePath?: string }
): ResolvedAnchor[] {
  const candidates = explanations.filter((exp) => {
    if (filter?.book && exp.anchor.book !== filter.book) return false;
    if (
      filter?.pagePath &&
      exp.anchor.pagePath.toLowerCase() !== filter.pagePath.toLowerCase()
    ) {
      return false;
    }
    return true;
  });

  if (candidates.length === 0) return [];

  const paragraphs = indexVersoParagraphs(root);
  const usedElements = new Set<HTMLElement>();
  const resolved: ResolvedAnchor[] = [];

  for (const explanation of candidates) {
    const { sectionId, quoteExact, quotePrefix, fallbackIndex } =
      explanation.anchor;
    const normQuote = normalizeText(quoteExact);
    const normPrefix = quotePrefix ? normalizeText(quotePrefix) : "";

    const inSection = paragraphs.filter(
      (p) => p.sectionId === sectionId && !usedElements.has(p.element)
    );

    // Tier 1: Exact substring match in target section
    const exactInSection = inSection.find((p) => {
      if (!p.normalizedText.includes(normQuote)) return false;
      if (normPrefix && !p.normalizedText.includes(normPrefix)) return false;
      return true;
    });

    if (exactInSection) {
      usedElements.add(exactInSection.element);
      resolved.push({
        explanation,
        element: exactInSection.element,
        matchQuality: "exact-section",
        score: 1
      });
      continue;
    }

    // Tier 2: Fuzzy match in target section (compares against leading window + full text)
    let bestFuzzy: { item: IndexedParagraph; score: number } | null = null;
    for (const p of inSection) {
      const windowSlice = p.normalizedText.slice(
        0,
        Math.max(normQuote.length + 40, Math.round(normQuote.length * 1.35))
      );
      const score = Math.max(
        diceSimilarity(normQuote, windowSlice),
        diceSimilarity(normQuote, p.normalizedText)
      );
      if (score >= 0.72 && (!bestFuzzy || score > bestFuzzy.score)) {
        bestFuzzy = { item: p, score };
      }
    }

    if (bestFuzzy) {
      usedElements.add(bestFuzzy.item.element);
      resolved.push({
        explanation,
        element: bestFuzzy.item.element,
        matchQuality: "fuzzy-section",
        score: Number(bestFuzzy.score.toFixed(3))
      });
      continue;
    }

    // Tier 3: Exact substring match anywhere on page
    const exactOnPage = paragraphs.find(
      (p) => !usedElements.has(p.element) && p.normalizedText.includes(normQuote)
    );
    if (exactOnPage) {
      usedElements.add(exactOnPage.element);
      resolved.push({
        explanation,
        element: exactOnPage.element,
        matchQuality: "exact-page",
        score: 0.9
      });
      continue;
    }

    // Tier 4: Fallback index in section
    const fallback = inSection.find((p) => p.indexInSection === fallbackIndex);
    if (fallback) {
      usedElements.add(fallback.element);
      resolved.push({
        explanation,
        element: fallback.element,
        matchQuality: "fallback-index",
        score: 0.4
      });
    }
  }

  return resolved;
}

export interface ResolvedVariant {
  personaUsed: PersonaId;
  asset: AnimationAsset;
  isFallback: boolean;
}

export function resolveVariant(
  explanation: ParagraphExplanation,
  preferredPersona: PersonaId
): ResolvedVariant | null {
  const direct = explanation.variants[preferredPersona];
  if (direct) {
    return { personaUsed: preferredPersona, asset: direct, isFallback: false };
  }
  const fallbackPersona = explanation.defaultPersona;
  const fallbackAsset = explanation.variants[fallbackPersona];
  if (fallbackAsset) {
    return {
      personaUsed: fallbackPersona,
      asset: fallbackAsset,
      isFallback: true
    };
  }
  const order: PersonaId[] = ["beginner", "oop", "fp", "prover"];
  for (const p of order) {
    const asset = explanation.variants[p];
    if (asset) {
      return { personaUsed: p, asset, isFallback: true };
    }
  }
  return null;
}
