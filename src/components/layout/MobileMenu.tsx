"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { headerControlClassName } from "@/components/ui/headerControlStyles";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navItems } from "@/data/navigation";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";
import { formatPosition } from "@/lib/formatPosition";
import { normalizePath } from "@/lib/normalizePath";

const MOBILE_MENU_ID = "mobile-menu";

export function MobileMenu() {
  const pathname = normalizePath(usePathname());
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      toggleRef.current?.focus();
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={MOBILE_MENU_ID}
        className={cn(
          "inline-flex items-center gap-2 bg-surface px-3 py-2 font-mono text-xs tracking-[0.12em] uppercase",
          headerControlClassName,
        )}
      >
        {isOpen ? (
          <X aria-hidden className="size-4" />
        ) : (
          <Menu aria-hidden className="size-4" />
        )}
        <span className="max-[399px]:sr-only">
          {isOpen ? t("nav.closeMenu") : t("nav.menu")}
        </span>
      </button>

      <div
        id={MOBILE_MENU_ID}
        hidden={!isOpen}
        className="absolute inset-x-0 top-full border-b-[3px] border-double border-ink bg-background"
      >
        <nav
          aria-label={t("nav.label")}
          className="mx-auto max-w-5xl px-4 pt-2 pb-6"
        >
          <ol>
            {navItems.map(({ href, labelKey }, index) => {
              const isActive = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className="group grid grid-cols-[2.5rem_1fr_auto] items-center border-b border-border py-4"
                  >
                    <span className="font-mono text-xs text-primary-strong">
                      {formatPosition(index + 1)}
                    </span>
                    <span
                      className={cn(
                        "font-display text-2xl font-semibold tracking-tight",
                        isActive && "text-primary-strong",
                      )}
                    >
                      {t(labelKey)}
                    </span>
                    <ArrowRight
                      aria-hidden
                      className="size-4 text-muted transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </Link>
                </li>
              );
            })}
          </ol>
          <div className="flex items-center justify-between pt-6">
            <span className="font-mono text-xs tracking-[0.15em] text-muted uppercase">
              {t("language.label")}
            </span>
            <LanguageSwitch />
          </div>
          <div className="flex items-center justify-between pt-4">
            <span className="font-mono text-xs tracking-[0.15em] text-muted uppercase">
              {t("theme.label")}
            </span>
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </div>
  );
}
