import Link from "next/link";
import { contactPath } from "@/lib/contact";
import { site } from "@/lib/content";

const external = [
  { label: "Vipul on LinkedIn", url: site.linkedin },
  { label: "Vipul on GitHub", url: site.github },
];

export function SuggestCommunity() {
  return (
    <section aria-labelledby="suggest" className="mt-20 rounded-3xl border border-line bg-card p-6 sm:p-8">
      <p className="text-[11px] uppercase tracking-[0.2em] text-amber">Missing something?</p>
      <h2 id="suggest" className="mt-3 font-serif text-3xl tracking-tight text-ink">
        Suggest a community
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-ink-soft">
        Send the name, the official link and why it helps engineers. Suggestions are checked
        against the official source before anything is added.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={contactPath("community")}
          className="rounded-full border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-bg transition hover:opacity-90"
        >
          Send a suggestion
        </Link>
        {external.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-line px-5 py-2.5 text-sm text-ink-soft transition hover:border-line-strong hover:text-ink"
          >
            {link.label}
            <span aria-hidden="true"> ↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </div>
    </section>
  );
}
