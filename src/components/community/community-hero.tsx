import { communities, communityCategories, lastVerified, lastVerifiedLabel } from "@/lib/community";

export function CommunityHero() {
  return (
    <header>
      <p className="text-[11px] uppercase tracking-[0.2em] text-amber">
        Community · curated by Vipul Dadhich
      </p>
      <h1 className="mt-3 max-w-4xl font-serif text-4xl tracking-tight text-ink sm:text-5xl">
        AI and blockchain engineering communities worth your time
      </h1>
      <p className="mt-5 max-w-3xl text-base leading-8 text-ink-soft">
        A curated, checked map of the forums, Discords, mailing lists, docs, research blogs and
        Dubai meetups where AI and blockchain engineering actually happens. Every link is
        checked against the official source before it is listed, nothing here is sponsored, and
        each entry says how technical it is and what it takes to join.
      </p>
      <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 text-ink-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
          Last verified: <time dateTime={lastVerified}>{lastVerifiedLabel}</time>
        </span>
        <span>
          {communities.length} entries across {communityCategories.length} categories
        </span>
      </p>
    </header>
  );
}
