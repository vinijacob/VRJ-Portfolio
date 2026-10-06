import { useSyncExternalStore } from "react";

export type CookieConsentChoice = "accepted" | "rejected";

export type CookieConsentStatus = CookieConsentChoice | "undecided" | "unknown";

const CONSENT_STORAGE_KEY = "cookie-consent";
const PREFERENCE_STORAGE_KEYS = ["lang", "theme"] as const;

export type PreferenceStorageKey = (typeof PREFERENCE_STORAGE_KEYS)[number];

const listeners = new Set<() => void>();

function isChoice(value: unknown): value is CookieConsentChoice {
  return value === "accepted" || value === "rejected";
}

function readConsent(): CookieConsentStatus {
  try {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return isChoice(stored) ? stored : "undecided";
  } catch {
    return "undecided";
  }
}

function readConsentOnServer(): CookieConsentStatus {
  return "unknown";
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function hasPreferenceConsent(): boolean {
  return readConsent() === "accepted";
}

export function forgetPreference(key: PreferenceStorageKey): void {
  try {
    window.localStorage.removeItem(key);
  } catch {}
}

function forgetPreferences(): void {
  PREFERENCE_STORAGE_KEYS.forEach(forgetPreference);
}

export function saveCookieConsent(choice: CookieConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {}
  if (choice === "rejected") forgetPreferences();
  listeners.forEach((listener) => listener());
}

export function useCookieConsentStatus(): CookieConsentStatus {
  return useSyncExternalStore(subscribe, readConsent, readConsentOnServer);
}
