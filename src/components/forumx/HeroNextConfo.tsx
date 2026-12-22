"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import HoverAnimationButton from "@/components/ui/HoverAnimationButton";
import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/content/site";

export default function HeroNextConfo() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const smoothY = useSpring(imgY, { stiffness: 400, damping: 40 });
  const smoothScale = useSpring(imgScale, { stiffness: 400, damping: 40 });

  return (
    <div ref={ref} data-hero>
      {/* ─── IMAGE SECTION ─── */}
      <section data-dark-section className="relative h-hero-image overflow-hidden bg-[#0a0a0f]">
        <motion.div
          className="absolute inset-0 will-change-transform"
          style={{
            y: smoothY,
            scale: smoothScale,
            backfaceVisibility: "hidden",
          }}
        >
          <Image
            src={siteContent.hero.image}
            alt={siteContent.hero.imageAlt}
            fill
            className="object-cover object-[center_66%] scale-[1.1] grayscale brightness-[0.45] contrast-110"
            priority
            sizes="100vw"
          />
        </motion.div>
        {/* Fade from image into blue — sits at the very bottom of the image section */}
        <div
          className="absolute bottom-0 left-0 right-0 h-hero-gradient pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent 0%, #2563eb 100%)" }}
          aria-hidden
        />
      </section>

      {/* ─── BLUE SECTION ─── */}
      <section data-hero-end data-dark-section className="relative bg-[#2563eb] pb-10 lg:pb-14">
        <div className="mx-auto max-w-[1400px] px-6 pt-2 lg:px-10 lg:pt-4">
          {/* Headline: GLOBAL ENTREPRENEURSHIP left, SUMMIT 2027 right-aligned below */}
          <h1>
            <span className="mb-2 block font-extrabold italic tracking-[-0.03em] [word-spacing:0.25em] text-white text-[1.9rem] sm:text-[3rem] md:text-[4rem] lg:text-[4.75rem] xl:text-[5.5rem] leading-[0.95] uppercase">
              {siteContent.hero.headlineLine1}
            </span>
            <span className="block text-right font-extrabold italic tracking-[-0.04em] text-white text-[2.5rem] sm:text-[4rem] md:text-[5.25rem] lg:text-[6.5rem] xl:text-[7.5rem] leading-[0.95] uppercase">
              {siteContent.hero.headlineLine2}
            </span>
          </h1>

          {/* In Association With (right below GLOBAL ENTREPRENEURSHIP SUMMIT 2027 on blue background) */}
          <div className="mt-3 flex flex-wrap items-center justify-end gap-5 sm:gap-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/80">
              In Association With
            </p>
            <img
              src="/assets/logos/kgp-forge.png"
              alt="KGP Forge — Accelerator For KGPians"
              className="h-10 sm:h-12 w-auto object-contain mix-blend-screen"
            />
            <span className="hidden sm:block h-7 w-px bg-white/25" />
            <img
              src="/assets/logos/springer.png"
              alt="Springer"
              className="h-14 sm:h-16 w-auto object-contain invert hue-rotate-180"
            />
          </div>

          {/* Bottom bar: CTA left, location + date right */}
          <div className="mt-14 lg:mt-20 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-12">
            {/* Left: tagline + description + button */}
            <div className="max-w-lg">
              <p className="text-2xl sm:text-3xl font-bold text-white uppercase tracking-wide">
                {siteContent.hero.tagline}
              </p>
              <p className="mt-2.5 text-lg sm:text-lg leading-relaxed text-white/90">
                {siteContent.hero.description}
              </p>
              <HoverAnimationButton
                href={siteContent.hero.ctaHref}
                className="btn-hover-anim-hero mt-12 !py-4 !px-10 text-[17px] tracking-widest"
              >
                {siteContent.hero.ctaLabel}
              </HoverAnimationButton>
            </div>

            {/* Right: submission deadline + location + date boxes */}
            <div className="flex flex-wrap items-center gap-4 lg:gap-5">
              <Link
                href="/submission"
                className="flex items-center gap-3 bg-white px-6 py-4 text-[#0f172a] shadow-lg transition hover:bg-[#eff6ff]"
              >
                <svg className="h-5 w-5 shrink-0 text-[#2563eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-base font-bold uppercase tracking-widest">
                  Submission Deadline: 20 Jan 2027
                </span>
              </Link>
              <div className="flex items-center gap-3 bg-[#1d4ed8] px-6 py-4 text-white">
                <svg className="h-5 w-5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
                </svg>
                <span className="text-base font-medium uppercase tracking-widest">{siteContent.hero.locationLabel}</span>
              </div>
              <div className="flex items-center gap-3 bg-[#1d4ed8] px-6 py-4 text-white">
                <svg className="h-5 w-5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z" />
                </svg>
                <span className="text-base font-medium uppercase tracking-widest">{siteContent.hero.dateLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
