import { Link } from "react-router-dom";
import FadeSection from "../Fadesection";
import { homeCopy } from "../../data/homeCopy";
import type { TranslationSchema } from "../../data/translations";

interface ExploreRowsProps {
  t: TranslationSchema;
  language: "en" | "hi";
}

/** Big, quiet doorways to every part of the site. Labels reuse the nav translations. */
export default function ExploreRows({ t, language }: ExploreRowsProps) {
  const rows = [
    { to: "/articles", label: t.navWriting },
    { to: "/hindi", label: t.navHindi },
    { to: "/novels", label: t.navNovel },
    { to: "/about", label: t.navAbout },
    { to: "/contact", label: t.navContact },
  ];

  return (
    <section className="max-w-5xl mx-auto px-4 py-24 space-y-10">
      <FadeSection>
        <p className="font-mono text-[10px] uppercase tracking-widest text-brand-muted-gold">
          {homeCopy.exploreHeading[language]}
        </p>
      </FadeSection>
      <div>
        {rows.map((row, i) => (
          <div key={row.to}>
          <FadeSection delay={i * 0.06} direction="right" distance={24}>
            <Link
              to={row.to}
              className="group relative flex items-center justify-between border-t border-brand-gold/15 py-6 md:py-8 last:border-b"
            >
              <span className="font-serif text-3xl md:text-5xl tracking-wide text-brand-text transition-all duration-700 group-hover:translate-x-3 group-hover:text-brand-gold">
                {row.label}
              </span>
              <span
                aria-hidden="true"
                className="text-2xl text-brand-gold opacity-0 transition-all duration-700 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-4"
              >
                →
              </span>
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-brand-gold transition-transform duration-700 group-hover:scale-x-100"
              />
            </Link>
          </FadeSection>
          </div>
        ))}
      </div>
    </section>
  );
}
