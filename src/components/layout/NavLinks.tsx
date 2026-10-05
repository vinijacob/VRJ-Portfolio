"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/data/navigation";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";

function normalizePath(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

export function NavLinks() {
  const pathname = normalizePath(usePathname());
  const { t } = useLanguage();

  return (
    <nav aria-label={t("nav.label")}>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs tracking-[0.12em] uppercase">
        {navItems.map(({ href, labelKey }) => {
          const isActive = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "underline-offset-[6px] transition-colors hover:text-foreground",
                  isActive
                    ? "text-foreground underline decoration-2"
                    : "text-muted",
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
