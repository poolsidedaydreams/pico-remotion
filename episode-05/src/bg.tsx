import React from 'react';
import {FONT} from './props';

const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const PRODUCT_COLS = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa', '#f06292', '#26c6da', '#ffffff'];

const Shelf: React.FC<{x: number; y: number; w: number; rows: number; seed: number}> = ({x, y, w, rows, seed}) => (
  <g>
    <rect x={x} y={y} width={w} height={rows * 78 + 20} fill="#c9ced8" stroke="#8e95a3" strokeWidth={3} />
    {Array.from({length: rows}).map((_, r) => (
      <g key={r}>
        {Array.from({length: Math.floor(w / 26)}).map((_, i) => {
          const h = 34 + rnd(seed + r * 50 + i) * 26;
          const c = PRODUCT_COLS[Math.floor(rnd(seed * 3 + r * 17 + i * 7) * PRODUCT_COLS.length)];
          return <rect key={i} x={x + 8 + i * 26} y={y + 14 + r * 78 + (60 - h)} width={21} height={h} rx={3} fill={c} stroke="#00000033" strokeWidth={1.5} />;
        })}
        <rect x={x} y={y + 74 + r * 78} width={w} height={10} fill="#eef0f4" stroke="#8e95a3" strokeWidth={2} />
      </g>
    ))}
  </g>
);

export const MinimarketInside: React.FC<{t: number; total?: string; lit?: number}> = ({t, total, lit = 0}) => (
  <g>
    <rect x={0} y={0} width={1280} height={720} fill="#f3efe6" />
    <rect x={0} y={0} width={1280} height={60} fill="#2f8f5b" />
    <text x={640} y={42} fontFamily={FONT} fontWeight={900} fontSize={30} textAnchor="middle" fill="#fff" letterSpacing={6}>MINIMARKET • BUKA 24 JAM</text>
    {[200, 520, 840, 1160].map((x) => <rect key={x} x={x - 70} y={64} width={140} height={10} rx={5} fill="#fffde7" opacity={0.9} />)}
    <Shelf x={20} y={130} w={300} rows={4} seed={1} />
    <Shelf x={340} y={130} w={170} rows={4} seed={9} />
    {/* fridge */}
    <rect x={530} y={110} width={200} height={360} rx={8} fill="#d6e4ef" stroke="#7a8da0" strokeWidth={4} />
    {Array.from({length: 4}).map((_, r) => (
      <g key={r}>
        {Array.from({length: 6}).map((_, i) => (
          <rect key={i} x={548 + i * 30} y={132 + r * 82} width={18} height={58} rx={6} fill={['#a8621b', '#43a047', '#1e88e5', '#e53935'][(r + i) % 4]} opacity={0.85} />
        ))}
        <rect x={536} y={192 + r * 82} width={188} height={6} fill="#9fb3c4" />
      </g>
    ))}
    <rect x={530} y={110} width={200} height={360} rx={8} fill="#ffffff" opacity={0.18 + 0.05 * Math.sin(t * 2)} />
    <line x1={630} y1={110} x2={630} y2={470} stroke="#7a8da0" strokeWidth={4} />
    {/* small book rack */}
    <rect x={750} y={250} width={110} height={220} fill="#b98a5a" stroke="#6b4a2a" strokeWidth={3} />
    {[0, 1, 2].map((r) => (
      <g key={r}>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={760 + i * 24} y={262 + r * 70} width={18} height={56} fill={['#3f7fd6', '#e66b2e', '#7cb342', '#ab47bc'][(r + i) % 4]} />)}
      </g>
    ))}
    {/* floor */}
    <rect x={0} y={470} width={1280} height={250} fill="#e7e2d6" />
    {Array.from({length: 12}).map((_, i) => <line key={i} x1={i * 120} y1={470} x2={i * 120 - 200} y2={720} stroke="#d2cbbb" strokeWidth={3} />)}
    {[520, 590, 680].map((y) => <line key={y} x1={0} y1={y} x2={1280} y2={y} stroke="#d2cbbb" strokeWidth={3} />)}
    {/* back wall right (behind cashier) */}
    <rect x={880} y={110} width={400} height={360} fill="#e8f1ea" />
    <rect x={910} y={140} width={340} height={120} rx={10} fill="#fff" stroke="#2f8f5b" strokeWidth={4} />
    <text x={1080} y={190} fontFamily={FONT} fontWeight={900} fontSize={28} textAnchor="middle" fill="#2f8f5b">PROMO HARI INI</text>
    <text x={1080} y={232} fontFamily={FONT} fontWeight={700} fontSize={22} textAnchor="middle" fill="#555">Belanja hemat, senyum tetap</text>
    {total !== undefined ? null : null}
    {lit > 0 ? <rect x={0} y={0} width={1280} height={720} fill="#fff" opacity={lit} /> : null}
  </g>
);

// cashier counter drawn in FRONT of the cashier
export const Counter: React.FC<{display: string; flash: number}> = ({display, flash}) => (
  <g>
    <rect x={880} y={440} width={380} height={150} rx={8} fill="#c48a52" stroke="#7a5230" strokeWidth={4} />
    <rect x={880} y={430} width={380} height={22} rx={6} fill="#e3b27c" stroke="#7a5230" strokeWidth={3} />
    <rect x={900} y={470} width={340} height={8} fill="#a8723f" />
    {/* register */}
    <rect x={1100} y={350} width={130} height={84} rx={8} fill="#3a3f4b" stroke="#1b1f27" strokeWidth={3} />
    <rect x={1112} y={362} width={106} height={40} rx={4} fill={flash > 0 ? '#d8ffd0' : '#9fd39a'} stroke="#3d6b3a" strokeWidth={2} />
    <text x={1214} y={391} fontFamily="'DejaVu Sans Mono', monospace" fontWeight={700} fontSize={display.length > 7 ? 17 : 20} textAnchor="end" fill="#173a14">{display}</text>
    <rect x={1150} y={330} width={10} height={24} fill="#3a3f4b" />
  </g>
);

export const Room: React.FC<{t: number; wall?: string; night?: number; bed?: boolean; desk?: boolean; lamp?: number; beanbag?: boolean; frame?: React.ReactNode}> = ({
  t, wall = '#f6e7d2', night = 0, bed = false, desk = false, lamp = 0, beanbag = false, frame,
}) => (
  <g>
    <rect x={0} y={0} width={1280} height={720} fill={wall} />
    <rect x={0} y={0} width={1280} height={720} fill="#1a2a55" opacity={night * 0.35} />
    {/* window */}
    <rect x={90} y={90} width={260} height={210} rx={8} fill={night > 0.5 ? '#24305e' : '#bfe3ff'} stroke="#8a6a4a" strokeWidth={10} />
    {night > 0.5 ? (
      <g>
        <circle cx={300} cy={140} r={22} fill="#fff6c2" />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={120 + i * 45} cy={130 + (i % 2) * 60} r={2.5 + 1.5 * Math.abs(Math.sin(t * 2 + i))} fill="#fff" />)}
      </g>
    ) : (
      <g>
        <ellipse cx={170 + ((t * 8) % 200)} cy={150} rx={40} ry={14} fill="#fff" opacity={0.9} />
        <ellipse cx={260 + ((t * 5) % 120)} cy={210} rx={30} ry={10} fill="#fff" opacity={0.8} />
      </g>
    )}
    <line x1={220} y1={90} x2={220} y2={300} stroke="#8a6a4a" strokeWidth={6} />
    <line x1={90} y1={195} x2={350} y2={195} stroke="#8a6a4a" strokeWidth={6} />
    {/* curtain */}
    <path d={`M70,80 Q${92 + Math.sin(t) * 4},200 78,320 L110,320 Q${100 + Math.sin(t) * 4},200 110,80 Z`} fill="#e07a5f" />
    {/* shelf with books */}
    <rect x={440} y={150} width={220} height={14} fill="#8a6a4a" />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={452 + i * 26} y={98 + (i % 2) * 6} width={20} height={52 - (i % 2) * 6} fill={['#3f7fd6', '#e66b2e', '#7cb342', '#ab47bc', '#fdd835', '#26c6da'][i]} />)}
    <g transform="translate(620,118)"><path d="M0,30 L-14,30 L-10,0 L10,0 L14,30 Z" fill="#c0703a" /><circle cx={0} cy={-8} r={14} fill="#66bb6a" /><circle cx={-10} cy={-16} r={10} fill="#43a047" /></g>
    {frame}
    {/* floor */}
    <rect x={0} y={560} width={1280} height={160} fill="#c99a6b" />
    {Array.from({length: 9}).map((_, i) => <line key={i} x1={0} y1={560 + i * 20} x2={1280} y2={560 + i * 20} stroke="#b4855a" strokeWidth={2} opacity={0.5} />)}
    <rect x={0} y={552} width={1280} height={10} fill="#a8784e" />
    {bed ? <Bed t={t} /> : null}
    {beanbag ? (
      <g>
        <ellipse cx={1010} cy={640} rx={210} ry={40} fill="#b88a5e" opacity={0.6} />
        <path d="M880,640 C860,560 920,500 1010,500 C1100,500 1160,560 1140,640 Z" fill="#9fb7c9" stroke="#6f889c" strokeWidth={4} />
        <path d="M930,560 q80,-40 160,0" stroke="#c4d6e4" strokeWidth={8} fill="none" strokeLinecap="round" />
        <g transform="translate(1210,560)"><rect x={-30} y={-20} width={60} height={80} rx={8} fill="#c0703a" /><circle cx={0} cy={-50} r={40} fill="#5cae5c" /><circle cx={-28} cy={-30} r={24} fill="#4a9a4a" /><circle cx={28} cy={-34} r={24} fill="#4a9a4a" /></g>
      </g>
    ) : null}
    {desk ? null : null}
    {lamp > 0 ? <circle cx={1100} cy={250} r={260} fill="#ffe9a8" opacity={0.15 * lamp} /> : null}
  </g>
);

// thin, tilted, saggy mattress
export const Bed: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={840} y={500} width={400} height={70} rx={6} fill="#8a5a33" stroke="#5a3a1f" strokeWidth={4} />
    <rect x={1210} y={380} width={30} height={190} rx={6} fill="#8a5a33" stroke="#5a3a1f" strokeWidth={4} />
    <path d="M846,486 Q1000,512 1206,470 L1206,500 Q1000,532 846,506 Z" fill="#e8eef6" stroke="#8e9bb0" strokeWidth={3} />
    <path d="M900,496 q20,-16 40,0" stroke="#8e9bb0" strokeWidth={2} fill="none" />
    <path d="M1060,489 q20,-16 40,0" stroke="#8e9bb0" strokeWidth={2} fill="none" />
    {/* popping spring */}
    <path d={`M1000,${500 - 6 - Math.abs(Math.sin(t * 3)) * 8} c6,-4 -6,-8 0,-12 c6,-4 -6,-8 0,-12`} stroke="#7d8696" strokeWidth={3} fill="none" />
    <ellipse cx={1160} cy={476} rx={40} ry={14} fill="#fff" stroke="#8e9bb0" strokeWidth={3} />
  </g>
);

export const Desk: React.FC<{lamp?: number}> = ({lamp = 1}) => (
  <g>
    <rect x={180} y={470} width={920} height={34} rx={6} fill="#9c6b3f" stroke="#5f3f22" strokeWidth={4} />
    <rect x={200} y={500} width={880} height={220} fill="#87582f" stroke="#5f3f22" strokeWidth={4} />
    <rect x={240} y={530} width={300} height={70} rx={6} fill="#7a4f29" stroke="#5f3f22" strokeWidth={3} />
    <rect x={740} y={530} width={300} height={70} rx={6} fill="#7a4f29" stroke="#5f3f22" strokeWidth={3} />
    <circle cx={390} cy={565} r={7} fill="#d4a85a" />
    <circle cx={890} cy={565} r={7} fill="#d4a85a" />
    {/* lamp */}
    <g transform="translate(1010,470)">
      <rect x={-34} y={-10} width={68} height={12} rx={4} fill="#c9a227" />
      <line x1={0} y1={-10} x2={-30} y2={-110} stroke="#c9a227" strokeWidth={7} />
      <path d="M-70,-120 L-10,-140 L0,-100 Z" fill="#c9a227" />
      <path d="M-60,-105 L-160,10 L60,10 L-2,-100 Z" fill="#fff3b0" opacity={0.25 * lamp} />
    </g>
  </g>
);

export const Storefront: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={0} y={0} width={1280} height={720} fill="#9fd4f5" />
    <ellipse cx={200 + ((t * 10) % 300)} cy={60} rx={70} ry={20} fill="#fff" opacity={0.9} />
    <rect x={120} y={80} width={1040} height={470} fill="#f2f2ee" stroke="#9a9a92" strokeWidth={4} />
    <rect x={120} y={80} width={1040} height={90} fill="#2f8f5b" />
    <text x={640} y={142} fontFamily={FONT} fontWeight={900} fontSize={54} textAnchor="middle" fill="#fff" letterSpacing={8}>MINIMARKET</text>
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={120 + i * 130} y={170} width={130} height={26} fill={i % 2 ? '#e53935' : '#fff'} />)}
    <rect x={180} y={220} width={330} height={300} fill="#cfe8f5" stroke="#7a8da0" strokeWidth={6} />
    <rect x={770} y={220} width={330} height={300} fill="#cfe8f5" stroke="#7a8da0" strokeWidth={6} />
    {[0, 1, 2].map((r) => [0, 1, 2, 3, 4, 5].map((i) => <rect key={r + '-' + i} x={200 + i * 50} y={250 + r * 90} width={36} height={50} fill={PRODUCT_COLS[(r * 3 + i) % 9]} opacity={0.7} />))}
    {[0, 1, 2].map((r) => [0, 1, 2, 3, 4, 5].map((i) => <rect key={'b' + r + '-' + i} x={790 + i * 50} y={250 + r * 90} width={36} height={50} fill={PRODUCT_COLS[(r * 5 + i) % 9]} opacity={0.7} />))}
    <rect x={540} y={230} width={200} height={320} fill="#b7dcef" stroke="#7a8da0" strokeWidth={6} />
    <line x1={640} y1={230} x2={640} y2={550} stroke="#7a8da0" strokeWidth={5} />
    <text x={640} y={300} fontFamily={FONT} fontWeight={900} fontSize={24} textAnchor="middle" fill="#2f8f5b">BUKA</text>
    <rect x={0} y={550} width={1280} height={170} fill="#cfcac0" />
    {Array.from({length: 11}).map((_, i) => <line key={i} x1={i * 128} y1={550} x2={i * 128} y2={720} stroke="#b5afa3" strokeWidth={3} />)}
    <line x1={0} y1={630} x2={1280} y2={630} stroke="#b5afa3" strokeWidth={3} />
  </g>
);

export const GateYard: React.FC<{t: number; gateOpen: number}> = ({t, gateOpen}) => (
  <g>
    <rect x={0} y={0} width={1280} height={720} fill="#a9dcf7" />
    <ellipse cx={900 + ((t * 9) % 300)} cy={70} rx={70} ry={20} fill="#fff" opacity={0.9} />
    {/* house */}
    <rect x={560} y={120} width={640} height={420} fill="#f3e3c3" stroke="#a88a5a" strokeWidth={4} />
    <path d="M520,130 L880,20 L1240,130 Z" fill="#c0503a" stroke="#7a2f20" strokeWidth={4} />
    <rect x={820} y={300} width={130} height={240} fill="#8a5a33" stroke="#5a3a1f" strokeWidth={4} />
    <rect x={620} y={220} width={140} height={110} fill="#bfe3ff" stroke="#8a6a4a" strokeWidth={6} />
    <rect x={1010} y={220} width={140} height={110} fill="#bfe3ff" stroke="#8a6a4a" strokeWidth={6} />
    {/* plants */}
    {[600, 1000, 1150].map((x, i) => (
      <g key={x} transform={`translate(${x},540) rotate(${Math.sin(t * 1.5 + i) * 2})`}>
        <circle cx={0} cy={-30} r={34} fill="#5cae5c" />
        <circle cx={-24} cy={-14} r={22} fill="#4a9a4a" />
        <circle cx={24} cy={-14} r={22} fill="#4a9a4a" />
      </g>
    ))}
    <rect x={0} y={540} width={1280} height={180} fill="#d9cdb4" />
    <rect x={0} y={530} width={480} height={190} fill="#c2b59a" />
    {/* fence wall left */}
    <rect x={0} y={300} width={470} height={240} fill="#e0d6c2" stroke="#9e927a" strokeWidth={4} />
    {Array.from({length: 6}).map((_, i) => <line key={i} x1={0} y1={340 + i * 34} x2={470} y2={340 + i * 34} stroke="#c9bda5" strokeWidth={3} />)}
    {/* gate posts and gate (bars drawn by GateFront in front of neighbour) */}
    <rect x={470} y={260} width={40} height={290} fill="#9e927a" stroke="#6e6450" strokeWidth={3} />
    <rect x={1210} y={260} width={40} height={290} fill="#9e927a" stroke="#6e6450" strokeWidth={3} />
    <text x={300} y={290} fontFamily={FONT} fontWeight={900} fontSize={22} fill="#6e6450">No. 7</text>
    {gateOpen ? null : null}
  </g>
);

export const GateFront: React.FC<{x0?: number; x1?: number}> = ({x0 = 510, x1 = 900}) => (
  <g>
    <rect x={x0} y={330} width={x1 - x0} height={12} fill="#3a3a3a" />
    <rect x={x0} y={500} width={x1 - x0} height={12} fill="#3a3a3a" />
    {Array.from({length: Math.floor((x1 - x0) / 36)}).map((_, i) => (
      <g key={i}>
        <line x1={x0 + 18 + i * 36} y1={320} x2={x0 + 18 + i * 36} y2={545} stroke="#3a3a3a" strokeWidth={7} />
        <circle cx={x0 + 18 + i * 36} cy={316} r={6} fill="#3a3a3a" />
      </g>
    ))}
  </g>
);

export const Garden: React.FC<{t: number; day: number}> = ({t, day}) => (
  <g>
    <rect x={0} y={0} width={1280} height={720} fill="#b9e4ff" />
    <circle cx={1100} cy={110} r={56} fill="#ffe082" />
    <circle cx={1100} cy={110} r={70 + Math.sin(t * 2) * 6} fill="#ffe082" opacity={0.3} />
    {Array.from({length: 16}).map((_, i) => (
      <g key={i}>
        <rect x={i * 84} y={330} width={60} height={160} rx={8} fill="#f0e2c6" stroke="#b9a37a" strokeWidth={3} />
      </g>
    ))}
    <rect x={0} y={380} width={1280} height={14} fill="#d9c49a" />
    <rect x={0} y={450} width={1280} height={14} fill="#d9c49a" />
    <rect x={0} y={490} width={1280} height={230} fill="#7a5638" />
    {Array.from({length: 30}).map((_, i) => <ellipse key={i} cx={(i * 97) % 1280} cy={530 + ((i * 53) % 170)} rx={10} ry={4} fill="#5e4129" />)}
    {[160, 300, 1080].map((x, i) => (
      <g key={x} transform={`translate(${x},500) rotate(${Math.sin(t * 2 + i) * 3})`}>
        <path d="M0,0 C-10,-40 -30,-60 -40,-70" stroke="#3f8f3f" strokeWidth={6} fill="none" />
        <path d="M0,0 C10,-50 30,-70 44,-80" stroke="#3f8f3f" strokeWidth={6} fill="none" />
        <ellipse cx={-40} cy={-72} rx={16} ry={8} fill="#5cae5c" />
        <ellipse cx={44} cy={-82} rx={16} ry={8} fill="#5cae5c" />
      </g>
    ))}
    {/* calendar */}
    <g transform="translate(1110,300)">
      <rect x={-60} y={-60} width={120} height={110} rx={8} fill="#fff" stroke="#555" strokeWidth={3} />
      <rect x={-60} y={-60} width={120} height={28} rx={8} fill="#e53935" />
      <text x={0} y={-39} fontFamily={FONT} fontWeight={900} fontSize={17} textAnchor="middle" fill="#fff">HARI KE</text>
      <text x={0} y={30} fontFamily={FONT} fontWeight={900} fontSize={52} textAnchor="middle" fill="#222">{day}</text>
    </g>
  </g>
);

// Street scrolling with camX. Lamps light up after `lampsOn`, school lights after schoolOn.
export const Street: React.FC<{t: number; camX: number; lampsOn: number; asphaltShine: number; schoolOn: number}> = ({t, camX, lampsOn, asphaltShine, schoolOn}) => {
  const par = (f: number) => -camX * f;
  return (
    <g>
      <defs>
        <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b3f7a" />
          <stop offset="0.6" stopColor="#c76b7a" />
          <stop offset="1" stopColor="#f5b26b" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1280} height={720} fill="url(#dusk)" />
      <circle cx={980} cy={330} r={60} fill="#ffcf8a" opacity={0.8} />
      {/* far houses */}
      <g transform={`translate(${par(0.3)},0)`}>
        {Array.from({length: 14}).map((_, i) => (
          <g key={i} transform={`translate(${i * 220 - 100},0)`}>
            <rect x={0} y={260} width={180} height={170} fill={['#5a4e7a', '#6a5a86', '#4e4570'][i % 3]} />
            <path d={`M-10,262 L90,${200 - (i % 2) * 20} L190,262 Z`} fill="#3e355c" />
            <rect x={30} y={300} width={36} height={30} fill={(i + Math.floor(t)) % 3 === 0 ? '#ffe08a' : '#8a7ab0'} />
            <rect x={110} y={300} width={36} height={30} fill="#ffe08a" opacity={0.8} />
          </g>
        ))}
        {/* school */}
        <g transform="translate(1300,0)">
          <rect x={0} y={200} width={420} height={230} fill="#d9c7a0" stroke="#7a6a4a" strokeWidth={4} />
          <rect x={150} y={150} width={120} height={60} fill="#d9c7a0" stroke="#7a6a4a" strokeWidth={4} />
          <text x={210} y={190} fontFamily={FONT} fontWeight={900} fontSize={22} textAnchor="middle" fill="#7a2f20">SEKOLAH</text>
          {Array.from({length: 8}).map((_, i) => <rect key={i} x={20 + (i % 4) * 100} y={230 + Math.floor(i / 4) * 90} width={70} height={50} fill={schoolOn > 0 ? '#ffe08a' : '#8a8070'} opacity={0.6 + 0.4 * schoolOn} />)}
          <line x1={360} y1={100} x2={360} y2={200} stroke="#555" strokeWidth={4} />
          <path d={`M360,100 L${400 + Math.sin(t * 4) * 4},${110} L360,120 Z`} fill="#e53935" />
          <path d={`M360,120 L${400 + Math.sin(t * 4 + 1) * 4},${130} L360,140 Z`} fill="#fff" />
        </g>
      </g>
      {/* sidewalk + road */}
      <rect x={0} y={430} width={1280} height={60} fill="#9a8f86" />
      <rect x={0} y={490} width={1280} height={230} fill="#2d2d33" />
      <rect x={0} y={490} width={1280} height={230} fill="#ffffff" opacity={0.06 + 0.12 * asphaltShine * (0.5 + 0.5 * Math.sin(t * 3))} />
      <g transform={`translate(${par(1) % 160},0)`}>
        {Array.from({length: 11}).map((_, i) => <rect key={i} x={i * 160} y={600} width={90} height={10} rx={3} fill="#f5f5f0" />)}
      </g>
      {/* street lamps */}
      <g transform={`translate(${par(0.8)},0)`}>
        {Array.from({length: 10}).map((_, i) => {
          const x = 200 + i * 380;
          const on = lampsOn > 0 && t > lampsOn + i * 0.35 ? 1 : 0;
          return (
            <g key={i}>
              {on ? <path d={`M${x - 10},210 L${x - 90},490 L${x + 70},490 Z`} fill="#ffe9a8" opacity={0.28} /> : null}
              <rect x={x - 5} y={200} width={10} height={250} fill="#3a3a3a" />
              <path d={`M${x},205 Q${x - 6},190 ${x - 30},192`} stroke="#3a3a3a" strokeWidth={6} fill="none" />
              <ellipse cx={x - 30} cy={200} rx={18} ry={8} fill={on ? '#fff4c2' : '#666'} />
              {on ? <circle cx={x - 30} cy={204} r={26} fill="#fff4c2" opacity={0.35} /> : null}
            </g>
          );
        })}
      </g>
    </g>
  );
};

export const TitleBG: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <radialGradient id="tg" cx="0.5" cy="0.4" r="0.8">
        <stop offset="0" stopColor="#ffe082" />
        <stop offset="1" stopColor="#ff8a65" />
      </radialGradient>
    </defs>
    <rect x={0} y={0} width={1280} height={720} fill="url(#tg)" />
    <g transform={`translate(640,330) rotate(${t * 8})`} opacity={0.18}>
      {Array.from({length: 16}).map((_, i) => <path key={i} d="M0,0 L60,-900 L-60,-900 Z" fill="#fff" transform={`rotate(${i * 22.5})`} />)}
    </g>
    {Array.from({length: 14}).map((_, i) => {
      const y = ((i * 97 + t * 40) % 820) - 50;
      return <text key={i} x={(i * 173) % 1280} y={720 - y} fontFamily={FONT} fontWeight={900} fontSize={28} fill="#fff" opacity={0.35}>{['Rp', '%', '11%'][i % 3]}</text>;
    })}
    <rect x={0} y={600} width={1280} height={120} fill="#e86b4a" />
  </g>
);
