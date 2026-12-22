"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { siteContent } from "@/content/site";

const speakers = siteContent.speakers.filter((s) => s.featured);

export default function MeetOurSpeakers() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="speakers" className="relative bg-white pt-14 pb-10 lg:pt-28 lg:pb-14 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-16 mb-16 lg:mb-20"
        >
          <h2 className="font-space-grotesk font-bold text-[2.5rem] sm:text-[3.5rem] lg:text-[4.5rem] xl:text-[5rem] text-[#0f172a] leading-[1.05] tracking-tight uppercase shrink-0 lg:max-w-[50%]">
            {siteContent.speakersSection.headlineLine1}
            <br />
            <span className="inline-block pl-12">{siteContent.speakersSection.headlineLine2}</span>
          </h2>

          <div className="lg:mt-6 max-w-md">
            <p className="font-inter text-[17px] sm:text-[18px] leading-[1.7] text-[#475569]">
              {siteContent.speakersSection.subtitle}
            </p>
            <Link
              href={siteContent.speakersSection.ctaHref}
              className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-[#0f172a] bg-[#0f172a] px-6 py-3 text-[14px] font-semibold text-white uppercase tracking-wide transition-all duration-300 hover:bg-white hover:text-[#0f172a]"
            >
              {siteContent.speakersSection.ctaLabel}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </motion.div>

        {/* Speaker cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-6">
          {speakers.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="group relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#f4f4f5]">
                <Image
                  src={s.image}
                  alt={s.name}
                  fill
                  className="object-cover object-top grayscale transition-[filter] duration-700 ease-out group-hover:grayscale-0"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                {/* Grey overlay that fades out on hover */}
                <div
                  className="pointer-events-none absolute inset-0 bg-[#0f172a]/10 transition-opacity duration-700 ease-out group-hover:opacity-0"
                  aria-hidden
                />
              </div>
              <div className="mt-5 flex items-start justify-between pl-4 pr-4">
                <div>
                  <Link
                    href="/speakers"
                    className="text-[18px] sm:text-[20px] font-semibold uppercase tracking-wide text-[#0f172a] transition-colors duration-200 hover:text-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#2563eb] focus:ring-offset-2 rounded"
                  >
                    {s.name}
                  </Link>
                  <p className="mt-1 text-[13px] font-medium uppercase tracking-widest text-[#64748b]">
                    {s.role}
                  </p>
                </div>
                <div className="flex items-center gap-3 mt-0.5">
                  {s.linkedin ? (
                    <a
                      href={s.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#94a3b8] hover:text-[#0A66C2] transition-colors duration-200"
                      aria-label={`${s.name} on LinkedIn`}
                    >
                      <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                  ) : null}
                  {s.twitter ? (
                    <a
                      href={s.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#94a3b8] hover:text-[#1DA1F2] transition-colors duration-200"
                      aria-label={`${s.name} on Twitter`}
                    >
                      <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                      </svg>
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Crossed Diagonal Marquee Ribbons below Past Speakers (no shadow) */}
      <div className="relative z-20 overflow-hidden py-10 mt-14 lg:mt-20 select-none">
        {/* Back dark ribbon tilted down */}
        <div className="relative z-10 -mx-12 rotate-[1.8deg] bg-[#0f172a] border-y border-white/15 py-2.5">
          <div className="flex w-max animate-marquee-right-left items-center gap-8 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-white/85">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="flex items-center gap-8 shrink-0">
                <span>15,000+ ATTENDEES</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#bae6fd]" />
                <span>IIT KHARAGPUR</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#bae6fd]" />
                <span>45+ SPEAKERS</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#bae6fd]" />
                <span>24+ SESSIONS</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#bae6fd]" />
              </span>
            ))}
          </div>
        </div>

        {/* Front high-contrast ribbon tilted up */}
        <div className="relative z-20 -mx-12 -mt-6 -rotate-[1.8deg] bg-[#bae6fd] py-3.5 sm:py-4">
          <div className="flex w-max animate-marquee-slow items-center gap-10 font-space-grotesk text-base sm:text-xl font-extrabold uppercase tracking-wider text-[#0f172a]">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="flex items-center gap-10 shrink-0">
                <Link href="/submission" className="hover:text-[#2563eb] transition-colors">
                  ABSTRACT: 20 JAN 2027 · FULL PAPER: 20 FEB 2027
                </Link>
                <span className="text-[#2563eb]">✳</span>
                <Link href="/register/conference" className="hover:text-[#2563eb] transition-colors">
                  EARLY BIRD: 10 JAN 2027
                </Link>
                <span className="text-[#2563eb]">✳</span>
                <Link href="/register/conference" className="hover:text-[#2563eb] transition-colors">
                  CONFERENCE 2027
                </Link>
                <span className="text-[#2563eb]">✳</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
