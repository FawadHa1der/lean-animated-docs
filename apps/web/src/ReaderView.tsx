import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import katex from "katex";
import {
  collectLeanCodeTargets,
  extractCleanLeanFromElement,
  isErrorAnnotatedElement,
  isInsideVersoTooltipToken,
  lookupSnippetEntry,
  resolveAnchors,
  resolveVariant,
  type BookId,
  type BookManifest,
  type ParagraphExplanation,
  type PersonaId,
  type ResolvedAnchor,
  type SyncedBookPage,
  type TriggerMode
} from "@lad/core";
import {
  ALL_EXPLANATIONS,
  BOOK_CATALOG,
  getExplanationCountsByPage,
  getExplanationsForPage
} from "@lad/content";
import { CompanionStage, StagePlayer } from "@lad/player";
import { BookSidebar } from "./BookSidebar.js";
import { Qed64SideView } from "./Qed64SideView.js";

type SideViewMode = "qed64" | "animations";

function readQueryParam(key: string): string | null {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get(key);
}

function getMaxSideWidth(vpWidth: number, hasTocGridTrack: boolean): number {
  const tocTrack = hasTocGridTrack && vpWidth >= 1280 ? 260 : 0;
  const resizerTrack = 12;
  const minMainWidth = 320;
  const availableMax = vpWidth - tocTrack - resizerTrack - minMainWidth;
  const ratioMax = Math.round(vpWidth * 0.62);
  return Math.min(1040, Math.max(380, Math.min(ratioMax, availableMax)));
}

function buildConceptLeanSnippet(
  exp: ParagraphExplanation | null,
  persona: PersonaId
): { code: string; label: string } | null {
  if (!exp) return null;
  const resolved = resolveVariant(exp, persona);
  const label = exp.conceptTag.replace(/`/g, "");
  if (!resolved || resolved.asset.kind !== "scene") return null;

  const checks: string[] = [];
  for (const step of resolved.asset.steps) {
    const raw = (step.leanCheck ?? "").trim();
    if (raw && !checks.includes(raw)) {
      checks.push(raw);
    }
  }
  const body =
    checks.length > 0
      ? checks.join("\n\n")
      : (resolved.asset.steps[0]?.highlightCode ?? "#check Nat").trim();
  return {
    label,
    code: `-- ${label} (${exp.anchor.book.toUpperCase()})\n${body}\n`
  };
}

/**
 * Memoized static Verso HTML container so React re-renders never wipe out
 * our anchored beacons, KaTeX math renders, and interactive DOM listeners.
 */
const VersoProseHost = React.memo(
  React.forwardRef<HTMLDivElement, { html: string }>(({ html }, ref) => (
    <div
      ref={ref}
      className="verso-prose"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  ))
);

export interface ReaderViewProps {
  book: BookId;
  pagePath: string;
  sectionHash: string | null;
  onNavigate: (book: BookId, pagePath: string, hash?: string | null) => void;
  tocOpen: boolean;
  onCloseToc: () => void;
  persona: PersonaId;
  onPersonaChange: (persona: PersonaId) => void;
  triggerMode: TriggerMode;
  onTriggerModeChange: (mode: TriggerMode) => void;
  theme: "light" | "dark";
}

export const ReaderView: React.FC<ReaderViewProps> = ({
  book,
  pagePath,
  sectionHash,
  onNavigate,
  tocOpen,
  onCloseToc,
  persona,
  onPersonaChange,
  triggerMode,
  onTriggerModeChange,
  theme
}) => {
  const [manifest, setManifest] = useState<BookManifest | null>(null);
  const [payload, setPayload] = useState<SyncedBookPage | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [mobileInlineId, setMobileInlineId] = useState<string | null>(null);
  const [mobileSlotEl, setMobileSlotEl] = useState<HTMLDivElement | null>(null);

  const [isMobileLayout, setIsMobileLayout] = useState<boolean>(() =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(max-width: 1120px)").matches
      : false
  );

  // Default: QED64 Live Lean 4 Side Editor enabled right away on desktop!
  const [sideMode, setSideMode] = useState<SideViewMode>(() => {
    const q = readQueryParam("mode");
    if (q === "animations" || q === "qed64") return q;
    return "qed64";
  });
  const [qed64Launched, setQed64Launched] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    if (readQueryParam("noautoboot") === "1") return false;
    const isNarrow = window.matchMedia?.("(max-width: 1120px)").matches ?? false;
    return !isNarrow;
  });

  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== "undefined" ? window.innerWidth : 1440
  );

  const [sideWidth, setSideWidth] = useState<number>(() => {
    if (typeof window === "undefined") return 560;
    try {
      const saved = Number(window.localStorage.getItem("lad-side-width"));
      if (Number.isFinite(saved) && saved >= 380 && saved <= 1040) return saved;
    } catch {
      // ignore storage access failure
    }
    return Math.min(640, Math.max(460, Math.round(window.innerWidth * 0.42)));
  });
  const [isResizing, setIsResizing] = useState<boolean>(false);

  const [queuedSnippet, setQueuedSnippet] = useState<{
    code: string;
    label: string;
    nonce: number;
  }>(() => ({
    code:
      book === "fpil"
        ? "-- Functional Programming in Lean (QED64 · Lean Core)\n#eval 1 + 2 * 5\n#eval String.append \"Hello, \" \"Lean!\"\n"
        : "-- Theorem Proving in Lean 4 (QED64 · Lean Core)\n#check (42 : Nat)\n#check (true : Bool)\nexample (p q : Prop) (hp : p) (hq : q) : p ∧ q := ⟨hp, hq⟩\n",
    label: book === "fpil" ? "FPIL Starter" : "TPIL4 Starter",
    nonce: 0
  }));

  const manifestCacheRef = useRef<Map<BookId, BookManifest>>(new Map());
  const proseRef = useRef<HTMLDivElement | null>(null);
  const anchorsRef = useRef<Map<string, ResolvedAnchor>>(new Map());
  const pinnedRef = useRef<string | null>(null);
  const triggerModeRef = useRef<TriggerMode>(triggerMode);
  const sideModeRef = useRef<SideViewMode>(sideMode);
  const resizeCleanupRef = useRef<(() => void) | null>(null);
  const hasTocGridTrackRef = useRef<boolean>(tocOpen);

  pinnedRef.current = pinnedId;
  triggerModeRef.current = triggerMode;
  sideModeRef.current = sideMode;
  hasTocGridTrackRef.current = tocOpen;

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(max-width: 1120px)");
    const onChange = () => setIsMobileLayout(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onResize = () => setViewportWidth(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    return () => {
      resizeCleanupRef.current?.();
    };
  }, []);

  useEffect(() => {
    if (isMobileLayout) {
      resizeCleanupRef.current?.();
    }
  }, [isMobileLayout]);

  const animationCounts = useMemo(
    () => getExplanationCountsByPage(book),
    [book]
  );

  const bookAnimatedChapters = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ pagePath: string; conceptTag: string; count: number }> = [];
    for (const exp of ALL_EXPLANATIONS) {
      if (exp.anchor.book !== book) continue;
      const key = exp.anchor.pagePath.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      list.push({
        pagePath: exp.anchor.pagePath,
        conceptTag: exp.conceptTag.replace(/`/g, ""),
        count: animationCounts[key] ?? 1
      });
    }
    return list;
  }, [book, animationCounts]);

  // 1. Load full BookManifest for the active book
  useEffect(() => {
    let cancelled = false;
    const cached = manifestCacheRef.current.get(book);
    if (cached) {
      setManifest(cached);
      return;
    }
    setManifest(null);
    setLoadError(null);
    fetch(`/synced-books/${book}/manifest.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<BookManifest>;
      })
      .then((data) => {
        manifestCacheRef.current.set(book, data);
        if (!cancelled) setManifest(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setLoadError(
            `Could not load ${book.toUpperCase()} manifest (${String(err)}). Run \`pnpm sync:books\` to refresh snapshots.`
          );
        }
      });
    return () => {
      cancelled = true;
    };
  }, [book]);

  // Resolve current readingOrder entry + Prev/Next links
  const { currentEntry, prevEntry, nextEntry } = useMemo(() => {
    if (!manifest || manifest.readingOrder.length === 0) {
      return { currentEntry: null, prevEntry: null, nextEntry: null };
    }
    const target = pagePath.toLowerCase();
    let idx = manifest.readingOrder.findIndex(
      (p) => p.pagePath.toLowerCase() === target
    );
    if (idx < 0) {
      // Fallback: try matching without trailing slash or default to cover page
      const trimmed = target.replace(/\/+$/, "");
      idx = manifest.readingOrder.findIndex(
        (p) => p.pagePath.toLowerCase().replace(/\/+$/, "") === trimmed
      );
    }
    if (idx < 0) idx = 0;
    return {
      currentEntry: manifest.readingOrder[idx] ?? null,
      prevEntry: idx > 0 ? manifest.readingOrder[idx - 1] ?? null : null,
      nextEntry:
        idx < manifest.readingOrder.length - 1
          ? manifest.readingOrder[idx + 1] ?? null
          : null
    };
  }, [manifest, pagePath]);

  const resolvedPagePath = currentEntry?.pagePath ?? pagePath;

  const pageExplanations = useMemo(
    () => getExplanationsForPage(book, resolvedPagePath),
    [book, resolvedPagePath]
  );

  // 2. Fetch active verbatim SyncedBookPage JSON
  useEffect(() => {
    if (!currentEntry) return;
    let cancelled = false;
    setPayload(null);
    setLoadError(null);
    setPinnedId(null);
    setMobileInlineId(null);
    setMobileSlotEl(null);
    const firstExp = pageExplanations[0] ?? null;
    setActiveId(firstExp?.id ?? null);

    // Pre-populate queued starter snippet when switching pages if user hasn't edited yet
    if (firstExp) {
      const initial = buildConceptLeanSnippet(firstExp, persona);
      if (initial) {
        setQueuedSnippet((prev) => ({
          code: initial.code,
          label: initial.label,
          nonce: prev.nonce // keep nonce unchanged so live editor edits aren't overwritten automatically!
        }));
      }
    }

    fetch(`/synced-books/${book}/pages/${currentEntry.slug}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<SyncedBookPage>;
      })
      .then((data) => {
        if (!cancelled) {
          setPayload(data);
          if (!sectionHash) {
            window.scrollTo({ top: 0, behavior: "auto" });
          }
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setLoadError(
            `Could not load page ${currentEntry.title} (${String(err)}).`
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [book, currentEntry, pageExplanations]);

  // Scroll to requested #sectionHash once page DOM mounts
  useEffect(() => {
    if (!payload || !sectionHash) return;
    const container = proseRef.current;
    if (!container) return;
    const target =
      document.getElementById(sectionHash) ??
      container.querySelector<HTMLElement>(`[id="${CSS.escape(sectionHash)}"]`);
    if (target) {
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, [payload, sectionHash]);

  const clampSideWidth = useCallback((raw: number): number => {
    if (typeof window === "undefined") {
      return Math.round(Math.max(380, Math.min(1040, raw)));
    }
    const maxAllowed = getMaxSideWidth(
      window.innerWidth,
      hasTocGridTrackRef.current
    );
    return Math.round(Math.max(380, Math.min(maxAllowed, raw)));
  }, []);

  const handleResizePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      resizeCleanupRef.current?.();

      const target = e.currentTarget;
      const capturedPointerId = e.pointerId;
      try {
        target.setPointerCapture(capturedPointerId);
      } catch {
        // ignore environments or synthetic events without pointer capture
      }
      setIsResizing(true);

      let cleaned = false;
      const onMove = (ev: PointerEvent) => {
        if (
          typeof ev.pointerId === "number" &&
          typeof capturedPointerId === "number" &&
          ev.pointerId !== capturedPointerId
        ) {
          return;
        }
        const currentViewportWidth =
          document.documentElement.clientWidth || window.innerWidth;
        const next = clampSideWidth(currentViewportWidth - ev.clientX - 6);
        setSideWidth(next);
      };
      const onEnd = (ev: PointerEvent) => {
        if (
          typeof ev.pointerId === "number" &&
          typeof capturedPointerId === "number" &&
          ev.pointerId !== capturedPointerId
        ) {
          return;
        }
        cleanup();
      };
      const cleanup = () => {
        if (cleaned) return;
        cleaned = true;
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onEnd);
        window.removeEventListener("pointercancel", onEnd);
        try {
          target.releasePointerCapture(capturedPointerId);
        } catch {
          // ignore if pointer was not captured or element detached
        }
        setIsResizing(false);
        if (resizeCleanupRef.current === cleanup) {
          resizeCleanupRef.current = null;
        }
      };

      resizeCleanupRef.current = cleanup;
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onEnd);
      window.addEventListener("pointercancel", onEnd);
    },
    [clampSideWidth]
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem("lad-side-width", String(sideWidth));
    } catch {
      // ignore storage failure
    }
  }, [sideWidth]);

  const handleTryInQed64 = useCallback((code: string, label: string) => {
    setQueuedSnippet((prev) => ({
      code,
      label,
      nonce: prev.nonce + 1
    }));
    setSideMode("qed64");
    setQed64Launched(true);
  }, []);

  // 3. Enhance mounted Verso prose DOM: KaTeX math, SPA internal links, anchors, beacons, and Try in QED64 buttons
  useEffect(() => {
    const container = proseRef.current;
    if (!container || !payload) return;

    const cleanups: Array<() => void> = [];

    // 3a. Render Verso inline/display KaTeX math offline (zero external CDN calls, COEP-safe!)
    container
      .querySelectorAll<HTMLElement>("code.math.inline, code.math.display")
      .forEach((mathEl) => {
        if (mathEl.dataset.katexRendered === "1") return;
        const tex = (mathEl.textContent ?? "").trim();
        if (!tex) return;
        const displayMode = mathEl.classList.contains("display");
        try {
          katex.render(tex, mathEl, {
            displayMode,
            throwOnError: false,
            strict: false
          });
          mathEl.dataset.katexRendered = "1";
          mathEl.classList.add("lad-katex-rendered");
        } catch {
          // leave plain TeX fallback
        }
      });

    // 3b. Intercept internal cross-page Verso links for instant SPA navigation
    const onProseClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        "a[data-lad-page]"
      );
      if (!target) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      e.preventDefault();
      const targetBook = (target.dataset.ladBook as BookId | undefined) ?? book;
      const targetPage = target.dataset.ladPage ?? "/";
      const targetHash = target.dataset.ladHash || null;
      onNavigate(targetBook, targetPage, targetHash);
    };
    container.addEventListener("click", onProseClick);
    cleanups.push(() => container.removeEventListener("click", onProseClick));

    // 3c. Anchor multi-persona animations onto verbatim Verso paragraphs
    const resolved = resolveAnchors(container, pageExplanations, {
      book,
      pagePath: resolvedPagePath
    });

    const map = new Map<string, ResolvedAnchor>();
    let hoverTimer: number | null = null;

    const clearHoverTimer = () => {
      if (hoverTimer !== null) {
        window.clearTimeout(hoverTimer);
        hoverTimer = null;
      }
    };

    for (const item of resolved) {
      const { explanation, element } = item;
      map.set(explanation.id, item);
      element.setAttribute("data-lad-anchor", explanation.id);

      const beacon = document.createElement("button");
      beacon.type = "button";
      beacon.className = "lad-beacon-btn";
      beacon.textContent = `✦ ${explanation.conceptTag.replace(/`/g, "")}`;
      beacon.setAttribute("data-testid", `lad-beacon-${explanation.id}`);
      beacon.title = `Open interactive animation: ${explanation.conceptTag}`;

      const inlineSlot = document.createElement("div");
      inlineSlot.className = "lad-inline-mobile-slot";
      element.insertAdjacentElement("afterend", inlineSlot);

      const onBeaconClick = (e: MouseEvent) => {
        e.stopPropagation();
        clearHoverTimer();
        setActiveId(explanation.id);
        setPinnedId((prev) =>
          prev === explanation.id ? null : explanation.id
        );
        // On desktop, clicking a sparkle beacon switches right-hand panel to show the animation (or keeps Both!)
        if (sideModeRef.current === "qed64") {
          setSideMode("animations");
        }
        setMobileInlineId((prev) => {
          const next = prev === explanation.id ? null : explanation.id;
          setMobileSlotEl(next ? inlineSlot : null);
          return next;
        });
      };
      beacon.addEventListener("click", onBeaconClick);
      element.insertBefore(beacon, element.firstChild);

      const onPointerMove = (e: MouseEvent) => {
        if (triggerModeRef.current !== "hover-pin") return;
        if (pinnedRef.current !== null) return;
        if (isInsideVersoTooltipToken(e.target)) {
          clearHoverTimer();
          return;
        }
        if (hoverTimer !== null) return;
        hoverTimer = window.setTimeout(() => {
          hoverTimer = null;
          setActiveId(explanation.id);
        }, 280);
      };

      const onMouseLeave = () => {
        clearHoverTimer();
      };

      element.addEventListener("mousemove", onPointerMove);
      element.addEventListener("mouseleave", onMouseLeave);

      cleanups.push(() => {
        beacon.removeEventListener("click", onBeaconClick);
        element.removeEventListener("mousemove", onPointerMove);
        element.removeEventListener("mouseleave", onMouseLeave);
        beacon.remove();
        inlineSlot.remove();
        element.removeAttribute("data-lad-anchor");
        element.removeAttribute("data-lad-active");
        element.removeAttribute("data-lad-pinned");
      });
    }

    // 3d. Inject "∎ Try in QED64" (or "∎ Inspect error") buttons using Lean-4.36-verified self-contained snippets
    const codeTargets = collectLeanCodeTargets(container);

    codeTargets.forEach((blockEl, idx) => {
      const { key, code: verifiedCode, meta } = lookupSnippetEntry(
        blockEl,
        idx,
        payload.runnableSnippets,
        payload.snippetMeta
      );

      // Skip non-runnable signature printouts, schematic `…` templates, or partial fragments
      if (meta?.status === "non-runnable") return;

      const runnable =
        verifiedCode ?? extractCleanLeanFromElement(blockEl, { keepHidden: true });
      if (!runnable || runnable.length < 3) return;

      const isErrDemo =
        meta?.status === "expected-error" ||
        (!meta && isErrorAnnotatedElement(blockEl));

      blockEl.classList.add("has-qed-action");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = isErrDemo
        ? "lad-prose-qed-btn is-error-demo"
        : "lad-prose-qed-btn";
      btn.textContent = isErrDemo ? "∎ Inspect error" : "∎ Try in QED64";
      btn.setAttribute("data-snippet-key", key);
      btn.setAttribute(
        "data-snippet-status",
        isErrDemo ? "expected-error" : "verified"
      );
      btn.title = isErrDemo
        ? "This example intentionally triggers a Lean error — inspect the exact error in QED64"
        : meta?.hasContext
          ? "Load and run in QED64 (includes required setup from this chapter)"
          : "Load and run this Lean 4 snippet in the QED64 editor";
      const onClick = (e: MouseEvent) => {
        e.stopPropagation();
        handleTryInQed64(
          `-- ${payload.title} · Example ${idx + 1}\n${runnable}\n`,
          `${payload.title} · Ex. ${idx + 1}`
        );
      };
      btn.addEventListener("click", onClick);
      blockEl.appendChild(btn);

      cleanups.push(() => {
        btn.removeEventListener("click", onClick);
        btn.remove();
        blockEl.classList.remove("has-qed-action");
      });
    });

    anchorsRef.current = map;

    const observer = new IntersectionObserver(
      (entries) => {
        if (triggerModeRef.current !== "scroll-spy") return;
        if (pinnedRef.current !== null) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top - 180) -
              Math.abs(b.boundingClientRect.top - 180)
          );
        const top = visible[0];
        if (top) {
          const id = top.target.getAttribute("data-lad-anchor");
          if (id) setActiveId(id);
        }
      },
      { rootMargin: "-15% 0px -55% 0px", threshold: 0.1 }
    );

    for (const item of resolved) {
      observer.observe(item.element);
    }

    return () => {
      clearHoverTimer();
      observer.disconnect();
      cleanups.forEach((fn) => fn());
      anchorsRef.current.clear();
    };
  }, [payload, pageExplanations, book, resolvedPagePath, onNavigate, handleTryInQed64]);

  // Sync active/pinned visual state onto paragraph elements
  useEffect(() => {
    for (const [id, item] of anchorsRef.current.entries()) {
      item.element.setAttribute(
        "data-lad-active",
        activeId === id ? "true" : "false"
      );
      item.element.setAttribute(
        "data-lad-pinned",
        pinnedId === id ? "true" : "false"
      );
    }
  }, [activeId, pinnedId]);

  const activeExplanation: ParagraphExplanation | null =
    pageExplanations.find((e) => e.id === activeId) ?? null;

  const activeConceptSnippet = useMemo(
    () => buildConceptLeanSnippet(activeExplanation, persona),
    [activeExplanation, persona]
  );

  const mobileExplanation: ParagraphExplanation | null =
    pageExplanations.find((e) => e.id === mobileInlineId) ?? null;

  const handleSelectExplanation = (
    exp: ParagraphExplanation,
    shouldPin: boolean
  ) => {
    setActiveId(exp.id);
    if (shouldPin) setPinnedId(exp.id);
    const match = anchorsRef.current.get(exp.id);
    match?.element.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const showingQed64 = sideMode === "qed64";
  const bookInfo = BOOK_CATALOG[book];
  const hasTocGridTrack = tocOpen;
  const maxSideWidth = getMaxSideWidth(viewportWidth, hasTocGridTrack);
  const effectiveSideWidth = Math.min(Math.max(380, sideWidth), maxSideWidth);

  const workspaceClass = `verso-workspace ${tocOpen ? "has-toc" : "toc-hidden"} ${
    showingQed64 ? "is-docked-workspace" : ""
  } ${isResizing ? "is-resizing" : ""}`;

  const workspaceStyle = !isMobileLayout
    ? ({ "--side-width": `${effectiveSideWidth}px` } as React.CSSProperties)
    : undefined;

  return (
    <div className={workspaceClass} style={workspaceStyle}>
      {/* Mobile backdrop when TOC drawer is open */}
      {tocOpen && (
        <div
          className="toc-backdrop"
          aria-hidden="true"
          onClick={onCloseToc}
        />
      )}

      <BookSidebar
        manifest={manifest}
        activePagePath={resolvedPagePath}
        animationCounts={animationCounts}
        open={tocOpen}
        onSelectPage={(nextPath, hash) => onNavigate(book, nextPath, hash ?? null)}
        onCloseMobile={() => {
          if (window.innerWidth < 1280) onCloseToc();
        }}
      />

      <div className="verso-main-col">
        <article className="reader-prose-card">
          {loadError && <p style={{ color: "crimson" }}>{loadError}</p>}
          {!payload && !loadError && (
            <p style={{ color: "var(--ink-muted)" }}>
              Loading verbatim Verso chapter…
            </p>
          )}
          {payload && (
            <VersoProseHost ref={proseRef} html={payload.mainHtml} />
          )}

          {isMobileLayout &&
            mobileSlotEl &&
            mobileExplanation &&
            createPortal(
              <StagePlayer
                explanation={mobileExplanation}
                persona={persona}
                onPersonaChange={onPersonaChange}
                theme={theme}
                compact
                onTryInQed64={handleTryInQed64}
                onClose={() => {
                  setMobileInlineId(null);
                  setMobileSlotEl(null);
                }}
              />,
              mobileSlotEl
            )}

          {payload && (prevEntry || nextEntry) && (
            <nav
              className="verso-pager"
              aria-label="Chapter pagination"
              data-testid="chapter-pager"
            >
              {prevEntry ? (
                <button
                  type="button"
                  className="verso-pager-btn is-prev"
                  onClick={() => onNavigate(book, prevEntry.pagePath, null)}
                  data-testid="pager-prev"
                >
                  <span className="verso-pager-dir">← Previous</span>
                  <span className="verso-pager-title">
                    {prevEntry.num ? `${prevEntry.num} ` : ""}
                    {prevEntry.title}
                  </span>
                </button>
              ) : (
                <span />
              )}

              {nextEntry && (
                <button
                  type="button"
                  className="verso-pager-btn is-next"
                  onClick={() => onNavigate(book, nextEntry.pagePath, null)}
                  data-testid="pager-next"
                >
                  <span className="verso-pager-dir">Next →</span>
                  <span className="verso-pager-title">
                    {nextEntry.num ? `${nextEntry.num} ` : ""}
                    {nextEntry.title}
                  </span>
                </button>
              )}
            </nav>
          )}

          <footer className="verso-attribution-footer">
            <span>
              <strong>Verbatim text:</strong> {bookInfo.attribution}{" "}
              <a
                href={bookInfo.licenseUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {bookInfo.licenseName}
              </a>
            </span>
          </footer>
        </article>
      </div>

      {!isMobileLayout && (
        <div
          className="sideview-resizer"
          role="separator"
          aria-orientation="vertical"
          aria-label={
            showingQed64
              ? "Resize QED64 side window"
              : "Resize animations side panel"
          }
          aria-valuemin={380}
          aria-valuemax={maxSideWidth}
          aria-valuenow={effectiveSideWidth}
          tabIndex={0}
          title="Drag to resize side panel (double-click to reset)"
          data-testid="sideview-resizer"
          onPointerDown={handleResizePointerDown}
          onDoubleClick={() =>
            setSideWidth(clampSideWidth(Math.round(window.innerWidth * 0.42)))
          }
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              setSideWidth((w) => {
                const currentEffective = Math.min(
                  Math.max(380, w),
                  maxSideWidth
                );
                return clampSideWidth(currentEffective + 40);
              });
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              setSideWidth((w) => {
                const currentEffective = Math.min(
                  Math.max(380, w),
                  maxSideWidth
                );
                return clampSideWidth(currentEffective - 40);
              });
            }
          }}
        >
          <span className="sideview-resizer-grip" aria-hidden="true" />
        </div>
      )}

      {!isMobileLayout && (
        <div className="reader-stage-col">
          <div
            className="sideview-tabs"
            role="tablist"
            aria-label="Companion side view"
          >
            <button
              type="button"
              role="tab"
              aria-selected={sideMode === "qed64"}
              className="sideview-tab"
              onClick={() => {
                setSideMode("qed64");
                setQed64Launched(true);
              }}
              data-testid="sideview-tab-qed64"
            >
              ∎ QED64 Editor
              {qed64Launched && (
                <span className="sideview-live-dot" aria-label="running" />
              )}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={sideMode === "animations"}
              className="sideview-tab"
              onClick={() => setSideMode("animations")}
              data-testid="sideview-tab-animations"
            >
              ✦ Animations
              {pageExplanations.length > 0 && (
                <span className="sideview-count">{pageExplanations.length}</span>
              )}
            </button>
          </div>

          {sideMode === "animations" &&
            (pageExplanations.length > 0 ? (
              <CompanionStage
                explanations={pageExplanations}
                activeExplanation={activeExplanation}
                pinnedId={pinnedId}
                persona={persona}
                triggerMode={triggerMode}
                theme={theme}
                onPersonaChange={onPersonaChange}
                onTriggerModeChange={onTriggerModeChange}
                onSelectExplanation={handleSelectExplanation}
                onTryInQed64={handleTryInQed64}
              />
            ) : (
              <section
                className="lad-chapter-guide-card"
                data-testid="chapter-animations-directory"
              >
                <div className="lad-guide-kicker">
                  ✦ INTERACTIVE ANIMATIONS · {bookInfo.shortTitle}
                </div>
                <h3>Explore playful animations across {bookInfo.title}</h3>
                <p>
                  This section doesn&apos;t have a direct inline animation yet —
                  jump to any highlighted concept below, or keep coding live in
                  the <strong>∎ QED64 Editor</strong> tab!
                </p>
                <div className="lad-guide-grid">
                  {bookAnimatedChapters.map((item) => (
                    <button
                      key={item.pagePath}
                      type="button"
                      className="lad-guide-pill"
                      onClick={() => onNavigate(book, item.pagePath, null)}
                    >
                      <span className="lad-guide-pill-name">
                        ✦ {item.conceptTag}
                      </span>
                      <span className="lad-guide-pill-count">
                        {item.count}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            ))}

          <Qed64SideView
            visible={showingQed64}
            launched={qed64Launched}
            onLaunch={() => setQed64Launched(true)}
            onUnload={() => setQed64Launched(false)}
            queuedSnippet={queuedSnippet}
            activeConceptSnippet={activeConceptSnippet}
            theme={theme}
          />
        </div>
      )}
    </div>
  );
};
