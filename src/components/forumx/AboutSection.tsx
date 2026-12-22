"use client";

import { motion, useInView, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { siteContent } from "@/content/site";

const COUNTDOWN_TARGET = new Date(siteContent.about.countdownTargetIso);

function useCountdown(target: Date) {
  const [diff, setDiff] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const d = target.getTime() - now.getTime();
      if (d <= 0) {
        setDiff({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setDiff({
        days: Math.floor(d / (1000 * 60 * 60 * 24)),
        hours: Math.floor((d % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((d % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((d % (1000 * 60)) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  return diff;
}

function ParallaxImage({
  src,
  alt,
  index,
  direction = "down",
  radiusFade,
  cropTop,
}: {
  src: string;
  alt: string;
  index: number;
  direction?: "down" | "up";
  radiusFade?: "top" | "bottom";
  cropTop?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  /* As the card crosses the viewport: opposite directions for depth */
  const yRaw = useTransform(
    scrollYProgress,
    [0, 1],
    direction === "up" ? ["18%", "-18%"] : ["-18%", "18%"],
  );
  const y = useSpring(yRaw, { stiffness: 400, damping: 40 });

  const inView = useInView(cardRef, { once: true, amount: 0.15 });

  const radiusFadePx = useTransform(scrollYProgress, [0, 0.2, 0.5, 1], ["12px", "6px", "0px", "0px"]);

  const wrapperStyle =
    radiusFade === "top"
      ? {
          borderTopLeftRadius: radiusFadePx,
          borderTopRightRadius: radiusFadePx,
          borderBottomLeftRadius: 12,
          borderBottomRightRadius: 12,
        }
      : radiusFade === "bottom"
        ? {
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
            borderBottomLeftRadius: radiusFadePx,
            borderBottomRightRadius: radiusFadePx,
          }
        : {};

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative aspect-[4/3] overflow-hidden rounded-xl"
      style={wrapperStyle}
    >
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y, backfaceVisibility: "hidden" }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover scale-[1.15] grayscale brightness-[0.9] contrast-105"
          style={cropTop ? { objectPosition: "center 22%" } : undefined}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </motion.div>
    </motion.div>
  );
}

function AnimatedCounter({
  target,
  suffix,
  decimals,
  active,
}: {
  target: number;
  suffix: string;
  decimals: number;
  active: boolean;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    let rafId = 0;
    const duration = 1400;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  const formatted = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
  return (
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export default function AboutSection() {
  const ref = useRef(null);
  const imagesRef = useRef(null);
  const countersRef = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const countersInView = useInView(countersRef, { once: true, amount: 0.3 });

  return (
    <section id="about" data-dark-section className="relative pt-10 pb-0 overflow-hidden">
      {/* Gradient fade from hero blue into black */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to bottom, #2563eb 0%, #000 6%, #000 100%)" }}
        aria-hidden
      />
      {/* Dotted glow background */}
      <DottedGlowBackground
        className="inset-0"
        gap={16}
        radius={1.5}
        color="rgba(255,255,255,0.15)"
        darkColor="rgba(255,255,255,0.2)"
        glowColor="rgba(37, 99, 235, 0.7)"
        darkGlowColor="rgba(37, 99, 235, 0.8)"
        opacity={0.8}
      />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10 pt-28">
        {/* Heading + description */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12 lg:gap-20"
        >
          <h2 className="font-space-grotesk font-bold text-[2.5rem] sm:text-[3.5rem] lg:text-[4.5rem] xl:text-[5rem] text-white leading-[1.05] tracking-tight uppercase shrink-0 lg:max-w-[45%]">
            {siteContent.about.headlineLine1}
            <br />
            <span className="inline-block pl-8">{siteContent.about.headlineLine2}</span>
          </h2>
          <p className="font-inter lg:mt-56 text-[17px] sm:text-[18px] lg:text-[19px] leading-[1.7] text-white/90 max-w-xl lg:max-w-2xl">
            <strong className="font-semibold text-white">{siteContent.about.bodyLead}</strong>{" "}
            {siteContent.about.bodyText}
          </p>
        </motion.div>

      </div>

      {/* Scroll-reveal images with padding */}
      <div
        ref={imagesRef}
        className="mt-16 lg:mt-24 grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 w-full px-6 lg:px-10"
      >
        <ParallaxImage
            src={siteContent.about.parallaxImages[0].src}
            alt={siteContent.about.parallaxImages[0].alt}
            index={0}
            direction="down"
          />
          <ParallaxImage
            src={siteContent.about.parallaxImages[1].src}
            alt={siteContent.about.parallaxImages[1].alt}
            index={1}
            direction="up"
            cropTop
          />
      </div>

      <div id="venue" className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Impact Counters */}
        <motion.div
          ref={countersRef}
          initial={{ opacity: 0, y: 24 }}
          animate={countersInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 lg:mt-24 rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-sm px-4 py-8 sm:px-8 sm:py-10 shadow-[0_0_50px_rgba(37,99,235,0.12)]"
        >
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-white/15">
            {siteContent.about.impactCounters.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 14 }}
                animate={countersInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="flex flex-col items-center justify-center text-center px-4 group"
              >
                <p className="font-space-grotesk text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#60a5fa] transition-colors duration-300 group-hover:text-white">
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    active={countersInView}
                  />
                </p>
                <p className="mt-1.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.18em] text-white/70">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Full-width conference image - no extra margin */}
      <div className="mt-16 lg:mt-24 w-full -mb-px">
        <div className="relative w-full aspect-[16/9] min-h-[280px]">
          <Image
            src={siteContent.about.bannerImage}
            alt={siteContent.about.bannerAlt}
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
      </div>
    </section>
  );
}
