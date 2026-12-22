"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail } from "lucide-react";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { siteContent } from "@/content/site";

const socialLinks = [
  { href: siteContent.brand.social.facebook, icon: Facebook, label: "Facebook" },
  { href: siteContent.brand.social.instagram, icon: Instagram, label: "Instagram" },
  { href: siteContent.brand.social.linkedin, icon: Linkedin, label: "LinkedIn" },
];

const leftLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/conference", label: "Conference" },
  { href: "/sponsors", label: "Sponsors" },
];

const rightLinks = [
  { href: "/submission", label: "Submission" },
  { href: "/speakers", label: "Speakers" },
  { href: "/contact", label: "Contact" },
  { href: "/register/conference", label: "Register" },
];

export default function FooterNextConfo() {
  const [email, setEmail] = useState("");
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = document.getElementById("tickets");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="contact" data-dark-section className="relative overflow-hidden bg-[#000] text-white">
      <DottedGlowBackground
        className="inset-0"
        gap={16}
        radius={1.5}
        color="rgba(255,255,255,0.12)"
        darkColor="rgba(255,255,255,0.15)"
        glowColor="rgba(37, 99, 235, 0.5)"
        darkGlowColor="rgba(37, 99, 235, 0.6)"
        opacity={0.7}
      />

      <div className="relative mx-auto max-w-[1100px] px-6 py-16 lg:px-10 lg:py-20">
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative overflow-hidden rounded-3xl border border-white/25 ring-1 ring-blue-500/20 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.38),transparent_50%),radial-gradient(circle_at_bottom_right,rgba(37,99,235,0.18),transparent_50%),#0f172a]/90 p-8 sm:p-10 lg:p-12 shadow-[0_0_60px_rgba(37,99,235,0.18)] backdrop-blur-md transition-all duration-300 hover:border-blue-400/50 hover:shadow-[0_0_80px_rgba(59,130,246,0.3)]"
        >
          {/* Interactive cursor spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: isHovered ? 1 : 0,
              background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59, 130, 246, 0.22), transparent 60%)`,
            }}
          />
          <div className="relative flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12">
            {/* Left: Conference brand + tagline + email register */}
            <div className="max-w-lg">
              <p className="font-space-grotesk text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                {siteContent.brand.conferenceName}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#60a5fa]">
                {siteContent.brand.event.datesText} · {siteContent.brand.event.venue}
              </p>
              <p className="mt-5 text-lg font-semibold text-white">
                Join us to inspire innovation
              </p>

              <form onSubmit={handleSubmit} className="mt-6 flex flex-wrap items-center gap-3">
                <div className="flex flex-1 min-w-[220px] items-center gap-2.5 rounded-full border border-white/15 bg-black/50 px-4 py-3 focus-within:border-white/35">
                  <Mail className="h-4 w-4 shrink-0 text-white/40" aria-hidden="true" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your mail address"
                    aria-label="Your mail address"
                    className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-hover-anim btn-hover-anim-primary shrink-0 !py-3 !px-8 text-[15px] tracking-widest cursor-pointer"
                >
                  <span className="text-container">
                    <span className="text">REGISTER</span>
                  </span>
                </button>
              </form>
            </div>

            {/* Right: 3 link columns (including Incubators) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 sm:gap-12 lg:pr-4">
              <ul className="space-y-3.5">
                {leftLinks.map((l) => (
                  <li key={l.href + l.label}>
                    <Link
                      href={l.href}
                      className="text-[15px] text-white/75 transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3.5">
                {rightLinks.map((l) => (
                  <li key={l.href + l.label}>
                    <Link
                      href={l.href}
                      className="text-[15px] text-white/75 transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="col-span-2 sm:col-span-1">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#60a5fa]">
                  Incubators
                </p>
                <ul className="space-y-3">
                  {[
                    { label: "STEP IIT Kharagpur", href: "https://www.step-iitkgp.org/" },
                    { label: "AFBIC IIT Kharagpur", href: "https://afbic.iitkgp.ac.in/" },
                    { label: "RMSoEE IIT Kharagpur", href: "https://see.iitkgp.ac.in/" },
                    { label: "AI4ICPS I-Hub", href: "https://www.ai4icps.in/" },
                  ].map((inc) => (
                    <li key={inc.label}>
                      <a
                        href={inc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[14px] text-white/75 transition-colors hover:text-white"
                      >
                        {inc.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-sm text-white/50">
              {siteContent.footer.copyright}
            </p>
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium uppercase tracking-widest text-white/50">
                CONNECT WITH
              </span>
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-white/25 hover:text-white"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
