"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

const photos = [
  { src: "/assets/legacy/assets/event1-DdOAbbho.png", caption: "Opening Keynote Session", category: "Keynotes" },
  { src: "/assets/legacy/assets/event2-CWSShDmY.png", caption: "Industry & Investor Panel", category: "Keynotes" },
  { src: "/assets/legacy/assets/event3-COQfNM1A.png", caption: "Fireside Chat on Stage", category: "Keynotes" },
  { src: "/assets/legacy/assets/empresario-D9MXCza-.jpg", caption: "Empresario Business Model Finals", category: "Competitions" },
  { src: "/assets/legacy/assets/businessgame-CvpCMmf8.jpg", caption: "Business Game Strategy Round", category: "Competitions" },
  { src: "/assets/legacy/assets/invest-o-spective-DjJnBex5.jpg", caption: "Invest-O-Spective Case Pitch", category: "Competitions" },
  { src: "/assets/legacy/assets/about5-DxPTuv0v.JPG", caption: "Kalidas Auditorium Full House", category: "Campus & Moments" },
  { src: "/assets/legacy/assets/about1-XcE6sFxG.jpg", caption: "Conference Delegates & Founders", category: "Campus & Moments" },
  { src: "/assets/legacy/assets/ini1-CkKuwpYT.jpeg", caption: "Startup Mentoring & Connect", category: "Campus & Moments" },
];

const categories = ["All", "Keynotes", "Competitions", "Campus & Moments"];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<(typeof photos)[number] | null>(null);

  const visible = filter === "All" ? photos : photos.filter((p) => p.category === filter);

  return (
    <main className="min-h-screen bg-[#f4f4f5] pt-28 pb-24">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-2">
            Moments Across Years
          </p>
          <h1 className="font-space-grotesk font-bold text-3xl sm:text-5xl text-[#0f172a] uppercase tracking-tight">
            Event Gallery
          </h1>
          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#2563eb]" />
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                filter === cat
                  ? "bg-[#2563eb] text-white"
                  : "bg-white border border-[#cbd5e1] text-[#0f172a] hover:border-[#2563eb]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((p) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setSelected(p)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white border border-[#e2e8f0] shadow-sm text-left cursor-pointer"
            >
              <Image
                src={p.src}
                alt={p.caption}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 420px"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f172a]/85 via-[#0f172a]/30 to-transparent p-5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#60a5fa]">
                  {p.category}
                </span>
                <p className="mt-1 font-space-grotesk text-base font-bold text-white">
                  {p.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-4xl w-full overflow-hidden rounded-2xl bg-[#0f172a]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-[#2563eb]"
              aria-label="Close image"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={selected.src}
                alt={selected.caption}
                fill
                className="object-contain"
                sizes="900px"
              />
            </div>
            <div className="p-5 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-[#60a5fa]">
                {selected.category}
              </p>
              <p className="mt-1 font-space-grotesk text-lg font-bold">{selected.caption}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
