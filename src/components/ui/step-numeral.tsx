"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Oversized outlined process numeral (brief §4.6.4): 1.5px ink outline,
 * transparent fill; fills VAKIN yellow when its step reaches the
 * viewport (and on hover).
 */
export function StepNumeral({
  number,
  className,
}: {
  number: string;
  className?: string;
}) {
  const [active, setActive] = useState(false);

  return (
    <motion.span
      aria-hidden
      onViewportEnter={() => setActive(true)}
      viewport={{ amount: 0.8, margin: "-15% 0px -15% 0px" }}
      className={cn(
        "numeral-outline block text-[96px] leading-none md:text-[140px]",
        active && "numeral-active",
        className,
      )}
    >
      {number}
    </motion.span>
  );
}
