import { caseStudies } from "@/lib/case-studies";
import { site } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";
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
  const published = new Date("2026-12-22").toUTCString();
  const items = [
    ...whitepapers.map((paper) => ({
      title: `${paper.title}: ${paper.subtitle}`,
      link: absoluteUrl(`/whitepapers/${paper.slug}/`),
      description: paper.abstract,
      category: "Whitepaper",
      date: new Date(paper.published).toUTCString(),
    })),
    ...caseStudies.map((study) => ({
      title: study.title,
      link: absoluteUrl(`/case-studies/${study.slug}/`),
      description: study.summary,
      category: "Case study",
      date: published,
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`${site.name} — Whitepapers & Case Studies`)}</title>
    <link>${absoluteUrl("/")}</link>
    <description>${escape(site.description)}</description>
    <language>en</language>
    <lastBuildDate>${published}</lastBuildDate>
    <atom:link href="${absoluteUrl("/feed.xml")}" rel="self" type="application/rss+xml"/>
${items
  .map(
    (item) => `    <item>
      <title>${escape(item.title)}</title>
      <link>${item.link}</link>
      <guid isPermaLink="true">${item.link}</guid>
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
