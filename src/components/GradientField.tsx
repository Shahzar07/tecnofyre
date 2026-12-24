"use client";
import { useEffect, useRef, useState } from "react";

/*
 * Flowing silk-ribbon gradient (hero background).
 * A lilac ribbon sweeps in from the top-left, an orange ribbon cuts diagonally from the bottom-left,
 * and a magenta → red-orange bloom sits where they cross. Everything melts into the paper colour.
 * Rendered at half resolution (it's all soft light anyway), paused off-screen, still under reduced motion.
 */
const FRAG = /* glsl */ `
precision highp float;
uniform vec2 uRes; uniform float uT; uniform vec2 uMouse; uniform float uAmt; uniform vec3 uBg;

float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*n(p); p=p*2.03+7.1; a*=.5; } return v; }

// one-sided ribbon: crisp on one edge, long soft falloff on the other
float band(vec2 q, vec2 o, vec2 dir, float bend, float crisp, float soft, float len, float t){
  dir = normalize(dir); vec2 nr = vec2(-dir.y, dir.x);
  float along = dot(q - o, dir);
  float s = dot(q - o, nr) + bend * sin(along * 1.7 + t) + .18 * bend * along * along;
  float a = s > 0. ? exp(-s * soft) : exp(s * crisp);
  return a * smoothstep(len, len * .25, abs(along));
}

void main(){
  // scale so the composition fits width on phones and height on desktops
  float sc = uRes.x < uRes.y ? uRes.x / .82 : min(uRes.x / 1.55, uRes.y);   // portrait phones: fill the width
  vec2 p = (gl_FragCoord.xy - .5 * uRes) / sc;
  float t = uT * .2;
  p -= uMouse * .035;
  vec2 w = p + .07 * (vec2(fbm(p * 2. + t), fbm(p * 2. - t + 4.2)) - .5);

  vec3 c = uBg;
  // lilac ribbon: a thin silk sheet sweeping up to the top-right, crisp lower edge
  float lil = band(w, vec2(-.02, .16), vec2(1., .55), .035, 70., 6., .62, t * 2.);
  c = mix(c, mix(vec3(.80,.74,1.), vec3(.58,.42,.97), smoothstep(-.35,.25,w.x)), lil * .8 * uAmt);
  // orange ribbon: crisp diagonal edge from bottom-left to top-right, soft glow toward the centre
  float ora = band(w, vec2(.12, -.1), vec2(.78, .7), -.03, 90., 7.5, .72, -t * 1.6);
  c = mix(c, mix(vec3(1.,.40,.08), vec3(1.,.66,.42), smoothstep(-.4,.5,w.x + w.y)), ora * .9 * uAmt);
  // central bloom: violet core over a red-orange base, sitting under the headline
  vec2 c1 = vec2(-.03 + .02 * sin(t * 1.3), .08 + .015 * cos(t));
  vec2 c2 = vec2(-.06 + .02 * cos(t * 1.1), -.13);
  vec2 d1 = (w - c1) * vec2(1., 1.15), d2 = (w - c2) * vec2(.9, 1.3);
  float b1 = exp(-dot(d1, d1) / .022);
  float b2 = exp(-dot(d2, d2) / .036);
  c = mix(c, vec3(1., .36, .06), b2 * .95 * uAmt);
  c = mix(c, vec3(.60, .17, .86), b1 * .9 * uAmt);
  c = mix(c, vec3(.84, .10, .36), smoothstep(.15, .6, b1 * b2 * 3.) * .7 * uAmt);
  // melt into the paper well before the edges
  float edge = smoothstep(.78, .22, length(p * vec2(.72, 1.)));
  c = mix(uBg, c, edge);
  c += (h(gl_FragCoord.xy + uT) - .5) / 160.; // dither against banding
  gl_FragColor = vec4(c, 1.);
}`;
const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;

function Fallback({ amount }: { amount: number }) {
  return (
    <div className="absolute inset-0" style={{ opacity: amount }}>
      <div className="absolute left-[30%] top-[18%] h-[38%] w-[46%] -rotate-12 rounded-full bg-[#b7a2ff] opacity-60 blur-[70px]" />
      <div className="absolute left-[36%] top-[30%] h-[42%] w-[30%] rounded-full bg-[#9e2bc9] opacity-70 blur-[80px]" />
      <div className="absolute left-[30%] top-[45%] h-[40%] w-[38%] rounded-full bg-[#ff5a1f] opacity-75 blur-[80px]" />
      <div className="absolute left-[20%] top-[40%] h-[10%] w-[75%] -rotate-[38deg] rounded-full bg-[#ff8a3d] opacity-60 blur-[40px]" />
    </div>
  );
}

export default function GradientField({ amount = 1, className = "" }: { amount?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const c = ref.current; if (!c) return;
    const gl = c.getContext("webgl", { antialias: false, premultipliedAlpha: false, powerPreference: "low-power" });
    if (!gl) { const off = () => setFailed(true); off(); return; }
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { const off = () => setFailed(true); off(); return; }
    gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (k: string) => gl.getUniformLocation(prog, k);
    const uRes = u("uRes"), uT = u("uT"), uMouse = u("uMouse"), uAmt = u("uAmt"), uBg = u("uBg");
    gl.uniform3f(uBg, 247 / 255, 243 / 255, 236 / 255);   // --color-paper

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, on = true, mx = 0, my = 0, tx = 0, ty = 0;
    const t0 = performance.now();
    const size = () => {
      const s = 0.5 * Math.min(2, window.devicePixelRatio || 1);   // half-res: soft light needs no more
      c.width = Math.max(2, Math.round(c.clientWidth * s)); c.height = Math.max(2, Math.round(c.clientHeight * s));
      gl.viewport(0, 0, c.width, c.height); gl.uniform2f(uRes, c.width, c.height);
    };
    const frame = (now: number) => {
      mx += (tx - mx) * 0.04; my += (ty - my) * 0.04;
      gl.uniform1f(uT, still ? 4 : (now - t0) / 1000);
      gl.uniform2f(uMouse, mx, my); gl.uniform1f(uAmt, amount);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (on && !still) raf = requestAnimationFrame(frame);
    };
    const ro = new ResizeObserver(() => { size(); if (still) frame(performance.now()); }); ro.observe(c);
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(frame); });
    io.observe(c);
    const move = (e: PointerEvent) => { tx = e.clientX / innerWidth - 0.5; ty = -(e.clientY / innerHeight - 0.5); };
    addEventListener("pointermove", move, { passive: true });
    size(); raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener("pointermove", move); };
  }, [amount]);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_72%,transparent)] ${className}`} aria-hidden>
      {failed ? <Fallback amount={amount} /> : <canvas ref={ref} className="h-full w-full" />}
    </div>
  );
}
