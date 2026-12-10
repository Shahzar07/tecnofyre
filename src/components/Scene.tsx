"use client";
import dynamic from "next/dynamic";
// WebGL only runs in the browser.
export const Sculpture = dynamic(() => import("./Sculpture"), { ssr: false });
