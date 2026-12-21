import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbs, personId, StructuredData } from "@/components/json-ld";
import { ProjectsExplorer } from "@/components/projects-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { additionalEngagements, projects } from "@/lib/projects";
import { absoluteUrl, shareImage, sitePath } from "@/lib/seo";

const description =
  "Projects undertaken by Vipul Dadhich: JB Hi-Fi, FXR Racing, Grassroots Coop and Verlo on Shopify and Hydrogen; Oracle NetSuite Bridge; ANSI EDI for RadioShack, Walmart and Nordstrom; FedEx Cross Border; Conn's POS; Ritz Camera; HP Parts Store; NEJM; Electronic Arts; trading and AI systems.";

export const metadata: Metadata = {
  title: "Projects Undertaken — Shopify, BigCommerce, Magento, ERP, EDI, Mobile & AI",
  description,
  alternates: { canonical: sitePath("/projects/") },
  openGraph: {
    images: [shareImage],
    title: "Projects Undertaken | Vipul Dadhich",
    description,
    url: absoluteUrl("/projects/"),
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Projects Undertaken — Vipul Dadhich",
          description,
          url: absoluteUrl("/projects/"),
          author: { "@id": personId },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: projects.length,
            itemListElement: projects.map((project, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "CreativeWork",
                name: project.name,
                description: project.summary,
                keywords: project.stack.join(", "),
                creator: { "@id": personId },
                ...(project.url ? { url: project.url } : {}),
              },
            })),
          },
        }}
      />
      <StructuredData
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects/" },
        ])}
      />
      <SiteHeader />
      <main id="main" className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
          <Link href="/" className="text-sm text-cyan hover:underline">
            ← Back to profile
          </Link>
          <p className="mt-8 text-[11px] uppercase tracking-[0.2em] text-amber">
            Projects undertaken · {projects.length + additionalEngagements.length}+ named of
            1,200+ delivered
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            Commerce, ERP, CRM, mobile, healthcare, media, and trading projects
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-ink-soft">
            A working record from 2007 to today — Shopify Online Store 2.0 and Hydrogen,
            BigCommerce and Magento builds, Oracle NetSuite SuiteApps, EDI and POS
            integrations, native apps and devices, healthcare EDI, streaming media, and
            AI-driven trading systems.
          </p>
          <div className="mt-10">
            <ProjectsExplorer />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
