import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "hi", "kn", "ta", "te"],
  defaultLocale: "en",
});
