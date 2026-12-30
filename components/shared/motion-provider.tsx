"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig
        reducedMotion="user"
        transition={{
          type: "spring",
          stiffness: 420,
          damping: 34,
          mass: 0.7,
        }}
      >
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
