"use client";

import React, { useEffect } from "react";
import { X, Printer, Download, Mail, MapPin, Briefcase, GraduationCap, Award, CheckCircle2 } from "lucide-react";
import { PERSONAL_INFO, EXPERIENCES, EDUCATION, CERTIFICATIONS, SKILL_CATEGORIES, LANGUAGES } from "@/data/portfolioData";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-fadeIn">
      {/* Container */}
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-[#0E1117] border border-white/10 rounded-2xl shadow-2xl overflow-hidden text-slate-200">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0A0C10]">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            <span className="text-sm font-semibold text-white tracking-wide uppercase">
              Curriculum Vitae • Verified Profile
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body / Resume Preview */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-8 print:p-0 print:overflow-visible">
          {/* Header */}
          <div className="border-b border-white/10 pb-6">
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-lg font-semibold text-blue-400 mt-1">
              {PERSONAL_INFO.designation} • {PERSONAL_INFO.company}
            </p>
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-sm text-slate-400 mt-3">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-blue-400" />
                {PERSONAL_INFO.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-blue-400" />
                {PERSONAL_INFO.email}
              </span>
            </div>
          </div>

          {/* Executive Summary */}
          <div>
            <h2 className="text-xs uppercase font-bold tracking-widest text-slate-400 mb-2">
              Professional Summary
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {PERSONAL_INFO.bioShort}
            </p>
          </div>

          {/* Experience */}
          <div>
            <h2 className="text-xs uppercase font-bold tracking-widest text-slate-400 mb-4 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-blue-400" />
              Professional Experience
            </h2>
            <div className="space-y-6">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="relative pl-4 border-l border-white/10">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="text-base font-bold text-white">
                      {exp.role}
                      <span className="text-blue-400 font-medium"> @ {exp.company}</span>
                    </h3>
                    <span className="text-xs text-slate-400 font-mono">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                    {exp.description}
                  </p>
                  <ul className="mt-2 space-y-1">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                        <span className="text-blue-400 mt-0.5">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[11px] rounded bg-white/5 border border-white/5 text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs uppercase font-bold tracking-widest text-slate-400 mb-4 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-blue-400" />
              Education
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EDUCATION.map((edu, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <h3 className="text-sm font-bold text-white">{edu.degree}</h3>
                  <p className="text-xs text-blue-400 mt-0.5">{edu.institution}</p>
                  <p className="text-xs text-slate-400 font-mono mt-1">{edu.period}</p>
                  {edu.specialization && (
                    <p className="text-xs text-slate-300 mt-1">
                      Specialization: <span className="text-white font-medium">{edu.specialization}</span>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Skills Breakdown */}
          <div>
            <h2 className="text-xs uppercase font-bold tracking-widest text-slate-400 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-400" />
              Core Competencies & Tools
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.category} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="text-xs font-semibold text-slate-200 block mb-2">
                    {cat.category}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 text-[11px] rounded bg-white/5 text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Languages */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <h2 className="text-xs uppercase font-bold tracking-widest text-slate-400 mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-blue-400" />
                Certifications
              </h2>
              <div className="space-y-2">
                {CERTIFICATIONS.map((cert, i) => (
                  <div key={i} className="text-xs">
                    <p className="font-semibold text-slate-200">{cert.title}</p>
                    <p className="text-slate-400">{cert.issuer} • {cert.date}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-xs uppercase font-bold tracking-widest text-slate-400 mb-3">
                Languages
              </h2>
              <div className="space-y-1.5 text-xs text-slate-300">
                {LANGUAGES.map((lang) => (
                  <div key={lang.name} className="flex justify-between items-center py-1 border-b border-white/5">
                    <span className="font-medium text-white">{lang.name}</span>
                    <span className="text-slate-400">{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-white/10 bg-[#0A0C10] text-xs text-slate-400">
          <span>Based in Ahmedabad, Gujarat, India</span>
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-all shadow-lg shadow-blue-600/20"
          >
            <Download className="w-3.5 h-3.5" />
            Download / Print
          </button>
        </div>
      </div>
    </div>
  );
};
