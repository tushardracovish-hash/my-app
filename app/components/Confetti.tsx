"use client";

import { useCallback, useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  rotation: number;
  spin: number;
  life: number;
};

const COLORS = [
  "#ff5fa8",
  "#ffd93d",
  "#a8e6cf",
  "#c9b1ff",
  "#8ecae8",
  "#ff8fab",
  "#fff",
];

export function Confetti({
  active,
  onDone,
}: {
  active: boolean;
  onDone: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const frame = useRef<number>(0);

  const spawn = useCallback(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const batch: Particle[] = [];

    for (let i = 0; i < 120; i++) {
      batch.push({
        x: w * 0.5 + (Math.random() - 0.5) * 200,
        y: h * 0.35,
        vx: (Math.random() - 0.5) * 14,
        vy: Math.random() * -16 - 4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: Math.random() * 8 + 4,
        rotation: Math.random() * 360,
        spin: (Math.random() - 0.5) * 12,
        life: 1,
      });
    }

    particles.current = batch;
  }, []);

  useEffect(() => {
    if (!active) return;

    spawn();
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let alive = true;

    const tick = () => {
      if (!alive) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let remaining = 0;
      for (const p of particles.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.vx *= 0.99;
        p.rotation += p.spin;
        p.life -= 0.008;

        if (p.life <= 0) continue;
        remaining++;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        ctx.restore();
      }

      if (remaining > 0) {
        frame.current = requestAnimationFrame(tick);
      } else {
        onDone();
      }
    };

    frame.current = requestAnimationFrame(tick);

    return () => {
      alive = false;
      cancelAnimationFrame(frame.current);
      window.removeEventListener("resize", resize);
    };
  }, [active, spawn, onDone]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      aria-hidden="true"
    />
  );
}
