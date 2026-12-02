import React, { useEffect, useMemo, useState } from "react";
import {
  PERSONAS,
  PERSONA_MAP,
  resolveVariant,
  type ParagraphExplanation,
  type PersonaId
} from "@lad/core";
import { VisualRenderer } from "./templates/VisualRenderer.js";

function renderInlineRichText(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={idx}>{part.slice(1, -1)}</code>;
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export interface StagePlayerProps {
  explanation: ParagraphExplanation;
  persona: PersonaId;
  onPersonaChange: (persona: PersonaId) => void;
  theme?: "light" | "dark";
  pinned?: boolean;
  onTogglePin?: () => void;
  onClose?: () => void;
  autoPlay?: boolean;
  compact?: boolean;
  onTryInQed64?: (code: string, label: string) => void;
}

const SPEEDS = [0.75, 1, 1.5] as const;

export const StagePlayer: React.FC<StagePlayerProps> = ({
  explanation,
  persona,
  onPersonaChange,
  theme = "light",
  pinned,
  onTogglePin,
  onClose,
  autoPlay = true,
  compact = false,
  onTryInQed64
}) => {
  const resolved = useMemo(
    () => resolveVariant(explanation, persona),
    [explanation, persona]
  );

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay && !prefersReducedMotion);
  const [speedIdx, setSpeedIdx] = useState(1);

  const speed = SPEEDS[speedIdx] ?? 1;

  // Reset playback when switching paragraph or persona
  useEffect(() => {
    setStepIndex(0);
    setIsPlaying(autoPlay && !prefersReducedMotion);
  }, [explanation.id, persona, autoPlay, prefersReducedMotion]);

  const steps = resolved?.asset.kind === "scene" ? resolved.asset.steps : [];
  const lastStepIndex = Math.max(steps.length - 1, 0);
  const clampedStepIndex = Math.min(stepIndex, lastStepIndex);
  const currentStep = steps[clampedStepIndex];
  const isAtEnd = steps.length > 1 && clampedStepIndex >= lastStepIndex;

  useEffect(() => {
    if (!isPlaying || steps.length <= 1 || !currentStep) {
      return;
    }
    if (clampedStepIndex >= lastStepIndex) {
      setIsPlaying(false);
      return;
    }

    const totalMs = Math.max(800, Math.round(currentStep.durationMs / speed));
    const timer = window.setTimeout(() => {
      const next = clampedStepIndex + 1;
      setStepIndex(next);
      if (next >= lastStepIndex) {
        setIsPlaying(false);
      }
    }, totalMs);

    return () => window.clearTimeout(timer);
  }, [isPlaying, clampedStepIndex, lastStepIndex, steps.length, currentStep, speed]);

  if (!resolved) {
    return null;
  }

  const { asset, personaUsed, isFallback } = resolved;

  const goStep = (next: number) => {
    if (steps.length === 0) return;
    const wrapped = ((next % steps.length) + steps.length) % steps.length;
    setStepIndex(wrapped);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (isAtEnd) {
      setStepIndex(0);
    }
    setIsPlaying(true);
  };

  return (
    <section
      className="lad-scope lad-stage-card"
      data-lad-theme={theme}
      data-testid="lad-stage-player"
      aria-label={`Visual explanation: ${asset.title}`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (steps.length === 0) return;
        if (e.key === "ArrowRight") {
          e.preventDefault();
          setIsPlaying(false);
          goStep(clampedStepIndex + 1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          setIsPlaying(false);
          goStep(clampedStepIndex - 1);
        } else if (e.key === " ") {
          e.preventDefault();
          handleTogglePlay();
        }
      }}
    >
      <header className="lad-stage-header">
        <div className="lad-stage-meta">
          <div className="lad-concept-kicker">
            <span>✦ {explanation.conceptTag.replace(/`/g, "")}</span>
            <span>·</span>
            <span>{explanation.anchor.book.toUpperCase()}</span>
          </div>
          <h3 className="lad-stage-title">{renderInlineRichText(asset.title)}</h3>
        </div>
        <div className="lad-stage-actions">
          {onTogglePin && (
            <button
              type="button"
              className="lad-icon-btn"
              aria-pressed={Boolean(pinned)}
              onClick={onTogglePin}
              title={pinned ? "Unpin paragraph" : "Pin paragraph while exploring"}
              data-testid="lad-pin-btn"
            >
              {pinned ? "Pinned" : "Pin"}
            </button>
          )}
          {onClose && (
            <button
              type="button"
              className="lad-icon-btn"
              onClick={onClose}
              aria-label="Close animation"
            >
              ✕
            </button>
          )}
        </div>
      </header>

      <div
        className="lad-persona-bar"
        role="tablist"
        aria-label="Explanation lens by learner background"
      >
        {PERSONAS.map((p) => {
          const active = persona === p.id;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={active}
              className="lad-persona-pill"
              onClick={() => onPersonaChange(p.id)}
              title={`${p.label}: ${p.tagline}`}
              data-testid={`lad-persona-${p.id}`}
            >
              {p.shortLabel}
            </button>
          );
        })}
      </div>

      {isFallback && (
        <div className="lad-fallback-note">
          Showing <strong>{PERSONA_MAP[personaUsed].label}</strong> view —{" "}
          {PERSONA_MAP[persona].label} lens coming soon.
        </div>
      )}

      <div
        className="lad-canvas"
        style={compact ? { minHeight: 185, padding: "14px 12px 10px" } : undefined}
      >
        {asset.kind === "scene" && currentStep && (
          <React.Fragment key={`${explanation.id}-${personaUsed}-${currentStep.id}`}>
            {steps.length > 1 && (
              <div className="lad-step-ribbon">
                <span className="lad-step-ribbon-badge">
                  Step {clampedStepIndex + 1} of {steps.length}
                </span>
                <span className="lad-step-ribbon-hint">
                  {isAtEnd
                    ? "Done — click Replay or any dot"
                    : isPlaying
                      ? "Playing step by step"
                      : "Paused — use ← → or dots"}
                </span>
              </div>
            )}
            <VisualRenderer visual={currentStep.visual} />
            {(currentStep.highlightCode || currentStep.leanCheck) && (
              <div className="lad-code-bar">
                <div className="lad-code-bar-head">
                  <span className="lad-code-bar-label">In Lean 4</span>
                  {onTryInQed64 && (currentStep.leanCheck || currentStep.highlightCode) && (
                    <button
                      type="button"
                      className="lad-qed-mini-btn"
                      onClick={() => {
                        const snippet = (currentStep.leanCheck ?? currentStep.highlightCode ?? "").trim();
                        const titleText = explanation.conceptTag.replace(/`/g, "");
                        onTryInQed64(
                          `-- ${titleText} (Step ${clampedStepIndex + 1}/${steps.length})\n${snippet}\n`,
                          titleText
                        );
                      }}
                      title="Open and typecheck this Lean 4 snippet live in QED64"
                      data-testid="lad-try-qed64-btn"
                    >
                      ∎ Try in QED64
                    </button>
                  )}
                </div>
                <pre className="lad-code-chip" data-testid="lad-code-chip">
                  {currentStep.highlightCode ?? currentStep.leanCheck}
                </pre>
              </div>
            )}
          </React.Fragment>
        )}

        {asset.kind === "video" && (
          <video
            src={asset.src}
            poster={asset.poster}
            controls
            autoPlay={!prefersReducedMotion}
            loop
            muted
            playsInline
            style={{ width: "100%", borderRadius: 10 }}
          />
        )}

        {asset.kind === "gif" && (
          <img
            src={asset.src}
            alt={asset.alt}
            style={{ width: "100%", borderRadius: 10, display: "block" }}
          />
        )}

        {asset.kind === "lottie" && (
          <div className="lad-callout">
            Lottie asset ready: <code>{asset.src}</code>
          </div>
        )}
      </div>

      <div className="lad-narrative" aria-live="polite">
        {asset.kind === "scene" && currentStep && (
          <p className="lad-caption" data-testid="lad-step-caption">
            {renderInlineRichText(currentStep.caption)}
          </p>
        )}
        {asset.kind === "scene" && currentStep?.funTip && (
          <p className="lad-fun-tip">
            ✦ {renderInlineRichText(currentStep.funTip)}
          </p>
        )}
        <p className="lad-takeaway">
          <strong>Aha! Rule of thumb:</strong> {renderInlineRichText(asset.takeaway)}
        </p>
      </div>

      {asset.kind === "scene" && steps.length > 1 && (
        <div className="lad-controls">
          <div className="lad-controls-left">
            <button
              type="button"
              className="lad-icon-btn"
              onClick={() => {
                setIsPlaying(false);
                goStep(clampedStepIndex - 1);
              }}
              aria-label="Previous step"
              data-testid="lad-prev-step"
            >
              ←
            </button>
            <button
              type="button"
              className="lad-icon-btn"
              onClick={handleTogglePlay}
              aria-label={
                isPlaying
                  ? "Pause animation"
                  : isAtEnd
                    ? "Replay animation"
                    : "Play animation"
              }
              data-testid="lad-play-pause"
            >
              {isPlaying ? "Pause" : isAtEnd ? "Replay" : "Play"}
            </button>
            <button
              type="button"
              className="lad-icon-btn"
              onClick={() => {
                setIsPlaying(false);
                goStep(clampedStepIndex + 1);
              }}
              aria-label="Next step"
              data-testid="lad-next-step"
            >
              →
            </button>
          </div>

          <div className="lad-step-dots" role="group" aria-label="Animation steps">
            {steps.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                className="lad-step-dot"
                data-state={
                  idx < clampedStepIndex
                    ? "done"
                    : idx === clampedStepIndex
                      ? "active"
                      : "upcoming"
                }
                aria-label={`Step ${idx + 1} of ${steps.length}`}
                aria-current={idx === clampedStepIndex ? "step" : undefined}
                onClick={() => {
                  setIsPlaying(false);
                  goStep(idx);
                }}
              />
            ))}
            <span className="lad-step-counter">
              Step {clampedStepIndex + 1}/{steps.length}
            </span>
          </div>

          <div className="lad-controls-right">
            <button
              type="button"
              className="lad-icon-btn"
              onClick={() => setSpeedIdx((i) => (i + 1) % SPEEDS.length)}
              title="Cycle playback speed"
              data-testid="lad-speed-btn"
            >
              {speed}x
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
