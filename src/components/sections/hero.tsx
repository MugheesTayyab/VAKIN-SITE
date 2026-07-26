"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { track } from "@vercel/analytics";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HighlightText } from "@/components/ui/highlight-text";
import { SegmentedToggle } from "@/components/ui/segmented-toggle";
import { useAudience, type Audience } from "@/lib/audience-context";

const EASE = [0.22, 1, 0.36, 1] as const;

const copy: Record<
  Audience,
  {
    eyebrow: string;
    h1Start: string;
    h1Highlight: string;
    sub: string;
    primary: { label: string; href: string; event: string };
    secondary: { label: string; href: string };
    proof: string;
  }
> = {
  brand: {
    eyebrow: "THE MARKETING PLATFORM + TEAM",
    h1Start: "Marketing that ",
    h1Highlight: "refuses to be ignored.",
    sub: "VAKIN plans, builds, and runs your marketing: campaigns, content, ads, design, all handled like an in-house team you don't have to hire. You bring the product. We bring the noise.",
    primary: {
      label: "Book a free strategy call",
      href: "/contact",
      event: "book_call_click",
    },
    secondary: { label: "See how it works", href: "#how-it-works" },
    proof: "NO RETAINER LOCK-IN · FIRST CONCEPTS IN 72H · STUDENT-SPEED, PRO-GRADE",
  },
  member: {
    eyebrow: "THE DROP · CURATED, NOT CLUTTERED",
    h1Start: "Find products ",
    h1Highlight: "worth your attention.",
    sub: "VAKIN's members get first access to the products we help launch: curated drops, early deals, no spam feed. Attention is expensive. Spend it well.",
    primary: {
      label: "Join the waitlist",
      href: "/discover#waitlist",
      event: "waitlist_cta_click",
    },
    secondary: { label: "What's The Drop?", href: "/discover" },
    proof: "FREE FOREVER · CURATED WEEKLY · UNSUBSCRIBE ANYTIME",
  },
};

export function Hero() {
  const { audience, setAudience } = useAudience();
  const reduce = useReducedMotion();
  const c = copy[audience];

  const { scrollY } = useScroll();
  // Depth illusion: content scrolls at full speed while these decor
  // layers drift far slower, so the page reads as layered, not flat.
  const driftSlow = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 90]);
  const driftSlower = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 50]);
  // Cinematic exit: the hero settles back and dims as you scroll past it.
  const heroFade = useTransform(scrollY, [0, 560], [1, reduce ? 1 : 0.15]);
  const heroRise = useTransform(scrollY, [0, 560], [0, reduce ? 0 : -48]);

  return (
    <section className="relative overflow-hidden bg-paper pb-16 pt-28 md:pb-24 md:pt-36">
      <div aria-hidden className="bg-grid-paper absolute inset-0" />

      {/* Slow-drifting depth layers behind the content */}
      <motion.div
        aria-hidden
        style={{ y: driftSlow }}
        className="pointer-events-none absolute left-[6%] top-[22%] size-[300px] rounded-full bg-yellow/15 blur-[90px]"
      />
      <motion.div
        aria-hidden
        style={{ y: driftSlower }}
        className="pointer-events-none absolute right-[8%] top-[48%] hidden size-[180px] rounded-full border border-stone-200 md:block"
      />

      <motion.div
        style={{ opacity: heroFade, y: heroRise }}
        className="relative mx-auto flex w-full max-w-[880px] flex-col items-center px-6 text-center md:px-8"
      >
        <motion.p
          className="label-mono flex items-center gap-2 text-stone-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <span aria-hidden className="size-[7px] rounded-[2px] bg-yellow" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={audience}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {c.eyebrow}
            </motion.span>
          </AnimatePresence>
        </motion.p>

        <motion.div
          className="mt-6"
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5, ease: EASE }}
        >
          <SegmentedToggle
            ariaLabel="Choose your side"
            options={[
              { value: "brand", label: "For brands" },
              { value: "member", label: "For you" },
            ]}
            value={audience}
            onChange={setAudience}
          />
        </motion.div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={audience}
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -8 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="flex flex-col items-center"
          >
            <h1 className="text-display-xl mt-8 max-w-[16ch]">
              {c.h1Start}
              <HighlightText delay={0.35}>{c.h1Highlight}</HighlightText>
            </h1>

            <p className="mt-6 max-w-[58ch] text-lg text-stone-600">{c.sub}</p>

            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
              <Button
                href={c.primary.href}
                size="lg"
                onClick={() => {
                  try {
                    track(c.primary.event);
                  } catch {}
                }}
              >
                {c.primary.label}
                <ArrowRight className="size-4" aria-hidden />
              </Button>
              <Button href={c.secondary.href} variant="ghost" size="lg">
                {c.secondary.label}
              </Button>
            </div>

            <p className="label-mono mt-8 text-[11px] text-stone-400">
              {c.proof}
            </p>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
