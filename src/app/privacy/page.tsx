import type { Metadata } from "next";
import Link from "next/link";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: siteContent.pages.privacy.title,
  description: siteContent.pages.privacy.summary,
};

export default function PrivacyPage() {
  return (
    <main className="min-h-[80vh] bg-black pt-28 text-white">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-bold">{siteContent.pages.privacy.title}</h1>
        <p className="mt-3 text-white/75">{siteContent.pages.privacy.summary}</p>
        <div className="mt-8 space-y-6">
          {siteContent.pages.privacy.sections.map((section) => (
            <section key={section.heading} className="space-y-2">
              <h2 className="text-lg font-semibold text-white">
                {section.heading}
              </h2>
              <p className="text-white/80 leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>
        <Link
          href="/"
          className="mt-10 inline-block text-white/80 hover:text-white underline"
        >
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
