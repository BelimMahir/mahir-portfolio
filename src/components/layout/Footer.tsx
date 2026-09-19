"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/Icons";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-[#FAF9F5] dark:bg-[#0C0E12] border-t border-black/[0.06] dark:border-white/10 pt-16 pb-12 transition-colors">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-12 border-b border-neutral-200/80 dark:border-white/5">
          
          {/* Brand Info */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md overflow-hidden shadow-sm flex-shrink-0">
                <Image
                  src="/mb-logo.png"
                  alt="Mahir Belim MB Logo"
                  width={28}
                  height={28}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-black text-[#121316] dark:text-white tracking-tight">
                Mahir Belim
              </h3>
            </div>
            <p className="text-xs sm:text-sm font-medium text-neutral-500 dark:text-neutral-400">
              Operations Executive • Digital Operations • Process Improvement
            </p>
          </div>

          {/* Nav Links */}
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-neutral-600 dark:text-neutral-300">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="hover:text-purple-accent transition-colors">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Social & Back to Top */}
          <div className="flex items-center gap-3">
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-full bg-white dark:bg-[#14171F] border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-neutral-300 hover:text-purple-accent transition-colors shadow-sm"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Contact Links Row */}
        <div className="py-6 border-b border-neutral-200/80 dark:border-white/5 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="mailto:belimmahir05@gmail.com"
              className="text-neutral-700 dark:text-neutral-300 hover:text-purple-accent transition-colors font-medium flex items-center gap-1.5"
            >
              <span className="text-neutral-400 dark:text-neutral-500 font-mono text-xs">Email:</span>
              <span>belimmahir05@gmail.com</span>
            </a>
            <a
              href="tel:+918511618931"
              className="text-neutral-700 dark:text-neutral-300 hover:text-purple-accent transition-colors font-medium flex items-center gap-1.5"
            >
              <span className="text-neutral-400 dark:text-neutral-500 font-mono text-xs">Phone:</span>
              <span>+91 85116 18931</span>
            </a>
          </div>

          <a
            href="https://www.linkedin.com/in/mahirbelim/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-700 dark:text-neutral-300 hover:text-purple-accent transition-colors font-semibold inline-flex items-center gap-1"
          >
            <span>LinkedIn</span>
            <span>↗</span>
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-400">
          <p>© 2026 Mahir Belim. All rights reserved.</p>
          <p>Ahmedabad, Gujarat, India</p>
        </div>

      </div>
    </footer>
  );
};
