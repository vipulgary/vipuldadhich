import Link from "next/link";
import { nav, site } from "@/lib/content";
import { sitePath } from "@/lib/seo";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 text-sm text-muted sm:px-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="font-medium text-ink">{site.name}</p>
          <p className="mt-2">{site.location}</p>
          <p className="mt-2">Solution Architect · CTO · ERP, Commerce & AI Systems</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </Link>
          ))}
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer me" className="hover:text-ink">
            LinkedIn
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer me" className="hover:text-ink">
            GitHub
          </a>
          <a href={sitePath("/feed.xml")} className="hover:text-ink">
            RSS
          </a>
        </nav>
      </div>
    </footer>
  );
}
