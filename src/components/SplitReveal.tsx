import { createElement } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE, STAGGER } from "../lib/motion";

interface SplitRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "p";
  /** Seconds before the first piece starts. */
  delay?: number;
}

/**
 * Each piece of the text rises out of an invisible mask.
 *  - Latin script: letter by letter.
 *  - Devanagari (or any text containing it): word by word, because cutting
 *    Hindi into single characters would break conjuncts and matras apart.
 * Screen readers get the plain text once; the animated copy is hidden from them.
 */
export default function SplitReveal({
  text,
  className,
  as = "h1",
  delay = 0,
}: SplitRevealProps) {
  const reduce = useReducedMotion();

  const hasDevanagari = /[\u0900-\u097F]/.test(text);
  const words = text.split(/\s+/).filter(Boolean);
  let order = 0;

  const animated = (
    <span aria-hidden="true">
      {words.map((word, w) => {
        const pieces = hasDevanagari ? [word] : Array.from(word);
        return (
          <span key={w}>
            {w > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {pieces.map((piece, p) => {
                const i = order++;
                return (
                  <span
                    key={p}
                    className="inline-block overflow-hidden align-bottom py-[0.14em] -my-[0.14em]"
                  >
                    <motion.span
                      className="inline-block"
                      initial={reduce ? { opacity: 0 } : { y: "110%" }}
                      animate={reduce ? { opacity: 1 } : { y: "0%" }}
                      transition={{
                        duration: reduce ? 0.2 : DURATION.slow,
                        delay: reduce
                          ? 0
                          : delay + i * (hasDevanagari ? STAGGER.word : STAGGER.letter),
                        ease: EASE,
                      }}
                    >
                      {piece}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          </span>
        );
      })}
    </span>
  );

  return createElement(as, { className }, <span className="sr-only">{text}</span>, animated);
}
