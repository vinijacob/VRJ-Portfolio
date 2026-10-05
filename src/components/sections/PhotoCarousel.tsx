"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState, type KeyboardEvent } from "react";
import { photos } from "@/data/photos";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";
import { formatPosition } from "@/lib/formatPosition";
import { localize } from "@/lib/localize";
import { withBasePath } from "@/lib/withBasePath";

const AUTOPLAY_DELAY_MS = 6000;
const SCROLL_DURATION = 30;

const controlButtonClassName =
  "border border-ink bg-surface p-2 shadow-hard-sm transition-[translate,box-shadow] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none motion-reduce:transition-none";

export function PhotoCarousel() {
  const { language, t } = useLanguage();
  const [autoplay] = useState(() =>
    Autoplay({
      delay: AUTOPLAY_DELAY_MS,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      breakpoints: { "(prefers-reduced-motion: reduce)": { active: false } },
    }),
  );
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, duration: SCROLL_DURATION },
    [autoplay],
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const hasMultiplePhotos = photos.length > 1;

  useEffect(() => {
    if (!emblaApi) return;
    const syncSelectedIndex = () =>
      setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", syncSelectedIndex).on("reInit", syncSelectedIndex);
    return () => {
      emblaApi
        .off("select", syncSelectedIndex)
        .off("reInit", syncSelectedIndex);
    };
  }, [emblaApi]);

  function scrollPrev() {
    emblaApi?.scrollPrev();
    autoplay.reset();
  }

  function scrollNext() {
    emblaApi?.scrollNext();
    autoplay.reset();
  }

  function scrollTo(index: number) {
    emblaApi?.scrollTo(index);
    autoplay.reset();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowLeft") scrollPrev();
    if (event.key === "ArrowRight") scrollNext();
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t("carousel.label")}
      tabIndex={hasMultiplePhotos ? 0 : undefined}
      onKeyDown={handleKeyDown}
      className="w-full max-w-sm justify-self-center md:justify-self-end"
    >
      <div className="border border-ink bg-surface p-3 shadow-hard">
        {photos.length === 0 ? (
          <div className="flex aspect-4/5 flex-col items-center justify-center gap-3 border border-dashed border-border bg-surface-alt text-muted">
            <ImageIcon aria-hidden className="size-6" />
            <p className="font-mono text-xs tracking-[0.2em] uppercase">
              {t("carousel.empty")}
            </p>
          </div>
        ) : (
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex touch-pan-y touch-pinch-zoom">
              {photos.map((photo, index) => (
                <figure
                  key={photo.src}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} / ${photos.length}`}
                  className="min-w-0 flex-[0_0_100%] transform-gpu"
                >
                  <div className="relative aspect-4/5 bg-surface-alt">
                    <Image
                      src={withBasePath(photo.src)}
                      alt={localize(photo.alt, language)}
                      fill
                      sizes="(min-width: 768px) 384px, 100vw"
                      priority={index === 0}
                      loading={index === 0 ? undefined : "eager"}
                      draggable={false}
                      className="object-cover select-none"
                    />
                  </div>
                  <figcaption className="pt-3 font-mono text-xs text-muted">
                    {localize(photo.caption, language)}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>

      {hasMultiplePhotos && (
        <div className="mt-5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label={t("carousel.previous")}
            className={controlButtonClassName}
          >
            <ChevronLeft aria-hidden className="size-4" />
          </button>
          <div className="flex items-center gap-2">
            <div className="flex">
              {photos.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => scrollTo(index)}
                  aria-label={`${t("carousel.goTo")} ${index + 1}`}
                  aria-current={index === selectedIndex}
                  className="group p-1.5"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "block size-2.5 border border-ink",
                      index === selectedIndex
                        ? "bg-ink"
                        : "bg-transparent group-hover:bg-surface-alt",
                    )}
                  />
                </button>
              ))}
            </div>
            <span aria-hidden className="font-mono text-xs text-muted">
              {formatPosition(selectedIndex + 1)} /{" "}
              {formatPosition(photos.length)}
            </span>
          </div>
          <button
            type="button"
            onClick={scrollNext}
            aria-label={t("carousel.next")}
            className={controlButtonClassName}
          >
            <ChevronRight aria-hidden className="size-4" />
          </button>
        </div>
      )}
    </section>
  );
}
