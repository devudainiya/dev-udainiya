/**
 * Timing constants shared between ArchivePaper and ArchiveMenu.
 *
 * ArchiveMenu.tsx currently hardcodes its own per-item entrance timing
 * rather than reading it from here — these three values are copied to
 * match what's in ArchiveMenu.tsx today:
 *
 *   transition={{ delay: 1.45 + index * 0.18, duration: 0.45 }}
 *
 * If ArchiveMenu.tsx's numbers change, update them here too, or better,
 * have ArchiveMenu import MENU_ITEM_BASE_DELAY / MENU_ITEM_STAGGER /
 * MENU_ITEM_DURATION directly instead of hardcoding — ask before doing
 * that, since it means editing the existing file.
 */
export const MENU_ITEM_BASE_DELAY = 1.45; // seconds, from ArchiveMenu mount
export const MENU_ITEM_STAGGER = 0.18; // seconds, added per item index
export const MENU_ITEM_DURATION = 0.45; // seconds, each item's own fade/rise

/** When the *last* menu item finishes appearing, for a given section count. */
export function menuRevealCompleteAt(sectionCount: number): number {
  const safeCount = Math.max(1, sectionCount);
  return MENU_ITEM_BASE_DELAY + (safeCount - 1) * MENU_ITEM_STAGGER + MENU_ITEM_DURATION;
}