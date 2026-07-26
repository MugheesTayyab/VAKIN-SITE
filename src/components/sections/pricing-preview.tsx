import { Check } from "lucide-react";
import { SectionShell } from "@/components/ui/section-shell";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Pricing preview (brief §6.11): Launch / Growth (featured, ink) / Partner. */
export function PricingPreview({ number = "006" }: { number?: string }) {
  const tiers = [
    {
      name: "Launch",
      price: `from $${siteConfig.pricing.launch}`,
      blurb: "One campaign or asset sprint. In, out, shipped.",
      features: ["ONE SCOPED SPRINT", "FIXED PRICE UPFRONT", "FIRST CONCEPTS IN 72H", "ALL FILES YOURS"],
      featured: false,
    },
    {
      name: "Growth",
      price: `from $${siteConfig.pricing.growth}/mo`,
      blurb: "Your monthly content + ads engine. Cancel anytime.",
      features: ["MONTHLY CONTENT CALENDAR", "PAID ADS MANAGEMENT", "WEEKLY REPORTING", "14-DAY CANCEL NOTICE"],
      featured: true,
    },
    {
      name: "Partner",
      price: "custom",
      blurb: "An embedded marketing team for serious volume.",
      features: ["DEDICATED TEAM", "EVERY CHANNEL COVERED", "PRIORITY TURNAROUND", "QUARTERLY STRATEGY"],
      featured: false,
    },
  ];

  return (
    <SectionShell
      eyebrow="PRICING"
      number={number}
      headline="Priced like a tool, not a retainer."
      tone="warm"
      id="pricing"
    >
      <RevealGroup className="grid gap-4 lg:grid-cols-3">
        {tiers.map((tier) => (
          <RevealItem key={tier.name}>
            <div
              className={cn(
                "flex h-full flex-col rounded-[16px] p-8",
                tier.featured
                  ? "on-dark bg-ink text-white"
                  : "border border-stone-200 bg-paper",
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-heading">{tier.name}</h3>
                {tier.featured && <Chip variant="yellow">MOST PICKED</Chip>}
              </div>
              <p className="font-display mt-4 text-4xl font-bold">
                {tier.price}
              </p>
              <p
                className={cn(
                  "mt-2 text-sm",
                  tier.featured ? "text-stone-300" : "text-stone-600",
                )}
              >
                {tier.blurb}
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="label-mono flex items-center gap-2.5 text-[11px]">
                    <Check
                      className={cn("size-4 shrink-0", tier.featured ? "text-yellow" : "text-ink")}
                      strokeWidth={2.5}
                      aria-hidden
                    />
                    <span className={tier.featured ? "text-stone-300" : "text-stone-500"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <Button
                href={tier.price === "custom" ? "/contact" : "/pricing"}
                variant={tier.featured ? "primary" : "ghost"}
                className="mt-8 w-full"
              >
                {tier.price === "custom" ? "Talk to us" : "See full pricing"}
              </Button>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
      <p className="label-mono mt-8 text-center text-stone-500">
        THE DROP IS FREE FOR MEMBERS. ALWAYS.
      </p>
    </SectionShell>
  );
}
