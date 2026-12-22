import { plannedSections } from "@/lib/community";

export function GrowingSection() {
  return (
    <section aria-labelledby="growing" className="mt-20">
      <p className="text-[11px] uppercase tracking-[0.2em] text-amber">Roadmap</p>
      <h2 id="growing" className="mt-3 font-serif text-3xl tracking-tight text-ink">
        Growing this page
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-ink-soft">
        Ideas for where this page could go next. None of these exist yet.
      </p>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {plannedSections.map((item) => (
          <li key={item.title} className="rounded-2xl border border-dashed border-line-strong p-5">
            <span className="inline-flex items-center rounded-full border border-line-strong px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
              Planned
            </span>
            <h3 className="mt-3 font-medium text-ink">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink-soft">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
