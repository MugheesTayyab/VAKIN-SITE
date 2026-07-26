"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { track } from "@vercel/analytics";
import { ArrowRight, TrendingUp, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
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

function ArtifactCardLeft() {
  return (
    <div className="w-[240px] rotate-[-4deg] rounded-[16px] border border-stone-200 bg-white p-4 shadow-lift">
      <div className="flex items-center justify-between">
        <span className="label-mono text-[10px] text-stone-400">CAMPAIGN</span>
        <TrendingUp className="size-4 text-ink" aria-hidden />
      </div>
      <p className="font-display mt-2 text-lg font-bold leading-tight text-ink">
        Launch week, planned to the hour
      </p>
      <div className="mt-3 h-2 rounded-full bg-stone-100">
        <div className="h-2 w-3/4 rounded-full bg-yellow" />
      </div>
    </div>
  );
}

function ArtifactCardRight() {
  return (
    <div className="w-[240px] rotate-[3.5deg] rounded-[16px] bg-ink p-4 text-white shadow-lift">
      <div className="flex items-center justify-between">
        <span className="label-mono text-[10px] text-stone-400">THE DROP</span>
        <Sparkles className="size-4 text-yellow" aria-hidden />
      </div>
      <p className="font-display mt-2 text-lg font-bold leading-tight">
        This week: 3 launches worth a look
      </p>
      <div className="mt-3 space-y-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="size-[6px] rounded-[2px] bg-yellow" aria-hidden />
            <div className="h-1.5 flex-1 rounded-full bg-white/15" />
          </div>
        ))}
      </div>
      <Chip variant="yellow" className="mt-3 text-[9px]">EARLY ACCESS</Chip>
    </div>
  );
}

export function Hero() {
  const { audience, setAudience } = useAudience();
  const reduce = useReducedMotion();
  const c = copy[audience];

  const { scrollY } = useScroll();
  const yLeft = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -24]);
  const yRight = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 22]);
  // Cinematic exit: the hero settles back and dims as you scroll past it.
  const heroFade = useTransform(scrollY, [0, 560], [1, reduce ? 1 : 0.15]);
  const heroRise = useTransform(scrollY, [0, 560], [0, reduce ? 0 : -48]);

  return (
    <section className="relative overflow-hidden bg-paper pb-20 pt-32 md:pb-28 md:pt-44">
      <div aria-hidden className="bg-grid-paper absolute inset-0" />

      {/* Floating artifact cards, desktop only */}
      <motion.div
        aria-hidden
        style={{ y: yLeft }}
        className="absolute left-[max(2vw,calc(50%-680px))] top-40 hidden xl:block"
        initial={{ opacity: 0, x: reduce ? 0 : -32 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.7, ease: EASE }}
      >
        <ArtifactCardLeft />
      </motion.div>
      <motion.div
        aria-hidden
        style={{ y: yRight }}
        className="absolute right-[max(2vw,calc(50%-680px))] top-56 hidden xl:block"
        initial={{ opacity: 0, x: reduce ? 0 : 32 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.62, duration: 0.7, ease: EASE }}
      >
        <ArtifactCardRight />
      </motion.div>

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
