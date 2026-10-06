"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { headerControlClassName } from "@/components/ui/headerControlStyles";
import { navItems } from "@/data/navigation";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";
import { normalizePath } from "@/lib/normalizePath";

export function NavLinks() {
  const pathname = normalizePath(usePathname());
  const { t } = useLanguage();

  return (
    <nav aria-label={t("nav.label")}>
      <ul className={cn("flex bg-surface", headerControlClassName)}>
        {navItems.map(({ href, labelKey }, index) => {
          const isActive = pathname === href;
          return (
            <li key={href} className={cn(index > 0 && "border-l border-ink")}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "block px-3.5 py-2 font-mono text-xs tracking-[0.12em] uppercase transition-colors",
                  isActive
                    ? "bg-ink text-background"
                    : "text-foreground hover:bg-surface-alt",
                )}
              >
                {t(labelKey)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
