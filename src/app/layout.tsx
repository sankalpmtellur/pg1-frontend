import type { Metadata } from "next";
import { Noto_Sans, Noto_Sans_Kannada, Noto_Serif } from "next/font/google";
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

const notoMono = Noto_Sans({
  variable: "--font-noto-mono",
  display: "swap",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "pg+1 | Citizen-first public grievance platform",
    template: "%s | pg+1",
  },
  description: "A modern, citizen-first public grievance platform for India.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${notoSans.variable} ${notoSerif.variable} ${notoKannada.variable} ${notoMono.variable} min-h-screen antialiased`}
      >
        <GlobalProviders>{children}</GlobalProviders>
      </body>
    </html>
  );
}
