'use client';

import { useEffect, useRef } from 'react';

interface RisingDot {
  x: number;
  y: number;
  r: number;
  speedY: number;
  driftX: number;
  phase: number;
  alpha: number;
  colorIndex: number;
}

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const DOT_COUNT = 65;
    const dots: RisingDot[] = Array.from({ length: DOT_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.5 + Math.random() * 2.8,
      speedY: 0.35 + Math.random() * 0.85,
      driftX: 0.2 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.55,
      colorIndex: Math.floor(Math.random() * 4),
    }));

    const darkColors = [
      '47, 107, 255',   // Electric Blue
      '56, 189, 248',   // Cyan
      '129, 140, 248',  // Indigo
      '226, 232, 240',  // Crisp White-Blue
    ];
    const lightColors = [
      '47, 107, 255',   // Electric Blue
      '14, 165, 233',   // Sky
      '99, 102, 241',   // Indigo
      '59, 130, 246',   // Blue
    ];

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    let tick = 0;
    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 0.015;

      const isLight =
        document.documentElement.getAttribute('data-theme') === 'light';
      const palette = isLight ? lightColors : darkColors;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.y -= d.speedY;
        d.x += Math.sin(tick + d.phase) * d.driftX;

        if (d.y < -12) {
          d.y = height + 12;
          d.x = Math.random() * width;
        }
        if (d.x < -12) d.x = width + 12;
        if (d.x > width + 12) d.x = -12;

        const rgb = palette[d.colorIndex];
        const a = isLight ? d.alpha * 0.55 : d.alpha;

        // Soft outer glow
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * 2.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${a * 0.22})`;
        ctx.fill();

        // Crisp glowing dot core
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${a})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener('resize', handleResize);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* 4 ta sekin aylanib yuruvchi ambient rang sferasi */}
      <div
        className="bg-orb-1 absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full blur-[120px] sm:h-[540px] sm:w-[540px]"
        style={{ backgroundColor: 'var(--orb-1)', opacity: 'var(--orb-opacity)' }}
      />
      <div
        className="bg-orb-2 absolute -right-24 top-[15%] h-[380px] w-[380px] rounded-full blur-[120px] sm:h-[500px] sm:w-[500px]"
        style={{ backgroundColor: 'var(--orb-2)', opacity: 'var(--orb-opacity)' }}
      />
      <div
        className="bg-orb-3 absolute -bottom-28 left-[12%] h-[400px] w-[400px] rounded-full blur-[130px] sm:h-[520px] sm:w-[520px]"
        style={{ backgroundColor: 'var(--orb-3)', opacity: 'var(--orb-opacity)' }}
      />
      <div
        className="bg-orb-4 absolute -bottom-24 right-[8%] h-[360px] w-[360px] rounded-full blur-[125px] sm:h-[480px] sm:w-[480px]"
        style={{ backgroundColor: 'var(--orb-4)', opacity: 'var(--orb-opacity)' }}
      />

      {/* Pastdan tepaga silliq ko'tariluvchi nurli nuqtachalar */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
