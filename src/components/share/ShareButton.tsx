import { useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import SharePanel from "./SharePanel";
import { ShareableWork } from "../../lib/share/types";

interface ShareButtonProps {
  work: ShareableWork;
  className?: string;
  /** Optional label shown next to the seal (kept off by default — icon only, matches the archive's understated language). */
  showLabel?: boolean;
}

/**
 * The Share entry point for a single work. Renders as a small gold-wax
 * seal (not a generic share icon) that glows softly on hover. Clicking it
 * mounts <SharePanel /> into a portal so it can float above the whole page
 * regardless of where the card sits in the layout.
 */
export default function ShareButton({ work, className = "", showLabel = false }: ShareButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          setOpen(true);
        }}
        aria-label={`Share "${work.title}"`}
        title="Share"
        className={`group relative inline-flex items-center gap-2 ${className}`}
        initial="rest"
        whileHover="hover"
        whileTap={{ scale: 0.94 }}
        animate="rest"
      >
        <span className="relative inline-flex h-9 w-9 items-center justify-center">
          {/* soft gold glow */}
          <motion.span
            aria-hidden
            className="absolute inset-0 rounded-full"
            variants={{
              rest: { opacity: 0, scale: 0.8 },
              hover: { opacity: 1, scale: 1.25 },
            }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            style={{
              background:
                "radial-gradient(circle, rgba(201,168,76,0.55) 0%, rgba(201,168,76,0) 70%)",
            }}
          />

          <motion.svg
            viewBox="0 0 40 40"
            className="relative h-8 w-8 drop-shadow-sm"
            variants={{
              rest: { rotate: 0, scale: 1 },
              hover: { rotate: -8, scale: 1.08 },
            }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <defs>
              <radialGradient id={`seal-grad-${work.slug}`} cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="var(--theme-gold)" stopOpacity="0.95" />
                <stop offset="100%" stopColor="var(--theme-muted-gold)" />
              </radialGradient>
            </defs>
            <circle
              cx="20"
              cy="20"
              r="17"
              fill={`url(#seal-grad-${work.slug})`}
              stroke="var(--theme-muted-gold)"
              strokeWidth="1"
            />
            {/* embossed quill mark standing in for a wax-seal imprint */}
            <path
              d="M13 27 C13 27 16.5 15 27 11 C23.5 17.5 22 22 22 22 C22 22 17.5 24.5 13 27 Z"
              fill="var(--theme-bg)"
              opacity="0.85"
            />
            <circle cx="14" cy="26" r="1.1" fill="var(--theme-bg)" opacity="0.85" />
          </motion.svg>
        </span>

        {showLabel && (
          <span className="text-xs font-mono uppercase tracking-wider text-brand-muted-gold group-hover:text-brand-gold transition-colors">
            Share
          </span>
        )}
      </motion.button>

      {open &&
        createPortal(<SharePanel work={work} onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}
