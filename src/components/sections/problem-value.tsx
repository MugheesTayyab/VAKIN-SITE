import { Volume2, Users, Rocket } from "lucide-react";
import { SectionShell } from "@/components/ui/section-shell";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";

const blocks = [
  {
    icon: Volume2,
    title: "Everyone's shouting.",
    body: "Feeds are saturated. Good products die quietly every day because attention went to louder, worse ones.",
  },
  {
    icon: Users,
    title: "Hiring is heavy.",
    body: "A real marketing team costs six figures. Agencies bury you in retainers and decks. You need output, not overhead.",
  },
  {
    icon: Rocket,
    title: "Speed wins.",
    body: "The brands that win ship campaigns weekly, not quarterly. Momentum is the moat.",
  },
];

export function ProblemValue() {
  return (
    <SectionShell
      eyebrow="THE PROBLEM"
      number="001"
      headline="Good products lose to loud ones. Unfair? Fix it."
      intro="Our sole purpose is to make marketing easier: through the products we build and the campaigns we run."
    >
      <RevealGroup className="grid gap-10 md:grid-cols-3 md:gap-8">
        {blocks.map((block) => (
          <RevealItem key={block.title}>
            <div className="flex size-12 items-center justify-center rounded-[12px] bg-yellow-tint">
              <block.icon className="size-6 text-ink" strokeWidth={2} aria-hidden />
            </div>
            <h3 className="text-heading mt-5">{block.title}</h3>
            <p className="mt-2 max-w-[38ch] text-stone-600">{block.body}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </SectionShell>
  );
}
