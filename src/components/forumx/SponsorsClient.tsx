"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface SponsorItem {
  name: string;
  subtitle?: string;
  href?: string;
  logo?: string;
}

export interface SponsorTier {
  category: string;
  items: SponsorItem[];
  cols?: 1 | 2 | 3 | 4;
}

function gridClass(cols?: 1 | 2 | 3 | 4) {
  if (cols === 4) return "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4";
  if (cols === 3) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  if (cols === 2) return "grid-cols-1 sm:grid-cols-2";
  return "grid-cols-1 max-w-2xl mx-auto";
}

function TierSection({ tier, prefix = "" }: { tier: SponsorTier; prefix?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-14"
    >
      <div className="flex items-center gap-4 mb-6">
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#2563eb] shrink-0">
          {tier.category}
        </p>
        <div className="h-px flex-1 bg-[#cbd5e1]/70" />
      </div>

      <div className={`grid gap-4 sm:gap-5 ${gridClass(tier.cols)}`}>
        {tier.items.map((item, idx) => {
          const cardClass =
            "group relative flex flex-col items-center justify-center rounded-2xl bg-white px-6 py-8 border border-[#e2e8f0] shadow-sm transition-shadow duration-300 hover:shadow-xl hover:border-[#2563eb]/40 text-center overflow-hidden";

          const content = (
            <>
              <div className="absolute inset-x-0 top-0 h-0.5 bg-[#2563eb] scale-x-0 transition-transform duration-300 origin-left group-hover:scale-x-100" />
              {item.href && (
                <ArrowUpRight className="absolute top-3.5 right-3.5 h-4 w-4 text-[#94a3b8] opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-[#2563eb]" />
              )}
              {item.logo ? (
                <img
                  src={item.logo}
                  alt={item.name}
                  className="h-24 sm:h-28 w-auto max-w-[280px] object-contain transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <p className="font-space-grotesk text-xl sm:text-2xl font-bold text-[#0f172a] tracking-tight group-hover:text-[#2563eb] transition-colors">
                  {item.name}
                </p>
              )}
              {item.subtitle && (
                <p className="mt-2.5 text-xs sm:text-sm font-medium text-[#64748b]">
                  {item.subtitle}
                </p>
              )}
            </>
          );

          return (
            <motion.div
              key={`${prefix}${item.name}-${idx}`}
              whileHover={{ y: -5, transition: { type: "spring", stiffness: 320, damping: 24 } }}
            >
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClass}
                >
                  {content}
                </a>
              ) : (
                <div className={cardClass}>{content}</div>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default function SponsorsClient({
  currentSponsors,
  previousSponsors,
}: {
  currentSponsors: SponsorTier[];
  previousSponsors: SponsorTier[];
}) {
  return (
    <main className="min-h-screen bg-[#f4f4f5] pt-28 pb-24">
      {/* Dark backdrop for fixed white navbar */}
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        {/* Top Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0f172a] transition hover:border-[#2563eb] hover:text-[#2563eb]"
          >
            ← Back to Conference
          </Link>
          <div className="flex items-center gap-2">
            <a
              href="#current-sponsors"
              className="rounded-full bg-[#2563eb] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#1d4ed8]"
            >
              2026 Edition
            </a>
            <a
              href="#previous-sponsors"
              className="rounded-full border border-[#cbd5e1] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0f172a] transition hover:border-[#2563eb] hover:text-[#2563eb]"
            >
              2025 Edition
            </a>
          </div>
        </div>

        {/* Current Sponsors */}
        <section id="current-sponsors" className="scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-16"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-2">
              Partners
            </p>
            <h1 className="font-space-grotesk font-bold text-[2.5rem] sm:text-[3.5rem] lg:text-[4rem] text-[#0f172a] leading-[1.05] tracking-tight uppercase">
              Current Sponsors
            </h1>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#2563eb]" />
            <p className="mt-4 text-[15px] sm:text-[17px] text-[#475569] max-w-xl mx-auto">
              Explore the brands, institutions, and innovation partners powering the Product Innovation &amp; Entrepreneurship Conference.
            </p>
          </motion.div>

          {currentSponsors.map((tier) => (
            <TierSection key={tier.category} tier={tier} />
          ))}
        </section>

        {/* Previous Sponsors */}
        <section id="previous-sponsors" className="mt-24 pt-16 border-t border-[#e2e8f0] scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-16"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-2">
              Archive
            </p>
            <h2 className="font-space-grotesk font-bold text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] text-[#0f172a] leading-[1.05] tracking-tight uppercase">
              Previous Sponsors
            </h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#2563eb]" />
          </motion.div>

          {previousSponsors.map((tier) => (
            <TierSection key={`prev-${tier.category}`} tier={tier} prefix="prev-" />
          ))}
        </section>

        {/* Sponsorship Inquiries */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 rounded-3xl bg-[#0f172a] px-6 sm:px-10 py-14 text-white shadow-2xl"
        >
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#60a5fa] mb-2">
              Get In Touch
            </p>
            <h2 className="font-space-grotesk font-bold text-2xl sm:text-4xl uppercase">
              Sponsorship Inquiries
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/75 max-w-lg mx-auto">
              Connect with our team to explore partnership opportunities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Udaysingh Parihar",
                image: "/contacts/Uday.jpeg",
                badge: "Senior Manager",
                role: "Corporate and Media Relations",
                email: "singh.divyansh@ecell-iitkgp.in",
                phone: "7869709748",
              },
              {
                name: "Ritesh Thosare",
                image: "/contacts/Ritesh.png",
                badge: "Senior Manager",
                role: "Corporate and Media Relations | Public Relations",
                email: "sharma.samarth@ecell-iitkgp.in",
                phone: "8890054499",
              },
              {
                name: "Samyak Lahoti",
                image: "/contacts/Samyak.jpeg",
                badge: "Senior Manager",
                role: "Corporate and Media Relations",
                email: "duggar.khush@ecell-iitkgp.in",
                phone: "9922168000",
              },
            ].map((person) => (
              <motion.div
                key={person.name}
                whileHover={{ y: -6, transition: { type: "spring", stiffness: 320, damping: 24 } }}
                className="flex flex-col justify-between rounded-2xl bg-white/5 border border-white/10 p-6 transition-colors hover:border-[#60a5fa]/50"
              >
                <div>
                  <div className="mb-5 overflow-hidden rounded-xl aspect-[4/3] bg-white/10">
                    <img
                      src={person.image}
                      alt={person.name}
                      className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <h3 className="font-space-grotesk text-xl font-bold text-white">
                    {person.name}
                  </h3>
                  <span className="mt-2 inline-block rounded-full bg-[#2563eb]/20 border border-[#60a5fa]/30 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#60a5fa]">
                    {person.badge}
                  </span>
                  <p className="mt-3 text-xs sm:text-sm text-white/70 leading-relaxed">
                    {person.role}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href={`mailto:${person.email}`}
                    className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-xs sm:text-sm text-white/90 hover:border-[#60a5fa]/50 hover:text-white transition truncate"
                  >
                    ✉ {person.email}
                  </a>
                  <a
                    href={`tel:${person.phone}`}
                    className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-xs sm:text-sm text-white/90 hover:border-[#60a5fa]/50 hover:text-white transition"
                  >
                    ☏ {person.phone}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </main>
  );
}
