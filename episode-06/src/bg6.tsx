// Episode 6 vector sets (no bitmap backdrops). Insurer name is fictional.
import React from 'react';
import {FONT} from './props';
import {Monitor} from './props6';

export const INSURER = 'PT ASURANSI TENANG-TENANG AJA';

export const TitleBG6: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <radialGradient id="tg6" cx="0.5" cy="0.4" r="0.8">
        <stop offset="0" stopColor="#b3e5fc" />
        <stop offset="1" stopColor="#5c6bc0" />
      </radialGradient>
    </defs>
    <rect x={0} y={0} width={1280} height={720} fill="url(#tg6)" />
    <g transform={`translate(640,330) rotate(${t * 8})`} opacity={0.16}>
      {Array.from({length: 16}).map((_, i) => <path key={i} d="M0,0 L60,-900 L-60,-900 Z" fill="#fff" transform={`rotate(${i * 22.5})`} />)}
    </g>
    {Array.from({length: 14}).map((_, i) => {
      const y = ((i * 97 + t * 40) % 820) - 50;
      return <text key={i} x={(i * 173) % 1280} y={720 - y} fontFamily={FONT} fontWeight={900} fontSize={28} fill="#fff" opacity={0.35}>{['S&K*', '✗', 'Rp', 'DITOLAK'][i % 4]}</text>;
    })}
    <rect x={0} y={600} width={1280} height={120} fill="#3949ab" />
  </g>
);

// Pico's room. bx = beanbag centre x (null = no beanbag). night 0..1.
export const PicoRoom: React.FC<{t: number; bx?: number | null; night?: number; rain?: boolean; poster?: string}> = ({t, bx = 1010, night = 0, rain = false, poster = 'LIBUR = HIDUP'}) => (
  <g>
    <rect x={0} y={0} width={1280} height={720} fill="#e9e1f3" />
    {Array.from({length: 16}).map((_, i) => <rect key={i} x={i * 80} y={0} width={40} height={560} fill="#ded4ec" opacity={0.6} />)}
    <rect x={0} y={0} width={1280} height={720} fill="#1a2a55" opacity={night * 0.35} />
    {/* window */}
    <rect x={90} y={90} width={260} height={210} rx={8} fill={night > 0.5 || rain ? '#24305e' : '#bfe3ff'} stroke="#8a6a4a" strokeWidth={10} />
    {rain
      ? Array.from({length: 14}).map((_, i) => {
          const yy = 95 + ((i * 37 + t * 420) % 200);
          return <line key={i} x1={100 + ((i * 53) % 240)} y1={yy} x2={94 + ((i * 53) % 240)} y2={yy + 16} stroke="#9ecbff" strokeWidth={2.5} />;
        })
      : night > 0.5 ? (
        <g>
          <circle cx={300} cy={140} r={22} fill="#fff6c2" />
          {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={120 + i * 45} cy={130 + (i % 2) * 60} r={2.5 + 1.5 * Math.abs(Math.sin(t * 2 + i))} fill="#fff" />)}
        </g>
      ) : (
        <g>
          <ellipse cx={170 + ((t * 8) % 160)} cy={150} rx={40} ry={14} fill="#fff" opacity={0.9} />
          <ellipse cx={240 + ((t * 5) % 90)} cy={225} rx={30} ry={10} fill="#fff" opacity={0.8} />
        </g>
      )}
    <line x1={220} y1={90} x2={220} y2={300} stroke="#8a6a4a" strokeWidth={6} />
    <line x1={90} y1={195} x2={350} y2={195} stroke="#8a6a4a" strokeWidth={6} />
    <path d={`M70,80 Q${92 + Math.sin(t) * 4},200 78,320 L110,320 Q${100 + Math.sin(t) * 4},200 110,80 Z`} fill="#5c6bc0" />
    {/* poster + shelf */}
    <g transform={`translate(520,180) rotate(${-3 + Math.sin(t * 0.8) * 0.6})`}>
      <rect x={-80} y={-70} width={160} height={120} rx={6} fill="#ffcc33" stroke="#7a5a00" strokeWidth={4} />
      <text x={0} y={-16} fontFamily={FONT} fontWeight={900} fontSize={22} textAnchor="middle" fill="#1b1b1b">{poster.split(' = ')[0]}</text>
      <text x={0} y={20} fontFamily={FONT} fontWeight={900} fontSize={22} textAnchor="middle" fill="#e53935">{poster.includes(' = ') ? '= ' + poster.split(' = ')[1] : ''}</text>
    </g>
    <rect x={700} y={150} width={220} height={14} fill="#8a6a4a" />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={712 + i * 26} y={98 + (i % 2) * 6} width={20} height={52 - (i % 2) * 6} fill={['#3f7fd6', '#e66b2e', '#7cb342', '#ab47bc', '#fdd835', '#26c6da'][i]} />)}
    {/* wall clock */}
    <g transform="translate(1110,140)">
      <circle r={44} fill="#fff" stroke="#333" strokeWidth={5} />
      <line x1={0} y1={0} x2={Math.sin(t * 0.5) * 26} y2={-Math.cos(t * 0.5) * 26} stroke="#333" strokeWidth={5} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.sin(t * 3) * 36} y2={-Math.cos(t * 3) * 36} stroke="#e53935" strokeWidth={3} strokeLinecap="round" />
    </g>
    {/* floor */}
    <rect x={0} y={560} width={1280} height={160} fill="#b98d64" />
    {Array.from({length: 9}).map((_, i) => <line key={i} x1={0} y1={560 + i * 20} x2={1280} y2={560 + i * 20} stroke="#a47a52" strokeWidth={2} opacity={0.5} />)}
    <rect x={0} y={552} width={1280} height={10} fill="#8f6844" />
    <ellipse cx={640} cy={650} rx={380} ry={44} fill="#c0504d" opacity={0.35} />
    {bx !== null ? <Beanbag x={bx} /> : null}
    <rect x={0} y={0} width={1280} height={720} fill="#0b1030" opacity={night * 0.25} />
  </g>
);

export const Beanbag: React.FC<{x: number; y?: number}> = ({x, y = 640}) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx={0} cy={0} rx={150} ry={26} fill="#000" opacity={0.15} />
    <path d="M-140,0 C-160,-90 -90,-150 0,-150 C90,-150 160,-90 140,0 Z" fill="#ef6c57" stroke="#a53a2c" strokeWidth={4} />
    <path d="M-80,-90 q80,-40 160,0" stroke="#f7a594" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);

// front lip of the beanbag, drawn over a seated Pico's hips
export const BeanbagFront: React.FC<{x: number; y?: number}> = ({x, y = 640}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M-150,0 C-150,-40 -110,-64 -60,-56 C-20,-50 20,-50 60,-56 C110,-64 150,-40 150,0 Z" fill="#e35d48" stroke="#a53a2c" strokeWidth={4} />
  </g>
);

// call-centre office for the right split panel (x 640..1280)
export const CSOffice: React.FC<{t: number; sign?: number}> = ({t, sign = 0}) => (
  <g>
    <rect x={640} y={0} width={640} height={720} fill="#d9eef0" />
    {Array.from({length: 7}).map((_, i) => <rect key={i} x={680 + i * 90} y={0} width={4} height={560} fill="#c4e0e3" />)}
    <rect x={680} y={40} width={560} height={64} rx={10} fill="#00796b" />
    <text x={960} y={82} fontFamily={FONT} fontWeight={900} fontSize={24} textAnchor="middle" fill="#fff">{INSURER}</text>
    {/* blinds window */}
    <rect x={700} y={140} width={200} height={170} fill="#cfe8f5" stroke="#7a8da0" strokeWidth={5} />
    {Array.from({length: 9}).map((_, i) => <rect key={i} x={702} y={146 + i * 18} width={196} height={8} fill="#eef5f8" opacity={0.9} />)}
    {/* S&K poster that flashes when CS points at it */}
    <g transform={`translate(1130,210) rotate(${3 + Math.sin(t * 0.9) * 0.5}) scale(${1 + sign * 0.15})`}>
      <rect x={-90} y={-62} width={180} height={124} rx={8} fill={sign > 0.5 && Math.sin(t * 14) > 0 ? '#fff176' : '#ffffff'} stroke="#e53935" strokeWidth={5} />
      <text x={0} y={-16} fontFamily={FONT} fontWeight={900} fontSize={22} textAnchor="middle" fill="#e53935">SYARAT &amp;</text>
      <text x={0} y={14} fontFamily={FONT} fontWeight={900} fontSize={22} textAnchor="middle" fill="#e53935">KETENTUAN</text>
      <text x={0} y={44} fontFamily={FONT} fontWeight={900} fontSize={22} textAnchor="middle" fill="#1b1b1b">BERLAKU*</text>
    </g>
    <g transform={`translate(1220,520) rotate(${Math.sin(t * 1.4) * 2})`}>
      <rect x={-22} y={-10} width={44} height={50} rx={6} fill="#8d6e63" />
      <circle cx={0} cy={-34} r={26} fill="#66bb6a" />
      <circle cx={-18} cy={-18} r={16} fill="#43a047" />
    </g>
    <rect x={640} y={560} width={640} height={160} fill="#9fb3b8" />
    {Array.from({length: 8}).map((_, i) => <line key={i} x1={640 + i * 90} y1={560} x2={640 + i * 90 - 60} y2={720} stroke="#8aa0a5" strokeWidth={3} />)}
  </g>
);

// standing desk drawn IN FRONT of the CS (thin legs so her legs stay visible)
export const CSDesk: React.FC<{t: number; lines: string[]; red?: number; typing?: number}> = ({t, lines, red = 0, typing = 0}) => (
  <g>
    <g transform="translate(1135,486)"><Monitor t={t} lines={lines} red={red} /></g>
    <rect x={800} y={526} width={420} height={18} rx={6} fill="#eceff1" stroke="#90a4ae" strokeWidth={3} />
    <rect x={822} y={544} width={10} height={110} fill="#90a4ae" />
    <rect x={1190} y={544} width={10} height={110} fill="#90a4ae" />
    <rect x={850} y={512} width={150} height={16} rx={4} fill="#455a64" />
    {Array.from({length: 10}).map((_, i) => (
      <rect key={i} x={856 + i * 14} y={515 + (typing > 0 && Math.sin(t * 23 + i * 1.9) > 0.6 ? 2 : 0)} width={11} height={8} rx={2} fill="#cfd8dc" />
    ))}
    <g transform="translate(1040,520)">
      <rect x={-18} y={-28} width={30} height={30} rx={4} fill="#fff" stroke="#999" strokeWidth={2} />
      <path d="M12,-20 q12,0 12,10 q0,10 -12,8" stroke="#999" strokeWidth={3} fill="none" />
      <path d={`M-8,-34 q4,${-8 + Math.sin(t * 3) * 3} 0,-16`} stroke="#bbb" strokeWidth={2} fill="none" />
    </g>
  </g>
);

// split-screen phone call frame: left (Pico) and right (CS) are clipped halves
export const Split: React.FC<{t: number; left: React.ReactNode; right: React.ReactNode; ring?: number}> = ({t, left, right}) => (
  <g>
    <defs>
      <clipPath id="clipL"><rect x={0} y={0} width={636} height={720} /></clipPath>
      <clipPath id="clipR"><rect x={644} y={0} width={636} height={720} /></clipPath>
    </defs>
    <g clipPath="url(#clipL)">{left}</g>
    <g clipPath="url(#clipR)">{right}</g>
    <rect x={634} y={0} width={12} height={720} fill="#1b1b1b" />
    <g transform={`translate(640,360) rotate(${Math.sin(t * 5) * 6})`}>
      <circle r={30} fill="#1b1b1b" />
      <circle r={24} fill="#43a047" />
      <path d="M-11,-9 q-2,10 8,20 q4,4 9,2 l3,-5 l-7,-5 l-4,3 q-6,-4 -8,-10 l3,-4 l-5,-7 Z" fill="#fff" />
    </g>
  </g>
);

export const CalcStage: React.FC<{t: number; display: string; press: number}> = ({t, display, press}) => (
  <g>
    <rect x={0} y={0} width={1280} height={720} fill="#fff3e0" />
    {Array.from({length: 12}).map((_, i) => <circle key={i} cx={(i * 211) % 1280} cy={(i * 137) % 520} r={18 + (i % 3) * 8} fill="#ffe0b2" opacity={0.7 + 0.3 * Math.sin(t + i)} />)}
    <rect x={0} y={590} width={1280} height={130} fill="#d7b38a" />
    <rect x={0} y={584} width={1280} height={10} fill="#a9825a" />
    {/* giant calculator */}
    <g transform="translate(960,590)">
      <rect x={-210} y={-520} width={420} height={520} rx={36} fill="#2e3440" stroke="#1b1f27" strokeWidth={8} />
      <rect x={-180} y={-490} width={360} height={110} rx={12} fill="#b9e3b0" stroke="#5c7c55" strokeWidth={4} />
      <text x={165} y={-410} fontFamily="'DejaVu Sans Mono', monospace" fontWeight={700} fontSize={display.length > 11 ? 38 : 54} textAnchor="end" fill="#1f3a1a">{display}</text>
      {Array.from({length: 16}).map((_, i) => {
        const cx = -135 + (i % 4) * 90;
        const cy = -320 + Math.floor(i / 4) * 80;
        const active = i === press;
        return (
          <g key={i}>
            <rect x={cx - 36} y={cy - 28 + (active ? 6 : 0)} width={72} height={56} rx={12} fill={i % 4 === 3 ? '#f28c28' : active ? '#9aa3b5' : '#d8dee9'} stroke="#1b1f27" strokeWidth={3} />
            <text x={cx} y={cy + 12 + (active ? 6 : 0)} fontFamily={FONT} fontWeight={900} fontSize={30} textAnchor="middle" fill="#1b1f27">{['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'][i]}</text>
          </g>
        );
      })}
    </g>
  </g>
);
// screen-space centre of calculator key i (for aiming Pico's finger)
export const calcKey = (i: number): [number, number] => [960 - 135 + (i % 4) * 90, 590 - 320 + Math.floor(i / 4) * 80];

export const RainYard: React.FC<{t: number; night?: number}> = ({t, night = 0}) => (
  <g>
    <rect x={0} y={0} width={1280} height={720} fill={night > 0.5 ? '#1c2340' : '#5d6d7e'} />
    {Array.from({length: 5}).map((_, i) => (
      <ellipse key={i} cx={(i * 300 + t * 12) % 1500 - 100} cy={70 + (i % 2) * 40} rx={150} ry={46} fill={night > 0.5 ? '#2a3355' : '#7f8c99'} />
    ))}
    {Array.from({length: 7}).map((_, i) => (
      <g key={i} transform={`translate(${i * 200 - 40},0)`}>
        <rect x={0} y={260} width={170} height={300} fill={['#6b7a8a', '#56657a', '#7a8796'][i % 3]} />
        <rect x={30} y={310} width={40} height={40} fill={night > 0.5 && (i + Math.floor(t * 0.5)) % 3 ? '#ffe08a' : '#a9b6c4'} />
        <rect x={100} y={310} width={40} height={40} fill={night > 0.5 ? '#ffe08a' : '#a9b6c4'} opacity={0.8} />
      </g>
    ))}
    <rect x={0} y={560} width={1280} height={160} fill="#3e4a56" />
    {Array.from({length: 6}).map((_, i) => <ellipse key={i} cx={100 + i * 220} cy={640 + (i % 2) * 30} rx={70 + Math.sin(t * 3 + i) * 8} ry={10} fill="#8fa4b8" opacity={0.5} />)}
  </g>
);

// rain overlay (drawn over everything in the outdoor beat)
export const Rain: React.FC<{t: number; amt?: number}> = ({t, amt = 1}) => (
  <g opacity={amt}>
    {Array.from({length: 70}).map((_, i) => {
      const x = (i * 97.3) % 1300;
      const y = ((i * 53 + t * 900) % 760) - 40;
      return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 26} stroke="#cfe6ff" strokeWidth={2.5} opacity={0.75} />;
    })}
  </g>
);

export const PaperStage: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={0} y={0} width={1280} height={720} fill="#eceff1" />
    {Array.from({length: 18}).map((_, i) => (
      <rect key={i} x={(i * 151) % 1280} y={(i * 89) % 520} width={60} height={80} fill="#fff" stroke="#d5d9dc" strokeWidth={2} transform={`rotate(${(i * 23) % 40 - 20 + Math.sin(t * 0.6 + i) * 2},${(i * 151) % 1280},${(i * 89) % 520})`} opacity={0.7} />
    ))}
    <rect x={0} y={600} width={1280} height={120} fill="#b0bec5" />
    <rect x={0} y={594} width={1280} height={10} fill="#78909c" />
  </g>
);
