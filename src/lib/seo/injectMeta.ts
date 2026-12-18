import { resolvePageMeta } from "./resolveMeta";
import { SITE_NAME, SITE_URL } from "../share/shareContent";

/**
 * Shared between server.ts (Node, used on Render/Railway/a VPS/local dev)
 * and middleware.ts (Vercel Edge Runtime — no Node `fs`, so it fetches the
 * already-built HTML instead of reading it off disk). Both call this same
 * function so the actual tags injected can never drift between the two.
 */

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Real files, API calls, and dev-server-only internal paths never get the HTML meta treatment. */
export function isAssetOrApiRequest(urlPath: string): boolean {
  if (urlPath.startsWith("/api/") || urlPath.startsWith("/@") || urlPath.startsWith("/src/")) {
    return true;
  }
  // /sitemap.xml is the one ".xxx"-looking path that SHOULD be treated
  // as content (it's generated, not a static file) — callers handle it
  // separately before reaching this check.
  return /\.[a-zA-Z0-9]+$/.test(urlPath) && !urlPath.endsWith(".html");
}

export function injectPageMeta(html: string, pathname: string, canonicalUrl: string): string {
  const meta = resolvePageMeta(pathname);
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const image = meta.ogImage ?? "";
  const keywords = escapeHtml(meta.keywords.join(", "));
  const author = escapeHtml(meta.author);
  const robotsContent = meta.noIndex ? "noindex, nofollow" : "index, follow";
  const jsonLd = meta.structuredData
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join("\n    ");

  const metaTags = `
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="keywords" content="${keywords}" />
    <meta name="author" content="${author}" />
    <meta name="robots" content="${robotsContent}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" type="application/rss+xml" title="${escapeHtml(SITE_NAME)}" href="${SITE_URL}/rss.xml" />
    <link rel="alternate" type="application/rss+xml" title="लेखनी — हिंदी रचनाएँ" href="${SITE_URL}/feed.xml" />
    <meta property="og:type" content="${meta.ogType}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />
    <meta property="og:locale" content="${meta.language === "hi" ? "hi_IN" : "en_US"}" />
    ${meta.ogType === "article" ? `<meta property="article:author" content="${author}" />` : ""}
    ${image ? `<meta property="og:image" content="${image}" />` : ""}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    ${image ? `<meta name="twitter:image" content="${image}" />` : ""}
    ${jsonLd}
`;

  return html
    .replace(/<title>.*?<\/title>/i, "")
    .replace(/<meta\s+name=["']description["'][^>]*>/i, "")
    .replace(/<link\s+rel=["']canonical["'][^>]*>/i, "")
    .replace(/<html([^>]*)\slang=["'][^"']*["']/i, `<html$1 lang="${meta.language}"`)
    .replace("</head>", `${metaTags}</head>`);
}
