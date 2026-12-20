"use client";
import { motion } from "framer-motion";
import { cases } from "@/lib/content";
import { Art } from "./Cases";
import { ease } from "./ui";

/** Work page: every case as a large card with its results always visible. */
export default function WorkGrid() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-10 sm:py-24">
      <div className="grid gap-6 md:grid-cols-2">
        {cases.map((c, i) => (
          <motion.article key={c.no} data-cursor className={`group overflow-hidden rounded-[26px] bg-white p-3 shadow-[0_30px_70px_-50px_rgba(163,40,94,.5)] ${i === 0 ? "md:col-span-2" : ""}`}
            initial={{ opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.1, ease, delay: (i % 2) * 0.08 }}>
            <div className={`relative overflow-hidden rounded-[20px] bg-night ${i === 0 ? "aspect-[16/9] md:aspect-[21/9]" : "aspect-[16/10]"}`}>
              <Art c={c} i={i} />
              <span className="absolute left-5 top-4 text-[12px] text-white/70">case</span>
              <span className="absolute right-5 top-4 text-[12px] text-white/70">{c.no}</span>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-6 px-3 pb-3 pt-6 sm:px-4">
              <div>
                <h2 className="text-[clamp(24px,2.6vw,36px)] tracking-[-0.03em]">{c.title}</h2>
                <p className="mt-1 text-[14px] text-muted">niche: {c.niche}</p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {c.results.map((r) => <li key={r.label} className="rounded-full bg-blush-2 px-3.5 py-2 text-[13.5px] font-medium text-wine"><span className="font-semibold">{r.value}</span> {r.label}</li>)}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
      <p className="mt-10 text-center text-[11px] text-muted/70">Sample case figures — replace with Tecnofyre&apos;s real project results.</p>
    </section>
  );
}
