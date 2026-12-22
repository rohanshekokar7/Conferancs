import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Programme",
  description: `Programme and featured sessions for ${siteContent.brand.eventName}.`,
};

export default function AgendaPage() {
  return (
    <main className="min-h-[60vh] bg-[#0a0a0f] pt-24">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <h1 className="text-3xl font-bold text-white">Programme</h1>
        <p className="mt-2 text-sm uppercase tracking-wider text-[#94a3b8]">
          {siteContent.brand.event.datesText} · {siteContent.brand.event.venue} ·{" "}
          {siteContent.brand.event.timeZone}
        </p>

        <div className="mt-10 divide-y divide-white/10">
          {siteContent.featuredSessions.items.map((session) => (
            <article
              key={session.title}
              className="flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#60a5fa]">
                  {session.type} · {session.time} · {session.room}
                </p>
                <h2 className="mt-1 text-xl font-semibold text-white">
                  {session.title}
                </h2>
                <p className="mt-2 text-sm text-[#94a3b8]">
                  {session.description}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="relative h-10 w-10 overflow-hidden rounded-full border border-white/15">
                  <Image
                    src={session.image}
                    alt={session.speaker}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-white">{session.speaker}</p>
                  <p className="text-xs text-[#94a3b8]">{session.org}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <Link
          href="/"
          className="mt-10 inline-block text-sm font-medium text-[#60a5fa] hover:underline"
        >
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
