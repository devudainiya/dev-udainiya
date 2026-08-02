import React, { useRef } from "react";
import { BookOpen, Feather } from "lucide-react";
import FadeSection from "./Fadesection";
import ShareButton from "./share/ShareButton";
import { ShareableWork } from "../lib/share/types";

interface HindiCardProps {
  key?: React.Key;
  title: string;
  transliteration?: string;
  category: "story" | "poem";
  description: string;
  fullText: string;
  readFullLabel: string;
  onRead: (work: { title: string; content: string; subtitle?: string; meta?: string }, rect: DOMRect) => void;
  /** Shareable representation of this exact piece — pass from the page (built via shareRegistry). */
  shareWork?: ShareableWork;
  /**
   * Heading level for the card title. Use "h2" when this card sits
   * directly under the page's own <h1> (e.g. /hindi/poetry, a flat list
   * with no section subheading). Use "h3" when there's an <h2> section
   * heading above it (e.g. the combined /hindi page's "Stories"/"Poems"
   * sections). Defaults to "h2".
   */
  titleAs?: "h2" | "h3";
}

export default function HindiCard({
  title,
  transliteration,
  category,
  description,
  fullText,
  readFullLabel,
  onRead,
  shareWork,
  titleAs = "h2",
}: HindiCardProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const TitleTag = titleAs;

  const handleOpen = () => {
    const rect = btnRef.current?.getBoundingClientRect();
    onRead(
      {
        title,
        content: fullText,
        subtitle: transliteration,
        meta: category === "story" ? "कहानी · Story" : "कविता · Poem",
      },
      rect as DOMRect
    );
  };

  return (
    <FadeSection>
      <div className="bg-brand-card border border-brand-gold/20 hover:border-brand-gold/50 rounded-lg p-6 md:p-8 transition-all duration-300 shadow-lg flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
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

            {shareWork && <ShareButton work={shareWork} />}
          </div>

          <div>
            <TitleTag className="font-serif text-2xl md:text-3xl font-bold text-brand-gold tracking-wide">
              {title}
            </TitleTag>
            {transliteration && (
              <p className="font-sans text-xs text-brand-text-muted tracking-wider mt-0.5 font-light">
                {transliteration}
              </p>
            )}
          </div>

          <p className="font-sans text-xs md:text-sm text-brand-text-secondary leading-relaxed font-light">
            {description}
          </p>
        </div>

        <div className="pt-6 mt-6 border-t border-brand-gold/10 flex justify-end">
          <button
            ref={btnRef}
            onClick={handleOpen}
            className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-brand-gold hover:text-brand-text transition-colors cursor-pointer"
          >
            <span>{readFullLabel}</span>
          </button>
        </div>
      </div>
    </FadeSection>
  );
}
