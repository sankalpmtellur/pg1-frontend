import { LogIn } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { AccessibilityMenu } from "./accessibility-menu";
import { DesktopNavigation } from "./desktop-navigation";
import { GovernmentStrip } from "./government-strip";
import { LanguageSwitcher } from "./language-switcher";
import { MobileNavigation } from "./mobile-navigation";
import { ThemeSwitcher } from "./theme-switcher";

export function SiteHeader() {
  const tNav = useTranslations("navigation");
  const tUtility = useTranslations("utilities");
  const tAccess = useTranslations("accessibility");
  const tCommon = useTranslations("common");

  const items = [
    { href: "/", label: tNav("home") },
    { href: "/grievance/new", label: tNav("lodgeGrievance") },
    { href: "/grievance/track", label: tNav("trackGrievance") },
    { href: "/grievances", label: tNav("myGrievances") },
    { href: "/help", label: tNav("help") },
  ] as const;

  const accessibilityLabels = {
    button: tUtility("accessibility"),
    title: tAccess("title"),
    increaseText: tAccess("increaseText"),
    decreaseText: tAccess("decreaseText"),
    resetText: tAccess("resetText"),
    reduceMotion: tAccess("reduceMotion"),
    highContrast: tAccess("highContrast"),
    close: tCommon("close"),
  };

  return (
    <>
      <GovernmentStrip />
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex min-h-[4.5rem] items-center justify-between gap-3">
            <Link href="/" aria-label={tCommon("home")} className="flex min-w-0 items-center gap-3">
              <span className="font-display text-2xl font-semibold tracking-[-0.04em] text-primary sm:text-3xl">
                pg<span className="text-accent">+1</span>
              </span>
              <span className="hidden max-w-[11rem] border-l border-border pl-3 text-xs leading-4 text-muted-foreground sm:block">
                {tCommon("tagline")}
              </span>
            </Link>

            <div className="hidden items-center gap-4 xl:flex">
              <DesktopNavigation items={items} />
              <div className="flex items-center gap-2 border-l border-border pl-4">
                <LanguageSwitcher label={tUtility("language")} />
                <ThemeSwitcher label={tUtility("theme")} />
                <AccessibilityMenu labels={accessibilityLabels} />
                <Link
                  href="/signin"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <LogIn aria-hidden="true" className="size-4" />
                  {tNav("signIn")}
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-2 xl:hidden">
              <LanguageSwitcher label={tUtility("language")} />
              <MobileNavigation
                items={items}
                signIn={tNav("signIn")}
                closeLabel={tCommon("close")}
                menuLabel={tUtility("menu")}
              >
                <ThemeSwitcher label={tUtility("theme")} />
                <AccessibilityMenu labels={accessibilityLabels} />
              </MobileNavigation>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
