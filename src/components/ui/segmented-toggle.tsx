"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useId, useRef } from "react";

type Option<T extends string> = { value: T; label: string };

/**
 * Audience switcher (brief §6.2): pill segmented control with a sliding
 * ink thumb. Keyboard: arrows move, Enter/Space select (native buttons).
 */
export function SegmentedToggle<T extends string>({
  options,
  value,
  onChange,
  className,
  ariaLabel,
}: {
  options: Option<T>[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
  ariaLabel: string;
}) {
  const reduce = useReducedMotion();
  const layoutId = useId();
  const tabRefs = useRef(new Map<T, HTMLButtonElement>());

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-stone-200 bg-paper p-1",
        className,
      )}
      onKeyDown={(e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        const idx = options.findIndex((o) => o.value === value);
        const next =
          e.key === "ArrowRight"
            ? options[(idx + 1) % options.length]
            : options[(idx - 1 + options.length) % options.length];
        onChange(next.value);
        // Roving tabindex: focus must follow selection, or the keyboard
        // user is stranded on a tabIndex={-1} deselected tab.
        tabRefs.current.get(next.value)?.focus();
      }}
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              if (el) tabRefs.current.set(opt.value, el);
              else tabRefs.current.delete(opt.value);
            }}
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative min-h-[44px] cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200",
              selected ? "text-white" : "text-stone-600 hover:text-ink",
            )}
          >
            {selected && (
              <motion.span
                layoutId={layoutId}
                aria-hidden
                className="absolute inset-0 rounded-full bg-ink"
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 400, damping: 32 }
                }
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
