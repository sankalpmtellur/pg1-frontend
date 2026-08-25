import { getTranslations } from "next-intl/server";

import { PageContainer, PageSection } from "@/components/layout/page-container";

export default async function LocaleHome() {
  const t = await getTranslations("app");

  return (
    <PageSection className="flex min-h-[28rem] items-center">
      <PageContainer>
        <section className="mx-auto w-full max-w-2xl rounded-3xl border border-border bg-card p-8 shadow-[0_20px_60px_-30px_var(--primary)] sm:p-12">
          <div className="mb-8 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
            {t("name")}
          </div>
          <h1 className="type-h1 max-w-xl text-foreground">{t("tagline")}</h1>
          <p className="type-body mt-6 max-w-lg text-muted-foreground">
            Foundation ready for multilingual, accessible public services.
          </p>
        </section>
      </PageContainer>
    </PageSection>
  );
}
