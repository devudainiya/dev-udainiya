/**
 * slugify + getSlug
 * =================
 * `slugify` turns any ASCII-ish string into a clean URL segment.
 *
 * `getSlug` is what makes "future writings automatically support sharing
 * without additional coding" true: it looks for an explicit `slug` field
 * first (best option, always use this going forward), falls back to
 * slugifying a transliteration (great for Hindi pieces that have a
 * romanized title), then to slugifying the title itself (works fine for
 * English titles), and only as a last resort falls back to the raw id
 * (still unique, just less pretty — better than crashing or colliding).
 */
export function slugify(input: string): string {
  return input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // strip accents
    .replace(/[^\p{L}\p{N}]+/gu, "-") // non letter/number -> dash (keeps Devanagari etc.)
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
}

interface SlugSource {
  id: string;
  slug?: string;
  title: string;
  transliteration?: string;
}

export function getSlug(item: SlugSource): string {
  if (item.slug && item.slug.trim()) return slugify(item.slug);
  if (item.transliteration && /[a-zA-Z]/.test(item.transliteration)) {
    return slugify(item.transliteration);
  }
  if (/[a-zA-Z]/.test(item.title)) return slugify(item.title);
  return slugify(item.id) || item.id;
}

/** Ensures uniqueness within a single collection by appending -2, -3, ... */
export function dedupeSlugs<T extends { slug: string }>(items: T[]): T[] {
  const seen = new Map<string, number>();
  return items.map((item) => {
    const count = seen.get(item.slug) ?? 0;
    seen.set(item.slug, count + 1);
    if (count === 0) return item;
    return { ...item, slug: `${item.slug}-${count + 1}` };
  });
}
