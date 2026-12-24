"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { hero } from "@/lib/content";
import HeroType from "./HeroType";
import LogoMarquee from "./LogoMarquee";
import { PillCta } from "./ui";
import { markIntroReady, useIntroReady } from "@/lib/intro";

/*
 * Hero: the Tecnofyre mark drawn from 60,000 glowing dots.
 * A ring loader counts the real download of the dot cloud; at 100 every dot leaves the ring and arcs
 * into place. Then one band of light sweeps the mark, the visitor's cursor becomes a small light that
 * the mark turns toward, a pink glint runs along the bevelled edges every few seconds, and embers drift up.
 */

const SRC = "/brand/mark.dots";
const RING_DOTS = 96, RING_R = 92;
const C = { paper: 0xf7f3ec, orange: "#ff7a1f", pink: "#ec2f86", deep: "#e2401b", glint: "#ff3d8f", ember: "#ff8a3d" };

const DOT_VERT = /* glsl */ `
uniform float uTime, uAssemble, uSize, uGlint, uShine, uRingRadius;
uniform vec2 uHead; uniform vec3 uLight, uRingCenter;
attribute vec3 aNormal; attribute vec2 aShade; attribute float aPart, aRand;
varying float vB, vA, vShine, vGlint, vY;
mat3 rotY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
mat3 rotX(float a){ float c=cos(a), s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
void main(){
  mat3 R = rotY(uHead.x) * rotX(uHead.y);
  vec3 home = R * position, n = normalize(R * aNormal);
  home += n * sin(uTime * 1.4 + aRand * 60.) * 0.006;                       // breathing
  float r2 = fract(sin(aRand * 91.7) * 43758.5453);
  float t = clamp((uAssemble - aRand * 0.45) / 0.55, 0., 1.);
  float e = t < .5 ? 4. * t * t * t : 1. - pow(-2. * t + 2., 3.) / 2.;
  float ang = aRand * 6.2831853;
  vec3 start = uRingCenter + vec3(cos(ang), -sin(ang), 0.) * uRingRadius * (1. + (r2 - .5) * .06);
  vec3 p = mix(start, home, e) + vec3(sin(aRand * 40. + uTime * .3), cos(aRand * 31.), .9 + r2 * 1.4) * sin(e * 3.14159) * .45;

  vec3 toL = uLight - p;
  float lit = max(dot(n, normalize(toL)), 0.) / (1. + dot(toL, toL) * .32);
  float key = max(dot(n, normalize(vec3(-.5, .6, .7))), 0.);
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  float facing = normalize(normalMatrix * n).z;
  float rim = pow(1. - abs(facing), 3.);
  float b = .3 + key * .22 + lit * 1.5 + rim * .14;
  b *= mix(.55, 1., smoothstep(-.3, .25, facing));
  float ridge = aShade.x, thin = aShade.y;
  b *= ridge > 0. ? 1. + ridge * .7 : 1. + ridge * .5;
  b += thin * (.26 + key * .3);
  if (aPart > .5 && aPart < 1.5) b *= .6;                                    // back face
  b *= .7 + r2 * .5;
  float edge = step(1.5, aPart);
  vGlint = edge * smoothstep(.09, 0., abs(position.x - uGlint));
  b += vGlint * 1.2;
  float band = home.y - home.x * .5 - uShine;
  vShine = exp(-band * band * 4.);
  b += vShine * 1.3;
  vB = b; vA = mix(.75, 1., e); vY = position.y - position.x * .3;
  gl_PointSize = uSize * (.45 + r2 * r2 * 1.3) * (1. + vShine * .6) / -mv.z;
  gl_Position = projectionMatrix * mv;
}`;
const DOT_FRAG = /* glsl */ `
uniform vec3 uOrange, uPink, uCream, uGlintC;
varying float vB, vA, vShine, vGlint, vY;
void main(){
  vec2 q = gl_PointCoord - .5; float r = length(q);
  if (r > .5) discard;
  // pigment on cream: light makes a dot richer and more solid; shadow makes it paler and thinner
  float k = clamp(vB, 0., 2.2);
  vec3 ink = mix(uOrange, uPink, smoothstep(.9, -1.1, vY));                   // orange top, pink bottom, like the logo
  ink *= mix(.78, 1.04, smoothstep(.2, 1.6, k));
  ink = mix(ink, uCream, vShine * .45);                                       // the sweep deepens to ember red
  ink = mix(ink, uGlintC, vGlint * .8);
  float a = exp(-16. * r * r) * vA * clamp(.26 + k * .62 + vShine * .35, 0., 1.);
  gl_FragColor = vec4(ink, a);
}`;
const LIGHT_VERT = `uniform float uOn, uSize; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.); gl_PointSize = uSize * uOn / -mv.z; gl_Position = projectionMatrix * mv; }`;
const LIGHT_FRAG = `uniform float uOn; void main(){ float r = length(gl_PointCoord - .5) * 2.; float core = smoothstep(.12,.06,r); float halo = exp(-5.*r)*.22; vec3 c = mix(vec3(1.,.55,.2), vec3(.08,.05,.04), core); gl_FragColor = vec4(c, (core*.9 + halo) * uOn); }`;
const DUST_VERT = /* glsl */ `
uniform float uTime, uSize, uOn; attribute float aRand; varying float vB;
void main(){
  vec3 p = position;
  p.y = mod(p.y + 6. + uTime * (.03 + aRand * .05), 12.) - 6.;
  p.x += sin(uTime * .2 + aRand * 40.) * .15;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  vB = (.1 + aRand * .18) * uOn;
  gl_PointSize = uSize * (.5 + aRand) / -mv.z;
  gl_Position = projectionMatrix * mv;
}`;
const DUST_FRAG = `uniform vec3 uInk; varying float vB; void main(){ vec2 q = gl_PointCoord - .5; float r = length(q); if (r > .5) discard; gl_FragColor = vec4(uInk, vB * 1.4 * exp(-16.*r*r)); }`;

const ring = Array.from({ length: RING_DOTS }, (_, i) => {
  const a = (i / RING_DOTS) * Math.PI * 2 - Math.PI / 2;
  return [Math.round(RING_R * Math.cos(a) * 100) / 100, Math.round(RING_R * Math.sin(a) * 100) / 100];
});

type Phase = "loading" | "ready" | "error" | "fallback";

export default function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<Phase>("loading");
  const [count, setCount] = useState("60,000");
  const introDone = useIntroReady();

  useEffect(() => {
    const host = stage.current; if (!host) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lockScroll = !introDone;
    if (lockScroll) { window.scrollTo(0, 0); window.__lenis?.stop(); document.documentElement.style.overflow = "hidden"; }
    const unlock = () => { window.__lenis?.start(); document.documentElement.style.overflow = ""; };
    const becomeReady = (p: Phase) => { setPhase(p); markIntroReady(); unlock(); };

    let renderer: THREE.WebGLRenderer;
    try {
      const probe = document.createElement("canvas");
      if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) throw new Error("no webgl");
      renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
    } catch { const go = () => becomeReady("fallback"); go(); return unlock; }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(C.paper);
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    const target = new THREE.Vector3(0, 0, 0);
    const section = host.parentElement as HTMLElement;
    const below = new THREE.Vector3();
    const tan15 = Math.tan((15 * Math.PI) / 180);

    const U = {
      uTime: { value: 0 }, uAssemble: { value: reduce ? 1 : 0 }, uSize: { value: 26 * dpr },
      uGlint: { value: -9 }, uShine: { value: 99 }, uHead: { value: new THREE.Vector2() },
      uLight: { value: new THREE.Vector3(-1.4, 1.2, 1.6) }, uRingCenter: { value: new THREE.Vector3() }, uRingRadius: { value: 1 },
      uOrange: { value: new THREE.Color(C.orange) }, uPink: { value: new THREE.Color(C.pink) },
      uCream: { value: new THREE.Color(C.deep) }, uGlintC: { value: new THREE.Color(C.glint) },
    };
    const lightU = { uOn: { value: reduce ? 1 : 0 }, uSize: { value: 240 * dpr } };
    const dustU = { uTime: { value: 0 }, uSize: { value: 22 * dpr }, uOn: { value: reduce ? 1 : 0 }, uInk: { value: new THREE.Color(C.ember) } };
    const additive = { transparent: true, depthWrite: false, blending: THREE.NormalBlending } as const;   // normal: pigment on a light page

    const lightGeo = new THREE.BufferGeometry(); lightGeo.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0], 3));
    const light = new THREE.Points(lightGeo, new THREE.ShaderMaterial({ uniforms: lightU, vertexShader: LIGHT_VERT, fragmentShader: LIGHT_FRAG, ...additive }));
    light.frustumCulled = false;
    const DUST = 900, dp = new Float32Array(DUST * 3), dr = new Float32Array(DUST);
    for (let i = 0; i < DUST; i++) { dp[i * 3] = -9 + Math.random() * 18; dp[i * 3 + 1] = -6 + Math.random() * 12; dp[i * 3 + 2] = -6 + Math.random() * 8; dr[i] = Math.random(); }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dp, 3)); dustGeo.setAttribute("aRand", new THREE.BufferAttribute(dr, 1));
    const dust = new THREE.Points(dustGeo, new THREE.ShaderMaterial({ uniforms: dustU, vertexShader: DUST_VERT, fragmentShader: DUST_FRAG, ...additive }));
    dust.frustumCulled = false;

    let dotGeo: THREE.BufferGeometry | null = null, glintMin = -1.5, glintMax = 1.5;

    const resize = () => {
      const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const dist = Math.max((camera.aspect > 1 ? 2.75 : 2.35) / tan15, 1.7 / (tan15 * camera.aspect));
      target.set(0, w < h ? -0.12 : -0.3, 0);                                  // lift the mark to leave room for the button
      camera.position.set(0, target.y, dist); camera.lookAt(target); camera.updateProjectionMatrix();
      // place the call to action just under the mark, on any screen
      below.set(0, -1.42, 0).project(camera);
      section.style.setProperty("--cta-top", `${((1 - below.y) / 2) * h}px`);
      U.uRingRadius.value = RING_R * ((2 * dist * tan15) / h);
      U.uRingCenter.value.copy(target);
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(host);

    // pointer → a light on the plane z = 2.6, and the mark turns toward it
    const ndc = new THREE.Vector2(), ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -2.6), hit = new THREE.Vector3();
    let pointerAt = -1e9, pointerIn = false;
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      pointerIn = true; pointerAt = performance.now();
    };
    const onLeave = () => { pointerIn = false; };
    host.addEventListener("pointermove", onMove); host.addEventListener("pointerdown", onMove); host.addEventListener("pointerleave", onLeave);

    let raf = 0, running = false, visible = true, t0 = 0, last = 0, readyFired = false;
    const head = new THREE.Vector2(), lightTarget = new THREE.Vector3();
    const ease = (dt: number, rate: number) => 1 - Math.exp(-dt * rate);
    const frame = (now: number) => {
      raf = 0;
      const t = (now - t0) / 1000, dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
      U.uTime.value = reduce ? 0 : t; dustU.uTime.value = reduce ? 0 : t;
      if (!reduce) U.uAssemble.value = Math.min(1, t / 2.6);
      if (!readyFired && U.uAssemble.value > 0.55) { readyFired = true; becomeReady("ready"); }

      lightU.uOn.value += (Math.min(1, 1.6 * U.uAssemble.value) - lightU.uOn.value) * (reduce ? 1 : ease(dt, 4));
      dustU.uOn.value += (1 - dustU.uOn.value) * (reduce ? 1 : ease(dt, 0.8));

      // shine: one diagonal band down the mark, once
      if (!reduce && t > 2.34 && t < 4.54) { const s = (t - 2.34) / 2.2; U.uShine.value = 2.8 - (1 - (1 - s) * (1 - s)) * 7.4; } else U.uShine.value = 99;
      // glint along the bevelled edges every 4.2 s
      if (!reduce && t > 4.6) { const g = ((t - 4.6) % 4.2) / 0.9; U.uGlint.value = g <= 1 ? glintMin - 0.15 + (glintMax - glintMin + 0.3) * g : -9; }

      const active = pointerIn || now - pointerAt < 1500;
      let hx: number, hy: number, rate: number;
      if (active) {
        ray.setFromCamera(ndc, camera); ray.ray.intersectPlane(plane, hit); lightTarget.copy(hit);
        hx = 0.45 * ndc.x; hy = 0.25 * ndc.y; rate = 3;
      } else {
        lightTarget.set(1.9 * Math.sin(0.45 * t), 0.5 + 0.8 * Math.cos(0.33 * t), 2.6);
        hx = 0.35 * Math.sin(0.45 * t); hy = 0.12 * Math.cos(0.33 * t); rate = 1.5;
      }
      U.uLight.value.lerp(lightTarget, reduce ? 1 : ease(dt, 5));
      light.position.copy(U.uLight.value);
      if (!reduce) { head.x += (hx - head.x) * ease(dt, rate); head.y += (hy - head.y) * ease(dt, rate); }
      U.uHead.value.set(head.x, -head.y);

      renderer.render(scene, camera);
      if (running && visible && (!reduce || !readyFired)) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf && running && visible) raf = requestAnimationFrame(frame); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }); io.observe(host);
    const wake = () => kick();
    host.addEventListener("pointermove", wake);

    // stream the dot cloud; the loader shows real bytes
    const ac = new AbortController();
    (async () => {
      try {
        const res = await fetch(SRC, { signal: ac.signal });
        if (!res.ok || !res.body) throw new Error("http " + res.status);
        const reader = res.body.getReader();
        const parts: Uint8Array[] = []; let got = 0, expected = Number(res.headers.get("content-length")) || 0, header: DataView | null = null;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          parts.push(value); got += value.length;
          if (!header && got >= 8) {
            const first = new Uint8Array(8); let o = 0;
            for (const p of parts) { const take = Math.min(8 - o, p.length); first.set(p.subarray(0, take), o); o += take; if (o >= 8) break; }
            header = new DataView(first.buffer); expected = 8 + header.getUint32(4, true) * 12;   // true size, even when served compressed
          }
          setProgress(expected ? Math.min(1, got / expected) : Math.min(0.95, got / 720000));
        }
        const buf = new Uint8Array(got); let o = 0; for (const p of parts) { buf.set(p, o); o += p.length; }
        const dv = new DataView(buf.buffer);
        if (String.fromCharCode(...buf.subarray(0, 4)) !== "TFD1") throw new Error("bad file");
        const n = dv.getUint32(4, true);
        let off = 8;
        const pos16 = new Int16Array(buf.buffer.slice(off, off + n * 6)); off += n * 6;
        const nrm8 = new Int8Array(buf.buffer, off, n * 3); off += n * 3;
        const sh8 = new Int8Array(buf.buffer, off, n * 2); off += n * 2;
        const part8 = new Uint8Array(buf.buffer, off, n);
        const pos = new Float32Array(n * 3), nrm = new Float32Array(n * 3), sh = new Float32Array(n * 2), part = new Float32Array(n), rnd = new Float32Array(n);
        glintMin = 9; glintMax = -9;
        for (let i = 0; i < n; i++) {
          for (let k = 0; k < 3; k++) { pos[i * 3 + k] = pos16[i * 3 + k] / 10000; nrm[i * 3 + k] = nrm8[i * 3 + k] / 127; }
          sh[i * 2] = sh8[i * 2] / 127; sh[i * 2 + 1] = sh8[i * 2 + 1] / 127; part[i] = part8[i]; rnd[i] = Math.random();
          if (part8[i] >= 2) { const x = pos[i * 3]; if (x < glintMin) glintMin = x; if (x > glintMax) glintMax = x; }
        }
        dotGeo = new THREE.BufferGeometry();
        dotGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        dotGeo.setAttribute("aNormal", new THREE.BufferAttribute(nrm, 3));
        dotGeo.setAttribute("aShade", new THREE.BufferAttribute(sh, 2));
        dotGeo.setAttribute("aPart", new THREE.BufferAttribute(part, 1));
        dotGeo.setAttribute("aRand", new THREE.BufferAttribute(rnd, 1));
        const dots = new THREE.Points(dotGeo, new THREE.ShaderMaterial({ uniforms: U, vertexShader: DOT_VERT, fragmentShader: DOT_FRAG, ...additive }));
        dots.frustumCulled = false;
        scene.add(dust, dots, light);
        setProgress(1); setCount(n.toLocaleString("en-US"));
        await new Promise((r) => setTimeout(r, reduce ? 0 : 380));
        if (ac.signal.aborted) return;
        running = true; t0 = performance.now(); last = t0; kick();
      } catch (err) {
        if (ac.signal.aborted) return;
        console.warn("hero dots:", err);
        setPhase("error"); markIntroReady(); unlock();
      }
    })();

    return () => {
      ac.abort(); running = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      host.removeEventListener("pointermove", onMove); host.removeEventListener("pointerdown", onMove);
      host.removeEventListener("pointerleave", onLeave); host.removeEventListener("pointermove", wake);
      dotGeo?.dispose(); dustGeo.dispose(); lightGeo.dispose(); renderer.dispose(); renderer.domElement.remove();
      unlock();
    };
    // run once per mount; introDone only decides whether to lock scroll at the start
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const ready = phase !== "loading";
  const pct = Math.round(progress * 100);
  return (
    <section id="top" data-phase={phase} data-cursor-hide className={`hero-dots relative isolate h-[100svh] min-h-[560px] touch-pan-y overflow-hidden bg-paper text-ink ${phase === "ready" ? "cursor-none" : "cursor-crosshair"}`}>
      <div ref={stage} aria-hidden className="absolute inset-0 [&>canvas]:block [&>canvas]:h-full [&>canvas]:w-full" />

      {phase === "fallback" && (
        <div aria-hidden className="absolute inset-0 grid place-items-center">
          <div className="absolute h-[60vmin] w-[60vmin] rounded-full bg-[#ff6a3d] opacity-25 blur-[90px]" />
          <Image src="/logo.svg" alt="" width={320} height={285} unoptimized priority className="relative h-auto w-[min(46vw,320px)] drop-shadow-[0_0_40px_rgba(255,120,80,.45)]" />
        </div>
      )}

      {/* loader: ring + real byte count */}
      <div role="progressbar" aria-label="Loading the dots" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}
        className={`pointer-events-none absolute inset-0 grid place-items-center transition-opacity delay-150 duration-500 motion-reduce:transition-none ${phase === "ready" || phase === "fallback" ? "opacity-0" : "opacity-100"}`}>
        <svg viewBox="-110 -110 220 220" className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 overflow-visible">
          {ring.map(([cx, cy], i) => {
            const on = i / RING_DOTS < progress;
            return <circle key={i} cx={cx} cy={cy} r={on ? 2.2 : 1.6} data-on={on || undefined}
              className="transition-[fill,r] duration-[250ms]" fill={on ? (i / RING_DOTS < 0.5 ? C.orange : C.pink) : "rgba(13,11,12,.16)"} />;
          })}
        </svg>
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[60%] font-mono text-[34px] tracking-[0.02em] tabular-nums">
          {phase === "error" ? "Could not load" : String(pct).padStart(3, "0")}
        </span>
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-[26px] font-mono text-[11px] uppercase tracking-[0.12em] opacity-50">
          {phase === "error" ? "Refresh to try again" : `${count} embers`}
        </span>
      </div>

      <HeroType on={ready} />

      {/* call to action right under the dotted mark */}
      <div className={`absolute left-1/2 top-[var(--cta-top,80%)] z-[7] flex w-max -translate-x-1/2 flex-col items-center gap-3 whitespace-nowrap transition-[opacity,translate] delay-300 duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${phase === "ready" ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}>
        <PillCta href="/contact">{hero.cta}</PillCta>
      </div>

      {/* platforms bar: inside the first screen, under the button */}
      <div className={`absolute inset-x-0 top-[min(calc(var(--cta-top,80%)+92px),calc(100%-74px))] z-[7] mx-auto max-w-[1400px] px-[clamp(20px,4vw,64px)] transition-[opacity,translate] delay-700 duration-[1000ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${phase === "ready" ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}>
        <LogoMarquee />
      </div>

      <p className={`absolute bottom-[18px] left-1/2 m-0 -translate-x-1/2 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-[opacity,translate] delay-500 duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${phase === "ready" ? "translate-y-0 opacity-45" : "translate-y-[10px] opacity-0"}`}>
        Move the light
      </p>
    </section>
  );
}
