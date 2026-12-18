export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  /** Place matching MP3s in public/music/ (e.g. dracula.mp3). Falls back to ambient synth if missing. */
  src?: string;
  coverUrl?: string;
  spotifySearchUrl: string;
  accent: string;
  chordFreqs: number[];
}

export const musicTracks: MusicTrack[] = [
  {
    id: "dracula",
    title: "Dracula",
    artist: "Tame Impala",
    src: "/music/dracula.mp3",
    spotifySearchUrl: "https://open.spotify.com/search/Dracula%20Tame%20Impala",
    accent: "#22c55e",
    chordFreqs: [220, 261.63, 329.63, 392.0],
  },
  {
    id: "timeless",
    title: "Timeless",
    artist: "The Weeknd feat. Playboi Carti",
    src: "/music/timeless.mp3",
    spotifySearchUrl:
      "https://open.spotify.com/search/Timeless%20The%20Weeknd%20Playboi%20Carti",
    accent: "#ef4444",
    chordFreqs: [174.61, 220, 261.63, 329.63],
  },
  {
    id: "apocalypse",
    title: "Apocalypse",
    artist: "Cigarettes After Sex",
    src: "/music/apocalypse.mp3",
    spotifySearchUrl:
      "https://open.spotify.com/search/Apocalypse%20Cigarettes%20After%20Sex",
    accent: "#6366f1",
    chordFreqs: [196.0, 246.94, 293.66, 349.23],
  },
];
