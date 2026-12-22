"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/project-card";
import {
  additionalEngagements,
  projectCategories,
  projects,
  type ProjectCategory,
} from "@/lib/projects";
import { sizes, type Size } from "@/lib/size";

const chip = (active: boolean) =>
  `rounded-full border px-4 py-2 text-sm transition ${
    active
      ? "border-ink bg-ink text-bg"
      : "border-line bg-card text-ink-soft hover:border-line-strong hover:text-ink"
  }`;

export function ProjectsExplorer() {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const [size, setSize] = useState<Size | "all">("all");
  const inCategory = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => project.categories.includes(filter)),
    [filter],
  );
  const visible = useMemo(
    () => (size === "all" ? inCategory : inCategory.filter((project) => project.size === size)),
    [inCategory, size],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project filters">
        {projectCategories.map((item) => {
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
              aria-selected={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={chip(filter === item.id)}
            >
              {item.label} <span className="opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Project size">
        <span className="mr-1 text-[11px] uppercase tracking-[0.2em] text-muted">Size</span>
        <button
          type="button"
          aria-pressed={size === "all"}
          onClick={() => setSize("all")}
          className={chip(size === "all")}
        >
          Any size <span className="opacity-60">{inCategory.length}</span>
        </button>
        {sizes.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={size === item.id}
            onClick={() => setSize(item.id)}
            className={chip(size === item.id)}
          >
            {item.label} · {item.hint}{" "}
            <span className="opacity-60">
              {inCategory.filter((project) => project.size === item.id).length}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.name} project={project} heading="h2" />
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
