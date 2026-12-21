import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/content";
import { absoluteUrl, siteOrigin, sitePath } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: absoluteUrl("/") }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  keywords: [
    "Vipul Dadhich",
    "Serial Entrepreneur",
    "CEO Dubai",
    "CTO Dubai",
    "CIO Dubai",
    "VC-funded founder",
    "Entire C-Suite",
    "crypto expert",
    "quant developer",
    "algorithmic trading",
    "trading systems",
    "market intelligence",
    "funding arbitrage strategy",
    "crypto chain analysis",
    "crypto custody",
    "auto-execution tools",
    "AI architecture implementation",
    "gap analysis",
    "business continuity",
    "low-latency delivery network",
    "high-frequency execution",
    "Fintech CTO",
    "Crypto CTO",
    "VP of Engineering",
    "Adobe Commerce architect",
    "Magento 2 architect",
    "Shopify developer",
    "Shopify Hydrogen",
    "BigCommerce full-stack developer",
    "Salesforce Financial Services Cloud",
    "Salesforce architect",
    "SAP S/4HANA",
    "Oracle NetSuite integration",
    "Microsoft Dynamics 365",
    "ANSI EDI",
    "MuleSoft",
    "subscription billing",
    "cross-border commerce",
    "automation market intelligence",
    "trading systems",
    "OEMS",
    "AI architect",
    "agentic workflows",
    "Dubai",
    "DIFC",
    "ADGM",
  ],
  alternates: {
    canonical: sitePath("/"),
    types: {
      "application/rss+xml": [
        { url: sitePath("/feed.xml"), title: `${site.name} — Whitepapers & Case Studies` },
      ],
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: absoluteUrl("/"),
    title: site.title,
    description: site.description,
    siteName: site.name,
    firstName: "Vipul",
    lastName: "Dadhich",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f1ea" },
    { media: "(prefers-color-scheme: dark)", color: "#07090d" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem("vd-theme");
    var theme = stored === "light" || stored === "dark" ? stored : "dark";
    document.documentElement.classList.add(theme);
    document.documentElement.style.colorScheme = theme;
  } catch (e) {
    document.documentElement.classList.add("dark");
    document.documentElement.style.colorScheme = "dark";
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd />
      </head>
      <body className="min-h-full bg-bg font-sans text-ink">{children}</body>
    </html>
  );
}
