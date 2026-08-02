import { motion } from "framer-motion";

interface FadeSectionProps {
  children: React.ReactNode;
  delay?: number;
}

export default function FadeSection({
  children,
  delay = 0,
}: FadeSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}