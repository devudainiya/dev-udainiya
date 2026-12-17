import { Link } from "react-router-dom";
import FadeSection from "../Fadesection";
import { HINDI_FONT } from "../../lib/fonts";
import { getArticlesNewestFirst, getLatestPerCollection } from "../../lib/latest";
import { homeCopy } from "../../data/homeCopy";

interface LatestWorkProps {
  language: "en" | "hi";
}

/**
 * Fills itself from your data. Add an essay, poem, story or Vimal work and it
 * appears here with no change to this page. Deliberately has no "new" label:
 * it simply shows what is on the desk right now.
 */
export default function LatestWork({ language }: LatestWorkProps) {
  const cards = getLatestPerCollection();
  const essays = getArticlesNewestFirst().slice(1, 5);

  if (cards.length === 0 && essays.length === 0) return null;

  return (
    <section className="max-w-5xl mx-auto px-4 py-24 space-y-14">
      <FadeSection>
        <div className="flex items-center gap-4">
          <h2 className="font-serif text-2xl md:text-3xl tracking-wide text-brand-gold">
            {homeCopy.deskHeading[language]}
          </h2>
          <div className="h-px flex-1 bg-brand-gold/20" />
        </div>
      </FadeSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((w, i) => {
          const hindi = w.language === "hi";
          return (
            <div key={`${w.collectionPath}/${w.slug}`} className={`[&>div]:h-full ${cards.length % 2 === 1 && i === cards.length - 1 ? "md:col-span-2" : ""}`}>
            <FadeSection delay={(i % 2) * 0.12} direction={i % 2 === 0 ? "right" : "left"} distance={28}>
              <Link
                to={`${w.collectionPath}/${w.slug}`}
                className="group block h-full rounded-lg border border-brand-gold/15 bg-brand-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-gold/50"
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-brand-muted-gold">{w.category}</p>
                <h3
                  lang={hindi ? "hi" : "en"}
                  className="mt-3 font-serif text-xl md:text-2xl text-brand-text leading-snug"
                  style={hindi ? { fontFamily: HINDI_FONT, lineHeight: 1.5 } : undefined}
                >
                  {w.title.trim()}
                </h3>
                <p
                  lang={hindi ? "hi" : "en"}
                  className="mt-3 line-clamp-3 font-sans text-sm font-light leading-relaxed text-brand-text-secondary"
                >
                  {w.excerpt}
                </p>
                <span className="mt-5 inline-block font-mono text-xs uppercase tracking-widest text-brand-gold transition-transform duration-500 group-hover:translate-x-1">
                  {homeCopy.readLabel[language]} →
                </span>
              </Link>
            </FadeSection>
            </div>
          );
        })}
      </div>

      {essays.length > 0 && (
        <FadeSection>
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-brand-muted-gold">
              {homeCopy.essaysHeading[language]}
            </p>
            <ul className="divide-y divide-brand-gold/10 border-y border-brand-gold/10">
              {essays.map(({ work, label }) => (
                <li key={work.id}>
                  <Link
                    to={`${work.collectionPath}/${work.slug}`}
                    className="group flex flex-col gap-1 py-4 transition-colors duration-500 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <span className="font-serif text-base md:text-lg text-brand-text transition-colors duration-500 group-hover:text-brand-gold">
                      {work.title.trim()}
                    </span>
                    {label && (
                      <span className="shrink-0 font-mono text-[11px] text-brand-text-muted">{label}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </FadeSection>
      )}
    </section>
  );
}
