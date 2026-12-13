import { injectPageMeta, isAssetOrApiRequest } from "./src/lib/seo/injectMeta";
import { buildSitemapXml } from "./src/lib/seo/sitemap";
import { buildRssXml } from "./src/lib/seo/rss";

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
 *
 * EVERYTHING below the asset/sitemap checks is wrapped in one try/catch.
 * A previous version crashed real requests in production
 * (MIDDLEWARE_INVOCATION_FAILED) because Content-Length was copied
 * verbatim from the original response even though the injected HTML is a
 * different length. That's fixed, but rather than trust any single fix to
 * be the last possible failure mode, this now guarantees the middleware
 * can never 500 the site: if ANYTHING in here throws, for any reason, the
 * request just falls through to the normal, unmodified page.
 */
export default async function middleware(request: Request) {
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Live sitemap, generated fresh on every request. Own try/catch since
  // it's a separate code path from the HTML-injection logic below.
  if (pathname === "/sitemap.xml") {
    try {
      return new Response(buildSitemapXml(), {
        headers: { "content-type": "application/xml; charset=utf-8" },
      });
    } catch (error) {
      console.error("middleware sitemap generation failed:", error);
      return new Response("", { status: 500 });
    }
  }

  // Live RSS feed, same pattern as the sitemap: generated per request from
  // the share registry, with its own try/catch so it can never affect pages.
  if (pathname === "/rss.xml") {
    try {
      return new Response(buildRssXml(), {
        headers: { "content-type": "application/rss+xml; charset=utf-8" },
      });
    } catch (error) {
      console.error("middleware rss generation failed:", error);
      return new Response("", { status: 500 });
    }
  }

  // Real static files (JS/CSS/images/robots.txt/manifest) and API routes
  // pass straight through untouched.
  if (isAssetOrApiRequest(pathname)) {
    return;
  }

  try {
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

    // Don't blindly copy every header from the original response.
    // Content-Length described the ORIGINAL body's byte size — since the
    // injected HTML is a different length, keeping the old value causes a
    // declared-vs-actual body size mismatch. Content-Encoding is dropped
    // for the same reason: .text() already decoded it, so re-adding "this
    // is gzipped" on plain text output was also wrong.
    const headers = new Headers(originResponse.headers);
    headers.delete("content-length");
    headers.delete("content-encoding");

    return new Response(injected, {
      status: originResponse.status,
      headers,
    });
  } catch (error) {
    // Last-resort safety net. If literally anything above throws — the
    // fetch itself, meta resolution, anything — log it and fall through
    // to a plain, unmodified fetch instead of failing the request. A page
    // with generic meta tags is infinitely better than a 500 error page.
    console.error("middleware request handling failed:", error);
    try {
      return await fetch(request);
    } catch (fallbackError) {
      console.error("middleware fallback fetch also failed:", fallbackError);
      return new Response("", { status: 500 });
    }
  }
}

export const config = {
  matcher: "/:path*",
};
