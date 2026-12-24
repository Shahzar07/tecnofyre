"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { footer } from "@/lib/content";
import { Logo } from "./Navbar";
import { ease } from "./ui";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden px-5 pt-16 sm:px-10 sm:pt-20">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.5fr_1fr_1fr] md:gap-12">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-5 max-w-[340px] text-[15px] leading-snug text-muted">{footer.blurb}</p>
        </div>
        {footer.cols.map((c) => (
          <div key={c.title}>
            <p className="text-[13px] text-muted">{c.title}</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              {c.links.map((l) => <li key={l.label}><Link href={l.href} className="transition-colors hover:text-wine">{l.label}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <motion.p aria-hidden initial={{ y: "60%", opacity: 0 }} whileInView={{ y: "0%", opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease }}
        className="mt-16 select-none bg-gradient-to-b from-wine/90 to-blush/20 bg-clip-text text-center text-[clamp(72px,19vw,300px)] font-head leading-[0.8] text-transparent">
        Tecnofyre
      </motion.p>
      <div className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-3 border-t border-ink/10 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-[12px] text-muted">
        <span>© 2026 Tecnofyre. All rights reserved.</span>
        <button type="button" onClick={() => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))} className="hover:text-wine">Back to top ↑</button>
      </div>
    </footer>
  );
}
