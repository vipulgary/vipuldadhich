import { site } from "@/lib/content";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    email: site.email,
    jobTitle: "Senior Solution Architect and Fintech & Crypto CTO",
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
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Rajasthan University",
    },
    sameAs: [site.linkedin],
    knowsAbout: [
      "Adobe Commerce",
      "Magento",
      "Salesforce",
      "SAP S/4HANA",
      "Oracle NetSuite",
      "Microsoft Dynamics 365",
      "ANSI EDI",
      "Shopify",
      "Fintech",
      "Cryptocurrency trading systems",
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
