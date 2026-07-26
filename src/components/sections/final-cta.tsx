"use client";

import { track } from "@vercel/analytics";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HighlightText } from "@/components/ui/highlight-text";
import { Reveal } from "@/components/ui/reveal";

/**
 * Final CTA band (brief §6.13): the site's only large yellow surface —
 * earned by being last. Ink text and ink buttons only (contrast law).
 */
export function FinalCta() {
  return (
    <section className="bg-yellow">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center px-6 py-20 text-center md:px-8 md:py-28">
        <Reveal>
          <h2 className="text-display-xl max-w-[14ch] text-ink">
            Let&apos;s get you{" "}
            <HighlightText variant="ink" delay={0.2}>
              noticed.
            </HighlightText>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <Button
              href="/contact"
              variant="on-yellow"
              size="lg"
              onClick={() => {
                try {
                  track("book_call_click", { location: "final_cta" });
                } catch {}
              }}
            >
              Book a free strategy call
              <ArrowRight className="size-4" aria-hidden />
            </Button>
            <Button
              href="/discover"
              size="lg"
              className="border border-ink bg-transparent text-ink hover:bg-ink hover:text-white"
            >
              Join The Drop
            </Button>
          </div>
        </Reveal>
        <p className="label-mono mt-8 text-ink/60">
          20 MINUTES · NO DECK · NO PRESSURE
        </p>
      </div>
    </section>
  );
}
