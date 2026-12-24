import type { Metadata } from "next";
import { Geist_Mono, Instrument_Serif, Outfit } from "next/font/google";
import localFont from "next/font/local";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"], weight: ["300", "400", "500", "600"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// Hero headlines: a neat, elegant editorial serif.
const display = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
// Every other heading: Norwester (Jamie Wilson, SIL Open Font License 1.1, via @fontsource/norwester).
const norwester = localFont({ variable: "--font-norwester", src: "../../node_modules/@fontsource/norwester/files/norwester-latin-400-normal.woff2", weight: "400", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://tecnofyre.com"),
  title: { default: "Tecnofyre — Ideas on fyre, growth on autopilot", template: "%s — Tecnofyre" },
  description:
    "Tecnofyre builds websites, apps, CRM and AI automation that turn bold ideas into revenue, and keep it growing.",
  icons: { icon: "/logo.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${mono.variable} ${display.variable} ${norwester.variable} antialiased`}>
      <body>
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
        <Cursor />
      </body>
    </html>
  );
}
