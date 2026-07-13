import { hindiPieces } from "../data/hindi";
import HindiCard from "../components/HindiCard";
import { TranslationSchema } from "../data/translations";

interface HindiStoriesProps {
  t: TranslationSchema;
}

export default function HindiStories({ t }: HindiStoriesProps) {

  const stories = hindiPieces.filter(
    (piece) => piece.category === "story"
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-16">

      <div className="text-center space-y-3">

        <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-brand-muted-gold">
          Lekhani
        </span>

        <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-gold">
          Stories
        </h2>

        <p className="max-w-xl mx-auto text-sm text-brand-text-secondary">
          A collection of Hindi short stories.
        </p>

      </div>

      <div className="grid grid-cols-1 gap-6">

        {stories.map((story) => (

          <HindiCard
            key={story.id}
            title={story.title}
            transliteration={story.transliteration}
            category="story"
            description={story.description}
            fullText={story.fullText}
            readFullLabel={t.readFullText}
            closeLabel={t.closePiece}
          />

        ))}

      </div>

    </div>
  );
}