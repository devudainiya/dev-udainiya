import React, { useState, useRef, useEffect, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { TopRoll } from "./TopRoll";
import { HangingPaper } from "./HangingPaper";
import { SignaturePen } from "./SignaturePen";
import { menuRevealCompleteAt } from "./Archivetiming";
import type { ArchiveTheme } from "./archiveTheme";

/**
 * ArchivePaper
 * ------------
 * Pure orchestrator. It owns nothing visual itself — it just tracks which
 * phase the "opening a manuscript" sequence is in, and hands timing down to
 * TopRoll (the rolled top edge), HangingPaper (the unfurling sheet — content
 * is rendered as soon as it mounts, and ArchiveMenu.tsx owns its own
 * per-item entrance from there), and SignaturePen (the closing flourish).
 *
 * Phases:
 *   closed  -> nothing rendered
 *   active  -> roll fades in, paper unfolds, ArchiveMenu's items stagger in
 *              on their own mount-triggered timing
 *   signing -> once ArchiveMenu's last item has finished appearing, the pen
 *              enters, writes, leaves an ink dot, and exits
 *   open    -> fully settled, idle state until closed
 *
 * Re-hovering while already open does NOT replay the sequence — the parent
 * simply keeps `isOpen` true, and phase stays "open".
 */

export type ArchivePhase = "closed" | "active" | "signing" | "open";

interface ArchivePaperProps {
  /** Controlled by the parent nav — true while the Archive trigger is hovered/active. */
  isOpen: boolean;
  /** Which site theme is active, so paper/ink colors can match it. */
  theme: ArchiveTheme;
  /** How many sections ArchiveMenu is rendering — needed to know when its
   *  last item finishes its entrance, so the pen doesn't start too early. */
  sectionCount: number;
  /** Table-of-contents style menu content (ArchiveMenu) — flows normally
   *  and is measured to size the sheet. */
  children: React.ReactNode;
  /** Absolutely-positioned content anchored to the whole paper box, such as
   *  ArchiveSubMenu — kept outside the padded/measured content area. */
  overlay?: React.ReactNode;
  /** Fires once the whole sequence (paper + menu + signature) has settled. */
  onOpenComplete?: () => void;
  /** Fires once the paper has fully reset after closing. */
  onCloseComplete?: () => void;
  className?: string;
}

const PAPER_WIDTH = 300;

// How long the sheet itself takes to unroll — independent of menu content.
const ROLL_DURATION = 1.2;
// How long the pen takes to enter, write, leave its ink dot, and exit.
const PEN_DURATION = 1;

export const ArchivePaper: React.FC<ArchivePaperProps> = ({
  isOpen,
  theme,
  sectionCount,
  children,
  overlay,
  onOpenComplete,
  onCloseComplete,
  className = "",
}) => {
  const [phase, setPhase] = useState<ArchivePhase>("closed");
  const pendingTimers = useRef<number[]>([]);

  const clearPendingTimers = useCallback(() => {
    pendingTimers.current.forEach((id) => window.clearTimeout(id));
    pendingTimers.current = [];
  }, []);

  useEffect(() => {
    clearPendingTimers();

    if (isOpen) {
      setPhase((current) => (current === "closed" ? "active" : current));

      // ArchiveMenu's items are mount-triggered, on their own hardcoded
      // timing (see archiveTiming.ts) — the pen waits for that to finish,
      // not for a fixed guess, so it never enters while text is still
      // fading/rising in.
      const menuDoneAt = menuRevealCompleteAt(sectionCount);

      const toSigning = window.setTimeout(() => {
        setPhase("signing");
      }, menuDoneAt * 1000);

      const toOpen = window.setTimeout(() => {
        setPhase("open");
        onOpenComplete?.();
      }, (menuDoneAt + PEN_DURATION) * 1000);

      pendingTimers.current.push(toSigning, toOpen);
    } else {
      setPhase("closed");
      onCloseComplete?.();
    }

    return clearPendingTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, sectionCount]);

  const isPaperMounted = phase !== "closed";
  const isSignatureVisible = phase === "signing" || phase === "open";

  return (
    <div
      className={`relative flex flex-col items-center ${className}`}
      style={{ width: PAPER_WIDTH }}
    >
      <AnimatePresence>
        {isPaperMounted && (
          <TopRoll width={PAPER_WIDTH} duration={ROLL_DURATION} theme={theme} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isPaperMounted && (
          <HangingPaper
            width={PAPER_WIDTH}
            unrollDuration={ROLL_DURATION}
            theme={theme}
            overlay={overlay}
          >
            {children}
            {isSignatureVisible && <SignaturePen duration={PEN_DURATION} theme={theme} />}
          </HangingPaper>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ArchivePaper;