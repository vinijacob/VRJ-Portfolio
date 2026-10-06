"use client";

import { useTheme } from "next-themes";
import { storeSessionLanguage, useLanguage } from "@/i18n/LanguageProvider";
import { saveCookieConsent, useCookieConsentStatus } from "@/lib/cookieConsent";

export function useCookieConsent() {
  const status = useCookieConsentStatus();
  const { language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();

  function accept() {
    saveCookieConsent("accepted");
    storeSessionLanguage();
    if (theme && theme !== "system") setTheme(theme);
  }

  function reject() {
    saveCookieConsent("rejected");
    setLanguage(language);
  }

  return { status, accept, reject };
}
