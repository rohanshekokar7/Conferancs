import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `About the Product Innovation & Entrepreneurship Conference at IIT Kharagpur.`,
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f4f4f5] pt-28 pb-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-2">
            About The Conference
          </p>
          <h1 className="font-space-grotesk font-bold text-3xl sm:text-5xl text-[#0f172a] uppercase tracking-tight">
            {siteContent.brand.conferenceName}
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-[#475569] leading-relaxed">
            {siteContent.about.bodyLead} {siteContent.about.bodyText}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="rounded-3xl bg-white p-8 border border-[#e2e8f0] shadow-sm">
            <h2 className="font-space-grotesk text-2xl font-bold text-[#0f172a] uppercase">
              Academia &amp; Industry Dialogue
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#475569]">
              Organized by Entrepreneurship Cell &amp; Rajendra Mishra School of Engineering Entrepreneurship (RMSoEE), IIT Kharagpur, the conference brings together researchers, product leaders, deep-tech founders, and policy thinkers across 13 specialized tracks.
            </p>
          </div>
          <div className="rounded-3xl bg-[#0f172a] p-8 text-white shadow-xl">
            <h2 className="font-space-grotesk text-2xl font-bold uppercase">
              Research to Venture Impact
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/80">
              Running 5 – 7 Mar 2027 at IIT Kharagpur, the Product Innovation &amp; Entrepreneurship Conference bridges scholarly rigor and venture practice through peer-reviewed papers, case studies, keynotes, and commercialization workshops.
            </p>
          </div>
        </div>

        <div className="relative aspect-[16/7] w-full overflow-hidden rounded-3xl border border-[#e2e8f0] shadow-lg mb-14">
          <Image
            src="/assets/legacy/assets/about1-XcE6sFxG.jpg"
            alt="IIT Kharagpur Entrepreneurship Cell"
            fill
            className="object-cover"
            sizes="1200px"
          />
        </div>

        <div className="mb-14 rounded-2xl bg-white p-6 border border-[#e2e8f0] shadow-sm flex flex-wrap items-center justify-between gap-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#64748b]">
            Organisers &amp; Accelerator Partner
          </p>
          <div className="flex flex-wrap items-center gap-8">
            <img
              src="/assets/logos/organiser-logo.png"
              alt="E-Cell IIT Kharagpur"
              className="h-11 sm:h-12 w-auto object-contain"
            />
            <img
              src="/assets/logos/kgp-forge.png"
              alt="KGP Forge — Accelerator For KGPians"
              className="h-11 sm:h-12 w-auto object-contain invert mix-blend-multiply"
            />
            <img
              src="/assets/logos/springer.png"
              alt="Springer"
              className="h-11 sm:h-12 w-auto object-contain"
            />
            <img
              src="/assets/logos/make-in-india.svg"
              alt="Make in India — Government of India Initiative"
              className="h-11 sm:h-12 w-auto object-contain rounded-lg border border-[#e2e8f0]"
            />
            <img
              src="/assets/logos/startup-india.svg"
              alt="Startup India — DPIIT, Government of India"
              className="h-11 sm:h-12 w-auto object-contain rounded-lg border border-[#e2e8f0]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/conference"
            className="rounded-full bg-[#2563eb] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1d4ed8]"
          >
            Explore Conference →
          </Link>
          <Link
            href="/register"
            className="rounded-full border border-[#0f172a] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#0f172a] hover:bg-[#0f172a] hover:text-white transition"
          >
            Register Now
          </Link>
        </div>
      </div>
    </main>
  );
}
