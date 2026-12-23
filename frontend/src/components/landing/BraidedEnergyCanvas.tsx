'use client';

import { useEffect, useRef } from 'react';

// cyan and ice on the outside of each ribbon, rose on its inner twist, white where they meet
// one colour per ribbon
const COLOURS = ['123,227,255', '238,150,222', '221,244,255', '56,189,248', '214,140,235', '70,120,255'];
const RIBBONS = 6;
const PER_RIBBON = 16;
const STEPS = 72;

// Fixed randomness, so the braid keeps its shape between frames and visits.
const rand = (i: number, salt: number) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/** Point of one thread at height `u` (0 top, 1 bottom). Ribbons pinch at the node and fray above it. */
function threadX(r: number, k: number, u: number, t: number, w: number, unit: number) {
  const away = Math.abs(u - 0.56);
  const spread = unit * (0.32 + (u < 0.56 ? away * away * 3.4 + away * 0.5 : away * away * 2.4));
  const spine = w * 0.5 + unit * (Math.sin(u * 4.2 - t * 0.5) * 0.3 + Math.sin(u * 9 + t * 0.33) * 0.1);
  const phase = (r / RIBBONS) * 6.283;
  const swing = Math.sin(phase + u * (6 + rand(r, 2) * 4) - t * (0.6 + rand(r, 3) * 0.5));
  // threads of one ribbon stay together, so they read as a flat band that turns
  const across = (k / PER_RIBBON - 0.5) * (0.55 + 0.45 * Math.sin(phase * 3 + u * 11 + t * 0.8));
  const ripple = Math.sin(u * 19 + phase + t * 1.3) * 0.09;
  return spine + (swing * (0.45 + rand(r, 5) * 0.55) + across + ripple) * spread;
}

function draw(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, lean: number, width: number, alpha: number) {
  const unit = Math.min(w * 0.12, h * 0.2);
  ctx.clearRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'lighter';
  for (let r = 0; r < RIBBONS; r++) {
    for (let k = 0; k < PER_RIBBON; k++) {
      const i = r * PER_RIBBON + k;
      // one bright thread down the middle of each ribbon
      const core = k === PER_RIBBON / 2;
      const colour = core ? '236,250,255' : COLOURS[r];
      const shimmer = 0.75 + 0.25 * Math.sin(t * 1.7 + i);
      const gradient = ctx.createLinearGradient(0, 0, 0, h);
      gradient.addColorStop(0, `rgba(${colour},${alpha * 0.9 * shimmer})`);
      gradient.addColorStop(0.56, `rgba(${colour},${alpha * 1.6 * shimmer})`);
      gradient.addColorStop(1, `rgba(${colour},${alpha * 0.2})`);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = width * (core ? 1.6 : 0.6 + rand(i, 6));
      ctx.beginPath();
      for (let s = 0; s <= STEPS; s++) {
        const u = s / STEPS;
        const x = threadX(r, k, u, t, w, unit) + lean * (1 - u) * unit * 0.5;
        if (s === 0) ctx.moveTo(x, 0);
        else ctx.lineTo(x, u * h);
      }
      ctx.stroke();
    }
  }
}

export function BraidedEnergyCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    const glow = document.createElement('canvas');
    const glowCtx = glow.getContext('2d');
    if (!canvas || !ctx || !glowCtx) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = true;
    let w = 0;
    let h = 0;
    let lean = 0;
    let target = 0;

    const paint = (ms: number) => {
      const t = calm.matches ? 2 : ms / 1000;
      lean += (target - lean) * 0.04;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(ctx, w, h, t, lean, 1.7, 0.13);
      // The soft halo is the same braid drawn tiny and scaled up.
      glowCtx.setTransform(0.12, 0, 0, 0.12, 0, 0);
      draw(glowCtx, w, h, t, lean, 26, 0.032);
      ctx.globalCompositeOperation = 'screen';
      ctx.drawImage(glow, 0, 0, w, h);
    };

    const loop = (ms: number) => {
      paint(ms);
      if (visible && !calm.matches) frame = requestAnimationFrame(loop);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(loop);
    };

    const size = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      glow.width = Math.max(1, Math.round(w * 0.12));
      glow.height = Math.max(1, Math.round(h * 0.12));
      restart();
    });
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) restart();
    });
    const point = (e: PointerEvent) => {
      target = (e.clientX / window.innerWidth - 0.5) * 2;
    };

    size.observe(canvas);
    seen.observe(canvas);
    calm.addEventListener('change', restart);
    window.addEventListener('pointermove', point, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      calm.removeEventListener('change', restart);
      window.removeEventListener('pointermove', point);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
