"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  accent?: string;
  subtitle?: string;
}

export default function SectionHeading({ title, accent, subtitle }: SectionHeadingProps) {
  return (
    <div className="text-center mb-16 md:mb-24">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-syne font-extrabold text-4xl md:text-6xl lg:text-7xl"
      >
        {title}{" "}
        {accent && <span className="text-gradient">{accent}</span>}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-white/50 text-lg md:text-xl max-w-2xl mx-auto font-manrope"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
