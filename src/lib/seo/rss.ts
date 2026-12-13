import { getAllShareableWorks } from "../../data/shareRegistry";
import { articles } from "../../data/articles";
import { SITE_NAME, SITE_URL } from "../share/shareContent";

/**
 * Builds rss.xml (RSS 2.0) the same way sitemap.xml is built: from the share
 * registry, so every new poem, story, article or Vimal work shows up in the
 * feed automatically, with no second list to maintain.
 *
 *  - Only articles carry a publish date today, so only they get <pubDate>.
 *    Dated items come first (newest first); undated works follow.
 *  - Placeholders ("Coming Soon", "....") are left out until they are real.
 *  - Items carry the short excerpt and link back to the page on the site.
 */

function xmlEscape(value: string): string {
  return value
    // drop characters that are illegal in XML 1.0
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function isPlaceholder(title: string, excerpt: string): boolean {
  const bareTitle = title.replace(/[.\s…]/g, "");
  return bareTitle.length === 0 || /coming\s*soon/i.test(excerpt) || /coming\s*soon/i.test(title);
}

function articleDate(id: string): Date | null {
  const raw = articles.find((a) => a.id === id)?.date;
  if (!raw) return null;
  const d = new Date(`${raw} 12:00:00 UTC`);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function buildRssXml(): string {
  const items = getAllShareableWorks()
    .filter((w) => !isPlaceholder(w.title, w.excerpt))
    .map((w) => ({
      work: w,
      date: w.collectionPath === "/articles" ? articleDate(w.id) : null,
    }))
    .sort((a, b) => {
      if (a.date && b.date) return b.date.getTime() - a.date.getTime();
      if (a.date) return -1;
      if (b.date) return 1;
      return 0;
    });

  const newest = items.find((i) => i.date)?.date;

  const itemXml = items.map(({ work, date }) => {
    const url = `${SITE_URL}${work.collectionPath}/${work.slug}`;
    return [
      "    <item>",
      `      <title>${xmlEscape(work.title.trim())}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      date ? `      <pubDate>${date.toUTCString()}</pubDate>` : "",
      `      <category>${xmlEscape(work.category)}</category>`,
      `      <dc:creator>${xmlEscape(work.author)}</dc:creator>`,
      `      <description>${xmlEscape(work.excerpt)}</description>`,
      "    </item>",
    ]
      .filter(Boolean)
      .join("\n");
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    "  <channel>",
    `    <title>${xmlEscape(SITE_NAME)}</title>`,
    `    <link>${SITE_URL}</link>`,
    `    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />`,
    "    <description>Essays, Hindi poems and stories, and writing updates by Dev Udainiya.</description>",
    "    <language>en</language>",
    newest ? `    <lastBuildDate>${newest.toUTCString()}</lastBuildDate>` : "",
    ...itemXml,
    "  </channel>",
    "</rss>",
  ]
    .filter(Boolean)
    .join("\n");
}
