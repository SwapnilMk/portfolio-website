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
  { title: "La La Land", kind: "movie", queryHint: "La La Land 2016" },
  {
    title: "Project Hail Mary",
    kind: "movie",
    queryHint: "Project Hail Mary 2026",
  },
  { title: "Obsession", kind: "movie", queryHint: "Obsession" },
  { title: "The Backrooms", kind: "movie", queryHint: "The Backrooms movie" },
  { title: "The Pursuit of Happyness", kind: "movie" },
  { title: "Heart of the Beast", kind: "movie" },
  { title: "12th Fail", kind: "movie" },
  { title: "The Wolf of Wall Street", kind: "movie" },
  { title: "F1 The Movie", kind: "movie", queryHint: "F1 2025" },
  { title: "The Martian", kind: "movie" },
  { title: "Cast Away", kind: "movie" },
  { title: "Life of Pi", kind: "movie" },
  { title: "Ford v Ferrari", kind: "movie" },
  { title: "Who Am I", kind: "movie", queryHint: "Who Am I 2014" },
  {
    title: "The Fifth Estate",
    kind: "movie",
    queryHint: "The Fifth Estate 2013",
  },
  { title: "Hacker", kind: "movie", queryHint: "Hacker 2016" },
  {
    title: "Pirates of Silicon Valley",
    kind: "movie",
    queryHint: "Pirates of Silicon Valley 1999",
  },
  { title: "Sneakers", kind: "movie", queryHint: "Sneakers 1992" },
  {
    title: "The Imitation Game",
    kind: "movie",
    queryHint: "The Imitation Game 2014",
  },
  { title: "Eagle Eye", kind: "movie", queryHint: "Eagle Eye 2008" },
  { title: "The Matrix", kind: "movie", queryHint: "The Matrix 1999" },
  {
    title: "The Matrix Reloaded",
    kind: "movie",
    queryHint: "The Matrix Reloaded 2003",
  },
  {
    title: "The Matrix Revolutions",
    kind: "movie",
    queryHint: "The Matrix Revolutions 2003",
  },
  {
    title: "The Matrix Resurrections",
    kind: "movie",
    queryHint: "The Matrix Resurrections 2021",
  },
  {
    title: "The Girl with the Dragon Tattoo",
    kind: "movie",
    queryHint: "The Girl with the Dragon Tattoo 2011",
  },
  { title: "Tron", kind: "movie", queryHint: "Tron 1982" },
  { title: "Tron: Legacy", kind: "movie", queryHint: "Tron Legacy 2010" },
  { title: "eXistenZ", kind: "movie", queryHint: "eXistenZ 1999" },
  { title: "Ex Machina", kind: "movie", queryHint: "Ex Machina 2014" },
  { title: "Takedown", kind: "movie", queryHint: "Takedown 2000" },
  {
    title: "Die Hard 4.0",
    kind: "movie",
    queryHint: "Live Free or Die Hard 2007",
  },
  { title: "Office Space", kind: "movie", queryHint: "Office Space 1999" },
  { title: "Hackers", kind: "movie", queryHint: "Hackers 1995" },
  { title: "The Net", kind: "movie", queryHint: "The Net 1995" },
  { title: "Blackhat", kind: "movie", queryHint: "Blackhat 2015" },
  { title: "Swordfish", kind: "movie", queryHint: "Swordfish 2001" },
  { title: "Enhanced", kind: "movie", queryHint: "Enhanced 2009" },
  { title: "WarGames", kind: "movie", queryHint: "WarGames 1983" },
  { title: "Anon", kind: "movie", queryHint: "Anon 2018" },
  { title: "Antitrust", kind: "movie", queryHint: "Antitrust 2001" },
  { title: "Tetris", kind: "movie", queryHint: "Tetris 2023" },
  { title: "Jobs", kind: "movie", queryHint: "Jobs 2013" },
  {
    title: "Ready Player One",
    kind: "movie",
    queryHint: "Ready Player One 2018",
  },
  { title: "Source Code", kind: "movie", queryHint: "Source Code 2011" },
];

export const FAVOURITE_SERIES: FavouriteMediaItem[] = [
  { title: "Silicon Valley", kind: "series" },
  { title: "Squid Game", kind: "series" },
  { title: "Mr. Robot", kind: "series" },
  { title: "Halt and Catch Fire", kind: "series" },
  { title: "The Playlist", kind: "series" },
  { title: "Devs", kind: "series" },
  { title: "Betas", kind: "series" },
  { title: "Start-Up", kind: "series", queryHint: "Start-Up 2020" },
  { title: "StartUp (US)", kind: "series", queryHint: "StartUp 2016" },
  { title: "Black Mirror", kind: "series" },
  { title: "How to Sell Drugs Online (Fast)", kind: "series" },
  { title: "The IT Crowd", kind: "series" },
  { title: "Control Z", kind: "series" },
  { title: "The Undeclared War", kind: "series" },
  { title: "Super Pumped: The Battle for Uber", kind: "series" },
  { title: "WeCrashed", kind: "series" },
  { title: "Mythic Quest", kind: "series" },
  {
    title: "The Billion Dollar Code",
    kind: "series",
    queryHint: "The Billion Dollar Code 2021",
  },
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
