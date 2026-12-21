import { sizes, type Size } from "@/lib/size";

const tone: Record<Size, string> = {
  small: "border-line-strong text-ink-soft",
  medium: "border-cyan/50 text-cyan",
  large: "border-amber/60 text-amber",
};

export function SizeBadge({ size }: { size: Size }) {
  const item = sizes.find((entry) => entry.id === size)!;
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] ${tone[size]}`}
      title={item.hint}
    >
      {item.label}
    </span>
  );
}
