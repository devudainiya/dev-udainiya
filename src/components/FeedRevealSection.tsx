import { useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import FeedPanel from "./FeedPanel";

const FEED_URL = "/feed.xml";

export default function FeedRevealSection() {
  const [panelOpen, setPanelOpen] = useState(false);

  return (
    <section className="relative flex flex-col items-center justify-center py-24 px-4 text-center overflow-hidden">
      <div className="relative w-20 h-20 mb-8">
        <motion.svg
          viewBox="0 0 40 40"
          className="absolute inset-0 w-full h-full"
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <defs>
            <radialGradient id="feed-seal-grad" cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="var(--theme-gold)" stopOpacity="0.95" />
              <stop offset="100%" stopColor="var(--theme-muted-gold)" />
            </radialGradient>
          </defs>
          <circle cx="20" cy="20" r="17" fill="url(#feed-seal-grad)" stroke="var(--theme-muted-gold)" strokeWidth="1" />
          <path
            d="M13 27 C13 27 16.5 15 27 11 C23.5 17.5 22 22 22 22 C22 22 17.5 24.5 13 27 Z"
            fill="var(--theme-bg)"
            opacity="0.85"
          />
        </motion.svg>

        <motion.svg viewBox="0 0 40 40" className="absolute inset-0 w-full h-full pointer-events-none">
          <motion.path
            d="M6 22 L16 18 L22 26 L34 15"
            stroke="var(--theme-bg)"
            strokeWidth="1"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.9 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          />
        </motion.svg>

        <motion.div
          className="absolute inset-[-40%] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(201,168,76,0.9) 0%, rgba(201,168,76,0) 70%)" }}
          initial={{ opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: [0, 0.9, 0], scale: [0.4, 1.6, 1.9] }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, delay: 1.1, ease: "easeOut" }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-4"
      >
        <div className="w-16 h-px bg-brand-gold/30 mx-auto" />
        <p className="font-serif text-2xl text-brand-gold">नई रचनाएँ, जैसे ही लिखी जाएँ</p>
        <p className="font-sans text-sm text-brand-text-secondary max-w-md mx-auto">
          हर नई कहानी, कविता और अनुवाद के लिए फ़ीड से जुड़ें — अपने पसंदीदा फ़ीड रीडर में, बिना किसी अतिरिक्त सूचना के।
        </p>
        <button
          onClick={() => setPanelOpen(true)}
          className="mt-2 px-8 py-3 border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-bg transition-colors text-xs font-mono uppercase tracking-widest"
        >
          फ़ीड से जुड़ें
        </button>
      </motion.div>

      {panelOpen &&
        createPortal(<FeedPanel feedUrl={FEED_URL} onClose={() => setPanelOpen(false)} />, document.body)}
    </section>
  );
}