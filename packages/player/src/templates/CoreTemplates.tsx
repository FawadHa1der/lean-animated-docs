import React from "react";
import type { VisualState } from "@lad/core";

type TypedBoxesProps = {
  visual: Extract<VisualState, { template: "typed-boxes" }>;
};

export const TypedBoxesView: React.FC<TypedBoxesProps> = ({ visual }) => {
  const arrowAfter = (boxId: string) =>
    visual.arrows?.find((a) => a.from === boxId);

  return (
    <div className="lad-step-anim" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div className="lad-boxes-row">
        {visual.boxes.map((box) => {
          const arrow = arrowAfter(box.id);
          return (
            <React.Fragment key={box.id}>
              <div
                className={`lad-tbox lad-role-${box.role} ${
                  box.highlight ? "is-highlight" : ""
                } ${box.muted ? "is-muted" : ""}`}
              >
                <div className="lad-tbox-badge">{box.typeBadge}</div>
                <div className="lad-tbox-label">{box.label}</div>
                {box.value && (
                  <div
                    style={{
                      marginTop: 4,
                      fontSize: 12,
                      color: "var(--lad-ink-muted)",
                      fontFamily: "var(--lad-font-mono)"
                    }}
                  >
                    = {box.value}
                  </div>
                )}
                {box.nested && box.nested.length > 0 && (
                  <div className="lad-tbox-nested">
                    {box.nested.map((item, idx) => (
                      <span
                        key={`${box.id}-n-${idx}`}
                        className={`lad-tbox-chip lad-role-${item.role}`}
                      >
                        {item.label}
                        {item.typeBadge && <small>: {item.typeBadge}</small>}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              {arrow && (
                <div className="lad-box-arrow" aria-hidden="true">
                  {arrow.label && <span>{arrow.label}</span>}
                  <svg className="lad-flow-svg" viewBox="0 0 28 16">
                    <line
                      x1="2"
                      y1="8"
                      x2="21"
                      y2="8"
                      className="lad-flow-line"
                    />
                    <polyline
                      points="17,4 23,8 17,12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
      {visual.callout && (
        <div className="lad-callout">
          {visual.callout.split(/(`[^`]+`)/g).map((part, i) =>
            part.startsWith("`") && part.endsWith("`") ? (
              <code key={i}>{part.slice(1, -1)}</code>
            ) : (
              <React.Fragment key={i}>{part}</React.Fragment>
            )
          )}
        </div>
      )}
    </div>
  );
};

type FunctionPipeProps = {
  visual: Extract<VisualState, { template: "function-pipe" }>;
};

export const FunctionPipeView: React.FC<FunctionPipeProps> = ({ visual }) => {
  const inConsumed = visual.input.stage === "consumed";
  return (
    <div className="lad-pipe-wrap lad-step-anim">
      <div className="lad-pipe-header">
        <span className="lad-pipe-name">{visual.machineName}</span>
        <span className="lad-pipe-sig">{visual.machineSignature}</span>
      </div>

      <div className="lad-pipe-diagram">
        <div
          className={`lad-pipe-token lad-role-type ${
            inConsumed ? "is-consumed" : ""
          }`}
        >
          <div className="lad-pipe-token-val">{visual.input.label}</div>
          <div className="lad-pipe-token-type">{visual.input.type}</div>
        </div>

        <svg className="lad-flow-svg" viewBox="0 0 28 16" aria-hidden="true">
          <line x1="2" y1="8" x2="21" y2="8" className="lad-flow-line" />
          <polyline
            points="17,4 23,8 17,12"
            fill="none"
            stroke="var(--lad-ink-subtle)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="lad-pipe-machine">
          {visual.stages.map((st, idx) => (
            <div
              key={`st-${idx}`}
              className={`lad-pipe-stage lad-role-${st.role} ${
                st.active ? "is-active" : ""
              }`}
            >
              <div className="lad-pipe-stage-label">{st.label}</div>
              {st.sublabel && (
                <div className="lad-pipe-stage-sub">{st.sublabel}</div>
              )}
            </div>
          ))}
        </div>

        <svg className="lad-flow-svg" viewBox="0 0 28 16" aria-hidden="true">
          <line x1="2" y1="8" x2="21" y2="8" className="lad-flow-line" />
          <polyline
            points="17,4 23,8 17,12"
            fill="none"
            stroke="var(--lad-ink-subtle)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div
          className={`lad-pipe-token lad-role-${visual.output.role} ${
            visual.output.visible ? "" : "is-hidden"
          }`}
        >
          <div className="lad-pipe-token-val">
            {visual.output.visible ? visual.output.label : "?"}
          </div>
          <div className="lad-pipe-token-type">{visual.output.type}</div>
        </div>
      </div>

      {visual.nestedMachineNote && (
        <div className="lad-callout">{visual.nestedMachineNote}</div>
      )}
    </div>
  );
};

type ProofBoardProps = {
  visual: Extract<VisualState, { template: "proof-board" }>;
};

export const ProofBoardView: React.FC<ProofBoardProps> = ({ visual }) => {
  return (
    <div className="lad-proof-board lad-step-anim">
      {visual.scopeLabel && (
        <div className="lad-proof-scope">{visual.scopeLabel}</div>
      )}

      <div>
        <div
          style={{
            fontSize: 10.5,
            fontWeight: 650,
            color: "var(--lad-proof)",
            marginBottom: 5,
            textTransform: "uppercase",
            letterSpacing: "0.05em"
          }}
        >
          Hypotheses (Known Facts)
        </div>
        <div className="lad-proof-hyps">
          {visual.hypotheses.length === 0 ? (
            <span
              style={{
                fontSize: 12,
                fontStyle: "italic",
                color: "var(--lad-ink-subtle)"
              }}
            >
              (none introduced yet)
            </span>
          ) : (
            visual.hypotheses.map((h, i) => (
              <div
                key={`h-${i}`}
                className={`lad-hyp-chip ${h.used ? "is-used" : ""} ${
                  h.dim ? "is-dim" : ""
                }`}
              >
                <span className="lad-hyp-name">{h.name}</span>
                <span>:</span>
                <span>{h.type}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {visual.tactic && (
        <div className="lad-proof-tactic">
          <span>↓ {visual.tactic.name}</span>
          {visual.tactic.note && <small>{visual.tactic.note}</small>}
        </div>
      )}

      <div className="lad-proof-goals">
        {visual.goals.map((g, i) => (
          <div key={`g-${i}`} className={`lad-goal-box is-${g.status}`}>
            <span>⊢ {g.expr}</span>
            <span className="lad-goal-tag">
              {g.status === "solved"
                ? "Proved"
                : g.status === "transforming"
                  ? "Narrowed"
                  : "Goal"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

type CurryHowardProps = {
  visual: Extract<VisualState, { template: "curry-howard" }>;
};

export const CurryHowardView: React.FC<CurryHowardProps> = ({ visual }) => {
  return (
    <div className="lad-ch-wrap lad-step-anim">
      <div
        className={`lad-ch-cols ${visual.unified ? "is-unified" : ""}`}
      >
        <div className="lad-ch-head" style={{ color: "var(--lad-type)" }}>
          {visual.leftTitle}
        </div>
        <div />
        <div className="lad-ch-head" style={{ color: "var(--lad-proof)" }}>
          {visual.rightTitle}
        </div>

        {visual.rows.map((row, idx) => (
          <React.Fragment key={`ch-${idx}`}>
            <div
              className="lad-ch-cell lad-role-type"
              style={{ opacity: row.active === false ? 0.55 : 1 }}
            >
              <div className="lad-ch-code">{row.leftCode}</div>
              <div className="lad-ch-label">{row.leftLabel}</div>
            </div>
            <div className="lad-ch-bridge" aria-hidden="true">
              {visual.unified ? "≡" : "↔"}
            </div>
            <div
              className="lad-ch-cell lad-role-proof"
              style={{ opacity: row.active === false ? 0.55 : 1 }}
            >
              <div className="lad-ch-code">{row.rightCode}</div>
              <div className="lad-ch-label">{row.rightLabel}</div>
            </div>
          </React.Fragment>
        ))}
      </div>
      <div className="lad-callout">{visual.bridgeLabel}</div>
    </div>
  );
};
