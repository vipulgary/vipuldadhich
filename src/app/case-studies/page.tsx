import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudies } from "@/components/case-studies";
import { breadcrumbs, personId, StructuredData } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { caseStudies } from "@/lib/case-studies";
import { newestFirst } from "@/lib/dates";
import { absoluteUrl, shareImage, sitePath } from "@/lib/seo";

const description =
  `${caseStudies.length} enterprise case studies by Vipul Dadhich: payment gateway integrations, website performance engineering, Kafka streaming, Redis and Memcached caching, CockroachDB, MySQL hot-path tuning, HP Parts Store on Adobe Commerce, Salesforce Financial Services Cloud, NEJM subscriptions, FedEx Cross Border to 255 countries, Oracle NetSuite Bridge, ANSI EDI for Walmart and Nordstrom, SheaMoisture (Unilever), JB Hi-Fi on Shopify, Electronic Arts, and more.`;

export const metadata: Metadata = {
  title: "Case Studies — Commerce, Payments, Performance, Kafka, Redis & CockroachDB",
  description,
  alternates: { canonical: sitePath("/case-studies/") },
  openGraph: {
    images: [shareImage],
    title: "Case Studies | Vipul Dadhich",
    description,
    url: absoluteUrl("/case-studies/"),
    type: "website",
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Case Studies — Vipul Dadhich",
          description,
          url: absoluteUrl("/case-studies/"),
          author: { "@id": personId },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: newestFirst(caseStudies).map((study, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: absoluteUrl(`/case-studies/${study.slug}/`),
              name: study.title,
            })),
          },
        }}
      />
      <StructuredData
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies/" },
        ])}
      />
      <SiteHeader />
      <main id="main">
        <div className="border-b border-line">
          <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
            <Link href="/" className="text-sm text-cyan hover:underline">
              ← Back to profile
            </Link>
          </div>
        </div>
        <CaseStudies variant="all" />
      </main>
      <SiteFooter />
    </>
  );
}
