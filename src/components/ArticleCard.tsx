import React from "react";
import { ExternalLink, Calendar, Tag } from "lucide-react";
import FadeSection from "./Fadesection";
import ShareButton from "./share/ShareButton";
import { ShareableWork } from "../lib/share/types";


interface ArticleCardProps {
  key?: React.Key;
  title: string;
  date: string;
  description: string;
  link: string;
  category?: string;
  readLabel: string;
  /** Shareable representation of this exact article (built via shareRegistry). */
  shareWork?: ShareableWork;
}

export default function ArticleCard({
  title,
  date,
  description,
  link,
  category,
  readLabel,
  shareWork,
}: ArticleCardProps) {
 return (
  <FadeSection>
    <div className="bg-brand-card border border-brand-gold/20 hover:border-brand-gold rounded-lg p-6 flex flex-col justify-between transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-brand-gold/5 group">
      <div className="space-y-4">
        {/* Category & Date */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider text-brand-muted-gold">
          {category && (
            <div className="flex items-center gap-1.5">
              <Tag className="w-3 h-3" />
              <span>{category}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5 ml-auto">
            <Calendar className="w-3 h-3" />
            <span>{date}</span>
          </div>
        </div>

        {/* Title */}
        <h2 className="font-serif text-lg md:text-xl font-medium text-brand-text group-hover:text-brand-gold transition-colors duration-300">
          {title}
        </h2>

        {/* Description */}
        <p className="font-sans text-xs md:text-sm text-brand-text-secondary leading-relaxed font-light">
          {description}
        </p>
      </div>

      {/* External Link Action + Share */}
      <div className="pt-6 border-t border-brand-gold/10 mt-6 flex items-center justify-between">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-brand-gold hover:text-brand-text uppercase transition-colors duration-200 group-hover:underline cursor-pointer"
        >
          <span>{readLabel}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        {shareWork && <ShareButton work={shareWork} />}
      </div>
    </div>
  </FadeSection>
);
}
