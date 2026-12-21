import { site } from "@/lib/content";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    email: site.email,
    jobTitle: "Fintech & Crypto CTO",
    description: site.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    homeLocation: {
      "@type": "Place",
      name: site.location,
    },
    sameAs: [site.linkedin],
    knowsAbout: [
      "Fintech",
      "Cryptocurrency trading systems",
      "Quantitative trading infrastructure",
      "OEMS architecture",
      "Artificial intelligence systems",
      "Payment gateways",
      "Enterprise ERP",
      "Multi-cloud DevOps and SRE",
      "Engineering leadership",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
