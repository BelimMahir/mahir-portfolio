"use client";

import React from "react";
import { Layers, GitFork, Cpu, Workflow } from "lucide-react";

export const About: React.FC = () => {
  const cards = [
    {
      title: "Operations",
      description: "Organizing daily business flows, cross-functional execution, and dependable team coordination.",
      icon: Layers,
    },
    {
      title: "Process Improvement",
      description: "Identifying operational friction points, streamlining handoffs, and establishing clear SOPs.",
      icon: GitFork,
    },
    {
      title: "Automation",
      description: "Connecting digital tools, spreadsheets, and CRM triggers to eliminate repetitive manual overhead.",
      icon: Cpu,
    },
    {
      title: "Digital Systems",
      description: "Structuring software workflows, database records, and data pipelines for team visibility.",
      icon: Workflow,
    },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 bg-[#FAF9F5] dark:bg-[#0E1117] transition-colors border-t border-black/[0.05] dark:border-white/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 block mb-3 font-semibold">
            01 // About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#121316] dark:text-white tracking-tight">
            About Me
          </h2>
        </div>

        {/* Big Editorial Statement */}
        <div className="max-w-4xl mb-14">
          <p className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#121316] dark:text-neutral-100 leading-[1.2]">
            I turn complex operations
            <br />
            <span className="text-purple-accent">into structured systems.</span>
          </p>
        </div>

        {/* Editorial Narrative & 4 White Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Narrative */}
          <div className="lg:col-span-6 space-y-6 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
            <p>
              I&apos;m an Operations Executive with a technical background and a strong interest in building efficient systems.
            </p>
            <p>
              My journey started with web development, giving me an understanding of how digital products and systems work. I later moved deeper into operations, where I developed experience in managing workflows, organizing processes, handling business data and improving the way teams work.
            </p>
            <p>
              Today, I combine operational thinking with technical understanding to create structured, scalable and technology-enabled workflows.
            </p>
          </div>

          {/* Right 4 Small Cards: Pure White with Soft Grey Border */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="group p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#14171F] border border-neutral-200 dark:border-white/10 hover:border-purple-accent/50 dark:hover:border-purple-accent/50 transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-accent flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono text-neutral-400">0{i + 1}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#121316] dark:text-white group-hover:text-purple-accent transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-2 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
