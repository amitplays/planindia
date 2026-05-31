"use client";

import { useEffect } from "react";
import Link from "next/link";
import type { Collection } from "@/lib/data";
import { perPerson, formatMoney } from "@/lib/pricing";
import { Figure } from "./Figure";
import { JourneyMap } from "./JourneyMap";
import { Icon } from "./Icons";

/* The on-click explainer for a chapter — a quick look before the full read.
   Opens over the index, closes on ESC or backdrop, locks the body scroll. */
export function ChapterDialog({
  chapter,
  onClose,
}: {
  chapter: Collection;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const from = formatMoney(perPerson("foundation", "solo", "USD"), "USD");

  return (
    <div
      className="fixed inset-0 z-[120] flex items-end justify-center overflow-y-auto bg-ink/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={chapter.name}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-t-2xl bg-ivory shadow-[0_60px_120px_-40px_rgba(27,24,19,0.7)] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* hero */}
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Figure
            src={chapter.image}
            alt={chapter.name}
            label={chapter.name}
            accent={chapter.accent}
            className="h-full w-full"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-ink/45 text-ivory backdrop-blur-sm transition-colors hover:bg-ink/70"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
          <div className="absolute bottom-5 left-6 right-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-goldlight/50 bg-ink/30 text-goldlight backdrop-blur-sm">
                <Icon name={chapter.icon} className="h-4 w-4" />
              </span>
              <span className="plate-cap text-ivory/85">
                {chapter.family} · {chapter.days}
              </span>
            </div>
            <h3 className="mt-3 font-display text-3xl leading-[1.05] text-ivory md:text-4xl">
              {chapter.name}
            </h3>
            <p className="mt-1 text-base italic text-goldlight">{chapter.tagline}</p>
          </div>
        </div>

        {/* body */}
        <div className="grid gap-8 p-6 md:grid-cols-[1.15fr_0.85fr] md:p-8">
          <div>
            <p className="text-[0.95rem] leading-relaxed text-slate">{chapter.blurb}</p>

            <p className="plate-cap mt-7 text-gold">What stays with you</p>
            <ul className="mt-3 space-y-2.5">
              {chapter.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-ink/80">
                  <Icon name="sparkles" className="mt-0.5 h-4 w-4 shrink-0 text-goldlight" />
                  {h}
                </li>
              ))}
            </ul>

            <p className="plate-cap mt-7 text-gold">Best for</p>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-slate">{chapter.bestFor}</p>
          </div>

          <div>
            {/* route */}
            <div className="rounded-lg border border-line bg-cream p-4">
              <p className="plate-cap text-mist">The route</p>
              <JourneyMap cities={chapter.cities} className="mt-2" />
              <div className="mt-3 flex flex-wrap gap-1.5">
                {chapter.cities.map((city) => (
                  <span
                    key={city}
                    className="rounded-full border border-line px-2.5 py-1 text-[0.68rem] tracking-wide text-slate"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            {/* price */}
            <div className="mt-4 flex items-baseline justify-between rounded-lg border border-line bg-cream px-4 py-3">
              <span className="plate-cap text-mist">From</span>
              <span>
                <span className="font-display text-2xl text-ink">{from}</span>
                <span className="ml-1.5 text-[0.72rem] uppercase tracking-[0.14em] text-mist">/ guest</span>
              </span>
            </div>
          </div>
        </div>

        {/* footer CTAs */}
        <div className="flex flex-col gap-3 border-t border-line bg-cream px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <Link href={`/packages/${chapter.slug}`} className="link-cta text-ink">
            Read the full chapter
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-ink/85"
          >
            Begin a private conversation
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
