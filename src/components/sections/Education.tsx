"use client";

import React from "react";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 sm:py-32 bg-[#EEF2E6] dark:bg-[#0C0E12] transition-colors border-t border-black/[0.05] dark:border-white/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 block mb-3 font-semibold">
            06 // Academic Background
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#121316] dark:text-white tracking-tight">
            Education
          </h2>
        </div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* BCA */}
          <div className="p-8 rounded-3xl bg-white dark:bg-[#14171F] border border-neutral-200/80 dark:border-white/10 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-accent flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-bold text-neutral-400">2021 – 2024</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#121316] dark:text-white tracking-tight">
                Bachelor of Computer Application (BCA)
              </h3>
              <p className="text-sm sm:text-base font-semibold text-purple-accent mt-1">
                LJ University, Ahmedabad
              </p>

              <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/5 text-xs font-medium text-neutral-700 dark:text-neutral-300">
                <span>Specialization:</span>
                <span className="font-bold text-[#121316] dark:text-white">Web Designing & Development</span>
              </div>

              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-4 leading-relaxed">
                Foundational study covering database management, web architecture, client/server logic, and software problem-solving.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-white/5 text-xs font-mono text-neutral-400">
              Ahmedabad, Gujarat, India
            </div>
          </div>

          {/* HSC */}
          <div className="p-8 rounded-3xl bg-white dark:bg-[#14171F] border border-neutral-200/80 dark:border-white/10 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-white/5 text-neutral-600 dark:text-neutral-300 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-bold text-neutral-400">2019 – 2021</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#121316] dark:text-white tracking-tight">
                Higher Secondary Certificate (HSC)
              </h3>
              <p className="text-sm sm:text-base font-semibold text-neutral-600 dark:text-neutral-300 mt-1">
                Balkrishna Vidhyapith, Rajula
              </p>

              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-6 leading-relaxed">
                Completed secondary schooling with coursework emphasizing analytical skills, mathematics, and academic fundamentals.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-white/5 text-xs font-mono text-neutral-400">
              Rajula, Gujarat, India
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
