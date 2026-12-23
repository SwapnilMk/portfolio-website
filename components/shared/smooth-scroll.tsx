"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/**
 * Enables smooth inertia scrolling across the site via Lenis while
 * respecting `prefers-reduced-motion` and preserving native scroll inside
 * dialogs and command palettes.
 */
export function SmoothScroll() {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      smoothWheel: true,
      anchors: true,
      prevent: (node) =>
        Boolean(
          node.closest(
            "[data-lenis-prevent], [role='dialog'], [role='listbox'], [cmdk-list]",
          ),
        ),
    });

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        lenis.destroy();
      }
    };

    mediaQuery.addEventListener("change", handleMotionChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMotionChange);
      lenis.destroy();
    };
  }, []);

  return null;
}
