"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { markIntroReady } from "@/lib/intro";
import { ease } from "./ui";

// The intro clip is rendered on white and blended with "multiply", so its background vanishes into this.
const BG = "#f4f2f3";
const WORD = "Tecnofyre";
const MAX_MS = 2600;          // hard cap: nobody waits longer than this
const SEEN_KEY = "tf-intro-seen";

type Mode = "video" | "short" | "fallback";

export default function Preloader() {
  const video = useRef<HTMLVideoElement>(null);
  const [show, setShow] = useState(true);
  const [mode, setMode] = useState<Mode>("video");
  const [progress, setProgress] = useState(0);
  const [word, setWord] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const done = useRef(false);

  const finish = useCallback((hold = 450) => {
    if (done.current) return;
    done.current = true;
    try { sessionStorage.setItem(SEEN_KEY, "1"); } catch {}
    setWord(true);
    setTimeout(() => {
      setLeaving(true);                       // logo + wordmark ease out
      markIntroReady();                       // page starts animating in right away
      setTimeout(() => {
        setShow(false);
        window.__lenis?.start();
        document.documentElement.style.overflow = "";
      }, 120);
    }, hold);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try { seen = sessionStorage.getItem(SEEN_KEY) === "1"; } catch {}
    const start = (m: Mode) => setMode(m);

    const cap = setTimeout(() => finish(0), MAX_MS);
    if (reduce || seen) {
      start("short");
      const t = setTimeout(() => finish(0), reduce ? 150 : 280);
      return () => { clearTimeout(t); clearTimeout(cap); };
    }

    const v = video.current;
    const playable = !!v && (v.canPlayType('video/mp4; codecs="avc1.640020"') !== "" || v.canPlayType('video/webm; codecs="vp9"') !== "");
    if (!v || !playable) { start("fallback"); const t = setTimeout(() => finish(100), 650); return () => { clearTimeout(t); clearTimeout(cap); }; }
    const onTime = () => {
      const p = v.duration ? v.currentTime / v.duration : 0;
      setProgress(p);
      if (p > 0.6) setWord(true);           // wordmark arrives as the gradient fills
      if (p > 0.94) finish(120);            // start lifting on the last frames, no dead time after the clip
    };
    const onEnd = () => finish(80);
    const fail = () => { start("fallback"); setTimeout(() => finish(100), 650); };
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", onEnd);
    v.addEventListener("error", fail);
    // The clip autoplays before React hydrates and may already be done: don't wait for an event that has passed.
    if (v.ended) onEnd();
    else { onTime(); v.play().catch(fail); }  // e.g. iOS Low Power Mode blocks autoplay
    return () => {
      clearTimeout(cap);
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", onEnd);
      v.removeEventListener("error", fail);
    };
  }, [finish]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[90] grid place-items-center overflow-hidden"
          style={{ background: BG }}
          initial={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0% round 0px 0px 50% 50%)" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* breathing blush light that swells as the logo fills */}
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[60px] transition-opacity duration-700"
            style={{ background: "radial-gradient(circle, rgba(243,197,214,.9) 0%, rgba(255,179,161,.35) 40%, transparent 70%)", opacity: 0.25 + progress * 0.75 }} />
          <div aria-hidden className="grain pointer-events-none absolute inset-0" />

          {/* No transform/filter/opacity on this wrapper: it would isolate the video and break the multiply blend. */}
          <div className="relative flex flex-col items-center">
            <div className="relative aspect-[680/620] w-[min(74vw,440px,48svh)]">
              {mode === "video" && (
                <motion.video ref={video} animate={leaving ? { opacity: 0, scale: 0.92, filter: "blur(8px)" } : { opacity: 1, scale: 1 }} transition={{ duration: 0.25, ease }} muted playsInline autoPlay preload="auto" disablePictureInPicture aria-label="Tecnofyre logo animation"
                  className="absolute inset-0 h-full w-full mix-blend-multiply">
                  <source src="/brand/intro.mp4" type='video/mp4; codecs="avc1.640020"' />
                  <source src="/brand/intro.webm" type='video/webm; codecs="vp9"' />
                </motion.video>
              )}
              {mode !== "video" && (
                <motion.img src="/logo.svg" alt="Tecnofyre" className="absolute inset-[22%] h-[56%] w-[56%] object-contain"
                  initial={{ opacity: 0, scale: 0.7, rotate: -8, filter: "blur(12px)" }} animate={leaving ? { opacity: 0, scale: 0.9, rotate: 0, filter: "blur(10px)" } : { opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
                  transition={{ duration: mode === "short" ? 0.3 : 0.5, ease }} />
              )}
            </div>

            {/* wordmark, letter by letter */}
            <motion.div className="-mt-[6%] flex overflow-hidden text-[clamp(26px,4.4vw,44px)] font-medium tracking-[-0.04em] text-ink" aria-hidden
              animate={leaving ? { opacity: 0, y: -10, filter: "blur(8px)" } : { opacity: 1, y: 0 }} transition={{ duration: 0.3, ease }}>
              {WORD.split("").map((ch, i) => (
                <motion.span key={i} className="inline-block"
                  initial={{ y: "110%", opacity: 0 }} animate={word || mode !== "video" ? { y: "0%", opacity: 1 } : {}}
                  transition={{ duration: 0.4, ease, delay: (mode === "video" ? 0 : 0.05) + i * 0.02 }}>
                  {ch}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* progress hairline */}
          <div className="absolute inset-x-0 bottom-0 h-[2px] bg-ink/5">
            <div className="h-full origin-left bg-gradient-to-r from-[#ff8a35] to-[#f4489a]"
              style={{ transform: `scaleX(${mode === "video" ? progress : 1})`, transition: mode === "video" ? "transform .1s linear" : "transform .5s cubic-bezier(.22,1,.36,1)" }} />
          </div>

          {mode === "video" && !leaving && (
            <motion.button type="button" onClick={() => finish(0)}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.3 }}
              className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 flex min-h-11 items-center gap-2 rounded-full px-4 text-[13px] text-muted transition-colors hover:text-wine sm:right-8">
              Skip intro <span aria-hidden>→</span>
            </motion.button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
