export type ArchiveTheme = "dark" | "light" | "eyeprotection" | "bw";

export interface ArchivePalette {
  paperLight: string;
  paperMid: string;
  paperShadow: string;
  /** Primary text — section titles, the signature. */
  ink: string;
  /** Secondary text — subtitles, numbering. */
  inkMuted: string;
  /** Underlines, hover glyphs, small accents. */
  accent: string;
  /** Menu item hover background. */
  hoverBg: string;
  /** ArchiveSubMenu panel background. */
  panelBg: string;
  /** ArchiveSubMenu border. */
  borderColor: string;
}

const PALETTES: Record<ArchiveTheme, ArchivePalette> = {
  light: {
    paperLight: "#FBF8EF",
    paperMid: "#F1E9D6",
    paperShadow: "#DCCFAF",
    ink: "#5A3C1D",
    inkMuted: "#8A704D",
    accent: "#9B7643",
    hoverBg: "rgba(239,224,184,0.6)",
    panelBg: "#F6EDD9",
    borderColor: "#CCB07B",
  },
  eyeprotection: {
    paperLight: "#F3EFDD",
    paperMid: "#E9E2C4",
    paperShadow: "#CFC49C",
    ink: "#4F4326",
    inkMuted: "#7D7048",
    accent: "#8F8146",
    hoverBg: "rgba(217,207,168,0.5)",
    panelBg: "#EFE9D2",
    borderColor: "#BDAE7C",
  },
  // Deep, aged parchment with gold-toned ink — reads as "manuscript under
  // candlelight" rather than a plain cream box dropped on a black page.
  dark: {
    paperLight: "#3E3520",
    paperMid: "#2C2515",
    paperShadow: "#1C170C",
    ink: "#E8D9B0",
    inkMuted: "#B7A171",
    accent: "#D9B96A",
    hoverBg: "rgba(217,185,106,0.12)",
    panelBg: "#211C10",
    borderColor: "#6B5A30",
  },
  // True grayscale — no warm tint, to match a genuinely black & white theme.
  bw: {
    paperLight: "#F6F6F6",
    paperMid: "#E2E2E2",
    paperShadow: "#BDBDBD",
    ink: "#141414",
    inkMuted: "#4A4A4A",
    accent: "#2A2A2A",
    hoverBg: "rgba(20,20,20,0.06)",
    panelBg: "#EDEDED",
    borderColor: "#9A9A9A",
  },
};

export function getArchivePalette(theme: ArchiveTheme): ArchivePalette {
  return PALETTES[theme] ?? PALETTES.light;
}