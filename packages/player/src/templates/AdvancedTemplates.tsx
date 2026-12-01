import React from "react";
import type { VisualState } from "@lad/core";

type MentalBridgeProps = {
  visual: Extract<VisualState, { template: "mental-bridge" }>;
};

export const MentalBridgeView: React.FC<MentalBridgeProps> = ({ visual }) => {
  return (
    <div className="lad-mb-wrap lad-step-anim">
      <div className="lad-mb-grid">
        <div className="lad-mb-pane">
          <div className="lad-mb-pane-head">{visual.fromLang}</div>
          <pre>{visual.fromCode}</pre>
        </div>
        <div className="lad-mb-pane is-lean">
          <div className="lad-mb-pane-head">{visual.toLang}</div>
          <pre>{visual.toCode}</pre>
        </div>
      </div>

      <div className="lad-mb-mappings">
        {visual.mappings.map((m, idx) => (
          <div
            key={`mb-${idx}`}
            className={`lad-mb-map-row ${m.active ? "is-active" : ""}`}
          >
            <code>{m.fromTerm}</code>
            <span aria-hidden="true">⟶</span>
            <code style={{ color: "var(--lad-type)" }}>{m.toTerm}</code>
            <span className="lad-mb-note">{m.note}</span>
          </div>
        ))}
      </div>

      {visual.insightBanner && (
        <div className="lad-callout">{visual.insightBanner}</div>
      )}
    </div>
  );
};

type InductiveTreeProps = {
  visual: Extract<VisualState, { template: "inductive-tree" }>;
};

export const InductiveTreeView: React.FC<InductiveTreeProps> = ({ visual }) => {
  const count = visual.branches.length;
  return (
    <div className="lad-tree-wrap lad-step-anim">
      <div className="lad-tree-root">
        <div
          style={{
            fontFamily: "var(--lad-font-mono)",
            fontSize: 13,
            fontWeight: 700,
            color: "var(--lad-ink)"
          }}
        >
          {visual.rootLabel}
        </div>
        <div style={{ fontSize: 10.5, color: "var(--lad-type)", fontWeight: 600 }}>
          {visual.rootType}
        </div>
      </div>

      <svg
        viewBox="0 0 320 28"
        style={{ width: "100%", maxWidth: 340, height: 26, overflow: "visible" }}
        aria-hidden="true"
      >
        {visual.branches.map((b, idx) => {
          const x = ((idx + 0.5) / count) * 320;
          const active = Boolean(b.active);
          return (
            <path
              key={`edge-${idx}`}
              d={`M 160 0 C 160 14, ${x} 12, ${x} 28`}
              fill="none"
              stroke={active ? "var(--lad-accent)" : "var(--lad-border-strong)"}
              strokeWidth={active ? 2.2 : 1.5}
              strokeDasharray={active ? "5 3" : undefined}
              className={active ? "lad-flow-line" : undefined}
            />
          );
        })}
      </svg>

      <div className="lad-tree-branches">
        {visual.branches.map((b, idx) => (
          <div
            key={`br-${idx}`}
            className={`lad-tree-branch lad-role-${b.role} ${
              b.active ? "is-active" : ""
            }`}
          >
            <div
              style={{
                fontFamily: "var(--lad-font-mono)",
                fontSize: 12,
                fontWeight: 700,
                color: b.active ? "var(--role-fg)" : "var(--lad-ink)"
              }}
            >
              {b.ctor}
            </div>
            <div style={{ fontSize: 11, color: "var(--lad-ink-muted)", marginTop: 2 }}>
              {b.payload}
            </div>
            {b.result && (
              <div
                style={{
                  fontFamily: "var(--lad-font-mono)",
                  fontSize: 11,
                  color: "var(--lad-ink)",
                  marginTop: 5,
                  paddingTop: 4,
                  borderTop: "1px dashed var(--lad-border)"
                }}
              >
                → {b.result}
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
  const n = visual.stations.length;
  const width = 420;
  const happyY = 44;
  const bypassY = 108;
  const padX = 58;
  const span = width - padX * 2;
  const xs = visual.stations.map((_, i) =>
    n === 1 ? width / 2 : padX + (i * span) / (n - 1)
  );

  const clampedIdx = Math.min(Math.max(visual.token.atStation, 0), n - 1);
  const tokenX = xs[clampedIdx] ?? padX;
  const tokenY = visual.token.track === "happy" ? happyY : bypassY;

  return (
    <div className="lad-rail-wrap lad-step-anim">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 11.5
        }}
      >
        <strong style={{ color: "var(--lad-ink)" }}>{visual.monadName}</strong>
        <span style={{ color: "var(--lad-value)", fontWeight: 600 }}>
          ● {visual.happyLabel}
        </span>
      </div>

      <svg
        className="lad-rail-svg"
        viewBox={`0 0 ${width} 148`}
        role="img"
        aria-label={`${visual.monadName} railway pipeline`}
      >
        {/* Happy Track */}
        <line
          x1={22}
          y1={happyY}
          x2={width - 22}
          y2={happyY}
          stroke="var(--lad-value-border)"
          strokeWidth="4"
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
        {visual.stations.map((st, idx) => {
          const x = xs[idx]!;
          const tripped = st.status === "short-circuit";
          return (
            <path
              key={`sw-${idx}`}
              d={`M ${x} ${happyY} C ${x + 18} ${happyY + 26}, ${x + 14} ${bypassY - 20}, ${Math.min(x + 38, width - 26)} ${bypassY}`}
              fill="none"
              stroke={tripped ? "var(--lad-effect)" : "var(--lad-border-strong)"}
              strokeWidth={tripped ? 3 : 1.5}
            />
          );
        })}

        {/* Stations */}
        {visual.stations.map((st, idx) => {
          const x = xs[idx]!;
          const fill =
            st.status === "short-circuit"
              ? "var(--lad-effect-bg)"
              : st.status === "pass" || st.status === "active"
                ? "var(--lad-value-bg)"
                : "var(--lad-surface)";
          const stroke =
            st.status === "short-circuit"
              ? "var(--lad-effect)"
              : st.status === "pass" || st.status === "active"
                ? "var(--lad-value)"
                : "var(--lad-border-strong)";
          return (
            <g key={`st-${idx}`}>
              <rect
                x={x - 42}
                y={happyY - 22}
                width={84}
                height={44}
                rx={10}
                fill={fill}
                stroke={stroke}
                strokeWidth={st.status === "active" || st.status === "short-circuit" ? 2.2 : 1.4}
              />
              <text
                x={x}
                y={happyY - 4}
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
                y={happyY + 12}
                textAnchor="middle"
                fontSize="9.5"
                fill="var(--lad-ink-muted)"
                fontFamily="var(--lad-font-sans)"
              >
                {st.op}
              </text>
            </g>
          );
        })}

        {/* Animated Token Pill */}
        <g
          style={{
            transform: `translate(${tokenX}px, ${tokenY}px)`,
            transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)"
          }}
        >
          <rect
            x={-36}
            y={-13}
            width={72}
            height={26}
            rx={13}
            fill={
              visual.token.track === "happy"
                ? "var(--lad-value)"
                : "var(--lad-effect)"
            }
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
            {visual.token.label}
          </text>
        </g>

        <text
          x={24}
          y={136}
          fontSize="10"
          fill="var(--lad-effect)"
          fontWeight="600"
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
  return (
    <div className="lad-tower-wrap lad-step-anim">
      {visual.levels.map((lvl, idx) => (
        <div
          key={`lvl-${idx}`}
          className={`lad-tower-floor lad-role-${lvl.role ?? "type"} ${
            lvl.active ? "is-active" : ""
          }`}
        >
          <div>
            <div
              style={{
                fontFamily: "var(--lad-font-mono)",
                fontSize: 13,
                fontWeight: 700,
                color: lvl.active ? "var(--role-fg)" : "var(--lad-ink)"
              }}
            >
              {lvl.name}
            </div>
            <div style={{ fontSize: 11, color: "var(--lad-ink-muted)" }}>
              {lvl.subtitle}
            </div>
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
      ))}

      {visual.elevator && (
        <div className="lad-callout">
          <strong style={{ fontFamily: "var(--lad-font-mono)" }}>
            {visual.elevator.term}
          </strong>{" "}
          — {visual.elevator.relationNote}
        </div>
      )}
    </div>
  );
};
