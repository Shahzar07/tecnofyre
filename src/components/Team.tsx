"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { team, type Member } from "@/lib/content";
import { Arrow, ease, SplitReveal } from "./ui";

/** One person. Hover (or tap on touch screens) slides a soft pink → orange panel up with their bio. */
function Card({ m, i, open, onToggle }: { m: Member; i: number; open: boolean; onToggle: () => void }) {
  return (
    <motion.article
      data-open={open} tabIndex={0} data-cursor
      onClick={onToggle} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggle(); } }}
      aria-label={`${m.name}, ${m.role}`}
      initial={{ opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, ease, delay: (i % 4) * 0.09 }}
      className="group relative aspect-[3/4.2] w-[78vw] shrink-0 snap-start overflow-hidden rounded-[22px] bg-[#1c1619] outline-none ring-1 ring-white/[.06] transition-shadow duration-700 focus-visible:ring-2 focus-visible:ring-blush sm:w-[calc((100%-16px)/2)] md:w-[calc((100%-32px)/3)] lg:w-[calc((100%-48px)/4)] hover:shadow-[0_30px_80px_-30px_rgba(244,72,154,.55)]">
      <Image src={m.photo} alt={m.name} fill sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, (min-width:640px) 50vw, 78vw"
        className="object-cover transition-transform duration-[1.2s] ease-premium group-hover:scale-[1.06] group-data-[open=true]:scale-[1.06]" />
      {/* name plate */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d090b]/90 via-[#0d090b]/40 to-transparent px-5 pb-5 pt-16">
        <h3 className="text-[19px] font-medium leading-tight text-white">{m.name}</h3>
        <p className="mt-1 text-[12.5px] text-[#ffb98a]">{m.role}</p>
      </div>
      {/* bio panel */}
      <div aria-hidden={!open}
        className="absolute inset-0 flex flex-col justify-between bg-[linear-gradient(165deg,#f3c5d6_0%,#f8c3b8_55%,#ffb38a_100%)] p-5 text-ink transition-[clip-path] duration-700 ease-premium [clip-path:inset(100%_0_0_0)] group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)] group-data-[open=true]:[clip-path:inset(0_0_0_0)]">
        <div>
          <p className="font-head text-[22px] leading-tight">{m.name}</p>
          <p className="mt-1 text-[12.5px] font-medium text-[#a3285e]">{m.role}</p>
        </div>
        <p className="text-[14px] leading-snug text-ink/80">{m.bio}</p>
      </div>
    </motion.article>
  );
}

export default function Team() {
  const track = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [bar, setBar] = useState({ left: 0, width: 0.4 });
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const t = track.current; if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    const width = t.clientWidth / t.scrollWidth;
    setBar({ width, left: max > 0 ? (t.scrollLeft / max) * (1 - width) : 0 });
    setEdge({ start: t.scrollLeft < 8, end: t.scrollLeft > max - 8 });
  }, []);
  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure); if (track.current) ro.observe(track.current);
    return () => ro.disconnect();
  }, [measure]);

  const go = (d: number) => {
    const t = track.current; if (!t) return;
    const card = t.firstElementChild as HTMLElement | null;
    t.scrollBy({ left: d * ((card?.offsetWidth ?? 300) + 16), behavior: "smooth" });
  };
  const btn = "grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blush text-ink transition-colors duration-500 hover:bg-flame disabled:pointer-events-none disabled:opacity-30";

  return (
    <section id="team" aria-labelledby="team-title" className="relative overflow-hidden py-24 text-white sm:py-32"
      style={{ background: "radial-gradient(55% 45% at 50% 0%, rgba(244,72,154,.22), transparent 70%), radial-gradient(40% 40% at 90% 100%, rgba(255,138,61,.16), transparent 70%), radial-gradient(35% 35% at 5% 70%, rgba(243,197,214,.08), transparent 70%), #0d090b" }}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
      {/* faint arc behind the heading, as in the reference */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-10 h-[620px] w-[620px] -translate-x-1/2 rounded-full border border-white/[.06]" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10">
        <h2 id="team-title" className="mx-auto max-w-[16ch] text-center text-[clamp(42px,6vw,96px)] leading-[0.98]">
          <SplitReveal text="The minds" />
          <SplitReveal wordClass="text-fire" text="behind the fyre." delay={0.15} />
        </h2>
        <motion.p className="mx-auto mt-6 max-w-[32rem] text-center text-[16px] leading-relaxed text-white/60 sm:text-[17px]"
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease, delay: 0.3 }}>
          Strategists, engineers, designers and dealmakers. One crew with one obsession: your growth.
        </motion.p>

        <div className="relative mx-auto mt-14 max-w-[1080px] sm:mt-16">
          <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous team member" className={`${btn} absolute -left-3 top-1/2 z-10 hidden -translate-y-1/2 lg:-left-16 lg:grid`}><Arrow dir="left" /></button>
          <div ref={track} onScroll={measure} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2">
            {team.map((m, i) => <Card key={m.name} m={m} i={i} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />)}
          </div>
          <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label="Next team member" className={`${btn} absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 lg:-right-16 lg:grid`}><Arrow /></button>
        </div>

        {/* progress line + controls on smaller screens */}
        <div className="mx-auto mt-8 flex max-w-[420px] items-center gap-4">
          <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous team member" className={`${btn} lg:hidden`}><Arrow dir="left" /></button>
          <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
            <div className="absolute inset-y-0 rounded-full bg-gradient-to-r from-[#ff8a3d] to-[#f4489a] transition-[left,width] duration-300"
              style={{ left: `${bar.left * 100}%`, width: `${bar.width * 100}%` }} />
          </div>
          <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label="Next team member" className={`${btn} lg:hidden`}><Arrow /></button>
        </div>
        <p className="mt-5 text-center text-[12px] text-white/35 [@media(hover:hover)]:hidden">Tap a card to read more</p>
      </div>
    </section>
  );
}
