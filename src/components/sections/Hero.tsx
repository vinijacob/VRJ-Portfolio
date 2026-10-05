"use client";

import { ArrowRight, Download } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { cvFile, fullName } from "@/data/about";
import { useLanguage } from "@/i18n/LanguageProvider";
import { localize } from "@/lib/localize";
import { withBasePath } from "@/lib/withBasePath";
import { PhotoCarousel } from "./PhotoCarousel";

export function Hero() {
  const { language, t } = useLanguage();

  return (
    <section className="grid items-center gap-14 md:grid-cols-[1.2fr_1fr] md:gap-16">
      <div className="space-y-7">
        <p className="font-mono text-xs tracking-[0.2em] text-muted uppercase">
          {t("hero.location")}
        </p>
        <div className="space-y-3">
          <h1 className="font-display text-5xl leading-[0.95] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            {fullName}
          </h1>
          <p className="font-display text-2xl text-primary-strong italic sm:text-3xl">
            {t("hero.role")}
          </p>
        </div>
        <p className="max-w-xl text-lg leading-relaxed text-muted">
          {t("hero.tagline")}
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <ButtonLink href={withBasePath(localize(cvFile, language))} download>
            <Download aria-hidden className="size-4" />
            {t("hero.downloadCv")}
          </ButtonLink>
          <ButtonLink href="/projetos" variant="secondary">
            {t("hero.viewProjects")}
            <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
        </div>
      </div>
      <PhotoCarousel />
    </section>
  );
}
