import { StatCounter } from "@/components/ui/stat-counter";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site";

/**
 * The honest logo-wall replacement (brief §6.4): built-in-public counters.
 * Numbers come from siteConfig.proofStats — founder-owned, true values only.
 * Swap for a real monochrome logo wall once 4+ client logos exist.
 */
export function CredibilityStrip() {
  return (
    <section className="border-y border-stone-200 bg-paper-warm">
      <Reveal>
        <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-center gap-x-10 gap-y-4 px-6 py-8 md:justify-between md:px-8">
          <p className="label-mono text-stone-500">BUILT IN PUBLIC</p>
          {siteConfig.proofStats.map((stat) => (
            <p
              key={stat.label}
              className="label-mono flex items-baseline gap-2 text-stone-500"
            >
              <StatCounter
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                className="font-display text-2xl font-bold text-ink"
              />
              {stat.label}
            </p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
