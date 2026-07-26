import { SectionShell } from "@/components/ui/section-shell";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Chip } from "@/components/ui/chip";
import { WaitlistForm } from "@/components/sections/waitlist-form";
import { sampleDrops } from "@/lib/data";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The Drop preview (brief §6.8): horizontal scroll-snap row of product
 * cards. Sample cards carry a SAMPLE chip until real drops replace them.
 */
export function DropPreview({ number = "004" }: { number?: string }) {
  if (!siteConfig.showSampleDrops) return null;

  return (
    <SectionShell
      eyebrow="THE DROP"
      number={number}
      headline="Coming soon to your feed's rescue."
      intro="A curated feed of the products we help launch. Early access, founding deals, zero clutter."
      tone="warm"
      id="the-drop"
    >
      <RevealGroup
        className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:-mx-8 md:px-8"
        tabIndex={0}
        role="region"
        ariaLabel="Sample drops, scrollable list"
      >
        {sampleDrops.map((drop) => (
          <RevealItem
            key={drop.title}
            className="w-[260px] shrink-0 snap-start"
          >
            <article
              className={cn(
                "flex h-full flex-col overflow-hidden rounded-[16px] border transition-all duration-200 hover:-translate-y-1 hover:shadow-lift",
                drop.tone === "ink"
                  ? "on-dark border-transparent bg-ink text-white"
                  : drop.tone === "yellow"
                    ? "border-transparent bg-yellow text-ink"
                    : "border-stone-200 bg-paper text-ink",
              )}
            >
              {/* Styled placeholder "image" area — pattern, no heavy assets */}
              <div
                aria-hidden
                className={cn(
                  "relative h-32",
                  drop.tone === "ink"
                    ? "bg-ink-soft"
                    : drop.tone === "yellow"
                      ? "bg-yellow-deep/40"
                      : "bg-paper-warm",
                )}
              >
                <span
                  className={cn(
                    "absolute left-4 top-4 size-3 rounded-[3px]",
                    drop.tone === "yellow" ? "bg-ink" : "bg-yellow",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-4 right-4 h-1.5 w-16 rounded-full",
                    drop.tone === "ink" ? "bg-white/15" : "bg-ink/10",
                  )}
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-heading">{drop.title}</h3>
                <p
                  className={cn(
                    "mt-1.5 flex-1 text-sm",
                    drop.tone === "ink"
                      ? "text-stone-300"
                      : drop.tone === "yellow"
                        ? "text-ink/70"
                        : "text-stone-600",
                  )}
                >
                  {drop.blurb}
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <Chip variant={drop.tone === "yellow" ? "ink" : "yellow"} className="text-[10px]">
                    EARLY ACCESS
                  </Chip>
                  <Chip variant="sample" className="text-[10px]">SAMPLE</Chip>
                </div>
              </div>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>

      <Reveal delay={0.15} className="mt-10">
        <WaitlistForm />
      </Reveal>
    </SectionShell>
  );
}
