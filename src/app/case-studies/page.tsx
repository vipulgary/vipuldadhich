import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudies } from "@/components/case-studies";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: `Case Studies | ${site.name}`,
  description:
    "Enterprise case studies by Vipul Dadhich covering HP Parts Store, NEJM subscription billing, Electronic Arts Help Portal, ANSI EDI, Oracle NetSuite, FTS omnichannel commerce, and exchange integrations.",
  alternates: {
    canonical:
      process.env.GITHUB_PAGES === "true"
        ? "/vipuldadhich/case-studies/"
        : "/case-studies/",
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-line">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
            <Link href="/" className="text-sm text-cyan hover:underline">
              Back to profile
            </Link>
          </div>
        </div>
        <CaseStudies />
      </main>
      <SiteFooter />
    </>
  );
}
