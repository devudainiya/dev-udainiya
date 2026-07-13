import { motion, AnimatePresence } from "framer-motion";
import type { ArchiveItem } from "./types";

interface ArchiveSubMenuProps {
  open: boolean;
  items: ArchiveItem[];
  onNavigate: (path: string) => void;
}

export default function ArchiveSubMenu({
  open,
  items,
  onNavigate,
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
          className="
            absolute
            left-[315px]
top-[95px]
w-[250px]
            rounded-r-xl
            border-l-0 border border-[#ccb07b]
            border-[#ccb07b]
            bg-[#f6edd9]
            p-6
            shadow-[8px_10px_28px_rgba(0,0,0,.16)]
          "
        >
          <div className="space-y-2">
            {items.map((item) => (
              <button
                key={item.path}
                onClick={() => onNavigate(item.path)}
                className="
                  block
                  w-full
                  rounded-lg
                  px-3 py-4
                  text-left
                  transition-all
                  duration-300
                  hover:bg-[#ead8b2]
                "
              >
                <h3 className="font-serif text-lg text-[#4e361e]">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm text-[#776247]">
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