import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbs, personId, StructuredData, websiteId } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { questions } from "@/lib/about";
import { languages, site } from "@/lib/content";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

const description =
  "Who is Vipul Dadhich? A Dubai-based CTO, serial entrepreneur and AI architect. Short answers on his roles, crypto and AI work, results and availability.";

export const metadata: Metadata = pageMetadata({
  title: "About: Dubai CTO & AI Architect",
  description,
  path: "/about/",
});

const facts = [
  ["Based in", site.location],
  ["Current roles", "Founding Member & CTO, ZentoEra Technology; Founder & AI Architect, Prompts Company"],
  ["Experience", "15+ years of engineering leadership, including 10 years in the USA"],
  ["Focus", "AI architecture, crypto and trading systems, enterprise commerce"],
  ["Languages", languages.map((language) => language.name).join(", ")],
];

export default function AboutPage() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": ["AboutPage", "FAQPage"],
          name: "About Vipul Dadhich",
          description,
          url: absoluteUrl("/about/"),
          dateModified: site.updated,
          isPartOf: { "@id": websiteId },
          about: { "@id": personId },
          mainEntity: questions.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: [item.answer, ...(item.points ?? [])].join(" "),
            },
          })),
        }}
      />
      <StructuredData
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "About", path: "/about/" },
        ])}
      />
      <SiteHeader />
      <main id="main" className="border-b border-line">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 lg:py-20">
          <h1 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            About Vipul Dadhich
          </h1>
          <dl className="mt-10 divide-y divide-line rounded-3xl border border-line bg-card px-6 sm:px-8">
            {facts.map(([label, value]) => (
              <div key={label} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="text-sm leading-6 text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          {questions.map((item) => (
            <section key={item.question} className="mt-12">
              <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">{item.question}</h2>
              <p className="mt-4 text-base leading-8 text-ink-soft">{item.answer}</p>
              {item.points ? (
                <ul className="mt-5 space-y-3">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-base leading-7 text-ink-soft">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                      {point}
                    </li>
                  ))}
                </ul>
              ) : null}
              {item.links ? (
                <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
                  {item.links.map((link) => (
                    <Link key={link.path} href={link.path} className="text-cyan hover:underline">
                      {link.label} →
                    </Link>
                  ))}
                </p>
              ) : null}
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
