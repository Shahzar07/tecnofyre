"use client";
import { motion } from "framer-motion";
import { useEffect } from "react";
import { markIntroReady, useIntroReady } from "@/lib/intro";
import GradientField from "./GradientField";
import { ease } from "./ui";

/** Header for inner pages: same silk gradient and type as the home hero, shorter. */
export default function PageHero({ light, strong, intro }: { light: string; strong: string; intro: string }) {
  const ready = useIntroReady();
  useEffect(() => { markIntroReady(); }, []);   // inner pages open straight away; only the homepage has a loader
  const words = [...light.split(" ").map((w) => ({ w, s: false })), ...strong.split(" ").map((w) => ({ w, s: true }))];
  return (
    <section className="relative isolate overflow-hidden bg-paper">
      <motion.div className="absolute inset-0 -z-10" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ duration: 1.4, ease }}>
        <GradientField amount={0.8} />
      </motion.div>
      <div className="mx-auto flex min-h-[72svh] max-w-[1400px] flex-col items-center justify-center px-5 pb-20 pt-36 text-center sm:min-h-[78svh] sm:px-10">
        <h1 className="h-display max-w-[16ch] text-[clamp(42px,6.6vw,104px)] leading-[0.98]" aria-label={`${light} ${strong}`}>
          {words.map(({ w, s }, i) => (
            <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.1em] align-bottom">
              <motion.span className={`inline-block ${s ? "display-strong" : "display-soft text-fire"}`} initial={{ y: "110%", rotate: 4 }} animate={ready ? { y: "0%", rotate: 0 } : {}} transition={{ duration: 1.1, ease, delay: 0.1 + i * 0.06 }}>
                {w}{i < words.length - 1 ? " " : ""}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="mt-7 max-w-[36rem] text-[16px] leading-relaxed text-ink/75 sm:text-[18px]"
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }} animate={ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}} transition={{ duration: 1, ease, delay: 0.5 }}>
          {intro}
        </motion.p>
      </div>
    </section>
  );
}
