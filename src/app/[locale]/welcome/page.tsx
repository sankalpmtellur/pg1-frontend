import { getTranslations } from "next-intl/server";

import { WelcomeExperience } from "@/components/shared/welcome-experience";

export default async function WelcomePage() {
  const t = await getTranslations("welcome");

  return <WelcomeExperience accessibleLabel={t("accessibleLabel")} />;
}
