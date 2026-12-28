import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { blogPosts } from "@/lib/blog";
import { formatDate, newestFirst } from "@/lib/dates";
import { sitePath } from "@/lib/seo";

export function LatestPosts() {
  const [post, ...older] = newestFirst(blogPosts);

  return (
    <section id="blog" className="scroll-mt-28 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal>
          <article className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={sitePath(post.cardImage)}
              width={1536}
              height={864}
              alt={post.cover.alt}
              loading="lazy"
              className="h-auto w-full rounded-2xl border border-line-strong"
            />
            <div>
              <p className="text-sm text-muted">
                Latest from the blog ·{" "}
                <time dateTime={post.published}>{formatDate(post.published)}</time>
              </p>
              <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                <Link href={`/blog/${post.slug}/`} className="hover:text-cyan">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-4 text-base leading-7 text-ink-soft">
                {post.subtitle}
              </p>
              <ul className="mt-5 space-y-2 text-sm">
                {older.slice(0, 3).map((item) => (
                  <li key={item.slug}>
                    <Link href={`/blog/${item.slug}/`} className="text-cyan hover:underline">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/blog/"
                className="mt-6 inline-flex h-11 items-center rounded-full border border-line-strong px-5 text-sm font-medium text-ink hover:border-cyan hover:text-cyan"
              >
                All blog posts
              </Link>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
