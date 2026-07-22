import { TranslationSchema } from "../../data/translations";
import { vimal } from "../../data/vimal";
import { Link } from "react-router-dom";

interface Props {
  t: TranslationSchema;
}

export default function VimalLanding({ t }: Props) {
  return (
    < main className="min-h-screen bg-brand-background text-brand-text-primary">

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
      <section className="max-w-6xl mx-auto px-6 pb-32">

  <div className="text-center mb-16">

    <div className="w-12 h-[2px] bg-brand-gold mb-6 mx-auto"></div>

    <p className="uppercase tracking-[0.35em] text-xs text-brand-muted-gold">
      EXPLORE THE ARCHIVE
    </p>

    <h2 className="mt-3 text-4xl font-serif text-brand-gold">
      Choose Your Journey
    </h2>

  </div>

  <div className="grid md:grid-cols-2 gap-8">

    <Link
      to="/hindi/vimal/profile"
      className="
      group
      rounded-3xl
      border
      border-brand-gold/10
      p-10
      bg-brand-bg/40
      backdrop-blur-sm
      transition-all
      duration-500
      hover:-translate-y-2
      hover:border-brand-gold/40
      "
    >

      <p className="uppercase tracking-[0.25em] text-xs text-brand-muted-gold">
        Biography
      </p>

      <h3 className="mt-4 text-3xl font-serif text-brand-gold">
        Author Profile
      </h3>

      <p className="mt-6 leading-8 text-brand-text-secondary">
        Discover the life, philosophy, literary journey and lasting legacy of Vimal.
      </p>

      <span className="mt-10 inline-flex items-center gap-3 text-brand-gold uppercase tracking-[0.2em] text-xs">
        Explore →
      </span>

    </Link>

    <Link
      to="/hindi/vimal/collection"
      className="
      group
      rounded-3xl
      border
      border-brand-gold/10
      p-10
      bg-brand-bg/40
      backdrop-blur-sm
      transition-all
      duration-500
      hover:-translate-y-2
      hover:border-brand-gold/40
      "
    >

      <p className="uppercase tracking-[0.25em] text-xs text-brand-muted-gold">
        Library
      </p>

      <h3 className="mt-4 text-3xl font-serif text-brand-gold">
        Work Collection
      </h3>

      <p className="mt-6 leading-8 text-brand-text-secondary">
        Read poems, stories and literary works preserved inside the archive.
      </p>

      <span className="mt-10 inline-flex items-center gap-3 text-brand-gold uppercase tracking-[0.2em] text-xs">
        Enter →
      </span>

    </Link>

  </div>

</section>

</main>
  );
}