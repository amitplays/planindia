"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  collections,
  collectionFamilies,
  tiers,
  paceOptions,
  partyOptions,
  timingOptions,
} from "@/lib/data";
import {
  currencies,
  type CurrencyCode,
  perPerson,
  journeyTotal,
  formatMoney,
  getProfile,
  type TierId,
} from "@/lib/pricing";
import { Icon } from "./Icons";

const STEPS = ["Party", "Pace", "Collections", "Cities", "Service", "Timing"];

export function CustomBuilder() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  // Nothing is pre-selected — the traveller makes every choice themselves.
  const [party, setParty] = useState("");
  const [pace, setPace] = useState("");
  const [chosen, setChosen] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [tier, setTier] = useState<TierId | "">("");
  const [timing, setTiming] = useState("");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");

  // Safe fallback for price maths before a tier is chosen (display only shows
  // once the traveller has reached the estimate, by which point both are set).
  const safeTier: TierId = (tier || "signature") as TierId;

  const availableCities = useMemo(() => {
    const set = new Set<string>();
    chosen.forEach((slug) => {
      collections
        .find((c) => c.slug === slug)
        ?.cities.forEach((c) => set.add(c));
    });
    return Array.from(set);
  }, [chosen]);

  const toggle = (
    arr: string[],
    setArr: (v: string[]) => void,
    value: string
  ) => {
    setArr(arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]);
  };

  const canProceed = () => {
    if (step === 2) return chosen.length >= 1;
    return true;
  };

  const next = () => {
    if (step < STEPS.length - 1) setStep((s) => s + 1);
    else setDone(true);
  };
  const back = () => {
    if (done) {
      setDone(false);
      setStep(STEPS.length - 1);
    } else if (step > 0) setStep((s) => s - 1);
  };

  const reset = () => {
    setDone(false);
    setStep(0);
  };

  const pp = perPerson(safeTier, party, currency, true);
  const total = journeyTotal(safeTier, party, currency, undefined, true);
  const profile = getProfile(party);

  const bookHref = `/book?custom=1&tier=${safeTier}&profile=${party}&currency=${currency}&cities=${encodeURIComponent(
    (cities.length ? cities : availableCities).slice(0, 6).join(",")
  )}`;

  /* ----------------------------- Quote view ----------------------------- */
  if (done) {
    const chosenNames = chosen
      .map((s) => collections.find((c) => c.slug === s)?.name)
      .filter(Boolean) as string[];
    const cityList = cities.length ? cities : availableCities;

    return (
      <div className="mx-auto max-w-3xl">
        <div className="rounded-sm border border-line bg-white p-8 md:p-12">
          <div className="flex items-center justify-between">
            <span className="eyebrow">Your bespoke estimate</span>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="rounded border border-line bg-ivory px-2 py-1 text-xs"
              aria-label="Currency"
            >
              {Object.values(currencies).map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.code}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-1">
            <p className="font-display text-5xl text-ink">
              {formatMoney(pp, currency)}
            </p>
            <p className="pb-2 text-sm text-mist">per person · estimate</p>
          </div>
          <p className="mt-2 text-sm text-slate">
            {formatMoney(total, currency)} for {profile.people}{" "}
            {profile.people > 1 ? "travellers" : "traveller"} ·{" "}
            {tiers.find((t) => t.id === tier)?.name} level · includes the
            ten-percent bespoke design surcharge.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="field-label">Your collections</p>
              <div className="flex flex-wrap gap-2">
                {chosenNames.map((n) => (
                  <span
                    key={n}
                    className="rounded-full border border-line px-3 py-1 text-sm text-slate"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="field-label">Likely cities</p>
              <div className="flex flex-wrap gap-2">
                {cityList.slice(0, 10).map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-line px-3 py-1 text-sm text-slate"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={bookHref} className="btn btn-primary flex-1">
              Begin booking
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
            <button onClick={reset} className="btn btn-ghost flex-1">
              Start again
            </button>
          </div>
          <p className="mt-5 text-center text-xs text-mist">
            A travel designer will refine every detail with you before anything
            is confirmed. No charge until your itinerary is approved.
          </p>
        </div>
      </div>
    );
  }

  /* ----------------------------- Wizard view ---------------------------- */
  return (
    <div className="mx-auto max-w-3xl">
      {/* Progress */}
      <div className="mb-10">
        <div className="flex items-center justify-between text-xs text-mist">
          <span className="uppercase tracking-[0.14em]">{STEPS[step]}</span>
          <span>
            {step + 1} / {STEPS.length}
          </span>
        </div>
        <div className="mt-3 h-px w-full bg-line">
          <div
            className="h-px bg-gold transition-all duration-500"
            style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="min-h-[320px]">
        {step === 0 && (
          <Question title="Who is travelling?" subtitle="It shapes the pace and the price.">
            <div className="grid gap-3 sm:grid-cols-2">
              {partyOptions.map((o) => (
                <ChoiceCard
                  key={o.id}
                  selected={party === o.id}
                  onClick={() => {
                    setParty(o.id);
                    next();
                  }}
                  label={o.label}
                />
              ))}
            </div>
          </Question>
        )}

        {step === 1 && (
          <Question title="What pace suits you?" subtitle="Fifteen days, spent your way.">
            <div className="grid gap-3 sm:grid-cols-3">
              {paceOptions.map((o) => (
                <ChoiceCard
                  key={o.id}
                  selected={pace === o.id}
                  onClick={() => {
                    setPace(o.id);
                    next();
                  }}
                  label={o.label}
                  sub={o.desc}
                />
              ))}
            </div>
          </Question>
        )}

        {step === 2 && (
          <Question
            title="What draws you to India?"
            subtitle="Choose one or more. We weave them into a single journey."
          >
            <div className="space-y-6">
              {collectionFamilies.map((fam) => (
                <div key={fam}>
                  <p className="field-label">{fam}</p>
                  <div className="flex flex-wrap gap-2">
                    {collections
                      .filter((c) => c.family === fam)
                      .map((c) => {
                        const on = chosen.includes(c.slug);
                        return (
                          <button
                            key={c.slug}
                            onClick={() => toggle(chosen, setChosen, c.slug)}
                            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                              on
                                ? "border-ink bg-ink text-ivory"
                                : "border-line text-slate hover:border-ink"
                            }`}
                          >
                            {c.name}
                            {on && (
                              <Icon
                                name="check"
                                className="ml-2 inline h-3.5 w-3.5"
                              />
                            )}
                          </button>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>
          </Question>
        )}

        {step === 3 && (
          <Question
            title="Any cities in particular?"
            subtitle="Optional — leave it to us, or pick the ones you must see."
          >
            {availableCities.length === 0 ? (
              <p className="text-sm text-mist">
                Choose a collection first and your cities will appear here.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {availableCities.map((c) => {
                  const on = cities.includes(c);
                  return (
                    <button
                      key={c}
                      onClick={() => toggle(cities, setCities, c)}
                      className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                        on
                          ? "border-gold bg-gold/10 text-ink"
                          : "border-line text-slate hover:border-ink"
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            )}
          </Question>
        )}

        {step === 4 && (
          <Question
            title="Your level of service"
            subtitle="Every level handles everything. They differ in how far it goes."
          >
            <div className="grid gap-3">
              {tiers.map((t) => (
                <ChoiceCard
                  key={t.id}
                  selected={tier === t.id}
                  onClick={() => {
                    setTier(t.id);
                    next();
                  }}
                  label={`${t.name} — ${t.tagline}`}
                  sub={`${formatMoney(perPerson(t.id, party, currency, true), currency)} per person`}
                />
              ))}
            </div>
          </Question>
        )}

        {step === 5 && (
          <Question title="When are you thinking?" subtitle="We will confirm availability for your window.">
            <div className="grid gap-3 sm:grid-cols-2">
              {timingOptions.map((o) => (
                <ChoiceCard
                  key={o.id}
                  selected={timing === o.id}
                  onClick={() => {
                    setTiming(o.id);
                    next();
                  }}
                  label={o.label}
                />
              ))}
            </div>
          </Question>
        )}
      </div>

      {/* Nav */}
      <div className="mt-10 flex items-center justify-between">
        <button
          onClick={back}
          disabled={step === 0}
          className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.12em] text-slate disabled:opacity-30"
        >
          <Icon name="chevronLeft" className="h-4 w-4" />
          Back
        </button>
        {(step === 2 || step === 3) && (
          <button
            onClick={next}
            disabled={!canProceed()}
            className="btn btn-primary"
          >
            {step === STEPS.length - 1 ? "See estimate" : "Continue"}
            <Icon name="arrowRight" className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

function Question({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="font-display text-3xl text-ink md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-2 text-sm text-slate">{subtitle}</p>}
      <div className="mt-8">{children}</div>
    </div>
  );
}

function ChoiceCard({
  selected,
  onClick,
  label,
  sub,
}: {
  selected: boolean;
  onClick: () => void;
  label: string;
  sub?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-between rounded-sm border p-5 text-left transition-all duration-300 ${
        selected
          ? "border-ink bg-ink text-ivory"
          : "border-line bg-white hover:border-ink"
      }`}
    >
      <span>
        <span className="block text-base font-medium">{label}</span>
        {sub && (
          <span
            className={`mt-0.5 block text-sm ${
              selected ? "text-ivory/60" : "text-mist"
            }`}
          >
            {sub}
          </span>
        )}
      </span>
      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
          selected ? "border-goldlight bg-goldlight text-ink" : "border-line"
        }`}
      >
        {selected && <Icon name="check" className="h-3 w-3" />}
      </span>
    </button>
  );
}
