"use client";

import React from "react";
import { Mail, Phone } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/Icons";

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#FAF9F5] dark:bg-[#0E1117] transition-colors border-t border-black/[0.05] dark:border-white/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Very Large Headline */}
        <div className="max-w-4xl">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 block mb-4 font-semibold">
            07 // Get In Touch
          </span>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-[#121316] dark:text-white tracking-tighter leading-[1.05]">
            Let&apos;s create
            <br />
            <span className="text-purple-accent">better systems.</span>
          </h2>
          <p className="mt-6 text-base sm:text-xl text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal max-w-2xl">
            Interested in operations, project coordination, process improvement and technology-enabled opportunities.
          </p>

          {/* Direct Contact Methods: Email, Phone, LinkedIn */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 max-w-4xl">
            {/* Email */}
            <a
              href="mailto:belimmahir05@gmail.com"
              className="group p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#14171F] border border-neutral-200/80 dark:border-white/10 hover:border-purple-accent/40 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-purple-accent/10 dark:bg-purple-accent/20 text-purple-accent flex items-center justify-center transition-transform group-hover:scale-105">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-neutral-400 group-hover:text-purple-accent transition-colors">↗</span>
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 font-semibold block mb-1.5">
                  Email
                </span>
                <p className="text-sm sm:text-base font-bold text-[#121316] dark:text-white group-hover:text-purple-accent transition-colors break-all">
                  belimmahir05@gmail.com
                </p>
              </div>
            </a>

            {/* Phone */}
            <a
              href="tel:+918511618931"
              className="group p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#14171F] border border-neutral-200/80 dark:border-white/10 hover:border-purple-accent/40 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-purple-accent/10 dark:bg-purple-accent/20 text-purple-accent flex items-center justify-center transition-transform group-hover:scale-105">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-neutral-400 group-hover:text-purple-accent transition-colors">↗</span>
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 font-semibold block mb-1.5">
                  Phone
                </span>
                <p className="text-sm sm:text-base font-bold text-[#121316] dark:text-white group-hover:text-purple-accent transition-colors">
                  +91 85116 18931
                </p>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/mahirbelim/"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#14171F] border border-neutral-200/80 dark:border-white/10 hover:border-purple-accent/40 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-purple-accent/10 dark:bg-purple-accent/20 text-purple-accent flex items-center justify-center transition-transform group-hover:scale-105">
                  <LinkedInIcon className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-neutral-400 group-hover:text-purple-accent transition-colors">↗</span>
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 font-semibold block mb-1.5">
                  LinkedIn
                </span>
                <p className="text-sm sm:text-base font-bold text-[#121316] dark:text-white group-hover:text-purple-accent transition-colors break-all">
                  linkedin.com/in/mahirbelim
                </p>
              </div>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

