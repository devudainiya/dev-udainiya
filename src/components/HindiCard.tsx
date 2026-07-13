import React, { useState } from "react";
import { BookOpen, ChevronDown, ChevronUp, Feather } from "lucide-react";
import FadeSection from "./fadesection";

interface HindiCardProps {
  key?: React.Key;
  title: string;
  transliteration?: string;
  category: "story" | "poem";
  description: string;
  fullText: string;
  readFullLabel: string;
  closeLabel: string;
}

export default function HindiCard({
  title,
  transliteration,
  category,
  description,
  fullText,
  readFullLabel,
  closeLabel,
}: HindiCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
  <FadeSection>
    <div className={`bg-brand-card border ${
      isExpanded
        ? "border-brand-gold"
        : "border-brand-gold/20 hover:border-brand-gold/50"
    } rounded-lg p-6 md:p-8 transition-all duration-300 shadow-lg flex flex-col justify-between`}>
      <div className="space-y-4">
        {/* Category badge */}
        <div className="flex items-center gap-2 text-xs font-mono text-brand-muted-gold uppercase tracking-wider">
          {category === "story" ? (
            <>
              <BookOpen className="w-3.5 h-3.5" />
              <span>कहानी / Story</span>
            </>
          ) : (
            <>
              <Feather className="w-3.5 h-3.5" />
              <span>कविता / Poem</span>
            </>
          )}
        </div>

        {/* Titles */}
        <div>
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-brand-gold tracking-wide">
            {title}
          </h3>
          {transliteration && (
            <p className="font-sans text-xs text-brand-text-muted tracking-wider mt-0.5 font-light">
              {transliteration}
            </p>
          )}
        </div>

        {/* Short description */}
        <p className="font-sans text-xs md:text-sm text-brand-text-secondary leading-relaxed font-light">
          {description}
        </p>

        {/* Full text reader */}
        {isExpanded && (
          <div className="mt-6 pt-6 border-t border-brand-gold/20 space-y-4 bg-brand-bg/80 p-5 rounded-lg border border-brand-gold/10 animate-fade-in">
            {/* Split full text into paragraphs */}
            {fullText.split("\n\n").map((para, idx) => (
              <p
                key={idx}
                className="font-sans text-sm md:text-base text-brand-text leading-relaxed font-light whitespace-pre-wrap text-justify first-letter:text-lg first-letter:font-serif first-letter:text-brand-gold"
              >
                {para}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* Expand/Collapse Toggle Button */}
      <div className="pt-6 mt-6 border-t border-brand-gold/10 flex justify-end">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-brand-gold hover:text-brand-text transition-colors cursor-pointer"
        >
          <span>{isExpanded ? closeLabel : readFullLabel}</span>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
     </FadeSection>
  );
}
