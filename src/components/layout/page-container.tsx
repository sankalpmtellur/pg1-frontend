import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function PageContainer({
  children,
  className,
}: Readonly<{ children: ReactNode; className?: string }>) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10", className)}>{children}</div>;
}

export function PageSection({
  children,
  className,
}: Readonly<{ children: ReactNode; className?: string }>) {
  return <section className={cn("py-12 sm:py-16", className)}>{children}</section>;
}
