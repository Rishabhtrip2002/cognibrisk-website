"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin burgundy→orange reading-progress bar pinned to the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-burgundy via-orange-ink to-orange"
      style={{ scaleX }}
    />
  );
}
