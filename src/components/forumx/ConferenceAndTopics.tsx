"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Compass,
  Globe,
  Layers,
  Sparkles,
  Users,
} from "lucide-react";

const featuredTopics = [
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
];

const audienceList = [
  "Founders & Startup Operators scaling early-to-growth ventures",
  "Academic Researchers, Faculty & Doctoral Scholars presenting papers",
  "Venture Capitalists, Angel Investors & Institutional Fund Managers",
  "Product Leaders, Engineers & Industry Executives",
  "University Students, Innovators & Aspiring Entrepreneurs",
  "Policymakers, Incubator Heads & Ecosystem Enablers",
];

const benefits = [
  {
    icon: Compass,
    title: "Bridge Research & Enterprise",
    text: "Translate scholarly insights and lab prototypes into market-ready ventures with direct industry feedback.",
  },
  {
    icon: Users,
    title: "Meet Global Leaders",
    text: "Connect directly with unicorn founders, Fortune 500 executives, and world-renowned academics.",
  },
  {
    icon: Sparkles,
    title: "Turn Ideas Into Ventures",
    text: "Pitch at Flagship Competitions and Investor Connect for mentorship, grants, and seed funding.",
  },
  {
    icon: Globe,
    title: "Build Cross-Border Collaborations",
    text: "Form lasting partnerships across universities, venture funds, and corporate innovation teams.",
  },
  {
    icon: Award,
    title: "Showcase Your Work",
    text: "Present research papers, case studies, or live products at Product Expo and Conference tracks.",
  },
  {
    icon: Briefcase,
    title: "Unlock Career & Internships",
    text: "Access Intern Carnival and high-growth startup hiring pipelines at IIT Kharagpur.",
  },
];

export default function ConferenceAndTopics() {
  return (
    <>
      {/* 5.5 & 5.6 Product Innovation & Entrepreneurship + Discussion Topics */}
      <section id="conference" className="bg-[#0f172a] py-20 lg:py-28 text-white">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#60a5fa] mb-3">
                5 – 7 Mar 2027 · Abstract: 20 Jan · Full Paper: 20 Feb 2027
              </p>
              <h2 className="font-space-grotesk font-bold text-[2rem] sm:text-[2.6rem] leading-[1.08] tracking-tight uppercase">
                Product Innovation & Entrepreneurship
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-white/75">
                Hosted on 5 – 7 Mar 2027 at IIT Kharagpur, the Product Innovation &amp; Entrepreneurship Conference convenes scholars, product leaders, and founders to examine venture creation, product innovation, and entrepreneurial policy. Abstract deadline: 20th January 2027 · Full paper deadline: 20th February 2027.
              </p>

              {/* Fact block & counters */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
                {[
                  { label: "Sessions", value: "24+" },
                  { label: "Speakers", value: "45+" },
                  { label: "Workshops", value: "10+" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <p className="font-space-grotesk text-2xl sm:text-3xl font-bold text-[#60a5fa]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/60">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/conference"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2563eb] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#1d4ed8]"
                >
                  Explore Conference <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/submission"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:border-white hover:bg-white/10"
                >
                  Submission Guidelines
                </Link>
              </div>

              {/* Organisers & Ecosystem Logos (Light logos for dark section) */}
              <div className="mt-10 border-t border-white/10 pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50 mb-4">
                  Organised &amp; Powered By
                </p>
                <div className="flex flex-wrap items-center gap-6">
                  <img
                    src="/assets/logos/organiser-logo-light.png"
                    alt="E-Cell IIT Kharagpur"
                    className="h-10 sm:h-12 w-auto object-contain"
                  />
                  <img
                    src="/assets/logos/kgp-forge.png"
                    alt="KGP Forge — Accelerator For KGPians"
                    className="h-10 sm:h-12 w-auto object-contain mix-blend-screen"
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
              </div>
            </motion.div>

            {/* 5.6 Discussion: 3 Featured Topic Cards */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#60a5fa]">
                  Submission Tracks
                </p>
                <Link
                  href="/conference#topics"
                  className="text-xs font-bold uppercase tracking-wider text-white/80 hover:text-[#60a5fa] transition"
                >
                  View More →
                </Link>
              </div>
              {featuredTopics.map((topic, i) => (
                <motion.div
                  key={topic.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-[#60a5fa]/50"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#60a5fa]">
                      {topic.track}
                    </span>
                    <Link
                      href="/submission"
                      className="text-xs font-bold uppercase tracking-wider text-white hover:text-[#60a5fa] transition"
                    >
                      Submit Abstract →
                    </Link>
                  </div>
                  <h3 className="mt-2 font-space-grotesk text-xl font-bold text-white">
                    {topic.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {topic.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5.8 Who Should Attend & 5.10 Six Benefits */}
      <section className="bg-[#f4f4f5] py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          {/* Who Should Attend */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-24">
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#e2e8f0] shadow-lg">
                <img
                  src="/assets/legacy/assets/about5-DxPTuv0v.JPG"
                  alt="Conference Audience at IIT Kharagpur"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-3">
                Who Should Attend
              </p>
              <h2 className="font-space-grotesk font-bold text-[2rem] sm:text-[2.75rem] text-[#0f172a] leading-[1.08] tracking-tight uppercase">
                Built For Builders, Scholars &amp; Leaders
              </h2>
              <ul className="mt-6 space-y-3">
                {audienceList.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] sm:text-[16px] text-[#334155]">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2563eb] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/register"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#2563eb] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#1d4ed8]"
              >
                Register Now <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* 5.10 Six Benefits */}
          <div>
            <div className="text-center mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-2">
                Why Join The Conference
              </p>
              <h2 className="font-space-grotesk font-bold text-[2.25rem] sm:text-[3rem] text-[#0f172a] leading-[1.08] tracking-tight uppercase">
                Key Benefits
              </h2>
              <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#2563eb]" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((b, i) => {
                const Icon = b.icon;
                return (
                  <motion.div
                    key={b.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: i * 0.06 }}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl bg-white p-7 border border-[#e2e8f0] shadow-sm transition-shadow hover:shadow-lg hover:border-[#2563eb]/30"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eff6ff] text-[#2563eb]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-space-grotesk text-lg font-bold text-[#0f172a]">
                      {b.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {b.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* 5.9 Register & Submit Choice Cards */}
          <div className="mt-24">
            <div className="text-center mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-2">
                Participate &amp; Present
              </p>
              <h2 className="font-space-grotesk font-bold text-[2.25rem] sm:text-[3rem] text-[#0f172a] leading-[1.08] tracking-tight uppercase">
                Register &amp; Submit
              </h2>
            </div>

            <div className="mx-auto max-w-[1000px] grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col justify-between rounded-3xl bg-white p-8 border border-[#e2e8f0] shadow-sm hover:shadow-xl transition">
                <div>
                  <span className="inline-block rounded-full bg-[#eff6ff] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#2563eb]">
                    Call for Papers &amp; Case Studies
                  </span>
                  <h3 className="mt-4 font-space-grotesk text-2xl font-bold text-[#0f172a]">
                    Paper Submission
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    Submit original research papers, teaching case studies, abstracts, or pitch decks (4–10 pages) across 13 tracks via Springer.
                  </p>
                  <p className="mt-4 text-sm font-semibold text-[#0f172a]">
                    Abstract: 20 Jan 2027 · Full Paper: 20 Feb 2027
                  </p>
                </div>
                <Link
                  href="/submission"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#0f172a] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#2563eb]"
                >
                  View Submission Guidelines <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="flex flex-col justify-between rounded-3xl bg-[#0f172a] p-8 text-white shadow-xl">
                <div>
                  <span className="inline-block rounded-full bg-[#2563eb] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    Two-Step Form With Payment
                  </span>
                  <h3 className="mt-4 font-space-grotesk text-2xl font-bold text-white">
                    Conference Registration
                  </h3>
                  <p className="mt-2 text-sm text-white/75 leading-relaxed">
                    Full delegate registration for paper presenters, academic scholars, and accompanying guests with optional accommodation.
                  </p>
                  <p className="mt-4 text-sm font-semibold text-[#60a5fa]">
                    Early Bird Pricing Open · Until 10 Jan 2027
                  </p>
                </div>
                <Link
                  href="/register/conference"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#2563eb] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#1d4ed8]"
                >
                  Register for Conference <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
