import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { hindiPieces } from "../data/hindi";
import HindiCard from "../components/HindiCard";
import ParchmentReader from "../components/vimal/ParchmentReader";
import { TranslationSchema } from "../data/translations";
import { getAllShareableWorks } from "../data/shareRegistry";
import { getSlug } from "../lib/share/slugify";

interface HindiStoriesProps {
  t: TranslationSchema;
}

interface ActiveWork {
  title: string;
  content: string;
  subtitle?: string;
  meta?: string;
}

const COLLECTION_PATH = "/hindi/stories";

export default function HindiStories({ t }: HindiStoriesProps) {
  const stories = hindiPieces.filter(
    (piece) => piece.category === "story"
  );

  const shareableWorks = getAllShareableWorks();

  const [activeWork, setActiveWork] = useState<ActiveWork | null>(null);
  const [originRect, setOriginRect] = useState<DOMRect | null>(null);

  const { slug: initialSlug } = useParams<{ slug?: string }>();

  const toActiveWork = (story: (typeof stories)[number]): ActiveWork => ({
    title: story.title,
    content: story.fullText,
    subtitle: story.transliteration,
    meta: "कहानी · Story",
  });

  useEffect(() => {
    if (!initialSlug) return;
    const match = stories.find((s) => getSlug(s) === initialSlug);
    if (match) {
      setOriginRect(null);
      setActiveWork(toActiveWork(match));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname;
      const match = path.match(/^\/hindi\/stories\/([^/]+)\/?$/);
      if (match) {
        const story = stories.find((s) => getSlug(s) === decodeURIComponent(match[1]));
        if (story) {
          setOriginRect(null);
          setActiveWork(toActiveWork(story));
          return;
        }
      }
      setActiveWork(null);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRead = (story: (typeof stories)[number], rect: DOMRect | null) => {
    setOriginRect(rect);
    setActiveWork(toActiveWork(story));
    window.history.pushState({}, "", `${COLLECTION_PATH}/${getSlug(story)}`);
  };

  const handleClose = () => {
    setActiveWork(null);
    window.history.pushState({}, "", COLLECTION_PATH);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-16">

      <div className="text-center space-y-3">

        <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-brand-muted-gold">
          Lekhani
        </span>

        <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-gold">
          Stories
        </h1>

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
            onRead={(_work, rect) => handleRead(story, rect)}
            shareWork={shareableWorks.find(
              (w) => w.collectionPath === COLLECTION_PATH && w.id === story.id
            )}
          />

        ))}

      </div>

      <ParchmentReader
        work={activeWork}
        onClose={handleClose}
        originRect={originRect}
        signatureText="धन्यवाद"
      />

    </div>
  );
}
