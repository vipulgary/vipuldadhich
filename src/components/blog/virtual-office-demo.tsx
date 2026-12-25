"use client";

import { useState } from "react";

type Status = "To do" | "In progress" | "In review" | "Blocked" | "Done";
type Desk = { person: string; ticket: string; task: string; status: Status };
type Office = { desks: Desk[]; meeting: string | null };
type OfficeEvent = { source: "Jira" | "Teams"; text: string; apply: (office: Office) => Office };

const setDesk = (person: string, change: Partial<Desk>) => (office: Office) => ({
  ...office,
  desks: office.desks.map((desk) => (desk.person === person ? { ...desk, ...change } : desk)),
});

const start: Office = {
  desks: [
    { person: "Nora", ticket: "DEMO-11", task: "Basket page", status: "In progress" },
    { person: "Leo", ticket: "DEMO-12", task: "Delivery rates", status: "To do" },
    { person: "Tara", ticket: "DEMO-13", task: "Gift cards", status: "In review" },
    { person: "Ben", ticket: "DEMO-14", task: "Order emails", status: "In progress" },
  ],
  meeting: null,
};

const events: OfficeEvent[] = [
  { source: "Jira", text: "Leo moved DEMO-12 to In progress", apply: setDesk("Leo", { status: "In progress" }) },
  { source: "Jira", text: "DEMO-14 is blocked: waiting for the email template", apply: setDesk("Ben", { status: "Blocked" }) },
  { source: "Teams", text: "Order emails sync started", apply: (office) => ({ ...office, meeting: "Order emails sync" }) },
  { source: "Jira", text: "Tara finished DEMO-13", apply: setDesk("Tara", { status: "Done" }) },
  { source: "Teams", text: "Order emails sync ended", apply: (office) => ({ ...office, meeting: null }) },
  { source: "Jira", text: "DEMO-14 is unblocked and back in progress", apply: setDesk("Ben", { status: "In progress" }) },
];

const statuses: Status[] = ["Blocked", "In progress", "In review", "To do", "Done"];

const tone: Record<Status, { badge: string; screen: string }> = {
  Blocked: { badge: "border-red-500 text-red-700 dark:text-red-300", screen: "fill-red-500" },
  "In progress": { badge: "border-cyan text-cyan", screen: "fill-cyan" },
  "In review": { badge: "border-amber text-amber", screen: "fill-amber" },
  "To do": { badge: "border-line-strong text-muted", screen: "fill-muted" },
  Done: { badge: "border-emerald-600 text-emerald-700 dark:text-emerald-300", screen: "fill-emerald-500" },
};

function DeskDrawing({ status }: { status: Status }) {
  return (
    <svg viewBox="0 0 160 96" className="h-20 w-full" aria-hidden="true">
      <polygon points="80,90 150,60 80,32 10,60" className="fill-line" />
      <path d="M30 56v18M130 56v18M80 74v16" className="stroke-line-strong" strokeWidth="4" />
      <polygon points="80,30 138,53 80,76 22,53" className="fill-elevated stroke-line-strong" />
      <polygon points="22,53 80,76 80,81 22,58" className="fill-amber opacity-60" />
      <polygon points="138,53 80,76 80,81 138,58" className="fill-amber opacity-40" />
      <path d="M82 50v-8" className="stroke-ink-soft" strokeWidth="4" />
      <polygon points="58,14 106,26 106,50 58,38" className="fill-ink" />
      <polygon points="61,18 103,28.500 103,46 61,35.500" className={`${tone[status].screen} transition-colors`} />
      <polygon points="60,54 78,61 70,65 52,58" className="fill-ink-soft opacity-60" />
    </svg>
  );
}

export function VirtualOfficeDemo() {
  const [step, setStep] = useState(0);
  const office = events.slice(0, step).reduce((state, event) => event.apply(state), start);
  const latest = step > 0 ? events[step - 1] : null;
  const finished = step === events.length;

  return (
    <figure className="mt-10 overflow-hidden rounded-3xl border border-line-strong bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
        <p className="font-medium text-ink">
          Demo shop · Sprint 1
          <span className="ml-3 rounded-full border border-amber/60 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-amber">
            Sample data
          </span>
        </p>
        <button
          type="button"
          onClick={() => setStep(finished ? 0 : step + 1)}
          className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-bg transition hover:opacity-90"
        >
          {finished ? "Start again" : "Check for changes"}
        </button>
      </div>

      <p aria-live="polite" className="min-h-12 border-b border-line bg-elevated px-5 py-3 text-sm text-ink-soft">
        {latest ? (
          <>
            <strong className="font-medium text-amber">{latest.source}</strong> · {latest.text}
          </>
        ) : (
          "The office is quiet. Check for changes to see it update."
        )}
      </p>

      <ul className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
        {office.desks.map((desk) => (
          <li key={desk.person} className="bg-card p-4">
            <DeskDrawing status={desk.status} />
            <p className="mt-2 font-medium text-ink">{desk.person}</p>
            <p className="mt-0.5 font-mono text-xs text-muted">{desk.ticket}</p>
            <p className="mt-0.5 text-xs text-ink-soft">{desk.task}</p>
            <p className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[11px] font-medium ${tone[desk.status].badge}`}>
              {desk.status}
            </p>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line px-5 py-4 text-sm">
        <p className="text-ink-soft">
          <span className="text-muted">Meeting room:</span> {office.meeting ?? "free"}
        </p>
        <dl className="flex flex-wrap gap-x-4 gap-y-1">
          {statuses.map((status) => (
            <div key={status} className="flex gap-1.5">
              <dt className="text-muted">{status}</dt>
              <dd className="font-medium text-ink">
                {office.desks.filter((desk) => desk.status === status).length}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption className="border-t border-line px-5 py-3 text-xs leading-5 text-muted">
        A simplified office with invented people and tickets. It runs in your browser and is not
        connected to Jira or Teams.
      </figcaption>
    </figure>
  );
}
