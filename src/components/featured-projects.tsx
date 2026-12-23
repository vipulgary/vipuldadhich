import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { communityProject } from "@/lib/community";
import { additionalEngagements, projects } from "@/lib/projects";

const featuredNames = [
  "JB Hi-Fi",
  "FXR Racing",
  "Oracle NetSuite Bridge",
  "Conn's Furniture",
  "Grassroots Coop",
  "Ritz Camera",
];

export function FeaturedProjects() {
  const featured = featuredNames
    .map((name) => projects.find((project) => project.name === name))
    .filter((project) => project !== undefined);

  return (
    <section id="projects" className="scroll-mt-28 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber">
            Projects undertaken · {projects.length + additionalEngagements.length}+ named
          </p>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Storefronts, ERP bridges, apps, and platforms in production
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
            From Shopify Online Store 2.0 and Hydrogen to Magento SuiteApps, EDI, POS,
            mobile, healthcare, media, and trading — part of 1,200+ projects delivered.
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <Link
            href="/community/#community-project"
            className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-cyan/40 bg-card p-6 transition hover:border-cyan"
          >
            <span>
              <span className="block text-[11px] uppercase tracking-[0.2em] text-amber">
                Community project
              </span>
              <span className="mt-2 block font-serif text-2xl tracking-tight text-ink">
                {communityProject.name}
              </span>
              <span className="mt-1 block font-mono text-sm text-cyan">
                {communityProject.tagline}
              </span>
            </span>
            <span className="text-sm font-medium text-ink-soft">See the project →</span>
          </Link>
        </Reveal>

        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <Reveal key={project.name} delay={index * 50}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <Link
            href="/projects/"
            className="inline-flex h-11 items-center rounded-full border border-line-strong px-5 text-sm font-medium text-ink hover:border-cyan hover:text-cyan"
          >
            Explore all projects
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
