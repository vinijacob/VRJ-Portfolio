"use client";

import type { TranslationKey } from "@/i18n";
import { useLanguage } from "@/i18n/LanguageProvider";

type PageHeadingProps = {
  titleKey: TranslationKey;
  subtitleKey?: TranslationKey;
};

export function PageHeading({ titleKey, subtitleKey }: PageHeadingProps) {
  const { t } = useLanguage();

  return (
    <header className="space-y-3 border-b border-ink pb-8">
      <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        {t(titleKey)}
      </h1>
      {subtitleKey && <p className="text-lg text-muted">{t(subtitleKey)}</p>}
    </header>
  );
}
