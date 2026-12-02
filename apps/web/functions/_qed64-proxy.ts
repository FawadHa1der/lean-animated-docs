const DEFAULT_QED64_UPSTREAM = "https://qed64.fawadworkaddress.workers.dev";

interface ServiceBinding {
  fetch(input: Request | string, init?: RequestInit): Promise<Response>;
}

export interface Qed64PagesContext {
  request: Request;
  env: {
    QED64?: ServiceBinding;
    QED64_UPSTREAM?: string;
  };
}

export async function proxyToQed64(
  context: Qed64PagesContext,
  overridePathname?: string
): Promise<Response> {
  const { request, env } = context;

  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method Not Allowed", {
      status: 405,
      headers: {
        Allow: "GET, HEAD",
        "Cache-Control": "no-store",
        "Cross-Origin-Opener-Policy": "same-origin",
        "Cross-Origin-Embedder-Policy": "require-corp",
        "Cross-Origin-Resource-Policy": "same-origin"
      }
    });
  }

  const incoming = new URL(request.url);
  const upstreamOrigin = (env.QED64_UPSTREAM || DEFAULT_QED64_UPSTREAM).replace(
    /\/+$/,
    ""
  );
  const targetPath = overridePathname ?? incoming.pathname;
  const targetUrl = new URL(`${targetPath}${incoming.search}`, upstreamOrigin);

  const forwardHeaders = new Headers();
  for (const name of ["range", "if-none-match", "if-modified-since", "accept"]) {
    const value = request.headers.get(name);
    if (value) forwardHeaders.set(name, value);
  }

  const upstreamRequest = new Request(targetUrl.toString(), {
    method: request.method,
    headers: forwardHeaders,
    redirect: "follow"
  });

  let upstreamRes: Response;
  try {
    upstreamRes = env.QED64
      ? await env.QED64.fetch(upstreamRequest)
      : await fetch(upstreamRequest);
  } catch (err) {
    return new Response(
      `QED64 upstream unreachable: ${err instanceof Error ? err.message : String(err)}`,
      {
        status: 502,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
          "Cross-Origin-Opener-Policy": "same-origin",
          "Cross-Origin-Embedder-Policy": "require-corp",
          "Cross-Origin-Resource-Policy": "same-origin"
        }
      }
    );
  }

  const outHeaders = new Headers(upstreamRes.headers);
  outHeaders.set("Cross-Origin-Opener-Policy", "same-origin");
  outHeaders.set("Cross-Origin-Embedder-Policy", "require-corp");
  outHeaders.set("Cross-Origin-Resource-Policy", "same-origin");
  if (incoming.searchParams.get("dip") === "1") {
    outHeaders.set("Document-Isolation-Policy", "isolate-and-require-corp");
  }

  return new Response(upstreamRes.body, {
    status: upstreamRes.status,
    statusText: upstreamRes.statusText,
    headers: outHeaders
  });
}
