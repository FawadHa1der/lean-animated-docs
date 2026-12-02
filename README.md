# Lean Animated Docs

Complete, verbatim interactive editions of Lean 4's two flagship books — featuring a **default-on in-window QED64 Lean 4.36 Core editor** (0 MB Mathlib, ~0.3 GiB RAM) alongside **140 playful, tactile multi-persona animations** across every chapter:

- **Theorem Proving in Lean 4 (TPIL4)** — Dedicated site: `https://tpil4-animated.pages.dev` · All **13 verbatim pages** (113 searchable sections) from `https://leanprover.github.io/theorem_proving_in_lean4/` (Apache 2.0)
- **Functional Programming in Lean (FPIL)** — Dedicated site: `https://fpil-animated.pages.dev` · All **71 verbatim pages** (391 searchable sections) from `https://lean-lang.org/functional_programming_in_lean/` (CC BY 4.0)
- **Unified Hub & Animation Studio** — `https://lean-animated-docs.pages.dev`

Every annotated concept offers **4 tailored visual lenses**:
- **New to Programming (`beginner`)** — tactile everyday metaphors (Shape Sorter, Lock & Key Vaults, Magic Wall Sockets, Infinite Domino Chains, Egg Cartons, Railway Switches)
- **OOP Developer (`oop`)** — translated from Java, C#, TypeScript, and Python
- **Functional Programmer (`fp`)** — compared with Haskell, OCaml, Scala, and Rust
- **Other Theorem Prover (`prover`)** — compared with Coq/Rocq, Agda, and Isabelle/HOL

## Architecture

- `packages/core` — Zod schemas for all 12 visual primitives, full-book manifest & search types, persona registry, 4-tier resilient Verso paragraph anchoring, and `.hl.lean` Tippy tooltip guard.
- `packages/player` — Interactive SVG + CSS motion player (`StagePlayer`, `CompanionStage`) with 12 templates including 4 playable tactile templates (`shape-sorter`, `lock-and-key`, `adapter-socket`, `domino-chain`), live clickable inputs on `function-pipe`, and live failure switches on `monad-railway`.
- `packages/content` — **35 anchored concepts × 4 personas = 140 interactive animations** spanning every chapter & interlude of both TPIL4 and FPIL, backed by **294 embedded Lean 4 snippets** verified by real `lean`.
- `apps/web` — Familiar official Verso layout (collapsible nested TOC sidebar, instant full-book search `/`, bundled offline KaTeX math, interactive `.tactic-toggle` proof states, Prev/Next pagination, verbatim `runnableSnippets`), default-on docked QED64 Lean Core side window with drag-to-resize and instant switching to Animations / Both, plus dual-site build targets (`VITE_BOOK_SITE=tpil4 | fpil | all`).
- `apps/extension` — Chrome MV3 extension injecting `✦` margin beacons, `∎ Try in QED64` buttons across all 84 official pages, Shadow DOM docked rail, and COOP/COEP Chrome `sidePanel` hosting QED64.

## Quick Start

```bash
pnpm install
pnpm sync:books       # Auto-discover & crawl all 13 TPIL4 + 71 FPIL verbatim pages
pnpm dev              # Start local Reader & Studio at http://127.0.0.1:5173
pnpm build:sites      # Build Hub (dist), TPIL4 (dist-tpil4), FPIL (dist-fpil), & MV3 Extension
```

### Verification Commands

```bash
pnpm test             # Vitest unit, schema (35 concepts / 140 scenes / 12 templates), & anchoring tests
pnpm check:lean       # Type-check all 294 embedded Lean 4 snippets with real `lean`
pnpm check:anchors    # Verify all 35 anchors resolve on the LIVE TPIL4 & FPIL websites (--local / --markdown supported)
pnpm test:e2e         # Playwright E2E tests (TPIL4 + FPIL full books, default-on QED64, playable templates, mobile, & live MV3 extension)
```

## Dual-URL CI/CD & Upstream Sync Pipeline

See [`docs/UPSTREAM-SYNC-PIPELINE.md`](docs/UPSTREAM-SYNC-PIPELINE.md) for the complete architecture and runbook:

- **Dual-URL Cloudflare Pages Deployments (`.github/workflows/ci-deploy.yml`)**:
  - Builds and deploys **dedicated TPIL4** (`tpil4-animated.pages.dev` / `pr-<N>.tpil4-animated.pages.dev`), **dedicated FPIL** (`fpil-animated.pages.dev` / `pr-<N>.fpil-animated.pages.dev`), and the **Hub** (`lean-animated-docs.pages.dev`).
  - Smoke-tests COOP/COEP, verbatim manifests (`13` / `71` pages), `/qed64?embed=1`, strict `/snapshots/init-only/index.json` (`["init"]` only), and `/qed64-embed` on every site.
- **Automated Upstream Book Sync & Drift Pipeline (`.github/workflows/upstream-sync.yml`)**:
  - Runs weekly (Mondays 09:00 UTC) and on manual dispatch: crawls live TPIL4 & FPIL Verso books, computes deterministic SHA-256 `treeHash` diffs, checks all anchors with a Markdown Drift Report, typechecks all 294 Lean snippets against Lean 4 stable, **auto-opens/updates a `chore/upstream-book-sync` PR** whenever upstream docs change, and files/updates a labeled `upstream-drift` Issue if any anchor or Lean snippet breaks.
