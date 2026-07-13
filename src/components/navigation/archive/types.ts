export interface ArchiveItem {
  title: string;
  subtitle: string;
  path: string;
}

export interface ArchiveSection {
  id: string;
  title: string;
  subtitle: string;
  items: ArchiveItem[];
}