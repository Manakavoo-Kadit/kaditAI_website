import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import { MotionConfig } from "motion/react";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { PageIntroLoader } from "@/components/layout/PageIntroLoader";
import { RouteProgress } from "@/components/layout/RouteProgress";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

// Retained solely so existing /playground comparisons remain functional
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080a0f",
};

export const metadata: Metadata = {
  title: "KADIT.ai — Intelligence, engineered for what’s next.",
  description:
    "KADIT is an AI engineering and innovation partner. We explore emerging technologies, design intelligent systems and apply AI to the challenges that matter to your business.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-font="geist"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSans.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var r=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;var s=window.sessionStorage.getItem('kadit_intro_seen')==='1';document.documentElement.dataset.kaditIntro=(r||s)?'skip':'play';}catch(e){document.documentElement.dataset.kaditIntro='skip';}})();`,
          }}
        />
      </head>
      <body className="antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">
          <PageIntroLoader />
          <RouteProgress>{children}</RouteProgress>
          <CookieConsent />
        </MotionConfig>
      </body>
    </html>
  );
}
