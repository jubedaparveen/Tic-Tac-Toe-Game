import { useCallback, useRef } from 'react';

export function useSound(enabled) {
  const audioContextRef = useRef(null);

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContextRef.current;
  }, []);

  const playTone = useCallback((frequency, duration, type = 'sine') => {
    if (!enabled) return;

    try {
      const audioContext = getAudioContext();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = type;

      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration);
    } catch { }
  }, [enabled, getAudioContext]);

  const playMove = useCallback(() => {
    playTone(440, 0.1, 'sine');
  }, [playTone]);

  const playWin = useCallback(() => {
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, i) => {
      setTimeout(() => playTone(freq, 0.2, 'sine'), i * 100);
    });
  }, [playTone]);

  const playDraw = useCallback(() => {
    playTone(311.13, 0.3, 'triangle');
    setTimeout(() => playTone(261.63, 0.4, 'triangle'), 150);
  }, [playTone]);

  return { playMove, playWin, playDraw };
}
