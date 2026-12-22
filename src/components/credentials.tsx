import { certifications, competencies, languages, softSkills } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export function Credentials() {
  return (
    <section id="credentials" className="scroll-mt-28 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber">
            Competencies & credentials
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            How the work gets won and delivered
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-3xl border border-line bg-card p-6">
              <p className="text-sm font-medium uppercase tracking-[0.16em] text-cyan">
                Core competencies
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {competencies.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-line bg-elevated px-3 py-1.5 text-sm text-ink-soft"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-8 text-sm font-medium uppercase tracking-[0.16em] text-cyan">
                Leadership traits
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {softSkills.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-line px-3 py-1.5 text-sm text-ink-soft"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          <div className="grid gap-4">
            {certifications.length > 0 && (
              <Reveal delay={60}>
                <article className="rounded-3xl border border-line bg-card p-6">
                  <p className="text-sm font-medium uppercase tracking-[0.16em] text-cyan">
                    Certifications
                  </p>
                  <ul className="mt-5 space-y-4">
                    {certifications.map((item) => (
                      <li key={item.name} className="border-t border-line pt-4 first:border-t-0 first:pt-0">
                        <p className="font-medium text-ink">{item.name}</p>
                        <p className="mt-1 text-sm text-ink-soft">
                          {item.issuer}
                          {item.year ? ` · ${item.year}` : ""}
                        </p>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )}
            <Reveal delay={120}>
              <article className="rounded-3xl border border-line bg-card p-6">
                <p className="text-sm font-medium uppercase tracking-[0.16em] text-cyan">
                  Languages
                </p>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {languages.map((language) => (
                    <li key={language.name}>
                      <p className="font-medium text-ink">{language.name}</p>
                      <p className="mt-1 text-sm text-muted">{language.level}</p>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
