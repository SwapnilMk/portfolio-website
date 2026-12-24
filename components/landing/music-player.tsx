"use client";

import { useMusic } from "@/components/shared/music-provider";
import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { cn } from "@/lib/utils";
import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";

const WAVEFORM_HEIGHTS = [
  35, 65, 90, 45, 75, 55, 95, 40, 80, 60, 100, 50, 70, 35, 85, 55, 90, 45, 65,
  40,
];

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function MusicPlayer() {
  const {
    tracks,
    loading,
    track,
    isPlaying,
    isMuted,
    elapsedSeconds,
    durationSeconds,
    playbackRate,
    togglePlay,
    toggleMute,
    cyclePlaybackRate,
    handleNext,
    handlePrev,
    setIsScrolledPast,
  } = useMusic();

  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = createScrollObserver(node, setIsScrolledPast);
    return () => {
      observer.disconnect();
      setIsScrolledPast(false);
    };
  }, [tracks.length, loading, setIsScrolledPast]);

  if (loading) {
    return (
      <div ref={cardRef} className="w-full pt-2">
        <div className="border-border bg-card/60 relative overflow-hidden rounded-[18px] border p-3 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="bg-muted size-[70px] shrink-0 animate-pulse rounded-full" />
            <div className="flex-1 space-y-2">
              <div className="bg-muted h-3 w-16 animate-pulse rounded" />
              <div className="bg-muted h-4 w-32 animate-pulse rounded" />
              <div className="bg-muted h-3 w-24 animate-pulse rounded" />
            </div>
            <div className="bg-muted size-10 shrink-0 animate-pulse rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!track) {
    return null;
  }

  const accent = track.accent || "#22c55e";

  return (
    <div ref={cardRef} className="relative w-full pt-1.5">
      <div className="border-border bg-card/60 relative overflow-hidden rounded-2xl border px-3 py-2.5 backdrop-blur-md sm:py-2">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            {/* Album Cover + Peeking Vinyl */}
            <button
              type="button"
              onClick={togglePlay}
              disabled={!track.src}
              aria-label={isPlaying ? "Pause music" : "Play music"}
              className="group focus-visible:ring-ring relative flex h-12 w-16 shrink-0 cursor-pointer items-center focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-70"
            >
              <div
                className={cn(
                  "absolute right-0 flex size-11 items-center justify-center rounded-full bg-zinc-950 shadow-sm ring-1 ring-black/20 transition-transform duration-300 dark:ring-white/15",
                  isPlaying
                    ? "animate-vinyl-spin translate-x-1"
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

              <div className="border-border/80 bg-muted relative z-10 size-12 overflow-hidden rounded-lg border shadow-sm">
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
                className="text-foreground block truncate text-sm leading-tight font-semibold hover:underline"
              >
                {track.title}
              </a>
              <p className="text-muted-foreground mt-0.5 truncate text-xs">
                {track.artist}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex shrink-0 items-center justify-between gap-1.5 sm:justify-end sm:gap-1">
            <div className="flex items-center gap-1">
              {tracks.length > 1 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous song"
                  title="Previous song"
                  className="border-border bg-background/70 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring flex size-8 cursor-pointer items-center justify-center rounded-full border transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  <SkipBack className="size-3.5" />
                </button>
              )}

              <motion.button
                type="button"
                layout
                onClick={togglePlay}
                disabled={!track.src}
                aria-label={isPlaying ? "Pause music" : "Play music"}
                aria-pressed={isPlaying}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                style={{ backgroundColor: accent }}
                className={cn(
                  "focus-visible:ring-ring flex h-9 cursor-pointer items-center justify-center rounded-full text-white shadow-sm transition-[filter] hover:brightness-110 focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
                  isPlaying ? "gap-1.5 px-2.5 sm:gap-2" : "w-9",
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
                      {WAVEFORM_HEIGHTS.slice(0, 10).map((h, i) => (
                        <span
                          key={i}
                          className={cn(
                            "music-waveform-bar block w-[2px] rounded-full bg-white",
                            i >= 6 && "hidden sm:block",
                          )}
                          style={{
                            height: `${h}%`,
                            animationDelay: `${(i % 6) * 0.11}s`,
                          }}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-[11px] font-medium tabular-nums">
                      {formatTime(elapsedSeconds)}
                      {durationSeconds > 0
                        ? ` / ${formatTime(durationSeconds)}`
                        : ""}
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
                  title="Next song"
                  className="border-border bg-background/70 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring flex size-8 cursor-pointer items-center justify-center rounded-full border transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  <SkipForward className="size-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={cyclePlaybackRate}
                aria-label={`Playback speed ${playbackRate}x`}
                title="Cycle playback speed (0.85x / 1x / 1.25x)"
                className="border-border bg-background/70 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring flex h-8 cursor-pointer items-center justify-center rounded-full border px-2 font-mono text-[10px] font-medium tabular-nums transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                {playbackRate}×
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                title={isMuted ? "Unmute" : "Mute"}
                className="border-border bg-background/70 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring flex size-8 cursor-pointer items-center justify-center rounded-full border transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                {isMuted ? (
                  <VolumeX className="size-3.5" />
                ) : (
                  <Volume2 className="size-3.5" />
                )}
              </button>

              <PortfolioSticker name="slider" size={18} className="shrink-0" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function createScrollObserver(
  node: HTMLDivElement,
  setIsScrolledPast: (val: boolean) => void,
) {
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
  return observer;
}
