import { Link } from "@/i18n/navigation";

type NavigationItem = Readonly<{
  href: string;
  label: string;
}>;

export function DesktopNavigation({ items }: Readonly<{ items: readonly NavigationItem[] }>) {
  return (
    <nav aria-label="Primary navigation" className="hidden items-center gap-1 xl:flex">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:text-foreground"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
