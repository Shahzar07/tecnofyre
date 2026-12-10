"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Re-mounts on every navigation: pages rise in softly instead of snapping.
 *  Only opacity + translate (cleared to `none` at rest), so pinned/fixed children keep working. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
