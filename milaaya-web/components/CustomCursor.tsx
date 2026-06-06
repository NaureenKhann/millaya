'use client';

import { useEffect, useRef, useState } from 'react';

// Number of trailing points that form the thread tail
const TRAIL_LENGTH = 28;

interface Point {
  x: number;
  y: number;
}

export default function CustomCursor() {
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const mouse      = useRef<Point>({ x: -200, y: -200 });
  const trail      = useRef<Point[]>(
    Array.from({ length: TRAIL_LENGTH }, () => ({ x: -200, y: -200 }))
  );
  const rafRef     = useRef<number>(0);
  const isHovered  = useRef<boolean>(false);
  const hoverProgress = useRef<number>(0);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize canvas to fill viewport
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Track mouse position and check if hovering over interactive elements
    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;

      const target = e.target as HTMLElement;
      if (target) {
        isHovered.current = target.closest(
          'a, button, [role="button"], .glass-card, [class*="navItem"], [class*="card"], [class*="cta"], input, select, textarea'
        ) !== null;
      } else {
        isHovered.current = false;
      }
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // Animation loop — draw the thread trail
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Shift trail: each point chases the one ahead of it
      trail.current[0].x += (mouse.current.x - trail.current[0].x) * 0.28;
      trail.current[0].y += (mouse.current.y - trail.current[0].y) * 0.28;

      for (let i = 1; i < TRAIL_LENGTH; i++) {
        trail.current[i].x += (trail.current[i - 1].x - trail.current[i].x) * 0.3;
        trail.current[i].y += (trail.current[i - 1].y - trail.current[i].y) * 0.3;
      }

      if (trail.current.length < 2) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }

      // Smoothly interpolate hover state progress
      hoverProgress.current += ((isHovered.current ? 1 : 0) - hoverProgress.current) * 0.15;

      const currentWidth = 1.5 + hoverProgress.current * 1.5;         // 1.5px to 3.0px
      const currentTipRadius = 2.5 + hoverProgress.current * 2.0;     // 2.5px to 4.5px
      const currentGlowRadius = 14 + hoverProgress.current * 14;      // 14px to 28px
      const currentGlowOpacity = 0.30 + hoverProgress.current * 0.25;  // 0.30 to 0.55

      // Draw the thread as a smooth bezier-joined polyline
      ctx.beginPath();
      ctx.moveTo(trail.current[0].x, trail.current[0].y);

      for (let i = 1; i < trail.current.length - 1; i++) {
        const mx = (trail.current[i].x + trail.current[i + 1].x) / 2;
        const my = (trail.current[i].y + trail.current[i + 1].y) / 2;
        ctx.quadraticCurveTo(trail.current[i].x, trail.current[i].y, mx, my);
      }

      // Gold gradient along the trail — bright tip, fades to transparent tail
      const grad = ctx.createLinearGradient(
        trail.current[0].x, trail.current[0].y,
        trail.current[TRAIL_LENGTH - 1].x, trail.current[TRAIL_LENGTH - 1].y
      );
      grad.addColorStop(0.00, 'rgba(255, 248, 220, 0.95)'); // bright ivory tip
      grad.addColorStop(0.10, 'rgba(242, 210, 162, 0.90)'); // highlight gold
      grad.addColorStop(0.30, 'rgba(227, 193, 138, 0.75)'); // champagne gold
      grad.addColorStop(0.55, 'rgba(201, 160,  99, 0.50)'); // antique gold
      grad.addColorStop(0.80, 'rgba(184, 138,  74, 0.25)'); // luxury gold
      grad.addColorStop(1.00, 'rgba(184, 138,  74, 0.00)'); // fade out

      ctx.strokeStyle = grad;
      ctx.lineWidth   = currentWidth;
      ctx.lineCap     = 'round';
      ctx.lineJoin    = 'round';
      ctx.stroke();

      // Glowing dot at the tip (needle eye point)
      ctx.beginPath();
      ctx.arc(trail.current[0].x, trail.current[0].y, currentTipRadius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 248, 220, 0.95)';
      ctx.fill();

      // Soft outer glow ring
      const glowGrad = ctx.createRadialGradient(
        trail.current[0].x, trail.current[0].y, 0,
        trail.current[0].x, trail.current[0].y, currentGlowRadius
      );
      glowGrad.addColorStop(0.0, `rgba(242, 210, 162, ${currentGlowOpacity})`);
      glowGrad.addColorStop(1.0, 'rgba(242, 210, 162, 0.00)');
      ctx.beginPath();
      ctx.arc(trail.current[0].x, trail.current[0].y, currentGlowRadius, 0, Math.PI * 2);
      ctx.fillStyle = glowGrad;
      ctx.fill();

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position:      'fixed',
        inset:          0,
        pointerEvents: 'none',
        zIndex:         99999,
      }}
    />
  );
}
