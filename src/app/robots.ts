import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

/** Permissive — including GPTBot/ClaudeBot/PerplexityBot (brief §11). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${siteConfig.domain}/sitemap.xml`,
  };
}
