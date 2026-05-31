"use client";

import { useState } from "react";
import Link from "next/link";
import {
  collections,
  collectionFamilies,
  chapterGallery,
  type Collection,
} from "@/lib/data";
import { perPerson, formatMoney } from "@/lib/pricing";
import { Figure } from "./Figure";
import { Icon } from "./Icons";
import { ChapterCluster } from "./ChapterCluster";
import { ChapterDialog } from "./ChapterDialog";

const filters = ["All", ...collectionFamilies] as const;
type Filter = (typeof filters)[number];

const familyNote: Record<string, string> = {
  All: "Every way we know to read the country.",
  Cities: "The great metros, and the elegant capitals behind them.",
  Regions: "India by compass — north, south, east and west.",
  Themes: "Journeys built around a single, unforgettable idea.",
};

export function PackagesBrowser() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<Collection | null>(null);

  const shown =
    filter === "All"
      ? collections
      : collections.filter((c) => c.family === filter);

  const fromPrice = formatMoney(perPerson("foundation", "solo", "USD"), "USD");

  return (
    <div>
      {/* filter */}
      <div className="flex flex-wrap items-center gap-2.5">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-5 py-2.5 text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-all duration-300 ${
              filter === f
                ? "border-ink bg-ink text-ivory"
                : "border-line text-slate hover:border-ink hover:text-ink"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm italic text-mist">{familyNote[filter]}</p>

      {/* editorial spreads */}
      <div className="mt-16 space-y-20 md:space-y-28">
        {shown.map((c, i) => {
          const flipped = i % 2 === 1;
          const nn = String(i + 1).padStart(2, "0");
          return (
            <article
              key={c.slug}
              className="group grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              {/* image collage — the same lift-and-label pile as the chapter page */}
              <div className={`relative ${flipped ? "lg:order-2" : ""}`}>
                {(chapterGallery[c.slug]?.length ?? 0) > 0 ? (
                  <ChapterCluster
                    items={chapterGallery[c.slug]}
                    accent={c.accent}
                    className="max-w-none"
                  />
                ) : (
                  <button
                    onClick={() => setOpen(c)}
                    className="relative block text-left"
                    aria-label={`Quick look — ${c.name}`}
                  >
                    <div className="relative aspect-[5/4] overflow-hidden rounded-sm">
                      <Figure
                        src={c.image}
                        alt={c.name}
                        label={c.name}
                        accent={c.accent}
                        className="h-full w-full"
                        imgClassName="transition-transform duration-[1.5s] ease-out group-hover:scale-[1.06]"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
                    </div>
                  </button>
                )}
                {/* caption plate, straddling the bottom edge */}
                <span className="plate-cap absolute -bottom-4 left-5 z-10 flex items-center gap-2 border border-line bg-ivory px-4 py-2.5 text-ink shadow-[0_18px_40px_-28px_rgba(27,24,19,0.5)]">
                  <Icon name={c.icon} className="h-3.5 w-3.5 text-gold" />
                  {c.family} · {c.days}
                </span>
              </div>

              {/* text */}
              <div className={flipped ? "lg:order-1" : ""}>
                <div className="flex items-baseline gap-4">
                  <span className="folio text-6xl text-ink/12 md:text-7xl">{nn}</span>
                  <span className="flex items-center gap-2 plate-cap text-gold">
                    <Icon name={c.icon} className="h-4 w-4" />
                    {c.family}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-4xl leading-[1.04] text-ink md:text-5xl">
                  {c.name}
                </h3>
                <p className="mt-2 text-lg italic text-gold">{c.tagline}</p>
                <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-slate">
                  {c.blurb}
                </p>

                {/* meta row */}
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.78rem] text-slate">
                  <span className="flex items-center gap-2">
                    <Icon name="calendar" className="h-4 w-4 text-mist" />
                    {c.days}
                  </span>
                  <span className="flex items-center gap-2">
                    <Icon name="users" className="h-4 w-4 text-mist" />
                    {c.bestFor}
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {c.cities.map((city) => (
                    <span
                      key={city}
                      className="rounded-full border border-line px-3 py-1 text-[0.72rem] tracking-wide text-slate"
                    >
                      {city}
                    </span>
                  ))}
                </div>

                {/* price + actions */}
                <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <span className="flex items-baseline gap-1.5">
                    <span className="plate-cap text-mist">From</span>
                    <span className="font-display text-2xl text-ink">{fromPrice}</span>
                    <span className="text-[0.72rem] uppercase tracking-[0.14em] text-mist">/ guest</span>
                  </span>
                  <button onClick={() => setOpen(c)} className="link-cta text-ink">
                    Quick look
                    <Icon name="plus" className="h-4 w-4" />
                  </button>
                  <Link href={`/packages/${c.slug}`} className="link-cta">
                    Read this chapter
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {open && <ChapterDialog chapter={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
