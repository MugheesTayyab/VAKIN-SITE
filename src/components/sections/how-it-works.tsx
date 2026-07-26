"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SectionShell } from "@/components/ui/section-shell";
import { SegmentedToggle } from "@/components/ui/segmented-toggle";
import { StepNumeral } from "@/components/ui/step-numeral";
import { useAudience } from "@/lib/audience-context";
import { brandSteps, memberSteps } from "@/lib/data";

/**
 * Dual-track process (brief §6.7), synced with the hero toggle via
 * AudienceContext. Oversized outlined numerals fill yellow in view.
 */
export function HowItWorks({ number = "003" }: { number?: string }) {
  const { audience, setAudience } = useAudience();
  const reduce = useReducedMotion();
  const steps = audience === "brand" ? brandSteps : memberSteps;

  return (
    <SectionShell
      eyebrow="HOW IT WORKS"
      number={number}
      headline="Simple on purpose."
      gridPaper
      id="how-it-works"
    >
      <div className="mb-12">
        <SegmentedToggle
          ariaLabel="Show process for"
          options={[
            { value: "brand", label: "For brands" },
            { value: "member", label: "For you" },
          ]}
          value={audience}
          onChange={setAudience}
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.ol
          key={audience}
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="grid list-none grid-cols-1 gap-12 p-0 sm:grid-cols-2 lg:grid-cols-4"
        >
          {steps.map((step) => (
            <li key={step.number} className="relative">
              <StepNumeral number={step.number} />
              <h3 className="text-heading mt-4">{step.title}</h3>
              <p className="mt-2 max-w-[32ch] text-stone-600">{step.body}</p>
            </li>
          ))}
        </motion.ol>
      </AnimatePresence>
    </SectionShell>
  );
}
