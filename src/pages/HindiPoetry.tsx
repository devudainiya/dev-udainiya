import { hindiPieces } from "../data/hindi";
import HindiCard from "../components/HindiCard";
import { TranslationSchema } from "../data/translations";

interface HindiPoetryProps {
  t: TranslationSchema;
}

export default function HindiPoetry({ t }: HindiPoetryProps) {

  const poems = hindiPieces.filter(
    piece => piece.category === "poem"
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-16">

      <div className="text-center space-y-3">

        <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-brand-muted-gold">
          Lekhani
        </span>

        <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-gold">
          Poetry
        </h2>

        <p className="max-w-xl mx-auto text-sm text-brand-text-secondary">
          A collection of Hindi poems.
        </p>

      </div>

      <div className="grid grid-cols-1 gap-6">

        {poems.map((poem) => (

          <HindiCard
            key={poem.id}
            title={poem.title}
            transliteration={poem.transliteration}
            category="poem"
            description={poem.description}
            fullText={poem.fullText}
            readFullLabel={t.readFullText}
            closeLabel={t.closePiece}
          />

        ))}

      </div>

    </div>
  );
}