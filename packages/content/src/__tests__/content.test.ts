import { describe, expect, it } from "vitest";
import {
  ParagraphExplanationSchema,
  PERSONAS,
  type VisualTemplateId
} from "@lad/core";
import { ALL_EXPLANATIONS, BOOK_PAGES } from "../index.js";

const KEBAB_ID_RE = /^[a-z0-9][a-z0-9-]*$/;
const LEAN_IDENT_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;

describe("@lad/content library integrity", () => {
  it("validates every explanation against Zod schema and ensures unique kebab-case IDs", () => {
    const seenIds = new Set<string>();
    expect(ALL_EXPLANATIONS.length).toBeGreaterThanOrEqual(65);

    for (const entry of ALL_EXPLANATIONS) {
      const parsed = ParagraphExplanationSchema.safeParse(entry);
      expect(
        parsed.success,
        `Schema failed for ${entry.id}: ${parsed.success ? "" : parsed.error.message}`
      ).toBe(true);
      expect(
        KEBAB_ID_RE.test(entry.id),
        `Explanation id "${entry.id}" must be kebab-case`
      ).toBe(true);
      expect(seenIds.has(entry.id), `Duplicate explanation id "${entry.id}"`).toBe(false);
      seenIds.add(entry.id);
    }
  });

  it("provides all 4 personas for every anchored paragraph with unique Lean-safe step IDs and non-empty leanCheck", () => {
    let totalVariants = 0;
    for (const entry of ALL_EXPLANATIONS) {
      for (const persona of PERSONAS) {
        const asset = entry.variants[persona.id];
        expect(asset, `Missing ${persona.id} variant on ${entry.id}`).toBeDefined();
        totalVariants += 1;

        if (asset?.kind === "scene") {
          const seenStepIds = new Set<string>();
          for (const step of asset.steps) {
            expect(
              LEAN_IDENT_RE.test(step.id),
              `Non-Lean-identifier step.id "${step.id}" in ${entry.id}/${persona.id}`
            ).toBe(true);
            expect(
              seenStepIds.has(step.id),
              `Duplicate step.id "${step.id}" in ${entry.id}/${persona.id}`
            ).toBe(false);
            seenStepIds.add(step.id);

            expect(
              (step.leanCheck ?? "").trim().length,
              `Empty leanCheck on ${entry.id}/${persona.id}/${step.id}`
            ).toBeGreaterThan(0);
          }
        }
      }
    }
    expect(totalVariants).toBe(ALL_EXPLANATIONS.length * PERSONAS.length);
    expect(totalVariants).toBeGreaterThanOrEqual(260);
  });

  it("exercises all 15 baseline visual primitives including the 7 interactive playful & deep-concept templates", () => {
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
      "universe-tower",
      "shape-sorter",
      "lock-and-key",
      "adapter-socket",
      "domino-chain",
      "dependent-dial",
      "rewrite-lens",
      "memory-lab"
    ];
    for (const t of expected) {
      expect(usedTemplates.has(t), `Template ${t} should be covered`).toBe(true);
    }
  });

  it("registers all 12 TPIL4 chapters and 54 substantive FPIL pages with unique paths and URLs", () => {
    const seenKeys = new Set<string>();
    const seenUrls = new Set<string>();

    for (const page of BOOK_PAGES) {
      const key = `${page.book}::${page.pagePath.toLowerCase()}`;
      expect(seenKeys.has(key), `Duplicate BOOK_PAGES entry "${key}"`).toBe(false);
      seenKeys.add(key);

      expect(
        seenUrls.has(page.officialUrl),
        `Duplicate officialUrl "${page.officialUrl}"`
      ).toBe(false);
      seenUrls.add(page.officialUrl);
    }

    expect(BOOK_PAGES.filter((p) => p.book === "tpil4").length).toBe(12);
    expect(BOOK_PAGES.filter((p) => p.book === "fpil").length).toBe(54);
  });

  it("maps every explanation to an exact registered BookPageMeta", () => {
    for (const entry of ALL_EXPLANATIONS) {
      const found = BOOK_PAGES.some(
        (p) =>
          p.book === entry.anchor.book &&
          p.pagePath === entry.anchor.pagePath
      );
      expect(
        found,
        `Missing BookPageMeta for ${entry.id} (${entry.anchor.book}/${entry.anchor.pagePath})`
      ).toBe(true);
    }
  });
});
