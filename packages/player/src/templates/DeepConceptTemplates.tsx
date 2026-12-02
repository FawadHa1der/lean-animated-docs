import React, { useEffect, useState } from "react";
import type { VisualState } from "@lad/core";
import { renderInlineRichText } from "../richText.js";

/* ============================================================================
 * 13. DEPENDENT DIAL — Playable Value-to-Type Morph Stage
 * Shows how a runtime/input VALUE dynamically changes the OUTPUT TYPE itself.
 * ============================================================================ */
type DependentDialProps = {
  visual: Extract<VisualState, { template: "dependent-dial" }>;
};

export const DependentDialView: React.FC<DependentDialProps> = ({ visual }) => {
  const defaultIdx = Math.max(
    0,
    visual.cases.findIndex((c) => c.selected)
  );
  const [activeIdx, setActiveIdx] = useState<number>(defaultIdx);
  const [morphTick, setMorphTick] = useState<number>(0);

  useEffect(() => {
    const idx = visual.cases.findIndex((c) => c.selected);
    setActiveIdx(idx >= 0 ? idx : 0);
  }, [visual]);

  const active = visual.cases[activeIdx] ?? visual.cases[0]!;

  return (
    <div className="lad-fun-wrap lad-step-anim" data-testid="lad-dependent-dial">
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">{visual.title.replace(/`/g, "")}</span>
        <span className="lad-fun-prompt">
          {(visual.promptHint ?? "Click an input value to watch the return type morph!").replace(/`/g, "")}
        </span>
      </div>

      {/* Playable Value Dial */}
      <div className="lad-dial-bar" role="group" aria-label={`Choose ${visual.inputParam}`}>
        <span className="lad-dial-param">{visual.inputParam}</span>
        <div className="lad-dial-pills">
          {visual.cases.map((item, idx) => {
            const isSel = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                className={`lad-dial-pill ${isSel ? "is-selected" : ""}`}
                onClick={() => {
                  setActiveIdx(idx);
                  setMorphTick((n) => n + 1);
                }}
                aria-pressed={isSel}
              >
                <span className="lad-dial-val">{item.inputValue}</span>
                {item.inputBadge && <span className="lad-dial-sub">{item.inputBadge}</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Morph Stage */}
      <div className="lad-dial-stage">
        <div className="lad-dial-input-card lad-role-value">
          <span className="lad-dial-card-label">INPUT VALUE</span>
          <strong className="lad-dial-code">{active.inputValue}</strong>
          <span className="lad-dial-meta">{visual.inputParam}</span>
        </div>

        <div className="lad-dial-conduit" aria-hidden="true">
          <span className="lad-dial-sig">{visual.signature}</span>
          <span className="lad-dial-arrow">⚡ computes type →</span>
        </div>

        <div
          key={`${active.id}-${morphTick}`}
          className={`lad-dial-output-card lad-role-${active.role}`}
        >
          <div className="lad-dial-out-top">
            <span className="lad-dial-card-label">COMPUTED TYPE</span>
            <span className="lad-dial-morph-badge">morphed!</span>
          </div>
          <strong className="lad-dial-type-val">{active.resultingType}</strong>
          <div className="lad-dial-sample">
            <span>Valid value:</span>
            <code>{active.sampleOutput}</code>
          </div>
        </div>
      </div>

      <div className="lad-callout">{renderInlineRichText(active.note)}</div>
    </div>
  );
};

/* ============================================================================
 * 14. REWRITE LENS — Playable rw / simp / calc / Equality Microscope
 * Click any rewrite rule pill to watch the highlighted sub-expression morph!
 * ============================================================================ */
type RewriteLensProps = {
  visual: Extract<VisualState, { template: "rewrite-lens" }>;
};

export const RewriteLensView: React.FC<RewriteLensProps> = ({ visual }) => {
  const defaultIdx = Math.max(
    0,
    visual.steps.findIndex((s) => s.selected)
  );
  const [activeIdx, setActiveIdx] = useState<number>(defaultIdx);
  const [tick, setTick] = useState<number>(0);

  useEffect(() => {
    const idx = visual.steps.findIndex((s) => s.selected);
    setActiveIdx(idx >= 0 ? idx : 0);
  }, [visual]);

  const active = visual.steps[activeIdx] ?? visual.steps[0]!;

  return (
    <div className="lad-fun-wrap lad-step-anim" data-testid="lad-rewrite-lens">
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">{visual.title.replace(/`/g, "")}</span>
        {visual.goalBadge ? (
          <span className="lad-badge">{visual.goalBadge}</span>
        ) : (
          <span className="lad-fun-prompt">
            {(visual.promptHint ?? "Click each step to watch the expression transform!").replace(/`/g, "")}
          </span>
        )}
      </div>

      {/* Clickable Rewrite Stepper */}
      <div className="lad-rw-rail" role="group" aria-label="Rewrite steps">
        {visual.steps.map((step, idx) => {
          const isSel = idx === activeIdx;
          return (
            <React.Fragment key={step.id}>
              <button
                type="button"
                className={`lad-rw-pill is-${step.status} ${isSel ? "is-selected" : ""}`}
                onClick={() => {
                  setActiveIdx(idx);
                  setTick((n) => n + 1);
                }}
                aria-pressed={isSel}
              >
                {step.actionLabel}
              </button>
              {idx < visual.steps.length - 1 && (
                <span className="lad-rw-sep" aria-hidden="true">→</span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Microscope Lens Window */}
      <div
        key={`${active.id}-${tick}`}
        className={`lad-rw-lens is-${active.status}`}
      >
        <div className="lad-rw-lens-top">
          <span className="lad-rw-status-pill">
            {active.status === "proved"
              ? "✓ EQUAL · QED"
              : active.status === "stuck"
                ? "✕ STUCK — NEEDS PROOF"
                : active.status === "start"
                  ? "INITIAL EXPRESSION"
                  : "REWRITING FOCUS"}
          </span>
          <span className="lad-rw-step-tag">{active.actionLabel}</span>
        </div>

        <div className="lad-rw-expr" aria-live="polite">
          {active.beforeExpr && <span className="lad-rw-ctx">{active.beforeExpr}</span>}
          <mark className={`lad-rw-focus is-${active.status}`}>{active.focusExpr}</mark>
          {active.afterExpr && <span className="lad-rw-ctx">{active.afterExpr}</span>}
        </div>

        <div className="lad-rw-note">{renderInlineRichText(active.ruleNote)}</div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 15. MEMORY & EFFECT LAB — 3 Playable Systems-Intuition Micro-Simulators
 *   - "refcount": RC = 1 (in-place mutation!) vs RC = 2 (safe copy!)
 *   - "layout":   Linked List pointer hops O(n) vs Contiguous Array jump O(1)
 *   - "stack-order": StateT (Except) rollback vs ExceptT (StateM) keep state!
 * ============================================================================ */
type MemoryLabProps = {
  visual: Extract<VisualState, { template: "memory-lab" }>;
};

export const MemoryLabView: React.FC<MemoryLabProps> = ({ visual }) => {
  const [isShared, setIsShared] = useState<boolean>(Boolean(visual.defaultShared));
  const [triggerError, setTriggerError] = useState<boolean>(Boolean(visual.defaultError));
  const [lookupActive, setLookupActive] = useState<boolean>(true);
  const [pulseTick, setPulseTick] = useState<number>(0);

  useEffect(() => {
    setIsShared(Boolean(visual.defaultShared));
    setTriggerError(Boolean(visual.defaultError));
    setLookupActive(true);
  }, [visual]);

  if (visual.mode === "refcount") {
    const cells = visual.cells && visual.cells.length > 0 ? visual.cells : ["10", "20", "30", "40"];
    const mutIdx = Math.min(visual.mutateIndex ?? 1, cells.length - 1);
    const mutVal = visual.mutateValue ?? "99";
    const mutated = cells.map((c, i) => (i === mutIdx ? mutVal : c));

    return (
      <div className="lad-fun-wrap lad-step-anim" data-testid="lad-memory-lab">
        <div className="lad-fun-head">
          <span className="lad-fun-kicker">{visual.title.replace(/`/g, "")}</span>
          <div className="lad-mem-toggle" role="group" aria-label="Reference count mode">
            <button
              type="button"
              className={`lad-mini-chip ${!isShared ? "is-active" : ""}`}
              onClick={() => {
                setIsShared(false);
                setPulseTick((t) => t + 1);
              }}
            >
              RC = 1 (Unique)
            </button>
            <button
              type="button"
              className={`lad-mini-chip ${isShared ? "is-active" : ""}`}
              onClick={() => {
                setIsShared(true);
                setPulseTick((t) => t + 1);
              }}
            >
              RC = 2 (Shared)
            </button>
          </div>
        </div>

        <div key={`rc-${isShared}-${pulseTick}`} className="lad-mem-stage">
          <div className="lad-mem-owners">
            <span className="lad-mem-owner is-primary">arr</span>
            {isShared && <span className="lad-mem-owner is-secondary">backup</span>}
            <span className={`lad-mem-rc-badge ${isShared ? "is-shared" : "is-unique"}`}>
              {isShared ? "RC = 2 → Must Clone Safely" : "RC = 1 → Mutate In-Place (0 Copies!)"}
            </span>
          </div>

          {/* Primary Buffer */}
          <div className={`lad-mem-block ${!isShared ? "is-inplace" : ""}`}>
            <div className="lad-mem-addr">
              <span>Heap 0x7F00</span>
              <span>{isShared ? "kept untouched for backup" : `arr.set ${mutIdx} ${mutVal} overwrites directly!`}</span>
            </div>
            <div className="lad-mem-cells">
              {(isShared ? cells : mutated).map((val, idx) => (
                <div
                  key={`c1-${idx}`}
                  className={`lad-mem-cell ${!isShared && idx === mutIdx ? "is-mutated" : ""}`}
                >
                  <span className="lad-mem-idx">[{idx}]</span>
                  <strong>{val}</strong>
                </div>
              ))}
            </div>
          </div>

          {/* Copy Buffer (only appears when RC > 1) */}
          {isShared && (
            <div className="lad-mem-block is-cloned">
              <div className="lad-mem-addr">
                <span>New Copy 0x8A20</span>
                <span>arr gets fresh buffer with [{mutIdx}] = {mutVal}</span>
              </div>
              <div className="lad-mem-cells">
                {mutated.map((val, idx) => (
                  <div
                    key={`c2-${idx}`}
                    className={`lad-mem-cell ${idx === mutIdx ? "is-cloned-cell" : ""}`}
                  >
                    <span className="lad-mem-idx">[{idx}]</span>
                    <strong>{val}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {visual.callout && <div className="lad-callout">{renderInlineRichText(visual.callout)}</div>}
      </div>
    );
  }

  if (visual.mode === "layout") {
    const cells = visual.cells && visual.cells.length > 0 ? visual.cells : ["\"oak\"", "\"birch\"", "\"pine\"", "\"fir\""];
    const targetIdx = Math.min(visual.targetIndex ?? 2, cells.length - 1);

    return (
      <div className="lad-fun-wrap lad-step-anim" data-testid="lad-memory-lab">
        <div className="lad-fun-head">
          <span className="lad-fun-kicker">{visual.title.replace(/`/g, "")}</span>
          <button
            type="button"
            className={`lad-mini-chip ${lookupActive ? "is-active" : ""}`}
            onClick={() => {
              setLookupActive((v) => !v);
              setPulseTick((t) => t + 1);
            }}
          >
            {lookupActive ? `Showing Lookup [${targetIdx}]` : `Run Lookup [${targetIdx}]`}
          </button>
        </div>

        <div key={`lay-${lookupActive}-${pulseTick}`} className="lad-layout-grid">
          {/* Linked List */}
          <div className="lad-layout-lane">
            <div className="lad-layout-head">
              <strong>List α (Linked Nodes)</strong>
              <span className="lad-layout-cost is-slow">
                {lookupActive ? `${targetIdx + 1} pointer hops · O(n)` : "Pointers scattered"}
              </span>
            </div>
            <div className="lad-list-chain">
              {cells.map((val, idx) => {
                const visited = lookupActive && idx <= targetIdx;
                const hit = lookupActive && idx === targetIdx;
                return (
                  <React.Fragment key={`ln-${idx}`}>
                    <div className={`lad-list-node ${visited ? "is-visited" : ""} ${hit ? "is-hit" : ""}`}>
                      <span>{val}</span>
                    </div>
                    {idx < cells.length - 1 && (
                      <span className={`lad-list-ptr ${visited && idx < targetIdx ? "is-visited" : ""}`}>→</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Contiguous Array */}
          <div className="lad-layout-lane">
            <div className="lad-layout-head">
              <strong>Array α (Contiguous Strip)</strong>
              <span className="lad-layout-cost is-fast">
                {lookupActive ? `1 direct jump (base + ${targetIdx}) · O(1)` : "Adjacent slots"}
              </span>
            </div>
            <div className="lad-mem-cells">
              {cells.map((val, idx) => {
                const hit = lookupActive && idx === targetIdx;
                return (
                  <div key={`arr-${idx}`} className={`lad-mem-cell ${hit ? "is-mutated" : ""}`}>
                    <span className="lad-mem-idx">[{idx}]</span>
                    <strong>{val}</strong>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {visual.callout && <div className="lad-callout">{renderInlineRichText(visual.callout)}</div>}
      </div>
    );
  }

  /* mode === "stack-order" */
  const initState = visual.initialState ?? "count = 0";
  const updState = visual.updatedState ?? "count = 3";
  const okVal = visual.successValue ?? "ok ()";
  const errLbl = visual.errorLabel ?? "error \"bad char\"";

  return (
    <div className="lad-fun-wrap lad-step-anim" data-testid="lad-memory-lab">
      <div className="lad-fun-head">
        <span className="lad-fun-kicker">{visual.title.replace(/`/g, "")}</span>
        <div className="lad-mem-toggle" role="group" aria-label="Execution outcome">
          <button
            type="button"
            className={`lad-mini-chip ${!triggerError ? "is-active" : ""}`}
            onClick={() => {
              setTriggerError(false);
              setPulseTick((t) => t + 1);
            }}
          >
            ✓ Run Cleanly
          </button>
          <button
            type="button"
            className={`lad-mini-chip ${triggerError ? "is-active" : ""}`}
            onClick={() => {
              setTriggerError(true);
              setPulseTick((t) => t + 1);
            }}
          >
            ⚡ Trigger Error
          </button>
        </div>
      </div>

      <div key={`stk-${triggerError}-${pulseTick}`} className="lad-stack-compare">
        {/* Stack A: StateT σ (Except ε) */}
        <div className={`lad-stack-card ${triggerError ? "is-rollback" : "is-clean"}`}>
          <div className="lad-stack-name">StateT σ (Except ε)</div>
          <div className="lad-stack-sub">State wraps Except · Rollback transaction</div>
          <div className="lad-stack-trace">
            <span>Start: <code>{initState}</code> → updates to <code>{updState}</code></span>
          </div>
          <div className={`lad-stack-out ${triggerError ? "is-err" : "is-ok"}`}>
            {triggerError ? (
              <>
                <strong>{errLbl}</strong>
                <span>State rolled back — discarded!</span>
              </>
            ) : (
              <>
                <strong>{okVal} + ({updState})</strong>
                <span>Both value & state returned</span>
              </>
            )}
          </div>
        </div>

        {/* Stack B: ExceptT ε (StateM σ) */}
        <div className={`lad-stack-card ${triggerError ? "is-keepstate" : "is-clean"}`}>
          <div className="lad-stack-name">ExceptT ε (StateM σ)</div>
          <div className="lad-stack-sub">Except wraps State · Keeps state on throw</div>
          <div className="lad-stack-trace">
            <span>Start: <code>{initState}</code> → updates to <code>{updState}</code></span>
          </div>
          <div className={`lad-stack-out ${triggerError ? "is-warn" : "is-ok"}`}>
            {triggerError ? (
              <>
                <strong>({errLbl}, {updState})</strong>
                <span>Error returned, state KEPT!</span>
              </>
            ) : (
              <>
                <strong>({okVal}, {updState})</strong>
                <span>Both value & state returned</span>
              </>
            )}
          </div>
        </div>
      </div>

      {visual.callout && <div className="lad-callout">{renderInlineRichText(visual.callout)}</div>}
    </div>
  );
};
