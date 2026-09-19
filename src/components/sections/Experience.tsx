"use client";

import React from "react";
import Image from "next/image";
import { Calendar, ArrowUpRight } from "lucide-react";

export const Experience: React.FC = () => {
  const experiences = [
    {
      id: "talent-flow",
      role: "Operations Executive",
      company: "Talent Flow Technologies Private Limited",
      website: "https://talentpaw.com",
      logo: "/logos/talentflow.svg",
      period: "2026 – Present",
      isCurrent: true,
      description:
        "Managing operational pipelines, cross-functional execution, digital workflows, CRM management, and reporting cycles for business operations.",
      tags: [
        "Operations",
        "Project Coordination",
        "Workflow Management",
        "CRM",
        "Reporting",
        "Process Improvement",
        "AI Tools",
        "Digital Operations",
      ],
    },
    {
      id: "petpooja",
      role: "Trainee – Operations",
      company: "Petpooja (Prayosha Food Services Private Limited)",
      website: "https://www.petpooja.com",
      logo: "/logos/petpooja.svg",
      period: "April 2025 – May 2026",
      isCurrent: false,
      description:
        "Audited and corrected AI-generated purchase records, including incorrect, missing and mismatched information, to maintain reliable results within the Purchase Software workflow.",
      tags: ["Operations", "Data Validation", "Quality Control", "AI-assisted Processes"],
    },
    {
      id: "excel-ptp",
      role: "Jr. Front End Developer",
      company: "Excel PTP",
      website: "https://www.excelptp.com",
      logo: "/logos/excelptp.jpg",
      period: "May 2024 – December 2024",
      isCurrent: false,
      description:
        "Worked on responsive web interfaces using HTML, CSS and JavaScript, implementing design layouts and interactive UI components.",
      tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    },
    {
      id: "technohacks",
      role: "Web Development Intern",
      company: "TechnoHacks EduTech Official",
      website: "https://technohacks.co.in",
      logo: "/logos/technohacks.png",
      period: "May 2024 – June 2024",
      isCurrent: false,
      description:
        "Contributed to frontend web applications and educational technology projects in a collaborative remote workflow.",
      tags: ["Web Development", "Frontend", "Remote Collaboration"],
    },
  ];

  return (
    <section id="experience" className="py-24 sm:py-32 bg-[#EEF2E6] dark:bg-[#0C0E12] transition-colors border-t border-black/[0.05] dark:border-white/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 block mb-3 font-semibold">
            02 // Career Journey
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#121316] dark:text-white tracking-tight">
            Experience
          </h2>
        </div>

        {/* Elegant Editorial Timeline */}
        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div
              key={exp.id}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#14171F] border border-neutral-200/80 dark:border-white/10 hover:border-purple-accent/40 dark:hover:border-purple-accent/40 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-neutral-100 dark:border-white/5">
                
                {/* Logo + Company & Role Info */}
                <div className="flex items-start gap-4 sm:gap-5">
                  
                  {/* Clean rounded square logo container (40-48px mobile, 48-56px desktop) */}
                  <a
                    href={exp.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/logo relative shrink-0 w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-neutral-50 dark:bg-white/5 border border-neutral-200/80 dark:border-white/10 flex items-center justify-center p-2 sm:p-2.5 overflow-hidden shadow-sm hover:border-purple-accent/50 transition-all duration-300 cursor-pointer"
                    aria-label={`Visit ${exp.company} official website`}
                    title={`Visit ${exp.company} website`}
                  >
                    <Image
                      src={exp.logo}
                      alt={`${exp.company} logo`}
                      width={56}
                      height={56}
                      className="w-full h-full object-contain transition-transform duration-300 group-hover/logo:scale-105"
                    />
                  </a>

                  {/* Role, Clickable Company Name with External Link Icon */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="text-xs font-mono text-purple-accent font-bold">
                        0{idx + 1}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#121316] dark:text-white tracking-tight">
                        {exp.role}
                      </h3>
                      {exp.isCurrent && (
                        <span className="px-3 py-0.5 text-xs font-semibold rounded-full bg-purple-50 dark:bg-purple-950/40 text-purple-accent border border-purple-200 dark:border-purple-800/40">
                          Current Role
                        </span>
                      )}
                    </div>

                    {/* Clickable Company Name with ArrowUpRight Icon */}
                    <div>
                      <a
                        href={exp.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-neutral-600 dark:text-neutral-300 hover:text-purple-accent dark:hover:text-purple-accent cursor-pointer transition-colors duration-200"
                        title={`Open ${exp.company} website`}
                      >
                        <span className="underline-offset-4 group-hover/link:underline">{exp.company}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-400 group-hover/link:text-purple-accent group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all duration-200" />
                      </a>
                    </div>
                  </div>

                </div>

                {/* Period / Timeline Date */}
                <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-neutral-500 dark:text-neutral-400 shrink-0 sm:pt-1">
                  <Calendar className="w-3.5 h-3.5 text-purple-accent" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-3xl">
                {exp.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-6">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-neutral-100 dark:bg-white/5 text-neutral-700 dark:text-neutral-300 border border-neutral-200/60 dark:border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
