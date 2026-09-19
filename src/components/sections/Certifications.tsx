"use client";

import React from "react";
import { Award, CheckCircle2, Calendar, Cloud, Code2, Layout } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolioData";
import { SectionHeading } from "../ui/SectionHeading";

export const Certifications: React.FC = () => {
  const getCertIcon = (title: string) => {
    if (title.includes("AWS")) return <Cloud className="w-5 h-5 text-amber-400" />;
    if (title.includes("JavaScript")) return <Code2 className="w-5 h-5 text-yellow-400" />;
    if (title.includes("HTML5")) return <Code2 className="w-5 h-5 text-orange-400" />;
    return <Layout className="w-5 h-5 text-sky-400" />;
  };

  return (
    <section className="relative py-24 sm:py-32 bg-[#08090A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Professional Development"
          title="Learning & Certifications"
          subtitle="Continuous technical upskilling across cloud architectures, web standards, client-side scripting, and responsive design systems."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className="group relative p-6 rounded-2xl bg-[#0E1117] border border-white/10 hover:border-blue-500/30 transition-all duration-300 shadow-xl flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 group-hover:bg-blue-600/10 group-hover:border-blue-500/30 transition-colors">
                  {getCertIcon(cert.title)}
                </div>

                <h3 className="text-base font-bold text-white tracking-tight leading-snug group-hover:text-blue-400 transition-colors">
                  {cert.title}
                </h3>
                
                <p className="text-xs font-semibold text-slate-400 mt-2">
                  {cert.issuer}
                </p>

                <p className="text-[11px] text-blue-400 font-mono mt-1">
                  {cert.credentialType}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-blue-400" />
                  {cert.date}
                </span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Certified
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
