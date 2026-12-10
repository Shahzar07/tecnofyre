"use client";
import { motion, useMotionTemplate, useMotionValue, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { services, type Service } from "@/lib/content";
import { Sculpture } from "./Scene";
import { Arrow, ease, Icon, Magnetic, Rise, SplitReveal } from "./ui";

function Card({ s, i }: { s: Service; i: number }) {
  const mx = useMotionValue(-200), my = useMotionValue(-200);
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const glow = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, rgba(232,106,160,.22), transparent 70%)`;
  return (
    <motion.article
      initial={{ opacity: 0, y: 60, rotateX: 12 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.1, ease, delay: (i % 3) * 0.1 }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top; mx.set(x); my.set(y); ry.set((x / r.width - 0.5) * 8); rx.set(-(y / r.height - 0.5) * 8); }}
      onPointerLeave={() => { mx.set(-200); my.set(-200); rx.set(0); ry.set(0); }}
      className="group relative min-h-[200px] overflow-hidden rounded-[20px] border border-white/[.06] bg-[#1c1619]/90 p-6 transition-colors duration-500 hover:border-blush/25"
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: glow }} />
      <span className="relative grid h-9 w-9 place-items-center rounded-full bg-blush text-wine transition-transform duration-700 ease-premium group-hover:rotate-[360deg] group-hover:scale-110">
        <Icon name={s.icon} />
      </span>
      <h3 className="relative mt-9 flex items-center gap-2 text-[17px] font-medium text-white">
        {s.title}
        {s.tag && <span className="rounded bg-gradient-to-r from-[#ff8a3d] to-wine-2 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-white">{s.tag}</span>}
      </h3>
      <p className="relative mt-2 text-[14px] leading-snug text-white/55">{s.body}</p>
      <Arrow dir="up-right" className="absolute right-6 top-7 h-5 w-5 -translate-x-2 translate-y-2 text-blush opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
    </motion.article>
  );
}

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 0]);
  return (
    <motion.section id="services" ref={ref} style={{ scale, borderTopLeftRadius: radius, borderTopRightRadius: radius, background: "radial-gradient(70% 60% at 100% 0%,#5a1f3e 0%,transparent 60%),radial-gradient(50% 50% at 0% 100%,#2a1020 0%,transparent 70%),#0d090b" }}
      className="relative overflow-hidden py-28 text-white sm:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-10 lg:grid-cols-[1fr_2.4fr]">
        <div className="flex flex-col justify-between gap-10">
          <Sculpture className="h-[220px] w-[220px] -translate-x-6 sm:h-[260px] sm:w-[260px]" petals={4} amp={0.6} seed={4.2} lines={22} dark spin={0.12} />
          <Magnetic className="hidden lg:inline-block">
            <a href="#contact" className="group inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-3 text-[13px] transition-colors duration-500 hover:border-blush hover:bg-blush hover:text-ink">
              Start a project <Arrow dir="down" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-y-0.5" />
            </a>
          </Magnetic>
        </div>
        <div>
          <h2 className="h-display text-[clamp(38px,4.6vw,68px)]">
            <SplitReveal text="Tecnofyre’s core" />
            <SplitReveal text="areas of expertise" delay={0.15} />
          </h2>
          <Rise delay={0.2}><p className="mt-6 max-w-[460px] text-[16px] leading-snug text-white/60">From strategy and design to development, launch and growth — one team for your entire digital journey.</p></Rise>
          <div className="mt-16 grid gap-4 [perspective:1200px] sm:grid-cols-2 xl:grid-cols-3">
            {services.map((s, i) => <Card key={s.title} s={s} i={i} />)}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
