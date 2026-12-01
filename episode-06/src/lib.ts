// Timing + interpolation helpers. All scene code works in GLOBAL video seconds
// (t = 0 at the first frame of the full episode) so it lines up with the
// narration word timings (narration starts at t = 6 s).
import {PICO_WORDS, AGEN_WORDS, CS_WORDS} from './speech';

export const FPS = 30;
export const W = 1280;
export const H = 720;

export type SceneDef = {id: string; start: number; frames: number};
// Episode 6 frame layout — copied from work/scene-layout.json (220.30 s, 6609 frames).
// The 15-frame gaps between scenes are the 0.5 s narration silences.
export const SCENES: SceneDef[] = [
  {id: 'Intro', start: 0, frames: 180},
  {id: 'Hook', start: 180, frames: 353},
  {id: 'Scene1', start: 548, frames: 796},
  {id: 'Scene2', start: 1359, frames: 730},
  {id: 'Scene3', start: 2104, frames: 1126},
  {id: 'Scene3b', start: 3245, frames: 771},
  {id: 'Scene4', start: 4031, frames: 567},
  {id: 'Scene4b', start: 4612, frames: 573},
  {id: 'Scene5', start: 5200, frames: 618},
  {id: 'Penutup', start: 5833, frames: 416},
  {id: 'Outro', start: 6249, frames: 360},
];
export const TOTAL_FRAMES = 6609;

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const easeInOut = (k: number) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
export const easeOut = (k: number) => 1 - Math.pow(1 - k, 3);
export const easeIn = (k: number) => k * k * k;
// 0 → 1 between t0 and t1 with ease-in-out
export const ramp = (t: number, t0: number, t1: number, ease = easeInOut) => ease(clamp((t - t0) / (t1 - t0)));
// overshooting pop (0 → ~1.15 → 1)
export const pop = (t: number, t0: number, dur = 0.35) => {
  const k = clamp((t - t0) / dur);
  if (k <= 0) return 0;
  const s = 1.70158 * 1.6;
  const x = k - 1;
  return 1 + (s + 1) * x * x * x + s * x * x;
};
export const between = (t: number, a: number, b: number) => t >= a && t < b;

// keyframe track for numbers: [[time, value], ...]
export const track = (t: number, keys: [number, number][], ease = easeInOut): number => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, v0] = keys[i];
    const [t1, v1] = keys[i + 1];
    if (t <= t1) return lerp(v0, v1, ease(clamp((t - t0) / Math.max(1e-6, t1 - t0))));
  }
  return keys[keys.length - 1][1];
};

// Pose keyframes with hold-forward semantics: a key only changes the fields
// it lists; other fields keep the previous key's value. Interpolation happens
// only between consecutive keys.
export type Keys<P> = [number, Partial<P>][];
export function poseTrack<P extends Record<string, number>>(t: number, base: P, keys: Keys<P>, ease = easeInOut): P {
  const snaps: [number, P][] = [];
  let cur: P = {...base};
  for (const [tt, k] of keys) {
    cur = {...cur, ...(k as P)};
    snaps.push([tt, cur]);
  }
  if (snaps.length === 0) return base;
  if (t <= snaps[0][0]) return snaps[0][1];
  for (let i = 0; i < snaps.length - 1; i++) {
    const [t0, a] = snaps[i];
    const [t1, b] = snaps[i + 1];
    if (t <= t1) {
      const k = ease(clamp((t - t0) / Math.max(1e-6, t1 - t0)));
      const out: Record<string, number> = {};
      for (const f of Object.keys(a)) out[f] = lerp(a[f] as number, b[f] as number, k);
      return out as P;
    }
  }
  return snaps[snaps.length - 1][1];
}

// deterministic noise
export const noise = (x: number, seed = 0) => {
  const s = Math.sin(x * 1.7 + seed * 12.9898) * 0.5 + Math.sin(x * 0.63 + seed * 4.1) * 0.35 + Math.sin(x * 2.9 + seed) * 0.15;
  return s;
};

// blink: returns eye openness 0..1
export const blink = (t: number, seed = 0) => {
  const period = 3.1 + (seed % 3) * 0.7;
  const ph = (t + seed * 1.37) % period;
  if (ph < 0.12) return Math.abs(ph - 0.06) / 0.06;
  return 1;
};

const talk = (t: number, words: [number, number][]) => {
  for (const [a, b] of words) {
    if (t >= a - 0.02 && t <= b + 0.02) {
      const k = (t - a) * 11;
      return 0.35 + 0.65 * Math.abs(Math.sin(k * Math.PI * 0.5 + 0.4));
    }
  }
  return 0;
};
export const picoTalk = (t: number) => talk(t, PICO_WORDS);
export const agenTalk = (t: number) => talk(t, AGEN_WORDS);
export const csTalk = (t: number) => talk(t, CS_WORDS);
export const kasirTalk = csTalk; // episode 5 name, kept for the old scene files
export const picoSpeaking = (t: number) => PICO_WORDS.some(([a, b]) => t >= a - 0.2 && t <= b + 0.2);

// Walk cycle phase helpers
export const walkPhase = (t: number, stepsPerSec = 1.9) => t * stepsPerSec * Math.PI;
