"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

let isFirstLoad = true;

/**
 * Route transition: soft fade of the incoming page on client-side navigations only.
 * The first (server-rendered) load is never hidden, which protects LCP and no-JS readability.
 * Opacity only, on purpose: a transform would break GSAP pinning / position: sticky.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const [animate] = useState(() => !isFirstLoad);
  useEffect(() => {
    isFirstLoad = false;
  }, []);

  return (
    <motion.div
      initial={animate && !reduced ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
