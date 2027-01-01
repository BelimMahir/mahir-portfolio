"use client";

import React from "react";

const MARQUEE_ITEMS = [
  "Operations Management",
  "Process Improvement",
  "CRM & Lead Management",
  "Workflow Automation",
  "KPI & Performance Tracking",
  "AI & Digital Operations",
  "Influencer Marketing Operations",
  "Stakeholder Coordination",
];

export const MarqueeStrip: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden border-y border-black/[0.06] dark:border-white/[0.08] bg-white/60 dark:bg-[#0E1117]/80 backdrop-blur-sm py-3.5 sm:py-4 select-none"
    >
      {/* Left & Right edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 z-10 bg-gradient-to-r from-[#EEF2E6] dark:from-[#0C0E12] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 z-10 bg-gradient-to-l from-[#EEF2E6] dark:from-[#0C0E12] to-transparent" />

      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10">
            {MARQUEE_ITEMS.map((item) => (
              <div
                key={`${dup}-${item}`}
                className="flex items-center gap-6 sm:gap-10 shrink-0"
              >
                <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.18em] font-semibold text-neutral-700 dark:text-neutral-300">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-purple-accent shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
