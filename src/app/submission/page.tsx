import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Download, ExternalLink, FileCheck2, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Submission Guidelines & Portal",
  description:
    "Submission guidelines, 4–10 page format, official DOCX template, sample paper, and Springer submission portal for Product Innovation & Entrepreneurship.",
};

const timeline = [
  { milestone: "Call for papers & case studies opens", date: "15 Nov 2026 (IST)", status: "Open" },
  { milestone: "Early bird registration deadline", date: "10 Jan 2027, 23:59 IST", status: "Open" },
  {
    milestone: "Abstract submission deadline",
    date: "20 Jan 2027, 23:59 IST",
    status: "Open",
  },
  { milestone: "Notification of acceptance (via Springer)", date: "24 Jan 2027 (IST)", status: "Upcoming" },
  { milestone: "Final registration deadline", date: "27 Jan 2027, 23:59 IST", status: "Upcoming" },
  {
    milestone: "Full paper submission deadline (Papers, Case Studies & Pitch Decks)",
    date: "20 Feb 2027, 23:59 IST",
    status: "Upcoming",
  },
  { milestone: "Conference dates", date: "5 – 7 Mar 2027 (IST)", status: "Upcoming" },
];

export default function SubmissionPage() {
  return (
    <main className="min-h-screen bg-[#f4f4f5] pt-28 pb-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        {/* Header */}
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-2">
            Product Innovation & Entrepreneurship
          </p>
          <h1 className="font-space-grotesk font-bold text-3xl sm:text-5xl text-[#0f172a] uppercase tracking-tight">
            Submission Guidelines, Format &amp; Portal
          </h1>
          <p className="mt-3 max-w-3xl text-[#475569]">
            Review the official submission guidelines, formatting specifications (minimum 4 pages, maximum 10 pages), downloadable template and sample paper, and the Springer deadlines (<span className="font-bold text-[#0f172a]">Abstract: 20th January 2027</span> · <span className="font-bold text-[#0f172a]">Full Paper: 20th February 2027, 23:59 IST</span>) for the Product Innovation &amp; Entrepreneurship (5 – 7 Mar 2027 at IIT Kharagpur).
          </p>
        </div>

        {/* Submission Guidelines & Format Specs + Downloads */}
        <section className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-white p-6 sm:p-8 border border-[#e2e8f0] shadow-sm">
            <h2 className="font-space-grotesk text-xl font-bold text-[#0f172a] uppercase">
              Submission Guidelines
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#475569] leading-relaxed list-disc pl-5">
              <li>Submit original, unpublished work aligned with any of the 13 conference tracks.</li>
              <li>Accepted categories: Case Studies, Full Research Papers, Abstracts, and Product/Venture Pitch Decks.</li>
              <li>
                <strong className="text-[#0f172a]">Page Requirement:</strong> Minimum{" "}
                <strong className="text-[#0f172a]">4 pages</strong>, Maximum{" "}
                <strong className="text-[#0f172a]">10 pages</strong> (including figures, tables, and references).
              </li>
              <li>
                Abstracts are due by{" "}
                <strong className="text-[#0f172a]">20th January 2027 (23:59 IST)</strong>, and full papers / case studies are due by{" "}
                <strong className="text-[#0f172a]">20th February 2027 (23:59 IST)</strong>.
              </li>
              <li>
                At least one author must complete{" "}
                <Link href="/register/conference" className="text-[#2563eb] font-semibold underline">
                  Conference Registration
                </Link>{" "}
                to present in person at IIT Kharagpur (5 – 7 Mar 2027).
              </li>
              <li>Submissions undergo peer review through Springer; plagiarism above 15% results in automatic rejection.</li>
            </ul>
          </div>

          <div className="rounded-3xl bg-[#0f172a] p-6 sm:p-8 text-white shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="font-space-grotesk text-xl font-bold uppercase">
                Submission Format &amp; Downloads
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80 leading-relaxed list-disc pl-5">
                <li>
                  <strong className="text-white">Page Limit:</strong> Minimum{" "}
                  <strong className="text-white">4 pages</strong>, Maximum{" "}
                  <strong className="text-white">10 pages</strong>.
                </li>
                <li>
                  <strong className="text-white">File Format:</strong> PDF or DOCX (max 10 MB) following the official 13-section case study template.
                </li>
                <li>
                  <strong className="text-white">Abstract &amp; Keywords:</strong> 150–200 words summarizing problem, innovation, validation, and impact, plus sector-specific keywords.
                </li>
                <li>
                  <strong className="text-white">Required Sections (I–XIII):</strong> Introduction, Product Concept &amp; Value Proposition, Solution Design, Customer Validation &amp; Testing, Roadmap, Market Opportunity, Business Model &amp; GTM, Operations, Regulatory/Sustainability, Impact, Funding, Risks, and Conclusion.
                </li>
                <li>
                  <strong className="text-white">Citation Style:</strong> IEEE numbered or APA 7th Edition references.
                </li>
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/templates/Product_Innovation_and_Entrepreneurship_Inclusive_Case_Study_Template.docx"
                download
                className="inline-flex items-center gap-2 rounded-full bg-[#2563eb] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#1d4ed8]"
              >
                <Download className="h-4 w-4" /> Paper Template (.DOCX)
              </a>
              <a
                href="/templates/DukaanSathi_AI_Expanded_Realistic_Sample_Paper.docx"
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white/20"
              >
                <FileCheck2 className="h-4 w-4" /> Sample Paper (.DOCX)
              </a>
            </div>
          </div>
        </section>

        {/* Submission Timeline */}
        <section className="mb-12 rounded-3xl bg-white p-6 sm:p-10 border border-[#e2e8f0] shadow-sm">
          <div className="flex items-center gap-2.5 mb-6">
            <Calendar className="h-5 w-5 text-[#2563eb]" />
            <h2 className="font-space-grotesk text-xl sm:text-2xl font-bold text-[#0f172a] uppercase">
              Important Dates &amp; Milestones
            </h2>
          </div>
          <div className="divide-y divide-[#f1f5f9]">
            {timeline.map((item) => (
              <div
                key={item.milestone}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-4"
              >
                <p className="font-semibold text-[#0f172a]">{item.milestone}</p>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-[#475569]">{item.date}</span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                      item.status === "Open"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Guidelines Summary Cards */}
        <section className="mb-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-white p-6 border border-[#e2e8f0] shadow-sm">
            <FileText className="h-6 w-6 text-[#2563eb]" />
            <h3 className="mt-3 font-space-grotesk text-lg font-bold text-[#0f172a]">
              Length: 4–10 Pages
            </h3>
            <p className="mt-2 text-sm text-[#475569]">
              Manuscripts must be at least 4 pages and no more than 10 pages, formatted using the official Case Study Template.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 border border-[#e2e8f0] shadow-sm">
            <FileText className="h-6 w-6 text-[#2563eb]" />
            <h3 className="mt-3 font-space-grotesk text-lg font-bold text-[#0f172a]">
              Reference Sample Paper
            </h3>
            <p className="mt-2 text-sm text-[#475569]">
              Download the DukaanSathi AI sample paper above to see expected depth, evidence, figures, and citations.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 border border-[#e2e8f0] shadow-sm">
            <FileText className="h-6 w-6 text-[#2563eb]" />
            <h3 className="mt-3 font-space-grotesk text-lg font-bold text-[#0f172a]">
              Originality &amp; Review
            </h3>
            <p className="mt-2 text-sm text-[#475569]">
              All submissions must be original work and undergo peer review managed directly via Springer.
            </p>
          </div>
        </section>

        {/* Springer Official Submission & Peer Review Portal */}
        <section className="rounded-3xl bg-[#0f172a] p-8 sm:p-12 text-white shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 rounded-xl bg-white px-4 py-2 mb-5">
                <img
                  src="/assets/logos/springer.png"
                  alt="Springer"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <h2 className="font-space-grotesk text-2xl sm:text-3xl font-bold uppercase">
                Springer Submission &amp; Peer Review Portal
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
                Paper submission and peer review for the Product Innovation &amp; Entrepreneurship are hosted and managed directly by <strong className="text-white">Springer</strong>. Prepare your manuscript using the Paper Template and Sample Paper above, then submit your abstract before <strong className="text-white">20th January 2027</strong> and your full paper before <strong className="text-white">20th February 2027, 23:59 IST</strong>.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
              <a
                href="https://www.springer.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#2563eb] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#1d4ed8]"
              >
                Submit via Springer Portal <ExternalLink className="h-4 w-4" />
              </a>
              <p className="text-xs text-white/60">
                Direct conference submission URL will be updated here once published by Springer.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
