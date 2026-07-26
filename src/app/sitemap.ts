import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { caseStudies, posts } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.domain;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, priority: 1 },
    { url: `${base}/products`, lastModified: now, priority: 0.9 },
    { url: `${base}/for-business`, lastModified: now, priority: 0.9 },
    { url: `${base}/services`, lastModified: now, priority: 0.9 },
    { url: `${base}/discover`, lastModified: now, priority: 0.8 },
    { url: `${base}/work`, lastModified: now, priority: 0.8 },
    { url: `${base}/lab`, lastModified: now, priority: 0.7 },
    { url: `${base}/pricing`, lastModified: now, priority: 0.8 },
    { url: `${base}/about`, lastModified: now, priority: 0.7 },
    { url: `${base}/contact`, lastModified: now, priority: 0.9 },
    { url: `${base}/blog`, lastModified: now, priority: 0.6 },
  ];

  const workRoutes: MetadataRoute.Sitemap = caseStudies.map((cs) => ({
    url: `${base}/work/${cs.slug}`,
    lastModified: now,
    priority: 0.6,
  }));

  const blogRoutes: MetadataRoute.Sitemap = posts
    .filter((p) => !p.draft)
    .map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      priority: 0.6,
    }));

  return [...staticRoutes, ...workRoutes, ...blogRoutes];
}
