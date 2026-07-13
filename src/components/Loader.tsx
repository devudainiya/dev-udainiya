import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#FCFAF5]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="text-center">

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-7xl md:text-8xl text-[#B08A2E]"
        >
          DEV
        </motion.h1>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .2, duration: 0.8 }}
          className="font-serif text-7xl md:text-8xl text-[#B08A2E]"
        >
          UDAINIYA
        </motion.h1>

        {/* Tagline */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .6 }}
          className="mt-8 uppercase tracking-[6px] text-sm text-[#B08A2E]"
        >
          Novelist &nbsp; | &nbsp; Governance Student &nbsp; | &nbsp; Developer
        </motion.p>

        {/* Loading Line */}

        <div className="mx-auto mt-12 h-[2px] w-52 bg-[#d8c69a]/30 overflow-hidden rounded-full">

          <motion.div
            className="h-full bg-[#B08A2E]"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{
              duration: 1.8,
              ease: "easeInOut"
            }}
          />

        </div>

      </div>
    </motion.div>
  );
}