import React from 'react';
import {Character, Pose} from './rig';
import {animate, Heart} from './common';
import {between, clamp, picoTalk, kasirTalk, pop, track, ramp} from './lib';
import {Basket, Book, Bottle, FONT, HangingReceipt, Noodle, PopLabel, Spark} from './props';
import {Counter, MinimarketInside, Room, TitleBG} from './bg';

const osc = (t: number, f: number, a: number) => Math.sin(t * f) * a;
const win = (t: number, a: number, b: number, fade = 0.2) => clamp((t - a) / fade) * clamp((b - t) / fade);

// ───────────────────────── INTRO 0–6 s
export const Intro: React.FC<{t: number}> = ({t}) => {
  let p = animate(t, [
    [0, {x: -160, y: 660, s: 1.3, face: 1, mouth: 0.6}],
    [2.3, {x: 640}],
    [2.5, {aRs: 0.12, aRe: 0.15}],
    [2.8, {aRs: 2.6, aRe: 0.5, headTilt: 0.12, mouth: 0.9}],
    [4.3, {aRs: 2.6, aRe: 0.5}],
    [4.6, {aRs: 0.4, aRe: 0.3, headTilt: 0, aLs: -0.5, aLe: -1.2}],
    [4.75, {eye: 1, mouth: 0.6, sq: 0}],
    [4.9, {eye: 1.5, mouth: 1.2, sq: -0.12, brow: -0.6, bob: -40}],
    [5.2, {sq: 0.06, bob: 0}],
    [5.5, {sq: 0}],
  ]);
  if (between(t, 2.8, 4.3)) p = {...p, aRe: p.aRe + osc(t, 9.3, 0.45), lean: p.lean + osc(t, 2.1, 0.05)};
  const titleK = pop(t, 0.6, 0.5);
  const subK = pop(t, 1.4, 0.5);
  return (
    <g>
      <TitleBG t={t} />
      <g transform={`translate(640,120) scale(${titleK}) rotate(${osc(t, 2, 2)})`}>
        <text x={0} y={0} fontFamily={FONT} fontWeight={900} fontSize={84} textAnchor="middle" fill="#1b1b1b" stroke="#fff" strokeWidth={10} paintOrder="stroke">PICO CEK STRUK</text>
      </g>
      <g transform={`translate(640,200) scale(${subK})`}>
        <rect x={-330} y={-40} width={660} height={60} rx={14} fill="#e53935" />
        <text x={0} y={2} fontFamily={FONT} fontWeight={900} fontSize={38} textAnchor="middle" fill="#fff">KAGET LIHAT PAJAK 11%!</text>
      </g>
      <g transform={`translate(1120,60) scale(${pop(t, 2.2)})`}>
        <rect x={-90} y={-26} width={180} height={52} rx={26} fill="#1b1b1b" />
        <text x={0} y={11} fontFamily={FONT} fontWeight={900} fontSize={28} textAnchor="middle" fill="#ffcc33">EPISODE 5</text>
      </g>
      <Character kind="pico" pose={p} t={t} talk={0}
        itemL={(a, d, f) => (t > 4.5 ? <g transform="translate(0,6)"><HangingReceipt t={t} len={track(t, [[4.5, 30], [5.6, 120]])} w={46} /></g> : null)} />
      <PopLabel t={t} t0={4.9} x={830} y={330} text="11%?!" size={48} />
    </g>
  );
};

// ───────────────────────── HOOK 6–22 s
export const Hook: React.FC<{t: number}> = ({t}) => {
  let p = animate(t, [
    [6, {x: 560, y: 680, s: 1.45, face: 1, aRs: 0.95, aRe: 0.85, aLs: -0.35, aLe: -0.5, pupY: 0.8, pupX: 0.6, mouth: 0.7, headTilt: 0.1}],
    [9.6, {headTilt: -0.05}],
    [10.3, {pupY: 1, headNod: 7, headTilt: -0.12, mouth: 0.2}],
    [12.7, {pupY: 1, eye: 1, mouth: 0.1, brow: 0}],
    [12.95, {eye: 1.5, mouth: 1.3, brow: -0.7, sq: -0.14, bob: -38, headNod: -4, pupY: 0.3}],
    [13.25, {sq: 0.08, bob: 0}],
    [13.6, {sq: 0, eye: 1.35}],
    [14.0, {aLs: -0.35, aLe: -0.5}],
    [14.4, {aLs: 1.45, aLe: 0.25, lean: 0.08, pupX: 1, pupY: 0.9}],
    [15.9, {aLs: 1.45}],
    [16.4, {aLs: -0.8, aLe: -1.7, lean: 0, headTurn: 0, pupX: 0, pupY: 0, headTilt: 0.1, eye: 1.25, brow: -0.4}],
    [19.0, {aLs: -0.9, aLe: -1.8}],
    [19.8, {aLs: -0.2, aLe: -0.3, headNod: 10, headTilt: -0.15, mouth: -1, brow: -0.8, sweat: 1, eye: 0.95, lean: -0.05, pupY: 0.8}],
    [22, {}],
  ]);
  if (between(t, 6, 9.7)) p = {...p, bob: p.bob - Math.abs(Math.sin(t * 4.2)) * 7, headTilt: p.headTilt + osc(t, 4.2, 0.06)};
  if (between(t, 10.3, 12.8)) p = {...p, pupX: Math.sin(t * 3) * 0.8};
  if (between(t, 16.4, 19.0)) p = {...p, aLe: p.aLe + osc(t, 7, 0.18), headTilt: p.headTilt + osc(t, 3.5, 0.08)};
  const len = track(t, [[6, 210], [19.5, 230], [21.8, 520]]);
  return (
    <g>
      <Room t={t} beanbag />
      <Character kind="pico" pose={p} t={t} talk={picoTalk(t)}
        itemR={(a, d) => (
          <g transform="translate(-4,4)">
            <HangingReceipt t={t} len={Math.min(len, d - 4)} floor={Math.max(0, len - d + 4)} w={62} highlight={between(t, 14.2, 19.5) ? 9 : -1} />
          </g>
        )} />
      <g transform="translate(250,440)">
        {t > 8.4 ? <g transform={`scale(${pop(t, 8.4)}) rotate(${osc(t, 3, 6)})`}><Noodle s={1.6} /></g> : null}
      </g>
      <PopLabel t={t} t0={8.6} t1={12.8} x={250} y={540} text="Rp 3.000" bg="#43a047" size={38} />
      <PopLabel t={t} t0={14.3} t1={21.6} x={880} y={200} text="PAJAK 11%" size={50} />
      <PopLabel t={t} t0={18.2} t1={21.6} x={880} y={310} text="Rp 330?!" size={44} bg="#ff7043" rot={5} />
      <Spark t={t} t0={12.95} x={560} y={250} r={70} />
      <PopLabel t={t} t0={20.2} t1={21.9} x={300} y={140} text="…dan itu baru awalnya" bg="#1b1b1b" color="#ffcc33" size={30} rot={0} />
    </g>
  );
};

// ───────────────────────── SCENE 1 — belanja 22–46.3 s
export const Scene1: React.FC<{t: number}> = ({t}) => {
  // item count in basket
  const items = t < 25.7 ? 0 : t < 27.4 ? 1 : t < 30.9 ? 2 : 3;
  const basketOnCounter = t >= 31.9;
  let p = animate(t, [
    [22.0, {x: -140, y: 670, s: 1.15, face: 1, aRs: 0.15, aRe: 0.6, mouth: 0.6}],
    [24.5, {x: 400}],
    [24.7, {aLs: -0.12, aLe: -0.15, pupY: 0, headTilt: 0}],
    [25.1, {aLs: 2.7, aLe: 0.2, pupY: -1, headTilt: -0.15, pupX: -0.4}],
    [25.5, {aLs: 2.7}],
    [25.8, {aLs: 0.6, aLe: 0.5, pupY: 0.5, headTilt: 0.05}],
    [26.0, {x: 400}],
    [26.8, {x: 600, aLs: -0.12, aLe: -0.15}],
    [27.0, {aLs: 2.2, aLe: 0.3, pupY: -0.5, pupX: -0.5}],
    [27.35, {aLs: 2.2}],
    [27.6, {aLs: -0.12, aLe: -0.15, pupY: 0, pupX: 0}],
    [27.8, {x: 600}],
    [28.6, {x: 790}],
    [28.8, {aLs: 1.6, aLe: 0.3}],
    [29.2, {aLs: 1.6}],
    [29.5, {aLs: 1.75, aLe: 0.55, headTilt: -0.18, eye: 0.62, mouth: 0.9, headTurn: 0.4}],
    [30.8, {aLs: 1.75, headTilt: -0.12}],
    [31.0, {aLs: -0.12, aLe: -0.15, headTilt: 0, eye: 1, headTurn: 0}],
    [31.1, {x: 790}],
    [31.75, {x: 880, aRs: 0.15}],
    [31.9, {aRs: 1.2, aRe: 0.3}],
    [32.1, {aRs: 0.1, aRe: 0.2, aLs: -0.6, aLe: -1.4}],
    [32.8, {aLs: -0.12, aLe: -0.15, mouth: 0.5}],
    [35.9, {eye: 1, mouth: 0.3, bob: 0, sq: 0}],
    [36.05, {eye: 1.55, mouth: 1.3, sq: -0.15, bob: -45, brow: -0.6, aLs: -1.2, aLe: -1.2, aRs: 1.0, aRe: 1.0}],
    [36.35, {bob: 0, sq: 0.08}],
    [36.7, {sq: 0}],
    [37.2, {aRs: 2.3, aRe: 0.5, fingersR: 3, aLs: -0.3, aLe: -0.4}],
    [39.1, {aRs: 2.3}],
    [39.4, {aRs: 0.2, aRe: 0.2, fingersR: 0, eye: 1.6, mouth: 1.4}],
    [41.0, {eye: 1.2, mouth: -0.8, brow: -0.7}],
    [42.3, {aRs: 0.2}],
    [42.8, {aRs: 1.4, aRe: 0.2}],
    [43.2, {aRs: 0.5, aRe: 0.4, face: 1}],
    [43.6, {face: -1, x: 880, headNod: 6, pupY: 0.6}],
    [46.3, {x: 300}],
  ]);
  if (between(t, 37.2, 39.1)) p = {...p, aRs: p.aRs + osc(t, 14, 0.07), bob: p.bob - Math.abs(osc(t, 9, 5))};
  if (between(t, 31.76, 32.7)) p = {...p, aLe: p.aLe + osc(t, 9, 0.2)};

  // kasir
  const scanning = between(t, 32.2, 33.5);
  let k = animate(t, [
    [22, {x: 1065, y: 590, s: 1.25, face: -1, aRs: 0.3, aRe: 0.6, aLs: -0.3, aLe: -0.6, mouth: 0.6}],
    [31.6, {pupX: 0.6, headTurn: 0.3}],
    [32.0, {aRs: 1.3, aRe: 0.4}],
    [33.5, {aRs: 1.3}],
    [33.7, {aRs: 0.3, aRe: 0.6, headTilt: 0.1}],
    [41.6, {aRs: 0.3}],
    [42.1, {aRs: 1.5, aRe: 0.1, lean: 0.12}],
    [43.0, {aRs: 1.5, lean: 0.12}],
    [43.4, {aRs: 2.6, aRe: 0.3, lean: 0, mouth: 0.9}],
  ], {seed: 3});
  if (scanning) k = {...k, aRs: k.aRs + osc(t, 13, 0.35), headNod: k.headNod + osc(t, 13, 2)};
  if (t > 43.4) k = {...k, aRe: k.aRe + osc(t, 9.3, 0.5)};

  const display = t < 32.3 ? '0' : t < 32.8 ? '3.330' : t < 33.25 ? '20.130' : '79.130';
  const printLen = track(t, [[41.3, 0], [42.4, 260]]);
  const picoHasReceipt = t > 42.8;
  return (
    <g>
      <MinimarketInside t={t} />
      <Character kind="kasir" pose={k} t={t} talk={kasirTalk(t)} seed={3} />
      <Counter display={display} flash={t > 33.3 && t < 34.5 ? 1 : 0} />
      {/* receipt printing out of the register */}
      {t > 41.3 && !picoHasReceipt ? (
        <g transform="translate(1165,352) rotate(180)"><HangingReceipt t={t} len={Math.max(4, printLen)} w={50} sway={0.4} /></g>
      ) : null}
      {basketOnCounter ? <g transform="translate(960,432)"><Basket items={3} t={t} /></g> : null}
      {[32.3, 32.8, 33.25].map((s) => <Spark key={s} t={t} t0={s} x={1165} y={350} r={50} />)}
      <Character kind="pico" pose={p} t={t} talk={picoTalk(t)} lFront={between(t, 24.9, 31.1)}
        itemR={(a, d, f) =>
          picoHasReceipt ? (
            <g transform="translate(0,4)"><HangingReceipt t={t} len={Math.min(420, d - 4)} floor={t > 43.6 ? 90 : 20} w={56} /></g>
          ) : !basketOnCounter ? (
            <g transform="translate(0,52)"><Basket items={items} t={t} /></g>
          ) : null
        }
        itemL={(a, d, f) =>
          between(t, 25.2, 25.8) ? <Noodle flip={f} /> : between(t, 27.0, 27.6) ? <Bottle s={0.8} /> : between(t, 28.9, 31.0) ? <g transform="translate(0,-10)"><Book s={1.1} color="#e66b2e" /></g> : null
        } />
      {between(t, 29.6, 30.9) ? <Spark t={t} t0={29.6} x={780} y={300} /> : null}
      <PopLabel t={t} t0={29.6} t1={31.0} x={640} y={140} text="biar kelihatan pinter ✓" bg="#3f7fd6" size={30} />
      <PopLabel t={t} t0={33.9} t1={41.0} x={960} y={150} text="Rp 79.130" size={46} />
      <PopLabel t={t} t0={39.6} t1={41.2} x={460} y={210} text="79 RIBU?!" bg="#ff7043" size={56} rot={6} />
      {t > 37.2 && t < 39.2 ? <PopLabel t={t} t0={37.2} t1={39.1} x={460} y={150} text="cuma 3 barang!" bg="#1b1b1b" color="#ffcc33" size={32} /> : null}
      {t > 45.0 ? (
        <g transform={`translate(${track(t, [[43.6, 880], [46.3, 300]]) - 20},${360 + Math.sin(t * 3) * 8}) scale(${pop(t, 45.0) * 1.6})`}><Heart /></g>
      ) : null}
      <PopLabel t={t} t0={45.1} x={640} y={110} text="struk sepanjang surat cinta" bg="#ff4d6d" size={30} />
    </g>
  );
};

export {osc, win, ramp};
