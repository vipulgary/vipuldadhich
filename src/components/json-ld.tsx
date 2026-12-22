import { certifications, site } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export const personId = `${absoluteUrl("/")}#person`;

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        url: absoluteUrl("/"),
        email: `mailto:${site.email}`,
        image: absoluteUrl("/opengraph-image.png"),
        jobTitle: "Serial Entrepreneur · C-Suite (CEO, CTO, CIO)",
        description: site.description,
        worksFor: { "@type": "Organization", name: "ZentoEra Technology" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dubai",
          addressCountry: "AE",
        },
        homeLocation: { "@type": "Place", name: site.location },
        ...(certifications.length > 0 && {
          hasCredential: certifications.map((item) => ({
            "@type": "EducationalOccupationalCredential",
            name: item.name,
            recognizedBy: { "@type": "Organization", name: item.issuer },
          })),
        }),
        knowsLanguage: ["English", "Hindi"],
        sameAs: [site.linkedin, site.github],
        hasOccupation: [
          ...["Chief Executive Officer", "Chief Technology Officer", "Chief Information Officer"].map(
            (name) => ({
              "@type": "Occupation",
              name,
              occupationLocation: { "@type": "City", name: "Dubai" },
            }),
          ),
          { "@type": "Occupation", name: "Serial Entrepreneur" },
        ],
        knowsAbout: [
          "Market intelligence",
          "Crypto",
          "Trading systems",
          "Quantitative development",
          "Algorithmic trading",
          "Auto-execution tools",
          "Funding-rate arbitrage strategy",
          "Blockchain analysis",
          "Digital asset custody",
          "AI architecture",
          "Gap analysis",
          "Business continuity",
          "Low-latency delivery networks",
          "High-frequency execution",
          "Adobe Commerce",
          "Magento 2",
          "Shopify",
          "Shopify Hydrogen",
          "BigCommerce",
          "Salesforce Financial Services Cloud",
          "Salesforce Service Cloud",
          "SAP S/4HANA",
          "Oracle NetSuite",
          "Microsoft Dynamics 365",
          "ANSI EDI",
          "MuleSoft",
          "Subscription billing",
          "Payment gateways",
          "Cross-border logistics",
          "Fintech",
          "Cryptocurrency trading systems",
          "Market intelligence",
          "OEMS architecture",
          "Artificial intelligence systems",
          "Agentic workflows",
          "Large language model applications",
          "Prompt engineering",
          "Retrieval-augmented generation",
          "Multimodal AI pipelines",
          "AI grounding and hallucination detection",
          "Workflow automation with n8n",
          "Pine Script",
          "Google Tag Manager",
          "Adobe Analytics",
          "AWS",
          "Google Cloud Platform",
          "Multi-cloud DevOps and SRE",
          "Engineering leadership",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${absoluteUrl("/")}#website`,
        url: absoluteUrl("/"),
        name: `${site.name} — Serial Entrepreneur, CEO, CTO & CIO`,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
    ],
  };

  return <StructuredData data={data} />;
}
