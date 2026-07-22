import { findShareableWork } from "../../data/shareRegistry";
import { matchSlugRoute } from "../share/routeMatch";
import { buildShareUrl, SITE_NAME, SITE_URL } from "../share/shareContent";
import { STATIC_ROUTES } from "./staticRoutes";
import { creativeWorkSchema, personSchema, websiteSchema, breadcrumbSchema } from "./structuredData";

export interface PageMeta {
  title: string;
  description: string;
  canonicalPath: string; // relative path, e.g. "/hindi/poetry/seemant"
  ogType: "website" | "article";
  ogImage?: string;
  structuredData: object[];
  language: "en" | "hi";
  keywords: string[];
  author: string;
  /** True for pages that shouldn't be indexed (currently unused, reserved for drafts/previews). */
  noIndex?: boolean;
}

const DEFAULT_OG_IMAGE = `${SITE_URL}/favicon.png`;
const DEFAULT_AUTHOR = "Dev Udainiya";

const PAGES_WITH_PERSON_SCHEMA = new Set(["/", "/about"]);

/**
 * Resolves everything needed for <title>/<meta>/JSON-LD for any path in
 * the app: an individual work (via shareRegistry), a known static page
 * (via staticRoutes), or an unknown path (safe generic fallback).
 */
export function resolvePageMeta(pathname: string): PageMeta {
  const slugMatch = matchSlugRoute(pathname);
  if (slugMatch) {
    const work = findShareableWork(slugMatch.collectionPath, slugMatch.slug);
    if (work) {
      const canonicalUrl = buildShareUrl(work, SITE_URL);
      const collectionLabel = work.collectionPath
        .split("/")
        .filter(Boolean)
        .pop();
      return {
        title: `${work.title} — ${work.author}`,
        description: work.excerpt,
        canonicalPath: pathname,
        ogType: "article",
        ogImage: work.coverImage ? new URL(work.coverImage, SITE_URL).toString() : DEFAULT_OG_IMAGE,
        language: work.language,
        keywords: [work.title, work.subtitle, work.category, work.author, collectionLabel].filter(
          (v): v is string => Boolean(v)
        ),
        author: work.author,
        structuredData: [
          creativeWorkSchema(work, canonicalUrl),
          breadcrumbSchema([
            { name: "Home", url: SITE_URL },
            { name: collectionLabel ?? "Collection", url: `${SITE_URL}${work.collectionPath}` },
            { name: work.title, url: canonicalUrl },
          ]),
        ],
      };
    }
  }

  const staticRoute = STATIC_ROUTES.find((r) => r.path === pathname);
  if (staticRoute) {
    const structuredData: object[] = [websiteSchema()];
    if (PAGES_WITH_PERSON_SCHEMA.has(staticRoute.path)) structuredData.push(personSchema());

    return {
      title: staticRoute.title,
      description: staticRoute.description,
      canonicalPath: staticRoute.path,
      ogType: "website",
      ogImage: DEFAULT_OG_IMAGE,
      language: staticRoute.language,
      keywords: staticRoute.keywords,
      author: DEFAULT_AUTHOR,
      structuredData,
    };
  }

  // Unknown path (typo'd URL, future page not yet added to staticRoutes,
  // etc.) — still return sensible defaults rather than leaving the page
  // with no meta at all.
  return {
    title: SITE_NAME,
    description:
      "Dev Udainiya writes fiction and essays on power and governance, in English and Hindi.",
    canonicalPath: pathname,
    ogType: "website",
    ogImage: DEFAULT_OG_IMAGE,
    language: "en",
    keywords: ["Dev Udainiya"],
    author: DEFAULT_AUTHOR,
    structuredData: [websiteSchema()],
  };
}
