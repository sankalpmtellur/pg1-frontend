import type { Metadata } from "next";
import {
  Noto_Sans,
  Noto_Sans_Kannada,
  Noto_Sans_Tamil,
  Noto_Sans_Telugu,
  Plus_Jakarta_Sans,
} from "next/font/google";
import type { ReactNode } from "react";

import { GlobalProviders } from "@/providers/global-providers";

import "./globals.css";

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  display: "swap",
  subsets: ["latin", "devanagari"],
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

const portalSans = Plus_Jakarta_Sans({
  variable: "--font-portal-sans",
  display: "swap",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://pgplus1.vercel.app"),
  title: {
    default: "CPGRAMS — Centralized Public Grievance Redress And Monitoring System",
    template: "%s | CPGRAMS",
  },
  description: "Centralized Public Grievance Redress And Monitoring System for citizens.",
  openGraph: {
    type: "website",
    siteName: "CPGRAMS",
    title: "CPGRAMS — Centralized Public Grievance Redress And Monitoring System",
    description: "Centralized Public Grievance Redress And Monitoring System for citizens.",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${portalSans.variable} ${notoSans.variable} ${notoKannada.variable} ${notoTamil.variable} ${notoTelugu.variable} ${notoMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <GlobalProviders>{children}</GlobalProviders>
      </body>
    </html>
  );
}
