import { spawn, type ChildProcess } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import net from "node:net";
import path from "node:path";
import type { TargetSite } from "./types.js";

export interface ServerHandle {
  readonly url: string;
  close(): Promise<void>;
}

const MIME_TYPES: Readonly<Record<string, string>> = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".wasm": "application/wasm",
  ".ttf": "font/ttf",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

const STRICT_STATIC_PREFIXES = [
  "/synced-books/",
  "/lad-assets/",
  "/snapshots/",
  "/assets/",
];

const QED64_STUB_HTML = [
  "<!doctype html>",
  '<html lang="en">',
  "<head>",
  '  <meta charset="utf-8">',
  "  <title>QED64 Local E2E Stub</title>",
  "</head>",
  '<body><div id="qed64-e2e-stub" data-testid="qed64-stub-ready">QED64 Stub</div></body>',
  "</html>",
].join("\n");

export function parseHeadersFile(headersPath: string): Record<string, string> {
  if (!fs.existsSync(headersPath)) {
    return {};
  }
  const raw = fs.readFileSync(headersPath, "utf8");
  const lines = raw.split(/\r?\n/);
  const headers: Record<string, string> = {};
  let inGlobalBlock = false;

  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith("#")) {
      continue;
    }
    if (!/^\s/.test(line)) {
      inGlobalBlock = line.trim() === "/*";
      continue;
    }
    if (!inGlobalBlock) continue;
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;
    const name = line.slice(0, colonIdx).trim();
    const value = line.slice(colonIdx + 1).trim();
    if (name && value) {
      headers[name] = value;
    }
  }
  return headers;
}

async function readFileWithRetry(
  filePath: string,
  retryOnce: boolean,
): Promise<Buffer | null> {
  try {
    return await fs.promises.readFile(filePath);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (retryOnce && code === "ENOENT") {
      await new Promise((r) => setTimeout(r, 120));
      try {
        return await fs.promises.readFile(filePath);
      } catch {
        return null;
      }
    }
    return null;
  }
}

export async function serveStaticSite(distDir: string): Promise<ServerHandle> {
  const rootDir = path.resolve(distDir);
  if (!fs.existsSync(rootDir) || !fs.statSync(rootDir).isDirectory()) {
    throw new Error(`Static dist directory does not exist: ${rootDir}`);
  }
  const realRoot = await fs.promises.realpath(rootDir);

  const baseHeaders = parseHeadersFile(path.join(rootDir, "_headers"));
  const sockets = new Set<net.Socket>();

  const sendPlain = (
    res: http.ServerResponse,
    status: number,
    method: string,
    message: string,
    extraHeaders?: Record<string, string>,
  ): void => {
    res.writeHead(status, {
      ...baseHeaders,
      ...(extraHeaders ?? {}),
      "Content-Type": "text/plain; charset=utf-8",
    });
    res.end(method === "HEAD" ? undefined : message);
  };

  const server = http.createServer((req, res) => {
    void (async () => {
      const method = (req.method ?? "GET").toUpperCase();
      if (method !== "GET" && method !== "HEAD") {
        sendPlain(res, 405, method, "Method Not Allowed", {
          Allow: "GET, HEAD",
        });
        return;
      }

      // Inspect raw request-target path BEFORE any URL normalization so WHATWG new URL()
      // cannot collapse `..` / `%2e%2e`, rewrite leading `//` into an authority, or hide
      // trailing-slash `_headers/` and backslash/NUL bypass attempts.
      const rawUrl = req.url ?? "/";
      const rawPath = rawUrl.split(/[?#]/, 1)[0] ?? "/";

      if (!rawPath.startsWith("/") || rawPath.startsWith("//")) {
        sendPlain(res, 400, method, "Bad Request");
        return;
      }

      if (/\\|%5c|\0|%00/i.test(rawPath)) {
        sendPlain(res, 400, method, "Bad Request");
        return;
      }

      const rawEncodedSegments = rawPath.split(/\/|%2f/i);
      for (const rawSeg of rawEncodedSegments) {
        let decodedSeg: string;
        try {
          decodedSeg = decodeURIComponent(rawSeg);
        } catch {
          sendPlain(res, 400, method, "Bad Request");
          return;
        }
        if (decodedSeg.includes("\\") || decodedSeg.includes("\0")) {
          sendPlain(res, 400, method, "Bad Request");
          return;
        }
        if (decodedSeg === ".." || decodedSeg === "_headers") {
          sendPlain(res, 404, method, "Not Found");
          return;
        }
      }

      let decodedPath: string;
      try {
        decodedPath = decodeURIComponent(rawPath);
      } catch {
        sendPlain(res, 400, method, "Bad Request");
        return;
      }

      if (decodedPath.includes("\\") || decodedPath.includes("\0")) {
        sendPlain(res, 400, method, "Bad Request");
        return;
      }

      const decodedSegments = decodedPath.split("/");
      if (
        decodedSegments.some((seg) => seg === ".." || seg === "_headers")
      ) {
        sendPlain(res, 404, method, "Not Found");
        return;
      }

      const hasTrailingSlash =
        decodedPath.length > 1 && decodedPath.endsWith("/");
      const cleanSegments = decodedSegments.filter(
        (seg) => seg !== "" && seg !== ".",
      );
      const pathname =
        cleanSegments.length === 0
          ? "/"
          : `/${cleanSegments.join("/")}${hasTrailingSlash ? "/" : ""}`;

      // Clean COEP-compliant stub strictly for /qed64 iframe to avoid infinite SPA self-nesting.
      // NEVER fake /snapshots/init-only/index.json or /qed64-embed here.
      if (pathname === "/qed64" || pathname === "/qed64/") {
        const body = Buffer.from(QED64_STUB_HTML, "utf8");
        res.writeHead(200, {
          ...baseHeaders,
          "Content-Type": "text/html; charset=utf-8",
          "Content-Length": String(body.length),
        });
        res.end(method === "HEAD" ? undefined : body);
        return;
      }

      const relativePath = pathname.replace(/^\/+/, "");
      const candidatePath = path.resolve(rootDir, relativePath);
      if (
        (candidatePath !== rootDir &&
          !candidatePath.startsWith(rootDir + path.sep)) ||
        path.basename(candidatePath) === "_headers"
      ) {
        sendPlain(res, 404, method, "Not Found");
        return;
      }

      let resolvedFile: string | null = null;
      try {
        const stat = await fs.promises.stat(candidatePath);
        if (stat.isFile()) {
          resolvedFile = candidatePath;
        } else if (stat.isDirectory()) {
          const realCandidateDir = await fs.promises.realpath(candidatePath);
          if (
            realCandidateDir !== realRoot &&
            !realCandidateDir.startsWith(realRoot + path.sep)
          ) {
            sendPlain(res, 404, method, "Not Found");
            return;
          }
          const indexInDir = path.join(candidatePath, "index.html");
          try {
            const idxStat = await fs.promises.stat(indexInDir);
            if (idxStat.isFile()) {
              resolvedFile = indexInDir;
            }
          } catch {
            // No index.html inside directory.
          }
        }
      } catch {
        // File does not exist directly on disk.
      }

      if (resolvedFile) {
        let realFile: string | null = null;
        try {
          realFile = await fs.promises.realpath(resolvedFile);
        } catch {
          realFile = null;
        }
        if (
          !realFile ||
          (realFile !== realRoot && !realFile.startsWith(realRoot + path.sep)) ||
          path.basename(resolvedFile) === "_headers" ||
          path.basename(realFile) === "_headers"
        ) {
          sendPlain(res, 404, method, "Not Found");
          return;
        }

        const buf = await readFileWithRetry(resolvedFile, false);
        if (buf !== null) {
          const ext = path.extname(resolvedFile).toLowerCase();
          const contentType = MIME_TYPES[ext] ?? "application/octet-stream";
          res.writeHead(200, {
            ...baseHeaders,
            "Content-Type": contentType,
            "Content-Length": String(buf.length),
          });
          res.end(method === "HEAD" ? undefined : buf);
          return;
        }
      }

      const baseName = path.basename(pathname);
      const hasFileExtension = /\.[a-zA-Z0-9]{1,8}$/.test(baseName);
      const isStrictAssetPath =
        hasFileExtension ||
        STRICT_STATIC_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
        pathname === "/qed64-embed" ||
        pathname.startsWith("/qed64-embed/");

      if (isStrictAssetPath) {
        sendPlain(res, 404, method, "Not Found");
        return;
      }

      // SPA fallback strictly for extensionless app routes.
      const indexFile = path.join(rootDir, "index.html");
      const indexBuf = await readFileWithRetry(indexFile, true);
      if (indexBuf === null) {
        sendPlain(res, 503, method, "index.html temporarily unavailable");
        return;
      }

      res.writeHead(200, {
        ...baseHeaders,
        "Content-Type": "text/html; charset=utf-8",
        "Content-Length": String(indexBuf.length),
      });
      res.end(method === "HEAD" ? undefined : indexBuf);
    })().catch(() => {
      if (!res.headersSent) {
        res.writeHead(500, {
          ...baseHeaders,
          "Content-Type": "text/plain; charset=utf-8",
        });
      }
      if (!res.writableEnded) {
        res.end("Internal Server Error");
      }
    });
  });

  server.on("connection", (socket) => {
    sockets.add(socket);
    socket.on("close", () => {
      sockets.delete(socket);
    });
  });

  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      server.off("error", reject);
      resolve();
    });
  });

  const addr = server.address();
  if (!addr || typeof addr === "string") {
    throw new Error("Failed to bind static HTTP server address");
  }
  const url = `http://127.0.0.1:${addr.port}`;

  return {
    url,
    async close(): Promise<void> {
      for (const socket of sockets) {
        socket.destroy();
      }
      sockets.clear();
      await new Promise<void>((resolve) => {
        server.close(() => resolve());
      });
    },
  };
}

async function allocateEphemeralPort(): Promise<number> {
  return await new Promise<number>((resolve, reject) => {
    const probe = net.createServer();
    probe.once("error", reject);
    probe.listen(0, "127.0.0.1", () => {
      const addr = probe.address();
      if (!addr || typeof addr === "string") {
        probe.close();
        reject(new Error("Could not allocate ephemeral TCP port"));
        return;
      }
      const { port } = addr;
      probe.close((err) => {
        if (err) reject(err);
        else resolve(port);
      });
    });
  });
}

function siteToViteBookSite(site: TargetSite): "all" | "tpil4" | "fpil" {
  return site === "hub" ? "all" : site;
}

async function terminateProcessGroup(child: ChildProcess): Promise<void> {
  if (child.exitCode !== null || child.signalCode !== null) {
    return;
  }

  const exitPromise = new Promise<void>((resolve) => {
    child.once("exit", () => resolve());
    child.once("close", () => resolve());
  });

  const sendSignal = (sig: NodeJS.Signals): void => {
    if (typeof child.pid === "number") {
      try {
        process.kill(-child.pid, sig);
        return;
      } catch {
        // Fallback to direct kill below.
      }
    }
    try {
      child.kill(sig);
    } catch {
      // Already exited.
    }
  };

  sendSignal("SIGTERM");

  let sigkillTimer: NodeJS.Timeout | undefined;
  const timeoutPromise = new Promise<void>((resolve) => {
    sigkillTimer = setTimeout(() => {
      sendSignal("SIGKILL");
      resolve();
    }, 3_000);
    sigkillTimer.unref();
  });

  await Promise.race([exitPromise, timeoutPromise]);
  if (sigkillTimer) {
    clearTimeout(sigkillTimer);
  }
  let settleTimer: NodeJS.Timeout | undefined;
  const settlePromise = new Promise<void>((resolve) => {
    settleTimer = setTimeout(resolve, 500);
    settleTimer.unref();
  });
  await Promise.race([exitPromise, settlePromise]);
  if (settleTimer) {
    clearTimeout(settleTimer);
  }
}

export async function startPreviewServer(
  repoRoot: string,
  site: TargetSite,
): Promise<ServerHandle> {
  const port = await allocateEphemeralPort();
  const url = `http://127.0.0.1:${port}`;
  const webDir = path.join(repoRoot, "apps/web");
  const localViteBin = path.join(webDir, "node_modules/.bin/vite");

  const useDirectVite = fs.existsSync(localViteBin);
  const cmd = useDirectVite ? localViteBin : "pnpm";
  const args = useDirectVite
    ? ["preview", "--port", String(port), "--strictPort", "--host", "127.0.0.1"]
    : [
        "--filter",
        "@lad/web",
        "preview",
        "--port",
        String(port),
        "--strictPort",
        "--host",
        "127.0.0.1",
      ];

  const stderrLines: string[] = [];
  const child = spawn(cmd, args, {
    cwd: useDirectVite ? webDir : repoRoot,
    env: {
      ...process.env,
      VITE_BOOK_SITE: siteToViteBookSite(site),
    },
    detached: true,
    shell: false,
    stdio: ["ignore", "ignore", "pipe"],
  });

  child.stderr?.on("data", (chunk: Buffer) => {
    const text = chunk.toString("utf8").trim();
    if (text && stderrLines.length < 20) {
      stderrLines.push(text);
    }
  });

  const spawnState: { error: Error | null } = { error: null };
  child.once("error", (err) => {
    spawnState.error = err;
  });

  let exitedEarly = false;
  let exitReason = "";
  child.once("exit", (code, signal) => {
    exitedEarly = true;
    exitReason = `code=${String(code)} signal=${String(signal)}`;
  });

  const deadline = Date.now() + 20_000;
  let ready = false;
  while (Date.now() < deadline) {
    if (spawnState.error) {
      throw new Error(
        `Failed to spawn vite preview (${cmd}): ${spawnState.error.message}`,
      );
    }
    if (exitedEarly) {
      throw new Error(
        `vite preview exited before becoming ready (${exitReason}): ${stderrLines.join(" | ")}`,
      );
    }
    try {
      const resp = await fetch(`${url}/`, { method: "HEAD" });
      if (resp.status >= 200 && resp.status < 500) {
        ready = true;
        break;
      }
    } catch {
      // Server still starting.
    }
    await new Promise((r) => setTimeout(r, 150));
  }

  if (spawnState.error) {
    throw new Error(
      `Failed to spawn vite preview (${cmd}): ${spawnState.error.message}`,
    );
  }

  if (!ready) {
    await terminateProcessGroup(child);
    throw new Error(
      `Timed out waiting for vite preview on ${url} (${stderrLines.join(" | ")})`,
    );
  }

  return {
    url,
    async close(): Promise<void> {
      await terminateProcessGroup(child);
    },
  };
}
