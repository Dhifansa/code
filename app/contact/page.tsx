"use client";

import React from "react";
import Image from "next/image";
import { MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Contact() {
  // Figma activity cards placeholders - Mapped to the exact 10-card layout in Figma screenshot
  // Row 1 (y=1067): Card 1 (w=823) | Card 2 (w=268) | Card 3 (w=275) | Card 4 (w=274)
  const row1 = [
    { flex: "50.18 50.18 0%", heightClass: "h-[200px] md:h-[395px]" },
    { flex: "16.34 16.34 0%", heightClass: "h-[200px] md:h-[395px]" },
    { flex: "16.77 16.77 0%", heightClass: "h-[200px] md:h-[395px]" },
    { flex: "16.71 16.71 0%", heightClass: "h-[200px] md:h-[395px]" },
  ];

  // Row 2 (y=1481): Card 5 (w=525) | Card 6 (w=282) | Card 7 (w=274) | Card 8 (w=558)
  const row2 = [
    { flex: "32.03 32.03 0%", heightClass: "h-[160px] md:h-[268px]" },
    { flex: "17.21 17.21 0%", heightClass: "h-[160px] md:h-[268px]" },
    { flex: "16.72 16.72 0%", heightClass: "h-[160px] md:h-[268px]" },
    { flex: "34.04 34.04 0%", heightClass: "h-[160px] md:h-[268px]" },
  ];

  // Row 3 (y=1764): Card 9 (w=947) | Card 10 (w=712)
  const row3 = [
    { flex: "57.08 57.08 0%", heightClass: "h-[160px] md:h-[268px]" },
    { flex: "42.92 42.92 0%", heightClass: "h-[160px] md:h-[268px]" },
  ];

  return (
    <main className="flex-1 w-full bg-[#ffffff] text-[#1a1a1a] flex flex-col items-center justify-start overflow-hidden relative selection:bg-emerald-500 selection:text-white min-h-[calc(100vh-176px)] py-16 lg:py-24 z-10">
      
      {/* Figma Floating Blurred Green Brackets - Placed exactly at Figma coordinates on white background */}
      <div 
        className="absolute top-[-35px] left-[-318px] w-[911px] h-[896px] pointer-events-none opacity-40 select-none z-0 animate-float-slow"
        style={{ filter: "blur(24px)", backdropFilter: "blur(1px)" }}
      >
        <Image 
          src="/icon-codelines.png" 
          alt="" 
          fill 
          priority 
          sizes="911px"
          className="object-contain" 
          style={{ filter: "blur(24px)", backdropFilter: "blur(1px)" }}
        />
      </div>
      <div 
        className="absolute top-[354px] right-[-318px] w-[911px] h-[896px] pointer-events-none opacity-30 select-none z-0 animate-float-slow-reverse"
        style={{ filter: "blur(24px)", backdropFilter: "blur(1px)" }}
      >
        <Image 
          src="/icon-codelines.png" 
          alt="" 
          fill 
          sizes="911px"
          className="object-contain rotate-180" 
          style={{ filter: "blur(24px)", backdropFilter: "blur(1px)" }}
        />
      </div>

      {/* 1. Figma "LET'S TALK" Badge Section */}
      <section className="relative w-full max-w-7xl px-6 md:px-12 text-center pt-8 mb-[36px] flex flex-col items-center z-10 select-none">
        {/* LET'S TALK Capsule Badge */}
        <div className="w-[250px] h-[59px] bg-[#216654] rounded-[10px] flex items-center justify-center shadow-md shadow-emerald-950/5">
          <span className="text-[24px] text-white font-medium uppercase font-sans tracking-wide leading-none">
            LET’S TALK
          </span>
        </div>
      </section>

      {/* 2. Figma Editorial Headline (Ready to Start a Conversation?) */}
      <section className="relative w-full max-w-5xl px-6 text-center mb-[16px] flex flex-col items-center z-10 select-none">
        <h1 className="text-[40px] sm:text-[72px] lg:text-[96px] font-black tracking-tight text-black leading-[1.2] font-epilogue flex flex-col items-center">
          <span className="block leading-[1.2] mb-0">Ready to Start a</span>
          <span className="block font-normal italic leading-[1.2]">Conversation?</span>
        </h1>
      </section>

      {/* 3. Figma Subtitle Description */}
      <section className="relative w-full max-w-7xl px-6 text-center mb-[32px] z-10 select-none">
        <p className="text-[3.2vw] sm:text-[18px] md:text-[20px] lg:text-[24px] font-medium text-black leading-[1.2] font-sans whitespace-nowrap overflow-hidden text-ellipsis max-w-full mx-auto">
          Click the button below to chat with our experts directly on WhatsApp.
        </p>
      </section>

      {/* 4. Figma Prominent Emerald WhatsApp Action Button (Rectangle 179 with exact custom long arrow) */}
      <section className="relative w-full max-w-md px-6 text-center mb-[56px] flex flex-col items-center gap-4 z-10">
        <a
          href="https://wa.me/6281280717437?text=Hi%20Codelines!%20I'd%20like%20to%20start%20a%20conversation."
          target="_blank"
          rel="noopener noreferrer"
          className="group w-full max-w-[340px] sm:max-w-[400px] h-14 sm:h-[68px] rounded-[10px] bg-[#53a06b] hover:bg-[#43905b] hover:scale-[1.015] hover:shadow-xl hover:shadow-emerald-700/10 active:scale-[0.98] transition-all duration-300 cubic-bezier(0.16, 1, 0.3, 1) font-sans text-sm sm:text-base font-bold text-white uppercase tracking-wider flex items-center justify-center gap-4 shadow-lg shadow-emerald-700/10 select-none cursor-pointer"
        >
          <span>Chat on WhatsApp</span>
          {/* Custom high-fidelity Figma long arrow */}
          <svg
            className="w-8 h-4 text-white shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1.5"
            fill="none"
            viewBox="0 0 32 16"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="0" y1="8" x2="30" y2="8" />
            <polyline points="22 1 30 8 22 15" />
          </svg>
        </a>
      </section>

      {/* 5. Figma High-Fidelity Activities Masonry Grid (gallery_photos) */}
      <section className="relative w-full max-w-7xl px-6 md:px-12 lg:px-16 xl:px-20 py-12 flex flex-col gap-6 z-10 select-none">
        <div className="w-full pt-10 flex flex-col gap-4">
          
          {/* Row 1 */}
          <div className="flex flex-col md:flex-row gap-4 w-full">
            {row1.map((item, idx) => (
              <div
                key={`r1-${idx}`}
                className="rounded-[12px] bg-[#f5f5f7] border border-zinc-200/30 flex flex-col items-center justify-center transition-all duration-300 hover:scale-[1.012] hover:bg-zinc-200/40 hover:border-emerald-500/20 hover:shadow-md hover:shadow-zinc-200/50 relative overflow-hidden group select-none cursor-pointer w-full"
                style={{ flex: item.flex }}
              >
                <div className={cn("w-full flex flex-col items-center justify-center text-center font-sans tracking-[0.2em] font-medium text-zinc-400/80 group-hover:text-emerald-600 transition-colors duration-300 select-none", item.heightClass)}>
                  <span className="text-[10px] sm:text-[11px] block uppercase leading-[1.8]">IMAGE</span>
                  <span className="text-[10px] sm:text-[11px] block uppercase leading-[1.8]">CODELINES</span>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="flex flex-col md:flex-row gap-4 w-full">
            {row2.map((item, idx) => (
              <div
                key={`r2-${idx}`}
                className="rounded-[12px] bg-[#f5f5f7] border border-zinc-200/30 flex flex-col items-center justify-center transition-all duration-300 hover:scale-[1.012] hover:bg-zinc-200/40 hover:border-emerald-500/20 hover:shadow-md hover:shadow-zinc-200/50 relative overflow-hidden group select-none cursor-pointer w-full"
                style={{ flex: item.flex }}
              >
                <div className={cn("w-full flex flex-col items-center justify-center text-center font-sans tracking-[0.2em] font-medium text-zinc-400/80 group-hover:text-emerald-600 transition-colors duration-300 select-none", item.heightClass)}>
                  <span className="text-[10px] sm:text-[11px] block uppercase leading-[1.8]">IMAGE</span>
                  <span className="text-[10px] sm:text-[11px] block uppercase leading-[1.8]">CODELINES</span>
                </div>
              </div>
            ))}
          </div>

          {/* Row 3 */}
          <div className="flex flex-col md:flex-row gap-4 w-full">
            {row3.map((item, idx) => (
              <div
                key={`r3-${idx}`}
                className="rounded-[12px] bg-[#f5f5f7] border border-zinc-200/30 flex flex-col items-center justify-center transition-all duration-300 hover:scale-[1.012] hover:bg-zinc-200/40 hover:border-emerald-500/20 hover:shadow-md hover:shadow-zinc-200/50 relative overflow-hidden group select-none cursor-pointer w-full"
                style={{ flex: item.flex }}
              >
                <div className={cn("w-full flex flex-col items-center justify-center text-center font-sans tracking-[0.2em] font-medium text-zinc-400/80 group-hover:text-emerald-600 transition-colors duration-300 select-none", item.heightClass)}>
                  <span className="text-[10px] sm:text-[11px] block uppercase leading-[1.8]">IMAGE</span>
                  <span className="text-[10px] sm:text-[11px] block uppercase leading-[1.8]">CODELINES</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}
