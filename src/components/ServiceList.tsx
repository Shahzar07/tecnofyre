"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { serviceDetails, services, slug } from "@/lib/content";
import { Arrow, ease, Icon } from "./ui";

/** Services page: one generous row per service, with what's included and the tools behind it. */
export default function ServiceList() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-10 sm:py-24">
      {services.map((s, i) => {
        const d = serviceDetails[s.title];
        return (
          <motion.article key={s.title} id={slug(s.title)} className="group grid scroll-mt-28 gap-6 border-t border-ink/10 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr_1fr] lg:gap-12"
            initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1, ease, delay: (i % 2) * 0.05 }}>
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blush text-wine transition-transform duration-700 ease-premium group-hover:rotate-[360deg]"><Icon name={s.icon} className="h-5 w-5" /></span>
              <h2 className="text-[clamp(28px,3.2vw,44px)] leading-[1.05] tracking-[-0.03em]">
                {s.title}
                {s.tag && <span className="ml-3 inline-block -translate-y-2 rounded bg-gradient-to-r from-[#ff8a3d] to-wine-2 px-1.5 py-0.5 align-middle text-[10px] font-semibold uppercase text-white">{s.tag}</span>}
              </h2>
            </div>
            <p className="text-[17px] leading-relaxed text-ink/70">{d.intro}</p>
            <div>
              <ul className="space-y-2.5 text-[15px]">
                {d.deliverables.map((x) => (
                  <li key={x} className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-wine" />{x}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {d.stack.map((x) => <span key={x} className="rounded-full border border-ink/10 bg-white/60 px-3 py-1.5 text-[12.5px] text-ink/70">{x}</span>)}
              </div>
              <Link href="/contact" className="mt-7 inline-flex items-center gap-2 text-[14px] font-medium text-wine">
                Get a free plan for this <Arrow dir="up-right" className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
              </Link>
            </div>
          </motion.article>
        );
      })}
    </section>
  );
}
