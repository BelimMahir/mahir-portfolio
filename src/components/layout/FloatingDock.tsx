"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Home,
  User,
  Briefcase,
  FolderKanban,
  Code2,
  Mail,
  Sun,
  Moon,
} from "lucide-react";

interface FloatingDockProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

interface DockItemConfig {
  id: string;
  label: string;
  href?: string;
  external?: boolean;
  isThemeToggle?: boolean;
  icon: React.ReactNode;
}

const LinkedInMark: React.FC<{ className?: string }> = ({
  className = "w-4 h-4 sm:w-[19px] sm:h-[19px]",
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const FloatingDock: React.FC<FloatingDockProps> = ({
  darkMode,
  onToggleDarkMode,
}) => {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mouseX, setMouseX] = useState<number | null>(null);
  const [canHover, setCanHover] = useState(false);
  const slotRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  useEffect(() => {
    const sectionIds = ["home", "about", "experience", "projects", "skills", "contact"];

    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.4;
      let current = "home";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems: DockItemConfig[] = [
    {
      id: "home",
      label: "Home",
      href: "#home",
      icon: <Home className="w-4 h-4 sm:w-[19px] sm:h-[19px]" />,
    },
    {
      id: "about",
      label: "About",
      href: "#about",
      icon: <User className="w-4 h-4 sm:w-[19px] sm:h-[19px]" />,
    },
    {
      id: "experience",
      label: "Experience",
      href: "#experience",
      icon: <Briefcase className="w-4 h-4 sm:w-[19px] sm:h-[19px]" />,
    },
    {
      id: "projects",
      label: "Projects",
      href: "#projects",
      icon: <FolderKanban className="w-4 h-4 sm:w-[19px] sm:h-[19px]" />,
    },
    {
      id: "skills",
      label: "Skills",
      href: "#skills",
      icon: <Code2 className="w-4 h-4 sm:w-[19px] sm:h-[19px]" />,
    },
    {
      id: "contact",
      label: "Contact",
      href: "#contact",
      icon: <Mail className="w-4 h-4 sm:w-[19px] sm:h-[19px]" />,
    },
  ];

  const actionItems: DockItemConfig[] = [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/mahirbelim/",
      external: true,
      icon: <LinkedInMark />,
    },
    {
      id: "theme",
      label: darkMode ? "Light Mode" : "Dark Mode",
      isThemeToggle: true,
      icon: darkMode ? (
        <Sun className="w-4 h-4 sm:w-[19px] sm:h-[19px]" />
      ) : (
        <Moon className="w-4 h-4 sm:w-[19px] sm:h-[19px]" />
      ),
    },
  ];

  const getDockMetrics = (id: string) => {
    if (!canHover || mouseX === null) {
      return { scale: 1, lift: 0, extraSpace: 0 };
    }
    const slot = slotRefs.current[id];
    if (!slot) {
      return { scale: 1, lift: 0, extraSpace: 0 };
    }
    const rect = slot.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const distance = Math.abs(mouseX - centerX);
    const maxDistance = 120;

    if (distance >= maxDistance) {
      return { scale: 1, lift: 0, extraSpace: 0 };
    }

    const factor = Math.cos((distance / maxDistance) * (Math.PI / 2));
    const smoothFactor = factor * factor;
    const scale = 1 + 0.34 * smoothFactor;
    const lift = -8 * smoothFactor;
    const extraSpace = 7 * smoothFactor;
    return { scale, lift, extraSpace };
  };

  const renderDockItem = (item: DockItemConfig) => {
    const isActive = activeSection === item.id;
    const isHovered = hoveredId === item.id;
    const { scale, lift, extraSpace } = getDockMetrics(item.id);

    const buttonClasses = `relative flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl border transition-[background-color,border-color,color,box-shadow] duration-200 ${
      isActive
        ? "bg-purple-accent/15 dark:bg-purple-accent/20 border-purple-accent/50 text-purple-accent shadow-[0_0_20px_rgba(139,92,246,0.28)]"
        : isHovered
        ? "bg-purple-accent/10 dark:bg-white/10 border-purple-accent/40 text-purple-accent dark:text-white shadow-md"
        : "bg-neutral-100/80 dark:bg-white/[0.04] border-black/[0.06] dark:border-white/[0.08] text-neutral-700 dark:text-neutral-300"
    }`;

    const content = (
      <>
        {/* Floating Tooltip */}
        <span
          className={`pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg text-[11px] font-semibold tracking-wide whitespace-nowrap bg-[#121316] dark:bg-white text-white dark:text-[#121316] shadow-lg transition-all duration-150 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1.5"
          }`}
        >
          {item.label}
        </span>

        {item.icon}

        {/* Active Section Dot Indicator */}
        {isActive && (
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-purple-accent shadow-[0_0_8px_rgba(139,92,246,0.9)]" />
        )}
      </>
    );

    const transformStyle: React.CSSProperties = {
      transform: `translate3d(0, ${lift.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`,
      transformOrigin: "bottom center",
      transition:
        mouseX === null
          ? "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)"
          : "transform 110ms cubic-bezier(0.22, 1, 0.36, 1)",
    };

    const slotStyle: React.CSSProperties = {
      marginLeft: `${extraSpace.toFixed(2)}px`,
      marginRight: `${extraSpace.toFixed(2)}px`,
      transition:
        mouseX === null
          ? "margin 220ms cubic-bezier(0.22, 1, 0.36, 1)"
          : "margin 110ms cubic-bezier(0.22, 1, 0.36, 1)",
      zIndex: isHovered ? 20 : 1,
    };

    return (
      <div
        key={item.id}
        ref={(el) => {
          slotRefs.current[item.id] = el;
        }}
        style={slotStyle}
        className="relative flex items-center justify-center shrink-0"
      >
        {item.isThemeToggle ? (
          <button
            type="button"
            onClick={onToggleDarkMode}
            onMouseEnter={() => canHover && setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
            style={transformStyle}
            className={buttonClasses}
            aria-label={item.label}
          >
            {content}
          </button>
        ) : (
          <a
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            onMouseEnter={() => canHover && setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
            style={transformStyle}
            className={buttonClasses}
            aria-label={item.label}
          >
            {content}
          </a>
        )}
      </div>
    );
  };

  return (
    <nav
      aria-label="Bottom dock navigation"
      className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-1rem)]"
    >
      <div
        onMouseMove={(e) => canHover && setMouseX(e.clientX)}
        onMouseLeave={() => {
          setMouseX(null);
          setHoveredId(null);
        }}
        className="flex items-center gap-1 sm:gap-3.5 px-2 py-1.5 sm:px-5 sm:py-3 rounded-2xl sm:rounded-[24px] bg-white/85 dark:bg-[#12141C]/85 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] shadow-[0_12px_40px_rgba(0,0,0,0.14)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.55)]"
      >
        {navItems.map(renderDockItem)}

        {/* Subtle Divider */}
        <div className="w-px h-5 sm:h-7 bg-black/10 dark:bg-white/10 mx-0.5 sm:mx-1.5 shrink-0" />

        {actionItems.map(renderDockItem)}
      </div>
    </nav>
  );
};
