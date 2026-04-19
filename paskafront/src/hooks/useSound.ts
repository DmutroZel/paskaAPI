import { useCallback, useRef } from 'react';

export const useSound = (src: string, volume = 0.6) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const play = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(src);
      audioRef.current.volume = volume;
    }
    audioRef.current.currentTime = 0;
    audioRef.current.play().catch(() => {});
  }, [src, volume]);

  return play;
};