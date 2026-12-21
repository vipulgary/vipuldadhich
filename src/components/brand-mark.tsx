import { brandIcons } from "@/lib/brand-icons";
import { brands, type BrandId } from "@/lib/brands";

export function BrandIcon({ id, className = "h-5" }: { id: BrandId; className?: string }) {
  const icon = brandIcons[id];
  if (!icon) return null;
  return (
    <svg
      viewBox={icon.viewBox}
      className={`w-auto shrink-0 fill-current ${className}`}
      role="img"
      aria-label={brands[id].name}
    >
      <path d={icon.path} />
    </svg>
  );
}

export function BrandLogo({
  id,
  iconClass,
  wordmarkClass,
  textClass = "",
}: {
  id: BrandId;
  iconClass: string;
  wordmarkClass: string;
  textClass?: string;
}) {
  const icon = brandIcons[id];
  if (icon?.wordmark) return <BrandIcon id={id} className={wordmarkClass} />;
  return (
    <span className="inline-flex items-center gap-2">
      {icon ? <BrandIcon id={id} className={iconClass} /> : null}
      <span className={textClass} aria-hidden={icon ? true : undefined}>
        {brands[id].name}
      </span>
    </span>
  );
}

export function BrandRow({ ids, size = "sm" }: { ids: BrandId[]; size?: "sm" | "md" }) {
  const md = size === "md";
  return (
    <span className="flex flex-wrap items-center gap-x-4 gap-y-2 text-ink">
      {ids.map((id) => (
        <BrandLogo
          key={id}
          id={id}
          iconClass={md ? "h-6" : "h-4"}
          wordmarkClass={md ? "h-5" : "h-3.5"}
          textClass={`font-semibold tracking-tight ${md ? "text-base" : "text-xs"}`}
        />
      ))}
    </span>
  );
}
