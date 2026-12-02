import React, { useCallback, useEffect, useState } from "react";
import {
  PERSONAS,
  type BookId,
  type PersonaId,
  type TriggerMode
} from "@lad/core";
import { ALL_EXPLANATIONS, BOOK_CATALOG } from "@lad/content";
import {
  DEFAULT_BOOK,
  IS_DEDICATED_SITE,
  SITE_MODE,
  getDedicatedUrlForBook,
  getSisterBookInfo
} from "./siteConfig.js";
import { ReaderView } from "./ReaderView.js";
import { StudioView } from "./StudioView.js";
import { ExtensionView } from "./ExtensionView.js";

type AppView = "reader" | "studio" | "extension";

function readInitialParam(key: string): string | null {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get(key);
}

function readInitialBook(): BookId {
  if (IS_DEDICATED_SITE) return DEFAULT_BOOK;
  const b = readInitialParam("book");
  if (b === "tpil4" || b === "fpil") return b;
  return DEFAULT_BOOK;
}

function readInitialPage(book: BookId): string {
  const p = readInitialParam("page");
  if (p && p.trim().length > 0) return p;
  return BOOK_CATALOG[book].defaultPagePath;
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

  const [activeBook, setActiveBook] = useState<BookId>(() => readInitialBook());
  const [activePagePath, setActivePagePath] = useState<string>(() =>
    readInitialPage(readInitialBook())
  );
  const [sectionHash, setSectionHash] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    const h = window.location.hash.replace(/^#/, "");
    return h || null;
  });

  // Familiar Verso collapsible TOC: open by default on wide desktops, toggleable anywhere
  const [tocOpen, setTocOpen] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1280 : true
  );

  const initialStudioId = readInitialParam("id") ?? undefined;
  const bookInfo = BOOK_CATALOG[activeBook];
  const sisterInfo = getSisterBookInfo(activeBook);
  const totalAnimations = ALL_EXPLANATIONS.length * 4;

  const handleNavigate = useCallback(
    (nextBook: BookId, nextPagePath: string, hash: string | null = null) => {
      // On a dedicated single-book site, cross-book navigation opens the sister URL
      if (IS_DEDICATED_SITE && nextBook !== DEFAULT_BOOK) {
        const target = new URL(getDedicatedUrlForBook(nextBook));
        target.searchParams.set("page", nextPagePath);
        if (hash) target.hash = hash;
        window.open(target.toString(), "_blank", "noopener,noreferrer");
        return;
      }
      setActiveBook(nextBook);
      setActivePagePath(nextPagePath);
      setSectionHash(hash);
      setView("reader");
    },
    []
  );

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
      if (!IS_DEDICATED_SITE) {
        url.searchParams.set("book", activeBook);
      } else {
        url.searchParams.delete("book");
      }
      url.searchParams.set("page", activePagePath);
      url.hash = sectionHash ? `#${sectionHash}` : "";
    }
    window.history.replaceState({}, "", url.toString());
  }, [persona, view, activeBook, activePagePath, sectionHash]);

  useEffect(() => {
    localStorage.setItem("lad-trigger-mode", triggerMode);
  }, [triggerMode]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="topbar-left">
            {view === "reader" && (
              <button
                type="button"
                className="toc-toggle-btn"
                aria-expanded={tocOpen}
                aria-label={tocOpen ? "Hide table of contents" : "Show table of contents"}
                onClick={() => setTocOpen((v) => !v)}
                data-testid="toc-toggle-btn"
                title="Toggle table of contents"
              >
                ☰
              </button>
            )}

            <button
              type="button"
              className="brand brand-btn"
              onClick={() => {
                setView("reader");
                setActivePagePath("/");
                setSectionHash(null);
              }}
              title="Go to book cover page"
            >
              <span className="brand-mark" aria-hidden="true">
                LEAN
              </span>
              <div className="brand-copy">
                <h1 className="brand-title">{bookInfo.title}</h1>
                <div className="brand-sub">
                  Verbatim Verso Edition · Live QED64 + Interactive Animations
                </div>
              </div>
            </button>
          </div>

          <div className="topbar-center">
            {!IS_DEDICATED_SITE ? (
              <div className="book-switcher" role="group" aria-label="Switch Lean 4 book">
                <button
                  type="button"
                  className={`book-switch-pill ${view === "reader" && activeBook === "tpil4" ? "is-active" : ""}`}
                  onClick={() =>
                    handleNavigate("tpil4", BOOK_CATALOG.tpil4.defaultPagePath, null)
                  }
                  data-testid="switch-book-tpil4"
                >
                  TPIL4 <span className="book-count">13</span>
                </button>
                <button
                  type="button"
                  className={`book-switch-pill ${view === "reader" && activeBook === "fpil" ? "is-active" : ""}`}
                  onClick={() =>
                    handleNavigate("fpil", BOOK_CATALOG.fpil.defaultPagePath, null)
                  }
                  data-testid="switch-book-fpil"
                >
                  FPIL <span className="book-count">71</span>
                </button>
              </div>
            ) : (
              <a
                className="sister-book-link"
                href={getDedicatedUrlForBook(sisterInfo.book)}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="sister-book-link"
                title={`Open ${sisterInfo.title} interactive site`}
              >
                {sisterInfo.shortTitle}: {sisterInfo.title} ↗
              </a>
            )}

            <nav className="nav-tabs" aria-label="Main views">
              <button
                type="button"
                className="nav-tab"
                aria-current={view === "reader" ? "page" : undefined}
                onClick={() => setView("reader")}
                data-testid="nav-reader"
              >
                Book
              </button>
              <button
                type="button"
                className="nav-tab"
                aria-current={view === "studio" ? "page" : undefined}
                onClick={() => setView("studio")}
                data-testid="nav-studio"
              >
                Animations ({totalAnimations})
              </button>
              <button
                type="button"
                className="nav-tab"
                aria-current={view === "extension" ? "page" : undefined}
                onClick={() => setView("extension")}
                data-testid="nav-extension"
              >
                Extension
              </button>
            </nav>
          </div>

          <div className="topbar-right">
            <label className="lens-picker">
              <span className="lens-label">Lens:</span>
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
            book={activeBook}
            pagePath={activePagePath}
            sectionHash={sectionHash}
            onNavigate={handleNavigate}
            tocOpen={tocOpen}
            onCloseToc={() => setTocOpen(false)}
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
            initialBookFilter={SITE_MODE}
            persona={persona}
            onPersonaChange={setPersona}
            theme={theme}
            onOpenInBook={(b, p) => handleNavigate(b, p, null)}
          />
        )}
        {view === "extension" && <ExtensionView />}
      </main>
    </div>
  );
};
