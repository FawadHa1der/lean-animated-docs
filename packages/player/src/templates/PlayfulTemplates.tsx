import React, { useEffect, useState } from "react";
import type { VisualState } from "@lad/core";

/* ============================================================================
 * 1. SHAPE SORTER — Playable Type-Checking Toy Box & Egg-Carton Dependent Slots
 * ============================================================================ */
type ShapeSorterProps = {
  visual: Extract<VisualState, { template: "shape-sorter" }>;
};

const SlotCutoutSvg: React.FC<{
  shape: "circle" | "pill" | "diamond" | "hex" | "carton";
  accepted: boolean | null;
}> = ({ shape, accepted }) => {
  const stroke =
    accepted === true
      ? "var(--lad-value)"
      : accepted === false
        ? "var(--lad-effect)"
        : "var(--lad-type)";
  const fill =
    accepted === true
      ? "var(--lad-value-bg)"
      : accepted === false
        ? "var(--lad-effect-bg)"
        : "var(--lad-type-bg)";

  return (
    <svg className="lad-sorter-shape-svg" viewBox="0 0 64 56" aria-hidden="true">
      {shape === "circle" && (
        <circle
          cx="32"
          cy="28"
          r="21"
          fill={fill}
          stroke={stroke}
          strokeWidth="2.8"
          strokeDasharray={accepted === true ? undefined : "5 3"}
        />
      )}
      {shape === "pill" && (
        <rect
          x="6"
          y="12"
          width="52"
          height="32"
          rx="16"
          fill={fill}
          stroke={stroke}
          strokeWidth="2.8"
          strokeDasharray={accepted === true ? undefined : "5 3"}
        />
      )}
      {shape === "diamond" && (
        <polygon
          points="32,5 57,28 32,51 7,28"
          fill={fill}
          stroke={stroke}
          strokeWidth="2.8"
          strokeLinejoin="round"
          strokeDasharray={accepted === true ? undefined : "5 3"}
        />
      )}
      {shape === "hex" && (
        <polygon
          points="19,7 45,7 57,28 45,49 19,49 7,28"
          fill={fill}
          stroke={stroke}
          strokeWidth="2.8"
          strokeLinejoin="round"
          strokeDasharray={accepted === true ? undefined : "5 3"}
        />
      )}
      {shape === "carton" && (
        <g>
          <rect
            x="4"
            y="10"
            width="56"
            height="36"
            rx="8"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.5"
          />
          <circle cx="17" cy="28" r="7" fill="var(--lad-surface)" stroke={stroke} strokeWidth="1.8" />
          <circle cx="32" cy="28" r="7" fill="var(--lad-surface)" stroke={stroke} strokeWidth="1.8" />
          <circle cx="47" cy="28" r="7" fill="var(--lad-surface)" stroke={stroke} strokeWidth="1.8" />
        </g>
      )}
      {accepted === true && (
        <path
          d="M23 28.5l6 6 12-13"
          fill="none"
          stroke="var(--lad-value)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {accepted === false && (
        <path
          d="M24 20l16 16M40 20L24 36"
          fill="none"
          stroke="var(--lad-effect)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
};

export const ShapeSorterView: React.FC<ShapeSorterProps> = ({ visual }) => {
  const defaultIdx = Math.max(
    0,
    visual.pegs.findIndex((p) => p.selected)
  );
  const [activeIdx, setActiveIdx] = useState<number>(defaultIdx);
  const [animNonce, setAnimNonce] = useState<number>(0);

  useEffect(() => {
    const idx = visual.pegs.findIndex((p) => p.selected);
    setActiveIdx(idx >= 0 ? idx : 0);
  }, [visual]);

  const activePeg = visual.pegs[activeIdx] ?? visual.pegs[0]!;
  const fits = activePeg.fits;

  return (
    <div className="lad-fun-wrap lad-step-anim" data-testid="lad-shape-sorter">
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">SHAPE SORTER</span>
        <span className="lad-fun-prompt">
          {(visual.promptHint ?? "Click any peg to test if Lean accepts it!").replace(/`/g, "")}
        </span>
      </div>

      {/* Target Type Slot */}
      <div
        key={`${activePeg.id}-${animNonce}`}
        className={`lad-sorter-slot ${fits ? "is-fit" : "is-bonk"}`}
      >
        <SlotCutoutSvg shape={visual.slotShape} accepted={fits} />
        <div className="lad-sorter-slot-body">
          <div className="lad-sorter-slot-title">
            <span>{visual.slotTitle}</span>
            <span className="lad-badge">{visual.slotType}</span>
          </div>
          <div className="lad-sorter-slot-hint">{visual.slotHint}</div>

          {visual.cartonSlots && visual.cartonSlots.length > 0 && (
            <div className="lad-carton-row">
              {visual.cartonSlots.map((slotVal, idx) => (
                <div key={`egg-${idx}`} className="lad-carton-cell">
                  <span className="lad-carton-idx">#{idx}</span>
                  <strong>{slotVal}</strong>
                </div>
              ))}
            </div>
          )}

          <div className={`lad-sorter-reaction ${fits ? "is-fit" : "is-bonk"}`}>
            <span>{fits ? "✓ Fits!" : "✕ Bonk!"}</span>
            <span>{activePeg.reaction}</span>
          </div>
        </div>
      </div>

      {/* Interactive Peg Tray */}
      <div className="lad-peg-tray" role="group" aria-label="Test values">
        {visual.pegs.map((peg, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={peg.id}
              type="button"
              className={`lad-peg-btn ${isSelected ? "is-selected" : ""} ${
                isSelected ? (peg.fits ? "is-fit" : "is-bonk") : ""
              }`}
              onClick={() => {
                setActiveIdx(idx);
                setAnimNonce((n) => n + 1);
              }}
              aria-pressed={isSelected}
            >
              <span className="lad-peg-val">{peg.label}</span>
              <span className="lad-peg-type">: {peg.typeName}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. LOCK & KEY — Propositions as Locks, Proofs as Keys (Curry-Howard + Logic)
 * ============================================================================ */
type LockAndKeyProps = {
  visual: Extract<VisualState, { template: "lock-and-key" }>;
};

export const LockAndKeyView: React.FC<LockAndKeyProps> = ({ visual }) => {
  const [selectedVisitorIdx, setSelectedVisitorIdx] = useState(0);
  const [selectedOrDoor, setSelectedOrDoor] = useState(0);

  useEffect(() => {
    setSelectedVisitorIdx(0);
    setSelectedOrDoor(0);
  }, [visual]);

  const visitors = visual.visitors ?? [];
  const activeVisitor = visitors[selectedVisitorIdx];
  const unlocked = visual.unlocked;

  return (
    <div className="lad-fun-wrap lad-step-anim" data-testid="lad-lock-and-key">
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">
          {visual.mode === "and-vault"
            ? "TWO-KEY VAULT (∧)"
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
        <span className="lad-badge">{visual.lockExpr}</span>
      </div>

      <div className="lad-lock-stage">
        {/* Keys column */}
        <div className="lad-lock-keys">
          {visual.keys.map((k, idx) => {
            const isDoorPicked = visual.mode === "or-door" && idx === selectedOrDoor;
            const active = Boolean(k.inserted || isDoorPicked);
            return (
              <button
                key={k.id}
                type="button"
                className={`lad-key-chip lad-role-${k.role} ${active ? "is-inserted" : ""}`}
                onClick={() => {
                  if (visual.mode === "or-door") setSelectedOrDoor(idx);
                }}
              >
                <svg className="lad-key-svg" viewBox="0 0 24 14" aria-hidden="true">
                  <circle cx="6" cy="7" r="4.2" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="M10.2 7H22M17 7v3.5M20.5 7v2.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <div className="lad-key-text">
                  <span className="lad-key-code">{k.label}</span>
                  <span className="lad-key-note">{k.fitsLabel}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Connector spark */}
        <div className={`lad-lock-arrow ${unlocked ? "is-unlocked" : ""}`} aria-hidden="true">
          {visual.mode === "forge" ? "⚙→" : unlocked ? "✨→" : "→"}
        </div>

        {/* Padlock / Chest / Gate */}
        <div className={`lad-padlock-card ${unlocked ? "is-unlocked" : ""}`}>
          <svg className="lad-padlock-svg" viewBox="0 0 64 68" aria-hidden="true">
            {/* Shackle (lifts and tilts open when unlocked!) */}
            <path
              d="M20 30V20a12 12 0 0 1 24 0v10"
              fill="none"
              stroke={unlocked ? "var(--lad-value)" : "var(--lad-prop)"}
              strokeWidth="4.5"
              strokeLinecap="round"
              style={{
                transformOrigin: "44px 30px",
                transform: unlocked ? "translateY(-7px) rotate(24deg)" : "none",
                transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)"
              }}
            />
            {/* Lock body */}
            <rect
              x="12"
              y="28"
              width="40"
              height="32"
              rx="8"
              fill={unlocked ? "var(--lad-value-bg)" : "var(--lad-prop-bg)"}
              stroke={unlocked ? "var(--lad-value)" : "var(--lad-prop)"}
              strokeWidth="2.6"
            />
            {/* Keyhole or Check */}
            {unlocked ? (
              <path
                d="M24 44l5.5 5.5L41 38"
                fill="none"
                stroke="var(--lad-value)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <g fill="var(--lad-prop)">
                <circle cx="32" cy="41" r="3.6" />
                <path d="M30 43h4l1 8h-6z" />
              </g>
            )}
            {/* Celebratory sparkle dots when unlocked */}
            {unlocked && (
              <g fill="var(--lad-value)">
                <circle cx="8" cy="18" r="2.2" />
                <circle cx="56" cy="14" r="2.5" />
                <circle cx="58" cy="28" r="1.8" />
              </g>
            )}
          </svg>

          <div className="lad-padlock-meta">
            <div className="lad-padlock-title">{visual.lockTitle}</div>
            {visual.witnessValue && (
              <div className="lad-witness-pill">Witness: {visual.witnessValue}</div>
            )}
            {visual.forgeOutput && (
              <div className="lad-witness-pill">Outputs: {visual.forgeOutput}</div>
            )}
            <div className={`lad-padlock-stamp ${unlocked ? "is-unlocked" : ""}`}>
              {unlocked ? (visual.stampText ?? "✓ UNLOCKED · ∎ QED") : "Locked — needs proof key"}
            </div>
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
                key={v}
                type="button"
                className={`lad-mini-chip ${idx === selectedVisitorIdx ? "is-active" : ""}`}
                onClick={() => setSelectedVisitorIdx(idx)}
              >
                {v}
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

      {visual.funCaption && <div className="lad-callout">{visual.funCaption}</div>}
    </div>
  );
};

/* ============================================================================
 * 3. ADAPTER SOCKET — Playable Type-Class Synthesizer ("Magic Wall Outlet")
 * ============================================================================ */
type AdapterSocketProps = {
  visual: Extract<VisualState, { template: "adapter-socket" }>;
};

export const AdapterSocketView: React.FC<AdapterSocketProps> = ({ visual }) => {
  const defaultIdx = Math.max(
    0,
    visual.adapters.findIndex((a) => a.selected)
  );
  const [selectedIdx, setSelectedIdx] = useState(defaultIdx);

  useEffect(() => {
    const idx = visual.adapters.findIndex((a) => a.selected);
    setSelectedIdx(idx >= 0 ? idx : 0);
  }, [visual]);

  const active = visual.adapters[selectedIdx] ?? visual.adapters[0]!;

  return (
    <div className="lad-fun-wrap lad-step-anim" data-testid="lad-adapter-socket">
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">TYPE-CLASS MAGIC SOCKET</span>
        <span className="lad-fun-prompt">
          {(visual.promptHint ?? "Click any type to plug in its instance!").replace(/`/g, "")}
        </span>
      </div>

      <div className="lad-socket-board">
        {/* Universal Outlet */}
        <div className={`lad-socket-wall ${active.available ? "is-powered" : "is-missing"}`}>
          <div className="lad-socket-face">
            <span className="lad-socket-prong" />
            <span className="lad-socket-prong" />
          </div>
          <div>
            <div className="lad-socket-title">{visual.socketName}</div>
            <div className="lad-socket-sig">{visual.socketSignature}</div>
          </div>
        </div>

        {/* Animated Synth Cable */}
        <div className={`lad-socket-cable ${active.available ? "is-powered" : "is-missing"}`}>
          <span>{active.available ? "⚡ auto-wired" : "✕ missing"}</span>
        </div>

        {/* Active Plugged Adapter Result */}
        <div className={`lad-socket-result ${active.available ? "is-powered" : "is-missing"}`}>
          <div className="lad-socket-res-head">
            <strong>{active.typeName}</strong>
            {active.instanceName && (
              <span className="lad-badge">{active.instanceName}</span>
            )}
          </div>
          <div className="lad-socket-res-body">
            {active.available ? (
              <>
                <code>{active.behavior}</code>
                <span className="lad-socket-out">⟹ {active.sampleResult}</span>
              </>
            ) : (
              <span>No <code>instance</code> on the shelf for <code>{active.typeName}</code> yet!</span>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Instance Shelf */}
      <div className="lad-peg-tray" role="group" aria-label="Type class instances">
        {visual.adapters.map((ad, idx) => {
          const isSel = idx === selectedIdx;
          return (
            <button
              key={ad.id}
              type="button"
              className={`lad-peg-btn ${isSel ? "is-selected" : ""} ${
                isSel ? (ad.available ? "is-fit" : "is-bonk") : ""
              }`}
              onClick={() => setSelectedIdx(idx)}
              aria-pressed={isSel}
            >
              <span className="lad-peg-val">{ad.typeName}</span>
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
 * 4. DOMINO CHAIN — Playable Mathematical Induction & Termination Cascade
 * ============================================================================ */
type DominoChainProps = {
  visual: Extract<VisualState, { template: "domino-chain" }>;
};

export const DominoChainView: React.FC<DominoChainProps> = ({ visual }) => {
  const [simMode, setSimMode] = useState<"default" | "push" | "no-base" | "no-step">(
    "default"
  );

  useEffect(() => {
    setSimMode("default");
  }, [visual]);

  const baseOk = simMode === "no-base" ? false : simMode === "push" ? true : visual.baseProved;
  const stepOk = simMode === "no-step" ? false : simMode === "push" ? true : visual.stepProved;

  const isDominoFallen = (idx: number, defaultFallen: boolean | undefined): boolean => {
    if (simMode === "default") return Boolean(defaultFallen);
    if (!baseOk) return false;
    if (idx === 0) return true;
    return stepOk;
  };

  return (
    <div className="lad-fun-wrap lad-step-anim" data-testid="lad-domino-chain">
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">{visual.title.replace(/`/g, "")}</span>
        <span className="lad-badge">{visual.stepRule}</span>
      </div>

      {/* Domino Track */}
      <div className="lad-domino-track">
        {visual.dominoes.map((dom, idx) => {
          const fallen = isDominoFallen(idx, dom.fallen);
          const gapBroken = idx === 0 && !stepOk;
          return (
            <React.Fragment key={`dom-${idx}`}>
              <div className="lad-domino-slot">
                <span className={`lad-domino-check ${fallen ? "is-shown" : ""}`}>
                  ✓
                </span>
                <div
                  className={`lad-domino-tile ${fallen ? "is-fallen" : ""} ${
                    dom.highlight ? "is-highlight" : ""
                  }`}
                  style={{ transitionDelay: `${idx * 95}ms` }}
                >
                  <span className="lad-domino-num">{dom.label}</span>
                  <span className="lad-domino-dots" aria-hidden="true">••</span>
                </div>
                {dom.note && <span className="lad-domino-note">{dom.note}</span>}
              </div>
              {gapBroken && (
                <div className="lad-domino-gap" title="Step rule broken!">
                  ✕ gap
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Status + Interactive Push / Break Controls */}
      <div className="lad-domino-footer">
        <div className="lad-domino-status">
          {!baseOk
            ? "Base case (0) not pushed → every domino stays standing!"
            : !stepOk
              ? "Step rule (k → k+1) missing → chain stops right after 0!"
              : "Base (0) tips + Step (k → k+1) holds → ALL dominoes fall forever!"}
        </div>
        {visual.interactive && (
          <div className="lad-domino-btns">
            <button
              type="button"
              className={`lad-mini-chip ${simMode === "push" ? "is-active" : ""}`}
              onClick={() => setSimMode("push")}
            >
              ▶ Push Base
            </button>
            <button
              type="button"
              className={`lad-mini-chip ${simMode === "no-base" ? "is-active" : ""}`}
              onClick={() => setSimMode("no-base")}
            >
              Break Base
            </button>
            <button
              type="button"
              className={`lad-mini-chip ${simMode === "no-step" ? "is-active" : ""}`}
              onClick={() => setSimMode("no-step")}
            >
              Break Step
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
