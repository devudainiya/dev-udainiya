// One place for the site's motion language: slow, precise, never snappy.
// Import from here instead of typing durations and easings in each component.

/** The site's signature curve: quick to start, long gentle landing. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  /** small UI responses: hovers, toggles */
  fast: 0.35,
  /** content reveals and page entrances */
  base: 0.7,
  /** hero moments */
  slow: 1.1,
} as const;

/** Gap between letters/words in a staggered reveal, in seconds. */
export const STAGGER = {
  letter: 0.035,
  word: 0.09,
} as const;

export type RevealDirection = "up" | "down" | "left" | "right" | "none";

/** Starting offset for a reveal coming from `direction`. */
export function revealOffset(direction: RevealDirection, distance: number) {
  switch (direction) {
    case "up":
      return { x: 0, y: distance };
    case "down":
      return { x: 0, y: -distance };
    case "left":
      return { x: distance, y: 0 };
    case "right":
      return { x: -distance, y: 0 };
    default:
      return { x: 0, y: 0 };
  }
}
