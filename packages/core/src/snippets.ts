import type { RunnableSnippetMeta } from "./schema.js";

/**
 * Collect every Lean code block target inside a Verso prose container in
 * deterministic document order. Shared across build scripts, the hosted web
 * reader, and the Chrome extension so positional keys (`block-0`, `block-1`, …)
 * never drift.
 */
export function collectLeanCodeTargets(root: ParentNode): HTMLElement[] {
  const targets: HTMLElement[] = [];
  root.querySelectorAll<HTMLElement>(".example").forEach((el) => {
    targets.push(el);
  });
  root.querySelectorAll<HTMLElement>("code.hl.lean.block").forEach((el) => {
    if (!el.closest(".example, .eval-steps, .hidden")) {
      targets.push(el);
    }
  });
  return targets;
}

/**
 * Compute all lookup keys for a target block (preferring Verso's explicit
 * `--verso-unique-*` id when present, with positional `block-${idx}` fallback).
 */
export function getSnippetCandidateKeys(
  blockEl: HTMLElement,
  idx: number
): string[] {
  const keys: string[] = [];
  const push = (k: string | null | undefined) => {
    if (k && !keys.includes(k)) keys.push(k);
  };
  if (blockEl.id) push(blockEl.id);
  const childWithId = blockEl.querySelector<HTMLElement>(
    "[id^='--verso-unique-']"
  );
  if (childWithId?.id) push(childWithId.id);
  const parentWithId = blockEl.closest<HTMLElement>("[id^='--verso-unique-']");
  if (parentWithId?.id) push(parentWithId.id);
  push(`block-${idx}`);
  return keys;
}

/**
 * Canonical storage key written by `scripts/build-book-snippets.ts`.
 */
export function getCanonicalSnippetKey(
  blockEl: HTMLElement,
  idx: number
): string {
  if (blockEl.id && blockEl.id.startsWith("--verso-unique-")) {
    return blockEl.id;
  }
  return `block-${idx}`;
}

/**
 * Look up a pre-verified runnable snippet and its metadata for a DOM code block.
 */
export function lookupSnippetEntry(
  blockEl: HTMLElement,
  idx: number,
  snippets: Record<string, string> | undefined,
  metaMap?: Record<string, RunnableSnippetMeta>
): { key: string; code: string | null; meta: RunnableSnippetMeta | null } {
  const candidates = getSnippetCandidateKeys(blockEl, idx);
  for (const key of candidates) {
    const meta = metaMap?.[key] ?? null;
    const rawCode = snippets?.[key];
    const code = rawCode && rawCode.trim().length > 0 ? rawCode.trim() : null;
    if (meta || code) {
      return { key, code, meta };
    }
  }
  return {
    key: getCanonicalSnippetKey(blockEl, idx),
    code: null,
    meta: null
  };
}

/**
 * Detect whether a Verso Lean code block intentionally demonstrates a compiler
 * error (marked via `.error`, `.has-info.error`, `.lean-output.error`, or an
 * immediately following `<pre class="... lean-output error">`).
 */
export function isErrorAnnotatedElement(blockEl: HTMLElement): boolean {
  if (
    blockEl.classList.contains("error") ||
    Boolean(blockEl.querySelector(".lean-output.error, .error, .has-info.error"))
  ) {
    return true;
  }
  const next = blockEl.nextElementSibling;
  if (
    next &&
    next.classList.contains("lean-output") &&
    next.classList.contains("error")
  ) {
    return true;
  }
  return false;
}

/**
 * Extract clean, multi-line Lean 4 source code from a Verso `.example` or
 * `code.hl.lean.block` DOM node.
 *
 * Crucially, `keepHidden` defaults to `true` because Verso (TPIL4) embeds
 * required setup declarations (`variable`, `structure`, `open Classical`, etc.)
 * inside `<div class="hidden"><code class="hl lean block">...</code></div>`
 * right inside each `.example` container!
 */
export function extractCleanLeanFromElement(
  blockEl: HTMLElement,
  opts: { keepHidden?: boolean } = {}
): string {
  const keepHidden = opts.keepHidden ?? true;
  const clone = blockEl.cloneNode(true) as HTMLElement;
  const removeSelectors = [
    ".hover-info",
    ".tactic-state",
    ".tactic-toggle",
    ".copy-button",
    ".lean-output",
    ".lad-prose-qed-btn",
    ".lad-ext-qed-btn"
  ];
  if (!keepHidden) {
    removeSelectors.push(".hidden");
  }
  for (const sel of removeSelectors) {
    clone.querySelectorAll(sel).forEach((el) => el.remove());
  }

  const childBlocks = Array.from(
    clone.querySelectorAll<HTMLElement>("code.hl.lean.block")
  );
  const raw =
    childBlocks.length > 0
      ? childBlocks
          .map((c) => (c.textContent ?? "").replace(/\u00a0/g, " ").trimEnd())
          .filter((t) => t.trim().length > 0)
          .join("\n")
      : (clone.textContent ?? "").replace(/\u00a0/g, " ");

  return raw.replace(/\n{3,}/g, "\n\n").trim();
}
