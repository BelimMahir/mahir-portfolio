"use client";

import React, { useEffect } from "react";
import {
  X,
  CheckCircle2,
  ArrowRight,
  Workflow,
  Users,
  ShieldCheck,
  FileSpreadsheet,
  PhoneCall,
  Clock,
  LayoutDashboard,
  CheckSquare,
  Sparkles,
  Layers,
  ChevronRight,
  TrendingUp,
  Database,
  BarChart3,
  Calendar,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import { ProjectItem, PROJECTS } from "@/data/portfolioData";

interface ProjectModalProps {
  project: ProjectItem | null;
  isOpen?: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  isOpen = true,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project && isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, isOpen, onClose]);

  if (!project || !isOpen) return null;

  const projectIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const projectNumber = `0${projectIdx >= 0 ? projectIdx + 1 : 1}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl lg:max-w-5xl max-h-[90vh] flex flex-col bg-white dark:bg-[#0E1117] border border-black/[0.08] dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden text-[#121316] dark:text-neutral-100 transition-colors">
        
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 border-b border-black/[0.06] dark:border-white/10 bg-white/95 dark:bg-[#0E1117]/95 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider rounded-full bg-purple-accent/10 text-purple-accent border border-purple-accent/20">
              {`Case Study // Project ${projectNumber}`}
            </span>
            <span className="hidden md:inline-block text-xs font-mono text-neutral-400 dark:text-neutral-500">
              {project.category}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/10 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-10">
          
          {/* SECTION 1: Project Title & Overview */}
          <div className="space-y-4 border-b border-black/[0.06] dark:border-white/10 pb-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-neutral-500 dark:text-neutral-400">
              <span>CATEGORY:</span>
              <span className="font-semibold text-purple-accent uppercase tracking-wide">
                {project.category}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#121316] dark:text-white">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
              {project.description}
            </p>

            {/* Main Objective Highlight Box */}
            {project.objective && (
              <div className="p-5 rounded-2xl bg-purple-500/[0.06] dark:bg-purple-500/[0.08] border border-purple-accent/25 flex items-start gap-3.5">
                <div className="p-2 rounded-xl bg-purple-accent text-white shrink-0 mt-0.5 shadow-sm">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-accent block mb-1">
                    Main Objective
                  </span>
                  <p className="text-sm sm:text-base font-medium text-neutral-800 dark:text-neutral-200 leading-relaxed">
                    {project.objective}
                  </p>
                </div>
              </div>
            )}

            {/* Tags Pill Row */}
            <div className="flex flex-wrap gap-2 pt-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-neutral-100 dark:bg-white/5 text-neutral-700 dark:text-neutral-300 border border-neutral-200/80 dark:border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* SECTION 2: Problem & Solution */}
          {project.caseStudy && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Problem */}
              <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-[#14171F] border border-black/[0.06] dark:border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  Operational Challenge (Problem)
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {project.caseStudy.problem}
                </p>
              </div>

              {/* Solution */}
              <div className="p-6 rounded-2xl bg-purple-50/50 dark:bg-purple-950/15 border border-purple-accent/30 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-purple-accent">
                  <span className="w-2 h-2 rounded-full bg-purple-accent" />
                  Implemented Solution
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {project.caseStudy.solution}
                </p>
              </div>
            </div>
          )}

          {/* SECTION 3: Key Workflow (Horizontal Desktop / Vertical Mobile) */}
          {project.keyWorkflow && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black tracking-tight text-[#121316] dark:text-white flex items-center gap-2">
                  <Workflow className="w-5 h-5 text-purple-accent" />
                  <span>Key Workflow Pipeline</span>
                </h3>
                <span className="text-xs font-mono text-neutral-400">
                  6-Stage Operational Flow
                </span>
              </div>

              {/* Desktop Horizontal / Mobile Vertical Pipeline */}
              <div className="p-5 sm:p-6 rounded-2xl bg-neutral-50 dark:bg-[#14171F] border border-black/[0.06] dark:border-white/10">
                <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                  {project.keyWorkflow.map((stage, idx, arr) => (
                    <React.Fragment key={stage}>
                      <div className="flex-1 flex flex-col items-center text-center p-3 sm:p-4 rounded-xl bg-white dark:bg-[#0E1117] border border-neutral-200/80 dark:border-white/10 shadow-sm group hover:border-purple-accent/40 transition-colors">
                        <span className="text-[10px] font-mono font-black text-purple-accent mb-1">
                          0{idx + 1}
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-[#121316] dark:text-white leading-tight">
                          {stage}
                        </span>
                      </div>
                      {idx < arr.length - 1 && (
                        <div className="flex items-center justify-center py-1 md:py-0 text-neutral-400 dark:text-neutral-500">
                          <span className="md:hidden text-xs">↓</span>
                          <span className="hidden md:inline text-xs">→</span>
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECTION 4: Calling Workflow (Operational Example & History) */}
          {project.callingWorkflow && (
            <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-[#14171F] border border-black/[0.06] dark:border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base sm:text-lg font-black tracking-tight text-[#121316] dark:text-white flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-purple-accent" />
                  <span>Calling Workflow Process (Operational Example)</span>
                </h3>
              </div>

              {/* Steps progression */}
              <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs">
                {project.callingWorkflow.map((step, idx, arr) => (
                  <React.Fragment key={step}>
                    <span className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#0E1117] border border-neutral-200/80 dark:border-white/10 text-neutral-800 dark:text-neutral-200 font-semibold shadow-2xs">
                      {step}
                    </span>
                    {idx < arr.length - 1 && (
                      <span className="text-neutral-400 dark:text-neutral-600">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Note Callout */}
              <div className="p-3.5 rounded-xl bg-purple-accent/[0.06] dark:bg-purple-accent/[0.08] border border-purple-accent/20 flex items-center gap-2.5 text-xs text-neutral-700 dark:text-neutral-300">
                <Clock className="w-4 h-4 text-purple-accent shrink-0" />
                <span>
                  <strong>Audit Trail:</strong> The system maintains a complete chronological activity history and touchpoint log for each influencer lead.
                </span>
              </div>
            </div>
          )}

          {/* SECTION 5: Key Features (Clean Feature Cards Grid) */}
          {project.keyFeatures && (
            <div className="space-y-4">
              <h3 className="text-lg font-black tracking-tight text-[#121316] dark:text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-purple-accent" />
                <span>Key Features & Functional Capabilities</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {project.keyFeatures.map((feat) => (
                  <div
                    key={feat.title}
                    className="p-5 rounded-2xl bg-neutral-50 dark:bg-[#14171F] border border-black/[0.06] dark:border-white/10 space-y-2 hover:border-purple-accent/30 transition-colors"
                  >
                    <h4 className="text-sm font-extrabold text-[#121316] dark:text-white flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-accent" />
                      {feat.title}
                    </h4>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                      {feat.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 6: User Roles (Two-column: Admin vs Caller) */}
          {project.userRoles && (
            <div className="space-y-4">
              <h3 className="text-lg font-black tracking-tight text-[#121316] dark:text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-accent" />
                <span>User Roles & Permission Boundaries</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Admin Role */}
                <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-[#14171F] border border-black/[0.06] dark:border-white/10 space-y-4">
                  <div className="flex items-center justify-between border-b border-black/[0.05] dark:border-white/10 pb-3">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-accent">
                      ROLE // 01
                    </span>
                    <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-purple-accent text-white">
                      ADMIN
                    </span>
                  </div>
                  <ul className="space-y-2.5">
                    {project.userRoles.admin.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-purple-accent shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Caller Role */}
                <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-[#14171F] border border-black/[0.06] dark:border-white/10 space-y-4">
                  <div className="flex items-center justify-between border-b border-black/[0.05] dark:border-white/10 pb-3">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      ROLE // 02
                    </span>
                    <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-emerald-600 text-white">
                      CALLER
                    </span>
                  </div>
                  <ul className="space-y-2.5">
                    {project.userRoles.caller.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 7: Manager Visibility (Complete Calling Visibility Checklist) */}
          {project.managerVisibilityQuestions && (
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF9F5] dark:bg-[#14171F] border border-purple-accent/30 space-y-5">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-accent block mb-1">
                  Managerial Control & Oversight
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-[#121316] dark:text-white tracking-tight">
                  Complete Calling Visibility
                </h3>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                  Answers all core operational oversight questions in real time through dashboard checklists:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.managerVisibilityQuestions.map((q) => (
                  <div
                    key={q}
                    className="p-3.5 rounded-xl bg-white dark:bg-[#0E1117] border border-black/[0.06] dark:border-white/10 flex items-center gap-3 shadow-2xs"
                  >
                    <div className="w-5 h-5 rounded-md bg-purple-accent/10 dark:bg-purple-accent/20 text-purple-accent flex items-center justify-center shrink-0">
                      <CheckSquare className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                      {q}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 8: My Role */}
          {project.myRole && (
            <div className="space-y-4">
              <h3 className="text-lg font-black tracking-tight text-[#121316] dark:text-white">
                My Role
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {project.myRole.map((role) => (
                  <span
                    key={role}
                    className="px-3.5 py-1.5 rounded-xl bg-neutral-100 dark:bg-white/5 border border-neutral-200/80 dark:border-white/10 text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-200 shadow-2xs"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 9: Operational Impact (Practical, Zero Fake Stats) */}
          {project.operationalImpact && (
            <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-[#14171F] border border-black/[0.06] dark:border-white/10 space-y-4">
              <h3 className="text-lg font-black tracking-tight text-[#121316] dark:text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-accent" />
                <span>Operational Impact & Results</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.operationalImpact.map((item) => (
                  <li
                    key={item}
                    className="p-4 rounded-xl bg-white dark:bg-[#0E1117] border border-neutral-200/80 dark:border-white/10 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-purple-accent shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* SECTION 10: Tools & System Components */}
          {project.systemComponents && (
            <div className="space-y-4">
              <h3 className="text-lg font-black tracking-tight text-[#121316] dark:text-white flex items-center gap-2">
                <Database className="w-5 h-5 text-purple-accent" />
                <span>Tools & System Components</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.systemComponents.map((comp) => (
                  <span
                    key={comp}
                    className="px-3 py-1.5 rounded-lg bg-neutral-100 dark:bg-white/5 border border-neutral-200/80 dark:border-white/10 font-mono text-xs text-neutral-700 dark:text-neutral-300"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Sticky Footer */}
        <div className="sticky bottom-0 z-20 flex items-center justify-between px-6 py-4 border-t border-black/[0.06] dark:border-white/10 bg-white/95 dark:bg-[#0E1117]/95 backdrop-blur-md">
          <span className="text-xs font-mono text-neutral-400">
            {`Project ${projectNumber} // Operations Portfolio`}
          </span>
          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold text-white bg-purple-accent hover:bg-purple-hover rounded-full transition-all duration-300"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-bold text-white bg-[#121316] dark:bg-white dark:text-[#121316] hover:bg-purple-accent dark:hover:bg-purple-accent dark:hover:text-white rounded-full transition-all duration-300"
            >
              Close Case Study
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

