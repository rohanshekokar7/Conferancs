"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

const feeTable = {
  Presenter: { INR: 2500, USD: 35, earlyINR: 2000, earlyUSD: 28 },
  Delegate: { INR: 3000, USD: 45, earlyINR: 2400, earlyUSD: 36 },
  Student: { INR: 1500, USD: 20, earlyINR: 1200, earlyUSD: 16 },
  "Accompanying person": { INR: 1800, USD: 25, earlyINR: 1500, earlyUSD: 20 },
} as const;

const accomOptions = [
  { label: "None", INR: 0, USD: 0 },
  { label: "1 Night – Single Occupancy", INR: 1500, USD: 20 },
  { label: "2 Nights – Single Occupancy", INR: 2800, USD: 38 },
  { label: "3 Nights – Single Occupancy", INR: 4000, USD: 54 },
  { label: "1 Night – Double Occupancy", INR: 1000, USD: 14 },
  { label: "2 Nights – Double Occupancy", INR: 1900, USD: 26 },
  { label: "3 Nights – Double Occupancy", INR: 2700, USD: 36 },
];

export default function ConferenceRegistrationPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1
  const [title, setTitle] = useState("Mr.");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+91 ");
  const [company, setCompany] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("India");
  const [interestedIn, setInterestedIn] = useState("Oral Presentation");
  const [billing, setBilling] = useState("");

  // Step 2
  const [paymentMethod, setPaymentMethod] = useState("Razorpay / UPI");
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [participants, setParticipants] = useState(1);
  const [category, setCategory] = useState<keyof typeof feeTable>("Presenter");
  const [accomIdx, setAccomIdx] = useState(0);
  const [captchaInput, setCaptchaInput] = useState("");
  const [terms, setTerms] = useState(false);
  const [regId, setRegId] = useState("");

  const isEarlyBird = true; // Active until 10 Jan 2027
  const unitFee = isEarlyBird
    ? currency === "INR"
      ? feeTable[category].earlyINR
      : feeTable[category].earlyUSD
    : currency === "INR"
      ? feeTable[category].INR
      : feeTable[category].USD;

  const accomFee =
    currency === "INR" ? accomOptions[accomIdx].INR : accomOptions[accomIdx].USD;
  const total = unitFee * participants + accomFee * participants;
  const symbol = currency === "INR" ? "₹" : "$";

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleComplete = (e: React.FormEvent) => {
    e.preventDefault();
    if (captchaInput.trim() !== "9") return;
    setRegId(`CONF-2027-${Math.floor(100000 + Math.random() * 900000)}`);
    setStep(3);
  };

  return (
    <main className="min-h-screen bg-[#f4f4f5] pt-28 pb-24">
      <div className="mx-auto max-w-[860px] px-6 lg:px-10">
        <div className="mb-8">
          <Link href="/register" className="text-xs font-bold uppercase tracking-wider text-[#2563eb] hover:underline">
            ← All Registration Options
          </Link>
          <h1 className="mt-3 font-space-grotesk font-bold text-3xl sm:text-4xl text-[#0f172a] uppercase">
            Conference Registration
          </h1>
          <p className="mt-2 text-sm text-[#475569]">
            Two-step registration with live Early Bird fee &amp; accommodation calculation.
          </p>
        </div>

        {/* Step Indicator */}
        {step < 3 && (
          <div className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-wider">
            <span className={`rounded-full px-4 py-1.5 ${step === 1 ? "bg-[#2563eb] text-white" : "bg-white text-[#475569] border border-[#cbd5e1]"}`}>
              1. Personal Info
            </span>
            <span className="text-[#94a3b8]">→</span>
            <span className={`rounded-full px-4 py-1.5 ${step === 2 ? "bg-[#2563eb] text-white" : "bg-white text-[#475569] border border-[#cbd5e1]"}`}>
              2. Conference &amp; Payment
            </span>
          </div>
        )}

        <div className="rounded-3xl bg-white p-6 sm:p-10 border border-[#e2e8f0] shadow-sm">
          {step === 1 && (
            <form onSubmit={handleStep1} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Title *
                  </label>
                  <select
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-3 py-2.5 text-sm text-[#0f172a]"
                  >
                    {["Mr.", "Miss", "Mrs.", "Dr.", "Assist Prof", "Assoc Prof", "Prof"].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="delegate@university.edu"
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Company / Organisation
                  </label>
                  <input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    City
                  </label>
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Country *
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a]"
                  >
                    <option>India</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Singapore</option>
                    <option>Germany</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                  Interested In *
                </label>
                <select
                  value={interestedIn}
                  onChange={(e) => setInterestedIn(e.target.value)}
                  className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a]"
                >
                  {["Oral Presentation", "Poster Presentation", "Delegate", "Sponsor", "Student", "Other"].map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                  Billing Address
                </label>
                <textarea
                  rows={2}
                  value={billing}
                  onChange={(e) => setBilling(e.target.value)}
                  placeholder="Optional billing address for invoice"
                  className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#2563eb] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#1d4ed8]"
              >
                Next: Conference &amp; Payment →
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleComplete} className="space-y-5">
              <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-bold uppercase tracking-wider text-[#2563eb] hover:underline"
                >
                  ← Go to Personal Info
                </button>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  Early Bird Pricing Applied
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as keyof typeof feeTable)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a]"
                  >
                    {Object.keys(feeTable).map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Number of Participants *
                  </label>
                  <select
                    value={participants}
                    onChange={(e) => setParticipants(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a]"
                  >
                    {Array.from({ length: 10 }, (_, idx) => idx + 1).map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Currency *
                  </label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as "INR" | "USD")}
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a]"
                  >
                    <option value="INR">INR (₹)</option>
                    <option value="USD">USD ($)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Payment Method *
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a]"
                  >
                    <option>Razorpay / UPI</option>
                    <option>Stripe (Card)</option>
                    <option>PayPal</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                  Accommodation *
                </label>
                <select
                  value={accomIdx}
                  onChange={(e) => setAccomIdx(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a]"
                >
                  {accomOptions.map((opt, idx) => (
                    <option key={opt.label} value={idx}>
                      {opt.label} ({symbol}
                      {currency === "INR" ? opt.INR : opt.USD}/person)
                    </option>
                  ))}
                </select>
              </div>

              {/* Live Total Breakdown */}
              <div className="rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] p-5 space-y-2 text-sm">
                <div className="flex justify-between text-[#475569]">
                  <span>
                    {category} ({symbol}{unitFee} × {participants})
                  </span>
                  <span>{symbol}{unitFee * participants}</span>
                </div>
                <div className="flex justify-between text-[#475569]">
                  <span>
                    Accommodation ({symbol}{accomFee} × {participants})
                  </span>
                  <span>{symbol}{accomFee * participants}</span>
                </div>
                <div className="flex justify-between border-t border-[#cbd5e1] pt-2 font-space-grotesk text-lg font-bold text-[#0f172a]">
                  <span>Total Payable</span>
                  <span className="text-[#2563eb]">{symbol}{total}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                  Verification Check: What is 4 + 5? *
                </label>
                <input
                  required
                  value={captchaInput}
                  onChange={(e) => setCaptchaInput(e.target.value)}
                  placeholder="Enter answer (9)"
                  className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm text-[#0f172a]"
                />
              </div>

              <label className="flex items-start gap-2.5 text-sm text-[#475569] cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={terms}
                  onChange={(e) => setTerms(e.target.checked)}
                  className="mt-1"
                />
                <span>
                  I agree to the{" "}
                  <Link href="/policies" className="text-[#2563eb] underline">
                    terms, refund rules, and privacy policy
                  </Link>
                  .
                </span>
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-[#2563eb] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#1d4ed8]"
              >
                Complete Registration ({symbol}{total}) →
              </button>
            </form>
          )}

          {step === 3 && (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h2 className="mt-4 font-space-grotesk text-2xl font-bold text-[#0f172a]">
                Conference Registration Confirmed!
              </h2>
              <p className="mt-2 text-sm text-[#475569]">
                Registration ID: <span className="font-bold text-[#0f172a]">{regId}</span>
              </p>
              <p className="mt-1 text-sm text-[#475569]">
                Paid {symbol}{total} via {paymentMethod} · Receipt sent to {email}.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <Link
                  href="/account"
                  className="rounded-full bg-[#2563eb] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1d4ed8]"
                >
                  View Receipt in My Account
                </Link>
                <Link
                  href="/"
                  className="rounded-full border border-[#cbd5e1] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0f172a]"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
