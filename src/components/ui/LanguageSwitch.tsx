"use client";

import { languages } from "@/i18n";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";

export function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t("language.label")}
      className="flex border border-ink font-mono text-xs shadow-hard-sm"
    >
      {languages.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setLanguage(option)}
          aria-pressed={language === option}
          className={cn(
            "px-2.5 py-2 uppercase",
            option !== languages[0] && "border-l border-ink",
            language === option
              ? "bg-ink text-background"
              : "bg-surface text-foreground hover:bg-surface-alt",
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
