"use client";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity, wrap } from "framer-motion";
import { useRef } from "react";
import { stack } from "@/lib/content";

/** Infinite tech-stack ribbon whose speed and direction follow scroll velocity. */
export default function Marquee() {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [-1000, 0, 1000], [-4, 0, 4], { clamp: false });
  const dir = useRef(1);
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);
  useAnimationFrame((_, dt) => {
    const f = factor.get();
    if (f < 0) dir.current = -1; else if (f > 0) dir.current = 1;
    base.set(base.get() - dir.current * 2.2 * (dt / 1000) * (1 + Math.abs(f)));
  });
  const row = [...stack, ...stack];
  return (
    <div className="overflow-hidden border-y border-ink/5 bg-paper py-8">
      <motion.div style={{ x }} className="flex w-max whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="flex items-center">
            {row.map((t, i) => (
              <span key={i} className="flex items-center text-[clamp(28px,4vw,54px)] tracking-tight">
                <span className={i % 2 ? "text-transparent [-webkit-text-stroke:1px_#a3285e]" : "text-ink"}>{t}</span>
                <svg viewBox="0 0 24 24" className="mx-8 h-5 w-5 text-wine" aria-hidden><path fill="currentColor" d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" /></svg>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
