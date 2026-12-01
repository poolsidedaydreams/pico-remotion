// Episode 6 props — all vector, no brand names (fictional insurer only).
import React from 'react';
import {clamp, pop} from './lib';
import {FONT, Noodle} from './props';

export const Phone: React.FC<{s?: number; rot?: number; cracked?: boolean; screen?: string}> = ({s = 1, rot = 0, cracked = false, screen = '#7fd0ff'}) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <rect x={-13} y={-26} width={26} height={50} rx={5} fill="#222" stroke="#000" strokeWidth={2} />
    <rect x={-10} y={-21} width={20} height={38} rx={2} fill={screen} />
    {cracked ? <path d="M-8,-18 L2,-4 L-4,2 L6,14 M2,-4 L9,-10" stroke="#fff" strokeWidth={1.8} fill="none" /> : null}
  </g>
);

// thermometer stuck in Pico's mouth (head-space coordinates, tx = face shift)
export const MouthThermo: React.FC<{tx: number; t: number}> = ({tx, t}) => (
  <g transform={`translate(${tx + 8},-28) rotate(${-18 + Math.sin(t * 3) * 6})`}>
    <rect x={0} y={-3} width={54} height={6} rx={3} fill="#eef3f8" stroke="#8a96a8" strokeWidth={1.5} />
    <rect x={30} y={-1.5} width={22} height={3} fill="#e53935" />
    <circle cx={54} cy={0} r={5} fill="#e53935" />
  </g>
);

export const BigThermo: React.FC<{t: number; t0: number; x: number; y: number; temp: string; level: number; hot?: boolean}> = ({t, t0, x, y, temp, level, hot}) => {
  const k = pop(t, t0, 0.4);
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x},${y + Math.sin(t * 2.2) * 5}) scale(${k}) rotate(${Math.sin(t * 1.7) * 3})`}>
      <rect x={-22} y={-150} width={44} height={190} rx={22} fill="#fff" stroke="#555" strokeWidth={4} />
      <rect x={-8} y={30 - 160 * level} width={16} height={160 * level} rx={8} fill={hot ? '#e53935' : '#42a5f5'} />
      <circle cx={0} cy={44} r={30} fill={hot ? '#e53935' : '#42a5f5'} stroke="#555" strokeWidth={4} />
      <rect x={34} y={-60} width={130} height={56} rx={12} fill="#1b1b1b" />
      <text x={99} y={-22} fontFamily={FONT} fontWeight={900} fontSize={30} textAnchor="middle" fill={hot ? '#ff8a80' : '#90caf9'}>{temp}</text>
    </g>
  );
};

// rejection letter held in a hand
export const Letter: React.FC<{s?: number; rot?: number; stamp?: number}> = ({s = 1, rot = 0, stamp = 1}) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <rect x={-34} y={-70} width={68} height={88} rx={3} fill="#fffdf4" stroke="#b9b39a" strokeWidth={2} />
    {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-26} y1={-58 + i * 10} x2={i % 2 ? 14 : 24} y2={-58 + i * 10} stroke="#a7a7a7" strokeWidth={2.5} />)}
    {stamp > 0 ? (
      <g transform="translate(0,2) rotate(-14)" opacity={stamp}>
        <rect x={-30} y={-11} width={60} height={22} rx={3} fill="none" stroke="#e53935" strokeWidth={3} />
        <text x={0} y={6} fontFamily={FONT} fontWeight={900} fontSize={13} textAnchor="middle" fill="#e53935">DITOLAK</text>
      </g>
    ) : null}
  </g>
);

export const Folder: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-30} y={-6} width={60} height={78} rx={4} fill="#1e88e5" stroke="#0d4a8a" strokeWidth={2.5} />
    <rect x={-24} y={6} width={48} height={14} rx={2} fill="#fff" />
    <text x={0} y={17} fontFamily={FONT} fontWeight={900} fontSize={8} textAnchor="middle" fill="#0d4a8a">POLIS</text>
  </g>
);

export const Pen: React.FC<{rot?: number}> = ({rot = 0}) => (
  <g transform={`rotate(${rot})`}>
    <rect x={-3} y={-34} width={6} height={36} rx={2} fill="#ffcc33" stroke="#7a5a00" strokeWidth={1.5} />
    <path d="M-3,2 L0,10 L3,2 Z" fill="#333" />
  </g>
);

// stack of paper, height in px; label on the front
export const PaperStack: React.FC<{h: number; w?: number; label?: string; sub?: string; color?: string; t: number}> = ({h, w = 150, label, sub, color = '#e53935', t}) => {
  const n = Math.max(1, Math.floor(h / 7));
  return (
    <g>
      {Array.from({length: n}).map((_, i) => (
        <rect key={i} x={-w / 2 + Math.sin(i * 1.7) * 6 + (i === n - 1 ? Math.sin(t * 3) * 2 : 0)} y={-(i + 1) * 7} width={w} height={7} fill={i % 2 ? '#fbfbf6' : '#efefe6'} stroke="#c9c9bf" strokeWidth={1} />
      ))}
      {label ? (
        <g transform={`translate(0,${-h - 34})`}>
          <rect x={-w * 0.75} y={-24} width={w * 1.5} height={label && sub ? 56 : 34} rx={8} fill={color} stroke="#fff" strokeWidth={3} />
          <text x={0} y={0} fontFamily={FONT} fontWeight={900} fontSize={18} textAnchor="middle" fill="#fff">{label}</text>
          {sub ? <text x={0} y={24} fontFamily={FONT} fontWeight={900} fontSize={16} textAnchor="middle" fill="#fff">{sub}</text> : null}
        </g>
      ) : null}
    </g>
  );
};

// fat 50-page contract held / dropped
export const Contract: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-46} y={-10} width={92} height={64} rx={3} fill="#efefe6" stroke="#a9a99c" strokeWidth={2} />
    {Array.from({length: 8}).map((_, i) => <line key={i} x1={-46} y1={-4 + i * 7} x2={46} y2={-4 + i * 7} stroke="#cfcfc2" strokeWidth={1.5} />)}
    <rect x={-46} y={-22} width={92} height={16} rx={2} fill="#fffdf4" stroke="#a9a99c" strokeWidth={2} />
    <text x={0} y={-10} fontFamily={FONT} fontWeight={900} fontSize={10} textAnchor="middle" fill="#333">KONTRAK 50 HAL.</text>
  </g>
);

export const CalendarCard: React.FC<{day: number | string; circle: number; s?: number; label?: string}> = ({day, circle, s = 1, label = 'HARI KE'}) => (
  <g transform={`scale(${s})`}>
    <rect x={-80} y={-80} width={160} height={150} rx={10} fill="#fff" stroke="#555" strokeWidth={4} />
    <rect x={-80} y={-80} width={160} height={36} rx={10} fill="#e53935" />
    <text x={0} y={-54} fontFamily={FONT} fontWeight={900} fontSize={20} textAnchor="middle" fill="#fff">{label}</text>
    <text x={0} y={40} fontFamily={FONT} fontWeight={900} fontSize={typeof day === 'string' ? 30 : 70} textAnchor="middle" fill="#222">{day}</text>
    {circle > 0 ? (
      <circle cx={0} cy={16} r={52} fill="none" stroke="#e53935" strokeWidth={8} strokeDasharray={`${circle * 330} 400`} transform="rotate(-100,0,16)" strokeLinecap="round" />
    ) : null}
  </g>
);

export const NoodlePile: React.FC<{n: number; t: number; cols?: number}> = ({n, t, cols = 8}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const off = r % 2 ? 26 : 0;
      return (
        <g key={i} transform={`translate(${(c - cols / 2) * 54 + off},${-r * 38 - 18}) rotate(${Math.sin(i * 2.3 + t * 0.8) * 4})`}>
          <Noodle s={1} />
        </g>
      );
    })}
  </g>
);

export const NoodleCup: React.FC<{t: number; s?: number}> = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${-12 + i * 12},-34 q${6 + Math.sin(t * 3 + i) * 4},-12 0,-24 q-6,-12 0,-22`} stroke="#ffffff" strokeWidth={3} fill="none" opacity={0.6} />
    ))}
    <path d="M-26,-30 L26,-30 L20,24 L-20,24 Z" fill="#fff" stroke="#c9c9bf" strokeWidth={2.5} />
    <rect x={-26} y={-34} width={52} height={8} rx={3} fill="#e53935" />
    <rect x={-18} y={-12} width={36} height={18} rx={3} fill="#ffcc33" />
    <text x={0} y={2} fontFamily={FONT} fontWeight={900} fontSize={10} textAnchor="middle" fill="#7a3b00">MIE</text>
  </g>
);

export const IceGlass: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d="M-18,-44 L18,-44 L13,14 L-13,14 Z" fill="#bfe6ff" fillOpacity={0.75} stroke="#5aa0c8" strokeWidth={2.5} />
    {[0, 1, 2].map((i) => <rect key={i} x={-12 + i * 8} y={-38 + ((i * 7 + t * 6) % 10)} width={10} height={10} rx={2} fill="#fff" opacity={0.9} transform={`rotate(${i * 20})`} />)}
    <line x1={6} y1={-60} x2={0} y2={-20} stroke="#e53935" strokeWidth={4} />
  </g>
);

export const Scooter: React.FC<{t: number; scratch: number}> = ({t, scratch}) => (
  <g>
    <circle cx={-70} cy={0} r={30} fill="#333" />
    <circle cx={-70} cy={0} r={12} fill="#999" />
    <circle cx={80} cy={0} r={30} fill="#333" />
    <circle cx={80} cy={0} r={12} fill="#999" />
    <path d="M-110,-20 Q-100,-80 -20,-70 L40,-70 Q70,-70 80,-30 L100,-30 L90,-10 L-110,-10 Z" fill="#43a047" stroke="#1f5e22" strokeWidth={4} />
    <path d="M60,-70 L80,-130 L100,-130" stroke="#333" strokeWidth={8} fill="none" strokeLinecap="round" />
    <rect x={-60} y={-90} width={80} height={20} rx={8} fill="#222" />
    {scratch > 0 ? <path d={`M-60,-40 l${50 * scratch},-8 M-55,-32 l${40 * scratch},-6`} stroke="#fff" strokeWidth={3} strokeLinecap="round" /> : null}
    {scratch > 0 ? <circle cx={-40} cy={-38} r={26 + Math.sin(t * 6) * 3} fill="none" stroke="#e53935" strokeWidth={4} /> : null}
  </g>
);

export const WiltedPlant: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d="M-22,0 L22,0 L30,-50 L-30,-50 Z" fill="#c0703a" stroke="#7a4220" strokeWidth={3} />
    <path d={`M0,-50 C2,-100 30,-110 ${46 + Math.sin(t * 1.3) * 3},-80`} stroke="#8a7a3a" strokeWidth={6} fill="none" />
    <path d={`M0,-60 C-6,-96 -34,-104 ${-44 + Math.sin(t * 1.1) * 3},-74`} stroke="#8a7a3a" strokeWidth={6} fill="none" />
    <ellipse cx={46} cy={-74} rx={14} ry={7} fill="#a8953f" transform="rotate(60,46,-74)" />
    <ellipse cx={-44} cy={-68} rx={14} ry={7} fill="#a8953f" transform="rotate(-60,-44,-68)" />
  </g>
);

export const Helmet: React.FC<{ghost?: boolean}> = ({ghost}) => (
  <g opacity={ghost ? 0.9 : 1}>
    <path d="M-50,0 C-54,-70 54,-70 50,0 Z" fill={ghost ? 'none' : '#fb8c00'} stroke={ghost ? '#555' : '#a35400'} strokeWidth={4} strokeDasharray={ghost ? '10 8' : undefined} />
    <rect x={-54} y={-6} width={108} height={12} rx={5} fill={ghost ? 'none' : '#a35400'} stroke={ghost ? '#555' : 'none'} strokeWidth={3} strokeDasharray={ghost ? '8 6' : undefined} />
    {ghost ? <text x={0} y={-22} fontFamily={FONT} fontWeight={900} fontSize={40} textAnchor="middle" fill="#555">?</text> : null}
  </g>
);

export const BrokenSandal: React.FC = () => (
  <g>
    <ellipse cx={0} cy={0} rx={18} ry={40} fill="#1e88e5" stroke="#0d4a8a" strokeWidth={3} />
    <path d="M-12,-6 Q0,-30 2,-24" stroke="#fff" strokeWidth={4} fill="none" />
    <path d="M12,-6 Q16,4 22,10" stroke="#fff" strokeWidth={4} fill="none" />
  </g>
);

export const MoneyFan: React.FC<{t: number; n?: number}> = ({t, n = 5}) => (
  <g>
    {Array.from({length: n}).map((_, i) => (
      <g key={i} transform={`rotate(${-40 + i * 16 + Math.sin(t * 9 + i) * 4})`}>
        <rect x={-10} y={-64} width={20} height={54} rx={2} fill="#7cc47f" stroke="#3d7a3f" strokeWidth={1.5} />
        <circle cx={0} cy={-38} r={5} fill="none" stroke="#3d7a3f" strokeWidth={1.5} />
      </g>
    ))}
  </g>
);

export const Meteor: React.FC<{t: number; t0: number; x0: number; y0: number; x1: number; y1: number; dur?: number}> = ({t, t0, x0, y0, x1, y1, dur = 1.4}) => {
  const k = clamp((t - t0) / dur);
  if (k <= 0 || k >= 1) return null;
  const x = x0 + (x1 - x0) * k;
  const y = y0 + (y1 - y0) * k;
  const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  return (
    <g transform={`translate(${x},${y}) rotate(${ang})`}>
      <path d="M0,-16 L-150,-4 L-150,4 L0,16 Z" fill="#ffcc80" opacity={0.7} />
      <circle r={22} fill="#8d6e63" stroke="#4e342e" strokeWidth={3} />
      <circle cx={-6} cy={-5} r={5} fill="#5d4037" />
      <circle cx={7} cy={6} r={4} fill="#5d4037" />
    </g>
  );
};

export const Moon: React.FC<{t: number}> = ({t}) => (
  <g>
    <circle r={60 + Math.sin(t * 2) * 4} fill="#fff9c4" opacity={0.35} />
    <circle r={44} fill="#fff59d" stroke="#e0c84a" strokeWidth={3} />
    <circle cx={-12} cy={-8} r={7} fill="#f0dc6a" />
    <circle cx={14} cy={10} r={5} fill="#f0dc6a" />
  </g>
);

export const Monitor: React.FC<{t: number; lines: string[]; red?: number}> = ({t, lines, red = 0}) => (
  <g>
    <rect x={-8} y={0} width={16} height={34} fill="#555" />
    <rect x={-40} y={30} width={80} height={10} rx={4} fill="#555" />
    <rect x={-95} y={-120} width={190} height={124} rx={8} fill="#263238" stroke="#111" strokeWidth={4} />
    <rect x={-85} y={-110} width={170} height={104} rx={4} fill={red > 0 ? '#3b1414' : '#0f2a3a'} />
    {lines.map((l, i) => (
      <text key={i} x={-78} y={-86 + i * 22} fontFamily="'DejaVu Sans Mono', monospace" fontWeight={700} fontSize={14} fill={i === 0 ? '#ffcc33' : red > 0 && i === lines.length - 1 ? '#ff6b6b' : '#a5d6ff'}>{l}</text>
    ))}
    <rect x={-78 + ((t * 40) % 150)} y={-20} width={8} height={14} fill="#a5d6ff" opacity={Math.sin(t * 8) > 0 ? 1 : 0} />
  </g>
);
