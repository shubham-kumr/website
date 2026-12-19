import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

// Free fonts: Clash Display + General Sans (Fontshare, ITF Free Font License),
// Instrument Serif + JetBrains Mono (Google Fonts, OFL). Self-hosted by next/font.
const display = localFont({
  src: [
    { path: "./fonts/clash-display-400.woff2", weight: "400" },
    { path: "./fonts/clash-display-500.woff2", weight: "500" },
    { path: "./fonts/clash-display-600.woff2", weight: "600" },
    { path: "./fonts/clash-display-700.woff2", weight: "700" },
  ],
  variable: "--ff-display",
  display: "swap",
});

const sans = localFont({
  src: [
    { path: "./fonts/general-sans-400.woff2", weight: "400" },
    { path: "./fonts/general-sans-500.woff2", weight: "500" },
    { path: "./fonts/general-sans-600.woff2", weight: "600" },
  ],
  variable: "--ff-sans",
  display: "swap",
});

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--ff-serif" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--ff-mono" });

export const metadata: Metadata = {
  title: "Shubham Kumar — Designer & Developer",
  description: "Shubham Kumar designs interfaces and builds them: UX, interface design, design systems and front-end development.",
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${serif.variable} ${mono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
