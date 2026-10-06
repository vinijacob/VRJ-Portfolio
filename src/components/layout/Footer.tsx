"use client";

import Link from "next/link";
import { fullName } from "@/data/about";
import { cookiePolicyHref } from "@/data/navigation";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-ink">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-6 font-mono text-xs text-muted">
        <p>
          © {new Date().getFullYear()} {fullName}. {t("footer.rights")}
        </p>
        <Link
          href={cookiePolicyHref}
          className="underline decoration-border underline-offset-4 transition-colors hover:text-primary-strong hover:decoration-current"
        >
          {t("footer.cookies")}
        </Link>
      </div>
    </footer>
  );
}
