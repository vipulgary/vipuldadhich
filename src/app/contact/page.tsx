import type { Metadata } from "next";
import { ContactPanel } from "@/components/contact-panel";
import { breadcrumbs, personId, StructuredData, websiteId } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { advisory } from "@/lib/content";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

const description =
  "Send a message to Vipul Dadhich in Dubai about CTO, CEO or CIO roles, AI architecture, trading systems, commerce projects, due diligence or speaking.";

export const metadata: Metadata = pageMetadata({
  title: "Contact: CTO Roles, Projects & Speaking",
  description,
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Vipul Dadhich",
          description,
          url: absoluteUrl("/contact/"),
          isPartOf: { "@id": websiteId },
          mainEntity: { "@id": personId },
        }}
      />
      <StructuredData
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
        ])}
      />
      <SiteHeader />
      <main id="main" className="border-b border-line">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 lg:py-20">
          <h1 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            Send Vipul a message
          </h1>
          <p className="mb-10 mt-5 text-base leading-8 text-ink-soft">{advisory.availability}</p>
          <ContactPanel />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
