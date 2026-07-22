import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { getArchivePalette, type ArchiveTheme } from "./archiveTheme";

interface HangingPaperProps {
  width: number;
  /** How long the initial unroll gesture takes, in seconds. */
  unrollDuration: number;
  theme: ArchiveTheme;
  children: React.ReactNode;
  /**
   * Content that positions itself with absolute coordinates relative to the
   * whole 300px paper box (e.g. ArchiveSubMenu's `left-[315px] top-[95px]`).
   * Rendered as a sibling of the padded content div, NOT inside it — so its
   * hand-tuned pixel values resolve against the paper's true edges, not
   * shifted by this component's own padding.
   */
  overlay?: React.ReactNode;
  className?: string;
}

const DEFAULT_HEIGHT = 220;
const MIN_HEIGHT = 120;

// A slow, gravity-pulling-it-down ease — no spring, no overshoot.
const UNROLL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Builds a closed SVG path for the manuscript sheet: a nearly-flat top (the
 * roll sits above it and covers the seam), gently wobbling sides, and an
 * uneven handmade bottom edge. All offsets are small, deterministic values —
 * "handmade", never a dramatic tear.
 */
function buildManuscriptPath(width: number, height: number): string {
  const bottomJitter = [0, 3, -2, 4, -1, 3, 0];
  const segments = bottomJitter.length - 1;
  const step = width / segments;

  let d = `M 2 1 L ${width - 2} 1 `;

  d += `C ${width + 1} ${height * 0.28} ${width - 3} ${height * 0.62} ${width - 1} ${
    height * 0.82
  } `;

  for (let i = segments; i >= 0; i--) {
    const x = step * i;
    const y = height + bottomJitter[i];
    if (i === segments) {
      d += `L ${x} ${y} `;
    } else {
      const prevX = step * (i + 1);
      const cx = (x + prevX) / 2;
      d += `Q ${cx} ${y + 2} ${x} ${y} `;
    }
  }

  d += `C 1 ${height * 0.78} 3 ${height * 0.4} 2 1 Z`;

  return d;
}

/**
 * NOTE on content animation: this component intentionally does NOT wrap
 * `children` in its own fade/stagger. ArchiveMenu.tsx already owns a
 * mount-triggered per-item entrance (initial/animate with a hardcoded
 * delay). Adding a second fade here would compound against that one —
 * children are rendered as soon as the sheet mounts, and ArchiveMenu's own
 * timing takes it from there. See archiveTiming.ts for how ArchivePaper
 * keeps the signature's entrance in sync with ArchiveMenu's last item.
 */
export const HangingPaper: React.FC<HangingPaperProps> = ({
  width,
  unrollDuration,
  theme,
  children,
  overlay,
  className = "",
}) => {
  const palette = getArchivePalette(theme);
  const prefersReducedMotion = useReducedMotion();
  const contentRef = useRef<HTMLDivElement>(null);
  const [measuredHeight, setMeasuredHeight] = useState<number | null>(null);
  const [hasRevealed, setHasRevealed] = useState(false);

  useEffect(() => {
    const node = contentRef.current;
    if (!node) return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) setMeasuredHeight(entry.contentRect.height);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const paperHeight = Math.max(measuredHeight ?? DEFAULT_HEIGHT, MIN_HEIGHT);
  const pathData = useMemo(() => buildManuscriptPath(width, paperHeight), [width, paperHeight]);

  return (
    <motion.div
      layout={hasRevealed && !prefersReducedMotion}
      className={`relative w-full ${className}`}
      style={{ width }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      <motion.div
        className="absolute inset-0 origin-top"
        initial={
          prefersReducedMotion
            ? { opacity: 1 }
            : { scaleY: 0.05, clipPath: "inset(0% 0% 100% 0%)", opacity: 1 }
        }
        animate={
          prefersReducedMotion
            ? { opacity: 1 }
            : { scaleY: 1, clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
        }
        transition={{ duration: prefersReducedMotion ? 0.2 : unrollDuration, ease: UNROLL_EASE }}
        onAnimationComplete={() => setHasRevealed(true)}
      >
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${width} ${paperHeight}`}
          preserveAspectRatio="none"
          className="block"
          style={{ filter: "drop-shadow(0 14px 26px rgba(59,46,26,0.16))" }}
        >
          <defs>
            <linearGradient id="archive-paper-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={palette.paperLight} />
              <stop offset="60%" stopColor={palette.paperMid} />
              <stop offset="100%" stopColor={palette.paperShadow} />
            </linearGradient>
          </defs>
          <path d={pathData} fill="url(#archive-paper-gradient)" />
        </svg>
      </motion.div>

      <div ref={contentRef} className="relative z-10 px-[30px] pt-[26px] pb-[40px]">
        {children}
      </div>

      {overlay}
    </motion.div>
  );
};

export default HangingPaper;