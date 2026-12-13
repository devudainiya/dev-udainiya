import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE, RevealDirection, revealOffset } from "../lib/motion";

interface FadeSectionProps {
  children: React.ReactNode;
  delay?: number;
  /** Where the content travels from. Default "up" (the original look). */
  direction?: RevealDirection;
  /** Travel distance in px. Default 35 (the original look). */
  distance?: number;
}

export default function FadeSection({
  children,
  delay = 0,
  direction = "up",
  distance = 35,
}: FadeSectionProps) {
  const reduce = useReducedMotion();
  const from = reduce ? { x: 0, y: 0 } : revealOffset(direction, distance);

  return (
    <motion.div
      initial={{ opacity: 0, ...from }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reduce ? 0.2 : DURATION.base,
        delay: reduce ? 0 : delay,
        ease: EASE,
      }}
    >
      {children}
    </motion.div>
  );
}
