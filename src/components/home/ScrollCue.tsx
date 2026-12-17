import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { homeCopy } from "../../data/homeCopy";

/** A small "Scroll" hint at the bottom of the hero. It appears after the intro settles and fades away once you scroll. */
export default function ScrollCue({ language }: { language: "en" | "hi" }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const fade = useTransform(scrollY, [0, 160], [1, 0]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity: fade }}
      className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 1 }}
        className="flex flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-muted-gold">
          {homeCopy.scrollCue[language]}
        </span>
        <span className="relative block h-10 w-px bg-brand-gold/20">
          <motion.span
            className="absolute left-0 top-0 block h-3 w-px bg-brand-gold"
            animate={reduce ? undefined : { y: [0, 28, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </motion.div>
  );
}
