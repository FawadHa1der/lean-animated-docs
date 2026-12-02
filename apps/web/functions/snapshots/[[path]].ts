import { proxyToQed64, type Qed64PagesContext } from "../_qed64-proxy";

const INIT_ONLY_PREFIX = "/snapshots/init-only/";

function isolationHeaders(extra: Record<string, string> = {}): Record<string, string> {
  return {
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Embedder-Policy": "require-corp",
    "Cross-Origin-Resource-Policy": "same-origin",
    ...extra
  };
}

export const onRequest = async (context: Qed64PagesContext): Promise<Response> => {
  const incoming = new URL(context.request.url);
  const { pathname } = incoming;

  // Serve a strictly Lean-core-only snapshot index (filters out Mathlib so
  // chooseSnapshots and selfWiden can never pull the 316 MB Mathlib snapshot).
  if (pathname === `${INIT_ONLY_PREFIX}index.json`) {
    if (context.request.method !== "GET" && context.request.method !== "HEAD") {
      return new Response("Method Not Allowed", {
        status: 405,
        headers: isolationHeaders({
          Allow: "GET, HEAD",
          "Cache-Control": "no-store"
        })
      });
    }

    const upstream = await proxyToQed64(context, "/snapshots/index.json");
    if (!upstream.ok) return upstream;

    const rawText = await upstream.text();
    let parsed: { schema?: unknown; snapshots?: Array<{ name?: unknown }> };
    try {
      parsed = JSON.parse(rawText) as typeof parsed;
    } catch {
      return new Response("Upstream snapshot index is not valid JSON", {
        status: 502,
        headers: isolationHeaders({
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store"
        })
      });
    }

    if (!parsed || !Array.isArray(parsed.snapshots)) {
      return new Response("Upstream snapshot index is malformed", {
        status: 502,
        headers: isolationHeaders({
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store"
        })
      });
    }

    const initOnly = {
      ...parsed,
      snapshots: parsed.snapshots.filter((entry) => entry?.name === "init")
    };
    const body = JSON.stringify(initOnly, null, 2);
    const headers = isolationHeaders({
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate"
    });
    return new Response(context.request.method === "HEAD" ? null : body, {
      status: 200,
      headers
    });
  }

  // QED64 re-roots `/snapshots/<file>` -> `/snapshots/init-only/<file>` when
  // booted with `?snapshots=snapshots/init-only`. Map those reads straight back
  // to upstream `/snapshots/<file>` so Range/caching/streaming stay untouched.
  if (pathname.startsWith(INIT_ONLY_PREFIX)) {
    const fileSegment = pathname.slice(INIT_ONLY_PREFIX.length);
    if (!fileSegment || fileSegment.includes("/") || fileSegment.includes("..")) {
      return new Response("Not Found", {
        status: 404,
        headers: isolationHeaders({ "Cache-Control": "no-store" })
      });
    }
    return proxyToQed64(context, `/snapshots/${fileSegment}`);
  }

  return proxyToQed64(context);
};
