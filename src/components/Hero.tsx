"use client";
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { hero } from "@/lib/content";
import { useIntroReady } from "@/lib/intro";
import { Sculpture } from "./Scene";
import { Arrow, ease, PillCta } from "./ui";

const D = 0.15; // offset after the intro starts lifting

function Counter({ to, delay = 0 }: { to: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const ready = useIntroReady();
  const inView = seen && ready;
  const [v, setV] = useState(0);
  useEffect(() => { if (inView) { const c = animate(0, to, { duration: 2, delay, ease, onUpdate: (x) => setV(Math.round(x)) }); return () => c.stop(); } }, [inView, to, delay]);
  return <span ref={ref}>{v}</span>;
}

const people = [["#f3c5d6", "#a3285e"], ["#ffd5b8", "#d1573b"], ["#e9d7ff", "#6b3fa0"]];

export default function Hero() {
  const ready = useIntroReady();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const blobY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const blobScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="top" ref={ref} className="grain relative isolate min-h-[100svh] overflow-hidden bg-[radial-gradient(120%_80%_at_50%_100%,#f6cfdd_0%,#f8e7ee_38%,#f4f2f3_70%)]">
      {/* sculpture */}
      <motion.div style={{ y: blobY, scale: blobScale }} className="absolute inset-x-0 bottom-[-14%] -z-10 mx-auto h-[52%] w-[150vw] -translate-x-[16vw] sm:bottom-[-30%] sm:h-[100%] sm:w-[min(1500px,140vw)] sm:translate-x-0"
        initial={{ opacity: 0, scale: 0.85 }} animate={ready ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 2.2, ease, delay: 0 }}>
        <Sculpture className="h-full w-full" petals={5} amp={0.46} seed={1.3} lines={32} />
      </motion.div>

      <motion.div style={{ y: textY, opacity: fade }} className="mx-auto grid max-w-[1400px] gap-10 px-5 pt-28 sm:px-10 sm:pt-40 lg:grid-cols-[1.9fr_1fr]">
        <h1 className="h-display text-[clamp(38px,5.3vw,84px)]">
          {hero.lines.map((l, i) => (
            <span key={i} className="block overflow-hidden pb-[0.06em]">
              <motion.span className={`block ${l.accent ? "text-wine" : ""}`} initial={{ y: "110%", rotate: 3 }} animate={ready ? { y: "0%", rotate: 0 } : {}} transition={{ duration: 1.3, ease, delay: D + i * 0.12 }}>
                {l.text}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div className="flex flex-col items-start gap-6 sm:gap-7 lg:pt-4" initial={{ opacity: 0, y: 30 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.2, ease, delay: D + 0.45 }}>
          <p className="max-w-[340px] text-[15px] leading-snug text-muted sm:text-[16px]">{hero.intro}</p>
          <PillCta href="#contact">{hero.cta}</PillCta>
        </motion.div>
      </motion.div>

      {/* bottom row */}
      <div className="absolute inset-x-0 bottom-5 mx-auto flex max-w-[1400px] items-end justify-between gap-4 px-5 sm:bottom-10 sm:px-10">
        <motion.a href="#work" data-cursor className="glass group hidden w-[200px] rounded-3xl p-2.5 shadow-[0_30px_60px_-30px_rgba(163,40,94,.45)] sm:block" initial={{ opacity: 0, x: -40 }} animate={ready ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1.2, ease, delay: D + 0.7 }}>
          <div className="relative h-[104px] overflow-hidden rounded-2xl bg-night">
            <div className="absolute inset-0 transition-transform duration-1000 ease-premium group-hover:scale-110" style={{ background: "radial-gradient(70% 90% at 80% 20%,#e86aa0 0%,transparent 60%),radial-gradient(60% 80% at 10% 100%,#ff9a6b 0%,transparent 55%),#1b0f16" }} />
            <div className="absolute inset-x-3 bottom-3 flex gap-1.5">{[60, 85, 40, 70].map((h, i) => <span key={i} className="w-full rounded-sm bg-white/70" style={{ height: h / 4 }} />)}</div>
          </div>
          <div className="flex items-end justify-between px-1.5 pb-1 pt-3">
            <div><p className="text-[14px] font-medium">Our work</p><p className="text-[11px] leading-tight text-muted">Recent products we&apos;ve<br />designed and shipped</p></div>
            <Arrow dir="up-right" className="h-4 w-4 text-wine transition-transform duration-500 group-hover:rotate-45" />
          </div>
        </motion.a>

        <motion.a href="#services" className="glass absolute left-1/2 hidden -translate-x-1/2 rounded-full sm:block px-6 py-2.5 text-[13px]" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, ease, delay: D + 0.9 }}>
          <span className="flex items-center gap-3">Our services <motion.span animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}><Arrow dir="down" className="h-3.5 w-3.5" /></motion.span></span>
        </motion.a>

        <motion.div className="ml-auto rounded-2xl text-right max-sm:glass max-sm:px-3 max-sm:py-2" initial={{ opacity: 0, x: 40 }} animate={ready ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1.2, ease, delay: D + 0.8 }}>
          <p className="text-[clamp(20px,2.2vw,30px)] tracking-tight"><span className="text-wine"><Counter to={hero.industries.value} delay={D} />{hero.industries.suffix}</span> {hero.industries.label}</p>
          <p className="ml-auto hidden max-w-[220px] text-[11.5px] leading-tight text-muted lg:block">{hero.industries.sub}</p>
          <div className="mt-2 flex justify-end -space-x-2 sm:mt-3">
            {people.map(([a, b], i) => <span key={i} className="h-7 w-7 rounded-full border-2 border-white sm:h-8 sm:w-8" style={{ background: `radial-gradient(circle at 35% 30%,${a},${b})` }} />)}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
