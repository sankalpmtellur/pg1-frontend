"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function Error({ reset }: Readonly<{ error: Error & { digest?: string }; reset: () => void }>) {
  const t = useTranslations("errors");

  return (
    <div className="flex min-h-[28rem] items-center justify-center px-5 py-16 sm:px-8">
      <section className="w-full max-w-xl rounded-3xl border border-border bg-card p-8 text-center sm:p-12" role="alert">
        <p className="type-label text-accent">CPGRAMS</p>
        <h1 className="type-h2 mt-4 text-foreground">{t("title")}</h1>
        <p className="type-body-small mt-4 text-muted-foreground">{t("description")}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <button type="button" onClick={reset} className="min-h-11 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring">
            {t("retry")}
          </button>
          <Link href="/" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-border px-5 py-3 text-sm font-semibold hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring">
            {t("home")}
          </Link>
        </div>
      </section>
    </div>
  );
}
