import React from "react";
import Link from "next/link";
import { ArrowRight, Code2, Terminal, Users2, Cpu } from "lucide-react";

export default function Home() {
  return (
    <main className="flex-1 w-full bg-white text-[#1a1a1a] flex flex-col items-center justify-start overflow-hidden relative selection:bg-emerald-500 selection:text-white min-h-[calc(100vh-176px)]">
      {/* Decorative background glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative w-full max-w-7xl px-6 lg:px-20 pt-24 pb-20 flex flex-col items-center text-center gap-8 z-10">
        {/* Tagline */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-500/20 text-emerald-700 text-sm font-medium animate-fade-in select-none">
          <Terminal className="h-4 w-4" />
          <span>npm run explore codelines</span>
        </div>

        {/* Headline */}
        <h1 className="max-w-4xl text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-black leading-[1.1]">
          Empowering Innovation <br className="hidden md:inline" />
          <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 bg-clip-text text-transparent">
            Through Engineering
          </span>
        </h1>

        {/* Description */}
        <p className="max-w-2xl text-lg sm:text-xl text-zinc-600 leading-relaxed font-sans font-medium">
          Welcome to CODELINES, the premier IT Association of Universitas Negeri Semarang. We build state-of-the-art digital products, cultivate exceptional engineering talent, and bridge technology with society.
        </p>

        {/* Interactive Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mt-4 select-none">
          <Link
            id="cta-explore-projects"
            href="/project"
            className="group flex h-14 items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-8 text-white font-semibold text-lg hover:bg-emerald-400 active:scale-[0.98] transition-all duration-200 shadow-xl shadow-emerald-500/25"
          >
            Explore Projects
            <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          <Link
            id="cta-join-us"
            href="/join"
            className="flex h-14 items-center justify-center px-8 rounded-2xl border border-zinc-200 bg-[#f5f5f7] text-black font-semibold text-lg hover:bg-zinc-200/50 hover:border-zinc-300/60 active:scale-[0.98] transition-all duration-200"
          >
            Join the Association
          </Link>
        </div>
      </section>

      {/* Feature Pillar Cards */}
      <section className="relative w-full max-w-7xl px-6 lg:px-20 py-16 grid grid-cols-1 md:grid-cols-3 gap-6 z-10">
        <div className="flex flex-col gap-4 p-8 rounded-3xl border border-zinc-200/35 bg-[#f5f5f7]/60 backdrop-blur-md hover:border-zinc-300/65 hover:bg-zinc-100/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-zinc-200/50 select-none">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-200/50 group-hover:scale-110 transition-transform duration-300">
            <Code2 className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-black">Full-Stack Engineering</h3>
          <p className="text-zinc-600 leading-relaxed font-sans font-medium">
            Building robust web platforms, cross-platform apps, and microservice architectures using the latest tech stacks.
          </p>
        </div>

        <div className="flex flex-col gap-4 p-8 rounded-3xl border border-zinc-200/35 bg-[#f5f5f7]/60 backdrop-blur-md hover:border-zinc-300/65 hover:bg-zinc-100/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-zinc-200/50 select-none">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-200/50 group-hover:scale-110 transition-transform duration-300">
            <Users2 className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-black">Exceptional Talent</h3>
          <p className="text-zinc-600 leading-relaxed font-sans font-medium">
            Fostering a creative, competitive community of developers, designers, and system analysts to grow together.
          </p>
        </div>

        <div className="flex flex-col gap-4 p-8 rounded-3xl border border-zinc-200/35 bg-[#f5f5f7]/60 backdrop-blur-md hover:border-zinc-300/65 hover:bg-zinc-100/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-zinc-200/50 select-none">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-200/50 group-hover:scale-110 transition-transform duration-300">
            <Cpu className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-black">Advanced Research</h3>
          <p className="text-zinc-600 leading-relaxed font-sans font-medium">
            Exploring next-gen technologies including AI model pipelines, agentic workflows, and cloud-native systems.
          </p>
        </div>
      </section>
    </main>
  );
}
