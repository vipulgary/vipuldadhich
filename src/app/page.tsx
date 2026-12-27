import type { Metadata } from "next";
import { BrandWall } from "@/components/brand-wall";
import { Capabilities } from "@/components/capabilities";
import { CaseStudies } from "@/components/case-studies";
import { Contact } from "@/components/contact";
import { Credentials } from "@/components/credentials";
import { Experience } from "@/components/experience";
import { FeaturedProjects } from "@/components/featured-projects";
import { Hero } from "@/components/hero";
import { personId, StructuredData, websiteId } from "@/components/json-ld";
import { LatestPosts } from "@/components/latest-posts";
import { Leadership } from "@/components/leadership";
import { Profile } from "@/components/profile";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Stack } from "@/components/stack";
import { Whitepapers } from "@/components/whitepapers";
import { site } from "@/lib/content";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  kind: "profile",
  absoluteTitle: true,
  title: site.title,
  description: site.metaDescription,
  path: "/",
});

export default function Home() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": `${absoluteUrl("/")}#profile-page`,
          url: absoluteUrl("/"),
          name: site.title,
          description: site.metaDescription,
          inLanguage: "en",
          isPartOf: { "@id": websiteId },
          mainEntity: { "@id": personId },
        }}
      />
      <SiteHeader />
      <main id="main">
        <Hero />
        <BrandWall />
        <Profile />
        <Leadership />
        <Capabilities />
        <Experience />
        <CaseStudies />
        <FeaturedProjects />
        <LatestPosts />
        <Whitepapers />
        <Stack />
        <Credentials />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
