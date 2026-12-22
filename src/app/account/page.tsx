"use client";

import { useState } from "react";
import Link from "next/link";

const initialSubmissions = [
  {
    id: "CONF-SUB-482910",
    title: "Commercializing Campus DeepTech Spinouts in Emerging Markets",
    track: "Track 03: University Spinouts",
    type: "Full Paper",
    status: "Under review",
    updated: "05 Dec 2026",
  },
];

const registrations = [
  {
    id: "CONF-2027-194028",
    event: "Product Innovation & Entrepreneurship",
    category: "Presenter (Early Bird)",
    paymentStatus: "Paid · ₹2,000",
    date: "05 Dec 2026",
  },
];

export default function AccountPage() {
  const [tab, setTab] = useState<"submissions" | "registrations" | "profile">("submissions");
  const [submissions, setSubmissions] = useState(initialSubmissions);

  const withdraw = (id: string) => {
    setSubmissions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: "Withdrawn" } : s))
    );
  };

  return (
    <main className="min-h-screen bg-[#f4f4f5] pt-28 pb-24">
      <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb]">
              Participant &amp; Author Portal
            </p>
            <h1 className="mt-1 font-space-grotesk font-bold text-3xl sm:text-4xl text-[#0f172a] uppercase">
              My Account
            </h1>
          </div>
          <Link
            href="/admin"
            className="rounded-full border border-[#cbd5e1] bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#0f172a] hover:border-[#2563eb]"
          >
            Organiser Admin →
          </Link>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {(
            [
              ["submissions", "My Submissions"],
              ["registrations", "My Registrations"],
              ["profile", "Profile"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                tab === key
                  ? "bg-[#2563eb] text-white"
                  : "bg-white border border-[#cbd5e1] text-[#0f172a]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "submissions" && (
          <div className="space-y-4">
            {submissions.map((sub) => (
              <div
                key={sub.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white p-6 border border-[#e2e8f0] shadow-sm"
              >
                <div>
                  <span className="text-xs font-bold text-[#2563eb]">{sub.id} · {sub.type}</span>
                  <h2 className="mt-1 font-space-grotesk text-lg font-bold text-[#0f172a]">
                    {sub.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#64748b]">
                    {sub.track} · Last updated {sub.updated}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="rounded-full bg-[#eff6ff] border border-[#bfdbfe] px-3 py-1 text-xs font-bold text-[#2563eb]">
                    {sub.status}
                  </span>
                  {sub.status !== "Withdrawn" && (
                    <button
                      type="button"
                      onClick={() => withdraw(sub.id)}
                      className="rounded-full border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      Withdraw
                    </button>
                  )}
                </div>
              </div>
            ))}
            <Link
              href="/submission"
              className="inline-block rounded-full bg-[#0f172a] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#2563eb]"
            >
              + New Paper Submission
            </Link>
          </div>
        )}

        {tab === "registrations" && (
          <div className="space-y-4">
            {registrations.map((reg) => (
              <div
                key={reg.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white p-6 border border-[#e2e8f0] shadow-sm"
              >
                <div>
                  <span className="text-xs font-bold text-[#2563eb]">{reg.id}</span>
                  <h2 className="mt-1 font-space-grotesk text-lg font-bold text-[#0f172a]">
                    {reg.event}
                  </h2>
                  <p className="mt-1 text-xs text-[#64748b]">
                    {reg.category} · Registered {reg.date}
                  </p>
                </div>
                <span className="rounded-full bg-emerald-50 border border-emerald-200 px-4 py-1.5 text-xs font-bold text-emerald-700">
                  {reg.paymentStatus}
                </span>
              </div>
            ))}
          </div>
        )}

        {tab === "profile" && (
          <div className="rounded-2xl bg-white p-8 border border-[#e2e8f0] shadow-sm max-w-xl">
            <h2 className="font-space-grotesk text-xl font-bold text-[#0f172a]">
              Author &amp; Delegate Profile
            </h2>
            <div className="mt-4 space-y-2 text-sm text-[#475569]">
              <p><span className="font-semibold text-[#0f172a]">Name:</span> Demo Participant</p>
              <p><span className="font-semibold text-[#0f172a]">Email:</span> participant@iitkgp.ac.in</p>
              <p><span className="font-semibold text-[#0f172a]">Affiliation:</span> IIT Kharagpur</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
