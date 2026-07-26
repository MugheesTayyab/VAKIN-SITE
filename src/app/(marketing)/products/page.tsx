import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { HighlightText } from "@/components/ui/highlight-text";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Reveal } from "@/components/ui/reveal";
import { FinalCta } from "@/components/sections/final-cta";
import { products } from "@/lib/data";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Products",
  description:
    "The VAKIN product suite: Pulse Prospect, Outreach Node, Funnel Forge, and Signal Loop. Tools that make marketing easier, one funnel stage at a time.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="PRODUCTS"
        headline={
          <>
            Marketing has enough noise.{" "}
            <HighlightText>We build the tools.</HighlightText>
          </>
        }
        intro="Our sole purpose is to make marketing easier. Services get you a team; products give you the system that team runs on, so you can run it yourself once you're ready."
      />

      {products.map((product, i) => (
        <section
          key={product.slug}
          id={product.slug}
          className={cn(
            "scroll-mt-20 border-t border-stone-200 py-16 md:py-24",
            i % 2 === 1 ? "bg-paper-warm" : "bg-paper",
          )}
        >
          <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-6 md:px-8 lg:grid-cols-[1fr_1.4fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <Eyebrow number={String(i + 1).padStart(3, "0")}>
                  {product.stage.toUpperCase()}
                </Eyebrow>
                <div className="mt-4 flex size-14 items-center justify-center rounded-[12px] bg-yellow-tint">
                  <product.icon className="size-7 text-ink" strokeWidth={2} aria-hidden />
                </div>
                <h2 className="text-display-md mt-5">{product.name}</h2>
                <p className="mt-3 max-w-[38ch] text-stone-600">
                  {product.tagline}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="rounded-[16px] border border-stone-200 bg-paper p-8">
                <p className="max-w-[60ch] text-stone-700">
                  {product.description}
                </p>
                <p className="label-mono mt-6 text-stone-500">WHAT IT DOES</p>
                <ul className="mt-4 space-y-3">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check className="mt-0.5 size-4 shrink-0 text-ink" strokeWidth={2.5} aria-hidden />
                      <span className="text-stone-600">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button href="/contact" className="mt-8">
                  {siteConfig.productsLive
                    ? `Get ${product.name}`
                    : "Request early access"}
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
                {!siteConfig.productsLive && (
                  <Chip variant="sample" className="mt-4">
                    IN DEVELOPMENT
                  </Chip>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <FinalCta />
    </>
  );
}
