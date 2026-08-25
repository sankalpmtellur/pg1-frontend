"use client";

import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useLocale } from "next-intl";
import { startTransition, useEffect, useState } from "react";

const greetings = [
  "Namaste",
  "नमस्ते",
  "ನಮಸ್ಕಾರ",
  "வணக்கம்",
  "নমস্কার",
  "ਸਤ ਸ੍ਰੀ ਅਕਾਲ",
  "నమస్కారం",
  "નમસ્તે",
  "നമസ്കാരം",
] as const;

const locales = [
  { value: "en", label: "English" },
  { value: "hi", label: "हिन्दी" },
  { value: "kn", label: "ಕನ್ನಡ" },
] as const;

type WelcomeCopy = Readonly<{
  skipToContent: string;
  greetingLabel: string;
  headline: string;
  description: string;
  continueLabel: string;
  chooseLanguage: string;
  government: string;
  prototype: string;
}>;

export function WelcomeExperience({ copy }: Readonly<{ copy: WelcomeCopy }>) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const [greetingIndex, setGreetingIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setGreetingIndex((index) => (index + 1) % greetings.length);
    }, 3600);

    return () => window.clearInterval(timer);
  }, []);

  function changeLocale(nextLocale: string) {
    if (nextLocale === locale) return;

    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  }

  return (
    <main className="relative isolate flex min-h-[100dvh] flex-col overflow-hidden bg-background">
      <a
        href="#welcome-main"
        className="fixed left-4 top-4 z-50 -translate-y-24 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-transform focus:translate-y-0"
      >
        {copy.skipToContent}
      </a>
      <div aria-hidden="true" className="welcome-pattern pointer-events-none absolute inset-0 opacity-70" />
      <div aria-hidden="true" className="welcome-orb welcome-orb-top pointer-events-none absolute" />
      <div aria-hidden="true" className="welcome-orb welcome-orb-bottom pointer-events-none absolute" />

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <Link href="/" aria-label="pg+1" className="font-display text-2xl font-semibold tracking-[-0.05em] text-primary">
          pg<span className="text-accent">+1</span>
        </Link>
        <p className="text-right text-[0.68rem] font-medium uppercase tracking-[0.14em] text-muted-foreground sm:text-xs">
          {copy.government}
        </p>
      </header>

      <section id="welcome-main" className="relative z-10 flex flex-1 items-center justify-center px-5 py-10 sm:px-8 sm:py-16" aria-labelledby="welcome-title" tabIndex={-1}>
        <div className="flex w-full max-w-3xl flex-col items-center text-center">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            aria-hidden="true"
            className="mb-8 flex size-16 items-center justify-center rounded-[1.4rem] border border-accent/25 bg-accent/10 text-3xl shadow-[0_16px_50px_-24px_var(--accent)] sm:mb-10 sm:size-20 sm:text-4xl"
          >
            🙏
          </motion.div>

          <p className="type-label mb-5 text-muted-foreground">{copy.greetingLabel}</p>
          <div aria-hidden="true" className="flex h-20 items-center justify-center overflow-hidden sm:h-24">
            <AnimatePresence initial={false} mode="wait">
              <motion.p
                key={greetings[greetingIndex]}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -18 }}
                transition={{ duration: reducedMotion ? 0.01 : 0.5, ease: "easeOut" }}
                className="font-display text-[clamp(2.4rem,8vw,5.5rem)] font-semibold leading-none tracking-[-0.055em] text-primary"
              >
                {greetings[greetingIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <h1 id="welcome-title" className="type-h1 mt-6 max-w-2xl text-foreground sm:mt-8">
            {copy.headline}
          </h1>
          <p className="type-body-large mt-5 max-w-xl text-muted-foreground">{copy.description}</p>

          <Link
            href="/"
            className="group mt-9 inline-flex min-h-12 items-center gap-3 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_16px_35px_-18px_var(--primary)] transition-[transform,background-color,box-shadow] hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-[0_20px_40px_-18px_var(--primary)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:mt-10"
          >
            {copy.continueLabel}
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <div className="mt-12 sm:mt-14">
            <p className="type-label text-muted-foreground">{copy.chooseLanguage}</p>
            <div role="group" aria-label={copy.chooseLanguage} className="mt-3 flex flex-wrap justify-center gap-2">
              {locales.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={locale === item.value}
                  onClick={() => changeLocale(item.value)}
                  className="min-h-10 rounded-lg border border-border bg-background/80 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring aria-pressed:border-primary aria-pressed:bg-secondary aria-pressed:text-primary"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-5 text-center sm:px-8 lg:px-10">
        <p className="type-caption">{copy.prototype}</p>
      </footer>
    </main>
  );
}
