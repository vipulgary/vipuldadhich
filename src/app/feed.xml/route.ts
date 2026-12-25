import { blogPosts } from "@/lib/blog";
import { caseStudies } from "@/lib/case-studies";
import { site } from "@/lib/content";
import { newestFirst } from "@/lib/dates";
import { absoluteUrl, feedTitle } from "@/lib/seo";
import { whitepapers } from "@/lib/whitepapers";

export const dynamic = "force-static";

function escape(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function GET() {
  const items = newestFirst([
    ...blogPosts.map((post) => ({
      title: post.title,
      link: absoluteUrl(`/blog/${post.slug}/`),
      description: post.metaDescription,
      category: "Blog",
      published: post.published,
    })),
    ...whitepapers.map((paper) => ({
      title: `${paper.title}: ${paper.subtitle}`,
      link: absoluteUrl(`/whitepapers/${paper.slug}/`),
      description: paper.abstract,
      category: "Whitepaper",
      published: paper.published,
    })),
    ...caseStudies.map((study) => ({
      title: study.title,
      link: absoluteUrl(`/case-studies/${study.slug}/`),
      description: study.summary,
      category: "Case study",
      published: study.published,
    })),
  ]).map((item) => ({ ...item, date: new Date(item.published).toUTCString() }));
  const published = items[0].date;
  const author = escape(`${site.email} (${site.name})`);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(feedTitle)}</title>
    <link>${absoluteUrl("/")}</link>
    <description>${escape(site.description)}</description>
    <language>en</language>
    <managingEditor>${author}</managingEditor>
    <webMaster>${author}</webMaster>
    <lastBuildDate>${published}</lastBuildDate>
    <atom:link href="${absoluteUrl("/feed.xml")}" rel="self" type="application/rss+xml"/>
${items
  .map(
    (item) => `    <item>
      <title>${escape(item.title)}</title>
      <link>${item.link}</link>
      <guid isPermaLink="true">${item.link}</guid>
      <author>${author}</author>
      <category>${item.category}</category>
      <pubDate>${item.date}</pubDate>
      <description>${escape(item.description)}</description>
    </item>`,
  )
  .join("\n")}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
