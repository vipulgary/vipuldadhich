import Link from "next/link";
import { caseStudies, selectedProjects } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export function CaseStudies() {
  return (
    <section id="case-studies" className="scroll-mt-28 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber">Case studies</p>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Enterprise commerce, ERP, and platform programs
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
            Highlighted delivery from the resume, written as architecture and outcome
            case studies for Adobe Commerce, Salesforce, SAP, Oracle NetSuite, EDI,
            subscriptions, and exchange connectivity.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {caseStudies.map((study, index) => (
            <Reveal key={study.slug} delay={index * 50}>
              <article className="flex h-full flex-col rounded-3xl border border-line bg-card p-6">
                <p className="text-[11px] uppercase tracking-[0.16em] text-cyan">
                  {study.eyebrow}
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-snug tracking-tight text-ink">
                  {study.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-muted">{study.summary}</p>
                <Link
                  href={`/case-studies/${study.slug}/`}
                  className="mt-5 text-sm font-medium text-cyan hover:underline"
                >
                  Read case study
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
            Selected engagements
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {selectedProjects.map((project) => (
              <span
                key={project}
                className="rounded-full border border-line bg-elevated px-3 py-1.5 text-sm text-ink-soft"
              >
                {project}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
