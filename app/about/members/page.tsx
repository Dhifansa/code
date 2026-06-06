import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Anggota Codelines 2026 - Meet The Team",
  description:
    "Anggota Codelines merupakan talenta digital terpilih yang bergerak aktif dalam ekosistem inkubasi teknologi.",
};

// Department/division data matching the Figma design
const departmentsRow1 = [
  {
    id: "it-development",
    title: "IT DEVELOPMENT",
    memberCount: "10 anggota",
    href: "/about/members/it-development",
    photo: "/Nauto.webp",
  },
  {
    id: "it-security",
    title: "IT SECURITY",
    memberCount: "10 anggota",
    href: "/about/members/it-security",
    photo: "/sasuke.jpg",
  },
  {
    id: "it-business",
    title: "IT BUSINESS",
    memberCount: "10 anggota",
    href: "/about/members/it-business",
    photo: "/rectangle181.png",
  },
];

const departmentsRow2 = [
  {
    id: "client-project-internal",
    title: "CLIENT PROJECT INTERNAL",
    memberCount: "10 anggota",
    href: "/about/members/cp-internal",
    photo: "/rectangle181.png",
  },
  {
    id: "client-project-external",
    title: "CLIENT PROJECT EXTERNAL",
    memberCount: "10 anggota",
    href: "/about/members/cp-external",
    photo: "/rectangle181.png",
  },
  {
    id: "public-relation",
    title: "PUBLIC RELATION",
    memberCount: "10 anggota",
    href: "/about/members/public-relation",
    photo: "/rectangle181.png",
  },
];

function DepartmentCard({
  department,
}: {
  department: {
    id: string;
    title: string;
    memberCount: string;
    href: string;
    photo: string;
  };
}) {
  return (
    <div className="flex flex-col items-center group select-none">
      {/* Photo Card with thick green border */}
      <div className="relative w-full aspect-[524/404] max-w-[400px] rounded-[14px] border-[3px] sm:border-[4px] lg:border-[5px] border-[#216654] overflow-hidden bg-[#f5f5f7] dark:bg-zinc-800 group-hover:shadow-2xl group-hover:shadow-emerald-900/15 transition-all duration-300 group-hover:translate-y-[-3px]">
        <Image
          src={department.photo}
          alt={department.title}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 524px"
          className="object-cover"
        />
      </div>

      {/* Department Title */}
      <h3 className="mt-4 lg:mt-5 text-base sm:text-lg lg:text-[20px] xl:text-[22px] font-bold text-black dark:text-white leading-[1.2] text-center font-[family-name:var(--font-epilogue)] tracking-tight">
        {department.title}
      </h3>

      {/* Member Count */}
      <p className="mt-1 text-xs sm:text-sm lg:text-base xl:text-[17px] font-medium text-black dark:text-white/70 leading-[1.3] text-center font-sans">
        {department.memberCount}
      </p>

      {/* Selengkapnya Button */}
      <Link
        href={department.href}
        className="mt-3 lg:mt-4 flex h-10 sm:h-11 lg:h-[46px] items-center justify-center rounded-full bg-[#216654] hover:bg-[#1a5446] px-6 sm:px-8 lg:px-10 text-white font-bold text-xs sm:text-sm lg:text-base xl:text-[17px] tracking-wide hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-emerald-950/15 select-none cursor-pointer font-sans"
      >
        Selengkapnya
      </Link>
    </div>
  );
}

export default function MembersPage() {
  return (
    <main className="flex-1 w-full bg-[#fafcf9] dark:bg-zinc-950 text-[#1a1a1a] dark:text-zinc-100 flex flex-col items-center justify-start overflow-hidden relative selection:bg-emerald-500 selection:text-white min-h-[calc(100vh-176px)]">
      {/* ====== Decorative Blurred Background Logos ====== */}
      <div
        className="absolute top-[15px] left-[-400px] w-[600px] h-[600px] pointer-events-none opacity-[0.15] select-none z-0 animate-float-slow"
        style={{ filter: "blur(40px)" }}
      >
        <Image
          src="/icon-codelines.png"
          alt=""
          fill
          sizes="600px"
          className="object-contain"
          style={{ filter: "blur(40px)" }}
        />
      </div>
      <div
        className="absolute top-[60%] right-[-400px] w-[600px] h-[600px] pointer-events-none opacity-[0.10] select-none z-0 animate-float-slow-reverse"
        style={{ filter: "blur(40px)" }}
      >
        <Image
          src="/icon-codelines.png"
          alt=""
          fill
          sizes="600px"
          className="object-contain rotate-180"
          style={{ filter: "blur(40px)" }}
        />
      </div>

      {/* ====== Hero Title Section ====== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 pt-10 lg:pt-16 pb-2 z-10 flex flex-col items-center text-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold tracking-tight text-[#374151] leading-[1.2] font-[family-name:var(--font-epilogue)] select-none">
          MEET THE CODELINES TEAM 2026
        </h1>
      </section>

      {/* ====== Description Section ====== */}
      <section className="relative w-full max-w-5xl px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 py-6 lg:py-8 z-10 text-center">
        <p className="text-xs sm:text-sm md:text-base lg:text-lg text-black dark:text-white leading-[1.4] font-sans max-w-4xl mx-auto">
          Anggota Codelines merupakan talenta digital terpilih yang bergerak
          aktif dalam ekosistem inkubasi teknologi. Kami berkolaborasi di dalam
          tim multidisiplin yang terstruktur mulai dari perancangan teknis,
          pengamanan sistem, tata kelola bisnis, hingga manajemen relasi mitra
          guna mengeksekusi proyek nyata dengan standar kualitas industri tinggi.
        </p>
      </section>

      {/* ====== Decorative Divider ====== */}
      <div className="relative w-full max-w-4xl px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 z-10 flex justify-center py-4 lg:py-6">
        <div className="w-full max-w-[500px] h-[3px] sm:h-[4px] lg:h-[5px] rounded-full bg-gradient-to-r from-[#216654] via-[#10b172] to-[#216654]" />
      </div>

      {/* ====== "ANGGOTA CODELINES 2026" Heading ====== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 pt-4 lg:pt-8 pb-6 lg:pb-10 z-10 text-center">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[40px] font-bold tracking-tight text-[#374151] leading-[1.2] font-[family-name:var(--font-epilogue)]">
          ANGGOTA CODELINES 2026
        </h2>
      </section>

      {/* ====== Department Cards — Row 1 ====== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 py-4 lg:py-6 z-10">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {departmentsRow1.map((dept) => (
            <DepartmentCard key={dept.id} department={dept} />
          ))}
        </div>
      </section>

      {/* ====== Department Cards — Row 2 ====== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 py-4 lg:py-6 z-10">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {departmentsRow2.map((dept) => (
            <DepartmentCard key={dept.id} department={dept} />
          ))}
        </div>
      </section>

      {/* ====== "Kembali" (Back) Button ====== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-6 py-10 lg:py-14 z-10 flex justify-center">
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
