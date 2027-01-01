"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface HeroProps {
  onOpenResume?: () => void;
}

const HERO_CAPABILITIES = [
  "Operations Management",
  "Process Improvement",
  "CRM & Lead Management",
  "Workflow Automation",
  "Reporting & Analytics",
  "Project Coordination",
  "AI & Digital Operations",
];

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  // Parallax cursor tracking (3-8px max for premium feel)
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  // Dynamic capability text rotator
  const [capabilityIndex, setCapabilityIndex] = useState(0);
  const [animState, setAnimState] = useState<"visible" | "exit" | "enter">("visible");

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimState("exit");

      setTimeout(() => {
        setCapabilityIndex((prev) => (prev + 1) % HERO_CAPABILITIES.length);
        setAnimState("enter");

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setAnimState("visible");
          });
        });
      }, 250);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2; // -1 to 1
      const y = (e.clientY / innerHeight - 0.5) * 2;
      setMouseOffset({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between pt-12 sm:pt-16 pb-24 sm:pb-24 overflow-hidden bg-[#EEF2E6] dark:bg-[#0C0E12] transition-colors select-none"
    >
      {/* 2-3 Subtle Circular Outline Elements */}
      <div
        className="absolute top-1/4 left-[35%] w-16 h-16 sm:w-24 sm:h-24 rounded-full border border-neutral-400/30 dark:border-white/20 pointer-events-none transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${mouseOffset.x * 8}px, ${mouseOffset.y * 8}px, 0)`,
        }}
      />
      <div
        className="absolute top-1/3 right-[32%] w-8 h-8 rounded-full border border-neutral-400/25 dark:border-white/15 pointer-events-none transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${mouseOffset.x * -6}px, ${mouseOffset.y * -6}px, 0)`,
        }}
      >
        <span className="absolute inset-2 rounded-full bg-neutral-400/20 dark:bg-white/10" />
      </div>
      <div
        className="absolute top-[48%] left-[28%] w-3 h-3 rounded-full bg-neutral-400/40 dark:bg-white/20 pointer-events-none transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${mouseOffset.x * 10}px, ${mouseOffset.y * 10}px, 0)`,
        }}
      />

      {/* Floating Pill Badge: "Operations + Technology" */}
      <div
        className="inline-flex items-center gap-2 absolute top-4 right-4 sm:top-10 sm:right-12 lg:right-[12%] z-20 px-3 py-1.5 sm:px-3.5 rounded-full bg-white/80 dark:bg-white/[0.06] backdrop-blur-md border border-black/[0.08] dark:border-white/[0.12] shadow-sm text-[10px] sm:text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-300 pointer-events-none transition-transform duration-500"
        style={{
          transform: `translate3d(${mouseOffset.x * 4}px, ${mouseOffset.y * 4}px, 0)`,
        }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-purple-accent animate-pulse" />
        <span>
          Operations <span className="text-purple-accent font-bold">+</span> Technology
        </span>
      </div>

      {/* CENTER PORTRAIT STAGE + GIANT BACKGROUND TYPOGRAPHY */}
      <div className="relative z-10 flex-1 flex items-end justify-center pointer-events-none mt-6 sm:mt-8 lg:mt-0">
        {/* GIANT BACKGROUND OUTLINED TYPOGRAPHY: MAHIR (Anchored behind portrait) */}
        <div
          className="absolute inset-0 flex items-start sm:items-center justify-center pt-10 sm:pt-0 pointer-events-none z-0 overflow-hidden transition-transform duration-500 ease-out"
          style={{
            transform: `translate3d(${mouseOffset.x * 2.5}px, ${mouseOffset.y * 2}px, 0)`,
          }}
        >
          <h1 className="text-[29vw] sm:text-[26vw] lg:text-[24vw] font-black tracking-tight text-outline select-none leading-none opacity-100 uppercase font-sans">
            MAHIR
          </h1>
        </div>

        <div className="relative z-10 w-[290px] sm:w-[460px] md:w-[540px] lg:w-[660px] xl:w-[720px] max-w-[92vw] pointer-events-auto flex justify-center">
          {/* Subtle soft gradient glow behind Mahir's silhouette */}
          <div className="absolute inset-0 -bottom-10 bg-purple-accent/10 dark:bg-purple-accent/15 blur-3xl rounded-full pointer-events-none -z-10" />

          <Image
            src="/mahir-cutout.png"
            alt="Mahir Belim - Operations Executive"
            width={1254}
            height={1254}
            quality={100}
            unoptimized
            priority
            className="w-full h-auto object-contain select-none"
          />

          {/* Clean bottom fade overlay (avoids GPU mask-image blur on the portrait) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-24 bg-gradient-to-t from-[#EEF2E6] dark:from-[#0C0E12] via-[#EEF2E6]/60 dark:via-[#0C0E12]/60 to-transparent" />
        </div>
      </div>

      {/* LOWER HERO INFORMATION BAR (Left Information + Right CTA) */}
      <div className="relative z-20 max-w-6xl mx-auto w-full px-5 sm:px-8 mt-4 sm:mt-0">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          
          {/* LEFT HERO INFORMATION BLOCK */}
          <div className="flex flex-col items-start space-y-1 sm:space-y-1.5 max-w-sm">
            <div className="mb-2 sm:mb-2.5">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-purple-accent font-semibold block mb-0.5">
                Hello, I&apos;m
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-[1.08] text-[#121316] dark:text-white">
                Mahir{" "}
                <span className="bg-gradient-to-r from-purple-accent via-violet-500 to-indigo-500 bg-clip-text text-transparent">
                  Belim
                </span>
              </h2>
            </div>

            <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 font-semibold">
              Currently
            </span>
            <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#121316] dark:text-white">
              Operations Executive
            </h3>
            <p className="text-xs sm:text-sm font-medium text-neutral-600 dark:text-neutral-300">
              Talent Flow Technologies Private Limited
            </p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Ahmedabad, India
            </p>

            {/* Dynamic Capability Text Element */}
            <div className="pt-2.5 sm:pt-3 flex flex-col items-start select-none">
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 font-medium mb-1">
                I work across
              </span>
              <div className="h-7 sm:h-8 flex items-center overflow-hidden">
                <div
                  className={`flex items-center gap-2 font-extrabold text-base sm:text-lg text-purple-accent tracking-tight transition-all ${
                    animState === "visible"
                      ? "opacity-100 translate-y-0 duration-350 ease-out"
                      : animState === "exit"
                      ? "opacity-0 -translate-y-2.5 duration-250 ease-in"
                      : "opacity-0 translate-y-2.5 duration-0"
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-accent shrink-0" />
                  <span>{HERO_CAPABILITIES[capabilityIndex]}</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT HERO CTA BLOCK */}
          <div className="flex flex-col items-start md:items-end space-y-3 w-full sm:w-auto">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
              <a
                href="https://www.linkedin.com/in/mahirbelim/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-purple-accent to-indigo-600 hover:from-purple-hover hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98] text-center"
              >
                <span>LinkedIn</span>
                <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </a>

              <a
                href="mailto:belimmahir05@gmail.com"
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-white/90 dark:bg-[#14171F]/90 backdrop-blur-md hover:bg-white dark:hover:bg-[#1A1E29] text-[#121316] dark:text-white border border-neutral-300/80 dark:border-white/15 font-semibold text-sm hover:text-purple-accent hover:border-purple-accent/50 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98] text-center"
              >
                <Mail className="w-4 h-4 text-purple-accent" />
                <span>Email</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-purple-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>

            <Link
              href="#projects"
              className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-neutral-700 dark:text-neutral-300 hover:text-purple-accent transition-colors self-start md:self-end"
            >
              <span>View My Work</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};
