// Small bits of wording that only the Home page uses, in both languages.
// ✏️ Edit any line here; the page picks it up. (Everything else on the Home
// page — your name, bio, nav labels, novel titles, latest work — already comes
// from translations.ts, novels.ts and your writing data.)

export type Bilingual = { en: string; hi: string };

export const homeCopy = {
  scrollCue: { en: "Scroll", hi: "नीचे जाएँ" } as Bilingual,

  deskHeading: { en: "From the Desk", hi: "लेखन की मेज़ से" } as Bilingual,
  essaysHeading: { en: "Recent Essays", hi: "हाल के निबंध" } as Bilingual,
  readLabel: { en: "Read", hi: "पढ़ें" } as Bilingual,

  novelsHeading: { en: "The Novels", hi: "उपन्यास" } as Bilingual,
  novelsLink: { en: "Visit the novels", hi: "उपन्यास देखें" } as Bilingual,

  exploreHeading: { en: "Explore", hi: "खोजें" } as Bilingual,

  closingLine: {
    en: "If something here stayed with you, write to me.",
    hi: "अगर यहाँ कुछ मन में रह गया हो, तो मुझे लिखिए।",
  } as Bilingual,
};
