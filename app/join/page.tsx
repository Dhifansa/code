"use client";

import React, { useState } from "react";
import { 
  ArrowRight, 
  CheckCircle2, 
  Terminal, 
  ChevronDown, 
  ArrowDown
} from "lucide-react";
import { cn } from "@/lib/utils";

// TypeScript interfaces for state management
interface FormState {
  fullName: string;
  studentId: string;
  major: string;
  division: string;
  motivation: string;
}

const initialFormState: FormState = {
  fullName: "",
  studentId: "",
  major: "",
  division: "",
  motivation: "",
};

export default function JoinUs() {
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // Form input change handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Form submission validation
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<FormState> = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.studentId.trim()) newErrors.studentId = "Student ID (NIM) is required";
    if (!formData.major.trim()) newErrors.major = "Major is required";
    if (!formData.division) newErrors.division = "Please select a division";
    if (!formData.motivation.trim() || formData.motivation.length < 20) {
      newErrors.motivation = "Please write a motivation of at least 20 characters";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Scroll to the first error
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

  const toggleFormCollapse = () => {
    setShowForm((prev) => !prev);
    if (!showForm) {
      setTimeout(() => {
        const formElement = document.getElementById("apply-portal");
        if (formElement) {
          formElement.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  };

  return (
    <main className="flex-1 w-full bg-white text-[#1a1a1a] flex flex-col items-center justify-start overflow-hidden relative selection:bg-emerald-500 selection:text-white min-h-[calc(100vh-176px)] py-10 lg:py-14">
      {/* Glow decorations */}
      <div className="absolute top-[10%] left-[-15%] w-[45vw] h-[45vw] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[35vw] h-[35vw] rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none" />

      {/* 1. Figma title_section Banner - Optimized Typography Scales */}
      <section className="relative w-full max-w-6xl px-6 md:px-10 lg:px-12 pt-4 pb-6 z-10">
        <div className="w-full h-auto py-12 md:py-16 px-6 sm:px-12 md:px-16 rounded-[20px] bg-gradient-to-b from-[#0b4b33] to-[#53a06b] border border-emerald-400/20 text-center flex flex-col justify-center items-center gap-5 shadow-2xl relative overflow-hidden group">
          {/* Subtle overlay shines */}
          <div className="absolute inset-0 bg-radial from-white/10 to-transparent pointer-events-none opacity-40 group-hover:scale-105 transition-transform duration-700" />
          
          {/* Heading - Refined to realistic 46px scale */}
          <h1 className="max-w-4xl text-2xl sm:text-3xl md:text-4xl lg:text-[46px] font-black tracking-tight text-white leading-[1.2] font-sans">
            Code Your Vision, Build Your Future <br className="hidden md:inline" />
            with Codelines
          </h1>

          {/* Subtitle - Sized elegantly to 17px range */}
          <p className="max-w-3xl text-xs sm:text-sm md:text-base lg:text-[17px] text-white/90 font-medium leading-[1.6]">
            Wadahnya mahasiswa UNNES untuk belajar teknologi terbaru, mulai dari Web, Mobile, hingga UI/UX. Saatnya unjuk gigi dan berkembang bareng Codelines.
          </p>
        </div>
      </section>

      {/* 2. Figma Call-To-Action Section - Balanced Spacing and Sizing */}
      <section className="relative w-full max-w-3xl px-6 md:px-12 text-center py-10 flex flex-col items-center gap-4.5 z-10">
        <h2 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight leading-snug">
          Pendaftaran CODELINES sudah dibuka!!
        </h2>
        
        <p className="text-[11px] font-bold tracking-widest text-zinc-400 uppercase select-none">
          Klik tautan di bawah
        </p>

        {/* Rectangle 90 Button - Sized down to high-fidelity 58px height */}
        <button
          onClick={toggleFormCollapse}
          className={cn(
            "w-full max-w-sm h-14 lg:h-[58px] rounded-[10px] bg-[#53a06b] hover:bg-[#43905b] active:scale-[0.98] transition-all duration-200 font-sans text-base lg:text-[17px] font-bold text-white uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-xl shadow-emerald-950/20 select-none cursor-pointer",
            showForm && "ring-4 ring-emerald-400/20 bg-[#43905b]"
          )}
          aria-expanded={showForm}
          aria-controls="apply-portal"
        >
          <span>JOIN CODELINES</span>
          <ArrowDown className={cn("h-4.5 w-4.5 transition-transform duration-300", showForm && "rotate-180")} />
        </button>

        <p className="text-xs sm:text-sm font-semibold text-emerald-600 tracking-wide mt-0.5">
          Kami tunggu kamu jadi bagian CODELINES selanjutnya!!
        </p>
      </section>

      {/* 3. Stateful Registration Form card - Collapsible with smooth transition */}
      <div
        id="apply-portal"
        className={cn(
          "w-full max-w-3xl px-6 transition-all duration-500 ease-in-out scroll-mt-28 z-10",
          showForm ? "opacity-100 max-h-[1400px] py-6 scale-100" : "opacity-0 max-h-0 py-0 scale-95 pointer-events-none overflow-hidden"
        )}
      >
        <div className="w-full rounded-2xl border border-zinc-200/50 bg-[#f5f5f7]/80 backdrop-blur-md p-6 sm:p-10 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-emerald-500/5 blur-[80px] pointer-events-none" />

          {isSubmitted ? (
            /* Success Message */
            <div className="flex flex-col items-center justify-center text-center py-10 px-4 gap-5 animate-in fade-in-50 zoom-in-95 duration-300">
              <div className="h-14 w-14 rounded-full bg-emerald-50 flex items-center justify-center border border-emerald-250/20 text-emerald-600 animate-bounce">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-extrabold text-black">Application Received!</h3>
                <p className="text-xs sm:text-sm text-zinc-600 max-w-md mx-auto">
                  Thank you for applying, <span className="font-bold text-black">{formData.fullName}</span>! Your request to join the <span className="text-emerald-600 font-bold">{formData.division}</span> division has been logged into our sprint database.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-zinc-200/50 text-left text-xs sm:text-sm text-zinc-600 max-w-lg leading-relaxed flex flex-col gap-2 mt-2 shadow-sm">
                <p className="font-bold text-black text-center sm:text-left mb-1">🚀 What happens next?</p>
                <p>1. Our core engineering heads will review your motivation statements within 48 hours.</p>
                <p>2. You will receive an invitation link on your email (<span className="text-black font-medium">{formData.fullName.toLowerCase().replace(/\s+/g, "")}@student.unnes.ac.id</span>) to schedule a quick onboard conversational sync.</p>
                <p>3. Foundations bootcamps kick off dynamically next week.</p>
              </div>
              <button
                onClick={handleReset}
                className="mt-4 text-xs text-zinc-400 hover:text-zinc-600 transition-colors duration-200 underline focus:outline-none"
              >
                Submit another application
              </button>
            </div>
          ) : (
            /* Stateful Form Inputs */
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-1.5 text-center sm:text-left">
                <h3 className="text-xl sm:text-2xl font-extrabold text-black flex items-center justify-center sm:justify-start gap-2">
                  <Terminal className="h-5.5 w-5.5 text-emerald-600" />
                  <span>Join the Codelines Core</span>
                </h3>
                <p className="text-xs text-zinc-400">
                  Ready to sprint? Fill out this application card. All fields are required.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
                {/* Full Name */}
                <div id="field-fullName" className="flex flex-col gap-1.5">
                  <label htmlFor="fullName" className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="e.g. John Doe"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={cn(
                      "w-full h-10.5 bg-white border rounded-xl px-4 text-sm text-black placeholder-zinc-400/80 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500",
                      errors.fullName ? "border-red-500 focus:ring-red-500" : "border-zinc-200 hover:border-zinc-300 focus:border-emerald-500"
                    )}
                  />
                  {errors.fullName && <span className="text-[11px] text-red-500 font-medium">{errors.fullName}</span>}
                </div>

                {/* Student ID */}
                <div id="field-studentId" className="flex flex-col gap-1.5">
                  <label htmlFor="studentId" className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Student ID (NIM)
                  </label>
                  <input
                    type="text"
                    id="studentId"
                    name="studentId"
                    placeholder="e.g. 5302422001"
                    value={formData.studentId}
                    onChange={handleChange}
                    className={cn(
                      "w-full h-10.5 bg-white border rounded-xl px-4 text-sm text-black placeholder-zinc-400/80 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500",
                      errors.studentId ? "border-red-500 focus:ring-red-500" : "border-zinc-200 hover:border-zinc-300 focus:border-emerald-500"
                    )}
                  />
                  {errors.studentId && <span className="text-[11px] text-red-500 font-medium">{errors.studentId}</span>}
                </div>

                {/* Major */}
                <div id="field-major" className="flex flex-col gap-1.5">
                  <label htmlFor="major" className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Major / Department
                  </label>
                  <input
                    type="text"
                    id="major"
                    name="major"
                    placeholder="e.g. Computer Science"
                    value={formData.major}
                    onChange={handleChange}
                    className={cn(
                      "w-full h-10.5 bg-white border rounded-xl px-4 text-sm text-black placeholder-zinc-400/80 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500",
                      errors.major ? "border-red-500 focus:ring-red-500" : "border-zinc-200 hover:border-zinc-300 focus:border-emerald-500"
                    )}
                  />
                  {errors.major && <span className="text-[11px] text-red-500 font-medium">{errors.major}</span>}
                </div>

                {/* Division Choice */}
                <div id="field-division" className="flex flex-col gap-1.5">
                  <label htmlFor="division" className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Division Track
                  </label>
                  <div className="relative">
                    <select
                      id="division"
                      name="division"
                      value={formData.division}
                      onChange={handleChange}
                      className={cn(
                        "w-full h-10.5 bg-white border rounded-xl px-4 pr-10 text-sm text-black placeholder-zinc-400/80 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none cursor-pointer",
                        errors.division ? "border-red-500 focus:ring-red-500" : "border-zinc-200 hover:border-zinc-300 focus:border-emerald-500"
                      )}
                    >
                      <option value="" disabled>Select division</option>
                      <option value="Web Engineering">Web Engineering</option>
                      <option value="Mobile Development">Mobile Development</option>
                      <option value="UI/UX Design">UI/UX Design</option>
                      <option value="AI & Research">AI & Research</option>
                    </select>
                    <ChevronDown className="absolute right-3.5 top-3.5 h-4 w-4 text-zinc-400 pointer-events-none" />
                  </div>
                  {errors.division && <span className="text-[11px] text-red-500 font-medium">{errors.division}</span>}
                </div>

                {/* Motivation */}
                <div id="field-motivation" className="sm:col-span-2 flex flex-col gap-1.5">
                  <label htmlFor="motivation" className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Why do you want to join Codelines?
                  </label>
                  <textarea
                    id="motivation"
                    name="motivation"
                    rows={4}
                    placeholder="Describe your motivation, technical interest, and what you hope to build... (min 20 characters)"
                    value={formData.motivation}
                    onChange={handleChange}
                    className={cn(
                      "w-full bg-white border rounded-xl p-4 text-sm text-black placeholder-zinc-400/80 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none leading-relaxed",
                      errors.motivation ? "border-red-500 focus:ring-red-500" : "border-zinc-200 hover:border-zinc-300 focus:border-emerald-500"
                    )}
                  />
                  {errors.motivation && <span className="text-[11px] text-red-500 font-medium">{errors.motivation}</span>}
                </div>

                {/* Submit button */}
                <div className="sm:col-span-2 flex justify-center sm:justify-end mt-2 select-none">
                  <button
                    type="submit"
                    className="flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 text-white font-semibold text-sm hover:bg-emerald-400 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-emerald-500/15 cursor-pointer"
                  >
                    Submit Application
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
