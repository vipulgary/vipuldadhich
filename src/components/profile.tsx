import { bio, metrics } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export function Profile() {
  return (
    <section id="profile" className="scroll-mt-28 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber">Profile</p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Executive record
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric, index) => (
            <Reveal key={metric.value} delay={index * 70}>
              <article className="h-full rounded-2xl border border-line bg-card p-5">
                <p className="font-serif text-3xl tracking-tight text-ink">{metric.value}</p>
                <p className="mt-2 text-sm font-medium text-ink-soft">{metric.label}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{metric.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <div className="rounded-3xl border border-line bg-elevated p-6 sm:p-8">
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Executive bio</p>
            <p className="mt-4 max-w-4xl text-base leading-8 text-ink-soft sm:text-lg">
              {bio}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
