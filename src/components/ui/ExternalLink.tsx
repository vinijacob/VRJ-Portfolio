"use client";

import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
};

export function ExternalLink({ href, children }: ExternalLinkProps) {
  const { t } = useLanguage();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-mono text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary-strong hover:decoration-current"
    >
      {children}
      <ArrowUpRight aria-hidden className="size-3.5" />
      <span className="sr-only">{t("common.opensInNewTab")}</span>
    </a>
  );
}
