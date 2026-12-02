import React from "react";
import type { SemanticRole, VisualState } from "@lad/core";

const RoleIcon: React.FC<{ role: SemanticRole }> = ({ role }) => {
  switch (role) {
    case "value":
      return (
        <svg className="lad-role-ico" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M2.5 5.2 8 2l5.5 3.2v5.6L8 14l-5.5-3.2V5.2Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M2.5 5.2 8 8.3l5.5-3.1M8 8.3V14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
          />
        </svg>
      );
    case "type":
      return (
        <svg className="lad-role-ico" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M2.5 3.5h5.2l5.8 5.8-4.2 4.2-5.8-5.8V3.5Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="5.4" cy="6.4" r="1.1" fill="currentColor" />
        </svg>
      );
    case "prop":
      return (
        <svg className="lad-role-ico" viewBox="0 0 16 16" aria-hidden="true">
          <rect
            x="3.2"
            y="7"
            width="9.6"
            height="6.8"
            rx="1.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "proof":
      return (
        <svg className="lad-role-ico" viewBox="0 0 16 16" aria-hidden="true">
          <circle
            cx="5.3"
            cy="8"
            r="2.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M8.1 8h5.4M11.6 8v2.2M13.5 8v1.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "effect":
      return (
        <svg className="lad-role-ico" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M9.2 2 3.8 8.8h4L6.8 14l5.4-6.8h-4L9.2 2Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg className="lad-role-ico" viewBox="0 0 16 16" aria-hidden="true">
          <circle
            cx="8"
            cy="8"
            r="5.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="8" cy="8" r="1.6" fill="currentColor" />
        </svg>
      );
  }
};

function renderCallout(text: string): React.ReactNode {
  return text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code key={i}>{part.slice(1, -1)}</code>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

const AnimatedFlowArrow: React.FC<{ label?: string; active?: boolean }> = ({
  label,
  active = true
}) => (
  <div className="lad-box-arrow" aria-hidden="true">
    {label && <span className="lad-arrow-pill">{label}</span>}
    <svg className="lad-flow-svg" viewBox="0 0 38 18">
      <line
        x1="2"
        y1="9"
        x2="30"
        y2="9"
        className={`lad-flow-line ${active ? "is-active" : ""}`}
      />
      <polyline
        points="26,4.5 33,9 26,13.5"
        fill="none"
        stroke={active ? "var(--lad-accent)" : "currentColor"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {active && (
        <circle r="3" cy="9" fill="var(--lad-accent)" className="lad-flow-bead">
          <animate
            attributeName="cx"
            from="4"
            to="30"
            dur="1.45s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.15;0.82;1"
            dur="1.45s"
            repeatCount="indefinite"
          />
        </circle>
      )}
    </svg>
  </div>
);

type TypedBoxesProps = {
  visual: Extract<VisualState, { template: "typed-boxes" }>;
};

export const TypedBoxesView: React.FC<TypedBoxesProps> = ({ visual }) => {
  const arrowAfter = (boxId: string) =>
    visual.arrows?.find((a) => a.from === boxId);

  return (
    <div
      className="lad-step-anim"
      style={{ display: "flex", flexDirection: "column", gap: 11 }}
    >
      <div className="lad-boxes-row">
        {visual.boxes.map((box, boxIdx) => {
          const arrow = arrowAfter(box.id);
          return (
            <React.Fragment key={box.id}>
              <div
                className={`lad-tbox lad-role-${box.role} ${
                  box.highlight ? "is-highlight" : ""
                } ${box.muted ? "is-muted" : ""}`}
                style={{ animationDelay: `${boxIdx * 110}ms` }}
              >
                <div className="lad-tbox-top">
                  <span className="lad-tbox-badge">
                    <RoleIcon role={box.role} />
                    <span>{box.typeBadge}</span>
                  </span>
                  {box.highlight && (
                    <span className="lad-tbox-check" aria-hidden="true">
                      ✓
                    </span>
                  )}
                </div>

                <div className="lad-tbox-label">{box.label}</div>

                {box.value && (
                  <div className="lad-tbox-val">= {box.value}</div>
                )}

                {box.nested && box.nested.length > 0 && (
                  <div className="lad-tbox-nested">
                    {box.nested.map((item, idx) => (
                      <span
                        key={`${box.id}-n-${idx}`}
                        className={`lad-tbox-chip lad-role-${item.role}`}
                        style={{ animationDelay: `${(boxIdx + idx + 1) * 90}ms` }}
                      >
                        <RoleIcon role={item.role} />
                        <span>{item.label}</span>
                        {item.typeBadge && <small>: {item.typeBadge}</small>}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              {arrow && <AnimatedFlowArrow label={arrow.label} active />}
            </React.Fragment>
          );
        })}
      </div>

      {visual.callout && (
        <div className="lad-callout">{renderCallout(visual.callout)}</div>
      )}
    </div>
  );
};

type FunctionPipeProps = {
  visual: Extract<VisualState, { template: "function-pipe" }>;
};

export const FunctionPipeView: React.FC<FunctionPipeProps> = ({ visual }) => {
  const [pickedInputIdx, setPickedInputIdx] = React.useState<number | null>(null);

  React.useEffect(() => {
    setPickedInputIdx(null);
  }, [visual]);

  const interactiveInputs = visual.interactiveInputs ?? [];
  const picked =
    pickedInputIdx !== null ? interactiveInputs[pickedInputIdx] ?? null : null;

  const displayInput = picked ? picked.label : visual.input.label;
  const displayOutput = picked ? picked.result : visual.output.label;
  const outputVisible = picked ? true : visual.output.visible;
  const inConsumed = picked ? true : visual.input.stage === "consumed";
  const hasActiveStage = picked ? true : visual.stages.some((s) => s.active);

  return (
    <div className="lad-pipe-wrap lad-step-anim">
      <div className="lad-pipe-header">
        <span className="lad-pipe-name">{visual.machineName}</span>
        <span className="lad-pipe-sig">{visual.machineSignature}</span>
      </div>

      <div className="lad-pipe-diagram">
        <div className="lad-pipe-col">
          <div className="lad-pipe-col-label">INPUT</div>
          <div
            className={`lad-pipe-token lad-role-type ${
              inConsumed ? "is-consumed" : "is-ready"
            }`}
          >
            <div className="lad-pipe-token-val">{displayInput}</div>
            <div className="lad-pipe-token-type">{visual.input.type}</div>
            {inConsumed && <div className="lad-pipe-micro">fed in ✓</div>}
          </div>
        </div>

        <AnimatedFlowArrow active={inConsumed || hasActiveStage} />

        <div className="lad-pipe-col lad-pipe-col-machine">
          <div className="lad-pipe-col-label">
            <svg
              className={`lad-gear-ico ${hasActiveStage ? "is-spinning" : ""}`}
              viewBox="0 0 16 16"
              aria-hidden="true"
            >
              <circle
                cx="8"
                cy="8"
                r="2.4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M8 1.8v1.6M8 12.6v1.6M1.8 8h1.6M12.6 8h1.6M3.6 3.6l1.1 1.1M11.3 11.3l1.1 1.1M12.4 3.6l-1.1 1.1M4.7 11.3l-1.1 1.1"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            <span>MACHINE</span>
          </div>
          <div className="lad-pipe-machine">
            {visual.stages.map((st, idx) => (
              <div
                key={`st-${idx}`}
                className={`lad-pipe-stage lad-role-${st.role} ${
                  st.active || picked ? "is-active" : ""
                }`}
              >
                <div className="lad-pipe-stage-label">{st.label}</div>
                {st.sublabel && (
                  <div className="lad-pipe-stage-sub">{st.sublabel}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        <AnimatedFlowArrow active={outputVisible} />

        <div className="lad-pipe-col">
          <div className="lad-pipe-col-label">OUTPUT</div>
          <div
            className={`lad-pipe-token lad-role-${visual.output.role} ${
              outputVisible ? "is-emitted" : "is-hidden"
            }`}
          >
            <div className="lad-pipe-token-val">
              {outputVisible ? displayOutput : "?"}
            </div>
            <div className="lad-pipe-token-type">{visual.output.type}</div>
            {!outputVisible && <div className="lad-pipe-micro">waiting…</div>}
          </div>
        </div>
      </div>

      {interactiveInputs.length > 0 && (
        <div className="lad-visitor-bar">
          <span className="lad-visitor-label">Feed the machine:</span>
          <div className="lad-visitor-pills">
            {interactiveInputs.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                className={`lad-mini-chip ${pickedInputIdx === idx ? "is-active" : ""}`}
                onClick={() => setPickedInputIdx(idx)}
              >
                {item.label}
              </button>
            ))}
          </div>
          {picked?.note && <span className="lad-visitor-verdict">{picked.note}</span>}
        </div>
      )}

      {visual.nestedMachineNote && (
        <div className="lad-callout">
          {renderCallout(visual.nestedMachineNote)}
        </div>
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

      <div className="lad-proof-section">
        <div className="lad-proof-section-head is-hyps">
          <RoleIcon role="proof" />
          <span>Given (What we know)</span>
        </div>
        <div className="lad-proof-hyps">
          {visual.hypotheses.length === 0 ? (
            <span className="lad-proof-empty">
              No facts assumed yet — we will introduce them next
            </span>
          ) : (
            visual.hypotheses.map((h, i) => (
              <div
                key={`h-${i}`}
                className={`lad-hyp-chip ${h.used ? "is-used" : ""} ${
                  h.dim ? "is-dim" : ""
                }`}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <span className="lad-hyp-name">{h.name}</span>
                <span>:</span>
                <span>{h.type}</span>
                {h.used && <span className="lad-hyp-used-tag">✓ used</span>}
              </div>
            ))
          )}
        </div>
      </div>

      {visual.tactic && (
        <div className="lad-proof-step-bridge">
          <div className="lad-proof-connector" aria-hidden="true" />
          <div className="lad-proof-tactic">
            <span className="lad-proof-tactic-cmd">⚡ {visual.tactic.name}</span>
            {visual.tactic.note && <small>{visual.tactic.note}</small>}
          </div>
          <div className="lad-proof-connector" aria-hidden="true" />
        </div>
      )}

      <div className="lad-proof-section">
        <div className="lad-proof-section-head is-goals">
          <RoleIcon role="prop" />
          <span>Target (What we need to prove)</span>
        </div>
        <div className="lad-proof-goals">
          {visual.goals.map((g, i) => (
            <div key={`g-${i}`} className={`lad-goal-box is-${g.status}`}>
              <span className="lad-goal-expr">⊢ {g.expr}</span>
              <span className={`lad-goal-tag is-${g.status}`}>
                {g.status === "solved"
                  ? "✓ Proved ∎"
                  : g.status === "transforming"
                    ? "Narrowed"
                    : "Open Goal"}
              </span>
            </div>
          ))}
        </div>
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
      <div className={`lad-ch-cols ${visual.unified ? "is-unified" : ""}`}>
        <div className="lad-ch-head lad-role-type">
          <RoleIcon role="type" />
          <span>{visual.leftTitle}</span>
        </div>
        <div className="lad-ch-head-mid">
          {visual.unified ? (
            <span className="lad-ch-same-pill">≡ SAME</span>
          ) : (
            <span className="lad-ch-match-pill">matches</span>
          )}
        </div>
        <div className="lad-ch-head lad-role-proof">
          <RoleIcon role="proof" />
          <span>{visual.rightTitle}</span>
        </div>

        {visual.rows.map((row, idx) => (
          <React.Fragment key={`ch-${idx}`}>
            <div
              className={`lad-ch-cell lad-role-type ${
                row.active !== false ? "is-lit" : ""
              }`}
              style={{
                opacity: row.active === false ? 0.48 : 1,
                animationDelay: `${idx * 90}ms`
              }}
            >
              <div className="lad-ch-code">{row.leftCode}</div>
              <div className="lad-ch-label">{row.leftLabel}</div>
            </div>
            <div
              className={`lad-ch-bridge ${visual.unified ? "is-unified" : ""}`}
              aria-hidden="true"
            >
              {visual.unified ? "≡" : "↔"}
            </div>
            <div
              className={`lad-ch-cell lad-role-proof ${
                row.active !== false ? "is-lit" : ""
              }`}
              style={{
                opacity: row.active === false ? 0.48 : 1,
                animationDelay: `${idx * 90 + 45}ms`
              }}
            >
              <div className="lad-ch-code">{row.rightCode}</div>
              <div className="lad-ch-label">{row.rightLabel}</div>
            </div>
          </React.Fragment>
        ))}
      </div>
      <div className="lad-callout">{renderCallout(visual.bridgeLabel)}</div>
    </div>
  );
};
