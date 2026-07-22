import { useState } from "react";
import { hindiPieces } from "../data/hindi";
import HindiCard from "../components/HindiCard";
import ParchmentReader from "../components/vimal/ParchmentReader";
import { TranslationSchema } from "../data/translations";
import { getAllShareableWorks } from "../data/shareRegistry";

interface HindiWritingProps {
  t: TranslationSchema;
}

interface ActiveWork {
  title: string;
  content: string;
  subtitle?: string;
  meta?: string;
}

export default function HindiWriting({ t }: HindiWritingProps) {
  // Separate stories and poems
  const stories = hindiPieces.filter((piece) => piece.category === "story");
  const poems = hindiPieces.filter((piece) => piece.category === "poem");

  const shareableWorks = getAllShareableWorks();

  const [activeWork, setActiveWork] = useState<ActiveWork | null>(null);
  const [originRect, setOriginRect] = useState<DOMRect | null>(null);

  const handleRead = (work: ActiveWork, rect: DOMRect) => {
    setOriginRect(rect);
    setActiveWork(work);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-16">
      {/* Page Header */}
      <div className="text-center space-y-3">
        <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-brand-muted-gold">
          Lekhani — Literary Works in Hindi
        </span>
        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold tracking-wide text-brand-gold">
          {t.hiWritingTitle}
        </h1>
        <p className="max-w-xl mx-auto font-sans text-sm text-brand-text-secondary font-light">
          {t.hiWritingSubtitle}
        </p>
        <div className="w-16 h-[1px] bg-brand-gold/30 mx-auto pt-2"></div>
      </div>

      {/* Stories Section */}
      <section className="space-y-6">
        <div className="flex items-center space-x-4">
          <h2 className="font-serif text-xl md:text-2xl font-semibold tracking-wider text-brand-text">
            {t.storiesHeading}
          </h2>
          <div className="flex-grow h-[1px] bg-brand-gold/20"></div>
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
              onRead={handleRead}
              titleAs="h3"
              shareWork={shareableWorks.find(
                (w) => w.collectionPath === "/hindi/stories" && w.id === story.id
              )}
            />
          ))}
        </div>
      </section>

      {/* Poems Section */}
      <section className="space-y-6">
        <div className="flex items-center space-x-4">
          <h2 className="font-serif text-xl md:text-2xl font-semibold tracking-wider text-brand-text">
            {t.poemsHeading}
          </h2>
          <div className="flex-grow h-[1px] bg-brand-gold/20"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {poems.map((poem) => (
            <HindiCard
              key={poem.id}
              title={poem.title}
              transliteration={poem.transliteration}
              category="poem"
              description={poem.description}
              fullText={poem.fullText}
              readFullLabel={t.readFullText}
              onRead={handleRead}
              titleAs="h3"
              shareWork={shareableWorks.find(
                (w) => w.collectionPath === "/hindi/poetry" && w.id === poem.id
              )}
            />
          ))}
        </div>
      </section>

      {/* Footer-like note indicating simple array modification */}
      <div className="bg-brand-card/50 border border-brand-gold/10 rounded-lg p-6 text-center max-w-lg mx-auto">
        <p className="font-mono text-xs text-brand-text-muted leading-relaxed">
        </p>
      </div>

      <ParchmentReader
        work={activeWork}
        onClose={() => setActiveWork(null)}
        originRect={originRect}
        signatureText="धन्यवाद"
      />
    </div>
  );
}
