import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionShell } from "@/components/ui/section-shell";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Chip } from "@/components/ui/chip";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Services bento (brief §6.6): one 2x2 ink feature card + five light
 * cards. Light cards grow a yellow top border and lift on hover.
 */
export function ServicesBento({ number = "002" }: { number?: string }) {
  const featured = services.find((s) => s.featured)!;
  const rest = services.filter((s) => !s.featured);

  return (
    <SectionShell
      eyebrow="WHAT WE DO"
      number={number}
      headline="One team. Every channel that matters."
      tone="warm"
      id="services"
    >
      <RevealGroup className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
        {/* Feature card — ink, spans 2x2 on desktop */}
        <RevealItem className="md:col-span-2 lg:row-span-2">
          <Link
            href={`/services#${featured.slug}`}
            className={cn(
              "on-dark group flex h-full min-h-[320px] flex-col justify-between rounded-[16px] bg-ink p-8 text-white",
              "transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-lift",
            )}
          >
            <div>
              <featured.icon className="size-7 text-yellow" strokeWidth={2} aria-hidden />
              <h3 className="text-display-md mt-6">{featured.title}</h3>
              <p className="mt-3 max-w-[36ch] text-stone-300">{featured.blurb}</p>
            </div>
            <div className="mt-8 flex items-center justify-between">
              <Chip variant="yellow">72H TO FIRST CONCEPTS</Chip>
              <span className="label-mono flex items-center gap-1.5 text-stone-400 transition-colors duration-200 group-hover:text-yellow">
                LEARN MORE
                <ArrowRight className="size-3.5" aria-hidden />
              </span>
            </div>
          </Link>
        </RevealItem>

        {/* The five light cards */}
        {rest.map((service) => (
          <RevealItem key={service.slug}>
            <Link
              href={`/services#${service.slug}`}
              className={cn(
                "group relative flex h-full min-h-[190px] flex-col justify-between overflow-hidden rounded-[16px] border border-stone-200 bg-paper p-6",
                "transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-lift",
              )}
            >
              {/* Yellow top border on hover */}
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-yellow transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <div>
                <service.icon className="size-6 text-ink" strokeWidth={2} aria-hidden />
                <h3 className="text-heading mt-4">{service.title}</h3>
                <p className="mt-1.5 text-sm text-stone-600">{service.blurb}</p>
              </div>
              <span className="label-mono mt-5 flex items-center gap-1.5 text-[11px] text-stone-400 transition-colors duration-200 group-hover:text-ink">
                LEARN MORE
                <ArrowRight className="size-3" aria-hidden />
              </span>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </SectionShell>
  );
}
