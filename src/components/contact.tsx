import { advisory } from "@/lib/content";
import { ContactPanel } from "@/components/contact-panel";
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
          <ContactPanel />
        </Reveal>
      </div>
    </section>
  );
}
