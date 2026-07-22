import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { hindiPieces } from "../data/hindi";
import HindiCard from "../components/HindiCard";
import ParchmentReader from "../components/vimal/ParchmentReader";
import { TranslationSchema } from "../data/translations";
import { getAllShareableWorks } from "../data/shareRegistry";
import { getSlug } from "../lib/share/slugify";

interface HindiPoetryProps {
  t: TranslationSchema;
}

interface ActiveWork {
  title: string;
  content: string;
  subtitle?: string;
  meta?: string;
}

const COLLECTION_PATH = "/hindi/poetry";

export default function HindiPoetry({ t }: HindiPoetryProps) {
  const poems = hindiPieces.filter(
    piece => piece.category === "poem"
  );

  const shareableWorks = getAllShareableWorks();

  const [activeWork, setActiveWork] = useState<ActiveWork | null>(null);
  const [originRect, setOriginRect] = useState<DOMRect | null>(null);

  // Only used for the very first render, when someone lands directly on a
  // shared /hindi/poetry/:slug link (a real page load, not a card click).
  const { slug: initialSlug } = useParams<{ slug?: string }>();

  const toActiveWork = (poem: (typeof poems)[number]): ActiveWork => ({
    title: poem.title,
    content: poem.fullText,
    subtitle: poem.transliteration,
    meta: "कविता · Poem",
  });

  // Deep link on first mount only.
  useEffect(() => {
    if (!initialSlug) return;
    const match = poems.find((p) => getSlug(p) === initialSlug);
    if (match) {
      setOriginRect(null);
      setActiveWork(toActiveWork(match));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the address bar in sync with back/forward navigation, WITHOUT
  // going through react-router (that would re-trigger the page-level
  // AnimatePresence transition and cause the white flash / full reload
  // feel). We just listen to the raw browser event instead.
  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname;
      const match = path.match(/^\/hindi\/poetry\/([^/]+)\/?$/);
      if (match) {
        const poem = poems.find((p) => getSlug(p) === decodeURIComponent(match[1]));
        if (poem) {
          setOriginRect(null);
          setActiveWork(toActiveWork(poem));
          return;
        }
      }
      setActiveWork(null);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRead = (poem: (typeof poems)[number], rect: DOMRect | null) => {
    setOriginRect(rect);
    setActiveWork(toActiveWork(poem));
    // Update the URL silently — no router navigation, no page transition.
    window.history.pushState({}, "", `${COLLECTION_PATH}/${getSlug(poem)}`);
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
          Poetry
        </h1>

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
            onRead={(_work, rect) => handleRead(poem, rect)}
            shareWork={shareableWorks.find(
              (w) => w.collectionPath === COLLECTION_PATH && w.id === poem.id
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
