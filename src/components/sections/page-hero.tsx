import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import type { ReactNode } from "react";

/** Consistent inner-page hero: eyebrow + display headline + intro. */
export function PageHero({
  eyebrow,
  headline,
  intro,
  children,
}: {
  eyebrow: string;
  headline: ReactNode;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-paper pb-16 pt-32 md:pb-20 md:pt-44">
      <div aria-hidden className="bg-grid-paper absolute inset-0" />
      <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <Reveal>
          <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
          <h1 className="text-display-xl max-w-[16ch]">{headline}</h1>
          {intro && (
            <p className="mt-6 max-w-[58ch] text-lg text-stone-600">{intro}</p>
          )}
          {children && <div className="mt-9">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
