import { BrandLogo } from "@/components/brand-mark";
import { Reveal } from "@/components/reveal";
import { clientBrands, exchangeBrands, platformBrands, type BrandId } from "@/lib/brands";

export function BrandWall() {
  return (
    <section id="brands" className="scroll-mt-28 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-16">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber">
            Brands delivered for
          </p>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Programs for global brands, on the platforms they run
          </h2>
        </Reveal>

        <Reveal className="mt-8">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {clientBrands.map((id) => (
              <li
                key={id}
                className="flex h-16 items-center justify-center rounded-2xl border border-line bg-card px-4 text-center text-ink-soft transition hover:border-line-strong hover:text-ink"
              >
                <BrandLogo
                  id={id}
                  iconClass="h-6"
                  wordmarkClass="h-6"
                  textClass="text-sm font-semibold leading-tight tracking-tight"
                />
              </li>
            ))}
          </ul>
        </Reveal>

        <BrandPills label="Exchanges, wallets & custody worked on" ids={exchangeBrands} />
        <BrandPills label="Platforms, payments, data & marketing" ids={platformBrands} />

        <p className="mt-8 text-xs leading-5 text-muted">
          Names and logos are trademarks of their respective owners, shown to identify past
          client engagements and platforms used. No endorsement is implied.
        </p>
      </div>
    </section>
  );
}

function BrandPills({ label, ids }: { label: string; ids: BrandId[] }) {
  return (
    <Reveal className="mt-10">
      <p className="text-[11px] uppercase tracking-[0.2em] text-muted">{label}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {ids.map((id) => (
          <li
            key={id}
            className="inline-flex h-10 items-center rounded-full border border-line bg-elevated px-4 text-ink-soft"
          >
            <BrandLogo id={id} iconClass="h-4" wordmarkClass="h-4" textClass="text-sm font-medium" />
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
