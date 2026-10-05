import type { Language, Localized } from "@/i18n";

export function localize(field: Localized, language: Language): string {
  return field[language];
}
