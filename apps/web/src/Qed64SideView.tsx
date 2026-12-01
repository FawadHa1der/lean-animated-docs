import React, { useEffect, useMemo, useRef, useState } from "react";

const QED64_STANDALONE_URL = "https://qed64.fawadworkaddress.workers.dev/";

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
  boot?: {
    stage: string;
    label: string;
    done: boolean;
    failed: boolean;
    message: string | null;
  };
}

interface Qed64Diagnostic {
  severity?: number; // 1 = error, 2 = warning, 3 = info
  message?: string;
}

interface Qed64ApiV1 {
  readonly version: number;
  status(): Qed64ApiStatus;
  whenReady(): Promise<Qed64ApiStatus>;
  setDocument(
    text: string,
    opts?: { focus?: boolean; undoable?: boolean }
  ): Promise<{ version: number | null; unchanged: boolean }>;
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
  wide: boolean;
  onToggleWide: () => void;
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

export const Qed64SideView: React.FC<Qed64SideViewProps> = ({
  visible,
  launched,
  onLaunch,
  onUnload,
  queuedSnippet,
  activeConceptSnippet,
  wide,
  onToggleWide,
  compactHeight = false
}) => {
  const support = useMemo(() => detectMemory64Support(), []);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const apiRef = useRef<Qed64ApiV1 | null>(null);
  const pendingCodeRef = useRef<string>(queuedSnippet.code);
  const lastAppliedNonceRef = useRef<number>(-1);

  const [bootSrc, setBootSrc] = useState<string>("");
  const [phase, setPhase] = useState<string>("booting");
  const [bootLabel, setBootLabel] = useState<string>("Starting QED64 runtime…");
  const [snapshots, setSnapshots] = useState<string[] | null>(null);
  const [diagCounts, setDiagCounts] = useState<{ errors: number; warnings: number }>({
    errors: 0,
    warnings: 0
  });
  const [activeLabel, setActiveLabel] = useState<string>(queuedSnippet.label);
  const [copied, setCopied] = useState(false);

  pendingCodeRef.current = queuedSnippet.code;

  // Set initial iframe src when launched
  useEffect(() => {
    if (!launched) {
      apiRef.current = null;
      setBootSrc("");
      setPhase("booting");
      setBootLabel("Starting QED64 runtime…");
      setSnapshots(null);
      setDiagCounts({ errors: 0, warnings: 0 });
      lastAppliedNonceRef.current = -1;
      return;
    }
    if (!bootSrc) {
      const encoded = encodeURIComponent(queuedSnippet.code);
      setBootSrc(`/qed64?embed=1#code=${encoded}`);
      setActiveLabel(queuedSnippet.label);
      lastAppliedNonceRef.current = queuedSnippet.nonce;
    }
  }, [launched, bootSrc, queuedSnippet]);

  // Bind official QED64 v1 same-origin frame API (`qed64:frame-api`)
  useEffect(() => {
    if (!launched) return;
    let unsubs: Array<() => void> = [];

    const onFrameApi = (evt: Event) => {
      const detail = (evt as CustomEvent<{ api?: Qed64ApiV1; frame?: Window }>).detail;
      if (!detail?.api) return;
      if (iframeRef.current && detail.frame && detail.frame !== iframeRef.current.contentWindow) {
        return;
      }

      const api = detail.api;
      apiRef.current = api;

      const applyStatus = (st: Qed64ApiStatus) => {
        setPhase(st.phase);
        if (st.snapshots) setSnapshots(st.snapshots);
        if (st.boot?.label) setBootLabel(st.boot.label);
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
          const b = payload as { label?: string; message?: string; stage?: string };
          if (b.label) setBootLabel(b.label);
          else if (b.message) setBootLabel(b.message);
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
  }, [launched]);

  // Push subsequent clicked snippets into an already-running QED64 instance
  useEffect(() => {
    if (!launched || !apiRef.current) return;
    if (queuedSnippet.nonce === lastAppliedNonceRef.current) return;
    lastAppliedNonceRef.current = queuedSnippet.nonce;
    setActiveLabel(queuedSnippet.label);
    void apiRef.current
      .setDocument(queuedSnippet.code, { undoable: true, focus: true })
      .catch(() => {
        /* ignore if session is restarting */
      });
  }, [launched, queuedSnippet]);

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
      : phase === "dead" || phase === "halted" || phase === "headerRefused"
        ? "error"
        : "booting";

  const statusText =
    phase === "ready"
      ? diagCounts.errors > 0
        ? `Ready · ${diagCounts.errors} error${diagCounts.errors === 1 ? "" : "s"}`
        : `Ready${snapshots?.length ? ` (${snapshots.join("+")})` : ""}`
      : phase === "elaborating"
        ? "Checking Lean 4…"
        : bootLabel || "Starting QED64…";

  return (
    <section
      className="qed64-panel"
      style={visible ? undefined : { display: "none" }}
      aria-label="QED64 live in-browser Lean 4 editor"
      data-testid="qed64-side-view"
    >
      <div className="qed64-header">
        <div className="qed64-title-group">
          <span className="qed64-mark" aria-hidden="true">
            ∎
          </span>
          <div>
            <div className="qed64-title">QED64 Live Lean 4</div>
            <div className="qed64-sub">
              {launched ? activeLabel : "In-browser Lean 4.36 (WebAssembly 64-bit)"}
            </div>
          </div>
        </div>

        <div className="qed64-actions">
          {launched && (
            <span className={`qed64-status is-${statusTone}`} title={statusText}>
              <span className="qed64-dot" aria-hidden="true" />
              <span>{statusText}</span>
            </span>
          )}
          <button
            type="button"
            className="btn qed64-btn"
            onClick={onToggleWide}
            title={wide ? "Use compact side-view width" : "Expand QED64 side-view width"}
            data-testid="qed64-toggle-wide"
          >
            {wide ? "Compact" : "Expand"}
          </button>
          {launched && (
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

      {!launched ? (
        <div className="qed64-launcher">
          <div className="qed64-launcher-badge">
            Client-side Lean 4.36 · Zero server · Real InfoView
          </div>
          <h3>Run &amp; edit tutorial Lean code right beside the book</h3>
          <p>
            <strong>QED64</strong> runs the real Lean 4 compiler and InfoView inside
            this tab using WebAssembly Memory64. Tutorial snippets boot the lightweight{" "}
            <code>init</code> snapshot (~28&nbsp;MB, cached in your browser)—and widen
            to Mathlib only if you type <code>import Mathlib</code>.
          </p>

          <div className="qed64-queued-box">
            <div className="qed64-queued-head">
              <span>Queued snippet: {queuedSnippet.label}</span>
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
                ∎ Launch QED64 in Side View
              </button>
              <a
                className="btn"
                href={standaloneShareUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open standalone QED64 ↗
              </a>
            </div>
          ) : (
            <div className="qed64-compat-note">
              <p>
                <strong>Embedded QED64 requires Desktop Chrome/Edge 133+ or Firefox 134+</strong>{" "}
                with cross-origin isolation (WebAssembly Memory64 &amp;{" "}
                <code>SharedArrayBuffer</code>).
                {!support.isolated && " (Cross-origin isolation header not active on this host.)"}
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
            {activeConceptSnippet && (
              <button
                type="button"
                className="qed64-tool-btn"
                onClick={handleLoadConcept}
                title="Load the active animated paragraph's Lean 4 code into QED64"
                data-testid="qed64-sync-concept-btn"
              >
                ↻ Load “{activeConceptSnippet.label}”
              </button>
            )}
            <a
              className="qed64-tool-link"
              href={standaloneShareUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open full tab ↗
            </a>
          </div>
          <div
            className={`qed64-frame-wrap ${compactHeight ? "is-compact" : ""}`}
          >
            {bootSrc && (
              <iframe
                ref={iframeRef}
                src={bootSrc}
                title="QED64 in-browser Lean 4 editor and InfoView"
                allow="clipboard-read; clipboard-write; cross-origin-isolated"
                className="qed64-iframe"
                data-testid="qed64-iframe"
              />
            )}
          </div>
        </>
      )}
    </section>
  );
};
