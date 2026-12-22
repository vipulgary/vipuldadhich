import Link from "next/link";
import { BrandRow } from "@/components/brand-mark";
import { caseStudies } from "@/lib/case-studies";
import { formatDate, newestFirst } from "@/lib/dates";
import { Reveal } from "@/components/reveal";
import { SizeBadge } from "@/components/size-badge";

export function CaseStudies({ variant = "featured" }: { variant?: "featured" | "all" }) {
  const list =
    variant === "featured"
      ? caseStudies.filter((study) => study.featured)
      : newestFirst(caseStudies);
  const Heading = variant === "all" ? "h1" : "h2";
  const CardHeading = variant === "all" ? "h2" : "h3";

  return (
    <section id="case-studies" className="scroll-mt-28 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber">
            Case studies · {caseStudies.length} programs
          </p>
          <Heading className="mt-3 max-w-3xl font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Commerce, payments, performance, and platform programs
          </Heading>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
            Architecture and outcome write-ups across Adobe Commerce, Shopify, Salesforce,
            Oracle NetSuite, EDI, payment gateways, website performance, low-latency streaming
            with Kafka, Redis and Memcached caching, CockroachDB, MySQL hot paths, and
            exchange connectivity.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((study, index) => (
            <Reveal key={study.slug} delay={(index % 6) * 50}>
              <article className="flex h-full flex-col rounded-3xl border border-line bg-card p-6">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-cyan">
                    {study.eyebrow}
                  </p>
                  <SizeBadge size={study.size} />
                </div>
                {study.brands.length ? (
                  <div className="mt-4">
                    <BrandRow ids={study.brands} />
                  </div>
                ) : null}
                <CardHeading className="mt-3 font-serif text-xl leading-snug tracking-tight text-ink">
                  {study.title}
                </CardHeading>
                <p className="mt-3 flex-1 text-sm leading-7 text-muted">{study.summary}</p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <Link
                    href={`/case-studies/${study.slug}/`}
                    className="text-sm font-medium text-cyan hover:underline"
                    aria-label={`Read case study: ${study.title}`}
                  >
                    Read case study →
                  </Link>
                  <time dateTime={study.published} className="text-xs text-muted">
                    {formatDate(study.published, "short")}
                  </time>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {variant === "featured" ? (
          <Reveal className="mt-10">
            <Link
              href="/case-studies/"
              className="inline-flex h-11 items-center rounded-full border border-line-strong px-5 text-sm font-medium text-ink hover:border-cyan hover:text-cyan"
            >
              View all {caseStudies.length} case studies
            </Link>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
