"use client";

import {
  cookiePolicySections,
  cookiePolicyUpdatedAt,
} from "@/data/cookiePolicy";
import { useLanguage } from "@/i18n/LanguageProvider";
import { localize } from "@/lib/localize";
import { CookieConsentChoice } from "./CookieConsentChoice";
import { CookieStorageTable } from "./CookieStorageTable";

const widgets = {
  storageTable: CookieStorageTable,
  consentChoice: CookieConsentChoice,
};

export function CookiePolicy() {
  const { language, t } = useLanguage();

  return (
    <div className="max-w-3xl space-y-12 pt-8">
      <p className="font-mono text-xs tracking-[0.15em] text-muted uppercase">
        {t("cookies.lastUpdated")} {localize(cookiePolicyUpdatedAt, language)}
      </p>

      {cookiePolicySections.map((section) => {
        const Widget = section.widget && widgets[section.widget];
        const titleId = `${section.id}-title`;

        return (
          <section
            key={section.id}
            aria-labelledby={titleId}
            className="space-y-4"
          >
            <h2
              id={titleId}
              className="font-display text-2xl font-semibold tracking-tight"
            >
              {localize(section.title, language)}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.pt} className="leading-relaxed">
                {localize(paragraph, language)}
              </p>
            ))}
            {Widget && <Widget />}
          </section>
        );
      })}
    </div>
  );
}
