import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/content";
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

const pagesBuild = process.env.GITHUB_PAGES === "true";
const publicOrigin = pagesBuild
  ? "https://vipulgary.github.io"
  : "https://vipuldadhich.com";
const publicBase = pagesBuild ? "/vipuldadhich" : "";

export const metadata: Metadata = {
  metadataBase: new URL(publicOrigin),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Vipul Dadhich",
    "Senior Solution Architect",
    "CTO",
    "VP of Engineering",
    "Adobe Commerce",
    "Magento",
    "Salesforce",
    "SAP S/4HANA",
    "Oracle NetSuite",
    "Microsoft Dynamics 365",
    "ANSI EDI",
    "Shopify",
    "Dubai",
    "fintech",
    "crypto",
    "OEMS",
    "AI architect",
  ],
  alternates: {
    canonical: `${publicBase}/`,
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: `${publicOrigin}${publicBase}/`,
    title: site.title,
    description: site.description,
    siteName: site.name,
    firstName: "Vipul",
    lastName: "Dadhich",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Vipul Dadhich — Fintech & Crypto CTO, Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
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
