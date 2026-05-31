import type { Metadata } from "next";
import { BookingFlow, type BookingInitial } from "@/components/BookingFlow";
import { Reveal } from "@/components/Reveal";
import {
  currencies,
  type CurrencyCode,
  travellerProfiles,
  type TierId,
} from "@/lib/pricing";
import { tiers } from "@/lib/data";

export const metadata: Metadata = {
  title: "Begin booking",
  description:
    "Reserve your journey in three steps — review, dates and a fully-refundable deposit.",
};

const tierIds = tiers.map((t) => t.id);
const profileIds = travellerProfiles.map((p) => p.id);

function pick<T extends string>(
  value: string | string[] | undefined,
  allowed: readonly T[],
  fallback: T
): T {
  const v = Array.isArray(value) ? value[0] : value;
  return v && (allowed as readonly string[]).includes(v) ? (v as T) : fallback;
}

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;

  const collectionRaw = Array.isArray(sp.collection)
    ? sp.collection[0]
    : sp.collection;
  const citiesRaw = Array.isArray(sp.cities) ? sp.cities[0] : sp.cities;

  const initial: BookingInitial = {
    collection: collectionRaw,
    tier: pick<TierId>(sp.tier, tierIds, "signature"),
    profile: pick(sp.profile, profileIds, "couple"),
    currency: pick<CurrencyCode>(
      sp.currency,
      Object.keys(currencies) as CurrencyCode[],
      "USD"
    ),
    custom: sp.custom === "1",
    cities: citiesRaw
      ? citiesRaw.split(",").map((c) => c.trim()).filter(Boolean)
      : [],
  };

  return (
    <section className="section-y">
      <div className="container-rh">
        <Reveal className="mb-12 max-w-2xl">
          <span className="eyebrow">Almost there</span>
          <h1 className="mt-5 h-display text-[clamp(2.2rem,5vw,3.5rem)]">
            Reserve your journey
          </h1>
          <p className="lede mt-5">
            Three short steps. Nothing is charged until your full itinerary is
            approved, and your deposit is refundable until then.
          </p>
        </Reveal>

        <BookingFlow initial={initial} />
      </div>
    </section>
  );
}
