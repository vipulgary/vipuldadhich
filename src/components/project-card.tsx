import Link from "next/link";
import { BrandRow } from "@/components/brand-mark";
import { SizeBadge } from "@/components/size-badge";
import type { Project } from "@/lib/projects";

export function ProjectCard({
  project,
  heading: Heading = "h3",
}: {
  project: Project;
  heading?: "h2" | "h3";
}) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-line bg-card p-6">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[11px] uppercase tracking-[0.16em] text-cyan">{project.org}</p>
        <div className="flex shrink-0 items-center gap-2">
          {project.period ? <p className="text-xs text-muted">{project.period}</p> : null}
          <SizeBadge size={project.size} />
        </div>
      </div>
      {project.brands?.length ? (
        <div className="mt-4">
          <BrandRow ids={project.brands} />
        </div>
      ) : null}
      <Heading className="mt-3 font-serif text-xl leading-snug tracking-tight text-ink">
        {project.name}
      </Heading>
      <p className="mt-1 text-sm text-ink-soft">
        {project.client}
        {project.role ? ` · ${project.role}` : ""}
      </p>
      <p className="mt-3 flex-1 text-sm leading-7 text-muted">{project.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((item) => (
          <span
            key={item}
            className="rounded-full border border-line bg-elevated px-2.5 py-1 text-xs text-ink-soft"
          >
            {item}
          </span>
        ))}
      </div>
      {project.caseStudy || project.url || project.page ? (
        <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
          {project.page ? (
            <Link href={project.page} className="text-cyan hover:underline">
              Project page →
            </Link>
          ) : null}
          {project.caseStudy ? (
            <Link
              href={`/case-studies/${project.caseStudy}/`}
              className="text-cyan hover:underline"
            >
              Case study →
            </Link>
          ) : null}
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-soft hover:text-ink hover:underline"
            >
              {project.url.includes("github.com") ? "View code" : "Visit site"} ↗
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
