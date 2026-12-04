import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import {
  resolveAnchors,
  type BookManifest,
  type BookPageMeta,
  type ParagraphExplanation,
  type ResolvedAnchor,
  type SyncedBookPage
} from "../packages/core/src/index.js";
import { ALL_EXPLANATIONS, BOOK_PAGES } from "../packages/content/src/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SYNCED_DIR = path.resolve(__dirname, "..", "apps", "web", "public", "synced-books");

// Resolve katex from apps/web without touching root package.json / pnpm-lock.yaml
const webRequire = createRequire(
  path.resolve(__dirname, "..", "apps", "web", "package.json")
);
const katex = webRequire("katex") as {
  renderToString: (
    tex: string,
    options?: { displayMode?: boolean; throwOnError?: boolean; strict?: boolean }
  ) => string;
};

interface AnchorCheckResult {
  id: string;
  book: string;
  pagePath: string;
  sectionId: string;
  status: "ok" | "degraded" | "missing";
  matchQuality: string;
  score: number;
  snippet: string;
  siblingCollision?: boolean;
}

interface DuplicateIdEntry {
  id: string;
  count: number;
}

const manifestCache = new Map<string, BookManifest | null>();

function parseRequiredFlagValue(flag: string): { present: boolean; value: string | null } {
  const eqPrefix = `${flag}=`;
  const eqArg = process.argv.find((a) => a.startsWith(eqPrefix));
  if (eqArg !== undefined) {
    const val = eqArg.slice(eqPrefix.length);
    if (!val || val.startsWith("--")) {
      console.error(`FAIL: Flag ${flag} requires a non-flag argument.`);
      process.exit(1);
    }
    return { present: true, value: val };
  }
  const idx = process.argv.indexOf(flag);
  if (idx < 0) return { present: false, value: null };
  const next = process.argv[idx + 1];
  if (!next || next.startsWith("--")) {
    console.error(`FAIL: Flag ${flag} requires a non-flag argument.`);
    process.exit(1);
  }
  return { present: true, value: next };
}

function loadBookManifest(book: string): BookManifest | null {
  if (manifestCache.has(book)) {
    return manifestCache.get(book) ?? null;
  }
  const manifestPath = path.join(SYNCED_DIR, book, "manifest.json");
  if (!fs.existsSync(manifestPath)) {
    manifestCache.set(book, null);
    return null;
  }
  const parsed = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as BookManifest;
  manifestCache.set(book, parsed);
  return parsed;
}

function loadLocalPageHtml(
  book: string,
  pagePath: string
): { html: string; url: string } | null {
  const manifest = loadBookManifest(book);
  if (!manifest) return null;
  const entry = manifest.readingOrder.find((p) => p.pagePath === pagePath);
  if (!entry) return null;
  const pageFile = path.join(SYNCED_DIR, book, "pages", `${entry.slug}.json`);
  if (!fs.existsSync(pageFile)) return null;
  const page = JSON.parse(fs.readFileSync(pageFile, "utf8")) as SyncedBookPage;
  return {
    html: `<main>${page.mainHtml}</main>`,
    url: page.officialUrl
  };
}

/**
 * Mirrors apps/web/src/ReaderView.tsx KaTeX math rendering before resolveAnchors(),
 * using katex.renderToString() for JSDOM parity (identical textContent to browser katex.render()).
 */
function renderKatexInDocument(doc: Document): number {
  let rendered = 0;
  doc.querySelectorAll("code.math.inline, code.math.display").forEach((mathEl) => {
    if (
      mathEl.getAttribute("data-katex-rendered") === "1" ||
      mathEl.querySelector(".katex")
    ) {
      return;
    }
    const tex = (mathEl.textContent ?? "").trim();
    if (!tex) return;
    const displayMode = mathEl.classList.contains("display");
    try {
      mathEl.innerHTML = katex.renderToString(tex, {
        displayMode,
        throwOnError: false,
        strict: false
      });
      mathEl.setAttribute("data-katex-rendered", "1");
      mathEl.classList.add("lad-katex-rendered");
      rendered += 1;
    } catch {
      // Leave plain TeX fallback
    }
  });
  return rendered;
}

function renderMarkdownReport(
  results: AnchorCheckResult[],
  mode: string,
  duplicateIds: readonly DuplicateIdEntry[] = []
): string {
  const exact = results.filter(
    (r) => r.status === "ok" && r.matchQuality === "exact-section"
  ).length;
  const degraded = results.filter((r) => r.status === "degraded").length;
  const missing = results.filter((r) => r.status === "missing").length;
  const siblingCollisions = results.filter((r) => r.siblingCollision).length;

  const lines: string[] = [
    `## Anchor Drift Report (${mode})`,
    "",
    `- **Total anchors checked:** ${results.length}`,
    `- **Exact matches:** ${exact}`,
    `- **Fuzzy / fallback (needs review):** ${degraded}`,
    `- **Broken / missing:** ${missing}`
  ];
  if (siblingCollisions > 0) {
    lines.push(`- **Sibling collisions (under \`--only\`):** ${siblingCollisions}`);
  }
  if (duplicateIds.length > 0) {
    lines.push(`- **Duplicate explanation IDs:** ${duplicateIds.length}`);
  }
  lines.push("");

  const hasAnchorIssues = degraded > 0 || missing > 0;
  const hasDuplicateIds = duplicateIds.length > 0;

  if (hasAnchorIssues) {
    lines.push("### Drifted or Missing Anchors", "");
    lines.push("| ID | Book | Page | Section | Quality | Score |");
    lines.push("|---|---|---|---|---|---|");
    for (const r of results.filter((x) => x.status !== "ok")) {
      lines.push(
        `| \`${r.id}\` | ${r.book.toUpperCase()} | \`${r.pagePath}\` | \`#${r.sectionId}\` | ${r.matchQuality} | ${r.score} |`
      );
    }
    lines.push("");
  }

  if (hasDuplicateIds) {
    lines.push("### Duplicate Explanation IDs", "");
    lines.push("| ID | Occurrences |");
    lines.push("|---|---|");
    for (const d of duplicateIds) {
      lines.push(`| \`${d.id}\` | ${d.count} |`);
    }
    lines.push("");
  }

  if (!hasAnchorIssues && !hasDuplicateIds) {
    lines.push(
      "All paragraph anchors matched verbatim (`exact-section`, score `1.0`) across both books.",
      ""
    );
  }

  return lines.join("\n");
}

async function checkAnchors(): Promise<void> {
  const localOnly = process.argv.includes("--local");
  const strictDrift = process.argv.includes("--strict");
  const jsonArg = parseRequiredFlagValue("--json");
  const mdArg = parseRequiredFlagValue("--markdown");
  const onlyArg = parseRequiredFlagValue("--only");

  let targetExplanations: readonly ParagraphExplanation[] = ALL_EXPLANATIONS;
  let onlyPrefixes: string[] = [];
  if (onlyArg.present) {
    onlyPrefixes = (onlyArg.value ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (onlyPrefixes.length === 0) {
      console.error(`FAIL: --only requires at least one non-empty ID prefix.`);
      process.exit(1);
    }
    targetExplanations = ALL_EXPLANATIONS.filter((e) =>
      onlyPrefixes.some((prefix) => e.id.startsWith(prefix))
    );
    if (targetExplanations.length === 0) {
      console.error(`FAIL: No explanations matched --only "${onlyArg.value}"`);
      process.exit(1);
    }
    console.log(
      `Filtering anchors via --only "${onlyPrefixes.join(",")}" (${targetExplanations.length}/${ALL_EXPLANATIONS.length} explanations)`
    );
  }

  // Pre-flight: detect duplicate explanation IDs across ALL_EXPLANATIONS
  const idCounts = new Map<string, number>();
  for (const exp of ALL_EXPLANATIONS) {
    idCounts.set(exp.id, (idCounts.get(exp.id) ?? 0) + 1);
  }
  const duplicateIds: DuplicateIdEntry[] = [...idCounts.entries()]
    .filter(([, count]) => count > 1)
    .map(([id, count]) => ({ id, count }));

  const targetExpSet = new Set<ParagraphExplanation>(targetExplanations);

  // Build exact (book, pagePath) registry map from BOOK_PAGES (order preserved)
  const bookPageExactMap = new Map<string, BookPageMeta>();
  const bookPageOrder = new Map<string, number>();
  BOOK_PAGES.forEach((p, idx) => {
    const key = `${p.book}::${p.pagePath}`;
    bookPageExactMap.set(key, p);
    bookPageOrder.set(key, idx);
  });

  // Group ALL target explanations by exact (book, pagePath) so zero explanations can be silently skipped
  const groups = new Map<
    string,
    { book: string; pagePath: string; targetExps: ParagraphExplanation[] }
  >();
  for (const exp of targetExplanations) {
    const key = `${exp.anchor.book}::${exp.anchor.pagePath}`;
    let group = groups.get(key);
    if (!group) {
      group = { book: exp.anchor.book, pagePath: exp.anchor.pagePath, targetExps: [] };
      groups.set(key, group);
    }
    group.targetExps.push(exp);
  }

  // Deterministic ordering: registered BOOK_PAGES order first, then any unregistered groups
  const orderedGroups = [...groups.entries()].sort(([keyA], [keyB]) => {
    const ordA = bookPageOrder.get(keyA) ?? Number.MAX_SAFE_INTEGER;
    const ordB = bookPageOrder.get(keyB) ?? Number.MAX_SAFE_INTEGER;
    if (ordA !== ordB) return ordA - ordB;
    return keyA.localeCompare(keyB);
  });

  const results: AnchorCheckResult[] = [];
  let failures = 0;
  let siblingCollisions = 0;
  let totalKatexRendered = 0;

  if (duplicateIds.length > 0) {
    const dupSummary = duplicateIds.map((d) => `${d.id} (${d.count}x)`).join(", ");
    console.error(`FAIL: Duplicate explanation id(s) found: ${dupSummary}`);
    failures += duplicateIds.length;
  }

  // Reuse a single JSDOM instance across pages to prevent Node 22 vm.Context realm leaks
  // across 66+ large Verso HTML pages with KaTeX DOM trees.
  const dom = new JSDOM("<!doctype html><html><body></body></html>");
  try {
    for (const [key, group] of orderedGroups) {
      const page = bookPageExactMap.get(key);
      if (!page) {
        const ids = group.targetExps.map((e) => e.id).join(", ");
        console.error(
          `  FAIL: Page "${group.book}/${group.pagePath}" referenced by [${ids}] is NOT registered in BOOK_PAGES (packages/content/src/books.ts)!`
        );
        for (const exp of group.targetExps) {
          results.push({
            id: exp.id,
            book: group.book,
            pagePath: group.pagePath,
            sectionId: exp.anchor.sectionId,
            status: "missing",
            matchQuality: "page-unregistered",
            score: 0,
            snippet: ""
          });
          failures += 1;
        }
        continue;
      }

      // Pass ALL explanations for this page into resolveAnchors() so 1-to-1 <p> collisions
      // with sibling explanations are still detected even under --only filtering.
      const allPageExplanations = ALL_EXPLANATIONS.filter(
        (e) =>
          e.anchor.book === page.book &&
          e.anchor.pagePath.toLowerCase() === page.pagePath.toLowerCase()
      );

      let bodyHtml = "";
      let sourceUrl = page.officialUrl;

      if (localOnly) {
        const local = loadLocalPageHtml(page.book, page.pagePath);
        if (!local) {
          console.error(
            `  FAIL: Missing local synced snapshot for ${page.book}/${page.pagePath}`
          );
          for (const exp of group.targetExps) {
            results.push({
              id: exp.id,
              book: page.book,
              pagePath: page.pagePath,
              sectionId: exp.anchor.sectionId,
              status: "missing",
              matchQuality: "snapshot-missing",
              score: 0,
              snippet: ""
            });
            failures += 1;
          }
          continue;
        }
        bodyHtml = local.html;
        sourceUrl = local.url;
        console.log(
          `\nChecking [local] ${page.book}/${page.pagePath} (${group.targetExps.length} target / ${allPageExplanations.length} total anchors)...`
        );
      } else {
        console.log(
          `\nChecking ${page.officialUrl} (${group.targetExps.length} target / ${allPageExplanations.length} total anchors)...`
        );
        const res = await fetch(page.officialUrl);
        if (!res.ok) {
          console.error(`  FAIL: HTTP ${res.status} fetching ${page.officialUrl}`);
          for (const exp of group.targetExps) {
            results.push({
              id: exp.id,
              book: page.book,
              pagePath: page.pagePath,
              sectionId: exp.anchor.sectionId,
              status: "missing",
              matchQuality: `http-${res.status}`,
              score: 0,
              snippet: ""
            });
            failures += 1;
          }
          continue;
        }
        const rawHtml = (await res.text()).replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
        const bodyMatch = rawHtml.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
        bodyHtml = bodyMatch ? bodyMatch[1]! : rawHtml;
      }

      dom.reconfigure({ url: sourceUrl });
      const doc = dom.window.document;
      doc.body.innerHTML = bodyHtml;
      try {
        totalKatexRendered += renderKatexInDocument(doc);

        const resolved = resolveAnchors(doc, allPageExplanations, {
          book: page.book,
          pagePath: page.pagePath
        });

        const byExp = new Map<ParagraphExplanation, ResolvedAnchor[]>();
        for (const r of resolved) {
          const list = byExp.get(r.explanation);
          if (list) {
            list.push(r);
          } else {
            byExp.set(r.explanation, [r]);
          }
        }

        for (const exp of group.targetExps) {
          const match = byExp.get(exp)?.shift();
          if (!match) {
            console.error(
              `  [MISS]  ${exp.id} — could not anchor quote in #${exp.anchor.sectionId}`
            );
            results.push({
              id: exp.id,
              book: page.book,
              pagePath: page.pagePath,
              sectionId: exp.anchor.sectionId,
              status: "missing",
              matchQuality: "none",
              score: 0,
              snippet: ""
            });
            failures += 1;
          } else {
            const snippet = (match.element.textContent ?? "")
              .replace(/\s+/g, " ")
              .trim()
              .slice(0, 72);
            const isExact = match.matchQuality === "exact-section" && match.score >= 0.99;
            const status = isExact ? "ok" : "degraded";
            if (strictDrift && !isExact) failures += 1;
            console.log(
              `  [${isExact ? "OK" : "DRIFT"}] ${exp.id} (${match.matchQuality}, score=${match.score}) -> "${snippet}..."`
            );
            results.push({
              id: exp.id,
              book: page.book,
              pagePath: page.pagePath,
              sectionId: exp.anchor.sectionId,
              status,
              matchQuality: match.matchQuality,
              score: match.score,
              snippet
            });
          }
        }

        // Collision guard under --only: check if any unfiltered sibling on the same page failed or degraded
        if (onlyArg.present) {
          for (const sib of allPageExplanations) {
            if (targetExpSet.has(sib)) continue;
            const sibMatch = byExp.get(sib)?.shift();
            if (!sibMatch) {
              console.error(
                `  [COLLISION/SIBLING MISS] ${sib.id} — sibling could not anchor on ${page.book}/${page.pagePath} (#${sib.anchor.sectionId})`
              );
              results.push({
                id: sib.id,
                book: page.book,
                pagePath: sib.anchor.pagePath,
                sectionId: sib.anchor.sectionId,
                status: "missing",
                matchQuality: "sibling-collision-missing",
                score: 0,
                snippet: "",
                siblingCollision: true
              });
              siblingCollisions += 1;
              failures += 1;
            } else {
              const sibExact =
                sibMatch.matchQuality === "exact-section" && sibMatch.score >= 0.99;
              if (!sibExact) {
                const sibSnippet = (sibMatch.element.textContent ?? "")
                  .replace(/\s+/g, " ")
                  .trim()
                  .slice(0, 72);
                console.error(
                  `  [COLLISION/SIBLING DRIFT] ${sib.id} (${sibMatch.matchQuality}, score=${sibMatch.score}) on ${page.book}/${page.pagePath}`
                );
                results.push({
                  id: sib.id,
                  book: page.book,
                  pagePath: sib.anchor.pagePath,
                  sectionId: sib.anchor.sectionId,
                  status: "degraded",
                  matchQuality: `sibling-collision-${sibMatch.matchQuality}`,
                  score: sibMatch.score,
                  snippet: sibSnippet,
                  siblingCollision: true
                });
                siblingCollisions += 1;
                if (strictDrift) failures += 1;
              }
            }
          }
        }
      } finally {
        doc.body.innerHTML = "";
      }
    }
  } finally {
    dom.window.close();
  }

  const modeLabel = localOnly ? "local synced snapshots" : "live upstream Verso pages";
  if (jsonArg.value) {
    const jsonPayload: {
      mode: string;
      results: AnchorCheckResult[];
      duplicateIds?: DuplicateIdEntry[];
    } = { mode: modeLabel, results };
    if (duplicateIds.length > 0) {
      jsonPayload.duplicateIds = duplicateIds;
    }
    fs.writeFileSync(jsonArg.value, JSON.stringify(jsonPayload, null, 2), "utf8");
  }
  if (mdArg.value) {
    fs.writeFileSync(
      mdArg.value,
      renderMarkdownReport(results, modeLabel, duplicateIds),
      "utf8"
    );
  }

  const matched = results.filter((r) => r.status !== "missing").length;
  const degraded = results.filter((r) => r.status === "degraded").length;
  const notes: string[] = [];
  if (siblingCollisions > 0) {
    notes.push(`${siblingCollisions} sibling collisions`);
  }
  if (duplicateIds.length > 0) {
    notes.push(`${duplicateIds.length} duplicate id(s)`);
  }
  const extraNote = notes.length > 0 ? `, ${notes.join(", ")}` : "";
  console.log(
    `\nAnchor check summary (${modeLabel}, ${totalKatexRendered} KaTeX math elements rendered): ${matched}/${results.length} matched (${degraded} drifted, ${results.length - matched} missing${extraNote}).`
  );
  if (failures > 0) {
    process.exit(1);
  }
}

checkAnchors().catch((err) => {
  console.error(err);
  process.exit(1);
});
