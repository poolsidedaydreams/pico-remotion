import React from 'react';
import {clamp, pop} from './lib';

export const FONT = "'PicoSans', 'DejaVu Sans', sans-serif";

// Long receipt hanging from a hand. Paper sways and can keep unrolling (len).
export const HangingReceipt: React.FC<{t: number; len: number; w?: number; sway?: number; highlight?: number; floor?: number}> = ({t, len, w = 64, sway = 1, highlight = -1, floor = 0}) => {
  const segs = 14;
  const pts: [number, number][] = [];
  for (let i = 0; i <= segs; i++) {
    const k = i / segs;
    const y = k * len;
    const x = Math.sin(t * 2.4 - k * 3) * 10 * k * sway + (y > len - 40 ? 0 : 0);
    pts.push([x, y]);
  }
  const left = pts.map(([x, y]) => `${x - w / 2},${y}`).join(' L');
  const right = pts.slice().reverse().map(([x, y]) => `${x + w / 2},${y}`).join(' L');
  const lines = [];
  const n = Math.floor(len / 14);
  for (let i = 1; i < n; i++) {
    const y = i * 14;
    const k = y / len;
    const x = Math.sin(t * 2.4 - k * 3) * 10 * k * sway;
    const lw = i % 4 === 0 ? 20 : 38 - ((i * 7) % 13);
    lines.push(
      <g key={i}>
        <line x1={x - w / 2 + 8} y1={y} x2={x - w / 2 + 8 + lw} y2={y} stroke={i === highlight ? '#e53935' : '#9aa0aa'} strokeWidth={i === highlight ? 5 : 3} />
        <line x1={x + w / 2 - 20} y1={y} x2={x + w / 2 - 8} y2={y} stroke="#9aa0aa" strokeWidth={3} />
      </g>,
    );
  }
  let floorPath = null;
  if (floor > 2) {
    const bx = pts[segs][0];
    const n2 = Math.ceil(floor / 30);
    const pf: string[] = [];
    for (let i = 0; i <= n2; i++) {
      const fx = bx + (i / n2) * floor;
      pf.push(`${fx},${len - 4 - Math.abs(Math.sin(i * 1.3 + t * 0.5)) * 6}`);
    }
    floorPath = <path d={`M${pf.join(' L')}`} stroke="#fdfdf8" strokeWidth={w * 0.55} strokeLinejoin="round" fill="none" />;
  }
  return (
    <g>
      {floorPath}
      <path d={`M${left} L${right} Z`} fill="#fdfdf8" stroke="#c9c9bf" strokeWidth={2} />
      {lines}
    </g>
  );
};

export const Noodle: React.FC<{s?: number; flip?: number}> = ({s = 1, flip = 1}) => (
  <g transform={`scale(${s * flip},${s})`}>
    <rect x={-26} y={-18} width={52} height={36} rx={5} fill="#ffcc33" stroke="#c98a00" strokeWidth={2.5} />
    <rect x={-26} y={-18} width={52} height={9} rx={3} fill="#e53935" />
    <path d="M-16,4 q4,-8 8,0 q4,8 8,0 q4,-8 8,0 q4,8 8,0" stroke="#fff3c4" strokeWidth={3} fill="none" />
    <text x={0} y={15} fontFamily={FONT} fontWeight={900} fontSize={8} textAnchor="middle" fill="#7a3b00">MIE</text>
  </g>
);

// generic unbranded bottle (no label text, no brand)
export const Bottle: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-9,-46 L9,-46 L9,-30 Q18,-20 18,-6 L18,34 Q18,40 12,40 L-12,40 Q-18,40 -18,34 L-18,-6 Q-18,-20 -9,-30 Z" fill="#a8621b" stroke="#5c3209" strokeWidth={2.5} />
    <rect x={-10} y={-52} width={20} height={8} rx={2} fill="#d9d9d9" />
    <rect x={-15} y={0} width={30} height={20} rx={3} fill="#f5e6c8" />
    <rect x={-12} y={-24} width={5} height={50} rx={2} fill="#ffffff" opacity={0.35} />
  </g>
);

export const Book: React.FC<{s?: number; color?: string}> = ({s = 1, color = '#3f7fd6'}) => (
  <g transform={`scale(${s})`}>
    <rect x={-22} y={-28} width={44} height={56} rx={3} fill={color} stroke="#1f3f78" strokeWidth={2.5} />
    <rect x={-22} y={-28} width={7} height={56} fill="#1f3f78" opacity={0.6} />
    <rect x={-8} y={-16} width={24} height={6} rx={2} fill="#fff" opacity={0.85} />
    <rect x={-8} y={-6} width={18} height={4} rx={2} fill="#fff" opacity={0.6} />
  </g>
);

export const Egg: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={0} rx={13} ry={17} fill="#f6e3c3" stroke="#c9a77a" strokeWidth={2} />
    <ellipse cx={-4} cy={-6} rx={4} ry={6} fill="#fff" opacity={0.6} />
  </g>
);

export const Basket: React.FC<{items: number; t: number}> = ({items}) => (
  <g>
    <path d="M-40,-30 Q0,-80 40,-30" stroke="#8a5a2b" strokeWidth={5} fill="none" />
    {items >= 1 ? <g transform="translate(-16,-34) rotate(-12)"><Noodle s={0.7} /></g> : null}
    {items >= 2 ? <g transform="translate(14,-46) rotate(10)"><Bottle s={0.6} /></g> : null}
    {items >= 3 ? <g transform="translate(-2,-36) rotate(4)"><Book s={0.55} color="#e66b2e" /></g> : null}
    <path d="M-44,-30 L44,-30 L36,8 L-36,8 Z" fill="#d9a35b" stroke="#8a5a2b" strokeWidth={3} />
    {[-24, -8, 8, 24].map((x) => <line key={x} x1={x} y1={-28} x2={x * 0.85} y2={6} stroke="#8a5a2b" strokeWidth={2} />)}
    <line x1={-40} y1={-12} x2={40} y2={-12} stroke="#8a5a2b" strokeWidth={2} />
  </g>
);

export const Magnifier: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <line x1={0} y1={0} x2={26} y2={-26} stroke="#5b3a22" strokeWidth={9} strokeLinecap="round" />
    <circle cx={42} cy={-42} r={24} fill="#bfe6ff" fillOpacity={0.45} stroke="#c9a227" strokeWidth={6} />
    <path d="M30,-52 q8,-8 18,-4" stroke="#fff" strokeWidth={3} fill="none" />
  </g>
);

export const DetectiveHat: React.FC = () => (
  <g transform="translate(0,-112)">
    <ellipse cx={0} cy={6} rx={78} ry={14} fill="#8b6b3d" stroke="#5a4223" strokeWidth={2.5} />
    <path d="M-50,6 C-52,-40 52,-40 50,6 Z" fill="#a07c46" stroke="#5a4223" strokeWidth={2.5} />
    {[-30, -10, 10, 30].map((x) => <line key={x} x1={x} y1={-28} x2={x} y2={6} stroke="#7a5a30" strokeWidth={2} opacity={0.6} />)}
    <rect x={-50} y={-6} width={100} height={8} fill="#5a4223" />
  </g>
);

export const Calculator: React.FC<{display: string; press: number; s?: number}> = ({display, press, s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-80} y={-110} width={160} height={210} rx={16} fill="#2e3440" stroke="#1b1f27" strokeWidth={4} />
    <rect x={-66} y={-96} width={132} height={44} rx={6} fill="#b9e3b0" stroke="#5c7c55" strokeWidth={2} />
    <text x={58} y={-63} fontFamily="'DejaVu Sans Mono', monospace" fontWeight={700} fontSize={display.length > 10 ? 17 : 22} textAnchor="end" fill="#1f3a1a">{display}</text>
    {Array.from({length: 16}).map((_, i) => {
      const cx = -54 + (i % 4) * 36;
      const cy = -30 + Math.floor(i / 4) * 32;
      const active = i === press;
      return <rect key={i} x={cx - 14} y={cy - 11 + (active ? 3 : 0)} width={28} height={22} rx={5} fill={i % 4 === 3 ? '#f28c28' : active ? '#9aa3b5' : '#d8dee9'} stroke="#1b1f27" strokeWidth={1.5} />;
    })}
  </g>
);

export const Wallet: React.FC<{thin: number}> = ({thin}) => {
  const h = 46 * (1 - thin * 0.8);
  return (
    <g>
      <rect x={-40} y={-h} width={80} height={h} rx={8} fill="#6d4c2f" stroke="#3e2a18" strokeWidth={3} />
      {thin < 0.7 ? <rect x={-32} y={-h - 8 * (1 - thin)} width={50} height={10} fill="#7cc47f" stroke="#3d7a3f" strokeWidth={1.5} /> : null}
      <rect x={14} y={-h / 2 - 7} width={26} height={14} rx={4} fill="#8a6440" stroke="#3e2a18" strokeWidth={2} />
    </g>
  );
};

// Pop-up label (price/tax). appear at t0, pops with overshoot, floats.
export const PopLabel: React.FC<{t: number; t0: number; t1?: number; x: number; y: number; text: string; color?: string; bg?: string; size?: number; rot?: number}> = ({
  t, t0, t1 = 1e9, x, y, text, color = '#fff', bg = '#e53935', size = 40, rot = -4,
}) => {
  if (t < t0 || t > t1 + 0.3) return null;
  const k = pop(t, t0);
  const out = clamp((t - t1) / 0.3);
  const sc = k * (1 - out);
  const fy = Math.sin((t - t0) * 3) * 4;
  const wdt = text.length * size * 0.62 + 34;
  return (
    <g transform={`translate(${x},${y + fy}) rotate(${rot + Math.sin((t - t0) * 2.2) * 2}) scale(${sc})`}>
      <rect x={-wdt / 2 + 5} y={-size * 0.8 + 6} width={wdt} height={size * 1.45} rx={14} fill="#000" opacity={0.25} />
      <rect x={-wdt / 2} y={-size * 0.8} width={wdt} height={size * 1.45} rx={14} fill={bg} stroke="#fff" strokeWidth={4} />
      <text x={0} y={size * 0.36} fontFamily={FONT} fontWeight={900} fontSize={size} textAnchor="middle" fill={color}>{text}</text>
    </g>
  );
};

export const Spark: React.FC<{t: number; t0: number; x: number; y: number; color?: string; r?: number}> = ({t, t0, x, y, color = '#ffd54f', r = 40}) => {
  const k = clamp((t - t0) / 0.5);
  if (k <= 0 || k >= 1) return null;
  return (
    <g transform={`translate(${x},${y})`} opacity={1 - k}>
      {Array.from({length: 8}).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <line key={i} x1={Math.cos(a) * r * k * 0.5} y1={Math.sin(a) * r * k * 0.5} x2={Math.cos(a) * r * (0.4 + k)} y2={Math.sin(a) * r * (0.4 + k)} stroke={color} strokeWidth={6} strokeLinecap="round" />;
      })}
    </g>
  );
};

export const Caption: React.FC<{t: number; t0: number; t1: number; text: string; sub?: string; x?: number; y?: number; bg?: string}> = ({t, t0, t1, text, sub, x = 640, y = 92, bg = '#ffcc33'}) => {
  if (t < t0 || t > t1) return null;
  const k = pop(t, t0, 0.4) * (1 - clamp((t - (t1 - 0.25)) / 0.25));
  return (
    <g transform={`translate(${x},${y}) scale(${k}) rotate(${Math.sin((t - t0) * 2) * 1.5})`}>
      <rect x={-300} y={-46} width={600} height={sub ? 112 : 88} rx={20} fill={bg} stroke="#1b1b1b" strokeWidth={6} />
      <text x={0} y={14} fontFamily={FONT} fontWeight={900} fontSize={44} textAnchor="middle" fill="#1b1b1b">{text}</text>
      {sub ? <text x={0} y={52} fontFamily={FONT} fontWeight={800} fontSize={26} textAnchor="middle" fill="#1b1b1b">{sub}</text> : null}
    </g>
  );
};
