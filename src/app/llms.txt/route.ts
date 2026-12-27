import { blogPosts } from "@/lib/blog";
import { caseStudies } from "@/lib/case-studies";
import { communities, communityProject, lastVerified } from "@/lib/community";
import {
  bio,
  capabilities,
  leadership,
  metrics,
  proofPoints,
  roles,
  site,
  specialties,
} from "@/lib/content";
import { projects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/seo";
import { whitepapers } from "@/lib/whitepapers";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.headline}. ${site.scale.join(" · ")}. ${site.location}.`,
    "",
    `Signature strengths: ${site.strengths.join(", ")}.`,
    "",
    `Specialties: ${specialties.join(", ")}.`,
    "",
    bio,
    "",
    "## Site",
    `- [Profile](${absoluteUrl("/")}): ${site.metaDescription}`,
    `- [About](${absoluteUrl("/about/")}): short answers about who he is, what he does and what he is available for`,
    `- [Contact form](${absoluteUrl("/contact/")}): send Vipul a message`,
    `- [Full text for AI assistants](${absoluteUrl("/llms-full.txt")})`,
    `- [Case studies](${absoluteUrl("/case-studies/")}): ${caseStudies.length} case studies`,
    `- [Projects](${absoluteUrl("/projects/")}): named projects with stack and size`,
    `- [Whitepapers](${absoluteUrl("/whitepapers/")}): ${whitepapers.length} whitepapers`,
    `- [Community](${absoluteUrl("/community/")}): curated, verified map of ${communities.length} AI and blockchain engineering communities (last verified ${lastVerified})`,
    `- [Community project: ${communityProject.name}](${absoluteUrl("/community/")}#community-project): ${communityProject.tagline}. Saved Reels to guides and action items works today; the later stages are planned`,
    `- [Sitemap](${absoluteUrl("/sitemap.xml")})`,
    `- [RSS feed](${absoluteUrl("/feed.xml")})`,
    "",
    "## How he leads",
    ...leadership.map((item) => `- ${item.title}: ${item.body}`),
    "",
    "## Capabilities",
    ...capabilities.map((item) => `- ${item.title}: ${item.body}`),
    "",
    "## Headline metrics",
    ...[...metrics, ...proofPoints].map((m) => `- ${m.value} — ${m.label}: ${m.detail}`),
    "",
    "## Experience",
    ...roles.map((role) => `- ${role.org} — ${role.title} (${role.period}): ${role.summary}`),
    "",
    "## Blog",
    ...blogPosts.map(
      (post) => `- [${post.title}](${absoluteUrl(`/blog/${post.slug}/`)}): ${post.metaDescription}`,
    ),
    "",
    "## Whitepapers",
    ...whitepapers.map(
      (paper) =>
        `- [${paper.title}](${absoluteUrl(`/whitepapers/${paper.slug}/`)}): ${paper.subtitle}`,
    ),
    "",
    "## Case studies",
    ...caseStudies.map(
      (study) =>
        `- [${study.title}](${absoluteUrl(`/case-studies/${study.slug}/`)}): ${study.summary}`,
    ),
    "",
    "## Projects",
    `- [All projects](${absoluteUrl("/projects/")})`,
    ...projects.map((project) => `- ${project.name} (${project.client}): ${project.summary}`),
    "",
    "## Contact",
    `- Email: ${site.email}`,
    `- LinkedIn: ${site.linkedin}`,
    `- GitHub: ${site.github}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
