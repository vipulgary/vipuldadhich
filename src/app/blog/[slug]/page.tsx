import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogMediaGrid } from "@/components/blog/blog-figure";
import { BlogSection } from "@/components/blog/blog-section";
import { ContactForm } from "@/components/contact-form";
import { article, breadcrumbs, StructuredData } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { blogMedia, blogPosts } from "@/lib/blog";
import { formatDate } from "@/lib/dates";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return { title: "Blog" };

  return pageMetadata({
    kind: "article",
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}/`,
    keywords: post.tags,
    publishedTime: post.published,
    modifiedTime: post.updated,
    tags: post.tags,
    image: post.shareImage,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}/`;
  const lead = post.leadMedia ?? post.cover;
  const media = blogMedia(post);
  const videos = media.flatMap((item) =>
    item.video
      ? [
          {
            "@type": "VideoObject",
            name: item.caption,
            description: item.alt,
            contentUrl: absoluteUrl(item.src),
            thumbnailUrl: absoluteUrl(item.video.poster),
            uploadDate: `${post.published}T00:00:00+04:00`,
            duration: `PT${item.video.seconds}S`,
          },
        ]
      : [],
  );

  return (
    <>
      <StructuredData
        data={article({
          type: "BlogPosting",
          headline: post.title,
          description: post.metaDescription,
          path,
          published: post.published,
          modified: post.updated,
          section: post.category,
          keywords: post.tags,
          extra: {
            ...(post.sources.length > 0 && {
              citation: post.sources.map((source) => ({ "@type": "CreativeWork", name: source.label, url: source.url })),
            }),
            timeRequired: `PT${post.readingMinutes}M`,
            image: media.filter((item) => !item.video).map((item) => absoluteUrl(item.src)),
            ...(videos.length > 0 && { video: videos }),
          },
        })}
      />
      <StructuredData
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog/" },
          { name: post.title, path },
        ])}
      />
      <SiteHeader />
      <main id="main" className="border-b border-line">
        <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 lg:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/blog/" className="text-cyan hover:underline">
              Blog
            </Link>
          </nav>
          <p className="mt-8 text-[11px] uppercase tracking-[0.2em] text-amber">{post.category}</p>
          <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-xl leading-8 text-ink-soft">{post.subtitle}</p>
          <p className="mt-5 text-sm text-muted">
            By{" "}
            <Link href="/about/" rel="author" className="text-cyan hover:underline">
              Vipul Dadhich
            </Link>{" "}
            · <time dateTime={post.published}>{formatDate(post.published)}</time> ·{" "}
            {post.updated ? (
              <>
                Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time> ·{" "}
              </>
            ) : null}
            {post.readingMinutes} min read
          </p>

          <div className="mt-8">
            {post.intro.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-base leading-8 text-ink-soft">
                {paragraph}
              </p>
            ))}
          </div>
          <BlogMediaGrid media={[lead]} priority />

          {post.sections.map((section) => (
            <BlogSection key={section.heading} section={section} />
          ))}

          {post.query ? (
            <section id="query" aria-labelledby="query-heading" className="mt-10 scroll-mt-28 rounded-3xl border border-line bg-card p-6 sm:p-8">
              <h2 id="query-heading" className="mb-6 font-serif text-2xl text-ink">
                Leave a query
              </h2>
              <ContactForm subject={post.query.subject} defaultTopic="agent" path={path} />
            </section>
          ) : null}

          <section className="mt-14 border-t border-line pt-8">
            {post.sources.length > 0 ? (
              <div className="mb-10">
                <h2 className="font-serif text-2xl text-ink">Tools and links</h2>
                <ul className="mt-4 space-y-2 text-sm">
                  {post.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan hover:underline"
                      >
                        {source.label}
                        <span aria-hidden="true"> ↗</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <h2 className="font-serif text-2xl text-ink">Related reading</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {post.related.map((item) => (
                <li key={item.path}>
                  <Link href={item.path} className="text-cyan hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            {post.query ? null : (
              <Link
                  href="/contact/"
                  className="mt-10 inline-flex h-11 items-center justify-center rounded-full bg-ink px-5 text-sm font-medium text-bg"
                >
                  Discuss this topic with Vipul
                </Link>
            )}
          </section>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
