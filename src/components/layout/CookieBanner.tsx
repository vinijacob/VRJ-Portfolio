"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { cookiePolicyHref } from "@/data/navigation";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useCookieConsent } from "./useCookieConsent";

export function CookieBanner() {
  const { t } = useLanguage();
  const { status, accept, reject } = useCookieConsent();

  if (status !== "undecided") return null;

  return (
    <section
      aria-labelledby="cookie-banner-title"
      className="fixed inset-x-4 bottom-4 z-20 space-y-3 border border-ink bg-surface p-5 shadow-hard sm:right-auto sm:left-6 sm:max-w-md"
    >
      <h2
        id="cookie-banner-title"
        className="font-display text-lg font-semibold"
      >
        {t("cookies.bannerTitle")}
      </h2>
      <p className="text-sm leading-relaxed text-muted">
        {t("cookies.bannerText")}
      </p>
      <Link
        href={cookiePolicyHref}
        className="inline-block font-mono text-xs text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary-strong hover:decoration-current"
      >
        {t("cookies.learnMore")}
      </Link>
      <div className="flex flex-wrap gap-3 pt-1">
        <Button variant="secondary" onClick={reject}>
          {t("cookies.reject")}
        </Button>
        <Button onClick={accept}>{t("cookies.accept")}</Button>
      </div>
    </section>
  );
}
