import React, { useEffect, useRef } from 'react';

interface FestiveSnowfallProps {
  enabled: boolean;
}

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  opacity: number;
  isGoldStar: boolean;
  rotation: number;
  rotSpeed: number;
}

export const FestiveSnowfall: React.FC<FestiveSnowfallProps> = ({ enabled }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Balanced, non-intrusive density for desktop & mobile
    const flakeCount = width < 640 ? 34 : 58;
    const flakes: Flake[] = Array.from({ length: flakeCount }, (_, i) => {
      const isGoldStar = i % 7 === 0; // Subtle champagne-gold New Year starlight motes
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: isGoldStar ? 1.8 + Math.random() * 1.8 : 1.4 + Math.random() * 2.8,
        speedY: isGoldStar ? 0.35 + Math.random() * 0.45 : 0.45 + Math.random() * 0.9,
        driftAmp: 0.25 + Math.random() * 0.55,
        driftFreq: 0.008 + Math.random() * 0.012,
        phase: Math.random() * Math.PI * 2,
        opacity: isGoldStar ? 0.38 + Math.random() * 0.32 : 0.32 + Math.random() * 0.42,
        isGoldStar,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
      };
    });

    const drawSparkle = (x: number, y: number, r: number, rot: number, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = `rgba(218, 165, 32, ${alpha})`;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        const outerX = Math.cos(angle) * (r * 2.1);
        const outerY = Math.sin(angle) * (r * 2.1);
        const midAngle = angle + Math.PI / 4;
        const innerX = Math.cos(midAngle) * (r * 0.55);
        const innerY = Math.sin(midAngle) * (r * 0.55);
        if (i === 0) ctx.moveTo(outerX, outerY);
        else ctx.lineTo(outerX, outerY);
        ctx.lineTo(innerX, innerY);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawFlake = (f: Flake) => {
      if (f.isGoldStar) {
        drawSparkle(f.x, f.y, f.radius, f.rotation, f.opacity);
        return;
      }

      // Soft frosted snowflake visible on both light snow-ivory and dark pine surfaces
      const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 1.4);
      grad.addColorStop(0, `rgba(255, 255, 255, ${f.opacity})`);
      grad.addColorStop(0.55, `rgba(210, 228, 240, ${f.opacity * 0.85})`);
      grad.addColorStop(1, 'rgba(210, 228, 240, 0)');

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius * 1.4, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    };

    let animId = 0;
    let tick = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 1;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        if (!prefersReducedMotion) {
          f.y += f.speedY;
          f.x += Math.sin(tick * f.driftFreq + f.phase) * f.driftAmp;
          f.rotation += f.rotSpeed;

          if (f.y > height + 12) {
            f.y = -12;
            f.x = Math.random() * width;
          }
          if (f.x > width + 12) f.x = -12;
          if (f.x < -12) f.x = width + 12;
        }

        drawFlake(f);
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-30 select-none"
      aria-hidden="true"
    />
  );
};
