"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="min-h-screen bg-[#f4f4f5] pt-28 pb-24">
      <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-2">
            Secretariat &amp; Support
          </p>
          <h1 className="font-space-grotesk font-bold text-3xl sm:text-5xl text-[#0f172a] uppercase tracking-tight">
            Contact Us
          </h1>
          <p className="mt-3 text-[#475569] max-w-xl">
            Reach out to the E-Cell, IIT Kharagpur team for conference registrations, paper submission enquiries, or sponsorship partnerships.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-white p-6 border border-[#e2e8f0]">
              <Mail className="h-5 w-5 text-[#2563eb]" />
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#64748b]">Email</p>
              <a href="mailto:satakshi@ecell-iitkgp.in" className="mt-1 block font-semibold text-[#0f172a] hover:text-[#2563eb]">
                satakshi@ecell-iitkgp.in
              </a>
            </div>
            <div className="rounded-2xl bg-white p-6 border border-[#e2e8f0]">
              <Phone className="h-5 w-5 text-[#2563eb]" />
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#64748b]">Phone</p>
              <p className="mt-1 font-semibold text-[#0f172a]">+91 78697 09748</p>
            </div>
            <div className="rounded-2xl bg-white p-6 border border-[#e2e8f0]">
              <MapPin className="h-5 w-5 text-[#2563eb]" />
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#64748b]">Address</p>
              <p className="mt-1 text-sm text-[#475569]">
                Entrepreneurship Cell, IIT Kharagpur, Kharagpur, West Bengal 721302, India
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white p-8 border border-[#e2e8f0] shadow-sm">
            {sent ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <h2 className="mt-3 font-space-grotesk text-xl font-bold text-[#0f172a]">
                  Enquiry Sent!
                </h2>
                <p className="mt-1 text-sm text-[#475569]">
                  Our Secretariat will get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <h2 className="font-space-grotesk text-xl font-bold text-[#0f172a] uppercase mb-2">
                  Send an Enquiry
                </h2>
                <input
                  required
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-[#cbd5e1] px-4 py-3 text-sm"
                />
                <input
                  required
                  type="email"
                  placeholder="Your Email"
                  className="w-full rounded-xl border border-[#cbd5e1] px-4 py-3 text-sm"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="How can we help?"
                  className="w-full rounded-xl border border-[#cbd5e1] px-4 py-3 text-sm"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#2563eb] px-8 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1d4ed8]"
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
