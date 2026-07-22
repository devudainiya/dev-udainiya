import { TranslationSchema } from "../../data/translations";
import { vimal } from "../../data/vimal";

interface Props {
  t: TranslationSchema;
}

export default function VimalProfile({}: Props) {
  return (
    <main className="min-h-screen bg-brand-background text-brand-text-primary">
<section className="max-w-6xl mx-auto px-6 pb-28">

  <div className="text-center mb-16">
<div className="w-12 h-[2px] bg-brand-gold mb-6"></div>
    <p className="uppercase tracking-[0.35em] text-xs text-brand-muted-gold">
      BIOGRAPHY
    </p>

    <h1 className="mt-3 text-4xl font-serif text-brand-gold">
      Life & Literary Journey
    </h1>

    <div className="w-24 h-px bg-brand-gold/40 mx-auto mt-8"></div>

  </div>

  <div className="grid md:grid-cols-2 gap-8">

    <div className="rounded-2xl border border-brand-gold/10 p-8 bg-brand-bg/40 backdrop-blur-sm">

      <h2 className="font-serif text-2xl text-brand-gold mb-4">
        {vimal.biography.earlyLife.heading}
      </h2>

      <p className="leading-8 text-brand-text-secondary">
        {vimal.biography.earlyLife.content}
      </p>

    </div>

    <div className="rounded-2xl border border-brand-gold/10 p-8 bg-brand-bg/40 backdrop-blur-sm">

      <h2 className="font-serif text-2xl text-brand-gold mb-4">
    {vimal.biography.literaryJourney.heading}
</h2>
      <p className="leading-8 text-brand-text-secondary">
        {vimal.biography.literaryJourney.content}
      </p>

    </div>

    <div className="rounded-2xl border border-brand-gold/10 p-8 bg-brand-bg/40 backdrop-blur-sm">

      <h2 className="font-serif text-2xl text-brand-gold mb-4">
    {vimal.biography.achievements.heading}
</h2>

<p className="leading-8 text-brand-text-secondary">
    {vimal.biography.achievements.content}
</p>

    </div>

    <div className="rounded-2xl border border-brand-gold/10 p-8 bg-brand-bg/40 backdrop-blur-sm">

      <h2 className="font-serif text-2xl text-brand-gold mb-4">
    {vimal.biography.legacy.heading}
</h2>

<p className="leading-8 text-brand-text-secondary">
    {vimal.biography.legacy.content}
</p>

    </div>

  </div>

</section>
    </main>
  );
}
