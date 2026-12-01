import fs from "node:fs/promises";
import path from "node:path";
import { JSDOM } from "jsdom";
import { BOOK_PAGES } from "../packages/content/src/books.js";

const OUT_DIR = path.resolve(process.cwd(), "apps/web/public/synced-books");

function pageSlug(book: string, pagePath: string): string {
  return `${book}--${pagePath.replace(/\/+$/, "").replace(/[^a-zA-Z0-9]+/g, "-").toLowerCase()}`;
}

async function syncAll(): Promise<void> {
  await fs.mkdir(OUT_DIR, { recursive: true });

  for (const meta of BOOK_PAGES) {
    console.log(`Fetching ${meta.officialUrl} ...`);
    const res = await fetch(meta.officialUrl);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} fetching ${meta.officialUrl}`);
    }
    const rawHtml = (await res.text()).replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
    const dom = new JSDOM(rawHtml, { url: meta.officialUrl });
    const doc = dom.window.document;
    const main = doc.querySelector("main");
    if (!main) {
      throw new Error(`No <main> element found in ${meta.officialUrl}`);
    }

    // Remove embedded scripts & prev/next nav links for clean same-origin rendering
    main.querySelectorAll("script, nav.prev-next-buttons").forEach((el) => el.remove());

    // Rewrite relative links & images against the official base URL
    main.querySelectorAll("a[href]").forEach((a) => {
      const href = a.getAttribute("href");
      if (!href) return;
      if (href.startsWith("#")) return;
      try {
        const resolved = new URL(href, meta.officialUrl).toString();
        a.setAttribute("href", resolved);
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer");
      } catch {
        // leave unparseable href untouched
      }
    });

    main.querySelectorAll("img[src]").forEach((img) => {
      const src = img.getAttribute("src");
      if (!src) return;
      try {
        img.setAttribute("src", new URL(src, meta.officialUrl).toString());
      } catch {
        // leave untouched
      }
    });

    const slug = pageSlug(meta.book, meta.pagePath);
    const payload = {
      meta,
      syncedAt: new Date().toISOString(),
      mainHtml: main.innerHTML
    };

    const dest = path.join(OUT_DIR, `${slug}.json`);
    await fs.writeFile(dest, JSON.stringify(payload, null, 2), "utf-8");
    console.log(`  Wrote ${path.relative(process.cwd(), dest)} (${main.innerHTML.length} chars)`);
  }

  console.log("Synced all flagship Verso chapters successfully.");
}

syncAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
