"use client";

import { useCookieConsent } from "@/components/layout/useCookieConsent";
import { Button } from "@/components/ui/Button";
import type { TranslationKey } from "@/i18n";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { CookieConsentStatus } from "@/lib/cookieConsent";

const statusKeys: Record<CookieConsentStatus, TranslationKey | null> = {
  accepted: "cookies.statusAccepted",
  rejected: "cookies.statusRejected",
  undecided: "cookies.statusUndecided",
  unknown: null,
};

export function CookieConsentChoice() {
  const { t } = useLanguage();
  const { status, accept, reject } = useCookieConsent();
  const statusKey = statusKeys[status];

  return (
    <div className="space-y-4 border border-ink bg-surface p-5 shadow-hard">
      <p aria-live="polite" className="min-h-6 text-sm">
        {statusKey && (
          <>
            <span className="font-mono text-xs tracking-[0.15em] text-muted uppercase">
              {t("cookies.statusLabel")}
            </span>{" "}
            {t(statusKey)}
          </>
        )}
      </p>
      <div className="flex flex-wrap gap-3">
        <Button
          variant="secondary"
          onClick={reject}
          aria-pressed={status === "rejected"}
        >
          {t("cookies.reject")}
        </Button>
        <Button onClick={accept} aria-pressed={status === "accepted"}>
          {t("cookies.accept")}
        </Button>
      </div>
    </div>
  );
}
