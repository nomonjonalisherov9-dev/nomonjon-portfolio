'use client';

import { useEffect, useRef } from 'react';

interface RibbonPoint {
  x: number;
  y: number;
  age: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
  color: string;
}

export function MouseSpotlight() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Touch qurilmalarda o'chirish
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const trail: RibbonPoint[] = [];
    const sparks: Spark[] = [];
    const mouse = { x: -500, y: -500, active: false, hoveringInteractive: false };
    const ring = { x: -500, y: -500, radius: 14 };
    const sparkColors = ['#2F6BFF', '#38BDF8', '#60A5FA', '#818CF8'];

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!mouse.active) {
        ring.x = e.clientX;
        ring.y = e.clientY;
        mouse.active = true;
      }

      const target = e.target as HTMLElement | null;
      mouse.hoveringInteractive = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"]'),
      );

      trail.push({ x: e.clientX, y: e.clientY, age: 0 });
      if (trail.length > 26) trail.shift();

      // Harakatda mayda nurli uchqun zarrachalar qoldirish
      if (Math.random() > 0.35) {
        sparks.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.5) * 1.4 - 0.3,
          life: 1,
          size: 1.8 + Math.random() * 2.6,
          color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
        });
        if (sparks.length > 45) sparks.shift();
      }
    };

    const handleLeave = () => {
      mouse.active = false;
    };

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Aniq ko'rinadigan silliq ko'k-moviy nurli lenta (comet ribbon trail)
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].age += 1;
        if (trail[i].age > 24) {
          trail.splice(i, 1);
        }
      }

      if (trail.length > 1) {
        for (let i = 1; i < trail.length; i++) {
          const prev = trail[i - 1];
          const curr = trail[i];
          const ratio = i / trail.length;
          const fade = Math.max(0, 1 - curr.age / 24);
          const alpha = ratio * fade * 0.75;

          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle =
            i % 2 === 0
              ? `rgba(47, 107, 255, ${alpha})`
              : `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = Math.max(1, ratio * 6 * fade);
          ctx.lineCap = 'round';
          ctx.shadowBlur = 14;
          ctx.shadowColor = 'rgba(47, 107, 255, 0.7)';
          ctx.stroke();
        }
        ctx.shadowBlur = 0;
      }

      // 2. Orqada qoladigan mayda uchqun zarrachalar
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.032;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = s.life * 0.85;
        ctx.fillStyle = s.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 3. Mishka atrofida silliq ergashuvchi halqa (interaktiv elementda kattalashadi)
      if (mouse.active) {
        ring.x += (mouse.x - ring.x) * 0.22;
        ring.y += (mouse.y - ring.y) * 0.22;
        const targetRadius = mouse.hoveringInteractive ? 22 : 12;
        ring.radius += (targetRadius - ring.radius) * 0.2;

        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        ctx.strokeStyle = mouse.hoveringInteractive
          ? 'rgba(56, 189, 248, 0.9)'
          : 'rgba(47, 107, 255, 0.75)';
        ctx.lineWidth = 1.8;
        ctx.shadowBlur = 12;
        ctx.shadowColor = 'rgba(47, 107, 255, 0.65)';
        ctx.stroke();

        // Aniq bosish uchun qoq markazdagi kichik nurli nuqta
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, mouse.hoveringInteractive ? 4 : 3, 0, Math.PI * 2);
        ctx.fillStyle = mouse.hoveringInteractive ? '#38BDF8' : '#FFFFFF';
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#2F6BFF';
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60]"
    />
  );
}
