"use client";

import { musicTracks, type MusicTrack } from "@/config/music";
import { cn } from "@/lib/utils";
import { Pause, Play, SkipForward } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";

const emptySubscribe = () => () => {};
const WAVEFORM_HEIGHTS = [
  35, 65, 90, 45, 75, 55, 95, 40, 80, 60, 100, 50, 70, 35, 85, 55, 90, 45, 65,
  40,
];

function formatMinutesSeconds(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function MusicPlayer() {
  const [tracks, setTracks] = useState<MusicTrack[]>(musicTracks);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isScrolledPast, setIsScrolledPast] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    let active = true;
    const cacheKey = "spotify-playlist-cache";
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached) as {
          tracks?: MusicTrack[];
          ts?: number;
        };
        if (
          parsed.tracks?.length &&
          typeof parsed.ts === "number" &&
          Date.now() - parsed.ts < 10 * 60 * 1000
        ) {
          const cachedTracks = parsed.tracks;
          queueMicrotask(() => {
            if (active) setTracks(cachedTracks);
          });
          return () => {
            active = false;
          };
        }
      }
    } catch {
      // ignore storage errors
    }

    fetch("/api/spotify-playlist")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { tracks?: MusicTrack[] } | null) => {
        if (!active || !data?.tracks?.length) return;
        setTracks(data.tracks);
        try {
          sessionStorage.setItem(
            cacheKey,
            JSON.stringify({ tracks: data.tracks, ts: Date.now() }),
          );
        } catch {
          // ignore storage errors
        }
      })
      .catch(() => {
        // keep default tracks
      });
    return () => {
      active = false;
    };
  }, []);

  const cardRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const track = tracks[trackIndex] ?? tracks[0];

  const stopSynth = useCallback(() => {
    if (synthTimerRef.current !== null) {
      window.clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
    if (gainRef.current && audioCtxRef.current) {
      try {
        gainRef.current.gain.setTargetAtTime(
          0.0001,
          audioCtxRef.current.currentTime,
          0.15,
        );
      } catch {
        // ignore audio context errors
      }
    }
  }, []);

  const startSynth = useCallback(
    (freqs: number[]) => {
      stopSynth();
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }

      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.04;
      masterGain.connect(ctx.destination);
      gainRef.current = masterGain;

      const playChord = () => {
        if (!audioCtxRef.current || !gainRef.current) return;
        const now = ctx.currentTime;
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const noteGain = ctx.createGain();
          osc.type = idx % 2 === 0 ? "sine" : "triangle";
          osc.frequency.setValueAtTime(freq, now);

          noteGain.gain.setValueAtTime(0.0001, now);
          noteGain.gain.exponentialRampToValueAtTime(
            0.22 / freqs.length,
            now + 0.35,
          );
          noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

          osc.connect(noteGain);
          noteGain.connect(masterGain);
          osc.start(now);
          osc.stop(now + 2.7);
        });
      };

      playChord();
      synthTimerRef.current = window.setInterval(playChord, 2800);
    },
    [stopSynth],
  );

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying]);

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
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      stopSynth();
      audio?.pause();
    };
  }, [stopSynth]);

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      audioRef.current?.pause();
      stopSynth();
      return;
    }

    setIsPlaying(true);
    setHasStarted(true);
    if (track.src && audioRef.current) {
      if (audioRef.current.getAttribute("src") !== track.src) {
        audioRef.current.src = track.src;
        audioRef.current.currentTime = 0;
        setElapsedSeconds(0);
      }
      audioRef.current.play().catch(() => {
        startSynth(track.chordFreqs);
      });
    } else {
      startSynth(track.chordFreqs);
    }
  };

  const handleNext = () => {
    const nextIdx = (trackIndex + 1) % tracks.length;
    const nextTrack = tracks[nextIdx];
    setTrackIndex(nextIdx);
    setElapsedSeconds(0);

    if (isPlaying) {
      if (nextTrack.src && audioRef.current) {
        stopSynth();
        audioRef.current.src = nextTrack.src;
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {
          startSynth(nextTrack.chordFreqs);
        });
      } else {
        audioRef.current?.pause();
        startSynth(nextTrack.chordFreqs);
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={() => {
          if (audioRef.current) {
            setElapsedSeconds(Math.floor(audioRef.current.currentTime));
          }
        }}
        onEnded={handleNext}
        onError={() => {
          if (isPlaying) {
            startSynth(track.chordFreqs);
          }
        }}
      />

      {/* Inline Hero Vinyl Player */}
      <div ref={cardRef} className="w-full pt-2">
        <div className="border-border bg-card/60 relative overflow-hidden rounded-[18px] border p-3 backdrop-blur-md">
          <div className="flex items-center gap-3">
            {/* Vinyl + Tonearm */}
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause music" : "Play music"}
              className="focus-visible:ring-ring relative flex h-[78px] w-[96px] shrink-0 cursor-pointer items-center justify-start rounded-xl pl-1 transition-transform hover:scale-[1.02] focus-visible:ring-2 focus-visible:outline-none"
            >
              <div
                className={cn(
                  "relative flex size-[70px] items-center justify-center rounded-full bg-zinc-950 shadow-md ring-1 ring-black/20 dark:ring-white/15",
                  isPlaying && "animate-vinyl-spin",
                )}
                style={{
                  backgroundImage:
                    "repeating-radial-gradient(circle at center, #09090b 0px, #09090b 3px, #27272a 4px, #09090b 5px)",
                }}
              >
                <div
                  className="relative flex size-6 items-center justify-center overflow-hidden rounded-full border border-black/40 shadow-inner"
                  style={{ backgroundColor: track.accent }}
                >
                  {track.coverUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={track.coverUrl}
                      alt=""
                      className="size-full object-cover"
                    />
                  ) : null}
                  <span className="absolute size-1.5 rounded-full bg-zinc-950" />
                </div>
              </div>

              {/* Tonearm */}
              <div
                className={cn(
                  "pointer-events-none absolute top-2 right-2 origin-top-right transition-transform duration-500 ease-out",
                  isPlaying ? "rotate-[24deg]" : "rotate-0",
                )}
              >
                <div className="size-3 rounded-full bg-zinc-400 ring-1 ring-black/20 dark:bg-zinc-500" />
                <div className="mx-auto -mt-1 h-9 w-0.5 bg-zinc-400 dark:bg-zinc-500" />
                <div className="mx-auto size-2 rounded-full bg-[#22c55e] shadow-sm" />
              </div>
            </button>

            {/* Track Info */}
            <div className="min-w-0 flex-1">
              <p className="text-muted-foreground flex items-center gap-1.5 text-[10px] font-medium">
                <span className="bg-muted-foreground/60 size-1.5 rounded-full" />
                Favorite
              </p>
              <a
                href={track.spotifySearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground mt-0.5 block truncate text-sm font-semibold hover:underline"
              >
                {track.title}
              </a>
              <p className="text-muted-foreground truncate text-xs">
                {track.artist}
              </p>
            </div>

            {/* Expanding Green Pill Controls */}
            <div className="flex shrink-0 items-center gap-2">
              <motion.button
                type="button"
                layout
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause music" : "Play music"}
                aria-pressed={isPlaying}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className={cn(
                  "focus-visible:ring-ring flex h-10 cursor-pointer items-center justify-center rounded-full bg-[#22c55e] text-white shadow-sm transition-colors hover:bg-[#16a34a] focus-visible:ring-2 focus-visible:outline-none",
                  isPlaying ? "gap-2.5 px-3" : "w-10",
                )}
              >
                {isPlaying ? (
                  <>
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-white/40">
                      <Pause className="size-3 fill-current" />
                    </span>
                    <div
                      className="music-waveform flex h-5 items-center gap-[2px]"
                      data-paused={!isPlaying}
                      aria-hidden="true"
                    >
                      {WAVEFORM_HEIGHTS.map((h, i) => (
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
                    <span className="font-mono text-xs font-medium tabular-nums">
                      {elapsedSeconds}s
                    </span>
                  </>
                ) : (
                  <Play className="size-4 translate-x-0.5 fill-current" />
                )}
              </motion.button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next song"
                className="border-border bg-background/70 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring flex size-9 cursor-pointer items-center justify-center rounded-full border transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                <SkipForward className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Apple Dynamic Island Floating Pill when scrolled past hero */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isScrolledPast && (isPlaying || hasStarted) && (
              <motion.div
                initial={{ opacity: 0, y: -24, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -24, scale: 0.85 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                className="fixed top-[72px] left-1/2 z-[60] -translate-x-1/2 sm:top-[76px]"
              >
                <motion.button
                  type="button"
                  layout
                  onClick={togglePlay}
                  aria-label={
                    isPlaying ? `Pause ${track.title}` : `Resume ${track.title}`
                  }
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-full bg-black px-3.5 py-2 text-white shadow-xl transition-transform hover:scale-[1.03] active:scale-[0.98]",
                    isPlaying
                      ? "ring-1 ring-white/15"
                      : "ring-offset-background ring-2 ring-amber-400 ring-offset-2",
                  )}
                >
                  {/* Spinning Silver CD Disc */}
                  <span
                    className={cn(
                      "relative flex size-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-zinc-400 via-white to-zinc-300 shadow-inner",
                      isPlaying && "animate-vinyl-spin",
                    )}
                  >
                    <span className="size-2 rounded-full bg-black ring-1 ring-zinc-500" />
                  </span>

                  <span className="text-xs font-medium tracking-tight whitespace-nowrap text-white">
                    {isPlaying ? "listen while you read" : "paused"}
                  </span>

                  {/* Amber Equalizer Bars (only when playing) */}
                  {isPlaying && (
                    <span
                      className="music-waveform flex h-3.5 items-center gap-[2px]"
                      data-paused={!isPlaying}
                      aria-hidden="true"
                    >
                      {[55, 100, 70, 45].map((h, i) => (
                        <span
                          key={i}
                          className="music-waveform-bar block w-[2px] rounded-full bg-amber-400"
                          style={{
                            height: `${h}%`,
                            animationDelay: `${i * 0.14}s`,
                          }}
                        />
                      ))}
                    </span>
                  )}

                  <span className="font-mono text-xs text-zinc-400 italic tabular-nums">
                    {formatMinutesSeconds(elapsedSeconds)}
                  </span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
