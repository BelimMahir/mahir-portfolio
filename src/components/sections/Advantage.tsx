"use client";

import React, { useState } from "react";
import { ArrowDown, Briefcase, Cpu, Code2, Zap, BarChart3, ShieldCheck, Sparkles } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";

export const Advantage: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(2); // Default to Mahir (center)

  const steps = [
    {
      id: 0,
      label: "BUSINESS",
      subtitle: "Objectives, Market Demands & Stakeholders",
      icon: Briefcase,
      desc: "High-level company priorities, client commitments, delivery deadlines, and operational resource requirements.",
      color: "from-blue-500/20 to-blue-500/5",
      badge: "Vision",
    },
    {
      id: 1,
      label: "OPERATIONS",
      subtitle: "Process Mapping, Routing & Accountability",
      icon: Cpu,
      desc: "Translating business goals into structured, everyday task execution, handoffs, and team protocols.",
      color: "from-indigo-500/20 to-indigo-500/5",
      badge: "Governance",
    },
    {
      id: 2,
      label: "MAHIR BELIM",
      subtitle: "The Operations-Tech Connecting Layer",
      icon: Sparkles,
      desc: "Bridging the gap between non-technical operations and software engineering. Understanding relational logic, APIs, and UI requirements while optimizing daily business workflows.",
      color: "from-blue-600 to-indigo-600",
      badge: "Connecting Hub",
      isCenter: true,
    },
    {
      id: 3,
      label: "TECHNOLOGY",
      subtitle: "Databases, Web Systems & Data Models",
      icon: Code2,
      desc: "Understanding codebases, MySQL schemas, front-end interfaces, and how systems store, retrieve, and validate data.",
      color: "from-sky-500/20 to-sky-500/5",
      badge: "Architecture",
    },
    {
      id: 4,
      label: "AUTOMATION",
      subtitle: "Scripts, CRM Pipelines & Eliminating Redundancies",
      icon: Zap,
      desc: "Replacing repetitive manual copy-pasting and email chasing with standardized spreadsheets and CRM triggers.",
      color: "from-purple-500/20 to-purple-500/5",
      badge: "Velocity",
    },
    {
      id: 5,
      label: "INSIGHTS",
      subtitle: "Operational Reporting & Continuous Improvement",
      icon: BarChart3,
      desc: "Synthesizing operational data into clear visibility, ensuring leadership can make decisions grounded in facts.",
      color: "from-emerald-500/20 to-emerald-500/5",
      badge: "Transparency",
    },
  ];

  return (
    <section className="relative py-24 sm:py-32 bg-[#08090A] border-t border-white/5 overflow-hidden">
      {/* Background ambient radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full text-xs font-semibold tracking-wider uppercase border border-blue-500/20 bg-blue-500/10 text-blue-400">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Competitive Advantage
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Operations thinking.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-slate-200">
              Technical understanding.
            </span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed">
            My technical background helps me look at operations differently.
            Instead of treating software as a black box, I understand how digital systems,
            interfaces, databases and workflows connect. This allows me to communicate better with
            technical teams while approaching problems from an operational perspective.
          </p>
        </div>

        {/* Visual Diagram: Connected Stack with Mahir at the center */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Diagram Column */}
          <div className="lg:col-span-7 space-y-3 relative">
            
            {/* Connecting vertical background line */}
            <div className="absolute top-6 bottom-6 left-8 sm:left-10 w-0.5 bg-gradient-to-b from-blue-500/20 via-blue-500 to-emerald-500/20 pointer-events-none" />

            {steps.map((step) => {
              const Icon = step.icon;
              const isSelected = activeStep === step.id;

              return (
                <div
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`relative cursor-pointer transition-all duration-300 p-4 sm:p-5 rounded-2xl border ${
                    step.isCenter
                      ? isSelected
                        ? "bg-gradient-to-r from-blue-950/80 to-[#0E1117] border-blue-500 shadow-2xl shadow-blue-600/30 scale-[1.02]"
                        : "bg-blue-950/30 border-blue-500/40 hover:border-blue-400"
                      : isSelected
                      ? "bg-[#121620] border-blue-400 shadow-lg"
                      : "bg-[#0E1117] border-white/10 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {/* Node Icon */}
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 ${
                          step.isCenter
                            ? "bg-blue-600 text-white shadow-lg shadow-blue-500/40"
                            : isSelected
                            ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                            : "bg-white/5 text-slate-400 border border-white/10"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>

                      {/* Labels */}
                      <div>
                        <div className="flex items-center gap-2">
                          <h4
                            className={`font-black tracking-wider text-sm sm:text-base ${
                              step.isCenter
                                ? "text-blue-300"
                                : isSelected
                                ? "text-white"
                                : "text-slate-300"
                            }`}
                          >
                            {step.label}
                          </h4>
                          <span
                            className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                              step.isCenter
                                ? "bg-blue-500/20 text-blue-300 font-bold"
                                : "bg-white/5 text-slate-400"
                            }`}
                          >
                            {step.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5 hidden sm:block">
                          {step.subtitle}
                        </p>
                      </div>
                    </div>

                    <span className="text-xs font-mono text-slate-500 hidden sm:inline">
                      {step.isCenter ? "★ Core Layer" : `Stage 0${step.id + 1}`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Detail Card for Selected Node */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0E1117] border border-blue-500/30 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-2xl rounded-full" />

              <div className="flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">
                <ShieldCheck className="w-4 h-4" />
                <span>Selected Architectural Node</span>
              </div>

              <h3 className="text-2xl font-black text-white tracking-tight">
                {steps[activeStep].label}
              </h3>
              <p className="text-sm font-semibold text-blue-400 mt-1">
                {steps[activeStep].subtitle}
              </p>

              <div className="mt-6 pt-4 border-t border-white/10 space-y-4">
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {steps[activeStep].desc}
                </p>

                {steps[activeStep].isCenter && (
                  <div className="p-4 rounded-xl bg-blue-600/10 border border-blue-500/20 space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-300 block">
                      Why This Matters For Teams
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Developers receive clearly formulated requirements with edge-cases already accounted for. Management gains clean operational status reporting without needing to decrypt technical jargon.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-500">
                <span>Click any node on the left to inspect</span>
                <span className="text-blue-400 font-mono">0{activeStep + 1} / 06</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
