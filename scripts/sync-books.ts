import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { JSDOM } from "jsdom";
import type {
  BookId,
  BookManifest,
  BookSearchEntry,
  BookTocNode,
  SyncedBookPage,
  TocHeading
} from "../packages/core/src/schema.js";

const OUT_DIR = path.resolve(process.cwd(), "apps/web/public/synced-books");

interface BookSourceConfig {
  book: BookId;
  title: string;
  shortTitle: string;
  subtitle: string;
  officialRootUrl: string;
  licenseName: string;
  licenseUrl: string;
  attribution: string;
}

const BOOK_SOURCES: BookSourceConfig[] = [
  {
    book: "tpil4",
    title: "Theorem Proving in Lean 4",
    shortTitle: "TPIL4",
    subtitle: "Interactive QED64 & Animated Edition",
    officialRootUrl: "https://leanprover.github.io/theorem_proving_in_lean4/",
    licenseName: "Apache 2.0",
    licenseUrl:
      "https://github.com/leanprover/theorem_proving_in_lean4/blob/master/LICENSE",
    attribution:
      "Theorem Proving in Lean 4 by Jeremy Avigad, Leonardo de Moura, Soonho Kong, and Sebastian Ullrich (Apache 2.0)."
  },
  {
    book: "fpil",
    title: "Functional Programming in Lean",
    shortTitle: "FPIL",
    subtitle: "Interactive QED64 & Animated Edition",
    officialRootUrl: "https://lean-lang.org/functional_programming_in_lean/",
    licenseName: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    attribution:
      "Functional Programming in Lean by David Thrane Christiansen (CC BY 4.0)."
  }
];

export function pagePathToSlug(pagePath: string): string {
  const clean = pagePath.replace(/^\/+|\/+$/g, "");
  if (!clean) return "root";
  return clean
    .split("/")
    .map((seg) => seg.replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase())
    .filter(Boolean)
    .join("--");
}

function normalizePagePath(href: string, currentPageUrl: string, rootUrl: string): {
  pagePath: string;
  hash: string;
} | null {
  try {
    const resolved = new URL(href, currentPageUrl);
    const root = new URL(rootUrl);
    if (resolved.origin !== root.origin) return null;
    if (!resolved.pathname.startsWith(root.pathname)) return null;
    let rel = resolved.pathname.slice(root.pathname.length);
    if (rel.startsWith("find/") || rel.startsWith("-verso-")) return null;
    if (rel.endsWith("index.html")) {
      rel = rel.slice(0, -"index.html".length);
    }
    if (/\.(pdf|png|jpg|jpeg|gif|svg|css|js|ico|woff2?)$/i.test(rel)) return null;
    if (rel && !rel.endsWith("/")) rel += "/";
    return {
      pagePath: rel,
      hash: resolved.hash.replace(/^#/, "")
    };
  } catch {
    return null;
  }
}

function sha256Hex(input: string | Buffer): string {
  return crypto.createHash("sha256").update(input).digest("hex");
}

function cleanHeadingText(el: Element): string {
  const clone = el.cloneNode(true) as Element;
  clone.querySelectorAll(".permalink-widget, .hover-info").forEach((n) => n.remove());
  return (clone.textContent ?? "").replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
}

function extractRunnableSnippets(doc: Document): Record<string, string> {
  const snippets: Record<string, string> = {};
  const scripts = Array.from(doc.querySelectorAll("script"));
  const re = /addCopyButtonToElement\(\s*("(?:\\.|[^"\\])*")\s*,\s*("(?:\\.|[^"\\])*")\s*\)/g;
  for (const script of scripts) {
    const text = script.textContent ?? "";
    if (!text.includes("addCopyButtonToElement")) continue;
    let match: RegExpExecArray | null;
    while ((match = re.exec(text)) !== null) {
      try {
        const id = JSON.parse(match[1]!) as string;
        const code = JSON.parse(match[2]!) as string;
        if (id && code.trim()) {
          snippets[id] = code;
        }
      } catch {
        // ignore unparseable string literal
      }
    }
  }
  return snippets;
}

interface RawTocRow {
  pagePath: string;
  num: string;
  title: string;
}

function parseSplitTocs(
  doc: Document,
  pageUrl: string,
  rootUrl: string
): Array<{ isBookRoot: boolean; rows: RawTocRow[] }> {
  const blocks = Array.from(doc.querySelectorAll("#toc .split-toc"));
  return blocks.map((block) => {
    const isBookRoot = block.classList.contains("book");
    const rows: RawTocRow[] = [];
    for (const tr of Array.from(block.querySelectorAll("tr"))) {
      const a = tr.querySelector("a[href]");
      if (!a) continue;
      const href = a.getAttribute("href");
      if (!href) continue;
      const norm = normalizePagePath(href, pageUrl, rootUrl);
      if (!norm) continue;
      const num = (tr.querySelector("td.num")?.textContent ?? "")
        .replace(/\u00a0/g, " ")
        .trim();
      const title = cleanHeadingText(a);
      if (!title) continue;
      rows.push({ pagePath: norm.pagePath, num, title });
    }
    return { isBookRoot, rows };
  });
}

async function discoverSearchIndexPages(rootUrl: string): Promise<string[]> {
  try {
    const res = await fetch(new URL("-verso-search/searchIndex.js", rootUrl));
    if (!res.ok) return [];
    const txt = await res.text();
    const ctx = { elasticlunr: null, window: {} as Record<string, unknown> };
    vm.runInNewContext(`${txt}\n;globalThis.__out = __verso_searchIndexData;`, ctx);
    const out = (ctx as unknown as { __out?: { documentStore?: { docs?: Record<string, unknown>; docInfo?: Record<string, unknown> } } }).__out;
    const keys = Object.keys(out?.documentStore?.docs ?? out?.documentStore?.docInfo ?? {});
    const set = new Set<string>();
    for (const k of keys) {
      const p = k.split("#")[0]!.replace(/^\/+/, "");
      set.add(p && !p.endsWith("/") ? `${p}/` : p);
    }
    return Array.from(set);
  } catch {
    return [];
  }
}

async function downloadAsset(
  assetUrl: string,
  book: BookId,
  assetsDir: string,
  assetCache: Map<string, string>
): Promise<string | null> {
  if (assetCache.has(assetUrl)) return assetCache.get(assetUrl)!;
  try {
    const res = await fetch(assetUrl);
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    const hash = sha256Hex(buf).slice(0, 14);
    const ct = res.headers.get("content-type") ?? "";
    let ext = path.extname(new URL(assetUrl).pathname).toLowerCase();
    if (!ext || ext.length > 6) {
      if (ct.includes("svg")) ext = ".svg";
      else if (ct.includes("png")) ext = ".png";
      else if (ct.includes("jpeg") || ct.includes("jpg")) ext = ".jpg";
      else if (ct.includes("webp")) ext = ".webp";
      else if (ct.includes("gif")) ext = ".gif";
      else ext = ".bin";
    }
    const fileName = `${hash}${ext}`;
    await fs.mkdir(assetsDir, { recursive: true });
    await fs.writeFile(path.join(assetsDir, fileName), buf);
    const publicPath = `/synced-books/${book}/assets/${fileName}`;
    assetCache.set(assetUrl, publicPath);
    return publicPath;
  } catch {
    return null;
  }
}

async function fetchHtml(url: string): Promise<string> {
  let lastErr: unknown;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
      return await res.text();
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 400 * attempt));
    }
  }
  throw lastErr;
}

function buildPageSearchEntries(
  main: Element,
  pagePath: string,
  slug: string,
  pageTitle: string,
  num: string
): BookSearchEntry[] {
  const entries: BookSearchEntry[] = [];
  const clone = main.cloneNode(true) as Element;
  clone
    .querySelectorAll(".hidden, .hover-info, .tactic-state, .tactic-toggle, .copy-button, .permalink-widget")
    .forEach((n) => n.remove());

  const cleanText = (el: Element) =>
    (el.textContent ?? "").replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();

  // Top page entry
  const leadParagraphs = Array.from(clone.querySelectorAll("p"))
    .slice(0, 2)
    .map(cleanText)
    .filter(Boolean)
    .join(" ");
  entries.push({
    pagePath,
    slug,
    sectionId: "",
    pageTitle,
    sectionTitle: pageTitle,
    num,
    excerpt: leadParagraphs.slice(0, 220)
  });

  // Per-section entries (h2 / h3 with IDs)
  const headings = Array.from(clone.querySelectorAll("h2[id], h3[id]"));
  for (const h of headings) {
    const id = h.getAttribute("id") ?? "";
    const sectionTitle = cleanHeadingText(h);
    if (!id || !sectionTitle) continue;
    let excerpt = "";
    let sib = h.nextElementSibling;
    while (sib && !/^H[1-3]$/.test(sib.tagName) && excerpt.length < 180) {
      if (sib.tagName === "P") {
        const t = cleanText(sib);
        if (t) excerpt += (excerpt ? " " : "") + t;
      }
      sib = sib.nextElementSibling;
    }
    entries.push({
      pagePath,
      slug,
      sectionId: id,
      pageTitle,
      sectionTitle,
      num,
      excerpt: excerpt.slice(0, 200)
    });
  }

  return entries;
}

async function processPage(
  cfg: BookSourceConfig,
  pagePath: string,
  metaHint: { num: string; title: string },
  existingBySlug: Map<string, SyncedBookPage>,
  assetsDir: string,
  assetCache: Map<string, string>,
  prefetchedHtml?: string
): Promise<{
  page: SyncedBookPage;
  splitTocs: Array<{ isBookRoot: boolean; rows: RawTocRow[] }>;
  searchEntries: BookSearchEntry[];
}> {
  const officialUrl = new URL(pagePath, cfg.officialRootUrl).toString();
  const rawHtml = prefetchedHtml ?? (await fetchHtml(officialUrl));
  const stripped = rawHtml.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
  const dom = new JSDOM(stripped, { url: officialUrl });
  const doc = dom.window.document;

  const baseUrlForLinks = doc.baseURI || cfg.officialRootUrl;
  const splitTocs = parseSplitTocs(doc, baseUrlForLinks, cfg.officialRootUrl);
  const runnableSnippets = extractRunnableSnippets(doc);

  const main = doc.querySelector("main");
  if (!main) {
    throw new Error(`No <main> element found in ${officialUrl}`);
  }

  // Remove embedded scripts & Verso prev/next buttons (rendered cleanly by our SPA)
  main
    .querySelectorAll("script, nav.prev-next-buttons, .copy-button")
    .forEach((el) => el.remove());

  // Extract section headings (h2, h3) cleanly
  const sections: TocHeading[] = [];
  for (const h of Array.from(main.querySelectorAll("h2[id], h3[id]"))) {
    const id = h.getAttribute("id") ?? "";
    const title = cleanHeadingText(h);
    if (!id || !title) continue;
    sections.push({
      id,
      title,
      level: h.tagName === "H2" ? 2 : 3
    });
  }

  // Rewrite links: internal book links stay inside SPA; external links open in new tab
  for (const a of Array.from(main.querySelectorAll("a[href]"))) {
    const href = a.getAttribute("href");
    if (!href) continue;
    if (href.startsWith("#")) continue;
    const internal = normalizePagePath(href, baseUrlForLinks, cfg.officialRootUrl);
    if (internal) {
      a.setAttribute("data-lad-book", cfg.book);
      a.setAttribute("data-lad-page", internal.pagePath);
      if (internal.hash) {
        a.setAttribute("data-lad-hash", internal.hash);
      }
      const query = `?book=${encodeURIComponent(cfg.book)}&page=${encodeURIComponent(
        internal.pagePath
      )}${internal.hash ? `#${encodeURIComponent(internal.hash)}` : ""}`;
      a.setAttribute("href", query);
      a.removeAttribute("target");
      a.removeAttribute("rel");
      continue;
    }
    try {
      const resolved = new URL(href, baseUrlForLinks).toString();
      a.setAttribute("href", resolved);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    } catch {
      // leave unparseable href untouched
    }
  }

  // Download all images locally so COEP: require-corp never blocks book figures/badges
  for (const img of Array.from(main.querySelectorAll("img[src]"))) {
    const src = img.getAttribute("src");
    if (!src) continue;
    try {
      const resolved = new URL(src, baseUrlForLinks).toString();
      const localPath = await downloadAsset(resolved, cfg.book, assetsDir, assetCache);
      img.setAttribute("src", localPath ?? resolved);
    } catch {
      // leave untouched
    }
  }

  const h1El = main.querySelector("h1");
  const title =
    metaHint.title || (h1El ? cleanHeadingText(h1El) : cfg.title) || cfg.title;
  const slug = pagePathToSlug(pagePath);
  const mainHtml = main.innerHTML;

  const prev = existingBySlug.get(slug);
  const htmlUnchanged =
    Boolean(prev) &&
    prev!.mainHtml === mainHtml &&
    JSON.stringify(prev!.sections) === JSON.stringify(sections) &&
    Boolean(prev!.snippetMeta);

  const finalRunnableSnippets = htmlUnchanged
    ? prev!.runnableSnippets
    : runnableSnippets;
  const finalSnippetMeta = htmlUnchanged ? prev!.snippetMeta : undefined;

  const contentHash = htmlUnchanged
    ? prev!.contentHash
    : sha256Hex(
        JSON.stringify({
          mainHtml,
          runnableSnippets: finalRunnableSnippets,
          snippetMeta: finalSnippetMeta,
          sections
        })
      ).slice(0, 16);

  const syncedAt = htmlUnchanged
    ? prev!.syncedAt
    : new Date().toISOString();

  const searchEntries = buildPageSearchEntries(
    main,
    pagePath,
    slug,
    title,
    metaHint.num
  );

  const page: SyncedBookPage = {
    book: cfg.book,
    pagePath,
    slug,
    num: metaHint.num,
    title,
    officialUrl,
    contentHash,
    syncedAt,
    sections,
    runnableSnippets: finalRunnableSnippets,
    ...(finalSnippetMeta ? { snippetMeta: finalSnippetMeta } : {}),
    mainHtml
  };

  return { page, splitTocs, searchEntries };
}

async function runPool<T, R>(
  items: T[],
  concurrency: number,
  worker: (item: T) => Promise<R>
): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let nextIdx = 0;
  async function runOne() {
    while (nextIdx < items.length) {
      const idx = nextIdx++;
      results[idx] = await worker(items[idx]!);
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, () => runOne())
  );
  return results;
}

async function syncBook(cfg: BookSourceConfig): Promise<BookManifest> {
  const bookDir = path.join(OUT_DIR, cfg.book);
  const pagesDir = path.join(bookDir, "pages");
  const assetsDir = path.join(bookDir, "assets");
  await fs.mkdir(pagesDir, { recursive: true });

  // Load existing pages for content-hash stability (avoids noisy timestamp diffs)
  const existingBySlug = new Map<string, SyncedBookPage>();
  try {
    const existingFiles = await fs.readdir(pagesDir);
    for (const file of existingFiles) {
      if (!file.endsWith(".json")) continue;
      try {
        const parsed = JSON.parse(
          await fs.readFile(path.join(pagesDir, file), "utf-8")
        ) as SyncedBookPage;
        if (parsed?.slug) existingBySlug.set(parsed.slug, parsed);
      } catch {
        // ignore corrupt existing file
      }
    }
  } catch {
    // first sync
  }

  const assetCache = new Map<string, string>();

  console.log(`\n=== Syncing ${cfg.title} (${cfg.officialRootUrl}) ===`);
  const rootHtml = await fetchHtml(cfg.officialRootUrl);
  const rootResult = await processPage(
    cfg,
    "",
    { num: "", title: cfg.title },
    existingBySlug,
    assetsDir,
    assetCache,
    rootHtml
  );

  // Extract ordered top-level chapters from root's book TOC
  const rootBookToc =
    rootResult.splitTocs.find((b) => b.isBookRoot)?.rows ??
    rootResult.splitTocs[0]?.rows ??
    [];

  // Fetch all top-level chapter pages concurrently
  const chapterResults = await runPool(rootBookToc, 6, (row) =>
    processPage(
      cfg,
      row.pagePath,
      { num: row.num, title: row.title },
      existingBySlug,
      assetsDir,
      assetCache
    )
  );

  // Discover any subpages listed inside each chapter's secondary split-toc
  const subpageJobs: Array<{
    parentPagePath: string;
    row: RawTocRow;
  }> = [];
  const seenPaths = new Set<string>(["", ...rootBookToc.map((r) => r.pagePath)]);

  for (let i = 0; i < chapterResults.length; i++) {
    const ch = chapterResults[i]!;
    const chPath = rootBookToc[i]!.pagePath;
    const subTocBlocks = ch.splitTocs.filter((b) => !b.isBookRoot);
    for (const blk of subTocBlocks) {
      for (const row of blk.rows) {
        // Only treat distinct pages (not same-page section anchors) as child pages
        if (row.pagePath === chPath || seenPaths.has(row.pagePath)) continue;
        seenPaths.add(row.pagePath);
        subpageJobs.push({ parentPagePath: chPath, row });
      }
    }
  }

  // Cross-check against Verso's searchIndex.js so zero pages can ever slip through
  const indexedPaths = await discoverSearchIndexPages(cfg.officialRootUrl);
  for (const p of indexedPaths) {
    if (seenPaths.has(p)) continue;
    seenPaths.add(p);
    const parentCandidate = rootBookToc.find(
      (r) => r.pagePath && p.startsWith(r.pagePath)
    );
    subpageJobs.push({
      parentPagePath: parentCandidate?.pagePath ?? "",
      row: { pagePath: p, num: "", title: "" }
    });
  }

  const subpageResults = await runPool(subpageJobs, 6, (job) =>
    processPage(
      cfg,
      job.row.pagePath,
      { num: job.row.num, title: job.row.title },
      existingBySlug,
      assetsDir,
      assetCache
    )
  );

  const subByParent = new Map<string, Array<{ page: SyncedBookPage; searchEntries: BookSearchEntry[] }>>();
  for (let i = 0; i < subpageJobs.length; i++) {
    const parent = subpageJobs[i]!.parentPagePath;
    const list = subByParent.get(parent) ?? [];
    list.push({
      page: subpageResults[i]!.page,
      searchEntries: subpageResults[i]!.searchEntries
    });
    subByParent.set(parent, list);
  }

  // Assemble hierarchical TOC, flat readingOrder, and full-book searchIndex
  const allPages: SyncedBookPage[] = [rootResult.page];
  const readingOrder: BookManifest["readingOrder"] = [
    {
      pagePath: rootResult.page.pagePath,
      slug: rootResult.page.slug,
      num: "",
      title: rootResult.page.title
    }
  ];
  const searchIndex: BookSearchEntry[] = [...rootResult.searchEntries];
  const toc: BookTocNode[] = [];

  for (let i = 0; i < chapterResults.length; i++) {
    const ch = chapterResults[i]!;
    const childrenEntries = subByParent.get(ch.page.pagePath) ?? [];

    allPages.push(ch.page);
    readingOrder.push({
      pagePath: ch.page.pagePath,
      slug: ch.page.slug,
      num: ch.page.num,
      title: ch.page.title
    });
    searchIndex.push(...ch.searchEntries);

    const childNodes: BookTocNode[] = [];
    for (const child of childrenEntries) {
      allPages.push(child.page);
      readingOrder.push({
        pagePath: child.page.pagePath,
        slug: child.page.slug,
        num: child.page.num,
        title: child.page.title
      });
      searchIndex.push(...child.searchEntries);
      childNodes.push({
        pagePath: child.page.pagePath,
        slug: child.page.slug,
        num: child.page.num,
        title: child.page.title,
        officialUrl: child.page.officialUrl,
        contentHash: child.page.contentHash,
        sections: child.page.sections,
        children: []
      });
    }

    toc.push({
      pagePath: ch.page.pagePath,
      slug: ch.page.slug,
      num: ch.page.num,
      title: ch.page.title,
      officialUrl: ch.page.officialUrl,
      contentHash: ch.page.contentHash,
      sections: ch.page.sections,
      children: childNodes
    });
  }

  // Write every page JSON & prune removed pages
  const validFiles = new Set<string>();
  let updatedCount = 0;
  for (const p of allPages) {
    const fileName = `${p.slug}.json`;
    validFiles.add(fileName);
    const prev = existingBySlug.get(p.slug);
    if (!prev || prev.contentHash !== p.contentHash || prev.title !== p.title || prev.num !== p.num) {
      await fs.writeFile(
        path.join(pagesDir, fileName),
        JSON.stringify(p),
        "utf-8"
      );
      updatedCount++;
    }
  }
  for (const oldFile of await fs.readdir(pagesDir)) {
    if (oldFile.endsWith(".json") && !validFiles.has(oldFile)) {
      await fs.unlink(path.join(pagesDir, oldFile));
    }
  }

  const treeHash = sha256Hex(
    allPages.map((p) => `${p.pagePath}:${p.contentHash}`).join("\n")
  ).slice(0, 16);

  // Preserve manifest syncedAt when treeHash is unchanged
  let prevManifest: BookManifest | null = null;
  try {
    prevManifest = JSON.parse(
      await fs.readFile(path.join(bookDir, "manifest.json"), "utf-8")
    ) as BookManifest;
  } catch {
    prevManifest = null;
  }

  const manifest: BookManifest = {
    book: cfg.book,
    title: cfg.title,
    shortTitle: cfg.shortTitle,
    subtitle: cfg.subtitle,
    officialRootUrl: cfg.officialRootUrl,
    licenseName: cfg.licenseName,
    licenseUrl: cfg.licenseUrl,
    attribution: cfg.attribution,
    syncedAt:
      prevManifest && prevManifest.treeHash === treeHash
        ? prevManifest.syncedAt
        : new Date().toISOString(),
    pageCount: allPages.length,
    treeHash,
    toc,
    readingOrder,
    searchIndex
  };

  await fs.writeFile(
    path.join(bookDir, "manifest.json"),
    JSON.stringify(manifest, null, 2),
    "utf-8"
  );

  console.log(
    `  Synced ${allPages.length} pages (${updatedCount} updated, ${searchIndex.length} searchable sections, ${assetCache.size} local images, treeHash=${treeHash}).`
  );
  return manifest;
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const bookFlagIdx = args.indexOf("--book");
  const filterBook =
    bookFlagIdx >= 0 ? (args[bookFlagIdx + 1] as BookId | undefined) : undefined;

  await fs.mkdir(OUT_DIR, { recursive: true });

  // Clean up legacy flat JSONs from the MVP 4-page layout
  for (const entry of await fs.readdir(OUT_DIR)) {
    if (entry.endsWith(".json") && entry !== "sync-meta.json") {
      await fs.unlink(path.join(OUT_DIR, entry));
    }
  }

  const targets = filterBook
    ? BOOK_SOURCES.filter((b) => b.book === filterBook)
    : BOOK_SOURCES;

  const manifests: BookManifest[] = [];
  for (const cfg of targets) {
    manifests.push(await syncBook(cfg));
  }

  const meta = {
    syncedAt: manifests.map((m) => m.syncedAt).sort().at(-1) ?? new Date().toISOString(),
    books: Object.fromEntries(
      manifests.map((m) => [
        m.book,
        {
          title: m.title,
          pageCount: m.pageCount,
          treeHash: m.treeHash,
          syncedAt: m.syncedAt
        }
      ])
    )
  };
  await fs.writeFile(
    path.join(OUT_DIR, "sync-meta.json"),
    JSON.stringify(meta, null, 2),
    "utf-8"
  );

  console.log("\nAll books synced cleanly!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
