import { hindiPieces } from "../../data/hindi";
import { articles } from "../../data/articles";
import { getSlug } from "../share/slugify";
import { parseDate } from "../latest";

export interface FeedItem {
  title: string;
  path: string;
  description: string;
  pubDate: string;
  kind: "poem" | "story" | "article";
}

export function buildFeedItems(): FeedItem[] {
  const items: FeedItem[] = [];

  for (const piece of hindiPieces) {
    if (piece.status !== "published" || !piece.datePublished) continue;
    const section = piece.category === "poem" ? "poetry" : "stories";
    items.push({
      title: piece.title,
      path: `/hindi/${section}/${piece.slug}`,
      description: piece.description,
      pubDate: parseDate(piece.datePublished)?.toISOString() ?? piece.datePublished,
      kind: piece.category,
    });
  }

  for (const article of articles) {
    if (!article.fullTextHi || !article.titleHi) continue;
    items.push({
      title: article.titleHi,
      path: `/articles/${getSlug({ id: article.id, title: article.title })}`,
      description: `${article.descriptionHi ?? ""} — अंग्रेज़ी मूल: ${article.link}`,
      pubDate: parseDate(article.date)?.toISOString() ?? article.date,
      kind: "article",
    });
  }

  return items.sort(
    (a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
  );
}