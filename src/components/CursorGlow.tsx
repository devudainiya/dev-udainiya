import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * A soft gold light that drifts after the pointer inside its parent box.
 * Only on devices with a real mouse; never with reduced motion. Place it
 * inside a `relative` parent (it fills it) and keep it behind the content.
 */
export default function CursorGlow() {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [seen, setSeen] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 40, damping: 20, mass: 0.8 });
  const sy = useSpring(y, { stiffness: 40, damping: 20, mass: 0.8 });

  useEffect(() => {
    if (reduce) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    setEnabled(fine.matches);
    const onChange = () => setEnabled(fine.matches);
    fine.addEventListener("change", onChange);
    return () => fine.removeEventListener("change", onChange);
  }, [reduce]);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      const rect = box.current?.getBoundingClientRect();
      if (!rect) return;
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);
      setSeen(true);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div ref={box} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute left-0 top-0 h-[520px] w-[520px] rounded-full"
        style={{
          x: sx,
          y: sy,
          translateX: "-50%",
          translateY: "-50%",
          opacity: seen ? 1 : 0,
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--theme-gold) 16%, transparent) 0%, transparent 65%)",
          transition: "opacity 1.2s ease",
        }}
      />
    </div>
  );
}
