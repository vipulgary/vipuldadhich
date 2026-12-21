import { education, languages } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export function Credentials() {
  return (
    <section id="credentials" className="scroll-mt-28 border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-4 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-20">
        <Reveal>
          <article className="h-full rounded-3xl border border-line bg-card p-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-amber">Education</p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink">
              {education.degree}
            </h2>
            <p className="mt-3 text-sm text-cyan">
              {education.school} · {education.period}
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">{education.detail}</p>
          </article>
        </Reveal>
        <Reveal delay={80}>
          <article className="h-full rounded-3xl border border-line bg-card p-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-amber">Languages</p>
            <ul className="mt-5 space-y-4">
              {languages.map((language) => (
                <li key={language.name}>
                  <p className="text-base font-medium text-ink">{language.name}</p>
                  <p className="mt-1 text-sm text-muted">{language.level}</p>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
