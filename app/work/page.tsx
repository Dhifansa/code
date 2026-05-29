"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  ArrowRight, 
  CheckCircle2, 
  Terminal, 
  ChevronDown, 
  Download, 
  Send,
  FileText
} from "lucide-react";
import { cn } from "@/lib/utils";

// Define TypeScript interfaces for form data state
interface ProjectBriefData {
  fullName: string;
  emailAddress: string;
  companyName: string;
  projectType: string;
  estimatedBudget: string;
  projectDescription: string;
}

const initialFormState: ProjectBriefData = {
  fullName: "",
  emailAddress: "",
  companyName: "",
  projectType: "",
  estimatedBudget: "",
  projectDescription: "",
};

export default function WorkWithUs() {
  const [formData, setFormData] = useState<ProjectBriefData>(initialFormState);
  const [errors, setErrors] = useState<Partial<ProjectBriefData>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form input change handler
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ProjectBriefData]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Form submission validation
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<ProjectBriefData> = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.emailAddress.trim()) {
      newErrors.emailAddress = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailAddress)) {
      newErrors.emailAddress = "Please enter a valid email address";
    }
    if (!formData.companyName.trim()) newErrors.companyName = "Company name is required";
    if (!formData.projectType) newErrors.projectType = "Please select a project type";
    if (!formData.estimatedBudget.trim()) {
      newErrors.estimatedBudget = "Estimated budget is required";
    }
    if (!formData.projectDescription.trim() || formData.projectDescription.length < 20) {
      newErrors.projectDescription = "Please provide a detailed description (min 20 characters)";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Scroll to first error field
      const firstErrorKey = Object.keys(newErrors)[0];
      const errorElement = document.getElementById(`field-${firstErrorKey}`);
      if (errorElement) {
        errorElement.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    } else {
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setIsSubmitted(false);
    setErrors({});
  };

  return (
    <main className="flex-1 w-full bg-white text-[#1a1a1a] flex flex-col items-center justify-start overflow-hidden relative selection:bg-emerald-500 selection:text-white min-h-[calc(100vh-176px)]">
      {/* Background decorations - subtle floating glows */}
      <div className="absolute top-[-5%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-emerald-500/[0.03] blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-emerald-500/[0.03] blur-[80px] pointer-events-none" />

      {/* Floating Animated Brackets Branded Glyphs */}
      <div className="absolute top-[-35px] left-[-318px] w-[700px] h-[700px] pointer-events-none opacity-[0.08] select-none animate-float-slow mix-blend-multiply">
        <Image
          src="/icon-codelines.png"
          alt=""
          fill
          sizes="700px"
          priority
          className="object-contain filter blur-[6px]"
        />
      </div>
      <div className="absolute bottom-[200px] right-[-318px] w-[700px] h-[700px] pointer-events-none opacity-[0.08] select-none rotate-180 animate-float-slow-reverse mix-blend-multiply">
        <Image
          src="/icon-codelines.png"
          alt=""
          fill
          sizes="700px"
          priority
          className="object-contain filter blur-[6px]"
        />
      </div>

      {/* ========================================================================= */}
      {/* 1. HERO SECTION: "Let’s Build Your Vision" */}
      {/* ========================================================================= */}
      <section className="relative w-full max-w-[1739px] px-6 lg:px-10 pt-10 pb-6 z-10 flex flex-col items-center">
        <div className="w-full h-auto min-h-[280px] sm:min-h-[360px] md:min-h-[420px] lg:h-[489px] px-6 sm:px-10 md:px-16 rounded-[20px] bg-gradient-to-b from-[#0B4B33] to-[#53A06B] text-center flex flex-col justify-center items-center gap-4 shadow-xl relative overflow-hidden group">
          {/* Subtle overlay shine */}
          <div className="absolute inset-0 bg-radial from-white/8 to-transparent pointer-events-none opacity-30" />
          
          <h1 className="max-w-[890px] text-4xl sm:text-5xl md:text-7xl lg:text-[96px] font-black text-white text-center leading-[1.2] font-[family-name:var(--font-epilogue)]">
            Let&apos;s Build<br />
            <span className="font-normal italic">Your Vision</span>
          </h1>

          <p className="max-w-xl text-sm sm:text-base md:text-lg text-white/85 font-medium leading-relaxed">
            Ceritakan kebutuhanmu, dan tim kami akan segera menghubungi untuk diskusi lebih lanjut.
          </p>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. WORK WITH US PDF SECTION: Embedded scrollable PDF & download button */}
      {/* ========================================================================= */}
      <section className="relative w-full max-w-6xl px-6 lg:px-16 py-6 z-10 flex flex-col items-center select-none">

        {/* Embedded PDF Viewer Container - Responsive aspect scaling */}
        <div className="w-full aspect-[1932/1226] rounded-xl border border-zinc-200 bg-zinc-50 shadow-lg overflow-hidden flex flex-col relative">
          <iframe 
            src="/workwithus.pdf" 
            title="CODELINES Company Profile PDF Viewer"
            className="w-full h-full border-none bg-zinc-100"
          />
        </div>

        {/* Download button */}
        <div className="mt-6 select-none">
          <a
            href="/workwithus.pdf"
            download="CODELINES_Company_Profile.pdf"
            className="inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-[#53a06b] hover:bg-[#43905b] text-white font-semibold text-sm sm:text-base px-7 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-emerald-950/15"
          >
            <Download className="h-4.5 w-4.5" />
            <span>Download Company Profile</span>
          </a>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. “WHAT WE CAN CRAFT FOR YOU” SECTION */}
      {/* ========================================================================= */}
      <section className="relative w-full bg-[#216654] py-16 lg:py-20 z-10 flex flex-col items-center">
        <div className="w-full max-w-6xl px-6 lg:px-16 flex flex-col items-center gap-12">
          
          {/* Header */}
          <div className="w-full text-center flex flex-col gap-3">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-black tracking-tight text-white leading-tight">
              What We Can Craft for You
            </h2>
            <div className="h-[3px] w-16 bg-[#53a06b] rounded-full mx-auto" />
          </div>

          {/* Cards Grid */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 select-none">
            
            {[
              { title: "Web Development" },
              { title: "Mobile App Development" },
              { title: "UI/UX Design" },
              { title: "Digital Branding" },
            ].map((service) => (
              <div key={service.title} className="flex flex-col items-center gap-2.5 group">
                {/* White card / image placeholder area */}
                <div className="w-full max-w-[384px] h-[280px] sm:h-[300px] lg:h-[325px] bg-[#F9FAFB] rounded-[20px] shadow-md group-hover:translate-y-[-3px] group-hover:shadow-xl transition-all duration-300" />

                {/* Service label below card */}
                <span className="text-white text-sm font-semibold tracking-wide text-center mt-1">
                  {service.title}
                </span>

                {/* "Selengkapnya" button */}
                <button className="flex h-9 items-center justify-center rounded-full border-[1.5px] border-white px-5 text-white font-semibold text-[13px] hover:bg-white hover:text-[#216654] transition-all duration-200 cursor-pointer">
                  Selengkapnya
                </button>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. FINAL SECTION: Project Brief / contact CTA section */}
      {/* ========================================================================= */}
      <section className="relative w-full max-w-4xl px-6 lg:px-16 py-16 lg:py-20 z-10 flex flex-col items-center">
        {/* Title Group */}
        <div className="w-full text-center sm:text-left mb-10 flex flex-col gap-2">
          <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-black tracking-tight text-black leading-none">
            PROJECT BRIEF
          </h2>
          <p className="text-sm sm:text-base text-zinc-500 font-medium leading-relaxed max-w-lg">
            Tell us about your mission. Our consultants will review your brief within 24 hours.
          </p>
        </div>

        {/* Stateful Form Card Container */}
        <div className="w-full rounded-2xl border border-zinc-200/50 bg-[#f5f5f7]/60 backdrop-blur-md p-6 sm:p-10 relative overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-emerald-500/5 blur-[100px] pointer-events-none" />

          {isSubmitted ? (
            /* Success State View */
            <div className="flex flex-col items-center justify-center text-center py-12 px-4 gap-6 animate-in fade-in-50 zoom-in-95 duration-300">
              <div className="h-16 w-16 rounded-full bg-emerald-50 border border-emerald-500/10 flex items-center justify-center text-emerald-600 animate-bounce">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-black">Brief Sent Successfully!</h3>
                <p className="text-sm sm:text-base text-zinc-600 max-w-md mx-auto">
                  Thank you, <span className="font-bold text-black">{formData.fullName}</span>! We have received the details for <span className="text-emerald-700 font-bold">{formData.companyName}</span>.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-zinc-200/50 text-left text-xs sm:text-sm text-zinc-600 max-w-xl leading-relaxed flex flex-col gap-3 mt-2 shadow-sm">
                <p className="font-bold text-black border-b border-zinc-100 pb-1 flex items-center gap-2">
                  <Terminal className="h-4.5 w-4.5 text-emerald-600" />
                  <span>SPRINT EVALUATION REGISTERED</span>
                </p>
                <p>1. Our technical consultants will evaluate your project scope and estimated budget of <span className="text-black font-semibold">{formData.estimatedBudget}</span>.</p>
                <p>2. We will reach out to you via <span className="text-black font-semibold">{formData.emailAddress}</span> with a custom architecture proposal and initial schedule within 24 hours.</p>
                <p>3. A shared sprint channel will be established dynamically to align on details.</p>
              </div>
              <div className="mt-6 flex justify-center select-none">
                <button
                  onClick={handleReset}
                  className="text-sm text-[#216654] hover:text-emerald-700 font-bold transition-colors duration-200 underline focus:outline-none cursor-pointer"
                >
                  Submit another project brief
                </button>
              </div>
            </div>
          ) : (
            /* Input Form Stack */
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                
                {/* Full Name Field */}
                <div id="field-fullName" className="flex flex-col gap-2.5">
                  <label htmlFor="fullName" className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      placeholder="FULL NAME"
                      value={formData.fullName}
                      onChange={handleChange}
                      className={cn(
                        "w-full h-12 bg-white border rounded-lg px-4 text-sm text-black placeholder-zinc-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-600",
                        errors.fullName ? "border-red-500 focus:ring-red-500" : "border-[#216654] hover:border-emerald-600 focus:border-[#216654]"
                      )}
                    />
                  </div>
                  {errors.fullName && <span className="text-xs text-red-500 font-medium">{errors.fullName}</span>}
                </div>

                {/* Email Address Field */}
                <div id="field-emailAddress" className="flex flex-col gap-2.5">
                  <label htmlFor="emailAddress" className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="emailAddress"
                      name="emailAddress"
                      placeholder="EMAIL ADDRESS"
                      value={formData.emailAddress}
                      onChange={handleChange}
                      className={cn(
                        "w-full h-12 bg-white border rounded-lg px-4 text-sm text-black placeholder-zinc-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-600",
                        errors.emailAddress ? "border-red-500 focus:ring-red-500" : "border-[#216654] hover:border-emerald-600 focus:border-[#216654]"
                      )}
                    />
                  </div>
                  {errors.emailAddress && <span className="text-xs text-red-500 font-medium">{errors.emailAddress}</span>}
                </div>

                {/* Company Name Field */}
                <div id="field-companyName" className="flex flex-col gap-2.5">
                  <label htmlFor="companyName" className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Company Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="companyName"
                      name="companyName"
                      placeholder="COMPANY NAME"
                      value={formData.companyName}
                      onChange={handleChange}
                      className={cn(
                        "w-full h-12 bg-white border rounded-lg px-4 text-sm text-black placeholder-zinc-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-600",
                        errors.companyName ? "border-red-500 focus:ring-red-500" : "border-[#216654] hover:border-emerald-600 focus:border-[#216654]"
                      )}
                    />
                  </div>
                  {errors.companyName && <span className="text-xs text-red-500 font-medium">{errors.companyName}</span>}
                </div>

                {/* Project Type Selection Field */}
                <div id="field-projectType" className="flex flex-col gap-2.5">
                  <label htmlFor="projectType" className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Project Type
                  </label>
                  <div className="relative">
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className={cn(
                        "w-full h-12 bg-white border rounded-lg px-4 pr-10 text-sm text-black placeholder-zinc-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-600 appearance-none cursor-pointer",
                        errors.projectType ? "border-red-500 focus:ring-red-500" : "border-[#216654] hover:border-emerald-600 focus:border-[#216654]"
                      )}
                    >
                      <option value="" disabled>PROJECT TYPE</option>
                      <option value="Web Development">Web Development</option>
                      <option value="Mobile App Development">Mobile App Development</option>
                      <option value="UI/UX Design">UI/UX Design</option>
                      <option value="Digital Branding">Digital Branding</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-4 h-4 w-4 text-zinc-400 pointer-events-none" />
                  </div>
                  {errors.projectType && <span className="text-xs text-red-500 font-medium">{errors.projectType}</span>}
                </div>

                {/* Estimated Budget Field */}
                <div id="field-estimatedBudget" className="md:col-span-2 flex flex-col gap-2.5">
                  <label htmlFor="estimatedBudget" className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Estimated Budget
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="estimatedBudget"
                      name="estimatedBudget"
                      placeholder="Rp xxx. xxx"
                      value={formData.estimatedBudget}
                      onChange={handleChange}
                      className={cn(
                        "w-full h-12 bg-white border rounded-lg px-4 text-sm text-black placeholder-zinc-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-600",
                        errors.estimatedBudget ? "border-red-500 focus:ring-red-500" : "border-[#216654] hover:border-emerald-600 focus:border-[#216654]"
                      )}
                    />
                  </div>
                  {errors.estimatedBudget && <span className="text-xs text-red-500 font-medium">{errors.estimatedBudget}</span>}
                </div>

                {/* Project Description Textarea */}
                <div id="field-projectDescription" className="md:col-span-2 flex flex-col gap-2.5">
                  <label htmlFor="projectDescription" className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Project Description
                  </label>
                  <div className="relative">
                    <textarea
                      id="projectDescription"
                      name="projectDescription"
                      rows={6}
                      placeholder="PROJECT DESCRIPTION"
                      value={formData.projectDescription}
                      onChange={handleChange}
                      className={cn(
                        "w-full bg-white border rounded-lg p-4 text-sm text-black placeholder-zinc-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-600 resize-none leading-relaxed",
                        errors.projectDescription ? "border-red-500 focus:ring-red-550" : "border-[#216654] hover:border-emerald-600 focus:border-[#216654]"
                      )}
                    />
                  </div>
                  {errors.projectDescription && <span className="text-xs text-red-500 font-medium">{errors.projectDescription}</span>}
                </div>

              </div>

              {/* Submit CTA Button */}
              <div className="w-full flex justify-center sm:justify-start mt-1 select-none">
                <button
                  type="submit"
                  className="flex h-12 w-full sm:w-[260px] items-center justify-center gap-2 rounded-lg bg-[#216654] hover:bg-[#16483b] text-white font-semibold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-md shadow-[#216654]/10 cursor-pointer"
                >
                  <span>Send Project Brief</span>
                  <Send className="h-4.5 w-4.5" />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
