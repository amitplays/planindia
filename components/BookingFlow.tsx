"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { collectionBySlug, tiers, tierById } from "@/lib/data";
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
import { Icon } from "./Icons";

export interface BookingInitial {
  collection?: string;
  tier: TierId;
  profile: string;
  currency: CurrencyCode;
  custom: boolean;
  cities: string[];
}

const STEPS = ["Review", "Dates", "Payment"];

function addDays(iso: string, n: number) {
  const d = new Date(iso);
  d.setDate(d.getDate() + n);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function BookingFlow({ initial }: { initial: BookingInitial }) {
  const [step, setStep] = useState(0);
  const [confirmed, setConfirmed] = useState(false);

  const [tier, setTier] = useState<TierId>(initial.tier);
  const [profileId, setProfileId] = useState(initial.profile);
  const [currency, setCurrency] = useState<CurrencyCode>(initial.currency);
  const [start, setStart] = useState("");

  const collection = initial.collection
    ? collectionBySlug(initial.collection)
    : undefined;
  const journeyName = initial.custom
    ? "Bespoke journey"
    : collection?.name ?? "Your journey";

  const profile = getProfile(profileId);
  const pp = perPerson(tier, profileId, currency, initial.custom);
  const total = journeyTotal(
    tier,
    profileId,
    currency,
    undefined,
    initial.custom
  );
  const deposit = Math.round((total * 0.25) / 100) * 100;

  const reference = useMemo(
    () => "PI-" + Math.random().toString(36).slice(2, 7).toUpperCase(),
    []
  );

  const today = new Date().toISOString().split("T")[0];

  if (confirmed) {
    return (
      <div className="mx-auto max-w-2xl rounded-sm border border-line bg-white p-8 text-center md:p-12">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage/20 text-sage">
          <Icon name="check" className="h-8 w-8" />
        </span>
        <h2 className="mt-6 font-display text-3xl text-ink md:text-4xl">
          Your journey is reserved
        </h2>
        <p className="mt-3 text-sm text-slate">
          A confirmation is on its way to your inbox, and a travel designer will
          reach out within twenty-four hours to begin shaping every detail.
        </p>

        <div className="mt-8 grid gap-px overflow-hidden rounded-sm border border-line bg-line text-left sm:grid-cols-2">
          {[
            ["Reference", reference],
            ["Journey", `${journeyName} · ${tierById(tier).name}`],
            ["Travelling", `${profile.label}`],
            [
              "Departure",
              start ? addDays(start, 0) : "To be confirmed with you",
            ],
            ["Deposit paid", formatMoney(deposit, currency)],
            ["Balance", formatMoney(total - deposit, currency)],
          ].map(([k, v]) => (
            <div key={k} className="bg-white p-4">
              <p className="text-[0.68rem] uppercase tracking-[0.14em] text-mist">
                {k}
              </p>
              <p className="mt-1 text-sm text-ink">{v}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            Back to home
          </Link>
          <Link href="/faqs" className="btn btn-ghost">
            What happens next
          </Link>
        </div>
        <p className="mt-5 flex items-center justify-center gap-2 text-xs text-mist">
          <Icon name="lock" className="h-3.5 w-3.5" />
          Fully refundable until your itinerary is approved
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14">
      {/* Main column */}
      <div>
        {/* Stepper */}
        <div className="mb-10 flex items-center gap-3">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium transition-colors ${
                    i <= step
                      ? "bg-ink text-ivory"
                      : "border border-line text-mist"
                  }`}
                >
                  {i < step ? <Icon name="check" className="h-3.5 w-3.5" /> : i + 1}
                </span>
                <span
                  className={`text-xs font-medium uppercase tracking-[0.12em] ${
                    i <= step ? "text-ink" : "text-mist"
                  }`}
                >
                  {s}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <span className="h-px w-6 bg-line sm:w-10" />
              )}
            </div>
          ))}
        </div>

        {/* Step 1 — Review */}
        {step === 0 && (
          <div>
            <h2 className="font-display text-3xl text-ink">Review your journey</h2>
            <p className="mt-2 text-sm text-slate">
              Confirm the shape of it. You can change anything later — nothing is
              charged until your full itinerary is approved.
            </p>

            <div className="mt-8">
              <p className="field-label">Level of service</p>
              <div className="grid gap-3 sm:grid-cols-3">
                {tiers.map((tx) => (
                  <button
                    key={tx.id}
                    onClick={() => setTier(tx.id)}
                    className={`rounded-sm border p-4 text-left transition-colors ${
                      tier === tx.id
                        ? "border-ink bg-ink text-ivory"
                        : "border-line bg-white hover:border-ink"
                    }`}
                  >
                    <span className="font-display text-xl">{tx.name}</span>
                    <span
                      className={`mt-1 block text-sm ${
                        tier === tx.id ? "text-goldlight" : "text-gold"
                      }`}
                    >
                      {formatMoney(
                        perPerson(tx.id, profileId, currency, initial.custom),
                        currency
                      )}{" "}
                      / person
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <p className="field-label">Who is travelling</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {travellerProfiles.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setProfileId(p.id)}
                    className={`rounded border px-3 py-2.5 text-left text-xs transition-colors ${
                      profileId === p.id
                        ? "border-ink bg-ink text-ivory"
                        : "border-line text-slate hover:border-ink"
                    }`}
                  >
                    <span className="block font-medium">{p.label}</span>
                    <span
                      className={
                        profileId === p.id ? "text-ivory/55" : "text-mist"
                      }
                    >
                      {p.note}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {!!initial.cities.length && (
              <div className="mt-7">
                <p className="field-label">Your cities</p>
                <div className="flex flex-wrap gap-2">
                  {initial.cities.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-line px-3 py-1 text-sm text-slate"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <button onClick={() => setStep(1)} className="btn btn-primary mt-9">
              Continue to dates
              <Icon name="arrowRight" className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Step 2 — Dates */}
        {step === 1 && (
          <div>
            <h2 className="font-display text-3xl text-ink">Choose your dates</h2>
            <p className="mt-2 text-sm text-slate">
              Every journey runs fifteen days. Pick a departure and we will
              confirm availability for your palaces and guides.
            </p>

            <div className="mt-8 max-w-sm">
              <label className="field-label" htmlFor="depart">
                Preferred departure
              </label>
              <input
                id="depart"
                type="date"
                min={today}
                value={start}
                onChange={(e) => setStart(e.target.value)}
                className="field"
              />
            </div>

            {start && (
              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-sm border border-line bg-cream p-5 text-sm">
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.14em] text-mist">
                    Depart
                  </p>
                  <p className="mt-1 text-ink">{addDays(start, 0)}</p>
                </div>
                <Icon name="arrowRight" className="h-4 w-4 text-gold" />
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.14em] text-mist">
                    Return
                  </p>
                  <p className="mt-1 text-ink">{addDays(start, 14)}</p>
                </div>
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.14em] text-mist">
                    Length
                  </p>
                  <p className="mt-1 text-ink">15 days</p>
                </div>
              </div>
            )}

            <p className="mt-6 text-xs text-mist">
              No exact date yet? Continue — you can tell us a rough window and a
              designer will propose the best moment to travel.
            </p>

            <div className="mt-9 flex gap-3">
              <button onClick={() => setStep(0)} className="btn btn-ghost">
                Back
              </button>
              <button onClick={() => setStep(2)} className="btn btn-primary">
                Continue to payment
                <Icon name="arrowRight" className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3 — Payment */}
        {step === 2 && (
          <div>
            <h2 className="font-display text-3xl text-ink">Secure your journey</h2>
            <p className="mt-2 text-sm text-slate">
              A {formatMoney(deposit, currency)} deposit reserves your dates and
              team. It is fully refundable until your itinerary is approved.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setConfirmed(true);
              }}
              className="mt-8 space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="field-label" htmlFor="cardname">
                    Name on card
                  </label>
                  <input id="cardname" required className="field" placeholder="Full name" />
                </div>
                <div className="sm:col-span-2">
                  <label className="field-label" htmlFor="cardnum">
                    Card number
                  </label>
                  <input
                    id="cardnum"
                    required
                    inputMode="numeric"
                    className="field"
                    placeholder="0000 0000 0000 0000"
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="exp">
                    Expiry
                  </label>
                  <input id="exp" required className="field" placeholder="MM / YY" />
                </div>
                <div>
                  <label className="field-label" htmlFor="cvc">
                    CVC
                  </label>
                  <input id="cvc" required inputMode="numeric" className="field" placeholder="123" />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn btn-ghost"
                >
                  Back
                </button>
                <button type="submit" className="btn btn-gold flex-1 sm:flex-none">
                  Pay {formatMoney(deposit, currency)} deposit
                  <Icon name="arrowRight" className="h-4 w-4" />
                </button>
              </div>
              <p className="flex items-center gap-2 text-xs text-mist">
                <Icon name="lock" className="h-3.5 w-3.5" />
                Encrypted and secure. This is a demonstration — no real payment
                is taken.
              </p>
            </form>
          </div>
        )}
      </div>

      {/* Summary rail */}
      <aside className="lg:relative">
        <div className="lg:sticky lg:top-28">
          <div className="rounded-sm border border-line bg-white p-6">
            <p className="field-label mb-0">Your journey</p>
            <h3 className="mt-2 font-display text-2xl text-ink">
              {journeyName}
            </h3>
            {initial.custom && (
              <span className="mt-1 inline-block rounded-full bg-gold/10 px-2.5 py-0.5 text-[0.62rem] uppercase tracking-[0.14em] text-gold">
                Bespoke · +10%
              </span>
            )}

            <div className="mt-5 flex items-center justify-between">
              <span className="text-sm text-slate">Currency</span>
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

            <dl className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
              <Row k="Level" v={tierById(tier).name} />
              <Row k="Travelling" v={profile.label} />
              <Row
                k="Per person"
                v={formatMoney(pp, currency)}
              />
              <Row
                k={`Total (${profile.people})`}
                v={formatMoney(total, currency)}
              />
            </dl>

            <div className="mt-5 flex items-baseline justify-between border-t border-line pt-5">
              <span className="text-sm font-medium text-ink">Due now</span>
              <span className="font-display text-2xl text-ink">
                {formatMoney(deposit, currency)}
              </span>
            </div>
            <p className="mt-2 text-xs text-mist">
              25% deposit · balance 90 days before departure
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-slate">{k}</dt>
      <dd className="font-medium text-ink">{v}</dd>
    </div>
  );
}
