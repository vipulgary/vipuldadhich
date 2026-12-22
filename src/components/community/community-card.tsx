import type { CommunityEntry } from "@/lib/community";
import { AccessBadge, OrientationBadge, PlatformBadge, StatusBadge } from "./badges";

export function CommunityCard({ entry }: { entry: CommunityEntry }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-line bg-card p-6">
      <div className="flex flex-wrap items-center gap-1.5">
        {entry.platforms.map((platform) => (
          <PlatformBadge key={platform} platform={platform} />
        ))}
        {entry.status ? <StatusBadge status={entry.status} /> : null}
      </div>
      <h4 className="mt-4 font-serif text-xl leading-snug tracking-tight text-ink">{entry.name}</h4>
      <p className="mt-2 text-sm leading-6 text-ink-soft">{entry.why}</p>

      <dl className="mt-5 grid grid-cols-[4.5rem_1fr] items-baseline gap-x-2 gap-y-2 text-xs text-muted">
        <dt className="uppercase leading-5 tracking-[0.14em]">Focus</dt>
        <dd>
          <OrientationBadge orientation={entry.orientation} />
        </dd>
        <dt className="uppercase leading-5 tracking-[0.14em]">Access</dt>
        <dd className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <AccessBadge access={entry.access} />
          {entry.accessNote ? <span className="text-ink-soft">{entry.accessNote}</span> : null}
        </dd>
      </dl>

      <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-5 text-sm">
        {entry.links.map((link) => (
          <li key={link.url}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-cyan underline-offset-4 hover:underline"
            >
              {link.label}
              <span aria-hidden="true"> ↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}
