import { QED64_EMBED_CSP, renderQed64EmbedHtml } from "./_qed64-embed-html";
import type { Qed64PagesContext } from "./_qed64-proxy";

export const onRequest = (context: Qed64PagesContext): Response => {
  if (context.request.method !== "GET" && context.request.method !== "HEAD") {
    return new Response("Method Not Allowed", {
      status: 405,
      headers: { Allow: "GET, HEAD", "Cache-Control": "no-store" }
    });
  }

  const incoming = new URL(context.request.url);
  const env = incoming.searchParams.get("env") === "mathlib" ? "mathlib" : "init";
  const useDip = incoming.searchParams.get("dip") === "1";
  const html = renderQed64EmbedHtml(env, useDip);

  const headers: Record<string, string> = {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "public, max-age=0, must-revalidate",
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Embedder-Policy": "require-corp",
    "Cross-Origin-Resource-Policy": "cross-origin",
    "Content-Security-Policy": QED64_EMBED_CSP
  };
  if (useDip) {
    headers["Document-Isolation-Policy"] = "isolate-and-require-corp";
  }

  return new Response(context.request.method === "HEAD" ? null : html, {
    status: 200,
    headers
  });
};
