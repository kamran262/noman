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
  title: {
    default: "Noman Gulistan | Quran Academy Growth Specialist",
    template: "%s | Noman Gulistan",
  },
  description:
    "Meta Ads, WhatsApp lead routing and landing pages built exclusively for Quran academies. 9+ years, 1500+ academies, 30 Crore+ PKR ad spend managed.",
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0A0A0C",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} bg-background`}>
      <body className="antialiased">
        <PremiumPreloader />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
