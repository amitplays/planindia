"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Collection } from "@/lib/data";
import {
  tiers,
  tierById,
  chapterPlates,
  chapterGallery,
  chapterItineraries,
  principals,
  serviceGroups,
  worries,
} from "@/lib/data";
import {
  currencies,
  type CurrencyCode,
  travellerProfiles,
  perPerson,
  journeyTotal,
  formatMoney,
  getProfile,
  type TierId,
} from "@/lib/pricing";
import { Figure } from "./Figure";
import { Icon } from "./Icons";
import { Reveal } from "./Reveal";
import { JourneyMap } from "./JourneyMap";
import { ChapterCluster } from "./ChapterCluster";

type Tab = "included" | "itinerary" | "highlights";

function buildItinerary(cities: string[]) {
  const days: { day: string; title: string; kind: string; body: string }[] = [];
  days.push({
    day: "01",
    title: "Depart for India",
    kind: "Travel",
    body: "An overnight flight east. From the moment you confirm, your documents, eSIM and arrival are already arranged in the app.",
  });

  const usable = cities.slice(0, 5);
  const perCity = Math.max(2, Math.floor(13 / usable.length));
  let d = 2;

  usable.forEach((city, idx) => {
    days.push({
      day: String(d).padStart(2, "0"),
      title: idx === 0 ? `Arrive · ${city}` : `On to ${city}`,
      kind: idx === 0 ? "Arrival" : "Transfer",
      body:
        idx === 0
          ? "Met at the aircraft door by name, fast-tracked through arrivals, and driven to your hotel. The rest of the day is yours to settle in."
          : `A private transfer to ${city}, then an afternoon walk through its oldest quarter with your guide.`,
    });
    d += 1;
    for (let k = 1; k < perCity && d <= 14; k++) {
      days.push({
        day: String(d).padStart(2, "0"),
        title: `${city} · in depth`,
        kind: "Discovery",
        body: `A full day in ${city} — its landmarks before the crowds, its markets and ateliers, and an evening reserved for something you could not have found alone.`,
      });
      d += 1;
    }
  });

  while (d <= 14) {
    days.push({
      day: String(d).padStart(2, "0"),
      title: "At leisure",
      kind: "Leisure",
      body: "A day with nothing scheduled — or everything, if you wish. Your concierge arranges whatever the morning inspires.",
    });
    d += 1;
  }

  days.push({
    day: "15",
    title: "Homeward",
    kind: "Travel",
    body: "A private transfer to the airport, timed to your flight, with your team seeing you through to the gate. Your film and photographs follow you home.",
  });

  return days;
}

export function PackageDetail({ collection }: { collection: Collection }) {
  const [tier, setTier] = useState<TierId>("signature");
  const [profileId, setProfileId] = useState("couple");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [tab, setTab] = useState<Tab>("included");

  const t = tierById(tier);
  const profile = getProfile(profileId);
  const pp = perPerson(tier, profileId, currency);
  const total = journeyTotal(tier, profileId, currency);
  const itinerary = useMemo(
    () => chapterItineraries[collection.slug] ?? buildItinerary(collection.cities),
    [collection.slug, collection.cities]
  );

  const gallery = chapterGallery[collection.slug] ?? [];

  const plates = chapterPlates[collection.slug] ?? [];

  // The principal who carries this chapter — mapped by family.
  const principal =
    collection.family === "Regions" || collection.family === "Cities"
      ? principals[0]
      : principals[collection.slug.length % 2 === 0 ? 1 : 2];

  // Proof of the invisible labour: a handful of lines from each service phase.
  const preparedLines = [
    serviceGroups[0].items[0],
    serviceGroups[0].items[3],
    serviceGroups[1].items[1],
    serviceGroups[1].items[2],
    serviceGroups[2].items[2],
  ];

  // Two of the fears we neutralise.
  const reassurances = worries.slice(0, 2);

  // A pull-quote image — the second plate where present, else the hero.
  const quotePlate = plates[1] ?? plates[0];

  const bookHref = `/book?collection=${collection.slug}&tier=${tier}&profile=${profileId}&currency=${currency}`;

  return (
    <>
      {/* ───────── HERO — full-bleed chapter image, ~80svh ───────── */}
      <section className="relative flex h-[80svh] min-h-[520px] flex-col overflow-hidden">
        <Figure
          src={collection.image}
          alt={collection.name}
          accent={collection.accent}
          label={collection.name}
          priority
          className="absolute inset-0 h-full w-full"
          imgClassName="kenburns"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/92 via-ink/40 to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/55 via-ink/10 to-transparent" />

        {/* left index rail */}
        <span className="masthead pointer-events-none absolute left-5 top-1/2 z-10 hidden -translate-y-1/2 text-ivory/50 [writing-mode:vertical-rl] lg:block">
          {collection.family} · {collection.days}
        </span>
        {/* right scroll cue */}
        <div className="pointer-events-none absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex">
          <span className="masthead text-ivory/50 [writing-mode:vertical-rl]">
            The chapter
          </span>
          <span className="h-14 w-px origin-top animate-cue bg-goldlight/70" />
        </div>

        {/* content — overlapping serif title bottom-left */}
        <div className="container-rh relative z-10 flex flex-1 flex-col justify-end pb-14">
          <nav className="mb-6 flex items-center gap-2 text-xs text-ivory/70">
            <Link href="/" className="hover:text-ivory">
              Home
            </Link>
            <span>·</span>
            <Link href="/packages" className="hover:text-ivory">
              Journeys
            </Link>
            <span>·</span>
            <span className="text-ivory">{collection.name}</span>
          </nav>
          <span className="section-no text-goldlight">{collection.family}</span>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.6rem,7vw,5.5rem)] font-light leading-[0.98] text-ivory text-balance">
            {collection.name}
          </h1>
          <p className="mt-4 max-w-xl text-lg italic text-goldlight">
            {collection.tagline}
          </p>
        </div>

        {/* plate caption bar — family · days */}
        <div className="container-rh relative z-10 flex items-center justify-between border-t border-ivory/15 py-3 text-ivory/70">
          <span className="plate-cap">
            {collection.family} · {collection.days}
          </span>
          <span className="plate-cap text-ivory/50">
            from {formatMoney(pp, currency)} per guest
          </span>
        </div>
      </section>

      {/* ───────── INTRO — No. 01, the lede with dropcap + chips ───────── */}
      <section className="section-y">
        <div className="container-rh">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <Reveal className="max-w-3xl">
              <span className="section-no">No. 01 — The chapter</span>
              <p className="lede dropcap mt-7">{collection.blurb}</p>
              <div className="mt-9 flex flex-wrap gap-2">
                {collection.cities.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-line px-3.5 py-1.5 text-sm text-slate"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </Reveal>
            {gallery.length > 0 && (
              <Reveal delay={120}>
                <ChapterCluster items={gallery} accent={collection.accent} />
                <p className="plate-cap mt-2 text-center text-mist">
                  Places this chapter visits
                </p>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* ───────── THE ROUTE — interactive map ───────── */}
      <section className="bg-cream paper section-y">
        <div className="container-rh">
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
            <Reveal>
              <span className="section-no">The route</span>
              <h2 className="mt-5 h-section text-balance">
                Where this chapter takes you.
              </h2>
              <p className="lede mt-6">
                A private thread through {collection.cities.length} places, drawn
                in the order that travels best. Tap any to read more — or have us
                redraw it entirely around you.
              </p>
              <Link href="/packages/custom" className="link-cta mt-8">
                Redraw it your way
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </Reveal>
            <Reveal delay={120}>
              <div className="rounded-sm border border-line bg-ivory p-6 md:p-8">
                <JourneyMap cities={collection.cities} />
                <p className="plate-cap mt-2 text-mist">
                  {collection.name} · an indicative routing
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── THE PLATES — large alternating immersive bands ───────── */}
      {plates.length > 0 && (
        <section className="bg-cream paper section-y">
          <div className="container-rh">
            <Reveal className="max-w-2xl">
              <span className="section-no">No. 02 — The plates</span>
              <h2 className="mt-6 h-section text-balance">
                A few frames from this chapter.
              </h2>
              <p className="lede mt-6">
                Each one a real moment, arranged before you arrive — and entirely
                your own.
              </p>
            </Reveal>

            <div className="mt-16 space-y-24 md:space-y-32">
              {plates.map((p, i) => {
                const flipped = i % 2 === 1;
                const nn = String(i + 1).padStart(2, "0");
                return (
                  <Reveal key={p.src + i}>
                    <article className="group grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                      {/* image */}
                      <div className={`relative ${flipped ? "lg:order-2" : ""}`}>
                        <div className="relative aspect-[3/2] overflow-hidden rounded-sm">
                          <Figure
                            src={p.src}
                            alt={`${p.title} — ${p.place}`}
                            accent={p.accent}
                            label={p.title}
                            className="h-full w-full"
                            imgClassName="transition-transform duration-[1.5s] ease-out group-hover:scale-[1.06]"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
                          <span className="plate-cap absolute right-4 top-4 text-ivory/90">
                            Plate {nn}
                          </span>
                          <span className="pointer-events-none absolute inset-3 border border-ivory/20" />
                        </div>
                        {/* half-on caption plate, straddling the bottom edge */}
                        <span
                          className={`plate-cap absolute -bottom-4 z-10 border border-line bg-ivory px-4 py-2.5 text-ink shadow-[0_18px_40px_-28px_rgba(27,24,19,0.5)] ${
                            flipped ? "right-5" : "left-5"
                          }`}
                        >
                          {p.place}
                        </span>
                      </div>

                      {/* text */}
                      <div className={flipped ? "lg:order-1" : ""}>
                        <span className="folio text-6xl text-ink/12 md:text-7xl">
                          {nn}
                        </span>
                        <h3 className="mt-3 font-display text-4xl leading-[1.04] text-ink md:text-5xl">
                          {p.title}
                        </h3>
                        <p className="plate-cap mt-3 text-gold">{p.place}</p>
                        <p className="mt-5 max-w-md text-lg italic leading-relaxed text-slate">
                          {p.note}.
                        </p>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ───────── PULL-QUOTE — over a full-bleed plate ───────── */}
      {quotePlate && (
        <section className="relative overflow-hidden">
          <Figure
            src={quotePlate.src}
            alt={quotePlate.title}
            accent={quotePlate.accent}
            label={quotePlate.title}
            className="absolute inset-0 h-full w-full"
            imgClassName="kenburns"
          />
          <div className="absolute inset-0 bg-ink/82" />
          <div className="container-rh relative z-10 py-28 text-center md:py-40">
            <Reveal className="mx-auto max-w-4xl">
              <span
                aria-hidden="true"
                className="block font-display text-[6rem] leading-none text-goldlight/70"
              >
                &ldquo;
              </span>
              <p className="-mt-8 font-display text-[clamp(1.9rem,4.4vw,3.4rem)] font-light italic leading-[1.18] text-ivory text-balance">
                Some places are visited. {collection.name} is one you are let
                into — and, for a fortnight, it belongs to no one but you.
              </p>
              <p className="mt-10 plate-cap text-goldlight">
                {quotePlate.place}
              </p>
            </Reveal>
          </div>
        </section>
      )}

      {/* ───────── WHAT IS PREPARED FOR YOU — ruled list ───────── */}
      <section className="section-y">
        <div className="container-rh">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <span className="section-no">
                  No. 03 — What is prepared for you
                </span>
                <h2 className="mt-6 h-section text-balance">
                  For every day you travel, weeks of quiet work.
                </h2>
                <p className="lede mt-6">
                  You see the journey; we carry everything behind it. A few of the
                  things already in motion for this chapter.
                </p>
              </div>
            </Reveal>
            <div>
              {preparedLines.map((line, i) => (
                <Reveal key={line} delay={(i % 2) * 70}>
                  <div className="grid grid-cols-[2.5rem_1fr] gap-5 border-t border-line py-7 first:border-t-0 first:pt-0">
                    <span className="font-display text-2xl text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="max-w-xl text-[0.98rem] leading-relaxed text-slate">
                      {line}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── YOUR PRINCIPAL — editorial ───────── */}
      <section className="bg-ink text-ivory section-y">
        <div className="container-rh">
          <Reveal>
            <span className="section-no text-goldlight">
              No. 04 — Your principal for this chapter
            </span>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-10 grid gap-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-16">
              <span className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full border border-goldlight/30 font-display text-4xl text-goldlight">
                {principal.initials}
              </span>
              <div>
                <h2 className="h-section text-ivory">{principal.name}</h2>
                <p className="plate-cap mt-2 text-goldlight">
                  {principal.role} · {principal.city}
                </p>
                <p className="mt-6 max-w-2xl text-xl font-light leading-relaxed text-ivory/80">
                  {principal.bio}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── TRAVEL WITHOUT WORRY — editorial ───────── */}
      <section className="bg-cream paper section-y">
        <div className="container-rh">
          <Reveal className="max-w-2xl">
            <span className="section-no">No. 05 — Travel without worry</span>
            <h2 className="mt-6 h-section text-balance">
              The reasons people hesitate, answered before you ask.
            </h2>
          </Reveal>
          <div className="mt-14">
            {reassurances.map((w, i) => (
              <Reveal key={w.fear} delay={i * 80}>
                <div className="grid gap-4 border-t border-line py-9 first:border-t-0 first:pt-0 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
                  <h3 className="font-display text-2xl text-ink md:text-3xl">
                    {w.fear}
                  </h3>
                  <p className="max-w-2xl text-[0.98rem] leading-relaxed text-slate">
                    {w.answer}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── THE BOOKING SPREAD — tier chooser, tabs + sticky rail ───────── */}
      <section className="section-y">
        <div className="container-rh">
          <div className="grid gap-12 lg:grid-cols-[1fr_360px] lg:gap-16">
            {/* Main */}
            <div>
              <Reveal>
                <span className="section-no">No. 06 — Reserve this chapter</span>
                <h2 className="mt-6 h-section text-balance">
                  Choose your level of service.
                </h2>
              </Reveal>

              {/* Tier chooser */}
              <div className="mt-10">
                <div className="grid gap-3 sm:grid-cols-3">
                  {tiers.map((tx) => {
                    const selected = tier === tx.id;
                    return (
                      <button
                        key={tx.id}
                        onClick={() => setTier(tx.id)}
                        className={`rounded-sm border p-5 text-left transition-all duration-300 ${
                          selected
                            ? "border-ink bg-ink text-ivory"
                            : "border-line bg-white hover:border-ink"
                        }`}
                      >
                        <span
                          className={`font-display text-xl ${
                            selected ? "text-ivory" : "text-ink"
                          }`}
                        >
                          {tx.name}
                        </span>
                        <span
                          className={`mt-1 block text-sm ${
                            selected ? "text-goldlight" : "text-gold"
                          }`}
                        >
                          {formatMoney(
                            perPerson(tx.id, profileId, currency),
                            currency
                          )}
                          <span
                            className={selected ? "text-ivory/55" : "text-mist"}
                          >
                            {" "}
                            / person
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tabs */}
              <div className="mt-12 border-b border-line">
                <div className="flex gap-7">
                  {(
                    [
                      ["included", "What's included"],
                      ["itinerary", "Day by day"],
                      ["highlights", "Highlights"],
                    ] as [Tab, string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      onClick={() => setTab(id)}
                      className={`relative -mb-px pb-3 text-sm font-medium uppercase tracking-[0.1em] transition-colors ${
                        tab === id ? "text-ink" : "text-mist hover:text-slate"
                      }`}
                    >
                      {label}
                      {tab === id && (
                        <span className="absolute bottom-0 left-0 h-0.5 w-full bg-gold" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                {tab === "included" && (
                  <div>
                    <p className="text-sm text-slate">
                      {t.name} · {t.tagline}. {t.summary}
                    </p>
                    <div className="mt-9 grid gap-x-12 gap-y-9 sm:grid-cols-2">
                      {t.groups.map((g) => (
                        <div
                          key={g.label}
                          className="border-t border-line pt-5"
                        >
                          <h4 className="plate-cap text-gold">{g.label}</h4>
                          <ul className="mt-4 space-y-3">
                            {g.items.map((it) => (
                              <li
                                key={it}
                                className="flex gap-3 text-sm leading-relaxed text-slate"
                              >
                                <Icon
                                  name="check"
                                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                                />
                                {it}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <p className="mt-8 text-xs text-mist">
                      International flights and personal shopping are arranged
                      and billed separately. Full level comparison on the{" "}
                      <Link href="/features" className="text-gold underline">
                        experience page
                      </Link>
                      .
                    </p>
                  </div>
                )}

                {tab === "itinerary" && (
                  <div>
                    <p className="text-sm text-slate">
                      A sample fifteen-day rhythm. Your final itinerary is built
                      around your dates, pace and the season.
                    </p>
                    <ol className="mt-9 space-y-0">
                      {itinerary.map((d, i) => (
                        <li
                          key={i}
                          className="grid grid-cols-[3.5rem_1fr] gap-6 border-t border-line py-7 first:border-t-0 first:pt-0"
                        >
                          <div>
                            <span className="font-display text-3xl leading-none text-gold">
                              {d.day}
                            </span>
                            <span className="mt-1.5 block plate-cap text-mist">
                              {d.kind}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-display text-xl text-ink md:text-2xl">
                              {d.title}
                            </h4>
                            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate">
                              {d.body}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {tab === "highlights" && (
                  <ul className="border-t border-line">
                    {collection.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex gap-5 border-b border-line py-6"
                      >
                        <Icon
                          name="sparkles"
                          className="mt-0.5 h-6 w-6 shrink-0 text-gold"
                        />
                        <p className="text-lg leading-relaxed text-ink">{h}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Sidebar — sticky minimal booking rail */}
            <aside className="lg:relative">
              <div className="lg:sticky lg:top-28">
                <div className="rounded-sm border border-line bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className="field-label mb-0">Your estimate</span>
                    <select
                      value={currency}
                      onChange={(e) =>
                        setCurrency(e.target.value as CurrencyCode)
                      }
                      className="rounded border border-line bg-ivory px-2 py-1 text-xs text-ink focus:outline-none"
                      aria-label="Currency"
                    >
                      {Object.values(currencies).map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.flag} {c.code}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-5">
                    <p className="text-xs uppercase tracking-[0.14em] text-mist">
                      from
                    </p>
                    <p className="mt-1 font-display text-4xl text-ink">
                      {formatMoney(pp, currency)}
                    </p>
                    <p className="mt-1 text-sm text-mist">
                      per guest · {t.name}
                    </p>
                  </div>

                  <div className="mt-5">
                    <p className="field-label">Who is travelling</p>
                    <div className="grid grid-cols-2 gap-2">
                      {travellerProfiles.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => setProfileId(p.id)}
                          className={`rounded border px-3 py-2 text-left text-xs transition-colors ${
                            profileId === p.id
                              ? "border-ink bg-ink text-ivory"
                              : "border-line text-slate hover:border-ink"
                          }`}
                        >
                          <span className="block font-medium">{p.label}</span>
                          <span
                            className={
                              profileId === p.id
                                ? "text-ivory/55"
                                : "text-mist"
                            }
                          >
                            {p.note}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm">
                    <span className="text-slate">
                      Journey total{" "}
                      <span className="text-mist">
                        ({profile.people}{" "}
                        {profile.people > 1 ? "people" : "person"})
                      </span>
                    </span>
                    <span className="font-medium text-ink">
                      {formatMoney(total, currency)}
                    </span>
                  </div>

                  <Link href={bookHref} className="btn btn-primary mt-5 w-full">
                    Begin booking
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="btn btn-ghost mt-2.5 w-full"
                  >
                    Speak to a designer
                  </Link>
                  <p className="mt-4 flex items-center justify-center gap-2 text-xs text-mist">
                    <Icon name="lock" className="h-3.5 w-3.5" />
                    No charge until your itinerary is approved
                  </p>
                </div>

                <p className="mt-4 px-1 text-xs leading-relaxed text-mist">
                  Best for {collection.bestFor.toLowerCase()}. Fifteen days,
                  fully managed.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Mobile sticky bar */}
      <div className="sticky bottom-0 z-30 border-t border-line bg-ivory/95 backdrop-blur lg:hidden">
        <div className="container-rh flex items-center justify-between gap-4 py-3">
          <div>
            <p className="font-display text-xl text-ink">
              {formatMoney(pp, currency)}
            </p>
            <p className="text-[0.7rem] text-mist">per person · {t.name}</p>
          </div>
          <Link href={bookHref} className="btn btn-primary !px-6">
            Book
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
