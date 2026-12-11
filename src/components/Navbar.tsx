"use client";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/lib/content";
import { useIntroReady } from "@/lib/intro";
import LogoMark from "./LogoMark";
import { ease, Magnetic } from "./ui";

export function Logo({ light = false, animated = false }: { light?: boolean; animated?: boolean }) {
  const ready = useIntroReady();
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Tecnofyre home">
      {animated ? <LogoMark play={ready} height={36} className="-my-1" /> : <Image src="/logo.svg" alt="" width={34} height={30} priority unoptimized />}
      <span className={`text-[19px] font-semibold leading-none tracking-[-0.03em] sm:text-[20px] ${light ? "text-white" : "text-ink"}`}>Tecnofyre</span>
    </Link>
  );
}

export default function Navbar() {
  const ready = useIntroReady();
  const path = usePathname();
  // On the homepage, "/#process" becomes a smooth in-page scroll.
  const to = (href: string) => (path === "/" && href.startsWith("/#") ? href.slice(1) : href);
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const dark = path === "/" && overHero;     // the homepage hero is night-dark
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240 && !open);
    setSolid(y > 40);
    setOverHero(y < window.innerHeight - 80);
  });
  return (
    <>
      <motion.header animate={{ y: hidden ? "-120%" : "0%" }} transition={{ duration: 0.6, ease }} className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
        <motion.nav initial={{ opacity: 0, y: -20 }} animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }} transition={{ duration: 0.8, ease, delay: 0.1 }}
          className={`mx-auto flex max-w-[1400px] items-center justify-between rounded-full py-2 pl-3 pr-2 sm:px-6 sm:py-2.5 transition-all duration-500 ${solid ? (dark ? "border border-white/10 bg-black/35 backdrop-blur-xl" : "glass shadow-[0_10px_40px_-20px_rgba(163,40,94,.35)]") : ""} ${dark ? "text-[#fbe9dc]" : ""}`}>
          <Logo animated light={dark} />
          <ul className="hidden items-center gap-10 text-[14px] lg:flex">
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={to(l.href)} className={`group relative block overflow-hidden py-1 ${path === l.href ? "text-wine" : ""}`} aria-current={path === l.href ? "page" : undefined}>
                  <span className="block transition-transform duration-500 ease-premium group-hover:-translate-y-full">{l.label}</span>
                  <span className="absolute inset-0 translate-y-full text-wine transition-transform duration-500 ease-premium group-hover:translate-y-0">{l.label}</span>
                  {path === l.href && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-wine" />}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <span className={`hidden text-[13px] sm:block ${dark ? "text-white/50" : "text-muted"}`}>ENG</span>
            <Magnetic className="hidden sm:inline-block">
              <Link href="/contact" className="rounded-full bg-blush px-8 py-3 text-[14px] font-medium text-ink transition-colors duration-500 hover:bg-wine hover:text-white">Let&apos;s talk</Link>
            </Magnetic>
            <button onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open} className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${dark ? "bg-white/10 text-white ring-1 ring-white/15" : "bg-ink text-white"}`}>
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-px w-5 bg-white transition-all duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-5 bg-white transition-all duration-500 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </motion.nav>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-40 flex flex-col justify-end bg-night px-6 pb-[max(3rem,env(safe-area-inset-bottom))] text-white lg:hidden" initial={{ clipPath: "circle(0% at 92% 5%)" }} animate={{ clipPath: "circle(150% at 92% 5%)" }} exit={{ clipPath: "circle(0% at 92% 5%)" }} transition={{ duration: 0.9, ease }}>
            {nav.map((l, i) => (
              <motion.div key={l.href} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.06, ease, duration: 0.8 }}>
                <Link href={to(l.href)} onClick={() => setOpen(false)} className={`block border-b border-white/10 py-4 text-4xl tracking-tight ${path === l.href ? "text-blush" : ""}`}>{l.label}</Link>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, ease, duration: 0.8 }}>
              <Link href="/contact" onClick={() => setOpen(false)} className="mt-8 flex items-center justify-center rounded-full bg-blush py-4 text-[16px] font-medium text-ink">Let&apos;s talk</Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
