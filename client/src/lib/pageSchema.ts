import type { ServicePageData } from "@/data/servicePages";

export const BASE_URL = "https://www.wdgvideography.com";

/** Structured data (Service + FAQ + breadcrumbs) for any page that sells one service. */
export function pageSchema(p: {
  slug: string; name: string; serviceType: string; description: string; image: string;
  areaServed: string[]; packages: ServicePageData["packages"]; faqs: ServicePageData["faqs"];
  /** Page this one sits under, e.g. Website Design. */
  parent?: { name: string; slug: string };
}) {
  const url = `${BASE_URL}/${p.slug}`;
  const crumbs = [{ name: "Home", item: `${BASE_URL}/` }, ...(p.parent ? [{ name: p.parent.name, item: `${BASE_URL}/${p.parent.slug}` }] : []), { name: p.name, item: url }];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: p.name,
        serviceType: p.serviceType,
        description: p.description,
        url,
        image: `${BASE_URL}${p.image}`,
        areaServed: p.areaServed,
        provider: { "@type": "LocalBusiness", name: "WDG Videography", url: BASE_URL, telephone: "+447584065559" },
        offers: p.packages.map((k) => ({ "@type": "Offer", name: k.name, description: k.features.join(", ") })),
      },
      { "@type": "FAQPage", mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })) },
    ],
  };
}
