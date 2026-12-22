import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbs, personId, StructuredData, websiteId } from "@/components/json-ld";
import { ProjectsExplorer } from "@/components/projects-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { additionalEngagements, projects } from "@/lib/projects";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

const description =
  "Projects undertaken by Vipul Dadhich: JB Hi-Fi, FXR Racing, Grassroots Coop and Verlo on Shopify and Hydrogen; Oracle NetSuite Bridge; ANSI EDI for RadioShack, Walmart and Nordstrom; FedEx Cross Border; Conn's POS; Ritz Camera; HP Parts Store; NEJM; Electronic Arts; trading and AI systems; Travel Rule compliance engines; Terraform zero-downtime infrastructure; hiring plans and company operating-system blueprints.";

export const metadata: Metadata = pageMetadata({
  title: "Projects: Commerce, ERP, Trading & AI",
  description:
    "Named projects by Vipul Dadhich: Shopify, Adobe Commerce, NetSuite and EDI builds, crypto trading and AI agent systems, Travel Rule compliance and Terraform.",
  path: "/projects/",
});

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
          isPartOf: { "@id": websiteId },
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
                ...(project.caseStudy
                  ? {
                      subjectOf: {
                        "@id": `${absoluteUrl(`/case-studies/${project.caseStudy}/`)}#article`,
                      },
                    }
                  : {}),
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
            Commerce, trading, compliance, cloud, and leadership projects
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-ink-soft">
            A working record from 2007 to today — Shopify Online Store 2.0 and Hydrogen,
            BigCommerce and Magento builds, Oracle NetSuite SuiteApps, EDI and POS
            integrations, native apps and devices, healthcare EDI, streaming media,
            AI-driven trading systems, compliance engines, Terraform infrastructure, and
            organization building. Each project is labelled by size: small (a tool or
            automation), medium (a feature or integration), or large (a platform or programme).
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
