"use client";
import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { cases, type Case } from "@/lib/content";
import { Arrow, ease, Rise, SplitReveal } from "./ui";

/** Abstract silk-curve artwork, generated per case so every card is unique. */
export function Art({ c, i }: { c: Case; i: number }) {
  const lines = Array.from({ length: 9 }, (_, k) => k);
  return (
    <svg viewBox="0 0 300 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full transition-transform duration-[1.4s] ease-premium group-hover:scale-110" aria-hidden>
      <defs>
        <radialGradient id={`g${i}`} cx={i % 2 ? "80%" : "20%"} cy="20%" r="90%">
          <stop offset="0" stopColor={`hsl(${c.hue} 70% 45%)`} />
          <stop offset=".55" stopColor={`hsl(${c.hue} 60% 14%)`} />
          <stop offset="1" stopColor="#0b0709" />
        </radialGradient>
        <linearGradient id={`l${i}`} x1="0" x2="1"><stop offset="0" stopColor="#fbd9e6" stopOpacity="0" /><stop offset=".5" stopColor="#fbd9e6" stopOpacity=".8" /><stop offset="1" stopColor="#ffb3a1" stopOpacity=".1" /></linearGradient>
      </defs>
      <rect width="300" height="260" fill={`url(#g${i})`} />
      {lines.map((k) => (
        <path key={k} d={`M${-40 + k * 6} ${260 - k * 8} C ${80 + i * 20} ${120 - k * 12}, ${180 - i * 10} ${300 - k * 14}, ${340} ${40 + k * 10 + i * 6}`} fill="none" stroke={`url(#l${i})`} strokeWidth={k === 4 ? 1.4 : 0.6} opacity={1 - k * 0.08} />
      ))}
    </svg>
  );
}

function CaseCard({ c, i, active, onEnter }: { c: Case; i: number; active: boolean; onEnter: () => void }) {
  return (
    <motion.article onPointerEnter={onEnter} onFocus={onEnter} tabIndex={0} data-cursor
      initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.1, ease, delay: i * 0.08 }}
      className={`group relative flex h-[400px] w-[min(300px,80vw)] sm:h-[420px] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] bg-white p-2.5 outline-none transition-shadow duration-700 focus-visible:ring-2 focus-visible:ring-wine ${active ? "shadow-[0_40px_80px_-40px_rgba(163,40,94,.5)]" : "shadow-[0_20px_50px_-40px_rgba(0,0,0,.4)]"}`}>
      <motion.div animate={{ height: active ? 120 : 260 }} transition={{ duration: 0.8, ease }} className="relative shrink-0 overflow-hidden rounded-[16px] bg-night">
        <Art c={c} i={i} />
        <span className="absolute left-4 top-3 text-[11px] text-white/70">case</span>
        <span className="absolute right-4 top-3 text-[11px] text-white/70">{c.no}</span>
      </motion.div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <h3 className="text-[24px] tracking-tight">{c.title}</h3>
        <p className="text-[12.5px] text-muted">niche: {c.niche}</p>
        <motion.div animate={{ opacity: active ? 1 : 0, y: active ? 0 : 20 }} transition={{ duration: 0.6, ease, delay: active ? 0.2 : 0 }} className="mt-auto">
          <p className="mb-2 text-[12px] text-muted">Results after launch:</p>
          <div className="grid grid-cols-2 gap-3">
          {c.results.map((r) => (
          <div key={r.label}>
          <p className="text-[28px] font-semibold leading-none tracking-tight text-wine">{r.value}</p>
          <p className="mt-1 text-[12px] leading-tight text-muted">{r.label}</p>
      </div>
  ))}
</div>
        </motion.div>
      </div>
    </motion.article>
  );
}

export default function Cases() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(1);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = useCallback(() => {
    const t = track.current; if (!t) return;
    setEdge({ start: t.scrollLeft < 8, end: t.scrollLeft + t.clientWidth > t.scrollWidth - 8 });
    if (!window.matchMedia("(hover: hover)").matches) {
      const w = (t.firstElementChild as HTMLElement)?.offsetWidth ?? 300;
      setActive(Math.max(0, Math.min(cases.length - 1, Math.round(t.scrollLeft / (w + 20)))));
    }
  }, []);
  useEffect(() => { update(); }, [update]);
  const go = (d: number) => {
    const t = track.current; if (!t) return;
    const w = (t.firstElementChild as HTMLElement)?.offsetWidth ?? 300;
    t.scrollBy({ left: d * (w + 20), behavior: "smooth" });
    setActive((a) => Math.max(0, Math.min(cases.length - 1, a + d)));
  };
  return (
    <section id="work" className="relative py-20 sm:py-36" onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="lg:pl-[22%]">
          <h2 className="h-display text-[clamp(36px,4.6vw,68px)]">
            <SplitReveal text="Proof," />
            <span className="block"><SplitReveal className="!inline-block" text="not" delay={0.1} /> <SplitReveal className="!inline-block text-wine" text="promises." delay={0.2} /></span>
          </h2>
          <Rise delay={0.3}><p className="mt-4 text-[14px] text-muted"><a href="#contact" className="text-wine underline-offset-4 hover:underline">Book a free strategy call</a> and we&apos;ll show you exactly where your growth is leaking.</p></Rise>
        </div>
      </div>
      <div ref={track} onScroll={update} className="no-scrollbar mt-10 flex sm:mt-16 snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-10 sm:scroll-px-10 sm:px-10 xl:px-[max(40px,calc((100vw-1400px)/2+40px))]">
        {cases.map((c, i) => <CaseCard key={c.no} c={c} i={i} active={active === i} onEnter={() => setActive(i)} />)}
        <div className="w-px shrink-0" />
      </div>
      <div className="mt-4 flex items-center justify-center gap-6">
        <button onClick={() => go(-1)} disabled={edge.start} aria-label="Previous case" className="grid h-11 w-11 place-items-center rounded-full transition-all hover:bg-white disabled:opacity-30"><Arrow dir="left" /></button>
        <div className="flex gap-1.5">{cases.map((_, i) => <span key={i} className={`h-1 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-wine" : "w-1.5 bg-ink/15"}`} />)}</div>
        <button onClick={() => go(1)} disabled={edge.end} aria-label="Next case" className="grid h-11 w-11 place-items-center rounded-full transition-all hover:bg-white disabled:opacity-30"><Arrow /></button>
      </div>
      <p className="mt-6 text-center text-[11px] text-muted/70">Sample case figures — replace with Tecnofyre&apos;s real project results.</p>
    </section>
  );
}
