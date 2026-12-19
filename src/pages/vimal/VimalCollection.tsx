import { useEffect, useState, type MouseEvent } from "react";
import { useParams } from "react-router-dom";
import { TranslationSchema } from "../../data/translations";
import { vimal } from "../../data/vimal";
import ParchmentReader from "../../components/vimal/ParchmentReader";
import ShareButton from "../../components/share/ShareButton";
import { getAllShareableWorks } from "../../data/shareRegistry";
import { getSlug } from "../../lib/share/slugify";

interface Props {
  t: TranslationSchema;
}

const COLLECTION_PATH = "/hindi/vimal/collection";

export default function VimalCollection({}: Props) {

  const [selectedWork, setSelectedWork] = useState<
    (typeof vimal.works)[number] | null
  >(null);

  // Bounding rect of the clicked work card — passed to ParchmentReader so
  // it can grow from and shrink back to the actual card, per the reader's
  // opening/closing animation spec.
  const [originRect, setOriginRect] = useState<DOMRect | null>(null);

  const shareableWorks = getAllShareableWorks();
  const { slug: initialSlug } = useParams<{ slug?: string }>();

  const featuredWorks = vimal.works.filter((work) => work.featured);

  // Deep link on first mount only (a real page load, e.g. from a shared link).
  useEffect(() => {
    if (!initialSlug) return;
    const match = featuredWorks.find((w) => getSlug({ id: w.id, title: w.title }) === initialSlug);
    if (match) {
      setOriginRect(null);
      setSelectedWork(match);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync with back/forward without going through react-router, so opening
  // and closing the reader never re-triggers the page-level transition.
  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname;
      const match = path.match(/^\/hindi\/vimal\/collection\/([^/]+)\/?$/);
      if (match) {
        const work = featuredWorks.find(
          (w) => getSlug({ id: w.id, title: w.title }) === decodeURIComponent(match[1])
        );
        if (work) {
          setOriginRect(null);
          setSelectedWork(work);
          return;
        }
      }
      setSelectedWork(null);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClose = () => {
    setSelectedWork(null);
    window.history.pushState({}, "", COLLECTION_PATH);
  };

  return (
    <main className="min-h-screen bg-brand-background text-brand-text-primary">
<section className="max-w-5xl mx-auto px-6 pb-28">

  <div className="text-center mb-16">
<div className="w-12 h-[2px] bg-brand-gold mb-6"></div>
    <p className="uppercase tracking-[0.35em] text-xs text-brand-muted-gold">
      FEATURED WORKS
    </p>

    <h1 className="mt-3 text-4xl font-serif text-brand-gold">
      Selected Poems & Stories
    </h1>

    <div className="w-24 h-px bg-brand-gold/40 mx-auto mt-8"></div>

  </div>

  <div className="space-y-8">

    {featuredWorks.map((work) => (

        <div
data-work-card
key={work.id}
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
<div className="flex items-start justify-between gap-4">
  <div className="w-12 h-[2px] bg-brand-gold mb-6"></div>
  {shareableWorks.find(
    (w) => w.collectionPath === COLLECTION_PATH && w.id === work.id
  ) && (
    <ShareButton
      work={
        shareableWorks.find(
          (w) => w.collectionPath === COLLECTION_PATH && w.id === work.id
        )!
      }
    />
  )}
</div>
          <p className="uppercase tracking-[0.25em] text-xs text-brand-muted-gold">
            {work.type}
          </p>

          <h2 className="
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
          </h2>

          <p className="mt-2 text-sm text-brand-text-secondary">
            {work.year}
          </p>

          <p className="mt-6 leading-8 text-brand-text-secondary">
  {work.description}
</p>

<div className="mt-8 border-t border-brand-gold/10"></div>

<button
    onClick={(e: MouseEvent<HTMLButtonElement>) => {
      // Prefer the whole card's rect (the visual origin per spec); fall
      // back to the button itself if the card wrapper isn't found for
      // some reason, so this never throws.
      const card = (e.currentTarget as HTMLElement).closest(
        "[data-work-card]"
      ) as HTMLElement | null;
      setOriginRect(
        (card ?? e.currentTarget).getBoundingClientRect()
      );
      setSelectedWork(work);
      // Update the URL silently — no router navigation, no page transition.
      window.history.pushState(
        {},
        "",
        `${COLLECTION_PATH}/${getSlug({ id: work.id, title: work.title })}`
      );
    }}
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
  originRect={originRect}
  onClose={handleClose}
/>

    </main>
  );
}
