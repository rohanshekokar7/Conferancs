import type { Metadata } from "next";
import FAQNextConfo from "@/components/forumx/FAQNextConfo";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Frequently asked questions about ${siteContent.brand.eventName}.`,
};

export default function FAQPage() {
  return (
    <main data-dark-section className="min-h-screen bg-[#000] pt-20">
      <FAQNextConfo />
    </main>
  );
}
