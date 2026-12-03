import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { OpsBeacon } from "@/components/OpsBeacon";
import { ChatWidget } from "@/components/ui/chat-widget";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const SITE = "https://www.creaivelabs.com"
const TITLE = "CreAIve Labs | The AI Operating System for Local Service Businesses"
const DESCRIPTION = "CreAIve Labs builds one AI operating system around your trade: it answers your phone, books customers, runs your ads, posts to your socials, tracks every dollar and tells you what your business needs next."

export const metadata: Metadata = {
  title: { default: TITLE, template: "%s | CreAIve Labs" },
  description: DESCRIPTION,
  applicationName: "CreAIve Labs",
  metadataBase: new URL(SITE),
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // Google Search Console ownership check: set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION to the code Search Console gives you.
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION.trim() } } : {}),
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    type: "website",
    url: SITE,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "CreAIve Labs",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "CreAIve Labs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

// Tells Google who the company is and the other ways people type its name, so brand searches find this site.
const NAMES = ["CreAIve", "Creaive Labs", "CreaiveLabs", "creaivelabs", "Create AI Labs", "CreAIve Labs AI"]
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE}/#organization`,
    name: "CreAIve Labs",
    alternateName: NAMES,
    url: SITE,
    logo: `${SITE}/creaivelabs-logo.svg`,
    email: "hello@creaivelabs.com",
    // Profiles owned by the company; add the Google Business Profile link here once it exists.
    sameAs: ["https://www.linkedin.com/company/creaivelabs"],
    description: DESCRIPTION,
    contactPoint: { "@type": "ContactPoint", contactType: "sales", email: "hello@creaivelabs.com", url: "https://cal.com/creaivelabs" },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE}/#website`,
    name: "CreAIve Labs",
    alternateName: NAMES,
    url: SITE,
    publisher: { "@id": `${SITE}/#organization` },
  },
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7.5' fill='%230d0d0d'/%3E%3Crect width='32' height='32' rx='7.5' fill='%23800000' fill-opacity='0.25'/%3E%3Cpath d='M16 7.5 L23.5 20.5 L8.5 20.5 Z' fill='none' stroke='%23800000' stroke-opacity='0.35' stroke-width='0.6'/%3E%3Cline x1='16' y1='15.5' x2='16' y2='9' stroke='%23c03030' stroke-width='1.1' stroke-opacity='0.80' stroke-linecap='round'/%3E%3Cline x1='16' y1='15.5' x2='22.5' y2='20' stroke='%23c03030' stroke-width='1.1' stroke-opacity='0.80' stroke-linecap='round'/%3E%3Cline x1='16' y1='15.5' x2='9.5' y2='20' stroke='%23c03030' stroke-width='1.1' stroke-opacity='0.80' stroke-linecap='round'/%3E%3Ccircle cx='16' cy='7.5' r='2.2' fill='%23e05555'/%3E%3Ccircle cx='22.5' cy='20.5' r='1.9' fill='%23c03535'/%3E%3Ccircle cx='9.5' cy='20.5' r='1.9' fill='%23c03535'/%3E%3Ccircle cx='16' cy='15.5' r='3.6' fill='%23cc2020'/%3E%3Ccircle cx='16' cy='15.5' r='1.6' fill='%23ff7070'/%3E%3C/svg%3E" />
        <link rel="shortcut icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full bg-background text-foreground">
        <OpsBeacon />
        {children}
        <ChatWidget />
        <Analytics />
      </body>
    </html>
  );
}
