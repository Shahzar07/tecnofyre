"use client";
import { motion } from "framer-motion";
import { useEffect, type ReactNode } from "react";

// The first page load paints immediately (the homepage has its own loader); later navigations rise in softly.
let firstLoad = true;

/** Only opacity + translate (cleared to `none` at rest), so pinned/fixed children keep working. */
export default function Template({ children }: { children: ReactNode }) {
  const animate = !firstLoad;
  useEffect(() => { firstLoad = false; }, []);
  return (
    <motion.div initial={animate ? { opacity: 0, y: 24 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
