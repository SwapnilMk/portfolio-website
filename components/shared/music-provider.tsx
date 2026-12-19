"use client";

import { musicTracks, type MusicTrack } from "@/config/music";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

const emptySubscribe = () => () => {};

function formatMinutesSeconds(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

interface MusicContextValue {
  tracks: MusicTrack[];
  loading: boolean;
  track: MusicTrack | undefined;
  isPlaying: boolean;
  hasStarted: boolean;
  elapsedSeconds: number;
  togglePlay: () => void;
  handleNext: () => void;
  setIsScrolledPast: (val: boolean) => void;
}

const MusicContext = createContext<MusicContextValue | null>(null);

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error("useMusic must be used within a MusicProvider");
  }
  return ctx;
}

export function MusicProvider({ children }: { children: ReactNode }) {
  const [tracks, setTracks] = useState<MusicTrack[]>(musicTracks);
  const [loading, setLoading] = useState(musicTracks.length === 0);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isScrolledPast, setIsScrolledPast] = useState(false);

  const pathname = usePathname();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Primary audio is local /music/*.mp3 tracks; Spotify is used only as a fallback.
    if (musicTracks.length > 0) {
      if (musicTracks.length > 1) {
        const randomIndex = Math.floor(Math.random() * musicTracks.length);
        queueMicrotask(() => {
          setTrackIndex(randomIndex);
        });
      }
      return;
    }

    let active = true;
    const cacheKey = "spotify-playlist-cache-v2";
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
            if (active) {
              setTracks(cachedTracks);
              setLoading(false);
            }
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
        if (!active) return;
        if (data?.tracks?.length) {
          setTracks(data.tracks);
          try {
            sessionStorage.setItem(
              cacheKey,
              JSON.stringify({ tracks: data.tracks, ts: Date.now() }),
            );
          } catch {
            // ignore storage errors
          }
        }
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const track = tracks[trackIndex];

  const togglePlay = useCallback(() => {
    if (!track?.src || !audioRef.current) return;

    if (isPlaying) {
      setIsPlaying(false);
      audioRef.current.pause();
      return;
    }

    if (audioRef.current.getAttribute("src") !== track.src) {
      audioRef.current.src = track.src;
      audioRef.current.currentTime = 0;
      setElapsedSeconds(0);
    }

    audioRef.current
      .play()
      .then(() => {
        setIsPlaying(true);
        setHasStarted(true);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  }, [isPlaying, track]);

  const handleNext = useCallback(() => {
    if (tracks.length === 0) return;
    let nextIdx = 0;
    if (tracks.length > 1) {
      do {
        nextIdx = Math.floor(Math.random() * tracks.length);
      } while (nextIdx === trackIndex);
    }
    const nextTrack = tracks[nextIdx];
    setTrackIndex(nextIdx);
    setElapsedSeconds(0);

    if (isPlaying && nextTrack?.src && audioRef.current) {
      audioRef.current.src = nextTrack.src;
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    } else if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, [isPlaying, trackIndex, tracks]);

  const showFloatingIsland =
    (isPlaying || hasStarted) && (pathname !== "/" || isScrolledPast);

  return (
    <MusicContext.Provider
      value={{
        tracks,
        loading,
        track,
        isPlaying,
        hasStarted,
        elapsedSeconds,
        togglePlay,
        handleNext,
        setIsScrolledPast,
      }}
    >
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
          setIsPlaying(false);
        }}
      />

      {children}

      {mounted &&
        track &&
        createPortal(
          <AnimatePresence>
            {showFloatingIsland && (
              <motion.div
                initial={{ opacity: 0, y: -24, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -24, scale: 0.85 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                className="fixed left-1/2 top-[72px] z-[60] -translate-x-1/2 sm:top-[76px]"
              >
                <motion.button
                  type="button"
                  layout
                  onClick={togglePlay}
                  aria-label={
                    isPlaying
                      ? `Pause ${track.title}`
                      : `Resume ${track.title}`
                  }
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-full bg-black px-3.5 py-2 text-white shadow-xl transition-transform hover:scale-[1.03] active:scale-[0.98]",
                    isPlaying
                      ? "ring-1 ring-white/15"
                      : "ring-2 ring-amber-400 ring-offset-2 ring-offset-background",
                  )}
                >
                  <span
                    className={cn(
                      "relative flex size-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-zinc-400 via-white to-zinc-300 shadow-inner",
                      isPlaying && "animate-vinyl-spin",
                    )}
                  >
                    <span className="size-2 rounded-full bg-black ring-1 ring-zinc-500" />
                  </span>

                  <span className="whitespace-nowrap text-xs font-medium tracking-tight text-white">
                    {isPlaying ? "listen while you read" : "paused"}
                  </span>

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

                  <span className="font-mono text-xs italic tabular-nums text-zinc-400">
                    {formatMinutesSeconds(elapsedSeconds)}
                  </span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </MusicContext.Provider>
  );
}
