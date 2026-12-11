"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { promises } from "@/lib/content";
import { Sculpture } from "./Scene";
import { SplitReveal } from "./ui";

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const blobY = useTransform(scrollYProgress, [0, 1], ["-10%", "15%"]);
  const rowX = useTransform(scrollYProgress, [0, 1], ["8%", "-22%"]);
  // Desktop: the row drifts with scroll. Touch / small screens: a native swipeable row.
  const [drift, setDrift] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (hover: hover)");
    const set = () => setDrift(mq.matches);
    set(); mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return (
    <section id="testimonials" ref={ref} className="relative overflow-hidden py-20 sm:py-36">
      <motion.div style={{ y: blobY }} className="pointer-events-none absolute left-1/2 top-[18%] h-[900px] w-[900px] -translate-x-[35%] max-sm:top-[30%] max-sm:h-[520px] max-sm:w-[520px] max-sm:-translate-x-[20%]">
        <Sculpture className="h-full w-full" petals={6} amp={0.5} seed={8.1} lines={34} spin={0.04} />
      </motion.div>
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10">
        <h2 className="h-display text-[clamp(36px,4.6vw,68px)]">
          <span className="block"><SplitReveal className="!inline-block" text="What you" /> <SplitReveal className="!inline-block text-wine" text="can count" delay={0.08} /></span>
          <span className="block"><SplitReveal className="!inline-block" text="on." delay={0.16} /></span>
        </h2>
      </div>
      <motion.div style={drift ? { x: rowX } : undefined} className={`relative mt-16 flex gap-4 px-5 sm:mt-40 sm:gap-5 sm:px-10 ${drift ? "" : "no-scrollbar snap-x snap-mandatory overflow-x-auto scroll-px-5 pb-6 sm:scroll-px-10"}`}>
        {promises.map((t, i) => (
          <motion.article key={t.title} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
            whileHover={{ y: -10 }} className="glass flex min-h-[280px] w-[min(300px,82vw)] shrink-0 snap-start flex-col rounded-[22px] p-6 sm:min-h-[300px] sm:p-7 shadow-[0_30px_60px_-40px_rgba(163,40,94,.45)]">
            <svg viewBox="0 0 24 24" className="h-7 w-7 text-wine" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 6 9 17l-5-5" /></svg>
            <h3 className="mt-5 text-[24px]">{t.title}</h3>
            <p className="mt-3 text-[16px] leading-snug text-ink/75">{t.body}</p>
            <p className="mt-auto border-l border-wine pl-3 pt-1 text-[12px] font-medium text-ink/60">The Tecnofyre promise</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
