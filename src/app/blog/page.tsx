import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbs, personId, StructuredData, websiteId } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { blogPosts } from "@/lib/blog";
import { formatDate, newestFirst } from "@/lib/dates";
import { absoluteUrl, pageMetadata, sitePath } from "@/lib/seo";

const description =
  "Blog by Vipul Dadhich on AI search, product launch PR, coordinating Forward Deployed Engineers, team tools and real-time systems, with sources you can check.";

export const metadata: Metadata = pageMetadata({
  title: "Blog: AI, Engineering Leadership & PR",
  description,
  path: "/blog/",
});

export default function BlogPage() {
  const posts = newestFirst(blogPosts);

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Blog — Vipul Dadhich",
          description,
          url: absoluteUrl("/blog/"),
          isPartOf: { "@id": websiteId },
          author: { "@id": personId },
          blogPost: posts.map((post) => ({
            "@id": `${absoluteUrl(`/blog/${post.slug}/`)}#article`,
          })),
        }}
      />
      <StructuredData
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog/" },
        ])}
      />
      <SiteHeader />
      <main id="main" className="border-b border-line">
        <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 lg:py-20">
          <Link href="/" className="text-sm text-cyan hover:underline">
            ← Back to profile
          </Link>
          <h1 className="mt-8 font-serif text-4xl tracking-tight text-ink sm:text-5xl">Blog</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-ink-soft">
            Practical notes on engineering, leadership and marketing: what I have built, what I have learned and the sources behind it.
          </p>
          <ul className="mt-10 space-y-4">
            {posts.map((post) => (
              <li key={post.slug}>
                <article className="overflow-hidden rounded-3xl border border-line bg-card">
                  <Link href={`/blog/${post.slug}/`} tabIndex={-1} aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={sitePath(post.cardImage)}
                      width={1536}
                      height={864}
                      fetchPriority="high"
                      alt=""
                      className="h-auto w-full border-b border-line"
                    />
                  </Link>
                  <div className="p-6 sm:p-8">
                  <p className="text-sm text-muted">
                    <span className="font-medium text-cyan">{post.category}</span> ·{" "}
                    <time dateTime={post.published}>{formatDate(post.published)}</time> ·{" "}
                    {post.readingMinutes} min read
                  </p>
                  <h2 className="mt-3 font-serif text-2xl leading-snug tracking-tight text-ink sm:text-3xl">
                    <Link href={`/blog/${post.slug}/`} className="hover:text-cyan">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-base leading-7 text-ink-soft">{post.subtitle}</p>
                  <p className="mt-4 text-sm text-muted">{post.tags.join(" · ")}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
