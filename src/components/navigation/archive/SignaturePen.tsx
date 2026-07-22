import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion } from "framer-motion";
import { getArchivePalette, type ArchiveTheme } from "./archiveTheme";

interface SignaturePenProps {
  /** Total seconds for enter -> write -> ink dot -> exit. */
  duration: number;
  theme: ArchiveTheme;
  className?: string;
}

// A short horizontal stroke standing in for the em dash.
const DASH_PATH = "M12 44 L34 44";

/**
 * "Dev" as four separate strokes: D, the e-loop, the e-crossbar, v.
 *
 * WHY FOUR SEPARATE PATHS INSTEAD OF ONE PATH WITH MULTIPLE "M"s:
 * stroke-dasharray/stroke-dashoffset restart their pattern at every `M`
 * (pen-lift) inside a single <path>, but getPointAtLength() treats the same
 * path as one continuous curve. Put both techniques on one multi-M path and
 * they silently disagree the moment there's more than one letter-jump —
 * which is exactly what caused the pen and the visible ink to draw two
 * different things last time. Giving each stroke its own <path>, its own
 * getTotalLength(), and its own dashoffset keeps the two perfectly in sync,
 * because there is no longer a boundary for them to disagree across.
 */
const STROKES = [
  "M44 44 L44 20 C53 20 59 26 59 32 C59 38 53 44 44 44", // D
  "M79 36 C79 32 74 31 70 34 C66 37 66 42 70 45 C74 48 79 46 79 42", // e loop
  "M67 39 L79 39", // e crossbar
  "M86 34 L90 44 L94 34", // v
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

// Maps global progress (0-1) into a sub-range and clamps to 0-1 within it.
function localProgress(p: number, start: number, end: number): number {
  if (end <= start) return p >= end ? 1 : 0;
  return clamp01((p - start) / (end - start));
}

// Sub-phase boundaries within the total duration.
const PHASE = {
  enter: [0, 0.16] as const,
  dash: [0.16, 0.26] as const,
  write: [0.26, 0.84] as const,
  dot: [0.84, 0.9] as const,
  exit: [0.9, 1] as const,
};

export const SignaturePen: React.FC<SignaturePenProps> = ({ duration, theme, className = "" }) => {
  const INK = getArchivePalette(theme).ink;
  const prefersReducedMotion = useReducedMotion();

  const dashRef = useRef<SVGPathElement>(null);
  const strokeRefs = useRef<Array<SVGPathElement | null>>([]);

  const [dashLength, setDashLength] = useState(0);
  const [strokeLengths, setStrokeLengths] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);

  const penX = useMotionValue(240);
  const penY = useMotionValue(76);
  const penOpacity = useMotionValue(0);
  const penRotate = useMotionValue(-32);

  useEffect(() => {
    if (dashRef.current) setDashLength(dashRef.current.getTotalLength());
    setStrokeLengths(STROKES.map((_, i) => strokeRefs.current[i]?.getTotalLength() ?? 0));
  }, []);

  // Reduced motion: skip the pen entirely, just reveal the finished mark.
  useEffect(() => {
    if (!prefersReducedMotion) return;
    setProgress(1);
    penOpacity.set(0);
  }, [prefersReducedMotion, penOpacity]);

  // Drives the whole sequence once, on mount, over `duration` seconds.
  useEffect(() => {
    if (prefersReducedMotion) return;
    let raf = 0;
    let start: number | null = null;

    const tick = (t: number) => {
      if (start === null) start = t;
      const p = clamp01((t - start) / (duration * 1000));
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [duration, prefersReducedMotion]);

  const dashStart = { x: 12, y: 44 };
  const signatureEnd = useMemo(() => {
    const lastRef = strokeRefs.current[STROKES.length - 1];
    const lastLength = strokeLengths[STROKES.length - 1] ?? 0;
    if (!lastRef || lastLength === 0) return { x: 94, y: 34 };
    const pt = lastRef.getPointAtLength(lastLength);
    return { x: pt.x, y: pt.y };
  }, [strokeLengths]);

  // Each stroke gets an equal slice of the overall "write" phase.
  const strokeLocalT = (writeT: number, index: number) =>
    localProgress(writeT, index / STROKES.length, (index + 1) / STROKES.length);

  // Pen tip tracking + opacity, recomputed every frame from `progress`.
  useEffect(() => {
    if (prefersReducedMotion) return;

    const enterT = localProgress(progress, ...PHASE.enter);
    const dashT = localProgress(progress, ...PHASE.dash);
    const writeT = localProgress(progress, ...PHASE.write);
    const exitT = localProgress(progress, ...PHASE.exit);

    const offCanvas = { x: 340, y: 96 };

    let x = offCanvas.x;
    let y = offCanvas.y;
    let opacity = 0;

    if (progress <= PHASE.enter[1]) {
      x = lerp(offCanvas.x, dashStart.x, enterT);
      y = lerp(offCanvas.y, dashStart.y, enterT);
      opacity = enterT;
    } else if (progress <= PHASE.dash[1]) {
      x = lerp(dashStart.x, 34, dashT);
      y = 44;
      opacity = 1;
    } else if (progress <= PHASE.write[1]) {
      // Which stroke is currently being drawn, and how far into it.
      const activeIndex = Math.min(STROKES.length - 1, Math.floor(writeT * STROKES.length));
      const localT = strokeLocalT(writeT, activeIndex);
      const node = strokeRefs.current[activeIndex];
      const len = strokeLengths[activeIndex] ?? 0;
      if (node && len > 0) {
        const pt = node.getPointAtLength(localT * len);
        x = pt.x;
        y = pt.y;
      } else {
        x = signatureEnd.x;
        y = signatureEnd.y;
      }
      opacity = 1;
    } else if (progress <= PHASE.dot[1]) {
      x = signatureEnd.x;
      y = signatureEnd.y;
      opacity = 1;
    } else {
      x = lerp(signatureEnd.x, offCanvas.x, exitT);
      y = lerp(signatureEnd.y, offCanvas.y, exitT);
      opacity = 1 - exitT;
    }

    penX.set(x);
    penY.set(y);
    penOpacity.set(opacity);
  }, [progress, strokeLengths, signatureEnd, dashStart, penX, penY, penOpacity, prefersReducedMotion]);

  const dashT = prefersReducedMotion ? 1 : localProgress(progress, ...PHASE.dash);
  const writeT = prefersReducedMotion ? 1 : localProgress(progress, ...PHASE.write);
  const dotT = prefersReducedMotion ? 1 : localProgress(progress, ...PHASE.dot);

  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 360 100"
        className="absolute bottom-0 left-50 h-[100px] w-[240px] overflow-visible translate-y-[38px]"
      >
        <path
          ref={dashRef}
          d={DASH_PATH}
          fill="none"
          stroke={INK}
          strokeWidth={2}
          strokeLinecap="round"
          strokeDasharray={dashLength}
          strokeDashoffset={dashLength * (1 - dashT)}
        />

        {STROKES.map((d, i) => {
          const len = strokeLengths[i] ?? 0;
          const localT = strokeLocalT(writeT, i);
          return (
            <path
              key={i}
              ref={(el: SVGPathElement | null) => {
                strokeRefs.current[i] = el;
              }}
              d={d}
              fill="none"
              stroke={INK}
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={len}
              strokeDashoffset={len * (1 - localT)}
            />
          );
        })}

        {/* The ink dot left where the pen lifts. */}
        <motion.circle
          cx={signatureEnd.x}
          cy={signatureEnd.y}
          r={1.8}
          fill={INK}
          style={{ scale: dotT, opacity: dotT }}
        />

        {/* A minimal fountain-pen nib, nothing decorative. */}
        <motion.g style={{ x: penX, y: penY, opacity: penOpacity, rotate: penRotate }}>
          <path d="M0 0 L14 -3 L14 3 Z" fill={INK} />
          <line x1="0" y1="0" x2="-10" y2="2" stroke={INK} strokeWidth={1.2} strokeLinecap="round" />
        </motion.g>
      </svg>
    </div>
  );
};

export default SignaturePen;