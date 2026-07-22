/**
 * ShareableWork
 * =============
 * The single shape every literary collection (Hindi Poems, Hindi Stories,
 * English Articles, Vimal Collection, and any future collection) must be
 * mapped to in order to plug into the sharing system.
 *
 * Nothing about this type is tied to Hindi vs English, poem vs story, or
 * in-page reader vs external link — that's the whole point. Add a new
 * collection later, map its items to this shape once in
 * `src/data/shareRegistry.ts`, and sharing (button, panel, card, OG tags,
 * copy link/quote) works automatically.
 */
export interface ShareableWork {
  /** Stable id from the source data (used for React keys, not URLs). */
  id: string;

  /** URL-safe slug, unique within `collectionPath`. e.g. "nadi-kinare" */
  slug: string;

  /** Display title, kept in whatever script it was written in. */
  title: string;

  /** Optional secondary line (transliteration, English title, etc). */
  subtitle?: string;

  /** Short excerpt used in share text, the share card, and OG description. */
  excerpt: string;

  /** Author display name. */
  author: string;

  /** Small category label, e.g. "कविता / Poem" or "History & Power". */
  category: string;

  /** Base route of the collection this work lives in, e.g. "/hindi/poetry" */
  collectionPath: string;

  /** Optional cover image (root-relative or absolute) for OG + share card. */
  coverImage?: string;

  /** Drives typography/word-choice nuances (e.g. "work" vs "article"). */
  language: "en" | "hi";

  /**
   * Word used in "Read the complete {noun}" share text.
   * Defaults to "work" if omitted.
   */
  readMoreNoun?: string;
}
