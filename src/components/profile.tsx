import { bio, innovation, metrics, proofPoints, specialties } from "@/lib/content";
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

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
          <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
            <div className="rounded-3xl border border-line bg-elevated p-6 sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Executive bio</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Specialties">
                {specialties.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-amber/40 bg-amber/10 px-3 py-1 text-xs font-medium text-amber sm:text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-base leading-8 text-ink-soft">{bio}</p>
            </div>
            <div className="flex flex-col justify-between rounded-3xl border border-amber/40 bg-card p-6 sm:p-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-amber">Innovation</p>
                <h3 className="mt-4 font-serif text-2xl leading-snug tracking-tight text-ink">
                  {innovation.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-ink-soft">{innovation.body}</p>
              </div>
              <p className="mt-6 text-xs uppercase tracking-[0.16em] text-muted">
                eCommerce cloud as a service
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-12">
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
            Delivery proof points
          </p>
        </Reveal>
        <div className="mt-5 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {proofPoints.map((point) => (
            <article key={point.label} className="bg-card p-5">
              <p className="font-mono text-xl tracking-tight text-cyan">{point.value}</p>
              <p className="mt-2 text-sm font-medium text-ink">{point.label}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{point.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
