import { useTranslations } from "next-intl";

export function GovernmentStrip() {
  const t = useTranslations("civic");

  return (
    <div className="border-b border-border bg-secondary/65 text-secondary-foreground">
      <div className="mx-auto flex min-h-9 w-full max-w-7xl items-center justify-between gap-4 px-5 text-xs sm:px-8 lg:px-10">
        <p className="font-medium tracking-wide">{t("governmentOfIndia")}</p>
        <p className="text-secondary-foreground/70">{t("bharatSarkar")}</p>
      </div>
    </div>
  );
}
