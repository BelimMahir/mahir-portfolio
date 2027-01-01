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
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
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
            Operational frameworks, workflow systems, stakeholder coordination, and performance reporting. Click any skill for details.
          </p>
        </div>

        {/* 2x2 Bento Grid with Staggered Entrance & Clickable One-Line Descriptions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {SKILL_GROUPS.map((group, groupIdx) => {
            const activeInGroup = group.skills.find(
              (s) => s.name === selectedSkill
            );

            return (
              <div
                key={group.number}
                style={{
                  transitionDelay: isVisible ? `${groupIdx * 110}ms` : "0ms",
                }}
                className={`group relative p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-[#14171F]/90 backdrop-blur-md border border-neutral-200/80 dark:border-white/10 hover:border-purple-accent/50 dark:hover:border-purple-accent/50 shadow-sm hover:shadow-2xl hover:shadow-purple-accent/10 hover:-translate-y-1.5 transition-all duration-500 ease-out overflow-hidden flex flex-col justify-between ${
                  isVisible
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-8 scale-[0.98]"
                }`}
              >
                {/* Animated Top Accent Sweep Line on Hover */}
                <div className="pointer-events-none absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-purple-accent via-indigo-400 to-fuchsia-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />

                {/* Subtle top-right ambient glow on hover */}
                <div className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-purple-accent/0 group-hover:bg-purple-accent/15 blur-2xl transition-colors duration-500" />

                <div>
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-purple-accent/10 dark:bg-purple-accent/15 text-purple-accent border border-purple-accent/20 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-purple-accent group-hover:text-white group-hover:shadow-lg group-hover:shadow-purple-accent/30 transition-all duration-300">
                        {group.icon}
                      </div>
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-purple-accent">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-accent animate-pulse" />
                          <span>Domain {group.number}</span>
                        </span>
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#121316] dark:text-white tracking-tight">
                          {group.title}
                        </h3>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-neutral-100 dark:bg-white/5 text-neutral-500 dark:text-neutral-400 border border-black/[0.05] dark:border-white/[0.08] shrink-0 group-hover:border-purple-accent/30 group-hover:text-purple-accent transition-colors duration-300">
                      {group.skills.length} Skills
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mb-6 leading-relaxed">
                    {group.subtitle}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Interactive Skill Chips */}
                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill, skillIdx) => {
                      const isActive =
                        selectedSkill === skill.name ||
                        hoveredSkill === skill.name;
                      const isSelected = selectedSkill === skill.name;

                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => handleToggleSkill(skill.name)}
                          onMouseEnter={() => setHoveredSkill(skill.name)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          style={{
                            transitionDelay: isVisible
                              ? `${groupIdx * 110 + skillIdx * 45}ms`
                              : "0ms",
                          }}
                          className={`cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-tight border transition-all duration-300 text-left ${
                            isVisible
                              ? "opacity-100 translate-y-0"
                              : "opacity-0 translate-y-3"
                          } ${
                            isActive
                              ? "bg-purple-accent text-white border-purple-accent shadow-md shadow-purple-500/30 -translate-y-0.5 scale-[1.03]"
                              : "bg-[#FAF9F5] dark:bg-white/[0.04] text-[#121316] dark:text-neutral-200 border-neutral-200/80 dark:border-white/[0.08] hover:border-purple-accent/40"
                          } ${isSelected ? "ring-2 ring-purple-accent/35" : ""}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                              isActive
                                ? "bg-white scale-125"
                                : "bg-purple-accent"
                            }`}
                          />
                          <span>{skill.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* One-line description panel when a skill is clicked */}
                  {activeInGroup && (
                    <div className="rounded-2xl bg-purple-accent/[0.07] dark:bg-purple-accent/[0.12] border border-purple-accent/25 px-4 py-3 flex items-start justify-between gap-3 transition-all duration-300">
                      <p className="text-xs sm:text-sm text-[#121316] dark:text-neutral-200 leading-relaxed">
                        <span className="font-bold text-purple-accent mr-1.5">
                          {activeInGroup.name}:
                        </span>
                        {activeInGroup.description}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedSkill(null)}
                        className="p-1 rounded-lg text-neutral-400 hover:text-neutral-800 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors shrink-0"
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
