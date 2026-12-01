import React from 'react';
import {Character, Pose, aim} from './rig';
import {animate, Heart, Stamp, SubscribeBtn, Thought} from './common';
import {between, clamp, lerp, picoTalk, agenTalk, pop, track} from './lib';
import {FONT, PopLabel, Spark} from './props';
import {BrokenSandal, CalendarCard, Contract, Helmet, Meteor, MoneyFan, Moon, NoodleCup, NoodlePile, PaperStack, Phone, WiltedPlant} from './props6';
import {PaperStage, PicoRoom, Split, TitleBG6} from './bg6';
import {SIT, STAND, osc, shake} from './scenes6A';
import {CSPanel, csPose} from './scenes6B';

const KNEEL: Partial<Pose> = {lLh: 0.1, lLk: -1.6, lRh: -0.1, lRk: -1.5};

// ───────────────────────── SCENE 4 — baca kontrak 134.37–153.27 s
const EXCL: [number, string][] = [[143.9, 'sakit karena hujan'], [145.0, 'sakit karena panas'], [146.85, 'sakit karena begadang'], [148.7, 'kecelakaan karena lupa'], [152.4, 'sakit karena HARI SENIN?!']];
export const Scene4: React.FC<{t: number}> = ({t}) => {
  let p = animate(t, [
    [134.37, {x: -130, y: 660, s: 1.25, face: 1, aRs: 0.7, aRe: 1.6, aLs: -0.3, aLe: -0.5, pupY: 0.8, mouth: 0.3}],
    [135.6, {x: 460}],
    [135.8, {aLs: -0.3, pupY: 0.8}],
    [136.2, {aLs: -0.9, aLe: 0, fingersL: 1, face: -1, pupY: 0.9, headTilt: 0.1}],
    [137.3, {aLs: -0.9, face: -1}],
    [137.6, {aLs: -0.3, aLe: -0.5, fingersL: 0, face: 1, pupY: -0.5, headTilt: 0}],
    [138.4, {pupY: -1, headTilt: -0.25, eye: 1.1, x: 460}],
    [139.3, {eye: 1.1, mouth: 0.3}],
    [139.5, {eye: 1.55, mouth: 1.25, brow: -0.6, sq: -0.08, x: 400, lean: -0.08}],
    [140.6, {lean: -0.08}],
    [141.2, {x: 560, lean: 0, headTilt: 0, aRs: 0.7, aRe: 1.6, aLs: -0.7, aLe: -1.6, pupY: 0.9, eye: 1.1, mouth: 0.2, brow: 0, sq: 0}],
    [143.8, {s: 1.15}],
    [147.0, {s: 1.0}],
    [150.5, {s: 0.9, sweat: 0.6}],
    [152.3, {s: 0.85, eye: 1.1, mouth: 0.2}],
    [152.5, {aRs: 2.6, aRe: 0.3, aLs: -2.6, aLe: -0.3, eye: 1.6, mouth: 1.3, brow: -0.8, sweat: 1, pupY: -0.5, s: 0.85}],
  ]);
  // page-turning while reading the exclusion list, a little shudder on each item
  if (between(t, 141.2, 152.4)) {
    const hit = EXCL.reduce((m, [tt]) => Math.max(m, clamp(1 - Math.abs(t - tt - 0.15) / 0.3)), 0);
    p = {...p, aRe: p.aRe + osc(t, 4.2, 0.12) - hit * 0.3, aLe: p.aLe - osc(t, 4.2, 0.12) + hit * 0.3, headNod: p.headNod + osc(t, 2.1, 4) + hit * 6, pupX: osc(t, 1.4, 0.7), bob: p.bob - hit * 10};
  }
  if (t > 152.5) p = {...p, aRs: p.aRs + osc(t, 14, 0.2), aLs: p.aLs - osc(t, 14, 0.2)};
  const bigH = track(t, [[137.6, 60], [139.6, 470], [152.0, 500]]);
  const lastK = clamp((t - 152.75) / 0.4);
  return (
    <g transform={`translate(${shake(t, 153.15, 10)},0)`}>
      <PaperStage t={t} />
      <g transform="translate(230,600)"><PaperStack h={14} w={120} label="YANG DI-COVER" sub="2 HALAMAN" color="#43a047" t={t} /></g>
      <g transform="translate(1000,600)"><PaperStack h={bigH} w={210} label="YANG NGGAK DI-COVER" sub="48 HALAMAN" color="#e53935" t={t} /></g>
      <Character kind="pico" pose={p} t={t} talk={picoTalk(t)}
        itemR={() => (t > 141.2 && t < 152.5 ? <g transform="translate(-14,-30)"><rect x={-40} y={-56} width={80} height={104} fill="#fffdf4" stroke="#b9b39a" strokeWidth={2} />{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={-32} y1={-44 + i * 14} x2={28} y2={-44 + i * 14} stroke="#a7a7a7" strokeWidth={3} />)}</g> : t < 136.0 ? <g transform="translate(0,-20)"><Contract s={0.9} /></g> : null)} />
      <PopLabel t={t} t0={136.3} t1={137.5} x={230} y={380} text="cuma 2 halaman" bg="#43a047" size={26} />
      <PopLabel t={t} t0={139.5} t1={141.2} x={760} y={90} text="48 HALAMAN?!" bg="#e53935" size={40} />
      <g transform="translate(40,70)">
        {t > 141.3 ? <text x={0} y={0} fontFamily={FONT} fontWeight={900} fontSize={26} fill="#1b1b1b" opacity={pop(t, 141.3)}>TIDAK TERMASUK:</text> : null}
        {EXCL.map(([tt, s], i) => (t > tt ? (
          <g key={s} transform={`translate(${(1 - pop(t, tt, 0.35)) * -300},${40 + i * 40})`}>
            <text x={0} y={0} fontFamily={FONT} fontWeight={900} fontSize={i === 4 ? 30 : 24} fill={i === 4 ? '#e53935' : '#333'}>✗ {s}</text>
          </g>
        ) : null))}
      </g>
      {lastK > 0 ? (
        <g transform={`translate(${lerp(820, p.x, lastK)},${lerp(-120, 520, lastK)}) rotate(${lerp(-40, 6, lastK) + osc(t, 9, 6) * (1 - lastK)})`}>
          <rect x={-170} y={-210} width={340} height={300} fill="#fffdf4" stroke="#b9b39a" strokeWidth={3} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} x1={-140} y1={-180 + i * 30} x2={i % 3 ? 140 : 60} y2={-180 + i * 30} stroke="#a7a7a7" strokeWidth={4} />)}
          <text x={0} y={60} fontFamily={FONT} fontWeight={900} fontSize={22} textAnchor="middle" fill="#e53935">HAL. 48: S&amp;K BERLAKU*</text>
        </g>
      ) : null}
    </g>
  );
};

// ───────────────────────── SCENE 4.5 — klaim hal aneh 153.73–172.83 s
export const Scene4b: React.FC<{t: number}> = ({t}) => {
  const PX = 440;
  let p = animate(t, [
    [153.73, {x: PX, y: 650, s: 1.15, face: 1, aRs: 1.25, aRe: 1.95, aLs: -0.4, aLe: -1.0, mouth: 0.5, brow: -0.3, headNod: 4}],
    [154.6, {headNod: 0}],
    [155.5, {aLs: -0.4}],
    [155.8, {aLs: -1.2, aLe: 0, fingersL: 1, face: -1, headTurn: 0.4, pupX: 1}],
    [157.3, {aLs: -1.2, face: -1}],
    [157.6, {aLs: -0.4, aLe: -1.0, fingersL: 0, face: 1, headTurn: 0, pupX: 1, eye: 1}],
    [158.0, {eye: 1.3, mouth: -0.6, headNod: 8, brow: 0.5}],
    [160.2, {aLs: -0.4, headNod: 0, brow: -0.3}],
    [160.5, {aLs: -1.4, aLe: 0, fingersL: 1, face: -1, headTurn: 0.4, mouth: 0.5}],
    [162.1, {aLs: -1.4, face: -1}],
    [162.4, {aLs: -0.4, aLe: -1.0, fingersL: 0, face: 1, headTurn: 0}],
    [162.8, {eye: 1.3, mouth: -0.8, headNod: 8, brow: 0.6, sweat: 0.5}],
    [165.1, {aLs: -0.4, headNod: 0}],
    [165.4, {aLs: -2.5, aLe: -0.3, brow: -0.4, mouth: 0.6, eye: 1.1}],
    [167.3, {aLs: -2.5}],
    [167.6, {aLs: -0.6, aLe: -0.8, eye: 1.35, mouth: -0.8, headNod: 8, sweat: 0.8}],
    [169.9, {...STAND, aLs: -0.6, headNod: 8, sq: 0}],
    [170.3, {...KNEEL, aRs: 2.5, aRe: 0.3, aLs: -2.5, aLe: -0.3, pupY: -1, headNod: -4, headTilt: -0.1, eye: 1.45, mouth: 1.2, brow: 0.8, sweat: 1, sq: 0.08}],
    [170.6, {sq: 0}],
  ]);
  if (between(t, 155.8, 157.3)) p = {...p, aLs: aim('pico', p, 'L', 130, 560), aLe: 0};
  if (between(t, 160.5, 162.1)) p = {...p, aLs: aim('pico', p, 'L', 270, 590), aLe: 0};
  if (between(t, 165.4, 167.3)) p = {...p, aLe: p.aLe + osc(t, 9, 0.35)};
  if (t > 170.6) p = {...p, aRs: p.aRs + osc(t, 11, 0.25), aLs: p.aLs - osc(t, 11, 0.25), headTilt: p.headTilt + osc(t, 3.3, 0.12)};
  // "STOP" palm on each rejection
  const stop = (t0: number) => clamp(track(t, [[t0, 0], [t0 + 0.25, 1], [t0 + 1.6, 1], [t0 + 1.9, 0]]));
  let c = csPose(t, [[153.73, {headTilt: 0.04}]], [[153.73, 157.5], [160.3, 162.4], [165.1, 167.4], [170.1, 172.9]], [[157.6, 158.3], [162.5, 163.2], [167.5, 168.2]]);
  const st = Math.max(stop(158.3), stop(163.2), stop(168.2));
  if (st > 0) c = {...c, aRs: lerp(c.aRs, 1.6, st), aRe: lerp(c.aRe, -0.6, st), fingersR: st > 0.5 ? 4 : 0, mouth: c.mouth, headTilt: c.headTilt + 0.1 * st};
  const holdingSandal = t > 165.3;
  return (
    <g transform={`translate(${shake(t, 157.8, 7) + shake(t, 162.65, 7) + shake(t, 167.6, 7)},0)`}>
      <Split t={t}
        left={
          <g>
            <PicoRoom t={t} bx={null} poster="KLAIM = HAK" />
            <g transform={`translate(110,600)`}><WiltedPlant t={t} /></g>
            <g transform={`translate(270,610) scale(${0.8 + (between(t, 160.4, 162.2) ? 0.15 : 0)})`}><Helmet ghost /></g>
            {holdingSandal ? null : <g transform="translate(560,630) rotate(80)"><BrokenSandal /></g>}
            <Character kind="pico" pose={p} t={t} talk={picoTalk(t)}
              itemR={() => <g transform="translate(4,-26)"><Phone rot={-10} /></g>}
              itemL={() => (holdingSandal ? <g transform="translate(0,-30)"><BrokenSandal /></g> : null)} />
            <PopLabel t={t} t0={155.7} t1={157.6} x={330} y={110} text="TANAMAN LAYU — KLAIM!" bg="#43a047" size={24} />
            <Stamp t={t} t0={157.8} x={330} y={280} text="DITOLAK" />
            <PopLabel t={t} t0={160.4} t1={162.4} x={330} y={110} text="HELM HILANG — KLAIM!" bg="#fb8c00" size={24} />
            <Stamp t={t} t0={162.65} x={330} y={280} text="DITOLAK" />
            <PopLabel t={t} t0={165.3} t1={167.5} x={330} y={110} text="SANDAL PUTUS — KLAIM!" bg="#1e88e5" size={24} />
            <Stamp t={t} t0={167.6} x={330} y={280} text="DITOLAK" />
            <PopLabel t={t} t0={170.3} t1={172.9} x={330} y={110} text="GUA HARUS NGAPAIN?!" bg="#e53935" size={30} />
          </g>
        }
        right={
          <g>
            <CSPanel t={t} c={c} lines={t < 157.6 ? ['TEMPLATE #5', '...', ''] : t < 162.5 ? ['TEMPLATE #5', 'BUKAN TERTANGGUNG', 'DITOLAK'] : t < 167.5 ? ['TEMPLATE #6', 'HILANG ≠ RUSAK', 'DITOLAK'] : ['TEMPLATE #7', 'SANDAL JEPIT ✗', 'DITOLAK']}
              red={t > 157.6 ? 1 : 0} typing={1} />
            <PopLabel t={t} t0={157.9} t1={160.2} x={960} y={150} text="bukan tertanggung" bg="#00796b" size={28} />
            <PopLabel t={t} t0={162.7} t1={165.1} x={960} y={150} text="hilang ≠ rusak" bg="#00796b" size={30} />
            <PopLabel t={t} t0={167.7} t1={170.1} x={960} y={150} text="sandal jepit ✗" bg="#00796b" size={30} />
          </g>
        } />
    </g>
  );
};

// ───────────────────────── SCENE 5 — yang di-cover 173.33–193.93 s
export const Scene5: React.FC<{t: number}> = ({t}) => {
  let p = animate(t, [
    [173.33, {x: 840, y: 660, s: 1.25, face: -1, aRs: 0.1, aRe: 0.1, aLs: -0.1, aLe: -0.1, eye: 0.9, mouth: 0, pupX: 0, brow: 0.2, headNod: 6}],
    [174.6, {pupX: 0.3, headTurn: 0.2}],
    [176.0, {headNod: 6}],
    [176.4, {headNod: 0, eye: 1.0}],
    [177.8, {pupY: 0}],
    [178.2, {pupY: -0.9, pupX: 0.8, headTilt: -0.2}],
    [182.8, {pupY: -0.9, headTilt: -0.2}],
    [183.1, {pupY: 0, pupX: 0, headTilt: 0, headTurn: 0, eye: 0.85, mouth: 0, brow: 0}],
    [183.9, {aRs: 0.1, aLs: -0.1, eye: 0.85}],
    [184.4, {aRs: 1.3, aRe: 0.3, aLs: -1.3, aLe: -0.3, eye: 1.1, brow: 0.5, mouth: -0.4, pupX: 0.6}],
    [186.4, {aRs: 1.3, aLs: -1.3}],
    [186.8, {aRs: 0.2, aRe: 0.3, aLs: -0.2, aLe: -0.3, eye: 1.0, mouth: -0.5}],
    [189.9, {eye: 1.0, mouth: -0.5}],
    [190.2, {eye: 1.4, mouth: 1.05, brow: -0.6}],
    [192.3, {eye: 1.4, headTurn: 0}],
    [193.5, {headTurn: 0.5, pupX: 1, eye: 1.1, mouth: 1.0}],
  ]);
  // the blank stare on "…": everything stops except a slow, sad sway
  if (between(t, 183.1, 183.9)) p = {...p, lean: p.lean + osc(t, 1.3, 0.02)};
  let g = animate(t, [
    [173.33, {x: -180, y: 655, s: 1.25, face: 1, mouth: 0.9, aRs: 2.6, aRe: 0.4, aLs: -0.4, aLe: -1.2}],
    [175.3, {x: 420}],
    [175.6, {aRs: 0.3, aRe: 0.4}],
    [176.3, {aRs: 0.3, aLs: -0.4}],
    [176.6, {aRs: 2.0, aRe: 0.2, aLs: -2.0, aLe: -0.2, bob: -16, sq: -0.05}],
    [177.0, {bob: 0, sq: 0}],
    [177.5, {aRs: 2.0, aLs: -2.0}],
    [177.9, {aLs: -0.4, aLe: -1.2, headTilt: -0.1, pupY: -0.8}],
    [179.6, {aRs: 2.0}],
    [179.9, {aRs: 2.4, aRe: 0.5, fingersR: 2, headTilt: 0.1, pupY: 0}],
    [181.0, {aRs: 2.4}],
    [181.4, {aRs: 2.6, aRe: 0.9, aLs: -2.6, aLe: -0.9, fingersR: 0, headTilt: 0, pupY: -0.6}],
    [182.8, {aRs: 2.6, aLs: -2.6}],
    [183.1, {aRs: 0.4, aRe: 0.8, aLs: -0.4, aLe: -1.2, mouth: 0.9, pupY: 0}],
    [187.0, {aRs: 0.4, aLs: -0.4}],
    [187.3, {aRs: 0.9, aRe: 1.9, aLs: -0.9, aLe: -1.9, headTilt: 0.12}],
    [188.4, {aRs: 0.9, aLs: -0.9}],
    [188.8, {aRs: 0.4, aRe: 0.8, aLs: -0.4, aLe: -1.2, headTilt: 0}],
    [189.6, {aRs: 0.4}],
    [189.9, {aRs: 0.9, aRe: 1.6, pupY: 0.7, pupX: 0.4, headNod: 6}],
    [192.0, {aLs: -0.4, x: 420, face: 1}],
    [192.3, {aLs: -2.6, aLe: -0.4, face: -1}],
    [193.93, {x: -120}],
  ], {seed: 3});
  // pointing at the window where the meteor comes down
  const ptW = clamp(track(t, [[177.9, 0], [178.2, 1], [179.5, 1], [179.8, 0]]));
  if (ptW > 0) g = {...g, aRs: lerp(g.aRs, aim('agen', g, 'R', 230, 190), ptW), aRe: lerp(g.aRe, 0, ptW), fingersR: ptW > 0.5 ? 1 : g.fingersR};
  if (t > 189.9) g = {...g, aRe: g.aRe + osc(t, 12, 0.25), aRs: g.aRs + osc(t, 6, 0.08)};
  if (t > 192.3) g = {...g, aLe: g.aLe + osc(t, 9.3, 0.5)};
  const hasMoney = t > 189.8;
  return (
    <g>
      <PicoRoom t={t} bx={1120} night={t > 177.8 ? 0.9 : 0} />
      <Meteor t={t} t0={178.5} x0={60} y0={60} x1={340} y1={300} dur={1.2} />
      {t > 181.3 ? <g transform={`translate(285,140) scale(${pop(t, 181.3) * 0.55})`}><Moon t={t} /></g> : null}
      {t > 179.9 && t < 183.0 ? <g transform={`translate(560,170) scale(${pop(t, 179.9) * 0.6}) rotate(${osc(t, 2, 3)})`}><CalendarCard day="SELASA" circle={1} label="HARUS HARI" /></g> : null}
      <Character kind="agen" pose={g} t={t} seed={3} talk={agenTalk(t)}
        itemR={() => (hasMoney ? <g transform="translate(0,-6)"><MoneyFan t={t} /></g> : null)} />
      <Character kind="pico" pose={p} t={t} talk={picoTalk(t)} />
      <PopLabel t={t} t0={176.6} t1={177.8} x={420} y={110} text="ADA DONG!" bg="#43a047" size={36} />
      <PopLabel t={t} t0={178.2} t1={182.8} x={760} y={110} text="ketabrak METEOR…" bg="#5d4037" size={30} />
      <PopLabel t={t} t0={180.1} t1={182.8} x={760} y={180} text="…di hari SELASA…" bg="#3f7fd6" size={26} rot={3} />
      <PopLabel t={t} t0={181.5} t1={182.8} x={760} y={245} text="…pas BULAN PURNAMA" bg="#f9a825" size={26} rot={-2} />
      {between(t, 183.1, 184.0) ? <text x={p.x} y={170} fontFamily={FONT} fontWeight={900} fontSize={80} textAnchor="middle" fill="#1b1b1b" opacity={pop(t, 183.1)}>. . .</text> : null}
      <PopLabel t={t} t0={184.5} t1={186.7} x={840} y={110} text="Rp 1,8 JUTA ke mana?" bg="#1b1b1b" color="#ffcc33" size={30} />
      <PopLabel t={t} t0={187.3} t1={188.8} x={420} y={110} text="buat operasional" bg="#2b3a67" size={30} />
      <PopLabel t={t} t0={190.3} t1={193.9} x={420} y={110} text="KOMISI: CAIR ✓" bg="#43a047" size={34} />
      {hasMoney ? <Spark t={t} t0={189.9} x={g.x + 80} y={g.y - 260} r={50} /> : null}
    </g>
  );
};

// ───────────────────────── PENUTUP 194.43–208.3 s
export const Penutup: React.FC<{t: number}> = ({t}) => {
  const BX = 620;
  let p = animate(t, [
    [194.43, {x: BX, y: 640, s: 1.25, face: 1, ...SIT, aRs: 0.6, aRe: 1.5, aLs: -0.4, aLe: -1.2, eye: 0.85, mouth: 0, headTilt: 0.06, pupX: 0.4}],
    [195.6, {headTilt: 0.06}],
    [196.4, {headTilt: -0.12, pupY: -0.6, pupX: -0.6}],
    [198.6, {headTilt: -0.12}],
    [199.0, {headTilt: 0.1, eye: 0.8, pupY: 0, pupX: 0.8, brow: 0.6, mouth: -0.4}],
    [199.6, {aRs: 0.6, aLs: -0.4}],
    [200.0, {aRs: 0.9, aRe: 1.6, aLs: -1.2, aLe: -1.9, eye: 1.1, mouth: 0.7, brow: 0, headTilt: 0}],
    [201.0, {pupX: 0.6}],
    [201.4, {pupX: 1, pupY: -0.6, eye: 1.4, mouth: 1.0, headTurn: 0.4}],
    [203.2, {eye: 1.4, headTurn: 0.4}],
    [203.6, {headTurn: 0, pupX: 0, pupY: 0, eye: 0.9, mouth: 0.9, blush: 1, headTilt: 0.18}],
    [205.3, {...SIT, x: BX, sq: 0, bob: 0, aLs: -1.2}],
    [205.6, {sq: 0.1, lean: 0.2}],
    [205.9, {...STAND, sq: -0.08, bob: -26, lean: 0, aLs: -0.4, aLe: -0.6, headTilt: 0, blush: 0.4, eye: 1.2, mouth: 0.9}],
    [206.2, {sq: 0, bob: 0}],
    [207.0, {s: 1.25, y: 640, x: BX}],
    [207.5, {s: 1.6, y: 760, x: 660, aRs: 0.8, aRe: 2.0, aLs: -0.8, aLe: -2.0, eye: 1.4, brow: -0.6, sweat: 1, mouth: 1.1}],
  ]);
  if (between(t, 203.6, 205.3)) p = {...p, lean: p.lean + osc(t, 3, 0.05), headTilt: p.headTilt + osc(t, 3, 0.08)};
  const btn: [number, number] = [260, 180];
  const pointW = clamp(track(t, [[205.9, 0], [206.2, 1], [207.0, 1], [207.3, 0]]));
  if (pointW > 0) p = {...p, aLs: lerp(p.aLs, aim('pico', p, 'L', btn[0], btn[1]), pointW), aLe: lerp(p.aLe, -0.05, pointW), fingersL: pointW > 0.5 ? 1 : 0, headTurn: -0.5 * pointW, pupX: -pointW};
  if (t > 207.5) p = {...p, aRs: p.aRs + osc(t, 9, 0.08), aLs: p.aLs + osc(t, 9, 0.08), headTilt: osc(t, 3, 0.1)};
  const pile = Math.floor(clamp((t - 201.0) / 1.4) * 42);
  return (
    <g>
      <PicoRoom t={t} bx={BX} night={0.55} poster="MIE = SETIA" />
      <g transform="translate(1040,600)"><NoodlePile n={pile} t={t} cols={6} /></g>
      <Character kind="pico" pose={p} t={t} talk={picoTalk(t)}
        itemR={() => (t < 205.6 ? <g transform="translate(0,-14)"><NoodleCup t={t} /></g> : null)} />
      <Thought t={t} t0={196.2} t1={199.5} x={940} y={210} tailX={-170} tailY={110}>
        <g transform="translate(-50,0) scale(0.7)"><Meteor t={(t % 1.2) + 10} t0={10} x0={-90} y0={-60} x1={60} y1={40} dur={1.2} /></g>
        <text x={50} y={-6} fontFamily={FONT} fontWeight={900} fontSize={20} textAnchor="middle" fill="#333">didoain</text>
        <text x={50} y={22} fontFamily={FONT} fontWeight={900} fontSize={20} textAnchor="middle" fill="#e53935">nggak ketabrak</text>
      </Thought>
      <PopLabel t={t} t0={194.8} t1={196.1} x={620} y={110} text="Rp 1,8 JUTA / TAHUN…" bg="#3f7fd6" size={30} />
      <PopLabel t={t} t0={201.9} t1={203.4} x={1040} y={140} text="600 BUNGKUS" bg="#fb8c00" size={34} />
      <PopLabel t={t} t0={203.5} t1={205.4} x={1000} y={140} text="mie nggak pernah nolak" bg="#ff4d6d" size={28} />
      {between(t, 203.5, 205.5) ? <g transform={`translate(${p.x + 130},${300 - (t - 203.5) * 40}) scale(${pop(t, 203.5) * 1.4})`}><Heart /></g> : null}
      <SubscribeBtn t={t} t0={205.7} x={btn[0]} y={btn[1]} />
      <PopLabel t={t} t0={207.4} t1={208.3} x={960} y={170} text="GRATIS, KAN?!" bg="#e53935" size={46} rot={4} />
    </g>
  );
};

// ───────────────────────── OUTRO 208.3–220.3 s
export const Outro: React.FC<{t: number}> = ({t}) => {
  const O = 208.3;
  let p = animate(t, [
    [O, {x: 640, y: 690, s: 1.2, face: 1, mouth: 0.8, aRs: 2.6, aRe: 0.5}],
    [O + 2.4, {aRs: 2.6}],
    [O + 2.8, {aRs: 0.12, aRe: 0.15}],
    [O + 5.6, {}],
    [O + 5.9, {}],
    [O + 8.6, {}],
    [O + 9.0, {aRs: 2.6, aRe: 0.5}],
  ]);
  const ptL = clamp(track(t, [[O + 2.5, 0], [O + 2.9, 1], [O + 5.4, 1], [O + 5.8, 0]]));
  const ptR = clamp(track(t, [[O + 5.8, 0], [O + 6.2, 1], [O + 8.4, 1], [O + 8.8, 0]]));
  if (ptL > 0) p = {...p, aLs: lerp(p.aLs, aim('pico', p, 'L', 330, 360), ptL), aLe: lerp(p.aLe, 0, ptL), fingersL: ptL > 0.5 ? 1 : 0, pupX: -ptL, headTurn: -0.5 * ptL};
  if (ptR > 0) p = {...p, aRs: lerp(p.aRs, aim('pico', p, 'R', 950, 360), ptR), aRe: lerp(p.aRe, 0, ptR), fingersR: ptR > 0.5 ? 1 : 0, pupX: ptR, headTurn: 0.5 * ptR};
  if (t < O + 2.4 || t > O + 9.0) p = {...p, aRe: p.aRe + osc(t, 9.3, 0.5), aRs: p.aRs + osc(t, 2.1, 0.2)};
  p = {...p, bob: p.bob - Math.abs(osc(t, 4.5, 14)), sq: p.sq + osc(t, 9, 0.03)};
  return (
    <g>
      <TitleBG6 t={t} />
      <g transform={`translate(640,110) scale(${pop(t, O + 0.2)})`}>
        <text x={0} y={0} fontFamily={FONT} fontWeight={900} fontSize={64} textAnchor="middle" fill="#1b1b1b" stroke="#fff" strokeWidth={9} paintOrder="stroke">MAKASIH UDAH NONTON!</text>
      </g>
      <SubscribeBtn t={t} t0={O + 0.5} x={330} y={360} s={0.95} />
      <g transform={`translate(950,360) scale(${pop(t, O + 0.9)}) rotate(${osc(t, 2, 2)})`}>
        <rect x={-170} y={-110} width={340} height={200} rx={18} fill="#1b1b1b" stroke="#fff" strokeWidth={5} />
        <text x={0} y={-60} fontFamily={FONT} fontWeight={900} fontSize={26} textAnchor="middle" fill="#ffcc33">EPISODE BERIKUTNYA</text>
        <text x={0} y={30} fontFamily={FONT} fontWeight={900} fontSize={80} textAnchor="middle" fill="#fff">???</text>
      </g>
      <g transform="translate(640,712)">
        <text x={0} y={0} fontFamily={FONT} fontWeight={700} fontSize={16} textAnchor="middle" fill="#fff" opacity={0.85}>Komedi/satir soal “S&amp;K berlaku” — bukan saran keuangan. Nama &amp; angka fiktif.</text>
      </g>
      <Character kind="pico" pose={p} t={t} talk={0} />
    </g>
  );
};
