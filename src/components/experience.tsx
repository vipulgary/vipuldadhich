"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { caseStudies } from "@/lib/case-studies";
import { earlyCareer, filters, roles, type FilterId } from "@/lib/content";

function matches(categories: readonly string[], filter: FilterId) {
  return filter === "all" || categories.includes(filter);
}

export function Experience() {
  const [filter, setFilter] = useState<FilterId>("all");

  const visibleRoles = useMemo(
    () => roles.filter((role) => matches(role.categories, filter)),
    [filter],
  );
  const visibleStudies = useMemo(
    () => caseStudies.filter((study) => matches(study.categories, filter)),
    [filter],
  );
  const showEarlyCareer = filter === "all" || filter === "enterprise-commerce";

  return (
    <section id="experience" className="scroll-mt-28 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <p className="text-[11px] uppercase tracking-[0.2em] text-amber">
          Experience & architecture
        </p>
        <h2 className="mt-3 max-w-2xl font-serif text-3xl tracking-tight text-ink sm:text-4xl">
          Leadership, commerce, ERP, and trading systems
        </h2>
        <div
          className="mt-6 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Experience filters"
        >
          {filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item.id)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  active
                    ? "border-ink bg-ink text-bg"
                    : "border-line bg-card text-ink-soft hover:border-line-strong hover:text-ink"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {visibleRoles.length > 0 ? (
          <div className="mt-12 space-y-4">
            {visibleRoles.map((role) => (
              <article
                key={role.id}
                className="rounded-3xl border border-line bg-card p-6 sm:p-7"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-serif text-2xl tracking-tight text-ink">
                      {role.org}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-cyan">{role.title}</p>
                  </div>
                  <div className="text-sm text-muted sm:text-right">
                    <p>{role.period}</p>
                    <p className="mt-1">{role.place}</p>
                  </div>
                </div>
                <p className="mt-5 max-w-4xl text-sm leading-7 text-ink-soft sm:text-base">
                  {role.summary}
                </p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {role.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-2 text-sm leading-6 text-muted"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        ) : null}

        {showEarlyCareer ? (
          <div className="mt-12">
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
              Earlier career · 2007 – 2011
            </p>
            <ol className="mt-5 grid gap-4 md:grid-cols-2">
              {earlyCareer.map((item) => (
                <li
                  key={item.org}
                  className="rounded-2xl border border-line bg-elevated p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-medium text-ink">{item.org}</p>
                    <p className="text-xs text-muted">{item.period}</p>
                  </div>
                  <p className="mt-1 text-sm text-cyan">
                    {item.title} · {item.place}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-muted">{item.summary}</p>
                </li>
              ))}
            </ol>
          </div>
        ) : null}

        {visibleStudies.length > 0 ? (
          <div className="mt-12">
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
              Related case studies
            </p>
            <ul className="mt-5 grid gap-x-8 gap-y-3 md:grid-cols-2">
              {visibleStudies.map((study) => (
                <li key={study.slug}>
                  <Link
                    href={`/case-studies/${study.slug}/`}
                    className="group flex items-baseline justify-between gap-4 border-b border-line pb-3 text-sm text-ink-soft hover:text-ink"
                  >
                    <span>{study.title}</span>
                    <span className="shrink-0 text-cyan transition group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
