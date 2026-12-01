import React from "react";

export const ExtensionView: React.FC = () => {
  return (
    <div className="ext-layout">
      <section className="ext-card">
        <h2>Chrome / Chromium Extension (Manifest V3)</h2>
        <p style={{ color: "var(--ink-muted)", marginBottom: 0 }}>
          Prefer reading directly on the official{" "}
          <a
            href="https://leanprover.github.io/theorem_proving_in_lean4/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Theorem Proving in Lean 4
          </a>{" "}
          and{" "}
          <a
            href="https://lean-lang.org/functional_programming_in_lean/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Functional Programming in Lean
          </a>{" "}
          websites? The companion MV3 extension shares the exact same player,
          resilient anchoring engine, and 4-persona animation library.
        </p>

        <div className="ext-steps">
          <div className="ext-step">
            <div className="ext-step-num">STEP 01</div>
            <strong>Build the extension</strong>
            <p style={{ fontSize: 13, color: "var(--ink-muted)", margin: "6px 0 0" }}>
              Run <code>pnpm build</code> from the repo root to emit the unpacked
              MV3 bundle in <code>apps/extension/dist</code>.
            </p>
          </div>
          <div className="ext-step">
            <div className="ext-step-num">STEP 02</div>
            <strong>Load unpacked in Chrome</strong>
            <p style={{ fontSize: 13, color: "var(--ink-muted)", margin: "6px 0 0" }}>
              Visit <code>chrome://extensions</code>, toggle Developer Mode, and
              select <code>apps/extension/dist</code>.
            </p>
          </div>
          <div className="ext-step">
            <div className="ext-step-num">STEP 03</div>
            <strong>Read with side-by-side visuals</strong>
            <p style={{ fontSize: 13, color: "var(--ink-muted)", margin: "6px 0 0" }}>
              Open any flagship chapter — Shadow DOM isolates our docked right rail
              from Verso CSS, and hover-intent yields cleanly to Lean&apos;s native
              Tippy code tooltips.
            </p>
          </div>
        </div>
      </section>

      <section className="ext-card">
        <h3>Why Dual-Surface (Extension + Hosted Reader) Beats a Cross-Origin Iframe</h3>
        <ul style={{ color: "var(--ink-muted)", paddingLeft: 20, marginBottom: 0 }}>
          <li>
            <strong>Same-Origin Policy:</strong> Even without{" "}
            <code>X-Frame-Options</code>, a cross-origin <code>&lt;iframe&gt;</code>{" "}
            cannot detect paragraph hover, scroll position, or chapter navigation.
          </li>
          <li>
            <strong>Native Verso Harmony:</strong> Both books run on Verso with{" "}
            <code>.hl.lean</code> Tippy.js hover popups. Our content script
            suppresses paragraph hover-intent whenever your cursor is over inline
            Lean code tokens.
          </li>
          <li>
            <strong>Optional Chrome Side Panel:</strong> Click{" "}
            <em>Side Panel</em> inside the docked stage (or extension toolbar
            popup) to move animations into Chrome&apos;s native split-pane sidebar.
          </li>
        </ul>
      </section>
    </div>
  );
};
