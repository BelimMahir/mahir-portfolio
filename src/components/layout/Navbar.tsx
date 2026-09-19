"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  onOpenContact: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenContact,
  darkMode,
  onToggleDarkMode,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 pt-4 sm:pt-6 transition-all duration-300">
      <div
        className={`max-w-6xl mx-auto rounded-full transition-all duration-300 px-5 sm:px-8 py-3.5 flex items-center justify-between border ${
          isScrolled
            ? "bg-white/95 dark:bg-[#12141A]/95 backdrop-blur-md border-black/[0.08] dark:border-white/10 shadow-xl shadow-black/[0.04]"
            : "bg-white/80 dark:bg-[#12141A]/80 backdrop-blur-sm border-black/[0.06] dark:border-white/10 shadow-sm"
        }`}
      >
        {/* Left: Personal Monogram Logo */}
        <Link
          href="#home"
          className="flex items-center gap-2.5 group transition-transform hover:scale-[1.02]"
        >
          {/* Minimal Geometric Monogram MB */}
          <div className="w-8 h-8 rounded-lg bg-[#121316] dark:bg-white text-white dark:text-[#121316] flex items-center justify-center font-black text-xs tracking-tighter shadow-sm transition-colors">
            MB
          </div>
          <span className="font-extrabold text-base tracking-tight text-[#121316] dark:text-white">
            Mahir<span className="text-purple-accent">.</span>
          </span>
        </Link>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-xs lg:text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-[#121316] dark:hover:text-white transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right: Dark/Light Mode Toggle & "Let's Talk" Button */}
        <div className="flex items-center gap-3">
          {/* Dark / Light Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="p-2 rounded-full text-neutral-600 dark:text-neutral-300 hover:text-[#121316] dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/10 transition-colors"
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-neutral-700" />}
          </button>

          {/* "Let's Talk" Button: White background with subtle grey border */}
          <button
            onClick={onOpenContact}
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2 text-xs lg:text-sm font-semibold rounded-full bg-white dark:bg-[#1A1E26] text-[#121316] dark:text-white border border-neutral-300 dark:border-white/15 hover:border-neutral-400 hover:bg-neutral-50 dark:hover:bg-[#202530] transition-all shadow-sm active:scale-[0.98]"
          >
            <span>Let&apos;s Talk</span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-neutral-700 dark:text-neutral-200"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 max-w-6xl mx-auto rounded-3xl bg-white dark:bg-[#12141A] border border-black/[0.08] dark:border-white/10 p-5 shadow-2xl animate-fadeIn">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 text-sm font-medium text-neutral-800 dark:text-neutral-200 hover:text-purple-accent hover:bg-black/[0.03] dark:hover:bg-white/5 rounded-xl transition-all"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-3 border-t border-neutral-200 dark:border-white/10">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full py-2.5 text-sm font-semibold rounded-full bg-purple-accent text-white hover:bg-purple-hover transition-colors text-center"
              >
                Let&apos;s Talk
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
