import React, { useCallback, useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom/client";
import type { PersonaId, TriggerMode } from "@lad/core";
import { ALL_EXPLANATIONS, getExplanationById } from "@lad/content";
import { CompanionStage, PLAYER_STYLES } from "@lad/player";
import {
  DEFAULT_PREFS,
  loadPrefs,
  savePrefs,
  type LadRuntimeMessage,
  type Qed64SnippetPayload
} from "./messages.js";

const QED64_EMBED_ORIGIN = "https://lean-animated-docs.pages.dev";
const BRIDGE_SOURCE = "lad-qed64-bridge";
const HOST_SOURCE = "lad-qed64-host";

const styleTag = document.createElement("style");
styleTag.textContent = PLAYER_STYLES;
document.head.appendChild(styleTag);

type PanelTab = "qed64" | "animations";
type EnvMode = "init" | "mathlib";

const SidePanelApp: React.FC = () => {
  const [tab, setTab] = useState<PanelTab>("qed64");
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

  // QED64 docked side-panel state (enabled by default, strictly Lean Core init-only)
  const [qedLaunched, setQedLaunched] = useState<boolean>(true);
  const [envMode, setEnvMode] = useState<EnvMode>("init");
  const [frameKey, setFrameKey] = useState<number>(0);
  const [snippet, setSnippet] = useState<Qed64SnippetPayload>({
    code: "-- Lean 4.36 Core (QED64 · init only)\n#check (42 : Nat)\n#eval 2 + 2\n",
    label: "Lean Core Playground"
  });
  const [qedPhase, setQedPhase] = useState<string>("booting");
  const [qedStatusText, setQedStatusText] = useState<string>("Starting Lean Core…");

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const snippetRef = useRef<Qed64SnippetPayload>(snippet);
  snippetRef.current = snippet;

  const sendSnippetToBridge = useCallback((text: string, focus = false) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage(
        { source: HOST_SOURCE, type: "setDocument", text, focus, undoable: true },
        QED64_EMBED_ORIGIN
      );
    } catch {
      /* ignore cross-origin post failure while booting */
    }
  }, []);

  const openSnippetInQed64 = useCallback(
    (code: string, label: string) => {
      setSnippet({ code, label });
      setTab("qed64");
      setQedLaunched(true);
      sendSnippetToBridge(code, true);
    },
    [sendSnippetToBridge]
  );

  useEffect(() => {
    loadPrefs().then((prefs) => {
      setPersona(prefs.persona);
      setTriggerMode(prefs.triggerMode);
    });

    chrome.runtime
      .sendMessage({ type: "LAD_REQUEST_STATE" } satisfies LadRuntimeMessage)
      .then((state) => {
        if (state && state.type === "LAD_PAGE_STATE") {
          if (state.pageExplanationIds.length > 0) {
            setPageIds(state.pageExplanationIds);
          }
          if (state.activeId) setActiveId(state.activeId);
          setPinnedId(state.pinnedId);
          if (state.pendingSnippet) {
            openSnippetInQed64(
              state.pendingSnippet.code,
              state.pendingSnippet.label
            );
          }
        }
      })
      .catch(() => {});

    const listener = (msg: LadRuntimeMessage) => {
      if (msg.type === "LAD_PAGE_STATE") {
        if (msg.pageExplanationIds.length > 0) {
          setPageIds(msg.pageExplanationIds);
        }
        setActiveId(msg.activeId);
        setPinnedId(msg.pinnedId);
      } else if (msg.type === "LAD_TRY_IN_QED64") {
        openSnippetInQed64(msg.code, msg.label);
      }
    };
    chrome.runtime.onMessage.addListener(listener);
    return () => chrome.runtime.onMessage.removeListener(listener);
  }, [openSnippetInQed64]);

  // Listen to structured postMessage events from /qed64-embed
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== QED64_EMBED_ORIGIN) return;
      const data = event.data as {
        source?: string;
        type?: string;
        payload?: Record<string, unknown>;
      };
      if (!data || data.source !== BRIDGE_SOURCE) return;

      if (data.type === "bridgeReady") {
        sendSnippetToBridge(snippetRef.current.code, false);
      } else if (data.type === "status" && data.payload) {
        const phase = String(data.payload.phase ?? "booting");
        setQedPhase(phase);
        if (phase === "ready") {
          setQedStatusText(
            envMode === "init" ? "Ready · Lean Core" : "Ready (+ Mathlib)"
          );
        } else if (phase === "elaborating") {
          setQedStatusText("Checking Lean 4…");
        } else if (phase === "headerRefused") {
          setQedStatusText("Import outside Lean Core");
        } else {
          const boot = data.payload.boot as { label?: string } | undefined;
          if (boot?.label) setQedStatusText(boot.label);
        }
      } else if (data.type === "boot" && data.payload) {
        const label = data.payload.label as string | undefined;
        if (label) setQedStatusText(label);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [envMode, sendSnippetToBridge]);

  const explanations = pageIds
    .map((id) => getExplanationById(id))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  const activeExplanation =
    (activeId ? getExplanationById(activeId) : null) ?? explanations[0] ?? null;

  const isIsolated =
    typeof window !== "undefined" && Boolean(window.crossOriginIsolated);

  const iframeSrc = `${QED64_EMBED_ORIGIN}/qed64-embed?env=${envMode}`;

  const handleToggleEnv = (next: EnvMode) => {
    if (next === envMode) return;
    setEnvMode(next);
    if (qedLaunched) {
      setQedPhase("booting");
      setQedStatusText(
        next === "init" ? "Switching to Lean Core…" : "Switching to + Mathlib…"
      );
      setFrameKey((k) => k + 1);
    }
  };

  return (
    <div className="sp-shell" data-isolated={String(isIsolated)}>
      <div className="sp-tabs" role="tablist" aria-label="Side panel mode">
        <button
          type="button"
          role="tab"
          className="sp-tab"
          aria-selected={tab === "animations"}
          onClick={() => setTab("animations")}
          data-testid="sp-tab-animations"
        >
          ✦ Animations
        </button>
        <button
          type="button"
          role="tab"
          className="sp-tab"
          aria-selected={tab === "qed64"}
          onClick={() => setTab("qed64")}
          data-testid="sp-tab-qed64"
        >
          ∎ QED64 Side Window
          {qedLaunched && <span className="sp-live-dot" aria-label="running" />}
        </button>
      </div>

      <div className="sp-body">
        {tab === "animations" && (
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
            onTryInQed64={(code, label) => openSnippetInQed64(code, label)}
            onTogglePin={() => {
              if (!activeExplanation) return;
              setPinnedId((prev) =>
                prev === activeExplanation.id ? null : activeExplanation.id
              );
            }}
          />
        )}

        <div
          className="sp-qed-card"
          style={tab === "qed64" ? undefined : { display: "none" }}
          data-testid="sp-qed64-pane"
        >
          <div className="sp-qed-bar">
            <span className="sp-qed-label" title={snippet.label}>
              ∎ {snippet.label}
            </span>
            <div className="sp-qed-controls">
              <button
                type="button"
                className={`sp-btn ${envMode === "init" ? "is-primary" : ""}`}
                onClick={() => handleToggleEnv("init")}
                title="Lean 4 Core only (~137 MB first visit, 0 MB Mathlib)"
              >
                Core
              </button>
              <button
                type="button"
                className={`sp-btn ${envMode === "mathlib" ? "is-primary" : ""}`}
                onClick={() => handleToggleEnv("mathlib")}
                title="Allow Mathlib auto-widening (+316 MB)"
              >
                +Mathlib
              </button>
              {qedLaunched && (
                <>
                  <span
                    className={`sp-pill ${qedPhase === "ready" ? "is-ready" : ""}`}
                    title={qedStatusText}
                  >
                    {qedStatusText}
                  </span>
                  <button
                    type="button"
                    className="sp-btn"
                    onClick={() => {
                      setQedLaunched(false);
                      setQedPhase("booting");
                      setQedStatusText("Starting Lean Core…");
                    }}
                  >
                    Unload
                  </button>
                </>
              )}
            </div>
          </div>

          {!qedLaunched ? (
            <div className="sp-launcher">
              <h3>Docked QED64 Lean 4 Side Window</h3>
              <p>
                Runs the real Lean 4.36 compiler inside Chrome&apos;s side panel
                right beside the official documentation—zero popups.{" "}
                <strong>Core mode</strong> loads only the Lean runtime +{" "}
                <code>init</code> snapshot (~137&nbsp;MB cached, ~0.3&nbsp;GiB
                RAM, 0&nbsp;MB Mathlib).
              </p>
              <pre>{snippet.code}</pre>
              <div>
                <button
                  type="button"
                  className="sp-btn is-primary"
                  onClick={() => setQedLaunched(true)}
                  data-testid="sp-qed64-launch"
                >
                  ∎ Start Lean Core Side Window
                </button>
              </div>
            </div>
          ) : (
            <iframe
              key={frameKey}
              ref={iframeRef}
              src={iframeSrc}
              title="QED64 Lean 4.36 Side Window"
              allow="clipboard-read; clipboard-write; cross-origin-isolated"
              className="sp-qed-frame"
              data-testid="sp-qed64-iframe"
            />
          )}
        </div>
      </div>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <SidePanelApp />
  </React.StrictMode>
);
