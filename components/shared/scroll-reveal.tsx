"use client";

import { MOTION_EASE } from "@/lib/motion";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
};

/**
 * Scroll-triggered entrance animation for page sections using GPU-composited
 * transform and opacity transitions, while respecting `prefers-reduced-motion`.
 */
export function ScrollReveal({
  children,
  delay = 0,
  y = 12,
  className,
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      data-reveal=""
      className={className ? `no-js-visible ${className}` : "no-js-visible"}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        default: {
          type: "spring",
          stiffness: 420,
          damping: 34,
          mass: 0.7,
          delay,
        },
        opacity: { duration: 0.18, ease: MOTION_EASE, delay },
      }}
    >
      {children}
    </motion.div>
  );
}
