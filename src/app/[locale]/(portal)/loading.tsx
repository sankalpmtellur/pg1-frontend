export default function Loading() {
  return (
    <div className="flex min-h-[28rem] items-center justify-center px-5 py-16 sm:px-8">
      <div className="flex items-center gap-3 text-sm font-medium text-muted-foreground" role="status" aria-live="polite">
        <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-accent" />
        Loading CPGRAMS…
      </div>
    </div>
  );
}
