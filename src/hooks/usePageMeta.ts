import { useEffect } from "react";
import { resolvePageMeta } from "../lib/seo/resolveMeta";

function setMetaTag(attr: "name" | "property", key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

/**
 * The server already sends the correct <title>/<meta>/JSON-LD on first
 * load (what matters for Google and link-preview crawlers, which mostly
 * don't run client JS). This hook just keeps the browser tab in sync
 * during in-app navigation, so the title bar doesn't go stale after the
 * first click. Call once, high in the tree, with the current pathname.
 */
export function usePageMeta(pathname: string) {
  useEffect(() => {
    const meta = resolvePageMeta(pathname);
    document.title = meta.title;
    setMetaTag("name", "description", meta.description);
    setCanonical(`${window.location.origin}${meta.canonicalPath}`);
    setMetaTag("property", "og:title", meta.title);
    setMetaTag("property", "og:description", meta.description);
    setMetaTag("property", "og:type", meta.ogType);
    if (meta.ogImage) setMetaTag("property", "og:image", meta.ogImage);
  }, [pathname]);
}
