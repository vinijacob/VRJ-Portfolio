"use client";

import type { TranslationKey } from "@/i18n";
import { useLanguage } from "@/i18n/LanguageProvider";

type SectionHeadingProps = {
  id: string;
  index: string;
  titleKey: TranslationKey;
};

export function SectionHeading({ id, index, titleKey }: SectionHeadingProps) {
  const { t } = useLanguage();

  return (
    <div className="flex items-baseline gap-4">
      <span className="font-mono text-sm text-primary-strong">{index}</span>
      <h2
        id={id}
        className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
      >
        {t(titleKey)}
      </h2>
      <span aria-hidden className="h-px flex-1 self-center bg-ink" />
    </div>
  );
}
