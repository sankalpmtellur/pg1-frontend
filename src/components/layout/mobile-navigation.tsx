"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

type NavigationItem = Readonly<{
  href: string;
  label: string;
}>;

export function MobileNavigation({
  items,
  signIn,
  closeLabel,
  menuLabel,
  children,
}: Readonly<{
  items: readonly NavigationItem[];
  signIn: string;
  closeLabel: string;
  menuLabel: string;
  children: ReactNode;
}>) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation-drawer"
        aria-label={menuLabel}
        onClick={() => setOpen(true)}
        className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Menu aria-hidden="true" className="size-5" />
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 xl:hidden" role="presentation">
          <button
            type="button"
            aria-label={closeLabel}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-foreground/40 backdrop-blur-[2px]"
          />
          <aside
            id="mobile-navigation-drawer"
            aria-label={menuLabel}
            className="absolute right-0 top-0 flex h-full w-[min(22rem,88vw)] flex-col overflow-y-auto bg-background p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border pb-5">
              <span className="text-lg font-bold tracking-[-0.035em] text-foreground">CPGRAMS</span>
              <button
                type="button"
                aria-label={closeLabel}
                onClick={() => setOpen(false)}
                className="inline-flex size-10 items-center justify-center rounded-lg border border-border hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <nav aria-label={menuLabel} className="flex flex-col gap-1 py-6">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={pathname === item.href ? "rounded-lg border-l-2 border-primary bg-secondary px-3 py-3 text-base font-semibold text-foreground focus-visible:ring-2 focus-visible:ring-ring" : "rounded-lg px-3 py-3 text-base font-medium hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="space-y-3 border-t border-border pt-5">{children}</div>
            <Link
              href="/signin"
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring"
            >
              {signIn}
            </Link>
          </aside>
        </div>
      ) : null}
    </>
  );
}
