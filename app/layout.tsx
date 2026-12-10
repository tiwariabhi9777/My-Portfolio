import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageTransition } from "@/components/layout/PageTransition";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { SITE_CONFIG } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: SITE_CONFIG.siteTitle,
    template: `%s | ${SITE_CONFIG.author}`,
  },
  description: SITE_CONFIG.siteDescription,
  keywords: [
    "Abhinav Tiwari",
    "Software Developer",
    "AI Engineer",
    "Machine Learning",
    "Generative AI",
    "Cybersecurity",
    "Cloud Computing",
    "Python Developer",
    "Developer Portfolio",
  ],
  authors: [{ name: SITE_CONFIG.author }],
  creator: SITE_CONFIG.author,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.siteUrl,
    title: SITE_CONFIG.siteTitle,
    description: SITE_CONFIG.siteDescription,
    siteName: SITE_CONFIG.siteName,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.siteTitle,
    description: SITE_CONFIG.siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-obsidian font-sans text-white antialiased selection:bg-electric-green/30 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-electric-green focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian"
        >
          Skip to main content
        </a>

        <CustomCursor />

        <div className="relative flex min-h-screen flex-col">
          {/* Subtle ambient background grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 bg-grid-pattern bg-[size:48px_48px] opacity-60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed left-1/2 top-0 -z-10 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-violet/10 blur-[120px]"
          />

          <Navbar />

          <main id="main-content" className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>

          <Footer />
        </div>

        <ScrollToTop />
      </body>
    </html>
  );
}
