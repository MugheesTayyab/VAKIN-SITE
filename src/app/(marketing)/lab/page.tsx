import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionShell } from "@/components/ui/section-shell";
import { HighlightText } from "@/components/ui/highlight-text";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { FinalCta } from "@/components/sections/final-cta";
import { labProjects, type LabProject } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Lab: Systems Built by VAKIN's Founders",
  description:
    "Multi-agent AI pipelines, a from-scratch transformer, lead-gen automation engines: the open-source systems VAKIN's founders built. The engine behind the agency.",
  alternates: { canonical: "/lab" },
};

const owners: Record<
  LabProject["owner"],
  { initials: string; name: string; role: string }
> = {
  mughees: { initials: "MT", name: "Mughees Tayyab", role: "CEO" },
  mannan: { initials: "AM", name: "Abdul Mannan", role: "CTO" },
};

function OwnerMark({ owner }: { owner: LabProject["owner"] }) {
  const o = owners[owner];
  return (
    <span
      className="flex items-center gap-2"
      title={`${o.name}, ${o.role}`}
    >
      <span
        aria-hidden
        className="flex size-8 items-baseline justify-center rounded-[8px] bg-ink pt-1.5"
      >
        <span className="font-display text-[11px] font-bold text-white">
          {o.initials}
        </span>
        <span className="ml-px inline-block size-[3px] rounded-[1px] bg-yellow" />
      </span>
      <span className="label-mono text-[10px] text-stone-500">
        {o.name.split(" ")[0].toUpperCase()} · {o.role}
      </span>
    </span>
  );
}

function LabCard({ project }: { project: LabProject }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[16px] border border-stone-200 bg-paper p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-lift">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-yellow transition-transform duration-300 ease-out group-hover:scale-x-100"
      />
      <div className="flex items-center justify-between gap-3">
        <OwnerMark owner={project.owner} />
        {project.fromScratch && (
          <Chip variant="yellow" className="text-[9px]">
            FROM SCRATCH
          </Chip>
        )}
      </div>

      <h3 className="text-heading mt-5">{project.name}</h3>
      <p className="mt-1 font-medium text-stone-700">{project.tagline}</p>
      <p className="mt-3 flex-1 text-sm text-stone-600">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <Chip key={tech} variant="outline" className="text-[9px]">
            {tech.toUpperCase()}
          </Chip>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-4 border-t border-stone-200 pt-5">
        <a
          href={project.github}
          className="label-mono flex items-center gap-1.5 text-[11px] text-ink transition-colors hover:text-stone-600"
        >
          <Github className="size-3.5" aria-hidden />
          CODE
        </a>
        {project.live && (
          <a
            href={project.live}
            className="label-mono flex items-center gap-1.5 text-[11px] text-ink transition-colors hover:text-stone-600"
          >
            <ArrowUpRight className="size-3.5" aria-hidden />
            LIVE DEMO
          </a>
        )}
      </div>
    </article>
  );
}

export default function LabPage() {
  return (
    <>
      <PageHero
        eyebrow="THE LAB"
        headline={
          <>
            What we build when{" "}
            <HighlightText>nobody&apos;s paying us.</HighlightText>
          </>
        }
        intro="Multi-agent pipelines, a transformer written from scratch, automation engines that run whole outreach operations. These are the open-source systems VAKIN's founders built, and the engine every client project borrows from."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button href={siteConfig.founders[0].github} variant="dark">
            <Github className="size-4" aria-hidden />
            Mughees on GitHub
          </Button>
          <Button href={siteConfig.founders[1].github} variant="ghost">
            <Github className="size-4" aria-hidden />
            Mannan on GitHub
          </Button>
        </div>
      </PageHero>

      <SectionShell
        eyebrow="THE SYSTEMS"
        number="001"
        headline="Judge the engine, then hire the car."
      >
        <RevealGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {labProjects.map((project) => (
            <RevealItem key={project.name}>
              <LabCard project={project} />
            </RevealItem>
          ))}
        </RevealGroup>
      </SectionShell>

      <SectionShell
        eyebrow="WHY IT MATTERS"
        number="002"
        headline="Agencies show decks. We show repositories."
        tone="warm"
      >
        <Reveal>
          <div className="max-w-[62ch] space-y-5 text-lg text-stone-600">
            <p>
              Anyone can claim they &ldquo;use AI.&rdquo; Our founders have
              derived the math by hand, shipped the pipelines to production,
              and open-sourced the proof. The same multi-agent systems,
              retrieval pipelines, and automation engines in this Lab power
              the campaigns we run for clients.
            </p>
            <p>
              That&apos;s the VAKIN difference: the marketing team is also the
              engineering team.
            </p>
          </div>
          <Button href="/about" className="mt-8">
            Meet the founders
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </Reveal>
      </SectionShell>

      <FinalCta />
    </>
  );
}
