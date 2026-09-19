"use client";

import React, { useState } from "react";

export const Skills: React.FC = () => {
  const skillsList = [
    "Operations Management",
    "Process Improvement",
    "Workflow Management",
    "Project Coordination",
    "CRM Handling",
    "Microsoft Excel",
    "Google Sheets",
    "Reporting",
    "AI Tools",
    "Automation",
    "HTML",
    "CSS",
    "JavaScript",
    "SQL",
    "Laravel",
    "WordPress",
    "Figma",
    "Canva",
  ];

  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="py-24 sm:py-32 bg-[#EEF2E6] dark:bg-[#0C0E12] transition-colors border-t border-black/[0.05] dark:border-white/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 block mb-3 font-semibold">
            04 // Core Competencies
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#121316] dark:text-white tracking-tight">
            Capabilities
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 mt-3">
            Operational frameworks, data systems, web technologies, and productivity tools.
          </p>
        </div>

        {/* Large Clean Typography Pills with Subtle Hover Interaction */}
        <div className="flex flex-wrap gap-3 sm:gap-4 max-w-5xl">
          {skillsList.map((skill) => {
            const isHovered = hoveredSkill === skill;
            return (
              <div
                key={skill}
                onMouseEnter={() => setHoveredSkill(skill)}
                onMouseLeave={() => setHoveredSkill(null)}
                className={`cursor-pointer px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base md:text-lg font-bold tracking-tight transition-all duration-300 border ${
                  isHovered
                    ? "bg-purple-accent text-white border-purple-accent shadow-lg shadow-purple-500/25 -translate-y-1 scale-105"
                    : "bg-white dark:bg-[#14171F] text-[#121316] dark:text-neutral-200 border-neutral-200/80 dark:border-white/10 hover:border-purple-accent/40 shadow-sm"
                }`}
              >
                <span>{skill}</span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
