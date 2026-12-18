import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Soft gold fibres that fan out from the right edge of the hero and drift
 * slowly, like threads of light in a breeze. Inspired by the "Energy Fibres"
 * design on MotionSites, but deliberately light: a plain 2D canvas with ~60
 * strands, drawn at 30 fps, paused whenever it is off-screen or the tab is
 * hidden, and drawn once (no movement) with reduced motion.
 *
 * Colours come from your theme (--theme-gold / --theme-bg), so it follows
 * the light / dark / eye-protection / contrast toggles by itself.
 */

interface Strand {
  angle: number; // fan direction: negative = upward, positive = downward
  length: number; // 0–1 of the field width
  curl: number;
  droop: number;
  amp: number;
  freq: number;
  phase: number;
  speed: number;
  width: number;
  alpha: number;
}

// Small seeded random generator so the fan looks the same on every load.
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildStrands(count: number): Strand[] {
  const rand = mulberry32(20261217);
  return Array.from({ length: count }, (_, i) => {
    const spread = (i / (count - 1) - 0.5) * 1.5; // −0.75 … 0.75 rad
    const jitter = (rand() - 0.5) * 0.12;
    return {
      angle: spread + jitter,
      length: 0.55 + rand() * 0.5,
      curl: (rand() - 0.4) * 0.5,
      droop: 0.1 + rand() * 0.55,
      amp: 0.03 + rand() * 0.09,
      freq: 1.4 + rand() * 1.8,
      phase: rand() * Math.PI * 2,
      speed: 0.18 + rand() * 0.3,
      width: 0.5 + rand() * 0.9,
      alpha: 0.07 + rand() * 0.16,
    };
  });
}

function parseColor(value: string, fallback: [number, number, number]): [number, number, number] {
  const hex = value.trim().replace("#", "");
  if (/^[0-9a-f]{6}$/i.test(hex)) {
    return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
  }
  if (/^[0-9a-f]{3}$/i.test(hex)) {
    return [parseInt(hex[0] + hex[0], 16), parseInt(hex[1] + hex[1], 16), parseInt(hex[2] + hex[2], 16)];
  }
  return fallback;
}

export default function FibreField() {
  const reduce = useReducedMotion();
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!host || !canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let inView = true;
    let gold: [number, number, number] = [201, 168, 76];
    let additive = true;
    let strands = buildStrands(60);
    const t0 = performance.now();

    const readTheme = () => {
      const cs = getComputedStyle(document.documentElement);
      gold = parseColor(cs.getPropertyValue("--theme-gold"), gold);
      const bg = parseColor(cs.getPropertyValue("--theme-bg"), [13, 11, 8]);
      const luminance = (0.2126 * bg[0] + 0.7152 * bg[1] + 0.0722 * bg[2]) / 255;
      // On dark themes the fibres add up like light; on light themes they lay down like ink.
      additive = luminance < 0.45;
    };

    const draw = (now: number) => {
      const time = reduce ? 0 : (now - t0) / 1000;
      const narrow = w < 640;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = additive ? "lighter" : "source-over";
      ctx.lineCap = "round";

      const ox = w * 1.02;
      const oy = h * (narrow ? 0.4 : 0.52);
      const steps = 28;
      const [r, g, b] = gold;
      const strength = additive ? 1 : 0.8;

      for (const s of strands) {
        const total = s.length * w * (narrow ? 1.05 : 0.95);
        const dl = total / steps;
        let x = ox;
        let y = oy;
        let ex = x;
        let ey = y;
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (let k = 1; k <= steps; k++) {
          const u = k / steps;
          const wave = s.amp * Math.sin(u * s.freq * 6.283 + s.phase - time * s.speed) * Math.min(1, u * 2.8);
          const dev = s.angle + s.curl * (1 - Math.exp(-3 * u)) + s.droop * u * u + wave;
          const heading = Math.PI - dev; // pointing left; positive dev bends downward
          x += Math.cos(heading) * dl;
          y += Math.sin(heading) * dl;
          ctx.lineTo(x, y);
          ex = x;
          ey = y;
        }
        const a = s.alpha * strength;
        const grad = ctx.createLinearGradient(ox, oy, ex, ey);
        grad.addColorStop(0, `rgba(${r},${g},${b},${a * 0.2})`);
        grad.addColorStop(0.25, `rgba(${r},${g},${b},${a})`);
        grad.addColorStop(0.8, `rgba(${r},${g},${b},${a * 0.55})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = s.width;
        ctx.stroke();
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 33) return; // ~30 fps is plenty for slow drifting threads
      last = now;
      draw(now);
    };

    const start = () => {
      if (reduce || raf || !inView || document.hidden) return;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const resize = () => {
      w = host.clientWidth;
      h = host.clientHeight;
      if (!w || !h) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      strands = buildStrands(w < 640 ? 34 : 60);
      draw(performance.now());
    };

    readTheme();
    resize();
    // fade the field in gently once it has drawn its first frame
    requestAnimationFrame(() => {
      canvas.style.opacity = "1";
    });
    start();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const viewObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else stop();
    });
    viewObserver.observe(host);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    // follow theme changes (light / dark / eye protection / contrast)
    const themeObserver = new MutationObserver(() => {
      readTheme();
      if (reduce) draw(performance.now());
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      stop();
      resizeObserver.disconnect();
      viewObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduce]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        maskImage: "radial-gradient(ellipse 90% 120% at 100% 50%, #000 28%, transparent 78%)",
        WebkitMaskImage: "radial-gradient(ellipse 90% 120% at 100% 50%, #000 28%, transparent 78%)",
      }}
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        style={{ opacity: 0, transition: "opacity 2.4s ease" }}
      />
    </div>
  );
}
