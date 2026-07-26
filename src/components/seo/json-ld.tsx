import { siteConfig } from "@/lib/site";
import { services, products } from "@/lib/data";

/**
 * Organization + ProfessionalService JSON-LD (brief §11).
 * Only facts visible on the page. No FAQPage markup — Google retired
 * FAQ rich results in May 2026.
 */
export function JsonLd() {
  const realSocials = Object.values(siteConfig.socials).filter(
    (u) => u !== "#",
  );

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.domain,
    email: siteConfig.email,
    description: siteConfig.description,
    founder: siteConfig.founders.map((f) => ({
      "@type": "Person",
      name: f.name,
      jobTitle: f.role,
      sameAs: [f.linkedin, f.github],
    })),
    ...(realSocials.length > 0 && { sameAs: realSocials }),
  };

  const professionalService = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: siteConfig.domain,
    description: siteConfig.description,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Marketing Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title },
      })),
    },
  };

  const productSchemas = products.map((p) => ({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: p.name,
    applicationCategory: "BusinessApplication",
    description: p.description,
    url: `${siteConfig.domain}/products#${p.slug}`,
    offers: { "@type": "Offer", availability: "https://schema.org/PreOrder" },
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(professionalService),
        }}
      />
      {productSchemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
