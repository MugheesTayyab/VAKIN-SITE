import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms for working with VAKIN and using the site, in plain language.",
  alternates: { canonical: "/terms" },
  robots: { index: false },
};

/**
 * EDIT-ME (founder): starter template, not legal advice.
 * Have it reviewed before taking paid client work through the site.
 */
export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="LEGAL" headline="Terms, in plain words." />
      <section className="mx-auto w-full max-w-[720px] space-y-8 px-6 pb-24 md:px-8">
        <div>
          <h2 className="text-heading">Project work</h2>
          <p className="mt-3 text-stone-600">
            Every engagement gets a written scope with a fixed price before
            work starts. Changes to scope get a new number before they cost
            you anything. You own the deliverables once the invoice is paid.
          </p>
        </div>
        <div>
          <h2 className="text-heading">Monthly plans</h2>
          <p className="mt-3 text-stone-600">
            Cancel anytime with 14 days&apos; written notice. No cancellation
            fees, no &ldquo;remaining term&rdquo; charges.
          </p>
        </div>
        <div>
          <h2 className="text-heading">The site</h2>
          <p className="mt-3 text-stone-600">
            Content here is provided as-is. Don&apos;t scrape the site to spam
            people; that&apos;s the opposite of everything we stand for.
          </p>
        </div>
        <div>
          <h2 className="text-heading">Questions</h2>
          <p className="mt-3 text-stone-600">{siteConfig.email}</p>
        </div>
        <p className="label-mono text-[11px] text-stone-400">
          LAST UPDATED JULY 2026 · STARTER TEMPLATE · HAVE IT REVIEWED BEFORE LAUNCH
        </p>
      </section>
    </>
  );
}
