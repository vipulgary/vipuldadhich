import type { Metadata } from "next";
import Link from "next/link";
import { CommunityDirectory } from "@/components/community/community-directory";
import { CommunityHero } from "@/components/community/community-hero";
import { CommunityProject } from "@/components/community/community-project";
import { GrowingSection } from "@/components/community/growing-section";
import { SafetyNote } from "@/components/community/safety-note";
import { StartHere } from "@/components/community/start-here";
import { SuggestCommunity } from "@/components/community/suggest-community";
import { breadcrumbs, personId, StructuredData, websiteId } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { communities, communityProject } from "@/lib/community";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

const description =
  "A curated, verified map of AI and blockchain engineering communities: forums, Discords, mailing lists, docs, security research and Dubai meetups.";

export const metadata: Metadata = pageMetadata({
  title: "AI & Blockchain Engineering Communities",
  description,
  path: "/community/",
  keywords: [
    "AI engineering communities",
    "blockchain developer communities",
    "crypto security research",
    "Travel Rule working groups",
    "Dubai AI meetups",
    "Dubai blockchain meetups",
  ],
});

export default function CommunityPage() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${absoluteUrl("/community/")}#collection`,
          name: "AI & Blockchain Engineering Communities",
          description,
          url: absoluteUrl("/community/"),
          dateModified: communityProject.updated,
          isPartOf: { "@id": websiteId },
          author: { "@id": personId },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: communities.length,
            itemListElement: communities.map((entry, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: entry.name,
              url: entry.links[0].url,
            })),
          },
        }}
      />
      <StructuredData
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Community", path: "/community/" },
        ])}
      />
      <SiteHeader />
      <main id="main" className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
          <Link href="/" className="text-sm text-cyan hover:underline">
            ← Back to profile
          </Link>
          <div className="mt-8">
            <CommunityHero />
          </div>

          <CommunityProject />

          <StartHere />

          <section aria-labelledby="directory" className="mt-20">
            <p className="text-[11px] uppercase tracking-[0.2em] text-amber">Directory</p>
            <h2 id="directory" className="mt-3 font-serif text-3xl tracking-tight text-ink">
              Browse by category
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-ink-soft">
              Filter by category or by focus: technical communities are where engineers discuss
              and build; news sources are for staying current.
            </p>
            <div className="mt-8">
              <CommunityDirectory />
            </div>
          </section>

          <SafetyNote />
          <SuggestCommunity />
          <GrowingSection />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
