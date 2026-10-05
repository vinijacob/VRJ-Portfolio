"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { bio, facts, hobbies } from "@/data/about";
import { useLanguage } from "@/i18n/LanguageProvider";
import { formatPosition } from "@/lib/formatPosition";
import { localize } from "@/lib/localize";

export function MeetMe() {
  const { language, t } = useLanguage();

  return (
    <section aria-labelledby="meet-me-title" className="space-y-12">
      <SectionHeading id="meet-me-title" index="01" titleKey="meetMe.title" />

      <div className="grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div className="space-y-5 text-lg leading-relaxed">
          {bio.map((paragraph) => (
            <p key={paragraph.pt}>{localize(paragraph, language)}</p>
          ))}
        </div>
        <dl className="border-t border-ink text-sm">
          {facts.map((fact) => (
            <div
              key={fact.id}
              className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-border py-3"
            >
              <dt className="pt-0.5 font-mono text-xs tracking-[0.15em] text-muted uppercase">
                {localize(fact.label, language)}
              </dt>
              <dd>{localize(fact.value, language)}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="space-y-5">
        <h3 className="font-mono text-xs tracking-[0.2em] text-muted uppercase">
          {t("meetMe.hobbiesTitle")}
        </h3>
        <ol className="grid border-t border-l border-border sm:grid-cols-2">
          {hobbies.map((hobby, index) => (
            <li
              key={hobby.id}
              className="space-y-2 border-r border-b border-border bg-surface p-6"
            >
              <span className="font-mono text-xs text-primary-strong">
                {formatPosition(index + 1)}
              </span>
              <h4 className="font-display text-xl font-semibold">
                {localize(hobby.title, language)}
              </h4>
              <p className="text-muted">
                {localize(hobby.description, language)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
