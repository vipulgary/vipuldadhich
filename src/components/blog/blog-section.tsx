import type { BlogSection as Section } from "@/lib/blog";
import { sitePath } from "@/lib/seo";

const text = "mt-4 text-base leading-8 text-ink-soft";

export function BlogSection({ section }: { section: Section }) {
  return (
    <section className="mt-12">
      <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">{section.heading}</h2>
      {section.paragraphs.map((paragraph) => (
        <p key={paragraph} className={text}>
          {paragraph}
        </p>
      ))}
      {section.image ? (
        <figure className="mt-6 lg:-mx-32">
          <a
            href={sitePath(section.image.src)}
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-2xl border border-line-strong"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={sitePath(section.image.src)}
              width={section.image.width}
              height={section.image.height}
              alt={section.image.alt}
              loading="lazy"
              className="h-auto w-full"
            />
            <span className="sr-only"> (opens the full-size image in a new tab)</span>
          </a>
          <figcaption className="mt-3 text-center text-xs leading-5 text-muted">
            {section.image.caption} Select the image to see it full size.
          </figcaption>
        </figure>
      ) : null}
      {section.table ? (
        <div
          className="mt-6 overflow-x-auto rounded-2xl border border-line"
          role="region"
          aria-label={`Table: ${section.heading}`}
          tabIndex={0}
        >
          <table className="w-full min-w-[28rem] text-left text-sm leading-6">
            <thead className="bg-elevated text-ink">
              <tr>
                {section.table.head.map((cell) => (
                  <th key={cell} scope="col" className="px-4 py-3 font-medium">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-ink-soft">
              {section.table.rows.map(([first, ...rest]) => (
                <tr key={first} className="border-t border-line">
                  <th scope="row" className="px-4 py-3 font-normal text-ink">
                    {first}
                  </th>
                  {rest.map((cell) => (
                    <td key={cell} className="px-4 py-3">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {section.bullets ? (
        <ul className="mt-5 space-y-3">
          {section.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3 text-base leading-7 text-ink-soft">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
              {bullet}
            </li>
          ))}
        </ul>
      ) : null}
      {section.closing ? <p className={text}>{section.closing}</p> : null}
    </section>
  );
}
