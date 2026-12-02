import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  isInsideVersoTooltipToken,
  resolveAnchors,
  resolveVariant,
  type BookPageMeta,
  type ParagraphExplanation,
  type PersonaId,
  type ResolvedAnchor,
  type TriggerMode
} from "@lad/core";
import { BOOK_PAGES, getExplanationsForPage } from "@lad/content";
import { CompanionStage, StagePlayer } from "@lad/player";
import { Qed64SideView } from "./Qed64SideView.js";

interface SyncedBookPayload {
  meta: BookPageMeta;
  syncedAt: string;
  mainHtml: string;
}

type SideViewMode = "animations" | "qed64" | "split";

function pageSlug(book: string, pagePath: string): string {
  return `${book}--${pagePath
    .replace(/\/+$/, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .toLowerCase()}`;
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

function extractCleanLeanFromProseBlock(blockEl: HTMLElement): string {
  const clone = blockEl.cloneNode(true) as HTMLElement;
  const removeSelectors = [
    ".hidden",
    ".hover-info",
    ".tactic-state",
    ".tactic-toggle",
    ".copy-button",
    ".lean-output",
    ".lad-prose-qed-btn"
  ];
  for (const sel of removeSelectors) {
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
}

/**
 * Memoized static Verso HTML container so React re-renders never wipe out
 * our anchored beacons and interactive DOM listeners.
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
  selectedPage: BookPageMeta;
  onSelectPage: (page: BookPageMeta) => void;
  persona: PersonaId;
  onPersonaChange: (persona: PersonaId) => void;
  triggerMode: TriggerMode;
  onTriggerModeChange: (mode: TriggerMode) => void;
  theme: "light" | "dark";
}

export const ReaderView: React.FC<ReaderViewProps> = ({
  selectedPage,
  onSelectPage,
  persona,
  onPersonaChange,
  triggerMode,
  onTriggerModeChange,
  theme
}) => {
  const [payload, setPayload] = useState<SyncedBookPayload | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [mobileInlineId, setMobileInlineId] = useState<string | null>(null);
  const [mobileSlotEl, setMobileSlotEl] = useState<HTMLDivElement | null>(null);
  const [sideMode, setSideMode] = useState<SideViewMode>("animations");
  const [qed64Launched, setQed64Launched] = useState<boolean>(false);
  const [sideWidth, setSideWidth] = useState<number>(() => {
    if (typeof window === "undefined") return 580;
    const saved = Number(window.localStorage.getItem("lad-side-width"));
    if (Number.isFinite(saved) && saved >= 380 && saved <= 1100) return saved;
    return Math.min(720, Math.max(520, Math.round(window.innerWidth * 0.46)));
  });
  const [isResizing, setIsResizing] = useState<boolean>(false);
  const [queuedSnippet, setQueuedSnippet] = useState<{
    code: string;
    label: string;
    nonce: number;
  }>({
    code: "-- Lean 4.36 Core (QED64 · init only)\n#check (42 : Nat)\n#check (true : Bool)\n#eval 2 + 2\n",
    label: "Expressions & Types",
    nonce: 0
  });

  const [isMobileLayout, setIsMobileLayout] = useState<boolean>(() =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(max-width: 1120px)").matches
      : false
  );

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(max-width: 1120px)");
    const onChange = () => setIsMobileLayout(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const proseRef = useRef<HTMLDivElement | null>(null);
  const anchorsRef = useRef<Map<string, ResolvedAnchor>>(new Map());
  const pinnedRef = useRef<string | null>(null);
  const triggerModeRef = useRef<TriggerMode>(triggerMode);

  pinnedRef.current = pinnedId;
  triggerModeRef.current = triggerMode;

  const pageExplanations = useMemo(
    () => getExplanationsForPage(selectedPage.book, selectedPage.pagePath),
    [selectedPage]
  );

  const clampSideWidth = useCallback((raw: number): number => {
    if (typeof window === "undefined") return Math.max(380, Math.min(900, raw));
    const maxAllowed = Math.max(440, Math.round(window.innerWidth * 0.66));
    return Math.round(Math.max(380, Math.min(maxAllowed, raw)));
  }, []);

  const handleResizePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      const target = e.currentTarget;
      target.setPointerCapture(e.pointerId);
      setIsResizing(true);

      const onMove = (ev: PointerEvent) => {
        const next = clampSideWidth(window.innerWidth - ev.clientX - 16);
        setSideWidth(next);
      };
      const onEnd = () => {
        setIsResizing(false);
        target.removeEventListener("pointermove", onMove);
        target.removeEventListener("pointerup", onEnd);
        target.removeEventListener("pointercancel", onEnd);
      };
      target.addEventListener("pointermove", onMove);
      target.addEventListener("pointerup", onEnd);
      target.addEventListener("pointercancel", onEnd);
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
    setSideMode((prev) => (prev === "split" ? "split" : "qed64"));
    // Clicking "Try in QED64" is explicit user intent: boot directly inside the docked side window
    setQed64Launched(true);
  }, []);

  // Fetch synced chapter HTML
  useEffect(() => {
    let cancelled = false;
    setPayload(null);
    setLoadError(null);
    setPinnedId(null);
    setMobileInlineId(null);
    setMobileSlotEl(null);
    const firstExp = pageExplanations[0] ?? null;
    setActiveId(firstExp?.id ?? null);

    // Pre-populate queued snippet with first concept of chapter if QED64 isn't booted yet
    if (!qed64Launched && firstExp) {
      const initial = buildConceptLeanSnippet(firstExp, persona);
      if (initial) {
        setQueuedSnippet((prev) => ({
          code: initial.code,
          label: initial.label,
          nonce: prev.nonce
        }));
      }
    }

    const slug = pageSlug(selectedPage.book, selectedPage.pagePath);
    fetch(`/synced-books/${slug}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<SyncedBookPayload>;
      })
      .then((data) => {
        if (!cancelled) setPayload(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setLoadError(
            `Could not load synced chapter (${String(err)}). Run \`pnpm sync:books\` to refresh snapshots.`
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedPage, pageExplanations]);

  // Anchor explanations onto mounted Verso prose DOM & bind hover-intent + beacons + scroll-spy + Try in QED64 buttons
  useEffect(() => {
    const container = proseRef.current;
    if (!container || !payload) return;

    const resolved = resolveAnchors(container, pageExplanations, {
      book: selectedPage.book,
      pagePath: selectedPage.pagePath
    });

    const map = new Map<string, ResolvedAnchor>();
    const cleanups: Array<() => void> = [];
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

      // Inject ✦ Explain beacon at start of paragraph
      const beacon = document.createElement("button");
      beacon.type = "button";
      beacon.className = "lad-beacon-btn";
      beacon.textContent = `✦ ${explanation.conceptTag.replace(/`/g, "")}`;
      beacon.setAttribute("data-testid", `lad-beacon-${explanation.id}`);
      beacon.title = `Animate: ${explanation.conceptTag} (click to pin)`;

      // Create inline accordion host right after paragraph for narrow viewports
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

    // Inject subtle "∎ Try in QED64" buttons on tutorial Lean example blocks
    const codeTargets: HTMLElement[] = [];
    container.querySelectorAll<HTMLElement>(".example").forEach((el) => {
      codeTargets.push(el);
    });
    container
      .querySelectorAll<HTMLElement>("code.hl.lean.block")
      .forEach((el) => {
        if (!el.closest(".example, .eval-steps, .hidden")) {
          codeTargets.push(el);
        }
      });

    codeTargets.forEach((blockEl, idx) => {
      const extracted = extractCleanLeanFromProseBlock(blockEl);
      if (!extracted || extracted.length < 4) return;

      blockEl.classList.add("has-qed-action");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lad-prose-qed-btn";
      btn.textContent = "∎ Try in QED64";
      btn.title = "Open and run this Lean 4 example in QED64 side view";
      const onClick = (e: MouseEvent) => {
        e.stopPropagation();
        handleTryInQed64(
          `-- ${selectedPage.title} · Example ${idx + 1}\n${extracted}\n`,
          `${selectedPage.chapterLabel} · Example ${idx + 1}`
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

    // Scroll-Spy IntersectionObserver for Follow-Reading mode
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
  }, [payload, pageExplanations, selectedPage, handleTryInQed64]);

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

  const showingQed64 = sideMode === "qed64" || sideMode === "split";
  const layoutClass = `reader-layout ${
    showingQed64 ? "is-docked-workspace" : ""
  } ${sideMode === "split" ? "is-split-mode" : ""} ${
    isResizing ? "is-resizing" : ""
  }`;
  const layoutStyle =
    showingQed64 && !isMobileLayout
      ? ({ "--side-width": `${sideWidth}px` } as React.CSSProperties)
      : undefined;

  return (
    <div>
      <div className="chapter-strip">
        <div
          className="chapter-strip-inner"
          role="navigation"
          aria-label="Flagship tutorial chapters"
        >
          {BOOK_PAGES.map((page) => {
            const selected =
              page.book === selectedPage.book &&
              page.pagePath === selectedPage.pagePath;
            const count = getExplanationsForPage(page.book, page.pagePath).length;
            return (
              <button
                key={`${page.book}-${page.pagePath}`}
                type="button"
                className="chapter-pill"
                aria-pressed={selected}
                onClick={() => onSelectPage(page)}
                data-testid={`chapter-${page.book}-${page.pagePath.replace(/\W+/g, "-")}`}
              >
                {page.chapterLabel}: {page.title} ({count} ✦)
              </button>
            );
          })}
        </div>
      </div>

      <div className="attribution-bar">
        <div className="attribution-card">
          <span>
            <strong>Synced source:</strong> {selectedPage.attribution}{" "}
            <a
              href={selectedPage.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {selectedPage.licenseName}
            </a>
          </span>
          <a
            href={selectedPage.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open official page ↗
          </a>
        </div>
      </div>

      <div className={layoutClass} style={layoutStyle}>
        <article className="reader-prose-card">
          {loadError && <p style={{ color: "crimson" }}>{loadError}</p>}
          {!payload && !loadError && (
            <p style={{ color: "var(--ink-muted)" }}>
              Loading synced Verso chapter…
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
        </article>

        {!isMobileLayout && showingQed64 && (
          <div
            className="sideview-resizer"
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize QED64 side window"
            aria-valuenow={sideWidth}
            tabIndex={0}
            title="Drag to resize side window (double-click to reset)"
            data-testid="sideview-resizer"
            onPointerDown={handleResizePointerDown}
            onDoubleClick={() =>
              setSideWidth(
                clampSideWidth(Math.round(window.innerWidth * 0.46))
              )
            }
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                setSideWidth((w) => clampSideWidth(w + 40));
              } else if (e.key === "ArrowRight") {
                e.preventDefault();
                setSideWidth((w) => clampSideWidth(w - 40));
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
                aria-selected={sideMode === "animations"}
                className="sideview-tab"
                onClick={() => setSideMode("animations")}
                data-testid="sideview-tab-animations"
              >
                ✦ Animations
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={sideMode === "qed64"}
                className="sideview-tab"
                onClick={() => setSideMode("qed64")}
                data-testid="sideview-tab-qed64"
              >
                ∎ QED64 Side Window
                {qed64Launched && (
                  <span className="sideview-live-dot" aria-label="running" />
                )}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={sideMode === "split"}
                className="sideview-tab"
                onClick={() => setSideMode("split")}
                title="Show animation and QED64 Lean 4 side window together"
                data-testid="sideview-tab-split"
              >
                ◫ Both
              </button>
            </div>

            {sideMode !== "qed64" && (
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
                onTogglePin={() => {
                  if (!activeExplanation) return;
                  setPinnedId((prev) =>
                    prev === activeExplanation.id ? null : activeExplanation.id
                  );
                }}
              />
            )}

            <Qed64SideView
              visible={showingQed64}
              launched={qed64Launched}
              onLaunch={() => setQed64Launched(true)}
              onUnload={() => setQed64Launched(false)}
              queuedSnippet={queuedSnippet}
              activeConceptSnippet={activeConceptSnippet}
              theme={theme}
              compactHeight={sideMode === "split"}
            />
          </div>
        )}
      </div>
    </div>
  );
};
