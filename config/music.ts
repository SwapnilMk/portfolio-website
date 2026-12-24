export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  src?: string;
  coverUrl?: string;
  spotifySearchUrl: string;
  accent: string;
}

export const musicTracks: MusicTrack[] = [
  {
    id: "timeless",
    title: "Timeless",
    artist: "The Weeknd & Playboi Carti",
    src: "/music/timeless.mp3",
    coverUrl: "/music/covers/timeless.jpg",
    spotifySearchUrl:
      "https://open.spotify.com/search/Timeless%20The%20Weeknd%20Playboi%20Carti",
    accent: "#ef4444",
  },
  {
    id: "apocalypse",
    title: "Apocalypse",
    artist: "Cigarettes After Sex",
    src: "/music/apocalypse.mp3",
    coverUrl: "/music/covers/apocalypse.jpg",
    spotifySearchUrl:
      "https://open.spotify.com/search/Apocalypse%20Cigarettes%20After%20Sex",
    accent: "#52525b",
  },
  {
    id: "the-night-we-met",
    title: "The Night We Met",
    artist: "Lord Huron",
    src: "/music/the-night-we-met.mp3",
    coverUrl: "/music/covers/the-night-we-met.jpg",
    spotifySearchUrl:
      "https://open.spotify.com/search/The%20Night%20We%20Met%20Lord%20Huron",
    accent: "#0ea5e9",
  },
  {
    id: "the-less-i-know-the-better",
    title: "The Less I Know The Better",
    artist: "Tame Impala",
    src: "/music/the-less-i-know-the-better.mp3",
    coverUrl: "/music/covers/the-less-i-know-the-better.jpg",
    spotifySearchUrl:
      "https://open.spotify.com/search/The%20Less%20I%20Know%20The%20Better%20Tame%20Impala",
    accent: "#a855f7",
  },
  {
    id: "end-of-beginning",
    title: "End of Beginning",
    artist: "Djo",
    src: "/music/end-of-beginning.mp3",
    coverUrl: "/music/covers/end-of-beginning.jpg",
    spotifySearchUrl:
      "https://open.spotify.com/search/End%20of%20Beginning%20Djo",
    accent: "#f97316",
  },
  {
    id: "i-feel-it-coming",
    title: "I Feel It Coming",
    artist: "The Weeknd feat. Daft Punk",
    src: "/music/i-feel-it-coming.mp3",
    coverUrl: "/music/covers/i-feel-it-coming.jpg",
    spotifySearchUrl:
      "https://open.spotify.com/search/I%20Feel%20It%20Coming%20The%20Weeknd",
    accent: "#dc2626",
  },
  {
    id: "get-lucky",
    title: "Get Lucky",
    artist: "Daft Punk feat. Pharrell Williams",
    src: "/music/get-lucky.mp3",
    coverUrl: "/music/covers/get-lucky.jpg",
    spotifySearchUrl:
      "https://open.spotify.com/search/Get%20Lucky%20Daft%20Punk",
    accent: "#eab308",
  },
  {
    id: "golden-hour",
    title: "golden hour",
    artist: "JVKE",
    src: "/music/golden-hour.mp3",
    coverUrl: "/music/covers/golden-hour.jpg",
    spotifySearchUrl: "https://open.spotify.com/search/golden%20hour%20JVKE",
    accent: "#f59e0b",
  },
  {
    id: "all-the-stars",
    title: "All The Stars",
    artist: "Kendrick Lamar & SZA",
    src: "/music/all-the-stars.mp3",
    coverUrl: "/music/covers/all-the-stars.jpg",
    spotifySearchUrl:
      "https://open.spotify.com/search/All%20The%20Stars%20Kendrick%20Lamar",
    accent: "#10b981",
  },
  {
    id: "beanie",
    title: "Beanie",
    artist: "Chezile",
    src: "/music/beanie.mp3",
    coverUrl: "/music/covers/beanie.jpg",
    spotifySearchUrl: "https://open.spotify.com/search/Beanie%20Chezile",
    accent: "#6366f1",
  },
  {
    id: "dracula",
    title: "Dracula",
    artist: "Tame Impala",
    src: "/music/dracula.mp3",
    coverUrl: "/music/covers/dracula.jpg",
    spotifySearchUrl: "https://open.spotify.com/search/Dracula%20Tame%20Impala",
    accent: "#be123c",
  },
  {
    id: "space-song",
    title: "Space Song",
    artist: "Beach House",
    src: "/music/space-song.mp3",
    coverUrl: "/music/covers/space-song.jpg",
    spotifySearchUrl:
      "https://open.spotify.com/search/Space%20Song%20Beach%20House",
    accent: "#8b5cf6",
  },
  {
    id: "starboy",
    title: "Starboy",
    artist: "The Weeknd feat. Daft Punk",
    src: "/music/starboy.mp3",
    coverUrl: "/music/covers/starboy.jpg",
    spotifySearchUrl:
      "https://open.spotify.com/search/Starboy%20The%20Weeknd%20Daft%20Punk",
    accent: "#e11d48",
  },
  {
    id: "blinding-lights",
    title: "Blinding Lights",
    artist: "The Weeknd",
    src: "/music/blinding-lights.mp3",
    coverUrl: "/music/covers/blinding-lights.jpg",
    spotifySearchUrl:
      "https://open.spotify.com/search/Blinding%20Lights%20The%20Weeknd",
    accent: "#ef4444",
  },
  {
    id: "sweater-weather",
    title: "Sweater Weather",
    artist: "The Neighbourhood",
    src: "/music/sweater-weather.mp3",
    coverUrl: "/music/covers/sweater-weather.jpg",
    spotifySearchUrl:
      "https://open.spotify.com/search/Sweater%20Weather%20The%20Neighbourhood",
    accent: "#64748b",
  },
  {
    id: "505",
    title: "505",
    artist: "Arctic Monkeys",
    src: "/music/505.mp3",
    coverUrl: "/music/covers/505.jpg",
    spotifySearchUrl: "https://open.spotify.com/search/505%20Arctic%20Monkeys",
    accent: "#71717a",
  },
  {
    id: "instant-crush",
    title: "Instant Crush",
    artist: "Daft Punk feat. Julian Casablancas",
    src: "/music/instant-crush.mp3",
    coverUrl: "/music/covers/instant-crush.jpg",
    spotifySearchUrl:
      "https://open.spotify.com/search/Instant%20Crush%20Daft%20Punk",
    accent: "#3b82f6",
  },
];
