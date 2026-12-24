"use client";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { about } from "@/lib/content";
import { ease, Rise } from "./ui";

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const o = useTransform(p, [i / n, (i + 1) / n], [0.16, 1]);
  return <motion.span style={{ opacity: o }}>{w} </motion.span>;
}

/** About page: the story lights up word by word as you scroll, then the values. */
export default function AboutStory() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = about.story[0].split(" ");
  return (
    <>
      <section className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10 sm:py-32">
        <p ref={ref} className="text-[clamp(26px,3.4vw,46px)] leading-[1.18] tracking-[-0.025em]">
          {words.map((w, i) => <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />)}
        </p>
        <Rise><p className="mt-10 max-w-[40rem] text-[17px] leading-relaxed text-ink/70">{about.story[1]}</p></Rise>
      </section>
    </>
  );
}

/** About page: the four values, on a dark band. */
export function AboutValues() {
  return (
    <>
      <section className="relative overflow-hidden py-20 text-white sm:py-28" style={{ background: "radial-gradient(70% 60% at 100% 0%,#5a1f3e 0%,transparent 60%),radial-gradient(50% 50% at 0% 100%,#2a1020 0%,transparent 70%),#0d090b" }}>
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <h2 className="h-display text-[clamp(36px,4.6vw,68px)]"><span className="font-light">The rules</span> <span className="font-medium">we work by.</span></h2>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <motion.div key={v.title} className="rounded-[20px] border border-white/[.06] bg-[#1c1619]/90 p-6"
                initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1, ease, delay: i * 0.08 }}>
                <span className="block h-1 w-10 rounded-full bg-gradient-to-r from-[#ff8a35] to-[#f4489a]" />
                <h3 className="mt-8 text-[19px] font-medium">{v.title}</h3>
                <p className="mt-2 text-[14.5px] leading-snug text-white/60">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
