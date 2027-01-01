"use client";

import React, { useState, useEffect } from "react";
import { FloatingDock } from "@/components/layout/FloatingDock";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { MarqueeStrip } from "@/components/ui/MarqueeStrip";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Portfolio } from "@/components/sections/Portfolio";
import { Skills } from "@/components/sections/Skills";
import { SpecialSection } from "@/components/sections/SpecialSection";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { ResumeModal } from "@/components/ui/ResumeModal";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { ProjectItem } from "@/data/portfolioData";

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Sync dark mode class
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="relative min-h-screen bg-[#EEF2E6] dark:bg-[#0C0E12] text-[#121316] dark:text-neutral-100 transition-colors selection:bg-purple-accent/20 selection:text-purple-accent font-sans">
      {/* Top Scroll Progress Bar & Section Reveal */}
      <ScrollProgress />

      {/* Animated Ambient Particle & Orb Background */}
      <AnimatedBackground />

      {/* Custom 3D Cursor & Trailing Pointer */}
      <CustomCursor />

      {/* macOS-style Floating Bottom Dock Navigation */}
      <FloatingDock
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
      />

      {/* Main Content */}
      <main className="relative z-10">
        {/* Hero Section: Centered Portrait, Giant Outlined Typography, Parallax */}
        <Hero onOpenResume={() => setIsResumeOpen(true)} />

        {/* Smooth Infinite Operational Capabilities Marquee */}
        <MarqueeStrip />

        {/* Section 1: About Me */}
        <About />

        {/* Section 2: Experience Timeline */}
        <Experience />

        {/* Section 3: Portfolio / Selected Work */}
        <Portfolio onSelectProject={(p) => setSelectedProject(p)} />

        {/* Section 4: Capabilities (Skills) */}
        <Skills />

        {/* Section 5: Operations meets Technology Special Diagram */}
        <SpecialSection />

        {/* Section 6: Education */}
        <Education />

        {/* Section 7: Contact Form & Channels */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Resume Viewer / Print Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* Project Case Study Deep-Dive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
