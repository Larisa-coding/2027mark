import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { SfxName } from '../types';

const MUTE_KEY = 'mark-new-year-muted';

type SoundApi = {
  muted: boolean;
  toggleMute: () => void;
  play: (name: SfxName) => void;
};

const SoundContext = createContext<SoundApi | null>(null);

const readMuted = (): boolean => {
  try {
    return localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
};

type Stoppable = { stop: () => void };

const tone = (
  ctx: AudioContext,
  master: GainNode,
  freq: number,
  when: number,
  duration: number,
  type: OscillatorType,
  peak: number,
) => {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, when);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(peak, when + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  osc.connect(gain);
  gain.connect(master);
  osc.start(when);
  osc.stop(when + duration + 0.03);
};

const noise = (
  ctx: AudioContext,
  master: GainNode,
  when: number,
  duration: number,
  peak: number,
  frequency: number,
) => {
  const length = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let index = 0; index < length; index += 1) {
    channel[index] = (Math.random() * 2 - 1) * (1 - index / length);
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = frequency;
  const gain = ctx.createGain();
  gain.gain.value = peak;
  source.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  source.start(when);
  source.stop(when + duration);
};

export const SoundProvider = ({ children }: { children: ReactNode }) => {
  const initialMuted = readMuted();
  const mutedRef = useRef(initialMuted);
  const unlockedRef = useRef(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const musicRef = useRef<Stoppable | null>(null);
  const [muted, setMuted] = useState(initialMuted);

  const ensure = useCallback((): AudioContext | null => {
    try {
      if (!ctxRef.current) {
        const ctx = new AudioContext();
        const master = ctx.createGain();
        master.gain.value = mutedRef.current ? 0 : 0.85;
        master.connect(ctx.destination);
        ctxRef.current = ctx;
        masterRef.current = master;
      }
      if (ctxRef.current.state === 'suspended') {
        void ctxRef.current.resume();
      }
      return ctxRef.current;
    } catch {
      return null;
    }
  }, []);

  const stopMusic = useCallback(() => {
    musicRef.current?.stop();
    musicRef.current = null;
  }, []);

  const startMusic = useCallback(() => {
    if (mutedRef.current || musicRef.current) return;
    const ctx = ensure();
    const master = masterRef.current;
    if (!ctx || !master) return;

    let alive = true;
    let timer = 0;
    const nodes: OscillatorNode[] = [];
    const extras: AudioBufferSourceNode[] = [];

    const stop = () => {
      alive = false;
      window.clearTimeout(timer);
      nodes.forEach((node) => {
        try {
          node.stop();
        } catch {
          /* already stopped */
        }
      });
      extras.forEach((node) => {
        try {
          node.stop();
        } catch {
          /* already stopped */
        }
      });
    };

    musicRef.current = { stop };

    const pad = ctx.createGain();
    pad.gain.setValueAtTime(0.0001, ctx.currentTime);
    pad.gain.exponentialRampToValueAtTime(0.035, ctx.currentTime + 1.4);
    pad.connect(master);

    [146.83, 220, 293.66].forEach((freq, index) => {
      const osc = ctx.createOscillator();
      osc.type = index === 1 ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      osc.connect(pad);
      osc.start();
      nodes.push(osc);
    });

    const seconds = 2;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let index = 0; index < data.length; index += 1) {
      const white = Math.random() * 2 - 1;
      last = last * 0.985 + white * 0.015;
      data[index] = last * 4;
    }
    const wind = ctx.createBufferSource();
    wind.buffer = buffer;
    wind.loop = true;
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'lowpass';
    windFilter.frequency.value = 280;
    const windGain = ctx.createGain();
    windGain.gain.value = 0.05;
    wind.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(master);
    wind.start();
    extras.push(wind);

    const phrase = [293.66, 349.23, 440, 392, 349.23, 293.66, 261.63, 293.66, 440, 523.25, 587.33, 523.25, 440, 392, 349.23, 293.66];
    let step = 0;
    let nextAt = ctx.currentTime + 0.4;

    const schedule = () => {
      if (!alive) return;
      try {
        if (nextAt < ctx.currentTime - 0.2) nextAt = ctx.currentTime + 0.05;
        const horizon = ctx.currentTime + 0.55;
        while (nextAt < horizon) {
          const freq = phrase[step % phrase.length] ?? 440;
          tone(ctx, master, freq, nextAt, 0.7, 'triangle', 0.045);
          tone(ctx, master, freq * 2, nextAt, 0.45, 'sine', 0.012);
          step += 1;
          nextAt += step % 8 === 0 ? 0.95 : 0.48;
        }
      } catch {
        alive = false;
        return;
      }
      timer = window.setTimeout(schedule, 180);
    };
    schedule();
  }, [ensure]);

  const play = useCallback(
    (name: SfxName) => {
      try {
      unlockedRef.current = true;
      const ctx = ensure();
      const master = masterRef.current;
      if (!ctx || !master || mutedRef.current) return;
      if (!musicRef.current) startMusic();
      const now = ctx.currentTime;

      if (name === 'bells') {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, index) => {
          tone(ctx, master, freq, now + index * 0.12, 0.85, 'sine', 0.07);
        });
      }

      if (name === 'chest') {
        tone(ctx, master, 110, now, 0.28, 'sine', 0.1);
        tone(ctx, master, 164.81, now + 0.08, 0.32, 'triangle', 0.07);
        noise(ctx, master, now, 0.18, 0.12, 700);
      }

      if (name === 'correct') {
        tone(ctx, master, 523.25, now, 0.16, 'triangle', 0.08);
        tone(ctx, master, 659.25, now + 0.08, 0.16, 'triangle', 0.08);
        tone(ctx, master, 783.99, now + 0.16, 0.28, 'sine', 0.09);
      }

      if (name === 'reward') {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, index) => {
          tone(ctx, master, freq, now + index * 0.09, 0.4, 'triangle', 0.08);
        });
        tone(ctx, master, 1318.5, now + 0.4, 0.35, 'sine', 0.04);
      }

      if (name === 'gift') {
        [392, 493.88, 587.33, 783.99, 987.77].forEach((freq, index) => {
          tone(ctx, master, freq, now + index * 0.13, 0.7, 'sine', 0.07);
        });
        noise(ctx, master, now + 0.05, 0.35, 0.04, 1800);
      }
      } catch {
        /* audio unavailable */
      }
    },
    [ensure, startMusic],
  );

  const toggleMute = useCallback(() => {
    const next = !mutedRef.current;
    mutedRef.current = next;
    unlockedRef.current = true;
    setMuted(next);
    try {
      localStorage.setItem(MUTE_KEY, next ? '1' : '0');
    } catch {
      /* ignore */
    }
    try {
      const ctx = ensure();
      const master = masterRef.current;
      if (ctx && master) master.gain.setValueAtTime(next ? 0 : 0.85, ctx.currentTime);
      if (next) {
        stopMusic();
        return;
      }
      startMusic();
    } catch {
      /* audio unavailable */
    }
  }, [ensure, startMusic, stopMusic]);

  useEffect(() => {
    const handleGesture = (event: Event) => {
      try {
        const target = event.target;
        if (target instanceof Element && target.closest('[data-sound-toggle]')) return;
        unlockedRef.current = true;
        ensure();
        if (!mutedRef.current) startMusic();
      } catch {
        /* audio unavailable */
      }
    };
    window.addEventListener('pointerdown', handleGesture);
    window.addEventListener('keydown', handleGesture);
    return () => {
      window.removeEventListener('pointerdown', handleGesture);
      window.removeEventListener('keydown', handleGesture);
    };
  }, [ensure, startMusic]);

  useEffect(
    () => () => {
      stopMusic();
      void ctxRef.current?.close();
    },
    [stopMusic],
  );

  const api = useMemo<SoundApi>(() => ({ muted, toggleMute, play }), [muted, toggleMute, play]);

  return <SoundContext.Provider value={api}>{children}</SoundContext.Provider>;
};

export const useSound = (): SoundApi => {
  const value = useContext(SoundContext);
  if (!value) throw new Error('SoundProvider is missing');
  return value;
};
