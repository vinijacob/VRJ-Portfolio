"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import type { ComponentType } from "react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa6";
import type { Contact } from "@/data/types";
import type { TranslationKey } from "@/i18n";
import { useLanguage } from "@/i18n/LanguageProvider";

const channelIcons: Record<
  Contact["id"],
  ComponentType<{ className?: string }>
> = {
  email: Mail,
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
};

const channelLabelKeys: Record<Contact["id"], TranslationKey> = {
  email: "contact.email",
  github: "contact.github",
  linkedin: "contact.linkedin",
  instagram: "contact.instagram",
};

export function ContactCard({ contact }: { contact: Contact }) {
  const { t } = useLanguage();
  const ChannelIcon = channelIcons[contact.id];
  const opensInNewTab = contact.id !== "email";

  return (
    <a
      href={contact.url}
      target={opensInNewTab ? "_blank" : undefined}
      rel={opensInNewTab ? "noopener noreferrer" : undefined}
      className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 border-b border-border py-7 transition-colors hover:bg-surface-alt sm:gap-8 sm:px-4"
    >
      <span className="flex size-12 items-center justify-center border border-ink bg-surface shadow-hard-sm">
        <ChannelIcon aria-hidden className="size-5" />
      </span>
      <span className="min-w-0 space-y-1">
        <span className="block font-mono text-xs tracking-[0.15em] text-muted uppercase">
          {t(channelLabelKeys[contact.id])}
        </span>
        <span className="block font-display text-xl font-semibold tracking-tight wrap-anywhere sm:text-3xl">
          {contact.label}
        </span>
      </span>
      <ArrowUpRight
        aria-hidden
        className="size-5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary-strong motion-reduce:transition-none"
      />
      {opensInNewTab && (
        <span className="sr-only">{t("common.opensInNewTab")}</span>
      )}
    </a>
  );
}
