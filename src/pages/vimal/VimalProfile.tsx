import { TranslationSchema } from "../../data/translations";
import { vimal } from "../../data/vimal";

interface Props {
  t: TranslationSchema;
}

export default function VimalProfile({ t }: Props) {
  const p = vimal.profile[t.langCode];
  const isHindi = t.langCode === "hi";

  return (
    <main className="min-h-screen bg-brand-background text-brand-text-primary">
      <section className="max-w-6xl mx-auto px-6 pb-28">
        <div className="text-center mb-16">
          <div className="w-12 h-[2px] bg-brand-gold mb-6"></div>

          <p className="uppercase tracking-[0.35em] text-xs text-brand-muted-gold">
            {isHindi ? "जीवनी" : "BIOGRAPHY"}
          </p>

          <h1 className="mt-3 text-4xl font-serif text-brand-gold">{p.title}</h1>

          <div className="w-24 h-px bg-brand-gold/40 mx-auto mt-8"></div>
        </div>

        {/* Key facts */}
        <div className="rounded-2xl border border-brand-gold/10 p-8 bg-brand-bg/40 backdrop-blur-sm mb-8">
          <dl className="grid md:grid-cols-[220px_1fr] gap-x-8 gap-y-4">
            {p.facts.map((f) => (
              <div key={f.label} className="contents">
                <dt className="font-serif text-brand-gold">{f.label}</dt>
                <dd className="leading-8 text-brand-text-secondary">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Detail sections */}
        <div className="grid md:grid-cols-2 gap-8">
          {p.sections.map((s) => (
            <div
              key={s.heading}
              className="rounded-2xl border border-brand-gold/10 p-8 bg-brand-bg/40 backdrop-blur-sm"
            >
              <h2 className="font-serif text-2xl text-brand-gold mb-4">{s.heading}</h2>

              {"intro" in s && s.intro ? (
                <p className="leading-8 text-brand-text-secondary mb-3">{s.intro}</p>
              ) : null}

              {s.items.length > 0 && (
                <ul className="list-disc pl-5 space-y-1 leading-8 text-brand-text-secondary">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* In his own words */}
        <div className="mt-12 text-center">
          <h2 className="font-serif text-2xl text-brand-gold mb-4">{p.aboutHimself.heading}</h2>
          <blockquote className="font-serif leading-9 text-brand-text-secondary italic">
            {p.aboutHimself.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </blockquote>
        </div>
      </section>
    </main>
  );
}