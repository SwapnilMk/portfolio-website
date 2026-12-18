"use client";

import { MOTION_EASE } from "@/lib/motion";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const HANDLES = [
  "-left-[3px] -top-[3px]",
  "-right-[3px] -top-[3px]",
  "-bottom-[3px] -left-[3px]",
  "-bottom-[3px] -right-[3px]",
];

export function FigmaSelection({
  children,
  label,
}: {
  children: ReactNode;
  label?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <span className="relative inline-block">
      {children}
      <motion.span
        aria-hidden="true"
        className="bg-primary/5 ring-primary pointer-events-none absolute -inset-[3px] shadow-[0_0_12px_-4px_var(--primary)] ring-1"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, delay: 0.32, ease: MOTION_EASE }}
      >
        {label ? (
          <motion.span
            className="bg-primary text-primary-foreground absolute -top-[13px] left-0 rounded-[3px] px-1.5 py-0.5 font-mono text-[9px] leading-none font-medium"
            initial={reduceMotion ? false : { opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.5, ease: MOTION_EASE }}
          >
            {label}
          </motion.span>
        ) : null}
        {HANDLES.map((position, index) => (
          <motion.span
            key={position}
            className={`bg-background ring-primary absolute size-[5px] ring-1 ${position}`}
            initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 520,
              damping: 28,
              delay: 0.42 + index * 0.04,
            }}
          />
        ))}
      </motion.span>
    </span>
  );
}
