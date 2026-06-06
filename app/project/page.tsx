import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects - Codelines 2026",
  description:
    "Deretan solusi digital yang telah kami rakit, uji, dan luncurkan. Setiap proyek adalah bentuk dedikasi kami dalam menghadirkan teknologi yang relevan.",
};

// Project data based on Figma design
const projects = [
  {
    id: 1,
    name: "Nama Project",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    image: "/members/bg1.png",
    link: "/project/1",
  },
  {
    id: 2,
    name: "Nama Project",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image: "/members/bg1.png",
    link: "/project/2",
  },
  {
    id: 3,
    name: "Nama Project",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    image: "/members/bg1.png",
    link: "/project/3",
  },
  {
    id: 4,
    name: "Nama Project",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image: "/members/bg1.png",
    link: "/project/4",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Naruto Uzumaki",
    role: "Hokage Ketujuh",
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    avatar: "/rectangle210.png",
  },
  {
    id: 2,
    name: "Naruto Uzumaki",
    role: "Hokage Ketujuh",
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    avatar: "/rectangle210.png",
  },
  {
    id: 3,
    name: "Naruto Uzumaki",
    role: "Hokage Ketujuh",
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    avatar: "/rectangle210.png",
  },
];

export default function ProjectPage() {
  return (
    <main className="flex-1 w-full bg-[#fafcf9] dark:bg-zinc-950 text-[#1a1a1a] dark:text-zinc-100 flex flex-col items-center justify-start overflow-hidden relative selection:bg-emerald-500 selection:text-white min-h-[calc(100vh-176px)]">
      {/* ====== Decorative Blurred Background Logo ====== */}
      <div
        className="absolute top-[350px] lg:top-[80px] right-[-100px] sm:right-[-150px] lg:right-[-200px] w-[300px] sm:w-[500px] lg:w-[800px] h-[300px] sm:h-[500px] lg:h-[800px] pointer-events-none opacity-[2] select-none z-0 animate-float-slow"
        style={{ filter: "blur(10px)" }}
      >
        <Image
          src="/icon-codelines.png"
          alt=""
          fill
          sizes="(max-width: 640px) 300px, (max-width: 1024px) 500px, 800px"
          className="object-contain"
          style={{ filter: "blur(10px)" }}
        />
      </div>

      {/* ====== Hero Section ====== */}
      <section className="relative w-full max-w-7xl px-6 md:px-12 lg:px-16 xl:px-20 pt-16 lg:pt-24 pb-12 z-10">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
          {/* Vertical Green Accent Line */}
          <div className="hidden lg:block w-[4px] bg-[#10b172] rounded-full self-stretch" />

          <div className="flex-1 flex flex-col gap-4">
            {/* Mobile/Tablet Accent Line */}
            <div className="block lg:hidden h-[4px] w-16 bg-[#10b172] rounded-full mb-2" />

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[72px] font-bold tracking-tight text-black dark:text-white leading-[1.1] font-[family-name:var(--font-epilogue)] select-none">
              Our Digital
              <br />
              Footprints
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-black dark:text-white font-medium leading-[1.6] font-sans max-w-3xl mt-2 lg:mt-4">
              Deretan solusi digital yang telah kami rakit, uji, dan luncurkan. Setiap proyek
              adalah bentuk dedikasi kami dalam menghadirkan teknologi yang relevan.
            </p>
          </div>
        </div>
      </section>

      {/* ====== Project Showcase Cards (Bento Grid) ====== */}
      <section className="relative w-full max-w-7xl px-6 md:px-12 lg:px-16 xl:px-20 py-8 z-10 flex flex-col gap-16 lg:gap-20">

        {/* --- ROW 1 --- */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
          {/* Large Card (Left) */}
          <div className="flex-[2] flex flex-col gap-5 group">
            <div className="relative w-full aspect-[1125/490] rounded-[20px] border-[5px] sm:border-[8px] lg:border-[10px] border-[#216654] overflow-hidden bg-[#f5f5f7] dark:bg-zinc-800 flex items-center justify-center group-hover:shadow-2xl group-hover:shadow-emerald-900/15 transition-all duration-300">
              <Image
                src={projects[0].image}
                alt={projects[0].name}
                fill
                className="object-cover  group-hover:scale-105 transition-transform duration-700"
              />

            </div>
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-black dark:text-white font-[family-name:var(--font-epilogue)]">{projects[0].name}</h2>
              <p className="text-sm sm:text-base text-black dark:text-white leading-relaxed font-sans max-w-3xl">
                {projects[0].description}
              </p>
              <Link
                href={projects[0].link}
                className="mt-3 flex h-11 lg:h-12 w-fit items-center justify-center rounded-full bg-[#216654] hover:bg-[#1a5446] px-8 text-white font-bold text-sm sm:text-[15px] tracking-wide hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-lg font-sans"
              >
                Selengkapnya
              </Link>
            </div>
          </div>

          {/* Small Card (Right) */}
          <div className="flex-1 flex flex-col gap-5 group">
            <div className="relative w-full aspect-[519/403] rounded-[20px] border-[5px] sm:border-[8px] lg:border-[10px] border-[#216654] overflow-hidden bg-[#f5f5f7] dark:bg-zinc-800 flex items-center justify-center group-hover:shadow-2xl group-hover:shadow-emerald-900/15 transition-all duration-300">
              <Image
                src={projects[1].image}
                alt={projects[1].name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-black dark:text-white font-[family-name:var(--font-epilogue)]">{projects[1].name}</h2>
              <p className="text-sm sm:text-base text-black dark:text-white leading-relaxed font-sans">
                {projects[1].description}
              </p>
              <Link
                href={projects[1].link}
                className="mt-3 flex h-11 lg:h-12 w-fit items-center justify-center rounded-full bg-[#216654] hover:bg-[#1a5446] px-8 text-white font-bold text-sm sm:text-[15px] tracking-wide hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-lg font-sans"
              >
                Selengkapnya
              </Link>
            </div>
          </div>
        </div>

        {/* --- ROW 2 --- */}
        <div className="flex flex-col lg:flex-row-reverse gap-8 lg:gap-10">
          {/* Large Card (Right) */}
          <div className="flex-[2.5] flex flex-col gap-5 group">
            <div className="relative w-full aspect-[1204/572] rounded-[20px] border-[5px] sm:border-[8px] lg:border-[10px] border-[#216654] overflow-hidden bg-[#f5f5f7] dark:bg-zinc-800 flex items-center justify-center group-hover:shadow-2xl group-hover:shadow-emerald-900/15 transition-all duration-300">
              <Image
                src={projects[2].image}
                alt={projects[2].name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-black dark:text-white font-[family-name:var(--font-epilogue)]">{projects[2].name}</h2>
              <p className="text-sm sm:text-base text-black dark:text-white leading-relaxed font-sans max-w-3xl">
                {projects[2].description}
              </p>
              <Link
                href={projects[2].link}
                className="mt-3 flex h-11 lg:h-12 w-fit items-center justify-center rounded-full bg-[#216654] hover:bg-[#1a5446] px-8 text-white font-bold text-sm sm:text-[15px] tracking-wide hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-lg font-sans"
              >
                Selengkapnya
              </Link>
            </div>
          </div>

          {/* Small Portrait Card (Left) */}
          <div className="flex-[1] flex flex-col gap-5 group">
            <div className="relative w-full aspect-[519/403] lg:aspect-[415/619] rounded-[20px] border-[5px] sm:border-[8px] lg:border-[10px] border-[#216654] overflow-hidden bg-[#f5f5f7] dark:bg-zinc-800 flex items-center justify-center group-hover:shadow-2xl group-hover:shadow-emerald-900/15 transition-all duration-300">
              <Image
                src={projects[3].image}
                alt={projects[3].name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-black dark:text-white font-[family-name:var(--font-epilogue)]">{projects[3].name}</h2>
              <p className="text-sm sm:text-base text-black dark:text-white leading-relaxed font-sans">
                {projects[3].description}
              </p>
              <Link
                href={projects[3].link}
                className="mt-3 flex h-11 lg:h-12 w-fit items-center justify-center rounded-full bg-[#216654] hover:bg-[#1a5446] px-8 text-white font-bold text-sm sm:text-[15px] tracking-wide hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-lg font-sans"
              >
                Selengkapnya
              </Link>
            </div>
          </div>
        </div>

      </section>

      {/* ====== Client Voices / Testimonials Section ====== */}
      <section className="relative w-full bg-[#0e271f] dark:bg-emerald-950 mt-12 py-16 lg:py-24 z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 xl:px-20 flex flex-col items-center">

          {/* Section Header */}
          <div className="text-center mb-12 lg:mb-16">
            <p className="text-[#a0aab2] text-xs sm:text-sm font-bold tracking-widest uppercase mb-2">
              TRUST AND RELIABILITY
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-white font-[family-name:var(--font-epilogue)]">
              Client Voices
            </h2>
          </div>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-zinc-900 rounded-[24px] p-8 lg:p-10 flex flex-col gap-6 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Quote Icon SVG */}
                <svg width="48" height="40" viewBox="0 0 48 40" fill="none" xmlns="http://www.w3.org/2000/org/2000/svg" className="text-[#3b4752] dark:text-zinc-400 opacity-80">
                  <path d="M19.14 0H4.26C1.92 0 0 1.92 0 4.26V19.14C0 21.48 1.92 23.4 4.26 23.4H10.64C9.58 29.78 4.26 34.04 4.26 34.04V39.36C4.26 39.36 17.02 34.04 19.14 19.14V0ZM47.86 0H32.98C30.64 0 28.72 1.92 28.72 4.26V19.14C28.72 21.48 30.64 23.4 32.98 23.4H39.36C38.3 29.78 32.98 34.04 32.98 34.04V39.36C32.98 39.36 45.74 34.04 47.86 19.14V0Z" fill="currentColor" />
                </svg>

                <p className="text-sm sm:text-[15px] text-[#2c2c2c] dark:text-zinc-200 leading-relaxed font-sans flex-1">
                  {item.quote}
                </p>

                <div className="flex items-center gap-4 mt-2">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border-2 border-transparent">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <p className="text-[#2c2c2c] dark:text-zinc-200 font-bold text-sm sm:text-[15px] font-[family-name:var(--font-epilogue)]">
                      {item.name}
                    </p>
                    <p className="text-[#6b7280] dark:text-zinc-300 font-medium text-xs sm:text-[13px] font-sans">
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}
