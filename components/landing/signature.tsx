"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

interface SignatureProps {
  className?: string;
  viewport?: { amount?: number };
}

export function Signature({ className, viewport }: SignatureProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const node = svgRef.current;
    if (!node) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const id = window.requestAnimationFrame(() => setDrawn(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setDrawn(true);
        observer.disconnect();
      },
      { threshold: viewport?.amount ?? 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [viewport?.amount]);

  return (
    <svg
      ref={svgRef}
      width="136"
      height="56"
      viewBox="0 0 136 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Swapnil signature"
      className={className}
    >
      <path
        d="M14 14C6 14 4 21 12 24C21 27 20 38 10 38C5 38 4 35 6 32C12 32 18 28 22 25L24 35C26 36 29 29 31 26L33 35C35 36 39 29 42 26C46 24 52 25 51 31C50 36 44 36 44 31C44 26 50 25 52 28L51 35C53 36 57 31 60 27L57 49M59 31C61 25 68 24 68 30C68 35 62 36 60 33C65 34 71 26 74 26L73 35M74 29C77 25 82 25 82 30L81 35C84 35 87 30 89 27L88 35C92 35 98 20 100 11C101 8 98 8 97 13L95 34C95 37 100 36 105 33M89 19L90 19.5M12 44C48 40 94 39 124 41"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={drawn ? 0 : 1}
        className={cn(
          "no-js-visible signature-path motion-safe:transition-[stroke-dashoffset,opacity] motion-safe:duration-[2000ms] motion-safe:ease-in-out motion-reduce:transition-none",
          drawn ? "opacity-100" : "opacity-80",
        )}
      />
    </svg>
  );
}
