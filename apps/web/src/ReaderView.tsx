import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  isInsideVersoTooltipToken,
  resolveAnchors,
  type BookPageMeta,
  type ParagraphExplanation,
  type PersonaId,
  type ResolvedAnchor,
  type TriggerMode
} from "@lad/core";
import { BOOK_PAGES, getExplanationsForPage } from "@lad/content";
import { CompanionStage, StagePlayer } from "@lad/player";

interface SyncedBookPayload {
  meta: BookPageMeta;
  syncedAt: string;
  mainHtml: string;
}

function pageSlug(book: string, pagePath: string): string {
  return `${book}--${pagePath
    .replace(/\/+$/, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .toLowerCase()}`;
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

  // Fetch synced chapter HTML
  useEffect(() => {
    let cancelled = false;
    setPayload(null);
    setLoadError(null);
    setPinnedId(null);
    setMobileInlineId(null);
    setMobileSlotEl(null);
    setActiveId(pageExplanations[0]?.id ?? null);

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

  // Anchor explanations onto mounted Verso prose DOM & bind hover-intent + beacons + scroll-spy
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
  }, [payload, pageExplanations, selectedPage]);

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

      <div className="reader-layout">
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
                onClose={() => {
                  setMobileInlineId(null);
                  setMobileSlotEl(null);
                }}
              />,
              mobileSlotEl
            )}
        </article>

        {!isMobileLayout && (
          <div className="reader-stage-col">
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
              onTogglePin={() => {
                if (!activeExplanation) return;
                setPinnedId((prev) =>
                  prev === activeExplanation.id ? null : activeExplanation.id
                );
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};
