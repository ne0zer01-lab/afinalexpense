import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { getSiteConfig } from "@/lib/content";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { ConsentBanner } from "@/components/ConsentBanner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

export function generateMetadata(): Metadata {
  const site = getSiteConfig();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: `${site.agencyName} | Independent Life Insurance in ${site.city}, ${site.stateAbbr}`,
      template: `%s | ${site.agencyName}`,
    },
    description: `Plain-language life insurance and final expense guidance for families in ${site.city}, ${site.state} and ${site.licensedStates.join(", ")}. Compare carriers with a licensed independent advisor.`,
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = getSiteConfig();

  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#4A5560]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#1F3A5F] focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <Header site={site} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer site={site} />
        <MobileBottomBar site={site} />
        <ConsentBanner />
      </body>
    </html>
  );
}
