import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function AboutUs() {
  // ✏️ Edit each member's name, department, achievement, and photo below
  // Place your photos in: public/members/  (e.g. public/members/achieve-1.png)
  const achievements = [
    {
      name: "Naruto Uzumaki",
      department: "Jurusan + Angkatan",
      achievement: "Nama Prestasi",
      photo: "/Narutos_Sage_Mode.webp",
    },
    {
      name: "Sasuke Uciha",
      department: "Jurusan + Angkatan",
      achievement: "Nama Prestasi",
      photo: "/sasuke.jpg",
    },
    {
      name: "Naruto Uzumaki",
      department: "Jurusan + Angkatan",
      achievement: "Nama Prestasi",
      photo: "/members/achieve-3.png",
    },
    {
      name: "Naruto Uzumaki",
      department: "Jurusan + Angkatan",
      achievement: "Nama Prestasi",
      photo: "/members/achieve-4.png",
    },
  ];

  // Team role cards data from Figma
  const teamRoles = [
    {
      number: "01",
      title: "Pembimbing",
      description:
        "Pemberi arahan strategis dan pengawas kualitas kurikulum agar sesuai standar industri teknologi. ",
      href: "/about/advisors",
    },
    {
      number: "02",
      title: "Fungsionaris ",
      description:
        "Pengelola operasional, kemitraan, dan eksekutor program kerja lintas divisi (Research, Dev, Security).",
      href: "/about/core-team",
    },
    {
      number: "03",
      title: "Anggota",
      description:
        "Talenta digital yang menjalani inkubasi melalui proyek nyata dan kolaborasi teknologi mutakhir.",
      href: "/about/members",
    },
  ];

  return (
    <main className="flex-1 w-full bg-[#fafcf9] dark:bg-zinc-950 text-[#1a1a1a] dark:text-zinc-100 flex flex-col items-center justify-start overflow-hidden relative selection:bg-emerald-500 selection:text-white min-h-[calc(100vh-176px)]">
      {/* ====================================================================== */}
      {/* 1. HERO SECTION: "About Codelines" + Hero Image + Tilted Photos */}
      {/* ====================================================================== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 pt-8 pb-6 lg:pt-12 lg:pb-8 z-10">
        {/* Hero Background Image with Dark Overlay */}
        <div className="flex justify-center w-full mb-8 lg:mb-6">
          <div
            className="w-full max-w-[1605px] rounded-[32px] sm:rounded-[48px] lg:rounded-[80px]"
            style={{
              aspectRatio: "1605 / 481",
              background: "linear-gradient(0deg, rgba(0, 0, 0, 0.23) 0%, rgba(0, 0, 0, 0.23) 100%), url('/members/bg1.png') center / cover no-repeat",
            }}
          />
        </div>

        {/* Content Grid: Left Text + Right Tilted Photos */}
        <div className="flex flex-col lg:flex-row items-start lg:items-start gap-8 lg:gap-12 relative w-full">
          {/* Left: Heading + Description */}
          <div className="flex-1 flex flex-col gap-4 lg:gap-5 w-full mt-6 sm:mt-8 lg:mt-0">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[56px] font-black tracking-tight text-[#2c2c2c] dark:text-zinc-200 leading-[1.2] pr-32 sm:pr-40 lg:pr-0 font-[family-name:var(--font-epilogue)]">
              About{" "}
              <span className="bg-gradient-to-r from-[#0c584a] from-[28%] to-[#01c853] bg-clip-text text-transparent">
                Codelines
              </span>
            </h1>

            <p className="text-sm sm:text-[15px] lg:text-base xl:text-lg text-[#2c2c2c] dark:text-zinc-200 leading-relaxed font-sans max-w-2xl">
              Codelines adalah inkubator inovasi digital yang berbasis di Universitas Negeri Semarang. Lebih dari sekadar UKM teknologi, kami adalah kolektif mahasiswa yang berdedikasi untuk menjembatani kesenjangan antara teori akademik dan kebutuhan industri. Di sini, kami tidak hanya belajar tentang logika pemrograman, tetapi juga cara merancang solusi digital yang berdampak nyata bagi masyarakat.
            </p>
            <p className="text-sm sm:text-[15px] lg:text-base xl:text-lg text-[#2c2c2c] dark:text-zinc-200 leading-relaxed font-sans max-w-2xl">
              Sebagai bagian dari UKM RIPTEK UNNES yang telah bergerak selama 6 tahun , Codelines tumbuh dengan kultur kerja kolaboratif yang kuat dan disiplin teknis tinggi. Melalui ekosistem ini, kami berkomitmen untuk menjadi mitra teknologi yang adaptif, solutif, dan berkelanjutan dalam menghasilkan produk digital berkualitas tinggi serta berorientasi pada solusi konkret.
            </p>
          </div>

          {/* Right: Tilted Photo Cards */}
          <div className="flex absolute right-0 -top-24 sm:-top-28 lg:relative lg:right-auto lg:top-auto items-center justify-center gap-4 shrink-0 h-[140px] w-[160px] sm:h-[180px] sm:w-[200px] lg:h-[220px] lg:w-[260px] lg:-mt-24 xl:-mt-32 z-20 pointer-events-none lg:pointer-events-auto">
            {/* Photo 1 - Tilted left */}
            <div className="absolute left-0 bottom-0 flex items-center justify-center">
              <div className="rotate-[-11deg] w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] lg:w-[140px] lg:h-[140px] xl:w-[155px] xl:h-[155px] rounded-[16px] lg:rounded-[28px] overflow-hidden shadow-[-6px_4px_4px_0px_rgba(0,0,0,0.45)] relative pointer-events-auto">
                <Image
                  src="/rectangle209.png"
                  alt="Codelines activity photo 1"
                  fill
                  sizes="(max-width: 1024px) 100px, 155px"
                  className="object-cover"
                />
              </div>
            </div>
            {/* Photo 2 - Tilted right */}
            <div className="absolute right-0 top-12 sm:top-16 lg:top-32 flex items-center justify-center">
              <div className="rotate-[21deg] w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] lg:w-[140px] lg:h-[140px] xl:w-[155px] xl:h-[155px] rounded-[16px] lg:rounded-[28px] overflow-hidden shadow-[-6px_4px_4px_0px_rgba(0,0,0,0.45)] relative pointer-events-auto">
                <Image
                  src="/rectangle210.png"
                  alt="Codelines activity photo 2"
                  fill
                  sizes="(max-width: 1024px) 100px, 155px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================== */}
      {/* 2. VISION & MISSION SECTION */}
      {/* ====================================================================== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 py-8 lg:py-10 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {/* Our Vision Card */}
          <div className="rounded-[20px] sm:rounded-[28px] lg:rounded-[36px] border-[3px] sm:border-[3.5px] border-[#216653] bg-white dark:bg-zinc-900 overflow-hidden group hover:shadow-xl transition-all duration-300">
            {/* Green pill accent */}
            <div className="px-5 sm:px-6 lg:px-8 pt-5 sm:pt-6 lg:pt-7">
              <div className="h-[32px] sm:h-[38px] lg:h-[44px] w-[100px] sm:w-[120px] lg:w-[140px] bg-[#216653] rounded-full" />
            </div>
            {/* Card body */}
            <div className="p-5 sm:p-6 lg:p-8 flex flex-col gap-3 lg:gap-4">
              <h3 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#2c2c2c] dark:text-zinc-200 tracking-tight leading-[1.2] font-[family-name:var(--font-epilogue)]">
                Our Vision
              </h3>
              <p className="text-sm sm:text-[15px] text-[#2c2c2c] dark:text-zinc-200 leading-relaxed font-sans">
                Menjadi pusat inkubator inovasi digital mahasiswa terkemuka yang adaptif dan solutif di lingkungan pendidikan tinggi, guna melahirkan talenta digital unggulan yang kompeten serta mampu menghasilkan produk teknologi berkualitas standar industri.
              </p>
            </div>
          </div>

          {/* Our Mission Card */}
          <div className="rounded-[20px] sm:rounded-[28px] lg:rounded-[36px] border-[3px] sm:border-[3.5px] border-[#216653] bg-white dark:bg-zinc-900 overflow-hidden group hover:shadow-xl transition-all duration-300">
            {/* Green pill accent */}
            <div className="px-5 sm:px-6 lg:px-8 pt-5 sm:pt-6 lg:pt-7">
              <div className="h-[32px] sm:h-[38px] lg:h-[44px] w-[100px] sm:w-[120px] lg:w-[140px] bg-[#216653] rounded-full" />
            </div>
            {/* Card body */}
            <div className="p-5 sm:p-6 lg:p-8 flex flex-col gap-3 lg:gap-4">
              <h3 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#2c2c2c] dark:text-zinc-200 tracking-tight leading-[1.2] font-[family-name:var(--font-epilogue)]">
                Our Mission
              </h3>
              <p className="text-sm sm:text-[15px] text-[#2c2c2c] dark:text-zinc-200 leading-relaxed font-sans">
                Memperkuat keterampilan praktis mahasiswa melalui pelatihan standar industri, serta mengembangkan proyek digital yang inovatif dan kolaboratif bersama mitra guna menghadirkan solusi nyata bagi masyarakat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================== */}
      {/* 3. ACHIEVEMENTS SECTION */}
      {/* ====================================================================== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 py-8 lg:py-10 z-10 flex flex-col items-center">
        <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-tight text-[#2c2c2c] dark:text-zinc-200 leading-[1.2] mb-8 lg:mb-10 text-center font-[family-name:var(--font-epilogue)]">
          Achievements
        </h2>

        {/* Achievement Profile Cards Grid */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {achievements.map((member, index) => (
            <div
              key={index}
              className="flex flex-col items-center group select-none"
            >
              {/* Gradient background card */}
              <div className="relative w-full rounded-[14px] bg-gradient-to-b from-[#0b4b33] to-[#53a06b] p-3 sm:p-4 pb-5 sm:pb-6 flex flex-col items-center gap-3 group-hover:shadow-xl transition-all duration-300 group-hover:translate-y-[-2px]">
                {/* Photo frame with border */}
                <div className="relative w-full max-w-[180px] aspect-square rounded-[14px] border-[4px] sm:border-[5px] border-[#216654] overflow-hidden bg-[#f5f5f7] dark:bg-zinc-800">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 40vw, (max-width: 1024px) 25vw, 180px"
                    className="object-cover"
                  />
                </div>

                {/* Member info text */}
                <div className="text-center flex flex-col gap-0.5">
                  <p className="font-medium text-sm sm:text-[15px] text-white leading-[1.3] font-sans">
                    {member.name}
                  </p>
                  <p className="font-medium text-xs sm:text-[13px] text-white/90 leading-[1.3] font-sans">
                    {member.department}
                  </p>
                  <p className="font-medium text-xs sm:text-[13px] text-white/90 leading-[1.3] font-sans">
                    {member.achievement}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* MORE Button */}
        <Link
          href="/about/climb"
          className="mt-8 lg:mt-10 flex h-10 sm:h-11 items-center justify-center rounded-full bg-[#10b172] hover:bg-[#0ea066] px-8 sm:px-10 text-white font-bold text-sm sm:text-[15px] tracking-wide hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-lg select-none cursor-pointer font-sans"
        >
          MORE
        </Link>
      </section>

      {/* ====================================================================== */}
      {/* 4. MEET THE CODELINES TEAM 2026 SECTION */}
      {/* ====================================================================== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 py-8 lg:py-12 z-10 flex flex-col items-center">
        {/* Section Title */}
        <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-[36px] font-bold tracking-tight text-[#2c2c2c] dark:text-zinc-200 leading-[1.2] text-center mb-6 lg:mb-8 font-[family-name:var(--font-epilogue)]">
          MEET THE CODELINES TEAM 2026
        </h2>

        {/* Team Role Cards Grid */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-5">
          {teamRoles.map((role) => (
            <div
              key={role.number}
              className="flex flex-col gap-3 sm:gap-4 p-5 sm:p-6 lg:p-7 rounded-[16px] sm:rounded-[20px] lg:rounded-[24px] overflow-hidden group hover:shadow-2xl transition-all duration-300 hover:translate-y-[-3px] relative min-h-[280px] sm:min-h-[340px] lg:min-h-[420px]"
              style={{
                backgroundImage:
                  "linear-gradient(151deg, rgb(6, 38, 32) 34%, rgb(10, 118, 92) 96%)",
              }}
            >
              {/* Large Number */}
              <span className="text-4xl sm:text-5xl lg:text-6xl xl:text-[72px] font-medium text-[#fff6f6] leading-none tracking-tight font-[family-name:var(--font-epilogue)]">
                {role.number}
              </span>

              {/* Role Title */}
              <h3 className="text-lg sm:text-xl lg:text-2xl font-medium text-white tracking-tight leading-[1.2] font-sans">
                {role.title}
              </h3>

              {/* Role Description */}
              <p className="text-xs sm:text-sm lg:text-[15px] text-white/90 leading-relaxed font-sans flex-1">
                {role.description}
              </p>

              {/* See More Button */}
              <Link href={role.href} className="self-center flex h-10 sm:h-11 lg:h-12 items-center justify-center rounded-full bg-white dark:bg-zinc-900 px-6 sm:px-8 lg:px-10 text-[#0b4b33] dark:text-emerald-400 font-bold text-xs sm:text-sm tracking-wide hover:bg-white/90 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-md select-none cursor-pointer font-sans mt-auto">
                See More...
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom spacing before footer */}
      <div className="h-4 lg:h-8" />
    </main>
  );
}
