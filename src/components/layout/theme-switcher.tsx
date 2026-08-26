"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const themes = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;

export function ThemeSwitcher({ label }: Readonly<{ label: string }>) {
  const { setTheme, theme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  const activeTheme = themes.find((item) => item.value === (mounted ? theme : "system")) ?? themes[2];
  const Icon = activeTheme.icon;

  return (
    <label className="relative inline-flex h-10 items-center rounded-lg border border-border bg-secondary/35 px-2 text-muted-foreground transition-colors hover:border-primary/40 hover:bg-secondary focus-within:ring-2 focus-within:ring-ring">
      <Icon aria-hidden="true" className="mr-1.5 size-4" />
      <span className="sr-only">{label}</span>
      <select
        aria-label={label}
        value={mounted ? theme ?? "system" : "system"}
        onChange={(event) => setTheme(event.target.value)}
        className="h-full appearance-none bg-transparent pr-4 text-sm font-medium text-foreground outline-none"
      >
        {themes.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
      <span aria-hidden="true" className="pointer-events-none absolute right-2 text-xs text-muted-foreground">
        ▾
      </span>
    </label>
  );
}
