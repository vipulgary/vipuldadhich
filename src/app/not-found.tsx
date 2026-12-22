import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The requested page is not part of Vipul Dadhich's portfolio.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6">
      <p className="text-[11px] uppercase tracking-[0.2em] text-amber">404</p>
      <h1 className="mt-3 font-serif text-4xl text-ink">Page not found</h1>
      <p className="mt-4 text-muted">The requested page is not part of this portfolio.</p>
      <Link href="/" className="mt-8 text-sm font-medium text-cyan hover:underline">
        Return to Vipul Dadhich
      </Link>
    </main>
  );
}
