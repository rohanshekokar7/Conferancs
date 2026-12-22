import type { Metadata } from "next";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: siteContent.pages.blog.title,
  description: siteContent.pages.blog.description,
};

export default function BlogPage() {
  return (
    <main className="min-h-[60vh] bg-[#0a0a0f] pt-28">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <h1 className="text-3xl font-bold text-white">
          {siteContent.pages.blog.title}
        </h1>
        <p className="mt-4 text-[#94a3b8]">
          {siteContent.pages.blog.description}
        </p>
      </div>
    </main>
  );
}
