import { articles } from "../data/articles";
import ArticleCard from "../components/ArticleCard";
import { TranslationSchema } from "../data/translations";

interface EnglishWritingProps {
  t: TranslationSchema;
}

export default function EnglishWriting({ t }: EnglishWritingProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">
      {/* Page Header */}
      <div className="text-center space-y-3">
        <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-brand-muted-gold">
          Weekly Essays on Statecraft & Realpolitik
        </span>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold tracking-wide text-brand-gold">
          {t.enWritingTitle}
        </h2>
        <p className="max-w-2xl mx-auto font-sans text-sm md:text-base text-brand-text-secondary font-light">
          {t.enWritingSubtitle}
        </p>
        <div className="w-16 h-[1px] bg-brand-gold/30 mx-auto pt-2"></div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((article) => (
          <ArticleCard
            key={article.id}
            title={article.title}
            date={article.date}
            description={article.description}
            link={article.link}
            category={article.category}
            readLabel={t.readOnExternal}
          />
        ))}
      </div>

      {/* Footer-like note indicating simple array modification */}
      <div className="bg-brand-card/50 border border-brand-gold/10 rounded-lg p-6 text-center max-w-lg mx-auto">
        <p className="font-mono text-xs text-brand-text-muted leading-relaxed">
        </p>
      </div>
    </div>
  );
}
