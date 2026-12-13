import { RefObject } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

interface ScrollLineProps {
  /** The element whose scroll journey the line follows. */
  targetRef: RefObject<HTMLElement | null>;
}

/**
 * A thin gold line that draws itself down the page as the reader scrolls
 * through `targetRef`. Desktop only (it sits in the margin beside the
 * content); with reduced motion it is shown fully drawn and does not move.
 */
export default function ScrollLine({ targetRef }: ScrollLineProps) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start 0.7", "end 0.6"],
  });
  const drawn = useSpring(scrollYProgress, { stiffness: 70, damping: 24, mass: 0.6 });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -left-8 top-0 bottom-0 hidden lg:block w-px bg-brand-gold/10"
    >
      <motion.div
        className="w-full h-full origin-top bg-brand-gold/70"
        style={{ scaleY: reduce ? 1 : drawn }}
      />
    </div>
  );
}
