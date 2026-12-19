import "server-only";

export interface FavouriteMediaItem {
  title: string;
  kind: "movie" | "series";
  queryHint?: string;
}

export interface ResolvedFavouriteMedia extends FavouriteMediaItem {
  posterUrl: string | null;
  searchUrl: string;
}

export const FAVOURITE_MOVIES: FavouriteMediaItem[] = [
  { title: "The Social Network", kind: "movie" },
  { title: "Interstellar", kind: "movie" },
  { title: "BlackBerry", kind: "movie", queryHint: "BlackBerry 2023" },
  { title: "The Pursuit of Happyness", kind: "movie" },
  { title: "Heart of the Beast", kind: "movie" },
  { title: "12th Fail", kind: "movie" },
  { title: "The Wolf of Wall Street", kind: "movie" },
  { title: "F1 The Movie", kind: "movie", queryHint: "F1 2025" },
  { title: "The Martian", kind: "movie" },
  { title: "Cast Away", kind: "movie" },
  { title: "Life of Pi", kind: "movie" },
  { title: "Ford v Ferrari", kind: "movie" },
  { title: "Tumbbad", kind: "movie" },
  { title: "Taare Zameen Par", kind: "movie" },
  { title: "Bramayugam", kind: "movie" },
];

export const FAVOURITE_SERIES: FavouriteMediaItem[] = [
  { title: "Silicon Valley", kind: "series" },
  { title: "Squid Game", kind: "series" },
];

async function fetchImdbSuggestionPoster(
  query: string,
  kind: "movie" | "series",
): Promise<string | null> {
  try {
    const res = await fetch(
      `https://v3.sg.media-imdb.com/suggestion/x/${encodeURIComponent(query)}.json`,
      { next: { revalidate: 86400 } },
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      d?: Array<{
        qid?: string;
        i?: { imageUrl?: string };
      }>;
    };

    const items = data.d ?? [];
    const targetQid = kind === "series" ? "tvSeries" : "movie";
    const exactKindHit = items.find(
      (item) => item.qid === targetQid && item.i?.imageUrl,
    );
    const anyHit = items.find((item) => item.i?.imageUrl);
    const rawUrl = exactKindHit?.i?.imageUrl ?? anyHit?.i?.imageUrl;
    if (!rawUrl) return null;

    return rawUrl.replace("._V1_.jpg", "._V1_UX600_.jpg");
  } catch {
    return null;
  }
}

async function fetchTvmazePoster(title: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(title)}`,
      { next: { revalidate: 86400 } },
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      image?: { medium?: string; original?: string };
    };
    return data.image?.original ?? data.image?.medium ?? null;
  } catch {
    return null;
  }
}

async function resolveMediaPoster(
  item: FavouriteMediaItem,
): Promise<ResolvedFavouriteMedia> {
  let posterUrl: string | null = null;

  if (item.kind === "series") {
    posterUrl = await fetchTvmazePoster(item.title);
  }

  if (!posterUrl) {
    posterUrl = await fetchImdbSuggestionPoster(
      item.queryHint ?? item.title,
      item.kind,
    );
  }

  return {
    ...item,
    posterUrl,
    searchUrl: `https://www.google.com/search?q=${encodeURIComponent(item.title)}`,
  };
}

export async function getFavouriteMedia(): Promise<{
  movies: ResolvedFavouriteMedia[];
  series: ResolvedFavouriteMedia[];
}> {
  const [movies, series] = await Promise.all([
    Promise.all(FAVOURITE_MOVIES.map(resolveMediaPoster)),
    Promise.all(FAVOURITE_SERIES.map(resolveMediaPoster)),
  ]);

  return { movies, series };
}
