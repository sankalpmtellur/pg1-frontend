import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <div className="flex min-h-[28rem] items-center justify-center px-5 py-16 sm:px-8">
      <section className="w-full max-w-xl rounded-3xl border border-border bg-card p-8 text-center sm:p-12">
        <p className="type-label text-accent">404</p>
        <h1 className="type-h2 mt-4 text-foreground">{t("title")}</h1>
        <p className="type-body-small mt-4 text-muted-foreground">{t("description")}</p>
        <Link href="/" className="mt-8 inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring">
          {t("home")}
        </Link>
      </section>
    </div>
  );
}
