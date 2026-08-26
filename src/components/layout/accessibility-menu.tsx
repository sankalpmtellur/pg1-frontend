"use client";

import { Eye, Minus, Plus, RotateCcw, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";

type TextScale = "small" | "default" | "large";

const preferenceEvent = "pg1-preferences-change";

function subscribePreferences(callback: () => void) {
  window.addEventListener(preferenceEvent, callback);
  return () => window.removeEventListener(preferenceEvent, callback);
}

function getTextScale(): TextScale {
  if (typeof window === "undefined") return "default";
  return (localStorage.getItem("pg1-text-scale") as TextScale | null) ?? "default";
}

function getBooleanPreference(key: string) {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(key) === "true";
}

export function AccessibilityMenu({
  labels,
}: Readonly<{
  labels: {
    button: string;
    title: string;
    increaseText: string;
    decreaseText: string;
    resetText: string;
    reduceMotion: string;
    highContrast: string;
    close: string;
  };
}>) {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const textScale = useSyncExternalStore(subscribePreferences, getTextScale, () => "default");
  const reduceMotion = useSyncExternalStore(
    subscribePreferences,
    () => getBooleanPreference("pg1-reduce-motion"),
    () => false,
  );
  const highContrast = useSyncExternalStore(
    subscribePreferences,
    () => getBooleanPreference("pg1-high-contrast"),
    () => false,
  );

  useEffect(() => {
    const root = document.documentElement;
    if (textScale === "default") delete root.dataset.textScale;
    else root.dataset.textScale = textScale;
    root.classList.toggle("reduce-motion", reduceMotion);
    root.classList.toggle("high-contrast", highContrast);
  }, [highContrast, reduceMotion, textScale]);

  function updateScale(nextScale: TextScale) {
    localStorage.setItem("pg1-text-scale", nextScale);
    if (nextScale === "default") delete document.documentElement.dataset.textScale;
    else document.documentElement.dataset.textScale = nextScale;
    window.dispatchEvent(new Event(preferenceEvent));
  }

  function updateReduceMotion(nextValue: boolean) {
    localStorage.setItem("pg1-reduce-motion", String(nextValue));
    document.documentElement.classList.toggle("reduce-motion", nextValue);
    window.dispatchEvent(new Event(preferenceEvent));
  }

  function updateHighContrast(nextValue: boolean) {
    localStorage.setItem("pg1-high-contrast", String(nextValue));
    document.documentElement.classList.toggle("high-contrast", nextValue);
    window.dispatchEvent(new Event(preferenceEvent));
  }

  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="accessibility-panel"
        aria-label={labels.button}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Eye aria-hidden="true" className="size-4 text-primary" />
        <span className="hidden 2xl:inline">{labels.button}</span>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="accessibility-panel"
            role="dialog"
            aria-label={labels.title}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.99 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.16, ease: "easeOut" }}
            className="absolute right-0 top-12 z-50 w-[min(20rem,calc(100vw-2rem))] rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-lg"
          >
          <div className="flex items-center justify-between gap-4 border-b border-border pb-3">
            <h2 className="text-sm font-semibold">{labels.title}</h2>
            <button
              type="button"
              aria-label={labels.close}
              onClick={() => setOpen(false)}
              className="rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm">{labels.increaseText}</span>
              <button
                type="button"
                aria-label={labels.increaseText}
                disabled={textScale === "large"}
                onClick={() => updateScale("large")}
                className="rounded-md border border-border p-2 hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Plus aria-hidden="true" className="size-4" />
              </button>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm">{labels.decreaseText}</span>
              <button
                type="button"
                aria-label={labels.decreaseText}
                disabled={textScale === "small"}
                onClick={() => updateScale("small")}
                className="rounded-md border border-border p-2 hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Minus aria-hidden="true" className="size-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => updateScale("default")}
              className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-sm hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"
            >
              <RotateCcw aria-hidden="true" className="size-4 text-primary" />
              {labels.resetText}
            </button>
            <label className="flex items-center justify-between gap-3 rounded-md px-2 py-2 text-sm hover:bg-secondary">
              <span>{labels.reduceMotion}</span>
              <input
                type="checkbox"
                checked={reduceMotion}
                onChange={(event) => updateReduceMotion(event.target.checked)}
                className="size-4 accent-primary"
              />
            </label>
            <label className="flex items-center justify-between gap-3 rounded-md px-2 py-2 text-sm hover:bg-secondary">
              <span>{labels.highContrast}</span>
              <input
                type="checkbox"
                checked={highContrast}
                onChange={(event) => updateHighContrast(event.target.checked)}
                className="size-4 accent-primary"
              />
            </label>
          </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
