import { BrandWall } from "@/components/brand-wall";
import { Capabilities } from "@/components/capabilities";
import { CaseStudies } from "@/components/case-studies";
import { Contact } from "@/components/contact";
import { Credentials } from "@/components/credentials";
import { Experience } from "@/components/experience";
import { FeaturedProjects } from "@/components/featured-projects";
import { Hero } from "@/components/hero";
import { Profile } from "@/components/profile";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Stack } from "@/components/stack";
import { Whitepapers } from "@/components/whitepapers";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <BrandWall />
        <Profile />
        <Capabilities />
        <Experience />
        <CaseStudies />
        <FeaturedProjects />
        <Whitepapers />
        <Stack />
        <Credentials />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
