import React, { useId, useState } from "react";
import type { PersonaId, VisualState } from "@lad/core";
import { renderInlineRichText } from "../richText.js";

type PlayfulCommonProps = {
  persona?: PersonaId;
  onInteract?: () => void;
  reducedMotion?: boolean;
};

function clampIndex(idx: number | undefined, length: number, fallback = 0): number {
  if (length <= 0) return 0;
  const raw = typeof idx === "number" && Number.isFinite(idx) ? Math.trunc(idx) : fallback;
  return Math.min(Math.max(raw, 0), length - 1);
}

function useSafeSvgId(prefix: string): string {
  const raw = useId();
  return `${prefix}-${raw.replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

function truncateSvg(text: string, maxChars: number): string {
  const clean = text.replace(/`/g, "").replace(/\*\*([^*]+)\*\*/g, "$1").trim();
  const chars = Array.from(clean);
  if (chars.length <= maxChars) return clean;
  return `${chars.slice(0, Math.max(1, maxChars - 1)).join("")}…`;
}

function hasInlineMarkdown(text: string): boolean {
  return text.includes("`") || /\*\*[^*]+\*\*/.test(text);
}

/* ============================================================================
 * 1. SHAPE SORTER — Playable Wooden Toy-Box & Egg-Carton Dependent Slots
 * ============================================================================ */
type ShapeSorterProps = PlayfulCommonProps & {
  visual: Extract<VisualState, { template: "shape-sorter" }>;
};

const WoodenToyBoxSvg: React.FC<{
  shape: "circle" | "pill" | "diamond" | "hex" | "carton";
  slotType: string;
  pegLabel: string;
  pegType: string;
  fits: boolean;
  animKey: string;
  reducedMotion: boolean;
  onReplay: () => void;
}> = ({
  shape,
  slotType,
  pegLabel,
  pegType,
  fits,
  animKey,
  reducedMotion,
  onReplay
}) => {
  const uid = useSafeSvgId("lad-ss");
  const pegStroke = fits ? "var(--lad-value)" : "var(--lad-effect)";
  const pegFill = fits ? `url(#${uid}-peg-fit)` : `url(#${uid}-peg-bonk)`;
  const cutoutStroke = fits ? "var(--lad-value)" : "var(--lad-effect)";

  const renderCutout = () => {
    switch (shape) {
      case "circle":
        return (
          <circle
            cx="180"
            cy="104"
            r="23"
            fill={`url(#${uid}-well)`}
            stroke={cutoutStroke}
            strokeWidth="2.6"
          />
        );
      case "pill":
        return (
          <rect
            x="130"
            y="88"
            width="100"
            height="32"
            rx="16"
            fill={`url(#${uid}-well)`}
            stroke={cutoutStroke}
            strokeWidth="2.6"
          />
        );
      case "diamond":
        return (
          <polygon
            points="180,80 218,104 180,128 142,104"
            fill={`url(#${uid}-well)`}
            stroke={cutoutStroke}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        );
      case "hex":
        return (
          <polygon
            points="158,83 202,83 220,104 202,125 158,125 140,104"
            fill={`url(#${uid}-well)`}
            stroke={cutoutStroke}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        );
      case "carton":
        return (
          <g>
            <rect
              x="120"
              y="86"
              width="120"
              height="36"
              rx="10"
              fill={`url(#${uid}-well)`}
              stroke={cutoutStroke}
              strokeWidth="2.4"
            />
            {[146, 180, 214].map((cx) => (
              <circle
                key={`cup-${cx}`}
                cx={cx}
                cy="104"
                r="11"
                fill="var(--lad-surface)"
                fillOpacity="0.22"
                stroke={cutoutStroke}
                strokeWidth="1.6"
              />
            ))}
          </g>
        );
    }
  };

  const renderPegBody = () => {
    if (fits) {
      switch (shape) {
        case "circle":
          return (
            <circle
              cx="180"
              cy="34"
              r="21"
              fill={pegFill}
              stroke={pegStroke}
              strokeWidth="2.4"
            />
          );
        case "pill":
          return (
            <rect
              x="134"
              y="18"
              width="92"
              height="31"
              rx="15.5"
              fill={pegFill}
              stroke={pegStroke}
              strokeWidth="2.4"
            />
          );
        case "diamond":
          return (
            <polygon
              points="180,11 215,34 180,57 145,34"
              fill={pegFill}
              stroke={pegStroke}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          );
        case "hex":
          return (
            <polygon
              points="160,14 200,14 217,34 200,54 160,54 143,34"
              fill={pegFill}
              stroke={pegStroke}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          );
        case "carton":
          return (
            <g>
              <rect
                x="124"
                y="18"
                width="112"
                height="32"
                rx="9"
                fill={pegFill}
                stroke={pegStroke}
                strokeWidth="2.2"
              />
              {[148, 180, 212].map((cx) => (
                <circle
                  key={`egg-peg-${cx}`}
                  cx={cx}
                  cy="34"
                  r="8"
                  fill="var(--lad-surface)"
                  fillOpacity="0.4"
                  stroke={pegStroke}
                  strokeWidth="1.4"
                />
              ))}
            </g>
          );
      }
    }

    // Contrasting mismatched peg geometry so mismatch is immediately obvious visually!
    if (shape === "carton") {
      return (
        <g>
          <rect
            x="110"
            y="18"
            width="140"
            height="32"
            rx="6"
            fill={pegFill}
            stroke={pegStroke}
            strokeWidth="2.3"
            strokeDasharray="4 2"
          />
          {[130, 163, 197, 230].map((cx) => (
            <rect
              key={`bad-cup-${cx}`}
              x={cx - 7}
              y="27"
              width="14"
              height="14"
              rx="3"
              fill="var(--lad-surface)"
              fillOpacity="0.35"
              stroke={pegStroke}
              strokeWidth="1.3"
            />
          ))}
        </g>
      );
    }

    if (shape === "circle") {
      // Chunky square peg trying to enter a round hole!
      return (
        <rect
          x="154"
          y="13"
          width="52"
          height="42"
          rx="5"
          fill={pegFill}
          stroke={pegStroke}
          strokeWidth="2.5"
        />
      );
    }

    // Spiky star/triangle block mismatching pill / diamond / hex
    return (
      <polygon
        points="180,10 218,52 142,52"
        fill={pegFill}
        stroke={pegStroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    );
  };

  return (
    <div className="lad-sorter-scene">
      <svg
        className="lad-sorter-svg"
        viewBox="0 0 360 156"
        role="button"
        tabIndex={0}
        aria-label={`Shape sorter toy box for ${slotType}. Testing ${pegLabel} (${pegType}): ${fits ? "fits" : "bonks"}. Click to replay.`}
        onClick={onReplay}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onReplay();
          }
        }}
      >
        <title>{`Click toy box to replay ${pegLabel} (${pegType}) → ${slotType}`}</title>
        <defs>
          <linearGradient id={`${uid}-wood-top`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--lad-prop-bg)" />
            <stop offset="100%" stopColor="var(--lad-surface-2)" />
          </linearGradient>
          <linearGradient id={`${uid}-wood-front`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--lad-surface-2)" />
            <stop offset="100%" stopColor="var(--lad-border)" />
          </linearGradient>
          <radialGradient id={`${uid}-well`} cx="50%" cy="42%" r="60%">
            <stop offset="0%" stopColor="var(--lad-ink)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--lad-ink)" stopOpacity="0.09" />
          </radialGradient>
          <linearGradient id={`${uid}-peg-fit`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--lad-value-bg)" />
            <stop offset="100%" stopColor="var(--lad-surface)" />
          </linearGradient>
          <linearGradient id={`${uid}-peg-bonk`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--lad-effect-bg)" />
            <stop offset="100%" stopColor="var(--lad-surface)" />
          </linearGradient>
        </defs>

        {/* Subtle workbench shadow */}
        <ellipse cx="180" cy="147" rx="146" ry="7" fill="var(--lad-ink)" opacity="0.08" />

        {/* Wooden Toy-Box Front Panel */}
        <path
          d="M 46 130 L 314 130 L 306 146 L 54 146 Z"
          fill={`url(#${uid}-wood-front)`}
          stroke="var(--lad-border-strong)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        {/* Wooden Toy-Box Top Perspective Lid */}
        <path
          d="M 62 72 L 298 72 L 316 130 L 44 130 Z"
          fill={`url(#${uid}-wood-top)`}
          stroke={fits ? "var(--lad-value-border)" : "var(--lad-effect-border)"}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Subtle wood grain lines */}
        <line x1="76" y1="84" x2="112" y2="84" stroke="var(--lad-border-strong)" strokeWidth="1" opacity="0.45" />
        <line x1="252" y1="120" x2="294" y2="120" stroke="var(--lad-border-strong)" strokeWidth="1" opacity="0.45" />

        {/* 4 Corner brass screws */}
        {[
          [72, 80],
          [288, 80],
          [58, 122],
          [302, 122]
        ].map(([cx, cy], i) => (
          <circle
            key={`screw-${i}`}
            cx={cx}
            cy={cy}
            r="2.6"
            fill="var(--lad-surface)"
            stroke="var(--lad-border-strong)"
            strokeWidth="1.2"
          />
        ))}

        {/* Stamped type nameplate on front edge */}
        <rect
          x="128"
          y="133"
          width="104"
          height="11"
          rx="4"
          fill="var(--lad-surface)"
          stroke="var(--lad-border-strong)"
          strokeWidth="1"
        />
        <text
          x="180"
          y="141.5"
          textAnchor="middle"
          fontSize="8"
          fontWeight="750"
          fill="var(--lad-type)"
          fontFamily="var(--lad-font-mono)"
        >
          {truncateSvg(slotType, 18)}
        </text>

        {/* Target Recessed Cutout */}
        {renderCutout()}

        {/* Guide trajectory arrow */}
        <path
          d="M 180 57 L 180 71"
          stroke={pegStroke}
          strokeWidth="1.8"
          strokeDasharray="3 2.5"
          opacity="0.65"
        />

        {/* Animated Flying Peg (drops in cleanly OR bonks & rebounds!) */}
        <g
          key={animKey}
          className={`lad-ss-peg-motion ${fits ? "is-fit" : "is-bonk"}`}
          data-state={fits ? "fit" : "bonk"}
          style={
            reducedMotion
              ? {
                  transform: fits ? "translateY(42px)" : "translateY(8px) rotate(-8deg)",
                  transformOrigin: "180px 34px"
                }
              : undefined
          }
        >
          {renderPegBody()}
          <text
            x="180"
            y={shape === "carton" ? "37" : fits ? "37" : shape === "circle" ? "37" : "44"}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="800"
            fill="var(--lad-ink)"
            fontFamily="var(--lad-font-mono)"
          >
            {truncateSvg(pegLabel, 13)}
          </text>
        </g>

        {/* Celebratory sparkles on FIT */}
        {fits && (
          <g key={`sp-${animKey}`} className="lad-ss-sparkles" aria-hidden="true">
            <path d="M 116 86 L 122 86 M 119 83 L 119 89" stroke="var(--lad-value)" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 240 84 L 246 84 M 243 81 L 243 87" stroke="var(--lad-value)" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="132" cy="68" r="2.6" fill="var(--lad-value)" />
            <circle cx="228" cy="68" r="2.6" fill="var(--lad-value)" />
            <circle cx="180" cy="66" r="2.4" fill="var(--lad-accent)" />
            {/* Check emblem badge on right corner */}
            <circle cx="290" cy="40" r="13" fill="var(--lad-value-bg)" stroke="var(--lad-value)" strokeWidth="2" />
            <path d="M 284 40.5 L 288.2 44.5 L 296.5 35.5" fill="none" stroke="var(--lad-value)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {/* Impact rays & BONK emblem on MISMATCH */}
        {!fits && (
          <g key={`bk-${animKey}`} className="lad-ss-bonk-sparks" aria-hidden="true">
            <line x1="126" y1="84" x2="112" y2="75" stroke="var(--lad-effect)" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="128" y1="95" x2="110" y2="95" stroke="var(--lad-effect)" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="234" y1="84" x2="248" y2="75" stroke="var(--lad-effect)" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="232" y1="95" x2="250" y2="95" stroke="var(--lad-effect)" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="290" cy="40" r="13" fill="var(--lad-effect-bg)" stroke="var(--lad-effect)" strokeWidth="2" />
            <path d="M 285 35 L 295 45 M 295 35 L 285 45" fill="none" stroke="var(--lad-effect)" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
};

export const ShapeSorterView: React.FC<ShapeSorterProps> = ({
  visual,
  onInteract,
  reducedMotion = false
}) => {
  const defaultIdx = Math.max(
    0,
    visual.pegs.findIndex((p) => p.selected)
  );
  const [prevVisual, setPrevVisual] = useState(visual);
  const [activeIdx, setActiveIdx] = useState<number>(defaultIdx);
  const [animNonce, setAnimNonce] = useState<number>(0);

  if (prevVisual !== visual) {
    setPrevVisual(visual);
    const nextIdx = visual.pegs.findIndex((p) => p.selected);
    setActiveIdx(nextIdx >= 0 ? nextIdx : 0);
    setAnimNonce((n) => n + 1);
  }

  const safeIdx = clampIndex(activeIdx, visual.pegs.length, 0);
  const activePeg = visual.pegs[safeIdx] ?? visual.pegs[0]!;
  const fits = activePeg.fits;

  const handleSelectPeg = (idx: number) => {
    setActiveIdx(idx);
    setAnimNonce((n) => n + 1);
    onInteract?.();
  };

  return (
    <div
      className="lad-fun-wrap lad-step-anim"
      data-testid="lad-shape-sorter"
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">SHAPE SORTER</span>
        <span className="lad-fun-prompt">
          {renderInlineRichText(
            visual.promptHint ?? "Click any peg to test if Lean accepts it!"
          )}
        </span>
      </div>

      {/* Illustrated Wooden Toy-Box SVG */}
      <WoodenToyBoxSvg
        shape={visual.slotShape}
        slotType={visual.slotType}
        pegLabel={activePeg.label}
        pegType={activePeg.typeName}
        fits={fits}
        animKey={`${activePeg.id}-${animNonce}`}
        reducedMotion={reducedMotion}
        onReplay={() => {
          setAnimNonce((n) => n + 1);
          onInteract?.();
        }}
      />

      {/* Target Type Slot Summary & Reaction */}
      <div
        key={`${activePeg.id}-${animNonce}`}
        className={`lad-sorter-slot ${fits ? "is-fit" : "is-bonk"}`}
      >
        <div className="lad-sorter-slot-body">
          <div className="lad-sorter-slot-title">
            <span>{renderInlineRichText(visual.slotTitle)}</span>
            <span className="lad-badge">
              {renderInlineRichText(visual.slotType)}
            </span>
          </div>
          <div className="lad-sorter-slot-hint">
            {renderInlineRichText(visual.slotHint)}
          </div>

          {visual.cartonSlots && visual.cartonSlots.length > 0 && (
            <div className="lad-carton-row">
              {visual.cartonSlots.map((slotVal, idx) => (
                <div key={`egg-${idx}`} className="lad-carton-cell">
                  <span className="lad-carton-idx">#{idx}</span>
                  <strong>{renderInlineRichText(slotVal)}</strong>
                </div>
              ))}
            </div>
          )}

          <div className={`lad-sorter-reaction ${fits ? "is-fit" : "is-bonk"}`}>
            <span>{fits ? "✓ Fits!" : "✕ Bonk!"}</span>
            <span>{renderInlineRichText(activePeg.reaction)}</span>
          </div>
        </div>
      </div>

      {/* Interactive Peg Tray */}
      <div className="lad-peg-tray" role="group" aria-label="Test values">
        {visual.pegs.map((peg, idx) => {
          const isSelected = idx === safeIdx;
          return (
            <button
              key={peg.id}
              type="button"
              className={`lad-peg-btn ${isSelected ? "is-selected" : ""} ${
                isSelected ? (peg.fits ? "is-fit" : "is-bonk") : ""
              }`}
              onClick={() => handleSelectPeg(idx)}
              aria-pressed={isSelected}
            >
              <span className="lad-peg-val">
                {renderInlineRichText(peg.label)}
              </span>
              <span className="lad-peg-type">
                : {renderInlineRichText(peg.typeName)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. LOCK & KEY — All 6 Modes Interactive with Mode-Specific Illustrated SVGs
 *    Modes: single | and-vault | or-door | forge | exists-chest | forall-gate
 * ============================================================================ */
type LockAndKeyProps = PlayfulCommonProps & {
  visual: Extract<VisualState, { template: "lock-and-key" }>;
};

function getInitialOrIdx(
  visual: Extract<VisualState, { template: "lock-and-key" }>
): number {
  const idx = visual.keys.findIndex((k) => k.inserted);
  return idx >= 0 ? idx : 0;
}

const LockModeSceneSvg: React.FC<{
  mode: Extract<VisualState, { template: "lock-and-key" }>["mode"];
  unlocked: boolean;
  isImpossible: boolean;
  keyInsertedFlags: boolean[];
  selectedOrDoor: number;
  witnessValue?: string;
  forgeOutput?: string;
  activeVisitor?: string;
  actionNonce: number;
  reducedMotion: boolean;
  onSceneClick: () => void;
}> = ({
  mode,
  unlocked,
  isImpossible,
  keyInsertedFlags,
  selectedOrDoor,
  witnessValue,
  forgeOutput,
  activeVisitor,
  actionNonce,
  reducedMotion,
  onSceneClick
}) => {
  const uid = useSafeSvgId("lad-lk");

  const sceneLabel =
    mode === "and-vault"
      ? `Bank vault with ${keyInsertedFlags.length} keyholes — ${unlocked ? "unlocked" : "locked"}`
      : mode === "or-door"
        ? `Choice doors — door ${selectedOrDoor + 1} open`
        : mode === "forge"
          ? `Keysmith forge — ${unlocked ? "key forged" : "ready to strike"}`
          : mode === "exists-chest"
            ? `Treasure chest — ${unlocked ? "open revealing witness" : "sealed"}`
            : mode === "forall-gate"
              ? `Universal gate minting key for ${activeVisitor ?? "any input"}`
              : `Brass padlock — ${unlocked ? "unlocked" : isImpossible ? "blocked" : "locked"}`;

  return (
    <svg
      className="lad-lock-scene-svg"
      viewBox="0 0 240 102"
      role="button"
      tabIndex={0}
      aria-label={sceneLabel}
      onClick={onSceneClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSceneClick();
        }
      }}
    >
      <defs>
        <linearGradient id={`${uid}-brass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={unlocked ? "var(--lad-value-bg)" : "var(--lad-prop-bg)"} />
          <stop offset="100%" stopColor="var(--lad-surface)" />
        </linearGradient>
        <linearGradient id={`${uid}-steel`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--lad-surface-2)" />
          <stop offset="100%" stopColor="var(--lad-surface)" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="var(--lad-value)" stopOpacity="0.38" />
          <stop offset="100%" stopColor="var(--lad-value)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Backdrop frame */}
      <rect
        x="3"
        y="3"
        width="234"
        height="96"
        rx="11"
        fill="var(--lad-surface-2)"
        stroke={unlocked ? "var(--lad-value-border)" : "var(--lad-border)"}
        strokeWidth="1.2"
      />

      {/* MODE 1: SINGLE PADLOCK (Sliding + 90°-Rotating Ornate Key) */}
      {mode === "single" && (
        <g data-state={unlocked ? "unlocked" : isImpossible ? "blocked" : "locked"}>
          {unlocked && <circle cx="152" cy="56" r="38" fill={`url(#${uid}-glow)`} />}
          {/* Sliding Key on left */}
          <g
            key={`sk-${unlocked}-${actionNonce}`}
            className={
              isImpossible
                ? "lad-lk-key-reject"
                : unlocked
                  ? "lad-lk-key-turn"
                  : ""
            }
            style={{
              transformOrigin: "72px 58px",
              transform: unlocked
                ? "translateX(44px) rotate(12deg)"
                : "translateX(0px)",
              transition: reducedMotion
                ? "none"
                : "transform 400ms cubic-bezier(0.22, 1, 0.36, 1)"
            }}
          >
            <circle
              cx="48"
              cy="58"
              r="11"
              fill={isImpossible ? "var(--lad-effect-bg)" : "var(--lad-proof-bg)"}
              stroke={isImpossible ? "var(--lad-effect)" : "var(--lad-proof)"}
              strokeWidth="2.6"
            />
            <circle
              cx="48"
              cy="58"
              r="4"
              fill="var(--lad-surface)"
              stroke={isImpossible ? "var(--lad-effect)" : "var(--lad-proof)"}
              strokeWidth="1.5"
            />
            <path
              d="M 59 58 H 96 M 81 58 V 67 M 89 58 V 65"
              stroke={isImpossible ? "var(--lad-effect)" : "var(--lad-proof)"}
              strokeWidth="3"
              strokeLinecap="round"
            />
            {isImpossible && (
              <path
                d="M 98 48 L 108 58 M 108 48 L 98 58"
                stroke="var(--lad-effect)"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            )}
          </g>

          {/* Padlock Shackle */}
          <path
            d="M 134 44 V 29 a 18 18 0 0 1 36 0 V 44"
            fill="none"
            stroke={unlocked ? "var(--lad-value)" : isImpossible ? "var(--lad-effect)" : "var(--lad-prop)"}
            strokeWidth="5.2"
            strokeLinecap="round"
            style={{
              transformOrigin: "170px 44px",
              transform: unlocked ? "translateY(-8px) rotate(24deg)" : "none",
              transition: reducedMotion
                ? "none"
                : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)"
            }}
          />
          {/* Padlock Brass Body */}
          <rect
            x="122"
            y="42"
            width="60"
            height="46"
            rx="10"
            fill={`url(#${uid}-brass)`}
            stroke={unlocked ? "var(--lad-value)" : isImpossible ? "var(--lad-effect)" : "var(--lad-prop)"}
            strokeWidth="2.5"
          />
          {unlocked ? (
            <path
              d="M 140 65 L 148 73 L 165 56"
              fill="none"
              stroke="var(--lad-value)"
              strokeWidth="3.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <g fill={isImpossible ? "var(--lad-effect)" : "var(--lad-prop)"}>
              <circle cx="152" cy="61" r="4.5" />
              <path d="M 149.5 64 H 154.5 L 156 75 H 148 Z" />
            </g>
          )}
          {unlocked && (
            <g fill="var(--lad-value)" aria-hidden="true">
              <circle cx="114" cy="24" r="2.6" />
              <circle cx="192" cy="22" r="2.8" />
              <circle cx="196" cy="40" r="2" />
            </g>
          )}
        </g>
      )}

      {/* MODE 2: AND-VAULT (Multi-Cylinder Steel Bank Vault + Retracting Bolts) */}
      {mode === "and-vault" && (
        <g data-state={unlocked ? "unlocked" : "locked"}>
          {unlocked && <circle cx="120" cy="51" r="44" fill={`url(#${uid}-glow)`} />}
          {/* Vault outer casing */}
          <rect
            x="44"
            y="12"
            width="152"
            height="78"
            rx="14"
            fill={`url(#${uid}-steel)`}
            stroke={unlocked ? "var(--lad-value)" : "var(--lad-prop)"}
            strokeWidth="2.6"
          />
          {/* Inner circular vault door wheel */}
          <circle
            cx="120"
            cy="51"
            r="30"
            fill={unlocked ? "var(--lad-value-bg)" : "var(--lad-surface)"}
            stroke={unlocked ? "var(--lad-value)" : "var(--lad-border-strong)"}
            strokeWidth="2.2"
          />
          {/* Dynamic keyhole cylinders + bolts (supports 2 or 3 keys!) */}
          {keyInsertedFlags.map((seated, idx) => {
            const count = Math.max(keyInsertedFlags.length, 2);
            const yPos =
              count === 2
                ? idx === 0
                  ? 34
                  : 68
                : 26 + idx * 25;
            return (
              <g key={`cyl-${idx}`}>
                {/* Left bolt */}
                <rect
                  x={26}
                  y={yPos - 4}
                  width="22"
                  height="8"
                  rx="3"
                  fill={seated ? "var(--lad-value)" : "var(--lad-prop)"}
                  style={{
                    transform: `translateX(${seated ? 14 : 0}px)`,
                    transition: reducedMotion ? "none" : "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)"
                  }}
                />
                {/* Right bolt */}
                <rect
                  x={192}
                  y={yPos - 4}
                  width="22"
                  height="8"
                  rx="3"
                  fill={seated ? "var(--lad-value)" : "var(--lad-prop)"}
                  style={{
                    transform: `translateX(${seated ? -14 : 0}px)`,
                    transition: reducedMotion ? "none" : "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)"
                  }}
                />
                {/* Cylinder indicator inside vault door */}
                <circle
                  cx={count === 2 ? (idx === 0 ? 104 : 136) : 98 + idx * 22}
                  cy="51"
                  r="8"
                  fill={seated ? "var(--lad-value-bg)" : "var(--lad-surface-2)"}
                  stroke={seated ? "var(--lad-value)" : "var(--lad-prop)"}
                  strokeWidth="2"
                />
                {seated ? (
                  <path
                    d={`M ${(count === 2 ? (idx === 0 ? 104 : 136) : 98 + idx * 22) - 3.5} 51 L ${(count === 2 ? (idx === 0 ? 104 : 136) : 98 + idx * 22) - 1} 53.8 L ${(count === 2 ? (idx === 0 ? 104 : 136) : 98 + idx * 22) + 4} 48.2`}
                    fill="none"
                    stroke="var(--lad-value)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : (
                  <circle
                    cx={count === 2 ? (idx === 0 ? 104 : 136) : 98 + idx * 22}
                    cy="51"
                    r="2.4"
                    fill="var(--lad-prop)"
                  />
                )}
              </g>
            );
          })}
          <text
            x="120"
            y="88"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="800"
            fill={unlocked ? "var(--lad-value)" : "var(--lad-ink-muted)"}
            fontFamily="var(--lad-font-mono)"
          >
            {unlocked
              ? `ALL ${keyInsertedFlags.length}/${keyInsertedFlags.length} KEYS SEATED · OPEN`
              : `${keyInsertedFlags.filter(Boolean).length}/${keyInsertedFlags.length} KEYS TURNED — LOCKED`}
          </text>
        </g>
      )}

      {/* MODE 3: OR-DOOR (Twin Arched Choice Doors — ONLY Chosen Door Swings Open!) */}
      {mode === "or-door" && (
        <g data-state={`door-${selectedOrDoor}`}>
          {keyInsertedFlags.slice(0, 3).map((_, idx) => {
            const doors = Math.min(Math.max(keyInsertedFlags.length, 2), 3);
            const spacing = doors === 2 ? 96 : 68;
            const startX = doors === 2 ? 72 : 52;
            const cx = startX + idx * spacing;
            const isOpen = idx === selectedOrDoor;
            return (
              <g key={`door-${idx}`}>
                {/* Archway cavity */}
                <path
                  d={`M ${cx - 24} 84 V 40 a 24 24 0 0 1 48 0 V 84 Z`}
                  fill={isOpen ? "var(--lad-value-bg)" : "var(--lad-surface)"}
                  stroke={isOpen ? "var(--lad-value)" : "var(--lad-border-strong)"}
                  strokeWidth={isOpen ? "2.4" : "1.6"}
                />
                {/* Golden light rays spilling from open door */}
                {isOpen && (
                  <g opacity="0.7" stroke="var(--lad-value)" strokeWidth="1.6" strokeLinecap="round">
                    <line x1={cx} y1="36" x2={cx + 12} y2="26" />
                    <line x1={cx + 4} y1="48" x2={cx + 18} y2="45" />
                    <line x1={cx + 2} y1="62" x2={cx + 16} y2="66" />
                  </g>
                )}
                {/* Swinging wooden door leaf */}
                <g
                  style={{
                    transformOrigin: `${cx - 24}px 62px`,
                    transform: isOpen ? "scaleX(0.32)" : "scaleX(1)",
                    transition: reducedMotion
                      ? "none"
                      : "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)"
                  }}
                >
                  <path
                    d={`M ${cx - 24} 84 V 40 a 24 24 0 0 1 48 0 V 84 Z`}
                    fill={isOpen ? "var(--lad-proof-bg)" : "var(--lad-prop-bg)"}
                    stroke={isOpen ? "var(--lad-value)" : "var(--lad-prop)"}
                    strokeWidth="2"
                  />
                  <circle cx={cx + 14} cy="58" r="3" fill={isOpen ? "var(--lad-value)" : "var(--lad-prop)"} />
                </g>
                <text
                  x={cx}
                  y="94"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="800"
                  fill={isOpen ? "var(--lad-value)" : "var(--lad-ink-muted)"}
                  fontFamily="var(--lad-font-mono)"
                >
                  {isOpen ? `DOOR ${idx + 1} OPEN ✓` : `DOOR ${idx + 1}`}
                </text>
              </g>
            );
          })}
        </g>
      )}

      {/* MODE 4: FORGE (Blacksmith Anvil + Pivoting Hammer -> Forged Key B) */}
      {mode === "forge" && (
        <g data-state={unlocked ? "forged" : "ready"}>
          {unlocked && <circle cx="122" cy="52" r="40" fill={`url(#${uid}-glow)`} />}
          {/* Steel Anvil */}
          <path
            d="M 60 66 H 176 L 164 78 H 146 L 154 90 H 84 L 92 78 H 72 Z"
            fill="var(--lad-surface)"
            stroke="var(--lad-border-strong)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Pivoting Smithing Hammer */}
          <g
            key={`hm-${actionNonce}`}
            className={unlocked ? "lad-lk-hammer-strike" : ""}
            style={{
              transformOrigin: "72px 46px",
              transform: unlocked ? "rotate(24deg)" : "rotate(-18deg)",
              transition: reducedMotion
                ? "none"
                : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)"
            }}
          >
            <line x1="72" y1="46" x2="112" y2="28" stroke="var(--lad-prop)" strokeWidth="4.5" strokeLinecap="round" />
            <rect x="104" y="16" width="26" height="16" rx="3.5" fill="var(--lad-ink)" opacity="0.82" />
          </g>
          {/* Sparks & Newly Minted Key B */}
          {unlocked ? (
            <g>
              <line x1="120" y1="54" x2="108" y2="44" stroke="var(--lad-effect)" strokeWidth="2" strokeLinecap="round" />
              <line x1="132" y1="52" x2="142" y2="40" stroke="var(--lad-prop)" strokeWidth="2" strokeLinecap="round" />
              <rect
                x="132"
                y="26"
                width="94"
                height="24"
                rx="8"
                fill="var(--lad-value-bg)"
                stroke="var(--lad-value)"
                strokeWidth="2"
              />
              <text
                x="179"
                y="41.5"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="800"
                fill="var(--lad-value)"
                fontFamily="var(--lad-font-mono)"
              >
                {truncateSvg(forgeOutput ?? "Key B ✓", 13)}
              </text>
            </g>
          ) : (
            <text
              x="166"
              y="44"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="var(--lad-ink-muted)"
              fontFamily="var(--lad-font-sans)"
            >
              Click key or anvil!
            </text>
          )}
        </g>
      )}

      {/* MODE 5: EXISTS-CHEST (Iron-Bound Treasure Chest + Glowing Witness Gem) */}
      {mode === "exists-chest" && (
        <g data-state={unlocked ? "open" : "sealed"}>
          {unlocked && <circle cx="120" cy="46" r="42" fill={`url(#${uid}-glow)`} />}
          {/* Chest lower box */}
          <rect
            x="64"
            y="50"
            width="112"
            height="40"
            rx="7"
            fill="var(--lad-prop-bg)"
            stroke={unlocked ? "var(--lad-value)" : "var(--lad-prop)"}
            strokeWidth="2.4"
          />
          {/* Iron vertical bands */}
          <line x1="88" y1="50" x2="88" y2="90" stroke="var(--lad-border-strong)" strokeWidth="3.5" />
          <line x1="152" y1="50" x2="152" y2="90" stroke="var(--lad-border-strong)" strokeWidth="3.5" />
          {/* Hinged curved chest lid */}
          <g
            style={{
              transformOrigin: "64px 50px",
              transform: unlocked ? "rotate(-34deg)" : "rotate(0deg)",
              transition: reducedMotion
                ? "none"
                : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)"
            }}
          >
            <path
              d="M 64 50 C 64 26, 176 26, 176 50 Z"
              fill={`url(#${uid}-brass)`}
              stroke={unlocked ? "var(--lad-value)" : "var(--lad-prop)"}
              strokeWidth="2.4"
            />
            <rect x="114" y="44" width="12" height="10" rx="2.5" fill="var(--lad-surface)" stroke="var(--lad-prop)" strokeWidth="1.6" />
          </g>
          {/* Faceted Glowing Witness Gem rising out of chest when open */}
          {unlocked && (
            <g key={`gem-${actionNonce}`} className="lad-lk-gem-rise">
              <polygon
                points="120,16 144,32 135,52 105,52 96,32"
                fill="var(--lad-value-bg)"
                stroke="var(--lad-value)"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <text
                x="120"
                y="40"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="800"
                fill="var(--lad-value)"
                fontFamily="var(--lad-font-mono)"
              >
                {truncateSvg(witnessValue ?? "witness", 9)}
              </text>
            </g>
          )}
        </g>
      )}

      {/* MODE 6: FORALL-GATE (Grand Stone Universal Arch + Key-Stamping Press) */}
      {mode === "forall-gate" && (
        <g data-state={`visitor-${activeVisitor ?? "x"}`}>
          <circle cx="120" cy="52" r="42" fill={`url(#${uid}-glow)`} />
          {/* Left & Right stone gate pillars */}
          <rect x="34" y="22" width="24" height="70" rx="5" fill="var(--lad-surface)" stroke="var(--lad-border-strong)" strokeWidth="2" />
          <rect x="182" y="22" width="24" height="70" rx="5" fill="var(--lad-surface)" stroke="var(--lad-border-strong)" strokeWidth="2" />
          {/* Top archway lintel */}
          <rect x="26" y="12" width="188" height="16" rx="6" fill="var(--lad-type-bg)" stroke="var(--lad-type)" strokeWidth="2" />
          <text
            x="120"
            y="23"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="800"
            fill="var(--lad-type)"
            fontFamily="var(--lad-font-mono)"
          >
            ∀ UNIVERSAL KEY-MAKER GATE
          </text>
          {/* Raised open gate barrier arm */}
          <line
            x1="58"
            y1="72"
            x2="176"
            y2="72"
            stroke="var(--lad-value)"
            strokeWidth="4"
            strokeLinecap="round"
            style={{
              transformOrigin: "58px 72px",
              transform: "rotate(-28deg)"
            }}
          />
          {/* Freshly stamped key carrying activeVisitor */}
          <g key={`fg-${activeVisitor ?? "x"}-${actionNonce}`} className="lad-lk-gem-rise">
            <rect
              x="76"
              y="42"
              width="88"
              height="28"
              rx="14"
              fill="var(--lad-value-bg)"
              stroke="var(--lad-value)"
              strokeWidth="2.2"
            />
            <text
              x="120"
              y="59.5"
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill="var(--lad-value)"
              fontFamily="var(--lad-font-mono)"
            >
              {`key(${truncateSvg(activeVisitor ?? "x", 7)}) ✓`}
            </text>
          </g>
        </g>
      )}
    </svg>
  );
};

export const LockAndKeyView: React.FC<LockAndKeyProps> = ({
  visual,
  onInteract,
  reducedMotion = false
}) => {
  const [prevVisual, setPrevVisual] = useState(visual);
  const [selectedVisitorIdx, setSelectedVisitorIdx] = useState(0);
  const [selectedOrDoor, setSelectedOrDoor] = useState(() =>
    getInitialOrIdx(visual)
  );
  const [insertedKeys, setInsertedKeys] = useState<boolean[]>(() =>
    visual.keys.map((k) => Boolean(k.inserted))
  );
  const [singleInserted, setSingleInserted] = useState<boolean>(
    () => Boolean(visual.unlocked || visual.keys.some((k) => k.inserted))
  );
  const [chestOpen, setChestOpen] = useState<boolean>(() =>
    Boolean(visual.unlocked)
  );
  const [forged, setForged] = useState<boolean>(() => Boolean(visual.unlocked));
  const [actionNonce, setActionNonce] = useState(0);

  if (prevVisual !== visual) {
    setPrevVisual(visual);
    setSelectedVisitorIdx(0);
    setSelectedOrDoor(getInitialOrIdx(visual));
    setInsertedKeys(visual.keys.map((k) => Boolean(k.inserted)));
    setSingleInserted(
      Boolean(visual.unlocked || visual.keys.some((k) => k.inserted))
    );
    setChestOpen(Boolean(visual.unlocked));
    setForged(Boolean(visual.unlocked));
    setActionNonce((n) => n + 1);
  }

  const visitors = visual.visitors ?? [];
  const safeVisitorIdx = clampIndex(selectedVisitorIdx, visitors.length, 0);
  const activeVisitor = visitors[safeVisitorIdx];
  const safeOrDoor = clampIndex(selectedOrDoor, visual.keys.length, 0);
  const safeInsertedKeys = visual.keys.map(
    (k, idx) => insertedKeys[idx] ?? Boolean(k.inserted)
  );

  const isImpossibleSingle =
    visual.mode === "single" &&
    !visual.unlocked &&
    visual.keys.every(
      (k) =>
        !k.inserted &&
        k.role === "effect" &&
        /no key|impossible|blocked/i.test(`${k.label} ${k.fitsLabel}`)
    );

  const unlocked =
    visual.mode === "and-vault"
      ? safeInsertedKeys.length > 0 && safeInsertedKeys.every(Boolean)
      : visual.mode === "or-door"
        ? true
        : visual.mode === "single"
          ? isImpossibleSingle
            ? false
            : singleInserted
          : visual.mode === "exists-chest"
            ? chestOpen
            : visual.mode === "forge"
              ? forged
              : true;

  const isKeyInserted = (idx: number): boolean => {
    switch (visual.mode) {
      case "or-door":
        // STRICT single-door highlight (fixes sticky-lit bug!)
        return idx === safeOrDoor;
      case "and-vault":
        return Boolean(safeInsertedKeys[idx]);
      case "single":
        return isImpossibleSingle ? false : singleInserted;
      case "exists-chest":
        return chestOpen;
      case "forge":
        return forged || Boolean(visual.keys[idx]?.inserted);
      case "forall-gate":
        return true;
    }
  };

  const handleKeyClick = (idx: number) => {
    setActionNonce((n) => n + 1);
    switch (visual.mode) {
      case "or-door":
        setSelectedOrDoor(idx);
        break;
      case "and-vault":
        // Always seat/insert the clicked key so clicking key 0 then key 1 unlocks!
        setInsertedKeys((prev) => {
          const next = visual.keys.map((k, i) => prev[i] ?? Boolean(k.inserted));
          next[idx] = true;
          return next;
        });
        break;
      case "single":
        if (!isImpossibleSingle) {
          setSingleInserted((v) => !v);
        }
        break;
      case "exists-chest":
        // Always open/reveal witness when clicking a key chip!
        setChestOpen(true);
        break;
      case "forge":
        setForged(true);
        break;
      case "forall-gate":
        if (visitors.length > 0) {
          setSelectedVisitorIdx((prev) => (prev + 1) % visitors.length);
        }
        break;
    }
    onInteract?.();
  };

  const handleSceneClick = () => {
    setActionNonce((n) => n + 1);
    switch (visual.mode) {
      case "or-door":
        if (visual.keys.length > 1) {
          setSelectedOrDoor((prev) => (prev + 1) % visual.keys.length);
        }
        break;
      case "and-vault":
        if (unlocked) {
          setInsertedKeys(visual.keys.map(() => false));
        } else {
          setInsertedKeys((prev) => {
            const next = visual.keys.map((k, i) => prev[i] ?? Boolean(k.inserted));
            const firstMissing = next.findIndex((x) => !x);
            if (firstMissing >= 0) next[firstMissing] = true;
            return next;
          });
        }
        break;
      case "single":
        if (!isImpossibleSingle) {
          setSingleInserted((v) => !v);
        }
        break;
      case "exists-chest":
        setChestOpen((v) => !v);
        break;
      case "forge":
        setForged((v) => !v);
        break;
      case "forall-gate":
        if (visitors.length > 0) {
          setSelectedVisitorIdx((prev) => (prev + 1) % visitors.length);
        }
        break;
    }
    onInteract?.();
  };

  const stampLabel = unlocked
    ? (visual.stampText ?? "✓ UNLOCKED · ∎ QED")
    : isImpossibleSingle
      ? "✕ Blocked — no proof key exists!"
      : visual.mode === "and-vault"
        ? `Locked — ${safeInsertedKeys.filter(Boolean).length}/${visual.keys.length} keys seated`
        : visual.mode === "forge"
          ? "Ready — click key or anvil to forge!"
          : visual.mode === "exists-chest"
            ? "Chest sealed — click key to reveal witness"
            : "Locked — click key to unlock";

  return (
    <div
      className="lad-fun-wrap lad-step-anim"
      data-testid="lad-lock-and-key"
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">
          {visual.mode === "and-vault"
            ? "MULTI-KEY VAULT (∧)"
            : visual.mode === "or-door"
              ? "CHOICE DOORS (∨)"
              : visual.mode === "forge"
                ? "KEYSMITH FORGE (→)"
                : visual.mode === "exists-chest"
                  ? "TREASURE CHEST (∃)"
                  : visual.mode === "forall-gate"
                    ? "UNIVERSAL GATE (∀)"
                    : "PROPOSITION = LOCK · PROOF = KEY"}
        </span>
        <span className="lad-badge">
          {renderInlineRichText(visual.lockExpr)}
        </span>
      </div>

      {/* Mode-specific Illustrated Animated SVG Stage */}
      <div className="lad-lock-visual-stage">
        <LockModeSceneSvg
          mode={visual.mode}
          unlocked={unlocked}
          isImpossible={isImpossibleSingle}
          keyInsertedFlags={safeInsertedKeys}
          selectedOrDoor={safeOrDoor}
          witnessValue={visual.witnessValue}
          forgeOutput={visual.forgeOutput}
          activeVisitor={activeVisitor}
          actionNonce={actionNonce}
          reducedMotion={reducedMotion}
          onSceneClick={handleSceneClick}
        />
      </div>

      <div className="lad-lock-stage">
        {/* Interactive Keys Column */}
        <div className="lad-lock-keys" role="group" aria-label="Proof keys">
          {visual.keys.map((k, idx) => {
            const active = isKeyInserted(idx);
            return (
              <button
                key={k.id}
                type="button"
                className={`lad-key-chip lad-role-${k.role} ${active ? "is-inserted" : ""}`}
                aria-pressed={active}
                onClick={() => handleKeyClick(idx)}
              >
                <svg className="lad-key-svg" viewBox="0 0 24 14" aria-hidden="true">
                  <circle cx="6" cy="7" r="4.2" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="M10.2 7H22M17 7v3.5M20.5 7v2.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <div className="lad-key-text">
                  <span className="lad-key-code">
                    {renderInlineRichText(k.label)}
                  </span>
                  <span className="lad-key-note">
                    {renderInlineRichText(k.fitsLabel)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Connector spark */}
        <div className={`lad-lock-arrow ${unlocked ? "is-unlocked" : ""}`} aria-hidden="true">
          {visual.mode === "forge" ? "⚒→" : unlocked ? "✨→" : "→"}
        </div>

        {/* Padlock / Chest / Vault Status Card */}
        <div className={`lad-padlock-card ${unlocked ? "is-unlocked" : ""}`}>
          <div className="lad-padlock-meta">
            <div className="lad-padlock-title">
              {renderInlineRichText(visual.lockTitle)}
            </div>
            {visual.witnessValue && (
              <div className="lad-witness-pill">
                Witness: {renderInlineRichText(visual.witnessValue)}
              </div>
            )}
            {visual.forgeOutput && (
              <div className="lad-witness-pill">
                Outputs: {renderInlineRichText(visual.forgeOutput)}
              </div>
            )}
            <div className={`lad-padlock-stamp ${unlocked ? "is-unlocked" : ""}`}>
              {renderInlineRichText(stampLabel)}
            </div>
            {/* Dedicated secondary reset/toggle controls */}
            {visual.mode === "and-vault" && (
              <div className="lad-lock-controls">
                <button
                  type="button"
                  className="lad-mini-chip"
                  onClick={() => {
                    setInsertedKeys(visual.keys.map(() => false));
                    setActionNonce((n) => n + 1);
                    onInteract?.();
                  }}
                >
                  ↺ Reset Vault
                </button>
              </div>
            )}
            {visual.mode === "exists-chest" && (
              <div className="lad-lock-controls">
                <button
                  type="button"
                  className="lad-mini-chip"
                  onClick={() => {
                    setChestOpen((v) => !v);
                    setActionNonce((n) => n + 1);
                    onInteract?.();
                  }}
                >
                  {chestOpen ? "Seal Chest" : "Open Chest"}
                </button>
              </div>
            )}
            {visual.mode === "forge" && (
              <div className="lad-lock-controls">
                <button
                  type="button"
                  className="lad-mini-chip"
                  onClick={() => {
                    setForged((v) => !v);
                    setActionNonce((n) => n + 1);
                    onInteract?.();
                  }}
                >
                  {forged ? "↺ Reset Forge" : "⚒ Strike Anvil"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Interactive visitor picker for ∀ (forall-gate) */}
      {visual.mode === "forall-gate" && visitors.length > 0 && (
        <div className="lad-visitor-bar">
          <span className="lad-visitor-label">Test any mystery input:</span>
          <div className="lad-visitor-pills">
            {visitors.map((v, idx) => (
              <button
                key={`${v}-${idx}`}
                type="button"
                className={`lad-mini-chip ${idx === safeVisitorIdx ? "is-active" : ""}`}
                aria-pressed={idx === safeVisitorIdx}
                onClick={() => {
                  setSelectedVisitorIdx(idx);
                  setActionNonce((n) => n + 1);
                  onInteract?.();
                }}
              >
                {renderInlineRichText(v)}
              </button>
            ))}
          </div>
          {activeVisitor && (
            <span className="lad-visitor-verdict">
              ✓ Gate works for <code>{activeVisitor}</code>!
            </span>
          )}
        </div>
      )}

      {visual.funCaption && (
        <div className="lad-callout">
          {renderInlineRichText(visual.funCaption)}
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 3. ADAPTER SOCKET — Illustrated Wall Outlet, Sliding Plug & Call-Site Lamp
 * ============================================================================ */
type AdapterSocketProps = PlayfulCommonProps & {
  visual: Extract<VisualState, { template: "adapter-socket" }>;
};

export const AdapterSocketView: React.FC<AdapterSocketProps> = ({
  visual,
  onInteract,
  reducedMotion = false
}) => {
  const uid = useSafeSvgId("lad-as");
  const defaultIdx = Math.max(
    0,
    visual.adapters.findIndex((a) => a.selected)
  );
  const [prevVisual, setPrevVisual] = useState(visual);
  const [selectedIdx, setSelectedIdx] = useState(defaultIdx);
  const [plugNonce, setPlugNonce] = useState(0);

  if (prevVisual !== visual) {
    setPrevVisual(visual);
    const nextIdx = visual.adapters.findIndex((a) => a.selected);
    setSelectedIdx(nextIdx >= 0 ? nextIdx : 0);
    setPlugNonce((n) => n + 1);
  }

  const safeIdx = clampIndex(selectedIdx, visual.adapters.length, 0);
  const active = visual.adapters[safeIdx] ?? visual.adapters[0]!;
  const powered = active.available;

  const handleSelectAdapter = (idx: number) => {
    setSelectedIdx(idx);
    setPlugNonce((n) => n + 1);
    onInteract?.();
  };

  return (
    <div
      className="lad-fun-wrap lad-step-anim"
      data-testid="lad-adapter-socket"
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">TYPE-CLASS MAGIC SOCKET</span>
        <span className="lad-fun-prompt">
          {renderInlineRichText(
            visual.promptHint ?? "Click any type to plug in its instance!"
          )}
        </span>
      </div>

      {/* Illustrated Wall Outlet + Sliding Molded Plug + Glowing Call-Site Lamp */}
      <div className="lad-socket-scene">
        <svg
          className="lad-socket-svg"
          viewBox="0 0 360 112"
          role="button"
          tabIndex={0}
          aria-label={`Wall socket ${visual.socketName} with ${active.typeName} plug: ${powered ? "powered" : "missing instance"}. Click to replay.`}
          onClick={() => {
            setPlugNonce((n) => n + 1);
            onInteract?.();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setPlugNonce((n) => n + 1);
              onInteract?.();
            }
          }}
        >
          <title>{`${visual.socketName} ← ${active.typeName} (${visual.callExample})`}</title>
          <defs>
            <linearGradient id={`${uid}-plate`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--lad-surface)" />
              <stop offset="100%" stopColor="var(--lad-surface-2)" />
            </linearGradient>
            <radialGradient id={`${uid}-lamp`} cx="50%" cy="46%" r="54%">
              <stop offset="0%" stopColor="var(--lad-value)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="var(--lad-value)" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect
            x="3"
            y="3"
            width="354"
            height="106"
            rx="12"
            fill="var(--lad-surface-2)"
            stroke={powered ? "var(--lad-value-border)" : "var(--lad-effect-border)"}
            strokeWidth="1.3"
          />

          {/* Left: Wall Outlet Faceplate */}
          <rect
            x="14"
            y="14"
            width="92"
            height="84"
            rx="10"
            fill={`url(#${uid}-plate)`}
            stroke={powered ? "var(--lad-type)" : "var(--lad-border-strong)"}
            strokeWidth="2"
          />
          <circle cx="60" cy="23" r="2.2" fill="var(--lad-border-strong)" />
          <circle cx="60" cy="90" r="2.2" fill="var(--lad-border-strong)" />
          {/* Status LED */}
          <circle
            cx="93"
            cy="25"
            r="4"
            fill={powered ? "var(--lad-value)" : "var(--lad-effect)"}
          />
          {/* Recessed Dual Brass Slots */}
          <rect
            x="34"
            y="34"
            width="52"
            height="34"
            rx="7"
            fill="var(--lad-type-bg)"
            stroke="var(--lad-type-border)"
            strokeWidth="1.5"
          />
          <rect x="46" y="42" width="6" height="18" rx="2" fill="var(--lad-type)" />
          <rect x="68" y="42" width="6" height="18" rx="2" fill="var(--lad-type)" />
          <text
            x="60"
            y="81"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="750"
            fill="var(--lad-ink)"
            fontFamily="var(--lad-font-mono)"
          >
            {truncateSvg(visual.socketName, 14)}
          </text>

          {/* Animated Sliding Molded Plug + Coiled Power Cord */}
          <g
            key={`plug-${active.id}-${plugNonce}`}
            className={`lad-as-plug-motion ${powered ? "is-powered" : "is-missing"}`}
            data-state={powered ? "powered" : "missing"}
            style={
              reducedMotion
                ? { transform: powered ? "translateX(-18px)" : "translateX(8px)" }
                : undefined
            }
          >
            {/* Copper prongs extending left */}
            <rect
              x="120"
              y="44"
              width="14"
              height="4.5"
              rx="1.5"
              fill={powered ? "var(--lad-value)" : "var(--lad-effect)"}
            />
            <rect
              x="120"
              y="55"
              width="14"
              height="4.5"
              rx="1.5"
              fill={powered ? "var(--lad-value)" : "var(--lad-effect)"}
            />
            {/* Molded Adapter Housing */}
            <rect
              x="133"
              y="32"
              width="82"
              height="40"
              rx="9"
              fill={powered ? "var(--lad-value-bg)" : "var(--lad-effect-bg)"}
              stroke={powered ? "var(--lad-value)" : "var(--lad-effect)"}
              strokeWidth="2.2"
            />
            <text
              x="174"
              y="50"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="800"
              fill="var(--lad-ink)"
              fontFamily="var(--lad-font-mono)"
            >
              {truncateSvg(active.typeName, 12)}
            </text>
            <text
              x="174"
              y="63"
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fill={powered ? "var(--lad-value)" : "var(--lad-effect)"}
              fontFamily="var(--lad-font-sans)"
            >
              {powered ? "✓ instance" : "✕ missing"}
            </text>
          </g>

          {/* Power cord from plug to call-site lamp */}
          <path
            d="M 214 52 C 228 52, 230 52, 248 52"
            fill="none"
            stroke={powered ? "var(--lad-value)" : "var(--lad-border-strong)"}
            strokeWidth={powered ? "3.2" : "2"}
            strokeDasharray={powered && !reducedMotion ? "5 4" : "4 3"}
            className={powered && !reducedMotion ? "lad-flow-line" : undefined}
          />

          {/* Bounce sparks when instance is missing */}
          {!powered && (
            <g key={`asp-${plugNonce}`} className="lad-as-sparks" aria-hidden="true">
              <polyline
                points="114,36 121,42 115,47"
                fill="none"
                stroke="var(--lad-effect)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline
                points="115,64 122,68 114,74"
                fill="none"
                stroke="var(--lad-effect)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* Right: Glowing Call-Site Lamp displaying visual.callExample */}
          <g>
            {powered && <circle cx="300" cy="48" r="40" fill={`url(#${uid}-lamp)`} />}
            <rect
              x="248"
              y="18"
              width="98"
              height="76"
              rx="10"
              fill="var(--lad-surface)"
              stroke={powered ? "var(--lad-value)" : "var(--lad-border-strong)"}
              strokeWidth={powered ? "2.2" : "1.4"}
            />
            {/* Lamp bulb icon */}
            <circle
              cx="297"
              cy="40"
              r="12"
              fill={powered ? "var(--lad-value-bg)" : "var(--lad-surface-2)"}
              stroke={powered ? "var(--lad-value)" : "var(--lad-ink-subtle)"}
              strokeWidth="2"
            />
            <text
              x="297"
              y="44"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill={powered ? "var(--lad-value)" : "var(--lad-ink-subtle)"}
            >
              {powered ? "⚡" : "○"}
            </text>
            <text
              x="297"
              y="66"
              textAnchor="middle"
              fontSize="8"
              fontWeight="750"
              fill="var(--lad-ink-subtle)"
              fontFamily="var(--lad-font-sans)"
            >
              CALL SITE
            </text>
            <text
              x="297"
              y="81"
              textAnchor="middle"
              fontSize="9"
              fontWeight="750"
              fill={powered ? "var(--lad-value)" : "var(--lad-ink-muted)"}
              fontFamily="var(--lad-font-mono)"
            >
              {truncateSvg(visual.callExample, 15)}
            </text>
          </g>
        </svg>
      </div>

      {/* Full untruncated Call-Site readout (never truncated!) */}
      <div className={`lad-socket-call-bar ${powered ? "is-powered" : "is-missing"}`}>
        <span className="lad-socket-call-label">
          {powered ? "⚡ Call site:" : "○ Call site:"}
        </span>
        <code className="lad-socket-call-code">{visual.callExample}</code>
      </div>

      {/* Preserved Board Readout (fluid-wrapping for 306px-398px) */}
      <div className="lad-socket-board">
        <div className={`lad-socket-wall ${powered ? "is-powered" : "is-missing"}`}>
          <div className="lad-socket-face" aria-hidden="true">
            <span className="lad-socket-prong" />
            <span className="lad-socket-prong" />
          </div>
          <div className="lad-socket-wall-copy">
            <div className="lad-socket-title">
              {renderInlineRichText(visual.socketName)}
            </div>
            <div className="lad-socket-sig">
              {renderInlineRichText(visual.socketSignature)}
            </div>
          </div>
        </div>

        <div className={`lad-socket-cable ${powered ? "is-powered" : "is-missing"}`}>
          <span>{powered ? "⚡ auto-wired" : "✕ missing"}</span>
        </div>

        <div className={`lad-socket-result ${powered ? "is-powered" : "is-missing"}`}>
          <div className="lad-socket-res-head">
            <strong>{renderInlineRichText(active.typeName)}</strong>
            {active.instanceName && (
              <span className="lad-badge">
                {renderInlineRichText(active.instanceName)}
              </span>
            )}
          </div>
          <div className="lad-socket-res-body">
            {powered ? (
              <>
                {hasInlineMarkdown(active.behavior) ? (
                  <span className="lad-socket-behavior">
                    {renderInlineRichText(active.behavior)}
                  </span>
                ) : (
                  <code>{active.behavior}</code>
                )}
                <span className="lad-socket-out">
                  ⟹ {renderInlineRichText(active.sampleResult)}
                </span>
              </>
            ) : (
              <span>
                No <code>instance</code> on the shelf for{" "}
                <code>{active.typeName}</code> yet!
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Instance Shelf */}
      <div className="lad-peg-tray" role="group" aria-label="Type class instances">
        {visual.adapters.map((ad, idx) => {
          const isSel = idx === safeIdx;
          return (
            <button
              key={ad.id}
              type="button"
              className={`lad-peg-btn ${isSel ? "is-selected" : ""} ${
                isSel ? (ad.available ? "is-fit" : "is-bonk") : ""
              }`}
              onClick={() => handleSelectAdapter(idx)}
              aria-pressed={isSel}
            >
              <span className="lad-peg-val">
                {renderInlineRichText(ad.typeName)}
              </span>
              <span className="lad-peg-type">
                {ad.available ? "✓ instance" : "✕ none"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================================
 * 4. DOMINO CHAIN — Illustrated Tabletop Arena, customStatus & Clickable Tiles
 * ============================================================================ */
type DominoChainProps = PlayfulCommonProps & {
  visual: Extract<VisualState, { template: "domino-chain" }>;
};

export const DominoChainView: React.FC<DominoChainProps> = ({
  visual,
  onInteract,
  reducedMotion = false
}) => {
  const uid = useSafeSvgId("lad-dc");
  const [prevVisual, setPrevVisual] = useState(visual);
  const [simMode, setSimMode] = useState<
    "default" | "push" | "no-base" | "no-step"
  >("default");
  const [inspectedIdx, setInspectedIdx] = useState<number | null>(null);
  const [cascadeNonce, setCascadeNonce] = useState(0);

  if (prevVisual !== visual) {
    setPrevVisual(visual);
    setSimMode("default");
    setInspectedIdx(null);
    setCascadeNonce((n) => n + 1);
  }

  const baseOk =
    simMode === "no-base"
      ? false
      : simMode === "push"
        ? true
        : visual.baseProved;
  const stepOk =
    simMode === "no-step"
      ? false
      : simMode === "push"
        ? true
        : visual.stepProved;

  const isDominoFallen = (
    idx: number,
    defaultFallen: boolean | undefined
  ): boolean => {
    if (simMode === "default") return Boolean(defaultFallen);
    if (!baseOk) return false;
    if (idx === 0) return true;
    return stepOk;
  };

  // Honor visual.customStatus verbatim (never leak hardcoded "k → k+1"!)
  const statusText = !baseOk
    ? (visual.customStatus?.brokenBase ??
      "Base case (0) not pushed → every domino stays standing!")
    : !stepOk
      ? (visual.customStatus?.brokenStep ??
        "Step rule (k → k+1) missing → chain stops right after 0!")
      : (visual.customStatus?.pushed ??
        "Base (0) tips + Step (k → k+1) holds → ALL dominoes fall forever!");

  const safeInspectedIdx =
    inspectedIdx !== null && visual.dominoes.length > 0
      ? clampIndex(inspectedIdx, visual.dominoes.length, 0)
      : null;
  const inspectedDomino =
    safeInspectedIdx !== null ? visual.dominoes[safeInspectedIdx] ?? null : null;
  const prevDomino =
    safeInspectedIdx !== null && safeInspectedIdx > 0
      ? visual.dominoes[safeInspectedIdx - 1] ?? null
      : null;
  const inspectedFallen =
    safeInspectedIdx !== null && inspectedDomino
      ? isDominoFallen(safeInspectedIdx, inspectedDomino.fallen)
      : false;

  return (
    <div
      className="lad-fun-wrap lad-step-anim"
      data-testid="lad-domino-chain"
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">
          {visual.title.replace(/`/g, "").replace(/\*\*([^*]+)\*\*/g, "$1")}
        </span>
        <span className="lad-badge">{renderInlineRichText(visual.stepRule)}</span>
      </div>

      {/* Illustrated Tabletop Arena */}
      <div className="lad-domino-arena">
        <div className="lad-domino-arena-bar">
          <svg
            className="lad-domino-cue-svg"
            viewBox="0 0 180 28"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`${uid}-rail`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={baseOk ? "var(--lad-value)" : "var(--lad-effect)"} />
                <stop offset="100%" stopColor="var(--lad-type)" />
              </linearGradient>
            </defs>
            {baseOk ? (
              <g key={`push-${cascadeNonce}`}>
                <rect x="4" y="4" width="24" height="20" rx="6" fill="var(--lad-value-bg)" stroke="var(--lad-value)" strokeWidth="1.6" />
                <path d="M 11 14 H 22 M 18 10 L 22 14 L 18 18" fill="none" stroke="var(--lad-value)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="32" y1="14" x2="174" y2="14" stroke={`url(#${uid}-rail)`} strokeWidth="2.2" strokeDasharray={stepOk ? "5 3" : "2 4"} />
              </g>
            ) : (
              <g>
                <rect x="4" y="4" width="24" height="20" rx="6" fill="var(--lad-effect-bg)" stroke="var(--lad-effect)" strokeWidth="1.6" />
                <path d="M 12 10 L 20 18 M 20 10 L 12 18" fill="none" stroke="var(--lad-effect)" strokeWidth="2" strokeLinecap="round" />
                <line x1="32" y1="14" x2="174" y2="14" stroke="var(--lad-border-strong)" strokeWidth="2" strokeDasharray="3 4" />
              </g>
            )}
          </svg>
          <span className="lad-domino-base-pill">
            Base: {renderInlineRichText(visual.baseLabel)}
          </span>
        </div>

        {/* Interactive Clickable Domino Track */}
        <div
          className="lad-domino-track"
          role="group"
          aria-label="Induction dominoes — click any domino to inspect its step"
        >
          {visual.dominoes.map((dom, idx) => {
            const fallen = isDominoFallen(idx, dom.fallen);
            const gapBroken = idx === 0 && !stepOk;
            const isInspected = safeInspectedIdx === idx;
            return (
              <React.Fragment key={`dom-${idx}`}>
                <button
                  type="button"
                  className={`lad-domino-slot lad-domino-btn ${isInspected ? "is-selected" : ""}`}
                  aria-pressed={isInspected}
                  aria-label={`Domino ${dom.label}${dom.note ? ` (${dom.note})` : ""} — ${fallen ? "fallen" : "standing"}. Click to inspect.`}
                  onClick={() => {
                    setInspectedIdx((prev) => (prev === idx ? null : idx));
                    onInteract?.();
                  }}
                >
                  <span className={`lad-domino-check ${fallen ? "is-shown" : ""}`}>
                    ✓
                  </span>
                  <span
                    className={`lad-domino-tile ${fallen ? "is-fallen" : ""} ${
                      dom.highlight ? "is-highlight" : ""
                    } ${isInspected ? "is-inspected" : ""}`}
                    style={{
                      transitionDelay: reducedMotion ? "0ms" : `${idx * 90}ms`
                    }}
                  >
                    <span className="lad-domino-num">
                      {renderInlineRichText(dom.label)}
                    </span>
                    <span className="lad-domino-dots" aria-hidden="true">••</span>
                  </span>
                  {dom.note && (
                    <span className="lad-domino-note">
                      {renderInlineRichText(dom.note)}
                    </span>
                  )}
                </button>
                {gapBroken && (
                  <div className="lad-domino-gap" title="Step rule broken!">
                    ✕ gap
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="lad-domino-table-edge" aria-hidden="true" />
      </div>

      {/* Individual Domino Step Inspector (separate from .lad-domino-status!) */}
      {inspectedDomino && safeInspectedIdx !== null && (
        <div className="lad-domino-inspect" role="region" aria-live="polite">
          <div className="lad-domino-inspect-head">
            <strong>
              {safeInspectedIdx === 0 ? (
                <>Base Case: {renderInlineRichText(inspectedDomino.label)}</>
              ) : (
                <>
                  Step Link:{" "}
                  {renderInlineRichText(prevDomino?.label ?? "prev")} →{" "}
                  {renderInlineRichText(inspectedDomino.label)}
                </>
              )}
            </strong>
            <span
              className={`lad-domino-inspect-pill ${
                inspectedFallen ? "is-fallen" : "is-standing"
              }`}
            >
              {inspectedFallen ? "✓ Toppled" : "Still Standing"}
            </span>
          </div>
          <div className="lad-domino-inspect-body">
            {safeInspectedIdx === 0 ? (
              <>
                Starting trigger: <strong>{renderInlineRichText(visual.baseLabel)}</strong>
                {inspectedDomino.note ? (
                  <> ({renderInlineRichText(inspectedDomino.note)})</>
                ) : null}
                .{" "}
                {baseOk
                  ? "This first domino is pushed and kicks off the chain!"
                  : "Because the base case is blocked, the cascade never starts."}
              </>
            ) : (
              <>
                Rule: <strong>{renderInlineRichText(visual.stepRule)}</strong>.{" "}
                {!baseOk ? (
                  "Waiting on the base push — nothing upstream fell yet."
                ) : !stepOk ? (
                  "The broken step gap stopped the wave before reaching this domino!"
                ) : (
                  <>
                    Tipping{" "}
                    {renderInlineRichText(prevDomino?.label ?? "previous")}{" "}
                    knocks over {renderInlineRichText(inspectedDomino.label)}
                    {inspectedDomino.note ? (
                      <> ({renderInlineRichText(inspectedDomino.note)})</>
                    ) : null}
                    .
                  </>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* Status + Interactive Push / Break Controls */}
      <div className="lad-domino-footer">
        <div className="lad-domino-status">{renderInlineRichText(statusText)}</div>
        {visual.interactive && (
          <div className="lad-domino-btns">
            <button
              type="button"
              className={`lad-mini-chip ${simMode === "push" ? "is-active" : ""}`}
              aria-pressed={simMode === "push"}
              onClick={() => {
                setSimMode("push");
                setCascadeNonce((n) => n + 1);
                onInteract?.();
              }}
            >
              ▶ Push Base
            </button>
            <button
              type="button"
              className={`lad-mini-chip ${simMode === "no-base" ? "is-active" : ""}`}
              aria-pressed={simMode === "no-base"}
              onClick={() => {
                setSimMode("no-base");
                onInteract?.();
              }}
            >
              Break Base
            </button>
            <button
              type="button"
              className={`lad-mini-chip ${simMode === "no-step" ? "is-active" : ""}`}
              aria-pressed={simMode === "no-step"}
              onClick={() => {
                setSimMode("no-step");
                onInteract?.();
              }}
            >
              Break Step
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
