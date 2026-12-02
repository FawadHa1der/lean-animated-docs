# Upstream `FawadHa1der/QED64` v1.1 Side-Window Recommendations

`lean-animated-docs` already runs QED64 today inside a docked, drag-to-resize side window in **strict Lean Core (`init`-only, 0 MB Mathlib)** mode using QED64's existing v1 contract (`?embed=1&snapshots=snapshots/init-only` + same-origin proxy + `/qed64-embed` bridge for Chrome MV3 Side Panel).

The small, additive, backwards-compatible **v1.1** changes below in [`FawadHa1der/QED64`](https://github.com/FawadHa1der/QED64) remove the remaining friction (double header bar, forced light theme, rigid internal split, Mathlib boot copy, and needing a proxy wrapper for cross-origin / official docs embedding):

## 1. Compact Side-Window Embed Parameters (`lib/params.ts`, `frontend/src/main.ts`, `frontend/index.html`)

All additive under `?embed=1` (matching `docs/EMBEDDING.md` §1 & §5):

- **`?chrome=minimal`**: Hides QED64's top `#bar` (`body.minimal-chrome #bar { display: none; }`) when the host documentation app renders its own status bar, giving ~40px more vertical editor space.
- **`?theme=light|dark|auto` + `api.setTheme("light" | "dark")`**:
  - Currently `frontend/src/main.ts` locks `?embed=1` to `"workbench.colorTheme": "Visual Studio Light"`.
  - Expose `capabilities.theme = true` and `api.setTheme(mode)` calling `leanMonaco.updateVSCodeOptions({ "workbench.colorTheme": mode === "dark" ? "Visual Studio Dark" : "Visual Studio Light" })`.
  - `lean-animated-docs` (`apps/web/src/Qed64SideView.tsx`) already feature-detects `api.capabilities?.theme && api.setTheme` and will sync automatically.
- **`?layout=stack|split|auto` + `?splitter=1`**:
  - Already planned for v1.1 in `docs/EMBEDDING.md` §5.
  - Allows narrow side windows (`420px–720px`) to stack Editor above InfoView with an interactive horizontal drag splitter (`flex-direction: column`, `row-resize`) instead of locking a fixed 55%/45% horizontal split.
- **`?noWiden=1` (or `?env=init`)**:
  - Skips installing `selfWiden` (`frontend/src/self-widen.ts`) and skips fetching `/profiles/mathlib-essential.manifest.json` in `frontend/src/import-completion.ts` when only Lean Core (`init`) is loaded.
- **Snapshot-aware `#bootcard` copy (`frontend/index.html` / `frontend/src/main.ts`)**:
  - When the resolved snapshot index has no `mathlib` entry (or `chooseSnapshots` selects only `["init"]`), display accurate copy (*"Loading Lean 4 runtime · ~137 MB first visit · ~0.3 GiB memory"*) rather than *"Loading Lean 4 + Mathlib · 460 MB · 2.5 GB"*.

## 2. Direct Cross-Origin Embedding (`infra/edge-worker.js`, `infra/worker.js`, `frontend/src/page-api.ts`)

Enables embedding `https://qed64.fawadworkaddress.workers.dev/?embed=1` directly inside the Chrome Extension Side Panel or an in-page docked rail on `lean-lang.org` without needing `lean-animated-docs`'s `/qed64-embed` proxy wrapper:

- **`Document-Isolation-Policy: isolate-and-require-corp`**: Isolates QED64 out-of-process in Chrome/Edge 137+ **even when the parent documentation site (`lean-lang.org` / `leanprover.github.io`) does not send COOP/COEP headers**.
- **`Cross-Origin-Resource-Policy: cross-origin`** (on HTML shell / allowlisted embed route) + **`Content-Security-Policy: frame-ancestors ...`** allowlist (per `docs/EMBEDDING.md` §5).
- **`postMessage` Frame API (`capabilities.postMessage = true`)**: Already reserved in `frontend/src/page-api.ts` — bridges `setDocument`, `setTheme`, `status`, `boot`, and `diagnostics` over `window.postMessage` gated by `/embed-config.json` origin allowlist.

## 3. Faster First-Visit Download (Already Supported by QED64 Workers)

- `QED64`'s `lean.worker.js` already supports **`org.lean-browser64.runtime/v2`** gzipped runtime chunks (`EMBED_API_REVISION` `1.1.0`). Publishing gzipped runtime chunks cuts the Lean 4.36 runtime download from `109.5 MB` to ~`35–45 MB` (~`65–75 MB` total first visit for Lean Core + `init` snapshot!).
- *(Optional)* If future chapters need `Std.*` or `Lean.*` without Mathlib, bake a standalone `lean-core` snapshot (`Init + Std + Lean`, 668 modules vs Mathlib's 4,526) using `pipeline/snapshot/bake-snapshot.mjs`.
