import React, { useEffect, useMemo, useRef, useState } from "react";
import type { BookManifest, BookSearchEntry, BookTocNode } from "@lad/core";

export interface BookSidebarProps {
  manifest: BookManifest | null;
  activePagePath: string;
  animationCounts: Record<string, number>;
  open: boolean;
  onSelectPage: (pagePath: string, hash?: string | null) => void;
  onCloseMobile: () => void;
}

function nodeContainsPage(node: BookTocNode, targetLower: string): boolean {
  if (node.pagePath.toLowerCase() === targetLower) return true;
  return node.children.some((c) => nodeContainsPage(c, targetLower));
}

export const BookSidebar: React.FC<BookSidebarProps> = ({
  manifest,
  activePagePath,
  animationCounts,
  open,
  onSelectPage,
  onCloseMobile
}) => {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const activeLower = activePagePath.toLowerCase();

  // Auto-expand ancestors of the active page whenever navigation changes
  useEffect(() => {
    if (!manifest) return;
    const next: Record<string, boolean> = {};
    const walk = (nodes: BookTocNode[]) => {
      for (const n of nodes) {
        if (n.children.length > 0 && nodeContainsPage(n, activeLower)) {
          next[n.pagePath] = true;
        }
        walk(n.children);
      }
    };
    walk(manifest.toc);
    setExpanded((prev) => ({ ...prev, ...next }));
  }, [manifest, activeLower]);

  // Keyboard shortcut: `/` or Cmd/Ctrl+K focuses full-book search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA" &&
        !(document.activeElement as HTMLElement | null)?.isContentEditable
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const searchResults = useMemo<BookSearchEntry[]>(() => {
    if (!manifest) return [];
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    const scored: Array<{ entry: BookSearchEntry; score: number }> = [];
    for (const entry of manifest.searchIndex) {
      const titleHay = `${entry.num} ${entry.pageTitle} ${entry.sectionTitle}`.toLowerCase();
      const bodyHay = entry.excerpt.toLowerCase();
      let matchedAll = true;
      let score = 0;
      for (const tok of tokens) {
        if (titleHay.includes(tok)) {
          score += 5;
        } else if (bodyHay.includes(tok)) {
          score += 1;
        } else {
          matchedAll = false;
          break;
        }
      }
      if (matchedAll) {
        if (entry.sectionTitle.toLowerCase().startsWith(q)) score += 6;
        scored.push({ entry, score });
      }
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 28).map((s) => s.entry);
  }, [manifest, query]);

  const toggleExpand = (pagePath: string) => {
    setExpanded((prev) => ({ ...prev, [pagePath]: !prev[pagePath] }));
  };

  const renderNode = (node: BookTocNode, depth: number): React.ReactNode => {
    const isActive = node.pagePath.toLowerCase() === activeLower;
    const hasChildren = node.children.length > 0;
    const isExpanded = Boolean(expanded[node.pagePath]);
    const animCount = animationCounts[node.pagePath.toLowerCase()] ?? 0;

    return (
      <li key={node.pagePath} className="toc-item" data-depth={depth}>
        <div className={`toc-row ${isActive ? "is-active" : ""}`}>
          {hasChildren ? (
            <button
              type="button"
              className="toc-caret"
              aria-expanded={isExpanded}
              aria-label={isExpanded ? `Collapse ${node.title}` : `Expand ${node.title}`}
              onClick={() => toggleExpand(node.pagePath)}
            >
              {isExpanded ? "▾" : "▸"}
            </button>
          ) : (
            <span className="toc-caret-spacer" aria-hidden="true" />
          )}

          <button
            type="button"
            className="toc-link"
            aria-current={isActive ? "page" : undefined}
            onClick={() => {
              onSelectPage(node.pagePath, null);
              onCloseMobile();
            }}
            data-testid={`toc-page-${node.slug}`}
          >
            {node.num && <span className="toc-num">{node.num}</span>}
            <span className="toc-label">{node.title}</span>
            {animCount > 0 && (
              <span
                className="toc-sparkle"
                title={`${animCount} interactive animation${animCount === 1 ? "" : "s"}`}
              >
                ✦{animCount}
              </span>
            )}
          </button>
        </div>

        {/* On the active leaf or chapter page, show in-page Verso section headings */}
        {isActive && node.sections.length > 0 && (
          <ul className="toc-sections" aria-label="On this page">
            {node.sections.slice(0, 18).map((sec) => (
              <li key={sec.id}>
                <button
                  type="button"
                  className={`toc-section-link level-${sec.level}`}
                  onClick={() => {
                    onSelectPage(node.pagePath, sec.id);
                    onCloseMobile();
                  }}
                >
                  {sec.title}
                </button>
              </li>
            ))}
          </ul>
        )}

        {hasChildren && isExpanded && (
          <ul className="toc-children">
            {node.children.map((child) => renderNode(child, depth + 1))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <aside
      className={`verso-sidebar ${open ? "is-open" : "is-closed"}`}
      aria-label="Table of contents"
      data-testid="book-toc-sidebar"
    >
      <div className="toc-header">
        <div className="toc-book-meta">
          <div className="toc-book-title">
            {manifest?.title ?? "Loading contents…"}
          </div>
          {manifest && (
            <div className="toc-book-stats">
              {manifest.pageCount} verbatim pages ·{" "}
              {Object.values(animationCounts).reduce((a, b) => a + b, 0)} ✦ scenes
            </div>
          )}
        </div>
        <button
          type="button"
          className="toc-mobile-close"
          onClick={onCloseMobile}
          aria-label="Close table of contents"
        >
          ✕
        </button>
      </div>

      <div className="toc-search-wrap">
        <input
          ref={searchInputRef}
          type="search"
          className="toc-search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search book sections…"
          aria-label="Search book sections"
          data-testid="book-search-input"
        />
        {!query && (
          <kbd className="toc-search-kbd" aria-hidden="true">
            /
          </kbd>
        )}
      </div>

      <div className="toc-scroll">
        {query.trim().length > 0 ? (
          <div className="toc-search-results" data-testid="book-search-results">
            {searchResults.length === 0 ? (
              <div className="toc-empty">
                No sections matched “{query.trim()}”.
              </div>
            ) : (
              searchResults.map((hit, idx) => (
                <button
                  key={`${hit.pagePath}#${hit.sectionId}-${idx}`}
                  type="button"
                  className="toc-search-hit"
                  onClick={() => {
                    onSelectPage(hit.pagePath, hit.sectionId || null);
                    setQuery("");
                    onCloseMobile();
                  }}
                >
                  <div className="toc-hit-title">
                    {hit.num ? `${hit.num} ` : ""}
                    {hit.sectionTitle}
                  </div>
                  <div className="toc-hit-page">{hit.pageTitle}</div>
                  {hit.excerpt && (
                    <div className="toc-hit-excerpt">{hit.excerpt}</div>
                  )}
                </button>
              ))
            )}
          </div>
        ) : (
          <nav className="toc-nav" aria-label="Book chapters">
            <ul className="toc-list">
              {manifest?.toc.map((node) => renderNode(node, 0))}
            </ul>
          </nav>
        )}
      </div>

      {manifest && (
        <div className="toc-footer">
          <a
            href={manifest.officialRootUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Official Verso source ↗
          </a>
          <a
            href={manifest.licenseUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {manifest.licenseName}
          </a>
        </div>
      )}
    </aside>
  );
};
