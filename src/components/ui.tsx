"use client";
import { motion, useMotionValue, useSpring, type HTMLMotionProps } from "framer-motion";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import type { IconName } from "@/lib/content";

export const ease = [0.22, 1, 0.36, 1] as const;

/** Word-by-word masked reveal, triggered when the line enters the viewport. */
export function SplitReveal({ text, className = "", wordClass = "", delay = 0, as: Tag = "span" }: { text: string; className?: string; wordClass?: string; delay?: number; as?: "span" | "p" }) {
  const words = text.split(" ");
  const M = Tag === "p" ? motion.p : motion.span;
  return (
    <M className={`block ${className}`} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }} transition={{ staggerChildren: 0.045, delayChildren: delay }} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span className={`inline-block will-change-transform ${wordClass}`} variants={{ hidden: { y: "105%", rotate: 4 }, show: { y: "0%", rotate: 0, transition: { duration: 1, ease } } }}>
            {w}{i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </M>
  );
}

/** Fade-and-rise entrance for any block. */
export function Rise({ children, delay = 0, y = 40, className = "", ...rest }: { children: ReactNode; delay?: number; y?: number; className?: string } & HTMLMotionProps<"div">) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y, filter: "blur(8px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1.1, ease, delay }} {...rest}>
      {children}
    </motion.div>
  );
}

/** Pulls toward the pointer, springs back on leave. */
export function Magnetic({ children, strength = 0.35, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 }), sy = useSpring(y, { stiffness: 220, damping: 16 });
  return (
    <motion.div ref={ref} className={className.includes("hidden") ? className : `inline-block ${className}`} style={{ x: sx, y: sy }}
      onPointerMove={(e) => { if (e.pointerType !== "mouse") return; const r = ref.current!.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * strength); y.set((e.clientY - r.top - r.height / 2) * strength); }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}

export function Arrow({ className = "h-4 w-4", dir = "right" }: { className?: string; dir?: "right" | "down" | "left" | "up-right" }) {
  const rot = { right: 0, down: 90, left: 180, "up-right": -45 }[dir];
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ transform: `rotate(${rot}deg)` }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Black pill + circular arrow, as in the reference hero CTA. */
export function PillCta({ href, children, tone = "dark" }: { href: string; children: ReactNode; tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <Magnetic strength={0.25}>
      <Link href={href} className="group relative inline-flex items-center">
        <span className={`relative overflow-hidden rounded-full py-4 pl-8 pr-14 text-[15px] font-medium ${dark ? "bg-ink text-white" : "bg-white text-ink"}`}>
          <span className={`absolute inset-0 origin-left scale-x-0 rounded-full transition-transform duration-700 ease-premium group-hover:scale-x-100 ${dark ? "bg-wine" : "bg-blush"}`} />
          <span className="relative">{children}</span>
        </span>
        <span className={`-ml-10 grid h-[58px] w-[58px] place-items-center rounded-full border-4 border-paper transition-transform duration-500 ease-premium group-hover:rotate-[-45deg] ${dark ? "bg-ink text-white" : "bg-white text-ink"}`}>
          <Arrow />
        </span>
      </Link>
    </Magnetic>
  );
}

const paths: Record<IconName, ReactNode> = {
  code: <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  phone: <><rect x="7" y="3" width="10" height="18" rx="2.5" /><path d="M11 17.5h2" /></>,
  pen: <path d="M4 20l4-1 10.5-10.5a2.1 2.1 0 00-3-3L5 16l-1 4zM14 7l3 3" />,
  chart: <path d="M4 20h16M7 16v-4M12 16V8M17 16v-7" />,
  cloud: <path d="M7 18h10a4 4 0 00.6-7.95A6 6 0 006.2 9.3 4.4 4.4 0 007 18z" />,
  spark: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />,
};
export function Icon({ name, className = "h-4 w-4" }: { name: IconName; className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{paths[name]}</svg>;
}
