import React, { useMemo, useState } from "react";
import {
  ParagraphExplanationSchema,
  PERSONAS,
  type BookId,
  type ParagraphExplanation,
  type PersonaId
} from "@lad/core";
import { ALL_EXPLANATIONS } from "@lad/content";
import { StagePlayer } from "@lad/player";

export interface StudioViewProps {
  initialId?: string;
  initialBookFilter?: "all" | "tpil4" | "fpil";
  persona: PersonaId;
  onPersonaChange: (persona: PersonaId) => void;
  theme: "light" | "dark";
  onOpenInBook?: (book: BookId, pagePath: string) => void;
}

export const StudioView: React.FC<StudioViewProps> = ({
  initialId,
  initialBookFilter = "all",
  persona,
  onPersonaChange,
  theme,
  onOpenInBook
}) => {
  const [bookFilter, setBookFilter] = useState<"all" | "tpil4" | "fpil">(
    initialBookFilter
  );
  const [selectedId, setSelectedId] = useState<string>(() => {
    const exact = ALL_EXPLANATIONS.find((e) => e.id === initialId);
    if (exact) return exact.id;
    const firstForFilter = ALL_EXPLANATIONS.find((e) =>
      initialBookFilter === "all" ? true : e.anchor.book === initialBookFilter
    );
    return (firstForFilter ?? ALL_EXPLANATIONS[0])!.id;
  });
  const [compareAll, setCompareAll] = useState(false);
  const [showJson, setShowJson] = useState(false);
  const [customDraft, setCustomDraft] = useState<string>("");
  const [draftError, setDraftError] = useState<string | null>(null);
  const [overrideExp, setOverrideExp] = useState<ParagraphExplanation | null>(
    null
  );

  const filtered = useMemo(
    () =>
      ALL_EXPLANATIONS.filter((e) =>
        bookFilter === "all" ? true : e.anchor.book === bookFilter
      ),
    [bookFilter]
  );

  const baseExplanation =
    ALL_EXPLANATIONS.find((e) => e.id === selectedId) ?? ALL_EXPLANATIONS[0]!;
  const activeExplanation = overrideExp ?? baseExplanation;

  const selectItem = (exp: ParagraphExplanation) => {
    setSelectedId(exp.id);
    setOverrideExp(null);
    setDraftError(null);
    setCustomDraft(JSON.stringify(exp, null, 2));
  };

  const handleToggleJson = () => {
    if (!showJson) {
      setCustomDraft(JSON.stringify(activeExplanation, null, 2));
      setDraftError(null);
    }
    setShowJson((v) => !v);
  };

  const handleJsonChange = (nextText: string) => {
    setCustomDraft(nextText);
    try {
      const parsedJson = JSON.parse(nextText);
      const result = ParagraphExplanationSchema.safeParse(parsedJson);
      if (result.success) {
        setOverrideExp(result.data);
        setDraftError(null);
      } else {
        setDraftError(
          result.error.issues
            .slice(0, 2)
            .map((i) => `${i.path.join(".")}: ${i.message}`)
            .join(" | ")
        );
      }
    } catch (err) {
      setDraftError(`JSON syntax error: ${(err as Error).message}`);
    }
  };

  return (
    <div className="studio-layout">
      <div className="studio-header">
        <div>
          <h2>Animation Explorer &amp; Authoring Studio</h2>
          <p>
            Browse all {ALL_EXPLANATIONS.length} anchored chapters &amp; dense
            concepts × 4 learner lenses ({ALL_EXPLANATIONS.length * 4}{" "}
            interactive animations across 15 visual templates), compare lenses
            side-by-side, or live-edit scene JSON.
          </p>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {(["all", "tpil4", "fpil"] as const).map((b) => (
            <button
              key={b}
              type="button"
              className={`btn ${bookFilter === b ? "btn-primary" : ""}`}
              onClick={() => setBookFilter(b)}
            >
              {b === "all"
                ? `Both Books (${ALL_EXPLANATIONS.length})`
                : `${b.toUpperCase()} (${ALL_EXPLANATIONS.filter((e) => e.anchor.book === b).length})`}
            </button>
          ))}
          <button
            type="button"
            className={`btn ${compareAll ? "btn-primary" : ""}`}
            onClick={() => setCompareAll((v) => !v)}
            data-testid="studio-compare-btn"
          >
            {compareAll ? "Single Stage" : "Compare All 4 Personas"}
          </button>
          <button
            type="button"
            className="btn"
            onClick={handleToggleJson}
            data-testid="studio-json-btn"
          >
            {showJson ? "Hide Scene JSON" : "Edit Scene JSON"}
          </button>
        </div>
      </div>

      <div className="studio-grid">
        <div className="studio-sidebar" role="listbox" aria-label="Animated concepts">
          {filtered.map((exp) => (
            <button
              key={exp.id}
              type="button"
              className="studio-item"
              aria-current={exp.id === baseExplanation.id ? "true" : undefined}
              onClick={() => selectItem(exp)}
            >
              <div className="studio-item-kicker">
                {exp.anchor.book.toUpperCase()} · {exp.anchor.pagePath.replace(/\/$/, "")}
              </div>
              <div className="studio-item-title">
                {exp.conceptTag.replace(/`/g, "")}
              </div>
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="attribution-card">
            <span>
              <strong>Anchored paragraph:</strong> “{activeExplanation.anchor.quoteExact}…”
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11.5 }}>
                {activeExplanation.anchor.pagePath}#{activeExplanation.anchor.sectionId}
              </span>
              {onOpenInBook && (
                <button
                  type="button"
                  className="btn"
                  onClick={() =>
                    onOpenInBook(
                      activeExplanation.anchor.book,
                      activeExplanation.anchor.pagePath
                    )
                  }
                >
                  Open in Book ↗
                </button>
              )}
            </div>
          </div>

          {compareAll ? (
            <div className="studio-compare-grid" data-testid="studio-compare-grid">
              {PERSONAS.map((p) => (
                <div key={p.id}>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: "var(--ink-muted)",
                      marginBottom: 6
                    }}
                  >
                    {p.label} — <span style={{ fontWeight: 400 }}>{p.tagline}</span>
                  </div>
                  <StagePlayer
                    explanation={activeExplanation}
                    persona={p.id}
                    onPersonaChange={onPersonaChange}
                    theme={theme}
                    compact
                  />
                </div>
              ))}
            </div>
          ) : (
            <StagePlayer
              explanation={activeExplanation}
              persona={persona}
              onPersonaChange={onPersonaChange}
              theme={theme}
            />
          )}

          {showJson && (
            <div className="ext-card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8
                }}
              >
                <strong>Live Zod-Validated Scene Spec</strong>
                {draftError ? (
                  <span style={{ color: "#c2410c", fontSize: 12 }}>
                    {draftError}
                  </span>
                ) : (
                  <span style={{ color: "var(--emerald)", fontSize: 12, fontWeight: 600 }}>
                    ✓ Valid Scene Schema
                  </span>
                )}
              </div>
              <textarea
                className="json-editor"
                value={customDraft}
                onChange={(e) => handleJsonChange(e.target.value)}
                spellCheck={false}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
