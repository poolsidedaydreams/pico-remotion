import React from 'react';
import {Character, aim, handPos, Pose} from './rig';
import {animate, Pie, Thought} from './common';
import {between, clamp, lerp, picoTalk, pop, track} from './lib';
import {Book, Bottle, Calculator, DetectiveHat, FONT, Noodle, PopLabel, Spark, Wallet} from './props';
import {Desk, Room} from './bg';

const osc = (t: number, f: number, a: number) => Math.sin(t * f) * a;

// ───────────────────────── SCENE 2 — bedah struk 46.3–86.87 s
const ROWS = [
  ['MIE INSTAN', '3.000'],
  ['  PPN 11%', '330'],
  ['BUKU', '15.000'],
  ['  PPN 12%', '1.800'],
  ['BIR (1 botol)', '45.000'],
  ['  CUKAI + PPN', '±14.000'],
  ['TOTAL', '79.130'],
];
const rowY = (i: number) => 222 + i * 34;

const ReceiptPanel: React.FC<{t: number; hi: number}> = ({t, hi}) => (
  <g transform={`translate(0,${osc(t, 1.3, 1.5)})`}>
    <path d="M250,130 L640,130 L640,470 L250,470 Z" fill="#fdfdf8" stroke="#bdbdb2" strokeWidth={3} />
    <path d={Array.from({length: 20}).map((_, i) => `${i ? 'L' : 'M'}${250 + i * 20.5},${470 + (i % 2) * 8}`).join(' ')} fill="none" stroke="#bdbdb2" strokeWidth={3} />
    <text x={445} y={172} fontFamily={FONT} fontWeight={900} fontSize={24} textAnchor="middle" fill="#333">STRUK BELANJA</text>
    <line x1={270} y1={188} x2={620} y2={188} stroke="#999" strokeWidth={2} strokeDasharray="6 5" />
    {ROWS.map(([a, b], i) => (
      <g key={i}>
        {i === hi ? <rect x={262} y={rowY(i) - 24} width={366} height={32} rx={6} fill="#fff176" opacity={0.6 + 0.3 * Math.sin(t * 8)} /> : null}
        {i === 6 ? <line x1={270} y1={rowY(i) - 26} x2={620} y2={rowY(i) - 26} stroke="#999" strokeWidth={2} strokeDasharray="6 5" /> : null}
        <text x={275} y={rowY(i)} fontFamily="'DejaVu Sans Mono', monospace" fontWeight={700} fontSize={20} fill={i % 2 && i < 6 ? '#c62828' : '#222'} xmlSpace="preserve">{a}</text>
        <text x={615} y={rowY(i)} fontFamily="'DejaVu Sans Mono', monospace" fontWeight={700} fontSize={20} textAnchor="end" fill={i % 2 && i < 6 ? '#c62828' : '#222'}>{b}</text>
      </g>
    ))}
  </g>
);

export const Scene2: React.FC<{t: number}> = ({t}) => {
  // which row the magnifier is on (-1 = none)
  const target = t < 50.4 ? -1 : t < 52.7 ? 0 : t < 54.6 ? 1 : t < 58.6 ? -1 : t < 60.7 ? 2 : t < 62.8 ? 3 : t < 70.6 ? -1 : t < 74.3 ? 4 : t < 77.2 ? 5 : -1;
  const magW = clamp(track(t, [[48.6, 0], [49.2, 1], [54.4, 1], [54.9, 0], [58.3, 0], [58.8, 1], [62.6, 1], [63.0, 0], [69.0, 0], [70.4, 1], [77.0, 1], [77.4, 0]]));
  const tyRow = track(t, [[49.2, 175], [50.5, rowY(0) - 8], [52.6, rowY(0) - 8], [52.9, rowY(1) - 8], [58.6, rowY(1) - 8], [58.9, rowY(2) - 8], [60.6, rowY(2) - 8], [60.9, rowY(3) - 8], [69.0, rowY(3) - 8], [71.6, rowY(4) - 8], [74.2, rowY(4) - 8], [74.5, rowY(5) - 8]]);
  const lens: [number, number] = [track(t, [[49.2, 470], [50.5, 560], [70, 560], [71.5, 520], [72.5, 565]]) + osc(t, 2.1, 22) * (t > 69 && t < 71.6 ? 0.2 : 1), tyRow + osc(t, 3.3, 4)];

  let p = animate(t, [
    [46.3, {x: 1420, y: 612, s: 1.3, face: -1, mouth: 0.4, pupX: 0.5}],
    [48.0, {x: 860}],
    [48.2, {}],
    [48.4, {sq: -0.08}],
    [48.6, {sq: 0, lean: 0.12, pupX: 1, pupY: 0.4, brow: 0.3, mouth: 0}],
    [54.7, {lean: 0.12, brow: 0.3}],
    [55.0, {lean: 0, headTurn: 0, pupX: 0, pupY: 0, brow: 0, mouth: 0.7, aLs: -0.12, aLe: -0.15}],
    [55.4, {aLs: -2.3, aLe: -0.5, fingersL: 1}],
    [58.1, {aLs: -2.3}],
    [58.5, {aLs: -0.12, aLe: -0.15, fingersL: 0, lean: 0.12, pupX: 1, pupY: 0.4, brow: 0.3, mouth: 0}],
    [62.8, {eye: 1, brow: 0.3, mouth: 0}],
    [63.1, {eye: 1.4, brow: 1, mouth: 1.2, lean: -0.05, sq: -0.1, bob: -30, aLs: -2.7, aLe: -0.3, aRs: 2.7, aRe: 0.3, pupX: 0}],
    [63.4, {sq: 0.06, bob: 0}],
    [63.7, {sq: 0}],
    [64.6, {aLs: -2.7}],
    [65.0, {aLs: -2.2, aLe: -0.6, aRs: 1.0, aRe: 0.9}],
    [68.2, {aLs: -2.2, eye: 1.3, brow: 1}],
    [68.7, {aLs: -0.12, aLe: -0.15, aRs: 0.12, aRe: 0.15, eye: 1, brow: 0, mouth: 0, lean: 0.05, pupX: 1, pupY: 0.4}],
    [71.6, {eye: 1.25, lean: 0.2, sweat: 0.6}],
    [74.4, {eye: 1.5, mouth: 1.0, brow: -0.6, sweat: 1}],
    [77.2, {aLs: -0.12, lean: 0.2}],
    [77.6, {lean: 0, headTurn: -0.6, pupX: -1, pupY: -0.3, aLs: -1.6, aLe: -0.1}],
    [80.2, {aLs: -1.6, headTurn: -0.6}],
    [80.6, {headTurn: 0, pupX: 0, pupY: 0, aLs: -0.8, aLe: -1.7, aRs: 0.8, aRe: 1.7, brow: -0.5, mouth: 0.4, sweat: 0.4}],
    [83.0, {aLs: -0.8}],
    [83.4, {aLs: -2.8, aLe: -0.2, aRs: 2.8, aRe: 0.2, eye: 1.45, brow: 0.9, sq: -0.08, bob: -20}],
    [83.7, {sq: 0.05, bob: 0}],
    [84.0, {sq: 0}],
    [86.0, {aLs: -2.8}],
    [86.6, {aLs: -0.3, aLe: -0.4, aRs: 0.3, aRe: 0.4, eye: 1.1, brow: -0.3, pupX: 1, pupY: 0.3, mouth: -0.6}],
  ]);
  if (magW > 0) p = {...p, aRs: lerp(p.aRs, aim('pico', p, 'R', lens[0] + 40, lens[1] + 40), magW), aRe: lerp(p.aRe, 0.15, magW)};
  if (between(t, 63.1, 68.4)) p = {...p, aLs: p.aLs + osc(t, 13, 0.12), aRs: p.aRs + osc(t, 13, 0.12), headTilt: p.headTilt + osc(t, 6, 0.08)};
  if (between(t, 55.4, 58.1)) p = {...p, headNod: p.headNod + Math.abs(osc(t, 6, 6))};
  if (between(t, 80.6, 83.0)) p = {...p, headTilt: p.headTilt + osc(t, 4, 0.14), bob: p.bob - Math.abs(osc(t, 4, 6))};
  if (between(t, 83.4, 86.0)) p = {...p, aLe: p.aLe + osc(t, 11, 0.3), aRe: p.aRe + osc(t, 11, 0.3)};
  if (between(t, 86.6, 87)) p = {...p, pupX: p.pupX + osc(t, 9, 0.3)};
  const hand = handPos('pico', p, 'R');
  const bookUp = between(t, 64.9, 68.4);
  return (
    <g>
      <Room t={t} night={0.6} wall="#f1e2c8" />
      <Character kind="pico" pose={p} t={t} talk={picoTalk(t)}
        hat={t > 48.3 ? <g transform={`translate(0,${-track(t, [[48.3, -80], [48.6, 0]])}) scale(${pop(t, 48.3)})`}><DetectiveHat /></g> : null}
        lFront={bookUp}
        itemL={(a, d, f) => (bookUp ? <g transform="translate(0,-14)"><Book s={1.4} color="#3f7fd6" /></g> : null)} />
      <Desk lamp={1} />
      <ReceiptPanel t={t} hi={target} />
      <g transform="translate(700,470)"><Bottle s={1.1} /></g>
      {t > 81 && t < 83.2 ? <PopLabel t={t} t0={81} t1={83} x={720} y={330} text="(masih disegel!)" bg="#1b1b1b" color="#fff" size={22} rot={0} /> : null}
      {magW > 0.02 ? (
        <g opacity={magW}>
          <line x1={hand[0]} y1={hand[1]} x2={lens[0] + 30} y2={lens[1] + 30} stroke="#5b3a22" strokeWidth={12} strokeLinecap="round" />
          <circle cx={lens[0]} cy={lens[1]} r={44} fill="#bfe6ff" fillOpacity={0.35} stroke="#c9a227" strokeWidth={8} />
          <path d={`M${lens[0] - 22},${lens[1] - 20} q10,-14 28,-10`} stroke="#fff" strokeWidth={4} fill="none" />
        </g>
      ) : null}
      <Spark t={t} t0={48.3} x={860} y={170} r={60} />
      <PopLabel t={t} t0={50.8} t1={54.5} x={1110} y={110} text="Rp 3.000" bg="#43a047" size={36} />
      <PopLabel t={t} t0={53.0} t1={58.4} x={1080} y={500} text="PPN 11% = Rp 330" size={30} />
      <PopLabel t={t} t0={55.6} t1={58.2} x={300} y={80} text="masih masuk akal" bg="#43a047" size={30} />
      <PopLabel t={t} t0={58.9} t1={62.7} x={1110} y={110} text="Rp 15.000" bg="#43a047" size={36} />
      <PopLabel t={t} t0={60.9} t1={68.5} x={1060} y={500} text="PPN 12% = Rp 1.800" size={30} />
      <PopLabel t={t} t0={63.2} t1={68.5} x={450} y={80} text="BUKU DIPAJAKIN?!" bg="#ff7043" size={44} rot={4} />
      <PopLabel t={t} t0={72.0} t1={77.2} x={1110} y={110} text="Rp 45.000" bg="#43a047" size={36} />
      <PopLabel t={t} t0={74.5} t1={80.4} x={1020} y={520} text="CUKAI + PPN ± Rp 14.000" size={26} />
      {t < 83.4 ? <Pie t={t} t0={77.6} x={1110} y={330} /> : null}
      <PopLabel t={t} t0={83.6} t1={86.9} x={640} y={80} text="SEMUA SERBA PAJAK?!" bg="#e53935" size={48} rot={-3} />
    </g>
  );
};

// ───────────────────────── SCENE 3 — hitung-hitungan 86.87–114.24 s
const KEY = (i: number): [number, number] => [330 - 54 + (i % 4) * 36, 370 - 30 + Math.floor(i / 4) * 32];

export const Scene3: React.FC<{t: number}> = ({t}) => {
  const typing = between(t, 87.6, 89.9) || between(t, 92.3, 93.6) || between(t, 95.0, 96.6);
  const pressIdx = typing ? Math.floor(t * 5.5) % 16 : -1;
  const display =
    t < 87.6 ? '0'
      : t < 89.9 ? ['5', '50', '500', '5.000', '50.000', '500.000'][Math.min(5, Math.floor((t - 87.6) / 0.38))]
        : t < 92.3 ? '500.000'
          : t < 93.6 ? '500.000×11%'
            : t < 95.0 ? '55.000'
              : t < 96.6 ? '55.000×12'
                : '660.000';
  const keyT = KEY(pressIdx < 0 ? 5 : pressIdx);
  const typeW = clamp(track(t, [[87.2, 0], [87.6, 1], [97.6, 1], [98.0, 0]]));

  let p = animate(t, [
    [86.87, {x: 640, y: 680, s: 1.3, face: -1, pupX: 1, pupY: 0.5, mouth: 0.2, lean: 0.12}],
    [97.9, {eye: 1, mouth: 0.2}],
    [98.3, {eye: 1.55, mouth: 1.4, brow: -0.5, sq: -0.14, bob: -50, lean: 0, aLs: -2.6, aLe: -0.4, aRs: 2.6, aRe: 0.4, pupX: 0, pupY: 0}],
    [98.6, {sq: 0.07, bob: 0}],
    [98.9, {sq: 0}],
    [100.0, {aLs: -2.6}],
    [100.3, {aLs: -0.3, aLe: -0.4, aRs: 2.0, aRe: 0.6, fingersR: 1, eye: 1.2, mouth: 0.5}],
    [101.1, {fingersR: 2}],
    [101.9, {fingersR: 3}],
    [103.0, {fingersR: 3}],
    [103.2, {fingersR: 4, aRs: 2.2}],
    [105.2, {fingersR: 4}],
    [105.4, {fingersR: 0, aRs: 0.3, aRe: 0.4, face: -1, headTurn: 0}],
    [106.1, {face: 1, pupX: 1, pupY: -0.3, mouth: 0.8, eye: 1.2}],
    [108.2, {x: 640}],
    [110.0, {x: 790, pupY: 0.6}],
    [111.4, {aRs: 0.3, eye: 1, mouth: 0}],
    [111.8, {aRs: 1.1, aRe: 0.4, brow: -0.8, mouth: -1, headTilt: 0.18, eye: 0.9, pupY: 0.8, lean: 0.1}],
    [114.24, {}],
  ]);
  if (typeW > 0) {
    p = {...p, aRs: lerp(p.aRs, aim('pico', p, 'R', keyT[0], keyT[1]) + (typing ? Math.abs(osc(t, 17, 0.2)) : 0), typeW), aRe: lerp(p.aRe, 0.1, typeW)};
    if (typing) p = {...p, headNod: p.headNod + osc(t, 17, 3), lean: p.lean + osc(t, 2.2, 0.08), bob: p.bob - Math.abs(osc(t, 8.5, 5))};
    // pauses between typing bursts: scratch head with the free hand, look at the display
    if (between(t, 89.9, 92.3) || between(t, 93.6, 95.0)) p = {...p, aLs: -2.5 + osc(t, 2.7, 0.15), aLe: -1.5 + osc(t, 13, 0.35), headTilt: p.headTilt + osc(t, 1.9, 0.12), pupY: -0.5, brow: -0.4};
  }
  if (between(t, 111.8, 114.24)) p = {...p, aRe: p.aRe + Math.abs(osc(t, 6.1, 0.35)), aRs: p.aRs + osc(t, 1.9, 0.15), headTilt: p.headTilt + osc(t, 2.6, 0.1), bob: p.bob + Math.abs(osc(t, 6.1, 4))};

  const noodleN = Math.floor(clamp((t - 100.4) / 2.0) * 18);
  const bookN = Math.floor(clamp((t - 103.3) / 1.4) * 9);
  const flying = ['500.000', '×11%', '55.000', '×12', '660.000'];
  const flyT = [89.0, 92.6, 93.7, 95.3, 96.7];
  return (
    <g>
      <Room t={t} bed />
      {/* table */}
      <rect x={140} y={462} width={340} height={20} rx={6} fill="#9c6b3f" stroke="#5f3f22" strokeWidth={3} />
      <rect x={160} y={480} width={16} height={200} fill="#87582f" />
      <rect x={444} y={480} width={16} height={200} fill="#87582f" />
      <g transform={`translate(330,${372 + (pressIdx >= 0 ? 1.5 : 0)})`}><Calculator display={display} press={pressIdx} /></g>
      <g transform="translate(450,462)"><Wallet thin={track(t, [[87.4, 0], [97.9, 0.92]])} /></g>
      {flyT.map((ft, i) =>
        t > ft && t < ft + 2.2 ? (
          <text key={i} x={330 + osc(ft, 3, 60)} y={250 - (t - ft) * 70} fontFamily={FONT} fontWeight={900} fontSize={30} textAnchor="middle" fill="#2e7d32" opacity={1 - (t - ft) / 2.2}>{flying[i]}</text>
        ) : null,
      )}
      {/* noodle rain & book stack */}
      {Array.from({length: noodleN}).map((_, i) => {
        const fall = clamp((t - (100.4 + i * 0.11)) / 0.5);
        const tx = 70 + (i % 6) * 66;
        const ty = lerp(-60, 655 - Math.floor(i / 6) * 40, fall);
        return t < 105.3 ? <g key={i} transform={`translate(${tx},${ty}) rotate(${(i * 37) % 40 - 20})`}><Noodle s={0.9} /></g> : null;
      })}
      {Array.from({length: bookN}).map((_, i) => (t < 105.4 ? <g key={'b' + i} transform={`translate(${1000 + (i % 2) * 8},${430 - i * 30}) rotate(90)`}><Book s={0.7} color={['#3f7fd6', '#e66b2e', '#7cb342', '#ab47bc'][i % 4]} /></g> : null))}
      <PopLabel t={t} t0={90.0} t1={92.2} x={760} y={150} text="Rp 500.000 / bulan" bg="#3f7fd6" size={32} />
      <PopLabel t={t} t0={93.7} t1={97.0} x={760} y={150} text="pajak ± Rp 55.000" size={32} />
      <PopLabel t={t} t0={97.0} t1={100.2} x={760} y={150} text="SETAHUN: Rp 660.000!" bg="#ff7043" size={40} rot={4} />
      <PopLabel t={t} t0={100.6} t1={103.1} x={260} y={110} text="= 130 bungkus mie" bg="#fb8c00" size={30} />
      <PopLabel t={t} t0={103.4} t1={105.3} x={1010} y={140} text="= 44 buku" bg="#3f7fd6" size={30} />
      <Thought t={t} t0={106.0} t1={108.6} x={1000} y={200} tailX={-160} tailY={140}>
        <rect x={-90} y={-20} width={180} height={44} rx={18} fill="#e3f2fd" stroke="#64b5f6" strokeWidth={4} />
        <text x={0} y={-34} fontFamily={FONT} fontWeight={900} fontSize={24} textAnchor="middle" fill="#1565c0">KASUR BARU</text>
      </Thought>
      <PopLabel t={t} t0={108.6} t1={111.4} x={1040} y={330} text="kasur tipis & miring" bg="#8d6e63" size={26} />
      {t > 112.3 ? <path d={`M${p.x + 22},${p.y - 360 + ((t - 112.3) * 70) % 60} q6,10 0,16 q-6,-6 0,-16 Z`} fill="#7fd0ff" /> : null}
      <Spark t={t} t0={98.3} x={640} y={240} r={70} />
      <Character kind="pico" pose={p} t={t} talk={picoTalk(t)} />
    </g>
  );
};

export type {Pose};
