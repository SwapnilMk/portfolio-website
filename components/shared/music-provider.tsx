"use client";

import { Artwork, artworkColors } from "@/components/islandcn/artwork";
import {
  PlayerBackGlyph,
  PlayerForwardGlyph,
  PlayerPauseGlyph,
  PlayerPlayGlyph,
} from "@/components/islandcn/glyphs";
import { IslandRoundButton } from "@/components/islandcn/island-button";
import {
  ExpandedBottom,
  ExpandedSide,
} from "@/components/islandcn/island-layout";
import {
  Caption,
  CompactText,
  TitleStack,
} from "@/components/islandcn/island-text";
import { LevelMeter } from "@/components/islandcn/level-meter";
import { LinearProgress } from "@/components/islandcn/linear-progress";
import { islandInk, islandRow } from "@/components/islandcn/theme";
import { useActivity, useLatest } from "@/components/islandcn/use-activity";
import { musicTracks, type MusicTrack } from "@/config/music";
import { Island, IslandProvider } from "@/lib/island";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

function formatMinutesSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

interface MusicContextValue {
  tracks: MusicTrack[];
  loading: boolean;
  track: MusicTrack | undefined;
  isPlaying: boolean;
  hasStarted: boolean;
  elapsedSeconds: number;
  durationSeconds: number;
  togglePlay: () => void;
  handleNext: () => void;
  handlePrev: () => void;
  seekTo: (seconds: number) => void;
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

/**
 * Reads live playback timestamps directly from MusicContext so the Dynamic
 * Island activity does not call `island.update()` on every 1s tick.
 */
function IslandPlaybackScrubber({ accent }: { accent: string }) {
  const { elapsedSeconds, durationSeconds, seekTo } = useMusic();
  const progress =
    durationSeconds > 0
      ? Math.min(1, Math.max(0, elapsedSeconds / durationSeconds))
      : 0;

  return (
    <div style={{ display: "grid", gap: 3 }}>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Seek audio position"
        aria-valuemin={0}
        aria-valuemax={Math.max(1, durationSeconds)}
        aria-valuenow={elapsedSeconds}
        onClick={(e) => {
          e.stopPropagation();
          if (durationSeconds <= 0) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const ratio = Math.min(
            1,
            Math.max(0, (e.clientX - rect.left) / rect.width),
          );
          seekTo(Math.round(ratio * durationSeconds));
        }}
        onPointerDown={(e) => e.stopPropagation()}
        style={{
          cursor: durationSeconds > 0 ? "pointer" : "default",
          padding: "2px 0",
        }}
      >
        <LinearProgress
          value={progress}
          color={accent}
          track={islandInk.track}
          height={4}
          ends="square"
          glide={400}
        />
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Caption>{formatMinutesSeconds(elapsedSeconds)}</Caption>
        <Caption>
          {durationSeconds > 0
            ? `-${formatMinutesSeconds(Math.max(0, durationSeconds - elapsedSeconds))}`
            : "--:--"}
        </Caption>
      </div>
    </div>
  );
}

function MusicDynamicIslandActivity({
  track,
  isPlaying,
  onTogglePlay,
  onNext,
  onPrev,
  hasMultipleTracks,
}: {
  track: MusicTrack;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  hasMultipleTracks: boolean;
}) {
  const toggleRef = useLatest(onTogglePlay);
  const nextRef = useLatest(onNext);
  const prevRef = useLatest(onPrev);

  const seed = `${track.id}-${track.title}`;
  const accent = track.accent || artworkColors(seed).accent;
  const compactLabel = isPlaying ? "Listening" : "Paused";
  const statusLabel = isPlaying ? "listen while you read" : "paused";

  useActivity(
    () => ({
      id: "now-playing",
      priority: 10,
      compact: {
        leading: (
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              minWidth: 0,
            }}
          >
            <Artwork seed={seed} src={track.coverUrl} size={22} />
            <CompactText
              style={{
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: "-0.01em",
              }}
            >
              {compactLabel}
            </CompactText>
          </span>
        ),
        trailing: (
          <LevelMeter bars={4} color={accent} active={isPlaying} height={14} />
        ),
      },
      minimal: <Artwork seed={seed} src={track.coverUrl} size={22} />,
      expanded: {
        leading: (
          <ExpandedSide line={islandRow.stackLine}>
            <Artwork seed={seed} src={track.coverUrl} size={48} />
          </ExpandedSide>
        ),
        center: (
          <TitleStack
            title={track.title}
            subtitle={`${track.artist} · ${statusLabel}`}
          />
        ),
        trailing: (
          <ExpandedSide align="end" line={islandRow.stackLine}>
            <LevelMeter
              bars={4}
              color={accent}
              active={isPlaying}
              height={16}
            />
          </ExpandedSide>
        ),
        bottom: (
          <ExpandedBottom reach="inset" gap={6} style={{ paddingBottom: 2 }}>
            <IslandPlaybackScrubber accent={accent} />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
              }}
            >
              <IslandRoundButton
                label="Previous track"
                size={36}
                disabled={!hasMultipleTracks}
                onPress={() => prevRef.current()}
              >
                <PlayerBackGlyph size={16} />
              </IslandRoundButton>

              <IslandRoundButton
                label={isPlaying ? "Pause music" : "Play music"}
                size={38}
                color={accent}
                iconColor="#000000"
                onPress={() => toggleRef.current()}
              >
                {isPlaying ? (
                  <PlayerPauseGlyph size={16} />
                ) : (
                  <PlayerPlayGlyph size={16} />
                )}
              </IslandRoundButton>

              <IslandRoundButton
                label="Next track"
                size={36}
                disabled={!hasMultipleTracks}
                onPress={() => nextRef.current()}
              >
                <PlayerForwardGlyph size={16} />
              </IslandRoundButton>
            </div>
          </ExpandedBottom>
        ),
      },
    }),
    [
      seed,
      track.title,
      track.artist,
      track.coverUrl,
      accent,
      isPlaying,
      compactLabel,
      statusLabel,
      hasMultipleTracks,
    ],
  );

  return null;
}

export function MusicProvider({ children }: { children: ReactNode }) {
  const [tracks, setTracks] = useState<MusicTrack[]>(musicTracks);
  const [loading, setLoading] = useState(musicTracks.length === 0);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [durationSeconds, setDurationSeconds] = useState(0);
  const [isScrolledPast, setIsScrolledPast] = useState(false);

  const pathname = usePathname();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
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

  const playIndex = useCallback(
    (nextIdx: number) => {
      const nextTrack = tracks[nextIdx];
      setTrackIndex(nextIdx);
      setElapsedSeconds(0);
      setDurationSeconds(0);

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
    },
    [isPlaying, tracks],
  );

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
    const nextIdx = tracks.length > 1 ? (trackIndex + 1) % tracks.length : 0;
    playIndex(nextIdx);
  }, [playIndex, trackIndex, tracks.length]);

  const handlePrev = useCallback(() => {
    if (tracks.length === 0) return;
    const prevIdx =
      tracks.length > 1
        ? (trackIndex - 1 + tracks.length) % tracks.length
        : 0;
    playIndex(prevIdx);
  }, [playIndex, trackIndex, tracks.length]);

  const seekTo = useCallback((seconds: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = Math.max(0, seconds);
    setElapsedSeconds(Math.max(0, Math.floor(seconds)));
  }, []);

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
        durationSeconds,
        togglePlay,
        handleNext,
        handlePrev,
        seekTo,
        setIsScrolledPast,
      }}
    >
      <audio
        ref={audioRef}
        preload="none"
        onLoadedMetadata={() => {
          if (audioRef.current && Number.isFinite(audioRef.current.duration)) {
            setDurationSeconds(Math.floor(audioRef.current.duration));
          }
        }}
        onDurationChange={() => {
          if (audioRef.current && Number.isFinite(audioRef.current.duration)) {
            setDurationSeconds(Math.floor(audioRef.current.duration));
          }
        }}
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

      <IslandProvider>
        {children}
        {showFloatingIsland && track && (
          <>
            <Island
              placement="viewport"
              label="Now playing"
              style={{ top: 72, zIndex: 60 }}
            />
            <MusicDynamicIslandActivity
              track={track}
              isPlaying={isPlaying}
              onTogglePlay={togglePlay}
              onNext={handleNext}
              onPrev={handlePrev}
              hasMultipleTracks={tracks.length > 1}
            />
          </>
        )}
      </IslandProvider>
    </MusicContext.Provider>
  );
}
