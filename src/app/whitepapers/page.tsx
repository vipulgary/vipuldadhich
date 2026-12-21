import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbs, personId, StructuredData } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhitepaperCard } from "@/components/whitepapers";
import { newestFirst } from "@/lib/dates";
import { absoluteUrl, shareImage, sitePath } from "@/lib/seo";
import { whitepapers } from "@/lib/whitepapers";

const description =
  "Whitepapers by Vipul Dadhich on automation market intelligence, compliance by design for digital-asset transfers, append-only ledgers, the company operating system, ERP-connected commerce, zero-downtime re-platforming, headless commerce performance, subscription commerce, and AI-accelerated engineering organizations.";

export const metadata: Metadata = {
  title: "Whitepapers — Automation Market Intelligence, ERP Commerce & AI",
  description,
  alternates: { canonical: sitePath("/whitepapers/") },
  openGraph: {
    images: [shareImage],
    title: "Whitepapers | Vipul Dadhich",
    description,
    url: absoluteUrl("/whitepapers/"),
    type: "website",
  },
};

export default function WhitepapersPage() {
  const [lead, ...rest] = whitepapers;
  const others = newestFirst(rest);

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Whitepapers — Vipul Dadhich",
          description,
          url: absoluteUrl("/whitepapers/"),
          author: { "@id": personId },
          blogPost: whitepapers.map((paper) => ({
            "@type": "BlogPosting",
            headline: paper.title,
            description: paper.abstract,
            url: absoluteUrl(`/whitepapers/${paper.slug}/`),
            datePublished: paper.published,
            author: { "@id": personId },
          })),
        }}
      />
      <StructuredData
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Whitepapers", path: "/whitepapers/" },
        ])}
      />
      <SiteHeader />
      <main id="main" className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
          <Link href="/" className="text-sm text-cyan hover:underline">
            ← Back to profile
          </Link>
          <p className="mt-8 text-[11px] uppercase tracking-[0.2em] text-amber">
            Whitepapers & insights · {whitepapers.length} papers
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            Practitioner whitepapers on markets, commerce, ERP, and AI
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-ink-soft">
            Architecture lessons from trading connectivity, Adobe Commerce and Shopify
            programs, NetSuite and EDI integrations, subscriptions, and 0→1 engineering
            organizations. Subscribe through the{" "}
            <a href={sitePath("/feed.xml")} className="text-cyan hover:underline">
              RSS feed
            </a>
            .
          </p>

          <div className="mt-10">
            <WhitepaperCard paper={lead} lead />
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {others.map((paper) => (
              <WhitepaperCard key={paper.slug} paper={paper} />
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
