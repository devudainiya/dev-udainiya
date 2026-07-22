import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#FCFAF5]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center px-4">

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-serif text-6xl sm:text-7xl md:text-8xl text-[#B08A2E]"
        >
          DEV
        </motion.h1>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .15, duration: 0.6 }}
          className="font-serif text-6xl sm:text-7xl md:text-8xl text-[#B08A2E]"
        >
          UDAINIYA
        </motion.h1>

        {/* Tagline — each phrase is its own inline element so it wraps
            gracefully between phrases on narrow screens instead of
            breaking mid-word. Smaller text + tighter letter-spacing on
            mobile, matching the desktop look at sm: and up. */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .45, duration: 0.4 }}
          className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:gap-x-2.5 uppercase tracking-[2px] sm:tracking-[6px] text-[11px] sm:text-sm text-[#B08A2E]"
        >
          <span>Novelist</span>
          <span aria-hidden="true" className="opacity-50">|</span>
          <span>Governance Student</span>
          <span aria-hidden="true" className="opacity-50">|</span>
          <span>Developer</span>
        </motion.p>

        {/* Loading Line */}

        <div className="mx-auto mt-10 sm:mt-12 h-[2px] w-40 sm:w-52 bg-[#d8c69a]/30 overflow-hidden rounded-full">

          <motion.div
            className="h-full bg-[#B08A2E]"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{
              duration: 1,
              ease: "easeInOut"
            }}
          />

        </div>

      </div>
    </motion.div>
  );
}
