import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionShell } from "@/components/ui/section-shell";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { caseStudies } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) return {};
  return {
    title: `${cs.headline}: ${cs.category}`,
    description: cs.challenge.slice(0, 155),
    alternates: { canonical: `/work/${cs.slug}` },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) notFound();

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Work", item: `${siteConfig.domain}/work` },
      { "@type": "ListItem", position: 2, name: cs.headline, item: `${siteConfig.domain}/work/${cs.slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      <PageHero eyebrow={`${cs.category.toUpperCase()} · ${cs.year}`} headline={cs.headline}>
        <div className="flex items-center gap-2">
          <Chip variant="ink">{cs.client.toUpperCase()}</Chip>
          {cs.sample && <Chip variant="sample">SAMPLE, REPLACE WITH REAL WORK</Chip>}
        </div>
      </PageHero>

      <SectionShell eyebrow="THE CHALLENGE" number="001" headline="Where it started.">
        <Reveal>
          <p className="max-w-[62ch] text-lg text-stone-600">{cs.challenge}</p>
        </Reveal>
      </SectionShell>

      <SectionShell eyebrow="WHAT WE DID" number="002" headline="The moves." tone="warm">
        <RevealGroup className="grid gap-4 md:grid-cols-3">
          {cs.approach.map((step, i) => (
            <RevealItem key={i}>
              <div className="h-full rounded-[16px] border border-stone-200 bg-paper p-7">
                <p className="font-display text-3xl font-bold text-stone-300">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-4 text-stone-700">{step}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </SectionShell>

      <SectionShell eyebrow="RECEIPTS" number="003" headline="What the numbers did." tone="ink">
        <RevealGroup className="grid gap-10 sm:grid-cols-3">
          {cs.stats.map((stat) => (
            <RevealItem key={stat.label}>
              <p className="font-display text-5xl font-bold text-yellow md:text-6xl">
                {stat.value}
              </p>
              <p className="mt-3 text-stone-300">{stat.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal delay={0.15}>
          <Button href="/contact" size="lg" className="mt-14">
            Get results like these
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </Reveal>
      </SectionShell>
    </>
  );
}
