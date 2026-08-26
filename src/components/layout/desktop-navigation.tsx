"use client";

import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/navigation";

type NavigationItem = Readonly<{
  href: string;
  label: string;
}>;

export function DesktopNavigation({ items, label }: Readonly<{ items: readonly NavigationItem[]; label: string }>) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className="hidden items-center gap-1 xl:flex">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          className={pathname === item.href ? "rounded-lg border-b-2 border-primary px-3 py-2 text-sm font-semibold text-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring" : "rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:text-foreground"}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
