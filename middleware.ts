import { injectPageMeta, isAssetOrApiRequest } from "./src/lib/seo/injectMeta";
import { buildSitemapXml } from "./src/lib/seo/sitemap";

/**
 * Vercel deploys your site as static files (from `dist/`, per vercel.json)
 * plus this Edge Middleware, which runs in front of every request. This
 * is the Vercel-native replacement for what server.ts does with Express
 * on a normal Node host — same injectPageMeta() logic, same result, just
 * running at the edge instead of a long-lived process, because Vercel
 * doesn't run `app.listen()`-style servers.
 *
 * If you deploy this project somewhere that DOES run a persistent Node
 * process (Render, Railway, a VPS), you don't need this file — use
 * server.ts there instead. This file only matters for Vercel.
 */
export default async function middleware(request: Request) {
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Live sitemap, generated fresh on every request from the same data
  // every other part of the app uses — no separate static file to forget
  // to regenerate.
  if (pathname === "/sitemap.xml") {
    return new Response(buildSitemapXml(), {
      headers: { "content-type": "application/xml; charset=utf-8" },
    });
  }

  // Real static files (JS/CSS/images/robots.txt/manifest) and API routes
  // pass straight through untouched.
  if (isAssetOrApiRequest(pathname)) {
    return;
  }

  // Fetch what Vercel would have served anyway (this resolves through
  // vercel.json's SPA rewrite to index.html for any app route), then
  // inject the correct per-page meta into that exact HTML before it
  // reaches the browser or a crawler.
  const originResponse = await fetch(request);
  const contentType = originResponse.headers.get("content-type") ?? "";
  if (!contentType.includes("text/html")) {
    return originResponse;
  }

  const html = await originResponse.text();
  const canonicalUrl = `${url.origin}${pathname}`;
  const injected = injectPageMeta(html, pathname, canonicalUrl);

  return new Response(injected, {
    status: originResponse.status,
    headers: originResponse.headers,
  });
}

export const config = {
  matcher: "/:path*",
};
