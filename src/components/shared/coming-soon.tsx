import { useTranslations } from "next-intl";

import { PageContainer, PageSection } from "@/components/layout/page-container";

type NavigationKey =
  | "lodgeGrievance"
  | "trackGrievance"
  | "myGrievances"
  | "help"
  | "signIn";

export function ComingSoonPage({ titleKey }: Readonly<{ titleKey: NavigationKey }>) {
  const t = useTranslations("placeholder");
  const tNav = useTranslations("navigation");

  return (
    <PageSection className="flex min-h-[28rem] items-center">
      <PageContainer>
        <section className="mx-auto w-full max-w-2xl rounded-3xl border border-border bg-card p-8 sm:p-12" aria-labelledby="coming-soon-title">
          <p className="type-label text-primary">CPGRAMS</p>
          <h1 id="coming-soon-title" className="type-h1 mt-5 text-foreground">
            {tNav(titleKey)}
          </h1>
          <p className="type-body mt-5 max-w-xl text-muted-foreground">{t("comingSoon")}</p>
          <p className="type-body-small mt-3 max-w-xl text-muted-foreground">{t("foundation")}</p>
        </section>
      </PageContainer>
    </PageSection>
  );
}
