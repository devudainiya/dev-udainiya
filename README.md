# Sharing System — Install Guide

No new npm packages needed. Everything uses libraries already in your
package.json (framer-motion, lucide-react, react-icons, react-router-dom).

## 1. Brand new files — just copy these into your project at the same path

    src/lib/share/types.ts
    src/lib/share/slugify.ts
    src/lib/share/shareContent.ts
    src/lib/share/platforms.ts
    src/lib/share/shareCard.ts
    src/data/shareRegistry.ts
    src/hooks/useShare.ts
    src/components/share/ShareButton.tsx
    src/components/share/SharePanel.tsx

## 2. Existing files — REPLACE the whole file with the version here

    src/data/hindi.ts            (added `slug` field to each poem/story)
    src/data/articles.ts         (added optional `slug` field to interface)
    src/data/vimal.ts            (fixed duplicate "poem-1" id bug + added slugs)
    src/components/HindiCard.tsx (added Share seal button)
    src/components/ArticleCard.tsx (added Share seal button)
    src/pages/EnglishWriting.tsx (wired Share button to each article)
    src/pages/HindiPoetry.tsx    (added slug deep-linking + Share button)
    src/pages/HindiStories.tsx   (added slug deep-linking + Share button)
    src/pages/HindiWriting.tsx   (wired Share button to each card)
    src/pages/vimal/VimalCollection.tsx (added slug deep-linking + Share button)
    src/AppRoutes.tsx            (added 4 new slug routes, nothing removed)
    server.ts                    (added Open Graph meta injection for slug routes)

## 3. One thing to edit yourself

Open `src/lib/share/shareContent.ts` and change:

    export const SITE_URL = "https://devudainiya.com";

to your real deployed domain before you go live — this is what gets used
in every share link, OG tag, and QR code.

## 4. Sanity check after copying

    npm run lint      # tsc --noEmit — should show 0 errors
    npm run dev        # click a Share seal on any card, test a platform button
    npm run build && npm start   # then visit e.g. /hindi/poetry/seemant and
                                  # check "view page source" for the injected
                                  # <meta property="og:title" ...> tags

## What you get, automatically, for every current AND future work

- A gold wax-seal Share button on every card
- A floating manuscript-style share panel (fade → paper unfolds → icons
  appear in sequence)
- Native device share sheet first (when available), else WhatsApp,
  Telegram, Facebook, X, LinkedIn, Reddit, Pinterest, Email
- Instagram → copies a ready caption + offers the downloadable card
  (Instagram can't be shared to directly from a website)
- Substack → copies a formatted link (Substack has no web share API)
- Copy Link (title + excerpt + url) and Copy Quote (title + excerpt +
  author, no url) as separate actions
- A dynamically generated, downloadable manuscript-style PNG share card
  (gold accents, paper texture, optional QR code) — not a screenshot
- Clean per-work URLs: /hindi/poetry/seemant, /hindi/stories/..,
  /hindi/vimal/collection/.., /articles/..
- Real server-rendered Open Graph tags per work, so WhatsApp/Facebook/
  LinkedIn/X previews show the actual poem's title + excerpt, not your
  homepage

To add a new poem/story next month: just add it to `src/data/hindi.ts`
with a `slug`. Nothing else needs to change — sharing, the reader deep
link, and OG tags all pick it up automatically through the registry.
