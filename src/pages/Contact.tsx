import { useState } from "react";
import { Mail, Copy, Check } from "lucide-react";
import { TranslationSchema } from "../data/translations";

interface ContactProps {
  t: TranslationSchema;
}

export default function Contact({ t }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const emailAddress = "devudainiya@outlook.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <div className="max-w-xl mx-auto space-y-8 bg-brand-card border border-brand-gold/20 rounded-xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
        {/* Decorative corner accents */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-brand-gold/40"></div>
        <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-brand-gold/40"></div>
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-brand-gold/40"></div>
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-brand-gold/40"></div>

        <div className="space-y-3">
          <Mail className="w-8 h-8 text-brand-gold mx-auto" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-widest text-brand-gold uppercase">
            {t.contactTitle}
          </h2>
          <div className="w-12 h-[1px] bg-brand-gold/30 mx-auto"></div>
        </div>

        <p className="font-sans text-sm md:text-base text-brand-text-secondary font-light leading-relaxed">
          {t.contactTagline}
        </p>

        {/* Email Display Card */}
        <div className="bg-brand-bg/80 border border-brand-gold/10 rounded-lg p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left space-y-1">
            <span className="text-[10px] font-mono text-brand-muted-gold uppercase tracking-wider block">
              {t.contactEmailLabel}
            </span>
            <a
              href={`mailto:${emailAddress}`}
              className="font-serif text-lg md:text-xl text-brand-text hover:text-brand-gold transition-colors duration-200 break-all"
            >
              {emailAddress}
            </a>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-2 border border-brand-gold/30 hover:border-brand-gold text-xs font-mono tracking-wider text-brand-gold hover:text-brand-text rounded bg-transparent transition-all duration-300 cursor-pointer w-full sm:w-auto justify-center"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Muted instruction block */}
        <div className="pt-2">
          <span className="text-[10px] font-mono text-brand-muted-gold/50 uppercase tracking-widest block">
            REPLY GUARANTEED WITHIN 48 HOURS
          </span>
        </div>
      </div>
    </div>
  );
}
