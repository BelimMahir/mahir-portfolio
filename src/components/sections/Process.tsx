"use client";

import React from "react";
import { Search, GitBranch, Zap, BarChart3, ArrowRight } from "lucide-react";
import { PROCESS_STAGES } from "@/data/portfolioData";
import { SectionHeading } from "../ui/SectionHeading";

export const Process: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Search":
        return <Search className="w-5 h-5 text-blue-400" />;
      case "GitBranch":
        return <GitBranch className="w-5 h-5 text-indigo-400" />;
      case "Zap":
        return <Zap className="w-5 h-5 text-cyan-400" />;
      case "BarChart3":
        return <BarChart3 className="w-5 h-5 text-emerald-400" />;
      default:
        return <Search className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <section className="relative py-24 sm:py-32 bg-[#08090A] border-t border-white/5 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-blue-600/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Operational Methodology"
          title="How I Approach Operations"
          subtitle="A methodical four-stage framework to deconstruct friction, establish clean workflows, and deliver measurable transparency."
        />

        {/* 4 Stages Horizontal Layout */}
        <div className="relative mt-12 sm:mt-16">
          
          {/* Animated Connecting Line between stages (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-12 right-12 h-0.5 bg-gradient-to-r from-blue-500/20 via-blue-500/40 to-emerald-500/20 -translate-y-12 pointer-events-none z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400 to-transparent w-32 animate-[slide_3s_ease-in-out_infinite]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {PROCESS_STAGES.map((stage, idx) => (
              <div
                key={stage.step}
                className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-[#0E1117] border border-white/10 hover:border-blue-500/40 transition-all duration-300 shadow-xl hover:-translate-y-1.5"
              >
                <div>
                  {/* Top indicator & Step number */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-blue-600/10 group-hover:border-blue-500/30 transition-colors shadow-inner">
                      {getIcon(stage.iconName)}
                    </div>
                    <span className="text-2xl font-black font-mono text-slate-700 group-hover:text-blue-400/80 transition-colors">
                      {stage.step}
                    </span>
                  </div>

                  {/* Stage Title */}
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors tracking-tight">
                    {stage.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-sm mt-3 leading-relaxed">
                    {stage.description}
                  </p>
                </div>

                {/* Bottom Tag */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span className="uppercase tracking-wider">{stage.metricsLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
