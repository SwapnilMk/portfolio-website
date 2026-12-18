"use client";

import { cn } from "@/lib/utils";
import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const BANNER_IMAGES = [
  "/banners/banner-01.jpg",
  "/banners/banner-02.jpg",
  "/banners/banner-03.webp",
  "/banners/banner-04.webp",
  "/banners/banner-05.webp",
  "/banners/banner-06.webp",
  "/banners/banner-07.webp",
  "/banners/banner-08.jpg",
  "/banners/banner-09.webp",
  "/banners/banner-10.webp",
  "/banners/banner-11.webp",
  "/banners/banner-12.jpg",
];

export function ProfileBanner() {
  const [bannerIndex, setBannerIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % BANNER_IMAGES.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <div className="px-6 pt-16 sm:pt-18">
      <div className="border-border/70 bg-muted relative h-[160px] w-full overflow-hidden border">
        {BANNER_IMAGES.map((src, idx) => (
          <Image
            key={src}
            src={src}
            alt="Featured workspace banner"
            fill
            priority={idx === 0}
            sizes="(max-width: 640px) 100vw, 720px"
            className={cn(
              "object-cover transition-opacity duration-700",
              idx === bannerIndex ? "opacity-90 dark:opacity-75" : "opacity-0",
            )}
          />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={
            paused ? "Resume banner rotation" : "Pause banner rotation"
          }
          className="absolute right-3 bottom-3 z-10 flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-sm transition-transform hover:scale-105"
        >
          {paused ? (
            <Play className="size-3.5 translate-x-0.5 fill-current" />
          ) : (
            <Pause className="size-3.5 fill-current" />
          )}
        </button>
      </div>
    </div>
  );
}
