import { SectionShell } from "@/components/ui/section-shell";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site";

/**
 * Testimonials (brief §6.10): config-gated — renders nothing until
 * real quotes exist in siteConfig.testimonials. No fabricated praise.
 */
export function Testimonials() {
  if (siteConfig.testimonials.length === 0) return null;

  return (
    // Unnumbered on purpose: this section is config-gated (hidden until
    // real quotes exist), so an ordinal would break the visible numbering
    // sequence whenever it toggles.
    <SectionShell eyebrow="WORD OF MOUTH" headline="Said about us, not by us.">
      <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {siteConfig.testimonials.slice(0, 3).map((t) => (
          <RevealItem key={t.name}>
            <figure className="flex h-full flex-col justify-between rounded-[16px] border border-stone-200 bg-paper p-8">
              <blockquote className="text-heading">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-sm">
                {t.linkedin ? (
                  <a
                    href={t.linkedin}
                    className="font-medium text-ink underline decoration-yellow decoration-2 underline-offset-2"
                  >
                    {t.name}
                  </a>
                ) : (
                  <span className="font-medium text-ink">{t.name}</span>
                )}
                <span className="text-stone-500"> · {t.role}</span>
              </figcaption>
            </figure>
          </RevealItem>
        ))}
      </RevealGroup>
    </SectionShell>
  );
}
