import React from 'react';
import {Character, aim, handPos, walk} from './rig';
import {animate, Bulb, Stamp, SubscribeBtn, Thought} from './common';
import {between, clamp, lerp, picoTalk, pop, track} from './lib';
import {Egg, FONT, Noodle, PopLabel, Spark} from './props';
import {Garden, GateFront, GateYard, Room, Storefront, Street, TitleBG} from './bg';

const osc = (t: number, f: number, a: number) => Math.sin(t * f) * a;

const Card: React.FC<{t: number; t0: number; t1: number; n: string; text: string}> = ({t, t0, t1, n, text}) => {
  if (t < t0 || t > t1) return null;
  const k = pop(t, t0, 0.4) * (1 - clamp((t - t1 + 0.25) / 0.25));
  return (
    <g transform={`translate(640,90) scale(${k}) rotate(${osc(t, 2.5, 2)})`}>
      <rect x={-300} y={-50} width={600} height={100} rx={22} fill="#ffcc33" stroke="#1b1b1b" strokeWidth={6} />
      <rect x={-290} y={-40} width={120} height={80} rx={16} fill="#1b1b1b" />
      <text x={-230} y={16} fontFamily={FONT} fontWeight={900} fontSize={40} textAnchor="middle" fill="#ffcc33">{n}</text>
      <text x={60} y={16} fontFamily={FONT} fontWeight={900} fontSize={40} textAnchor="middle" fill="#1b1b1b">{text}</text>
    </g>
  );
};

const Pot: React.FC<{noodleIn: number}> = ({noodleIn}) => (
  <g>
    {noodleIn > 0 ? <g transform={`translate(0,${-40 + noodleIn * 30}) rotate(10)`}><Noodle s={0.8} /></g> : null}
    <ellipse cx={0} cy={-46} rx={62} ry={14} fill="#5e4129" />
    <path d="M-66,-50 L66,-50 L50,30 L-50,30 Z" fill="#c0703a" stroke="#7a4220" strokeWidth={4} />
    <rect x={-70} y={-58} width={140} height={18} rx={6} fill="#d0804a" stroke="#7a4220" strokeWidth={4} />
  </g>
);

const WaterCan: React.FC<{tilt: number}> = ({tilt}) => (
  <g transform={`rotate(${tilt})`}>
    <rect x={-6} y={-6} width={56} height={42} rx={8} fill="#4fa3d1" stroke="#2a6a8e" strokeWidth={3} />
    <path d="M48,4 L86,-18 L90,-12 L52,14 Z" fill="#4fa3d1" stroke="#2a6a8e" strokeWidth={3} />
    <path d="M-2,-6 Q20,-34 44,-6" stroke="#2a6a8e" strokeWidth={5} fill="none" />
  </g>
);

const Crate: React.FC = () => (
  <g>
    <rect x={-75} y={-92} width={150} height={92} rx={6} fill="#c8955b" stroke="#7a5230" strokeWidth={4} />
    <line x1={-75} y1={-46} x2={75} y2={-46} stroke="#7a5230" strokeWidth={3} />
    <line x1={-70} y1={-88} x2={70} y2={-4} stroke="#7a5230" strokeWidth={3} />
  </g>
);

// ───────────────────────── SCENE 4 — montase ide 114.24–151.44 s
export const Scene4: React.FC<{t: number}> = ({t}) => {
  // Part A: thinking (114.24–117.65)
  if (t < 117.65) {
    let p = animate(t, [
      [114.24, {x: 470, y: 690, s: 1.35, face: 1, pupY: -0.8, pupX: 0.5, headTilt: -0.1, brow: -0.2}],
      [115.4, {x: 760}],
      [115.6, {face: 1}],
      [115.9, {face: -1}],
      [117.0, {x: 600}],
      [117.15, {eye: 1, mouth: 0}],
      [117.3, {eye: 1.4, mouth: 1.0, sq: -0.1, bob: -35, aLs: -2.5, aLe: -0.4, headTilt: 0, pupY: -1}],
      [117.55, {sq: 0.05, bob: 0}],
    ]);
    if (t < 117.15) p = {...p, aRs: 0.45, aRe: 2.45 + osc(t, 6, 0.1)};
    return (
      <g>
        <Room t={t} />
        <Character kind="pico" pose={p} t={t} talk={picoTalk(t)} />
        <g transform={`translate(${p.x},${p.y - 470})`}><Bulb t={t} t0={117.2} /></g>
        <Thought t={t} t0={114.6} t1={117.1} x={p.x + 170} y={200} tailX={-150} tailY={120}>
          <text x={0} y={-4} fontFamily={FONT} fontWeight={900} fontSize={24} textAnchor="middle" fill="#333">gimana biar</text>
          <text x={0} y={30} fontFamily={FONT} fontWeight={900} fontSize={21} textAnchor="middle" fill="#e53935">NGGAK KENA PAJAK?</text>
        </Thought>
      </g>
    );
  }
  // Part B: barter (117.65–131.3)
  if (t < 131.3) {
    let p = animate(t, [
      [117.65, {x: -150, y: 692, s: 1.25, face: 1, aRs: 0.15, aRe: 0.4, mouth: 0.6}],
      [120.3, {x: 360}],
      [122.2, {aRs: 0.15}],
      [122.6, {aRs: 1.5, aRe: 0.1, lean: 0.08, pupX: 1, pupY: -0.4}],
      [123.6, {aLs: -0.12}],
      [124.0, {aLs: 1.4, aLe: 0.2}],
      [124.7, {aLs: 1.4}],
      [125.0, {aLs: -2.2, aLe: -0.5, fingersL: 1, mouth: 0.9}],
      [126.6, {aLs: -2.2}],
      [127.1, {aLs: -0.2, aLe: -0.3, fingersL: 0, aRs: 0.4, aRe: 0.3, lean: -0.03, mouth: -1, brow: -0.7, sweat: 0.8, eye: 1.1}],
      [128.7, {eye: 1.35, mouth: 1.0}],
      [130.3, {eye: 1.0, mouth: -1, headNod: 8, headTilt: 0.12}],
    ]);
    let n = animate(t, [
      [117.65, {x: 960, y: 560, s: 1.25, face: -1, aLs: 0.4, aLe: 2.2, mouth: 0.5}],
      [119.8, {x: 960}],
      [121.8, {x: 735}],
      [127.0, {aRs: 0.12, mouth: 0.5, brow: 0}],
      [127.3, {aRs: 1.7, aRe: 0.7, mouth: -0.6, brow: 1}],
      [128.5, {aRs: 1.7, aLs: 0.4, aLe: 2.2}],
      [128.8, {aRs: 0.2, aRe: 0.3, aLs: 0.9, aLe: 1.6, mouth: 0.7, headTilt: -0.1}],
    ], {seed: 5});
    if (between(t, 127.3, 128.5)) n = {...n, headTurn: osc(t, 12, 0.9), aRe: n.aRe + osc(t, 14, 0.5)};
    const noodleInHand = t < 131.3;
    const he = handPos('tetangga', n, 'L');
    return (
      <g>
        <GateYard t={t} gateOpen={0} />
        <Character kind="tetangga" pose={n} t={t} seed={5} itemL={() => <g transform="translate(0,-14)"><Egg s={t > 128.8 ? 1.3 : 1} /></g>} />
        <GateFront />
        {t > 128.8 ? <Spark t={t} t0={128.8} x={he[0]} y={he[1] - 20} r={50} /> : null}
        <Character kind="pico" pose={p} t={t} talk={picoTalk(t)} itemR={(a, d, f) => (noodleInHand ? <g transform="translate(6,-6)"><Noodle flip={f} /></g> : null)} />
        <Card t={t} t0={117.7} t1={121.0} n="#1" text="BARTER" />
        <PopLabel t={t} t0={122.6} t1={124.8} x={560} y={120} text="1 MIE = 1 TELUR?" bg="#43a047" size={34} />
        <PopLabel t={t} t0={125.0} t1={126.9} x={560} y={120} text="nggak ada struk = nggak ada pajak!" bg="#3f7fd6" size={26} />
        <PopLabel t={t} t0={127.3} t1={128.6} x={900} y={150} text="NGGAK MAU!" bg="#e53935" size={38} />
        <PopLabel t={t} t0={128.9} t1={131.2} x={900} y={150} text="TELUR > MIE" bg="#fb8c00" size={40} rot={5} />
      </g>
    );
  }
  // Part C: plant noodles (131.3–140.6)
  if (t < 140.6) {
    let p = animate(t, [
      [131.3, {x: 560, y: 692, s: 1.3, face: 1, mouth: 0.4}],
      [132.3, {}],
      [133.0, {lLh: 1.45, lLk: -2.5, lRh: 1.05, lRk: -2.15, lean: 0.35, aRs: 1.2, aRe: 0.4, pupY: 0.9, pupX: 0.8, mouth: 0.3}],
      [134.9, {aRs: 1.2}],
      [135.2, {aRs: 1.6, aRe: 0.1}],
      [135.9, {aRs: 0.6, aRe: 0.4}],
      [136.3, {lLh: 0.04, lLk: 0, lRh: -0.04, lRk: 0, lean: 0.05, aRs: 1.3, aRe: 0.2}],
      [138.6, {aRs: 1.3, pupY: 0.8}],
      [139.0, {aRs: 0.8, aRe: 1.7, aLs: -0.8, aLe: -1.7, mouth: -0.6, brow: -0.6, eye: 1.25, pupY: 0, pupX: 0, headTilt: 0.15}],
    ]);
    if (between(t, 133.0, 134.9)) p = {...p, aRs: p.aRs + Math.abs(osc(t, 8.3, 0.55)), aRe: p.aRe + Math.abs(osc(t, 8.3, 0.3)), headNod: p.headNod + osc(t, 8.3, 4), lean: p.lean + osc(t, 2.3, 0.08), aLs: p.aLs + osc(t, 2.3, 0.3)};
    if (between(t, 137.4, 139.0)) p = {...p, lLh: 0.04 + Math.max(0, osc(t, 10, 0.25))};
    if (between(t, 139.0, 140.6)) p = {...p, headTilt: p.headTilt + osc(t, 5, 0.1)};
    const day = Math.max(1, Math.floor(track(t, [[137.0, 1], [139.0, 30]])));
    const canTilt = track(t, [[136.6, 0], [136.9, -38], [138.5, -38], [138.8, 0]]);
    return (
      <g>
        <Garden t={t} day={day} />
        <Character kind="pico" pose={p} t={t} talk={picoTalk(t)}
          itemR={(a, d, f) => (between(t, 134.9, 135.9) ? <Noodle flip={f} s={0.9} /> : t > 136.4 && t < 139 ? <g transform="translate(-10,-14)"><WaterCan tilt={canTilt} /></g> : t < 134.9 ? <rect x={-4} y={0} width={8} height={40} fill="#666" /> : null)} />
        <g transform="translate(740,690)"><Pot noodleIn={clamp((t - 135.8) / 0.8)} /></g>
        {between(t, 136.9, 138.5)
          ? Array.from({length: 6}).map((_, i) => {
              const ph = ((t * 2.5 + i / 6) % 1);
              const h = handPos('pico', p, 'R');
              return <circle key={i} cx={lerp(h[0] + 70, 745, ph)} cy={lerp(h[1] - 10, 640, ph) - Math.sin(ph * Math.PI) * 30} r={6} fill="#7fd0ff" />;
            })
          : null}
        <Card t={t} t0={132.4} t1={135.0} n="#2" text="NANAM MIE" />
        <PopLabel t={t} t0={137.0} t1={139.0} x={560} y={120} text="panennya… kapan?" bg="#7cb342" size={32} />
        {t > 139.2 ? [0, 1, 2].map((i) => <text key={i} x={700 + i * 40} y={560 - i * 20 - osc(t + i, 4, 8)} fontFamily={FONT} fontWeight={900} fontSize={44 + i * 6} fill="#e53935" opacity={pop(t, 139.2 + i * 0.12)}>?</text>) : null}
        <PopLabel t={t} t0={139.3} t1={140.6} x={560} y={120} text="MIE NGGAK TUMBUH!" bg="#e53935" size={34} />
      </g>
    );
  }
  // Part D: statue + satpam (140.6–151.44)
  const run = (tt: number) => tt > 149.0 && tt < 150.0;
  let p = animate(t, [
    [140.6, {x: -150, y: 692, s: 1.25, face: 1, mouth: 0.4}],
    [142.1, {x: 255}],
    [142.4, {sq: -0.12}],
    [142.75, {x: 380, y: 600, sq: 0.05, bob: -60}],
    [143.0, {bob: 0, sq: 0}],
    [143.4, {aRs: 2.95, aRe: 0.1, aLs: -0.95, aLe: 2.4, lLh: 0.28, lRh: -0.28, headTilt: -0.12, eye: 0.85, mouth: 0, brow: 0.2}],
    [148.0, {eye: 0.85, pupX: 0, sweat: 0.9}],
    [148.25, {eye: 1.55, pupX: 1, mouth: 1.2, brow: -0.7}],
    [148.85, {x: 380, y: 600, face: 1}],
    [149.05, {x: 330, y: 692, face: -1, aRs: 0.3, aRe: 0.4, aLs: -0.3, aLe: -0.4, lLh: 0.04, lRh: -0.04, headTilt: 0}],
    [149.95, {x: 110, sweat: 1}],
    [150.2, {face: 1, lean: 0.22, mouth: 0.4, eye: 1.1, brow: -0.4, headTurn: 0, pupX: 0}],
  ], {run});
  if (between(t, 143.4, 148.0)) p = {...p, aRs: p.aRs + osc(t, 31, 0.025) + osc(t, 1.3, 0.12), headTilt: p.headTilt + osc(t, 1.7, 0.08), pupX: Math.sin(t * 2.4) > 0 ? 0.9 : -0.9, sweat: clamp((t - 145) / 2) * 0.9};
  if (t > 150.2) p = {...p, bob: p.bob - Math.abs(osc(t, 7, 6)), headNod: p.headNod + osc(t, 7, 3)};
  let g = animate(t, [
    [140.6, {x: 1460, y: 692, s: 1.3, face: -1, mouth: 0.2, brow: 0.4}],
    [145.1, {x: 1460}],
    [148.3, {x: 680}],
    [148.5, {}],
    [148.8, {brow: 0.9, mouth: 1.0}],
    [149.4, {aRs: 0.12}],
    [149.8, {aRs: 2.7, aRe: 1.5, headTilt: 0.22, brow: -0.3, mouth: -0.4, face: -1}],
  ], {seed: 7});
  if (between(t, 148.5, 149.5)) g = {...g, aRs: aim('satpam', g, 'R', p.x, p.y - 220), aRe: 0.05};
  if (t > 149.8) g = {...g, aRe: g.aRe + osc(t, 12, 0.3)};
  return (
    <g>
      <Storefront t={t} />
      <g transform="translate(380,692)"><Crate /></g>
      <Character kind="satpam" pose={g} t={t} seed={7} />
      <Character kind="pico" pose={p} t={t} talk={picoTalk(t)} />
      {t > 149.9 ? <text x={g.x + 10} y={g.y - 470} fontFamily={FONT} fontWeight={900} fontSize={60} fill="#1d2b52" opacity={pop(t, 149.9)}>?</text> : null}
      <Card t={t} t0={141.7} t1={144.8} n="#3" text="JADI PATUNG" />
      <PopLabel t={t} t0={145.4} t1={148.2} x={760} y={230} text="patung nggak bayar pajak… kan?" bg="#1b1b1b" color="#ffcc33" size={26} />
      {t > 148.3 && t < 149.3 ? <PopLabel t={t} t0={148.3} t1={149.2} x={760} y={230} text="PRIIIT!" bg="#1d2b52" size={40} /> : null}
      <Stamp t={t} t0={150.3} x={430} y={250} text="GAGAL" />
    </g>
  );
};

// ───────────────────────── SCENE 5 — kesadaran 151.44–179.84 s
export const Scene5: React.FC<{t: number}> = ({t}) => {
  const walkAmt = clamp(track(t, [[151.44, 1], [161.9, 1], [162.3, 0], [178.9, 0], [179.3, 1]]));
  const camX = 150 * (clamp(t, 151.44, 162.1) - 151.44) + (t > 179.1 ? 150 * (t - 179.1) : 0);
  const lampX = (i: number) => 200 + i * 380 - camX * 0.8;
  let p = animate(t, [
    [151.44, {x: 520, y: 692, s: 1.3, face: 1, mouth: 0.3, pupX: 0.6}],
    [153.8, {pupY: 0.9, pupX: 0.4, headNod: 6}],
    [156.9, {pupY: 0.9}],
    [157.3, {pupY: -1, headTilt: -0.15, headNod: 0}],
    [159.3, {pupY: -1}],
    [159.6, {pupY: 0, pupX: 1, headTilt: 0}],
    [162.2, {eye: 1, mouth: 0.3}],
    [162.45, {eye: 1.35, mouth: 1.0, sq: -0.06}],
    [162.7, {sq: 0}],
    [163.0, {aRs: 0.12, aRe: 0.15}],
    [165.9, {}],
    [166.3, {}],
    [167.6, {}],
    [168.2, {aRs: 0.5, aRe: 2.0, aLs: 0.6, aLe: 1.7, eye: 0.9, mouth: -0.5, brow: 0.5, pupX: 0, headTurn: 0}],
    [171.9, {aRs: 0.5}],
    [172.4, {aRs: 0.6, aRe: 1.4, aLs: -0.6, aLe: -1.4, brow: -0.2, mouth: 0.2, eye: 1, headTilt: 0.1}],
    [174.0, {aRs: 0.6}],
    [174.4, {aRs: 2.5, aRe: 0.3, fingersR: 1, aLs: -0.12, aLe: -0.15, brow: 0.7, headTilt: 0}],
    [178.8, {aRs: 2.5}],
    [179.2, {aRs: 0.12, aRe: 0.15, fingersR: 0, brow: 0, mouth: 0.5}],
  ]);
  p = walk(p, t, walkAmt);
  const aimW = clamp(track(t, [[163.0, 0], [163.4, 1], [165.8, 1], [166.3, 0.999], [167.6, 1], [168.0, 0]]));
  const target: [number, number] = t < 166.1 ? [700, 650] : [lampX(5) - 30, 205];
  if (aimW > 0.001) p = {...p, aRs: lerp(p.aRs, aim('pico', p, 'R', target[0], target[1]), aimW), aRe: lerp(p.aRe, 0.05, aimW), fingersR: aimW > 0.5 ? 1 : 0, pupY: t < 166.1 ? lerp(p.pupY, 0.9, aimW) : lerp(p.pupY, -1, aimW)};
  if (between(t, 169.8, 171.9)) p = {...p, headNod: p.headNod + Math.abs(osc(t, 5, 7))};
  if (between(t, 172.4, 174.4)) p = {...p, aLs: p.aLs + osc(t, 3.3, 0.35), aRs: p.aRs - osc(t, 3.3, 0.35), headTilt: p.headTilt + osc(t, 2.4, 0.16), bob: p.bob + Math.abs(osc(t, 3.3, 6)), lean: p.lean + osc(t, 1.7, 0.05)};
  if (between(t, 177.2, 178.8)) p = {...p, aRe: p.aRe + osc(t, 12, 0.35), headNod: p.headNod + Math.abs(osc(t, 6, 5))};
  return (
    <g>
      <Street t={t} camX={camX} lampsOn={157.3} asphaltShine={clamp(track(t, [[153.5, 0], [154.2, 1], [157, 1], [157.6, 0]]))} schoolOn={t > 159.6 ? 1 : 0} />
      {[0, 1, 2, 3, 4].map((i) => <Spark key={i} t={t} t0={154.2 + i * 0.35} x={300 + i * 190} y={560 + (i % 2) * 70} color="#ffffff" r={36} />)}
      <Character kind="pico" pose={p} t={t} talk={picoTalk(t)} />
      <PopLabel t={t} t0={154.3} t1={157.0} x={900} y={540} text="baru diaspal" bg="#455a64" size={30} />
      <PopLabel t={t} t0={157.5} t1={159.4} x={900} y={130} text="lampu jalan nyala" bg="#f9a825" size={30} />
      <PopLabel t={t} t0={159.9} t1={162.2} x={900} y={130} text="sekolah masih buka" bg="#7a2f20" size={30} />
      <PopLabel t={t} t0={163.4} t1={168.0} x={980} y={110} text="pajak → jalan & lampu" bg="#2e7d32" size={32} />
      <Thought t={t} t0={174.6} t1={178.8} x={880} y={230} tailX={-170} tailY={120}>
        <rect x={-80} y={-26} width={160} height={40} rx={16} fill="#e3f2fd" stroke="#64b5f6" strokeWidth={4} />
        <text x={0} y={44} fontFamily={FONT} fontWeight={900} fontSize={19} textAnchor="middle" fill="#1565c0">KASUR = KEBUTUHAN</text>
      </Thought>
    </g>
  );
};

// ───────────────────────── PENUTUP 179.84–207.37 s
export const Penutup: React.FC<{t: number}> = ({t}) => {
  const framed = t > 181.6;
  let p = animate(t, [
    [179.84, {x: 680, y: 692, s: 1.3, face: 1, mouth: 0.4, pupX: 1, pupY: -0.6, headTilt: -0.1}],
    [180.2, {aRs: 0.12, aRe: 0.15}],
    [180.6, {aRs: 2.4, aRe: 0.1}],
    [182.5, {aRs: 2.4}],
    [182.9, {aRs: 0.12, aRe: 0.15, aLs: -0.95, aLe: 2.4}],
    [183.3, {x: 680}],
    [184.4, {x: 560, brow: -0.4, mouth: -0.2}],
    [184.8, {aRs: 0.12}],
    [185.1, {aRs: 2.0, aRe: 0.05, fingersR: 1, brow: 0.3, mouth: 0.3}],
    [186.2, {aRs: 2.0}],
    [186.5, {aRs: 0.12, aRe: 0.15, fingersR: 0, aLs: -0.12, aLe: -0.15, pupX: 0, pupY: 0, headTilt: 0, brow: 0, mouth: 0.6}],
    [186.9, {aRs: 2.2, aRe: 0.5}],
    [187.6, {aLs: -2.2, aLe: -0.5}],
    [189.6, {aRs: 2.2, aLs: -2.2}],
    [189.9, {aRs: 2.8, aRe: 0.2, aLs: -1.4, aLe: -0.6, headTurn: 0.5, pupX: 1}],
    [190.8, {aRs: 2.8, aLs: -1.4}],
    [191.1, {aRs: 1.4, aRe: 0.6, aLs: -2.8, aLe: -0.2, headTurn: -0.5, pupX: -1}],
    [192.3, {aRs: 1.4, aLs: -2.8}],
    [192.7, {aRs: 2.6, aRe: 0.5, aLs: -0.12, aLe: -0.15, headTurn: 0, pupX: 0, mouth: 0.9}],
    [197.1, {aRs: 2.6}],
    [197.5, {aRs: 0.12, aRe: 0.15}],
    [200.8, {}],
    [201.1, {aRs: 0.8, aRe: 2.0, aLs: -0.8, aLe: -2.0, eye: 1.4, sweat: 1, mouth: 1, brow: -0.6}],
    [202.5, {aRs: 0.8}],
    [202.8, {aRs: 2.6, aRe: 0.4, aLs: -2.6, aLe: -0.4, eye: 1, sweat: 0, brow: 0, mouth: 0.9}],
    [203.5, {aRs: 2.6, x: 560, y: 692, s: 1.3}],
    [204.2, {aRs: -0.1, aRe: -2.5, aLs: 0.1, aLe: 2.5, s: 1.6, y: 770, x: 600, brow: -0.8, eye: 1.3, lean: 0.06}],
  ]);
  if (between(t, 192.9, 197.1) || between(t, 202.8, 203.5)) p = {...p, aRe: p.aRe + osc(t, 9.3, 0.55), aRs: p.aRs + osc(t, 2.1, 0.25), aLe: p.aLe - (t > 202.8 ? osc(t, 9.3, 0.5) : 0), lean: p.lean + osc(t, 2.1, 0.06), headTilt: p.headTilt + osc(t, 2.1, 0.12), bob: p.bob - Math.abs(osc(t, 3.1, 8))};
  const btn: [number, number] = [300, 200];
  const pointW = clamp(track(t, [[197.4, 0], [197.8, 1], [200.6, 1], [200.9, 0]]));
  if (pointW > 0) p = {...p, aLs: lerp(p.aLs, aim('pico', p, 'L', btn[0], btn[1]), pointW), aLe: lerp(p.aLe, -0.05, pointW), fingersL: pointW > 0.5 ? 1 : 0, bob: p.bob - Math.abs(osc(t, 6, 6)) * pointW, headTurn: -0.5 * pointW, pupX: -pointW};
  if (t > 204.2) p = {...p, aRs: p.aRs + osc(t, 9, 0.06), aLs: p.aLs + osc(t, 9, 0.06), headTilt: osc(t, 3, 0.1)};
  const frameK = pop(t, 181.6, 0.45);
  const noodles = between(t, 186.9, 192.5);
  const hR = handPos('pico', p, 'R');
  const hL = handPos('pico', p, 'L');
  return (
    <g>
      <Room t={t} night={0.6} bed wall="#f3e6d2"
        frame={
          <g transform="translate(830,215)">
            <rect x={-95} y={-120} width={190} height={240} rx={6} fill="#c9a227" stroke="#8a6d12" strokeWidth={5} />
            <rect x={-80} y={-105} width={160} height={210} fill="#fffdf0" />
            {framed ? (
              <g transform={`scale(${frameK})`}>
                <rect x={-40} y={-96} width={80} height={190} fill="#fff" stroke="#bbb" strokeWidth={2} />
                {Array.from({length: 11}).map((_, i) => <line key={i} x1={-32} y1={-80 + i * 15} x2={i % 3 ? 26 : 10} y2={-80 + i * 15} stroke={i === 2 ? '#e53935' : '#999'} strokeWidth={3} />)}
                <rect x={-36} y={-110} width={30} height={12} fill="#ffe082" opacity={0.85} transform="rotate(-20)" />
                <rect x={8} y={-112} width={30} height={12} fill="#ffe082" opacity={0.85} transform="rotate(18)" />
              </g>
            ) : null}
            {t > 182.0 ? (
              <g transform={`translate(0,135) scale(${pop(t, 182.0)})`}>
                <path d="M-90,-18 L90,-18 L78,0 L90,18 L-90,18 L-78,0 Z" fill="#e53935" />
                <text x={0} y={9} fontFamily={FONT} fontWeight={900} fontSize={22} textAnchor="middle" fill="#fff">PENGINGAT</text>
              </g>
            ) : null}
          </g>
        } />
      <Spark t={t} t0={181.6} x={830} y={215} r={90} />
      <Character kind="pico" pose={p} t={t} talk={picoTalk(t)}
        itemR={(a, d, f) => (between(t, 180.3, 181.6) ? <g transform="translate(0,-60)"><rect x={-20} y={-50} width={40} height={100} fill="#fff" stroke="#bbb" strokeWidth={2} /></g> : noodles && t > 186.9 ? <Noodle flip={f} /> : null)}
        itemL={(a, d, f) => (noodles && t > 187.6 ? <Noodle flip={f} /> : null)} />
      {t > 189.8 && t < 192.5 ? <PopLabel t={t} t0={189.8} t1={192.4} x={hR[0] + 40} y={hR[1] - 80} text="buat dimakan" bg="#43a047" size={26} /> : null}
      {t > 191.0 && t < 192.5 ? <PopLabel t={t} t0={191.0} t1={192.4} x={hL[0] - 40} y={hL[1] - 80} text="buat negara" bg="#e53935" size={26} /> : null}
      <SubscribeBtn t={t} t0={197.4} x={btn[0]} y={btn[1]} />
      <PopLabel t={t} t0={201.1} t1={202.7} x={900} y={430} text="eh, bikin video!" bg="#1b1b1b" color="#ffcc33" size={28} />
      <PopLabel t={t} t0={202.9} t1={203.6} x={900} y={360} text="DADAH!" bg="#3f7fd6" size={40} />
      <PopLabel t={t} t0={204.4} t1={207.4} x={960} y={170} text="GRATIS, KAN?!" bg="#e53935" size={46} rot={4} />
    </g>
  );
};

// ───────────────────────── OUTRO 207.37–219.37 s
export const Outro: React.FC<{t: number}> = ({t}) => {
  let p = animate(t, [
    [207.37, {x: 640, y: 690, s: 1.2, face: 1, mouth: 0.8, aRs: 2.6, aRe: 0.5}],
    [209.8, {aRs: 2.6}],
    [210.2, {aRs: 0.12, aRe: 0.15}],
    [213.0, {}],
    [213.3, {}],
    [216.0, {}],
    [216.4, {aRs: 2.6, aRe: 0.5}],
  ]);
  const ptL = clamp(track(t, [[209.9, 0], [210.3, 1], [212.8, 1], [213.2, 0]]));
  const ptR = clamp(track(t, [[213.2, 0], [213.6, 1], [215.8, 1], [216.2, 0]]));
  if (ptL > 0) p = {...p, aLs: lerp(p.aLs, aim('pico', p, 'L', 330, 360), ptL), aLe: lerp(p.aLe, 0, ptL), fingersL: ptL > 0.5 ? 1 : 0, pupX: -ptL, headTurn: -0.5 * ptL};
  if (ptR > 0) p = {...p, aRs: lerp(p.aRs, aim('pico', p, 'R', 950, 360), ptR), aRe: lerp(p.aRe, 0, ptR), fingersR: ptR > 0.5 ? 1 : 0, pupX: ptR, headTurn: 0.5 * ptR};
  if (t < 209.8 || t > 216.4) p = {...p, aRe: p.aRe + osc(t, 9.3, 0.5), aRs: p.aRs + osc(t, 2.1, 0.2)};
  p = {...p, bob: p.bob - Math.abs(osc(t, 4.5, 14)), sq: p.sq + osc(t, 9, 0.03)};
  return (
    <g>
      <TitleBG t={t} />
      <g transform={`translate(640,110) scale(${pop(t, 207.6)})`}>
        <text x={0} y={0} fontFamily={FONT} fontWeight={900} fontSize={64} textAnchor="middle" fill="#1b1b1b" stroke="#fff" strokeWidth={9} paintOrder="stroke">MAKASIH UDAH NONTON!</text>
      </g>
      <SubscribeBtn t={t} t0={207.9} x={330} y={360} s={0.95} />
      <g transform={`translate(950,360) scale(${pop(t, 208.3)}) rotate(${osc(t, 2, 2)})`}>
        <rect x={-170} y={-110} width={340} height={200} rx={18} fill="#1b1b1b" stroke="#fff" strokeWidth={5} />
        <text x={0} y={-60} fontFamily={FONT} fontWeight={900} fontSize={26} textAnchor="middle" fill="#ffcc33">EPISODE BERIKUTNYA</text>
        <text x={0} y={30} fontFamily={FONT} fontWeight={900} fontSize={80} textAnchor="middle" fill="#fff">???</text>
      </g>
      <Character kind="pico" pose={p} t={t} talk={0} />
    </g>
  );
};
