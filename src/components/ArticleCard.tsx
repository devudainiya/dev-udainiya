import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink, Calendar, Tag } from "lucide-react";
import FadeSection from "./Fadesection";
import ShareButton from "./share/ShareButton";
import { ShareableWork } from "../lib/share/types";
import { getSlug } from "../lib/share/slugify";

interface ArticleCardProps {
  key?: React.Key;
  id: string;
  title: string;
  titleHi?: string;
  date: string;
  description: string;
  descriptionHi?: string;
  link: string;
  category?: string;
  readLabel: string;
  language: "en" | "hi";
  setLanguage: (lang: "en" | "hi") => void;
  hasHindiTranslation?: boolean;
  shareWork?: ShareableWork;
}

export default function ArticleCard(props: ArticleCardProps) {
  const id = props.id;
  const title = props.title;
  const titleHi = props.titleHi;
  const date = props.date;
  const description = props.description;
  const descriptionHi = props.descriptionHi;
  const link = props.link;
  const category = props.category;
  const readLabel = props.readLabel;
  const language = props.language;
  const setLanguage = props.setLanguage;
  const hasHindiTranslation = props.hasHindiTranslation;
  const shareWork = props.shareWork;

  const showHindi = language === "hi" && hasHindiTranslation && titleHi;
  const displayTitle = showHindi ? titleHi : title;
  const displayDescription = showHindi && descriptionHi ? descriptionHi : description;
  const slug = getSlug({ id: id, title: title });

  let actionLink = null;
  if (showHindi) {
    actionLink = (
      <Link to={"/articles/" + slug} className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-brand-gold hover:text-brand-text uppercase transition-colors duration-200 group-hover:underline cursor-pointer">
        <span>पूरा पढ़ें</span>
      </Link>
    );
  } else {
    actionLink = (
      <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-brand-gold hover:text-brand-text uppercase transition-colors duration-200 group-hover:underline cursor-pointer">
        <span>{readLabel}</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    );
  }

  let translationNotice = null;
  if (language === "hi" && !hasHindiTranslation) {
    translationNotice = (
      <p className="font-mono text-[10px] uppercase tracking-wider text-brand-muted-gold/70">
        हिंदी अनुवाद जल्द आ रहा है
      </p>
    );
  }

  let hindiDiscoveryLink = null;
  if (language === "en" && hasHindiTranslation) {
    hindiDiscoveryLink = (
      <Link to={"/articles/" + slug} onClick={() => setLanguage("hi")} className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-brand-gold border border-brand-gold/40 rounded-full px-3 py-1 hover:bg-brand-gold hover:text-brand-bg transition-colors w-fit">
        हिंदी में पढ़ें
      </Link>
    );
  }

  let shareBlock = null;
  if (shareWork) {
    shareBlock = <ShareButton work={shareWork} />;
  }

  return (
    <FadeSection>
      <div className="bg-brand-card border border-brand-gold/20 hover:border-brand-gold rounded-lg p-6 flex flex-col justify-between transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-brand-gold/5 group">
        <div className="space-y-4">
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

          <h2 className="font-serif text-lg md:text-xl font-medium text-brand-text group-hover:text-brand-gold transition-colors duration-300">
            {displayTitle}
          </h2>

          <p className="font-sans text-xs md:text-sm text-brand-text-secondary leading-relaxed font-light">
            {displayDescription}
          </p>

          {hindiDiscoveryLink}
          {translationNotice}
        </div>

        <div className="pt-6 border-t border-brand-gold/10 mt-6 flex items-center justify-between">
          {actionLink}
          {shareBlock}
        </div>
      </div>
    </FadeSection>
  );
}