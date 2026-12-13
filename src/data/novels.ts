// ─────────────────────────────────────────────────────────────────────────────
// Hindi novel "अपरिभाषित" (Aparibhashit) — everything the Novel page shows
// about it lives in this one file. Edit here; no need to touch Novel.tsx.
// ─────────────────────────────────────────────────────────────────────────────

export type Bilingual = { en: string; hi: string };

export interface DemoChapter {
  id: string;
  /** Small label on the card, e.g. "Demo Chapter 1" */
  label: Bilingual;
  /** Optional chapter title. Leave "" to show only the label. */
  title: string;
  /**
   * ✏️ PASTE THE CHAPTER TEXT HERE (between the backticks).
   * Leave a blank line between paragraphs. While this is empty the card
   * shows "Coming soon" and cannot be opened, so nothing half-finished
   * goes public.
   */
  text: string;
}

export const aparibhashit = {
  // ✏️ Titles
  titleHi: "अपरिभाषित",
  titleEn: "Aparibhashit",

  // ✏️ Small line above the title, and the line under the cover
  tag: { en: "A HINDI NOVEL", hi: "हिंदी उपन्यास" } as Bilingual,
  coverGenre: { en: "Hindi Novel", hi: "हिंदी उपन्यास" } as Bilingual,

  // ✏️ Description shown next to the cover
  description: {
    en: "A Hindi novel by Dev Udainiya, currently seeking a publisher. Read two demo chapters below.",
    hi: "हिंदी उपन्यास, जो इस समय प्रकाशक की तलाश में है। नीचे दो नमूना अध्याय पढ़ें।",
  } as Bilingual,

  // ✏️ Status line
  statusLabel: { en: "Status", hi: "स्थिति" } as Bilingual,
  status: { en: "Seeking a publisher", hi: "प्रकाशक की तलाश में" } as Bilingual,

  // ✏️ Heading above the two chapter cards
  demoHeading: { en: "Demo Chapters", hi: "नमूना अध्याय" } as Bilingual,

  demoChapters: [
    {
      id: "demo-1",
      label: { en: "Demo Chapter 1", hi: "नमूना अध्याय 1" },
      title: "",
      text: ``,
    },
    {
      id: "demo-2",
      label: { en: "Demo Chapter 2", hi: "नमूना अध्याय 2" },
      title: "",
      text: ``,
    },
  ] as DemoChapter[],
};
