import React, { useEffect, useState, type ChangeEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { findHighlightRange, getSearchableItemCount, searchArchive, SearchResult } from "../../../lib/search";

interface HeroSearchBarProps {
  placeholder?: string;
  /** Called when the person submits a query — wire this up to however
   *  search should actually behave (route to a results page, filter
   *  content, etc.). Left as a callback since that depends on your data. */
  onSearch?: (query: string) => void;
  onResultSelect?: (result: SearchResult) => void;
  /** How long to wait before the entrance animation starts, in seconds. */
  delay?: number;
  className?: string;
}

/**
 * A pen resting against a small inkwell, replacing the usual magnifying
 * glass — matches the fountain-pen motif already used elsewhere on the
 * site (the manuscript dropdown's signature).
 */
function PenAndInkwell({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 22 22" className={className} fill="none" aria-hidden="true">
      <path
        d="M6 15.5h10a1.2 1.2 0 0 1 1.2 1.2v0.6a1.2 1.2 0 0 1-1.2 1.2H6a1.2 1.2 0 0 1-1.2-1.2v-0.6A1.2 1.2 0 0 1 6 15.5Z"
        fill="currentColor"
        opacity="0.16"
      />
      <path d="M5.6 15.7c0-2 0.9-3 2.7-3h5.4c1.8 0 2.7 1 2.7 3" stroke="currentColor" strokeWidth="1.1" />
      <line x1="7.2" y1="16.4" x2="17" y2="4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M17 4.5 L13.8 6.6 L15.5 8.7 Z" fill="currentColor" />
    </svg>
  );
}

/**
 * IMPORTANT re: theming — every color in this file is either a Tailwind
 * `brand-*` class (already theme-reactive across your dark/light/
 * eyeprotection/bw themes, same as the rest of the site) or, where an
 * animated color is needed inside a JS `animate={{}}` object, built from
 * `theme(colors.brand.gold)` inside a className string instead of a raw
 * hex/rgba value. Framer Motion can't read Tailwind's `theme()` function
 * from inside a JS animate object — only from className/style strings — so
 * anywhere a color needed to *animate*, this uses opacity-only animation on
 * a statically-classed layer instead of animating the color itself. That's
 * why the border "shine" below is a second ring whose opacity pulses,
 * rather than the border's own color changing.
 */
export const HeroSearchBar: React.FC<HeroSearchBarProps> = ({
  placeholder = "Search the archive…",
  onSearch,
  onResultSelect,
  delay = 0.6,
  className = "",
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const trimmedQuery = query.trim();
  const shouldShowPanel = isFocused && (trimmedQuery.length > 0 || results.length === 0);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDebouncedQuery(trimmedQuery);
    }, 120);

    return () => window.clearTimeout(timeout);
  }, [trimmedQuery]);

  useEffect(() => {
    const nextResults = searchArchive(debouncedQuery);
    setResults(nextResults);
    setActiveIndex(0);
  }, [debouncedQuery]);

  const selectResult = (result: SearchResult) => {
    setQuery(result.title);
    setIsFocused(false);
    inputRef.current?.blur();
    onResultSelect?.(result);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (results[activeIndex]) {
      selectResult(results[activeIndex]);
      return;
    }
    if (trimmedQuery) onSearch?.(trimmedQuery);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setIsFocused(false);
      inputRef.current?.blur();
      return;
    }

    if (!results.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((current) => (current + 1) % results.length);
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((current) => (current - 1 + results.length) % results.length);
    }
  };

  const renderHighlightedText = (text: string) => {
    const range = findHighlightRange(text, debouncedQuery);
    if (!range) return text;

    const [start, end] = range;
    return (
      <>
        {text.slice(0, start)}
        <mark className="bg-brand-gold/20 text-brand-gold rounded px-0.5">
          {text.slice(start, end)}
        </mark>
        {text.slice(end)}
      </>
    );
  };

  return (
    <div className={`relative z-50 mx-auto w-full max-w-2xl ${className}`}>
      {/* Focus glow — a large soft radial gold gradient blooming from the
          bar, blurred at the edges, fading to nothing (the Gemini
          reference look) rather than a flat uniform tint over everything.
          Tap anywhere on it to defocus. */}
      <AnimatePresence>
        {isFocused && (
          <motion.div
            key="search-focus-glow"
            aria-hidden="true"
            className="fixed inset-0 z-40 backdrop-blur-sm bg-[radial-gradient(ellipse_55%_45%_at_50%_38%,theme(colors.brand.gold/16%),theme(colors.brand.gold/5%)_45%,transparent_72%)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            onClick={() => inputRef.current?.blur()}
          />
        )}
      </AnimatePresence>

      <div className="relative z-50">
        {/* Ambient glow — soft, slow breathing pulse behind the bar at
            rest. Already theme-safe: bg-brand-gold is a Tailwind token. */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-brand-gold/35 blur-3xl"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={
            prefersReducedMotion
              ? { opacity: 0.35, scale: 1 }
              : { opacity: [0.28, 0.42, 0.28], scale: [0.96, 1.02, 0.96] }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0.6, delay }
              : { duration: 5, repeat: Infinity, ease: "easeInOut", delay: delay + 0.4 }
          }
        />

        <motion.form
          onSubmit={handleSubmit}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, clipPath: "inset(0% 50% 0% 50% round 999px)" }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 999px)" }
          }
          transition={{ duration: prefersReducedMotion ? 0.3 : 1.15, ease: [0.22, 1, 0.36, 1], delay }}
          className="relative flex items-center gap-3 rounded-full border border-brand-gold/40 bg-brand-bg/85 px-7 py-2.5 backdrop-blur-sm shadow-lg shadow-brand-gold/15"
        >
          {/* Shining ring — the "thin shining golden line" effect, done as
              an opacity-only pulse on a second ring using the same
              theme-safe border color, instead of animating a raw color. */}
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border border-brand-gold"
            initial={{ opacity: 0 }}
            animate={prefersReducedMotion ? { opacity: 0.3 } : { opacity: [0.15, 0.55, 0.15] }}
            transition={
              prefersReducedMotion
                ? { duration: 0.4, delay }
                : { duration: 5, repeat: Infinity, ease: "easeInOut", delay: delay + 0.4 }
            }
          />

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            role="combobox"
            aria-expanded={shouldShowPanel}
            aria-autocomplete="list"
            aria-controls="hero-search-results"
            aria-activedescendant={results[activeIndex] ? `hero-search-result-${results[activeIndex].id}` : undefined}
            className="flex-1 bg-transparent font-serif italic text-[15px] text-brand-text placeholder:text-brand-muted-gold/70 focus:outline-none"
          />

          <button
            type="submit"
            aria-label="Search"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-brand-gold transition-transform duration-300 hover:scale-110 focus:outline-none cursor-pointer"
          >
            <PenAndInkwell className="h-6 w-6" />
          </button>
        </motion.form>

        <AnimatePresence>
          {shouldShowPanel && (
            <motion.div
              id="hero-search-results"
              role="listbox"
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute left-0 right-0 top-full z-50 mt-3 overflow-hidden rounded-2xl border border-brand-gold/25 bg-brand-bg/95 text-left shadow-2xl shadow-brand-gold/10 backdrop-blur-md"
              onMouseDown={(e) => e.preventDefault()}
            >
              {trimmedQuery.length === 0 && (
                <div className="px-5 py-4">
                  <p className="font-serif text-sm text-brand-text">Begin typing to search the archive.</p>
                  <p className="mt-1 font-sans text-xs text-brand-text-muted">
                    {getSearchableItemCount()} entries across articles, poems, stories, categories, and the Vimal collection.
                  </p>
                </div>
              )}

              {trimmedQuery.length > 0 && results.length === 0 && (
                <div className="px-5 py-4">
                  <p className="font-serif text-sm text-brand-text">No matching work found.</p>
                  <p className="mt-1 font-sans text-xs text-brand-text-muted">
                    Try a title, category, keyword, or a nearby spelling.
                  </p>
                </div>
              )}

              {trimmedQuery.length > 0 && results.length > 0 && (
                <div className="max-h-80 overflow-y-auto py-2">
                  {results.map((result, index) => (
                    <button
                      key={result.id}
                      id={`hero-search-result-${result.id}`}
                      type="button"
                      role="option"
                      aria-selected={index === activeIndex}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => selectResult(result)}
                      className={`block w-full px-5 py-3 text-left transition-colors duration-200 ${
                        index === activeIndex ? "bg-brand-gold/10" : "hover:bg-brand-gold/5"
                      }`}
                    >
                      <span className="block font-mono text-[10px] uppercase tracking-widest text-brand-muted-gold">
                        {result.category}
                      </span>
                      <span className="mt-1 block font-serif text-sm text-brand-text">
                        {renderHighlightedText(result.title)}
                      </span>
                      <span className="mt-1 line-clamp-2 block font-sans text-xs leading-relaxed text-brand-text-secondary">
                        {renderHighlightedText(result.description || result.matchedText)}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default HeroSearchBar;
