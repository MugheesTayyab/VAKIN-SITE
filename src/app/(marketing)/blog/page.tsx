import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Chip } from "@/components/ui/chip";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { posts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Short, useful writing on attention, marketing, and building loud brands on small budgets. No 3,000-word listicles.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="BLOG"
        headline="Notes on getting noticed."
        intro="Short, useful, written by the people doing the work. No 3,000-word listicles reverse-engineered from a keyword tool."
      />

      <section className="mx-auto w-full max-w-[1200px] px-6 pb-24 md:px-8">
        <RevealGroup className="grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <RevealItem key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col justify-between rounded-[16px] border border-stone-200 bg-paper p-8 transition-all duration-200 hover:-translate-y-1 hover:shadow-lift"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <time dateTime={post.date} className="label-mono text-[11px] text-stone-400">
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      }).toUpperCase()}
                    </time>
                    {post.draft && <Chip variant="sample" className="text-[10px]">SAMPLE DRAFT</Chip>}
                  </div>
                  <h2 className="text-display-md mt-4">{post.title}</h2>
                  <p className="mt-3 text-stone-600">{post.description}</p>
                </div>
                <span className="label-mono mt-8 flex items-center gap-1.5 text-stone-500 transition-colors duration-200 group-hover:text-ink">
                  READ IT
                  <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>
    </>
  );
}
