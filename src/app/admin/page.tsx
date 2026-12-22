"use client";

import { useState } from "react";
import { Download } from "lucide-react";

const sampleRegs = [
  { id: "CONF-2027-194028", name: "Dr. Priya Nair", email: "priya@iisc.ac.in", event: "Conference (Presenter)", fee: "₹2,000" },
  { id: "CONF-2027-552103", name: "Rohan Verma", email: "rohan@startup.io", event: "Conference (Delegate)", fee: "₹2,400" },
];

const initialSubs = [
  { id: "CONF-SUB-482910", title: "Commercializing Campus DeepTech Spinouts", author: "Dr. Priya Nair", status: "Under review" },
  { id: "CONF-SUB-319482", title: "Blended Finance for Climate Ventures in India", author: "Ananya Sen", status: "Submitted" },
];

const statuses = ["Submitted", "Under review", "Accepted", "Revision requested", "Rejected", "Withdrawn"];

export default function AdminPage() {
  const [tab, setTab] = useState<"submissions" | "registrations" | "settings">("submissions");
  const [subs, setSubs] = useState(initialSubs);
  const [abstractDeadline, setAbstractDeadline] = useState("20 Jan 2027");
  const [earlyBirdDeadline, setEarlyBirdDeadline] = useState("10 Jan 2027");
  const [savedNotice, setSavedNotice] = useState(false);

  const exportCsv = () => {
    const csv = [
      "ID,Name,Email,Event,Fee",
      ...sampleRegs.map((r) => `${r.id},"${r.name}",${r.email},"${r.event}",${r.fee}`),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "conference-2027-registrations.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-[#f4f4f5] pt-28 pb-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb]">
            Organiser Console
          </p>
          <h1 className="mt-1 font-space-grotesk font-bold text-3xl sm:text-4xl text-[#0f172a] uppercase">
            Admin Dashboard
          </h1>
        </div>

        {/* Real-time Counters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          {[
            { label: "Total Registrations", value: String(sampleRegs.length) },
            { label: "Paper Submissions", value: String(subs.length) },
            { label: "Conference Revenue", value: "₹4,400" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-white p-6 border border-[#e2e8f0] shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#64748b]">{stat.label}</p>
              <p className="mt-2 font-space-grotesk text-3xl font-bold text-[#2563eb]">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {(
            [
              ["submissions", "Manage Submissions"],
              ["registrations", "Registrations & Export"],
              ["settings", "Dates & Content"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                tab === key ? "bg-[#2563eb] text-white" : "bg-white border border-[#cbd5e1] text-[#0f172a]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "submissions" && (
          <div className="space-y-4">
            {subs.map((s) => (
              <div
                key={s.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white p-6 border border-[#e2e8f0]"
              >
                <div>
                  <span className="text-xs font-bold text-[#2563eb]">{s.id}</span>
                  <h2 className="mt-1 font-space-grotesk text-lg font-bold text-[#0f172a]">{s.title}</h2>
                  <p className="text-xs text-[#64748b]">Author: {s.author}</p>
                </div>
                <select
                  value={s.status}
                  onChange={(e) =>
                    setSubs((prev) =>
                      prev.map((item) =>
                        item.id === s.id ? { ...item, status: e.target.value } : item
                      )
                    )
                  }
                  className="rounded-xl border border-[#cbd5e1] px-3 py-2 text-xs font-semibold text-[#0f172a]"
                >
                  {statuses.map((st) => (
                    <option key={st}>{st}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        )}

        {tab === "registrations" && (
          <div className="rounded-2xl bg-white p-6 border border-[#e2e8f0]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-space-grotesk text-lg font-bold text-[#0f172a]">Registrations</h2>
              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex items-center gap-2 rounded-full bg-[#2563eb] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1d4ed8]"
              >
                <Download className="h-3.5 w-3.5" /> Export CSV
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#e2e8f0] text-xs uppercase text-[#64748b]">
                  <tr>
                    <th className="py-3">ID</th>
                    <th className="py-3">Name</th>
                    <th className="py-3">Email</th>
                    <th className="py-3">Event</th>
                    <th className="py-3">Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1f5f9]">
                  {sampleRegs.map((r) => (
                    <tr key={r.id}>
                      <td className="py-3 font-semibold text-[#2563eb]">{r.id}</td>
                      <td className="py-3 font-medium text-[#0f172a]">{r.name}</td>
                      <td className="py-3 text-[#475569]">{r.email}</td>
                      <td className="py-3 text-[#475569]">{r.event}</td>
                      <td className="py-3 font-semibold text-[#0f172a]">{r.fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "settings" && (
          <div className="rounded-2xl bg-white p-6 border border-[#e2e8f0] max-w-xl space-y-4">
            <h2 className="font-space-grotesk text-lg font-bold text-[#0f172a]">Edit Key Deadlines</h2>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1">
                Abstract Submission Deadline
              </label>
              <input
                value={abstractDeadline}
                onChange={(e) => setAbstractDeadline(e.target.value)}
                className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1">
                Early Bird Registration Deadline
              </label>
              <input
                value={earlyBirdDeadline}
                onChange={(e) => setEarlyBirdDeadline(e.target.value)}
                className="w-full rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm"
              />
            </div>
            <button
              type="button"
              onClick={() => setSavedNotice(true)}
              className="rounded-full bg-[#2563eb] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
            >
              Save Changes
            </button>
            {savedNotice && (
              <p className="text-xs font-semibold text-emerald-600">Updated deadlines saved.</p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
