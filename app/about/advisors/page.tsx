import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pembimbing Codelines 2026 - Meet The Advisors",
  description:
    "Mentor Codelines merupakan para praktisi dan ahli industri yang mendampingi langsung setiap proses riset serta pengembangan proyek mahasiswa.",
};

// ✏️ Edit the advisor's name, role, and photo below
// Place your photo in: public/members/  (e.g. public/members/advisor-1.png)
const advisor = {
  name: "no name",
  role: "Jabatan",
  photo: "/rectangle210.png",
};

export default function AdvisorsPage() {
  return (
    <main className="flex-1 w-full bg-[#fafcf9] dark:bg-zinc-950 text-[#1a1a1a] dark:text-zinc-100 flex flex-col items-center justify-start overflow-hidden relative selection:bg-emerald-500 selection:text-white min-h-[calc(100vh-176px)]">
      {/* ====== Decorative Blurred Background Logos ====== */}
      <div
        className="absolute top-[10px] right-[-150px] sm:right-[-200px] lg:right-[-300px] w-[300px] sm:w-[500px] lg:w-[738px] h-[300px] sm:h-[500px] lg:h-[725px] pointer-events-none opacity-[2] select-none z-0 animate-float-slow"
        style={{ filter: "blur(10px)" }}
      >
        <Image
          src="/icon-codelines.png"
          alt=""
          fill
          sizes="(max-width: 640px) 300px, (max-width: 1024px) 500px, 738px"
          className="object-contain"
          style={{ filter: "blur(10px)" }}
        />
      </div>
      <div
        className="absolute top-[60%] left-[-50px] sm:left-[-100px] w-[250px] sm:w-[400px] lg:w-[600px] h-[250px] sm:h-[400px] lg:h-[600px] pointer-events-none opacity-[2] select-none z-0 animate-float-slow-reverse"
        style={{ filter: "blur(10px)" }}
      >
        <Image
          src="/icon-codelines.png"
          alt=""
          fill
          sizes="(max-width: 640px) 250px, (max-width: 1024px) 400px, 600px"
          className="object-contain rotate-180"
          style={{ filter: "blur(10px)" }}
        />
      </div>

      {/* ====== Hero Title Section ====== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 pt-10 lg:pt-16 pb-2 z-10 flex flex-col items-center text-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold tracking-tight text-black dark:text-white leading-[1.2] font-[family-name:var(--font-epilogue)] select-none">
          MEET THE CODELINES TEAM 2026
        </h1>
      </section>

      {/* ====== Description Section ====== */}
      <section className="relative w-full max-w-5xl px-4 sm:px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 py-6 lg:py-8 z-10 text-center">
        <p className="text-xs sm:text-sm md:text-base lg:text-lg text-black dark:text-white leading-[1.4] font-sans max-w-4xl mx-auto">
          Mentor Codelines merupakan para praktisi dan ahli industri yang
          mendampingi langsung setiap proses riset serta pengembangan proyek
          mahasiswa. Melalui transfer keahlian dan bimbingan teknis yang adaptif,
          mereka memastikan setiap baris kode dan solusi digital yang kami
          rancang memiliki eksekusi matang, terstruktur, serta memenuhi standar
          industri teknologi global.
        </p>
      </section>

      {/* ====== Decorative Divider ====== */}
      <div className="relative w-full max-w-4xl px-4 sm:px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 z-10 flex justify-center py-4 lg:py-6">
        <div className="w-full max-w-[500px] h-[3px] sm:h-[4px] lg:h-[5px] rounded-full bg-gradient-to-r from-[#216654] via-[#10b172] to-[#216654]" />
      </div>

      {/* ====== "PEMBIMBING CODELINES 2026" Heading ====== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 pt-4 lg:pt-8 pb-6 lg:pb-10 z-10 text-center">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[40px] font-bold tracking-tight text-black dark:text-white leading-[1.2] font-[family-name:var(--font-epilogue)]">
          PEMBIMBING CODELINES 2026
        </h2>
      </section>

      {/* ====== Advisor Photo Card ====== */}
      <section className="relative w-full max-w-5xl px-4 sm:px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 py-4 lg:py-6 z-10 flex flex-col items-center">
        {/* Large Photo with thick green border */}
        <div className="relative w-full aspect-square max-w-[280px] rounded-[14px] border-[3px] sm:border-[4px] lg:border-[5px] border-[#216654] overflow-hidden bg-[#f5f5f7] dark:bg-zinc-800 hover:shadow-2xl hover:shadow-emerald-900/15 transition-all duration-300 group">
          <Image
            src={advisor.photo}
            alt={advisor.name}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 80vw, 1017px"
            className="object-cover"
          />
        </div>

        {/* Advisor Info */}
        <div className="text-center mt-6 lg:mt-8 flex flex-col gap-1 lg:gap-2">
          <h3 className="font-bold text-lg sm:text-xl lg:text-[24px] text-black dark:text-white leading-[1.3] font-[family-name:var(--font-epilogue)]">
            {advisor.name}
          </h3>
          <p className="font-medium text-sm sm:text-base lg:text-[17px] text-black dark:text-white/70 leading-[1.3] font-sans">
            {advisor.role}
          </p>
        </div>
      </section>

      {/* ====== "Kembali" (Back) Button ====== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-4 sm:px-6 py-10 lg:py-14 z-10 flex justify-center">
        <Link
          href="/about"
          className="flex h-11 sm:h-12 lg:h-[50px] items-center justify-center rounded-full bg-[#216654] hover:bg-[#1a5446] px-8 sm:px-10 lg:px-14 text-white font-bold text-sm sm:text-base lg:text-[17px] tracking-wide hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-emerald-950/15 select-none cursor-pointer font-sans"
        >
          Kembali
        </Link>
      </section>

      {/* Bottom spacing before footer */}
      <div className="h-4 lg:h-8" />
    </main>
  );
}
