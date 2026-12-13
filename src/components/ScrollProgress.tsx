import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** A 2px gold line across the very top of the window that fills as the page is read. */
export default function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 28, mass: 0.5 });

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 z-[250] h-[2px] origin-left bg-brand-gold"
      style={{ scaleX: fill }}
    />
  );
}
