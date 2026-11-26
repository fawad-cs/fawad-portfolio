import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

/**
 * Optional UI sounds. OFF by default; turned on only by the visitor (choice saved in localStorage).
 * Sounds are synthesised with the Web Audio API — no audio files to download.
 * The AudioContext is created only after the visitor enables sound (a user gesture),
 * so browsers never block it and nothing plays automatically.
 */

const STORAGE_KEY = 'fawad:sound';
const SoundContext = createContext(null);

function readStoredPreference() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'on';
  } catch {
    return false;
  }
}

/** Short, soft envelopes. Frequencies in Hz, durations in seconds. */
const SOUNDS = {
  click: { type: 'sine', from: 880, to: 660, duration: 0.07, volume: 0.05 },
  hover: { type: 'sine', from: 1320, to: 1320, duration: 0.04, volume: 0.015 },
  open: { type: 'triangle', from: 220, to: 440, duration: 0.25, volume: 0.04 },
  close: { type: 'triangle', from: 440, to: 220, duration: 0.22, volume: 0.04 },
  whoosh: { type: 'sine', from: 160, to: 520, duration: 0.45, volume: 0.03 },
};

export function SoundProvider({ children }) {
  const [enabled, setEnabled] = useState(readStoredPreference);
  const ctxRef = useRef(null);

  const getAudioContext = useCallback(() => {
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === 'suspended') ctxRef.current.resume();
    return ctxRef.current;
  }, []);

  const play = useCallback(
    (name = 'click') => {
      if (!enabled) return;
      const spec = SOUNDS[name];
      const ctx = getAudioContext();
      if (!spec || !ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = spec.type;
      osc.frequency.setValueAtTime(spec.from, now);
      osc.frequency.exponentialRampToValueAtTime(spec.to, now + spec.duration);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(spec.volume, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + spec.duration);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + spec.duration + 0.02);
    },
    [enabled, getAudioContext],
  );

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off');
      } catch {
        /* storage unavailable — keep the in-memory choice */
      }
      if (next) getAudioContext(); // created inside the click handler = allowed by browsers
      return next;
    });
  }, [getAudioContext]);

  useEffect(
    () => () => {
      ctxRef.current?.close?.();
    },
    [],
  );

  const value = useMemo(() => ({ enabled, toggle, play }), [enabled, toggle, play]);
  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error('useSound must be used inside <SoundProvider>');
  return ctx;
}
