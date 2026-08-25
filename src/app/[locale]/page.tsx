import { getTranslations } from "next-intl/server";

export default async function LocaleHome() {
  const t = await getTranslations("app");

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="w-full max-w-2xl rounded-3xl border bg-card p-8 shadow-[0_20px_60px_-30px_var(--primary)] sm:p-12">
        <div className="mb-8 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
          {t("name")}
        </div>
        <h1 className="max-w-xl font-display text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
          {t("tagline")}
        </h1>
        <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground">
          Foundation ready for multilingual, accessible public services.
        </p>
      </section>
    </main>
  );
}
