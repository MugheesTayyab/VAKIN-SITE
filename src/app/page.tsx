import { AudienceProvider, type Audience } from "@/lib/audience-context";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/ui/marquee";
import { CredibilityStrip } from "@/components/sections/credibility-strip";
import { ProblemValue } from "@/components/sections/problem-value";
import { ServicesBento } from "@/components/sections/services-bento";
import { ProductsShowcase } from "@/components/sections/products-showcase";
import { HowItWorks } from "@/components/sections/how-it-works";
import { DropPreview } from "@/components/sections/drop-preview";
import { ResultsBand } from "@/components/sections/results-band";
import { Testimonials } from "@/components/sections/testimonials";
import { PricingPreview } from "@/components/sections/pricing-preview";
import { FaqSection } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/seo/json-ld";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ side?: string }>;
}) {
  const params = await searchParams;
  const initial: Audience = params.side === "member" ? "member" : "brand";

  return (
    <>
      <JsonLd />
      <AudienceProvider initial={initial}>
        <Hero />
        <Marquee
          items={["MARKETING", "CONTENT", "GROWTH", "DESIGN", "ON-DEMAND"]}
        />
        <CredibilityStrip />
        <ProblemValue />
        <ServicesBento />
        <ProductsShowcase />
        <HowItWorks number="004" />
        <DropPreview number="005" />
        <ResultsBand number="006" />
        <Testimonials />
        <PricingPreview number="007" />
        <FaqSection audience="all" number="008" />
        <FinalCta />
      </AudienceProvider>
    </>
  );
}
