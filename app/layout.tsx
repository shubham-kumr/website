import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Doto, Instrument_Serif, Inter_Tight, Caveat, JetBrains_Mono, Oswald, Unbounded } from "next/font/google";
import Booking from "@/components/Booking";
import FloatingButtons from "@/components/FloatingButtons";
import Footer from "@/components/Footer";
import InlineScript from "@/components/InlineScript";
import Newsletter from "@/components/Newsletter";
import SmoothScroll from "@/components/SmoothScroll";
import Toolbar from "@/components/Toolbar";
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
// Footer font: a close free match for the reference footer (swap here to change it)
const footer = Inter_Tight({ subsets: ["latin"], weight: ["400", "500"], variable: "--ff-footer" });
// Condensed caps for the landing intro and links
const cond = Oswald({ subsets: ["latin"], weight: ["400", "500"], variable: "--ff-cond" });
// Wordmark: a free geometric match for the reference
const wordmark = Unbounded({ subsets: ["latin"], weight: "700", variable: "--ff-wordmark" });
// Handwritten notes in the landing section
const hand = Caveat({ subsets: ["latin"], weight: "500", variable: "--ff-hand" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--ff-mono" });
// Dot-matrix digits for the footer clock; ROND makes the dots round
const dots = Doto({ subsets: ["latin"], axes: ["ROND"], variable: "--ff-dots" });

export const metadata: Metadata = {
  title: "Shubham Kumar — Websites for small businesses & startups",
  description: "I design and build fast, good-looking websites that bring you customers. Landing pages, business websites and custom web apps.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-intro="done" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${serif.variable} ${mono.variable} ${footer.variable} ${cond.variable} ${wordmark.variable} ${hand.variable} ${dots.variable} antialiased`}>
      <body>
        {/* Restore the visitor's saved theme before anything is painted */}
        <InlineScript html={`try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}`} />
        <SmoothScroll />
        <Toolbar />
        {children}
        <Newsletter />
        <Footer />
        <FloatingButtons />
        <Booking />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
