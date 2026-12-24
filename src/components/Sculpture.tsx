"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const noise = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const vertex = /* glsl */ `
uniform float uT; uniform float uAmp; uniform float uPetals; uniform float uSeed;
varying vec3 vN; varying vec3 vV; varying float vD;
${noise}
float disp(vec3 n){
  float a = snoise(n*1.15 + vec3(uSeed, uT*.11, uT*.07));
  float b = snoise(n*2.4 - vec3(uT*.08, uSeed, 0.))*.32;
  float ang = atan(n.z, n.x);
  float petal = sin(ang*uPetals + n.y*3.2 + uT*.25 + a*1.6)*.42;
  return (a*.55 + b + petal) * uAmp;
}
void main(){
  vec3 n = normalize(position);
  float d = disp(n);
  vec3 p = n*(1. + d);
  vec3 t = normalize(cross(n, abs(n.y) < .99 ? vec3(0.,1.,0.) : vec3(1.,0.,0.)));
  vec3 bt = normalize(cross(n, t));
  float e = .004;
  vec3 n1 = normalize(n + t*e), n2 = normalize(n + bt*e);
  vec3 p1 = n1*(1. + disp(n1)), p2 = n2*(1. + disp(n2));
  vec3 nn = normalize(cross(p1 - p, p2 - p));
  if (dot(nn, n) < 0.) nn = -nn;
  vD = d;
  vN = normalize(normalMatrix * nn);
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  vV = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;

const fragment = /* glsl */ `
uniform vec3 uLight; uniform vec3 uDeep; uniform vec3 uWarm; uniform float uLines; uniform float uDark;
varying vec3 vN; varying vec3 vV; varying float vD;
void main(){
  vec3 N = normalize(vN); vec3 V = normalize(vV);
  vec3 L = normalize(vec3(.35, .9, .55));
  float wrap = dot(N, L)*.5 + .5;
  float fr = pow(1. - max(dot(N, V), 0.), 2.4);
  vec3 col = mix(uDeep, uLight, smoothstep(.05, 1., wrap));
  col = mix(col, uWarm, smoothstep(-.1, .6, vD) * .28);
  // engraved contour ridges, like the carved lines on the reference sculpture
  float g = abs(fract(vD*uLines) - .5);
  float ridge = smoothstep(.0, .16, g);
  col *= mix(.8, 1., ridge);
  col += (1. - ridge) * .05 * uLight;
  col += fr * mix(vec3(1., .86, .93), vec3(.95, .45, .7), uDark) * .55;
  col += pow(max(dot(reflect(-L, N), V), 0.), 28.) * .3;
  col = mix(col, col*.55, uDark * (1.-wrap));
  gl_FragColor = vec4(col, 1.);
}`;

type Props = { petals?: number; amp?: number; seed?: number; dark?: boolean; scale?: number; className?: string; lines?: number; spin?: number };

function Blob({ petals = 5, amp = 0.5, seed = 0, dark = false, scale = 1, lines = 26, spin = 0.06, detail = 96 }: Props & { detail?: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const time = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const uniforms = useMemo(
    () => ({
      uT: { value: 0 }, uAmp: { value: amp }, uPetals: { value: petals }, uSeed: { value: seed }, uLines: { value: lines },
      uLight: { value: new THREE.Color("#fbd9e6") }, uDeep: { value: new THREE.Color("#b23a72") },
      uWarm: { value: new THREE.Color("#ffb3a1") }, uDark: { value: dark ? 1 : 0 },
    }),
    [amp, petals, seed, dark, lines],
  );
  useEffect(() => {
    const m = (e: PointerEvent) => { pointer.current.x = e.clientX / innerWidth - 0.5; pointer.current.y = e.clientY / innerHeight - 0.5; };
    addEventListener("pointermove", m);
    return () => removeEventListener("pointermove", m);
  }, []);
  useFrame((_, dt) => {
    time.current += Math.min(dt, 0.05);
    if (mat.current) mat.current.uniforms.uT.value = time.current;
    const o = mesh.current; if (!o) return;
    const scrollTurn = (window.scrollY || 0) * 0.0009;
    o.rotation.y += (pointer.current.x * 0.6 + scrollTurn + time.current * spin - o.rotation.y) * 0.05;
    o.rotation.x += (pointer.current.y * 0.4 + 0.35 - o.rotation.x) * 0.05;
  });
  return (
    <mesh ref={mesh} scale={scale}>
      <icosahedronGeometry args={[1, detail]} />
      <shaderMaterial ref={mat} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} />
    </mesh>
  );
}

/** WebGL sculpture that only renders while on screen. */
export default function Sculpture({ className, ...p }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  // Phones get a lighter mesh and lower pixel density: same look, a fraction of the GPU work.
  const [small] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches);
  useEffect(() => {
    const el = wrap.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={wrap} className={className}>
      <Canvas frameloop={visible ? "always" : "never"} dpr={small ? [1, 1.5] : [1, 1.75]} camera={{ position: [0, 0, 4.2], fov: 40 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
        <Blob {...p} detail={small ? 56 : 96} />
      </Canvas>
    </div>
  );
}
