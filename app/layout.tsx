import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PremiumPreloader } from "@/components/premium-preloader";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  // 1. Required for Next.js to resolve relative URLs & OG images
  metadataBase: new URL("https://www.nomangulistan.com"),

  title: {
    default: "Noman Gulistan | Quran Academy Growth Specialist",
    template: "%s | Noman Gulistan",
  },
  description:
    "Meta Ads, WhatsApp lead routing and landing pages built exclusively for Quran academies. 9+ years, 1500+ academies, 30 Crore+ PKR ad spend managed.",
  keywords: [
    "Noman Gulistan",
    "Quran Academy Marketing",
    "Quran Academy Meta Ads",
    "Islamic Academy Lead Generation",
    "WhatsApp Lead Routing",
    "Online Quran Academy Growth",
  ],
  authors: [{ name: "Noman Gulistan", url: "https://www.nomangulistan.com" }],
  creator: "Noman Gulistan",

  // 2. Canonical URL (prevents duplicate www vs non-www issues)
  alternates: {
    canonical: "/",
  },

  // 3. Explicit permission for Googlebot to index
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // 4. WhatsApp / LinkedIn / Facebook link previews
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.nomangulistan.com",
    siteName: "Noman Gulistan",
    title: "Noman Gulistan | Quran Academy Growth Specialist",
    description:
      "Meta Ads, WhatsApp lead routing and landing pages built exclusively for Quran academies. 9+ years, 1500+ academies, 30 Crore+ PKR ad spend managed.",
    images: [
      {
        url: "/og-image.png", // Put a 1200x630 image named og-image.png in your /public folder
        width: 1200,
        height: 630,
        alt: "Noman Gulistan — Quran Academy Growth Specialist",
      },
    ],
  },

  // 5. X / Twitter preview card
  twitter: {
    card: "summary_large_image",
    title: "Noman Gulistan | Quran Academy Growth Specialist",
    description:
      "Meta Ads, WhatsApp lead routing and landing pages built exclusively for Quran academies.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0A0A0C",
};

// 6. Structured Data so Google recognizes Noman Gulistan as a real person/brand
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Noman Gulistan",
  url: "https://www.nomangulistan.com",
  jobTitle: "Quran Academy Growth Specialist",
  description:
    "Meta Ads, WhatsApp lead routing and landing pages built exclusively for Quran academies.",
  knowsAbout: [
    "Meta Ads",
    "Quran Academy Marketing",
    "Lead Generation",
    "WhatsApp Lead Routing",
    "Landing Page Optimization",
  ],
  sameAs: [
    // Add real social links here (e.g. LinkedIn, Instagram, Facebook)
    "https://www.facebook.com/nomangulistan0",
    "https://www.instagram.com/noman.gulistan",
    "https://www.instagram.com/noman._.gulistan",
    "https://www.linkedin.com/in/noman-gul-marketer",
    // add the exact LinkedIn URL here
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} bg-background`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PremiumPreloader />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
