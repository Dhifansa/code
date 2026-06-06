import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CLIMB - Codelines Achievement Monthly Board",
  description:
    "Apresiasi tinggi bagi para talenta digital Codelines yang terus berinovasi dan mengukir prestasi di berbagai kompetisi teknologi.",
};

// ✏️ Edit each member's name, department, achievement, and photo below
// Place your photos in: public/members/  (e.g. public/members/climb-1.png)
const achievementMembers = [
  { id: 1, name: "no name", department: "jurusan + angkatan", achievement: "prestasi", photo: "/members/climb-1.png" },
  { id: 2, name: "no name", department: "jurusan + angkatan", achievement: "prestasi", photo: "/members/climb-2.png" },
  { id: 3, name: "no name", department: "jurusan + angkatan", achievement: "prestasi", photo: "/members/climb-3.png" },
  { id: 4, name: "no name", department: "jurusan + angkatan", achievement: "prestasi", photo: "/members/climb-4.png" },
  { id: 5, name: "no name", department: "jurusan + angkatan", achievement: "prestasi", photo: "/members/climb-5.png" },
  { id: 6, name: "no name", department: "jurusan + angkatan", achievement: "prestasi", photo: "/members/climb-6.png" },
  { id: 7, name: "no name", department: "jurusan + angkatan", achievement: "prestasi", photo: "/members/climb-7.png" },
  { id: 8, name: "no name", department: "jurusan + angkatan", achievement: "prestasi", photo: "/members/climb-8.png" },
  { id: 9, name: "no name", department: "jurusan + angkatan", achievement: "prestasi", photo: "/members/climb-9.png" },
  { id: 10, name: "no name", department: "jurusan + angkatan", achievement: "prestasi", photo: "/members/climb-10.png" },
  { id: 11, name: "no name", department: "jurusan + angkatan", achievement: "prestasi", photo: "/members/climb-11.png" },
  { id: 12, name: "no name", department: "jurusan + angkatan", achievement: "prestasi", photo: "/members/climb-12.png" },
  { id: 13, name: "no name", department: "jurusan + angkatan", achievement: "prestasi", photo: "/members/climb-13.png" },
  { id: 14, name: "no name", department: "jurusan + angkatan", achievement: "prestasi", photo: "/members/climb-14.png" },
  { id: 15, name: "no name", department: "jurusan + angkatan", achievement: "prestasi", photo: "/members/climb-15.png" },
  { id: 16, name: "no name", department: "jurusan + angkatan", achievement: "prestasi", photo: "/members/climb-16.png" },
];

export default function ClimbPage() {
  // Split members into rows of 4
  const rows = [];
  for (let i = 0; i < achievementMembers.length; i += 4) {
    rows.push(achievementMembers.slice(i, i + 4));
  }

  return (
    <main className="flex-1 w-full bg-[#fafcf9] dark:bg-zinc-950 text-[#1a1a1a] dark:text-zinc-100 flex flex-col items-center justify-start overflow-hidden relative selection:bg-emerald-500 selection:text-white min-h-[calc(100vh-176px)]">
      {/* ====== Decorative Blurred Background Logos ====== */}
      <div
        className="absolute top-[400px] lg:top-[230px] left-[-150px] sm:left-[-250px] lg:left-[-400px] w-[350px] sm:w-[600px] lg:w-[900px] h-[350px] sm:h-[600px] lg:h-[900px] pointer-events-none opacity-[2] select-none z-0 animate-float-slow"
        style={{ filter: "blur(10px)" }}
      >
        <Image
          src="/icon-codelines.png"
          alt=""
          fill
          sizes="(max-width: 640px) 350px, (max-width: 1024px) 600px, 900px"
          className="object-contain"
          style={{ filter: "blur(10px)" }}
        />
      </div>
      <div
        className="absolute top-[70%] right-[-100px] sm:right-[-150px] lg:right-[-250px] w-[350px] sm:w-[600px] lg:w-[900px] h-[350px] sm:h-[600px] lg:h-[900px] pointer-events-none opacity-[2] select-none z-0 animate-float-slow-reverse"
        style={{ filter: "blur(10px)" }}
      >
        <Image
          src="/icon-codelines.png"
          alt=""
          fill
          sizes="(max-width: 640px) 350px, (max-width: 1024px) 600px, 900px"
          className="object-contain rotate-180"
          style={{ filter: "blur(10px)" }}
        />
      </div>

      {/* ====== Hero Title Section ====== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 pt-10 lg:pt-16 pb-2 z-10 flex flex-col items-center text-center">
        {/* Large "CLIMB" Title */}
        <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[128px] font-bold tracking-tight text-[#2c2c2c] dark:text-zinc-200 leading-[1.2] font-[family-name:var(--font-epilogue)] select-none">
          CLIMB
        </h1>

        {/* Subtitle */}
        <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-[#2c2c2c] dark:text-zinc-200 leading-[1.2] mt-2 lg:mt-4 font-[family-name:var(--font-epilogue)]">
          Codelines Achievement Monthly Board
        </p>
      </section>

      {/* ====== Description Section ====== */}
      <section className="relative w-full max-w-5xl px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 py-6 lg:py-8 z-10 text-center">
        <p className="text-base sm:text-lg md:text-xl lg:text-[22px] text-[#2c2c2c] dark:text-zinc-200 leading-[1.4] font-sans max-w-4xl mx-auto">
          Apresiasi tinggi bagi para talenta digital Codelines yang terus
          berinovasi dan mengukir prestasi. Halaman ini mendedikasikan ruang bagi
          kerja keras, dedikasi, serta pencapaian luar biasa anggota kami dalam
          mengharumkan nama organisasi di berbagai kompetisi teknologi tingkat
          nasional maupun internasional.
        </p>
      </section>

      {/* ====== "PRESTASI TEMAN CODELINES" Heading ====== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 pt-6 lg:pt-10 pb-4 z-10 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-bold tracking-tight text-[#2c2c2c] dark:text-zinc-200 leading-[1.2] font-[family-name:var(--font-epilogue)]">
          PRESTASI TEMAN CODELINES
        </h2>
      </section>

      {/* ====== Achievement Cards Grid ====== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 py-4 lg:py-6 z-10 flex flex-col gap-10 lg:gap-14">
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-5"
          >
            {row.map((member) => (
              <div
                key={member.id}
                className="flex flex-col items-center group select-none"
              >
                {/* Photo Card with thick green border */}
                <div className="relative w-full aspect-square max-w-[399px] rounded-[20px] border-[6px] sm:border-[8px] lg:border-[10px] border-[#216654] overflow-hidden bg-[#f5f5f7] dark:bg-zinc-800 group-hover:shadow-2xl group-hover:shadow-emerald-900/15 transition-all duration-300 group-hover:translate-y-[-3px]">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 399px"
                    className="object-cover"
                  />
                </div>

                {/* Member Info */}
                <div className="text-center mt-3 lg:mt-4 flex flex-col gap-0.5 lg:gap-1">
                  <p className="font-bold text-lg sm:text-xl lg:text-[24px] text-black dark:text-white leading-[1.3] font-[family-name:var(--font-epilogue)]">
                    {member.name}
                  </p>
                  <p className="font-medium text-sm sm:text-base lg:text-[17px] text-black dark:text-white leading-[1.3] font-sans">
                    {member.department}
                  </p>
                  <p className="font-bold text-lg sm:text-xl lg:text-[24px] text-black dark:text-white leading-[1.3] font-[family-name:var(--font-epilogue)]">
                    {member.achievement}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </section>

      {/* ====== "Kembali" (Back) Button ====== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-6 py-10 lg:py-14 z-10 flex justify-center">
        <Link
          href="/about"
          className="flex h-14 sm:h-16 lg:h-[68px] items-center justify-center rounded-full bg-[#216654] hover:bg-[#1a5446] px-12 sm:px-16 lg:px-20 text-white font-bold text-lg sm:text-xl lg:text-[22px] tracking-wide hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-emerald-950/15 select-none cursor-pointer font-sans"
        >
          Kembali
        </Link>
      </section>

      {/* Bottom spacing before footer */}
      <div className="h-4 lg:h-8" />
    </main>
  );
}
