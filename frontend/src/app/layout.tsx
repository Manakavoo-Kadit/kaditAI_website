import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import { MotionConfig } from "motion/react";
import { CookieConsent } from "@/components/layout/CookieConsent";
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
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">
          {children}
          <CookieConsent />
        </MotionConfig>
      </body>
    </html>
  );
}
