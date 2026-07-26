import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { SectionShell } from "@/components/ui/section-shell";
import { HighlightText } from "@/components/ui/highlight-text";
import { StepNumeral } from "@/components/ui/step-numeral";
import { DropPreview } from "@/components/sections/drop-preview";
import { WaitlistForm } from "@/components/sections/waitlist-form";
import { FaqSection } from "@/components/sections/faq";
import { Reveal } from "@/components/ui/reveal";
import { memberSteps } from "@/lib/data";

export const metadata: Metadata = {
  title: "The Drop: Discover Products Worth Your Attention",
  description:
    "VAKIN's member side: a curated feed of the products we help launch. Early access, founding deals, zero clutter. Free for members, always.",
  alternates: { canonical: "/discover" },
};

export default function DiscoverPage() {
  return (
    <>
      <PageHero
        eyebrow="THE DROP · FOR MEMBERS"
        headline={
          <>
            Attention <HighlightText>well spent.</HighlightText>
          </>
        }
        intro="Your feed is a landfill of ads. The Drop is the opposite: a short, curated list of products we helped launch and actually rate, with early access and founding deals for members."
      />

      <SectionShell
        eyebrow="HOW IT WORKS"
        number="001"
        headline="Three steps, zero spam."
        gridPaper
      >
        <ol className="grid list-none grid-cols-1 gap-12 p-0 sm:grid-cols-3">
          {memberSteps.map((step) => (
            <li key={step.number}>
              <StepNumeral number={step.number} />
              <h3 className="text-heading mt-4">{step.title}</h3>
              <p className="mt-2 max-w-[32ch] text-stone-600">{step.body}</p>
            </li>
          ))}
        </ol>
      </SectionShell>

      <DropPreview number="002" />

      <SectionShell
        eyebrow="JOIN"
        number="003"
        headline="First drop lands soon."
        intro="One email. Early access to every launch. Unsubscribe whenever; we'd rather earn the open."
        id="waitlist"
      >
        <Reveal>
          <WaitlistForm />
        </Reveal>
      </SectionShell>

      <FaqSection
        audience="member"
        headline="Member questions, answered."
        number="004"
      />
    </>
  );
}
