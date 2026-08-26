import { ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

export function SiteFooter() {
  const t = useTranslations("footer");
  const tNav = useTranslations("navigation");
  const tCommon = useTranslations("common");

  return (
    <footer className="border-t border-border bg-secondary/55">
      <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_repeat(3,1fr)] lg:gap-8">
          <div className="max-w-sm">
            <Link href="/" className="font-display text-2xl font-semibold tracking-[-0.04em] text-primary">
              pg<span className="text-accent">+1</span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">{t("description")}</p>
          </div>
          <FooterGroup title={t("servicesTitle")} links={[
            { label: tNav("lodgeGrievance"), href: "/grievance/new" },
            { label: tNav("trackGrievance"), href: "/grievance/track" },
            { label: tNav("myGrievances"), href: "/grievances" },
          ]} />
          <FooterGroup title={t("helpTitle")} links={[
            { label: t("helpCentre"), href: "/help" },
            { label: t("accessibility"), href: "/help" },
            { label: t("faqs"), href: "/help" },
            { label: t("contact"), href: "/help" },
          ]} />
          <FooterGroup title={t("governmentTitle")} links={[
            { label: t("aboutCpgrams"), href: "/help" },
            { label: t("privacy"), href: "/help" },
            { label: t("terms"), href: "/help" },
            { label: t("policies"), href: "/help" },
          ]} />
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs leading-5 text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{tCommon("prototypeDisclaimer")}</p>
          <a href="https://pgportal.gov.in" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium hover:text-foreground">
            {t("officialPortal")} <ExternalLink aria-hidden="true" className="size-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterGroup({
  title,
  links,
}: Readonly<{ title: string; links: readonly { label: string; href: string }[] }>) {
  return (
    <div>
      <h2 className="type-label text-foreground">{title}</h2>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
