import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { StatCounter } from "@/components/ui/stat-counter";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { caseStudies } from "@/lib/data";
import { siteConfig } from "@/lib/site";

/**
 * The one black section (brief §6.9). Two honest modes:
 * - hasRealResults: true  → yellow stat numerals + case cards
 * - hasRealResults: false → the founding-clients pitch (true scarcity)
 */
export function ResultsBand({ number = "006" }: { number?: string }) {
  // Sample case cards only render alongside real results — the cold-start
  // homepage shows ONLY the founding-clients card (brief §6.9); sample
  // templates live on /work where they're framed as examples.
  const showWork =
    siteConfig.hasRealResults &&
    siteConfig.showSampleWork &&
    caseStudies.length > 0;

  return (
    <SectionShell
      eyebrow="RECEIPTS"
      number={number}
      headline={siteConfig.hasRealResults ? "We let the numbers talk." : "The receipts section. Almost."}
      tone="ink"
    >
      {siteConfig.hasRealResults ? (
        <RevealGroup className="grid gap-10 sm:grid-cols-3">
          {siteConfig.resultsStats.map((stat) => (
            <RevealItem key={stat.label}>
              <p className="font-display text-6xl font-bold text-yellow md:text-7xl">
                <StatCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </p>
              <p className="mt-3 text-stone-300">{stat.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      ) : (
        <Reveal>
          <div className="rounded-[16px] bg-ink-soft p-8 md:p-12">
            <h3 className="text-display-md max-w-[22ch] text-white">
              Your project could be the first receipt.
            </h3>
            <p className="mt-4 max-w-[52ch] text-stone-300">
              We're taking 3 founding clients at founding prices. You get
              obsessive attention; we get the case study. Fair trade.
            </p>
            <Button href="/contact" size="lg" className="mt-8">
              Claim a founding spot
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
        </Reveal>
      )}

      {showWork && (
        <RevealGroup className="mt-14 grid gap-4 md:grid-cols-2">
          {caseStudies.slice(0, 2).map((cs) => (
            <RevealItem key={cs.slug}>
              <Link
                href={`/work/${cs.slug}`}
                className="group flex h-full flex-col justify-between rounded-[16px] bg-ink-soft p-8 transition-all duration-200 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <Chip variant="yellow" className="text-[10px]">{cs.category.toUpperCase()}</Chip>
                    {cs.sample && (
                      <Chip variant="outline" className="border-white/25 text-stone-400 text-[10px]">
                        SAMPLE
                      </Chip>
                    )}
                  </div>
                  <h3 className="text-display-md mt-5 text-white">{cs.headline}</h3>
                  <p className="mt-3 line-clamp-2 max-w-[48ch] text-sm text-stone-400">
                    {cs.challenge}
                  </p>
                </div>
                <span className="label-mono mt-8 flex items-center gap-1.5 text-yellow">
                  READ THE BREAKDOWN
                  <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      )}
    </SectionShell>
  );
}
