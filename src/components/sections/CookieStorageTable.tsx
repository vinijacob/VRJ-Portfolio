"use client";

import { storedPreferences } from "@/data/cookiePolicy";
import { useLanguage } from "@/i18n/LanguageProvider";
import { localize } from "@/lib/localize";

export function CookieStorageTable() {
  const { language, t } = useLanguage();

  const fields = [
    { labelKey: "cookies.storagePurpose", valueKey: "purpose" },
    { labelKey: "cookies.storageCategory", valueKey: "category" },
    { labelKey: "cookies.storageDuration", valueKey: "duration" },
  ] as const;

  return (
    <ul className="border-t border-ink">
      {storedPreferences.map((item) => (
        <li key={item.key} className="space-y-3 border-b border-border py-4">
          <p className="text-sm">
            <span className="sr-only">{t("cookies.storageName")}: </span>
            <code className="border border-border bg-surface px-2 py-1 font-mono text-xs">
              {item.key}
            </code>
          </p>
          <dl className="space-y-2 text-sm">
            {fields.map((field) => (
              <div
                key={field.valueKey}
                className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-4"
              >
                <dt className="pt-0.5 font-mono text-xs tracking-[0.15em] text-muted uppercase">
                  {t(field.labelKey)}
                </dt>
                <dd>{localize(item[field.valueKey], language)}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  );
}
