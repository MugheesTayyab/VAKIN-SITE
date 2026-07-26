import Link from "next/link";
import { Linkedin, Twitter, Instagram } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/ui/marquee";
import { siteConfig } from "@/lib/site";

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/lab", label: "The Lab" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const productLinks = [
  { href: "/products#pulse-prospect", label: "Pulse Prospect" },
  { href: "/products#outreach-node", label: "Outreach Node" },
  { href: "/products#funnel-forge", label: "Funnel Forge" },
  { href: "/products#signal-loop", label: "Signal Loop" },
];

const serviceLinks = [
  { href: "/services#campaigns", label: "Campaigns" },
  { href: "/services#content-social", label: "Content & Social" },
  { href: "/services#performance-ads", label: "Performance Ads" },
  { href: "/services#brand-design", label: "Brand & Design" },
  { href: "/services#web-landing", label: "Web & Landing" },
];

const socials = [
  { href: siteConfig.socials.linkedin, label: "VAKIN on LinkedIn", Icon: Linkedin },
  { href: siteConfig.socials.x, label: "VAKIN on X", Icon: Twitter },
  { href: siteConfig.socials.instagram, label: "VAKIN on Instagram", Icon: Instagram },
];

/**
 * Glassmorphic footer: frosted panels floating over soft yellow glows on
 * ink. The glows are what make the blur legible as glass.
 */
export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-ink text-white">
      <Marquee
        items={["MARKETING", "CONTENT", "GROWTH", "DESIGN", "ON-DEMAND"]}
      />

      {/* Glow field behind the glass */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-8%] size-[460px] rounded-full bg-yellow/15 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-24 left-[-10%] size-[380px] rounded-full bg-yellow/10 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-6 py-16 md:px-8 md:py-20">
        <div className="grid gap-4 lg:grid-cols-[1.15fr_1.3fr_1fr]">
          {/* Brand panel */}
          <div className="glass-dark rounded-[20px] p-8">
            <Logo onDark />
            <p className="mt-4 max-w-[32ch] text-sm text-stone-300">
              The marketing platform + on-demand team. You bring the product.
              We bring the noise.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="glass-dark flex size-11 items-center justify-center rounded-[12px] transition-all duration-200 hover:-translate-y-0.5 hover:border-yellow"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links panel */}
          <div className="glass-dark grid grid-cols-2 gap-8 rounded-[20px] p-8 sm:grid-cols-3">
            <nav aria-label="Company">
              <p className="label-mono mb-4 text-stone-400">Company</p>
              <ul className="space-y-3">
                {companyLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-stone-300 transition-colors duration-200 hover:text-yellow"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Products">
              <p className="label-mono mb-4 text-stone-400">Products</p>
              <ul className="space-y-3">
                {productLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-stone-300 transition-colors duration-200 hover:text-yellow"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Services" className="col-span-2 sm:col-span-1">
              <p className="label-mono mb-4 text-stone-400">Services</p>
              <ul className="space-y-3">
                {serviceLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-stone-300 transition-colors duration-200 hover:text-yellow"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* CTA panel */}
          <div className="glass-dark flex flex-col justify-between rounded-[20px] p-8">
            <p className="text-heading text-white">Start something loud.</p>
            <div className="mt-6">
              <Button href="/contact" size="md">
                Book a free call
              </Button>
              <p className="label-mono mt-4 text-[11px] text-stone-400">
                20 minutes · no deck
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Watermark + legal */}
      <div className="relative overflow-hidden">
        <p
          aria-hidden
          className="watermark pointer-events-none select-none text-center text-[26vw] leading-[0.75] lg:text-[210px]"
        >
          VAKIN.
        </p>
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-between gap-4 px-6 pb-8 md:flex-row md:px-8">
          <p className="text-xs text-stone-400">
            © 2026 VAKIN. Built loud by students who ship.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="text-xs text-stone-400 transition-colors duration-200 hover:text-white"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-stone-400 transition-colors duration-200 hover:text-white"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
