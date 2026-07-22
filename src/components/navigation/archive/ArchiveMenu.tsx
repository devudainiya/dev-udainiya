import { motion } from "framer-motion";
import type { ArchiveSection } from "./types";
import type { ArchivePalette } from "./archiveTheme";

interface ArchiveMenuProps {
  sections: ArchiveSection[];
  activeSection: string | null;
  onHover: (id: string) => void;
  palette: ArchivePalette;
}

export default function ArchiveMenu({
  sections,
  activeSection,
  onHover,
  palette,
}: ArchiveMenuProps) {
  return (
    <div className="flex flex-col gap-8">
      {sections.map((section, index) => (
        <motion.button
          key={section.id}
          type="button"
          onMouseEnter={() => onHover(section.id)}
          onFocus={() => onHover(section.id)}
          initial={{
            opacity: 0,
            y: 18,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1.45 + index * 0.18,
            duration: 0.45,
          }}
          whileHover={{ x: 4, scale: 1.01 }}
          style={{ ["--archive-hover-bg" as string]: palette.hoverBg }}
          className="
group
relative
w-full
rounded-xl
px-3
py-3
text-left
transition-all
duration-300
hover:bg-[var(--archive-hover-bg)]
focus:outline-none
cursor-pointer
"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="relative inline-block">
                <p className="font-serif text-[1.5rem] tracking-[0.04em]" style={{ color: palette.ink }}>
                  <span className="mr-3" style={{ color: palette.inkMuted }}>
                    {index + 1}.
                  </span>
                  <div className="mb-5 h-px" style={{ backgroundColor: palette.accent, opacity: 0.35 }} />
                  {section.title.toUpperCase()}
                </p>

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{
                    opacity: activeSection === section.id ? 1 : 0.6,
                    scaleX: activeSection === section.id ? 1 : 0.45,
                  }}
                  transition={{
                    duration: 0.45,
                    ease: "easeOut",
                  }}
                  style={{ transformOrigin: "left", backgroundColor: palette.accent, opacity: 0.7 }}
                  className="mt-2 h-px"
                />
              </div>

              <p
                className="mt-2 ml-9 text-[12px] tracking-[0.25em] uppercase"
                style={{ color: palette.inkMuted }}
              >
                {section.subtitle}
              </p>
            </div>

            <motion.div
              animate={{
                opacity: activeSection === section.id ? 1 : 0,
                x: activeSection === section.id ? 0 : -8,
              }}
              transition={{ duration: 0.35 }}
              className="text-sm font-serif"
              style={{ color: palette.accent }}
            >
              ❦
            </motion.div>
          </div>
        </motion.button>
      ))}
    </div>
  );
}