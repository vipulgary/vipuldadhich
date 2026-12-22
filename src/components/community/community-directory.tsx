"use client";

import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import {
  communities,
  communityCategories,
  type CommunityCategoryId,
  type CommunityOrientation,
} from "@/lib/community";
import { CommunityCard } from "./community-card";

type Tab = CommunityCategoryId | "all";

const tabs: { id: Tab; label: string }[] = [
  { id: "all", label: "All" },
  ...communityCategories.map((category) => ({ id: category.id, label: category.label })),
];

const orientations: CommunityOrientation[] = ["Technical", "News"];

const chip = (active: boolean) =>
  `rounded-full border px-4 py-2 text-sm transition ${
    active
      ? "border-ink bg-ink text-bg"
      : "border-line bg-card text-ink-soft hover:border-line-strong hover:text-ink"
  }`;

export function CommunityDirectory() {
  const [tab, setTab] = useState<Tab>("all");
  const [orientation, setOrientation] = useState<CommunityOrientation | "any">("any");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const matching = useMemo(
    () =>
      orientation === "any"
        ? communities
        : communities.filter((entry) => entry.orientation === orientation),
    [orientation],
  );

  const groups = communityCategories
    .filter((category) => tab === "all" || category.id === tab)
    .map((category) => ({
      category,
      entries: matching.filter((entry) => entry.category === category.id),
    }))
    .filter((group) => group.entries.length > 0);

  const visibleCount = groups.reduce((total, group) => total + group.entries.length, 0);

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = tabs.length;
    const targets: Record<string, number> = {
      ArrowRight: (index + 1) % count,
      ArrowLeft: (index - 1 + count) % count,
      Home: 0,
      End: count - 1,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setTab(tabs[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Community categories">
        {tabs.map((item, index) => {
          const count =
            item.id === "all"
              ? matching.length
              : matching.filter((entry) => entry.category === item.id).length;
          const selected = tab === item.id;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={`community-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="community-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setTab(item.id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
              className={chip(selected)}
            >
              {item.label} <span className="opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <div
        className="mt-4 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter by focus"
      >
        <span className="mr-1 text-[11px] uppercase tracking-[0.2em] text-muted">Focus</span>
        <button
          type="button"
          aria-pressed={orientation === "any"}
          onClick={() => setOrientation("any")}
          className={chip(orientation === "any")}
        >
          Any
        </button>
        {orientations.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={orientation === item}
            onClick={() => setOrientation(item)}
            className={chip(orientation === item)}
          >
            {item}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visibleCount} {visibleCount === 1 ? "community" : "communities"}
      </p>

      <div
        id="community-panel"
        role="tabpanel"
        aria-labelledby={`community-tab-${tab}`}
        className="mt-10 space-y-14"
      >
        {groups.length === 0 ? (
          <p className="text-sm text-muted">No communities match this filter.</p>
        ) : (
          groups.map(({ category, entries }) => (
            <section key={category.id} id={category.id} aria-labelledby={`${category.id}-title`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line pb-4">
                <h3 id={`${category.id}-title`} className="font-serif text-2xl tracking-tight text-ink">
                  {category.label}
                </h3>
                <p className="text-xs uppercase tracking-[0.14em] text-muted">
                  {entries.length} {entries.length === 1 ? "entry" : "entries"}
                </p>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-ink-soft">{category.description}</p>
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {entries.map((entry) => (
                  <CommunityCard key={entry.id} entry={entry} />
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
