"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { hero } from "@/lib/content";
import { useIntroReady } from "@/lib/intro";
import GradientField from "./GradientField";
import { Arrow, ease, PillCta } from "./ui";

/** Centred editorial hero over the flowing silk gradient. */
export default function Hero() {
  const ready = useIntroReady();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fieldScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const fieldOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.2]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const textFade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const words = [
    ...hero.headline.light.split(" ").map((w) => ({ w, strong: false })),
    ...hero.headline.strong.split(" ").map((w) => ({ w, strong: true })),
  ];

  return (
    <section id="top" ref={ref} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-paper">
      <motion.div className="absolute inset-0 -z-10" style={{ scale: fieldScale, opacity: fieldOpacity }}
        initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ duration: 1.6, ease }}>
        <GradientField />
      </motion.div>

      <motion.div style={{ y: textY, opacity: textFade }} className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col items-center justify-center px-5 pb-28 pt-28 text-center sm:px-10">
        <h1 className="h-display max-w-[15ch] text-[clamp(44px,7.4vw,118px)] leading-[0.98] sm:max-w-[16ch]" aria-label={`${hero.headline.light} ${hero.headline.strong}`}>
          {words.map(({ w, strong }, i) => (
            <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.1em] align-bottom">
              <motion.span className={`inline-block ${strong ? "font-medium" : "font-light"}`}
                initial={{ y: "110%", rotate: 4 }} animate={ready ? { y: "0%", rotate: 0 } : {}}
                transition={{ duration: 1.2, ease, delay: 0.1 + i * 0.06 }}>
                {w}{i < words.length - 1 ? " " : ""}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="mt-7 max-w-[34rem] text-[16px] leading-relaxed text-ink/75 sm:text-[18px]"
          initial={{ opacity: 0, y: 24, filter: "blur(6px)" }} animate={ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}} transition={{ duration: 1.1, ease, delay: 0.55 }}>
          {hero.intro}
        </motion.p>
        <motion.div className="mt-9 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, ease, delay: 0.75 }}>
          <PillCta href="/contact">{hero.cta}</PillCta>
          <Link href="/work" className="group inline-flex min-h-[52px] items-center gap-2 rounded-full px-6 text-[15px] font-medium text-ink transition-colors hover:text-wine">
            See our work <Arrow dir="up-right" className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
          </Link>
        </motion.div>
      </motion.div>

      {/* bottom rail, as in the reference */}
      <motion.div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[1400px] items-center justify-between px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-[13px] text-ink/60 sm:px-10"
        initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ duration: 1, delay: 1 }}>
        <span className="hidden sm:block">© 2026 Tecnofyre</span>
        <a href="#services" aria-label="Scroll to services" className="mx-auto grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:text-wine sm:mx-0 sm:absolute sm:left-1/2 sm:-translate-x-1/2">
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
            <Arrow dir="down" className="h-5 w-5" />
          </motion.span>
        </a>
        <span className="hidden gap-6 sm:flex">
          <Link href="/services" className="hover:text-wine">Web</Link>
          <Link href="/services#mobile-apps" className="hover:text-wine">Apps</Link>
          <Link href="/services#digital-marketing-seo" className="hover:text-wine">Growth</Link>
        </span>
      </motion.div>
    </section>
  );
}
