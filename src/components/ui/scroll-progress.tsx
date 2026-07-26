"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin yellow reading-progress line pinned above everything. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    mass: 0.3,
  });

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-yellow"
      style={{ scaleX }}
    />
  );
}
