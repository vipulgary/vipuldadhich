import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandRow } from "@/components/brand-mark";
import { breadcrumbs, personId, StructuredData } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SizeBadge } from "@/components/size-badge";
import { caseStudies } from "@/lib/case-studies";
import { formatDate } from "@/lib/dates";
import { projects } from "@/lib/projects";
import { whitepapers } from "@/lib/whitepapers";
import { absoluteUrl, shareImage, sitePath } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return { title: "Case Study" };

  const path = `/case-studies/${study.slug}/`;
  return {
    title: study.title,
    description: study.summary,
    keywords: study.technologies,
    alternates: { canonical: sitePath(path) },
    openGraph: {
      images: [shareImage],
      type: "article",
      title: study.title,
      description: study.summary,
      url: absoluteUrl(path),
      authors: ["Vipul Dadhich"],
      publishedTime: study.published,
      tags: study.technologies,
    },
    twitter: {
      images: [shareImage.url],
      card: "summary_large_image",
      title: study.title,
      description: study.summary,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = caseStudies.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const relatedProjects = projects.filter((project) => project.caseStudy === study.slug);
  const relatedPapers = whitepapers.filter((paper) =>
    paper.relatedCaseStudies.includes(study.slug),
  );
  const path = `/case-studies/${study.slug}/`;

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: study.title,
          description: study.summary,
          url: absoluteUrl(path),
          mainEntityOfPage: absoluteUrl(path),
          datePublished: study.published,
          dateModified: study.published,
          author: { "@id": personId, "@type": "Person", name: "Vipul Dadhich" },
          publisher: { "@id": personId },
          keywords: study.technologies.join(", "),
          about: study.technologies.map((name) => ({ "@type": "Thing", name })),
        }}
      />
      <StructuredData
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies/" },
          { name: study.title, path },
        ])}
      />
      <SiteHeader />
      <main id="main" className="border-b border-line">
        <article className="mx-auto max-w-4xl px-5 py-14 sm:px-8 lg:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/case-studies/" className="text-cyan hover:underline">
              Case studies
            </Link>
          </nav>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <SizeBadge size={study.size} />
            <p className="text-[11px] uppercase tracking-[0.2em] text-amber">{study.eyebrow}</p>
          </div>
          <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            {study.title}
          </h1>
          <p className="mt-4 text-sm text-muted">
            {study.period} · By Vipul Dadhich ·{" "}
            <span className="whitespace-nowrap">
              Published <time dateTime={study.published}>{formatDate(study.published)}</time>
            </span>
          </p>
          {study.brands.length ? (
            <div className="mt-6 rounded-2xl border border-line bg-card px-5 py-4">
              <BrandRow ids={study.brands} size="md" />
            </div>
          ) : null}
          <p className="mt-6 text-lg leading-8 text-ink-soft">{study.summary}</p>

          <section className="mt-12">
            <h2 className="font-serif text-2xl text-ink">Problem</h2>
            <p className="mt-4 text-base leading-8 text-muted">{study.challenge}</p>
          </section>

          {study.constraints?.length ? (
            <section className="mt-10">
              <h2 className="font-serif text-2xl text-ink">Constraints</h2>
              <ul className="mt-4 space-y-3">
                {study.constraints.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-7 text-ink-soft">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {study.decision ? (
            <section className="mt-10 rounded-3xl border border-amber/40 bg-elevated p-6 sm:p-8">
              <h2 className="font-serif text-2xl text-ink">Decision</h2>
              <p className="mt-4 text-base leading-8 text-ink-soft">{study.decision}</p>
            </section>
          ) : null}

          {study.flow?.length ? (
            <section className="mt-10">
              <h2 className="font-serif text-2xl text-ink">Architecture sketch</h2>
              <p className="mt-2 text-sm text-muted">Simplified, with names removed.</p>
              <ol className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                {study.flow.map((step, i) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className="flex items-center gap-2 rounded-xl border border-line bg-card px-3 py-2 text-sm text-ink">
                      <span className="font-mono text-xs text-cyan">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {step}
                    </span>
                    {i < study.flow!.length - 1 ? (
                      <span className="text-amber" aria-hidden="true">
                        <span className="sm:hidden">↓</span>
                        <span className="hidden sm:inline">→</span>
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <section className="mt-10">
            <h2 className="font-serif text-2xl text-ink">Approach</h2>
            <ul className="mt-4 space-y-3">
              {study.approach.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-7 text-ink-soft">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10 rounded-3xl border border-line bg-card p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-ink">Result</h2>
            <ul className="mt-4 space-y-3">
              {study.outcomes.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-7 text-ink">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="font-serif text-2xl text-ink">Technologies</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {study.technologies.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-line bg-card px-3 py-1.5 text-sm text-ink-soft"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          {study.codeUrl ? (
            <section className="mt-10 rounded-3xl border border-line bg-card p-6">
              <h2 className="font-serif text-2xl text-ink">Open-source template</h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                A sanitised, generic version of this pattern, with no client or environment details.
              </p>
              <a
                href={study.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-cyan hover:underline"
              >
                {study.codeLabel ?? "View on GitHub"} ↗
              </a>
            </section>
          ) : null}

          {relatedProjects.some((project) => project.url) ? (
            <section className="mt-10">
              <h2 className="font-serif text-2xl text-ink">Live properties</h2>
              <ul className="mt-4 space-y-2">
                {relatedProjects
                  .filter((project) => project.url)
                  .map((project) => (
                    <li key={project.name}>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan hover:underline"
                      >
                        {project.name} ↗
                      </a>
                    </li>
                  ))}
              </ul>
            </section>
          ) : null}

          {relatedPapers.length > 0 ? (
            <section className="mt-10">
              <h2 className="font-serif text-2xl text-ink">Related whitepapers</h2>
              <ul className="mt-4 space-y-2">
                {relatedPapers.map((paper) => (
                  <li key={paper.slug}>
                    <Link
                      href={`/whitepapers/${paper.slug}/`}
                      className="text-cyan hover:underline"
                    >
                      {paper.title} — {paper.subtitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href={`/case-studies/${next.slug}/`}
              className="text-sm text-ink-soft hover:text-ink"
            >
              Next case study: <span className="text-cyan">{next.title} →</span>
            </Link>
            <Link
              href="/#contact"
              className="inline-flex h-11 items-center justify-center rounded-full bg-ink px-5 text-sm font-medium text-bg"
            >
              Discuss a similar program
            </Link>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
