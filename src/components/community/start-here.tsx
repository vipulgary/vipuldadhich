import { Reveal } from "@/components/reveal";
import { communityById, startHere } from "@/lib/community";
import { PlatformBadge } from "./badges";

export function StartHere() {
  return (
    <section aria-labelledby="start-here" className="mt-16">
      <p className="text-[11px] uppercase tracking-[0.2em] text-amber">If you only join five</p>
      <h2 id="start-here" className="mt-3 font-serif text-3xl tracking-tight text-ink">
        Start here: top 5
      </h2>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {startHere.map((pick, index) => {
          const entry = communityById(pick.id);
          const [primary] = entry.links;
          return (
            <li key={pick.id}>
              <Reveal className="h-full" delay={index * 60}>
                <article className="flex h-full flex-col rounded-3xl border border-line bg-card p-5">
                  <p className="font-mono text-xs text-amber">
                    <span className="sr-only">Pick </span>
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-serif text-lg leading-snug tracking-tight text-ink">
                    {entry.name}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {entry.platforms.map((platform) => (
                      <PlatformBadge key={platform} platform={platform} />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-ink-soft">{pick.reason}</p>
                  <a
                    href={primary.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto pt-4 text-sm font-medium text-cyan underline-offset-4 hover:underline"
                  >
                    Visit {entry.name}
                    <span aria-hidden="true"> ↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
