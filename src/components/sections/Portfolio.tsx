"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { ProjectItem, PROJECTS } from "@/data/portfolioData";

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

// CRM Interface Visual Preview Placeholder Component
const InfluencerCrmPreview: React.FC = () => {
  return (
    <div className="w-full h-full rounded-xl bg-[#0F1117] text-white p-4 sm:p-5 flex flex-col justify-between border border-white/10 shadow-inner font-sans select-none overflow-hidden relative">
      {/* Top Browser / Window Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-[11px] font-mono font-medium text-neutral-400 ml-1 hidden sm:inline">
            crm.callingtracker.app
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            LIVE PIPELINE
          </span>
          <span className="text-[10px] font-mono text-neutral-400 bg-white/5 px-2 py-0.5 rounded border border-white/5">
            Batch: Q3_Leads.csv
          </span>
        </div>
      </div>

      {/* Metrics Counter Bar */}
      <div className="grid grid-cols-4 gap-2 my-3 font-mono">
        <div className="bg-white/5 border border-white/5 p-2 rounded-xl text-center">
          <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Assigned</span>
          <span className="text-sm font-bold text-white">48</span>
        </div>
        <div className="bg-white/5 border border-white/5 p-2 rounded-xl text-center">
          <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Contacted</span>
          <span className="text-sm font-bold text-emerald-400">26</span>
        </div>
        <div className="bg-white/5 border border-white/5 p-2 rounded-xl text-center">
          <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Follow-up</span>
          <span className="text-sm font-bold text-amber-400">14</span>
        </div>
        <div className="bg-white/5 border border-white/5 p-2 rounded-xl text-center">
          <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Completed</span>
          <span className="text-sm font-bold text-purple-accent">8</span>
        </div>
      </div>

      {/* Active Calling Queue Rows */}
      <div className="space-y-2 flex-1">
        {/* Lead Row 1 */}
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.04] border border-white/5 hover:border-purple-accent/30 transition-colors text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-accent flex items-center justify-center font-bold font-mono text-xs shrink-0">
              @
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white truncate text-xs">@rohit_vlogs</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-neutral-400">Caller: Priya</span>
              </div>
              <p className="text-[11px] text-neutral-400 truncate">Deliverables pitch sent • Follow-up Fri</p>
            </div>
          </div>
          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
            Contacted
          </span>
        </div>

        {/* Lead Row 2 */}
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.04] border border-white/5 hover:border-purple-accent/30 transition-colors text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold font-mono text-xs shrink-0">
              @
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white truncate text-xs">@lifestyle_maya</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-neutral-400">Caller: Mahir</span>
              </div>
              <p className="text-[11px] text-neutral-400 truncate">Call back tomorrow 3:00 PM • Rate card</p>
            </div>
          </div>
          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
            Follow-up
          </span>
        </div>

        {/* Lead Row 3 */}
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.04] border border-white/5 hover:border-purple-accent/30 transition-colors text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-neutral-800 text-neutral-300 flex items-center justify-center font-bold font-mono text-xs shrink-0">
              @
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white truncate text-xs">@tech_sam</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-neutral-400">Caller: Rahul</span>
              </div>
              <p className="text-[11px] text-neutral-400 truncate">Lead imported from CSV • Queue ready</p>
            </div>
          </div>
          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-accent border border-purple-500/20 shrink-0">
            Pending
          </span>
        </div>
      </div>

      {/* Footer / Quick Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[10px] font-mono text-neutral-400">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-accent" />
          <span>Activity History: Chronologically Logged</span>
        </span>
        <div className="flex gap-1.5">
          <span className="px-2 py-0.5 rounded bg-white/5 text-neutral-300 border border-white/5">
            + Log Call
          </span>
          <span className="px-2 py-0.5 rounded bg-purple-accent/20 text-purple-accent border border-purple-accent/30">
            Export CSV
          </span>
        </div>
      </div>
    </div>
  );
};

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  return (
    <section id="projects" className="py-24 sm:py-32 bg-[#FAF9F5] dark:bg-[#0E1117] transition-colors border-t border-black/[0.05] dark:border-white/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 block mb-3 font-semibold">
            03 // Projects
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#121316] dark:text-white tracking-tight">
            Projects
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 mt-3">
            Core operational workflows, web applications, and digital business systems.
          </p>
        </div>

        {/* Projects Cards Container */}
        <div className="space-y-12">
          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
              className="group p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#14171F] border border-neutral-200/80 dark:border-white/10 hover:border-purple-accent/40 dark:hover:border-purple-accent/40 transition-all duration-300 shadow-sm hover:shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Column: Details */}
              <div className="lg:col-span-6 flex flex-col justify-between h-full space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl sm:text-4xl font-black font-mono text-purple-accent">
                      0{index + 1}
                    </span>
                    {project.category && (
                      <span className="text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/5 text-neutral-600 dark:text-neutral-300">
                        {project.category}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#121316] dark:text-white tracking-tight group-hover:text-purple-accent transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 mt-3 leading-relaxed">
                    {project.cardDescription || project.description}
                  </p>
                </div>

                {/* Tags */}
                {(project.cardTags || project.tags) && (
                  <div className="flex flex-wrap gap-2">
                    {(project.cardTags || project.tags).map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-neutral-100 dark:bg-white/5 text-neutral-700 dark:text-neutral-300 border border-neutral-200/60 dark:border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* View Case Study Arrow Link */}
                <div className="pt-2">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 text-sm font-bold text-purple-accent hover:text-purple-hover group/link transition-colors"
                  >
                    <span>{project.buttonText || "View Case Study →"}</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Right Column: Large Dashboard-style Visual Container */}
              <div className="lg:col-span-6 h-80 sm:h-96 rounded-2xl bg-neutral-950 border border-neutral-800 p-2 sm:p-2.5 overflow-hidden shadow-lg group-hover:border-purple-accent/40 transition-colors">
                <InfluencerCrmPreview />
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export const Portfolio = Projects;


