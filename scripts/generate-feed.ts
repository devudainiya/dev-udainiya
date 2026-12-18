import { writeFileSync } from "fs";
import { buildFeedItems } from "../src/lib/feed/buildFeedItems";
import { SITE_URL } from "../src/lib/share/shareContent";

function cdata(text: string): string {
  return `<![CDATA[${text}]]>`;
}

function buildRssXml(): string {
  const items = buildFeedItems().filter((item) => !Number.isNaN(new Date(item.pubDate).getTime()));
  const itemsXml = items
    .map((item) => {
      const url = `${SITE_URL}${item.path}`;
      return [
        "  <item>",
        `    <title>${cdata(item.title)}</title>`,
        `    <link>${url}</link>`,
        `    <guid isPermaLink="true">${url}</guid>`,
        `    <description>${cdata(item.description)}</description>`,
        `    <pubDate>${new Date(item.pubDate).toUTCString()}</pubDate>`,
        `    <category>${item.kind}</category>`,
        "  </item>",
      ].join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "<channel>",
    "  <title>लेखनी — Dev Udainiya</title>",
    `  <link>${SITE_URL}/hindi</link>`,
    "  <description>Hindi stories, poems, and translated essays, as they're written.</description>",
    `  <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />`,
    "  <language>hi</language>",
    `  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>`,
    itemsXml,
    "</channel>",
    "</rss>",
  ].join("\n");
}

writeFileSync("public/feed.xml", buildRssXml(), "utf-8");
console.log(`feed.xml written with ${buildFeedItems().length} item(s)`);