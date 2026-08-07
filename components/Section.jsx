'use client';

import { motion } from 'framer-motion';

export default function Section({ children, className = '', eyebrow, id }) {
  return (
    <section
      id={id}
      className={`relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 py-24 ${className}`}
    >
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 0.75, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 0.8 }}
          className="mb-5 font-body text-xs uppercase tracking-[0.45em] text-blush/70"
        >
          {eyebrow}
        </motion.span>
      )}
      {children}
    </section>
  );
}
