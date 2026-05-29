import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-[#2c2c2c] border-t border-white/5 text-[#e5e7eb] py-14 lg:py-16 px-6 md:px-12 lg:px-16 xl:px-20 selection:bg-emerald-500 selection:text-white relative overflow-hidden">
      {/* Dynamic Grid Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        
        {/* Left Section: Branding, Address, Bio, and Contact */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* Logo */}
          <div className="relative w-[190px] h-[42px] xl:w-[210px] xl:h-[46px] transition-transform duration-300 hover:scale-[1.01]">
            <Link href="/" className="relative block w-full h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg">
              <Image
                src="/logo-codelines-white.png"
                alt="CODELINES Logo"
                fill
                sizes="(max-width: 1280px) 190px, 210px"
                priority
                className="object-contain"
              />
            </Link>
          </div>

          {/* Address Line with Map Pin Icon */}
          <address className="not-italic flex items-center gap-2.5">
            <div className="relative w-[18px] h-[22px] shrink-0 opacity-80">
              <Image
                src="/icon-maps.png"
                alt="Maps pin icon"
                fill
                sizes="18px"
                className="object-contain"
              />
            </div>
            <span className="font-sans text-xs sm:text-sm font-medium text-white/80 leading-tight">
              UKM UNNES, Universitas Negeri Semarang, Semarang 50229
            </span>
          </address>

          {/* Biography text - optimized visual hierarchy */}
          <p className="font-sans text-xs sm:text-sm font-medium text-white/50 leading-relaxed max-w-lg">
            Codelines is a student-led organization based in Universitas Negeri Semarang, dedicated to fostering innovation and technological excellence among students. We operate as a community-driven initiative, supported by strategic partnerships to empower the next generation of digital creators.
          </p>

          {/* Contact Section */}
          <div className="flex flex-col gap-2 mt-1">
            <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-white/40">
              Contact us (Email)
            </span>
            <div className="flex items-center gap-2.5">
              <div className="relative w-[18px] h-[18px] shrink-0 opacity-80">
                <Image
                  src="/icon-email.png"
                  alt="Email icon"
                  fill
                  sizes="18px"
                  className="object-contain"
                />
              </div>
              <a
                href="mailto:ptiriptek.work@gmail.com"
                className="font-sans text-xs sm:text-sm font-medium text-white/90 hover:text-emerald-400 [text-underline-position:from-font] hover:underline transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
              >
                ptiriptek.work@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Right Section: Partners, Affiliations & Social Icons */}
        <div className="lg:col-span-5 flex flex-col gap-10 lg:items-end justify-between h-full lg:min-h-[260px]">
          {/* Partner & Affiliation Layout Container */}
          <div className="flex flex-col sm:flex-row gap-8 lg:gap-6 xl:gap-8 items-start sm:items-center lg:items-start w-full lg:justify-end">
            
            {/* Learning Partner Grid */}
            <div className="flex flex-col gap-2.5">
              <span className="font-sans text-[11px] font-bold tracking-wider text-white/40 uppercase">
                Official Learning Partner
              </span>
              <div className="flex items-center gap-2.5">
                {[1, 2, 3].map((slot) => (
                  <div
                    key={`partner-${slot}`}
                    className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all duration-300 hover:scale-105 flex items-center justify-center shadow-inner group"
                    title="Official Learning Partner slot"
                  >
                    <div className="w-6 h-6 rounded bg-white/10 group-hover:bg-emerald-400/20 transition-colors duration-300" />
                  </div>
                ))}
              </div>
            </div>

            {/* Vertical Divider */}
            <div className="hidden sm:block h-16 w-[1px] bg-white/10 self-end mb-0.5" />

            {/* Affiliations Grid */}
            <div className="flex flex-col gap-2.5">
              <span className="font-sans text-[11px] font-bold tracking-wider text-white/40 uppercase">
                Codelines part of
              </span>
              <div className="flex items-center gap-2.5">
                {[1, 2].map((slot) => (
                  <div
                    key={`affiliation-${slot}`}
                    className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all duration-300 hover:scale-105 flex items-center justify-center shadow-inner group"
                    title="Affiliation slot"
                  >
                    <div className="w-6 h-6 rounded bg-white/10 group-hover:bg-emerald-400/20 transition-colors duration-300" />
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Social Icons Row - Unified Circular Glassmorphic Buttons */}
          <div className="flex items-center gap-3 lg:mt-auto">
            {/* Instagram Link */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              aria-label="Follow Codelines on Instagram"
            >
              <div className="relative w-5 h-5 opacity-90">
                <Image
                  src="/icon-instagram.png"
                  alt="Instagram"
                  fill
                  sizes="20px"
                  className="object-contain"
                />
              </div>
            </a>

            {/* LinkedIn Link */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              aria-label="Follow Codelines on LinkedIn"
            >
              <div className="relative w-[18px] h-[18px] opacity-90">
                <Image
                  src="/icon-linkedin.png"
                  alt="LinkedIn"
                  fill
                  sizes="18px"
                  className="object-contain"
                />
              </div>
            </a>

            {/* Alternate Email Button */}
            <a
              href="mailto:ptiriptek.work@gmail.com"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              aria-label="Email Codelines Support"
            >
              <div className="relative w-5 h-5 opacity-90">
                <Image
                  src="/icon-email.png"
                  alt="Email"
                  fill
                  sizes="20px"
                  className="object-contain"
                />
              </div>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

