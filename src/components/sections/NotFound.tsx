"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type AnimationEvent } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { TardisIllustration } from "@/components/ui/TardisIllustration";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";

export function NotFound() {
  const { t } = useLanguage();
  const router = useRouter();
  const [isDematerializing, setIsDematerializing] = useState(false);

  function travelHome() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push("/");
      return;
    }
    setIsDematerializing(true);
  }

  function handleAnimationEnd(event: AnimationEvent<HTMLButtonElement>) {
    if (event.animationName === "dematerialize") router.push("/");
  }

  return (
    <section className="grid items-center gap-14 md:grid-cols-[1.4fr_1fr] md:gap-16">
      <div className="space-y-7">
        <p className="font-mono text-xs tracking-[0.2em] text-muted uppercase">
          {t("notFound.eyebrow")}
        </p>
        <h1 className="font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
          {t("notFound.title")}
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted">
          {t("notFound.description")}
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <ButtonLink href="/">
            {t("notFound.home")}
            <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
          <ButtonLink href="/projetos" variant="secondary">
            {t("hero.viewProjects")}
          </ButtonLink>
        </div>
      </div>

      <figure className="flex flex-col items-center gap-5 justify-self-center">
        <button
          type="button"
          onClick={travelHome}
          disabled={isDematerializing}
          onAnimationEnd={handleAnimationEnd}
          aria-label={t("notFound.tardisLabel")}
          className="cursor-pointer"
        >
          <TardisIllustration
            className={cn(
              "h-64 w-auto drop-shadow-[6px_6px_0_var(--ink)] sm:h-72",
              isDematerializing && "animate-dematerialize",
            )}
          />
        </button>
        <figcaption
          aria-live="polite"
          className="max-w-56 text-center font-mono text-xs text-muted"
        >
          {isDematerializing
            ? t("notFound.travelling")
            : t("notFound.tardisCaption")}
        </figcaption>
      </figure>
    </section>
  );
}
