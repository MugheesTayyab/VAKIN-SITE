import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/eyebrow";
import { WordReveal } from "@/components/ui/word-reveal";
import type { ReactNode } from "react";

/**
 * Section rhythm wrapper (brief §8): consistent eyebrow + headline +
 * vertical padding so every section breathes identically.
 */
export function SectionShell({
  eyebrow,
  number,
  headline,
  intro,
  children,
  tone = "paper",
  gridPaper = false,
  id,
  className,
}: {
  eyebrow?: string;
  number?: string;
  headline?: ReactNode;
  intro?: string;
  children: ReactNode;
  tone?: "paper" | "warm" | "ink" | "yellow";
  gridPaper?: boolean;
  id?: string;
  className?: string;
}) {
  const onDark = tone === "ink";
  return (
    <section
      id={id}
      className={cn(
        // scroll-mt keeps anchor jumps clear of the fixed navbar
        "relative scroll-mt-16 overflow-hidden py-16 md:scroll-mt-20 md:py-28 lg:py-32",
        tone === "paper" && "bg-paper",
        tone === "warm" && "bg-paper-warm",
        tone === "ink" && "bg-ink text-white on-dark",
        tone === "yellow" && "bg-yellow text-ink",
        className,
      )}
    >
      {gridPaper && (
        <div aria-hidden className="bg-grid-paper absolute inset-0" />
      )}
      <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-8">
        {(eyebrow || headline) && (
          <div className="mb-12 md:mb-16">
            {eyebrow && (
              <Eyebrow number={number} onDark={onDark} className="mb-4">
                {eyebrow}
              </Eyebrow>
            )}
            {headline && (
              <h2 className="text-display-lg max-w-[18ch]">
                {typeof headline === "string" ? (
                  <WordReveal text={headline} />
                ) : (
                  headline
                )}
              </h2>
            )}
            {intro && (
              <p
                className={cn(
                  "mt-5 max-w-[55ch] text-lg",
                  onDark ? "text-stone-300" : "text-stone-600",
                )}
              >
                {intro}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
