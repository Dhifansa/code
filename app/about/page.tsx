import React from "react";
import Image from "next/image";

export default function AboutUs() {
  // Achievement/member data
  const achievements = [
    {
      name: "Naruto Uzumaki",
      role: "Jurusan • Angkatan",
      achievement: "Nama Prestasi",
    },
    {
      name: "Naruto Uzumaki",
      role: "Jurusan • Angkatan",
      achievement: "Nama Prestasi",
    },
    {
      name: "Naruto Uzumaki",
      role: "Jurusan • Angkatan",
      achievement: "Nama Prestasi",
    },
    {
      name: "Naruto Uzumaki",
      role: "Jurusan • Angkatan",
      achievement: "Nama Prestasi",
    },
  ];

  // Team role cards data
  const teamRoles = [
    {
      number: "01",
      title: "Pembimbing",
      description:
        "Pemberi arahan strategis dan pengawas kualitas kurikulum agar sesuai standar industri teknologi.",
    },
    {
      number: "02",
      title: "Fungsionaris",
      description:
        "Pengelola operasional, kemitraan, dan eksekutor program kerja lintas divisi (Research, Dev, Security).",
    },
    {
      number: "03",
      title: "Anggota",
      description:
        "Talenta digital yang menjalani inkubasi melalui proyek nyata dan kolaborasi teknologi mutakhir.",
    },
  ];

  return (
    <main className="flex-1 w-full bg-white text-[#1a1a1a] flex flex-col items-center justify-start overflow-hidden relative selection:bg-emerald-500 selection:text-white min-h-[calc(100vh-176px)]">
      {/* ====================================================================== */}
      {/* 1. HERO SECTION: "Apa itu Codelines?" + Logo */}
      {/* ====================================================================== */}
      <section className="relative w-full max-w-7xl px-6 md:px-12 lg:px-16 xl:px-20 pt-12 pb-16 lg:pt-16 lg:pb-20 z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-10 lg:gap-16">
          {/* Left: Heading + Description */}
          <div className="flex-1 flex flex-col gap-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-black tracking-tight text-black leading-[1.15] font-[family-name:var(--font-epilogue)]">
              Apa itu{" "}
              <br className="hidden sm:inline" />
              Codelines?
            </h1>

            <div className="flex flex-col gap-4 max-w-xl">
              <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed font-sans font-medium">
                Codelines adalah inkubator inovasi digital yang berbasis di Universitas Negeri
                Semarang. Lebih dari sekadar UKM teknologi, kami adalah kolektif mahasiswa yang
                berdedikasi untuk menjembatani kesenjangan antara teori akademik dan
                kebutuhan industri. Di sini, kami tidak hanya belajar tentang logika pemrograman,
                tetapi juga cara merancang solusi digital yang berdampak nyata bagi masyarakat.
              </p>
              <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed font-sans font-medium">
                Codelines adalah inkubator inovasi digital yang berbasis di Universitas Negeri
                Semarang. Lebih dari sekadar UKM teknologi, kami adalah kolektif mahasiswa yang
                berdedikasi untuk menjembatani kesenjangan antara teori akademik dan
                kebutuhan industri. Di sini, kami tidak hanya belajar tentang logika pemrograman,
                tetapi juga cara merancang solusi digital yang berdampak nyata bagi masyarakat.
              </p>
            </div>
          </div>

          {/* Right: CODELINES Logo + Brand */}
          <div className="flex flex-col items-center gap-3 shrink-0 lg:mr-4">
            <div className="relative w-[160px] h-[160px] sm:w-[200px] sm:h-[200px] lg:w-[220px] lg:h-[220px] xl:w-[240px] xl:h-[240px]">
              <Image
                src="/icon-codelines.png"
                alt="CODELINES Logo Icon"
                fill
                sizes="(max-width: 640px) 160px, (max-width: 1024px) 200px, 240px"
                priority
                className="object-contain"
              />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black tracking-tight text-black leading-none">
              CODELINES
            </h2>
            <span className="text-sm sm:text-base text-zinc-500 font-medium tracking-wide">
              Unnes IT Association
            </span>
          </div>
        </div>
      </section>

      {/* ====================================================================== */}
      {/* 2. VISION & MISSION SECTION */}
      {/* ====================================================================== */}
      <section className="relative w-full max-w-7xl px-6 md:px-12 lg:px-16 xl:px-20 py-10 lg:py-14 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Our Vision Card */}
          <div className="rounded-[16px] border border-zinc-200/60 bg-white shadow-md overflow-hidden group hover:shadow-xl hover:border-zinc-300/80 transition-all duration-300">
            {/* Green header bar with accents */}
            <div className="h-[52px] bg-[#216654] flex items-center px-6 gap-3">
              <div className="w-8 h-3 rounded-[4px] bg-[#53a06b]" />
              <div className="w-8 h-3 rounded-[4px] bg-[#53a06b]/60" />
            </div>
            {/* Card body */}
            <div className="p-6 sm:p-8 flex flex-col gap-3">
              <h3 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                Our Vision
              </h3>
              <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed font-sans font-medium">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                sed do eiusmod tempor incididunt ut labore et dolore
                magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation ullamco laboris nisi ut aliquip ex ea commodo
                consequat.
              </p>
            </div>
          </div>

          {/* Our Mission Card */}
          <div className="rounded-[16px] border border-zinc-200/60 bg-white shadow-md overflow-hidden group hover:shadow-xl hover:border-zinc-300/80 transition-all duration-300">
            {/* Green header bar with accents */}
            <div className="h-[52px] bg-[#216654] flex items-center px-6 gap-3">
              <div className="w-8 h-3 rounded-[4px] bg-[#53a06b]" />
              <div className="w-8 h-3 rounded-[4px] bg-[#53a06b]/60" />
            </div>
            {/* Card body */}
            <div className="p-6 sm:p-8 flex flex-col gap-3">
              <h3 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                Our Mission
              </h3>
              <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed font-sans font-medium">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                sed do eiusmod tempor incididunt ut labore et dolore
                magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation ullamco laboris nisi ut aliquip ex ea commodo
                consequat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================== */}
      {/* 3. ACHIEVEMENTS SECTION */}
      {/* ====================================================================== */}
      <section className="relative w-full max-w-7xl px-6 md:px-12 lg:px-16 xl:px-20 py-10 lg:py-14 z-10 flex flex-col items-center">
        <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-black tracking-tight text-black leading-tight mb-10 lg:mb-14 text-center">
          Achievements
        </h2>

        {/* Achievement Profile Cards Grid */}
        <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {achievements.map((member, idx) => (
            <div
              key={`achievement-${idx}`}
              className="flex flex-col items-center gap-3 group select-none"
            >
              {/* Profile Image Placeholder */}
              <div className="w-full aspect-square max-w-[200px] rounded-[16px] border-[2.5px] border-[#216654] bg-[#f5f5f7] flex items-center justify-center overflow-hidden group-hover:border-[#53a06b] group-hover:shadow-lg transition-all duration-300 relative">
                {/* Placeholder checkered pattern */}
                <div className="absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage: `linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)`,
                    backgroundSize: '20px 20px',
                    backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
                  }}
                />
                <span className="text-[10px] font-bold tracking-[0.15em] text-zinc-400/60 uppercase select-none">
                  PHOTO
                </span>
              </div>

              {/* Member Info */}
              <div className="flex flex-col items-center gap-0.5 text-center">
                <span className="text-sm sm:text-[15px] font-bold text-black leading-snug">
                  {member.name}
                </span>
                <span className="text-[11px] sm:text-xs text-zinc-500 font-medium">
                  {member.role}
                </span>
                <span className="text-[11px] sm:text-xs text-zinc-400 font-medium italic">
                  {member.achievement}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Selengkapnya Button */}
        <button className="mt-10 lg:mt-14 flex h-10 sm:h-11 items-center justify-center rounded-[10px] bg-[#216654] hover:bg-[#194d3e] px-7 sm:px-9 text-white font-semibold text-sm tracking-wide hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-md shadow-emerald-900/10 select-none cursor-pointer">
          Selengkapnya
        </button>
      </section>

      {/* ====================================================================== */}
      {/* 4. MEET THE CODELINES TEAM 2026 SECTION */}
      {/* ====================================================================== */}
      <section className="relative w-full max-w-7xl px-6 md:px-12 lg:px-16 xl:px-20 py-10 lg:py-16 z-10 flex flex-col items-center">
        <div className="w-full rounded-[20px] border border-zinc-200/80 bg-white shadow-lg p-6 sm:p-10 lg:p-12 flex flex-col items-center gap-8 lg:gap-10">
          {/* Section Title */}
          <h2 className="text-xl sm:text-2xl lg:text-[28px] font-black tracking-tight text-black leading-tight text-center uppercase">
            Meet The Codelines Team 2026
          </h2>

          {/* Team Role Cards Grid */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-6">
            {teamRoles.map((role) => (
              <div
                key={role.number}
                className="flex flex-col gap-3 sm:gap-4 p-6 sm:p-7 rounded-[16px] border border-[#216654]/20 bg-white hover:border-[#216654]/40 hover:shadow-lg transition-all duration-300 group"
              >
                {/* Large Number */}
                <span className="text-4xl sm:text-5xl lg:text-[56px] font-black text-[#216654] leading-none tracking-tight font-[family-name:var(--font-epilogue)]">
                  {role.number}
                </span>

                {/* Role Title */}
                <h3 className="text-lg sm:text-xl font-extrabold text-black tracking-tight leading-snug">
                  {role.title}
                </h3>

                {/* Role Description */}
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-sans font-medium flex-1">
                  {role.description}
                </p>

                {/* Selengkapnya Button */}
                <button className="mt-2 self-start flex h-9 items-center justify-center rounded-[8px] bg-[#53a06b] hover:bg-[#43905b] px-5 text-white font-semibold text-xs sm:text-[13px] tracking-wide hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-sm select-none cursor-pointer">
                  Selengkapnya
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom spacing before footer */}
      <div className="h-4 lg:h-8" />
    </main>
  );
}
