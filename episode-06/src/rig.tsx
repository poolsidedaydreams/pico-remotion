// SVG character rig: every limb is a pivoted 2-segment chain driven by angles,
// feet are auto-planted on the ground, head has its own pivot (tilt / nod /
// turn), face has animated eyes (scale, pupils, blink), brows and mouth.
import React from 'react';
import {blink, walkPhase} from './lib';

export type Pose = {
  x: number; y: number; s: number; face: number;
  bob: number; lean: number; sq: number;
  headTilt: number; headTurn: number; headNod: number;
  aLs: number; aLe: number; aRs: number; aRe: number;
  lLh: number; lLk: number; lRh: number; lRk: number;
  eye: number; pupX: number; pupY: number; brow: number; mouth: number;
  fingersR: number; fingersL: number; sweat: number; blush: number;
};

export const BASE: Pose = {
  x: 640, y: 640, s: 1, face: 1,
  bob: 0, lean: 0, sq: 0,
  headTilt: 0, headTurn: 0, headNod: 0,
  aLs: -0.12, aLe: -0.15, aRs: 0.12, aRe: 0.15,
  lLh: 0.04, lLk: 0, lRh: -0.04, lRk: 0,
  eye: 1, pupX: 0, pupY: 0, brow: 0, mouth: 0,
  fingersR: 0, fingersL: 0, sweat: 0, blush: 0.4,
};

// Walk cycle limb angles. amt = 0..1 blend (0 = stand still).
export function walk(p: Pose, t: number, amt = 1, speed = 1.9, run = false): Pose {
  if (amt <= 0) return p;
  const ph = walkPhase(t, speed);
  const sw = run ? 0.75 : 0.5;
  const sin = Math.sin(ph);
  const legL = sw * sin;
  const legR = -sw * sin;
  // knee bends while the leg swings forward (passing pose)
  const kL = -(0.15 + 0.7 * Math.max(0, Math.cos(ph))) * (run ? 1.5 : 1);
  const kR = -(0.15 + 0.7 * Math.max(0, -Math.cos(ph))) * (run ? 1.5 : 1);
  const armAmt = run ? 0.9 : 0.55;
  const m = (a: number, b: number) => a + (b - a) * amt;
  return {
    ...p,
    lLh: m(p.lLh, legL), lLk: m(p.lLk, kL), lRh: m(p.lRh, legR), lRk: m(p.lRk, kR),
    aLs: m(p.aLs, -armAmt * sin - 0.1), aLe: m(p.aLe, run ? 1.3 : 0.35),
    aRs: m(p.aRs, armAmt * sin + 0.1), aRe: m(p.aRe, run ? 1.3 : 0.35),
    lean: p.lean + amt * (run ? 0.18 : 0.06),
    headNod: p.headNod + amt * 2 * Math.cos(ph * 2),
  };
}

// idle: breathing + tiny sway so a "standing" character is never frozen
export function idle(p: Pose, t: number, seed = 0, amt = 1): Pose {
  const br = Math.sin(t * 2.2 + seed) * amt;
  return {
    ...p,
    sq: p.sq + br * 0.012,
    // secondary "life" layer on incommensurate frequencies: never repeats at 1 s
    headTilt: p.headTilt + (Math.sin(t * 0.9 + seed * 2) * 0.03 + Math.sin(t * 2.3 + seed) * 0.05) * amt,
    headTurn: p.headTurn + Math.sin(t * 1.9 + seed * 2) * 0.22 * amt,
    pupX: p.pupX + Math.sin(t * 1.9 + seed * 2) * 0.25 * amt,
    aLs: p.aLs - br * 0.03 + Math.sin(t * 1.6 + seed) * 0.08 * amt,
    aRs: p.aRs + br * 0.03 - Math.sin(t * 1.45 + seed * 3) * 0.08 * amt,
    lean: p.lean + Math.sin(t * 0.7 + seed) * 0.012 * amt,
  };
}

type Dims = {
  thigh: number; shin: number; foot: number; hipW: number;
  torsoH: number; shW: number; upper: number; fore: number; hand: number; limbW: number;
  legW: number;
};
const PICO_D: Dims = {thigh: 46, shin: 44, foot: 11, hipW: 18, torsoH: 95, shW: 40, upper: 40, fore: 38, hand: 12, limbW: 21, legW: 25};
const HUMAN_D: Dims = {thigh: 56, shin: 54, foot: 9, hipW: 17, torsoH: 120, shW: 42, upper: 46, fore: 44, hand: 11, limbW: 18, legW: 22};

const pt = (x: number, y: number, a: number, L: number): [number, number] => [x + Math.sin(a) * L, y + Math.cos(a) * L];

export type Kind = 'pico' | 'kasir' | 'tetangga' | 'satpam' | 'agen' | 'cs';
type V = [number, number];

export function skeleton(kind: Kind, p: Pose) {
  const D = kind === 'pico' ? PICO_D : HUMAN_D;
  const hipL: V = [-D.hipW, 0];
  const hipR: V = [D.hipW, 0];
  const kneeL = pt(hipL[0], hipL[1], p.lLh, D.thigh);
  const ankL = pt(kneeL[0], kneeL[1], p.lLh + p.lLk, D.shin);
  const kneeR = pt(hipR[0], hipR[1], p.lRh, D.thigh);
  const ankR = pt(kneeR[0], kneeR[1], p.lRh + p.lRk, D.shin);
  const ground = Math.max(ankL[1], ankR[1]) + D.foot; // lowest sole touches ground
  const shL: V = [-D.shW, -D.torsoH + 10];
  const shR: V = [D.shW, -D.torsoH + 10];
  const elL = pt(shL[0], shL[1], p.aLs, D.upper);
  const hdL = pt(elL[0], elL[1], p.aLs + p.aLe, D.fore);
  const elR = pt(shR[0], shR[1], p.aRs, D.upper);
  const hdR = pt(elR[0], elR[1], p.aRs + p.aRe, D.fore);
  return {D, hipL, kneeL, ankL, hipR, kneeR, ankR, ground, shL, elL, hdL, shR, elR, hdR};
}

// torso-space point -> screen coordinates
export function toWorld(kind: Kind, p: Pose, q: V): V {
  const {ground} = skeleton(kind, p);
  const c = Math.cos(p.lean);
  const sn = Math.sin(p.lean);
  let x = q[0] * c - q[1] * sn;
  let y = q[0] * sn + q[1] * c;
  y -= ground;
  x *= (1 - p.sq * 0.6) * p.s * p.face;
  y *= (1 + p.sq) * p.s;
  return [x + p.x, y + p.y + p.bob];
}
export function handPos(kind: Kind, p: Pose, side: 'L' | 'R'): V {
  const sk = skeleton(kind, p);
  return toWorld(kind, p, side === 'L' ? sk.hdL : sk.hdR);
}
// upper-arm angle that points the (nearly straight) arm at screen point tx,ty
export function aim(kind: Kind, p: Pose, side: 'L' | 'R', tx: number, ty: number): number {
  const sk = skeleton(kind, p);
  const sh = toWorld(kind, p, side === 'L' ? sk.shL : sk.shR);
  const dx = (tx - sh[0]) * (Math.sign(p.face) || 1);
  const dy = ty - sh[1];
  return Math.atan2(dx, dy) + p.lean;
}

export type ItemFn = (forearmAngle: number, distToGround: number, flip: number) => React.ReactNode;

export const Character: React.FC<{
  kind: Kind; pose: Pose; t: number; talk?: number; seed?: number;
  itemR?: ItemFn; itemL?: ItemFn; behindHead?: React.ReactNode; hat?: React.ReactNode; lFront?: boolean;
  headProp?: (tx: number) => React.ReactNode;
}> = ({kind, pose: p, t, talk = 0, seed = 0, itemR, itemL, hat, lFront = false, headProp}) => {
  const D = kind === 'pico' ? PICO_D : HUMAN_D;
  const pal = PAL[kind];
  const {hipL, kneeL, ankL, hipR, kneeR, ankR, ground, shL, elL, hdL, shR, elR, hdR} = skeleton(kind, p);
  const sx = 1 - p.sq * 0.6;
  const sy = 1 + p.sq;
  const flip = Math.sign(p.face) || 1;
  const eyeOpen = blink(t, seed);

  const leg = (hip: [number, number], knee: [number, number], ank: [number, number], ang: number, key: string) => (
    <g key={key}>
      {kind === 'tetangga' ? null : (
        <path d={`M${hip[0]},${hip[1]} L${knee[0]},${knee[1]} L${ank[0]},${ank[1]}`} stroke={pal.pants} strokeWidth={D.legW} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      )}
      {kind === 'tetangga' ? (
        <path d={`M${knee[0]},${knee[1]} L${ank[0]},${ank[1]}`} stroke={pal.skin} strokeWidth={13} strokeLinecap="round" fill="none" />
      ) : null}
      <g transform={`translate(${ank[0]},${ank[1]}) rotate(${(ang * 0.35 * 180) / Math.PI})`}>
        <ellipse cx={9} cy={D.foot * 0.45} rx={kind === 'pico' ? 21 : 18} ry={D.foot * 0.9} fill={pal.shoe} stroke={pal.shoeLine} strokeWidth={2.5} />
        <rect x={-11} y={D.foot * 0.75} width={kind === 'pico' ? 41 : 35} height={4} rx={2} fill={pal.sole} />
      </g>
    </g>
  );

  const arm = (sh: [number, number], el: [number, number], hd: [number, number], foreAng: number, fingers: number, item: ItemFn | undefined, key: string) => (
    <g key={key}>
      {pal.sleeveShort ? (
        <>
          <path d={`M${el[0]},${el[1]} L${hd[0]},${hd[1]}`} stroke={pal.skin} strokeWidth={D.limbW - 5} strokeLinecap="round" fill="none" />
          <path d={`M${sh[0]},${sh[1]} L${el[0]},${el[1]}`} stroke={pal.shirt} strokeWidth={D.limbW + 2} strokeLinecap="round" fill="none" />
        </>
      ) : (
        <path d={`M${sh[0]},${sh[1]} L${el[0]},${el[1]} L${hd[0]},${hd[1]}`} stroke={pal.sleeve} strokeWidth={D.limbW} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      )}
      <g transform={`translate(${hd[0]},${hd[1]})`}>
        {item ? item(foreAng, totalH - hd[1], flip) : null}
        <circle r={D.hand} fill={pal.hand} stroke={pal.handLine} strokeWidth={2} />
        {fingers > 0.5
          ? Array.from({length: Math.round(fingers)}).map((_, i) => {
              const a = foreAng + (i - (Math.round(fingers) - 1) / 2) * 0.32;
              const [fx, fy] = pt(0, 0, a, D.hand + 9);
              return <line key={i} x1={0} y1={0} x2={fx} y2={fy} stroke={pal.hand} strokeWidth={7} strokeLinecap="round" />;
            })
          : null}
      </g>
    </g>
  );

  const torso = () => {
    const h = D.torsoH;
    if (kind === 'pico')
      return (
        <g>
          <rect x={-36} y={-6} width={72} height={22} rx={10} fill={pal.pants} />
          <path d={`M-38,10 C-46,-30 -50,${-h + 18} -36,${-h} L36,${-h} C50,${-h + 18} 46,-30 38,10 Z`} fill={pal.shirt} stroke="#0b0b0f" strokeWidth={2} />
          <path d={`M-22,-22 Q0,-14 22,-22 L18,-2 Q0,4 -18,-2 Z`} fill="#222228" />
          <line x1={-6} y1={-h + 4} x2={-8} y2={-h + 38} stroke="#3a3a44" strokeWidth={3} strokeLinecap="round" />
          <line x1={6} y1={-h + 4} x2={8} y2={-h + 38} stroke="#3a3a44" strokeWidth={3} strokeLinecap="round" />
        </g>
      );
    if (kind === 'tetangga')
      return (
        <g>
          {/* sarung: covers thighs, swings a little */}
          <path d={`M-34,-8 L34,-8 L${40 + Math.sin(t * 3) * 2},${D.thigh + 22} L${-40 + Math.sin(t * 3) * 2},${D.thigh + 22} Z`} fill={pal.pants} stroke="#4a2a14" strokeWidth={2} />
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={-38 + i * 25} y1={-6} x2={-38 + i * 25} y2={D.thigh + 20} stroke="#a0673c" strokeWidth={5} opacity={0.7} />
          ))}
          {[0, 1, 2].map((i) => (
            <line key={'h' + i} x1={-38} y1={10 + i * 22} x2={38} y2={10 + i * 22} stroke="#a0673c" strokeWidth={4} opacity={0.6} />
          ))}
          <path d={`M-36,0 C-44,-40 -46,${-h + 16} -34,${-h} L34,${-h} C46,${-h + 16} 44,-40 36,0 Z`} fill={pal.shirt} stroke="#557a9e" strokeWidth={2} />
        </g>
      );
    if (kind === 'kasir')
      return (
        <g>
          <rect x={-32} y={-6} width={64} height={20} rx={8} fill={pal.pants} />
          <path d={`M-34,6 C-42,-40 -44,${-h + 16} -32,${-h} L32,${-h} C44,${-h + 16} 42,-40 34,6 Z`} fill={pal.shirt} stroke="#1f6b42" strokeWidth={2} />
          <path d={`M-10,${-h} L0,${-h + 18} L10,${-h}`} fill="#ffffff" />
          {/* apron */}
          <path d={`M-28,${-h + 40} L28,${-h + 40} L32,20 L-32,20 Z`} fill="#efe0bd" stroke="#c9b48a" strokeWidth={2} />
          <rect x={-16} y={-34} width={32} height={18} rx={3} fill="#e4d2a8" stroke="#c9b48a" strokeWidth={1.5} />
          <rect x={8} y={-h + 46} width={18} height={9} rx={2} fill="#ffffff" stroke="#2f8f5b" strokeWidth={1.5} />
        </g>
      );
    if (kind === 'agen')
      return (
        <g>
          <rect x={-32} y={-6} width={64} height={20} rx={8} fill={pal.pants} />
          {/* white shirt + red tie under an open navy suit jacket */}
          <path d={`M-20,${-h} L20,${-h} L14,-10 L-14,-10 Z`} fill="#ffffff" />
          <path d={`M-6,${-h + 6} L6,${-h + 6} L${8 + Math.sin(t * 2.6) * 2},-26 L${Math.sin(t * 2.6) * 2},-14 L${-8 + Math.sin(t * 2.6) * 2},-26 Z`} fill="#d32f2f" stroke="#8e1b1b" strokeWidth={1.5} />
          <path d={`M-36,8 C-44,-40 -46,${-h + 16} -34,${-h} L-16,${-h} L-6,-30 L-10,8 Z`} fill={pal.shirt} stroke="#141c33" strokeWidth={2} />
          <path d={`M36,8 C44,-40 46,${-h + 16} 34,${-h} L16,${-h} L6,-30 L10,8 Z`} fill={pal.shirt} stroke="#141c33" strokeWidth={2} />
          <path d={`M-16,${-h} L-4,${-h + 44} L-22,${-h + 30} Z`} fill="#22305a" />
          <path d={`M16,${-h} L4,${-h + 44} L22,${-h + 30} Z`} fill="#22305a" />
          <path d={`M14,${-h + 52} l16,0 l-3,8 l-10,0 Z`} fill="#ffcc33" />
          <circle cx={-14} cy={-40} r={3} fill="#c9a227" />
          <circle cx={-14} cy={-22} r={3} fill="#c9a227" />
        </g>
      );
    if (kind === 'cs')
      return (
        <g>
          {/* office skirt over the hips, uniform blouse, scarf, name tag */}
          <path d={`M-34,-8 L34,-8 L40,${D.thigh * 0.7} L-40,${D.thigh * 0.7} Z`} fill={pal.pants} stroke="#1a2030" strokeWidth={2} />
          <path d={`M-34,6 C-42,-40 -44,${-h + 16} -32,${-h} L32,${-h} C44,${-h + 16} 42,-40 34,6 Z`} fill={pal.shirt} stroke="#7a2440" strokeWidth={2} />
          <path d={`M-18,${-h} Q0,${-h + 22} 18,${-h} L10,${-h + 30} Q0,${-h + 36} -10,${-h + 30} Z`} fill="#ffcc33" stroke="#c98a00" strokeWidth={1.5} />
          <path d={`M4,${-h + 28} l${10 + Math.sin(t * 2) * 2},26 l-10,0 Z`} fill="#ffcc33" stroke="#c98a00" strokeWidth={1.5} />
          <rect x={-30} y={-h + 46} width={30} height={14} rx={3} fill="#ffffff" stroke="#7a2440" strokeWidth={1.5} />
          <text x={-15} y={-h + 57} fontFamily="'PicoSans', sans-serif" fontWeight={900} fontSize={10} textAnchor="middle" fill="#7a2440">CS</text>
        </g>
      );
    // satpam
    return (
      <g>
        <rect x={-32} y={-6} width={64} height={20} rx={8} fill={pal.pants} />
        <path d={`M-36,6 C-44,-40 -46,${-h + 16} -34,${-h} L34,${-h} C46,${-h + 16} 44,-40 36,6 Z`} fill={pal.shirt} stroke="#121c36" strokeWidth={2} />
        <rect x={-37} y={-14} width={74} height={11} fill="#111" />
        <rect x={-6} y={-15} width={12} height={13} fill="#c9a227" />
        <line x1={0} y1={-h + 4} x2={0} y2={-16} stroke="#121c36" strokeWidth={2} />
        <path d={`M-24,${-h + 34} l8,-6 l8,6 l-2,10 l-12,0 Z`} fill="#e0b93a" stroke="#8a6d12" strokeWidth={1.5} />
        <rect x={10} y={-h + 32} width={18} height={6} fill="#c9d3ea" />
      </g>
    );
  };

  const head = () => {
    const tx = p.headTurn * 14;
    const ey = Math.max(0.08, p.eye * eyeOpen);
    if (kind === 'pico') {
      const eyeRy = 15.5 * ey * (p.brow < -0.3 ? 0.85 : 1);
      return (
        <g>
          <path d="M-70,-50 C-82,-140 82,-140 70,-50 C66,-8 40,10 0,10 C-40,10 -66,-8 -70,-50 Z" fill={pal.shirt} stroke="#050507" strokeWidth={2} />
          <ellipse cx={tx * 0.7} cy={-52} rx={60} ry={54} fill="#1c1c22" />
          <ellipse cx={tx} cy={-50} rx={55} ry={49} fill="#f4f6fb" />
          <ellipse cx={tx - 8} cy={-62} rx={30} ry={18} fill="#ffffff" opacity={0.65} />
          {[-1, 1].map((sd) => {
            const ex = tx + sd * 21 + p.pupX * 4;
            const eyy = -56 + p.pupY * 4;
            return (
              <g key={sd}>
                <ellipse cx={ex} cy={eyy} rx={12.5 * Math.min(1.35, p.eye)} ry={eyeRy} fill="#0d0d12" />
                {ey > 0.3 ? <circle cx={ex - 4 + p.pupX * 2} cy={eyy - eyeRy * 0.45} r={3.6 * Math.min(1.3, p.eye)} fill="#fff" /> : null}
                {Math.abs(p.brow) > 0.05 ? (
                  <line x1={ex - 11} y1={eyy - eyeRy - 9 + sd * p.brow * 6}
                    x2={ex + 11} y2={eyy - eyeRy - 9 - sd * p.brow * 6}
                    stroke="#2a2a30" strokeWidth={4} strokeLinecap="round" opacity={Math.min(1, Math.abs(p.brow) * 2)} />
                ) : null}
              </g>
            );
          })}
          <ellipse cx={tx - 32} cy={-36} rx={8} ry={4.5} fill="#ff9fb0" opacity={p.blush} />
          <ellipse cx={tx + 32} cy={-36} rx={8} ry={4.5} fill="#ff9fb0" opacity={p.blush} />
          {mouth(tx, -30, p.mouth, talk, '#2a2a30')}
          {headProp ? headProp(tx) : null}
          {p.sweat > 0.01 ? (
            <path d={`M${tx + 46},-80 q7,12 0,18 q-7,-6 0,-18 Z`} transform={`translate(0,${((t * 40) % 14)})`} fill="#7fd0ff" opacity={p.sweat} />
          ) : null}
          {hat}
        </g>
      );
    }
    // human heads
    const skin = pal.skin;
    return (
      <g>
        {kind === 'kasir' ? (
          <path d={`M30,-62 q${30 + Math.sin(t * 2.5) * 6},10 ${18 + Math.sin(t * 2.5) * 8},55 q-14,-20 -26,-40 Z`} fill="#2b1d16" />
        ) : null}
        <rect x={-10} y={-14} width={20} height={18} fill={skin} />
        <ellipse cx={tx * 0.3} cy={-52} rx={47} ry={50} fill={skin} stroke="#00000022" strokeWidth={2} />
        <ellipse cx={-46 + tx * 0.2} cy={-50} rx={7} ry={11} fill={skin} />
        <ellipse cx={46 + tx * 0.2} cy={-50} rx={7} ry={11} fill={skin} />
        {kind === 'kasir' ? <path d="M-48,-52 C-52,-112 52,-112 48,-52 C40,-80 10,-86 -6,-70 C-20,-84 -40,-80 -48,-52 Z" fill="#2b1d16" /> : null}
        {kind === 'tetangga' ? (
          <>
            <path d="M-48,-48 C-50,-72 -40,-84 -30,-88 L-34,-60 Z" fill="#6b6b6b" />
            <path d="M48,-48 C50,-72 40,-84 30,-88 L34,-60 Z" fill="#6b6b6b" />
            <path d={`M${tx - 18},-30 q9,-7 18,0 q9,-7 18,0 q-9,6 -18,2 q-9,4 -18,-2 Z`} fill="#3b3b3b" />
          </>
        ) : null}
        {kind === 'agen' ? (
          <g>
            {/* slick side-parted hair with a shine */}
            <path d="M-49,-50 C-56,-114 54,-116 49,-52 C44,-78 20,-92 -14,-84 C-30,-80 -42,-70 -49,-50 Z" fill="#1b1b1b" />
            <path d="M-14,-84 C6,-96 30,-92 40,-76" stroke="#555" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        ) : null}
        {kind === 'cs' ? (
          <g>
            {/* bun + bangs, then the call-centre headset */}
            <circle cx={-6} cy={-108} r={22} fill="#3a2418" />
            <path d="M-48,-48 C-54,-114 52,-114 48,-48 C40,-74 14,-80 0,-70 C-16,-80 -40,-74 -48,-48 Z" fill="#3a2418" />
            <path d="M-50,-56 C-50,-120 50,-120 50,-56" stroke="#2b2b2b" strokeWidth={6} fill="none" />
            <rect x={42} y={-66} width={16} height={26} rx={6} fill="#2b2b2b" />
            <rect x={-58} y={-66} width={16} height={26} rx={6} fill="#2b2b2b" />
            <path d={`M50,-44 Q44,-14 ${tx + 14},-22`} stroke="#2b2b2b" strokeWidth={4} fill="none" />
            <circle cx={tx + 12} cy={-22} r={5} fill="#444" />
          </g>
        ) : null}
        {kind === 'satpam' ? (
          <g>
            <path d="M-50,-74 C-50,-118 50,-118 50,-74 Z" fill="#1d2b52" />
            <rect x={-52} y={-80} width={104} height={12} rx={4} fill="#1d2b52" />
            <path d={`M${-10 + tx * 0.6},-78 Q${30 + tx},-70 ${62 + tx * 0.6},-76 L${58 + tx * 0.6},-66 Q${20 + tx},-62 ${-10 + tx * 0.6},-68 Z`} fill="#0d1428" />
            <circle cx={tx * 0.5} cy={-96} r={7} fill="#e0b93a" />
          </g>
        ) : null}
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <ellipse cx={tx + sd * 16 + p.pupX * 3} cy={-52 + p.pupY * 3} rx={5.5} ry={7 * ey} fill="#1a1a1a" />
            <circle cx={tx + sd * 16 - 2 + p.pupX * 3} cy={-55 + p.pupY * 3} r={1.8} fill="#fff" />
            <line x1={tx + sd * 16 - 9} y1={-66 - (kind === 'kasir' ? 0 : sd * p.brow * 3) - (kind === 'cs' || kind === 'agen' ? Math.abs(p.brow) * 3 : 0)} x2={tx + sd * 16 + 9} y2={-66 + (kind === 'kasir' ? 0 : sd * p.brow * 3) - (kind === 'cs' || kind === 'agen' ? Math.abs(p.brow) * 3 : 0)} stroke={kind === 'kasir' || kind === 'cs' ? '#2b1d16' : '#333'} strokeWidth={3.5} strokeLinecap="round" />
          </g>
        ))}
        <ellipse cx={tx * 1.1} cy={-40} rx={5} ry={4} fill="#00000018" />
        <ellipse cx={tx - 28} cy={-34} rx={7} ry={4} fill="#ff8f8f" opacity={kind === 'kasir' || kind === 'cs' ? 0.5 : 0.2} />
        <ellipse cx={tx + 28} cy={-34} rx={7} ry={4} fill="#ff8f8f" opacity={kind === 'kasir' || kind === 'cs' ? 0.5 : 0.2} />
        {mouth(tx, kind === 'tetangga' ? -20 : -24, p.mouth, talk, '#6b2a2a')}
      </g>
    );
  };

  const totalH = ground; // ground below hips
  return (
    <g visibility="visible" transform={`translate(${p.x},${p.y + p.bob}) scale(${p.s * p.face},${p.s}) scale(${sx},${sy})`}>
      <ellipse cx={0} cy={2} rx={kind === 'pico' ? 62 : 56} ry={10} fill="#000" opacity={0.18} />
      <g transform={`translate(0,${-totalH})`}>
        {leg(hipL, kneeL, ankL, p.lLh + p.lLk, 'L')}
        {leg(hipR, kneeR, ankR, p.lRh + p.lRk, 'R')}
        <g transform={`rotate(${(p.lean * 180) / Math.PI})`}>
          {lFront ? null : arm(shL, elL, hdL, p.aLs + p.aLe, p.fingersL, itemL, 'aL')}
          {torso()}
          <g transform={`translate(0,${-D.torsoH + 6 + p.headNod}) rotate(${(p.headTilt * 180) / Math.PI}) scale(${kind === 'pico' ? 1.22 : 1})`}>{head()}</g>
          {arm(shR, elR, hdR, p.aRs + p.aRe, p.fingersR, itemR, 'aR')}
          {lFront ? arm(shL, elL, hdL, p.aLs + p.aLe, p.fingersL, itemL, 'aL') : null}
        </g>
      </g>
    </g>
  );
};

function mouth(cx: number, cy: number, m: number, talk: number, col: string) {
  if (talk > 0.05) {
    return <ellipse cx={cx} cy={cy + 2} rx={7 + talk * 3} ry={2 + talk * 8} fill={col} />;
  }
  if (m >= 0.98) {
    // shocked "O" (values >= 1); 0..0.95 = smile of increasing width
    const k = Math.min(1.6, m);
    return <ellipse cx={cx} cy={cy + 3} rx={7 * k} ry={9 * k} fill={col} />;
  }
  if (m < -0.3) {
    return <path d={`M${cx - 11},${cy + 6} Q${cx},${cy - 4 * -m} ${cx + 11},${cy + 6}`} stroke={col} strokeWidth={3.5} fill="none" strokeLinecap="round" />;
  }
  const smile = 3 + Math.max(0, m) * 9;
  return <path d={`M${cx - 11},${cy} Q${cx},${cy + smile} ${cx + 11},${cy}`} stroke={col} strokeWidth={3.5} fill="none" strokeLinecap="round" />;
}

const PAL: Record<Kind, {skin: string; shirt: string; sleeve: string; pants: string; shoe: string; shoeLine: string; sole: string; hand: string; handLine: string; sleeveShort: boolean}> = {
  pico: {skin: '#f4f6fb', shirt: '#17171c', sleeve: '#17171c', pants: '#3d5f93', shoe: '#ffffff', shoeLine: '#9aa3b5', sole: '#c7ccd6', hand: '#f4f6fb', handLine: '#b9c0d0', sleeveShort: false},
  kasir: {skin: '#f1c7a0', shirt: '#2f8f5b', sleeve: '#2f8f5b', pants: '#2c3445', shoe: '#ffffff', shoeLine: '#9aa3b5', sole: '#c7ccd6', hand: '#f1c7a0', handLine: '#c99a74', sleeveShort: true},
  tetangga: {skin: '#c98f62', shirt: '#8fb8de', sleeve: '#8fb8de', pants: '#7a4a2b', shoe: '#5b3a22', shoeLine: '#3b2414', sole: '#3b2414', hand: '#c98f62', handLine: '#9a6a44', sleeveShort: true},
  satpam: {skin: '#d9a273', shirt: '#23345e', sleeve: '#23345e', pants: '#1c2a4d', shoe: '#111111', shoeLine: '#000', sole: '#333', hand: '#d9a273', handLine: '#a8784e', sleeveShort: false},
  agen: {skin: '#e8b98f', shirt: '#2b3a67', sleeve: '#2b3a67', pants: '#26335c', shoe: '#5b3a22', shoeLine: '#2e1d10', sole: '#2e1d10', hand: '#e8b98f', handLine: '#b98a62', sleeveShort: false},
  cs: {skin: '#f1c7a0', shirt: '#b83b5e', sleeve: '#b83b5e', pants: '#2c3445', shoe: '#1b1b1b', shoeLine: '#000', sole: '#333', hand: '#f1c7a0', handLine: '#c99a74', sleeveShort: false},
};
