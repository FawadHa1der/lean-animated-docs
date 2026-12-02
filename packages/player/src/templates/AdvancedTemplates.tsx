import React from "react";
import type { VisualState } from "@lad/core";

function renderInlineCode(text: string): React.ReactNode {
  return text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code key={i}>{part.slice(1, -1)}</code>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

type MentalBridgeProps = {
  visual: Extract<VisualState, { template: "mental-bridge" }>;
};

export const MentalBridgeView: React.FC<MentalBridgeProps> = ({ visual }) => {
  return (
    <div className="lad-mb-wrap lad-step-anim">
      <div className="lad-mb-grid">
        <div className="lad-mb-pane">
          <div className="lad-mb-pane-head">
            <span className="lad-mb-tag">Familiar</span>
            <span>{visual.fromLang}</span>
          </div>
          <pre>{visual.fromCode}</pre>
        </div>
        <div className="lad-mb-pane is-lean">
          <div className="lad-mb-pane-head">
            <span className="lad-mb-tag is-lean">In Lean</span>
            <span>{visual.toLang}</span>
          </div>
          <pre>{visual.toCode}</pre>
        </div>
      </div>

      <div className="lad-mb-mappings">
        {visual.mappings.map((m, idx) => (
          <div
            key={`mb-${idx}`}
            className={`lad-mb-map-row ${m.active ? "is-active" : ""}`}
            style={{ animationDelay: `${idx * 85}ms` }}
          >
            <code className="lad-mb-from">{m.fromTerm}</code>
            <span className="lad-mb-arrow" aria-hidden="true">
              ⟶
            </span>
            <code className="lad-mb-to">{m.toTerm}</code>
            <span className="lad-mb-note">{m.note}</span>
          </div>
        ))}
      </div>

      {visual.insightBanner && (
        <div className="lad-callout">
          {renderInlineCode(visual.insightBanner)}
        </div>
      )}
    </div>
  );
};

type InductiveTreeProps = {
  visual: Extract<VisualState, { template: "inductive-tree" }>;
};

export const InductiveTreeView: React.FC<InductiveTreeProps> = ({ visual }) => {
  const count = visual.branches.length;
  const hasActive = visual.branches.some((b) => b.active);

  return (
    <div className="lad-tree-wrap lad-step-anim">
      <div className="lad-tree-root">
        <div className="lad-tree-root-kicker">VALUE TO INSPECT</div>
        <div className="lad-tree-root-label">{visual.rootLabel}</div>
        <div className="lad-tree-root-type">{visual.rootType}</div>
      </div>

      <svg
        viewBox="0 0 320 34"
        style={{ width: "100%", maxWidth: 350, height: 32, overflow: "visible" }}
        aria-hidden="true"
      >
        {visual.branches.map((b, idx) => {
          const x = ((idx + 0.5) / count) * 320;
          const active = Boolean(b.active);
          const pathD = `M 160 0 C 160 16, ${x} 14, ${x} 34`;
          return (
            <g key={`edge-${idx}`}>
              <path
                d={pathD}
                fill="none"
                stroke={active ? "var(--lad-accent)" : "var(--lad-border-strong)"}
                strokeWidth={active ? 2.5 : 1.5}
                strokeDasharray={active ? "5 4" : undefined}
                className={active ? "lad-flow-line is-active" : undefined}
              />
              {active && (
                <circle r="3.5" fill="var(--lad-accent)">
                  <animateMotion dur="1.5s" repeatCount="indefinite" path={pathD} />
                </circle>
              )}
            </g>
          );
        })}
      </svg>

      <div className="lad-tree-branches">
        {visual.branches.map((b, idx) => (
          <div
            key={`br-${idx}`}
            className={`lad-tree-branch lad-role-${b.role} ${
              b.active ? "is-active" : hasActive ? "is-dim" : ""
            }`}
            style={{ animationDelay: `${idx * 90}ms` }}
          >
            <div className="lad-tree-branch-top">
              <span className="lad-tree-ctor">{b.ctor}</span>
              {b.active && <span className="lad-tree-match">✓ Match</span>}
            </div>
            <div className="lad-tree-payload">{b.payload}</div>
            {b.result && (
              <div className="lad-tree-result">
                <span>Result ⟹</span> <strong>{b.result}</strong>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

type MonadRailwayProps = {
  visual: Extract<VisualState, { template: "monad-railway" }>;
};

export const MonadRailwayView: React.FC<MonadRailwayProps> = ({ visual }) => {
  const [forceDetour, setForceDetour] = React.useState<boolean | null>(null);

  React.useEffect(() => {
    setForceDetour(null);
  }, [visual]);

  const n = visual.stations.length;
  const width = 420;
  const railTopY = 22;
  const stationY = 68;
  const bypassY = 138;
  const padX = 58;
  const span = width - padX * 2;
  const xs = visual.stations.map((_, i) =>
    n === 1 ? width / 2 : padX + (i * span) / (n - 1)
  );

  const detourAt = Math.min(visual.interactiveDetourAt ?? Math.min(1, n - 1), n - 1);
  const effectiveStations = visual.stations.map((st, idx) => {
    if (forceDetour === null) return st;
    if (forceDetour) {
      if (idx < detourAt) return { ...st, status: "pass" as const };
      if (idx === detourAt) return { ...st, status: "short-circuit" as const };
      return { ...st, status: "idle" as const };
    }
    return { ...st, status: idx === n - 1 ? ("active" as const) : ("pass" as const) };
  });

  const onHappy =
    forceDetour === null ? visual.token.track === "happy" : !forceDetour;
  const clampedIdx =
    forceDetour === null
      ? Math.min(Math.max(visual.token.atStation, 0), n - 1)
      : forceDetour
        ? detourAt
        : n - 1;
  const tokenLabel =
    forceDetour === null
      ? visual.token.label
      : forceDetour
        ? (visual.detourLabel ?? "none / err")
        : "ok ✓";
  const tokenX = xs[clampedIdx] ?? padX;
  const tokenY = onHappy ? railTopY : bypassY;

  return (
    <div className="lad-rail-wrap lad-step-anim">
      <div className="lad-rail-legend">
        <strong style={{ color: "var(--lad-ink)" }}>{visual.monadName}</strong>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span className={`lad-rail-pill ${onHappy ? "is-happy" : "is-bypass"}`}>
            {onHappy ? `✓ ${visual.happyLabel}` : `⇣ ${visual.bypassLabel}`}
          </span>
          <button
            type="button"
            className="lad-mini-chip"
            onClick={() => setForceDetour((prev) => (prev === null ? onHappy : !prev))}
            title="Flip the railway switch to test happy path vs error short-circuit!"
          >
            {onHappy ? "⚡ Test Failure" : "✓ Test Happy Path"}
          </button>
        </div>
      </div>

      <svg
        className="lad-rail-svg"
        viewBox={`0 0 ${width} 176`}
        role="img"
        aria-label={`${visual.monadName} railway pipeline`}
      >
        {/* Top carrier rail (keeps animated train above station boxes with zero text overlap) */}
        <line
          x1={22}
          y1={railTopY}
          x2={width - 22}
          y2={railTopY}
          stroke="var(--lad-value-border)"
          strokeWidth="2"
          strokeDasharray="3 4"
        />

        {/* Happy Track connecting stations */}
        <line
          x1={22}
          y1={stationY}
          x2={width - 22}
          y2={stationY}
          stroke="var(--lad-value-border)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Bypass Track */}
        <line
          x1={22}
          y1={bypassY}
          x2={width - 22}
          y2={bypassY}
          stroke="var(--lad-effect-border)"
          strokeWidth="3.5"
          strokeDasharray="6 5"
          strokeLinecap="round"
        />

        {/* Curved switch rails from each station down to bypass track */}
        {effectiveStations.map((st, idx) => {
          const x = xs[idx]!;
          const tripped = st.status === "short-circuit";
          const switchPath = `M ${x} ${stationY + 22} C ${x + 14} ${stationY + 46}, ${x + 10} ${bypassY - 18}, ${Math.min(x + 34, width - 26)} ${bypassY}`;
          return (
            <g key={`sw-${idx}`}>
              <path
                d={switchPath}
                fill="none"
                stroke={tripped ? "var(--lad-effect)" : "var(--lad-border-strong)"}
                strokeWidth={tripped ? 3.2 : 1.5}
                strokeDasharray={tripped ? "5 3" : undefined}
                className={tripped ? "lad-flow-line" : undefined}
              />
              {tripped && (
                <circle r="3.5" fill="var(--lad-effect)">
                  <animateMotion
                    dur="1.4s"
                    repeatCount="indefinite"
                    path={switchPath}
                  />
                </circle>
              )}
            </g>
          );
        })}

        {/* Stations */}
        {effectiveStations.map((st, idx) => {
          const x = xs[idx]!;
          const isShort = st.status === "short-circuit";
          const isSkipped = !onHappy && idx > clampedIdx;
          const isActive = st.status === "active";
          const fill = isShort
            ? "var(--lad-effect-bg)"
            : st.status === "pass" || isActive
              ? "var(--lad-value-bg)"
              : "var(--lad-surface)";
          const stroke = isShort
            ? "var(--lad-effect)"
            : st.status === "pass" || isActive
              ? "var(--lad-value)"
              : "var(--lad-border-strong)";
          return (
            <g key={`st-${idx}`} opacity={isSkipped ? 0.45 : 1}>
              <rect
                x={x - 46}
                y={stationY - 22}
                width={92}
                height={44}
                rx={10}
                fill={fill}
                stroke={stroke}
                strokeWidth={isActive || isShort ? 2.4 : 1.4}
                strokeDasharray={isSkipped ? "4 3" : undefined}
              />
              <text
                x={x}
                y={stationY - 4}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="var(--lad-ink)"
                fontFamily="var(--lad-font-mono)"
              >
                {st.label}
              </text>
              <text
                x={x}
                y={stationY + 12}
                textAnchor="middle"
                fontSize="9.5"
                fill="var(--lad-ink-muted)"
                fontFamily="var(--lad-font-sans)"
              >
                {isSkipped ? "zzz skipped" : st.op}
              </text>
            </g>
          );
        })}

        {/* Animated Train Token Pill (never covers station text) */}
        <g
          style={{
            transform: `translate(${tokenX}px, ${tokenY}px)`,
            transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)"
          }}
        >
          {onHappy && (
            <path
              d="M 0 13 L -5 21 L 5 21 Z"
              fill="var(--lad-value)"
              opacity="0.9"
            />
          )}
          <rect
            x={-44}
            y={-13}
            width={88}
            height={26}
            rx={13}
            fill={onHappy ? "var(--lad-value)" : "var(--lad-effect)"}
          />
          <text
            x={0}
            y={4}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#ffffff"
            fontFamily="var(--lad-font-mono)"
          >
            {tokenLabel}
          </text>
        </g>

        <text
          x={22}
          y={166}
          fontSize="10.5"
          fill="var(--lad-effect)"
          fontWeight="650"
          fontFamily="var(--lad-font-sans)"
        >
          ⇣ {visual.bypassLabel}
        </text>
      </svg>
    </div>
  );
};

type UniverseTowerProps = {
  visual: Extract<VisualState, { template: "universe-tower" }>;
};

export const UniverseTowerView: React.FC<UniverseTowerProps> = ({ visual }) => {
  const total = visual.levels.length;
  return (
    <div className="lad-tower-wrap lad-step-anim">
      <div className="lad-tower-shaft">
        {visual.levels.map((lvl, idx) => {
          const floorNum = total - 1 - idx;
          return (
            <div
              key={`lvl-${idx}`}
              className={`lad-tower-row ${lvl.active ? "is-active" : ""}`}
              style={{ animationDelay: `${idx * 85}ms` }}
            >
              <div className="lad-tower-elevator" aria-hidden="true">
                <span className="lad-tower-floor-num">F{floorNum}</span>
                {idx > 0 && <span className="lad-tower-up">↑</span>}
              </div>

              <div
                className={`lad-tower-floor lad-role-${lvl.role ?? "type"} ${
                  lvl.active ? "is-active" : ""
                }`}
              >
                <div>
                  <div className="lad-tower-name">
                    <span>{lvl.name}</span>
                    {lvl.active && (
                      <span className="lad-tower-here">current level</span>
                    )}
                  </div>
                  <div className="lad-tower-sub">{lvl.subtitle}</div>
                </div>

                <div className="lad-tower-items">
                  {lvl.items.map((item) => (
                    <span
                      key={item}
                      className={`lad-tower-item ${
                        lvl.highlightItem === item ? "is-hl" : ""
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {visual.elevator && (
        <div className="lad-callout">
          <strong style={{ fontFamily: "var(--lad-font-mono)" }}>
            {visual.elevator.term}
          </strong>{" "}
          — {renderInlineCode(visual.elevator.relationNote)}
        </div>
      )}
    </div>
  );
};
