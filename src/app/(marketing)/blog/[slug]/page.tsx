import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { posts } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.domain },
  };

  return (
    <article className="relative overflow-hidden bg-paper pb-24 pt-32 md:pt-44">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <div aria-hidden className="bg-grid-paper absolute inset-x-0 top-0 h-[420px]" />

      <div className="relative mx-auto w-full max-w-[720px] px-6 md:px-8">
        <Reveal>
          <Eyebrow>THE VAKIN BLOG</Eyebrow>
          <h1 className="text-display-lg mt-5">{post.title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <time dateTime={post.date} className="label-mono text-[11px] text-stone-400">
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              }).toUpperCase()}
            </time>
            <span className="label-mono text-[11px] text-stone-400">
              BY {post.author.toUpperCase()}
            </span>
            {post.draft && <Chip variant="sample" className="text-[10px]">SAMPLE DRAFT, REPLACE BEFORE LAUNCH</Chip>}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 space-y-6 text-lg leading-[1.7] text-stone-700">
            {post.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-14 rounded-[16px] bg-paper-warm p-8">
            <p className="text-heading">
              Would rather do this with a team than alone?
            </p>
            <Button href="/contact" className="mt-5">
              Book the 20-minute call
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
