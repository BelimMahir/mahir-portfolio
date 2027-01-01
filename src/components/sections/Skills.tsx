"use client";

import React, { useState, useEffect, useRef } from "react";
import { Workflow, Layers, Users, BarChart3, X } from "lucide-react";

interface SkillItem {
  name: string;
  description: string;
}

interface SkillGroup {
  number: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  skills: SkillItem[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    number: "01",
    title: "Operations & Process",
    subtitle: "Structuring workflows, SOPs, and AI-enabled execution.",
    icon: <Workflow className="w-5 h-5" />,
    skills: [
      {
        name: "Operations Management",
        description:
          "Managing daily workflows, team execution, and operational systems to keep delivery consistent.",
      },
      {
        name: "Business Process Management",
        description:
          "Mapping, structuring, and standardizing end-to-end business workflows for clarity and accountability.",
      },
      {
        name: "Process Optimization",
        description:
          "Identifying bottlenecks in existing workflows and simplifying steps to improve speed and reliability.",
      },
      {
        name: "AI & Automation",
        description:
          "Integrating AI tools and automated workflows to reduce manual effort across repetitive operational tasks.",
      },
      {
        name: "Digital Product Operations",
        description:
          "Supporting live web platforms, user workflows, data accuracy, and day-to-day product execution.",
      },
      {
        name: "Business Documentation",
        description:
          "Creating clear SOPs, process guides, and operational documentation for smooth team onboarding.",
      },
    ],
  },
  {
    number: "02",
    title: "Project & Workflow Systems",
    subtitle: "Managing CRM pipelines, integrations, and campaign delivery.",
    icon: <Layers className="w-5 h-5" />,
    skills: [
      {
        name: "Project Management",
        description:
          "Planning timelines, coordinating deliverables, and tracking milestones from kickoff to completion.",
      },
      {
        name: "Project Coordination",
        description:
          "Aligning tasks, schedules, and updates across teams so projects move forward without delays.",
      },
      {
        name: "CRM Management",
        description:
          "Structuring lead pipelines, call tracking, follow-ups, and activity history in centralized CRM systems.",
      },
      {
        name: "Payment Gateway Integration",
        description:
          "Coordinating payment setup, payout workflows, and transaction tracking across digital platforms.",
      },
      {
        name: "Influencer Marketing Operations",
        description:
          "Managing influencer outreach, lead assignment, deliverables, follow-ups, and campaign tracking.",
      },
    ],
  },
  {
    number: "03",
    title: "Stakeholder & Client Relations",
    subtitle: "Aligning internal teams, vendors, clients, and growth partners.",
    icon: <Users className="w-5 h-5" />,
    skills: [
      {
        name: "Team Coordination",
        description:
          "Distributing workloads, tracking daily progress, and keeping cross-functional teams aligned.",
      },
      {
        name: "Stakeholder Management",
        description:
          "Maintaining clear communication and expectation alignment between leadership, teams, and partners.",
      },
      {
        name: "Client Relationship Management",
        description:
          "Building reliable client communication, resolving operational issues, and ensuring smooth delivery.",
      },
      {
        name: "Vendor Management",
        description:
          "Coordinating with external vendors, tracking deliverables, and maintaining service consistency.",
      },
      {
        name: "Business Development",
        description:
          "Supporting outreach pipelines, lead qualification, and partnership coordination for growth.",
      },
    ],
  },
  {
    number: "04",
    title: "Analytics & Reporting",
    subtitle: "Turning operational data into clear visibility and KPIs.",
    icon: <BarChart3 className="w-5 h-5" />,
    skills: [
      {
        name: "Data Analysis",
        description:
          "Reviewing operational datasets, auditing records, and spotting patterns to support better decisions.",
      },
      {
        name: "KPI & Performance Tracking",
        description:
          "Monitoring daily output, team workloads, and operational metrics for clear manager visibility.",
      },
    ],
  },
];

export const Skills: React.FC = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => setHasEntered(true), 700);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleToggleSkill = (skillName: string) => {
    setSelectedSkill((prev) => (prev === skillName ? null : skillName));
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-16 sm:py-20 bg-[#EEF2E6] dark:bg-[#0C0E12] transition-colors border-t border-black/[0.05] dark:border-white/5"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div
          className={`max-w-2xl mb-12 sm:mb-14 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 block mb-3 font-semibold">
            04 // Core Competencies
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#121316] dark:text-white tracking-tight">
            Capabilities
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 mt-3">
            Operational frameworks, workflow systems, stakeholder coordination, and performance reporting. Hover or click any skill for details.
          </p>
        </div>

        {/* 2x2 Bento Grid (Compact, fully responsive across mobile & desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-start">
          {SKILL_GROUPS.map((group, groupIdx) => {
            const activeMobileSkill = group.skills.find(
              (s) => s.name === selectedSkill
            );

            return (
              <div
                key={group.number}
                style={{
                  transitionDelay:
                    isVisible && !hasEntered ? `${groupIdx * 110}ms` : "0ms",
                }}
                className={`group relative p-5 sm:p-7 rounded-3xl bg-white/90 dark:bg-[#14171F]/90 backdrop-blur-md border border-neutral-200/80 dark:border-white/10 hover:border-purple-accent/50 dark:hover:border-purple-accent/50 shadow-sm hover:shadow-2xl hover:shadow-purple-accent/10 sm:hover:-translate-y-1 transition-all duration-300 ease-out flex flex-col ${
                  isVisible
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-8 scale-[0.98]"
                }`}
              >
                {/* Clipped background wrapper for ambient glow */}
                <div className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden">
                  <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-purple-accent/0 group-hover:bg-purple-accent/15 blur-2xl transition-colors duration-500" />
                </div>

                <div className="relative z-10">
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3 sm:gap-4 mb-3.5">
                    <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-purple-accent/10 dark:bg-purple-accent/15 text-purple-accent border border-purple-accent/20 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-purple-accent group-hover:text-white group-hover:shadow-lg group-hover:shadow-purple-accent/30 transition-all duration-300">
                        {group.icon}
                      </div>
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-purple-accent">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-accent animate-pulse" />
                          <span>Domain {group.number}</span>
                        </span>
                        <h3 className="text-base sm:text-xl font-extrabold text-[#121316] dark:text-white tracking-tight truncate">
                          {group.title}
                        </h3>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-neutral-100 dark:bg-white/5 text-neutral-500 dark:text-neutral-400 border border-black/[0.05] dark:border-white/[0.08] shrink-0 group-hover:border-purple-accent/30 group-hover:text-purple-accent transition-colors duration-300">
                      {group.skills.length} Skills
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mb-4 sm:mb-5 leading-relaxed">
                    {group.subtitle}
                  </p>

                  {/* Interactive Skill Chips */}
                  <div className="flex flex-wrap gap-2 sm:gap-2.5">
                    {group.skills.map((skill, skillIdx) => {
                      const isActive =
                        selectedSkill === skill.name ||
                        (canHover && hoveredSkill === skill.name);
                      const isSelected = selectedSkill === skill.name;

                      return (
                        <div key={skill.name} className="relative">
                          <button
                            type="button"
                            onClick={() => handleToggleSkill(skill.name)}
                            onMouseEnter={() =>
                              canHover && setHoveredSkill(skill.name)
                            }
                            onMouseLeave={() => setHoveredSkill(null)}
                            style={{
                              transitionDelay:
                                isVisible && !hasEntered
                                  ? `${groupIdx * 110 + skillIdx * 45}ms`
                                  : "0ms",
                            }}
                            className={`cursor-pointer inline-flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-tight border transition-colors transition-shadow duration-200 text-left ${
                              isVisible
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-3"
                            } ${
                              isActive
                                ? "bg-purple-accent text-white border-purple-accent shadow-md shadow-purple-500/25"
                                : "bg-[#FAF9F5] dark:bg-white/[0.04] text-[#121316] dark:text-neutral-200 border-neutral-200/80 dark:border-white/[0.08] hover:border-purple-accent/40"
                            } ${isSelected ? "ring-2 ring-purple-accent/35" : ""}`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 shrink-0 ${
                                isActive ? "bg-white" : "bg-purple-accent"
                              }`}
                            />
                            <span>{skill.name}</span>
                          </button>

                          {/* Desktop Floating Tooltip (Zero card space / zero layout shift) */}
                          {isActive && (
                            <div className="hidden sm:block pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 w-64 md:w-72 z-30 p-3 rounded-2xl bg-[#121316] dark:bg-white text-white dark:text-[#121316] shadow-2xl border border-white/10 dark:border-black/10 text-xs leading-snug">
                              <span className="font-bold text-purple-300 dark:text-purple-accent block mb-0.5">
                                {skill.name}
                              </span>
                              <span className="text-neutral-200 dark:text-neutral-700">
                                {skill.description}
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Mobile Inline Description (Shown only on small screens when tapped, zero overflow) */}
                  {activeMobileSkill && (
                    <div className="sm:hidden mt-4 rounded-2xl bg-purple-accent/[0.08] dark:bg-purple-accent/[0.14] border border-purple-accent/30 px-3.5 py-2.5 flex items-start justify-between gap-2.5">
                      <p className="text-xs text-[#121316] dark:text-neutral-200 leading-snug">
                        <span className="font-bold text-purple-accent mr-1">
                          {activeMobileSkill.name}:
                        </span>
                        {activeMobileSkill.description}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedSkill(null)}
                        className="p-1 rounded-lg text-neutral-400 hover:text-neutral-800 dark:hover:text-white shrink-0"
                        aria-label="Close skill description"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
