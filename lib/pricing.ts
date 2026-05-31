// Pricing is backend-authoritative in spirit: a single source of truth for
// per-person base prices, traveller modifiers and currency conversion so the
// numbers stay identical on every page.

export type TierId = "foundation" | "signature" | "ultra";

export type CurrencyCode = "USD" | "CAD" | "GBP" | "EUR" | "AUD" | "AED";

export interface Currency {
  code: CurrencyCode;
  symbol: string;
  rate: number; // relative to USD
  label: string;
  flag: string;
}

export const currencies: Record<CurrencyCode, Currency> = {
  USD: { code: "USD", symbol: "$", rate: 1, label: "US Dollar", flag: "🇺🇸" },
  CAD: { code: "CAD", symbol: "CA$", rate: 1.36, label: "Canadian Dollar", flag: "🇨🇦" },
  GBP: { code: "GBP", symbol: "£", rate: 0.79, label: "Pound Sterling", flag: "🇬🇧" },
  EUR: { code: "EUR", symbol: "€", rate: 0.92, label: "Euro", flag: "🇪🇺" },
  AUD: { code: "AUD", symbol: "A$", rate: 1.52, label: "Australian Dollar", flag: "🇦🇺" },
  AED: { code: "AED", symbol: "AED", rate: 3.67, label: "UAE Dirham", flag: "🇦🇪" },
};

// Per-person base price in USD for a 15-day journey.
export const TIER_BASE: Record<TierId, number> = {
  foundation: 35000,
  signature: 50000,
  ultra: 80000,
};

export interface TravellerProfile {
  id: string;
  label: string;
  note: string;
  /** per-person multiplier applied to the tier base */
  mult: number;
  /** default party size for total estimates */
  people: number;
}

// Modifiers chosen so Foundation matches the published reference numbers:
//   solo $35,000 · couple $65,000 total · group of four $120,000 total.
export const travellerProfiles: TravellerProfile[] = [
  { id: "solo", label: "Solo", note: "Standard rate", mult: 1, people: 1 },
  { id: "couple", label: "Couple", note: "Couple rate", mult: 0.928571, people: 2 },
  { id: "family", label: "Family / Group", note: "3–6 travellers", mult: 0.857143, people: 4 },
  { id: "senior", label: "Senior (60+)", note: "Enhanced care included", mult: 1.1, people: 1 },
];

export const CUSTOM_SURCHARGE = 0.1; // bespoke journeys add 10%

export function getProfile(id: string): TravellerProfile {
  return travellerProfiles.find((p) => p.id === id) ?? travellerProfiles[0];
}

/** Per-person price in the chosen currency, rounded to a clean figure. */
export function perPerson(
  tier: TierId,
  profileId: string,
  currency: CurrencyCode,
  custom = false
): number {
  const profile = getProfile(profileId);
  const usd = TIER_BASE[tier] * profile.mult * (custom ? 1 + CUSTOM_SURCHARGE : 1);
  const converted = usd * currencies[currency].rate;
  return Math.round(converted / 100) * 100;
}

/** Journey total for the whole party. */
export function journeyTotal(
  tier: TierId,
  profileId: string,
  currency: CurrencyCode,
  peopleOverride?: number,
  custom = false
): number {
  const profile = getProfile(profileId);
  const people = peopleOverride ?? profile.people;
  return perPerson(tier, profileId, currency, custom) * people;
}

export function formatMoney(amount: number, currency: CurrencyCode): string {
  return `${currencies[currency].symbol}${amount.toLocaleString("en-US")}`;
}
