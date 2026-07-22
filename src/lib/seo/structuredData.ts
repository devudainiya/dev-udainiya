import { ShareableWork } from "../share/types";
import { SITE_URL, SITE_NAME } from "../share/shareContent";

/** Person schema for the site author — helps Google associate the site with the person. */
export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dev Udainiya",
    url: SITE_URL,
    jobTitle: ["Novelist", "Developer"],
    sameAs: [] as string[], // add social profile URLs here if/when you have them
  };
}

/**
 * WebSite schema, included on every page. Carries the SearchAction so
 * Google can offer a "sitelinks search box" directly in search results,
 * wired to the real search bar on the homepage (HeroSearchBar ->
 * /articles?search=...).
 */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/articles?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/** Generic page schema for simple, non-listing pages (About, Contact, Novel, ...). */
export function webPageSchema(opts: { name: string; description: string; url: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: opts.name,
    description: opts.description,
    url: opts.url,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
  };
}

/** For pages whose job is to list multiple works (poetry list, articles list, ...). */
export function collectionPageSchema(opts: {
  name: string;
  description: string;
  url: string;
  itemCount?: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: opts.name,
    description: opts.description,
    url: opts.url,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    ...(opts.itemCount !== undefined
      ? { mainEntity: { "@type": "ItemList", numberOfItems: opts.itemCount } }
      : {}),
  };
}

/** CreativeWork (or Article, for English essays) schema for a single poem/story/article. */
export function creativeWorkSchema(work: ShareableWork, canonicalUrl: string) {
  const type = work.collectionPath === "/articles" ? "Article" : "CreativeWork";
  return {
    "@context": "https://schema.org",
    "@type": type,
    headline: work.title,
    description: work.excerpt,
    url: canonicalUrl,
    inLanguage: work.language === "hi" ? "hi" : "en",
    author: {
      "@type": "Person",
      name: work.author,
    },
    ...(work.coverImage ? { image: new URL(work.coverImage, SITE_URL).toString() } : {}),
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
