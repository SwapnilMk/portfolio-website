import type { MusicTrack } from "@/config/music";
import { NextResponse } from "next/server";
import { existsSync } from "node:fs";
import path from "node:path";

export const dynamic = "force-dynamic";

const ACCENTS = ["#22c55e", "#ef4444", "#6366f1", "#f59e0b", "#06b6d4"];

type SpotifyTokenResponse = {
  access_token?: string;
};

type SpotifyTrackNode = {
  id?: string;
  name?: string;
  preview_url?: string | null;
  external_urls?: { spotify?: string };
  artists?: Array<{ name?: string }>;
  album?: { images?: Array<{ url?: string }> };
};

type SpotifyPlaylistItemsResponse = {
  items?: Array<{
    item?: SpotifyTrackNode | null;
    track?: SpotifyTrackNode | null;
  }>;
};

async function getSpotifyAccessToken(
  clientId: string,
  clientSecret: string,
): Promise<string | null> {
  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString(
    "base64",
  );
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as SpotifyTokenResponse;
  return data.access_token ?? null;
}

function resolveLocalMusicPath(title: string): string | null {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (!slug) return null;
  const filePath = path.join(process.cwd(), "public", "music", `${slug}.mp3`);
  return existsSync(filePath) ? `/music/${slug}.mp3` : null;
}

function mapTrackNode(
  t: SpotifyTrackNode | null | undefined,
  idx: number,
): MusicTrack | null {
  if (!t?.id || !t.name) return null;
  const artist =
    t.artists
      ?.map((a) => a.name)
      .filter(Boolean)
      .join(", ") || "Unknown Artist";
  return {
    id: t.id,
    title: t.name,
    artist,
    coverUrl: t.album?.images?.[0]?.url,
    src: resolveLocalMusicPath(t.name) ?? t.preview_url ?? undefined,
    spotifySearchUrl:
      t.external_urls?.spotify ??
      `https://open.spotify.com/search/${encodeURIComponent(`${t.name} ${artist}`)}`,
    accent: ACCENTS[idx % ACCENTS.length],
  };
}

async function fetchTrackCover(trackId: string): Promise<string | undefined> {
  if (!trackId || trackId.startsWith("embed-")) return undefined;
  try {
    const res = await fetch(
      `https://open.spotify.com/oembed?url=${encodeURIComponent(`https://open.spotify.com/track/${trackId}`)}`,
      {
        next: { revalidate: 86400 },
        signal: AbortSignal.timeout(4000),
      },
    );
    if (!res.ok) return undefined;
    const data = (await res.json()) as { thumbnail_url?: string };
    return data.thumbnail_url;
  } catch {
    return undefined;
  }
}

async function fetchFromEmbed(playlistId: string): Promise<MusicTrack[]> {
  try {
    const res = await fetch(
      `https://open.spotify.com/embed/playlist/${encodeURIComponent(playlistId)}`,
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!res.ok) return [];
    const html = await res.text();
    const match = html.match(
      /<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/,
    );
    if (!match?.[1]) return [];
    const json = JSON.parse(match[1]) as {
      props?: {
        pageProps?: {
          state?: {
            data?: {
              entity?: {
                coverArt?: { sources?: Array<{ url?: string }> };
                trackList?: Array<{
                  uri?: string;
                  title?: string;
                  subtitle?: string;
                  audioPreview?: { url?: string } | null;
                }>;
              };
            };
          };
        };
      };
    };

    const entity = json.props?.pageProps?.state?.data?.entity;
    const fallbackCoverUrl = entity?.coverArt?.sources?.[0]?.url;
    const list = (entity?.trackList ?? []).slice(0, 100);

    const resolved = await Promise.all(
      list.map(async (entry, idx): Promise<MusicTrack | null> => {
        if (!entry.title) return null;
        const trackId = entry.uri?.split(":").pop() ?? `embed-${idx}`;
        const artist = entry.subtitle || "Spotify";
        const trackCover =
          (entry.uri?.startsWith("spotify:track:")
            ? await fetchTrackCover(trackId)
            : undefined) ?? fallbackCoverUrl;
        return {
          id: trackId,
          title: entry.title,
          artist,
          coverUrl: trackCover,
          src:
            resolveLocalMusicPath(entry.title) ??
            entry.audioPreview?.url ??
            undefined,
          spotifySearchUrl: entry.uri?.startsWith("spotify:track:")
            ? `https://open.spotify.com/track/${trackId}`
            : `https://open.spotify.com/playlist/${playlistId}`,
          accent: ACCENTS[idx % ACCENTS.length],
        };
      }),
    );

    return resolved.filter((t): t is MusicTrack => t !== null);
  } catch {
    return [];
  }
}

export async function GET(request: Request) {
  const clientId = process.env.SPOTIFY_CLIENT_ID?.trim();
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET?.trim();
  const url = new URL(request.url);
  const playlistId =
    url.searchParams.get("playlistId")?.trim() ||
    process.env.SPOTIFY_PLAYLIST_ID?.trim();

  if (!playlistId) {
    return NextResponse.json(
      { tracks: [], configured: false },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    if (clientId && clientSecret) {
      const token = await getSpotifyAccessToken(clientId, clientSecret);
      if (token) {
        for (const endpoint of ["items", "tracks"] as const) {
          const res = await fetch(
            `https://api.spotify.com/v1/playlists/${encodeURIComponent(playlistId)}/${endpoint}?limit=100`,
            {
              headers: { Authorization: `Bearer ${token}` },
              next: { revalidate: 3600 },
              signal: AbortSignal.timeout(5000),
            },
          );
          if (res.ok) {
            const payload = (await res.json()) as SpotifyPlaylistItemsResponse;
            const tracks = (payload.items ?? [])
              .map((entry, idx) => mapTrackNode(entry.item ?? entry.track, idx))
              .filter((t): t is MusicTrack => t !== null);
            if (tracks.length > 0) {
              return NextResponse.json(
                { tracks, configured: true, source: `api-${endpoint}` },
                {
                  headers: {
                    "Cache-Control":
                      "public, s-maxage=3600, stale-while-revalidate=86400",
                  },
                },
              );
            }
          }
        }
      }
    }

    const embedTracks = await fetchFromEmbed(playlistId);
    if (embedTracks.length > 0) {
      return NextResponse.json(
        { tracks: embedTracks, configured: true, source: "embed" },
        {
          headers: {
            "Cache-Control":
              "public, s-maxage=3600, stale-while-revalidate=86400",
          },
        },
      );
    }

    return NextResponse.json(
      {
        tracks: [],
        configured: true,
        error: "Could not load Spotify playlist",
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { tracks: [], configured: true, error: "Spotify request failed" },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
