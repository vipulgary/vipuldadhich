"use client";

import { useMemo, useState } from "react";
import {
  filters,
  projects,
  roles,
  type FilterId,
} from "@/lib/content";

function matches(categories: readonly string[], filter: FilterId) {
  return filter === "all" || categories.includes(filter);
}

export function Experience() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [openProject, setOpenProject] = useState<string | null>(null);

  const visibleRoles = useMemo(
    () => roles.filter((role) => matches(role.categories, filter)),
    [filter],
  );
  const visibleProjects = useMemo(
    () => projects.filter((project) => matches(project.categories, filter)),
    [filter],
  );

  return (
    <section id="experience" className="scroll-mt-28 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <p className="text-[11px] uppercase tracking-[0.2em] text-amber">
          Experience & architecture
        </p>
        <h2 className="mt-3 max-w-2xl font-serif text-3xl tracking-tight text-ink sm:text-4xl">
          Leadership, platforms, and trading systems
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

        {visibleProjects.length > 0 ? (
          <div className="mt-12">
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
              Flagship enterprise projects
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {visibleProjects.map((project) => {
                const expanded = openProject === project.id;
                return (
                  <article
                    key={project.id}
                    className="rounded-3xl border border-line bg-elevated p-6"
                  >
                    <h3 className="font-serif text-xl leading-snug tracking-tight text-ink">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{project.summary}</p>
                    {expanded ? (
                      <p className="mt-3 text-sm leading-7 text-ink-soft">{project.detail}</p>
                    ) : null}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="mt-5 text-sm font-medium text-cyan hover:underline"
                      aria-expanded={expanded}
                      onClick={() =>
                        setOpenProject((current) =>
                          current === project.id ? null : project.id,
                        )
                      }
                    >
                      {expanded ? "Hide details" : "View details"}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        ) : null}

        {visibleRoles.length === 0 && visibleProjects.length === 0 ? (
          <p className="mt-10 text-sm text-muted">No items in this category.</p>
        ) : null}
      </div>
    </section>
  );
}
