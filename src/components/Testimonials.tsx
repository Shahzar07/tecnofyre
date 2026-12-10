"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/lib/content";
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
          <span className="block"><SplitReveal className="!inline-block" text="What our" /> <SplitReveal className="!inline-block text-wine" text="clients" delay={0.08} /></span>
          <span className="block"><SplitReveal className="!inline-block text-wine" text="say" delay={0.16} /> <SplitReveal className="!inline-block" text="about us" delay={0.22} /></span>
        </h2>
      </div>
      <motion.div style={drift ? { x: rowX } : undefined} className={`relative mt-16 flex gap-4 px-5 sm:mt-40 sm:gap-5 sm:px-10 ${drift ? "" : "no-scrollbar snap-x snap-mandatory overflow-x-auto scroll-px-5 pb-6 sm:scroll-px-10"}`}>
        {testimonials.map((t, i) => (
          <motion.figure key={i} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
            whileHover={{ y: -10 }} className="glass flex min-h-[280px] w-[min(300px,82vw)] shrink-0 snap-start flex-col rounded-[22px] p-6 sm:min-h-[300px] sm:p-7 shadow-[0_30px_60px_-40px_rgba(163,40,94,.45)]">
            <span className="text-3xl leading-none text-wine">&ldquo;</span>
            <blockquote className="mt-3 text-[18px] leading-snug tracking-tight">{t.quote}</blockquote>
            <figcaption className="mt-auto border-l border-wine pl-3 pt-1">
              <p className="text-[13px] font-medium">{t.name}</p>
              <p className="text-[11.5px] text-muted">{t.role}</p>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
      <p className="relative mt-10 text-center text-[11px] text-muted/70">Sample reviews — replace with real client testimonials.</p>
    </section>
  );
}
