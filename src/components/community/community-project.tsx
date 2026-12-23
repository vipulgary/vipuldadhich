import { communityProject } from "@/lib/community";
import { site } from "@/lib/content";

const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Community project: ${communityProject.name}`)}`;

export function CommunityProject() {
  return (
    <section
      id="community-project"
      aria-labelledby="community-project-title"
      className="mt-16 scroll-mt-28 rounded-3xl border border-cyan/40 bg-card p-6 sm:p-8"
    >
      <p className="text-[11px] uppercase tracking-[0.2em] text-amber">Community project</p>
      <h2
        id="community-project-title"
        className="mt-3 font-serif text-3xl tracking-tight text-ink"
      >
        {communityProject.name}
      </h2>
      <p className="mt-2 font-mono text-sm text-cyan">{communityProject.tagline}</p>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-ink-soft">{communityProject.summary}</p>

      <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {communityProject.stages.map((stage, index) => {
          const live = stage.status === "Working today";
          return (
            <li
              key={stage.title}
              className={`rounded-2xl border p-5 ${live ? "border-cyan/50 bg-elevated" : "border-dashed border-line-strong"}`}
            >
              <p className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-amber">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={`rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] ${live ? "border-cyan/50 text-cyan" : "border-line-strong text-muted"}`}
                >
                  {stage.status}
                </span>
              </p>
              <h3 className="mt-3 font-serif text-xl tracking-tight text-ink">{stage.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{stage.body}</p>
            </li>
          );
        })}
      </ol>

      <a
        href={mailto}
        className="mt-6 inline-flex rounded-full border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-bg transition hover:opacity-90"
      >
        Email Vipul to get involved
      </a>
    </section>
  );
}
