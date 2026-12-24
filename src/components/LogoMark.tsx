"use client";
import { useEffect, useRef } from "react";

// Sprite sheet cut from the logo-reveal video, with the black keyed out to transparency.
const SRC = "/brand/logo-sprite.webp";
const FW = 88, FH = 80, COLS = 12, FRAMES = 109, FPS = 20;

/**
 * The animated Tecnofyre mark. Plays the neon-trace reveal when `play` turns true,
 * replays when the pointer enters it, and rests on the filled logo.
 */
export default function LogoMark({ play, height = 34, className = "" }: { play: boolean; height?: number; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const api = useRef<{ run: (speed: number) => void; still: () => void } | null>(null);
  const width = Math.round((height * FW) / FH);

  useEffect(() => {
    const c = canvas.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.round(width * dpr); c.height = Math.round(height * dpr);
    const img = new Image();
    let raf = 0, running = false, loaded = false, pending: number | null = null;
    const draw = (f: number) => {
      const i = Math.max(0, Math.min(FRAMES - 1, Math.floor(f)));
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.drawImage(img, (i % COLS) * FW, Math.floor(i / COLS) * FH, FW, FH, 0, 0, c.width, c.height);
    };
    const run = (speed: number) => {
      if (!loaded) { pending = speed; return; }
      if (running) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { draw(FRAMES - 1); return; }
      running = true;
      const t0 = performance.now();
      const step = (t: number) => {
        const f = ((t - t0) / 1000) * FPS * speed;
        draw(f);
        if (f < FRAMES - 1) raf = requestAnimationFrame(step); else running = false;
      };
      raf = requestAnimationFrame(step);
    };
    api.current = { run, still: () => loaded && draw(FRAMES - 1) };
    img.onload = () => { loaded = true; if (pending !== null) run(pending); };
    img.src = SRC;
    return () => { cancelAnimationFrame(raf); api.current = null; };
  }, [height, width]);

  useEffect(() => { if (play) api.current?.run(2.6); }, [play]);

  return (
    <canvas ref={canvas} aria-hidden onPointerEnter={(e) => { if (e.pointerType === "mouse") api.current?.run(3); }}
      className={className} style={{ width, height }} />
  );
}
