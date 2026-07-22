import { hindiPieces } from "./hindi";
import { articles } from "./articles";
import { vimal } from "./vimal";
import { ShareableWork } from "../lib/share/types";
import { getSlug, dedupeSlugs } from "../lib/share/slugify";

const AUTHOR_DEV = "Dev Udainiya";
const AUTHOR_VIMAL = "Baijnath Prasad Udainiya 'Vimal'";

function excerptFrom(text: string, maxLen = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  return clean.slice(0, maxLen).replace(/\s+\S*$/, "") + "…";
}

function buildHindiPoems(): ShareableWork[] {
  const items = hindiPieces
    .filter((p) => p.category === "poem")
    .map((p) => ({
      id: p.id,
      slug: getSlug(p),
      title: p.title,
      subtitle: p.transliteration,
      excerpt: p.description || excerptFrom(p.fullText),
      author: AUTHOR_DEV,
      category: "कविता / Poem",
      collectionPath: "/hindi/poetry",
      language: "hi" as const,
      readMoreNoun: "poem",
    }));
  return dedupeSlugs(items);
}

function buildHindiStories(): ShareableWork[] {
  const items = hindiPieces
    .filter((p) => p.category === "story")
    .map((p) => ({
      id: p.id,
      slug: getSlug(p),
      title: p.title,
      subtitle: p.transliteration,
      excerpt: p.description || excerptFrom(p.fullText),
      author: AUTHOR_DEV,
      category: "कहानी / Story",
      collectionPath: "/hindi/stories",
      language: "hi" as const,
      readMoreNoun: "story",
    }));
  return dedupeSlugs(items);
}

function buildArticles(): ShareableWork[] {
  const items = articles.map((a) => ({
    id: a.id,
    slug: getSlug({ id: a.id, title: a.title }),
    title: a.title,
    excerpt: a.description,
    author: AUTHOR_DEV,
    category: a.category,
    collectionPath: "/articles",
    language: "en" as const,
    readMoreNoun: "article",
  }));
  return dedupeSlugs(items);
}

function buildVimalWorks(): ShareableWork[] {
  const items = vimal.works.map((w) => ({
    id: w.id,
    slug: getSlug({ id: w.id, title: w.title }),
    title: w.title,
    subtitle: w.type,
    excerpt: w.description || excerptFrom(w.content || ""),
    author: AUTHOR_VIMAL,
    category: w.type,
    collectionPath: "/hindi/vimal/collection",
    coverImage: vimal.author.portrait,
    language: "hi" as const,
    readMoreNoun: "work",
  }));
  return dedupeSlugs(items);
}

let cache: ShareableWork[] | null = null;

/** Every shareable work across every collection, flattened into one list. */
export function getAllShareableWorks(): ShareableWork[] {
  if (cache) return cache;
  cache = [
    ...buildHindiPoems(),
    ...buildHindiStories(),
    ...buildArticles(),
    ...buildVimalWorks(),
  ];
  return cache;
}

/** Look up a single work by its collection path + slug (used for deep links + OG tags). */
export function findShareableWork(
  collectionPath: string,
  slug: string
): ShareableWork | undefined {
  return getAllShareableWorks().find(
    (w) => w.collectionPath === collectionPath && w.slug === slug
  );
}
