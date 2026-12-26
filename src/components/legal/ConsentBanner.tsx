import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { CONSENT_OPEN_EVENT, getConsent, initConsent, setConsent } from "../../lib/consent";

const copy = {
  en: {
    title: "Your privacy",
    body: "I use a small amount of anonymous analytics to understand which pages are read. Nothing is loaded until you choose. Logging in uses only essential storage.",
    accept: "Accept analytics",
    reject: "Essential only",
    more: "Cookie policy",
  },
  hi: {
    title: "आपकी गोपनीयता",
    body: "मैं यह समझने के लिए थोड़े-से गुमनाम विश्लेषण (analytics) का उपयोग करता हूँ कि कौन-से पन्ने पढ़े जाते हैं। आपके चुनने से पहले कुछ भी लोड नहीं होता। लॉग-इन केवल ज़रूरी स्टोरेज का उपयोग करता है।",
    accept: "विश्लेषण स्वीकारें",
    reject: "केवल ज़रूरी",
    more: "कुकी नीति",
  },
};

/** Asks once. Both choices are equally easy; reopen it any time from the footer. */
export default function ConsentBanner({ language }: { language: "en" | "hi" }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const t = copy[language];

  useEffect(() => {
    initConsent();
    setOpen(getConsent() === null);
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  const choose = (analytics: boolean) => {
    setConsent(analytics);
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="region"
          aria-label={t.title}
          initial={{ opacity: 0, y: reduce ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduce ? 0 : 16 }}
          transition={{ duration: reduce ? 0.1 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-3 left-3 right-3 z-[300] mx-auto max-w-xl rounded-xl border border-brand-gold/30 bg-brand-card p-5 shadow-2xl sm:bottom-5"
        >
          <h2 className="font-serif text-lg text-brand-gold">{t.title}</h2>
          <p className="mt-2 font-sans text-sm leading-relaxed text-brand-text-secondary">{t.body}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => choose(true)}
              className="rounded border border-brand-gold bg-brand-gold px-4 py-2 font-mono text-xs uppercase tracking-wider text-brand-on-gold transition-all hover:brightness-110"
            >
              {t.accept}
            </button>
            <button
              type="button"
              onClick={() => choose(false)}
              className="rounded border border-brand-gold bg-transparent px-4 py-2 font-mono text-xs uppercase tracking-wider text-brand-gold transition-colors hover:bg-brand-gold/10"
            >
              {t.reject}
            </button>
            <Link to="/cookies" className="font-mono text-xs uppercase tracking-wider text-brand-text-muted underline-offset-4 hover:text-brand-gold hover:underline">
              {t.more}
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
