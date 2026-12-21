import { stack } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export function Stack() {
  return (
    <section id="stack" className="scroll-mt-28 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber">Technical stack</p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Systems, platforms, and operating range
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {stack.map((group, index) => (
            <Reveal key={group.group} delay={index * 70}>
              <article className="h-full rounded-3xl border border-line bg-card p-6">
                <h3 className="text-sm font-medium uppercase tracking-[0.16em] text-cyan">
                  {group.group}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line bg-elevated px-3 py-1.5 text-sm text-ink-soft"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
