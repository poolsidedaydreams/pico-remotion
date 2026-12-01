import React from 'react';
import {Character, Pose, aim, handPos} from './rig';
import {animate, Stamp} from './common';
import {between, clamp, picoTalk, agenTalk, pop, track} from './lib';
import {FONT, PopLabel, Spark} from './props';
import {Contract, Folder, Letter, PaperStack, Pen} from './props6';
import {PicoRoom, TitleBG6} from './bg6';

export const osc = (t: number, f: number, a: number) => Math.sin(t * f) * a;
// seated / standing leg presets
export const SIT: Partial<Pose> = {lLh: 1.45, lLk: -1.45, lRh: 1.25, lRk: -1.25};
export const STAND: Partial<Pose> = {lLh: 0.04, lLk: 0, lRh: -0.04, lRk: 0};
// decaying screen shake after a hit at t0
export const shake = (t: number, t0: number, amp = 14) => {
  const k = t - t0;
  if (k < 0 || k > 0.5) return 0;
  return Math.sin(k * 70) * amp * (1 - k / 0.5);
};
// step counter for counting on fingers
export const steps = (t: number, keys: [number, number][]) => {
  let v = 0;
  for (const [tt, n] of keys) if (t >= tt) v = n;
  return v;
};

// ───────────────────────── INTRO 0–6 s
export const Intro: React.FC<{t: number}> = ({t}) => {
  let p = animate(t, [
    [0, {x: -160, y: 660, s: 1.3, face: 1, mouth: 0.6}],
    [2.3, {x: 640}],
    [2.5, {aRs: 0.12, aRe: 0.15}],
    [2.8, {aRs: 2.6, aRe: 0.5, headTilt: 0.12, mouth: 0.9}],
    [4.0, {aRs: 2.6, aRe: 0.5}],
    [4.3, {aRs: 0.9, aRe: 0.9, headTilt: 0, pupY: 0.8, mouth: 0.4}],
    [4.75, {eye: 1, mouth: 0.4, sq: 0}],
    [4.9, {eye: 1.5, mouth: 1.2, sq: -0.12, brow: -0.6, bob: -40, aLs: -2.4, aLe: -0.4}],
    [5.2, {sq: 0.06, bob: 0}],
    [5.5, {sq: 0}],
  ]);
  if (between(t, 2.8, 4.0)) p = {...p, aRe: p.aRe + osc(t, 9.3, 0.45), lean: p.lean + osc(t, 2.1, 0.05)};
  if (t > 5.2) p = {...p, aLs: p.aLs + osc(t, 11, 0.2)};
  const sx = shake(t, 4.85);
  return (
    <g transform={`translate(${sx},0)`}>
      <TitleBG6 t={t} />
      <g transform={`translate(640,118) scale(${pop(t, 0.6, 0.5)}) rotate(${osc(t, 2, 2)})`}>
        <text x={0} y={0} fontFamily={FONT} fontWeight={900} fontSize={76} textAnchor="middle" fill="#1b1b1b" stroke="#fff" strokeWidth={10} paintOrder="stroke">PICO BELI ASURANSI</text>
      </g>
      <g transform={`translate(640,196) scale(${pop(t, 1.4, 0.5)})`}>
        <rect x={-340} y={-40} width={680} height={60} rx={14} fill="#e53935" />
        <text x={0} y={2} fontFamily={FONT} fontWeight={900} fontSize={36} textAnchor="middle" fill="#fff">PAS KLAIM DITOLAK SEMUA</text>
      </g>
      <g transform={`translate(1120,60) scale(${pop(t, 2.2)})`}>
        <rect x={-90} y={-26} width={180} height={52} rx={26} fill="#1b1b1b" />
        <text x={0} y={11} fontFamily={FONT} fontWeight={900} fontSize={28} textAnchor="middle" fill="#ffcc33">EPISODE 6</text>
      </g>
      <Character kind="pico" pose={p} t={t} talk={0}
        itemR={() => (t > 4.2 ? <g transform="translate(0,20)"><Letter s={1.1} stamp={t > 4.85 ? 1 : 0} /></g> : null)} />
      <Stamp t={t} t0={4.85} x={930} y={380} text="DITOLAK" />
    </g>
  );
};

// ───────────────────────── HOOK 6.0–17.77 s
export const Hook: React.FC<{t: number}> = ({t}) => {
  let p = animate(t, [
    [6.0, {x: 560, y: 660, s: 1.4, face: 1, aRs: 0.9, aRe: 0.9, aLs: -0.2, aLe: -0.3, pupY: 0.8, pupX: 0.5, mouth: 0, eye: 0.9, headTilt: 0.08}],
    [7.0, {aLs: -0.2}],
    [7.5, {aLs: -0.7, aLe: -1.7, pupY: 0, pupX: 0, headTilt: 0, eye: 1}],
    [7.8, {aLs: -0.7}],
    [8.2, {aLs: -2.3, aLe: -0.4, fingersL: 0, mouth: 0.3, lean: -0.03}],
    [9.7, {aLs: -2.3}],
    [10.1, {aLs: -2.0, aLe: -0.9, lean: 0.03, headTilt: -0.1}],
    [12.3, {aLs: -2.0, brow: 0}],
    [12.7, {aLs: -2.4, aLe: -1.4, eye: 0.75, sweat: 0.8, brow: 0.5, headTilt: 0.15, mouth: -0.6, pupY: 0.4}],
    [14.6, {eye: 0.75, mouth: -0.6, sq: 0, bob: 0}],
    [14.85, {eye: 1.55, mouth: 1.3, brow: -0.7, sq: -0.14, bob: -42, headTilt: 0, aLs: -0.9, aLe: -1.6, aRs: 1.2, aRe: 0.6, sweat: 1}],
    [15.15, {sq: 0.08, bob: 0}],
    [15.5, {sq: 0}],
    [15.8, {aLs: -2.6, aLe: -0.4, aRs: 2.6, aRe: 0.4, eye: 1.4}],
  ]);
  const fingers = steps(t, [[10.2, 1], [10.6, 2], [11.0, 3], [11.4, 4], [11.8, 5]]);
  if (between(t, 10.1, 12.3)) p = {...p, fingersL: fingers, aLe: p.aLe + osc(t, 15.7, 0.08)};
  if (between(t, 8.2, 9.7)) p = {...p, aLe: p.aLe + osc(t, 6, 0.25), headTurn: p.headTurn - 0.3};
  if (between(t, 12.7, 14.6)) p = {...p, headNod: p.headNod + osc(t, 3.3, 3), lean: p.lean + osc(t, 1.9, 0.04)};
  if (t > 15.8) p = {...p, aLs: p.aLs + osc(t, 13, 0.3), aRs: p.aRs - osc(t, 13, 0.3), bob: p.bob - Math.abs(osc(t, 6.5, 14)), headTilt: p.headTilt + osc(t, 6.5, 0.12)};
  const sx = shake(t, 14.85, 18);
  return (
    <g transform={`translate(${sx},${shake(t, 14.85, 8)})`}>
      <PicoRoom t={t} bx={1060} />
      <Character kind="pico" pose={p} t={t} talk={picoTalk(t)}
        itemR={(a) => <g transform={`translate(4,${t > 15.8 ? -30 : 26}) rotate(${t > 15.8 ? 180 : 0})`}><Letter s={1.15} stamp={t > 14.85 ? 1 : 0.35} /></g>} />
      <PopLabel t={t} t0={7.9} t1={9.9} x={930} y={180} text="Rp 150 RIBU / BULAN" bg="#3f7fd6" size={34} />
      <PopLabel t={t} t0={10.3} t1={12.5} x={930} y={180} text="= Rp 1,8 JUTA / TAHUN" bg="#43a047" size={34} rot={3} />
      <PopLabel t={t} t0={12.8} t1={14.7} x={930} y={180} text="sakit → klaim…" bg="#1b1b1b" color="#ffcc33" size={34} />
      <Stamp t={t} t0={14.85} x={900} y={300} text="DITOLAK" />
      {[16.1, 16.5, 16.9].map((s, i) => (
        <g key={s} transform={`translate(${[260, 1050, 1000][i]},${[180, 520, 120][i]}) scale(0.6)`}><Stamp t={t} t0={s} x={0} y={0} text="DITOLAK" /></g>
      ))}
      <Spark t={t} t0={14.85} x={560} y={240} r={80} />
    </g>
  );
};

// ───────────────────────── SCENE 1 — beli asuransi 18.27–44.8 s
export const Scene1: React.FC<{t: number}> = ({t}) => {
  const BX = 990;
  // Pico: seated on the beanbag, facing left at the agent; stands up at 34.4
  let p = animate(t, [
    [18.27, {x: BX, y: 640, s: 1.25, face: -1, ...SIT, aRs: 0.5, aRe: 1.4, aLs: -0.5, aLe: -1.3, mouth: 0.2, pupX: 0.4, lean: -0.05}],
    [19.6, {pupX: 1, headTurn: 0.2}],
    [20.0, {eye: 1.15, mouth: 0.5}],
    [26.1, {aRs: 0.5, lean: -0.05}],
    [26.6, {aRs: 2.2, aRe: 0.3, fingersR: 1, lean: 0.1, headTilt: 0.14, brow: 0.4, mouth: 0.3}],
    [28.0, {aRs: 2.2}],
    [28.4, {aRs: 1.2, aRe: 1.6, fingersR: 0, headTilt: -0.12, pupY: 0.6}],
    [29.3, {aRs: 1.2, pupY: 0.6}],
    [29.6, {aRs: 0.6, aRe: 1.3, pupY: 0, headTilt: 0.05, eye: 1.25, mouth: 0.8}],
    [30.3, {aRs: 0.6}],
    [30.7, {pupY: 1, headNod: 6}],
    [31.9, {pupY: 1, headNod: 6, eye: 1.25}],
    [32.2, {pupY: 0, headNod: 0, eye: 1.4, mouth: 1.0}],
    [34.3, {...SIT, x: BX, eye: 1.4, sq: 0, bob: 0}],
    [34.55, {sq: 0.12, lean: 0.25}],
    [34.85, {...STAND, sq: -0.1, bob: -30, lean: 0, x: BX - 40, aRs: 1.6, aRe: 1.6, aLs: -1.6, aLe: -1.6, eye: 1.5, mouth: 0.9, brow: -0.2}],
    [35.15, {sq: 0, bob: 0}],
    [36.4, {aRs: 1.6, aLs: -1.6}],
    [36.8, {aRs: 0.45, aRe: 2.45, aLs: -0.3, aLe: -0.5, headTilt: 0.16, pupY: -0.5, eye: 1.1, mouth: 0.4}],
    [37.9, {aRs: 0.45}],
    [38.3, {aRs: 0.3, aRe: 0.4, headTilt: 0, pupY: 0}],
    [40.0, {eye: 1.1, mouth: 0.4}],
    [40.4, {eye: 1.4, mouth: 0.95, blush: 0.9}],
    [42.3, {aRs: 0.3, sq: 0, bob: 0}],
    [42.6, {aRs: 2.8, aRe: 0.3, sq: -0.1, bob: -26, brow: -0.6, mouth: 0.9}],
    [42.9, {sq: 0, bob: 0}],
    [43.7, {aRs: 2.8, x: BX - 40}],
    [44.15, {x: BX - 110, lean: 0.12, pupY: 0.8, eye: 1.0, mouth: 0.6, brow: 0}],
  ]);
  if (between(t, 18.3, 26.1)) p = {...p, headNod: p.headNod + Math.abs(osc(t, 2.6, 3)), pupX: p.pupX + osc(t, 1.3, 0.3)};
  if (between(t, 35.15, 36.4)) p = {...p, bob: p.bob - Math.abs(osc(t, 9, 16)), aRe: p.aRe + osc(t, 18, 0.2)};
  // point at the cable on the floor
  const ptCable = clamp(track(t, [[30.4, 0], [30.7, 1], [31.8, 1], [32.1, 0]]));
  if (ptCable > 0) p = {...p, aRs: p.aRs + (aim('pico', p, 'R', 800, 640) - p.aRs) * ptCable, aRe: p.aRe * (1 - ptCable), fingersR: ptCable > 0.5 ? 1 : p.fingersR};
  // signing: right hand reaches the contract and scribbles
  const sign = clamp(track(t, [[44.1, 0], [44.3, 1]]));
  if (sign > 0) p = {...p, aRs: p.aRs + (aim('pico', p, 'R', 770, 520) - p.aRs) * sign + osc(t, 30, 0.08) * sign, aRe: p.aRe * (1 - sign) + osc(t, 30, 0.15) * sign};

  // Mas Agen: walks in from the left with the folder, big grin
  let g = animate(t, [
    [18.27, {x: -170, y: 652, s: 1.25, face: 1, mouth: 0.9, aRs: 0.12, aRe: 0.15, aLs: -0.4, aLe: -1.2}],
    [18.4, {aRs: 2.6, aRe: 0.4}],
    [19.9, {x: 500, aRs: 2.6}],
    [20.1, {aRs: 2.0, aRe: 0.2, aLs: -2.0, aLe: -0.2, sq: -0.06, brow: 0.6, headTilt: -0.08}],
    [20.9, {aRs: 2.0, aLs: -2.0, sq: 0}],
    [21.2, {aRs: 2.5, aRe: 0.4, fingersR: 1, aLs: -0.4, aLe: -1.2, headTilt: 0.1}],
    [22.5, {fingersR: 1}],
    [22.7, {fingersR: 2, headTilt: -0.1}],
    [24.1, {fingersR: 2}],
    [24.3, {fingersR: 3, headTilt: 0.1, lean: 0.06}],
    [25.8, {aRs: 2.5}],
    [26.2, {aRs: 0.6, aRe: 1.6, fingersR: 0, aLs: -0.6, aLe: -1.6, headTilt: 0.06, lean: 0, brow: 0.3}],
    [29.1, {aRs: 0.6}],
    [29.35, {aRs: 1.5, aRe: 1.5, fingersR: 1, sq: -0.08, bob: -18}],
    [29.7, {sq: 0, bob: 0}],
    [30.2, {aRs: 1.5}],
    [30.5, {aRs: 0.6, aRe: 1.6, fingersR: 0, headTilt: -0.12}],
    [31.8, {aRs: 0.6, aLs: -0.6, bob: 0, sq: 0}],
    [32.05, {aRs: 2.8, aRe: 0.2, aLs: -2.8, aLe: -0.2, bob: -50, sq: -0.12, face: 1}],
    [32.4, {bob: 0, sq: 0.06}],
    [32.7, {face: 1}],
    [32.95, {face: -1}],
    [33.2, {face: 1, sq: 0}],
    [34.3, {aRs: 2.8, aLs: -2.8}],
    [34.7, {aRs: 0.4, aRe: 0.8, aLs: -0.4, aLe: -1.2, headTilt: 0}],
    [37.9, {aRs: 0.4, lean: 0}],
    [38.3, {aRs: 2.3, aRe: 0.5, fingersR: 1, lean: 0.1, headTilt: 0.12}],
    [39.9, {aRs: 2.3, x: 500}],
    [40.4, {x: 560, aRs: 1.3, aRe: 0.1, fingersR: 1, lean: 0.14}],
    [41.2, {eye: 1}],
    [41.35, {eye: 0.25}],
    [41.8, {eye: 0.25}],
    [41.95, {eye: 1, lean: 0}],
    [43.6, {aRs: 1.3, aLs: -0.4}],
    [43.9, {aRs: 1.0, aRe: 0.3, aLs: -1.0, aLe: -0.3, fingersR: 0, lean: 0.16, mouth: 0.95}],
  ], {seed: 3});
  if (between(t, 18.4, 19.9)) g = {...g, aRe: g.aRe + osc(t, 9.3, 0.5)};
  if (between(t, 20.1, 20.9)) g = {...g, bob: g.bob - Math.abs(osc(t, 8, 10))};
  if (between(t, 26.2, 29.1)) g = {...g, headNod: g.headNod + Math.abs(osc(t, 4.4, 5))};
  if (between(t, 38.3, 39.9)) g = {...g, aRe: g.aRe + osc(t, 7, 0.2)};

  const contractK = clamp((t - 43.85) / 0.25);
  const contractY = track(t, [[43.85, 250], [44.1, 610]]);
  return (
    <g transform={`translate(${shake(t, 44.1, 8)},0)`}>
      <PicoRoom t={t} bx={BX} />
      {/* power cable on the floor */}
      <path d={`M1280,600 C1100,610 900,${650 + osc(t, 1.2, 4)} 760,630 S560,660 470,610`} stroke="#1b1b1b" strokeWidth={6} fill="none" />
      <Character kind="agen" pose={g} t={t} seed={3} talk={agenTalk(t)}
        itemL={() => (t < 43.85 ? <g transform="translate(0,-10)"><Folder /></g> : null)} />
      {contractK > 0 ? (
        <g transform={`translate(760,${contractY})`}>
          <PaperStack h={130} w={130} label="KONTRAK" sub="50 HALAMAN" color="#3f7fd6" t={t} />
        </g>
      ) : null}
      <Character kind="pico" pose={p} t={t} talk={picoTalk(t)}
        itemR={() => (t > 44.1 ? <Pen rot={20 + osc(t, 30, 10)} /> : null)} />
      <PopLabel t={t} t0={20.0} t1={21.0} x={640} y={110} text="SEMUA DI-COVER!" bg="#43a047" size={40} />
      <PopLabel t={t} t0={21.2} t1={25.9} x={300} y={110} text="SAKIT ✓" bg="#43a047" size={30} rot={-3} />
      <PopLabel t={t} t0={22.7} t1={25.9} x={640} y={110} text="KECELAKAAN ✓" bg="#43a047" size={30} rot={2} />
      <PopLabel t={t} t0={24.3} t1={25.9} x={990} y={110} text="HP JATUH ✓" bg="#43a047" size={30} rot={-2} />
      <PopLabel t={t} t0={27.2} t1={29.2} x={900} y={150} text="jatuh dari kasur?" bg="#1b1b1b" color="#ffcc33" size={28} />
      <PopLabel t={t} t0={29.35} t1={30.3} x={440} y={130} text="DI-COVER!" bg="#43a047" size={40} />
      <PopLabel t={t} t0={30.6} t1={31.9} x={800} y={560} text="kesandung kabel?" bg="#1b1b1b" color="#ffcc33" size={26} />
      <PopLabel t={t} t0={32.05} t1={34.3} x={520} y={110} text="POKOKNYA SEMUA!" bg="#43a047" size={42} rot={3} />
      <PopLabel t={t} t0={38.1} t1={42.3} x={640} y={110} text="PREMI Rp 150 RIBU/BULAN" bg="#3f7fd6" size={34} />
      <PopLabel t={t} t0={40.5} t1={42.3} x={640} y={190} text="lebih murah dari jajan!" bg="#ff7043" size={28} rot={4} />
      <PopLabel t={t} t0={44.25} t1={44.8} x={900} y={240} text="TING! ✓ tanpa dibaca" bg="#1b1b1b" color="#ffcc33" size={28} />
      <Spark t={t} t0={44.3} x={770} y={480} r={60} />
      {t < 43.85 ? null : <g transform={`translate(${handPos('agen', g, 'R')[0]},${handPos('agen', g, 'R')[1]}) scale(${1 - contractK})`}><Contract s={0.8} /></g>}
    </g>
  );
};
