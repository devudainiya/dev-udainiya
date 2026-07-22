import { TranslationSchema } from "../data/translations";
import { vimal } from "../data/vimal";
import ParchmentReader from "../components/vimal/ParchmentReader";
import { useState } from "react";

interface VimalPageProps {
  t: TranslationSchema;
}

export default function VimalPage({ t }: VimalPageProps) {

  const [selectedWork, setSelectedWork] = useState<
  (typeof vimal.works)[number] | null
>(null);

  return (
    <main className="min-h-screen bg-brand-background text-brand-text-primary">

      {/* ================= HERO ================= */}

      <section className="max-w-5xl mx-auto px-6 py-24">

        <div className="text-center">
<div className="w-12 h-[2px] bg-brand-gold mb-6"></div>
          <p className="uppercase tracking-[0.35em] text-xs text-brand-muted-gold mb-6">
            THE VIMAL LEGACY COLLECTION
          </p>

          <img
            src={vimal.author.portrait}
            alt={vimal.author.nameEnglish}
            className="
              w-40
              h-40
              md:w-52
              md:h-52
              object-cover
              rounded-2xl
              mx-auto
              border
              border-brand-gold/20
              shadow-2xl
            "
          />

          <h1 className="mt-8 text-4xl md:text-5xl font-serif text-brand-gold">
            {vimal.author.nameHindi}
          </h1>

          <h2 className="mt-3 text-xl text-brand-text-secondary">
            {vimal.author.nameEnglish}
          </h2>

          <p className="mt-5 uppercase tracking-[0.25em] text-sm text-brand-muted-gold">
            {vimal.author.profession}
          </p>

          <p className="mt-2 text-brand-text-secondary">
            {vimal.author.birth} — {vimal.author.death}
          </p>

          <div className="w-24 h-px bg-brand-gold/40 mx-auto my-10"></div>

          <p className="max-w-3xl mx-auto leading-8 text-brand-text-secondary text-lg">
            {vimal.introduction}
          </p>

        </div>

      </section>

      {/* ================= QUOTE ================= */}

      <section className="max-w-4xl mx-auto px-6 pb-24">

        <blockquote className="text-center">

          <p className="font-serif italic text-2xl text-brand-gold leading-relaxed">
            “Words may outlive the poet,
            <br />
            but they continue speaking
            <br />
            to every generation.”
          </p>

        </blockquote>

      </section>
      {/* ================= BIOGRAPHY ================= */}

<section className="max-w-6xl mx-auto px-6 pb-28">

  <div className="text-center mb-16">
<div className="w-12 h-[2px] bg-brand-gold mb-6"></div>
    <p className="uppercase tracking-[0.35em] text-xs text-brand-muted-gold">
      BIOGRAPHY
    </p>

    <h2 className="mt-3 text-4xl font-serif text-brand-gold">
      Life & Literary Journey
    </h2>

    <div className="w-24 h-px bg-brand-gold/40 mx-auto mt-8"></div>

  </div>

  <div className="grid md:grid-cols-2 gap-8">

    <div className="rounded-2xl border border-brand-gold/10 p-8 bg-brand-bg/40 backdrop-blur-sm">

      <h3 className="font-serif text-2xl text-brand-gold mb-4">
        {vimal.biography.earlyLife.heading}
      </h3>

      <p className="leading-8 text-brand-text-secondary">
        {vimal.biography.earlyLife.content}
      </p>

    </div>

    <div className="rounded-2xl border border-brand-gold/10 p-8 bg-brand-bg/40 backdrop-blur-sm">

      <h3 className="font-serif text-2xl text-brand-gold mb-4">
    {vimal.biography.literaryJourney.heading}
</h3>
      <p className="leading-8 text-brand-text-secondary">
        {vimal.biography.literaryJourney.content}
      </p>

    </div>

    <div className="rounded-2xl border border-brand-gold/10 p-8 bg-brand-bg/40 backdrop-blur-sm">

      <h3 className="font-serif text-2xl text-brand-gold mb-4">
    {vimal.biography.achievements.heading}
</h3>

<p className="leading-8 text-brand-text-secondary">
    {vimal.biography.achievements.content}
</p>

    </div>

    <div className="rounded-2xl border border-brand-gold/10 p-8 bg-brand-bg/40 backdrop-blur-sm">

      <h3 className="font-serif text-2xl text-brand-gold mb-4">
    {vimal.biography.legacy.heading}
</h3>

<p className="leading-8 text-brand-text-secondary">
    {vimal.biography.legacy.content}
</p>

    </div>

  </div>

</section>
{/* ================= FEATURED WORKS ================= */}

<section className="max-w-5xl mx-auto px-6 pb-28">

  <div className="text-center mb-16">
<div className="w-12 h-[2px] bg-brand-gold mb-6"></div>
    <p className="uppercase tracking-[0.35em] text-xs text-brand-muted-gold">
      FEATURED WORKS
    </p>

    <h2 className="mt-3 text-4xl font-serif text-brand-gold">
      Selected Poems & Stories
    </h2>

    <div className="w-24 h-px bg-brand-gold/40 mx-auto mt-8"></div>

  </div>

  <div className="space-y-8">

    {vimal.works
      .filter((work) => work.featured)
      .map((work) => (

        <div
className="
group
relative
overflow-hidden
rounded-3xl
border
border-brand-gold/10
bg-brand-bg/40
backdrop-blur-sm
p-8
md:p-10
transition-all
duration-500
hover:border-brand-gold/40
hover:-translate-y-2
"
>
<div className="w-12 h-[2px] bg-brand-gold mb-6"></div>
          <p className="uppercase tracking-[0.25em] text-xs text-brand-muted-gold">
            {work.type}
          </p>

          <h3 className="
mt-3
text-3xl
md:text-4xl
font-serif
text-brand-gold
transition-all
duration-300
group-hover:tracking-wide
">
            {work.title}
          </h3>

          <p className="mt-2 text-sm text-brand-text-secondary">
            {work.year}
          </p>

          <p className="mt-6 leading-8 text-brand-text-secondary">
  {work.description}
</p>

<div className="mt-8 border-t border-brand-gold/10"></div>

<button
    onClick={() => setSelectedWork(work)}
  className="
    mt-10
    inline-flex
    items-center
    gap-3
    text-brand-gold
    uppercase
    tracking-[0.25em]
    text-xs
    transition-all
    duration-300
    group-hover:gap-5
  "
>
  Read Work
  <span>→</span>
</button>
        </div>

      ))}

  </div>

</section>
<ParchmentReader
  work={selectedWork}
  onClose={() => setSelectedWork(null)}
/>
    </main>
    
  );
}