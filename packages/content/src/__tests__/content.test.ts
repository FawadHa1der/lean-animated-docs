import { describe, expect, it } from "vitest";
import {
  ParagraphExplanationSchema,
  PERSONAS,
  type VisualTemplateId
} from "@lad/core";
import { ALL_EXPLANATIONS, BOOK_PAGES } from "../index.js";

describe("@lad/content library integrity", () => {
  it("validates every explanation against Zod schema and ensures unique IDs", () => {
    const seenIds = new Set<string>();
    expect(ALL_EXPLANATIONS.length).toBe(12);

    for (const entry of ALL_EXPLANATIONS) {
      const parsed = ParagraphExplanationSchema.safeParse(entry);
      expect(parsed.success, `Schema failed for ${entry.id}`).toBe(true);
      expect(seenIds.has(entry.id)).toBe(false);
      seenIds.add(entry.id);
    }
  });

  it("provides all 4 personas for every flagship paragraph (48 total animations)", () => {
    let totalVariants = 0;
    for (const entry of ALL_EXPLANATIONS) {
      for (const persona of PERSONAS) {
        const asset = entry.variants[persona.id];
        expect(asset, `Missing ${persona.id} variant on ${entry.id}`).toBeDefined();
        totalVariants += 1;
      }
    }
    expect(totalVariants).toBe(48);
  });

  it("exercises all 8 visual primitives across the authored scenes", () => {
    const usedTemplates = new Set<VisualTemplateId>();
    for (const entry of ALL_EXPLANATIONS) {
      for (const asset of Object.values(entry.variants)) {
        if (asset?.kind === "scene") {
          for (const step of asset.steps) {
            usedTemplates.add(step.visual.template);
          }
        }
      }
    }
    const expected: VisualTemplateId[] = [
      "typed-boxes",
      "function-pipe",
      "proof-board",
      "curry-howard",
      "mental-bridge",
      "inductive-tree",
      "monad-railway",
      "universe-tower"
    ];
    for (const t of expected) {
      expect(usedTemplates.has(t), `Template ${t} should be covered`).toBe(true);
    }
  });

  it("maps every explanation to a registered BookPageMeta", () => {
    for (const entry of ALL_EXPLANATIONS) {
      const found = BOOK_PAGES.some(
        (p) =>
          p.book === entry.anchor.book &&
          p.pagePath === entry.anchor.pagePath
      );
      expect(found, `Missing BookPageMeta for ${entry.id}`).toBe(true);
    }
  });
});
