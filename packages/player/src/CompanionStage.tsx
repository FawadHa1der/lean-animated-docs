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
  pinnedId?: string | null;
  persona: PersonaId;
  triggerMode?: TriggerMode;
  theme?: "light" | "dark";
  onPersonaChange: (persona: PersonaId) => void;
  onTriggerModeChange?: (mode: TriggerMode) => void;
  onSelectExplanation: (explanation: ParagraphExplanation, pin: boolean) => void;
  onTogglePin?: () => void;
  onPopToSidePanel?: () => void;
  onTryInQed64?: (code: string, label: string) => void;
}

export const CompanionStage: React.FC<CompanionStageProps> = ({
  explanations,
  activeExplanation,
  persona,
  theme = "light",
  onPersonaChange,
  onSelectExplanation,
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
      {onPopToSidePanel && (
        <div className="lad-toolbar" style={{ justifyContent: "flex-end" }}>
          <button
            type="button"
            className="lad-icon-btn"
            onClick={onPopToSidePanel}
            title="Open in Chrome Side Panel"
          >
            Side Panel
          </button>
        </div>
      )}

      {activeExplanation ? (
        <StagePlayer
          explanation={activeExplanation}
          persona={persona}
          onPersonaChange={onPersonaChange}
          theme={theme}
          onTryInQed64={onTryInQed64}
        />
      ) : (
        <div className="lad-empty-stage">
          <h3>Interactive Visuals Ready</h3>
          <p>
            Click any <strong>✦</strong> pill beside a complex paragraph to see a
            step-by-step interactive diagram.
          </p>
        </div>
      )}

      {explanations.length > 1 && (
        <div
          className="lad-toolbar"
          style={{ flexDirection: "column", alignItems: "stretch", gap: 6 }}
        >
          <div
            style={{
              fontSize: 10.5,
              fontWeight: 650,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              color: "var(--lad-ink-subtle)"
            }}
          >
            Concepts on this page · {explanations.length}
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
