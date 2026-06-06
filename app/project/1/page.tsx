import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Project 1 - Codelines 2026",
  description: "Detail proyek pertama dari Codelines 2026.",
};

export default function Project1Page() {
  return (
    <main className="flex-1 w-full bg-[#fafcf9] dark:bg-zinc-950 text-[#1a1a1a] dark:text-zinc-100 flex flex-col items-center justify-start overflow-hidden relative selection:bg-emerald-500 selection:text-white min-h-[calc(100vh-176px)]">
      {/* ====== Hero Banner Section ====== */}
      <section className="relative w-full px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 pt-6 lg:pt-10">
        <div className="w-full max-w-7xl mx-auto rounded-[20px] bg-gradient-to-b from-[#0d4c34] to-[#529e6b] px-6 sm:px-10 md:px-16 lg:px-20 py-12 sm:py-16 lg:py-20 flex flex-col items-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] xl:text-[64px] font-black italic tracking-tight text-white leading-[1.15] font-[family-name:var(--font-epilogue)] select-none">
            Our Project
          </h1>
          <p className="mt-6 lg:mt-8 text-sm sm:text-base lg:text-lg text-white/90 leading-[1.5] font-sans max-w-5xl">
            Lorem ipsum dolor sit amet consectetur. Lacus tincidunt nunc id
            dignissim felis arcu. Porttitor a pharetra duis massa odio est nibh.
            Eu quis aliquet maecenas suspendisse at semper sed quis. Sagittis
            consectetur dolor dignissim a etiam blandit. Feugiat at pretium quis
            congue in tortor feugiat cras. Turpis nisl non nec adipiscing id. Ac
            mauris lacinia neque blandit tortor sagittis in. Sed vestibulum nisl
            nec nec donec tellus in ut.
          </p>
        </div>
      </section>

      {/* ====== Main Content Section ====== */}
      <section className="relative w-full max-w-7xl px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 py-10 lg:py-16 z-10">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">
          {/* ---- Left Column: Title + Description ---- */}
          <div className="flex-1 flex flex-col gap-6 lg:gap-8">
            {/* Project Title */}
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] xl:text-[64px] font-black tracking-tight text-black dark:text-white leading-[1.15] font-[family-name:var(--font-epilogue)] select-none">
                Judul<br />Project Disini
              </h2>
              {/* Green Decorative Divider */}
              <div className="mt-4 lg:mt-6 w-full max-w-[500px] h-[3px] sm:h-[4px] lg:h-[5px] rounded-full bg-gradient-to-r from-[#10b172] to-[#216654]" />
            </div>

            {/* Description Card with Border */}
            <div className="rounded-[20px] sm:rounded-[30px] lg:rounded-[40px] border-[3px] sm:border-[4px] lg:border-[5px] border-[#216654] p-6 sm:p-8 lg:p-10">
              <p className="text-sm sm:text-base lg:text-lg text-black dark:text-white leading-[1.6] font-sans">
                Lorem ipsum dolor sit amet consectetur. Lacus tincidunt nunc id dignissim felis arcu. Porttitor a pharetra duis massa odio est nibh. Eu quis aliquet maecenas suspendisse at semper sed quis. Sagittis consectetur dolor dignissim a etiam blandit. Feugiat at pretium quis congue in tortor feugiat cras. Turpis nisl non nec adipiscing id. Ac mauris lacinia neque blandit tortor sagittis in. Sed vestibulum nisl nec nec donec tellus in ut.
              </p>
              <p className="mt-4 text-sm sm:text-base lg:text-lg text-black dark:text-white leading-[1.6] font-sans">
                Lorem ipsum dolor sit amet consectetur. Lacus tincidunt nunc id dignissim felis arcu. Porttitor a pharetra duis massa odio est nibh. Eu quis aliquet maecenas suspendisse at semper sed quis. Sagittis consectetur dolor dignissim a etiam blandit. Feugiat at pretium quis congue in tortor feugiat cras. Turpis nisl non nec adipiscing id. Ac mauris lacinia neque blandit tortor sagittis in. Sed vestibulum nisl nec nec donec tellus in ut.
              </p>
              <p className="mt-4 text-sm sm:text-base lg:text-lg text-black dark:text-white leading-[1.6] font-sans">
                Lorem ipsum dolor sit amet consectetur. Lacus tincidunt nunc id dignissim felis arcu. Porttitor a pharetra duis massa odio est nibh. Eu quis aliquet maecenas suspendisse at semper sed quis. Sagittis consectetur dolor dignis
              </p>
            </div>

            {/* Kembali Button (Desktop) */}
            <div className="hidden lg:block mt-4">
              <Link
                href="/project"
                className="flex h-12 sm:h-14 lg:h-[60px] w-fit items-center justify-center rounded-full bg-[#216654] hover:bg-[#1a5446] px-10 sm:px-14 lg:px-20 text-white font-bold text-base sm:text-lg lg:text-xl tracking-wide hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-emerald-950/15 select-none cursor-pointer font-sans"
              >
                Kembali
              </Link>
            </div>
          </div>

          {/* ---- Right Column: Gallery Images ---- */}
          <div className="flex-1 flex flex-col gap-4 lg:gap-5">
            {[
              "/rectangle208.png",
              "/rectangle209.png",
              "/rectangle210.png",
              "/members/bg1.png",
            ].map((imgSrc, index) => (
              <div
                key={index}
                className="relative w-full aspect-[868/267] border-[3px] sm:border-[3px] lg:border-[4px] border-[#10b172] overflow-hidden bg-[#f5f5f7] dark:bg-zinc-800 group"
              >
                <Image
                  src={imgSrc}
                  alt={`Project 1 gallery image ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 868px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>

          {/* Kembali Button (Mobile) */}
          <div className="flex lg:hidden mt-2 justify-center w-full">
            <Link
              href="/project"
              className="flex h-12 sm:h-14 w-fit items-center justify-center rounded-full bg-[#216654] hover:bg-[#1a5446] px-10 sm:px-14 text-white font-bold text-base sm:text-lg tracking-wide hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-emerald-950/15 select-none cursor-pointer font-sans"
            >
              Kembali
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
