import { describe, expect, it } from "vitest";
import {
  ParagraphExplanationSchema,
  PERSONAS,
  type VisualTemplateId
} from "@lad/core";
import { ALL_EXPLANATIONS, BOOK_PAGES } from "../index.js";

const KEBAB_ID_RE = /^[a-z0-9][a-z0-9-]*$/;
const LEAN_IDENT_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;

const ALL_21_TEMPLATES: readonly VisualTemplateId[] = [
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
  "memory-lab",
  "balance-scale",
  "vending-machine",
  "bouncer-gate",
  "kitchen-assembly",
  "real-world-ledger",
  "scope-curtain"
] as const;

const MULTI_MODE_REQUIREMENTS: Readonly<Record<string, readonly string[]>> = {
  "lock-and-key": [
    "single",
    "and-vault",
    "or-door",
    "exists-chest",
    "forall-gate",
    "forge"
  ],
  "memory-lab": ["refcount", "layout", "stack-order"],
  "vending-machine": ["function", "curry", "dependent"],
  "kitchen-assembly": ["recipe", "parallel-belts", "stack-vs-bowl"],
  "real-world-ledger": [
    "notebook-rc",
    "receipt-vs-board",
    "effect-layers",
    "slice-window"
  ],
  "scope-curtain": ["curtain", "tactic-quest", "ast-zoom"]
};

describe("@lad/content library integrity", () => {
  it("validates all 191 concepts (96 TPIL4 + 95 FPIL) against Zod schema with unique kebab-case IDs", () => {
    const seenIds = new Set<string>();
    const tpil4Count = ALL_EXPLANATIONS.filter((e) => e.anchor.book === "tpil4").length;
    const fpilCount = ALL_EXPLANATIONS.filter((e) => e.anchor.book === "fpil").length;

    expect(tpil4Count).toBe(96);
    expect(fpilCount).toBe(95);
    expect(ALL_EXPLANATIONS.length).toBe(191);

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

  it("provides all 4 personas (764 animations) with AnalogyFrame, funTip, >=3 badged steps, unique Lean-safe step IDs, and non-empty leanCheck", () => {
    let totalVariants = 0;
    for (const entry of ALL_EXPLANATIONS) {
      for (const persona of PERSONAS) {
        const asset = entry.variants[persona.id];
        expect(asset, `Missing ${persona.id} variant on ${entry.id}`).toBeDefined();
        totalVariants += 1;

        expect(
          asset?.analogy,
          `Missing AnalogyFrame on ${entry.id}/${persona.id}`
        ).toBeDefined();

        if (asset?.kind === "scene") {
          expect(
            asset.steps.length,
            `Expected >= 3 steps on ${entry.id}/${persona.id}`
          ).toBeGreaterThanOrEqual(3);

          expect(
            asset.steps.some((s) => (s.funTip ?? "").trim().length > 0),
            `Missing funTip on ${entry.id}/${persona.id}`
          ).toBe(true);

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
              (step.stepBadge ?? "").trim().length,
              `Empty stepBadge on ${entry.id}/${persona.id}/${step.id}`
            ).toBeGreaterThan(0);

            expect(
              (step.leanCheck ?? "").trim().length,
              `Empty leanCheck on ${entry.id}/${persona.id}/${step.id}`
            ).toBeGreaterThan(0);
          }
        }
      }
    }
    expect(totalVariants).toBe(ALL_EXPLANATIONS.length * PERSONAS.length);
    expect(totalVariants).toBe(764);
  });

  it("exercises all 21 visual templates and every multi-mode sub-mode", () => {
    const usedTemplates = new Set<VisualTemplateId>();
    const usedModes = new Map<string, Set<string>>();

    for (const entry of ALL_EXPLANATIONS) {
      for (const asset of Object.values(entry.variants)) {
        if (asset?.kind === "scene") {
          for (const step of asset.steps) {
            const tpl = step.visual.template;
            usedTemplates.add(tpl);
            if ("mode" in step.visual && typeof step.visual.mode === "string") {
              if (!usedModes.has(tpl)) usedModes.set(tpl, new Set());
              usedModes.get(tpl)!.add(step.visual.mode);
            }
          }
        }
      }
    }

    for (const t of ALL_21_TEMPLATES) {
      expect(usedTemplates.has(t), `Template ${t} should be covered`).toBe(true);
    }

    for (const [tpl, modes] of Object.entries(MULTI_MODE_REQUIREMENTS)) {
      const seen = usedModes.get(tpl) ?? new Set<string>();
      for (const mode of modes) {
        expect(seen.has(mode), `Sub-mode ${tpl}:${mode} should be covered`).toBe(true);
      }
    }
  });

  it("has zero bouncer-gate pass/fail verdict substring leaks across all scenes", () => {
    for (const entry of ALL_EXPLANATIONS) {
      for (const [persona, asset] of Object.entries(entry.variants)) {
        if (asset?.kind !== "scene") continue;
        for (const step of asset.steps) {
          if (step.visual.template !== "bouncer-gate") continue;
          const passVs = step.visual.visitors.filter((v) => v.pass);
          const failVs = step.visual.visitors.filter((v) => !v.pass);
          for (const p of passVs) {
            const pv = p.verdict.toLowerCase();
            for (const f of failVs) {
              const hay = `${f.name} ${f.badge} ${f.reason} ${f.verdict}`.toLowerCase();
              expect(
                hay.includes(pv),
                `Bouncer leak in ${entry.id}/${persona}/${step.id}: pass verdict "${pv}" found in fail visitor "${hay}"`
              ).toBe(false);
            }
          }
          for (const f of failVs) {
            const fv = f.verdict.toLowerCase();
            for (const p of passVs) {
              const hay = `${p.name} ${p.badge} ${p.reason} ${p.verdict}`.toLowerCase();
              expect(
                hay.includes(fv),
                `Bouncer leak in ${entry.id}/${persona}/${step.id}: fail verdict "${fv}" found in pass visitor "${hay}"`
              ).toBe(false);
            }
          }
        }
      }
    }
  });

  it("registers and covers all 12 TPIL4 chapters and all 54 substantive FPIL pages with unique paths and URLs", () => {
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

    const tpil4Pages = BOOK_PAGES.filter((p) => p.book === "tpil4");
    const fpilPages = BOOK_PAGES.filter((p) => p.book === "fpil");
    expect(tpil4Pages.length).toBe(12);
    expect(fpilPages.length).toBe(54);

    const coveredKeys = new Set(
      ALL_EXPLANATIONS.map((e) => `${e.anchor.book}::${e.anchor.pagePath}`)
    );
    for (const page of BOOK_PAGES) {
      expect(
        coveredKeys.has(`${page.book}::${page.pagePath}`),
        `Registered substantive page ${page.book}/${page.pagePath} has zero animations`
      ).toBe(true);
    }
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
