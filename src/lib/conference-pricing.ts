export const feeTable = {
  Presenter: { INR: 2500, USD: 35, earlyINR: 2000, earlyUSD: 28 },
  Delegate: { INR: 3000, USD: 45, earlyINR: 2400, earlyUSD: 36 },
  Student: { INR: 1500, USD: 20, earlyINR: 1200, earlyUSD: 16 },
  "Accompanying person": { INR: 1800, USD: 25, earlyINR: 1500, earlyUSD: 20 },
} as const;

export type RegistrationCategory = keyof typeof feeTable;
export type CurrencyCode = "INR" | "USD";

export const accomOptions = [
  { label: "None", INR: 0, USD: 0 },
  { label: "1 Night – Single Occupancy", INR: 1500, USD: 20 },
  { label: "2 Nights – Single Occupancy", INR: 2800, USD: 38 },
  { label: "3 Nights – Single Occupancy", INR: 4000, USD: 54 },
  { label: "1 Night – Double Occupancy", INR: 1000, USD: 14 },
  { label: "2 Nights – Double Occupancy", INR: 1900, USD: 26 },
  { label: "3 Nights – Double Occupancy", INR: 2700, USD: 36 },
] as const;

export const EARLY_BIRD_END_ISO = "2027-01-10T23:59:59+05:30";

export function isEarlyBirdActive(now = new Date()): boolean {
  return now.getTime() <= new Date(EARLY_BIRD_END_ISO).getTime();
}

export function computeConferenceTotal(params: {
  category: RegistrationCategory;
  currency: CurrencyCode;
  participants: number;
  accomIdx: number;
}) {
  const { category, currency, participants, accomIdx } = params;
  const early = isEarlyBirdActive();
  const tier = feeTable[category];
  const accom = accomOptions[accomIdx] ?? accomOptions[0];

  const unitFee = early
    ? currency === "INR"
      ? tier.earlyINR
      : tier.earlyUSD
    : currency === "INR"
      ? tier.INR
      : tier.USD;

  const accomFee = currency === "INR" ? accom.INR : accom.USD;
  const total = (unitFee + accomFee) * participants;

  return {
    isEarlyBird: early,
    unitFee,
    accomFee,
    accomLabel: accom.label,
    total,
    // Razorpay expects smallest currency unit (paise for INR, cents for USD)
    amountInSubunits: total * 100,
  };
}
