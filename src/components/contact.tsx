import { advisory, site } from "@/lib/content";
import { CopyEmail } from "@/components/copy-email";
import { Reveal } from "@/components/reveal";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-28">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber">
            Speaking, advisory & contact
          </p>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Available for leadership, diligence, and the stage
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-ink-soft">
            {advisory.availability}
          </p>
        </Reveal>

        <Reveal className="mt-8">
          <div className="flex flex-wrap gap-2">
            {advisory.mandates.map((item) => (
              <span
                key={item}
                className="rounded-full border border-line bg-card px-3 py-1.5 text-sm text-ink-soft"
              >
                {item}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-sm text-muted">Direct contact</p>
                <div className="mt-3">
                  <CopyEmail />
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex h-12 items-center justify-center rounded-full bg-ink px-6 text-sm font-medium text-bg"
                >
                  Email Vipul
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-line-strong px-6 text-sm font-medium text-ink hover:border-cyan hover:text-cyan"
                >
                  LinkedIn profile
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-line-strong px-6 text-sm font-medium text-ink hover:border-cyan hover:text-cyan"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
