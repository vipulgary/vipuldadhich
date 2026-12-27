import { capabilities } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export function Capabilities() {
  return (
    <section id="capabilities" className="scroll-mt-28 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber">Capabilities</p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Where boards and founders engage
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item, index) => (
            <Reveal key={item.id} delay={index * 80}>
              <article className="h-full rounded-3xl border border-line bg-card p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs tracking-[0.18em] text-cyan">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px flex-1 bg-line" />
                </div>
                <h3 className="mt-5 font-serif text-2xl leading-snug tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
