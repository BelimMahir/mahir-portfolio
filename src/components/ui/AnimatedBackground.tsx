"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  color: string;
}

export const AnimatedBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -9999, y: -9999 };
    const colors = [
      "139, 92, 246", // purple-accent
      "99, 102, 241", // indigo
      "192, 132, 252", // soft violet
    ];

    const particleCount = Math.min(55, Math.max(28, Math.floor((width * height) / 28000)));
    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35 - 0.08,
      radius: Math.random() * 1.8 + 0.9,
      alpha: Math.random() * 0.45 + 0.18,
      phase: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    let tick = 0;
    const render = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains("dark");

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        // Gentle mouse interaction (soft drift away from pointer)
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 16000 && distSq > 1) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / 126) * 0.45;
          p.x += (dx / dist) * force;
          p.y += (dy / dist) * force;
        }

        // Wrap around viewport edges
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        const twinkle = 0.65 + 0.35 * Math.sin(tick * 2 + p.phase);
        const alpha = p.alpha * twinkle * (isDark ? 1.15 : 0.75);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${alpha.toFixed(3)})`;
        ctx.fill();

        // Connect nearby particles with ultra-subtle constellation lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const lx = p.x - p2.x;
          const ly = p.y - p2.y;
          const lDistSq = lx * lx + ly * ly;
          if (lDistSq < 13000) {
            const lineAlpha = (1 - Math.sqrt(lDistSq) / 114) * (isDark ? 0.14 : 0.08);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[15] overflow-hidden"
    >
      {/* Subtle drifting ambient gradient orbs */}
      <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-purple-accent/[0.06] dark:bg-purple-accent/[0.11] blur-[110px] animate-float-slow" />
      <div className="absolute top-1/2 -right-32 w-[380px] h-[380px] rounded-full bg-indigo-500/[0.05] dark:bg-indigo-500/[0.09] blur-[110px] animate-float-slow-reverse" />
      <div className="absolute -bottom-32 left-1/3 w-[360px] h-[360px] rounded-full bg-purple-400/[0.05] dark:bg-purple-500/[0.08] blur-[100px] animate-float-slow" />

      {/* Interactive particle constellation canvas */}
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
