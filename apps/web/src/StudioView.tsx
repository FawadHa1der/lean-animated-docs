import React, { useMemo, useState } from "react";
import {
  ParagraphExplanationSchema,
  PERSONAS,
  type BookId,
  type ParagraphExplanation,
  type PersonaId,
  type VisualTemplateId
} from "@lad/core";
import { ALL_EXPLANATIONS } from "@lad/content";
import { StagePlayer } from "@lad/player";

type TemplateGroupId = "worlds" | "playful" | "core";

const TEMPLATE_META: Record<
  VisualTemplateId,
  { label: string; group: TemplateGroupId }
> = {
  // Illustrated Real-Life Worlds (6)
  "balance-scale": { label: "Balance Scale", group: "worlds" },
  "vending-machine": { label: "Vending Machine", group: "worlds" },
  "bouncer-gate": { label: "Bouncer Gate", group: "worlds" },
  "kitchen-assembly": { label: "Kitchen Assembly", group: "worlds" },
  "real-world-ledger": { label: "Real-World Ledger", group: "worlds" },
  "scope-curtain": { label: "Scope Curtain", group: "worlds" },
  // Playful & Deep Interactive (7)
  "shape-sorter": { label: "Shape Sorter", group: "playful" },
  "lock-and-key": { label: "Lock & Key", group: "playful" },
  "adapter-socket": { label: "Adapter Socket", group: "playful" },
  "domino-chain": { label: "Domino Chain", group: "playful" },
  "dependent-dial": { label: "Dependent Dial", group: "playful" },
  "rewrite-lens": { label: "Rewrite Lens", group: "playful" },
  "memory-lab": { label: "Memory Lab", group: "playful" },
  // Core & Advanced (8)
  "typed-boxes": { label: "Typed Boxes", group: "core" },
  "function-pipe": { label: "Function Pipe", group: "core" },
  "proof-board": { label: "Proof Board", group: "core" },
  "curry-howard": { label: "Curry-Howard Mirror", group: "core" },
  "mental-bridge": { label: "Mental Model Bridge", group: "core" },
  "inductive-tree": { label: "Inductive Tree", group: "core" },
  "monad-railway": { label: "Monad Railway", group: "core" },
  "universe-tower": { label: "Universe Tower", group: "core" }
};

const ALL_TEMPLATE_IDS = Object.keys(TEMPLATE_META) as VisualTemplateId[];

const TEMPLATE_GROUPS: ReadonlyArray<{
  id: TemplateGroupId;
  label: string;
  ids: VisualTemplateId[];
}> = [
  {
    id: "worlds",
    label: "Illustrated Real-Life Worlds",
    ids: ALL_TEMPLATE_IDS.filter((id) => TEMPLATE_META[id].group === "worlds")
  },
  {
    id: "playful",
    label: "Playful & Deep Interactive",
    ids: ALL_TEMPLATE_IDS.filter((id) => TEMPLATE_META[id].group === "playful")
  },
  {
    id: "core",
    label: "Core & Advanced",
    ids: ALL_TEMPLATE_IDS.filter((id) => TEMPLATE_META[id].group === "core")
  }
];

interface ExplanationSearchIndex {
  templates: Set<VisualTemplateId>;
  searchText: string;
}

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
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [templateFilter, setTemplateFilter] = useState<"all" | VisualTemplateId>(
    "all"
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

  const explanationIndex = useMemo(() => {
    const map = new Map<string, ExplanationSearchIndex>();
    for (const exp of ALL_EXPLANATIONS) {
      const templates = new Set<VisualTemplateId>();
      const parts: string[] = [
        exp.id,
        exp.conceptTag,
        exp.summary,
        exp.anchor.book,
        exp.anchor.pagePath,
        exp.anchor.sectionId
      ];
      for (const variant of Object.values(exp.variants)) {
        if (!variant || variant.kind !== "scene") continue;
        parts.push(variant.title, variant.takeaway);
        if (variant.analogy) {
          parts.push(variant.analogy.world, variant.analogy.setting);
        }
        for (const step of variant.steps) {
          templates.add(step.visual.template);
          parts.push(step.visual.template);
        }
      }
      map.set(exp.id, {
        templates,
        searchText: parts.join(" ").toLowerCase()
      });
    }
    return map;
  }, []);

  const bookScoped = useMemo(
    () =>
      ALL_EXPLANATIONS.filter((e) =>
        bookFilter === "all" ? true : e.anchor.book === bookFilter
      ),
    [bookFilter]
  );

  const templateCounts = useMemo(() => {
    const counts: Partial<Record<VisualTemplateId, number>> = {};
    for (const exp of bookScoped) {
      const entry = explanationIndex.get(exp.id);
      if (!entry) continue;
      for (const tpl of entry.templates) {
        counts[tpl] = (counts[tpl] ?? 0) + 1;
      }
    }
    return counts;
  }, [bookScoped, explanationIndex]);

  const filtered = useMemo(() => {
    const tokens = searchQuery
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    return bookScoped.filter((exp) => {
      const entry = explanationIndex.get(exp.id);
      if (!entry) return false;
      if (templateFilter !== "all" && !entry.templates.has(templateFilter)) {
        return false;
      }
      if (tokens.length > 0 && !tokens.every((t) => entry.searchText.includes(t))) {
        return false;
      }
      return true;
    });
  }, [bookScoped, explanationIndex, searchQuery, templateFilter]);

  const hasActiveFilter =
    searchQuery.trim() !== "" || templateFilter !== "all";

  const resetFilters = () => {
    setSearchQuery("");
    setTemplateFilter("all");
  };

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
            interactive animations across {ALL_TEMPLATE_IDS.length} visual
            templates), compare lenses side-by-side, or live-edit scene JSON.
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
        <aside
          className="studio-sidebar"
          aria-label="Animated concepts filter and list"
        >
          <div className="studio-sidebar-controls">
            <input
              type="search"
              className="studio-search-input"
              data-testid="studio-search-input"
              aria-label="Search concepts"
              placeholder="Search concepts…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select
              className="studio-template-select"
              data-testid="studio-template-filter"
              aria-label="Filter by visual template"
              value={templateFilter}
              onChange={(e) =>
                setTemplateFilter(e.target.value as "all" | VisualTemplateId)
              }
            >
              <option value="all">
                All templates ({ALL_TEMPLATE_IDS.length})
              </option>
              {TEMPLATE_GROUPS.map((group) => (
                <optgroup key={group.id} label={group.label}>
                  {group.ids.map((id) => (
                    <option key={id} value={id}>
                      {TEMPLATE_META[id].label} ({templateCounts[id] ?? 0})
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <div className="studio-filter-meta">
              <span>
                Showing {filtered.length} of {bookScoped.length}
              </span>
              {hasActiveFilter && (
                <button
                  type="button"
                  className="studio-filter-reset"
                  onClick={resetFilters}
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div
            className="studio-sidebar-list"
            role="listbox"
            aria-label="Animated concepts"
          >
            {filtered.length > 0 ? (
              filtered.map((exp) => (
                <button
                  key={exp.id}
                  type="button"
                  className="studio-item"
                  aria-current={
                    exp.id === baseExplanation.id ? "true" : undefined
                  }
                  onClick={() => selectItem(exp)}
                >
                  <div className="studio-item-kicker">
                    {exp.anchor.book.toUpperCase()} ·{" "}
                    {exp.anchor.pagePath.replace(/\/$/, "")}
                  </div>
                  <div className="studio-item-title">
                    {exp.conceptTag.replace(/`/g, "")}
                  </div>
                </button>
              ))
            ) : (
              <div className="studio-empty" data-testid="studio-empty-state">
                <p>No concepts match your filter.</p>
                <button
                  type="button"
                  className="btn"
                  onClick={resetFilters}
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </aside>

        <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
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
