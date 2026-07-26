import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { RevealGroup, RevealItem, Reveal } from "@/components/ui/reveal";
import { FinalCta } from "@/components/sections/final-cta";
import { caseStudies } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Outcome-first case studies from VAKIN: what the brief was, what we shipped, what the numbers did.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const visible = siteConfig.showSampleWork ? caseStudies : caseStudies.filter((c) => !c.sample);

  return (
    <>
      <PageHero
        eyebrow="WORK"
        headline="Receipts, not promises."
        intro="Every case study leads with the outcome. If a project didn't move a number, it doesn't belong here."
      />

      {/* Founding-clients pitch — the honest empty state (brief §6.9) */}
      <section className="mx-auto w-full max-w-[1200px] px-6 pb-16 md:px-8">
        <Reveal>
          <div className="on-dark rounded-[16px] bg-ink p-8 md:p-12">
            <h2 className="text-display-md max-w-[24ch] text-white">
              Your project could be the first real receipt.
            </h2>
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
      </section>

      {visible.length > 0 && (
        <section className="mx-auto w-full max-w-[1200px] px-6 pb-24 md:px-8">
          <p className="label-mono mb-8 text-stone-500">
            WHAT A VAKIN CASE STUDY LOOKS LIKE
          </p>
          <RevealGroup className="grid gap-4 md:grid-cols-2">
            {visible.map((cs) => (
              <RevealItem key={cs.slug}>
                <Link
                  href={`/work/${cs.slug}`}
                  className="group flex h-full flex-col justify-between rounded-[16px] border border-stone-200 bg-paper p-8 transition-all duration-200 hover:-translate-y-1 hover:shadow-lift"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <Chip variant="ink" className="text-[10px]">
                        {cs.category.toUpperCase()}
                      </Chip>
                      {cs.sample && (
                        <Chip variant="sample" className="text-[10px]">SAMPLE</Chip>
                      )}
                    </div>
                    <h3 className="text-display-md mt-5">{cs.headline}</h3>
                    <p className="mt-3 line-clamp-3 text-stone-600">
                      {cs.challenge}
                    </p>
                  </div>
                  <span className="label-mono mt-8 flex items-center gap-1.5 text-stone-500 transition-colors duration-200 group-hover:text-ink">
                    READ THE BREAKDOWN
                    <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </section>
      )}

      <FinalCta />
    </>
  );
}
