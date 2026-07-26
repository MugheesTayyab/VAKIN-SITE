import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How VAKIN handles your data: plainly, minimally, and only for what you asked us to do.",
  alternates: { canonical: "/privacy" },
  robots: { index: false },
};

/**
 * EDIT-ME (founder): this is a plain-language starter, not legal advice.
 * Have it reviewed before launch, especially if you add analytics
 * beyond cookieless tools or operate under GDPR.
 */
export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="LEGAL" headline="Privacy, plainly." />
      <section className="mx-auto w-full max-w-[720px] space-y-8 px-6 pb-24 md:px-8">
        <div>
          <h2 className="text-heading">What we collect</h2>
          <p className="mt-3 text-stone-600">
            If you join the waitlist: your email. If you contact us: what you
            put in the form. Cookieless analytics (page views, no personal
            profiles). That&apos;s the list.
          </p>
        </div>
        <div>
          <h2 className="text-heading">What we do with it</h2>
          <p className="mt-3 text-stone-600">
            Reply to you, send you drops you signed up for, and improve the
            site. We don&apos;t sell data, rent lists, or run creepy retargeting.
          </p>
        </div>
        <div>
          <h2 className="text-heading">Your controls</h2>
          <p className="mt-3 text-stone-600">
            Unsubscribe links work instantly. Want your data deleted? Email{" "}
            {siteConfig.email} and it&apos;s gone within 30 days.
          </p>
        </div>
        <p className="label-mono text-[11px] text-stone-400">
          LAST UPDATED JULY 2026 · STARTER TEMPLATE · HAVE IT REVIEWED BEFORE LAUNCH
        </p>
      </section>
    </>
  );
}
