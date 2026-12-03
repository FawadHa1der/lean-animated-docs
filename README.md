# Lean Animated Docs

Complete, verbatim interactive editions of Lean 4's two flagship books — featuring a **default-on in-window QED64 Lean 4.36 Core editor** (0 MB Mathlib, ~0.3 GiB RAM) alongside **260 fun, ultra-intuitive multi-persona animations & interactive labs** anchored specifically to dense, conceptual paragraphs across both books:

- **Theorem Proving in Lean 4 (TPIL4)** — Dedicated site: `https://tpil4-animated.pages.dev` · All **13 verbatim pages** (113 searchable sections · 32 dense-concept animations × 4 lenses) from `https://leanprover.github.io/theorem_proving_in_lean4/` (Apache 2.0)
- **Functional Programming in Lean (FPIL)** — Dedicated site: `https://fpil-animated.pages.dev` · All **71 verbatim pages** (391 searchable sections · 33 dense-concept animations × 4 lenses) from `https://lean-lang.org/functional_programming_in_lean/` (CC BY 4.0)
- **Unified Hub & Animation Studio** — `https://lean-animated-docs.pages.dev`

Every annotated dense concept offers **4 tailored visual lenses**:
- **New to Programming (`beginner`)** — tactile everyday metaphors (Shape Sorter, Dependent Type Dial, Rewrite Microscope, Lock & Key Vaults, Magic Wall Sockets, Infinite Domino Chains, Memory & Transformer Labs, Railway Switches)
- **OOP Developer (`oop`)** — translated from Java, C#, TypeScript, Rust, and Python
- **Functional Programmer (`fp`)** — compared with Haskell, OCaml, Scala, and Elm
- **Other Theorem Prover (`prover`)** — compared with Coq/Rocq, Agda, and Isabelle/HOL

## Architecture

- `packages/core` — Zod schemas for all **15 visual primitives**, full-book manifest & search types, persona registry, 4-tier resilient Verso paragraph anchoring, shared `.hl.lean` snippet extraction (`keepHidden: true`, Tippy tooltip stripping, error-demo classification), and `runnableSnippets` / `snippetMeta` types.
- `packages/player` — Interactive SVG + CSS motion player (`StagePlayer`, `CompanionStage`) with **15 templates** including **7 playable interactive primitives** (`shape-sorter`, `lock-and-key`, `adapter-socket`, `domino-chain`, `dependent-dial`, `rewrite-lens`, and `memory-lab` covering Perceus `RC = 1` in-place mutation, contiguous `Array` vs linked `List` memory, and `StateT`/`ExceptT` stack-order rollback), plus clickable inputs on `function-pipe` and live detour switches on `monad-railway`.
- `packages/content` — **65 anchored concepts × 4 personas = 260 interactive animations** covering every chapter, interlude, and notorious dense paragraph across TPIL4 and FPIL, backed by **534 embedded Lean 4 snippets** verified by real `lean`.
- `apps/web` — Calm, decluttered official-Verso layout (collapsible nested TOC sidebar, instant full-book search `/`, bundled offline KaTeX math, interactive `.tactic-toggle` proof states, Prev/Next pagination, **1,356 strictly Lean 4.36 verified QED64 book snippets** across TPIL4 (`552/552` compilable blocks) & FPIL (`804` verified blocks with auto-included setup context + `172` labeled `∎ Inspect error` demos across both books)), clean 2-tab side switch (**`∎ QED64 Editor`** default | **`✦ Animations (N)`**) with drag-to-resize, plus dual-site build targets (`VITE_BOOK_SITE=tpil4 | fpil | all`).
- `apps/extension` — Chrome MV3 extension injecting `✦` margin beacons, `∎ Try in QED64` / `∎ Inspect error` buttons across all 84 official pages, Shadow DOM docked rail, and COOP/COEP Chrome `sidePanel` hosting QED64.

## Quick Start

```bash
pnpm install
pnpm sync:books         # Auto-discover & crawl all 13 TPIL4 + 71 FPIL verbatim pages
pnpm build:book-snippets # Resolve prerequisite context & verify all book snippets with Lean 4.36 (init-only)
pnpm dev                # Start local Reader & Studio at http://127.0.0.1:5173
pnpm build:sites        # Build Hub (dist), TPIL4 (dist-tpil4), FPIL (dist-fpil), & MV3 Extension
```

### Verification Commands

```bash
pnpm test                # Vitest unit, schema (65 concepts / 260 scenes / 15 templates), snippet & anchoring tests
pnpm check:lean          # Type-check all 534 embedded animation Lean 4 snippets with real `lean`
pnpm check:book-snippets # Type-check all 1,356 verified TPIL4 + FPIL QED64 book snippets (zero external imports)
pnpm check:anchors       # Verify all 65 anchors resolve verbatim on TPIL4 & FPIL (--local / --strict / --markdown)
pnpm test:e2e            # Playwright E2E tests (decluttered 2-tab UI, TPIL4 + FPIL, default-on QED64, playable templates, mobile, & live MV3 extension)
```

## Dual-URL CI/CD & Upstream Sync Pipeline

See [`docs/UPSTREAM-SYNC-PIPELINE.md`](docs/UPSTREAM-SYNC-PIPELINE.md) for the complete architecture and runbook:

- **Dual-URL Cloudflare Pages Deployments (`.github/workflows/ci-deploy.yml`)**:
  - Builds and deploys **dedicated TPIL4** (`tpil4-animated.pages.dev` / `pr-<N>.tpil4-animated.pages.dev`), **dedicated FPIL** (`fpil-animated.pages.dev` / `pr-<N>.fpil-animated.pages.dev`), and the **Hub** (`lean-animated-docs.pages.dev`).
  - Smoke-tests COOP/COEP, verbatim manifests (`13` / `71` pages), `/qed64?embed=1`, strict `/snapshots/init-only/index.json` (`["init"]` only), and `/qed64-embed` on every site.
- **Automated Upstream Book Sync & Drift Pipeline (`.github/workflows/upstream-sync.yml`)**:
  - Runs weekly (Mondays 09:00 UTC) and on manual dispatch: crawls live TPIL4 & FPIL Verso books, rebuilds & verifies standalone QED64 snippets (`pnpm build:book-snippets` + `pnpm check:book-snippets`), computes deterministic SHA-256 `treeHash` diffs, checks all 65 anchors with a Markdown Drift Report, typechecks all 534 animation Lean snippets against Lean 4 stable, **auto-opens/updates a `chore/upstream-book-sync` PR** whenever upstream docs change, and files/updates a labeled `upstream-drift` Issue if any anchor or Lean snippet breaks.
