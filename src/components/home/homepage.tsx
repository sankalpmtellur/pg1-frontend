import {
  ArrowRight,
  BadgeCheck,
  Bus,
  ChevronRight,
  CircleHelp,
  CreditCard,
  FileCheck,
  FileText,
  GraduationCap,
  HeartPulse,
  Landmark,
  Lightbulb,
  Mail,
  MessageCircle,
  MoreHorizontal,
  Phone,
  Train,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PageContainer, PageSection } from "@/components/layout/page-container";
import { Link } from "@/i18n/navigation";

const actions = [
  { key: "lodge", href: "/grievance/new", icon: FileText },
  { key: "track", href: "/grievance/track", icon: FileCheck },
  { key: "ask", href: "/help", icon: MessageCircle },
] as const;

const categories = [
  { key: "pension", icon: Landmark },
  { key: "banking", icon: CreditCard },
  { key: "railways", icon: Train },
  { key: "postal", icon: Mail },
  { key: "telecom", icon: Phone },
  { key: "roads", icon: Bus },
  { key: "education", icon: GraduationCap },
  { key: "health", icon: HeartPulse },
  { key: "schemes", icon: BadgeCheck },
  { key: "other", icon: MoreHorizontal },
] as const;

const helpItems = [
  { key: "help", icon: CircleHelp },
  { key: "accessibility", icon: HeartPulse },
  { key: "faqs", icon: MessageCircle },
  { key: "language", icon: Landmark },
] as const;

export async function HomePage() {
  const t = await getTranslations("home");

  return (
    <div className="bg-background">
      <PageSection className="border-b border-border bg-background pb-14 pt-12 sm:pb-20 sm:pt-16 lg:pt-20">
        <PageContainer>
          <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,25rem)] lg:gap-16">
            <div className="max-w-3xl">
              <p className="type-label text-primary">{t("hero.eyebrow")}</p>
              <h1 className="type-display mt-5 max-w-3xl text-foreground">{t("hero.title")}</h1>
              <p className="type-body-large mt-6 max-w-2xl text-muted-foreground">{t("hero.description")}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/grievance/new" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-base font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring">
                  {t("actions.lodge.title")}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <Link href="/grievance/track" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 text-base font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring">
                  {t("actions.track.title")}
                </Link>
              </div>
            </div>
            <div className="border-l-4 border-accent bg-secondary/45 p-5 sm:p-6">
              <p className="type-label text-primary">{t("hero.noteLabel")}</p>
              <p className="mt-3 text-base leading-7 text-foreground">{t("hero.note")}</p>
            </div>
          </div>
        </PageContainer>
      </PageSection>

      <PageSection aria-labelledby="primary-actions-heading" className="pb-14 pt-12 sm:pb-20 sm:pt-16">
        <PageContainer>
          <SectionIntro id="primary-actions-heading" eyebrow={t("actions.eyebrow")} title={t("actions.heading")} description={t("actions.description")} />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {actions.map((action) => {
              const Icon = action.icon;
              const isAssistant = action.key === "ask";
              return (
                <Link key={action.key} href={action.href} className={`group flex min-h-52 flex-col border p-6 shadow-sm transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring ${isAssistant ? "border-accent/35 bg-accent/10 hover:border-accent/60" : "border-border bg-card hover:border-primary/50"}`}>
                  <span className={`flex size-11 items-center justify-center rounded-lg text-primary ${isAssistant ? "bg-accent/20" : "bg-secondary"}`}><Icon aria-hidden="true" className="size-5" /></span>
                  <span className="mt-6 text-xl font-semibold text-foreground">{t(`actions.${action.key}.title`)}</span>
                  <span className="mt-2 text-sm leading-6 text-muted-foreground">{t(`actions.${action.key}.description`)}</span>
                  {isAssistant ? <span className="mt-4 w-fit rounded-md bg-background/70 px-2 py-1 text-xs font-semibold text-secondary-foreground">{t("actions.future")}</span> : null}
                  <span className="mt-auto flex items-center gap-1 pt-6 text-sm font-semibold text-primary">{t("actions.open")}<ChevronRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" /></span>
                </Link>
              );
            })}
          </div>
        </PageContainer>
      </PageSection>

      <PageSection aria-labelledby="categories-heading" className="border-y border-border bg-secondary/35">
        <PageContainer>
          <SectionIntro id="categories-heading" eyebrow={t("categories.eyebrow")} title={t("categories.heading")} description={t("categories.description")} />
          <div className="mt-8 flex snap-x gap-3 overflow-x-auto pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
            {categories.map((category) => {
              const Icon = category.icon;
              return <div key={category.key} className="flex min-w-[13.5rem] snap-start items-center gap-3 border border-border bg-card p-4 lg:min-w-0"><Icon aria-hidden="true" className="size-5 shrink-0 text-primary" /><span className="text-sm font-medium leading-5 text-foreground">{t(`categories.items.${category.key}`)}</span></div>;
            })}
          </div>
          <p className="mt-5 text-xs leading-5 text-muted-foreground">{t("categories.disclaimer")}</p>
        </PageContainer>
      </PageSection>

      <PageSection aria-labelledby="helps-heading">
        <PageContainer>
          <SectionIntro id="helps-heading" eyebrow={t("helps.eyebrow")} title={t("helps.heading")} description={t("helps.description")} />
          <div className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-3 md:gap-10">
            {(["understand", "guide", "follow"] as const).map((key, index) => <div key={key}><span className="font-mono text-sm font-semibold text-accent">0{index + 1}</span><h3 className="mt-4 text-xl font-semibold text-foreground">{t(`helps.items.${key}.title`)}</h3><p className="mt-2 max-w-sm text-base leading-7 text-muted-foreground">{t(`helps.items.${key}.description`)}</p></div>)}
          </div>
        </PageContainer>
      </PageSection>

      <PageSection aria-labelledby="process-heading" className="border-y border-border bg-secondary/65">
        <PageContainer>
          <div className="max-w-2xl"><p className="type-label text-primary">{t("process.eyebrow")}</p><h2 id="process-heading" className="type-h2 mt-4 text-foreground">{t("process.heading")}</h2><p className="type-body mt-4 text-muted-foreground">{t("process.description")}</p></div>
          <div className="mt-10 grid gap-8 md:grid-cols-4 md:gap-4">
            {(["tell", "submit", "track", "review"] as const).map((key, index) => <div key={key} className="relative border-t border-primary/20 pt-5 md:pr-5"><span className="font-mono text-sm font-semibold text-primary">0{index + 1}</span><h3 className="mt-3 text-lg font-semibold text-foreground">{t(`process.steps.${key}.title`)}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{t(`process.steps.${key}.description`)}</p>{index < 3 ? <ArrowRight aria-hidden="true" className="absolute right-0 top-5 hidden size-4 text-primary/45 md:block" /> : null}</div>)}
          </div>
        </PageContainer>
      </PageSection>

      <PageSection aria-labelledby="track-callout-heading" className="pb-14 sm:pb-20">
        <PageContainer><div className="flex flex-col gap-6 border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8"><div className="flex items-start gap-4"><span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary"><FileCheck aria-hidden="true" className="size-5" /></span><div><h2 id="track-callout-heading" className="text-xl font-semibold text-foreground">{t("track.heading")}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{t("track.description")}</p></div></div><Link href="/grievance/track" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-primary px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring">{t("track.cta")}<ArrowRight aria-hidden="true" className="size-4" /></Link></div></PageContainer>
      </PageSection>

      <PageSection aria-labelledby="notices-heading" className="border-y border-border bg-secondary/35">
        <PageContainer>
          <SectionIntro id="notices-heading" eyebrow={t("notices.eyebrow")} title={t("notices.heading")} description={t("notices.description")} />
          <div className="mt-8 grid gap-4 md:grid-cols-3">{(["scope", "otherService", "beforeSubmit"] as const).map((key) => <article key={key} className="border border-border bg-card p-5"><span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary"><Lightbulb aria-hidden="true" className="size-4" />{t("notices.prototype")}</span><h3 className="mt-5 text-lg font-semibold text-foreground">{t(`notices.items.${key}.title`)}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{t(`notices.items.${key}.description`)}</p></article>)}</div>
        </PageContainer>
      </PageSection>

      <PageSection aria-labelledby="help-heading">
        <PageContainer>
          <SectionIntro id="help-heading" eyebrow={t("helpSection.eyebrow")} title={t("helpSection.heading")} description={t("helpSection.description")} />
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{helpItems.map((item) => { const Icon = item.icon; return <Link key={item.key} href="/help" className="flex min-h-24 items-center gap-3 border border-border bg-card p-4 transition-colors hover:border-primary/50 hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"><Icon aria-hidden="true" className="size-5 shrink-0 text-primary" /><span className="text-sm font-semibold text-foreground">{t(`helpSection.items.${item.key}`)}</span></Link>; })}</div>
        </PageContainer>
      </PageSection>
    </div>
  );
}

function SectionIntro({ id, eyebrow, title, description }: Readonly<{ id?: string; eyebrow: string; title: string; description: string }>) {
  return <div className="max-w-2xl"><p className="type-label text-primary">{eyebrow}</p><h2 id={id} className="type-h2 mt-4 text-foreground">{title}</h2><p className="type-body mt-4 text-muted-foreground">{description}</p></div>;
}
