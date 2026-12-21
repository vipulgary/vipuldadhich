import { site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          {site.name} · {site.location}
        </p>
        <p>Solution Architect · CTO · ERP, Commerce & AI Systems</p>
      </div>
    </footer>
  );
}
