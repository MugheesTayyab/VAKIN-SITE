import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { HighlightText } from "@/components/ui/highlight-text";
import { ServicesBento } from "@/components/sections/services-bento";
import { HowItWorks } from "@/components/sections/how-it-works";
import { PricingPreview } from "@/components/sections/pricing-preview";
import { FaqSection } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { AudienceProvider } from "@/lib/audience-context";

export const metadata: Metadata = {
  title: "For Brands & Businesses",
  description:
    "Your marketing team, minus the hiring. Campaigns, content, ads, and design, planned, built, and shipped by VAKIN. First concepts in 72h.",
  alternates: { canonical: "/for-business" },
};

export default function ForBusinessPage() {
  return (
    // restore={false}: this page is the brands deep-dive — a stored
    // "member" preference from the homepage must not flip its process track.
    <AudienceProvider initial="brand" restore={false}>
      <PageHero
        eyebrow="FOR BRANDS & BUSINESSES"
        headline={
          <>
            Your marketing team,{" "}
            <HighlightText>minus the hiring.</HighlightText>
          </>
        }
        intro="Hiring takes months and six figures. VAKIN takes a 20-minute call. Campaigns, content, ads, design: planned, built, and shipped for you."
      >
        <Button href="/contact" size="lg">
          Book a free strategy call
          <ArrowRight className="size-4" aria-hidden />
        </Button>
      </PageHero>

      <ServicesBento number="001" />
      <HowItWorks number="002" />
      <PricingPreview number="003" />
      <FaqSection audience="brand" number="004" />
      <FinalCta />
    </AudienceProvider>
  );
}
