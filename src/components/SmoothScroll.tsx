"use client";
import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

declare global { interface Window { __lenis?: Lenis } }

/** Lenis inertia scrolling, driven by GSAP's ticker so ScrollTrigger stays perfectly in sync. */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const path = usePathname();
  // New page: start at the top, or glide to the #section it links to; then re-measure scroll triggers.
  useEffect(() => {
    const l = window.__lenis;
    const hash = window.location.hash;
    if (l) l.scrollTo(0, { immediate: true }); else window.scrollTo(0, 0);
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
      if (hash && document.querySelector(hash)) {
        if (l) l.scrollTo(hash, { offset: -20, duration: 1.4 }); else document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      }
    }, 450);
    return () => clearTimeout(t);
  }, [path]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.25, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!;
      if (id.length < 2) return;
      e.preventDefault();
      lenis.scrollTo(id, { offset: -20, duration: 1.6 });
    };
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("click", onClick); gsap.ticker.remove(tick); lenis.destroy(); delete window.__lenis; };
  }, []);
  return <>{children}</>;
}
