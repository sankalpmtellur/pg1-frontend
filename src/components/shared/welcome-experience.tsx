"use client";

import { useRouter } from "@/i18n/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLocale } from "next-intl";
import { useEffect, useState } from "react";

const greetings = [
  { text: "Namaste", fontClass: "font-welcome" },
  { text: "नमस्ते", fontClass: "font-welcome" },
  { text: "ನಮಸ್ಕಾರ", fontClass: "font-kannada" },
  { text: "வணக்கம்", fontClass: "font-tamil" },
  { text: "నమస్కారం", fontClass: "font-telugu" },
] as const;

export function WelcomeExperience({ accessibleLabel }: Readonly<{ accessibleLabel: string }>) {
  const locale = useLocale();
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const [greetingIndex, setGreetingIndex] = useState(0);

  useEffect(() => {
    const greetingTimer = window.setInterval(() => {
      setGreetingIndex((index) => (index + 1) % greetings.length);
    }, 900);
    const redirectTimer = window.setTimeout(() => {
      router.replace("/", { locale });
    }, 5000);

    return () => {
      window.clearInterval(greetingTimer);
      window.clearTimeout(redirectTimer);
    };
  }, [locale, router]);

  return (
    <main className="flex min-h-[100dvh] items-center justify-center overflow-hidden bg-black text-white">
      <h1 className="sr-only">{accessibleLabel}</h1>
      <div aria-hidden="true" className="relative flex min-h-[clamp(7rem,20vw,12rem)] w-full max-w-[min(90vw,56rem)] items-center justify-center overflow-visible px-4 text-center">
        <AnimatePresence initial={false} mode="wait">
          <motion.p
            key={greetings[greetingIndex].text}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, rotateX: -90, y: 20 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, rotateX: 90, y: -20 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.26, ease: "easeOut" }}
            className={`absolute inset-0 flex items-center justify-center py-4 text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-[1.3] tracking-[-0.045em] ${greetings[greetingIndex].fontClass}`}
          >
            {greetings[greetingIndex].text}
          </motion.p>
        </AnimatePresence>
      </div>
    </main>
  );
}
