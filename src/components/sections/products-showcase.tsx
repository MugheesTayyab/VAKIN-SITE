import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SectionShell } from "@/components/ui/section-shell";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data";
import { siteConfig } from "@/lib/site";

/**
 * Products showcase (homepage): VAKIN's own tool suite, one product per
 * funnel stage (Find, Reach, Convert, Learn). This is the "make
 * marketing easier" pillar, distinct from custom agency Services.
 */
export function ProductsShowcase({ number = "003" }: { number?: string }) {
  return (
    <SectionShell
      eyebrow="OUR PRODUCTS"
      number={number}
      headline="We don't just run marketing. We build the tools that make it easier."
      intro="Four products, one for each stage of the funnel. Use them together as a system, or pick the one stage that's slowing you down."
      tone="warm"
      id="products"
    >
      <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <RevealItem key={product.slug}>
            <Link
              href={`/products#${product.slug}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-[16px] border border-stone-200 bg-paper p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lift"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-yellow transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <Chip variant="outline" className="w-fit text-[9px]">
                {product.stage.toUpperCase()}
              </Chip>
              <product.icon className="mt-4 size-6 text-ink" strokeWidth={2} aria-hidden />
              <h3 className="text-heading mt-4">{product.name}</h3>
              <p className="mt-1.5 flex-1 text-sm text-stone-600">
                {product.tagline}
              </p>
              <span className="label-mono mt-5 flex items-center gap-1.5 text-[11px] text-stone-400 transition-colors duration-200 group-hover:text-ink">
                SEE THE PRODUCT
                <ArrowRight className="size-3" aria-hidden />
              </span>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>

      <RevealGroup className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[16px] bg-ink p-6 md:p-8">
        <RevealItem>
          <p className="on-dark text-heading text-white">
            {siteConfig.productsLive
              ? "Every product ships with a 14 day trial."
              : "Early access opens on a rolling basis."}
          </p>
        </RevealItem>
        <RevealItem>
          <Button href="/products" variant="primary" size="md" className="on-dark">
            <Check className="size-4" aria-hidden />
            Explore the product suite
          </Button>
        </RevealItem>
      </RevealGroup>
    </SectionShell>
  );
}
