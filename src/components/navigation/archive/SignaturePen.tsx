import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion } from "framer-motion";

interface SignaturePenProps {
  /** Total seconds for enter -> write -> ink dot -> exit. */
  duration: number;
  className?: string;
}

const INK = "#3B3226";

// A short horizontal stroke standing in for the em dash.
const DASH_PATH = "M12 44 L34 44";

// A single continuous, stylized flourish — NOT a font. It carries the
// rhythm of "Dev Udainiya" (tall entry strokes where D/U/d would rise,
// small dips where v/y would fall) as one unbroken pen gesture, the way an
// actual signature reads as a shape more than as printed letters.
//
// This is hand-plotted, not traced from a real signature, so treat it as a
// placeholder with the right *feel*. If you (or a designer) trace an actual
// signature into an SVG path, swap that `d` string in here — the entrance,
// the draw-on, the ink dot, and the exit all key off path length and need
// no other changes.
const SIGNATURE_PATH =
  "M44 44 " +
  "c -3 -4 -2 -15 5 -19 c 7 -4 13 3 10 9 c -2 6 -10 8 -16 6 " +
  "c 4 3 9 2 11 -2 c 3 5 6 5 8 0 c 2 6 6 6 8 0 " +
  "c 3 -5 3 -15 9 -19 c 6 -4 12 3 9 9 c -2 6 -10 8 -16 6 " +
  "c 4 3 10 1 12 -3 c 2 5 5 4 6 0 c 1 4 3 4 4 1 c 2 5 5 4 6 -1 " +
  "c 2 5 6 7 9 3 c 2 -3 1 -8 -3 -9 c 3 5 6 4 7 -1 c 2 5 5 4 6 -1 " +
  "c 3 4 9 2 10 -4";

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

export const SignaturePen: React.FC<SignaturePenProps> = ({ duration, className = "" }) => {
  const prefersReducedMotion = useReducedMotion();

  const dashRef = useRef<SVGPathElement>(null);
  const signatureRef = useRef<SVGPathElement>(null);

  const [dashLength, setDashLength] = useState(0);
  const [signatureLength, setSignatureLength] = useState(0);
  const [progress, setProgress] = useState(0);

  const penX = useMotionValue(240);
  const penY = useMotionValue(76);
  const penOpacity = useMotionValue(0);
  const penRotate = useMotionValue(-32);

  useEffect(() => {
    if (dashRef.current) setDashLength(dashRef.current.getTotalLength());
    if (signatureRef.current) setSignatureLength(signatureRef.current.getTotalLength());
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
    const node = signatureRef.current;
    if (!node || signatureLength === 0) return { x: 130, y: 40 };
    const pt = node.getPointAtLength(signatureLength);
    return { x: pt.x, y: pt.y };
  }, [signatureLength]);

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
    } else if (progress <= PHASE.write[1] && signatureRef.current && signatureLength > 0) {
      const pt = signatureRef.current.getPointAtLength(writeT * signatureLength);
      x = pt.x;
      y = pt.y;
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
  }, [progress, signatureLength, signatureEnd, dashStart, penX, penY, penOpacity, prefersReducedMotion]);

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
        <path
          ref={signatureRef}
          d={SIGNATURE_PATH}
          fill="none"
          stroke={INK}
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={signatureLength}
          strokeDashoffset={signatureLength * (1 - writeT)}
        />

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