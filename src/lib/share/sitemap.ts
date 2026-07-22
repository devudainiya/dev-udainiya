import { getAllShareableWorks } from "../../data/shareRegistry";
import { STATIC_ROUTES } from "./staticRoutes";
import { SITE_URL } from "../share/shareContent";

function urlEntry(loc: string, changefreq: string, priority: number): string {
  return [
    "  <url>",
    `    <loc>${loc}</loc>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority.toFixed(1)}</priority>`,
    "  </url>",
  ].join("\n");
}

/**
 * Builds sitemap.xml from two sources, both already single-source-of-truth
 * elsewhere in the app:
 *  - STATIC_ROUTES (about, contact, collection landing pages, ...)
 *  - every work in the share registry (every poem, story, article — future
 *    ones included automatically, no manual list to maintain)
 */
export function buildSitemapXml(): string {
  const staticEntries = STATIC_ROUTES.map((route) =>
    urlEntry(`${SITE_URL}${route.path}`, route.changefreq, route.priority)
  );

  const workEntries = getAllShareableWorks().map((work) =>
    urlEntry(`${SITE_URL}${work.collectionPath}/${work.slug}`, "monthly", 0.65)
  );

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...staticEntries,
    ...workEntries,
    "</urlset>",
  ].join("\n");
}
