import { findShareableWork, getAllShareableWorks } from "../../data/shareRegistry";
import { matchSlugRoute } from "../share/routeMatch";
import { buildShareUrl, SITE_NAME, SITE_URL } from "../share/shareContent";
import { STATIC_ROUTES } from "./staticRoutes";
import {
  creativeWorkSchema,
  personSchema,
  websiteSchema,
  webPageSchema,
  collectionPageSchema,
  breadcrumbSchema,
} from "./structuredData";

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
      const collectionLabel = work.collectionPath.split("/").filter(Boolean).pop();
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
          websiteSchema(),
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
    const canonicalUrl = `${SITE_URL}${staticRoute.path}`;
    const structuredData: object[] = [websiteSchema()];

    if (staticRoute.pageType === "website") {
      structuredData.push(personSchema());
    } else if (staticRoute.pageType === "collection") {
      const itemCount = (staticRoute.collectionPaths ?? []).reduce(
        (sum, cp) => sum + getAllShareableWorks().filter((w) => w.collectionPath === cp).length,
        0
      );
      structuredData.push(
        collectionPageSchema({
          name: staticRoute.title,
          description: staticRoute.description,
          url: canonicalUrl,
          itemCount,
        })
      );
      if (staticRoute.path !== "/") {
        structuredData.push(
          breadcrumbSchema([
            { name: "Home", url: SITE_URL },
            { name: staticRoute.title, url: canonicalUrl },
          ])
        );
      }
    } else {
      structuredData.push(
        webPageSchema({ name: staticRoute.title, description: staticRoute.description, url: canonicalUrl })
      );
      structuredData.push(
        breadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: staticRoute.title, url: canonicalUrl },
        ])
      );
    }

    if (PAGES_WITH_PERSON_SCHEMA.has(staticRoute.path) && staticRoute.pageType !== "website") {
      structuredData.push(personSchema());
    }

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

  // Unknown path (typo'd URL, a real 404, or a future page not yet added
  // to staticRoutes) — still return sensible defaults rather than leaving
  // the page with no meta at all, but mark it noIndex: a URL that doesn't
  // correspond to a real page should never end up in Google's index just
  // because the server technically responds 200 (unavoidable for a
  // client-routed SPA without a much bigger architecture change).
  return {
    title: `Page Not Found — ${SITE_NAME}`,
    description: "The page you're looking for doesn't exist.",
    canonicalPath: pathname,
    ogType: "website",
    ogImage: DEFAULT_OG_IMAGE,
    language: "en",
    keywords: [],
    author: DEFAULT_AUTHOR,
    structuredData: [websiteSchema()],
    noIndex: true,
  };
}
