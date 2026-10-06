"use client";

import { ArrowUp } from "lucide-react";
import { useSyncExternalStore } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";

const SCROLL_THRESHOLD_PX = 400;
export const MAIN_CONTENT_ID = "main-content";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function isPastThreshold(): boolean {
  return window.scrollY > SCROLL_THRESHOLD_PX;
}

function isPastThresholdOnServer(): boolean {
  return false;
}

export function BackToTop() {
  const { t } = useLanguage();
  const isVisible = useSyncExternalStore(
    subscribeToScroll,
    isPastThreshold,
    isPastThresholdOnServer,
  );

  function scrollToTop() {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    document.getElementById(MAIN_CONTENT_ID)?.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={t("common.backToTop")}
      title={t("common.backToTop")}
      className={cn(
        "fixed right-4 bottom-6 z-10 flex size-11 items-center justify-center border border-ink bg-surface text-foreground shadow-hard transition-[opacity,translate,box-shadow,visibility] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none motion-reduce:transition-none sm:right-6",
        isVisible ? "visible opacity-100" : "invisible translate-y-2 opacity-0",
      )}
    >
      <ArrowUp aria-hidden className="size-5" />
    </button>
  );
}
