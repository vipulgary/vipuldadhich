import { questions } from "@/lib/about";
import { blogPosts } from "@/lib/blog";
import { caseStudies } from "@/lib/case-studies";
import { absoluteUrl } from "@/lib/seo";
import { whitepapers } from "@/lib/whitepapers";

export const dynamic = "force-static";

type Section = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  closing?: string;
  faq?: { question: string; answer: string }[];
  references?: { label: string; url: string }[];
};

function sectionText(section: Section) {
  return [
    `### ${section.heading}`,
    ...section.paragraphs,
    ...(section.bullets ?? []).map((bullet) => `- ${bullet}`),
    ...(section.closing ? [section.closing] : []),
    ...(section.faq ?? []).flatMap((item) => [`#### ${item.question}`, item.answer]),
    ...(section.references ? [`Sources: ${section.references.map((item) => `[${item.label}](${item.url})`).join(", ")}`] : []),
  ];
}

export function GET() {
  const lines = [
    `# Vipul Dadhich: full text`,
    `Short version: ${absoluteUrl("/llms.txt")}`,
    ...questions.flatMap((item) => [
      `## ${item.question}`,
      item.answer,
      ...(item.points ?? []).map((point) => `- ${point}`),
    ]),
    ...blogPosts.flatMap((post) => [
      `## Blog: ${post.title}`,
      `${absoluteUrl(`/blog/${post.slug}/`)} (${post.published})`,
      ...post.intro,
      ...post.sections.flatMap(sectionText),
    ]),
    ...whitepapers.flatMap((paper) => [
      `## Whitepaper: ${paper.title}`,
      `${absoluteUrl(`/whitepapers/${paper.slug}/`)} (${paper.published})`,
      paper.abstract,
      ...paper.sections.flatMap(sectionText),
    ]),
    ...caseStudies.flatMap((study) => [
      `## Case study: ${study.title}`,
      `${absoluteUrl(`/case-studies/${study.slug}/`)} (${study.published})`,
      study.summary,
      study.challenge,
      ...study.approach.map((step) => `- ${step}`),
    ]),
    "",
  ];

  return new Response(lines.join("\n\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
