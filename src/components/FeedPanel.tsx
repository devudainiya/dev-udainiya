import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { X, Copy, Check, Rss, BookOpen, Feather, ScrollText, ArrowRight } from "lucide-react";
import { buildFeedItems, FeedItem } from "../lib/feed/buildFeedItems";
import { parseDate } from "../lib/latest";

interface FeedPanelProps {
  feedUrl: string;
  onClose: () => void;
}

const CLOSE_DURATION = 0.4;

const KIND_ICON: Record<FeedItem["kind"], React.ReactNode> = {
  poem: <Feather size={14} />,
  story: <BookOpen size={14} />,
  article: <ScrollText size={14} />,
};

export default function FeedPanel({ feedUrl, onClose }: FeedPanelProps) {
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const items = buildFeedItems().slice(0, 4);

  useEffect(() => {
    setIsOpen(true);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const requestClose = () => {
    setIsOpen(false);
    window.setTimeout(onClose, prefersReducedMotion ? 50 : CLOSE_DURATION * 1000);
  };

  const goToItem = (path: string) => {
    setIsOpen(false);
    window.setTimeout(() => {
      onClose();
      navigate(path);
    }, prefersReducedMotion ? 50 : CLOSE_DURATION * 1000);
  };

  const fullUrl = `${window.location.origin}${feedUrl}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // clipboard blocked — the URL text is still selectable manually
    }
  };

  const listVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.08, delayChildren: 0.5 } },
  };
  const itemVariants = { hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Subscribe to the feed">
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpen ? 1 : 0 }}
        transition={{ duration: isOpen ? 0.4 : CLOSE_DURATION, ease: "easeOut" }}
        onClick={requestClose}
      />
      <motion.div
        className="relative w-full max-w-md overflow-hidden rounded-2xl"
        style={{ background: "linear-gradient(180deg, #f7f0de 0%, #efe1bf 45%, #d8ba83 100%)", boxShadow: "0 24px 60px rgba(59,46,26,0.35)", border: "1px solid #c7a26a" }}
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: isOpen ? 1 : 0, scale: isOpen ? 1 : 0.92, y: isOpen ? 0 : 24 }}
        transition={{ duration: isOpen ? 0.4 : CLOSE_DURATION, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="origin-top"
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: isOpen ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" }}
          transition={{ duration: prefersReducedMotion ? 0.15 : isOpen ? 0.55 : CLOSE_DURATION, delay: isOpen ? 0.12 : 0, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative px-6 py-6 text-center max-h-[80vh] overflow-y-auto" style={{ color: "#2a2015" }}>
            <button onClick={requestClose} aria-label="Close" className="absolute right-4 top-4 opacity-60 hover:opacity-100 transition-opacity">
              <X size={18} />
            </button>

            <Rss size={22} className="mx-auto" style={{ color: "#8a6e2f" }} />
            <h3 className="mt-3 font-serif text-xl leading-snug">लेखनी — नई रचनाएँ</h3>
            <div className="mx-auto mt-4 h-px w-14" style={{ backgroundColor: "#c7a26a" }} />

            {items.length > 0 && (
              <motion.div className="mt-6 space-y-1 text-left" variants={listVariants} initial="hidden" animate={isOpen ? "visible" : "hidden"}>
                {items.map((item) => (
                  <motion.button
                    key={item.path}
                    variants={itemVariants}
                    transition={{ duration: 0.3 }}
                    onClick={() => goToItem(item.path)}
                    className="group flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-black/5"
                  >
                    <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full" style={{ background: "#2a2015", color: "#e8d9a8" }}>
                      {KIND_ICON[item.kind]}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block truncate text-sm font-medium">{item.title}</span>
                      <span className="block text-[10px] font-mono uppercase tracking-wide opacity-60">
                        {parseDate(item.pubDate)?.toLocaleDateString("hi-IN", { day: "numeric", month: "short" }) ?? ""}
                      </span>
                    </span>
                    <ArrowRight size={14} className="mt-1 flex-shrink-0 opacity-0 transition-opacity group-hover:opacity-60" />
                  </motion.button>
                ))}
              </motion.div>
            )}

            <div className="mt-6 border-t" style={{ borderColor: "rgba(199,162,106,0.5)" }} />
            <p className="mt-4 text-xs opacity-70">अपने फ़ीड रीडर में जोड़ें</p>
            <div className="mt-2 flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-xs font-mono" style={{ borderColor: "#b08a2e" }}>
              <span className="flex-1 truncate">{fullUrl}</span>
              <button onClick={handleCopy} aria-label="Copy feed link">
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>
            {copied && <p className="mt-2 text-[11px] font-mono opacity-70">Copied to clipboard</p>}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}