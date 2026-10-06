"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { hasPreferenceConsent } from "@/lib/cookieConsent";
import {
  defaultLanguage,
  htmlLangByLanguage,
  isLanguage,
  translate,
  type Language,
  type TranslationKey,
} from ".";

const STORAGE_KEY = "lang";

const listeners = new Set<() => void>();
let sessionLanguage: Language | null = null;

function readStoredLanguage(): Language | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLanguage(stored) ? stored : null;
  } catch {
    return null;
  }
}

function detectBrowserLanguage(): Language {
  return navigator.language.toLowerCase().startsWith("en") ? "en" : "pt";
}

function getClientLanguage(): Language {
  return readStoredLanguage() ?? sessionLanguage ?? detectBrowserLanguage();
}

function getServerLanguage(): Language {
  return defaultLanguage;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function storeLanguage(language: Language): void {
  if (!hasPreferenceConsent()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {}
}

function persistLanguage(language: Language): void {
  sessionLanguage = language;
  storeLanguage(language);
  listeners.forEach((listener) => listener());
}

export function storeSessionLanguage(): void {
  if (sessionLanguage) storeLanguage(sessionLanguage);
}

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribe,
    getClientLanguage,
    getServerLanguage,
  );

  useEffect(() => {
    document.documentElement.lang = htmlLangByLanguage[language];
  }, [language]);

  const t = useCallback(
    (key: TranslationKey) => translate(language, key),
    [language],
  );

  const value = useMemo(
    () => ({ language, setLanguage: persistLanguage, t }),
    [language, t],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
