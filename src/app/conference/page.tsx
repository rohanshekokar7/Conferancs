import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, MapPin, Users, ArrowRight, FileText } from "lucide-react";
import ConferenceAboutText from "@/components/forumx/ConferenceAboutText";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Product Innovation & Entrepreneurship",
  description: `Product Innovation & Entrepreneurship tracks, discussion topics, and important dates at ${siteContent.brand.eventName}.`,
};

const discussionTopics = [
  {
    track: "Track 01",
    title: "AI, Data Science & Intelligent Systems",
    description:
      "Applied AI/ML, foundation models, agentic systems, and data-driven product innovation for scalable startups.",
  },
  {
    track: "Track 02",
    title: "Semiconductors, Electronics & Smart Hardware",
    description:
      "Chip design, embedded systems, IoT devices, and hardware-software co-design from prototype to manufacturing.",
  },
  {
    track: "Track 03",
    title: "Healthcare, MedTech & Bio-Innovation",
    description:
      "Digital health, medical devices, diagnostics, biotechnology, and affordable clinical care delivery.",
  },
  {
    track: "Track 04",
    title: "Agriculture, FoodTech & Rural Innovation",
    description:
      "Precision agriculture, supply-chain cold storage, food processing, and rural livelihood technologies.",
  },
  {
    track: "Track 05",
    title: "CleanTech, ClimateTech & Sustainable Energy",
    description:
      "Renewable energy, battery storage, EV ecosystems, carbon accounting, and circular-economy ventures.",
  },
  {
    track: "Track 06",
    title: "Advanced Manufacturing, Industry 4.0 & MSME Innovation",
    description:
      "Smart factories, robotics, industrial automation, and digital transformation for high-growth MSMEs.",
  },
  {
    track: "Track 07",
    title: "Mobility, Automotive, Aerospace & Defence Technologies",
    description:
      "Autonomous systems, drones, space-tech, next-gen mobility, and dual-use defence innovations.",
  },
  {
    track: "Track 08",
    title: "FinTech, Digital Commerce & Financial Inclusion",
    description:
      "Digital payments, embedded finance, credit underwriting, ONDC commerce, and inclusive financial products.",
  },
  {
    track: "Track 09",
    title: "EdTech, Skilling & Future of Work",
    description:
      "AI-assisted learning, vocational upskilling, talent marketplaces, and workforce readiness platforms.",
  },
  {
    track: "Track 10",
    title: "Social Entrepreneurship, Inclusive Innovation & Development",
    description:
      "Impact-first ventures solving grassroots challenges in education, sanitation, accessibility, and civic tech.",
  },
  {
    track: "Track 11",
    title: "MSME, Traditional Industries & Grassroots Entrepreneurship",
    description:
      "Modernizing heritage crafts, handlooms, regional enterprises, and community-led rural businesses.",
  },
  {
    track: "Track 12",
    title: "Smart Infrastructure, Water, Construction & Urban Solutions",
    description:
      "ConTech, water-tech, smart grids, sustainable materials, and resilient urban mobility & housing.",
  },
  {
    track: "Track 13",
    title: "Women's Entrepreneurship, Women-led Startups & Gender-inclusive Innovation",
    description:
      "Scaling women-founded ventures, equitable access to capital, and gender-inclusive product ecosystems.",
  },
];

const conferenceFormats = [
  {
    type: "Panel Discussion",
    title: "Academia-Industry Spinouts & IP Commercialization",
    time: "5 Mar 2027 · 11:00 – 12:30 IST",
    room: "Plenary Hall A, IIT Kharagpur",
    speakers: "Founders, University TTO Heads & Institutional VCs",
    note: "Open to all registered delegates",
  },
  {
    type: "Keynote Session",
    title: "Frontier Entrepreneurship & Scientific Venture Cycles",
    time: "5 Mar 2027 · 09:30 – 10:30 IST",
    room: "Kalidas Auditorium, IIT Kharagpur",
    speakers: "Global Founders & Policy Leaders",
    note: "Main Summit & Conference Plenary",
  },
  {
    type: "Workshop",
    title: "Translating Research into Venture Pilots & Mixed-Methods Design",
    time: "6 Mar 2027 · 10:30 – 12:30 IST",
    room: "Nalanda Seminar Complex",
    speakers: "Senior Researchers & Venture Builders",
    note: "Limited to 60 seats · Add during registration",
  },
];

export default function ConferencePage() {
  return (
    <main className="min-h-screen bg-[#f4f4f5] pt-28 pb-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        {/* Hero / Fact Block */}
        <section className="rounded-3xl bg-[#0f172a] p-8 sm:p-12 text-white shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#60a5fa] mb-3">
            Academic &amp; Innovation Track
          </p>
          <h1 className="font-space-grotesk font-bold text-3xl sm:text-5xl uppercase tracking-tight">
            Product Innovation &amp; Entrepreneurship
          </h1>
          <ConferenceAboutText />

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 pt-8 text-sm">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-[#60a5fa] shrink-0" />
              <div>
                <p className="font-bold">5 – 7 Mar 2027</p>
                <p className="text-white/60">09:00 IST Daily · IIT Kharagpur</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-[#60a5fa] shrink-0" />
              <div>
                <p className="font-bold">IIT Kharagpur Campus</p>
                <p className="text-white/60">West Bengal, India</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5 text-[#60a5fa] shrink-0" />
              <div>
                <p className="font-bold">E-Cell, IIT Kharagpur</p>
                <p className="text-white/60">24+ Sessions · 45+ Speakers</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/submission"
              className="inline-flex items-center gap-2 rounded-full bg-[#2563eb] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#1d4ed8]"
            >
              <FileText className="h-4 w-4" /> Submission Guidelines &amp; Portal
            </Link>
            <Link
              href="/register/conference"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white/10"
            >
              Register as Delegate <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-8 border-t border-white/10 pt-6">
            <img
              src="/assets/logos/organiser-logo-light.png"
              alt="E-Cell IIT Kharagpur"
              className="h-11 sm:h-12 w-auto object-contain"
            />
            <img
              src="/assets/logos/kgp-forge.png"
              alt="KGP Forge — Accelerator For KGPians"
              className="h-11 sm:h-12 w-auto object-contain mix-blend-screen"
            />
            <img
              src="/assets/logos/springer.png"
              alt="Springer"
              className="h-14 sm:h-16 w-auto object-contain invert hue-rotate-180"
            />
            <img
              src="/assets/logos/make-in-india.svg"
              alt="Make in India — Government of India Initiative"
              className="h-11 sm:h-12 w-auto object-contain rounded-lg shadow-sm"
            />
            <img
              src="/assets/logos/startup-india.svg"
              alt="Startup India — DPIIT, Government of India"
              className="h-11 sm:h-12 w-auto object-contain rounded-lg shadow-sm"
            />
          </div>
        </section>

        {/* Conference Formats: Panel, Keynote, Workshop */}
        <section className="mt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-2">
            Programme Formats
          </p>
          <h2 className="font-space-grotesk font-bold text-2xl sm:text-4xl text-[#0f172a] uppercase">
            Panels, Keynotes &amp; Workshops
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {conferenceFormats.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl bg-white p-6 border border-[#e2e8f0] shadow-sm"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#eff6ff] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#2563eb]">
                    {item.type}
                  </span>
                  <h3 className="mt-3 font-space-grotesk text-xl font-bold text-[#0f172a]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs font-semibold text-[#64748b]">{item.time}</p>
                  <p className="mt-1 text-xs text-[#64748b]">{item.room}</p>
                  <p className="mt-3 text-sm text-[#475569]">{item.speakers}</p>
                </div>
                <p className="mt-5 pt-3 border-t border-[#f1f5f9] text-xs font-semibold text-[#0f172a]">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Full Discussion Topics */}
        <section id="topics" className="mt-20 scroll-mt-32">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-2">
            Call For Papers
          </p>
          <h2 className="font-space-grotesk font-bold text-2xl sm:text-4xl text-[#0f172a] uppercase">
            Submission Tracks
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {discussionTopics.map((topic) => (
              <div
                key={topic.track}
                className="rounded-2xl bg-white p-6 border border-[#e2e8f0] shadow-sm hover:border-[#2563eb]/40 transition"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#2563eb]">
                    {topic.track}
                  </span>
                  <Link
                    href="/submission"
                    className="text-xs font-bold uppercase tracking-wider text-[#0f172a] hover:text-[#2563eb]"
                  >
                    Submit Abstract →
                  </Link>
                </div>
                <h3 className="mt-2 font-space-grotesk text-xl font-bold text-[#0f172a]">
                  {topic.title}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {topic.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
