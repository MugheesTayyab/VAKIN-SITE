import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type ChipProps = {
  children: ReactNode;
  variant?: "ink" | "yellow" | "outline" | "sample";
  className?: string;
};

/** Small mono pill — sticker/annotation energy (brief §4.6.6). */
export function Chip({ children, variant = "ink", className }: ChipProps) {
  return (
    <span
      className={cn(
        "label-mono inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] leading-5",
        variant === "ink" && "bg-ink text-white",
        variant === "yellow" && "bg-yellow text-ink",
        variant === "outline" && "border border-stone-300 text-stone-500",
        variant === "sample" &&
          "border border-dashed border-stone-400 text-stone-500 bg-paper-warm",
        className,
      )}
    >
      {children}
    </span>
  );
}
