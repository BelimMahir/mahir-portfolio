"use client";

import React from "react";
import { Globe2, CheckCircle2 } from "lucide-react";
import { LANGUAGES } from "@/data/portfolioData";
import { SectionHeading } from "../ui/SectionHeading";

export const Languages: React.FC = () => {
  return (
    <section className="relative py-20 sm:py-24 bg-[#08090A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Communication"
          title="Languages"
          subtitle="Multilingual capability facilitating effective stakeholder management, cross-regional teamwork, and local client alignment."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {LANGUAGES.map((lang) => (
            <div
              key={lang.name}
              className="p-6 rounded-2xl bg-[#0E1117] border border-white/10 hover:border-blue-500/30 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-mono font-bold text-xs">
                    {lang.flagCode}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    <CheckCircle2 className="w-3 h-3" /> Fluent
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white tracking-tight">
                  {lang.name}
                </h3>
                <p className="text-xs font-semibold text-blue-400 mt-1">
                  {lang.proficiency}
                </p>

                <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                  {lang.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-white/5 text-[11px] font-mono text-slate-500">
                Business & Operational Readiness
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
