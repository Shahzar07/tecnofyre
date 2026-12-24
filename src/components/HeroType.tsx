"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import { ease } from "./ui";

type W = { t: string; serif?: boolean };
// Heavy soft display for the plain words, light wonky italic in a moving fire gradient for the accents.
const LEFT: W[][] = [[{ t: "Ideas" }], [{ t: "on", serif: true }, { t: "fyre,", serif: true }]];
const RIGHT: W[][] = [[{ t: "growth", serif: true }], [{ t: "on" }, { t: "autopilot." }]];

function Word({ w, i, on }: { w: W; i: number; on: boolean }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.14em] pr-[0.06em] align-bottom -mb-[0.14em]">
      <motion.span
        className={`inline-block ${w.serif ? "text-fire display-soft" : "display-strong"}`}
        initial={{ y: "112%", rotate: 7, opacity: 0 }}
        animate={on ? { y: "0%", rotate: 0, opacity: 1 } : {}}
        transition={{ duration: 1.15, ease, delay: 0.05 + i * 0.09 }}>
        {w.t}
      </motion.span>
    </span>
  );
}

function Block({ lines, start, on }: { lines: W[][]; start: number; on: boolean }) {
  let n = start;
  return (
    <>
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.map((w, wi) => <span key={wi}>{wi > 0 && " "}<Word w={w} i={n++} on={on} /></span>)}
        </span>
      ))}
    </>
  );
}

/** The hero headline set either side of the dotted mark (stacked above it on phones). */
export default function HeroType({ on }: { on: boolean }) {
  // both blocks drift a touch against the pointer, so the type feels alive with the mark
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 }), sy = useSpring(my, { stiffness: 60, damping: 18 });
  const lx = useTransform(sx, (v) => v * -14), ly = useTransform(sy, (v) => v * -8);
  const rx = useTransform(sx, (v) => v * 14), ry = useTransform(sy, (v) => v * 8);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const m = (e: PointerEvent) => { mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5); };
    addEventListener("pointermove", m, { passive: true });
    return () => removeEventListener("pointermove", m);
  }, [mx, my]);

  const sub = "mt-5 max-w-[19rem] text-[15px] leading-snug text-ink/60 transition-[opacity,translate] duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)]";
  return (
    <>
      <h1 className="sr-only">Ideas on fyre, growth on autopilot.</h1>

      {/* desktop & tablet: words either side of the mark */}
      <motion.div aria-hidden style={{ x: lx, y: ly }} className="absolute left-[clamp(20px,4vw,64px)] top-[44%] hidden -translate-y-1/2 min-[701px]:block">
        <p className="m-0 text-[clamp(44px,5.4vw,92px)] leading-[0.95] text-ink"><Block lines={LEFT} start={0} on={on} /></p>
        <p className={`${sub} delay-700 ${on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
          Websites, apps and AI that turn bold ideas into revenue, fast.
        </p>
      </motion.div>
      <motion.div aria-hidden style={{ x: rx, y: ry }} className="absolute right-[clamp(20px,4vw,64px)] top-[44%] hidden -translate-y-1/2 text-right min-[701px]:block">
        <p className="m-0 text-[clamp(44px,5.4vw,92px)] leading-[0.95] text-ink"><Block lines={RIGHT} start={3} on={on} /></p>
        <p className={`${sub} ml-auto font-mono text-[11px] uppercase tracking-[0.14em] delay-[900ms] ${on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
          Web <span className="text-fire-solid">✦</span> Apps <span className="text-fire-solid">✦</span> CRM <span className="text-fire-solid">✦</span> Automation <span className="text-fire-solid">✦</span> AI
        </p>
      </motion.div>

      {/* phones: one centred headline above the mark */}
      <p aria-hidden className="absolute inset-x-5 top-[84px] m-0 text-center text-[clamp(36px,10.5vw,46px)] leading-[0.98] text-ink min-[701px]:hidden">
        <span className="block"><Word w={{ t: "Ideas" }} i={0} on={on} /> <Word w={{ t: "on", serif: true }} i={1} on={on} /> <Word w={{ t: "fyre,", serif: true }} i={2} on={on} /></span>
        <span className="block"><Word w={{ t: "growth", serif: true }} i={3} on={on} /> <Word w={{ t: "on" }} i={4} on={on} /> <Word w={{ t: "autopilot." }} i={5} on={on} /></span>
      </p>
    </>
  );
}
