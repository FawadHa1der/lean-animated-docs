import { proxyToQed64, type Qed64PagesContext } from "./_qed64-proxy";

export const onRequest = (context: Qed64PagesContext) =>
  proxyToQed64(context, "/qed64-build.json");
