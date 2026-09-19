"use client";

import React from "react";
import { ArrowUpRight, CheckCircle2, Layers, Cpu, Globe, Database, BarChart3, Workflow, FileText } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolioData";
import { SectionHeading } from "../ui/SectionHeading";

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  return (
    <section id="projects" className="relative py-24 sm:py-32 bg-[#08090A] border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Portfolio & Systems"
          title="Selected Work"
          subtitle="Projects, systems and workflows I've worked on."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
              className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[#0E1117] border border-white/10 hover:border-blue-500/40 transition-all duration-300 shadow-xl hover:-translate-y-1 overflow-hidden"
            >
              {/* Subtle top indicator border */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Header Tag and Index */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-slate-600 font-semibold">
                    0{index + 1}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-blue-400 transition-colors tracking-tight">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
                  {project.description}
                </p>

                {/* Abstract Visual Graphic Container */}
                <div className="mt-6 mb-6 p-4 rounded-xl bg-black/40 border border-white/5 font-mono text-xs overflow-hidden">
                  {index === 0 && (
                    /* Project 1 Abstract Workflow Dashboard */
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-white/5 pb-2">
                        <span className="flex items-center gap-1 text-blue-400 font-semibold">
                          <Workflow className="w-3.5 h-3.5" /> Pipeline Flow
                        </span>
                        <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                          Validated
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 pt-1 text-[10px]">
                        <div className="p-2 rounded bg-white/[0.02] border border-white/5">
                          <span className="text-slate-500 block">Intake</span>
                          <span className="text-slate-200 font-bold">Standardized</span>
                        </div>
                        <div className="p-2 rounded bg-white/[0.02] border border-white/5">
                          <span className="text-slate-500 block">Routing</span>
                          <span className="text-blue-400 font-bold">Automated</span>
                        </div>
                        <div className="p-2 rounded bg-white/[0.02] border border-white/5">
                          <span className="text-slate-500 block">Status</span>
                          <span className="text-cyan-400 font-bold">Synchronized</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {index === 1 && (
                    /* Project 2 Gym Management System Preview */
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-white/5 pb-2">
                        <span className="flex items-center gap-1 text-indigo-400 font-semibold">
                          <Database className="w-3.5 h-3.5" /> Laravel + MySQL Core
                        </span>
                        <span className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
                          MVC Architecture
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-slate-300 pt-1">
                        <span className="p-1.5 rounded bg-white/[0.03]">Role Auth (Admin/Member)</span>
                        <span className="p-1.5 rounded bg-white/[0.03]">Class Scheduler</span>
                        <span className="p-1.5 rounded bg-white/[0.03]">Billing Records</span>
                      </div>
                    </div>
                  )}

                  {index === 2 && (
                    /* Project 3 Business Website Preview */
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-white/5 pb-2">
                        <span className="flex items-center gap-1 text-sky-400 font-semibold">
                          <Globe className="w-3.5 h-3.5" /> WordPress / WooCommerce
                        </span>
                        <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                          Responsive
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-slate-300 pt-1">
                        <span className="p-1.5 rounded bg-white/[0.03]">Elementor Layout</span>
                        <span className="p-1.5 rounded bg-white/[0.03]">Product Catalog</span>
                        <span className="p-1.5 rounded bg-white/[0.03]">Checkout Setup</span>
                      </div>
                    </div>
                  )}

                  {index === 3 && (
                    /* Project 4 Digital Operations & CRM Preview */
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-white/5 pb-2">
                        <span className="flex items-center gap-1 text-blue-400 font-semibold">
                          <BarChart3 className="w-3.5 h-3.5" /> CRM Operations Model
                        </span>
                        <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                          Process Design
                        </span>
                      </div>
                      <div className="grid grid-cols-4 gap-1 text-center text-[9px] pt-1">
                        <div className="p-1 rounded bg-blue-500/10 text-blue-300">Inquiry</div>
                        <div className="p-1 rounded bg-white/5 text-slate-400">Qualify</div>
                        <div className="p-1 rounded bg-white/5 text-slate-400">Track</div>
                        <div className="p-1 rounded bg-emerald-500/10 text-emerald-300">Deliver</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Tech / Skill Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs rounded-lg bg-white/[0.03] border border-white/10 text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onSelectProject(project)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-xl bg-white/5 hover:bg-blue-600 hover:text-white text-slate-200 border border-white/10 hover:border-blue-500 transition-all duration-200 group/btn"
              >
                <span>{project.buttonText || "View Details"}</span>
                <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
