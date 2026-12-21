import { Capabilities } from "@/components/capabilities";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Profile } from "@/components/profile";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Stack } from "@/components/stack";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Profile />
        <Capabilities />
        <Experience />
        <Stack />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
