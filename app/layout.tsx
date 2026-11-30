import type { Metadata } from "next";
import localFont from "next/font/local";
import ClipPaths from "@/components/ClipPaths";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import RevealObserver from "@/components/RevealObserver";
import "./globals.css";

// Same font files the original Webflow site loads from Google Fonts.
const boldonse = localFont({
  src: "./fonts/boldonse-latin.woff2",
  weight: "400",
  variable: "--font-boldonse",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  weight: "400 900",
  variable: "--font-dm-sans",
  display: "swap",
});

const playfair = localFont({
  src: "./fonts/playfair-display-latin.woff2",
  weight: "400 900",
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ureka - Your own marketing team",
  description:
    "Ureka builds dedicated marketing teams around every brand. Your team, your rekha.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${boldonse.variable} ${dmSans.variable} ${playfair.variable}`}
    >
      <body>
        <ClipPaths />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
