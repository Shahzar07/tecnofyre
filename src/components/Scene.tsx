"use client";
import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ComponentProps, type ReactNode } from "react";

// WebGL only runs in the browser.
const Sculpture3D = dynamic(() => import("./Sculpture"), { ssr: false });

/** Soft blush glow used wherever 3D can't run, so the layout never shows a hole or an error. */
function Glow({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden>
      <div className="h-full w-full rounded-full opacity-80 blur-2xl"
        style={{ background: "radial-gradient(closest-side, #f3a7c4 0%, #f6c6d6 45%, rgba(251,227,236,0) 100%)" }} />
    </div>
  );
}

class Guard extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() {}
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function canWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}

/** The 3D sculpture, guarded: no WebGL (or any render error) falls back to a glow instead of taking the page down. */
export function Sculpture(props: ComponentProps<typeof Sculpture3D>) {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => { const check = () => setOk(canWebGL()); check(); }, []);
  const fallback = <Glow className={props.className} />;
  if (ok === null) return <div className={props.className} aria-hidden />;
  if (!ok) return fallback;
  return <Guard fallback={fallback}><Sculpture3D {...props} /></Guard>;
}
