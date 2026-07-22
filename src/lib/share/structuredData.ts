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

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  };
}

/** CreativeWork schema for a single poem/story/article. */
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
