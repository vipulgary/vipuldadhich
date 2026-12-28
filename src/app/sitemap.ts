import type { MetadataRoute } from "next";
import { blogMedia, blogPosts } from "@/lib/blog";
import { caseStudies } from "@/lib/case-studies";
import { communityProject, lastVerified as communityVerified } from "@/lib/community";
import { site } from "@/lib/content";
import { newestFirst } from "@/lib/dates";
import { projectsUpdated } from "@/lib/projects";
import { absoluteUrl } from "@/lib/seo";
import { whitepapers } from "@/lib/whitepapers";

export const dynamic = "force-static";

function latest(...dates: string[]) {
  return dates.reduce((a, b) => (a > b ? a : b));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudiesUpdated = newestFirst(caseStudies)[0].published;
  const whitepapersUpdated = newestFirst(whitepapers)[0].published;
  const homeUpdated = latest(site.updated, projectsUpdated, caseStudiesUpdated, whitepapersUpdated);

  return [
    { url: absoluteUrl("/"), lastModified: homeUpdated, changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/about/"), lastModified: site.updated, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/contact/"), lastModified: site.updated, changeFrequency: "yearly", priority: 0.6 },
    {
      url: absoluteUrl("/case-studies/"),
      lastModified: caseStudiesUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/projects/"),
      lastModified: projectsUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/whitepapers/"),
      lastModified: whitepapersUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/blog/"),
      lastModified: latest(...blogPosts.map((post) => post.updated ?? post.published)),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/community/"),
      lastModified: latest(communityVerified, communityProject.updated),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...newestFirst(blogPosts).map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}/`),
      lastModified: post.updated ?? post.published,
      changeFrequency: "yearly" as const,
      priority: 0.8,
      images: blogMedia(post)
        .filter((item) => !item.video)
        .map((item) => absoluteUrl(item.src)),
      videos: blogMedia(post).flatMap((item) =>
        item.video
          ? [
              {
                title: item.caption,
                description: item.alt,
                thumbnail_loc: absoluteUrl(item.video.poster),
                content_loc: absoluteUrl(item.src),
                duration: item.video.seconds,
              },
            ]
          : [],
      ),
    })),
    ...newestFirst(whitepapers).map((paper) => ({
      url: absoluteUrl(`/whitepapers/${paper.slug}/`),
      lastModified: paper.published,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
    ...newestFirst(caseStudies).map((study) => ({
      url: absoluteUrl(`/case-studies/${study.slug}/`),
      lastModified: study.published,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
