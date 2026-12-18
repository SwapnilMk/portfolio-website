import type { MusicTrack } from "@/config/music";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const DEFAULT_CHORDS: number[][] = [
  [220, 261.63, 329.63, 392.0],
  [174.61, 220, 261.63, 329.63],
  [196.0, 246.94, 293.66, 349.23],
];

const ACCENTS = ["#22c55e", "#ef4444", "#6366f1", "#f59e0b", "#06b6d4"];

type SpotifyTokenResponse = {
  access_token?: string;
};

type SpotifyPlaylistTracksResponse = {
  items?: Array<{
    track?: {
      id?: string;
      name?: string;
      preview_url?: string | null;
      external_urls?: { spotify?: string };
      artists?: Array<{ name?: string }>;
      album?: { images?: Array<{ url?: string }> };
    } | null;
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

export async function GET(request: Request) {
  const clientId = process.env.SPOTIFY_CLIENT_ID?.trim();
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET?.trim();
  const url = new URL(request.url);
  const playlistId =
    url.searchParams.get("playlistId")?.trim() ||
    process.env.SPOTIFY_PLAYLIST_ID?.trim();

  if (!clientId || !clientSecret || !playlistId) {
    return NextResponse.json(
      { tracks: [], configured: false },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const token = await getSpotifyAccessToken(clientId, clientSecret);
    if (!token) {
      return NextResponse.json(
        {
          tracks: [],
          configured: true,
          error: "Failed to authenticate with Spotify",
        },
        { status: 502, headers: { "Cache-Control": "no-store" } },
      );
    }

    const fields =
      "items(track(id,name,preview_url,external_urls,artists(name),album(images)))";
    const tracksRes = await fetch(
      `https://api.spotify.com/v1/playlists/${encodeURIComponent(playlistId)}/tracks?limit=20&fields=${encodeURIComponent(fields)}`,
      {
        headers: { Authorization: `Bearer ${token}` },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!tracksRes.ok) {
      return NextResponse.json(
        {
          tracks: [],
          configured: true,
          error: "Failed to fetch Spotify playlist",
        },
        { status: tracksRes.status, headers: { "Cache-Control": "no-store" } },
      );
    }

    const payload = (await tracksRes.json()) as SpotifyPlaylistTracksResponse;
    const tracks: MusicTrack[] = (payload.items ?? [])
      .map((item, idx): MusicTrack | null => {
        const t = item.track;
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
          src: t.preview_url ?? undefined,
          spotifySearchUrl:
            t.external_urls?.spotify ??
            `https://open.spotify.com/search/${encodeURIComponent(`${t.name} ${artist}`)}`,
          accent: ACCENTS[idx % ACCENTS.length],
          chordFreqs: DEFAULT_CHORDS[idx % DEFAULT_CHORDS.length],
        };
      })
      .filter((t): t is MusicTrack => t !== null);

    return NextResponse.json(
      { tracks, configured: true },
      {
        headers: {
          "Cache-Control":
            "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      },
    );
  } catch {
    return NextResponse.json(
      { tracks: [], configured: true, error: "Spotify API request failed" },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
