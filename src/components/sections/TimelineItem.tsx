"use client";

import {
  BriefcaseBusiness,
  CalendarDays,
  Code,
  GraduationCap,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import type { JourneyItem, JourneyType } from "@/data/types";
import type { TranslationKey } from "@/i18n";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";
import { formatPeriod } from "@/lib/formatPeriod";
import { localize } from "@/lib/localize";

const typeIcons: Record<JourneyType, LucideIcon> = {
  education: GraduationCap,
  work: BriefcaseBusiness,
  project: Code,
};

const typeLabelKeys: Record<JourneyType, TranslationKey> = {
  education: "journey.education",
  work: "journey.work",
  project: "journey.project",
};

export function TimelineItem({ item }: { item: JourneyItem }) {
  const { language, t } = useLanguage();
  const TypeIcon = typeIcons[item.type];
  const isOngoing = !item.end;

  return (
    <li className="relative pl-8">
      <span
        aria-hidden
        className={cn(
          "absolute top-0.5 -left-[7.5px] size-3.5 border border-ink",
          isOngoing ? "bg-accent" : "bg-background",
        )}
      />
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-xs text-muted">
        <span className="inline-flex items-center gap-1.5 tracking-[0.15em] text-primary-strong uppercase">
          <TypeIcon aria-hidden className="size-3.5" />
          {t(typeLabelKeys[item.type])}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays aria-hidden className="size-3.5" />
          {formatPeriod(item.start, item.end, t("common.present"))}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MapPin aria-hidden className="size-3.5" />
          {localize(item.location, language)}
        </span>
      </div>
      <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
        {localize(item.title, language)}
      </h3>
      <p className="font-display text-lg text-primary-strong italic">
        {item.organization}
      </p>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed">
        {localize(item.description, language)}
      </p>
    </li>
  );
}
