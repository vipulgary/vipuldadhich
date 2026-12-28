import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { leadership } from "@/lib/content";

export function Leadership() {
  return (
    <section id="leadership" className="scroll-mt-28 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber">Leadership</p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Decides fast, unblocks teams, runs projects in parallel
          </h2>
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {leadership.map((item) => {
            const featured = "featured" in item;
            return (
              <li
                key={item.title}
                className={`rounded-2xl border p-5 ${featured ? "border-cyan bg-cyan/10" : "border-line bg-card"}`}
              >
                <h3 className={`font-serif text-xl leading-snug ${featured ? "text-cyan" : "text-ink"}`}>
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
                {"link" in item ? (
                  <Link href={item.link.path} className="mt-4 inline-block text-sm font-medium text-cyan hover:underline">
                    {item.link.label} →
                  </Link>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
