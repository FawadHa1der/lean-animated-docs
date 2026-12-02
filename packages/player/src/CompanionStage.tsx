import React from "react";
import type {
  ParagraphExplanation,
  PersonaId,
  TriggerMode
} from "@lad/core";
import { StagePlayer } from "./StagePlayer.js";

export interface CompanionStageProps {
  explanations: readonly ParagraphExplanation[];
  activeExplanation: ParagraphExplanation | null;
  pinnedId: string | null;
  persona: PersonaId;
  triggerMode: TriggerMode;
  theme?: "light" | "dark";
  onPersonaChange: (persona: PersonaId) => void;
  onTriggerModeChange: (mode: TriggerMode) => void;
  onSelectExplanation: (explanation: ParagraphExplanation, pin: boolean) => void;
  onTogglePin: () => void;
  onPopToSidePanel?: () => void;
  onTryInQed64?: (code: string, label: string) => void;
}

const MODE_OPTIONS: readonly { id: TriggerMode; label: string; hint: string }[] = [
  {
    id: "hover-pin",
    label: "Hover + Pin",
    hint: "300ms hover-intent preview; click ✦ to pin"
  },
  {
    id: "scroll-spy",
    label: "Follow",
    hint: "Automatically tracks the paragraph you're reading"
  },
  {
    id: "click-only",
    label: "Calm",
    hint: "Only opens when you click a paragraph's ✦ beacon"
  }
];

export const CompanionStage: React.FC<CompanionStageProps> = ({
  explanations,
  activeExplanation,
  pinnedId,
  persona,
  triggerMode,
  theme = "light",
  onPersonaChange,
  onTriggerModeChange,
  onSelectExplanation,
  onTogglePin,
  onPopToSidePanel,
  onTryInQed64
}) => {
  return (
    <aside
      className="lad-scope lad-companion"
      data-lad-theme={theme}
      aria-label="Animated Lean explanation companion"
      data-testid="lad-companion-stage"
    >
      <div className="lad-toolbar">
        <div
          className="lad-mode-group"
          role="group"
          aria-label="Animation trigger mode"
        >
          {MODE_OPTIONS.map((m) => (
            <button
              key={m.id}
              type="button"
              className="lad-mode-btn"
              aria-pressed={triggerMode === m.id}
              onClick={() => onTriggerModeChange(m.id)}
              title={m.hint}
              data-testid={`lad-mode-${m.id}`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {onPopToSidePanel && (
          <button
            type="button"
            className="lad-icon-btn"
            onClick={onPopToSidePanel}
            title="Open in Chrome Side Panel"
          >
            Side Panel
          </button>
        )}
      </div>

      {activeExplanation ? (
        <StagePlayer
          explanation={activeExplanation}
          persona={persona}
          onPersonaChange={onPersonaChange}
          theme={theme}
          pinned={pinnedId === activeExplanation.id}
          onTogglePin={onTogglePin}
          onTryInQed64={onTryInQed64}
        />
      ) : (
        <div className="lad-empty-stage">
          <h3>Visual Companion Ready</h3>
          <p>
            {triggerMode === "click-only"
              ? "Click any ✦ beacon beside a highlighted paragraph to view its animated explanation."
              : "Hover a paragraph with a ✦ beacon (or pick a concept below) to see a step-by-step animation."}
          </p>
        </div>
      )}

      {explanations.length > 0 && (
        <div
          className="lad-toolbar"
          style={{ flexDirection: "column", alignItems: "stretch", gap: 6 }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 650,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              color: "var(--lad-ink-subtle)"
            }}
          >
            Animated paragraphs on this page ({explanations.length})
          </div>
          <div className="lad-concept-list" style={{ justifyContent: "flex-start" }}>
            {explanations.map((exp) => (
              <button
                key={exp.id}
                type="button"
                className={`lad-concept-jump ${
                  activeExplanation?.id === exp.id ? "is-current" : ""
                }`}
                onClick={() => onSelectExplanation(exp, true)}
                data-testid={`lad-jump-${exp.id}`}
              >
                ✦ {exp.conceptTag.replace(/`/g, "")}
              </button>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};
