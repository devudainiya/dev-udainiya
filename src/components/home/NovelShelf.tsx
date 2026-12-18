import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import FadeSection from "../Fadesection";
import { HINDI_FONT } from "../../lib/fonts";
import { aparibhashit } from "../../data/novels";
import { homeCopy } from "../../data/homeCopy";
import type { TranslationSchema } from "../../data/translations";

interface NovelShelfProps {
  t: TranslationSchema;
  language: "en" | "hi";
}

/**
 * The two novels as covers that drift at different speeds as you scroll
 * (a simple parallax), each linking to the Novel page. Titles and status come
 * from translations.ts and data/novels.ts.
 */
export default function NovelShelf({ t, language }: NovelShelfProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const driftA = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const driftB = useTransform(scrollYProgress, [0, 1], [110, -70]);

  const frame =
    "relative flex h-72 w-48 flex-shrink-0 flex-col justify-between overflow-hidden rounded-md border-2 border-brand-gold bg-brand-bg p-4 shadow-2xl";

  return (
    <section className="max-w-5xl mx-auto px-4 py-24 space-y-14">
      <FadeSection>
        <div className="flex items-center gap-4">
          <h2 className="font-serif text-2xl md:text-3xl tracking-wide text-brand-gold">
            {homeCopy.novelsHeading[language]}
          </h2>
          <div className="h-px flex-1 bg-brand-gold/20" />
        </div>
      </FadeSection>

      <div ref={ref} className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-10">
        {/* Beyond the Line */}
        <motion.div style={{ y: reduce ? 0 : driftA, willChange: "transform" }}>
          <Link to="/novels" className="group flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
            <div className={`${frame} transition-transform duration-700 group-hover:-translate-y-2 group-hover:-rotate-1`}>
              <div className="absolute inset-2 border border-brand-gold/20" />
              <div className="relative z-10 pt-4 text-center">
                <span className="mb-1 block font-mono text-[8px] uppercase tracking-widest text-brand-muted-gold">DEV UDAINIYA</span>
                <div className="mx-auto mb-6 h-px w-8 bg-brand-gold/30" />
                <p className="font-serif text-2xl font-bold leading-tight tracking-wide text-brand-text">
                  BEYOND
                  <br />
                  THE LINE
                </p>
              </div>
              <span className="relative z-10 pb-3 text-center font-sans text-[8px] text-brand-text-muted">Science Fiction</span>
            </div>
            <div className="space-y-2">
              <p className="font-serif text-lg text-brand-text">{t.novelSubtitle}</p>
              <p className="font-mono text-[11px] uppercase tracking-widest text-brand-gold">{t.novelStatusVal}</p>
            </div>
          </Link>
        </motion.div>

        {/* अपरिभाषित */}
        <motion.div style={{ y: reduce ? 0 : driftB, willChange: "transform" }}>
          <Link to="/novels" className="group flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
            <div className={`${frame} transition-transform duration-700 group-hover:-translate-y-2 group-hover:rotate-1`}>
              <div className="absolute inset-2 border border-brand-gold/20" />
              <div className="relative z-10 pt-4 text-center">
                <span className="mb-1 block font-mono text-[8px] uppercase tracking-widest text-brand-muted-gold">DEV UDAINIYA</span>
                <div className="mx-auto mb-6 h-px w-8 bg-brand-gold/30" />
                <p lang="hi" className="text-3xl font-bold leading-tight text-brand-text" style={{ fontFamily: HINDI_FONT }}>
                  {aparibhashit.titleHi}
                </p>
              </div>
              <span className="relative z-10 pb-3 text-center font-sans text-[8px] text-brand-text-muted">
                {aparibhashit.coverGenre[language]}
              </span>
            </div>
            <div className="space-y-2">
              <p lang="hi" className="text-lg text-brand-text" style={{ fontFamily: HINDI_FONT }}>
                {aparibhashit.titleHi}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-widest text-brand-gold">
                {aparibhashit.status[language]}
              </p>
            </div>
          </Link>
        </motion.div>
      </div>

      <FadeSection>
        <div className="text-center">
          <Link
            to="/novels"
            className="inline-block border-b border-brand-gold/30 pb-1 font-mono text-xs uppercase tracking-widest text-brand-muted-gold transition-colors duration-500 hover:border-brand-gold hover:text-brand-gold"
          >
            {homeCopy.novelsLink[language]} →
          </Link>
        </div>
      </FadeSection>
    </section>
  );
}
