import { articles } from "../data/articles";
import { hindiPieces } from "../data/hindi";
import { vimal } from "../data/vimal";
import { archiveSections } from "../components/navigation/archive/archiveData";
import { getSlug } from "./share/slugify";

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: string;
  path: string;
  external?: boolean;
  score: number;
  matchedText: string;
}

interface SearchEntry {
  id: string;
  title: string;
  description: string;
  category: string;
  path: string;
  external?: boolean;
  keywords: string[];
}

const normalize = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

const unique = (values: string[]) =>
  Array.from(new Set(values.map((value) => value.trim()).filter(Boolean)));

const searchEntries: SearchEntry[] = [
  {
    id: "english-articles",
    title: "English Articles",
    description: "Weekly essays on power, history, governance, and strategy.",
    category: "English Articles",
    path: "/articles",
    keywords: unique([
      "english articles",
      "english writing",
      "articles",
      "essays",
      "ruler's playbook",
      "history",
      "power",
      "governance",
      "strategy",
      ...articles.flatMap((article) => [article.title, article.category, article.description]),
    ]),
  },
  {
    id: "hindi-writing",
    title: "Hindi Articles",
    description: "Hindi stories and poems from Lekhani.",
    category: "Hindi Writing",
    path: "/hindi",
    keywords: unique([
      "hindi articles",
      "hindi writing",
      "hindi poems",
      "hindi stories",
      "lekhani",
      "poetry",
      "stories",
      ...hindiPieces.flatMap((piece) => [piece.title, piece.transliteration ?? "", piece.description, piece.category]),
    ]),
  },
  ...articles.map((article) => ({
    id: `article-${article.id}`,
    title: article.title,
    description: article.description,
    category: article.category,
    path: article.link,
    external: true,
    keywords: unique([
      "english",
      "article",
      "articles",
      "essay",
      "essays",
      article.category,
      article.title,
      article.description,
      article.date,
    ]),
  })),
  ...hindiPieces.map((piece) => ({
    id: `hindi-${piece.id}`,
    title: piece.title,
    description: piece.description,
    category: piece.category === "poem" ? "Hindi Poem" : "Hindi Story",
    path: piece.category === "poem"
      ? `/hindi/poetry/${getSlug(piece)}`
      : `/hindi/stories/${getSlug(piece)}`,
    keywords: unique([
      "hindi",
      "lekhani",
      piece.category,
      piece.category === "poem" ? "poetry" : "story",
      piece.category === "poem" ? "poem" : "stories",
      piece.title,
      piece.transliteration ?? "",
      piece.description,
      piece.fullText.slice(0, 400),
    ]),
  })),
  ...vimal.works.filter((work) => work.featured).map((work) => ({
    id: `vimal-${work.id}`,
    title: work.title,
    description: work.description,
    category: `Vimal Collection / ${work.type}`,
    path: `/hindi/vimal/collection/${getSlug({ id: work.id, title: work.title, slug: work.slug })}`,
    keywords: unique([
      "vimal",
      "vimal legacy",
      "baijnath prasad udainiya",
      "author",
      "work",
      "collection",
      "literary archive",
      work.type,
      work.title,
      work.year,
      work.description,
      work.content.slice(0, 400),
    ]),
  })),
  {
    id: "author-profile",
    title: "Author Profile",
    description: vimal.biography.short || vimal.introduction,
    category: "Vimal Legacy",
    path: "/hindi/vimal/profile",
    keywords: unique([
      "author profile",
      "profile",
      "biography",
      "life",
      "philosophy",
      "vimal",
      "baijnath prasad udainiya",
      vimal.author.nameEnglish,
      vimal.author.nameHindi,
      vimal.author.profession,
      vimal.biography.short,
      vimal.biography.earlyLife.heading,
      vimal.biography.earlyLife.content,
      vimal.biography.literaryJourney.heading,
      vimal.biography.literaryJourney.content,
      vimal.biography.achievements.heading,
      vimal.biography.achievements.content,
    ]),
  },
  {
    id: "work-collection",
    title: "Work Collection",
    description: "Collected writings from the Vimal literary archive.",
    category: "Vimal Legacy",
    path: "/hindi/vimal/collection",
    keywords: unique([
      "work collection",
      "collection",
      "collected writings",
      "selected poems",
      "selected stories",
      "vimal",
      "literary archive",
      ...vimal.works.flatMap((work) => [work.title, work.type, work.description]),
    ]),
  },
  ...archiveSections.flatMap((section) =>
    section.items.map((item) => ({
      id: `category-${section.id}-${item.path}`,
      title: item.title,
      description: item.subtitle,
      category: section.title,
      path: item.path,
      keywords: unique([
        "category",
        "categories",
        section.title,
        section.subtitle,
        item.title,
        item.subtitle,
        item.path,
      ]),
    }))
  ),
];

const distance = (left: string, right: string) => {
  if (left === right) return 0;
  if (!left) return right.length;
  if (!right) return left.length;

  const previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  const current = Array.from({ length: right.length + 1 }, () => 0);

  for (let i = 1; i <= left.length; i += 1) {
    current[0] = i;
    for (let j = 1; j <= right.length; j += 1) {
      const cost = left[i - 1] === right[j - 1] ? 0 : 1;
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + cost
      );
    }
    previous.splice(0, previous.length, ...current);
  }

  return previous[right.length];
};

const isSubsequence = (needle: string, haystack: string) => {
  let index = 0;
  for (const char of haystack) {
    if (char === needle[index]) index += 1;
    if (index === needle.length) return true;
  }
  return false;
};

const scoreText = (query: string, value: string) => {
  const text = normalize(value);
  if (!query || !text) return 0;
  if (text === query) return 120;
  if (text.startsWith(query)) return 100;
  if (text.includes(query)) return 80;

  const queryWords = query.split(" ").filter(Boolean);
  const textWords = text.split(" ").filter(Boolean);
  let score = 0;

  for (const queryWord of queryWords) {
    let bestWordScore = 0;

    for (const textWord of textWords) {
      if (textWord === queryWord) bestWordScore = Math.max(bestWordScore, 70);
      else if (textWord.startsWith(queryWord)) bestWordScore = Math.max(bestWordScore, 60);
      else if (textWord.includes(queryWord)) bestWordScore = Math.max(bestWordScore, 45);
      else if (queryWord.length >= 3) {
        const editDistance = distance(queryWord, textWord);
        const tolerance = queryWord.length <= 5 ? 1 : 2;
        if (editDistance <= tolerance) {
          bestWordScore = Math.max(bestWordScore, 38 - editDistance * 6);
        } else if (isSubsequence(queryWord, textWord)) {
          bestWordScore = Math.max(bestWordScore, 24);
        }
      }
    }

    score += bestWordScore;
  }

  return score / Math.max(queryWords.length, 1);
};

const bestMatchForEntry = (entry: SearchEntry, query: string) => {
  const fields = [entry.title, entry.category, entry.description, ...entry.keywords];
  return fields.reduce(
    (best, field) => {
      const score = scoreText(query, field);
      return score > best.score ? { score, text: field } : best;
    },
    { score: 0, text: entry.title }
  );
};

export function searchArchive(query: string, limit = 7): SearchResult[] {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return [];

  return searchEntries
    .map((entry) => {
      const match = bestMatchForEntry(entry, normalizedQuery);
      return {
        id: entry.id,
        title: entry.title,
        description: entry.description,
        category: entry.category,
        path: entry.path,
        external: entry.external,
        score: match.score,
        matchedText: match.text,
      };
    })
    .filter((result) => result.score >= 24)
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
    .slice(0, limit);
}

export function getSearchableItemCount() {
  return searchEntries.length;
}

export function findHighlightRange(text: string, query: string): [number, number] | null {
  const normalizedText = normalize(text);
  const normalizedQuery = normalize(query);
  if (!normalizedText || !normalizedQuery) return null;

  const index = normalizedText.indexOf(normalizedQuery);
  if (index < 0) return null;
  return [index, index + normalizedQuery.length];
}
