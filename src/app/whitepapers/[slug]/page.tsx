import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { breadcrumbs, personId, StructuredData } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { caseStudies } from "@/lib/case-studies";
import { absoluteUrl, shareImage, sitePath } from "@/lib/seo";
import { whitepapers } from "@/lib/whitepapers";

type Props = {
  params: Promise<{ slug: string }>;
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function generateStaticParams() {
  return whitepapers.map((paper) => ({ slug: paper.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const paper = whitepapers.find((item) => item.slug === slug);
  if (!paper) return { title: "Whitepaper" };

  const path = `/whitepapers/${paper.slug}/`;
  const title = `${paper.title}: ${paper.subtitle}`;
  return {
    title,
    description: paper.abstract,
    keywords: paper.tags,
    alternates: { canonical: sitePath(path) },
    openGraph: {
      images: [shareImage],
      type: "article",
      title,
      description: paper.abstract,
      url: absoluteUrl(path),
      publishedTime: paper.published,
      authors: ["Vipul Dadhich"],
      tags: paper.tags,
    },
    twitter: {
      images: [shareImage.url],
      card: "summary_large_image",
      title,
      description: paper.abstract,
    },
  };
}

export default async function WhitepaperPage({ params }: Props) {
  const { slug } = await params;
  const paper = whitepapers.find((item) => item.slug === slug);
  if (!paper) notFound();

  const path = `/whitepapers/${paper.slug}/`;
  const related = caseStudies.filter((study) =>
    paper.relatedCaseStudies.includes(study.slug),
  );
  const others = whitepapers.filter((item) => item.slug !== paper.slug).slice(0, 3);

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: `${paper.title}: ${paper.subtitle}`,
          description: paper.abstract,
          url: absoluteUrl(path),
          mainEntityOfPage: absoluteUrl(path),
          datePublished: paper.published,
          dateModified: paper.published,
          inLanguage: "en",
          keywords: paper.tags.join(", "),
          timeRequired: `PT${paper.readingMinutes}M`,
          author: { "@id": personId, "@type": "Person", name: "Vipul Dadhich" },
          publisher: { "@id": personId },
          image: absoluteUrl("/opengraph-image.png"),
        }}
      />
      <StructuredData
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Whitepapers", path: "/whitepapers/" },
          { name: paper.title, path },
        ])}
      />
      <SiteHeader />
      <main id="main" className="border-b border-line">
        <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 lg:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/whitepapers/" className="text-cyan hover:underline">
              Whitepapers
            </Link>
          </nav>
          <p className="mt-8 text-[11px] uppercase tracking-[0.2em] text-amber">
            Whitepaper · {paper.readingMinutes} min read
          </p>
          <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            {paper.title}
          </h1>
          <p className="mt-4 text-xl leading-8 text-ink-soft">{paper.subtitle}</p>
          <p className="mt-5 text-sm text-muted">
            By Vipul Dadhich · Published{" "}
            <time dateTime={paper.published}>
              {dateFormat.format(new Date(paper.published))}
            </time>
          </p>

          <div className="mt-8 rounded-3xl border border-line bg-card p-6 sm:p-8">
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Abstract</p>
            <p className="mt-3 text-base leading-8 text-ink-soft">{paper.abstract}</p>
          </div>

          {paper.sections.map((section, index) => (
            <section key={section.heading} className="mt-12">
              <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
                <span className="mr-3 font-mono text-sm text-cyan">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="mt-4 text-base leading-8 text-ink-soft">
                  {paragraph}
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-5 space-y-3">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-base leading-7 text-ink-soft">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <section className="mt-14 rounded-3xl border border-amber/40 bg-elevated p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-ink">Key takeaways</h2>
            <ol className="mt-4 space-y-3">
              {paper.takeaways.map((item, index) => (
                <li key={item} className="flex gap-3 text-base leading-7 text-ink">
                  <span className="font-mono text-sm text-cyan">{index + 1}.</span>
                  {item}
                </li>
              ))}
            </ol>
          </section>

          {related.length > 0 ? (
            <section className="mt-12">
              <h2 className="font-serif text-2xl text-ink">Case studies behind this paper</h2>
              <ul className="mt-4 space-y-2">
                {related.map((study) => (
                  <li key={study.slug}>
                    <Link
                      href={`/case-studies/${study.slug}/`}
                      className="text-cyan hover:underline"
                    >
                      {study.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="mt-12 border-t border-line pt-8">
            <h2 className="text-[11px] uppercase tracking-[0.2em] text-muted">
              More whitepapers
            </h2>
            <ul className="mt-4 space-y-2">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/whitepapers/${item.slug}/`}
                    className="text-ink-soft hover:text-ink"
                  >
                    {item.title} <span className="text-cyan">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/#contact"
              className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-ink px-5 text-sm font-medium text-bg"
            >
              Discuss this topic with Vipul
            </Link>
          </section>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
