import en from "./en.json";
import pt from "./pt.json";

export const languages = ["pt", "en"] as const;

export type Language = (typeof languages)[number];

export type Localized = Record<Language, string>;

export const defaultLanguage: Language = "pt";

export const htmlLangByLanguage: Record<Language, string> = {
  pt: "pt-BR",
  en: "en",
};

type Dictionary = typeof pt;

type DotPaths<Node, Prefix extends string = ""> = {
  [Key in keyof Node & string]: Node[Key] extends string
    ? `${Prefix}${Key}`
    : DotPaths<Node[Key], `${Prefix}${Key}.`>;
}[keyof Node & string];

export type TranslationKey = DotPaths<Dictionary>;

const dictionaries: Record<Language, Dictionary> = { pt, en };

export function isLanguage(value: unknown): value is Language {
  return languages.includes(value as Language);
}

export function translate(language: Language, key: TranslationKey): string {
  const value = key
    .split(".")
    .reduce<unknown>(
      (node, segment) =>
        (node as Record<string, unknown> | undefined)?.[segment],
      dictionaries[language],
    );
  return typeof value === "string" ? value : key;
}
