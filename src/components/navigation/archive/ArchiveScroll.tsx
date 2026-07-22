import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import ArchivePaper from "./ArchivePaper";
import { archiveSections } from "./archiveData";
import ArchiveMenu from "./ArchiveMenu";
import ArchiveSubMenu from "./ArchiveSubMenu";
import { getArchivePalette, type ArchiveTheme } from "./archiveTheme";

interface Props {
  isOpen: boolean;
  theme: ArchiveTheme;
  onClose: () => void;
  onNavigate: (path: string) => void;
  onMenuEnter?: () => void;
  onMenuLeave?: () => void;
}

export default function ArchiveScroll({
  isOpen,
  theme,
  onClose,
  onNavigate,
  onMenuEnter,
  onMenuLeave,
}: Props) {
  const palette = getArchivePalette(theme);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const closeTimer = useRef<number | null>(null);

  const handleEnter = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
    }
  };

  const handleLeave = () => {
    closeTimer.current = window.setTimeout(() => {
      onClose();
      setActiveSection(null);
    }, 1000);
  };

  // Submenu items are only allowed to show once the manuscript itself has
  // settled — ArchivePaper's own sequence (roll + menu + signature) already
  // owns that timing, but ArchiveSubMenu additionally needs a hovered
  // section before it has anything to show, so this just gates the
  // "hovered but nothing revealed yet" flicker on very fast hovers.
  useEffect(() => {
    if (!isOpen) {
      setExpanded(false);
      return;
    }
    const timer = window.setTimeout(() => setExpanded(true), 1800);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  const activeItems = archiveSections.find((s) => s.id === activeSection)?.items ?? [];

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        handleEnter();
        onMenuEnter?.();
      }}
      onMouseLeave={() => {
        handleLeave();
        onMenuLeave?.();
      }}
    >
      {/*
        No AnimatePresence/isOpen-gating here anymore — ArchivePaper mounts
        once and handles its own open/close sequencing (roll, menu, pen)
        internally via the isOpen prop below. This wrapper only positions
        the dropdown relative to the nav item.
      */}
      <motion.div className="absolute left-1/2 top-full mt-5 z-50 -translate-x-1/2">
        <ArchivePaper
          isOpen={isOpen}
          theme={theme}
          sectionCount={archiveSections.length}
          overlay={
            <ArchiveSubMenu
              open={expanded && activeItems.length > 0}
              items={activeItems}
              palette={palette}
              onNavigate={(path) => {
                onNavigate(path);
                onClose();
                setActiveSection(null);
              }}
            />
          }
        >
          <div className="mb-10 text-center">
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.25, duration: 0.6 }}
              className="font-serif text-[2rem] tracking-[0.35em]"
              style={{ color: palette.ink }}
            >
              लेखनी
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.45, duration: 0.5 }}
              className="mx-auto mt-5 h-px w-24"
              style={{ backgroundColor: palette.accent, opacity: 0.6 }}
            />
          </div>

          <ArchiveMenu
            sections={archiveSections}
            activeSection={activeSection}
            onHover={setActiveSection}
            palette={palette}
          />
        </ArchivePaper>
      </motion.div>
    </div>
  );
}