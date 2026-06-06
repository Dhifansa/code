import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IT Development - Codelines 2026",
  description:
    "Divisi IT Development Codelines bertanggung jawab dalam perancangan, pengembangan, dan pemeliharaan produk digital berbasis teknologi modern.",
};

// ✏️ Edit each member's name, role, and photo below
// Place your photos in: public/members/  (e.g. public/members/it-dev-1.png)
const itDevMembers = [
  { id: 1, name: "no name", role: "Jabatan", photo: "/Nauto.webp" },
  { id: 2, name: "no name", role: "Jabatan", photo: "/members/it-dev-2.png" },
  { id: 3, name: "no name", role: "Jabatan", photo: "/members/it-dev-3.png" },
  { id: 4, name: "no name", role: "Jabatan", photo: "/members/it-dev-4.png" },
  { id: 5, name: "no name", role: "Jabatan", photo: "/members/it-dev-5.png" },
  { id: 6, name: "no name", role: "Jabatan", photo: "/members/it-dev-6.png" },
  { id: 7, name: "no name", role: "Jabatan", photo: "/members/it-dev-7.png" },
  { id: 8, name: "no name", role: "Jabatan", photo: "/members/it-dev-8.png" },
  { id: 9, name: "no name", role: "Jabatan", photo: "/members/it-dev-9.png" },
  { id: 10, name: "no name", role: "Jabatan", photo: "/members/it-dev-10.png" },
  { id: 11, name: "no name", role: "Jabatan", photo: "/members/it-dev-11.png" },
  { id: 12, name: "no name", role: "Jabatan", photo: "/members/it-dev-12.png" },
  { id: 13, name: "no name", role: "Jabatan", photo: "/members/it-dev-13.png" },
  { id: 14, name: "no name", role: "Jabatan", photo: "/members/it-dev-14.png" },
  { id: 15, name: "no name", role: "Jabatan", photo: "/members/it-dev-15.png" },
  { id: 16, name: "no name", role: "Jabatan", photo: "/members/it-dev-16.png" },
];

export default function ItDevelopmentPage() {
  // Split members into rows of 4
  const rows = [];
  for (let i = 0; i < itDevMembers.length; i += 4) {
    rows.push(itDevMembers.slice(i, i + 4));
  }

  return (
    <main className="flex-1 w-full bg-[#fafcf9] dark:bg-zinc-950 text-[#1a1a1a] dark:text-zinc-100 flex flex-col items-center justify-start overflow-hidden relative selection:bg-emerald-500 selection:text-white min-h-[calc(100vh-176px)]">
      {/* ====== Decorative Blurred Background Logos ====== */}
      <div
        className="absolute top-[15px] left-[-400px] w-[600px] h-[600px] pointer-events-none opacity-[0.15] select-none z-0 animate-float-slow"
        style={{ filter: "blur(10px)" }}
      >
        <Image
          src="/icon-codelines.png"
          alt=""
          fill
          sizes="600px"
          className="object-contain"
          style={{ filter: "blur(10px)" }}
        />
      </div>
      <div
        className="absolute top-[50%] right-[-400px] w-[600px] h-[600px] pointer-events-none opacity-[0.10] select-none z-0 animate-float-slow-reverse"
        style={{ filter: "blur(10px)" }}
      >
        <Image
          src="/icon-codelines.png"
          alt=""
          fill
          sizes="600px"
          className="object-contain rotate-180"
          style={{ filter: "blur(10px)" }}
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
          Divisi IT Development Codelines bertanggung jawab dalam perancangan,
          pengembangan, dan pemeliharaan produk digital berbasis teknologi
          modern. Kami merancang arsitektur sistem yang skalabel, membangun
          aplikasi web dan mobile, serta mengimplementasikan solusi perangkat
          lunak yang efisien guna menjawab kebutuhan nyata di lingkungan kampus
          maupun mitra eksternal.
        </p>
      </section>

      {/* ====== Decorative Divider ====== */}
      <div className="relative w-full max-w-4xl px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 z-10 flex justify-center py-4 lg:py-6">
        <div className="w-full max-w-[500px] h-[3px] sm:h-[4px] lg:h-[5px] rounded-full bg-gradient-to-r from-[#216654] via-[#10b172] to-[#216654]" />
      </div>

      {/* ====== Section Heading ====== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 pt-4 lg:pt-8 pb-6 lg:pb-10 z-10 text-center">
        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-[36px] font-bold tracking-tight text-[#374151] leading-[1.2] font-[family-name:var(--font-epilogue)]">
          ANGGOTA IT DEVELOPMENT
          <br />
          CODELINES 2026
        </h2>
      </section>

      {/* ====== Member Cards Grid ====== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 py-4 lg:py-6 z-10 flex flex-col gap-6 lg:gap-8">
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
                <div className="relative w-full aspect-square max-w-[280px] rounded-[14px] border-[3px] sm:border-[4px] lg:border-[5px] border-[#216654] overflow-hidden bg-[#f5f5f7] dark:bg-zinc-800 group-hover:shadow-2xl group-hover:shadow-emerald-900/15 transition-all duration-300 group-hover:translate-y-[-3px]">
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
                  <p className="font-bold text-sm sm:text-base lg:text-[17px] text-black dark:text-white leading-[1.3] font-[family-name:var(--font-epilogue)]">
                    {member.name}
                  </p>
                  <p className="font-medium text-xs sm:text-sm lg:text-[14px] text-black dark:text-white/70 leading-[1.3] font-sans">
                    {member.role}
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
          href="/about/members"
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
