/**
 * Shared Vanilla CSS design system for the Lean Animated Docs Stage Player
 * and Companion UI. Exported as a string so both the Web App and the Chrome
 * Extension's Shadow DOM mount identical, collision-free styling.
 */
export const PLAYER_STYLES = /* css */ `
.lad-scope {
  --lad-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --lad-font-serif: "Newsreader", "Source Serif 4", Georgia, serif;
  --lad-font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;

  /* Warm editorial light palette */
  --lad-bg: #faf8f4;
  --lad-surface: #ffffff;
  --lad-surface-2: #f3efe7;
  --lad-surface-code: #f5f2eb;
  --lad-ink: #191d24;
  --lad-ink-muted: #525a66;
  --lad-ink-subtle: #767f8d;
  --lad-border: rgba(25, 29, 36, 0.11);
  --lad-border-strong: rgba(25, 29, 36, 0.22);
  --lad-shadow-sm: 0 1px 2px rgba(20, 24, 31, 0.05);
  --lad-shadow-md: 0 8px 24px -6px rgba(20, 24, 31, 0.1), 0 2px 6px rgba(20, 24, 31, 0.04);

  /* Semantic pedagogical roles (light) */
  --lad-type: hsl(216, 74%, 42%);
  --lad-type-bg: hsl(216, 85%, 95%);
  --lad-type-border: hsla(216, 74%, 42%, 0.28);

  --lad-value: hsl(158, 66%, 32%);
  --lad-value-bg: hsl(156, 62%, 94%);
  --lad-value-border: hsla(158, 66%, 32%, 0.28);

  --lad-prop: hsl(24, 82%, 44%);
  --lad-prop-bg: hsl(28, 92%, 94%);
  --lad-prop-border: hsla(24, 82%, 44%, 0.3);

  --lad-proof: hsl(186, 72%, 31%);
  --lad-proof-bg: hsl(186, 68%, 93%);
  --lad-proof-border: hsla(186, 72%, 31%, 0.3);

  --lad-effect: hsl(342, 62%, 44%);
  --lad-effect-bg: hsl(342, 80%, 95%);
  --lad-effect-border: hsla(342, 62%, 44%, 0.28);

  --lad-neutral: hsl(218, 14%, 42%);
  --lad-neutral-bg: hsl(36, 20%, 93%);
  --lad-neutral-border: hsla(218, 14%, 42%, 0.24);

  --lad-accent: hsl(216, 74%, 42%);
  --lad-accent-ink: #ffffff;

  font-family: var(--lad-font-sans);
  color: var(--lad-ink);
  box-sizing: border-box;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

.lad-scope *, .lad-scope *::before, .lad-scope *::after {
  box-sizing: border-box;
}

.lad-scope[data-lad-theme="dark"] {
  --lad-bg: #12151b;
  --lad-surface: #181c24;
  --lad-surface-2: #202530;
  --lad-surface-code: #141820;
  --lad-ink: #eef1f5;
  --lad-ink-muted: #adb6c4;
  --lad-ink-subtle: #7f8a9c;
  --lad-border: rgba(238, 241, 245, 0.1);
  --lad-border-strong: rgba(238, 241, 245, 0.2);
  --lad-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.35);
  --lad-shadow-md: 0 12px 28px -6px rgba(0, 0, 0, 0.45);

  /* Semantic pedagogical roles (dark — warm & legible, zero purple-on-dark) */
  --lad-type: hsl(212, 86%, 68%);
  --lad-type-bg: hsla(212, 80%, 58%, 0.14);
  --lad-type-border: hsla(212, 86%, 68%, 0.32);

  --lad-value: hsl(158, 64%, 56%);
  --lad-value-bg: hsla(158, 64%, 46%, 0.14);
  --lad-value-border: hsla(158, 64%, 56%, 0.32);

  --lad-prop: hsl(28, 90%, 64%);
  --lad-prop-bg: hsla(28, 90%, 56%, 0.14);
  --lad-prop-border: hsla(28, 90%, 64%, 0.34);

  --lad-proof: hsl(186, 70%, 58%);
  --lad-proof-bg: hsla(186, 70%, 48%, 0.14);
  --lad-proof-border: hsla(186, 70%, 58%, 0.34);

  --lad-effect: hsl(345, 76%, 68%);
  --lad-effect-bg: hsla(345, 76%, 58%, 0.14);
  --lad-effect-border: hsla(345, 76%, 68%, 0.32);

  --lad-neutral: hsl(215, 16%, 66%);
  --lad-neutral-bg: hsla(215, 16%, 55%, 0.13);
  --lad-neutral-border: hsla(215, 16%, 66%, 0.26);

  --lad-accent: hsl(212, 86%, 64%);
  --lad-accent-ink: #0f1318;
}

/* ---------- Animations ---------- */
@keyframes ladFadeUp {
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes ladPop {
  0% { opacity: 0; transform: scale(0.9); }
  70% { opacity: 1; transform: scale(1.025); }
  100% { opacity: 1; transform: scale(1); }
}

@keyframes ladDashFlow {
  from { stroke-dashoffset: 24; }
  to { stroke-dashoffset: 0; }
}

@keyframes ladTokenGlide {
  0% { transform: translateX(-10px); opacity: 0.4; }
  100% { transform: translateX(0); opacity: 1; }
}

@keyframes ladPulseRing {
  0%, 100% { box-shadow: 0 0 0 0 rgba(37, 88, 184, 0.2); }
  50% { box-shadow: 0 0 0 6px rgba(37, 88, 184, 0); }
}

@media (prefers-reduced-motion: reduce) {
  .lad-scope *, .lad-scope *::before, .lad-scope *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* ---------- Role Helpers ---------- */
.lad-role-type    { --role-fg: var(--lad-type);    --role-bg: var(--lad-type-bg);    --role-bd: var(--lad-type-border); }
.lad-role-value   { --role-fg: var(--lad-value);   --role-bg: var(--lad-value-bg);   --role-bd: var(--lad-value-border); }
.lad-role-prop    { --role-fg: var(--lad-prop);    --role-bg: var(--lad-prop-bg);    --role-bd: var(--lad-prop-border); }
.lad-role-proof   { --role-fg: var(--lad-proof);   --role-bg: var(--lad-proof-bg);   --role-bd: var(--lad-proof-border); }
.lad-role-effect  { --role-fg: var(--lad-effect);  --role-bg: var(--lad-effect-bg);  --role-bd: var(--lad-effect-border); }
.lad-role-neutral { --role-fg: var(--lad-neutral); --role-bg: var(--lad-neutral-bg); --role-bd: var(--lad-neutral-border); }

/* ---------- Stage Card Shell ---------- */
.lad-stage-card {
  background: var(--lad-surface);
  border: 1px solid var(--lad-border);
  border-radius: 14px;
  box-shadow: var(--lad-shadow-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  width: 100%;
}

.lad-stage-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  padding: 14px 16px 10px;
  border-bottom: 1px solid var(--lad-border);
  background: var(--lad-bg);
}

.lad-stage-meta {
  min-width: 0;
  flex: 1;
}

.lad-concept-kicker {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--lad-ink-subtle);
  margin-bottom: 3px;
}

.lad-stage-title {
  margin: 0;
  font-family: var(--lad-font-serif);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.28;
  letter-spacing: -0.01em;
  color: var(--lad-ink);
}

.lad-stage-title code,
.lad-callout code {
  font-family: var(--lad-font-mono);
  font-size: 0.84em;
  font-weight: 600;
  background: var(--lad-surface-2);
  padding: 1px 5px;
  border-radius: 5px;
}

.lad-stage-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.lad-icon-btn {
  appearance: none;
  border: 1px solid var(--lad-border);
  background: var(--lad-surface);
  color: var(--lad-ink-muted);
  border-radius: 8px;
  height: 28px;
  padding: 0 9px;
  font-size: 12px;
  font-weight: 500;
  font-family: var(--lad-font-sans);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease;
}

.lad-icon-btn:hover {
  background: var(--lad-surface-2);
  color: var(--lad-ink);
  border-color: var(--lad-border-strong);
}

.lad-icon-btn[aria-pressed="true"] {
  background: var(--lad-accent);
  color: var(--lad-accent-ink);
  border-color: transparent;
}

/* ---------- Persona Switcher ---------- */
.lad-persona-bar {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  padding: 8px 12px;
  background: var(--lad-bg);
  border-bottom: 1px solid var(--lad-border);
}

.lad-persona-pill {
  appearance: none;
  border: 1px solid transparent;
  background: transparent;
  color: var(--lad-ink-muted);
  font-family: var(--lad-font-sans);
  font-size: 11.5px;
  font-weight: 550;
  padding: 6px 4px;
  border-radius: 8px;
  cursor: pointer;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: all 150ms ease;
}

.lad-persona-pill:hover {
  background: var(--lad-surface-2);
  color: var(--lad-ink);
}

.lad-persona-pill[aria-selected="true"] {
  background: var(--lad-surface);
  color: var(--lad-ink);
  border-color: var(--lad-border-strong);
  box-shadow: var(--lad-shadow-sm);
  font-weight: 650;
}

.lad-fallback-note {
  font-size: 11.5px;
  color: var(--lad-prop);
  background: var(--lad-prop-bg);
  padding: 6px 14px;
  border-bottom: 1px solid var(--lad-prop-border);
}

/* ---------- Visual Canvas ---------- */
.lad-canvas {
  position: relative;
  padding: 18px 16px 14px;
  min-height: 224px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
  background: radial-gradient(circle at 50% 0%, var(--lad-surface-2) 0%, var(--lad-surface) 72%);
}

.lad-step-anim {
  animation: ladFadeUp 280ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.lad-code-chip {
  font-family: var(--lad-font-mono);
  font-size: 12px;
  line-height: 1.45;
  color: var(--lad-ink);
  background: var(--lad-surface-code);
  border: 1px solid var(--lad-border);
  border-radius: 8px;
  padding: 7px 11px;
  white-space: pre-wrap;
  word-break: break-word;
  margin: 0;
}

/* ---------- Caption & Takeaway ---------- */
.lad-narrative {
  padding: 12px 16px 10px;
  border-top: 1px solid var(--lad-border);
  background: var(--lad-surface);
}

.lad-caption {
  margin: 0 0 8px;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--lad-ink);
}

.lad-caption code {
  font-family: var(--lad-font-mono);
  font-size: 12px;
  background: var(--lad-surface-2);
  padding: 1px 5px;
  border-radius: 4px;
}

.lad-takeaway {
  margin: 0;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--lad-surface-2);
  font-size: 12px;
  line-height: 1.48;
  color: var(--lad-ink-muted);
}

.lad-takeaway strong {
  color: var(--lad-ink);
}

/* ---------- Playback Controls ---------- */
.lad-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 14px;
  border-top: 1px solid var(--lad-border);
  background: var(--lad-bg);
}

.lad-controls-left, .lad-controls-right {
  display: flex;
  align-items: center;
  gap: 6px;
}

.lad-step-dots {
  display: flex;
  align-items: center;
  gap: 5px;
}

.lad-step-dot {
  appearance: none;
  border: none;
  padding: 0;
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--lad-border-strong);
  cursor: pointer;
  transition: width 180ms ease, background 180ms ease, opacity 180ms ease;
}

.lad-step-dot:hover {
  background: var(--lad-ink-muted);
}

.lad-step-dot[data-state="done"] {
  background: color-mix(in srgb, var(--lad-accent) 42%, var(--lad-border-strong));
}

.lad-step-dot[aria-current="step"] {
  width: 20px;
  background: var(--lad-accent);
}

.lad-step-counter {
  font-size: 11.5px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--lad-ink-subtle);
  margin-left: 4px;
  white-space: nowrap;
}

/* ========================================================================
   VISUAL TEMPLATES
   ======================================================================== */

/* 1. Typed Boxes */
.lad-boxes-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.lad-tbox {
  min-width: 120px;
  flex: 1 1 130px;
  max-width: 260px;
  background: var(--role-bg);
  border: 1.5px solid var(--role-bd);
  border-radius: 12px;
  padding: 10px 12px;
  transition: transform 220ms ease, opacity 220ms ease;
  animation: ladPop 300ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.lad-tbox.is-highlight {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px -4px rgba(0, 0, 0, 0.12);
}

.lad-tbox.is-muted {
  opacity: 0.56;
  border-style: dashed;
}

.lad-tbox-badge {
  display: inline-block;
  font-family: var(--lad-font-mono);
  font-size: 10.5px;
  font-weight: 650;
  color: var(--role-fg);
  letter-spacing: 0.02em;
  margin-bottom: 4px;
}

.lad-tbox-label {
  font-family: var(--lad-font-mono);
  font-size: 15px;
  font-weight: 650;
  color: var(--lad-ink);
  word-break: break-word;
}

.lad-tbox-nested {
  margin-top: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.lad-tbox-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: var(--lad-surface);
  border: 1px solid var(--role-bd);
  border-radius: 7px;
  padding: 4px 8px;
  font-family: var(--lad-font-mono);
  font-size: 12px;
  color: var(--lad-ink);
}

.lad-tbox-chip small {
  color: var(--role-fg);
  font-size: 10px;
  font-weight: 600;
}

.lad-box-arrow {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  color: var(--lad-ink-subtle);
  font-family: var(--lad-font-mono);
  font-size: 11px;
}

.lad-callout {
  text-align: center;
  font-size: 12px;
  color: var(--lad-ink-muted);
  background: var(--lad-surface-2);
  border-radius: 8px;
  padding: 6px 10px;
}

/* 2. Function Pipe */
.lad-pipe-wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.lad-pipe-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
}

.lad-pipe-name {
  font-weight: 700;
  color: var(--lad-ink);
}

.lad-pipe-sig {
  font-family: var(--lad-font-mono);
  font-size: 11.5px;
  color: var(--lad-type);
}

.lad-pipe-diagram {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.lad-pipe-token {
  min-width: 72px;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--role-bg);
  border: 1.5px solid var(--role-bd);
  text-align: center;
  animation: ladTokenGlide 320ms ease both;
}

.lad-pipe-token.is-consumed {
  opacity: 0.45;
  transform: scale(0.92);
}

.lad-pipe-token.is-hidden {
  opacity: 0.25;
  border-style: dashed;
}

.lad-pipe-token-val {
  font-family: var(--lad-font-mono);
  font-size: 13px;
  font-weight: 700;
  color: var(--lad-ink);
}

.lad-pipe-token-type {
  font-family: var(--lad-font-mono);
  font-size: 10px;
  color: var(--role-fg);
}

.lad-pipe-machine {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px;
  border-radius: 12px;
  background: var(--lad-surface-2);
  border: 1.5px solid var(--lad-border-strong);
}

.lad-pipe-stage {
  padding: 6px 9px;
  border-radius: 8px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border);
  text-align: center;
  transition: all 200ms ease;
}

.lad-pipe-stage.is-active {
  background: var(--role-bg);
  border-color: var(--role-bd);
}

.lad-pipe-stage-label {
  font-family: var(--lad-font-mono);
  font-size: 12.5px;
  font-weight: 650;
  color: var(--lad-ink);
}

.lad-pipe-stage-sub {
  font-size: 10.5px;
  color: var(--lad-ink-muted);
}

.lad-flow-svg {
  width: 24px;
  height: 18px;
  flex-shrink: 0;
}

.lad-flow-line {
  stroke: var(--lad-ink-subtle);
  stroke-width: 2;
  stroke-dasharray: 4 4;
  animation: ladDashFlow 0.9s linear infinite;
}

/* 3. Proof Board (Paperproof-inspired) */
.lad-proof-board {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  border-radius: 12px;
  background: var(--lad-surface-2);
  border: 1px solid var(--lad-border);
}

.lad-proof-scope {
  font-size: 11px;
  font-weight: 600;
  color: var(--lad-ink-subtle);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.lad-proof-hyps {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  min-height: 30px;
}

.lad-hyp-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 9px;
  border-radius: 8px;
  font-family: var(--lad-font-mono);
  font-size: 12px;
  background: var(--lad-proof-bg);
  border: 1.5px solid var(--lad-proof-border);
  color: var(--lad-ink);
  animation: ladPop 260ms ease both;
}

.lad-hyp-chip.is-used {
  background: var(--lad-value-bg);
  border-color: var(--lad-value-border);
}

.lad-hyp-chip.is-dim {
  opacity: 0.48;
}

.lad-hyp-name {
  font-weight: 700;
  color: var(--lad-proof);
}

.lad-hyp-chip.is-used .lad-hyp-name {
  color: var(--lad-value);
}

.lad-proof-tactic {
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1.5px dashed var(--lad-border-strong);
  background: var(--lad-surface);
  font-family: var(--lad-font-mono);
  font-size: 12px;
  font-weight: 650;
  color: var(--lad-ink);
}

.lad-proof-tactic small {
  font-family: var(--lad-font-sans);
  font-weight: 500;
  color: var(--lad-ink-muted);
}

.lad-proof-goals {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.lad-goal-box {
  padding: 9px 12px;
  border-radius: 10px;
  font-family: var(--lad-font-mono);
  font-size: 13.5px;
  font-weight: 650;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: all 240ms ease;
}

.lad-goal-box.is-open, .lad-goal-box.is-transforming {
  background: var(--lad-prop-bg);
  border: 1.5px solid var(--lad-prop-border);
  color: var(--lad-ink);
}

.lad-goal-box.is-solved {
  background: var(--lad-value-bg);
  border: 1.5px solid var(--lad-value-border);
  color: var(--lad-value);
}

.lad-goal-tag {
  font-family: var(--lad-font-sans);
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* 4. Curry-Howard Mirror */
.lad-ch-wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.lad-ch-cols {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 8px;
  transition: gap 280ms ease;
}

.lad-ch-cols.is-unified {
  gap: 4px;
}

.lad-ch-head {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  text-align: center;
  padding-bottom: 4px;
}

.lad-ch-cell {
  padding: 8px 10px;
  border-radius: 9px;
  background: var(--role-bg);
  border: 1.5px solid var(--role-bd);
}

.lad-ch-code {
  font-family: var(--lad-font-mono);
  font-size: 12px;
  font-weight: 650;
  color: var(--lad-ink);
}

.lad-ch-label {
  font-size: 11px;
  color: var(--lad-ink-muted);
  margin-top: 2px;
}

.lad-ch-bridge {
  font-family: var(--lad-font-mono);
  font-weight: 700;
  font-size: 14px;
  color: var(--lad-ink-subtle);
  text-align: center;
}

/* 5. Mental Bridge */
.lad-mb-wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.lad-mb-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.lad-mb-pane {
  border-radius: 10px;
  border: 1px solid var(--lad-border);
  background: var(--lad-surface-code);
  overflow: hidden;
}

.lad-mb-pane-head {
  padding: 5px 9px;
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: var(--lad-surface-2);
  color: var(--lad-ink-muted);
  border-bottom: 1px solid var(--lad-border);
}

.lad-mb-pane.is-lean .lad-mb-pane-head {
  background: var(--lad-type-bg);
  color: var(--lad-type);
}

.lad-mb-pane pre {
  margin: 0;
  padding: 8px 9px;
  font-family: var(--lad-font-mono);
  font-size: 11px;
  line-height: 1.45;
  white-space: pre-wrap;
  word-break: break-word;
  color: var(--lad-ink);
}

.lad-mb-mappings {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.lad-mb-map-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 6px 9px;
  border-radius: 8px;
  border: 1px solid var(--lad-border);
  background: var(--lad-surface);
  font-size: 11.5px;
}

.lad-mb-map-row.is-active {
  background: var(--lad-type-bg);
  border-color: var(--lad-type-border);
}

.lad-mb-map-row code {
  font-family: var(--lad-font-mono);
  font-size: 11px;
  font-weight: 650;
}

.lad-mb-note {
  color: var(--lad-ink-muted);
  margin-left: auto;
}

/* 6. Inductive Tree */
.lad-tree-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.lad-tree-root {
  padding: 8px 14px;
  border-radius: 10px;
  background: var(--lad-type-bg);
  border: 1.5px solid var(--lad-type-border);
  text-align: center;
}

.lad-tree-branches {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(115px, 1fr));
  gap: 8px;
}

.lad-tree-branch {
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--lad-surface);
  border: 1.5px solid var(--lad-border);
  transition: all 220ms ease;
}

.lad-tree-branch.is-active {
  background: var(--role-bg);
  border-color: var(--role-bd);
  transform: translateY(-2px);
}

/* 7. Monad Railway (SVG + Interactive Tracks) */
.lad-rail-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.lad-rail-svg {
  width: 100%;
  height: auto;
  display: block;
}

/* 8. Universe Tower */
.lad-tower-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.lad-tower-floor {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 11px;
  border-radius: 10px;
  border: 1.5px solid var(--lad-border);
  background: var(--lad-surface);
  transition: all 240ms ease;
}

.lad-tower-floor.is-active {
  background: var(--role-bg);
  border-color: var(--role-bd);
}

.lad-tower-items {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  justify-content: flex-end;
}

.lad-tower-item {
  font-family: var(--lad-font-mono);
  font-size: 11.5px;
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--lad-surface-2);
  color: var(--lad-ink);
}

.lad-tower-item.is-hl {
  background: var(--role-fg);
  color: var(--lad-surface);
  font-weight: 700;
}

/* ---------- Companion Dock & Controls ---------- */
.lad-companion {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.lad-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 12px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border);
  box-shadow: var(--lad-shadow-sm);
}

.lad-mode-group {
  display: inline-flex;
  background: var(--lad-surface-2);
  padding: 2px;
  border-radius: 8px;
  gap: 2px;
}

.lad-mode-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--lad-ink-muted);
  font-family: var(--lad-font-sans);
  font-size: 11px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 6px;
  cursor: pointer;
}

.lad-mode-btn[aria-pressed="true"] {
  background: var(--lad-surface);
  color: var(--lad-ink);
  box-shadow: var(--lad-shadow-sm);
}

.lad-empty-stage {
  background: var(--lad-surface);
  border: 1px dashed var(--lad-border-strong);
  border-radius: 14px;
  padding: 24px 18px;
  text-align: center;
  color: var(--lad-ink-muted);
}

.lad-empty-stage h3 {
  margin: 0 0 6px;
  font-family: var(--lad-font-serif);
  font-size: 17px;
  color: var(--lad-ink);
}

.lad-empty-stage p {
  margin: 0 0 12px;
  font-size: 13px;
}

.lad-concept-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
}

.lad-concept-jump {
  appearance: none;
  border: 1px solid var(--lad-border);
  background: var(--lad-bg);
  color: var(--lad-ink);
  font-family: var(--lad-font-sans);
  font-size: 11.5px;
  font-weight: 550;
  padding: 5px 10px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 140ms ease;
}

.lad-concept-jump:hover, .lad-concept-jump.is-current {
  background: var(--lad-type-bg);
  border-color: var(--lad-type-border);
  color: var(--lad-type);
}

@media (max-width: 520px) {
  .lad-mb-grid {
    grid-template-columns: 1fr;
  }
  .lad-pipe-diagram {
    flex-direction: column;
  }
  .lad-flow-svg {
    transform: rotate(90deg);
  }
}
`;
