import { create } from "zustand";

export interface Track {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  audioUrl: string;
  glowColor?: string;
}

interface MusicStore {
  currentTrack: Track | null;
  isPlaying: boolean;
  progress: number;
  volume: number;
  accentColor: string;
  setTrack: (track: Track) => void;
  togglePlay: () => void;
  setProgress: (n: number) => void;
  setVolume: (n: number) => void;
  setAccentColor: (color: string) => void;
}

export const useMusicStore = create<MusicStore>()((set) => ({
  currentTrack: null,
  isPlaying: false,
  progress: 0,
  volume: 0.8,
  accentColor: "#00d4ff",
  setTrack: (track) => set({ currentTrack: track, isPlaying: true, progress: 0 }),
  togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
  setProgress: (n) => set({ progress: n }),
  setVolume: (n) => set({ volume: n }),
  setAccentColor: (color) => set({ accentColor: color }),
}));
