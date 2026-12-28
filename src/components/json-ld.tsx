import { certifications, site } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const personId = `${absoluteUrl("/")}#person`;
export const websiteId = `${absoluteUrl("/")}#website`;

const author = { "@type": "Person", "@id": personId, name: site.name, url: absoluteUrl("/") };

export function article(input: {
  type: "Article" | "TechArticle" | "BlogPosting";
  headline: string;
  description: string;
  path: string;
  published: string;
  modified?: string;
  section: string;
  keywords: string[];
  extra?: Record<string, unknown>;
}) {
  const url = absoluteUrl(input.path);
  return {
    "@context": "https://schema.org",
    "@type": input.type,
    "@id": `${url}#article`,
    headline: input.headline,
    description: input.description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    isPartOf: { "@id": websiteId },
    datePublished: input.published,
    dateModified: input.modified ?? input.published,
    inLanguage: "en",
    articleSection: input.section,
    keywords: input.keywords.join(", "),
    image: absoluteUrl("/opengraph-image.png"),
    author,
    publisher: author,
    ...input.extra,
  };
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
        jobTitle: site.headline,
        description: site.description,
        mainEntityOfPage: absoluteUrl("/about/"),
        worksFor: [
          { "@type": "Organization", name: "ZentoEra Technology" },
          { "@type": "Organization", name: "Prompts Company" },
        ],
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
          "Forward Deployed Engineer coordination",
          "LangChain",
          "LangGraph",
          "Python",
          "Rust",
          "Arduino Uno",
          "Raspberry Pi",
          "High-fidelity low-latency architectures",
          "Production-grade financial applications",
          "Standard operating procedures",
          "Business strategy",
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
          "OEMS architecture",
          "Travel Rule compliance",
          "VASP obligations",
          "Artificial intelligence systems",
          "AI agent architecture",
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
          "Terraform",
          "Engineering leadership",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: absoluteUrl("/"),
        name: site.name,
        alternateName: `${site.name} — ${site.headline}`,
        description: site.metaDescription,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
    ],
  };

  return <StructuredData data={data} />;
}
