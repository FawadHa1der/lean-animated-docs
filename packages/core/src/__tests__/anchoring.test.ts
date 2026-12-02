import { describe, expect, it } from "vitest";
import {
  detectVersoLocation,
  diceSimilarity,
  isInsideVersoTooltipToken,
  normalizeText,
  resolveAnchors,
  resolveVariant,
  type ParagraphExplanation
} from "../index.js";

const sampleExplanation: ParagraphExplanation = {
  id: "tpil4-dtt-composite",
  conceptTag: "Composite Types",
  summary: "Building function and pair types from existing types",
  defaultPersona: "beginner",
  anchor: {
    book: "tpil4",
    pagePath: "Dependent-Type-Theory/",
    sectionId: "simple-type-theory",
    quoteExact:
      "What makes simple type theory powerful is that you can build new types out of others.",
    fallbackIndex: 1
  },
  variants: {
    beginner: {
      kind: "scene",
      title: "Snapping Types Together",
      takeaway: "New types come from combining existing types.",
      steps: [
        {
          id: "s1",
          caption: "Start with two simple bricks: Nat and Bool.",
          durationMs: 2200,
          visual: {
            template: "typed-boxes",
            boxes: [
              { id: "a", label: "Nat", typeBadge: "Type", role: "type" },
              { id: "b", label: "Bool", typeBadge: "Type", role: "type" }
            ]
          }
        },
        {
          id: "s2",
          caption: "Combine them into a function type or a pair type.",
          durationMs: 2400,
          visual: {
            template: "typed-boxes",
            boxes: [
              { id: "fn", label: "Nat → Bool", typeBadge: "Function", role: "type", highlight: true }
            ]
          }
        }
      ]
    }
  }
};

describe("normalizeText & diceSimilarity", () => {
  it("normalizes curly quotes, arrows, and whitespace", () => {
    expect(normalizeText("“Type theory”  uses a -> b 🔗")).toBe(
      '"type theory" uses a → b'
    );
  });

  it("scores high similarity on minor upstream phrasing edits", () => {
    const score = diceSimilarity(
      "What makes simple type theory powerful is that you can build new types out of others.",
      "What makes simple type theory so powerful is that you can build new types out of other types."
    );
    expect(score).toBeGreaterThan(0.8);
  });
});

describe("detectVersoLocation", () => {
  it("parses official TPIL4 and FPIL URLs", () => {
    expect(
      detectVersoLocation(
        "https://leanprover.github.io/theorem_proving_in_lean4/Dependent-Type-Theory/#simple-type-theory"
      )
    ).toEqual({ book: "tpil4", pagePath: "Dependent-Type-Theory/" });

    expect(
      detectVersoLocation(
        "https://lean-lang.org/theorem_proving_in_lean4/Dependent-Type-Theory/"
      )
    ).toEqual({ book: "tpil4", pagePath: "Dependent-Type-Theory/" });

    expect(
      detectVersoLocation(
        "https://lean-lang.org/functional_programming_in_lean/Monads/The-Monad-Type-Class/"
      )
    ).toEqual({ book: "fpil", pagePath: "Monads/The-Monad-Type-Class/" });
  });

  it("returns null for unrelated domains", () => {
    expect(detectVersoLocation("https://example.com/docs/")).toBeNull();
  });
});

describe("resolveAnchors", () => {
  it("matches exact quote inside Verso section DOM", () => {
    document.body.innerHTML = `
      <main>
        <section>
          <h2 id="simple-type-theory">2.1. Simple Type Theory</h2>
          <p>Introductory sentence that is long enough to be indexed cleanly by the engine.</p>
          <p>What makes simple type theory powerful is that you can build new types out of others. For example, <code>a -&gt; b</code>.</p>
        </section>
      </main>
    `;

    const matches = resolveAnchors(document, [sampleExplanation], {
      book: "tpil4",
      pagePath: "Dependent-Type-Theory/"
    });
    expect(matches).toHaveLength(1);
    expect(matches[0]?.matchQuality).toBe("exact-section");
    expect(matches[0]?.score).toBe(1);
  });

  it("falls back to fuzzy match when upstream wording changes slightly", () => {
    document.body.innerHTML = `
      <main>
        <section>
          <h2 id="simple-type-theory">2.1. Simple Type Theory</h2>
          <p>What makes simple type theory truly powerful is that you can construct new types out of others.</p>
        </section>
      </main>
    `;

    const matches = resolveAnchors(document, [sampleExplanation]);
    expect(matches).toHaveLength(1);
    expect(matches[0]?.matchQuality).toBe("fuzzy-section");
    expect(matches[0]?.score).toBeGreaterThanOrEqual(0.72);
  });
});

describe("isInsideVersoTooltipToken", () => {
  it("returns true for Verso highlighted Lean tokens and false for plain prose", () => {
    document.body.innerHTML = `
      <p id="p1">
        Plain prose with <code class="hl lean inline"><span data-verso-hover="7">Nat</span></code> inside.
      </p>
    `;
    const p = document.getElementById("p1")!;
    const token = p.querySelector("[data-verso-hover]")!;
    expect(isInsideVersoTooltipToken(token)).toBe(true);
    expect(isInsideVersoTooltipToken(p)).toBe(false);
  });
});

describe("resolveVariant", () => {
  it("falls back cleanly to defaultPersona when preferred variant is missing", () => {
    const res = resolveVariant(sampleExplanation, "oop");
    expect(res?.personaUsed).toBe("beginner");
    expect(res?.isFallback).toBe(true);
  });
});
