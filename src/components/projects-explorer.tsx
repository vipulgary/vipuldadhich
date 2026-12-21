"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/project-card";
import {
  additionalEngagements,
  projectCategories,
  projects,
  type ProjectCategory,
} from "@/lib/projects";

export function ProjectsExplorer() {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => project.categories.includes(filter)),
    [filter],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project filters">
        {projectCategories.map((item) => {
          const active = filter === item.id;
          const count =
            item.id === "all"
              ? projects.length
              : projects.filter((project) =>
                  project.categories.includes(item.id as ProjectCategory),
                ).length;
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
              {item.label} <span className="opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>

      <div className="mt-14">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
          Additional Magento, BigCommerce & Shopify engagements
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {additionalEngagements.map((name) => (
            <span
              key={name}
              className="rounded-full border border-line bg-elevated px-3 py-1.5 text-sm text-ink-soft"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
