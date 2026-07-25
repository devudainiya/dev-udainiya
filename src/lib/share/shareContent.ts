import { ShareableWork } from "./types";

/**
 * The site's public origin. Used for building absolute canonical URLs on
 * the server (where there's no `window`) and as a fallback on the client.
 * TODO: replace with your real deployed domain before going live.
 */
export const SITE_URL = "https://www.devudainiya.com";

export const SITE_NAME = "Dev Udainiya";

/** Absolute, clean, slug-based canonical URL for a work. */
export function buildShareUrl(work: ShareableWork, origin?: string): string {
  const base =
    origin ?? (typeof window !== "undefined" ? window.location.origin : SITE_URL);
  return `${base}${work.collectionPath}/${work.slug}`;
}

const DIVIDER = "━━━━━━━━━━━━━━━━━━━━━━";

/**
 * The main, beautiful literary share text — used for native share,
 * WhatsApp, Telegram, X, email body, etc.
 */
export function buildShareText(work: ShareableWork, url: string): string {
  const noun = work.readMoreNoun ?? "work";
  return [
    DIVIDER,
    "",
    work.title,
    "",
    `"${work.excerpt.trim()}"`,
    "",
    `Read the complete ${noun}`,
    url,
    "",
    `— ${work.author}`,
    "",
    DIVIDER,
  ].join("\n");
}

/** Copy Link: title + excerpt + url, no author signature block. */
export function buildCopyLinkText(work: ShareableWork, url: string): string {
  return [
    DIVIDER,
    "",
    work.title,
    "",
    `"${work.excerpt.trim()}"`,
    "",
    "Read more:",
    url,
    "",
    DIVIDER,
  ].join("\n");
}

/** Copy Quote: title + excerpt + author, no URL — for social posting. */
export function buildCopyQuoteText(work: ShareableWork): string {
  return [`"${work.excerpt.trim()}"`, "", `— ${work.title}, ${work.author}`].join("\n");
}

/** Caption text used for the Instagram "Copy Caption" action. */
export function buildInstagramCaption(work: ShareableWork, url: string): string {
  return [
    `"${work.excerpt.trim()}"`,
    "",
    `— ${work.title} · ${work.author}`,
    "",
    `Full ${work.readMoreNoun ?? "work"} on the site (link in bio) — ${url}`,
  ].join("\n");
}
