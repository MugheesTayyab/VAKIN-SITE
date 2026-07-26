import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionShell } from "@/components/ui/section-shell";
import { HighlightText } from "@/components/ui/highlight-text";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { FinalCta } from "@/components/sections/final-cta";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "VAKIN is built by student founders who'd rather ship than talk about shipping. The story, the values, the people.",
  alternates: { canonical: "/about" },
};

const values = [
  { label: "SHIP WEEKLY", body: "Momentum beats perfection. A campaign in market teaches more than a deck in a drawer." },
  { label: "SAY THE THING", body: "Straight answers, visible prices, honest numbers. If we can't help, we say so on the first call." },
  { label: "EARN THE ATTENTION", body: "We never buy attention we couldn't earn. Work that deserves to be noticed, gets noticed." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT VAKIN"
        headline={
          <>
            Too young to know it&apos;s{" "}
            <HighlightText>&ldquo;impossible.&rdquo;</HighlightText> Good.
          </>
        }
        intro="VAKIN started in a fifth-semester dorm room with a simple observation: great products were losing to loud ones, and the agencies charging five figures to fix it moved slower than we did for free."
      />

      <SectionShell eyebrow="THE WHY" number="001" headline="Marketing had a speed problem.">
        <Reveal>
          <div className="max-w-[62ch] space-y-5 text-lg text-stone-600">
            <p>
              Every founder we met had the same story: the product was ready,
              the marketing wasn't, and every option was wrong. Hiring took
              months. Agencies wanted retainers and six-week onboarding.
              Freelancer marketplaces meant managing five strangers.
            </p>
            <p>
              So we became the option we couldn't find: one team that takes
              the goal on a Monday call and puts work in market that same
              week. Student speed, pro grade, and priced so the startups who
              need it most can actually afford it.
            </p>
          </div>
        </Reveal>
      </SectionShell>

      <SectionShell
        eyebrow="THE PEOPLE"
        number="002"
        headline="Two founders. Every project. No handoffs."
        intro="When you work with VAKIN, you work with the people whose names are on the door, not an account manager three layers away from the work."
        tone="warm"
      >
        <RevealGroup className="grid gap-4 lg:grid-cols-2">
          {siteConfig.founders.map((f) => (
            <RevealItem key={f.name}>
              <article className="flex h-full flex-col rounded-[16px] border border-stone-200 bg-paper p-8 md:p-10">
                <div className="flex items-start justify-between gap-4">
                  {/* Monogram mark — initials with the yellow period */}
                  <div
                    aria-hidden
                    className="flex size-20 items-baseline justify-center rounded-[16px] bg-ink pt-5"
                  >
                    <span className="font-display text-2xl font-bold text-white">
                      {f.initials}
                    </span>
                    <span className="ml-0.5 inline-block size-1.5 rounded-[2px] bg-yellow" />
                  </div>
                  <Chip variant="yellow">
                    {f.role.replace("Co-founder & ", "").toUpperCase()}
                  </Chip>
                </div>

                <h3 className="text-display-md mt-6">{f.name}</h3>
                <p className="text-heading mt-2 text-stone-700">
                  {f.headline}
                </p>
                <p className="mt-4 flex-1 text-stone-600">{f.bio}</p>

                <p className="label-mono mt-6 text-[11px] text-label-gold">
                  {f.statLine}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {f.focus.map((skill) => (
                    <Chip key={skill} variant="outline" className="text-[10px]">
                      {skill.toUpperCase()}
                    </Chip>
                  ))}
                </div>

                <div className="mt-7 flex gap-3 border-t border-stone-200 pt-6">
                  <a
                    href={f.linkedin}
                    className="label-mono text-[11px] text-ink underline decoration-yellow decoration-2 underline-offset-4 transition-colors hover:text-stone-600"
                  >
                    LINKEDIN
                  </a>
                  <a
                    href={f.github}
                    className="label-mono text-[11px] text-ink underline decoration-yellow decoration-2 underline-offset-4 transition-colors hover:text-stone-600"
                  >
                    GITHUB
                  </a>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </SectionShell>

      <SectionShell eyebrow="THE VALUES" number="003" headline="Three rules we don't break.">
        <RevealGroup className="grid gap-4 md:grid-cols-3">
          {values.map((v) => (
            <RevealItem key={v.label}>
              <div className="h-full rounded-[16px] border border-stone-200 p-7">
                <Chip variant="yellow">{v.label}</Chip>
                <p className="mt-4 text-stone-600">{v.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal delay={0.15}>
          <Button href="/contact" size="lg" className="mt-14">
            Work with us
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </Reveal>
      </SectionShell>

      <FinalCta />
    </>
  );
}
