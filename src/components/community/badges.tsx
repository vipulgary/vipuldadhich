import type {
  CommunityAccess,
  CommunityOrientation,
  CommunityPlatform,
  CommunityStatus,
} from "@/lib/community";

const base =
  "inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em]";

export function PlatformBadge({ platform }: { platform: CommunityPlatform }) {
  return <span className={`${base} border-line-strong bg-elevated text-ink-soft`}>{platform}</span>;
}

const orientationTone: Record<CommunityOrientation, string> = {
  Technical: "border-cyan/50 text-cyan",
  News: "border-amber/60 text-amber",
};

export function OrientationBadge({ orientation }: { orientation: CommunityOrientation }) {
  return <span className={`${base} ${orientationTone[orientation]}`}>{orientation}</span>;
}

const accessTone: Record<CommunityAccess, string> = {
  Open: "border-line-strong text-ink",
  "Free account": "border-line-strong text-ink-soft",
  "Vetted or invite": "border-amber/60 text-amber",
  "Paid tier": "border-amber/60 text-amber",
};

export function AccessBadge({ access }: { access: CommunityAccess }) {
  return <span className={`${base} ${accessTone[access]}`}>{access}</span>;
}

const statusLabel: Record<CommunityStatus, string> = {
  following: "Following",
  member: "Member",
  host: "Host",
};

export function StatusBadge({ status }: { status: CommunityStatus }) {
  return <span className={`${base} border-ink bg-ink text-bg`}>{statusLabel[status]}</span>;
}
