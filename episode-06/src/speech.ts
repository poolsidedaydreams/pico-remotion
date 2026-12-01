// Mouth timing for episode 6. Word TIMES come from Whisper (narasi-ep06-timings.json,
// narration time + 6 s = video time); the Whisper TEXT is never shown on screen.
// Speaker per word is decided by the dialogue-line ranges below (video seconds,
// taken from the script-corrected subtitle file work/pico-ep06-subs.json).
import data from './data/timings.json';

const OFFSET = 6;
type Spk = 'pico' | 'agen' | 'cs';

// non-Pico lines; every word outside these ranges is Pico
const LINES: [number, number, Spk][] = [
  [18.2, 25.9, 'agen'],
  [29.2, 30.1, 'agen'],
  [31.9, 34.29, 'agen'],
  [37.9, 42.2, 'agen'],
  [49.2, 55.8, 'cs'],
  [60.3, 62.75, 'cs'],
  [66.2, 69.3, 'cs'],
  [91.03, 94.4, 'cs'],
  [97.8, 99.9, 'cs'],
  [102.5, 105.2, 'cs'],
  [123.3, 126.38, 'cs'],
  [131.45, 133.9, 'cs'],
  [157.55, 160.1, 'cs'],
  [162.45, 164.9, 'cs'],
  [167.4, 170.03, 'cs'],
  [176.3, 182.9, 'agen'],
  [187.0, 193.8, 'agen'],
];

const words = (data as {words: {word: string; start: number; end: number}[]}).words.map(
  (w) => [w.start + OFFSET, w.end + OFFSET] as [number, number],
);
const who = (a: number, b: number): Spk => {
  const mid = (a + b) / 2;
  const l = LINES.find(([s, e]) => mid >= s && mid <= e);
  return l ? l[2] : 'pico';
};

export const PICO_WORDS: [number, number][] = words.filter(([a, b]) => who(a, b) === 'pico');
export const AGEN_WORDS: [number, number][] = words.filter(([a, b]) => who(a, b) === 'agen');
export const CS_WORDS: [number, number][] = words.filter(([a, b]) => who(a, b) === 'cs');
export const KASIR_WORDS = CS_WORDS;
