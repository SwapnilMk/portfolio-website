export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  src?: string;
  coverUrl?: string;
  spotifySearchUrl: string;
  accent: string;
}

export const musicTracks: MusicTrack[] = [];
