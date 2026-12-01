import React from 'react';
import {Character, Pose, aim} from './rig';
import {animate, Stamp, Thought} from './common';
import {Keys, between, clamp, csTalk, picoTalk, pop, track} from './lib';
import {Noodle, PopLabel, Spark} from './props';
import {BigThermo, CalendarCard, Contract, IceGlass, MouthThermo, NoodlePile, Phone, Scooter} from './props6';
import {CSDesk, CSOffice, CalcStage, PicoRoom, Rain, RainYard, Split, calcKey} from './bg6';
import {SIT, STAND, osc, shake, steps} from './scenes6A';

// ── shared: Mbak CS at her standing desk (right half of the split screen)
// typing = windows in which both hands hammer the keyboard; readMon = windows
// in which she turns her head back to the template on the monitor.
export function csPose(t: number, keys: Keys<Pose>, typing: [number, number][], readMon: [number, number][]): Pose {
  let c = animate(t, [[keys[0][0], {x: 960, y: 655, s: 1.1, face: -1, aRs: 0.2, aRe: 0.9, aLs: -0.25, aLe: -0.85, mouth: 0, eye: 0.85, brow: 0}], ...keys], {seed: 11});
  if (typing.some(([a, b]) => between(t, a, b))) c = {...c, aRe: c.aRe + osc(t, 23, 0.12), aLe: c.aLe - osc(t, 19, 0.12), headNod: c.headNod + 2 + osc(t, 11, 1)};
  const rm = Math.max(0, ...readMon.map(([a, b]) => clamp((t - a) / 0.25) * clamp((b - t) / 0.25)));
  if (rm > 0) c = {...c, headTurn: c.headTurn - 0.7 * rm, pupX: c.pupX - rm, pupY: c.pupY + 0.3 * rm};
  return c;
}
export const CSPanel: React.FC<{t: number; c: Pose; lines: string[]; red?: number; typing?: number; sign?: number; itemR?: React.ReactNode}> = ({t, c, lines, red = 0, typing = 0, sign = 0, itemR}) => (
  <g>
    <CSOffice t={t} sign={sign} />
    <Character kind="cs" pose={c} t={t} seed={11} talk={csTalk(t)} itemR={itemR ? () => itemR : undefined} />
    <CSDesk t={t} lines={lines} red={red} typing={typing} />
  </g>
);
const PHONE_EAR: Partial<Pose> = {aRs: 1.25, aRe: 1.95};
const phoneItem = (cracked = false) => () => <g transform="translate(4,-26)"><Phone rot={-10} cracked={cracked} /></g>;

// fever blanket over a seated Pico's lap (world coords)
const Blanket: React.FC<{x: number; y: number; t: number; drop: number}> = ({x, y, t, drop}) => (
  <g transform={`translate(${x},${y + drop * 70}) rotate(${drop * 8})`} opacity={1 - drop * 0.3}>
    <path d={`M-120,-70 Q-60,${-96 + osc(t, 2, 4)} 10,-78 Q80,${-92 + osc(t, 2.3, 4)} 130,-60 L140,0 L-130,0 Z`} fill="#7e57c2" stroke="#4527a0" strokeWidth={4} />
    {[-80, -20, 40, 100].map((xx) => <circle key={xx} cx={xx} cy={-34} r={9} fill="#b39ddb" />)}
  </g>
);

// ───────────────────────── SCENE 2 — klaim pertama 45.3–69.63 s
export const Scene2: React.FC<{t: number}> = ({t}) => {
  const PX = 330;
  let p = animate(t, [
    [45.3, {x: PX, y: 640, s: 1.2, face: 1, ...SIT, ...PHONE_EAR, aLs: -0.5, aLe: -1.4, eye: 0.8, sweat: 0.7, blush: 1, mouth: -0.3, brow: 0.5, lean: -0.04}],
    [47.6, {aLs: -0.5}],
    [47.9, {aLs: -2.4, aLe: -1.4, headTilt: 0.12}],
    [49.0, {aLs: -2.4}],
    [49.3, {aLs: -0.5, aLe: -1.4, headTilt: 0, pupX: 1}],
    [51.0, {eye: 0.8}],
    [51.4, {eye: 1.15, brow: -0.3, mouth: -0.6}],
    [55.0, {eye: 1.15}],
    [55.7, {eye: 1.45, mouth: 1.0}],
    [56.6, {...SIT, x: PX, sq: 0, bob: 0}],
    [56.85, {sq: 0.1, lean: 0.25}],
    [57.15, {...STAND, sq: -0.12, bob: -36, lean: 0, aLs: -2.6, aLe: -0.4, eye: 1.55, brow: -0.7, mouth: 1.2}],
    [57.45, {sq: 0, bob: 0}],
    [59.1, {aLs: -2.6}],
    [59.4, {aLs: -2.3, aLe: -0.3, fingersL: 1}],
    [60.3, {aLs: -2.3}],
    [60.6, {aLs: -0.4, aLe: -1.0, fingersL: 0, eye: 1.2, mouth: -0.6}],
    [62.7, {aLs: -0.4}],
    [63.0, {aLs: -2.5, aLe: -1.2, headTilt: 0.1, brow: -0.5}],
    [64.2, {aLs: -2.5}],
    [64.5, {aLs: -1.3, aLe: -0.6, headTilt: 0, mouth: -0.8}],
    [66.2, {...STAND, x: PX, aLs: -1.3, sq: 0, bob: 0}],
    [67.2, {eye: 1.2}],
    [67.6, {eye: 1.4, mouth: 1.0, brow: -0.6}],
    [68.4, {...STAND, x: PX}],
    [68.8, {...SIT, x: PX, sq: 0.12, aLs: -0.3, aLe: -0.2, headNod: 10, eye: 0.75, mouth: -1, headTilt: -0.15, brow: 0.7}],
    [69.1, {sq: 0}],
  ]);
  // fever shiver while seated + head shake on "nggak bisa disuruh nunggu"
  if (t < 56.6) p = {...p, x: p.x + osc(t, 47, 1.6), aLe: p.aLe + osc(t, 31, 0.05)};
  if (between(t, 64.5, 66.1)) p = {...p, headTurn: p.headTurn + osc(t, 11, 0.6)};
  if (between(t, 57.45, 59.1)) p = {...p, aLs: p.aLs + osc(t, 12, 0.25), bob: p.bob - Math.abs(osc(t, 7, 10))};
  const c = csPose(t, [
    [45.3, {headTilt: 0.05}],
    [49.2, {aRs: 0.2}],
    [50.4, {aRs: 0.2, eye: 0.85}],
    [50.7, {headNod: 4}],
    [60.3, {aRs: 0.2, headNod: 0}],
    [60.55, {headNod: 9}],
    [60.8, {headNod: 0}],
    [61.3, {aRs: 0.2, aRe: 0.9}],
    [61.6, {aRs: 2.3, aRe: 0.2, fingersR: 1, headTurn: -0.4}],
    [62.8, {aRs: 2.3}],
    [63.1, {aRs: 0.2, aRe: 0.9, fingersR: 0, headTurn: 0}],
    [66.2, {aRs: 0.2, mouth: 0}],
    [66.5, {aRs: 2.5, aRe: 0.5, mouth: 0.6, headTilt: 0.12}],
    [69.6, {aRs: 2.5}],
  ], [[45.3, 49.2], [62.9, 66.2]], [[49.6, 51.4], [53.0, 55.4]]);
  const cc = t > 66.5 ? {...c, aRe: c.aRe + osc(t, 9, 0.5)} : c;
  const blanketDrop = clamp((t - 56.8) / 0.4) * (1 - clamp((t - 68.8) / 0.3));
  const day = t > 68.5 ? 30 : 29;
  const red = t > 50.3 ? 1 : 0;
  const lines = t < 50.3 ? ['TEMPLATE #1', 'memproses...', ''] : ['TEMPLATE #1', 'MASA TUNGGU 30 HR', 'KLAIM: DITOLAK'];
  return (
    <g transform={`translate(${shake(t, 50.9, 8)},0)`}>
      <Split t={t}
        left={
          <g>
            <PicoRoom t={t} bx={PX} night={0.3} poster="SEHAT = MAHAL" />
            <Character kind="pico" pose={p} t={t} talk={picoTalk(t)} itemR={phoneItem()}
              headProp={(tx) => (t < 56.9 ? <MouthThermo tx={tx} t={t} /> : null)} />
            <Blanket x={PX} y={640} t={t} drop={blanketDrop} />
            <PopLabel t={t} t0={47.0} t1={49.2} x={330} y={110} text="DEMAM, berobat Rp 500 RIBU" bg="#ff7043" size={24} />
            <Stamp t={t} t0={50.9} x={320} y={300} text="DITOLAK" />
            <PopLabel t={t} t0={57.2} t1={60.3} x={330} y={110} text="KURANG SEHARI?!" bg="#e53935" size={38} />
            <PopLabel t={t} t0={63.0} t1={66.2} x={330} y={110} text="demam nggak bisa disuruh nunggu!" bg="#1b1b1b" color="#ffcc33" size={20} />
          </g>
        }
        right={
          <g>
            <CSPanel t={t} c={cc} lines={lines} red={red} typing={between(t, 45.3, 49.2) || between(t, 62.9, 66.2) ? 1 : 0} sign={between(t, 61.4, 62.9) ? 1 : 0} />
            <PopLabel t={t} t0={49.6} t1={55.8} x={960} y={150} text="MASA TUNGGU 30 HARI" bg="#00796b" size={28} />
            <PopLabel t={t} t0={66.5} t1={69.6} x={960} y={150} text="silakan sakit lagi besok :)" bg="#00796b" size={24} />
          </g>
        } />
      {t > 53.2 ? (
        <g transform={`translate(640,${track(t, [[53.2, 820], [53.6, 230]])}) rotate(${osc(t, 2.2, 3)}) scale(${t > 68.3 ? 1 + pop(t, 68.5) * 0.1 : 1})`}>
          <CalendarCard day={day} circle={clamp((t - 54.9) / 0.6)} s={0.95} label={day === 30 ? 'BESOK' : 'HARI KE'} />
        </g>
      ) : null}
    </g>
  );
};

// ───────────────────────── SCENE 3 — hitung-hitungan + klaim 2 & 3 70.13–107.67 s
const PRESS: [number, number][] = [[72.0, 8], [72.5, 5], [72.9, 12], [73.15, 12], [73.4, 12], [74.1, 7], [74.6, 8], [75.0, 9], [75.8, 14]];
export const Scene3: React.FC<{t: number}> = ({t}) => {
  if (t < 86.8) {
    // part A: giant calculator + noodle pile
    const xKeys: Keys<Pose> = [[70.13, {x: -150, y: 660, s: 1.25, face: 1, mouth: 0.5, aRs: 0.15, aRe: 0.4}], [71.6, {x: 700}]];
    for (const [tp, k] of PRESS) xKeys.push([tp - 0.22, {x: calcKey(k)[0] - 105}]);
    xKeys.push(
      [76.0, {eye: 1, mouth: 0.4}],
      [76.3, {eye: 1.45, mouth: 1.1, sq: -0.08, bob: -30, pupY: -0.8}],
      [76.6, {sq: 0, bob: 0}],
      [78.6, {x: calcKey(14)[0] - 105, face: 1}],
      [79.8, {x: 560, pupY: -0.6}],
      [80.6, {face: 1, eye: 1.2}],
      [80.9, {face: -1, aRs: 2.4, aRe: 0.3, aLs: -2.4, aLe: -0.3, eye: 1.55, mouth: 1.2, brow: -0.6, pupY: -0.6}],
      [82.6, {aRs: 2.4, aLs: -2.4}],
      [82.9, {aRs: 2.3, aRe: 0.4, aLs: -0.4, aLe: -1.0, eye: 1.1, mouth: 0.5, brow: 0, pupY: -0.3, headTilt: 0.12}],
      [86.1, {aRs: 2.3}],
      [86.5, {aRs: 0.3, aRe: 0.3, headTilt: 0}],
    );
    let p = animate(t, xKeys);
    // finger presses: aim the right hand at each key as it is pressed
    let w = 0;
    let key = PRESS[0][1];
    for (const [tp, k] of PRESS) {
      const b = clamp(1 - Math.abs(t - tp) / 0.2);
      if (b > w) {
        w = b;
        key = k;
      }
    }
    if (w > 0) {
      const [kx, ky] = calcKey(key);
      p = {...p, aRs: p.aRs + (aim('pico', p, 'R', kx, ky) - p.aRs) * w, aRe: p.aRe * (1 - w), fingersR: w > 0.4 ? 1 : 0, pupX: w, pupY: (ky - 380) / 200 * w};
    }
    if (between(t, 72.0, 75.9)) p = {...p, bob: p.bob - Math.abs(osc(t, 7.5, 6)), headTilt: p.headTilt + osc(t, 3, 0.06)};
    if (between(t, 80.9, 82.6)) p = {...p, aRs: p.aRs + osc(t, 13, 0.2), aLs: p.aLs - osc(t, 13, 0.2)};
    const fingers = steps(t, [[83.2, 1], [83.6, 2], [84.0, 3], [84.4, 4], [84.8, 5]]);
    if (between(t, 82.9, 86.1)) p = {...p, fingersR: fingers, aRe: p.aRe + osc(t, 15.7, 0.08)};
    const pressing = PRESS.find(([tp]) => Math.abs(t - tp) < 0.1);
    const display = steps(t, [[72.0, 1], [72.5, 2], [72.9, 3], [73.15, 4], [73.4, 5], [74.1, 6], [74.6, 7], [75.0, 8], [75.8, 9]]);
    const DISP = ['0', '1', '15', '150', '1.500', '150.000', '150.000 ×', '1', '12', '1.800.000'];
    const pile = Math.floor(clamp((t - 80.7) / 1.3) * 48);
    return (
      <g>
        <CalcStage t={t} display={DISP[display]} press={pressing ? pressing[1] : -1} />
        <g transform="translate(250,590)"><NoodlePile n={pile} t={t} cols={7} /></g>
        <Character kind="pico" pose={p} t={t} talk={picoTalk(t)} />
        {PRESS.map(([tp, k]) => <Spark key={tp} t={t} t0={tp} x={calcKey(k)[0]} y={calcKey(k)[1]} r={36} />)}
        <PopLabel t={t} t0={76.0} t1={80.6} x={500} y={120} text="Rp 1,8 JUTA / TAHUN" bg="#3f7fd6" size={36} />
        <PopLabel t={t} t0={81.0} t1={86.7} x={250} y={110} text="= 600 BUNGKUS MIE" bg="#fb8c00" size={32} rot={3} />
        <PopLabel t={t} t0={83.4} t1={86.7} x={560} y={200} text="sebulan = 50 bungkus" bg="#43a047" size={26} />
        {between(t, 80.7, 86.7) ? <g transform={`translate(250,${330 - Math.abs(osc(t, 3, 10))}) scale(${pop(t, 82.0) * 1.3})`}><Noodle /></g> : null}
      </g>
    );
  }
  // part B: claims 2 & 3 on the phone
  const PX = 420;
  let p = animate(t, [
    [86.8, {x: PX, y: 650, s: 1.2, face: 1, ...PHONE_EAR, aLs: -1.3, aLe: -1.0, mouth: 0.3, eye: 1.0}],
    [89.0, {aLs: -1.3}],
    [89.3, {aLs: -1.9, aLe: -0.6, headTilt: 0.1}],
    [90.9, {aLs: -1.9}],
    [91.2, {aLs: -0.4, aLe: -0.6, headTilt: 0, pupX: 1}],
    [92.5, {eye: 1.0, mouth: 0.2}],
    [93.0, {eye: 1.35, mouth: 1.0, brow: -0.4}],
    [94.5, {sq: 0, bob: 0, brow: -0.4}],
    [94.75, {sq: -0.1, bob: -34, brow: -0.9, eye: 1.4, aLs: -2.6, aLe: -0.3, mouth: 1.1}],
    [95.05, {sq: 0, bob: 0}],
    [95.6, {aLs: -2.6}],
    [95.9, {aLs: -0.25, aLe: 0.5, headNod: 8, pupY: 0.9, pupX: 0}],
    [97.5, {aLs: -0.25, headNod: 8}],
    [97.9, {aLs: -0.8, aLe: -1.8, headNod: 0, pupY: 0, pupX: 1, brow: -0.6, mouth: -0.7}],
    [99.9, {aLs: -0.8}],
    [100.3, {aLs: -1.6, aLe: 0, fingersL: 1, face: 1, headTurn: -0.5, pupX: -1, brow: 0.2, mouth: 0.3}],
    [102.4, {aLs: -1.6, fingersL: 1}],
    [102.7, {aLs: -0.5, aLe: -1.2, fingersL: 0, headTurn: 0, pupX: 1, eye: 1.3, mouth: 1.0, brow: -0.5}],
    [105.1, {aLs: -0.5, sq: 0, bob: 0}],
    [105.4, {aLs: -2.7, aLe: -0.3, aRs: 2.7, aRe: 0.3, eye: 1.55, mouth: 1.25, brow: -0.8, sweat: 1, bob: -20}],
  ]);
  // the phone falls out of the pocket (96.0–96.5); afterwards he holds it to the ear again
  if (between(t, 96.0, 97.5)) p = {...p, aLe: p.aLe + osc(t, 20, 0.25)};
  if (t > 105.4) p = {...p, aLs: p.aLs + osc(t, 13, 0.3), aRs: p.aRs - osc(t, 13, 0.3), bob: p.bob - Math.abs(osc(t, 6.5, 16)), headTilt: osc(t, 6.5, 0.12)};
  if (between(t, 89.3, 90.9)) p = {...p, aLe: p.aLe + osc(t, 7, 0.15)};
  const c = csPose(t, [
    [86.8, {headTilt: 0.04}],
    [97.7, {aRs: 0.2, aRe: 0.9}],
    [98.0, {aRs: 2.4, aRe: 0.3, fingersR: 1, headTilt: -0.1, brow: 0.5}],
    [99.8, {aRs: 2.4}],
    [100.1, {aRs: 0.2, aRe: 0.9, fingersR: 0, headTilt: 0.04, brow: 0}],
  ], [[86.8, 90.9], [94.6, 97.6], [100.2, 102.4], [105.3, 107.7]], [[91.0, 92.8], [102.5, 104.0]]);
  const lines = t < 97.7
    ? (t < 91.0 ? ['TEMPLATE #2', 'mencari alasan...', ''] : ['TEMPLATE #2', 'KELALAIAN SENDIRI', 'KLAIM: DITOLAK'])
    : t < 100.2 ? ['KAMUS INTERNAL', 'KELALAIAN =', 'jatuh dari saku'] : t < 102.5 ? ['TEMPLATE #3', 'mencari alasan...', ''] : ['TEMPLATE #3', 'LECET ≠ KECELAKAAN', 'KLAIM: DITOLAK'];
  const fallK = clamp((t - 96.0) / 0.45);
  const scooterK = pop(t, 100.2, 0.4);
  return (
    <g transform={`translate(${shake(t, 91.2, 8) + shake(t, 102.6, 8)},0)`}>
      <Split t={t}
        left={
          <g>
            <PicoRoom t={t} bx={null} poster="HP = NYAWA" />
            {scooterK > 0 ? <g transform={`translate(150,640) scale(${scooterK * 0.75})`}><Scooter t={t} scratch={clamp((t - 101.2) / 0.5)} /></g> : null}
            <Character kind="pico" pose={p} t={t} talk={picoTalk(t)} itemR={phoneItem()}
              itemL={() => (between(t, 86.8, 91.2) ? <g transform="translate(0,-20)"><Phone s={1.6} cracked rot={10} /></g> : null)} />
            {between(t, 95.9, 97.6) ? <g transform={`translate(${PX - 40},${track(t, [[96.0, 560], [96.45, 640]])}) rotate(${fallK * 260})`}><Phone s={0.8} cracked={fallK >= 1} /></g> : null}
            <PopLabel t={t} t0={87.9} t1={91.0} x={330} y={110} text="LAYAR RETAK: Rp 2 JUTA" bg="#ff7043" size={26} />
            <Stamp t={t} t0={91.2} x={320} y={300} text="DITOLAK" />
            <PopLabel t={t} t0={94.8} t1={97.6} x={330} y={110} text="jatuh dari SAKU, Mbak!" bg="#1b1b1b" color="#ffcc33" size={26} />
            <PopLabel t={t} t0={100.4} t1={102.5} x={330} y={110} text="MOTOR LECET" bg="#43a047" size={30} />
            <Stamp t={t} t0={102.6} x={320} y={300} text="DITOLAK" />
            <PopLabel t={t} t0={105.4} t1={107.7} x={330} y={110} text="APA YANG BISA DIKLAIM?!" bg="#e53935" size={26} />
          </g>
        }
        right={
          <g>
            <CSPanel t={t} c={c} lines={lines} red={(t > 91.0 && t < 97.7) || t > 102.5 ? 1 : 0} typing={1} />
            <PopLabel t={t} t0={91.3} t1={94.4} x={960} y={150} text="kelalaian sendiri" bg="#00796b" size={30} />
            <PopLabel t={t} t0={98.0} t1={99.9} x={960} y={150} text="itu definisinya, Pak" bg="#00796b" size={28} />
            <PopLabel t={t} t0={102.8} t1={105.3} x={960} y={150} text="lecet ≠ kecelakaan" bg="#00796b" size={30} />
          </g>
        } />
    </g>
  );
};

// ───────────────────────── SCENE 3.5 — sakit tepat waktu 108.17–133.87 s
export const Scene3b: React.FC<{t: number}> = ({t}) => {
  if (t < 113.2) {
    // plan it: smug thinking, then fist pump on "Gua atur!"
    let p = animate(t, [
      [108.17, {x: 520, y: 660, s: 1.3, face: 1, aRs: 0.45, aRe: 2.45, aLs: -0.4, aLe: -1.3, pupX: 0.6, pupY: -0.8, headTilt: -0.12, mouth: 0.6, brow: 0.3}],
      [109.5, {x: 620, face: 1}],
      [109.8, {face: -1}],
      [111.0, {x: 560, mouth: 0.8}],
      [111.6, {aRs: 0.45, sq: 0, bob: 0}],
      [111.9, {aRs: 2.8, aRe: 0.3, sq: -0.1, bob: -34, headTilt: 0, pupY: 0, pupX: 0, mouth: 0.95, brow: -0.4}],
      [112.2, {sq: 0, bob: 0}],
    ]);
    if (t > 112.2) p = {...p, aRs: p.aRs + osc(t, 14, 0.12), bob: p.bob - Math.abs(osc(t, 8, 8))};
    return (
      <g>
        <PicoRoom t={t} bx={1060} poster="RENCANA = MATANG" />
        <Character kind="pico" pose={p} t={t} talk={picoTalk(t)} />
        <Thought t={t} t0={108.4} t1={111.7} x={930} y={210} tailX={-170} tailY={110}>
          <g transform="translate(0,4) scale(0.6)"><CalendarCard day={30} circle={clamp((t - 109.6) / 0.6)} /></g>
        </Thought>
        <PopLabel t={t} t0={111.8} t1={113.2} x={900} y={150} text="GUA ATUR!" bg="#3f7fd6" size={40} />
      </g>
    );
  }
  if (t < 116.0) {
    // montage: rain (113.2–114.0) → ice drink (114.0–114.9) → all-nighter (114.9–116.0)
    const nightBeat = t > 114.9;
    let p = animate(t, [
      [113.2, {x: 600, y: 660, s: 1.3, face: 1, aRs: 2.3, aRe: 0.3, aLs: -2.3, aLe: -0.3, pupY: -1, mouth: 0.8, headTilt: -0.1}],
      [113.9, {aRs: 2.3, aLs: -2.3, headTilt: -0.1}],
      [114.15, {aRs: 0.5, aRe: 2.2, aLs: -0.4, aLe: -1.2, pupY: -0.4, headTilt: -0.25, mouth: 0.3}],
      [114.85, {aRs: 0.5, aRe: 2.2, aLs: -0.4}],
      [115.05, {aRs: 2.1, aRe: 1.9, aLs: -2.1, aLe: -1.9, eye: 1.6, pupY: 0, headTilt: 0, mouth: 0.6, sweat: 0.5}],
    ]);
    if (t < 113.9) p = {...p, aRs: p.aRs + osc(t, 9, 0.15), aLs: p.aLs - osc(t, 9, 0.15), headTurn: osc(t, 5, 0.3)};
    if (between(t, 114.15, 114.85)) p = {...p, headNod: p.headNod + osc(t, 14, 3)};
    if (nightBeat) p = {...p, headTilt: osc(t, 9, 0.08), bob: -Math.abs(osc(t, 5, 6))};
    return (
      <g>
        {nightBeat ? <PicoRoom t={t * 12} bx={1060} night={1} /> : <RainYard t={t} />}
        <Character kind="pico" pose={p} t={t} talk={picoTalk(t)}
          itemR={() => (between(t, 113.95, 114.9) ? <g transform="translate(0,-10)"><IceGlass t={t} /></g> : null)} />
        {nightBeat ? null : <Rain t={t} />}
        <PopLabel t={t} t0={113.3} t1={114.0} x={300} y={140} text="KEHUJANAN ✓" bg="#3f7fd6" size={36} />
        <PopLabel t={t} t0={114.1} t1={114.9} x={980} y={140} text="MINUM ES ✓" bg="#26c6da" size={36} />
        <PopLabel t={t} t0={115.0} t1={116.0} x={300} y={140} text="BEGADANG ✓" bg="#5e35b1" size={36} />
      </g>
    );
  }
  if (t < 119.3) {
    // one sneeze ... thermometer says 36,5 — perfectly healthy
    let p = animate(t, [
      [116.0, {x: 560, y: 660, s: 1.3, face: 1, aRs: 0.3, aRe: 0.4, aLs: -0.3, aLe: -0.4, headNod: -6, headTilt: -0.15, eye: 0.6, mouth: 1.0}],
      [116.15, {headNod: 12, headTilt: 0.1, sq: 0.1, eye: 0.1, mouth: 0.3, lean: 0.12}],
      [116.4, {headNod: 0, headTilt: 0, sq: 0, lean: 0, eye: 1.0, mouth: 0.2}],
      [116.6, {eye: 1.5, mouth: 1.2, brow: -0.6, aRs: 1.1, aRe: 1.0, aLs: -1.1, aLe: -1.0, pupX: 1}],
      [117.6, {aRs: 1.1, aLs: -1.1}],
      [117.9, {aRs: 0.8, aRe: 2.0, aLs: -0.8, aLe: -2.0, brow: 0.7, mouth: -0.7, eye: 1.2, pupX: 0, headTilt: 0.14}],
    ]);
    if (t > 117.9) p = {...p, headTilt: p.headTilt + osc(t, 4, 0.1), bob: p.bob - Math.abs(osc(t, 4, 6))};
    return (
      <g>
        <PicoRoom t={t} bx={1060} />
        <Character kind="pico" pose={p} t={t} talk={picoTalk(t)} />
        <PopLabel t={t} t0={116.05} t1={116.5} x={420} y={250} text="HACHI!" bg="#ffffff" color="#1b1b1b" size={30} />
        <BigThermo t={t} t0={116.4} x={900} y={360} temp="36,5°" level={0.42} />
        <PopLabel t={t} t0={117.8} t1={119.3} x={560} y={110} text="kok malah SEHAT?!" bg="#e53935" size={34} />
      </g>
    );
  }
  // day 30: smug sick Pico calls; rejected again
  const PX = 380;
  let p = animate(t, [
    [119.3, {x: PX, y: 650, s: 1.2, face: 1, ...PHONE_EAR, aLs: -0.4, aLe: -1.0, sweat: 0.7, blush: 1, mouth: 0.85, eye: 0.85, brow: 0.3, headTilt: -0.1}],
    [121.4, {aLs: -0.4, sq: 0, bob: 0}],
    [121.7, {aLs: -2.8, aLe: -0.3, sq: -0.08, bob: -28, mouth: 0.95}],
    [122.0, {sq: 0, bob: 0}],
    [123.0, {aLs: -2.8}],
    [123.4, {aLs: -0.4, aLe: -1.0, eye: 0.85, mouth: 0.85}],
    [124.4, {eye: 1.4, mouth: 1.0, brow: -0.5}],
    [126.3, {sq: 0, bob: 0}],
    [126.55, {sq: -0.12, bob: -40, aLs: -2.7, aLe: -0.3, eye: 1.55, mouth: 1.25, brow: -0.9}],
    [126.85, {sq: 0, bob: 0}],
    [127.8, {aLs: -2.7}],
    [128.1, {aLs: -1.5, aLe: 0, fingersL: 1, headTilt: 0.1}],
    [129.6, {aLs: -1.5}],
    [129.9, {aLs: -0.6, aLe: -2.2, fingersL: 0, pupY: -0.8, headTilt: -0.15, eye: 1.0, mouth: 0.2, brow: 0.4}],
    [130.4, {aLs: -0.6}],
    [130.7, {aLs: -1.9, aLe: -0.8, eye: 1.5, mouth: 1.1, pupY: 0, headTilt: 0.12, brow: -0.7}],
    [131.5, {eye: 1.3}],
    [132.0, {eye: 1.0, mouth: -0.4, headNod: 6, brow: 0.4}],
  ]);
  if (between(t, 119.3, 121.4)) p = {...p, bob: p.bob - Math.abs(osc(t, 7, 7)), headTilt: p.headTilt + osc(t, 3.5, 0.08)};
  if (between(t, 126.85, 127.8)) p = {...p, aLs: p.aLs + osc(t, 13, 0.3), bob: p.bob - Math.abs(osc(t, 7, 10))};
  if (between(t, 128.1, 129.6)) p = {...p, aLs: aim('pico', p, 'L', 700, 330), aLe: 0};
  const c = csPose(t, [
    [119.3, {headTilt: 0.04}],
    [131.4, {aRs: 0.2, aRe: 0.9}],
    [131.75, {aRs: 1.6, aRe: 1.2, headTilt: 0.1, mouth: 0.3}],
    [133.9, {aRs: 1.6}],
  ], [[119.3, 123.2], [126.4, 131.3]], [[123.4, 125.2]]);
  const cc = t > 131.75 ? {...c, aRe: c.aRe + osc(t, 3, 0.1)} : c;
  return (
    <g transform={`translate(${shake(t, 123.6, 8)},0)`}>
      <Split t={t}
        left={
          <g>
            <PicoRoom t={t} bx={null} poster="HARI KE-30 = MENANG" />
            <g transform={`translate(140,170) rotate(${osc(t, 2, 3)}) scale(0.7)`}><CalendarCard day={30} circle={1} /></g>
            <Character kind="pico" pose={p} t={t} talk={picoTalk(t)} itemR={phoneItem()} />
            <PopLabel t={t} t0={120.0} t1={123.2} x={380} y={110} text="HARI KE-30 ✓ DEMAM ✓" bg="#43a047" size={26} />
            <Stamp t={t} t0={123.6} x={320} y={300} text="DITOLAK" />
            <PopLabel t={t} t0={126.6} t1={129.6} x={330} y={110} text="HUJAN?!" bg="#e53935" size={40} />
            <PopLabel t={t} t0={130.6} t1={131.6} x={330} y={110} text="…karena DISURUH?!" bg="#1b1b1b" color="#ffcc33" size={28} />
          </g>
        }
        right={
          <g>
            <CSPanel t={t} c={cc} lines={t < 123.4 ? ['TEMPLATE #4', 'mencari alasan...', ''] : ['TEMPLATE #4', 'PENYEBAB: HUJAN', 'TIDAK TERMASUK']}
              red={t > 123.4 ? 1 : 0} typing={1} itemR={t > 131.6 ? <g transform="translate(0,-30)"><Contract s={0.9} /></g> : undefined} />
            <PopLabel t={t} t0={123.6} t1={126.4} x={960} y={150} text="sakit karena hujan ✗" bg="#00796b" size={28} />
            <PopLabel t={t} t0={131.8} t1={133.9} x={960} y={150} text="baca HALAMAN 47" bg="#00796b" size={32} />
          </g>
        } />
    </g>
  );
};
