"use client";

import React, { useEffect, useRef, useState } from "react";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

const TRAIL_COUNT = 6;

const ArrowPointerCursor: React.FC = () => (
  <svg
    width="34"
    height="34"
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-[32px] h-[32px] sm:w-[34px] sm:h-[34px] select-none"
    style={{
      filter:
        "drop-shadow(0 0 2px rgba(255, 255, 255, 0.98)) drop-shadow(0 0 7px rgba(255, 255, 255, 0.85)) drop-shadow(0 0 14px rgba(255, 255, 255, 0.55))",
    }}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="arrowBlackFill" x1="6" y1="5" x2="26" y2="29" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#2A2A32" />
        <stop offset="100%" stopColor="#09090C" />
      </linearGradient>
    </defs>
    {/* Glossy black arrow with white neon border */}
    <path
      d="M7.5 5.5L25.5 14.5C27.2 15.3 27.1 17.8 25.3 18.4L19.4 20.4L24.5 25.5C25.5 26.5 25.5 28.1 24.5 29.1C23.5 30.1 21.9 30.1 20.9 29.1L15.8 24L13.8 29.9C13.2 31.7 10.7 31.8 9.9 30.1L5.4 8.1C4.9 6.3 6.1 4.8 7.5 5.5Z"
      fill="url(#arrowBlackFill)"
      stroke="#FFFFFF"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Subtle specular highlight */}
    <path
      d="M9.5 9.5L12 21.5"
      stroke="rgba(255,255,255,0.28)"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    {/* 3 click accent dashes */}
    <path
      d="M27.5 22.5L30.5 21.5M28.5 26L31.5 26M27 29.2L29.5 31"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const HandPointerCursor: React.FC = () => (
  <svg
    width="34"
    height="34"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-[30px] h-[30px] sm:w-[32px] sm:h-[32px] select-none"
    style={{
      filter:
        "drop-shadow(0 0 2px rgba(255, 255, 255, 0.98)) drop-shadow(0 0 7px rgba(255, 255, 255, 0.85)) drop-shadow(0 0 14px rgba(255, 255, 255, 0.55))",
    }}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="handFill" x1="8" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#2A2A32" />
        <stop offset="100%" stopColor="#09090C" />
      </linearGradient>
    </defs>
    {/* White neon outer border */}
    <path
      d="M12.5 3.5C11.1 3.5 10 4.6 10 6V14.2L8.1 12.6C7 11.7 5.3 11.9 4.5 13.1C3.8 14.1 4 15.5 4.9 16.3L10.7 22.3C12.2 23.9 14.3 25 16.6 25H19.5C23.1 25 26 22.1 26 18.5V12.5C26 11.1 24.9 10 23.5 10C22.9 10 22.3 10.2 21.9 10.6C21.5 9.6 20.6 9 19.5 9C18.9 9 18.3 9.2 17.9 9.6C17.5 8.6 16.6 8 15.5 8C15.3 8 15.1 8 15 8.1V6C15 4.6 13.9 3.5 12.5 3.5Z"
      fill="url(#handFill)"
      stroke="#FFFFFF"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Subtle highlight on index finger */}
    <path
      d="M12.2 6.2V12.5"
      stroke="rgba(255,255,255,0.35)"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);
  const trailRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const posRef = useRef({ x: -100, y: -100 });
  const haloPosRef = useRef({ x: -100, y: -100 });
  const trailPositionsRef = useRef(
    Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 }))
  );
  const rippleIdRef = useRef(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mediaQuery.matches) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-active");

    let rafId = 0;

    const animateTrail = () => {
      const target = posRef.current;

      // Smooth lagging halo ring behind the cursor
      haloPosRef.current.x += (target.x - haloPosRef.current.x) * 0.16;
      haloPosRef.current.y += (target.y - haloPosRef.current.y) * 0.16;

      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${haloPosRef.current.x}px, ${haloPosRef.current.y}px, 0) translate(-50%, -50%)`;
      }

      // Cascading trail particles following behind the cursor
      let prevX = target.x;
      let prevY = target.y;
      for (let i = 0; i < TRAIL_COUNT; i++) {
        const pt = trailPositionsRef.current[i];
        const ease = 0.34 - i * 0.035;
        pt.x += (prevX - pt.x) * ease;
        pt.y += (prevY - pt.y) * ease;

        const el = trailRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%)`;
        }
        prevX = pt.x;
        prevY = pt.y;
      }

      rafId = requestAnimationFrame(animateTrail);
    };

    rafId = requestAnimationFrame(animateTrail);

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setVisible((prev) => (prev ? prev : true));

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, [role="button"], input, textarea, select, label, .cursor-pointer'
      );
      setIsPointer(Boolean(interactive));
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsPressed(true);
      const id = ++rippleIdRef.current;
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 450);
    };

    const handleMouseUp = () => {
      setIsPressed(false);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const handleMouseEnter = () => {
      setVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Trailing Pointer Particles */}
      {Array.from({ length: TRAIL_COUNT }).map((_, idx) => {
        const size = Math.max(4, 9 - idx * 1);
        const opacity = visible ? Math.max(0.15, 0.65 - idx * 0.09) : 0;
        return (
          <span
            key={idx}
            ref={(el) => {
              trailRefs.current[idx] = el;
            }}
            className="pointer-events-none fixed top-0 left-0 z-[9996] rounded-full bg-neutral-900/75 dark:bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.8)] transition-opacity duration-150"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              opacity,
              transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)",
            }}
          />
        );
      })}

      {/* Smooth Lagging Pointer Halo Ring */}
      <div
        ref={haloRef}
        className={`pointer-events-none fixed top-0 left-0 z-[9997] rounded-full border transition-[width,height,border-color,opacity,box-shadow] duration-200 ease-out ${
          visible ? "opacity-100" : "opacity-0"
        } ${
          isPointer
            ? "w-11 h-11 border-white/90 bg-black/10 shadow-[0_0_16px_rgba(255,255,255,0.75)]"
            : isPressed
            ? "w-7 h-7 border-white/95 shadow-[0_0_14px_rgba(255,255,255,0.85)]"
            : "w-9 h-9 border-neutral-900/45 dark:border-white/60 shadow-[0_0_12px_rgba(255,255,255,0.5)]"
        }`}
        style={{
          transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)",
        }}
      />

      {/* Click Ripple Rings */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="pointer-events-none fixed top-0 left-0 z-[9998] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/90 shadow-[0_0_12px_rgba(255,255,255,0.85)] animate-cursor-ripple"
          style={{
            left: ripple.x,
            top: ripple.y,
          }}
        />
      ))}

      {/* Custom 3D Cursor Icon (Arrow default, Hand on clickable elements) */}
      <div
        ref={cursorRef}
        className={`pointer-events-none fixed top-0 left-0 z-[9999] transition-opacity duration-150 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transform: `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`,
        }}
      >
        <div
          className="relative transition-transform duration-150 ease-out"
          style={{
            transform: isPointer
              ? `translate(-12px, -4px) scale(${isPressed ? 0.88 : 1.05})`
              : `translate(-7px, -5px) scale(${isPressed ? 0.88 : 1})`,
          }}
        >
          {isPointer ? <HandPointerCursor /> : <ArrowPointerCursor />}
        </div>
      </div>
    </>
  );
};
