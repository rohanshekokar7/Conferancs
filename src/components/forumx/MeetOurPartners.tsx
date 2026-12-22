"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { siteContent } from "@/content/site";

type Partner = { name: string; logo: string; large?: boolean };

const diamondPartners: Partner[] = siteContent.partners.group1;

const platinumPartners: Partner[] = siteContent.partners.group2;

const goldPartners: Partner[] = siteContent.partners.group3;

function LogoImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex h-20 w-[200px] items-center justify-center ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="200px"
        className="object-contain object-center"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.style.display = "none";
          const fallback = target.nextElementSibling as HTMLElement;
          if (fallback) fallback.classList.remove("hidden");
        }}
      />
      <span className="hidden text-sm font-semibold text-[#334155]">{alt}</span>
    </div>
  );
}

function Marquee({
  items,
  className = "",
}: {
  items: Partner[];
  className?: string;
}) {
  const duplicated = [...items, ...items];

  return (
    <div className={`group relative overflow-hidden ${className}`}>
      <div className="flex w-max animate-marquee-right-left gap-12 lg:gap-16 group-hover:[animation-play-state:paused]">
        {duplicated.map((item, i) => (
          <div
            key={`${item.name}-${i}`}
            className="flex shrink-0 items-center justify-center"
          >
            <LogoImage src={item.logo} alt={item.name} />
          </div>
        ))}
      </div>
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent"
        aria-hidden
      />
    </div>
  );
}

export default function MeetOurPartners() {
  return (
    <section id="partners" className="relative bg-[#f4f4f5] -mt-6 pt-0 pb-24 lg:-mt-4 lg:pt-0 lg:pb-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-space-grotesk font-bold text-[2.5rem] sm:text-[3.5rem] lg:text-[4rem] text-[#0f172a] leading-[1.05] tracking-tight uppercase">
            {siteContent.partners.headlineLine1}
            <br />
            <span className="inline-block pl-12">{siteContent.partners.headlineLine2}</span>
          </h2>
          <Link
            href={siteContent.partners.ctaHref}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-[#0f172a] bg-[#0f172a] px-6 py-3 text-[14px] font-semibold text-white uppercase tracking-wide transition-all duration-300 hover:bg-white hover:text-[#0f172a]"
          >
            {siteContent.partners.ctaLabel}
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mt-14 lg:mt-20 flex flex-col gap-8"
        >
          <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-[0.55fr_1fr]">
            <div className="min-w-0 overflow-hidden rounded-[20px] border border-[#e5e7eb] bg-white px-8 py-12 shadow-sm">
              <p className="mb-8 text-center text-lg font-semibold uppercase tracking-wider text-[#374151]">
                {siteContent.partners.group1Title}
              </p>
              <Marquee items={diamondPartners} className="py-4" />
            </div>

            <div className="min-w-0 overflow-hidden rounded-[20px] border border-[#e5e7eb] bg-white px-8 py-12 shadow-sm">
              <p className="mb-8 text-center text-lg font-semibold uppercase tracking-wider text-[#374151]">
                {siteContent.partners.group2Title}
              </p>
              <Marquee items={platinumPartners} className="py-4" />
            </div>
          </div>

          <div className="rounded-[20px] border border-[#e5e7eb] bg-white px-8 py-12 shadow-sm">
            <p className="mb-8 text-center text-lg font-semibold uppercase tracking-wider text-[#374151]">
              {siteContent.partners.group3Title}
            </p>
            <Marquee items={goldPartners} className="py-4" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
