import React, { useEffect, useMemo, useRef, useState } from "react";

const QED64_STANDALONE_URL = "https://qed64.fawadworkaddress.workers.dev/";

export type Qed64EnvMode = "init" | "mathlib";

interface Qed64ApiStatus {
  phase:
    | "booting"
    | "starting"
    | "elaborating"
    | "ready"
    | "headerRefused"
    | "dead"
    | "halted";
  relay: "serving" | "rebooting" | "halted";
  snapshots: string[] | null;
  header?: {
    mode: "exact" | "covered" | "refused";
    missing: string[];
    moduleCount: number;
  } | null;
  boot?: {
    stage: string;
    label: string;
    done: boolean;
    failed: boolean;
    message: string | null;
  };
}

interface Qed64BootEvent {
  stage?: string;
  phase?: string | null;
  subject?: string | null;
  label?: string;
  loaded?: number | null;
  total?: number | null;
  unit?: string | null;
  done?: boolean;
  failed?: boolean;
  message?: string | null;
}

interface Qed64Diagnostic {
  severity?: number; // 1 = error, 2 = warning, 3 = info
  message?: string;
}

interface Qed64ApiV1 {
  readonly version: number;
  readonly capabilities?: Readonly<Record<string, boolean>>;
  status(): Qed64ApiStatus;
  whenReady(): Promise<Qed64ApiStatus>;
  setDocument(
    text: string,
    opts?: { focus?: boolean; undoable?: boolean }
  ): Promise<{ version: number | null; unchanged: boolean }>;
  setTheme?(theme: "light" | "dark"): void;
  on(
    type: "status" | "boot" | "diagnostics" | "ready" | "death" | "reboot",
    fn: (payload: unknown) => void
  ): () => void;
}

export interface Qed64SideViewProps {
  /** Whether this view is currently visible (kept mounted once booted so WASM stays warm). */
  visible: boolean;
  /** Whether the user has opted in to boot QED64 in-page. */
  launched: boolean;
  onLaunch: () => void;
  onUnload: () => void;
  /** Latest Lean snippet queued from an animation step or tutorial code block. */
  queuedSnippet: { code: string; label: string; nonce: number };
  /** Current active concept's combined verified Lean snippet for quick sync. */
  activeConceptSnippet: { code: string; label: string } | null;
  theme: "light" | "dark";
  compactHeight?: boolean;
}

const MEMORY64_PROBE = Uint8Array.of(
  0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00,
  0x05, 0x03, 0x01, 0x04, 0x00 // memory section: flags 0x04 (memory64), min 0
);

function detectMemory64Support(): {
  supported: boolean;
  isolated: boolean;
  hasSab: boolean;
  hasMemory64: boolean;
} {
  if (typeof window === "undefined") {
    return { supported: false, isolated: false, hasSab: false, hasMemory64: false };
  }
  const isolated = Boolean(window.crossOriginIsolated);
  const hasSab = typeof SharedArrayBuffer !== "undefined";
  let hasMemory64 = false;
  try {
    hasMemory64 =
      typeof WebAssembly === "object" && WebAssembly.validate(MEMORY64_PROBE);
  } catch {
    hasMemory64 = false;
  }
  return {
    supported: isolated && hasSab && hasMemory64,
    isolated,
    hasSab,
    hasMemory64
  };
}

function buildQed64IframeUrl(code: string, envMode: Qed64EnvMode): string {
  const params = new URLSearchParams({ embed: "1" });
  if (envMode === "init") {
    params.set("snapshots", "snapshots/init-only");
  }
  return `/qed64?${params.toString()}#code=${encodeURIComponent(code)}`;
}

function fmtBytes(n: number): string {
  return n >= 1073741824
    ? `${(n / 1073741824).toFixed(2)} GB`
    : `${Math.round(n / 1048576)} MB`;
}

const BOOT_STAGE_ORDER = ["manifests", "runtime", "snapshot", "load", "check"] as const;

function bootStageIndex(stage: string | undefined): number {
  if (!stage) return 0;
  if (stage === "manifests") return 0;
  if (stage === "runtime") return 1;
  if (stage === "snapshot" || stage === "env") return 2;
  if (stage === "load" || stage === "starting") return 3;
  return 4;
}

export const Qed64SideView: React.FC<Qed64SideViewProps> = ({
  visible,
  launched,
  onLaunch,
  onUnload,
  queuedSnippet,
  activeConceptSnippet,
  theme,
  compactHeight = false
}) => {
  const support = useMemo(() => detectMemory64Support(), []);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const apiRef = useRef<Qed64ApiV1 | null>(null);
  const pendingCodeRef = useRef<string>(queuedSnippet.code);
  const lastAppliedNonceRef = useRef<number>(-1);

  // Strictly Lean Core (`init`-only, 0 bytes of Mathlib) by default
  const [envMode, setEnvMode] = useState<Qed64EnvMode>("init");
  const [frameKey, setFrameKey] = useState<number>(0);
  const [bootSrc, setBootSrc] = useState<string>("");
  const [phase, setPhase] = useState<string>("booting");
  const [bootLabel, setBootLabel] = useState<string>("Starting Lean 4.36 Core…");
  const [bootStage, setBootStage] = useState<string>("manifests");
  const [bootPct, setBootPct] = useState<number | null>(null);
  const [bootDetail, setBootDetail] = useState<string>("");
  const [bootDone, setBootDone] = useState<boolean>(false);
  const [bootFailed, setBootFailed] = useState<boolean>(false);
  const [snapshots, setSnapshots] = useState<string[] | null>(null);
  const [refusedModules, setRefusedModules] = useState<string[]>([]);
  const [diagCounts, setDiagCounts] = useState<{ errors: number; warnings: number }>({
    errors: 0,
    warnings: 0
  });
  const [activeLabel, setActiveLabel] = useState<string>(queuedSnippet.label);
  const [copied, setCopied] = useState(false);

  pendingCodeRef.current = queuedSnippet.code;

  const isRunning = launched && support.supported;

  // Set initial iframe src when launched or when envMode switches
  useEffect(() => {
    if (!isRunning) {
      apiRef.current = null;
      setBootSrc("");
      setPhase("booting");
      setBootLabel(
        envMode === "init"
          ? "Starting Lean 4.36 Core…"
          : "Starting Lean 4.36 + Mathlib…"
      );
      setBootStage("manifests");
      setBootPct(null);
      setBootDetail("");
      setBootDone(false);
      setBootFailed(false);
      setSnapshots(null);
      setRefusedModules([]);
      setDiagCounts({ errors: 0, warnings: 0 });
      lastAppliedNonceRef.current = -1;
      return;
    }
    if (!bootSrc) {
      setBootSrc(buildQed64IframeUrl(queuedSnippet.code, envMode));
      setActiveLabel(queuedSnippet.label);
      lastAppliedNonceRef.current = queuedSnippet.nonce;
    }
  }, [isRunning, bootSrc, queuedSnippet, envMode]);

  // Bind official QED64 v1 same-origin frame API (`qed64:frame-api`)
  useEffect(() => {
    if (!isRunning) return;
    let unsubs: Array<() => void> = [];

    const onFrameApi = (evt: Event) => {
      const detail = (evt as CustomEvent<{ api?: Qed64ApiV1; frame?: Window }>).detail;
      if (!detail?.api) return;
      if (iframeRef.current && detail.frame && detail.frame !== iframeRef.current.contentWindow) {
        return;
      }

      const api = detail.api;
      apiRef.current = api;

      // Forward-compatible theme sync when QED64 v1.1 exposes api.setTheme
      if (api.capabilities?.theme && typeof api.setTheme === "function") {
        try {
          api.setTheme(theme);
        } catch {
          // ignore
        }
      }

      const applyStatus = (st: Qed64ApiStatus) => {
        setPhase(st.phase);
        if (st.snapshots) setSnapshots(st.snapshots);
        if (st.boot?.label) setBootLabel(st.boot.label);
        if (st.boot?.stage) setBootStage(st.boot.stage);
        if (st.boot?.failed || st.phase === "dead" || st.phase === "halted") {
          setBootFailed(true);
        }
        if (st.phase === "headerRefused") {
          setRefusedModules(st.header?.missing ?? []);
        } else if (st.phase === "ready") {
          setRefusedModules([]);
        }
        if (
          st.boot?.done ||
          st.phase === "ready" ||
          st.phase === "headerRefused" ||
          st.phase === "elaborating"
        ) {
          setBootDone(true);
        }
      };

      try {
        applyStatus(api.status());
      } catch {
        // Ignore early status read failures
      }

      unsubs.forEach((u) => u());
      unsubs = [
        api.on("status", (payload) => {
          applyStatus(payload as Qed64ApiStatus);
        }),
        api.on("boot", (payload) => {
          const b = payload as Qed64BootEvent;
          if (b.label) setBootLabel(b.label);
          else if (b.message) setBootLabel(b.message);
          if (b.stage) setBootStage(b.stage);
          if (b.done) setBootDone(true);
          if (b.failed) setBootFailed(true);
          if (
            typeof b.loaded === "number" &&
            typeof b.total === "number" &&
            b.total > 0
          ) {
            const pct = Math.min(100, Math.round((b.loaded / b.total) * 100));
            setBootPct(pct);
            if (b.unit === "bytes") {
              setBootDetail(`${fmtBytes(b.loaded)} / ${fmtBytes(b.total)}`);
            } else if (b.unit === "modules") {
              setBootDetail(`${b.loaded} / ${b.total} modules`);
            } else {
              setBootDetail(`${pct}%`);
            }
          } else {
            setBootPct(null);
            setBootDetail("");
          }
        }),
        api.on("diagnostics", (payload) => {
          const d = payload as { diagnostics?: Qed64Diagnostic[] };
          const list = d.diagnostics ?? [];
          let errors = 0;
          let warnings = 0;
          for (const item of list) {
            if (item.severity === 1) errors++;
            else if (item.severity === 2) warnings++;
          }
          setDiagCounts({ errors, warnings });
        })
      ];

      // Push queued snippet into QED64 right away (outranks default example)
      void api
        .setDocument(pendingCodeRef.current, { undoable: true, focus: false })
        .catch(() => {
          /* boot errors are surfaced by QED64 UI */
        });
    };

    window.addEventListener("qed64:frame-api", onFrameApi);
    return () => {
      window.removeEventListener("qed64:frame-api", onFrameApi);
      unsubs.forEach((u) => u());
    };
  }, [isRunning, frameKey, theme]);

  // Live theme sync when QED64 v1.1 supports api.setTheme
  useEffect(() => {
    const api = apiRef.current;
    if (api?.capabilities?.theme && typeof api.setTheme === "function") {
      try {
        api.setTheme(theme);
      } catch {
        // ignore
      }
    }
  }, [theme]);

  // Push subsequent clicked snippets into an already-running QED64 instance
  useEffect(() => {
    if (!isRunning || !apiRef.current) return;
    if (queuedSnippet.nonce === lastAppliedNonceRef.current) return;
    lastAppliedNonceRef.current = queuedSnippet.nonce;
    setActiveLabel(queuedSnippet.label);
    void apiRef.current
      .setDocument(queuedSnippet.code, { undoable: true, focus: true })
      .catch(() => {
        /* ignore if session is restarting */
      });
  }, [isRunning, queuedSnippet]);

  const handleSwitchEnvMode = (nextMode: Qed64EnvMode) => {
    if (nextMode === envMode) return;
    setEnvMode(nextMode);
    if (isRunning) {
      // Cleanly remount iframe so QED64 releases the previous WASM64 heap
      apiRef.current = null;
      setBootDone(false);
      setBootFailed(false);
      setBootPct(null);
      setBootDetail("");
      setBootStage("manifests");
      setPhase("booting");
      setRefusedModules([]);
      setSnapshots(null);
      setBootLabel(
        nextMode === "init"
          ? "Switching to Lean 4.36 Core (init only)…"
          : "Switching to Lean 4.36 + Mathlib…"
      );
      setFrameKey((k) => k + 1);
      setBootSrc(buildQed64IframeUrl(pendingCodeRef.current, nextMode));
    }
  };

  const handleLoadConcept = () => {
    if (!activeConceptSnippet) return;
    setActiveLabel(activeConceptSnippet.label);
    if (apiRef.current) {
      void apiRef.current.setDocument(activeConceptSnippet.code, {
        undoable: true,
        focus: true
      });
    }
  };

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(queuedSnippet.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore clipboard denial */
    }
  };

  const standaloneShareUrl = `${QED64_STANDALONE_URL}#code=${encodeURIComponent(
    queuedSnippet.code
  )}`;
  const leanWebUrl = `https://live.lean-lang.org/#code=${encodeURIComponent(
    queuedSnippet.code
  )}`;

  const statusTone =
    phase === "ready"
      ? diagCounts.errors > 0
        ? "warn"
        : "ready"
      : phase === "headerRefused"
        ? "warn"
        : phase === "dead" || phase === "halted"
          ? "error"
          : "booting";

  const statusText =
    phase === "ready"
      ? diagCounts.errors > 0
        ? `Ready · ${diagCounts.errors} error${diagCounts.errors === 1 ? "" : "s"}`
        : envMode === "init"
          ? "Ready · Lean Core (init)"
          : `Ready${snapshots?.length ? ` (${snapshots.join("+")})` : ""}`
      : phase === "headerRefused"
        ? "Import outside Lean Core"
        : phase === "elaborating"
          ? "Checking Lean 4…"
          : bootLabel || "Starting QED64…";

  const activeStageIdx = bootStageIndex(bootStage);

  return (
    <section
      className="qed64-panel"
      style={visible ? undefined : { display: "none" }}
      aria-label="QED64 live in-browser Lean 4 side window"
      data-testid="qed64-side-view"
      data-env-mode={envMode}
    >
      <div className="qed64-header">
        <div className="qed64-title-group">
          <span className="qed64-mark" aria-hidden="true">
            ∎
          </span>
          <div className="qed64-title-text">
            <div className="qed64-title">QED64 Side Window</div>
            <div className="qed64-sub" title={activeLabel}>
              {isRunning
                ? activeLabel
                : "Lean 4.36 Core (WebAssembly 64-bit · No Mathlib)"}
            </div>
          </div>
        </div>

        <div className="qed64-actions">
          <div
            className="qed64-env-toggle"
            role="group"
            aria-label="Lean runtime environment"
            data-testid="qed64-env-toggle"
          >
            <button
              type="button"
              className={`qed64-env-pill ${envMode === "init" ? "is-active" : ""}`}
              aria-pressed={envMode === "init"}
              onClick={() => handleSwitchEnvMode("init")}
              title="Load only Lean 4 core runtime + init snapshot (~137 MB first visit, ~0.3 GiB RAM, 0 MB Mathlib)"
              data-testid="qed64-env-init"
            >
              Lean Core
            </button>
            <button
              type="button"
              className={`qed64-env-pill ${envMode === "mathlib" ? "is-active" : ""}`}
              aria-pressed={envMode === "mathlib"}
              onClick={() => handleSwitchEnvMode("mathlib")}
              title="Enable optional Mathlib auto-widening (+316 MB download, ~2.5 GiB RAM if you import Mathlib)"
              data-testid="qed64-env-mathlib"
            >
              + Mathlib
            </button>
          </div>

          {isRunning && (
            <span
              className={`qed64-status is-${statusTone}`}
              title={statusText}
              data-testid="qed64-status-pill"
            >
              <span className="qed64-dot" aria-hidden="true" />
              <span>{statusText}</span>
            </span>
          )}

          {isRunning && (
            <button
              type="button"
              className="btn qed64-btn"
              onClick={onUnload}
              title="Stop QED64 and release browser memory"
              data-testid="qed64-unload-btn"
            >
              Unload
            </button>
          )}
        </div>
      </div>

      {!isRunning ? (
        <div className="qed64-launcher">
          <div className="qed64-launcher-badge">
            {envMode === "init"
              ? "Lean 4.36 Core Only · Zero Mathlib · ~0.3 GiB RAM"
              : "Lean 4.36 + Optional Mathlib · Client-Side WASM64"}
          </div>
          <h3>Run &amp; edit Lean 4 right inside the documentation window</h3>
          <p>
            {envMode === "init" ? (
              <>
                Docked <strong>Lean Core mode</strong> loads only the Lean 4.36 runtime
                and <code>init</code> snapshot (~137&nbsp;MB one-time browser cache,
                ~0.3&nbsp;GiB RAM). Mathlib (316&nbsp;MB / 2.5&nbsp;GB RAM) is{" "}
                <strong>completely disabled</strong>—100% of TPIL4 and FPIL tutorial
                examples run natively with zero popups.
              </>
            ) : (
              <>
                <strong>+ Mathlib mode</strong> starts with Lean Core and automatically
                widens to curated Mathlib (~316&nbsp;MB additional download, ~2.5&nbsp;GB
                RAM) if you write <code>import Mathlib</code>.
              </>
            )}
          </p>

          <div className="qed64-queued-box">
            <div className="qed64-queued-head">
              <span>Ready to run: {queuedSnippet.label}</span>
              <button
                type="button"
                className="qed64-copy-btn"
                onClick={() => void handleCopySnippet()}
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>
            <pre>{queuedSnippet.code}</pre>
          </div>

          {support.supported ? (
            <div className="qed64-launch-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={onLaunch}
                data-testid="qed64-launch-btn"
              >
                {envMode === "init"
                  ? "∎ Start Lean Core Side Window"
                  : "∎ Start QED64 (+ Mathlib)"}
              </button>
              <span className="qed64-launcher-tip">
                Tip: clicking <strong>∎ Try in QED64</strong> on any tutorial snippet boots directly.
              </span>
            </div>
          ) : (
            <div className="qed64-compat-note">
              <p>
                <strong>Embedded QED64 requires Desktop Chrome/Edge 133+ or Firefox 134+</strong>{" "}
                with cross-origin isolation (WebAssembly Memory64 &amp;{" "}
                <code>SharedArrayBuffer</code>).
                {!support.isolated &&
                  " (Cross-origin isolation header not active on this host.)"}
              </p>
              <div className="qed64-launch-actions">
                <a
                  className="btn btn-primary"
                  href={standaloneShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in QED64 ↗
                </a>
                <a
                  className="btn"
                  href={leanWebUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Lean 4 Web ↗
                </a>
              </div>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="qed64-toolbar">
            {activeConceptSnippet ? (
              <button
                type="button"
                className="qed64-tool-btn"
                onClick={handleLoadConcept}
                title="Load the active animated paragraph's Lean 4 code into QED64"
                data-testid="qed64-sync-concept-btn"
              >
                ↻ Load “{activeConceptSnippet.label}”
              </button>
            ) : (
              <span className="qed64-tool-hint">
                Click <strong>∎ Try in QED64</strong> on any example to load it here
              </span>
            )}
            <span className="qed64-tool-meta">
              {envMode === "init"
                ? "Lean Core (init only · 0 MB Mathlib)"
                : "Mathlib widening enabled"}
            </span>
          </div>

          {phase === "headerRefused" && envMode === "init" && (
            <div
              className="qed64-refused-banner"
              role="status"
              data-testid="qed64-init-refused-banner"
            >
              <span>
                <strong>Lean Core mode blocked external import</strong>
                {refusedModules.length > 0
                  ? ` (${refusedModules.slice(0, 3).join(", ")})`
                  : ""}{" "}
                — Mathlib was not downloaded.
              </span>
              <button
                type="button"
                className="qed64-refused-btn"
                onClick={() => handleSwitchEnvMode("mathlib")}
                data-testid="qed64-upgrade-mathlib-btn"
              >
                Switch to + Mathlib
              </button>
            </div>
          )}

          <div
            className={`qed64-frame-wrap ${compactHeight ? "is-compact" : ""}`}
          >
            {bootSrc && (
              <iframe
                key={frameKey}
                ref={iframeRef}
                src={bootSrc}
                title="QED64 in-browser Lean 4 editor and InfoView"
                allow="clipboard-read; clipboard-write; cross-origin-isolated"
                className="qed64-iframe"
                data-testid="qed64-iframe"
              />
            )}

            {!bootDone && !bootFailed && (
              <div
                className="qed64-boot-overlay"
                role="status"
                aria-live="polite"
                data-testid="qed64-boot-overlay"
              >
                <div className="qed64-boot-card">
                  <div className="qed64-boot-kicker">
                    {envMode === "init"
                      ? "LEAN 4.36 CORE · NO MATHLIB"
                      : "LEAN 4.36 + MATHLIB"}
                  </div>
                  <h4>
                    {envMode === "init"
                      ? "Starting Lean 4 Core inside this side window"
                      : "Starting Lean 4 + Mathlib inside this side window"}
                  </h4>
                  <p>
                    {envMode === "init"
                      ? "First visit caches ~137 MB (Lean 4.36 runtime + init snapshot) locally and uses ~0.3 GiB RAM. Return visits start in a few seconds."
                      : "First visit caches ~454 MB locally and uses ~2.5 GiB RAM when Mathlib is imported."}
                  </p>
                  <div className="qed64-boot-bar">
                    <div
                      className={`qed64-boot-fill ${bootPct === null ? "is-indeterminate" : ""}`}
                      style={bootPct !== null ? { width: `${bootPct}%` } : undefined}
                    />
                  </div>
                  <div className="qed64-boot-stat">
                    <span>{bootLabel}</span>
                    <span>{bootDetail}</span>
                  </div>
                  <ol className="qed64-boot-stages">
                    {[
                      "Fetch Lean runtime & snapshot index",
                      "Start Lean 4.36 WASM64 runtime",
                      envMode === "init"
                        ? "Prepare Lean Core (init · 28 MB)"
                        : "Prepare Lean environment snapshot",
                      "Load environment into checker",
                      "Check tutorial snippet"
                    ].map((stepLabel, idx) => (
                      <li
                        key={BOOT_STAGE_ORDER[idx]}
                        className={
                          idx < activeStageIdx
                            ? "is-done"
                            : idx === activeStageIdx
                              ? "is-active"
                              : ""
                        }
                      >
                        {stepLabel}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
};
