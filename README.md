# Lean Animated Docs

Interactive, multi-persona animated explanations for Lean 4's flagship tutorials:

- **Theorem Proving in Lean 4 (TPIL4)** — `https://leanprover.github.io/theorem_proving_in_lean4/` (Apache 2.0)
- **Functional Programming in Lean (FPIL)** — `https://lean-lang.org/functional_programming_in_lean/` (CC BY 4.0)

Every annotated paragraph offers **4 tailored visual lenses**:
- **New to Programming (`beginner`)** — everyday physical metaphors
- **OOP Developer (`oop`)** — translated from Java, C#, TypeScript, and Python
- **Functional Programmer (`fp`)** — compared with Haskell, OCaml, Scala, and Rust
- **Other Theorem Prover (`prover`)** — compared with Coq/Rocq, Agda, and Isabelle/HOL

## Architecture

Shared monorepo powering **both** a zero-install Hosted Interactive Reader / Animation Studio **and** a Chrome / Chromium Manifest V3 extension (running live on the official Verso pages without cross-origin iframe limitations):

- `packages/core` — Zod schemas, persona registry, 8 visual primitive types, 4-tier resilient Verso paragraph anchoring, and `.hl.lean` Tippy tooltip hover guard.
- `packages/player` — Interactive SVG + CSS motion player (`StagePlayer`, `CompanionStage`), 8 pedagogical visual templates (`typed-boxes`, `function-pipe`, `proof-board`, `curry-howard`, `mental-bridge`, `inductive-tree`, `monad-railway`, `universe-tower`), and Shadow-DOM-ready Vanilla CSS.
- `packages/content` — 12 flagship dense paragraphs × 4 personas (48 complete interactive animations) with embedded Lean 4 verification snippets.
- `apps/web` — Hosted Interactive Reader (synced Verso chapters with Apache 2.0 / CC BY 4.0 attribution), 4-persona Animation Studio with live JSON sandbox, and extension guide.
- `apps/extension` — Chrome MV3 extension injecting `✦` margin beacons + Shadow DOM docked right rail + native Chrome `sidePanel` sync directly on official TPIL4 & FPIL pages.

## Quick Start

```bash
pnpm install
pnpm sync:books       # Refresh flagship Verso chapter snapshots for the web reader
pnpm dev              # Start hosted Reader & Studio at http://127.0.0.1:5173
pnpm build            # Build all packages, apps/web, and apps/extension/dist (MV3)
```

### Verification Commands

```bash
pnpm test             # Vitest unit, schema, and anchoring tests
pnpm check:lean       # Type-check all embedded Lean 4 snippets with `lean`
pnpm check:anchors    # Verify every anchor resolves on the LIVE TPIL4 & FPIL websites
pnpm test:e2e         # Playwright E2E tests (desktop, mobile, + live Chrome MV3 extension)
```

### Loading the Chrome Extension

1. Run `pnpm build`.
2. Open `chrome://extensions`, enable **Developer mode**, and click **Load unpacked**.
3. Select `apps/extension/dist`.
4. Visit any flagship chapter on `leanprover.github.io/theorem_proving_in_lean4/` or `lean-lang.org/functional_programming_in_lean/`.

## CI/CD & Cloudflare Deployment

Configured in `.github/workflows/ci-deploy.yml`, `.github/workflows/anchor-monitor.yml`, and `apps/web/wrangler.jsonc` using repository secrets `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`:

- **Pull Requests (Testing & Preview)**: Runs `pnpm build`, `pnpm test`, `pnpm check:lean`, `pnpm check:anchors`, and `pnpm test:e2e`, deploys an isolated Cloudflare Worker Preview (`pr-<number>`), smoke-tests `/` and synced chapter JSON, and comments the live preview URL on the PR. Closing a PR automatically cleans up its preview.
- **Default Branch (`main` / `chore/env-setup`) & Manual Dispatch (Production)**: Runs the full test gate, deploys `apps/web/dist` to Cloudflare Workers Static Assets (`lean-animated-docs`), smoke-tests the live production URL, and uploads the built Chrome MV3 extension (`chrome-extension-mv3`) as a workflow artifact.
- **Weekly Anchor Monitor**: Verifies live TPIL4/FPIL paragraph anchors and Lean 4 snippet compilation every Monday.
