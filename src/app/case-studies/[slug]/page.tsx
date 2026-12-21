import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { caseStudies, site } from "@/lib/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) {
    return { title: `Case Study | ${site.name}` };
  }

  return {
    title: `${study.title} | ${site.name}`,
    description: study.summary,
    alternates: {
      canonical:
        process.env.GITHUB_PAGES === "true"
          ? `/vipuldadhich/case-studies/${study.slug}/`
          : `/case-studies/${study.slug}/`,
    },
    openGraph: {
      title: `${study.title} | ${site.name}`,
      description: study.summary,
      url:
        process.env.GITHUB_PAGES === "true"
          ? `/vipuldadhich/case-studies/${study.slug}/`
          : `/case-studies/${study.slug}/`,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main" className="border-b border-line">
        <article className="mx-auto max-w-4xl px-5 py-14 sm:px-8 lg:py-20">
          <Link href="/case-studies/" className="text-sm text-cyan hover:underline">
            All case studies
          </Link>
          <p className="mt-8 text-[11px] uppercase tracking-[0.2em] text-amber">
            {study.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            {study.title}
          </h1>
          <p className="mt-4 text-sm text-muted">{study.period}</p>
          <p className="mt-6 text-lg leading-8 text-ink-soft">{study.summary}</p>

          <section className="mt-12">
            <h2 className="font-serif text-2xl text-ink">Challenge</h2>
            <p className="mt-4 text-base leading-8 text-muted">{study.challenge}</p>
          </section>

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

          <section className="mt-10">
            <h2 className="font-serif text-2xl text-ink">Outcomes</h2>
            <ul className="mt-4 space-y-3">
              {study.outcomes.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-7 text-ink-soft">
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
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
