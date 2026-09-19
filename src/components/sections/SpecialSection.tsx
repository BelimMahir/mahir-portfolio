"use client";

import React, { useState } from "react";
import { ArrowDown, Users, Cpu, Code2, Zap, BarChart3 } from "lucide-react";

export const SpecialSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(2);

  const steps = [
    {
      name: "PEOPLE",
      desc: "Stakeholders, operational roles, and team handoffs.",
      icon: Users,
    },
    {
      name: "PROCESS",
      desc: "Standard Operating Procedures (SOPs) and structured task routing.",
      icon: Cpu,
    },
    {
      name: "TECHNOLOGY",
      desc: "Databases, web architecture, and digital tooling.",
      icon: Code2,
    },
    {
      name: "AUTOMATION",
      desc: "Eliminating manual data transfer through CRM & spreadsheet triggers.",
      icon: Zap,
    },
    {
      name: "INSIGHTS",
      desc: "Operational transparency, audit accuracy, and management reporting.",
      icon: BarChart3,
    },
  ];

  return (
    <section className="py-28 sm:py-36 bg-[#FAF9F5] dark:bg-[#0E1117] transition-colors border-t border-black/[0.05] dark:border-white/5 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Very Large Headline */}
        <div className="max-w-4xl mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 block mb-4 font-semibold">
            05 // The Strategic Advantage
          </span>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-[#121316] dark:text-white tracking-tighter leading-[1.05]">
            Operations
            <br />
            <span className="text-neutral-400 dark:text-neutral-600 font-serif italic font-normal">
              meets
            </span>
            <br />
            <span className="text-purple-accent">Technology.</span>
          </h2>

          <p className="mt-8 text-lg sm:text-2xl text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal max-w-3xl">
            I use technical understanding to approach operational problems differently —
            connecting people, processes, data and digital systems.
          </p>
        </div>

        {/* Minimalist Diagram: PEOPLE -> PROCESS -> TECHNOLOGY -> AUTOMATION -> INSIGHTS */}
        <div className="mt-16 max-w-xl mx-auto">
          <div className="flex flex-col items-center space-y-3 relative">
            
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isSelected = activeStep === idx;

              return (
                <React.Fragment key={step.name}>
                  {/* Step Card */}
                  <div
                    onClick={() => setActiveStep(idx)}
                    className={`w-full cursor-pointer p-5 sm:p-6 rounded-2xl border transition-all duration-300 flex items-center justify-between shadow-sm ${
                      isSelected
                        ? "bg-white dark:bg-[#161922] border-purple-accent shadow-md shadow-purple-500/10 scale-[1.02]"
                        : "bg-white/80 dark:bg-[#14171F] border-neutral-200/80 dark:border-white/10 hover:border-neutral-300 dark:hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                          isSelected
                            ? "bg-purple-accent text-white"
                            : "bg-neutral-100 dark:bg-white/5 text-neutral-600 dark:text-neutral-300"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-base sm:text-lg font-black tracking-wider text-[#121316] dark:text-white font-mono">
                          {step.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-neutral-400">0{idx + 1}</span>
                  </div>

                  {/* Connecting Arrow */}
                  {idx < steps.length - 1 && (
                    <div className="flex items-center justify-center my-1 text-purple-accent/60 animate-bounce">
                      <ArrowDown className="w-4 h-4" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
};
