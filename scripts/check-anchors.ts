import { JSDOM } from "jsdom";
import { resolveAnchors } from "../packages/core/src/anchoring.js";
import { ALL_EXPLANATIONS, BOOK_PAGES } from "../packages/content/src/index.js";

async function checkAnchors(): Promise<void> {
  let failures = 0;
  let totalChecked = 0;

  for (const page of BOOK_PAGES) {
    const pageExplanations = ALL_EXPLANATIONS.filter(
      (e) =>
        e.anchor.book === page.book &&
        e.anchor.pagePath.toLowerCase() === page.pagePath.toLowerCase()
    );
    if (pageExplanations.length === 0) continue;

    console.log(`\nChecking ${page.officialUrl} (${pageExplanations.length} anchors)...`);
    const res = await fetch(page.officialUrl);
    if (!res.ok) {
      console.error(`  FAIL: HTTP ${res.status} fetching ${page.officialUrl}`);
      failures += pageExplanations.length;
      continue;
    }

    const html = (await res.text()).replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
    const dom = new JSDOM(html, { url: page.officialUrl });
    const resolved = resolveAnchors(dom.window.document, pageExplanations, {
      book: page.book,
      pagePath: page.pagePath
    });

    const byId = new Map(resolved.map((r) => [r.explanation.id, r]));
    for (const exp of pageExplanations) {
      totalChecked += 1;
      const match = byId.get(exp.id);
      if (!match) {
        console.error(`  [MISS]  ${exp.id} — could not anchor quote in #${exp.anchor.sectionId}`);
        failures += 1;
      } else {
        const snippet = (match.element.textContent ?? "")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 72);
        console.log(
          `  [OK]    ${exp.id} (${match.matchQuality}, score=${match.score}) -> "${snippet}..."`
        );
      }
    }
  }

  console.log(`\nAnchor check summary: ${totalChecked - failures}/${totalChecked} matched.`);
  if (failures > 0) {
    process.exit(1);
  }
}

checkAnchors().catch((err) => {
  console.error(err);
  process.exit(1);
});
