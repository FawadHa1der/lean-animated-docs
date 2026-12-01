import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import type { PersonaId, TriggerMode } from "@lad/core";
import { ALL_EXPLANATIONS, getExplanationById } from "@lad/content";
import { CompanionStage, PLAYER_STYLES } from "@lad/player";
import {
  DEFAULT_PREFS,
  loadPrefs,
  savePrefs,
  type LadRuntimeMessage
} from "./messages.js";

const styleTag = document.createElement("style");
styleTag.textContent = PLAYER_STYLES;
document.head.appendChild(styleTag);

const SidePanelApp: React.FC = () => {
  const [persona, setPersona] = useState<PersonaId>(DEFAULT_PREFS.persona);
  const [triggerMode, setTriggerMode] = useState<TriggerMode>(
    DEFAULT_PREFS.triggerMode
  );
  const [pageIds, setPageIds] = useState<string[]>(
    ALL_EXPLANATIONS.map((e) => e.id)
  );
  const [activeId, setActiveId] = useState<string | null>(
    ALL_EXPLANATIONS[0]?.id ?? null
  );
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  useEffect(() => {
    loadPrefs().then((prefs) => {
      setPersona(prefs.persona);
      setTriggerMode(prefs.triggerMode);
    });

    chrome.runtime
      .sendMessage({ type: "LAD_REQUEST_STATE" } satisfies LadRuntimeMessage)
      .then((state) => {
        if (state && state.type === "LAD_PAGE_STATE") {
          setPageIds(state.pageExplanationIds);
          setActiveId(state.activeId);
          setPinnedId(state.pinnedId);
        }
      })
      .catch(() => {});

    const listener = (msg: LadRuntimeMessage) => {
      if (msg.type === "LAD_PAGE_STATE") {
        setPageIds(msg.pageExplanationIds);
        setActiveId(msg.activeId);
        setPinnedId(msg.pinnedId);
      }
    };
    chrome.runtime.onMessage.addListener(listener);
    return () => chrome.runtime.onMessage.removeListener(listener);
  }, []);

  const explanations = pageIds
    .map((id) => getExplanationById(id))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  const activeExplanation =
    (activeId ? getExplanationById(activeId) : null) ?? explanations[0] ?? null;

  return (
    <CompanionStage
      explanations={explanations}
      activeExplanation={activeExplanation}
      pinnedId={pinnedId}
      persona={persona}
      triggerMode={triggerMode}
      onPersonaChange={(p) => {
        setPersona(p);
        savePrefs({ persona: p });
      }}
      onTriggerModeChange={(m) => {
        setTriggerMode(m);
        savePrefs({ triggerMode: m });
      }}
      onSelectExplanation={(exp, pin) => {
        setActiveId(exp.id);
        if (pin) setPinnedId(exp.id);
        chrome.runtime
          .sendMessage({
            type: "LAD_SELECT_FROM_PANEL",
            explanationId: exp.id,
            pin
          } satisfies LadRuntimeMessage)
          .catch(() => {});
      }}
      onTogglePin={() => {
        if (!activeExplanation) return;
        setPinnedId((prev) =>
          prev === activeExplanation.id ? null : activeExplanation.id
        );
      }}
    />
  );
};

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <SidePanelApp />
  </React.StrictMode>
);
