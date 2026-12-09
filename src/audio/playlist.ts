export type Tune = {
  id: string;
  name: string;
  bpm: number;
  lead: OscillatorType;
  bass: number;
  melody: Array<{ freq: number; beats: number }>;
};

const rest = (beats: number): { freq: number; beats: number } => ({ freq: 0, beats });
const note = (freq: number, beats: number): { freq: number; beats: number } => ({ freq, beats });

/**
 * Original winter lines written for this quest. No recordings, no quoted songs.
 * Иней is a slow C-major music box. Каток is a fast G-major skate.
 * Ёлка walks down A minor. Сани is an F-major waltz.
 */
export const TUNES: Tune[] = [
  {
    id: 'frost',
    name: 'Иней',
    bpm: 64,
    lead: 'sine',
    bass: 130.81,
    melody: [
      note(659.25, 1.5),
      note(587.33, 0.5),
      note(523.25, 1),
      note(392, 2),
      note(440, 1),
      note(523.25, 1),
      note(587.33, 2),
      rest(1),
      note(392, 1),
      note(659.25, 1),
      note(587.33, 1),
      note(493.88, 1),
      note(523.25, 3),
    ],
  },
  {
    id: 'rink',
    name: 'Каток',
    bpm: 132,
    lead: 'triangle',
    bass: 196,
    melody: [
      note(587.33, 0.5),
      note(493.88, 0.5),
      note(392, 0.5),
      note(440, 0.5),
      note(493.88, 0.5),
      note(587.33, 0.5),
      note(783.99, 1),
      note(739.99, 0.5),
      note(659.25, 0.5),
      note(587.33, 0.5),
      note(493.88, 0.5),
      note(440, 1),
      note(392, 1),
    ],
  },
  {
    id: 'spruce',
    name: 'Ёлка',
    bpm: 88,
    lead: 'sine',
    bass: 110,
    melody: [
      note(440, 1),
      note(523.25, 1),
      note(587.33, 1),
      note(659.25, 1),
      note(783.99, 1.5),
      note(659.25, 0.5),
      note(587.33, 1),
      note(523.25, 1),
      note(440, 1),
      note(392, 1),
      note(440, 1),
      note(349.23, 2),
    ],
  },
  {
    id: 'sleigh',
    name: 'Сани',
    bpm: 104,
    lead: 'triangle',
    bass: 174.61,
    melody: [
      note(440, 1),
      note(523.25, 1),
      note(698.46, 1),
      note(659.25, 1),
      note(587.33, 1),
      note(523.25, 1),
      note(466.16, 1),
      note(440, 1),
      note(392, 1),
      note(349.23, 1),
      note(440, 1),
      note(523.25, 2),
    ],
  },
];

type Playing = { stop: () => void };

const strike = (
  ctx: AudioContext,
  bus: GainNode,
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
  gain.gain.exponentialRampToValueAtTime(peak, when + Math.min(0.04, duration * 0.35));
  gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  osc.connect(gain);
  gain.connect(bus);
  osc.start(when);
  osc.stop(when + duration + 0.05);
};

export const startTune = (ctx: AudioContext, destination: GainNode, tune: Tune): Playing => {
  let alive = true;
  let timer = 0;
  const bus = ctx.createGain();
  bus.gain.value = 1;
  bus.connect(destination);

  const drone = ctx.createOscillator();
  const droneGain = ctx.createGain();
  drone.type = 'sine';
  drone.frequency.value = tune.bass;
  droneGain.gain.setValueAtTime(0.0001, ctx.currentTime);
  droneGain.gain.exponentialRampToValueAtTime(0.02, ctx.currentTime + 0.8);
  drone.connect(droneGain);
  droneGain.connect(bus);
  drone.start();

  const beat = 60 / tune.bpm;
  let step = 0;
  let nextAt = ctx.currentTime + 0.08;

  const schedule = () => {
    if (!alive) return;
    try {
      if (nextAt < ctx.currentTime - 0.2) nextAt = ctx.currentTime + 0.05;
      const horizon = ctx.currentTime + 0.7;
      while (nextAt < horizon) {
        const event = tune.melody[step % tune.melody.length];
        const duration = Math.max(0.08, (event?.beats ?? 1) * beat * 0.86);
        if (event && event.freq > 0) {
          strike(ctx, bus, event.freq, nextAt, duration, tune.lead, tune.lead === 'sine' ? 0.05 : 0.035);
          if (tune.id === 'spruce') strike(ctx, bus, event.freq * 2, nextAt, duration * 0.7, 'sine', 0.012);
          if (tune.id === 'sleigh' && step % 3 === 0) {
            strike(ctx, bus, tune.bass * 2, nextAt, beat * 0.4, 'triangle', 0.02);
          }
        }
        nextAt += (event?.beats ?? 1) * beat;
        step += 1;
      }
    } catch {
      alive = false;
      return;
    }
    timer = window.setTimeout(schedule, 180);
  };
  schedule();

  return {
    stop: () => {
      alive = false;
      window.clearTimeout(timer);
      try {
        drone.stop();
      } catch {
        /* already stopped */
      }
      bus.disconnect();
    },
  };
};
