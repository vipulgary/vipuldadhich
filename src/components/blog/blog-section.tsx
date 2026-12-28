import type { BlogSection as Section } from "@/lib/blog";
import { BlogMediaGrid } from "@/components/blog/blog-figure";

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
      {section.table ? (
        <div
          className="mt-6 overflow-x-auto rounded-2xl border border-line"
          role="region"
          aria-label={`Table: ${section.heading}`}
          tabIndex={0}
        >
          <table className={`w-full text-left text-sm leading-6 ${section.table.head.length > 2 ? "min-w-[28rem]" : ""}`}>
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
      {section.faq?.map((item) => (
        <div key={item.question} className="mt-7">
          <h3 className="font-serif text-xl text-ink">{item.question}</h3>
          <p className="mt-2 text-base leading-8 text-ink-soft">{item.answer}</p>
        </div>
      ))}
      {section.references ? (
        <p className="mt-4 text-sm leading-6 text-muted">
          Sources:{" "}
          {section.references.map((item, index) => (
            <span key={item.url}>
              {index > 0 ? ", " : null}
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-cyan hover:underline">
                {item.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </span>
          ))}
        </p>
      ) : null}
      {section.media ? <BlogMediaGrid media={section.media} /> : null}
    </section>
  );
}
