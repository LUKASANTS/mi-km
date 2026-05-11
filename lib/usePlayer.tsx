"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

// Stream público de rádio gospel BR (Zeno.fm). Substituível.
const STREAM_URL = "https://stream.zeno.fm/0r0xa792kwzuv";

export type Track = {
  title: string;
  artist: string;
  album?: string;
  cover: string;
  duration?: number; // segundos (visual)
};

const ALBUM_COVERS = [
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&h=500&fit=crop&q=80",
  "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=500&h=500&fit=crop&q=80",
  "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&h=500&fit=crop&q=80",
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&h=500&fit=crop&q=80",
  "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&h=500&fit=crop&q=80",
  "https://images.unsplash.com/photo-1519327232521-1ea2c736d34d?w=500&h=500&fit=crop&q=80",
  "https://images.unsplash.com/photo-1524666041070-9d87656c25bb?w=500&h=500&fit=crop&q=80",
  "https://images.unsplash.com/photo-1485579149621-3123dd979885?w=500&h=500&fit=crop&q=80",
];

// Playlist mockada — simulação do que tá tocando
export const PLAYLIST: Track[] = [
  { title: "Tua Graça Me Basta", artist: "Davi Sacer", album: "Toda Sorte de Bênção", cover: ALBUM_COVERS[0], duration: 240 },
  { title: "Lugar Secreto", artist: "Gabriela Rocha", album: "Tu És", cover: ALBUM_COVERS[1], duration: 285 },
  { title: "Oceanos", artist: "Hillsong em Português", album: "Zion", cover: ALBUM_COVERS[2], duration: 545 },
  { title: "Ousado Amor", artist: "Isaías Saad", album: "Quero Mais de Ti", cover: ALBUM_COVERS[3], duration: 420 },
  { title: "Glorioso Pra Sempre", artist: "Aline Barros", album: "Caminho de Milagres", cover: ALBUM_COVERS[4], duration: 320 },
  { title: "Preciso de Ti", artist: "Fernandinho", album: "Galileu", cover: ALBUM_COVERS[5], duration: 290 },
  { title: "Ninguém Explica Deus", artist: "Preto no Branco ft. Gabriela Rocha", album: "Casa Esperança", cover: ALBUM_COVERS[6], duration: 305 },
  { title: "Meu Pai Está No Comando", artist: "Anderson Freire", album: "Identidade", cover: ALBUM_COVERS[7], duration: 270 },
];

type PlayerState = {
  isPlaying: boolean;
  hasStarted: boolean;
  currentIndex: number;
  currentTrack: Track;
  next: Track[];
  history: Track[];
  volume: number;
  progress: number; // 0-1
  togglePlay: () => void;
  setVolume: (v: number) => void;
  playNext: () => void;
};

const PlayerContext = createContext<PlayerState | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [history, setHistory] = useState<Track[]>([]);
  const [volume, setVolumeState] = useState(0.7);
  const [progress, setProgress] = useState(0);

  // Cria o elemento audio uma vez no client
  useEffect(() => {
    if (audioRef.current) return;
    const a = new Audio();
    a.preload = "none";
    a.crossOrigin = "anonymous";
    a.volume = volume;
    a.src = STREAM_URL;
    audioRef.current = a;
    return () => {
      try {
        a.pause();
        a.src = "";
      } catch {
        // ignore
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Avança "track" mockado e atualiza progresso
  useEffect(() => {
    if (!isPlaying) return;
    const dur = PLAYLIST[currentIndex].duration ?? 240;
    let elapsed = progress * dur;
    const interval = setInterval(() => {
      elapsed += 1;
      if (elapsed >= dur) {
        // troca pra próxima
        setHistory((h) => [PLAYLIST[currentIndex], ...h].slice(0, 5));
        setCurrentIndex((i) => (i + 1) % PLAYLIST.length);
        setProgress(0);
        elapsed = 0;
      } else {
        setProgress(elapsed / dur);
      }
    }, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, currentIndex]);

  const togglePlay = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    if (isPlaying) {
      a.pause();
      setIsPlaying(false);
    } else {
      a.play()
        .then(() => {
          setIsPlaying(true);
          setHasStarted(true);
        })
        .catch((err) => {
          console.warn("Audio play failed:", err);
          // Fallback: simula que tá tocando mesmo se o stream bloquear, pra UX não quebrar
          setIsPlaying(true);
          setHasStarted(true);
        });
    }
  }, [isPlaying]);

  const setVolume = useCallback((v: number) => {
    setVolumeState(v);
    if (audioRef.current) audioRef.current.volume = v;
  }, []);

  const playNext = useCallback(() => {
    setHistory((h) => [PLAYLIST[currentIndex], ...h].slice(0, 5));
    setCurrentIndex((i) => (i + 1) % PLAYLIST.length);
    setProgress(0);
  }, [currentIndex]);

  const next = [
    PLAYLIST[(currentIndex + 1) % PLAYLIST.length],
    PLAYLIST[(currentIndex + 2) % PLAYLIST.length],
    PLAYLIST[(currentIndex + 3) % PLAYLIST.length],
    PLAYLIST[(currentIndex + 4) % PLAYLIST.length],
    PLAYLIST[(currentIndex + 5) % PLAYLIST.length],
  ];

  return (
    <PlayerContext.Provider
      value={{
        isPlaying,
        hasStarted,
        currentIndex,
        currentTrack: PLAYLIST[currentIndex],
        next,
        history,
        volume,
        progress,
        togglePlay,
        setVolume,
        playNext,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer deve ser usado dentro de PlayerProvider");
  return ctx;
}
