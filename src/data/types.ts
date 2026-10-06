import type { Localized, TranslationKey } from "@/i18n";

export type Photo = {
  src: string;
  alt: Localized;
  caption: Localized;
};

export type Fact = {
  id: string;
  label: Localized;
  value: Localized;
};

export type Hobby = {
  id: string;
  title: Localized;
  description: Localized;
};

export type Project = {
  id: string;
  name: string;
  role?: Localized;
  description: Localized;
  stack: string[];
  repoUrl: string;
  demoUrl?: string;
  start: string;
  end?: string;
};

export type JourneyType = "education" | "work" | "project";

export type JourneyItem = {
  id: string;
  type: JourneyType;
  start: string;
  end?: string;
  title: Localized;
  organization: string;
  location: Localized;
  description: Localized;
};

export type Contact = {
  id: "email" | "github" | "linkedin" | "instagram";
  label: string;
  url: string;
};

export type NavItem = {
  href: string;
  labelKey: TranslationKey;
};

export type CookiePolicySection = {
  id: string;
  title: Localized;
  paragraphs: Localized[];
  widget?: "storageTable" | "consentChoice";
};

export type StoredPreference = {
  key: string;
  purpose: Localized;
  category: Localized;
  duration: Localized;
};
