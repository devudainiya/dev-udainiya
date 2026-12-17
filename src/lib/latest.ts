import { articles } from "../data/articles";
import { hindiPieces } from "../data/hindi";
import { getAllShareableWorks } from "../data/shareRegistry";
import type { ShareableWork } from "./share/types";

/**
 * What the Home page shows as "from the desk", worked out from your data
 * files. Nothing here is a hand-kept list: add or publish a piece in
 * articles.ts / hindi.ts / vimal.ts and it appears on its own.
 *
 * How "newest" is decided:
 *  - Articles: by their `date`, newest first (file order doesn't matter).
 *  - Hindi poems & stories: only pieces marked status "published", newest
 *    `datePublished` first. Drafts never show.
 *  - Vimal works have no dates, so the LAST entry in vimal.ts counts as the
 *    newest. Append new Vimal works at the end.
 */

/** "Coming Soon" entries and "...." titles are never shown as real work. */
export function isPlaceholderWork(title: string, excerpt: string): boolean {
  const bareTitle = title.replace(/[.\s…]/g, "");
  return bareTitle.length === 0 || /coming\s*soon/i.test(excerpt) || /coming\s*soon/i.test(title);
}

/** Parses dates like "July 31, 2026", "2026-06-01" (also tolerates "June 18 , 2026"). */
export function parseDate(raw: string | undefined): Date | null {
  if (!raw) return null;
  const clean = raw.replace(/\s+,/, ",").trim();
  const d = /^\d{4}-\d{2}-\d{2}$/.test(clean) ? new Date(`${clean}T12:00:00Z`) : new Date(`${clean} 12:00:00 UTC`);
  return Number.isNaN(d.getTime()) ? null : d;
}

function realWorks(): ShareableWork[] {
  return getAllShareableWorks().filter((w) => !isPlaceholderWork(w.title, w.excerpt));
}

/** Real articles, newest first. */
export function getArticlesNewestFirst(): { work: ShareableWork; label: string }[] {
  return realWorks()
    .filter((w) => w.collectionPath === "/articles")
    .map((work) => {
      const raw = articles.find((a) => a.id === work.id)?.date;
      return { work, raw, date: parseDate(raw) };
    })
    .sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0))
    .map(({ work, raw }) => ({ work, label: (raw ?? "").replace(/\s+,/, ",").trim() }));
}

/** Newest published Hindi piece of one kind, as a shareable work (or undefined). */
function newestPublishedHindi(category: "poem" | "story"): ShareableWork | undefined {
  const path = category === "poem" ? "/hindi/poetry" : "/hindi/stories";
  const piece = hindiPieces
    .filter((p) => p.category === category && p.status === "published")
    .filter((p) => !isPlaceholderWork(p.title, p.description))
    .sort((a, b) => (parseDate(b.datePublished)?.getTime() ?? 0) - (parseDate(a.datePublished)?.getTime() ?? 0))[0];
  if (!piece) return undefined;
  return getAllShareableWorks().find((w) => w.id === piece.id && w.collectionPath === path);
}

/** The newest real piece of each shelf: essay, Hindi poem, Hindi story, Vimal work. */
export function getLatestPerCollection(): ShareableWork[] {
  const vimal = [...realWorks()].reverse().find((w) => w.collectionPath === "/hindi/vimal/collection");
  const picks = [
    getArticlesNewestFirst()[0]?.work,
    newestPublishedHindi("poem"),
    newestPublishedHindi("story"),
    vimal,
  ];
  return picks.filter((w): w is ShareableWork => Boolean(w));
}
