import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface TopRollProps {
  width: number;
  /** Total roll+unroll budget from the parent; TopRoll only spends a slice of it. */
  duration: number;
  className?: string;
}

const ROLL_HEIGHT = 22;

// Warm, preserved ivory — no gold, no brown, no yellow.
const PAPER_LIGHT = "#FBF8EF";
const PAPER_MID = "#EFE7D3";
const PAPER_SHADOW = "#D8CBAA";

/**
 * The top roll is paper rolled around itself — no dowel, no rope, no caps.
 * A vertical gradient does the work of suggesting a cylinder, a faint seam
 * line hints at where the sheet begins to unroll, and the two end radii are
 * very slightly unequal so it doesn't read as a perfect vector primitive.
 */
export const TopRoll: React.FC<TopRollProps> = ({ width, duration, className = "" }) => {
  const prefersReducedMotion = useReducedMotion();
  const entranceDuration = prefersReducedMotion ? 0.01 : Math.min(0.4, duration * 0.3);

  const rLeft = ROLL_HEIGHT * 0.46;
  const rRight = ROLL_HEIGHT * 0.52;

  return (
    <motion.div
      className={`relative ${className}`}
      style={{ width, height: ROLL_HEIGHT }}
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4, transition: { duration: 0.25, ease: "easeIn" } }}
      transition={{ duration: entranceDuration, ease: "easeOut" }}
    >
      <svg
        width={width}
        height={ROLL_HEIGHT}
        viewBox={`0 0 ${width} ${ROLL_HEIGHT}`}
        className="block"
        style={{
          filter: "drop-shadow(0 3px 5px rgba(59,46,26,0.14))",
        }}
      >
        <defs>
          <linearGradient id="archive-roll-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PAPER_LIGHT} />
            <stop offset="55%" stopColor={PAPER_MID} />
            <stop offset="100%" stopColor={PAPER_SHADOW} />
          </linearGradient>
        </defs>

        <path
          d={`
            M ${rLeft} 0
            H ${width - rRight}
            A ${rRight} ${ROLL_HEIGHT / 2} 0 0 1 ${width - rRight} ${ROLL_HEIGHT}
            H ${rLeft}
            A ${rLeft} ${ROLL_HEIGHT / 2} 0 0 1 ${rLeft} 0
            Z
          `}
          fill="url(#archive-roll-gradient)"
        />

        {/* The seam — where the rolled paper begins to unroll below it. */}
        <path
          d={`M ${rLeft + 4} ${ROLL_HEIGHT * 0.7} Q ${width / 2} ${ROLL_HEIGHT * 0.86} ${
            width - rRight - 4
          } ${ROLL_HEIGHT * 0.7}`}
          fill="none"
          stroke={PAPER_SHADOW}
          strokeWidth={1}
          strokeLinecap="round"
          opacity={0.55}
        />
      </svg>
    </motion.div>
  );
};

export default TopRoll;