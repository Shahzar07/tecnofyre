"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { faqs } from "@/lib/content";
import { ease } from "./ui";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto grid max-w-[1400px] gap-10 px-5 py-20 sm:px-10 sm:py-28 lg:grid-cols-[1fr_1.6fr]">
      <h2 className="h-display text-[clamp(36px,4.6vw,68px)]"><span className="font-light">Before</span> <span className="font-medium text-wine">you ask.</span></h2>
      <div>
        {faqs.map((f, i) => {
          const on = open === i;
          return (
            <div key={f.q} className="border-b border-ink/10">
              <button type="button" onClick={() => setOpen(on ? null : i)} aria-expanded={on}
                className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-[clamp(18px,1.8vw,22px)] tracking-tight transition-colors hover:text-wine">
                {f.q}
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ${on ? "rotate-45 border-wine bg-wine text-white" : "border-ink/15"}`} aria-hidden>+</span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease }} className="overflow-hidden">
                    <p className="max-w-[44rem] pb-6 text-[16px] leading-relaxed text-ink/70">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
