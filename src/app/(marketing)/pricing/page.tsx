import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { PricingPreview } from "@/components/sections/pricing-preview";
import { FaqSection } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pricing: sprints from $490, monthly engines from $1,490, custom partnerships for volume. Fixed price upfront, no retainer lock-in.",
  alternates: { canonical: "/pricing" },
};

const rows: { feature: string; launch: boolean | string; growth: boolean | string; partner: boolean | string }[] = [
  { feature: "Fixed price upfront", launch: true, growth: true, partner: true },
  { feature: "First concepts in 72h", launch: true, growth: true, partner: true },
  { feature: "Campaign strategy", launch: "One-off", growth: "Monthly", partner: "Quarterly + monthly" },
  { feature: "Content calendar", launch: false, growth: true, partner: true },
  { feature: "Paid ads management", launch: false, growth: true, partner: true },
  { feature: "Landing pages", launch: "Add-on", growth: "1/quarter", partner: "Unlimited scoped" },
  { feature: "Dedicated team", launch: false, growth: false, partner: true },
  { feature: "Cancel anytime", launch: "N/A, one-off", growth: "14-day notice", partner: "30-day notice" },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="mx-auto size-4 text-ink" strokeWidth={2.5} aria-label="Included" />;
  if (value === false) return <Minus className="mx-auto size-4 text-stone-300" aria-label="Not included" />;
  return <span className="label-mono text-[11px] text-stone-500">{value}</span>;
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="PRICING"
        headline="No mystery invoices."
        intro="Agencies hide prices because their prices need hiding. Ours don't. Every scope is fixed upfront. If it changes, we tell you before it costs you."
      />

      <PricingPreview number="001" />

      <SectionShell eyebrow="COMPARE" number="002" headline="Tier by tier.">
        <Reveal>
          <div className="overflow-x-auto rounded-[16px] border border-stone-200">
            <table className="w-full min-w-[640px] border-collapse bg-paper text-left">
              <thead>
                <tr className="border-b border-stone-200 bg-paper-warm">
                  <th className="label-mono px-6 py-4 text-stone-500">FEATURE</th>
                  <th className="label-mono px-6 py-4 text-center text-stone-500">LAUNCH</th>
                  <th className="label-mono px-6 py-4 text-center text-ink">GROWTH</th>
                  <th className="label-mono px-6 py-4 text-center text-stone-500">PARTNER</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.feature} className="border-b border-stone-100 last:border-0">
                    <td className="px-6 py-4 text-sm text-stone-700">{row.feature}</td>
                    <td className="px-6 py-4 text-center"><Cell value={row.launch} /></td>
                    <td className="px-6 py-4 text-center"><Cell value={row.growth} /></td>
                    <td className="px-6 py-4 text-center"><Cell value={row.partner} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </SectionShell>

      <FaqSection audience="brand" number="003" />
      <FinalCta />
    </>
  );
}
