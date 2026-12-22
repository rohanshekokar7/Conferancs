"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import HoverAnimationButton from "@/components/ui/HoverAnimationButton";
import { siteContent } from "@/content/site";

export default function ReadyToJoinCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative overflow-hidden bg-[#f4f4f5] pt-24 pb-32 lg:pt-32 lg:pb-40 text-[#0f172a]">
      {/* Subtle background image with light overlay */}
      <Image
        src="/assets/legacy/assets/RD-BczLzcqA.jpg"
        alt=""
        fill
        className="object-cover opacity-20"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#f4f4f5]/90 via-[#f4f4f5]/80 to-[#f4f4f5]/90" aria-hidden />
      <div ref={ref} className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12 lg:gap-20"
        >
          {/* Left: headline */}
          <h2 className="font-space-grotesk font-bold text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] xl:text-[4rem] text-[#0f172a] leading-[1.08] tracking-tight uppercase shrink-0 lg:max-w-[52%]">
            {siteContent.cta.headlineLine1}
            <br />
            <span>{siteContent.cta.headlineLine2}</span>
            <br />
            <span>{siteContent.cta.headlineLine3}</span>
          </h2>

          {/* Right: description + CTA */}
          <div className="flex flex-col gap-8 lg:max-w-xl">
            <p className="font-inter text-[18px] sm:text-[20px] leading-[1.75] text-[#475569]">
              {siteContent.cta.description}
            </p>
            <HoverAnimationButton
              href={siteContent.cta.buttonHref}
              className="btn-hover-anim-primary mt-2 w-fit self-start !py-4 !px-6 text-[16px] tracking-widest"
            >
              {siteContent.cta.buttonLabel}
            </HoverAnimationButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
