"use client";
import { useEffect, useRef } from "react";

/**
 * Signature cursor: a gradient "T" lifted from the Tecnofyre mark.
 * A precise dot sits on the pointer; the T trails it on a spring, swings with
 * the pointer's speed like a pendulum, spins and grows over anything clickable,
 * and squashes on press. Desktop (fine pointer) only; text fields keep the
 * native I-beam.
 */
export default function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const t = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine) return;
    document.body.classList.add("has-cursor");

    let x = -100, y = -100, tx = x, ty = y, vx = 0, tilt = 0, spin = 0, scale = 1, raf = 0;
    let hover = false, down = false, text = false, shown = false;

    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      const el = e.target as HTMLElement;
      text = !!el.closest("input,textarea,select,[contenteditable=true]");
      hover = !text && !!el.closest("a,button,[data-cursor],[role=button],label");
      // over the dot hero the WebGL light is the cursor; the T steps aside except on links
      if (el.closest("[data-cursor-hide]") && !el.closest("a,button")) text = true;
      if (!shown) { tx = x; ty = y; shown = true; root.current?.classList.remove("opacity-0"); }
    };
    const leave = () => { shown = false; root.current?.classList.add("opacity-0"); };
    const press = () => { down = true; };
    const release = () => { down = false; };

    const loop = () => {
      const k = still ? 1 : 0.18;
      const nx = tx + (x - tx) * k;
      vx += ((nx - tx) - vx) * 0.25;
      tx = nx; ty += (y - ty) * k;
      tilt += (Math.max(-40, Math.min(40, -vx * 2.2)) - tilt) * 0.15;
      if (hover && !still) spin += 2.4; else spin += ((Math.round(spin / 360) * 360) - spin) * 0.12;
      scale += ((down ? 0.75 : hover ? 1.45 : 1) - scale) * 0.2;
      if (t.current) t.current.style.opacity = hover ? "0.85" : "1";
      const hide = text ? 0 : 1;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${hover ? 0 : hide})`;
      if (t.current) {
        t.current.style.transform = `translate3d(${tx}px,${ty}px,0) translate(-50%,-50%) rotate(${tilt + spin}deg) scale(${scale * hide}, ${scale * hide * (down ? 0.85 : 1)})`;
      }
      raf = requestAnimationFrame(loop);
    };

    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    addEventListener("pointerdown", press);
    addEventListener("pointerup", release);
    raf = requestAnimationFrame(loop);
    return () => {
      removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave);
      removeEventListener("pointerdown", press); removeEventListener("pointerup", release);
      cancelAnimationFrame(raf); document.body.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={root} aria-hidden className="pointer-events-none fixed inset-0 z-[100] hidden opacity-0 transition-opacity duration-300 [@media(hover:hover)_and_(pointer:fine)]:block">
      <div ref={t} className="absolute left-0 top-0 h-7 w-7 will-change-transform drop-shadow-[0_4px_10px_rgba(244,72,154,.45)]">
        <svg viewBox="0 0 28 28" className="h-full w-full">
          <defs>
            <linearGradient id="tcur" x1="0.3" y1="1" x2="0.8" y2="0">
              <stop offset="0" stopColor="#f4489a" />
              <stop offset="1" stopColor="#ff8a35" />
            </linearGradient>
          </defs>
          {/* slanted bar + stem, echoing the T in the logo */}
          <path d="M2 4h24l-3.2 5.6H16.6V25h-5.2V9.6H5.2z" fill="url(#tcur)" />
        </svg>
      </div>
      <div ref={dot} className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-ink ring-2 ring-white/80 will-change-transform" />
    </div>
  );
}
