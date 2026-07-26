"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

const group: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045 } },
};

/**
 * Section headlines rise in word by word on scroll — the kinetic-type
 * moment that makes every section entrance feel authored. Plain fade
 * under prefers-reduced-motion.
 *
 * Word gaps are margins, not literal spaces: whitespace inside/between
 * inline-blocks gets trimmed by the line-box, which would fuse the words.
 * No overflow mask — it would clip descenders at display line-heights.
 */
export function WordReveal({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const word: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : "0.5em" },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={group}
    >
      {words.map((w, i) => (
        <motion.span
          key={i}
          className="inline-block"
          style={{ marginRight: i < words.length - 1 ? "0.24em" : 0 }}
          variants={word}
        >
          {w}
        </motion.span>
      ))}
    </motion.span>
  );
}
