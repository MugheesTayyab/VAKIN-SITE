import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { ContactForm } from "@/components/sections/contact-form";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Call",
  description:
    "Book a free 20-minute strategy call with VAKIN. No deck, no pressure. Tell us the goal, get a plan with scope, price, and timeline within 48h.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="CONTACT"
        headline="20 minutes. No deck."
        intro="Tell us the goal. We listen more than we talk, then send a plan (scope, price, timeline) within 48 hours."
      />

      <section className="mx-auto grid w-full max-w-[1200px] gap-12 px-6 pb-24 md:px-8 lg:grid-cols-[1.1fr_1fr]">
        {/* Booking side */}
        <Reveal>
          <div className="rounded-[16px] border border-stone-200 bg-paper-warm p-8">
            <p className="label-mono text-stone-500">BOOK THE CALL</p>
            {siteConfig.calLink ? (
              <iframe
                src={`https://cal.com/${siteConfig.calLink}?embed=true`}
                title="Book a call with VAKIN"
                loading="lazy"
                className="mt-6 h-[560px] w-full rounded-[12px] border-0 bg-paper"
              />
            ) : (
              // Founder: set calLink in src/lib/site.ts to replace this
              // with a live Cal.com booking embed.
              <div className="mt-6">
                <h2 className="text-heading">
                  Our calendar opens up soon.
                </h2>
                <p className="mt-3 max-w-[44ch] text-stone-600">
                  Until then the form reaches the founders directly: same
                  people, same speed. Tell us what you&apos;re building and
                  we&apos;ll come back with times within a day.
                </p>
              </div>
            )}
            <p className="label-mono mt-6 text-[11px] text-stone-400">
              OR EMAIL{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-ink underline decoration-yellow decoration-2 underline-offset-2"
              >
                {siteConfig.email.toUpperCase()}
              </a>
            </p>
          </div>
        </Reveal>

        {/* Form side */}
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
