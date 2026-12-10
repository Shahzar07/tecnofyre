"use client";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ease } from "./ui";

export const PRELOAD_MS = 1700;

export default function Preloader() {
  const [show, setShow] = useState(true);
  const [n, setN] = useState(0);
  useEffect(() => {
    const t0 = performance.now(); let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / (PRELOAD_MS - 300));
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    window.__lenis?.stop();
    const id = setTimeout(() => { setShow(false); window.__lenis?.start(); }, PRELOAD_MS);
    return () => { cancelAnimationFrame(raf); clearTimeout(id); };
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed inset-0 z-[90] grid place-items-center bg-paper" exit={{ clipPath: "inset(0 0 100% 0)" }} initial={{ clipPath: "inset(0 0 0% 0)" }} transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}>
          <div className="flex flex-col items-center gap-6">
            <motion.div initial={{ scale: 0.6, opacity: 0, rotate: -12 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: 1, ease }}>
              <Image src="/logo.svg" alt="Tecnofyre" width={96} height={85} priority unoptimized />
            </motion.div>
            <div className="h-px w-40 overflow-hidden bg-ink/10">
              <div className="h-full bg-gradient-to-r from-[#ff8a3d] to-wine" style={{ width: `${n}%` }} />
            </div>
            <span className="text-sm tabular-nums text-muted">{n}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
