import React, { useEffect, useState } from "react";
import {
  PERSONAS,
  type BookPageMeta,
  type PersonaId,
  type TriggerMode
} from "@lad/core";
import { BOOK_PAGES } from "@lad/content";
import { ReaderView } from "./ReaderView.js";
import { StudioView } from "./StudioView.js";
import { ExtensionView } from "./ExtensionView.js";

type AppView = "reader" | "studio" | "extension";

function readInitialParam(key: string): string | null {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get(key);
}

export const App: React.FC = () => {
  const [view, setView] = useState<AppView>(() => {
    const v = readInitialParam("view");
    return v === "studio" || v === "extension" ? v : "reader";
  });

  const [persona, setPersona] = useState<PersonaId>(() => {
    const p = readInitialParam("persona") || localStorage.getItem("lad-persona");
    if (p === "beginner" || p === "oop" || p === "fp" || p === "prover") return p;
    return "beginner";
  });

  const [triggerMode, setTriggerMode] = useState<TriggerMode>(() => {
    const m = localStorage.getItem("lad-trigger-mode");
    if (m === "hover-pin" || m === "scroll-spy" || m === "click-only") return m;
    return "hover-pin";
  });

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("lad-theme");
    return saved === "dark" ? "dark" : "light";
  });

  const [selectedPage, setSelectedPage] = useState<BookPageMeta>(() => {
    const book = readInitialParam("book");
    const page = readInitialParam("page");
    if (book && page) {
      const found = BOOK_PAGES.find(
        (p) =>
          p.book === book &&
          p.pagePath.toLowerCase() === page.toLowerCase()
      );
      if (found) return found;
    }
    return BOOK_PAGES[0]!;
  });

  const initialStudioId = readInitialParam("id") ?? undefined;

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("lad-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("lad-persona", persona);
    const url = new URL(window.location.href);
    url.searchParams.set("persona", persona);
    url.searchParams.set("view", view);
    if (view === "reader") {
      url.searchParams.set("book", selectedPage.book);
      url.searchParams.set("page", selectedPage.pagePath);
    }
    window.history.replaceState({}, "", url.toString());
  }, [persona, view, selectedPage]);

  useEffect(() => {
    localStorage.setItem("lad-trigger-mode", triggerMode);
  }, [triggerMode]);

  return (
    <div>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              λ✦
            </span>
            <div>
              <h1 className="brand-title">Lean Animated Docs</h1>
              <div className="brand-sub">
                Visual multi-persona explanations for TPIL4 &amp; FPIL
              </div>
            </div>
          </div>

          <nav className="nav-tabs" aria-label="Main views">
            <button
              type="button"
              className="nav-tab"
              aria-current={view === "reader" ? "page" : undefined}
              onClick={() => setView("reader")}
              data-testid="nav-reader"
            >
              Interactive Reader
            </button>
            <button
              type="button"
              className="nav-tab"
              aria-current={view === "studio" ? "page" : undefined}
              onClick={() => setView("studio")}
              data-testid="nav-studio"
            >
              Animation Studio (48)
            </button>
            <button
              type="button"
              className="nav-tab"
              aria-current={view === "extension" ? "page" : undefined}
              onClick={() => setView("extension")}
              data-testid="nav-extension"
            >
              Chrome Extension
            </button>
          </nav>

          <div className="topbar-right">
            <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--ink-muted)" }}>
              <span>Lens:</span>
              <select
                value={persona}
                onChange={(e) => setPersona(e.target.value as PersonaId)}
                aria-label="Global learner persona"
                className="btn"
                data-testid="global-persona-select"
              >
                {PERSONAS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              className="btn"
              onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
              aria-label="Toggle color theme"
              data-testid="theme-toggle"
            >
              {theme === "light" ? "Dark" : "Light"}
            </button>
          </div>
        </div>
      </header>

      <main>
        {view === "reader" && (
          <ReaderView
            selectedPage={selectedPage}
            onSelectPage={setSelectedPage}
            persona={persona}
            onPersonaChange={setPersona}
            triggerMode={triggerMode}
            onTriggerModeChange={setTriggerMode}
            theme={theme}
          />
        )}
        {view === "studio" && (
          <StudioView
            initialId={initialStudioId}
            persona={persona}
            onPersonaChange={setPersona}
            theme={theme}
          />
        )}
        {view === "extension" && <ExtensionView />}
      </main>
    </div>
  );
};
