import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Message sent",
  description: "Your message to Vipul Dadhich has been sent.",
  robots: { index: false, follow: true },
};

export default function MessageSentPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
        <h1 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl">Message sent</h1>
        <p className="mt-5 text-base leading-8 text-ink-soft">
          Thank you. Your message is on its way to Vipul.
        </p>
        <Link href="/blog/" className="mt-8 inline-block text-sm font-medium text-cyan hover:underline">
          Read the blog →
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
