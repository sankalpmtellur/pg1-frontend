import type { Metadata } from "next";
import {
  Noto_Sans,
  Noto_Sans_Kannada,
  Noto_Sans_Tamil,
  Noto_Sans_Telugu,
  Noto_Serif,
} from "next/font/google";
import type { ReactNode } from "react";

import { GlobalProviders } from "@/providers/global-providers";

import "./globals.css";

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  display: "swap",
  subsets: ["latin", "devanagari"],
});

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  display: "swap",
  subsets: ["latin"],
});

const notoKannada = Noto_Sans_Kannada({
  variable: "--font-noto-kannada",
  display: "swap",
  subsets: ["kannada"],
});

const notoTamil = Noto_Sans_Tamil({
  variable: "--font-noto-tamil",
  display: "swap",
  subsets: ["tamil"],
});

const notoTelugu = Noto_Sans_Telugu({
  variable: "--font-noto-telugu",
  display: "swap",
  subsets: ["telugu"],
});

const notoMono = Noto_Sans({
  variable: "--font-noto-mono",
  display: "swap",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://pgplus1.vercel.app"),
  title: {
    default: "pg+1 — Citizen-first grievance assistance",
    template: "%s | pg+1",
  },
  description: "A modern, citizen-first public grievance platform for India.",
  openGraph: {
    type: "website",
    siteName: "pg+1",
    title: "pg+1 — Citizen-first grievance assistance",
    description: "A modern, citizen-first public grievance platform for India.",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        className={`${notoSans.variable} ${notoSerif.variable} ${notoKannada.variable} ${notoTamil.variable} ${notoTelugu.variable} ${notoMono.variable} min-h-screen antialiased`}
      >
        <GlobalProviders>{children}</GlobalProviders>
      </body>
    </html>
  );
}
