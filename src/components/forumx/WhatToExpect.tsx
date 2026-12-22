"use client";

import { motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { siteContent } from "@/content/site";

const groups = siteContent.whatToExpect.groups;
const items = siteContent.whatToExpect.items;
const groupCardColors = ["bg-[#bae6fd]", "bg-[#fbcfe8]", "bg-[#fef3c7]"];

const startupCardStyles = [
  {
    bg: "bg-[#0f172a]",
    image: "/assets/legacy/assets/ini1-CkKuwpYT.jpeg",
  },
  {
    bg: "bg-[#1d4ed8]",
    image: "/assets/legacy/assets/invest-o-spective-DjJnBex5.jpg",
  },
  {
    bg: "bg-[#0369a1]",
    image: "/assets/legacy/assets/event1-DdOAbbho.png",
  },
];

interface StackedCardProps {
  item: (typeof items)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function StackedStartupCard({ item, index, total, progress }: StackedCardProps) {
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const rangeStart = index / total;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);
  const style = startupCardStyles[index % startupCardStyles.length];

  return (
    <div
      className="sticky"
      style={{ top: `calc(5.5rem + ${index * 24}px)` }}
    >
      <motion.div
        style={{ scale }}
        className={`origin-top rounded-[28px] ${style.bg} p-6 sm:p-10 lg:p-12 shadow-2xl`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="font-space-grotesk text-[3.25rem] sm:text-[4.25rem] font-black leading-none tracking-tight text-white/25 select-none">
              {item.num}
            </span>
            <h3 className="mt-2 font-space-grotesk text-[1.75rem] sm:text-[2.25rem] font-extrabold text-white leading-[1.15] tracking-tight">
              {item.title}
            </h3>
            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-white/90">
              {item.body}
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl aspect-[16/10] bg-black/20">
              <img
                src={style.image}
                alt={item.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function WhatToExpect() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardsContainerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="why-attend" className="bg-[#f4f4f5] pt-14 pb-24 lg:pt-28 lg:pb-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 lg:mb-16"
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-3">
            {siteContent.whatToExpect.eyebrow}
          </p>
          <h2 className="font-space-grotesk font-bold text-[2.5rem] sm:text-[3.5rem] lg:text-[4.5rem] xl:text-[5rem] text-[#0f172a] leading-[1.05] tracking-tight uppercase">
            {siteContent.whatToExpect.headlineLine1}
            <br />
            <span className="inline-block pl-16">{siteContent.whatToExpect.headlineLine2}</span>
          </h2>
          <p className="mt-5 text-[17px] sm:text-[18px] text-[#475569] max-w-2xl">
            {siteContent.whatToExpect.subtitle}
          </p>
        </motion.div>

        {/* Startups / Students / Partnering Institutes — pastel card style */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 pb-12 lg:pb-16">
          {groups.map((grp, i) => (
            <motion.div
              key={grp.num}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col h-full"
            >
              <div className={`flex flex-col flex-1 rounded-2xl ${groupCardColors[i % groupCardColors.length]} p-8`}>
                <h3 className="font-space-grotesk font-black text-[1.65rem] sm:text-[1.9rem] text-[#0f172a] uppercase tracking-wide text-center">
                  {grp.title}
                </h3>

                <div className="mt-6 flex items-center gap-0">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f172a]" />
                  <div className="flex-1 border-t border-dashed border-[#0f172a]" />
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f172a]" />
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {grp.items.map((bullet) => (
                    <li key={bullet} className="font-ticket-bullets flex items-start gap-2.5 text-[17px] leading-snug text-[#0f172a]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f172a]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* For Startups: Intern Carnival, Investor Startup Connect, Product Expo */}
        <div className="pt-16 lg:pt-24">
          <div className="mb-10 lg:mb-12">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-3">
              {siteContent.whatToExpect.forStartupsTitle}
            </p>
            <h3 className="font-space-grotesk font-bold text-[2.25rem] sm:text-[3rem] lg:text-[3.75rem] text-[#0f172a] leading-[1.05] tracking-tight uppercase">
              Opportunities For
              <br />
              <span className="inline-block pl-12 sm:pl-16">Startups</span>
            </h3>
          </div>
          <div
            ref={cardsContainerRef}
            className="relative flex flex-col gap-10 lg:gap-14 pb-8"
          >
            {items.map((item, i) => (
              <StackedStartupCard
                key={item.num}
                item={item}
                index={i}
                total={items.length}
                progress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
