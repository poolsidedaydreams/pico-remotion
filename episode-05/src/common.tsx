import React from 'react';
import {BASE, Pose, walk, idle} from './rig';
import {Keys, poseTrack, clamp, pop, track} from './lib';
import {FONT} from './props';

// Build a pose: keyframes (hold-forward) + automatic walk cycle whenever the
// x position is moving + idle breathing. `run` switches to a run cycle.
export function animate(t: number, keys: Keys<Pose>, opts: {seed?: number; run?: (t: number) => boolean; base?: Partial<Pose>; stepRate?: number} = {}): Pose {
  const base = {...BASE, ...(opts.base || {})};
  const p = poseTrack(t, base, keys);
  const xa = poseTrack(t - 0.06, base, keys).x;
  const xb = poseTrack(t + 0.06, base, keys).x;
  const ya = poseTrack(t - 0.06, base, keys).y;
  const yb = poseTrack(t + 0.06, base, keys).y;
  const speed = Math.abs(xb - xa) / 0.12 / Math.max(0.3, p.s);
  const vspeed = Math.abs(yb - ya) / 0.12;
  const running = opts.run ? opts.run(t) : false;
  const amt = clamp((speed + vspeed * 0.3) / 90);
  let out = p;
  if (amt > 0.02) out = walk(out, t, amt, running ? 3.2 : opts.stepRate ?? 1.9, running);
  return idle(out, t, opts.seed ?? 0);
}

export const Heart: React.FC<{s?: number; color?: string}> = ({s = 1, color = '#ff4d6d'}) => (
  <path transform={`scale(${s})`} d="M0,12 C-20,-4 -26,-18 -14,-24 C-6,-28 0,-20 0,-16 C0,-20 6,-28 14,-24 C26,-18 20,-4 0,12 Z" fill={color} stroke="#b0003a" strokeWidth={2} />
);

export const Bulb: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const k = pop(t, t0);
  if (k <= 0) return null;
  return (
    <g transform={`scale(${k})`}>
      <circle r={44 + Math.sin(t * 8) * 4} fill="#fff59d" opacity={0.45} />
      <circle r={26} fill="#ffee58" stroke="#c9a227" strokeWidth={3} />
      <rect x={-11} y={22} width={22} height={16} rx={3} fill="#9e9e9e" />
      <path d="M-8,4 l4,-8 l4,8 l4,-8 l4,8" stroke="#c98a00" strokeWidth={2.5} fill="none" />
    </g>
  );
};

export const Thought: React.FC<{t: number; t0: number; t1: number; x: number; y: number; children: React.ReactNode; tailX?: number; tailY?: number}> = ({t, t0, t1, x, y, children, tailX = -80, tailY = 110}) => {
  if (t < t0 || t > t1) return null;
  const k = pop(t, t0, 0.4) * (1 - clamp((t - t1 + 0.25) / 0.25));
  return (
    <g transform={`translate(${x},${y + Math.sin(t * 2) * 5}) scale(${k})`}>
      <circle cx={tailX * 0.5} cy={tailY * 0.6} r={10} fill="#fff" stroke="#333" strokeWidth={3} />
      <circle cx={tailX * 0.8} cy={tailY * 0.9} r={6} fill="#fff" stroke="#333" strokeWidth={3} />
      <ellipse cx={0} cy={0} rx={130} ry={80} fill="#fff" stroke="#333" strokeWidth={4} />
      {children}
    </g>
  );
};

export const Pie: React.FC<{t: number; t0: number; x: number; y: number}> = ({t, t0, x, y}) => {
  const k = pop(t, t0, 0.4);
  if (k <= 0) return null;
  const a = (track(t, [[t0, 0], [t0 + 0.9, 1]]) * Math.PI * 2) / 3;
  const ex = Math.sin(a) * 70;
  const ey = -Math.cos(a) * 70;
  return (
    <g transform={`translate(${x},${y}) scale(${k})`}>
      <rect x={-110} y={-120} width={220} height={250} rx={18} fill="#fff" stroke="#222" strokeWidth={5} />
      <circle cx={0} cy={-20} r={70} fill="#a8621b" stroke="#5c3209" strokeWidth={3} />
      <path d={`M0,-20 L0,-90 A70,70 0 ${a > Math.PI ? 1 : 0},1 ${ex},${ey - 20} Z`} fill="#e53935" stroke="#7a0000" strokeWidth={3} />
      <text x={0} y={80} fontFamily={FONT} fontWeight={900} fontSize={26} textAnchor="middle" fill="#e53935">± 1/3 = NEGARA</text>
      <text x={0} y={110} fontFamily={FONT} fontWeight={700} fontSize={18} textAnchor="middle" fill="#444">(cukai + PPN)</text>
    </g>
  );
};

export const SubscribeBtn: React.FC<{t: number; t0: number; x: number; y: number; s?: number}> = ({t, t0, x, y, s = 1}) => {
  const k = pop(t, t0, 0.45);
  if (k <= 0) return null;
  const pulse = 1 + Math.sin(t * 6) * 0.04;
  return (
    <g transform={`translate(${x},${y}) scale(${k * pulse * s})`}>
      <rect x={-150} y={-42} width={300} height={84} rx={18} fill="#e53935" stroke="#fff" strokeWidth={5} />
      <path d="M-118,-16 L-118,16 L-92,0 Z" fill="#fff" />
      <text x={20} y={13} fontFamily={FONT} fontWeight={900} fontSize={36} textAnchor="middle" fill="#fff">SUBSCRIBE</text>
    </g>
  );
};

export const Iris: React.FC<{t: number; t0: number; t1: number}> = ({t, t0, t1}) => {
  const open = clamp((t - t0) / 0.35);
  const close = clamp((t1 - t) / 0.3);
  const r = Math.min(open, close) * 820;
  if (r >= 819) return null;
  return (
    <g>
      <defs>
        <mask id="iris">
          <rect x={0} y={0} width={1280} height={720} fill="#fff" />
          <circle cx={640} cy={360} r={r} fill="#000" />
        </mask>
      </defs>
      <rect x={0} y={0} width={1280} height={720} fill="#111" mask="url(#iris)" />
    </g>
  );
};

export const Stamp: React.FC<{t: number; t0: number; x: number; y: number; text: string}> = ({t, t0, x, y, text}) => {
  if (t < t0) return null;
  const k = clamp((t - t0) / 0.18);
  const sc = 2.4 - 1.4 * k;
  return (
    <g transform={`translate(${x},${y}) rotate(-12) scale(${sc})`} opacity={k}>
      <rect x={-130} y={-44} width={260} height={88} rx={10} fill="none" stroke="#e53935" strokeWidth={9} />
      <text x={0} y={20} fontFamily={FONT} fontWeight={900} fontSize={56} textAnchor="middle" fill="#e53935">{text}</text>
    </g>
  );
};
