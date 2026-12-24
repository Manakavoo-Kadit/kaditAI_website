import type { Metadata } from "next";
import {
  Instrument_Sans,
  IBM_Plex_Mono,
  Geist,
  Geist_Mono,
} from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "KADIT.ai — Design Playground (Phase D)",
  description:
    "Isolated Phase D visual design playground for evaluating KADIT.ai editorial concepts, 3D motifs, typography pairings, and interactive simulations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-font="instrument"
      className={`${instrumentSans.variable} ${ibmPlexMono.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
