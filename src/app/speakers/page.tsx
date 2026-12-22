import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Past Speakers",
  description: `Featured past speakers at ${siteContent.brand.eventName}.`,
};

export default function SpeakersPage() {
  return (
    <main className="min-h-[60vh] bg-[#f4f4f5] pt-24">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <h1 className="font-space-grotesk text-3xl sm:text-4xl font-bold text-[#0f172a] uppercase tracking-tight">
          {siteContent.speakersSection.headlineLine1}{" "}
          {siteContent.speakersSection.headlineLine2}
        </h1>
        <p className="mt-3 text-[#475569]">{siteContent.speakersSection.subtitle}</p>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {siteContent.speakers.map((speaker) => (
            <div
              key={speaker.slug}
              className="overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[3/4] w-full bg-[#e2e8f0]">
                <Image
                  src={speaker.image}
                  alt={speaker.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2563eb]">
                  {speaker.role}
                </p>
                <h2 className="mt-1 font-space-grotesk text-xl font-bold text-[#0f172a]">
                  {speaker.name}
                </h2>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {speaker.bio}
                </p>
              </div>
            </div>
          ))}
        </div>

        <Link
          href="/"
          className="mt-12 inline-block text-sm font-semibold text-[#2563eb] hover:underline"
        >
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
