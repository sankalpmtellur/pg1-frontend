import { getTranslations } from "next-intl/server";

import { WelcomeExperience } from "@/components/shared/welcome-experience";

export default async function WelcomePage() {
  const t = await getTranslations("welcome");
  const tCommon = await getTranslations("common");

  return (
    <WelcomeExperience
      copy={{
        skipToContent: tCommon("skipToContent"),
        greetingLabel: t("greetingLabel"),
        headline: t("headline"),
        description: t("description"),
        continueLabel: t("continue"),
        chooseLanguage: t("chooseLanguage"),
        government: t("government"),
        prototype: t("prototype"),
      }}
    />
  );
}
