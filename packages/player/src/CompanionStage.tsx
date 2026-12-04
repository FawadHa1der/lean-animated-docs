import React, { useEffect, useRef } from "react";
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
  const listRef = useRef<HTMLDivElement | null>(null);
  const activePillRef = useRef<HTMLButtonElement | null>(null);

  const activeIndex = activeExplanation
    ? explanations.findIndex((e) => e.id === activeExplanation.id)
    : -1;

  useEffect(() => {
    if (!activeExplanation) return;
    const list = listRef.current;
    const pill = activePillRef.current;
    if (!list || !pill) return;

    const listRect = list.getBoundingClientRect();
    const pillRect = pill.getBoundingClientRect();
    if (listRect.width <= 0 || listRect.height <= 0) return;

    if (list.scrollHeight > list.clientHeight) {
      if (pillRect.top < listRect.top) {
        list.scrollTop -= listRect.top - pillRect.top + 6;
      } else if (pillRect.bottom > listRect.bottom) {
        list.scrollTop += pillRect.bottom - listRect.bottom + 6;
      }
    }
    if (list.scrollWidth > list.clientWidth) {
      if (pillRect.left < listRect.left) {
        list.scrollLeft -= listRect.left - pillRect.left + 8;
      } else if (pillRect.right > listRect.right) {
        list.scrollLeft += pillRect.right - listRect.right + 8;
      }
    }
  }, [activeExplanation?.id, explanations.length]);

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
        <nav
          className="lad-toolbar lad-jump-panel"
          aria-label="Concepts on this page"
        >
          <div className="lad-jump-header">
            <span className="lad-jump-heading">Concepts on this page</span>
            <span className="lad-jump-count" data-testid="lad-concept-count">
              {activeIndex >= 0
                ? `${activeIndex + 1} / ${explanations.length}`
                : `${explanations.length}`}
            </span>
          </div>
          <div ref={listRef} className="lad-concept-list">
            {explanations.map((exp) => {
              const isCurrent = activeExplanation?.id === exp.id;
              const label = exp.conceptTag.replace(/`/g, "");
              return (
                <button
                  key={exp.id}
                  ref={isCurrent ? activePillRef : undefined}
                  type="button"
                  className={`lad-concept-jump${isCurrent ? " is-current" : ""}`}
                  aria-current={isCurrent ? "true" : undefined}
                  title={label}
                  onClick={() => onSelectExplanation(exp, true)}
                  data-testid={`lad-jump-${exp.id}`}
                >
                  ✦ {label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </aside>
  );
};
