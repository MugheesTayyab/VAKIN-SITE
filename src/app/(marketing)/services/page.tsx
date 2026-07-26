import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { FinalCta } from "@/components/sections/final-cta";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Campaigns end-to-end, content & social, performance ads, brand & design, web & landing pages, on-demand execution. Fixed prices, student speed, pro grade.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="SERVICES"
        headline="Every channel. One invoice."
        intro="Six ways to get loud. Every scope gets a fixed price upfront: no hourly billing, no surprise line items."
      />

      {services.map((service, i) => (
        <section
          key={service.slug}
          id={service.slug}
          className={cn(
            "scroll-mt-24 border-t border-stone-200 py-16 md:py-24",
            i % 2 === 1 ? "bg-paper-warm" : "bg-paper",
          )}
        >
          <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-6 md:px-8 lg:grid-cols-[1fr_1.4fr]">
            {/* Sticky title column */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <Eyebrow number={String(i + 1).padStart(3, "0")}>
                  SERVICE
                </Eyebrow>
                <div className="mt-4 flex size-14 items-center justify-center rounded-[12px] bg-yellow-tint">
                  <service.icon className="size-7 text-ink" strokeWidth={2} aria-hidden />
                </div>
                <h2 className="text-display-md mt-5">{service.title}</h2>
                <p className="mt-3 max-w-[38ch] text-stone-600">
                  {service.blurb}
                </p>
              </Reveal>
            </div>

            {/* Detail column */}
            <Reveal delay={0.1}>
              <div className="rounded-[16px] border border-stone-200 bg-paper p-8">
                <p className="label-mono text-stone-500">WHAT'S INCLUDED</p>
                <ul className="mt-5 space-y-3.5">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-3">
                      <Check className="mt-0.5 size-4 shrink-0 text-ink" strokeWidth={2.5} aria-hidden />
                      <span className="text-stone-600">{d}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-stone-200 pt-6">
                  <Chip variant="ink">{service.timeline.toUpperCase()}</Chip>
                  <Chip variant="yellow">
                    {service.from ? `FROM $${service.from}` : "CUSTOM PRICING"}
                  </Chip>
                </div>
                <Button href="/contact" className="mt-8">
                  Scope this with us
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <FinalCta />
    </>
  );
}
