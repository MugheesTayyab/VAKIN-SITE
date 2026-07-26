"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/**
 * The VAKIN highlighter swipe (brief §4.6.1): a yellow marker stroke
 * drawn left-to-right behind key words. Text stays ink; variant="ink"
 * inverts it for the yellow CTA band.
 *
 * Uses box-decoration-break: clone rather than one absolutely-positioned
 * rect — the highlighted phrase can wrap onto 2-3 lines depending on
 * viewport width, and an absolutely-positioned child of an inline element
 * sizes itself to the bounding box of ALL lines combined (CSS containing-
 * block rules for inline positioned ancestors), producing one oversized
 * blob instead of a per-line highlight. box-decoration-break clones the
 * background/padding/radius onto every wrapped line independently.
 */
export function HighlightText({
  children,
  variant = "yellow",
  delay = 0.3,
  className,
}: {
  children: ReactNode;
  variant?: "yellow" | "ink";
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const revealed = reduce || inView;
  const color = variant === "ink" ? "var(--color-ink)" : "var(--color-yellow)";

  return (
    <span
      ref={ref}
      className={cn(
        "rounded-[0.22em] bg-no-repeat px-[0.16em] py-[0.02em]",
        "[box-decoration-break:clone] [-webkit-box-decoration-break:clone]",
        variant === "ink" ? "text-yellow" : "text-ink",
        className,
      )}
      style={{
        backgroundImage: `linear-gradient(${color}, ${color})`,
        backgroundSize: revealed ? "100% 100%" : "0% 100%",
        backgroundPositionX: "left",
        transitionProperty: "background-size",
        transitionDuration: reduce ? "0ms" : "450ms",
        transitionDelay: reduce ? "0ms" : `${delay}s`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {children}
    </span>
  );
}
