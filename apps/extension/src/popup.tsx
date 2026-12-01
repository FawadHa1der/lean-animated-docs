import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import { PERSONAS, type PersonaId, type TriggerMode } from "@lad/core";
import { BOOK_PAGES } from "@lad/content";
import { PLAYER_STYLES } from "@lad/player";
import {
  DEFAULT_PREFS,
  loadPrefs,
  savePrefs,
  type LadRuntimeMessage
} from "./messages.js";

const styleTag = document.createElement("style");
styleTag.textContent = PLAYER_STYLES;
document.head.appendChild(styleTag);

const PopupApp: React.FC = () => {
  const [persona, setPersona] = useState<PersonaId>(DEFAULT_PREFS.persona);
  const [triggerMode, setTriggerMode] = useState<TriggerMode>(
    DEFAULT_PREFS.triggerMode
  );

  useEffect(() => {
    loadPrefs().then((prefs) => {
      setPersona(prefs.persona);
      setTriggerMode(prefs.triggerMode);
    });
  }, []);

  return (
    <div className="lad-scope" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div>
        <strong style={{ fontSize: 15 }}>λ✦ Lean Animated Docs</strong>
        <div style={{ fontSize: 12, color: "var(--lad-ink-muted)" }}>
          Multi-persona animations on TPIL4 &amp; FPIL
        </div>
      </div>

      <div>
        <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", color: "var(--lad-ink-subtle)", marginBottom: 6 }}>
          Default Explanation Lens
        </div>
        <div className="lad-persona-bar" style={{ borderRadius: 10, border: "1px solid var(--lad-border)", padding: 4 }}>
          {PERSONAS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={persona === p.id}
              className="lad-persona-pill"
              onClick={() => {
                setPersona(p.id);
                savePrefs({ persona: p.id });
              }}
            >
              {p.shortLabel}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", color: "var(--lad-ink-subtle)", marginBottom: 6 }}>
          Trigger Mode
        </div>
        <div className="lad-mode-group" style={{ width: "100%", display: "grid", gridTemplateColumns: "repeat(3, 1fr)" }}>
          {(
            [
              ["hover-pin", "Hover+Pin"],
              ["scroll-spy", "Follow"],
              ["click-only", "Calm"]
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className="lad-mode-btn"
              aria-pressed={triggerMode === id}
              onClick={() => {
                setTriggerMode(id);
                savePrefs({ triggerMode: id });
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="lad-icon-btn"
        style={{ width: "100%", height: 34, fontWeight: 650 }}
        onClick={async () => {
          const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
          if (tab?.id !== undefined && chrome.sidePanel?.open) {
            await chrome.sidePanel.open({ tabId: tab.id });
          } else {
            chrome.runtime.sendMessage({ type: "LAD_OPEN_SIDE_PANEL" } satisfies LadRuntimeMessage);
          }
          window.close();
        }}
      >
        Open Chrome Side Panel
      </button>

      <div>
        <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", color: "var(--lad-ink-subtle)", marginBottom: 6 }}>
          Annotated Chapters
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {BOOK_PAGES.map((p) => (
            <a
              key={p.officialUrl}
              href={p.officialUrl}
              target="_blank"
              rel="noreferrer"
              style={{ fontSize: 12, color: "var(--lad-type)", textDecoration: "none" }}
            >
              {p.chapterLabel}: {p.title} ↗
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <PopupApp />
  </React.StrictMode>
);
