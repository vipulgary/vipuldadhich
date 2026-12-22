import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { formatDate } from "@/lib/dates";
import { whitepapers, type Whitepaper } from "@/lib/whitepapers";

export function WhitepaperCard({
  paper,
  lead = false,
  heading: Heading = "h3",
}: {
  paper: Whitepaper;
  lead?: boolean;
  heading?: "h2" | "h3";
}) {
  return (
    <article
      className={`flex h-full flex-col rounded-3xl border p-6 sm:p-7 ${
        lead ? "border-amber/40 bg-elevated" : "border-line bg-card"
      }`}
    >
      <p className="text-[11px] uppercase tracking-[0.16em] text-amber">
        Whitepaper ·{" "}
        <time dateTime={paper.published}>{formatDate(paper.published, "short")}</time> ·{" "}
        {paper.readingMinutes} min read
      </p>
      <Heading
        className={`mt-3 font-serif leading-snug tracking-tight text-ink ${
          lead ? "text-3xl" : "text-xl"
        }`}
      >
        {paper.title}
      </Heading>
      <p className="mt-2 text-sm text-ink-soft">{paper.subtitle}</p>
      <p className={`mt-4 text-sm leading-7 text-muted ${lead ? "" : "flex-1"}`}>
        {paper.abstract}
      </p>
      {lead ? (
        <ol className="mt-6 flex-1 space-y-2 border-t border-line pt-5">
          {paper.sections.map((section, index) => (
            <li key={section.heading} className="flex gap-3 text-sm text-ink-soft">
              <span className="font-mono text-xs leading-6 text-cyan">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="leading-6">{section.heading}</span>
            </li>
          ))}
        </ol>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {paper.tags.slice(0, lead ? 5 : 3).map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-line px-2.5 py-1 text-xs text-ink-soft"
          >
            {tag}
          </span>
        ))}
      </div>
      <Link
        href={`/whitepapers/${paper.slug}/`}
        className="mt-5 text-sm font-medium text-cyan hover:underline"
        aria-label={`Read whitepaper: ${paper.title}`}
      >
        Read whitepaper →
      </Link>
    </article>
  );
}

export function Whitepapers() {
  const [lead, ...rest] = whitepapers.filter((paper) => paper.featured);

  return (
    <section id="whitepapers" className="scroll-mt-28 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber">
            Whitepapers & insights
          </p>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Automation market intelligence, ERP-connected commerce, and more
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
            Practitioner papers distilled from 15+ years of trading, commerce, ERP, and AI
            delivery.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <WhitepaperCard paper={lead} lead />
          </Reveal>
          <div className="grid gap-4">
            {rest.map((paper, index) => (
              <Reveal key={paper.slug} delay={(index + 1) * 60}>
                <WhitepaperCard paper={paper} />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-10">
          <Link
            href="/whitepapers/"
            className="inline-flex h-11 items-center rounded-full border border-line-strong px-5 text-sm font-medium text-ink hover:border-cyan hover:text-cyan"
          >
            All {whitepapers.length} whitepapers
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
