import type { Metadata } from "next";
import localFont from "next/font/local";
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
  title: "Agenflow - Digital Agency",
  description:
    "A results-driven digital agency helping startups and businesses grow online through strategy, development, and marketing.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${boldonse.variable} ${dmSans.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
