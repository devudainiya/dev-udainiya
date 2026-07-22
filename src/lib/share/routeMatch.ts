/**
 * Every "/<collection>/<slug>" pattern in the app, in one place, so the
 * OG/meta injection, the SEO resolver, and the sitemap generator all agree
 * on what counts as a "work page" without repeating the regex list three
 * times.
 */
export const SLUG_ROUTES: { pattern: RegExp; collectionPath: string }[] = [
  { pattern: /^\/hindi\/poetry\/([^/]+)\/?$/, collectionPath: "/hindi/poetry" },
  { pattern: /^\/hindi\/stories\/([^/]+)\/?$/, collectionPath: "/hindi/stories" },
  { pattern: /^\/articles\/([^/]+)\/?$/, collectionPath: "/articles" },
  { pattern: /^\/hindi\/vimal\/collection\/([^/]+)\/?$/, collectionPath: "/hindi/vimal/collection" },
];

export function matchSlugRoute(urlPath: string): { collectionPath: string; slug: string } | null {
  for (const route of SLUG_ROUTES) {
    const match = urlPath.match(route.pattern);
    if (match) {
      return { collectionPath: route.collectionPath, slug: decodeURIComponent(match[1]) };
    }
  }
  return null;
}
