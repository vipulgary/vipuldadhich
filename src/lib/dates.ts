const longDate = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const shortDate = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(iso: string, style: "long" | "short" = "long") {
  return (style === "long" ? longDate : shortDate).format(new Date(iso));
}

export function newestFirst<T extends { published: string }>(items: readonly T[]) {
  return [...items].sort((a, b) => b.published.localeCompare(a.published));
}
