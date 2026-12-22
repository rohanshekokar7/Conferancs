"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import { ExternalLink, Trophy } from "lucide-react";
import { siteContent } from "@/content/site";

const competitions = siteContent.featuredSessions.items;

export default function FeaturedSessions() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeIndex, setActiveIndex] = useState(0);
  const activeComp = competitions[activeIndex];

  return (
    <section id="schedule" className="relative overflow-x-clip scroll-smooth scroll-mt-20 bg-[#f4f4f5] pt-16 pb-24 lg:pt-24 lg:pb-32">
      <Image
        src="/assets/legacy/assets/about1-XcE6sFxG.jpg"
        alt=""
        fill
        className="object-cover opacity-10"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#f4f4f5]/90 via-[#f4f4f5]/80 to-[#f4f4f5]/95" aria-hidden />
      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <div>
          {/* Centered Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-6 lg:mb-8 lg:sticky lg:top-0 z-20 bg-[#f4f4f5]/90 backdrop-blur-md pt-4 lg:pt-16 pb-4 -mx-6 px-6 lg:-mx-10 lg:px-10"
        >
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-1.5">
            {siteContent.featuredSessions.headlineLine1}
          </p>
          <h2 className="font-space-grotesk font-bold text-[2rem] sm:text-[2.5rem] lg:text-[3rem] text-[#0f172a] leading-[1.05] tracking-tight uppercase">
            {siteContent.featuredSessions.headlineLine2}
          </h2>
          <div className="mx-auto mt-2.5 h-1 w-12 rounded-full bg-[#2563eb]" />
        </motion.div>

        {/* Two-column layout: Left interactive cards, Right sticky image preview */}
        <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Competition Cards */}
          <div className="lg:col-span-5 flex flex-col gap-8 lg:gap-12">
            {competitions.map((comp, i) => {
              const isActive = i === activeIndex;
              return (
                <motion.button
                  key={comp.title}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  onMouseEnter={() => setActiveIndex(i)}
                  onViewportEnter={() => setActiveIndex(i)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-35% 0px -35% 0px" }}
                  transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className={`group w-full text-left rounded-2xl p-7 sm:p-8 transition-all duration-300 border ${
                    isActive
                      ? "bg-white border-[#2563eb] shadow-lg ring-1 ring-[#2563eb]/20"
                      : "bg-white/80 border-[#e2e8f0] hover:bg-white hover:border-[#cbd5e1] hover:shadow-md"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3
                      className={`font-space-grotesk text-[19px] sm:text-[21px] font-bold leading-snug transition-colors ${
                        isActive ? "text-[#2563eb]" : "text-[#0f172a] group-hover:text-[#2563eb]"
                      }`}
                    >
                      {comp.title}
                    </h3>
                    <ExternalLink
                      className={`h-4 w-4 shrink-0 mt-1 transition-colors ${
                        isActive ? "text-[#2563eb]" : "text-[#94a3b8] group-hover:text-[#2563eb]"
                      }`}
                    />
                  </div>
                  <p className="mt-2.5 text-[14px] sm:text-[15px] leading-relaxed text-[#475569]">
                    {comp.description}
                  </p>
                  <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#eff6ff] border border-[#bfdbfe] px-3 py-1 text-[12px] font-bold font-space-grotesk text-[#2563eb]">
                    <Trophy className="h-3.5 w-3.5 shrink-0" />
                    <span>{comp.time}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Column: Sticky Image Preview */}
          <div className="lg:col-span-7 lg:sticky lg:top-44">
            <div className="relative h-[380px] sm:h-[460px] lg:h-[540px] w-full overflow-hidden rounded-3xl border border-[#e2e8f0] bg-[#0f172a] shadow-xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeComp.image}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeComp.image}
                    alt={activeComp.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 720px"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f172a]/85 via-[#0f172a]/35 to-transparent p-6 sm:p-8">
                    <span className="inline-block rounded-full bg-[#2563eb] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                      {activeComp.type}
                    </span>
                    <p className="mt-2 font-space-grotesk text-xl sm:text-2xl font-bold text-white">
                      {activeComp.title}
                    </p>
                    <p className="text-sm font-medium text-white/80">{activeComp.time}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
        </div>

        {/* Events Section */}
        <div id="events" className="mt-24 lg:mt-32">
          <div className="text-center mb-12 lg:mb-14">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-2">
              Conference Experiences
            </p>
            <h2 className="font-space-grotesk font-bold text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] text-[#0f172a] leading-[1.05] tracking-tight uppercase">
              Events
            </h2>
            <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#2563eb]" />
          </div>

          <div className="mx-auto max-w-[1320px] grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                title: "Keynote Sessions",
                image: "/assets/legacy/assets/event1-DdOAbbho.png",
                description:
                  "Distinguished speakers deliver impactful addresses, providing insights, inspiration, and setting the tone for the conference with their expertise in product innovation and entrepreneurship.",
              },
              {
                title: "Workshops",
                image: "/assets/legacy/assets/event2-CWSShDmY.png",
                description:
                  "Interactive sessions where participants engage in hands-on activities, fostering skill development, and practical knowledge in various aspects of entrepreneurship.",
              },
              {
                title: "Fireside Chats",
                image: "/assets/legacy/assets/event3-COQfNM1A.png",
                description:
                  "Intimate conversations between accomplished individuals, offering a relaxed platform to discuss personal experiences, challenges, and strategies in the entrepreneurial journey.",
              },
            ].map((ev, i) => (
              <motion.div
                key={ev.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { type: "spring", stiffness: 320, damping: 24 } }}
                className="group flex flex-col rounded-2xl bg-white p-6 border border-[#e2e8f0] shadow-sm transition-shadow duration-300 hover:shadow-xl hover:border-[#2563eb]/30"
              >
                <h3 className="font-space-grotesk text-[20px] sm:text-[22px] font-bold text-[#0f172a] group-hover:text-[#2563eb] transition-colors">
                  {ev.title}
                </h3>
                <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0f172a]">
                  <Image
                    src={ev.image}
                    alt={ev.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                </div>
                <p className="mt-4 flex-1 text-[14px] sm:text-[15px] leading-relaxed text-[#475569]">
                  {ev.description}
                </p>
                <div className="mt-5 pt-3 border-t border-[#f1f5f9]">
                  <a
                    href="/agenda"
                    className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#0f172a] group-hover:text-[#2563eb] transition-colors"
                  >
                    Read More
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Testimonials Section (Infinite Loop) */}
        <div id="testimonials" className="mt-24 lg:mt-32">
          <div className="text-center mb-12 lg:mb-14">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-2">
              Voices Of Impact
            </p>
            <h2 className="font-space-grotesk font-bold text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] text-[#0f172a] leading-[1.05] tracking-tight uppercase">
              Testimonials
            </h2>
            <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#2563eb]" />
          </div>

          <div className="group/marquee relative overflow-hidden py-6">
            <div className="flex w-max animate-marquee-slow gap-7 group-hover/marquee:[animation-play-state:paused]">
              {[
                {
                  quote:
                    "\"E-Cell is doing a tremendous job in promoting entrepreneurship. India needs more ecosystems like this to become a superpower.\"",
                  name: "Dr. D Subbarao",
                  role: "Former RBI Governor",
                  bg: "bg-[#fef3c7]",
                  tilt: "-rotate-1",
                },
                {
                  quote:
                    "\"It was great to present to this audience at IIT Kharagpur. A fantastic amount of energy and enthusiasm from this group that I know will change the world. Great being here.\"",
                  name: "Mr. Aditya Mony",
                  role: "CTO, JP Morgan Chase & Co",
                  bg: "bg-[#bae6fd]",
                  tilt: "rotate-1",
                },
                {
                  quote:
                    "\"The entrepreneurship cell of IIT Kharagpur does an awesome work increasing the awareness interest desire of the budding ventures. I wish them the very best. Thank you.\"",
                  name: "Mr. Ram Gopal",
                  role: "CEO, Barclays Bank",
                  bg: "bg-[#fbcfe8]",
                  tilt: "-rotate-2",
                },
                {
                  quote:
                    "\"This conference at IIT Kharagpur brings together some of the sharpest researchers, student founders, and seasoned investors under one roof. The energy and ambition here are truly unmatched.\"",
                  name: "Alakh Pandey",
                  role: "Founder & CEO, PhysicsWallah",
                  bg: "bg-[#bbf7d0]",
                  tilt: "rotate-2",
                },
                {
                  quote:
                    "\"Presenting and mentoring at IIT Kharagpur is always a highlight. The quality of ideas coming out of IIT Kharagpur's innovation ecosystem continues to impress year after year.\"",
                  name: "Anupam Mittal",
                  role: "Founder, Shaadi.com",
                  bg: "bg-[#e9d5ff]",
                  tilt: "-rotate-1",
                },
                {
                  quote:
                    "\"E-Cell IIT Kharagpur has built a remarkable platform that bridges academic innovation with real-world venture building and global mentorship.\"",
                  name: "Sean Sohn",
                  role: "CEO, Krafton India",
                  bg: "bg-[#fed7aa]",
                  tilt: "rotate-1",
                },
              ]
                .concat([
                  {
                    quote:
                      "\"E-Cell is doing a tremendous job in promoting entrepreneurship. India needs more ecosystems like this to become a superpower.\"",
                    name: "Dr. D Subbarao",
                    role: "Former RBI Governor",
                    bg: "bg-[#fef3c7]",
                    tilt: "-rotate-1",
                  },
                  {
                    quote:
                      "\"It was great to present to this audience at IIT Kharagpur. A fantastic amount of energy and enthusiasm from this group that I know will change the world. Great being here.\"",
                    name: "Mr. Aditya Mony",
                    role: "CTO, JP Morgan Chase & Co",
                    bg: "bg-[#bae6fd]",
                    tilt: "rotate-1",
                  },
                  {
                    quote:
                      "\"The entrepreneurship cell of IIT Kharagpur does an awesome work increasing the awareness interest desire of the budding ventures. I wish them the very best. Thank you.\"",
                    name: "Mr. Ram Gopal",
                    role: "CEO, Barclays Bank",
                    bg: "bg-[#fbcfe8]",
                    tilt: "-rotate-2",
                  },
                  {
                    quote:
                      "\"This conference at IIT Kharagpur brings together some of the sharpest researchers, student founders, and seasoned investors under one roof. The energy and ambition here are truly unmatched.\"",
                    name: "Alakh Pandey",
                    role: "Founder & CEO, PhysicsWallah",
                    bg: "bg-[#bbf7d0]",
                    tilt: "rotate-2",
                  },
                  {
                    quote:
                      "\"Presenting and mentoring at IIT Kharagpur is always a highlight. The quality of ideas coming out of IIT Kharagpur's innovation ecosystem continues to impress year after year.\"",
                    name: "Anupam Mittal",
                    role: "Founder, Shaadi.com",
                    bg: "bg-[#e9d5ff]",
                    tilt: "-rotate-1",
                  },
                  {
                    quote:
                      "\"E-Cell IIT Kharagpur has built a remarkable platform that bridges academic innovation with real-world venture building and global mentorship.\"",
                    name: "Sean Sohn",
                    role: "CEO, Krafton India",
                    bg: "bg-[#fed7aa]",
                    tilt: "rotate-1",
                  },
                ])
                .map((t, i) => (
                  <div
                    key={`${t.name}-${i}`}
                    className={`relative flex w-[310px] sm:w-[360px] shrink-0 flex-col justify-between rounded-xl ${t.bg} ${t.tilt} p-7 pt-9 shadow-md transition-all duration-300 ease-out hover:rotate-0 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:z-10 cursor-pointer`}
                  >
                    {/* Sticky-note tape accent at top */}
                    <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 h-5 w-16 rounded-sm bg-white/60 backdrop-blur-sm shadow-sm border border-black/5" />

                    <p className="text-[15px] leading-relaxed text-[#0f172a]/90 font-medium">
                      {t.quote}
                    </p>
                    <div className="mt-6 pt-4 border-t border-black/10">
                      <p className="font-space-grotesk text-[16px] font-bold text-[#0f172a]">
                        {t.name}
                      </p>
                      <p className="mt-0.5 text-[13px] font-semibold text-[#0f172a]/70">
                        {t.role}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
