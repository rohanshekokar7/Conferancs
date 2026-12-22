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
      <section
        data-hero-end
        data-dark-section
        className="relative overflow-hidden bg-[radial-gradient(circle_at_80%_10%,rgba(96,165,250,0.45),transparent_50%),linear-gradient(135deg,#2563eb_0%,#1e40af_100%)] pb-12 lg:pb-16"
      >
        {/* Subtle architectural grid overlay */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative mx-auto max-w-[1400px] px-6 pt-2 lg:px-10 lg:pt-4">
          {/* Live conference status pill */}
          <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Call for Papers Open · Springer Proceedings · 13 Tracks
          </div>

          {/* Headline */}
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
            {/* Left: tagline + description + buttons */}
            <div className="max-w-xl">
              <p className="text-2xl sm:text-3xl font-bold text-white uppercase tracking-wide">
                {siteContent.hero.tagline}
              </p>
              <p className="mt-2.5 text-base sm:text-lg leading-relaxed text-white/90">
                {siteContent.hero.description}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <HoverAnimationButton
                  href={siteContent.hero.ctaHref}
                  className="btn-hover-anim-hero !py-4 !px-10 text-[16px] tracking-widest"
                >
                  {siteContent.hero.ctaLabel}
                </HoverAnimationButton>
                <Link
                  href="/submission"
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 py-4 text-sm font-bold uppercase tracking-widest text-white backdrop-blur-md transition hover:bg-white hover:text-[#1e3a8a]"
                >
                  Submit Paper →
                </Link>
              </div>
            </div>

            {/* Right: submission deadline + location + date glass cards */}
            <div className="flex flex-wrap items-center gap-3.5 lg:gap-4">
              <Link
                href="/submission"
                className="flex items-center gap-3 rounded-2xl bg-white px-5 py-3.5 text-[#0f172a] shadow-xl transition hover:-translate-y-0.5 hover:bg-[#eff6ff]"
              >
                <svg className="h-5 w-5 shrink-0 text-[#2563eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm font-bold uppercase tracking-wider">
                  Abstract: 20 Jan · Full Paper: 20 Feb 2027
                </span>
              </Link>
              <div className="flex items-center gap-3 rounded-2xl border border-white/25 bg-white/10 px-5 py-3.5 text-white backdrop-blur-md">
                <svg className="h-5 w-5 shrink-0 text-[#bae6fd]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
                </svg>
                <span className="text-sm font-semibold uppercase tracking-wider">{siteContent.hero.locationLabel}</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/25 bg-white/10 px-5 py-3.5 text-white backdrop-blur-md">
                <svg className="h-5 w-5 shrink-0 text-[#bae6fd]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z" />
                </svg>
                <span className="text-sm font-semibold uppercase tracking-wider">{siteContent.hero.dateLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
