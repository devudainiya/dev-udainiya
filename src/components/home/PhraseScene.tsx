import { useRef } from "react";
import { Link } from "react-router-dom";
import { MotionValue, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { HINDI_FONT } from "../../lib/fonts";

export interface PhraseLink {
  to: string;
  label: string;
}

interface PhraseSceneProps {
  /** The sentences to walk through, one per "beat". */
  phrases: string[];
  /** Optional destination for each phrase, matched by position. */
  links: PhraseLink[];
  language: "en" | "hi";
}

const textStyle = (language: "en" | "hi") =>
  language === "hi" ? { fontFamily: HINDI_FONT, lineHeight: 1.45 } : { lineHeight: 1.15 };

const bigText = "font-serif text-4xl sm:text-5xl md:text-7xl font-medium tracking-wide text-brand-gold";

function PhraseLinkButton({ link }: { link: PhraseLink }) {
  return (
    <Link
      to={link.to}
      className="inline-block font-mono text-xs uppercase tracking-widest text-brand-muted-gold border-b border-brand-gold/30 pb-1 transition-colors duration-500 hover:text-brand-gold hover:border-brand-gold focus-visible:text-brand-gold"
    >
      {link.label} →
    </Link>
  );
}

/**
 * Scroll-linked animations require every input offset to sit inside 0–1 and
 * strictly increase (the browser rejects anything else). This clamps and
 * nudges a list of [input, output] pairs so that is always true, whatever
 * the number of phrases.
 */
function safeRange(points: [number, number][]) {
  const input: number[] = [];
  const output: number[] = [];
  points.forEach(([x, y], i) => {
    let at = Math.min(1, Math.max(0, x));
    if (i > 0 && at <= input[i - 1]) at = Math.min(1, input[i - 1] + 0.0001);
    // if nudging would exceed 1, step the previous value back instead
    if (i > 0 && at <= input[i - 1]) {
      input[i - 1] = Math.max(0, at - 0.0001);
    }
    input.push(at);
    output.push(y);
  });
  return { input, output };
}

function Phrase({
  text,
  index,
  total,
  progress,
  link,
  language,
}: {
  text: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  link?: PhraseLink;
  language: "en" | "hi";
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const first = index === 0;
  const last = index === total - 1;
  const m = 0.05; // how long a hand-over between phrases takes

  // NOTE: every range below spans the whole 0–1 scroll on purpose. If a range
  // stops early, the browser fills in the missing end with the element's
  // default value (fully visible), and finished phrases would light up again.

  // Dim when it's not this phrase's turn, full strength during it.
  const fade = safeRange(
    first
      ? [[0, 1], [end - m, 1], [end + m, 0.16], [1, 0.16]]
      : last
        ? [[0, 0.16], [start - m, 0.16], [start + m, 1], [1, 1]]
        : [[0, 0.16], [start - m, 0.16], [start + m, 1], [end - m, 1], [end + m, 0.16], [1, 0.16]]
  );
  const opacity = useTransform(progress, fade.input, fade.output);

  // It rises into place as its turn arrives.
  const rise = safeRange(
    first ? [[0, 0], [1, 0]] : [[0, 32], [start - 0.08, 32], [start + 0.04, 0], [1, 0]]
  );
  const y = useTransform(progress, rise.input, rise.output);

  // A gold underline draws under it once it is reached.
  const draw = safeRange(
    first ? [[0, 1], [1, 1]] : [[0, 0], [start, 0], [start + 0.1, 1], [1, 1]]
  );
  const underline = useTransform(progress, draw.input, draw.output);

  return (
    <motion.div style={{ opacity, y }} className="space-y-4">
      <p className={bigText} style={textStyle(language)}>
        {text}
      </p>
      <motion.div style={{ scaleX: underline }} className="h-px w-24 origin-left bg-brand-gold/60" />
      {link && <PhraseLinkButton link={link} />}
    </motion.div>
  );
}

/**
 * A pinned scene: the page holds still while you scroll, and each sentence of
 * the bio takes the spotlight in turn. The sentences come straight from
 * `t.homeBio`, so editing the bio (or switching language) updates the scene.
 * With reduced motion it is a plain stacked list.
 */
export default function PhraseScene({ phrases, links, language }: PhraseSceneProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const lineGrow = useTransform(scrollYProgress, [0, 1], [0, 1]);

  if (reduce) {
    return (
      <section className="max-w-4xl mx-auto px-6 py-24 space-y-16">
        {phrases.map((text, i) => (
          <div key={i} className="space-y-4">
            <p className={bigText} style={textStyle(language)}>
              {text}
            </p>
            {links[i] && <PhraseLinkButton link={links[i]} />}
          </div>
        ))}
      </section>
    );
  }

  return (
    <section
      ref={ref}
      aria-label={phrases.join(" ")}
      style={{ height: `calc(${phrases.length + 0.6} * 100svh)` }}
      className="relative"
    >
      <div className="sticky top-24 flex h-[calc(100svh-6rem)] items-center">
        <div className="relative mx-auto w-full max-w-4xl px-6 md:pl-14">
          {/* progress line down the left edge */}
          <div aria-hidden="true" className="absolute left-2 top-4 bottom-4 hidden w-px bg-brand-gold/10 md:block">
            <motion.div style={{ scaleY: lineGrow }} className="h-full w-full origin-top bg-brand-gold/70" />
          </div>
          <div className="space-y-10 md:space-y-14">
            {phrases.map((text, i) => (
              <div key={i}>
                <Phrase
                  text={text}
                  index={i}
                  total={phrases.length}
                  progress={scrollYProgress}
                  link={links[i]}
                  language={language}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
