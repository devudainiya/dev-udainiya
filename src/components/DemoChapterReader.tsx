import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import type { DemoChapter } from "../data/novels";

interface DemoChapterReaderProps {
  /** The chapter to show; `null` keeps the reader closed. */
  chapter: DemoChapter | null;
  language: "en" | "hi";
  bookTitle: string;
  onClose: () => void;
}

const HINDI_FONT =
  '"Tiro Devanagari Hindi", "Noto Serif Devanagari", "Mukta", "Nirmala UI", serif';

/**
 * A quiet full-screen reader for the demo chapters. It opens like a sheet
 * unrolling downward (echoing the parchment pieces elsewhere on the site),
 * closes with Esc, the × button or a click on the backdrop, keeps keyboard
 * focus inside while open, and hands focus back to the card that opened it.
 *
 * It renders into <body> through a portal on purpose: the page content sits
 * inside transformed motion wrappers, and `position: fixed` would otherwise
 * be measured against those instead of the screen.
 */
export default function DemoChapterReader({
  chapter,
  language,
  bookTitle,
  onClose,
}: DemoChapterReaderProps) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const isOpen = chapter !== null;

  useEffect(() => {
    if (!isOpen) return;

    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (e.key === "Tab") {
        // Two stops only: the close button and the scrollable text.
        const stops = [closeRef.current, scrollRef.current].filter(
          Boolean
        ) as HTMLElement[];
        const at = stops.indexOf(document.activeElement as HTMLElement);
        const step = e.shiftKey ? -1 : 1;
        const next = (at + step + stops.length) % stops.length;
        e.preventDefault();
        stops[next].focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      opener?.focus?.();
    };
  }, [isOpen]);

  if (typeof document === "undefined") return null;

  const paragraphs = chapter
    ? chapter.text
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];

  return createPortal(
    <AnimatePresence>
      {chapter && (
        <motion.div
          key={chapter.id}
          className="fixed inset-0 z-[400] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.12 : 0.35 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-reader-title"
            className="relative w-full max-w-2xl max-h-[85vh] flex flex-col rounded-xl border border-brand-gold/30 bg-brand-card text-brand-text shadow-2xl"
            initial={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
            }
            animate={
              reduce
                ? { opacity: 1 }
                : { opacity: 1, clipPath: "inset(0 0 0% 0)" }
            }
            exit={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
            }
            transition={{ duration: reduce ? 0.12 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="flex items-start justify-between gap-4 border-b border-brand-gold/15 px-6 py-5">
              <div className="space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-widest text-brand-muted-gold">
                  {chapter.label[language]}
                </p>
                <h2
                  id="demo-reader-title"
                  lang="hi"
                  className="text-2xl text-brand-gold"
                  style={{ fontFamily: HINDI_FONT }}
                >
                  {bookTitle}
                  {chapter.title ? ` — ${chapter.title}` : ""}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={language === "hi" ? "बंद करें" : "Close"}
                className="shrink-0 rounded-full border border-brand-gold/30 p-2 text-brand-gold transition-colors duration-500 hover:bg-brand-gold hover:text-brand-on-gold"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div
              ref={scrollRef}
              tabIndex={0}
              aria-label={chapter.label[language]}
              className="overflow-y-auto px-6 py-6 space-y-5 focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold/50"
            >
              {paragraphs.map((p, i) => (
                <p
                  key={i}
                  lang="hi"
                  className="text-base md:text-lg text-brand-text-secondary"
                  style={{ fontFamily: HINDI_FONT, lineHeight: 2 }}
                >
                  {p}
                </p>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
