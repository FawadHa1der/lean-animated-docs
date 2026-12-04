# Upstream Sync, Drift Detection & Upgradeability Pipeline

Keeping an interactive, verbatim edition of **Theorem Proving in Lean 4 (TPIL4)** and **Functional Programming in Lean (FPIL)** fresh across upstream book edits, Verso upgrades, Lean 4 releases, and QED64 runtime updates requires decoupling **verbatim documentation**, **concept animations**, and the **live Lean runtime** into independent, machine-verified layers.

## 1. Architecture Overview

```mermaid
flowchart LR
  subgraph Upstream["Upstream Sources (External)"]
    TPIL["TPIL4 Verso Site\n(leanprover.github.io)"]
    FPIL["FPIL Verso Site\n(lean-lang.org)"]
    LEAN["Lean 4 Stable\n(elan toolchain)"]
    QED["QED64 Worker\n(WASM64 + init snapshot)"]
  end

  subgraph SyncPipeline["Automated Sync & Verification Pipeline"]
    CRAWL["scripts/sync-books.ts\nAuto-discovers full TOC,\ndownloads local assets,\ncomputes SHA-256 treeHash"]
    SNIP["scripts/build-book-snippets.ts\nResolves prerequisite context,\nverifies all 1,356 book snippets\nagainst Lean 4.36 Core (init)"]
    ANCHOR["scripts/check-anchors.ts\n4-tier anchor resolver\n+ Markdown Drift Report"]
    LCHK["scripts/check-lean.ts +\nscripts/check-book-snippets.ts\nReal Lean 4 typecheck on\n2,292 anim + 1,356 book snippets"]
    AUTO["GitHub Actions\nupstream-sync.yml\n(Weekly + Manual Dispatch)"]
  end

  subgraph Deploy["Dual-URL Cloudflare Pages Deploy"]
    SITE1["tpil4-animated.pages.dev\n(VITE_BOOK_SITE=tpil4 · 13 pages)"]
    SITE2["fpil-animated.pages.dev\n(VITE_BOOK_SITE=fpil · 71 pages)"]
    HUB["lean-animated-docs.pages.dev\n(Both books + Studio + /qed64-embed)"]
  end

  TPIL --> CRAWL
  FPIL --> CRAWL
  CRAWL --> SNIP
  CRAWL --> ANCHOR
  LEAN --> SNIP
  LEAN --> LCHK
  SNIP --> LCHK
  CRAWL --> AUTO
  ANCHOR --> AUTO
  LCHK --> AUTO
  AUTO -- "Zero-drift update → Auto-PR" --> Deploy
  AUTO -- "Broken anchor or Lean error → Labeled Drift Issue" --> AUTO
  QED -- "Same-origin proxy + /snapshots/init-only filter" --> SITE1
  QED -- "Same-origin proxy + /snapshots/init-only filter" --> SITE2
  QED -- "Same-origin proxy + /snapshots/init-only filter" --> HUB
```

---

## 2. How Each Upstream Change Axis Is Handled Automatically

### A. Upstream Book Additions, Renames, and Paragraph Edits (`TPIL4` & `FPIL`)
- **Zero hardcoded page lists**: [`scripts/sync-books.ts`](../scripts/sync-books.ts) crawls the official Verso `#toc .split-toc` tree and cross-checks `-verso-search/searchIndex.js` on every run. If upstream adds Chapter 13 to TPIL4 or a new FPIL subpage, it appears automatically in the left Table of Contents, Prev/Next pagination, and full-book search index on the next sync!
- **Deterministic change detection**: Each synced page stores a SHA-256 `contentHash` (of verbatim `mainHtml` + `runnableSnippets` + `snippetMeta`), and each book manifest stores a `treeHash`. If upstream hasn't changed, `pnpm sync:books` preserves existing `syncedAt` timestamps and verified `runnableSnippets` / `snippetMeta` to produce **zero git diff** — preventing noisy empty PRs.
- **Self-contained QED64 runnable code compilation**: [`scripts/build-book-snippets.ts`](../scripts/build-book-snippets.ts) extracts clean Lean from every code block (preserving hidden `.hidden` Verso setup lines and avoiding Verso's newline-mashing bug), automatically resolves missing prerequisite declarations/typeclass instances across chapters for FPIL (`413` examples enriched with setup context), wraps standalone bare expressions (`#eval`/`#check`), classifies intentional compiler error demonstrations (`172` blocks → `∎ Inspect error`), suppresses misleading buttons on schematic templates/prose fragments (`non-runnable`), and strictly verifies every runnable snippet against real **Lean 4.36 Core (`init`-only, zero external imports)** (`552/552` compilable TPIL4 blocks + `804` FPIL blocks = **1,356 verified book snippets**).
- **COEP-safe local asset mirroring**: Any external `<img>` tags in upstream books (such as the CC BY 4.0 badge in FPIL's Introduction) are downloaded to same-origin `/synced-books/<book>/assets/` so strict `Cross-Origin-Embedder-Policy: require-corp` never breaks images.

### B. Resilient Paragraph Anchoring & Drift Reporting
Animations are never mixed into synced HTML; they live cleanly in [`packages/content/`](../packages/content/src/) and attach at runtime via [`resolveAnchors`](../packages/core/src/anchoring.ts) using a **4-tier resilience chain** (verified post-KaTeX across all **191 anchors**):
1. **`exact-section`** (`score = 1.0`): Exact normalized substring match inside the target `#sectionId`.
2. **`fuzzy-section`** (`score ≥ 0.62`): Token Jaccard + Levenshtein match inside `#sectionId` (survives minor typo fixes or punctuation edits automatically!).
3. **`global-quote`**: Full-page substring match (survives section heading renames!).
4. **`heading-fallback`**: Attaches cleanly to the fallback paragraph index under `#sectionId` so the reader never loses an animation completely.

Every PR and weekly cron runs `pnpm check:anchors --markdown drift-report.md`. Any anchor that drops from `exact-section` to `fuzzy-section` or `missing` is highlighted in a structured Markdown Drift Report table.

### C. Lean 4 Toolchain Upgrades
- Every animation step carries a Lean-checked `leanCheck` program (**2,292 per-step Lean 4 snippets + 764 concatenated concept bundles** across **764 multi-persona animations** / **191 concepts**), verified by [`scripts/check-lean.ts`](../scripts/check-lean.ts).
- Every runnable book code block (**1,356 verified TPIL4 + FPIL snippets**) is verified by [`scripts/check-book-snippets.ts`](../scripts/check-book-snippets.ts) with real `lean` and a strict zero-external-import check matching QED64's `init`-only runtime.
- Whenever a new Lean 4 release deprecates or changes a prelude lemma or syntax rule, CI catches it immediately with exact line diagnostics before anything reaches production.

### D. QED64 Runtime & Snapshot Upgrades
- Our web deployments never vendor or fork QED64's compiled WASM binaries. Instead, Cloudflare Pages Functions ([`apps/web/functions/qed64.ts`](../apps/web/functions/qed64.ts) and [`apps/web/functions/snapshots/[[path]].ts`](../apps/web/functions/snapshots/%5B%5Bpath%5D%5D.ts)) proxy QED64 same-origin and enforce the strict `/snapshots/init-only/index.json` filter (`snapshots.filter(s => s.name === "init")`).
- Whenever `FawadHa1der/QED64` upgrades Lean (e.g. Lean 4.36 → 4.37+) or ships v1.1 capabilities (`api.capabilities.theme` / `api.setTheme`), both dedicated sites pick up the upgrade automatically without rebuilding our bundles.

---

## 3. Automated Weekly Workflow (`.github/workflows/upstream-sync.yml`)

1. **Schedule**: Runs every Monday at `09:00 UTC` (and on demand via **Actions → Upstream Book Sync & Drift Pipeline → Run workflow**).
2. **Sync**: Runs `pnpm sync:books` against live `leanprover.github.io` and `lean-lang.org`, followed by `pnpm build:book-snippets` if any pages changed.
3. **Verify**:
   - `pnpm check:anchors --local --markdown drift-report.md`
   - `pnpm check:lean`
   - `pnpm check:book-snippets`
   - `pnpm test`
   - `pnpm build:sites`
4. **Act**:
   - **If upstream text/TOC changed**: Automatically pushes to branch `chore/upstream-book-sync` and opens/updates a PR with the full Drift Report & `treeHash` summary. Opening/updating that PR automatically runs full Playwright E2E tests and deploys fresh dual-URL previews (`pr-<N>.tpil4-animated.pages.dev` & `pr-<N>.fpil-animated.pages.dev`) for visual review!
   - **If any anchor broke or Lean 4 snippet failed**: Automatically creates/updates a labeled `upstream-drift` GitHub Issue with the exact table of drifted anchors or Lean errors.

---

## 4. Dual-URL Deployment Architecture

| Target | Build Command | Cloudflare Pages Project | Production URL | PR Preview URL |
|---|---|---|---|---|
| **TPIL4 Dedicated Site** | `VITE_BOOK_SITE=tpil4 vite build` → `dist-tpil4` | `tpil4-animated` | `https://tpil4-animated.pages.dev` | `https://pr-<N>.tpil4-animated.pages.dev` |
| **FPIL Dedicated Site** | `VITE_BOOK_SITE=fpil vite build` → `dist-fpil` | `fpil-animated` | `https://fpil-animated.pages.dev` | `https://pr-<N>.fpil-animated.pages.dev` |
| **Unified Hub & Embed Bridge** | `VITE_BOOK_SITE=all vite build` → `dist` | `lean-animated-docs` | `https://lean-animated-docs.pages.dev` | `https://pr-<N>.lean-animated-docs.pages.dev` |

Each dedicated build automatically sets its own `<title>` / meta description, defaults directly to its book, links cleanly to the sister book's URL (preserving `pr-<N>.*` preview hosts!), and prunes the other book's snapshot folder from its output directory.
