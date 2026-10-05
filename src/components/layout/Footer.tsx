"use client";

import { fullName } from "@/data/about";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-ink">
      <p className="mx-auto max-w-5xl px-4 py-6 font-mono text-xs text-muted">
        © {new Date().getFullYear()} {fullName}. {t("footer.rights")}
      </p>
    </footer>
  );
}
