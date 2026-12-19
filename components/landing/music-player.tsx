"use client";

import { useMusic } from "@/components/shared/music-provider";
import { cn } from "@/lib/utils";
import { Pause, Play, SkipForward } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";

const WAVEFORM_HEIGHTS = [
  35, 65, 90, 45, 75, 55, 95, 40, 80, 60, 100, 50, 70, 35, 85, 55, 90, 45, 65,
  40,
];

export function MusicPlayer() {
  const {
    tracks,
    loading,
    track,
    isPlaying,
    elapsedSeconds,
    togglePlay,
    handleNext,
    setIsScrolledPast,
  } = useMusic();

  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsScrolledPast(
          !entry.isIntersecting && entry.boundingClientRect.top < 0,
        );
      },
      { threshold: 0 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      setIsScrolledPast(false);
    };
  }, [tracks.length, loading, setIsScrolledPast]);

  if (loading) {
    return (
      <div ref={cardRef} className="w-full pt-2">
        <div className="relative overflow-hidden rounded-[18px] border border-border bg-card/60 p-3 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="size-[70px] shrink-0 animate-pulse rounded-full bg-muted" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-16 animate-pulse rounded bg-muted" />
              <div className="h-4 w-32 animate-pulse rounded bg-muted" />
              <div className="h-3 w-24 animate-pulse rounded bg-muted" />
            </div>
            <div className="size-10 shrink-0 animate-pulse rounded-full bg-muted" />
          </div>
        </div>
      </div>
    );
  }

  if (!track) {
    return null;
  }

  return (
    <div ref={cardRef} className="w-full pt-1.5">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card/60 px-3 py-2 backdrop-blur-md">
        <div className="flex items-center gap-3">
          {/* Album Cover + Peeking Vinyl */}
          <button
            type="button"
            onClick={togglePlay}
            disabled={!track.src}
            aria-label={isPlaying ? "Pause music" : "Play music"}
            className="group relative flex h-12 w-16 shrink-0 cursor-pointer items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-70"
          >
            {/* Spinning Vinyl peeking out to the right */}
            <div
              className={cn(
                "absolute right-0 flex size-11 items-center justify-center rounded-full bg-zinc-950 shadow-sm ring-1 ring-black/20 transition-transform duration-300 dark:ring-white/15",
                isPlaying
                  ? "translate-x-1 animate-vinyl-spin"
                  : "group-hover:translate-x-0.5",
              )}
              style={{
                backgroundImage:
                  "repeating-radial-gradient(circle at center, #09090b 0px, #09090b 2.5px, #27272a 3.5px, #09090b 4.5px)",
              }}
            >
              <div
                className="size-3.5 rounded-full border border-black/40"
                style={{ backgroundColor: track.accent }}
              />
            </div>

            {/* Crisp Album Cover Sleeve */}
            <div className="relative z-10 size-12 overflow-hidden rounded-lg border border-border/80 bg-muted shadow-sm">
              {track.coverUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={track.coverUrl}
                  alt={`${track.title} album cover`}
                  className="size-full object-cover"
                />
              ) : (
                <div
                  className="size-full"
                  style={{ backgroundColor: track.accent }}
                />
              )}
            </div>
          </button>

          {/* Track Info */}
          <div className="min-w-0 flex-1">
            <a
              href={track.spotifySearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block truncate text-sm font-semibold leading-tight text-foreground hover:underline"
            >
              {track.title}
            </a>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {track.artist}
            </p>
          </div>

          {/* Compact Expanding Green Pill Controls */}
          <div className="flex shrink-0 items-center gap-1.5">
            <motion.button
              type="button"
              layout
              onClick={togglePlay}
              disabled={!track.src}
              aria-label={isPlaying ? "Pause music" : "Play music"}
              aria-pressed={isPlaying}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className={cn(
                "flex h-9 cursor-pointer items-center justify-center rounded-full bg-[#22c55e] text-white shadow-sm transition-colors hover:bg-[#16a34a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
                isPlaying ? "gap-2 px-2.5" : "w-9",
              )}
            >
              {isPlaying ? (
                <>
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-white/40">
                    <Pause className="size-2.5 fill-current" />
                  </span>
                  <div
                    className="music-waveform flex h-4 items-center gap-[2px]"
                    data-paused={!isPlaying}
                    aria-hidden="true"
                  >
                    {WAVEFORM_HEIGHTS.slice(0, 12).map((h, i) => (
                      <span
                        key={i}
                        className="music-waveform-bar block w-[2px] rounded-full bg-white"
                        style={{
                          height: `${h}%`,
                          animationDelay: `${(i % 6) * 0.11}s`,
                        }}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[11px] font-medium tabular-nums">
                    {elapsedSeconds}s
                  </span>
                </>
              ) : (
                <Play className="size-3.5 translate-x-0.5 fill-current" />
              )}
            </motion.button>

            {tracks.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next song"
                className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-border bg-background/70 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <SkipForward className="size-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
