"use client";
import { motion } from "framer-motion";

interface FadeInWhenVisibleProps {
  children: React.ReactNode;
  delay?: number;
}

export function FadeInWhenVisible({ children, delay = 0 }: FadeInWhenVisibleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
      viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
    >
      {children}
    </motion.div>
  );
}
