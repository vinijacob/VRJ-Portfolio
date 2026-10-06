"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { forgetPreference, hasPreferenceConsent } from "@/lib/cookieConsent";
import { PixelArt } from "./PixelArt";

const SUN = [
  "....##....",
  ".#......#.",
  "...####...",
  "..######..",
  "#.######.#",
  "#.######.#",
  "..######..",
  "...####...",
  ".#......#.",
  "....##....",
];

const MOON = [
  "...####...",
  "..####....",
  ".####.....",
  ".###......",
  ".###......",
  ".###......",
  ".###......",
  ".####.....",
  "..####....",
  "...####...",
];

const CLOUD = [
  ".................................",
  ".................................",
  "..........................###....",
  ".........................#####...",
  ".................................",
  ".................................",
  ".......................####......",
  ".....................########....",
  "....................##########...",
  "...................############..",
  "....................##########...",
  ".................................",
  ".................................",
  ".................................",
  ".................................",
  ".................................",
];

const STARS = [
  ".................................",
  ".................................",
  ".........#.......................",
  "....#............................",
  "...###........#..................",
  "....#............................",
  ".................................",
  ".......#.........................",
  ".................................",
  "............#....................",
  "...........###...................",
  "..#.........#....................",
  ".................................",
  ".................................",
  ".....#.....#.....................",
  ".................................",
];

function subscribeToNothing() {
  return () => {};
}

function useHasHydrated(): boolean {
  return useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLanguage();
  const hasHydrated = useHasHydrated();
  const isDark = hasHydrated && resolvedTheme === "dark";

  function toggleTheme() {
    setTheme(isDark ? "light" : "dark");
    if (!hasPreferenceConsent()) forgetPreference("theme");
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={t("theme.toggle")}
      title={t("theme.toggle")}
      onClick={toggleTheme}
      className="group relative block h-[34px] w-[68px] shrink-0 border border-ink bg-surface-alt shadow-hard-sm transition-[translate,box-shadow] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none motion-reduce:transition-none"
    >
      <PixelArt
        rows={CLOUD}
        className="absolute inset-0 size-full fill-surface dark:hidden"
      />
      <PixelArt
        rows={STARS}
        className="absolute inset-0 hidden size-full fill-accent dark:block"
      />
      <span className="absolute top-[3px] left-[3px] flex size-[26px] items-center justify-center border border-ink bg-surface transition-transform duration-300 ease-[steps(5)] group-hover:bg-background motion-reduce:transition-none dark:translate-x-[34px]">
        <PixelArt rows={SUN} className="size-4 fill-accent dark:hidden" />
        <PixelArt
          rows={MOON}
          className="hidden size-4 fill-foreground dark:block"
        />
      </span>
    </button>
  );
}
