import { motion, AnimatePresence } from "framer-motion";
import type { ArchiveItem } from "./types";
import type { ArchivePalette } from "./archiveTheme";

interface ArchiveSubMenuProps {
  open: boolean;
  items: ArchiveItem[];
  onNavigate: (path: string) => void;
  palette: ArchivePalette;
}

export default function ArchiveSubMenu({
  open,
  items,
  onNavigate,
  palette,
}: ArchiveSubMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{
            opacity: 0,
            x: -25,
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            x: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            x: -20,
            scale: 0.96,
          }}
          transition={{
            duration: 0.35,
          }}
          style={{
            backgroundColor: palette.panelBg,
            borderColor: palette.borderColor,
          }}
          className="
            absolute
            left-[299px]
top-[88px]
w-[250px]
            rounded-r-xl
            border-l-0 border
            p-6
            shadow-[8px_10px_28px_rgba(0,0,0,.16)]
          "
        >
          <div className="space-y-2">
            {items.map((item) => (
              <button
                key={item.path}
                onClick={() => onNavigate(item.path)}
                style={{ ["--archive-item-hover" as string]: palette.hoverBg }}
                className="
                  block
                  w-full
                  rounded-lg
                  px-3 py-4
                  text-left
                  transition-all
                  duration-300
                  hover:bg-[var(--archive-item-hover)]
                "
              >
                <h3 className="font-serif text-lg" style={{ color: palette.ink }}>
                  {item.title}
                </h3>

                <p className="mt-1 text-sm" style={{ color: palette.inkMuted }}>
                  {item.subtitle}
                </p>
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}