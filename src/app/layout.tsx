import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
const sans = localFont({ src: "./fonts/geist-latin.woff2", variable: "--geist", weight: "100 900" });
const mono = localFont({ src: "./fonts/geist-mono-latin.woff2", variable: "--geist-mono", weight: "100 900" });

export const metadata: Metadata = {
  title: "CollegeAI — Explore sourced university records",
  description:
    "Explore sourced U.S. university records. Program and admissions coverage is in development.",
  keywords: [
    "college",
    "university",
    "AI",
    "recommendations",
    "study abroad",
    "India",
    "education",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} dark h-full antialiased`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
