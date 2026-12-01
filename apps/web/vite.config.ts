import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import https from "node:https";
import type { IncomingMessage, ServerResponse } from "node:http";

const QED64_UPSTREAM = "https://qed64.fawadworkaddress.workers.dev";
const QED64_PROXY_PREFIXES = [
  "/assets/",
  "/workers/",
  "/infoview/",
  "/runtime/",
  "/profiles/",
  "/snapshots/"
];

function isQed64Path(pathname: string): boolean {
  if (pathname === "/qed64" || pathname === "/qed64/" || pathname === "/qed64-build.json") {
    return true;
  }
  return QED64_PROXY_PREFIXES.some((p) => pathname.startsWith(p));
}

function applyIsolationHeaders(res: ServerResponse): void {
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  res.setHeader("Cross-Origin-Embedder-Policy", "require-corp");
  res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
}

function handleQed64Proxy(
  req: IncomingMessage,
  res: ServerResponse,
  next: () => void
): void {
  applyIsolationHeaders(res);

  const rawUrl = req.url ?? "/";
  const parsed = new URL(rawUrl, "http://127.0.0.1");
  if (!isQed64Path(parsed.pathname)) {
    next();
    return;
  }

  const upstreamPath =
    parsed.pathname === "/qed64" || parsed.pathname === "/qed64/"
      ? `/${parsed.search}`
      : `${parsed.pathname}${parsed.search}`;
  const target = new URL(upstreamPath, QED64_UPSTREAM);

  const fwdHeaders: Record<string, string> = {
    host: target.host
  };
  for (const h of ["range", "if-none-match", "if-modified-since", "accept"]) {
    const val = req.headers[h];
    if (typeof val === "string") fwdHeaders[h] = val;
  }

  const proxyReq = https.request(
    target,
    {
      method: req.method === "HEAD" ? "HEAD" : "GET",
      headers: fwdHeaders
    },
    (upstreamRes) => {
      const outHeaders: Record<string, string | string[]> = {};
      for (const [k, v] of Object.entries(upstreamRes.headers)) {
        if (v === undefined) continue;
        if (k.toLowerCase() === "transfer-encoding") continue;
        outHeaders[k] = v;
      }
      outHeaders["cross-origin-opener-policy"] = "same-origin";
      outHeaders["cross-origin-embedder-policy"] = "require-corp";
      outHeaders["cross-origin-resource-policy"] = "same-origin";
      res.writeHead(upstreamRes.statusCode ?? 502, outHeaders);
      upstreamRes.pipe(res);
    }
  );

  proxyReq.on("error", (err) => {
    if (!res.headersSent) {
      res.writeHead(502, {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "no-store"
      });
    }
    res.end(`QED64 upstream proxy error: ${err.message}`);
  });

  proxyReq.end();
}

function qed64SameOriginProxyPlugin(): Plugin {
  return {
    name: "qed64-same-origin-proxy",
    configureServer(server) {
      server.middlewares.use(handleQed64Proxy);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleQed64Proxy);
    }
  };
}

export default defineConfig({
  plugins: [react(), qed64SameOriginProxyPlugin()],
  server: {
    host: "127.0.0.1",
    port: 5173
  },
  build: {
    outDir: "dist",
    assetsDir: "lad-assets",
    sourcemap: true
  }
});
