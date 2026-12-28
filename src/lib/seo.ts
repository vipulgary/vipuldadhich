import type { Metadata } from "next";
import { site } from "@/lib/content";

const pagesBuild = process.env.GITHUB_PAGES === "true";

export const siteOrigin = pagesBuild
  ? "https://vipulgary.github.io"
  : "https://vipuldadhich.com";
export const basePath = pagesBuild ? "/vipuldadhich" : "";
export const siteUrl = `${siteOrigin}${basePath}`;

export function sitePath(path = "/") {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

export function absoluteUrl(path = "/") {
  return `${siteOrigin}${sitePath(path)}`;
}

export const shareImage = {
  url: sitePath("/opengraph-image.png"),
  width: 1200,
  height: 630,
  alt: "Vipul Dadhich — Serial Entrepreneur, C-Suite: CEO, CTO, CIO · Dubai",
};

export const feedTitle = `${site.name} — Blog, Whitepapers & Case Studies`;

export const feedAlternate = {
  "application/rss+xml": [{ url: sitePath("/feed.xml"), title: feedTitle }],
};

type PageMetadataInput = {
  /** Followed by " | Vipul Dadhich": keep to 44 characters so the full title stays within 60. */
  title: string;
  /** Keep within 160 characters. */
  description: string;
  path: string;
  keywords?: string[];
  absoluteTitle?: boolean;
  /** Replaces the site-wide link preview; must be 1200x630. */
  image?: { src: string; alt: string };
} & (
  | { kind?: "website" }
  | { kind: "profile" }
  | { kind: "article"; publishedTime: string; modifiedTime?: string; tags: string[] }
);

/**
 * Next.js replaces nested metadata objects (openGraph, twitter, alternates) from the layout
 * instead of merging them, so every page needs the complete set.
 */
export function pageMetadata(input: PageMetadataInput): Metadata {
  const fullTitle = input.absoluteTitle ? input.title : `${input.title} | ${site.name}`;
  const url = absoluteUrl(input.path);
  const image = input.image
    ? { ...shareImage, url: sitePath(input.image.src), alt: input.image.alt }
    : shareImage;
  const common = {
    url,
    title: fullTitle,
    description: input.description,
    siteName: site.name,
    locale: "en_US",
    images: [image],
  };

  let openGraph: Metadata["openGraph"];
  if (input.kind === "article") {
    openGraph = {
      ...common,
      type: "article",
      publishedTime: input.publishedTime,
      modifiedTime: input.modifiedTime ?? input.publishedTime,
      authors: [absoluteUrl("/about/")],
      tags: input.tags,
    };
  } else if (input.kind === "profile") {
    openGraph = { ...common, type: "profile", firstName: "Vipul", lastName: "Dadhich" };
  } else {
    openGraph = { ...common, type: "website" };
  }

  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    ...(input.keywords?.length ? { keywords: input.keywords } : {}),
    alternates: { canonical: url, types: feedAlternate },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: input.description,
      images: [image.url],
    },
  };
}
