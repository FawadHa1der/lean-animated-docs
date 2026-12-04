import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import https from "node:https";
import type { IncomingMessage, ServerResponse } from "node:http";
import { QED64_EMBED_CSP, renderQed64EmbedHtml } from "./functions/_qed64-embed-html";

const QED64_UPSTREAM = "https://qed64.fawadworkaddress.workers.dev";
const INIT_ONLY_PREFIX = "/snapshots/init-only/";
const QED64_PROXY_PREFIXES = [
  "/assets/",
  "/workers/",
  "/infoview/",
  "/runtime/",
  "/profiles/",
  "/snapshots/"
];

const rawSite = (process.env.VITE_BOOK_SITE ?? "all").toLowerCase();
const BOOK_SITE: "all" | "tpil4" | "fpil" =
  rawSite === "tpil4" ? "tpil4" : rawSite === "fpil" ? "fpil" : "all";

const SITE_META: Record<"all" | "tpil4" | "fpil", { title: string; description: string; outDir: string }> = {
  all: {
    title: "Lean Animated Docs — Theorem Proving & Functional Programming in Lean 4",
    description:
      "Full verbatim Theorem Proving in Lean 4 (TPIL4) and Functional Programming in Lean (FPIL) with default-on live QED64 Lean 4 side editor and multi-persona interactive real-life analogy animations.",
    outDir: "dist"
  },
  tpil4: {
    title: "Theorem Proving in Lean 4 — Interactive Edition (QED64 + Animations)",
    description:
      "Complete verbatim Theorem Proving in Lean 4 (all 12 chapters) with an integrated QED64 Lean 4 Core side editor and playful multi-persona animations.",
    outDir: "dist-tpil4"
  },
  fpil: {
    title: "Functional Programming in Lean — Interactive Edition (QED64 + Animations)",
    description:
      "Complete verbatim Functional Programming in Lean (all 71 pages) with an integrated QED64 Lean 4 Core side editor and playful multi-persona animations.",
    outDir: "dist-fpil"
  }
};

function isQed64Path(pathname: string): boolean {
  if (
    pathname === "/qed64" ||
    pathname === "/qed64/" ||
    pathname === "/qed64-embed" ||
    pathname === "/qed64-embed/" ||
    pathname === "/qed64-build.json"
  ) {
    return true;
  }
  return QED64_PROXY_PREFIXES.some((p) => pathname.startsWith(p));
}

function applyIsolationHeaders(res: ServerResponse): void {
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  res.setHeader("Cross-Origin-Embedder-Policy", "require-corp");
  res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
}

function handleInitOnlySnapshotIndex(req: IncomingMessage, res: ServerResponse): void {
  const target = new URL("/snapshots/index.json", QED64_UPSTREAM);
  const proxyReq = https.request(
    target,
    {
      method: "GET",
      headers: { host: target.host, accept: "application/json" }
    },
    (upstreamRes) => {
      if ((upstreamRes.statusCode ?? 502) !== 200) {
        res.writeHead(upstreamRes.statusCode ?? 502, {
          "content-type": "text/plain; charset=utf-8",
          "cache-control": "no-store",
          "cross-origin-opener-policy": "same-origin",
          "cross-origin-embedder-policy": "require-corp",
          "cross-origin-resource-policy": "same-origin"
        });
        upstreamRes.pipe(res);
        return;
      }

      const chunks: Buffer[] = [];
      upstreamRes.on("data", (chunk: Buffer) => chunks.push(chunk));
      upstreamRes.on("end", () => {
        try {
          const raw = Buffer.concat(chunks).toString("utf8");
          const parsed = JSON.parse(raw) as {
            schema?: unknown;
            snapshots?: Array<{ name?: unknown }>;
          };
          if (!parsed || !Array.isArray(parsed.snapshots)) {
            throw new Error("Malformed upstream snapshot index");
          }
          const filtered = {
            ...parsed,
            snapshots: parsed.snapshots.filter((e) => e?.name === "init")
          };
          const body = JSON.stringify(filtered, null, 2);
          res.writeHead(200, {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "public, max-age=0, must-revalidate",
            "cross-origin-opener-policy": "same-origin",
            "cross-origin-embedder-policy": "require-corp",
            "cross-origin-resource-policy": "same-origin"
          });
          res.end(req.method === "HEAD" ? undefined : body);
        } catch (err) {
          res.writeHead(502, {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "no-store"
          });
          res.end(
            `Failed to filter QED64 snapshot index: ${err instanceof Error ? err.message : String(err)}`
          );
        }
      });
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

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, {
      allow: "GET, HEAD",
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "cross-origin-opener-policy": "same-origin",
      "cross-origin-embedder-policy": "require-corp",
      "cross-origin-resource-policy": "same-origin"
    });
    res.end("Method Not Allowed");
    return;
  }

  // Cross-origin bridge page for Chrome Side Panel / DIP docked rail
  if (parsed.pathname === "/qed64-embed" || parsed.pathname === "/qed64-embed/") {
    const env = parsed.searchParams.get("env") === "mathlib" ? "mathlib" : "init";
    const useDip = parsed.searchParams.get("dip") === "1";
    const html = renderQed64EmbedHtml(env, useDip);
    const headers: Record<string, string> = {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
      "cross-origin-opener-policy": "same-origin",
      "cross-origin-embedder-policy": "require-corp",
      "cross-origin-resource-policy": "cross-origin",
      "content-security-policy": QED64_EMBED_CSP
    };
    if (useDip) {
      headers["document-isolation-policy"] = "isolate-and-require-corp";
    }
    res.writeHead(200, headers);
    res.end(req.method === "HEAD" ? undefined : html);
    return;
  }

  // Strictly Lean-core-only snapshot index
  if (parsed.pathname === `${INIT_ONLY_PREFIX}index.json`) {
    handleInitOnlySnapshotIndex(req, res);
    return;
  }

  let upstreamPath: string;
  if (parsed.pathname === "/qed64" || parsed.pathname === "/qed64/") {
    upstreamPath = `/${parsed.search}`;
  } else if (parsed.pathname.startsWith(INIT_ONLY_PREFIX)) {
    const fileSegment = parsed.pathname.slice(INIT_ONLY_PREFIX.length);
    if (!fileSegment || fileSegment.includes("/") || fileSegment.includes("..")) {
      res.writeHead(404, { "cache-control": "no-store" });
      res.end("Not Found");
      return;
    }
    upstreamPath = `/snapshots/${fileSegment}${parsed.search}`;
  } else {
    upstreamPath = `${parsed.pathname}${parsed.search}`;
  }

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
      if (parsed.searchParams.get("dip") === "1") {
        outHeaders["document-isolation-policy"] = "isolate-and-require-corp";
      }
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

function bookSitePlugin(): Plugin {
  const meta = SITE_META[BOOK_SITE];
  return {
    name: "lad-book-site-config",
    transformIndexHtml(html) {
      return html
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${meta.title}</title>`)
        .replace(
          /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
          `<meta name="description" content="${meta.description}" />`
        );
    },
    closeBundle() {
      // Prune the sibling book's synced snapshot directory on dedicated single-book builds
      if (BOOK_SITE === "all") return;
      const otherBook = BOOK_SITE === "tpil4" ? "fpil" : "tpil4";
      const otherDir = path.resolve(__dirname, meta.outDir, "synced-books", otherBook);
      if (fs.existsSync(otherDir)) {
        fs.rmSync(otherDir, { recursive: true, force: true });
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), qed64SameOriginProxyPlugin(), bookSitePlugin()],
  server: {
    host: "127.0.0.1",
    port: 5173
  },
  build: {
    outDir: SITE_META[BOOK_SITE].outDir,
    assetsDir: "lad-assets",
    sourcemap: true
  }
});
