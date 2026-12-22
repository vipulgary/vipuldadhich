import { safetyNotes } from "@/lib/community";

export function SafetyNote() {
  return (
    <section
      aria-labelledby="stay-safe"
      className="mt-20 rounded-3xl border border-amber/40 bg-amber-soft p-6 sm:p-8"
    >
      <p className="text-[11px] uppercase tracking-[0.2em] text-amber">Before you join</p>
      <h2 id="stay-safe" className="mt-3 font-serif text-3xl tracking-tight text-ink">
        Stay safe in open communities
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-ink-soft">
        Crypto and AI communities attract scammers and impersonators. A few rules prevent most
        losses.
      </p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {safetyNotes.map((note) => (
          <li key={note.title} className="rounded-2xl border border-line bg-card p-5">
            <h3 className="font-medium text-ink">{note.title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink-soft">{note.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
