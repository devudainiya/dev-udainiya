import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { articles } from "../data/articles";
import { TranslationSchema } from "../data/translations";
import { getSlug } from "../lib/share/slugify";
import { findShareableWork } from "../data/shareRegistry";
import ShareButton from "../components/share/ShareButton";
import ReaderEngagement from "../components/engagement/ReaderEngagement";

interface ArticleReaderProps {
  t: TranslationSchema;
  language: "en" | "hi";
}

function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-[60]">
      <div
        className="h-full bg-brand-gold transition-[width] duration-150 ease-out"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}

export default function ArticleReader({ language }: ArticleReaderProps) {
  const { slug } = useParams<{ slug: string }>();
  const [progress, setProgress] = useState(0);

  const article = articles.find(
    (a) => getSlug({ id: a.id, title: a.title }) === slug
  );

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrollTop = el.scrollTop || document.body.scrollTop;
      const scrollHeight =
        (el.scrollHeight || document.body.scrollHeight) - el.clientHeight;
      setProgress(scrollHeight > 0 ? Math.min(1, scrollTop / scrollHeight) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!article) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <p className="font-serif text-2xl text-brand-gold">Not found</p>
        <Link
          to="/articles"
          className="mt-6 inline-block text-xs font-mono uppercase tracking-widest text-brand-muted-gold hover:text-brand-gold transition-colors"
        >
          Back to Writing
        </Link>
      </div>
    );
  }

  const hasHindi = Boolean(article.fullTextHi);
  const showHindi = language === "hi" && hasHindi;
  const shareWork = findShareableWork(
    "/articles",
    getSlug({ id: article.id, title: article.title })
  );

  const headerBar = (
    <div className="flex items-center justify-between max-w-2xl mx-auto px-4 pt-16">
      <Link
        to="/articles"
        className="text-xs font-mono uppercase tracking-widest text-brand-muted-gold hover:text-brand-gold transition-colors"
      >
        Back to Writing
      </Link>
      {shareWork ? <ShareButton work={shareWork} /> : null}
    </div>
  );

  if (language === "hi" && !hasHindi) {
    return (
      <div>
        {headerBar}
        <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-6">
          <p className="font-serif text-2xl text-brand-gold">
            {article.titleHi || article.title}
          </p>
          <p className="font-sans text-sm text-brand-text-secondary">
            हिंदी अनुवाद जल्द आ रहा है, अभी अंग्रेज़ी में पढ़ें।
          </p>
          <a href={article.link} target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-bg transition-colors text-xs font-mono uppercase tracking-widest">
            Read on Substack
          </a>
        </div>
      </div>
    );
  }

  if (!showHindi) {
    return (
      <div>
        {headerBar}
        <div className="max-w-xl mx-auto px-4 py-16 text-center">
          <span className="text-[10px] font-mono uppercase tracking-widest text-brand-muted-gold">
            {article.category}
          </span>
          <h1 className="mt-3 font-serif text-3xl md:text-4xl font-bold text-brand-gold leading-tight">
            {article.title}
          </h1>
          <p className="mt-3 text-xs font-mono text-brand-text-secondary">
            {article.date}
          </p>
          <div className="w-16 h-px bg-brand-gold/40 mx-auto mt-6"></div>
          <p className="mt-8 font-sans text-sm md:text-base text-brand-text-secondary leading-relaxed">
            {article.description}
          </p>
          <a href={article.link} target="_blank" rel="noopener noreferrer" className="mt-10 inline-block px-8 py-3 bg-brand-gold text-brand-bg hover:bg-brand-gold/90 transition-colors text-xs font-mono uppercase tracking-widest">
            Read the Full Essay on Substack
          </a>
        </div>
        {shareWork ? (
          <div className="max-w-2xl mx-auto px-4 pb-20">
            <ReaderEngagement work={shareWork} />
          </div>
        ) : null}
      </div>
    );
  }

  const paragraphs = article.fullTextHi ? article.fullTextHi.split("\n\n") : [];

  return (
    <div>
      <ProgressBar progress={progress} />
      {headerBar}
      <article className="max-w-2xl mx-auto px-4 pb-16">
        <div className="mt-8 text-center">
          <span className="text-[10px] font-mono uppercase tracking-widest text-brand-muted-gold">
            {article.category}
          </span>
          <h1 className="mt-3 font-serif text-3xl md:text-4xl font-bold text-brand-gold leading-tight">
            {article.titleHi}
          </h1>
          <p className="mt-3 text-xs font-mono text-brand-text-secondary">
            {article.date}
          </p>
          <div className="w-16 h-px bg-brand-gold/40 mx-auto mt-6"></div>
        </div>

        <div className="mt-12 font-sans text-brand-text leading-[2] text-base md:text-lg space-y-6">
          {paragraphs.map((para, i) => {
            const isFirst = i === 0;
            const dropCapClass = isFirst
              ? "first-letter:font-serif first-letter:text-5xl md:first-letter:text-6xl first-letter:font-bold first-letter:text-brand-gold first-letter:mr-3 first-letter:float-left first-letter:leading-[0.8]"
              : "";
            return (
              <p key={i} className={dropCapClass}>
                {para}
              </p>
            );
          })}
        </div>

        <div className="mt-16 pt-8 border-t border-brand-gold/10 text-center space-y-6">
          <a href={article.link} target="_blank" rel="noopener noreferrer" className="block text-xs font-mono uppercase tracking-widest text-brand-gold hover:text-brand-text transition-colors">
            Read the English original on Substack
          </a>
          {shareWork ? (
            <div className="flex justify-center">
              <ShareButton work={shareWork} showLabel />
            </div>
          ) : null}
        </div>
      </article>
        {shareWork ? (
          <div className="max-w-2xl mx-auto px-4 pb-20">
            <ReaderEngagement work={shareWork} />
          </div>
        ) : null}
    </div>
  );
}