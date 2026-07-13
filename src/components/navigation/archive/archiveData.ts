import { ArchiveSection } from "./types";

export const archiveSections: ArchiveSection[] = [
  {
    id: "writings",
    title: "My Writings",
    subtitle: "Poetry & Stories",
    items: [
      {
        title: "Poetry",
        subtitle: "Verses and reflections",
        path: "/hindi/poetry",
      },
      {
        title: "Stories",
        subtitle: "Narratives and imagination",
        path: "/hindi/stories",
      },
    ],
  },
  {
    id: "vimal",
    title: "Vimal Legacy",
    subtitle: "Literary Archive",
    items: [
      {
        title: "Author Profile",
        subtitle: "Life & Philosophy",
        path: "/hindi/vimal/profile",
      },
      {
        title: "Work Collection",
        subtitle: "Collected Writings",
        path: "/hindi/vimal/collection",
      },
    ],
  },
];