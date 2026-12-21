import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/case-studies";
import { absoluteUrl } from "@/lib/seo";
import { whitepapers } from "@/lib/whitepapers";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-22");
  return [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/case-studies/"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/projects/"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/whitepapers/"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...whitepapers.map((paper) => ({
      url: absoluteUrl(`/whitepapers/${paper.slug}/`),
      lastModified: new Date(paper.published),
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
    ...caseStudies.map((study) => ({
      url: absoluteUrl(`/case-studies/${study.slug}/`),
      lastModified: new Date(study.published),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
