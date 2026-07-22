import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * ParchmentReader
 * ================
 * Full-screen reading experience for a single Vimal Legacy Collection work.
 *
 * ARCHITECTURE NOTE ON OPEN/CLOSE:
 * The original component returned `null` whenever `work` was null, meaning
 * the parent keeps a <ParchmentReader> instance mounted at all times and
 * just flips `work` between an object and null. That means THIS component
 * can safely own its own closing animation: it keeps an internal copy of
 * the work (`renderedWork`) that outlives the `work` prop going null, plays
 * the reverse sequence, and only calls the parent's `onClose()` — and
 * clears its own copy — once that animation has actually finished.
 */

interface ManuscriptWork {
  title: string;
  content: string;
  subtitle?: string; // was `type` — also used for transliteration
  meta?: string;      // was `year` — also used for category label
}

interface ParchmentReaderProps {
  work: ManuscriptWork | null;
  onClose: () => void;
  originRect?: DOMRect | null;
  signatureText?: string; // NEW — defaults to Vimal's signature
}
  /**
   * Bounding rect of whatever triggered opening (the "Read Work" card),
   * used as the visual origin the manuscript grows from and shrinks back
   * to. If omitted, falls back to descending from off-screen top-center.
   */

type SignatureStage = "hidden" | "writing" | "done";

const INK = "#2A2015";
const UNROLL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Reader is narrow — a mobile-screen-width reading column, not a wide modal.
const READER_WIDTH = 384;

// Single open animation, in seconds. Position/scale/opacity run for the
// full duration; the paper "unroll" (clipPath) runs as a slightly slower,
// slightly delayed portion of that SAME animation — not a second animation
// starting after the first one ends. That's the fix for the stutter: there
// is now only one continuous Framer-driven timeline, no handoff between
// two separately-timed animations.
const OPEN_DURATION = 1.3;
const UNROLL_DELAY = 0.15; // unroll starts slightly after the grow begins
const UNROLL_PORTION = 1.1; // and takes most of the remaining time
const CONTENT_FADE_DELAY = 1.0;
const CONTENT_FADE_DURATION = 0.4;

const CLOSE_DURATION = 1.1;
const SIGNATURE_FADE_DURATION = 0.25;

/**
 * Irregular manuscript outline, recalculated to whatever size the reader
 * actually renders at. Small diagonal cuts at two corners stand in for
 * "slightly burnt corners"; jittered edges are the same "handmade, not
 * torn" technique used for the manuscript dropdown paper elsewhere.
 */
function buildManuscriptPath(width: number, height: number): string {
  const notch = Math.min(20, width * 0.05, height * 0.03);
  const jitter = [0, 3, -2, 4, -1, 3, -2, 2, 0];
  const seg = jitter.length - 1;
  const step = (width - notch * 2) / seg;

  let d = `M ${notch} 3 `;
  d += `L ${width - 6} 3 `;
  d += `L ${width - 3} ${height - notch} `;
  d += `L ${width - notch} ${height - 3} `;

  for (let i = seg; i >= 0; i--) {
    const x = notch + step * i;
    const y = height - 3 + jitter[i];
    if (i === seg) {
      d += `L ${x} ${y} `;
    } else {
      const prevX = notch + step * (i + 1);
      const cx = (x + prevX) / 2;
      d += `Q ${cx} ${y + 2} ${x} ${y} `;
    }
  }

  d += `L 3 ${height - 10} `;
  d += `L 3 10 `;
  d += `Q 3 3 ${notch} 3 `;
  d += "Z";
  return d;
}

/** Small rolled-paper bar at the top, matching the desktop dropdown's
 *  TopRoll — ties the two reading surfaces into one design language. */
function ManuscriptRoll({ width }: { width: number }) {
  const h = 18;
  return (
    <svg
      width={width}
      height={h}
      viewBox={`0 0 ${width} ${h}`}
      className="block"
      style={{ filter: "drop-shadow(0 3px 6px rgba(59,46,26,0.18))" }}
    >
      <defs>
        <linearGradient id="reader-roll-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7f0de" />
          <stop offset="55%" stopColor="#efe1bf" />
          <stop offset="100%" stopColor="#c7a26a" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={width} height={h} rx={h / 2} fill="url(#reader-roll-gradient)" />
    </svg>
  );
}

/** Straight-line pen-and-ink signature: real Devanagari text ("बैजनाथ")
 *  rotated 45°, revealed left-to-right with a pen tracking the same
 *  straight line, then an angled underline draws itself, then an ink dot. */
function Signature({ text, onDone }: { text: string; onDone: () => void }) {
  const prefersReducedMotion = useReducedMotion();
  const textRef = useRef<HTMLSpanElement>(null);
  const [textWidth, setTextWidth] = useState(0);

  useEffect(() => {
    if (textRef.current) setTextWidth(textRef.current.getBoundingClientRect().width);
  }, []);

  const WRITE = 1.1;
  const UNDERLINE = 0.5;
  const DOT = 0.2;
  const total = WRITE + UNDERLINE + DOT;
  const lineWidth = Math.max(textWidth, 40);

  return (
    <motion.div
      className="pointer-events-none mt-10 flex justify-end pr-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      onAnimationComplete={() => {
        window.setTimeout(onDone, prefersReducedMotion ? 50 : total * 1000);
      }}
    >
      <div className="relative" style={{ transform: "rotate(-20deg)", transformOrigin: "left bottom" }}>
        <motion.svg
          width="10"
          height="8"
          viewBox="0 0 16 10"
          className="absolute -top-3"
          initial={{ opacity: 0, left: 0 }}
          animate={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: [0, 1, 1, 0], left: [-14, -14, textWidth, textWidth + 4] }
          }
          transition={{ duration: WRITE, times: [0, 0.08, 0.92, 1] }}
        >
          <path d="M0 5 L12 1 L14 3 L2 9 Z" fill={INK} />
        </motion.svg>

        <motion.span
          ref={textRef}
          className="inline-block overflow-hidden whitespace-nowrap font-serif text-3xl"
          style={{ color: INK }}
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ duration: WRITE, ease: "easeInOut" }}
        >
          {text}
        </motion.span>
        

        <motion.svg width={lineWidth} height="10" viewBox={`0 0 ${lineWidth} 10`} className="mt-1">
          <motion.path
            d={`M2 5 Q ${lineWidth / 2} 8 ${lineWidth - 2} 3`}
            fill="none"
            stroke={INK}
            strokeWidth={1.4}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: UNDERLINE, delay: WRITE, ease: "easeOut" }}
          />
          <motion.circle
            cx={lineWidth - 2}
            cy={3}
            r={1.6}
            fill={INK}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: DOT, delay: WRITE + UNDERLINE }}
          />
        </motion.svg>
      </div>
    </motion.div>
    
  );
}

export default function ParchmentReader({ work, onClose, originRect, signatureText = "बैजनाथ" }: ParchmentReaderProps) {
  const prefersReducedMotion = useReducedMotion();

  const [renderedWork, setRenderedWork] = useState<ManuscriptWork | null>(null);
  const [isOpen, setIsOpen] = useState(false); // drives the single grow/shrink+unroll animation
  const [contentVisible, setContentVisible] = useState(false);
  const [signatureStage, setSignatureStage] = useState<SignatureStage>("hidden");

  const [paperSize, setPaperSize] = useState({ width: 0, height: 0 });
  const paperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hasSignedRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  // ---- open ----
  useEffect(() => {
    if (!work) return;
    setRenderedWork(work);
    hasSignedRef.current = false;
    setSignatureStage("hidden");
    setContentVisible(false);
    clearTimers();
    setIsOpen(true);

    const t1 = window.setTimeout(() => setContentVisible(true), CONTENT_FADE_DELAY * 1000);
    timersRef.current.push(t1);

    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [work]);

  // ---- measure the paper so the irregular edge path matches its real size ----
  useEffect(() => {
    const node = paperRef.current;
    if (!node) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) setPaperSize({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [renderedWork]);

  const pathData = useMemo(
    () => (paperSize.width && paperSize.height ? buildManuscriptPath(paperSize.width, paperSize.height) : ""),
    [paperSize]
  );

  // ---- signature trigger: scroll-to-end, or immediately once visible if
  // the content is short enough that there's nothing to scroll at all. ----
  const triggerSignature = () => {
    if (hasSignedRef.current) return;
    hasSignedRef.current = true;
    const t = window.setTimeout(() => setSignatureStage("writing"), 500);
    timersRef.current.push(t);
  };

  const handleScroll = () => {
    const el = contentRef.current;
    if (!el || hasSignedRef.current || !contentVisible) return;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 32) triggerSignature();
  };

  useEffect(() => {
    if (!contentVisible) return;
    const t = window.setTimeout(() => {
      const el = contentRef.current;
      if (el && el.scrollHeight <= el.clientHeight + 4) triggerSignature();
    }, 300);
    timersRef.current.push(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentVisible]);

  // ---- close ----
  const requestClose = () => {
    if (!isOpen) return;
    clearTimers();
    setContentVisible(false);
    setIsOpen(false);

    const t = window.setTimeout(() => {
      setRenderedWork(null);
      setSignatureStage("hidden");
      onClose();
    }, CLOSE_DURATION * 1000);
    timersRef.current.push(t);
  };

  // ---- ESC + body scroll lock ----
  useEffect(() => {
    if (!renderedWork) return;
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
  }, [renderedWork]);

  if (!renderedWork) return null;

  const origin =
    originRect ??
    ({ left: window.innerWidth / 2 - 140, top: -240, width: 280, height: 60 } as DOMRect);

  const viewportCenterX = window.innerWidth / 2;
  const viewportCenterY = window.innerHeight / 2;
  const originX = origin.left + origin.width / 2 - viewportCenterX;
  const originY = origin.top + origin.height / 2 - viewportCenterY;
  const originScale = Math.max(0.15, Math.min(1, origin.width / READER_WIDTH));

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-6"
      role="dialog"
      aria-modal="true"
      aria-label={renderedWork.title}
    >
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpen ? 1 : 0 }}
        transition={{ duration: isOpen ? 0.5 : CLOSE_DURATION, ease: "easeOut" }}
        onClick={requestClose}
      />

      {/* Single continuous animation: position, scale, opacity, AND the
          paper unroll (clipPath) all animate from the SAME `animate` call
          on the SAME element's transition object, each with its own timing
          inside one Framer-managed timeline — not two separate animations
          handed off between each other. */}
      <motion.div
        className="relative w-full"
        style={{ maxWidth: READER_WIDTH,
          willChange: "transform, opacity",
    transform: "translateZ(0)",
    WebkitTransform: "translateZ(0)", }}
        
        initial={{ x: originX, y: originY, scale: originScale, opacity: 0 }}
        animate={
          isOpen
            ? { x: 0, y: 0, scale: 1, opacity: 1 }
            : { x: originX, y: originY, scale: originScale, opacity: 0 }
        }
        transition={{
          duration: isOpen ? OPEN_DURATION : CLOSE_DURATION,
          ease: UNROLL_EASE,
          delay: isOpen ? 0 : SIGNATURE_FADE_DURATION,
        }}
      >
        <div className="mb-1 flex justify-center">
          <ManuscriptRoll width={paperSize.width || READER_WIDTH} />
        </div>

        <motion.div
  className="relative origin-top overflow-hidden rounded-b-2xl"
  style={{ willChange: "transform" }}
  initial={{ scaleY: 0, opacity: 0 }}
  animate={{ 
    scaleY: isOpen ? 1 : 0, 
    opacity: isOpen ? 1 : 0 
  }}
  transition={{
    duration: prefersReducedMotion ? 0.2 : isOpen ? UNROLL_PORTION : CLOSE_DURATION - SIGNATURE_FADE_DURATION,
    ease: UNROLL_EASE,
    delay: isOpen ? UNROLL_DELAY : 0,
  }}
>

        
          <div
            ref={paperRef}
            className="relative h-[80vh] max-h-[680px] w-full"
            style={{ filter: "drop-shadow(0 18px 34px rgba(59,46,26,0.28))" }}
          >
            {pathData && (
              <svg
                width="100%"
                height="100%"
                viewBox={`0 0 ${paperSize.width} ${paperSize.height}`}
                preserveAspectRatio="none"
                className="absolute inset-0"
              >
                <defs>
                  <linearGradient id="reader-paper-gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f7f0de" />
                    <stop offset="45%" stopColor="#efe1bf" />
                    <stop offset="100%" stopColor="#d8ba83" />
                  </linearGradient>
                </defs>
                <path d={pathData} fill="url(#reader-paper-gradient)" stroke="#c7a26a" strokeWidth={1.2} />
              </svg>
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: `
                  radial-gradient(circle at 14% 22%, rgba(148,108,54,0.10) 0%, transparent 9%),
                  radial-gradient(circle at 82% 65%, rgba(148,108,54,0.08) 0%, transparent 11%),
                  radial-gradient(circle at 30% 85%, rgba(148,108,54,0.07) 0%, transparent 8%),
                  radial-gradient(circle at 92% 12%, rgba(120,84,40,0.12) 0%, transparent 10%),
                  radial-gradient(circle at 5% 92%, rgba(120,84,40,0.14) 0%, transparent 12%)
                `,
              }}
            />

            <div
              ref={contentRef}
              onScroll={handleScroll}
              className="relative z-10 h-full overflow-y-auto px-6 py-10"
              style={{ scrollBehavior: "smooth" }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: contentVisible ? 1 : 0 }}
                transition={{ duration: CONTENT_FADE_DURATION, ease: "easeOut" }}
              >
                <button
                  onClick={requestClose}
                  aria-label="Close"
                  className="absolute right-4 top-4 text-2xl leading-none"
                  style={{ color: INK }}
                >
                  ✕
                </button>

                <h2 className="text-center font-serif text-3xl" style={{ color: INK }}>
                  {renderedWork.title}
                </h2>

                {(renderedWork.subtitle || renderedWork.meta) && (
  <p className="mt-3 text-center text-xs uppercase tracking-[0.3em] opacity-60" style={{ color: INK }}>
    {[renderedWork.subtitle, renderedWork.meta].filter(Boolean).join(" · ")}
  </p>
)}

                <div className="mx-auto mt-6 h-px w-16" style={{ backgroundColor: "#c7a26a" }} />

                <p
                  className="mx-auto mt-10 whitespace-pre-line text-lg leading-[2.2]"
                  style={{ color: INK }}
                >
                  {renderedWork.content || "Full text coming soon."}
                </p>

                {signatureStage !== "hidden" && (
  <Signature text={signatureText} onDone={() => setSignatureStage("done")} />
)}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  
  );
}