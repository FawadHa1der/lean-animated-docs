import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import {
  detectVersoLocation,
  isInsideVersoTooltipToken,
  resolveAnchors,
  type ParagraphExplanation,
  type PersonaId,
  type ResolvedAnchor,
  type TriggerMode
} from "@lad/core";
import { getExplanationsForPage } from "@lad/content";
import { CompanionStage, PLAYER_STYLES } from "@lad/player";
import {
  DEFAULT_PREFS,
  loadPrefs,
  savePrefs,
  type LadRuntimeMessage
} from "./messages.js";

const PAGE_INJECT_CSS = /* css */ `
p[data-lad-ext-anchor] {
  border-left: 3px solid rgba(37, 88, 184, 0.32);
  padding: 6px 10px 6px 12px;
  margin-left: -15px;
  border-radius: 0 8px 8px 0;
  transition: background 160ms ease, border-color 160ms ease;
}
p[data-lad-ext-anchor]:hover,
p[data-lad-ext-active="true"] {
  border-left-color: #2558b8;
  background: rgba(37, 88, 184, 0.06);
}
p[data-lad-ext-pinned="true"] {
  border-left-color: #1a7f5a;
  background: rgba(26, 127, 90, 0.08);
}
.lad-ext-beacon {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-right: 7px;
  vertical-align: 1px;
  appearance: none;
  border: 1px solid rgba(37, 88, 184, 0.32);
  background: #ffffff;
  color: #2558b8;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: 11px;
  font-weight: 650;
  padding: 2px 7px;
  border-radius: 999px;
  cursor: pointer;
}
.lad-ext-beacon:hover {
  background: #2558b8;
  color: #ffffff;
  border-color: transparent;
}
p[data-lad-ext-pinned="true"] .lad-ext-beacon {
  background: #1a7f5a;
  color: #ffffff;
  border-color: transparent;
}
.lad-ext-has-qed {
  position: relative;
}
.lad-ext-qed-btn {
  position: absolute;
  top: 7px;
  right: 38px;
  appearance: none;
  border: 1px solid rgba(37, 88, 184, 0.34);
  background: rgba(255, 255, 255, 0.94);
  color: #2558b8;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: 11px;
  font-weight: 650;
  padding: 2px 8px;
  border-radius: 6px;
  cursor: pointer;
  opacity: 0.78;
  z-index: 3;
}
.lad-ext-has-qed:hover .lad-ext-qed-btn,
.lad-ext-qed-btn:focus-visible {
  opacity: 1;
}
.lad-ext-qed-btn:hover {
  background: #2558b8;
  color: #ffffff;
  border-color: transparent;
}
@media screen and (min-width: 1120px) {
  html.lad-ext-rail-open main {
    margin-right: 424px !important;
  }
  html.lad-ext-rail-open main .content-wrapper {
    margin: 0 !important;
    max-width: 100% !important;
  }
  html.lad-ext-rail-open main section {
    max-width: 100% !important;
  }
}
`;

const RAIL_SHADOW_CSS = /* css */ `
.lad-rail-shell {
  position: fixed;
  top: 62px;
  right: 16px;
  width: 400px;
  max-width: calc(100vw - 32px);
  max-height: calc(100vh - 80px);
  overflow-y: auto;
  z-index: 2147483000;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.lad-rail-header-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 11px;
  border-radius: 11px;
  background: var(--lad-surface);
  border: 1px solid var(--lad-border);
  box-shadow: var(--lad-shadow-sm);
  font-size: 12px;
  font-weight: 650;
}
.lad-collapsed-fab {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 2147483000;
  appearance: none;
  border: 1px solid rgba(37, 88, 184, 0.35);
  background: #ffffff;
  color: #191d24;
  border-radius: 999px;
  padding: 9px 14px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: 12.5px;
  font-weight: 650;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
  cursor: pointer;
}
`;

interface DockAppProps {
  explanations: ParagraphExplanation[];
  resolvedMap: Map<string, ResolvedAnchor>;
  initialActiveId: string | null;
  onBindExternalController: (ctrl: {
    setActive: (id: string, pin?: boolean) => void;
    togglePin: (id: string) => void;
    getState: () => { pinnedId: string | null; triggerMode: TriggerMode };
  }) => void;
}

const ExtensionDockApp: React.FC<DockAppProps> = ({
  explanations,
  resolvedMap,
  initialActiveId,
  onBindExternalController
}) => {
  const [persona, setPersona] = useState<PersonaId>(DEFAULT_PREFS.persona);
  const [triggerMode, setTriggerMode] = useState<TriggerMode>(
    DEFAULT_PREFS.triggerMode
  );
  const [collapsed, setCollapsed] = useState<boolean>(
    DEFAULT_PREFS.railCollapsed
  );
  const [activeId, setActiveId] = useState<string | null>(initialActiveId);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  useEffect(() => {
    loadPrefs().then((prefs) => {
      setPersona(prefs.persona);
      setTriggerMode(prefs.triggerMode);
      setCollapsed(prefs.railCollapsed);
    });
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("lad-ext-rail-open", !collapsed);
    return () => {
      document.documentElement.classList.remove("lad-ext-rail-open");
    };
  }, [collapsed]);

  useEffect(() => {
    onBindExternalController({
      setActive: (id, pin) => {
        setActiveId(id);
        if (pin) setPinnedId(id);
        setCollapsed(false);
      },
      togglePin: (id) => {
        setActiveId(id);
        setPinnedId((prev) => (prev === id ? null : id));
        setCollapsed(false);
      },
      getState: () => ({ pinnedId, triggerMode })
    });
  }, [onBindExternalController, pinnedId, triggerMode]);

  useEffect(() => {
    for (const [id, item] of resolvedMap.entries()) {
      item.element.setAttribute(
        "data-lad-ext-active",
        activeId === id ? "true" : "false"
      );
      item.element.setAttribute(
        "data-lad-ext-pinned",
        pinnedId === id ? "true" : "false"
      );
    }

    if (typeof chrome !== "undefined" && chrome.runtime?.sendMessage) {
      const msg: LadRuntimeMessage = {
        type: "LAD_PAGE_STATE",
        activeId,
        pinnedId,
        pageExplanationIds: explanations.map((e) => e.id),
        pageTitle: document.title
      };
      chrome.runtime.sendMessage(msg).catch(() => {});
    }
  }, [activeId, pinnedId, explanations, resolvedMap]);

  useEffect(() => {
    if (typeof chrome === "undefined" || !chrome.runtime?.onMessage) return;
    const listener = (msg: LadRuntimeMessage) => {
      if (msg.type === "LAD_SELECT_FROM_PANEL") {
        setActiveId(msg.explanationId);
        if (msg.pin) setPinnedId(msg.explanationId);
        resolvedMap
          .get(msg.explanationId)
          ?.element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    };
    chrome.runtime.onMessage.addListener(listener);
    return () => chrome.runtime.onMessage.removeListener(listener);
  }, [resolvedMap]);

  // Listen to storage changes from popup/sidepanel
  useEffect(() => {
    if (typeof chrome === "undefined" || !chrome.storage?.onChanged) return;
    const listener = (
      changes: Record<string, chrome.storage.StorageChange>
    ) => {
      if (changes.persona?.newValue) {
        setPersona(changes.persona.newValue as PersonaId);
      }
      if (changes.triggerMode?.newValue) {
        setTriggerMode(changes.triggerMode.newValue as TriggerMode);
      }
    };
    chrome.storage.onChanged.addListener(listener);
    return () => chrome.storage.onChanged.removeListener(listener);
  }, []);

  const activeExplanation =
    explanations.find((e) => e.id === activeId) ?? null;

  if (collapsed) {
    return (
      <button
        type="button"
        className="lad-collapsed-fab"
        onClick={() => {
          setCollapsed(false);
          savePrefs({ railCollapsed: false });
        }}
        data-testid="lad-ext-expand"
      >
        ✦ Lean Animated Docs ({explanations.length})
      </button>
    );
  }

  return (
    <div className="lad-scope lad-rail-shell" data-lad-theme="light">
      <div className="lad-rail-header-strip">
        <span>λ✦ Lean Animated Docs</span>
        <div style={{ display: "flex", gap: 6 }}>
          <button
            type="button"
            className="lad-icon-btn"
            onClick={() => {
              if (typeof chrome !== "undefined" && chrome.runtime?.sendMessage) {
                chrome.runtime
                  .sendMessage({ type: "LAD_OPEN_SIDE_PANEL" } satisfies LadRuntimeMessage)
                  .catch(() => {});
              }
            }}
            title="Open QED64 & Animations in Chrome Side Panel"
          >
            Side Panel
          </button>
          <button
            type="button"
            className="lad-icon-btn"
            onClick={() => {
              setCollapsed(true);
              savePrefs({ railCollapsed: true });
            }}
          >
            Hide
          </button>
        </div>
      </div>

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
          resolvedMap
            .get(exp.id)
            ?.element.scrollIntoView({ behavior: "smooth", block: "center" });
        }}
        onTogglePin={() => {
          if (!activeExplanation) return;
          setPinnedId((prev) =>
            prev === activeExplanation.id ? null : activeExplanation.id
          );
        }}
        onTryInQed64={(code, label) => {
          if (typeof chrome !== "undefined" && chrome.runtime?.sendMessage) {
            chrome.runtime
              .sendMessage({
                type: "LAD_TRY_IN_QED64",
                code,
                label
              } satisfies LadRuntimeMessage)
              .catch(() => {});
          }
        }}
      />
    </div>
  );
};

function bootstrapExtensionContentScript(): void {
  if (document.getElementById("lad-ext-shadow-host")) return;

  const detected = detectVersoLocation(window.location.href);
  const book =
    detected?.book ??
    (document.documentElement.dataset.ladBook as "tpil4" | "fpil" | undefined);
  const pagePath =
    detected?.pagePath ?? document.documentElement.dataset.ladPagePath;

  if (!book || !pagePath) return;

  const explanations = getExplanationsForPage(book, pagePath);
  const resolved =
    explanations.length > 0
      ? resolveAnchors(document, explanations, { book, pagePath })
      : [];

  // Inject lightweight paragraph highlight & beacon CSS into host page
  const pageStyle = document.createElement("style");
  pageStyle.id = "lad-ext-page-styles";
  pageStyle.textContent = PAGE_INJECT_CSS;
  document.head.appendChild(pageStyle);

  const resolvedMap = new Map<string, ResolvedAnchor>(
    resolved.map((r) => [r.explanation.id, r])
  );

  let controller: {
    setActive: (id: string, pin?: boolean) => void;
    togglePin: (id: string) => void;
    getState: () => { pinnedId: string | null; triggerMode: TriggerMode };
  } | null = null;

  let hoverTimer: number | null = null;
  const clearHover = () => {
    if (hoverTimer !== null) {
      window.clearTimeout(hoverTimer);
      hoverTimer = null;
    }
  };

  for (const item of resolved) {
    const { explanation, element } = item;
    element.setAttribute("data-lad-ext-anchor", explanation.id);

    const beacon = document.createElement("button");
    beacon.type = "button";
    beacon.className = "lad-ext-beacon";
    beacon.textContent = `✦ ${explanation.conceptTag.replace(/`/g, "")}`;
    beacon.addEventListener("click", (e) => {
      e.stopPropagation();
      clearHover();
      controller?.togglePin(explanation.id);
    });
    element.insertBefore(beacon, element.firstChild);

    element.addEventListener("mousemove", (e) => {
      const state = controller?.getState();
      if (!state || state.triggerMode !== "hover-pin" || state.pinnedId !== null) {
        return;
      }
      if (isInsideVersoTooltipToken(e.target)) {
        clearHover();
        return;
      }
      if (hoverTimer !== null) return;
      hoverTimer = window.setTimeout(() => {
        hoverTimer = null;
        controller?.setActive(explanation.id, false);
      }, 280);
    });

    element.addEventListener("mouseleave", clearHover);
  }

  // Inject subtle "∎ Try in QED64" buttons onto official Lean code examples
  const extractCleanLean = (blockEl: HTMLElement): string => {
    const clone = blockEl.cloneNode(true) as HTMLElement;
    const strip = [
      ".hidden",
      ".hover-info",
      ".tactic-state",
      ".tactic-toggle",
      ".copy-button",
      ".lean-output",
      ".lad-ext-qed-btn"
    ];
    for (const sel of strip) {
      clone.querySelectorAll(sel).forEach((el) => el.remove());
    }
    const childBlocks = Array.from(
      clone.querySelectorAll<HTMLElement>("code.hl.lean.block")
    );
    const raw =
      childBlocks.length > 0
        ? childBlocks
            .map((c) => (c.textContent ?? "").replace(/\u00a0/g, " ").trimEnd())
            .filter((t) => t.trim().length > 0)
            .join("\n")
        : (clone.textContent ?? "").replace(/\u00a0/g, " ");
    return raw.replace(/\n{3,}/g, "\n\n").trim();
  };

  const codeTargets: HTMLElement[] = [];
  document.querySelectorAll<HTMLElement>("main .example").forEach((el) => {
    codeTargets.push(el);
  });
  document
    .querySelectorAll<HTMLElement>("main code.hl.lean.block")
    .forEach((el) => {
      if (!el.closest(".example, .eval-steps, .hidden")) {
        codeTargets.push(el);
      }
    });

  codeTargets.forEach((blockEl, idx) => {
    const code = extractCleanLean(blockEl);
    if (!code || code.length < 4) return;
    blockEl.classList.add("lad-ext-has-qed");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lad-ext-qed-btn";
    btn.textContent = "∎ Try in QED64";
    btn.title = "Open and run this Lean 4 snippet in the docked QED64 Side Panel";
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (typeof chrome !== "undefined" && chrome.runtime?.sendMessage) {
        chrome.runtime
          .sendMessage({
            type: "LAD_TRY_IN_QED64",
            code: `-- ${document.title} · Example ${idx + 1}\n${code}\n`,
            label: `Example ${idx + 1}`
          } satisfies LadRuntimeMessage)
          .catch(() => {});
      }
    });
    blockEl.appendChild(btn);
  });

  if (resolved.length === 0) return;

  // Scroll-Spy observer for Follow-Reading mode
  const observer = new IntersectionObserver(
    (entries) => {
      const state = controller?.getState();
      if (!state || state.triggerMode !== "scroll-spy" || state.pinnedId !== null) {
        return;
      }
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort(
          (a, b) =>
            Math.abs(a.boundingClientRect.top - 180) -
            Math.abs(b.boundingClientRect.top - 180)
        );
      const id = visible[0]?.target.getAttribute("data-lad-ext-anchor");
      if (id) controller?.setActive(id, false);
    },
    { rootMargin: "-15% 0px -55% 0px", threshold: 0.1 }
  );
  resolved.forEach((r) => observer.observe(r.element));

  // Mount Shadow DOM host for complete CSS isolation from Verso
  const host = document.createElement("div");
  host.id = "lad-ext-shadow-host";
  host.setAttribute("data-lad-root", "true");
  document.body.appendChild(host);

  const shadow = host.attachShadow({ mode: "open" });
  const shadowStyle = document.createElement("style");
  shadowStyle.textContent = `${PLAYER_STYLES}\n${RAIL_SHADOW_CSS}`;
  shadow.appendChild(shadowStyle);

  const mountNode = document.createElement("div");
  shadow.appendChild(mountNode);

  ReactDOM.createRoot(mountNode).render(
    <React.StrictMode>
      <ExtensionDockApp
        explanations={resolved.map((r) => r.explanation)}
        resolvedMap={resolvedMap}
        initialActiveId={resolved[0]?.explanation.id ?? null}
        onBindExternalController={(ctrl) => {
          controller = ctrl;
        }}
      />
    </React.StrictMode>
  );
}

bootstrapExtensionContentScript();
