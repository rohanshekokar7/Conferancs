"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { siteContent } from "@/content/site";

const images = siteContent.marqueeImages;

const sizeClasses = {
  sm: "w-[240px] lg:w-[280px]",
  md: "w-[300px] lg:w-[340px]",
  lg: "w-[360px] lg:w-[420px]",
};

function VideoCard({ title, tag, src, poster }: { title: string; tag: string; src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <div className="group flex flex-col">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl">
        {started ? (
          <>
            <video
              ref={videoRef}
              src={src}
              autoPlay
              playsInline
              loop
              onClick={togglePlay}
              className="h-full w-full object-cover -rotate-90 scale-[1.78] cursor-pointer"
            />
            <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 py-3">
              <button
                type="button"
                onClick={togglePlay}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-[#2563eb]"
                aria-label={paused ? "Play" : "Pause"}
              >
                {paused ? <Play className="h-4 w-4 fill-white ml-0.5" /> : <Pause className="h-4 w-4 fill-white" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-[#2563eb]"
                aria-label={muted ? "Unmute" : "Mute"}
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
            </div>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="relative h-full w-full flex items-center justify-center cursor-pointer"
            aria-label={`Play ${title}`}
          >
            <Image
              src={poster}
              alt={title}
              fill
              className="object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 640px"
            />
            <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#2563eb] text-white shadow-[0_0_30px_rgba(37,99,235,0.7)] transition-transform duration-300 group-hover:scale-110">
              <Play className="h-7 w-7 fill-white ml-1" />
            </div>
          </button>
        )}
      </div>
      <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
        {tag}
      </p>
      <p className="mt-1 font-space-grotesk text-[22px] sm:text-[26px] font-semibold tracking-tight text-white">
        {title}
      </p>
    </div>
  );
}

export default function ImagesMarquee() {
  const duplicated = [...images, ...images];

  const videos = [
    {
      title: "Event Highlights",
      tag: "CONFERENCE • KEYNOTES • IIT KHARAGPUR",
      src: "/assets/legacy/videos/v11.mp4",
      poster: "/assets/legacy/assets/about5-DxPTuv0v.JPG",
    },
    {
      title: "Networking Events",
      tag: "FOUNDERS • INVESTORS • CONNECT",
      src: "/assets/legacy/videos/v22.mp4",
      poster: "/assets/legacy/assets/ges-CntRP6jX.png",
    },
  ];

  return (
    <section data-dark-section className="relative overflow-hidden pt-10 pb-24 lg:pt-12 lg:pb-32">
      {/* Dark background - same as About / Ready to Join */}
      <div className="absolute inset-0 bg-[#000]" aria-hidden />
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

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10 mb-10 lg:mb-12">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#60a5fa] mb-2">
          Highlights
        </p>
        <h2 className="font-space-grotesk font-bold text-[2.25rem] sm:text-[3rem] lg:text-[3.75rem] text-white leading-[1.05] tracking-tight uppercase">
          Event Moments
        </h2>
      </div>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-black to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-black to-transparent" />
        <div className="flex w-max animate-marquee-slow gap-5 lg:gap-6">
          {duplicated.map((item, i) => (
            <div
              key={`${item.src}-${i}`}
              className="relative aspect-square w-[260px] sm:w-[300px] lg:w-[340px] shrink-0 overflow-hidden rounded-2xl bg-[#0b1120] border border-white/10"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-contain p-2"
                sizes="340px"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Video Gallery Section */}
      <div className="relative mx-auto max-w-[1360px] px-6 lg:px-10 mt-24 lg:mt-32">
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 lg:mb-14"
        >
          <h2 className="font-space-grotesk font-bold text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] text-white leading-[1.05] tracking-tight uppercase">
            Video Gallery
          </h2>
          <p className="mt-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
            Experience the energy and innovation of the Conference
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {videos.map((vid, idx) => (
            <motion.div
              key={vid.title}
              initial={{ opacity: 0, y: 32, filter: "blur(12px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <VideoCard title={vid.title} tag={vid.tag} src={vid.src} poster={vid.poster} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
