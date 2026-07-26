import { SectionShell } from "@/components/ui/section-shell";
import { Reveal } from "@/components/ui/reveal";
import { Accordion } from "@/components/ui/accordion";
import { faqs, type Faq } from "@/lib/data";

/**
 * FAQ (brief §6.12): answers are self-contained 40-80 word passages —
 * deliberately quotable by AI answer engines, honestly objection-handling.
 * No FAQPage schema (Google retired FAQ rich results May 2026).
 */
export function FaqSection({
  audience = "both",
  headline = "Fair questions, straight answers.",
  number = "007",
}: {
  audience?: Faq["audience"] | "all";
  headline?: string;
  number?: string;
}) {
  const items =
    audience === "all"
      ? faqs
      : faqs.filter((f) => f.audience === audience || f.audience === "both");

  return (
    <SectionShell eyebrow="FAQ" number={number} headline={headline} id="faq">
      <Reveal>
        <Accordion items={items.map(({ q, a }) => ({ q, a }))} className="max-w-3xl" />
      </Reveal>
    </SectionShell>
  );
}
