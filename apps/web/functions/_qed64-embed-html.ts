/**
 * Shared HTML generator for `/qed64-embed`, a tiny same-origin bridge page that
 * hosts QED64 (`?embed=1`) in a same-origin child iframe while exposing an
 * origin-allowlisted `postMessage` API to docked side-window hosts (such as our
 * Chrome MV3 Extension Side Panel or a DIP-isolated rail on official Lean docs).
 */
export function renderQed64EmbedHtml(env: "init" | "mathlib", useDip: boolean): string {
  const params = new URLSearchParams({ embed: "1" });
  if (env === "init") {
    params.set("snapshots", "snapshots/init-only");
  }
  if (useDip) {
    params.set("dip", "1");
  }
  const innerSrc = `/qed64?${params.toString()}`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>QED64 Lean 4 Side Window</title>
    <style>
      html, body, iframe {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
        border: 0;
        overflow: hidden;
        background: #ffffff;
      }
      iframe { display: block; }
    </style>
  </head>
  <body>
    <iframe
      id="qed64-inner"
      src="${innerSrc}"
      title="QED64 Lean 4.36 Runtime"
      allow="clipboard-read; clipboard-write; cross-origin-isolated"
    ></iframe>
    <script>
      (function () {
        var HOST_SOURCE = "lad-qed64-host";
        var BRIDGE_SOURCE = "lad-qed64-bridge";
        var innerFrame = document.getElementById("qed64-inner");
        var api = null;
        var pendingDoc = null;
        var targetOrigin = null;

        function isAllowedOrigin(origin) {
          if (!origin || origin === "null") return false;
          if (origin === window.location.origin) return true;
          if (origin.startsWith("chrome-extension://")) return true;
          if (origin === "https://lean-lang.org") return true;
          if (origin === "https://leanprover.github.io") return true;
          if (/^https:\\/\\/([a-z0-9-]+\\.)?(tpil4-animated|fpil-animated|lean-animated-docs)\\.pages\\.dev$/i.test(origin)) return true;
          if (/^https?:\\/\\/(127\\.0\\.0\\.1|localhost)(:\\d+)?$/.test(origin)) return true;
          return false;
        }

        function post(type, payload) {
          if (window.parent === window) return;
          var dest = targetOrigin || "*";
          try {
            window.parent.postMessage({ source: BRIDGE_SOURCE, type: type, payload: payload }, dest);
          } catch (_) {}
        }

        window.addEventListener("message", function (event) {
          if (!isAllowedOrigin(event.origin)) return;
          var data = event.data;
          if (!data || data.source !== HOST_SOURCE) return;
          targetOrigin = event.origin;
          if (data.type === "setDocument" && typeof data.text === "string") {
            var opts = { focus: Boolean(data.focus), undoable: data.undoable !== false };
            if (api) {
              Promise.resolve(api.setDocument(data.text, opts)).catch(function () {});
            } else {
              pendingDoc = { text: data.text, opts: opts };
            }
          } else if (data.type === "ping") {
            post("pong", { isolated: Boolean(window.crossOriginIsolated), ready: Boolean(api) });
          }
        });

        window.addEventListener("qed64:frame-api", function (evt) {
          var detail = evt && evt.detail;
          if (!detail || !detail.api) return;
          if (innerFrame && detail.frame && detail.frame !== innerFrame.contentWindow) return;
          api = detail.api;

          try {
            post("status", api.status());
          } catch (_) {}

          api.on("status", function (st) { post("status", st); });
          api.on("boot", function (b) { post("boot", b); });
          api.on("diagnostics", function (d) { post("diagnostics", d); });
          api.on("ready", function (r) { post("ready", r); });

          if (pendingDoc) {
            var next = pendingDoc;
            pendingDoc = null;
            Promise.resolve(api.setDocument(next.text, next.opts)).catch(function () {});
          }
        });

        post("bridgeReady", {
          isolated: Boolean(window.crossOriginIsolated),
          env: "${env}"
        });
      })();
    </script>
  </body>
</html>
`;
}

export const QED64_EMBED_CSP =
  "frame-ancestors 'self' https://lean-lang.org https://leanprover.github.io https://tpil4-animated.pages.dev https://fpil-animated.pages.dev https://lean-animated-docs.pages.dev https://*.tpil4-animated.pages.dev https://*.fpil-animated.pages.dev https://*.lean-animated-docs.pages.dev chrome-extension: http://127.0.0.1:* http://localhost:*";
