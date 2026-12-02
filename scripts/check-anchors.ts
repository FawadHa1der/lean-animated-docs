import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { resolveAnchors, type BookManifest, type SyncedBookPage } from "../packages/core/src/index.js";
import { ALL_EXPLANATIONS, BOOK_PAGES } from "../packages/content/src/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SYNCED_DIR = path.resolve(__dirname, "..", "apps", "web", "public", "synced-books");

interface AnchorCheckResult {
  id: string;
  book: string;
  pagePath: string;
  sectionId: string;
  status: "ok" | "degraded" | "missing";
  matchQuality: string;
  score: number;
  snippet: string;
}

function parseArgValue(flag: string): string | null {
  const idx = process.argv.indexOf(flag);
  if (idx >= 0 && idx + 1 < process.argv.length) {
    return process.argv[idx + 1] ?? null;
  }
  return null;
}

function loadLocalPageHtml(book: string, pagePath: string): { html: string; url: string } | null {
  const manifestPath = path.join(SYNCED_DIR, book, "manifest.json");
  if (!fs.existsSync(manifestPath)) return null;
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as BookManifest;
  const entry = manifest.readingOrder.find(
    (p) => p.pagePath.toLowerCase() === pagePath.toLowerCase()
  );
  if (!entry) return null;
  const pageFile = path.join(SYNCED_DIR, book, "pages", `${entry.slug}.json`);
  if (!fs.existsSync(pageFile)) return null;
  const page = JSON.parse(fs.readFileSync(pageFile, "utf8")) as SyncedBookPage;
  return {
    html: `<!doctype html><html><body><main>${page.mainHtml}</main></body></html>`,
    url: page.officialUrl
  };
}

function renderMarkdownReport(results: AnchorCheckResult[], mode: string): string {
  const exact = results.filter((r) => r.matchQuality === "exact-section").length;
  const degraded = results.filter((r) => r.status === "degraded").length;
  const missing = results.filter((r) => r.status === "missing").length;

  const lines: string[] = [
    `## Anchor Drift Report (${mode})`,
    "",
    `- **Total anchors checked:** ${results.length}`,
    `- **Exact matches:** ${exact}`,
    `- **Fuzzy / fallback (needs review):** ${degraded}`,
    `- **Broken / missing:** ${missing}`,
    ""
  ];

  if (degraded > 0 || missing > 0) {
    lines.push("### Drifted or Missing Anchors", "");
    lines.push("| ID | Book | Page | Section | Quality | Score |");
    lines.push("|---|---|---|---|---|---|");
    for (const r of results.filter((x) => x.status !== "ok")) {
      lines.push(
        `| \`${r.id}\` | ${r.book.toUpperCase()} | \`${r.pagePath}\` | \`#${r.sectionId}\` | ${r.matchQuality} | ${r.score} |`
      );
    }
    lines.push("");
  } else {
    lines.push("All paragraph anchors matched verbatim (`exact-section`, score `1.0`) across both books.", "");
  }

  return lines.join("\n");
}

async function checkAnchors(): Promise<void> {
  const localOnly = process.argv.includes("--local");
  const strictDrift = process.argv.includes("--strict");
  const jsonOut = parseArgValue("--json");
  const mdOut = parseArgValue("--markdown");

  const results: AnchorCheckResult[] = [];
  let failures = 0;

  for (const page of BOOK_PAGES) {
    const pageExplanations = ALL_EXPLANATIONS.filter(
      (e) =>
        e.anchor.book === page.book &&
        e.anchor.pagePath.toLowerCase() === page.pagePath.toLowerCase()
    );
    if (pageExplanations.length === 0) continue;

    let html = "";
    let sourceUrl = page.officialUrl;

    if (localOnly) {
      const local = loadLocalPageHtml(page.book, page.pagePath);
      if (!local) {
        console.error(`  FAIL: Missing local synced snapshot for ${page.book}/${page.pagePath}`);
        for (const exp of pageExplanations) {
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
      html = local.html;
      sourceUrl = local.url;
      console.log(`\nChecking [local] ${page.book}/${page.pagePath} (${pageExplanations.length} anchors)...`);
    } else {
      console.log(`\nChecking ${page.officialUrl} (${pageExplanations.length} anchors)...`);
      const res = await fetch(page.officialUrl);
      if (!res.ok) {
        console.error(`  FAIL: HTTP ${res.status} fetching ${page.officialUrl}`);
        for (const exp of pageExplanations) {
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
      html = (await res.text()).replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
    }

    const dom = new JSDOM(html, { url: sourceUrl });
    const resolved = resolveAnchors(dom.window.document, pageExplanations, {
      book: page.book,
      pagePath: page.pagePath
    });

    const byId = new Map(resolved.map((r) => [r.explanation.id, r]));
    for (const exp of pageExplanations) {
      const match = byId.get(exp.id);
      if (!match) {
        console.error(`  [MISS]  ${exp.id} — could not anchor quote in #${exp.anchor.sectionId}`);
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
  }

  const modeLabel = localOnly ? "local synced snapshots" : "live upstream Verso pages";
  if (jsonOut) {
    fs.writeFileSync(jsonOut, JSON.stringify({ mode: modeLabel, results }, null, 2), "utf8");
  }
  if (mdOut) {
    fs.writeFileSync(mdOut, renderMarkdownReport(results, modeLabel), "utf8");
  }

  const matched = results.filter((r) => r.status !== "missing").length;
  const degraded = results.filter((r) => r.status === "degraded").length;
  console.log(
    `\nAnchor check summary (${modeLabel}): ${matched}/${results.length} matched (${degraded} drifted, ${results.length - matched} missing).`
  );
  if (failures > 0) {
    process.exit(1);
  }
}

checkAnchors().catch((err) => {
  console.error(err);
  process.exit(1);
});
