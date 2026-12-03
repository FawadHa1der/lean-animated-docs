import fs from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";
import {
  chromium,
  type Browser,
  type BrowserContext,
  type Locator,
  type Page,
} from "playwright-core";
import { withTempDir } from "./cli-helper.js";
import {
  DESKTOP_VIEWPORT,
  PERSONA_IDS,
  readSyncedPageJson,
} from "./contracts.js";
import type {
  BookId,
  ExtensionSession,
  FailedRequestRecord,
  PageSessionOptions,
  PersonaId,
  StudioCatalogEntry,
  StudioStepSpec,
  StudioVariantSpec,
  TemplateId,
  TrackedPageSession,
} from "./types.js";

export const INJECTED_PROSE_SELECTORS =
  ".lad-beacon, .lad-beacon-btn, [data-testid^='lad-beacon-'], .lad-ext-beacon, .lad-prose-qed-btn, .lad-ext-qed-btn, .lad-inline-mobile-slot";

export interface VerbatimProseSnapshot {
  fullText: string;
  paragraphs: string[];
  codeBlocks: string[];
}

export function findChromiumExecutable(): string {
  const candidates: string[] = [];
  if (process.env.CHROME_PATH) {
    candidates.push(process.env.CHROME_PATH);
  }

  const msPlaywrightDir = "/opt/ms-playwright";
  if (fs.existsSync(msPlaywrightDir)) {
    const entries = fs
      .readdirSync(msPlaywrightDir)
      .filter((name) => name.startsWith("chromium-"))
      .sort()
      .reverse();
    for (const entry of entries) {
      candidates.push(
        path.join(msPlaywrightDir, entry, "chrome-linux64", "chrome"),
      );
      candidates.push(
        path.join(msPlaywrightDir, entry, "chrome-linux", "chrome"),
      );
    }
  }

  try {
    const pwExec = chromium.executablePath();
    if (pwExec) candidates.push(pwExec);
  } catch {
    // Playwright default path unavailable.
  }

  candidates.push(
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  );

  for (const candidate of candidates) {
    if (candidate && fs.existsSync(candidate)) {
      return candidate;
    }
  }

  throw new Error(
    `Could not locate Chromium executable. Checked: ${candidates.join(", ")}`,
  );
}

function isUpstreamQed64Noise(message: string): boolean {
  return (
    message.includes("$onExtensionActivationError") &&
    message.includes("/assets/")
  );
}

export class BrowserManager {
  private static readonly MAX_CONTEXTS_PER_BROWSER = 15;
  private browserPromise: Promise<Browser> | null = null;
  private browserGeneration = 0;
  private contextsSinceLaunch = 0;
  private activeContexts = 0;
  private needsRecycle = false;
  private lifecycleLock: Promise<void> = Promise.resolve();

  private async runSerialized<R>(fn: () => Promise<R>): Promise<R> {
    const prev = this.lifecycleLock;
    let release!: () => void;
    this.lifecycleLock = new Promise<void>((resolve) => {
      release = resolve;
    });
    await prev;
    try {
      return await fn();
    } finally {
      release();
    }
  }

  private async closeUnlocked(): Promise<void> {
    const pending = this.browserPromise;
    this.browserPromise = null;
    this.browserGeneration += 1;
    this.activeContexts = 0;
    this.contextsSinceLaunch = 0;
    this.needsRecycle = false;
    if (!pending) return;
    try {
      const browser = await pending;
      if (browser.isConnected()) {
        await browser.close().catch(() => undefined);
      }
    } catch {
      // Ignore launch rejection or already-closed browser during teardown.
    }
  }

  private async acquireBrowserLease(): Promise<{
    browser: Browser;
    generation: number;
  }> {
    return await this.runSerialized(async () => {
      if (
        this.browserPromise &&
        this.activeContexts === 0 &&
        (this.needsRecycle ||
          this.contextsSinceLaunch >= BrowserManager.MAX_CONTEXTS_PER_BROWSER)
      ) {
        await this.closeUnlocked();
      }

      if (this.browserPromise) {
        try {
          const existing = await this.browserPromise;
          if (existing.isConnected()) {
            this.activeContexts += 1;
            this.contextsSinceLaunch += 1;
            return { browser: existing, generation: this.browserGeneration };
          }
        } catch {
          // Previous launch rejected; clear cache and retry below.
        }
        await this.closeUnlocked();
      }

      const executablePath = findChromiumExecutable();
      const launchPromise = chromium.launch({
        executablePath,
        headless: true,
        args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"],
      });
      this.browserPromise = launchPromise;
      try {
        const browser = await launchPromise;
        this.browserGeneration += 1;
        this.activeContexts = 1;
        this.contextsSinceLaunch = 1;
        this.needsRecycle = false;
        return { browser, generation: this.browserGeneration };
      } catch (err) {
        if (this.browserPromise === launchPromise) {
          this.browserPromise = null;
        }
        this.activeContexts = 0;
        this.contextsSinceLaunch = 0;
        this.needsRecycle = false;
        throw err;
      }
    });
  }

  private async releaseBrowserLease(
    generation: number,
    browser: Browser,
    crashed: boolean,
  ): Promise<void> {
    await this.runSerialized(async () => {
      if (generation !== this.browserGeneration) {
        return;
      }
      if (crashed || !browser.isConnected()) {
        this.needsRecycle = true;
      }
      this.activeContexts = Math.max(0, this.activeContexts - 1);
      if (this.needsRecycle && this.activeContexts === 0) {
        await this.closeUnlocked();
      }
    });
  }

  async withPage<T>(
    baseUrl: string,
    options: PageSessionOptions,
    fn: (session: TrackedPageSession) => Promise<T>,
  ): Promise<T> {
    const { browser, generation } = await this.acquireBrowserLease();
    const viewport = options.viewport ?? DESKTOP_VIEWPORT;
    const deviceScaleFactor = options.deviceScaleFactor ?? 1;
    const ignoreUpstreamNoise = options.ignoreUpstreamQed64Noise ?? true;
    let pageCrashed = false;

    try {
      const context = await browser.newContext({
        viewport,
        deviceScaleFactor,
        colorScheme: options.colorScheme,
        reducedMotion: options.reducedMotion,
      });

      try {
        if (options.initialLocalStorage) {
          const initialEntries = Object.entries(options.initialLocalStorage);
          await context.addInitScript((entries: [string, string][]) => {
            try {
              if (window.sessionStorage.getItem("__lad_e2e_ls_seeded__") === "1") {
                return;
              }
              for (const [k, v] of entries) {
                window.localStorage.setItem(k, v);
              }
              window.sessionStorage.setItem("__lad_e2e_ls_seeded__", "1");
            } catch {
              // Ignore opaque/sandboxed frames that disallow Web Storage access.
            }
          }, initialEntries);
        }

        const page = await context.newPage();
        page.on("crash", () => {
          pageCrashed = true;
        });
        const baseOrigin = new URL(baseUrl).origin;
        const consoleErrors: string[] = [];
        const pageErrors: string[] = [];
        const sameOriginFailedRequests: FailedRequestRecord[] = [];
        const mathlibRequests: string[] = [];

        page.on("console", (msg) => {
          if (msg.type() !== "error") return;
          const text = msg.text();
          if (ignoreUpstreamNoise && isUpstreamQed64Noise(text)) return;
          consoleErrors.push(text);
        });

        page.on("pageerror", (err) => {
          const text = err.stack ?? err.message;
          if (ignoreUpstreamNoise && isUpstreamQed64Noise(text)) return;
          pageErrors.push(text);
        });

        page.on("response", (response) => {
          const url = response.url();
          const status = response.status();
          if (status < 400) return;
          try {
            if (new URL(url).origin === baseOrigin) {
              sameOriginFailedRequests.push({
                url,
                status,
                method: response.request().method(),
              });
            }
          } catch {
            // Non-HTTP URL.
          }
        });

        page.on("request", (request) => {
          const url = request.url();
          if (/mathlib/i.test(url) && url.includes(".snapz")) {
            mathlibRequests.push(url);
          }
        });

        const session: TrackedPageSession = {
          page,
          context,
          baseUrl,
          consoleErrors,
          pageErrors,
          sameOriginFailedRequests,
          mathlibRequests,
          async goto(
            relativeUrl: string,
            waitUntil: "load" | "domcontentloaded" | "networkidle" = "domcontentloaded",
          ): Promise<void> {
            const target = relativeUrl.startsWith("http://") || relativeUrl.startsWith("https://")
              ? relativeUrl
              : new URL(relativeUrl, baseUrl).toString();
            await page.goto(target, { waitUntil, timeout: 30_000 });
          },
          resetErrors(): void {
            consoleErrors.length = 0;
            pageErrors.length = 0;
            sameOriginFailedRequests.length = 0;
            mathlibRequests.length = 0;
          },
          assertZeroErrors(label?: string): void {
            const prefix = label ? `[${label}] ` : "";
            const problems: string[] = [];
            if (consoleErrors.length > 0) {
              problems.push(`console.error(${consoleErrors.length}): ${consoleErrors.slice(0, 3).join(" | ")}`);
            }
            if (pageErrors.length > 0) {
              problems.push(`pageerror(${pageErrors.length}): ${pageErrors.slice(0, 3).join(" | ")}`);
            }
            if (sameOriginFailedRequests.length > 0) {
              const summary = sameOriginFailedRequests
                .slice(0, 5)
                .map((r) => `${r.method} ${r.status} ${r.url}`)
                .join(" | ");
              problems.push(
                `same-origin HTTP >= 400 (${sameOriginFailedRequests.length}): ${summary}`,
              );
            }
            if (problems.length > 0) {
              throw new Error(`${prefix}${problems.join("; ")}`);
            }
          },
          assertZeroMathlibRequests(label?: string): void {
            if (mathlibRequests.length > 0) {
              const prefix = label ? `[${label}] ` : "";
              throw new Error(
                `${prefix}Unexpected Mathlib .snapz request(s): ${mathlibRequests.join(", ")}`,
              );
            }
          },
        };

        return await fn(session);
      } finally {
        await context.close().catch(() => undefined);
      }
    } finally {
      await this.releaseBrowserLease(generation, browser, pageCrashed);
    }
  }

  async close(): Promise<void> {
    await this.runSerialized(() => this.closeUnlocked());
  }
}

const SIDEPANEL_EMBED_STUB_HTML = [
  "<!doctype html>",
  '<html lang="en">',
  "<head>",
  '  <meta charset="utf-8">',
  "  <title>QED64 Embed Stub</title>",
  "</head>",
  '<body><div data-testid="sp-embed-stub">QED64 Embed Stub (init)</div></body>',
  "</html>",
].join("\n");

export async function withExtensionContext<T>(
  repoRoot: string,
  fn: (ext: ExtensionSession) => Promise<T>,
): Promise<T> {
  const extDir = path.join(repoRoot, "apps/extension/dist");
  if (!fs.existsSync(path.join(extDir, "manifest.json"))) {
    throw new Error(`Built MV3 extension manifest not found at ${extDir}`);
  }
  const executablePath = findChromiumExecutable();

  return await withTempDir("lad-e2e-ext-profile-", async (profileDir) => {
    const context: BrowserContext = await chromium.launchPersistentContext(
      profileDir,
      {
        executablePath,
        headless: false,
        args: [
          "--headless=new",
          "--no-sandbox",
          "--disable-gpu",
          "--disable-dev-shm-usage",
          `--disable-extensions-except=${extDir}`,
          `--load-extension=${extDir}`,
        ],
      },
    );

    try {
      let sw = context.serviceWorkers()[0];
      if (!sw) {
        sw = await context.waitForEvent("serviceworker", { timeout: 15_000 });
      }
      const extId = new URL(sw.url()).hostname;
      if (!extId) {
        throw new Error(`Could not resolve extension ID from service worker URL: ${sw.url()}`);
      }

      const sidepanelUrl = `chrome-extension://${extId}/sidepanel.html`;
      const popupUrl = `chrome-extension://${extId}/popup.html`;

      const session: ExtensionSession = {
        context,
        extId,
        sidepanelUrl,
        popupUrl,
        async openSidepanel(options?: { stubEmbed?: boolean }): Promise<Page> {
          const page = await context.newPage();
          if (options?.stubEmbed !== false) {
            await page.route(
              "**://lean-animated-docs.pages.dev/qed64-embed*",
              async (route) => {
                await route.fulfill({
                  status: 200,
                  contentType: "text/html; charset=utf-8",
                  headers: {
                    "Cross-Origin-Opener-Policy": "same-origin",
                    "Cross-Origin-Embedder-Policy": "require-corp",
                    "Cross-Origin-Resource-Policy": "cross-origin",
                    "Document-Isolation-Policy": "isolate-and-require-corp",
                  },
                  body: SIDEPANEL_EMBED_STUB_HTML,
                });
              },
            );
          }
          await page.goto(sidepanelUrl, {
            waitUntil: "domcontentloaded",
            timeout: 20_000,
          });
          await page.waitForSelector("[data-testid='sp-tab-qed64']", {
            timeout: 15_000,
          });
          return page;
        },
      };

      return await fn(session);
    } finally {
      await context.close();
    }
  });
}

function normalizeProseText(raw: string | null | undefined): string {
  return (raw ?? "").replace(/\s+/g, " ").trim();
}

export function extractVerbatimProseFromHtml(
  mainHtml: string,
): VerbatimProseSnapshot {
  const dom = new JSDOM(`<div id="root">${mainHtml}</div>`);
  const doc = dom.window.document;
  const root = doc.getElementById("root");
  if (!root) {
    return { fullText: "", paragraphs: [], codeBlocks: [] };
  }

  for (const el of root.querySelectorAll(INJECTED_PROSE_SELECTORS)) {
    el.remove();
  }
  for (const katexEl of root.querySelectorAll(".katex")) {
    const ann = katexEl.querySelector('annotation[encoding="application/x-tex"]');
    katexEl.replaceWith(
      doc.createTextNode(
        (ann?.textContent?.trim() ? ann.textContent : katexEl.textContent) ?? "",
      ),
    );
  }

  return {
    fullText: normalizeProseText(root.textContent),
    paragraphs: Array.from(root.querySelectorAll("p")).map((p) =>
      normalizeProseText(p.textContent),
    ),
    codeBlocks: Array.from(
      root.querySelectorAll("pre, code.hl.lean.block"),
    ).map((c) => normalizeProseText(c.textContent)),
  };
}

export async function extractRenderedVersoProse(
  page: Page,
): Promise<VerbatimProseSnapshot> {
  return await page.evaluate((stripSelector: string) => {
    const versoProse = document.querySelector("div.verso-prose");
    if (!versoProse) {
      throw new Error("div.verso-prose container not found in DOM");
    }
    const clone = versoProse.cloneNode(true) as Element;
    for (const el of clone.querySelectorAll(stripSelector)) {
      el.remove();
    }
    for (const katexEl of clone.querySelectorAll(".katex")) {
      const ann = katexEl.querySelector(
        'annotation[encoding="application/x-tex"]',
      );
      katexEl.replaceWith(
        document.createTextNode(
          (ann?.textContent?.trim() ? ann.textContent : katexEl.textContent) ?? "",
        ),
      );
    }
    return {
      fullText: (clone.textContent ?? "").replace(/\s+/g, " ").trim(),
      paragraphs: Array.from(clone.querySelectorAll("p")).map((p) =>
        (p.textContent ?? "").replace(/\s+/g, " ").trim(),
      ),
      codeBlocks: Array.from(
        clone.querySelectorAll("pre, code.hl.lean.block"),
      ).map((c) => (c.textContent ?? "").replace(/\s+/g, " ").trim()),
    };
  }, INJECTED_PROSE_SELECTORS);
}

export async function waitForVersoProseReady(
  page: Page,
  timeoutMs = 20_000,
): Promise<void> {
  await page.waitForFunction(
    () => {
      const el = document.querySelector("div.verso-prose");
      if (!el) return false;
      const text = (el.textContent ?? "").trim();
      return text.length > 20;
    },
    undefined,
    { timeout: timeoutMs },
  );
}

export async function waitForBeaconsSettled(
  page: Page,
  timeoutMs = 1_500,
): Promise<number> {
  await waitForVersoProseReady(page);
  try {
    await page.waitForSelector("[data-testid^='lad-beacon-']", {
      timeout: timeoutMs,
    });
  } catch {
    // Allow brief React effect flush when page genuinely has 0 beacons.
    await page.waitForTimeout(150);
  }
  return await page.locator("[data-testid^='lad-beacon-']").count();
}

export async function pauseStagePlayerIfPlaying(
  page: Page,
  scope?: Locator,
): Promise<void> {
  const root = scope ?? page.locator("[data-testid='lad-stage-player']").first();
  const playPause = root.locator("[data-testid='lad-play-pause']");
  await playPause.waitFor({ state: "visible", timeout: 10_000 });
  const text = (await playPause.innerText()).trim();
  const aria = (await playPause.getAttribute("aria-label")) ?? "";
  if (text === "Pause" || /pause/i.test(aria)) {
    await playPause.click();
    await page.waitForFunction(
      (el) => {
        if (!el) return false;
        const t = (el.textContent ?? "").trim();
        const a = el.getAttribute("aria-label") ?? "";
        return t === "Play" || /play/i.test(a);
      },
      await playPause.elementHandle(),
      { timeout: 5_000 },
    );
  }
}

export async function ensureStagePlayerPlaying(
  page: Page,
  scope?: Locator,
): Promise<void> {
  const root = scope ?? page.locator("[data-testid='lad-stage-player']").first();
  const playPause = root.locator("[data-testid='lad-play-pause']");
  await playPause.waitFor({ state: "visible", timeout: 10_000 });
  const text = (await playPause.innerText()).trim();
  const aria = (await playPause.getAttribute("aria-label")) ?? "";
  if (text === "Play" || /play/i.test(aria)) {
    await playPause.click();
    await page.waitForFunction(
      (el) => {
        if (!el) return false;
        const t = (el.textContent ?? "").trim();
        const a = el.getAttribute("aria-label") ?? "";
        return t === "Pause" || /pause/i.test(a);
      },
      await playPause.elementHandle(),
      { timeout: 5_000 },
    );
  }
}

export async function stepStagePlayerToIndex(
  page: Page,
  targetIndex: number,
  scope?: Locator,
): Promise<void> {
  const root = scope ?? page.locator("[data-testid='lad-stage-player']").first();
  await pauseStagePlayerIfPlaying(page, root);
  const dots = root.locator(".lad-step-dot");
  const dotCount = await dots.count();
  if (dotCount > targetIndex) {
    await dots.nth(targetIndex).click();
  } else {
    for (let i = 0; i < targetIndex; i++) {
      await root.locator("[data-testid='lad-next-step']").click();
    }
  }
  await page.waitForFunction(
    ({ expectedPrefix, rootEl }) => {
      if (!rootEl) return false;
      const counter = rootEl.querySelector(".lad-step-counter");
      return (counter?.textContent ?? "").trim().startsWith(expectedPrefix);
    },
    {
      expectedPrefix: `Step ${targetIndex + 1}/`,
      rootEl: await root.elementHandle(),
    },
    { timeout: 5_000 },
  );
}

export async function openStudio(
  page: Page,
  baseUrl: string,
  opts: { id?: string; persona?: PersonaId } = {},
): Promise<void> {
  const url = new URL("/", baseUrl);
  url.searchParams.set("view", "studio");
  if (opts.id) url.searchParams.set("id", opts.id);
  if (opts.persona) url.searchParams.set("persona", opts.persona);
  await page.goto(url.toString(), {
    waitUntil: "domcontentloaded",
    timeout: 30_000,
  });
  await page.waitForSelector("button.studio-item", { timeout: 15_000 });
  await page.waitForSelector("[data-testid='lad-stage-player']", {
    timeout: 15_000,
  });
}

export function getStudioSearchInput(page: Page): Locator {
  return page
    .locator(
      '[data-testid="studio-search-input"], main input[type="search"], main input[type="text"], main input[placeholder*="search" i], main input[aria-label*="search" i]',
    )
    .first();
}

export function getStudioTemplateFilter(page: Page): Locator {
  return page
    .locator(
      '[data-testid="studio-template-filter"], main select[aria-label*="template" i], main select',
    )
    .first();
}

export function getStudioJsonEditor(page: Page): Locator {
  return page.locator("textarea.json-editor").first();
}

export async function getStudioJsonStatusText(page: Page): Promise<string> {
  const statusSpan = page
    .locator(".ext-card", { has: page.locator("textarea.json-editor") })
    .locator("div")
    .first()
    .locator("span")
    .first();
  await statusSpan.waitFor({ state: "visible", timeout: 10_000 });
  return (await statusSpan.innerText()).trim();
}

export async function applyStudioJson(
  page: Page,
  jsonText: string,
): Promise<string> {
  const editor = getStudioJsonEditor(page);
  if (!(await editor.isVisible())) {
    await page.locator("[data-testid='studio-json-btn']").click();
    await editor.waitFor({ state: "visible", timeout: 10_000 });
  }
  await editor.fill(jsonText);
  return await getStudioJsonStatusText(page);
}

function parseCatalogEntry(raw: Record<string, unknown>): StudioCatalogEntry {
  const anchor = (raw.anchor ?? {}) as Record<string, unknown>;
  const rawVariants = (raw.variants ?? {}) as Record<string, unknown>;
  const variants: Partial<Record<PersonaId, StudioVariantSpec>> = {};
  for (const persona of PERSONA_IDS) {
    const v = rawVariants[persona];
    if (v && typeof v === "object") {
      variants[persona] = v as StudioVariantSpec;
    }
  }
  const book: BookId = anchor.book === "fpil" ? "fpil" : "tpil4";
  const defaultPersona: PersonaId = PERSONA_IDS.includes(
    raw.defaultPersona as PersonaId,
  )
    ? (raw.defaultPersona as PersonaId)
    : "beginner";

  return {
    id: String(raw.id ?? ""),
    conceptTag: String(raw.conceptTag ?? ""),
    summary: String(raw.summary ?? ""),
    defaultPersona,
    book,
    pagePath: String(anchor.pagePath ?? ""),
    sectionId:
      typeof anchor.sectionId === "string" ? anchor.sectionId : undefined,
    variants,
    raw,
  };
}

export async function discoverStudioCatalog(
  page: Page,
  baseUrl: string,
): Promise<StudioCatalogEntry[]> {
  await openStudio(page, baseUrl);

  // Ensure "Both Books" filter is active on Hub if present.
  const bothBooksBtn = page
    .locator("button", { hasText: /^Both Books/ })
    .first();
  if ((await bothBooksBtn.count()) > 0 && (await bothBooksBtn.isVisible())) {
    await bothBooksBtn.click();
  }

  const editor = getStudioJsonEditor(page);
  if (!(await editor.isVisible())) {
    await page.locator("[data-testid='studio-json-btn']").click();
    await editor.waitFor({ state: "visible", timeout: 10_000 });
  }

  const items = page.locator("button.studio-item");
  const total = await items.count();
  if (total === 0) {
    throw new Error("Studio catalog discovery found 0 button.studio-item entries");
  }

  const entries: StudioCatalogEntry[] = [];
  const seenIds = new Set<string>();
  let prevId = "";

  for (let i = 0; i < total; i++) {
    const item = items.nth(i);
    const isAlreadyCurrent = (await item.getAttribute("aria-current")) === "true";
    if (!isAlreadyCurrent) {
      await item.click();
      await page.waitForFunction(
        ({ prev, idx }) => {
          const btns = document.querySelectorAll("button.studio-item");
          const btn = btns[idx];
          if (!btn || btn.getAttribute("aria-current") !== "true") {
            return false;
          }
          const ta = document.querySelector(
            "textarea.json-editor",
          ) as HTMLTextAreaElement | null;
          if (!ta || !ta.value) return false;
          try {
            const parsed = JSON.parse(ta.value) as { id?: string };
            return Boolean(parsed.id) && parsed.id !== prev;
          } catch {
            return false;
          }
        },
        { prev: prevId, idx: i },
        { timeout: 10_000 },
      );
    }

    if (!(await editor.isVisible())) {
      await page.locator("[data-testid='studio-json-btn']").click();
      await editor.waitFor({ state: "visible", timeout: 10_000 });
    }

    const rawText = await editor.inputValue();
    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    const entry = parseCatalogEntry(parsed);
    if (!entry.id) {
      throw new Error(`Studio item #${i} produced JSON without an id`);
    }
    if (!seenIds.has(entry.id)) {
      seenIds.add(entry.id);
      entries.push(entry);
    }
    prevId = entry.id;
  }

  return entries;
}

export interface ShippedTemplateMatch {
  entry: StudioCatalogEntry;
  persona: PersonaId;
  stepIndex: number;
  step: StudioStepSpec;
}

export interface FindTemplateOptions {
  preferredIds?: readonly string[];
  persona?: PersonaId;
  predicate?: (step: StudioStepSpec, entry: StudioCatalogEntry, persona: PersonaId) => boolean;
}

export function findShippedTemplateStep(
  catalog: readonly StudioCatalogEntry[],
  template: TemplateId,
  options: FindTemplateOptions = {},
): ShippedTemplateMatch | null {
  const orderedEntries = options.preferredIds?.length
    ? [
        ...options.preferredIds
          .map((id) => catalog.find((e) => e.id === id))
          .filter((e): e is StudioCatalogEntry => Boolean(e)),
        ...catalog.filter((e) => !options.preferredIds!.includes(e.id)),
      ]
    : catalog;

  const personasToScan: readonly PersonaId[] = options.persona
    ? [options.persona]
    : PERSONA_IDS;

  for (const entry of orderedEntries) {
    for (const persona of personasToScan) {
      const variant = entry.variants[persona];
      if (!variant?.steps) continue;
      for (let stepIndex = 0; stepIndex < variant.steps.length; stepIndex++) {
        const step = variant.steps[stepIndex];
        if (!step || step.visual?.template !== template) continue;
        if (options.predicate && !options.predicate(step, entry, persona)) {
          continue;
        }
        return { entry, persona, stepIndex, step };
      }
    }
  }
  return null;
}

export async function fulfillOfficialBookPageFromLocal(
  page: Page,
  repoRoot: string,
  book: BookId,
  slug: string,
): Promise<string> {
  const pageJson = readSyncedPageJson(repoRoot, book, slug);
  const html = [
    "<!doctype html>",
    '<html lang="en">',
    "<head>",
    '  <meta charset="utf-8">',
    `  <title>${pageJson.title}</title>`,
    "</head>",
    `<body><main>${pageJson.mainHtml}</main></body>`,
    "</html>",
  ].join("\n");

  await page.route(pageJson.officialUrl, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "text/html; charset=utf-8",
      body: html,
    });
  });

  return pageJson.officialUrl;
}
