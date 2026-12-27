import Link from "next/link";
import { site } from "@/lib/content";
import { Reveal } from "@/components/reveal";

const headlineParts = site.headline.split(" – ");

export function Hero() {
  return (
    <section id="top" className="relative scroll-mt-28 overflow-hidden border-b border-line">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--hero-glow)" }}
      />
      <div className="site-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
            {site.location}
          </p>
          <h1 className="font-serif text-4xl leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[4.4rem]">
            {site.name}
          </h1>
          <p className="mt-5 max-w-2xl font-serif text-2xl leading-snug tracking-tight text-ink sm:text-3xl">
            {headlineParts.map((part, index) => (
              <span key={part}>
                <span className="whitespace-nowrap">
                  {part}
                  {index < headlineParts.length - 1 ? (
                    <span className="text-amber"> –</span>
                  ) : null}
                </span>{" "}
              </span>
            ))}
          </p>
          <ul className="mt-4 flex max-w-2xl flex-wrap gap-x-3 gap-y-1 text-sm text-ink-soft sm:text-base">
            {site.scale.map((item, index) => (
              <li key={item} className="flex items-center gap-3 whitespace-nowrap">
                {item}
                {index < site.scale.length - 1 ? (
                  <span className="text-amber" aria-hidden="true">·</span>
                ) : null}
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex max-w-2xl flex-wrap gap-2" aria-label="Signature strengths">
            {site.strengths.map((item) => (
              <li
                key={item}
                className="rounded-full border border-cyan/40 bg-cyan/10 px-3 py-1 text-xs font-medium text-cyan sm:text-sm"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted">
            1,200+ projects of executive technology leadership for fintech, crypto, trading,
            enterprise commerce, ERP, CRM, and AI platforms — from HP, Electronic Arts, NEJM,
            and Unilever programs to 0→1 organizations.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/contact/"
              className="inline-flex h-12 items-center justify-center rounded-full bg-ink px-6 text-sm font-medium text-bg transition hover:opacity-90"
            >
              Discuss a mandate
            </Link>
            <Link
              href="/case-studies/"
              className="inline-flex h-12 items-center justify-center rounded-full border border-line-strong px-6 text-sm font-medium text-ink transition hover:border-cyan hover:text-cyan"
            >
              Case studies
            </Link>
            <Link
              href="/whitepapers/automation-market-intelligence/"
              className="inline-flex h-12 items-center justify-center rounded-full border border-line-strong px-6 text-sm font-medium text-ink transition hover:border-cyan hover:text-cyan"
            >
              Read: Automation Market Intelligence
            </Link>
          </div>
        </div>

        <Reveal delay={120}>
          <aside className="rounded-3xl border border-line bg-card/80 p-6 shadow-panel backdrop-blur">
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
              Mandate focus
            </p>
            <ul className="mt-5 space-y-4">
              {[
                ["FDE coordination", "Forward Deployed Engineers: priorities, unblocking, delivery"],
                ["CEO / CTO / CIO", "Greenfield orgs, gap analysis, SOPs, business continuity"],
                ["Low-latency & high-frequency", "Delivery networks and execution systems"],
                ["Commerce & ERP", "Adobe Commerce, Shopify, BigCommerce, SAP, Oracle NetSuite"],
                ["Salesforce & CRM", "Financial Services, Service, and Data Cloud"],
                ["Trading systems", "Market intelligence, screeners, multi-leg OEMS"],
                ["Compliance & reliability", "Travel Rule, VASP controls, Terraform, incident handbooks"],
                ["AI architecture", "LLM apps, agentic workflows, grounded AI pipelines"],
              ].map(([title, detail]) => (
                <li key={title} className="border-t border-line pt-4 first:border-t-0 first:pt-0">
                  <p className="text-sm font-medium text-ink">{title}</p>
                  <p className="mt-1 text-sm leading-6 text-muted">{detail}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {["DIFC", "ADGM", "Dubai Media City", "Global"].map((place) => (
                <span
                  key={place}
                  className="rounded-full border border-line px-3 py-1 text-xs text-ink-soft"
                >
                  {place}
                </span>
              ))}
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
