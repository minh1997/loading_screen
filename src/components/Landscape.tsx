import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS, HEIGHT, TAU, WIDTH } from "../constants";

const BULB_COLORS = ["#ff5a6e", "#ffd34d", "#5fd38d", "#6fb7ff", "#ff9bd2"];

/** Blinking bulbs: 90-frame cycle (divides 1800 → seamless loop). */
const bulbOn = (frame: number, i: number) => {
  const phase = (Math.floor(frame / 30) + i) % 3;
  return phase !== 0;
};

/* ------------------------------------------------------------------ */
/* Background: snowy mountains, small village, big Christmas tree, far hill */
/* ------------------------------------------------------------------ */
export const FarLandscape: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        <defs>
          <linearGradient id="mtn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e9e1f6" />
            <stop offset="1" stopColor="#b9a7d8" />
          </linearGradient>
          <linearGradient id="villageHill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d9d6f3" />
            <stop offset="1" stopColor="#b3b2e0" />
          </linearGradient>
          <linearGradient id="farHill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f4f2ff" />
            <stop offset="1" stopColor="#c6c9ec" />
          </linearGradient>
          <radialGradient id="windowGlow">
            <stop offset="0" stopColor="#ffd27a" stopOpacity="0.8" />
            <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="treeStarGlow">
            <stop offset="0" stopColor="#fff3b0" stopOpacity="1" />
            <stop offset="1" stopColor="#ffd34d" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Distant mountain range */}
        <path
          d="M0 760 L0 690 L120 640 L210 670 L330 590 L450 660 L560 620 L700 700 L820 650 L960 720 L1100 660 L1230 700 L1360 610 L1480 660 L1600 600 L1740 670 L1840 630 L1920 660 L1920 760 Z"
          fill="url(#mtn)"
          opacity={0.75}
        />
        {/* Snow caps */}
        <path
          d="M330 590 L300 604 L318 608 L334 600 L350 612 L372 604 Z M1360 610 L1334 624 L1352 628 L1366 620 L1382 630 L1398 624 Z M1600 600 L1574 614 L1592 618 L1606 610 L1624 620 L1640 612 Z"
          fill="#fff"
          opacity={0.8}
        />

        {/* Village hill */}
        <path
          d="M0 820 L0 770 Q240 735 520 760 Q760 780 980 770 Q1260 756 1500 772 Q1720 786 1920 760 L1920 820 Z"
          fill="url(#villageHill)"
        />

        {/* Village houses */}
        {[
          { x: 90, s: 0.9, c: "#b45a6a" },
          { x: 600, s: 0.75, c: "#7c6aa8" },
          { x: 690, s: 1, c: "#c27a5a" },
          { x: 1180, s: 0.7, c: "#6f8cb3" },
          { x: 1430, s: 0.95, c: "#b45a6a" },
          { x: 1540, s: 0.8, c: "#8a6fb0" },
          { x: 1820, s: 1, c: "#c27a5a" },
        ].map((h, i) => (
          <House key={i} x={h.x} y={790} s={h.s} color={h.c} frame={frame} i={i} />
        ))}

        {/* The village's big Christmas tree */}
        <ChristmasTree x={330} y={800} s={1} frame={frame} />

        {/* Far hill – running track for the miniature chase (y ≈ 812) */}
        <path
          d="M0 1080 L0 816 Q300 806 620 812 Q960 818 1300 810 Q1640 804 1920 814 L1920 1080 Z"
          fill="url(#farHill)"
        />
        <path
          d="M0 816 Q300 806 620 812 Q960 818 1300 810 Q1640 804 1920 814"
          stroke="#ffffff"
          strokeWidth={3}
          fill="none"
          opacity={0.8}
        />
      </svg>
    </AbsoluteFill>
  );
};

const House: React.FC<{ x: number; y: number; s: number; color: string; frame: number; i: number }> = ({
  x,
  y,
  s,
  color,
  frame,
  i,
}) => {
  const flicker = 0.85 + 0.15 * Math.sin((frame / 1800) * TAU * (3 + i) + i);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={0} cy={-34} r={58} fill="url(#windowGlow)" opacity={0.55 * flicker} />
      {/* chimney */}
      <rect x={14} y={-92} width={14} height={30} fill="#5b4a6e" />
      <rect x={11} y={-96} width={20} height={8} rx={3} fill="#fff" />
      {/* walls */}
      <rect x={-40} y={-60} width={80} height={60} fill={color} />
      <rect x={-40} y={-60} width={80} height={60} fill="#2b2050" opacity={0.18} />
      {/* roof */}
      <path d="M-52 -56 L0 -100 L52 -56 Z" fill="#5b4a6e" />
      <path d="M-56 -54 Q-30 -62 0 -104 Q30 -62 56 -54 Q50 -48 40 -54 Q20 -46 0 -84 Q-20 -46 -40 -54 Q-50 -48 -56 -54 Z" fill="#fff" />
      {/* warm windows */}
      <rect x={-28} y={-44} width={18} height={18} rx={2} fill={COLORS.warmLight} opacity={flicker} />
      <rect x={10} y={-44} width={18} height={18} rx={2} fill={COLORS.warmLight} opacity={flicker} />
      <path d="M-19 -44 V-26 M-28 -35 H-10 M19 -44 V-26 M10 -35 H28" stroke={color} strokeWidth={2} />
      {/* door */}
      <rect x={-8} y={-22} width={16} height={22} rx={6} fill="#4a3150" />
      {/* small wreath */}
      <circle cx={0} cy={-14} r={4} fill="none" stroke="#3aa36a" strokeWidth={2.2} />
    </g>
  );
};

export const ChristmasTree: React.FC<{ x: number; y: number; s: number; frame: number }> = ({ x, y, s, frame }) => {
  const tiers = [
    { w: 170, top: -150, bottom: -20 },
    { w: 135, top: -210, bottom: -100 },
    { w: 100, top: -262, bottom: -170 },
  ];
  const lights: { x: number; y: number }[] = [];
  // diagonal string of lights
  for (let row = 0; row < 5; row++) {
    for (let k = 0; k < 6; k++) {
      const yy = -40 - row * 44 - k * 4;
      const half = 75 - row * 14;
      const xx = -half + (k / 5) * half * 2;
      lights.push({ x: xx, y: yy });
    }
  }
  const glow = 0.75 + 0.25 * Math.sin((frame / 60) * TAU * 0.5);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-12} y={-24} width={24} height={26} fill="#6b4630" />
      {tiers.map((t, i) => (
        <g key={i}>
          <path
            d={`M0 ${t.top} L${t.w / 2} ${t.bottom} Q0 ${t.bottom + 14} ${-t.w / 2} ${t.bottom} Z`}
            fill={i % 2 === 0 ? COLORS.pine : "#327a63"}
          />
          <path
            d={`M0 ${t.top} L${t.w / 2} ${t.bottom} Q${t.w / 4} ${t.bottom + 10} 0 ${t.bottom + 7} Z`}
            fill={COLORS.pineDark}
            opacity={0.45}
          />
          {/* snow resting on the branches */}
          <path
            d={`M${-t.w / 2 + 6} ${t.bottom - 2} Q${-t.w / 4} ${t.bottom - 14} 0 ${t.bottom - 6} Q${t.w / 4} ${t.bottom - 16} ${t.w / 2 - 6} ${t.bottom - 3} Q${t.w / 4} ${t.bottom + 4} 0 ${t.bottom + 6} Q${-t.w / 4} ${t.bottom + 4} ${-t.w / 2 + 6} ${t.bottom - 2} Z`}
            fill="#fff"
            opacity={0.85}
          />
        </g>
      ))}
      {lights.map((l, i) => {
        const on = bulbOn(frame, i);
        const c = BULB_COLORS[i % BULB_COLORS.length];
        return (
          <g key={i}>
            {on && <circle cx={l.x} cy={l.y} r={8} fill={c} opacity={0.35} />}
            <circle cx={l.x} cy={l.y} r={3.6} fill={on ? c : "#5a4a5a"} />
          </g>
        );
      })}
      {/* tree-top star */}
      <circle cx={0} cy={-270} r={40 * glow} fill="url(#treeStarGlow)" opacity={0.9} />
      <path d={starPath(0, -270, 18, 8)} fill="#ffe066" stroke="#f2a900" strokeWidth={2} />
    </g>
  );
};

export const starPath = (cx: number, cy: number, R: number, r: number, points = 5) => {
  let d = "";
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? R : r;
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    d += `${i === 0 ? "M" : "L"}${(cx + Math.cos(a) * rad).toFixed(2)} ${(cy + Math.sin(a) * rad).toFixed(2)} `;
  }
  return d + "Z";
};

/* ------------------------------------------------------------------ */
/* Foreground: curved snowfield, pine trees on both sides               */
/* ------------------------------------------------------------------ */
export const NearGround: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        <defs>
          <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.35" stopColor="#e6ebfb" />
            <stop offset="1" stopColor="#aab8e6" />
          </linearGradient>
          <linearGradient id="groundShine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffd9e6" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffd9e6" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffd9e6" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* domed snow surface, like the original */}
        <path d="M0 1080 L0 910 Q620 852 1060 868 Q1560 884 1920 924 L1920 1080 Z" fill="url(#ground)" />
        <path d="M0 910 Q620 852 1060 868 Q1560 884 1920 924" stroke="url(#groundShine)" strokeWidth={10} fill="none" />
        {/* snow ripples */}
        <path d="M180 1010 Q360 990 560 1004" stroke="#c4cdef" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
        <path d="M1240 1040 Q1460 1018 1700 1036" stroke="#c4cdef" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
        <path d="M760 1060 Q900 1048 1040 1058" stroke="#c4cdef" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
        {/* sparkles on the snow */}
        {[220, 470, 830, 1120, 1390, 1650, 1830].map((x, i) => {
          const o = 0.5 + 0.5 * Math.sin((frame / 1800) * TAU * (5 + i) + i * 1.7);
          return <path key={i} d={starPath(x, 940 + (i % 3) * 40, 7, 1.8, 4)} fill="#fff" opacity={o} />;
        })}

        <Pine x={70} y={968} s={1.15} frame={frame} seed={1} />
        <Pine x={210} y={940} s={0.72} frame={frame} seed={2} />
        <Pine x={1860} y={990} s={1.25} frame={frame} seed={3} />
        <Pine x={1715} y={955} s={0.8} frame={frame} seed={4} />
      </svg>
    </AbsoluteFill>
  );
};

const Pine: React.FC<{ x: number; y: number; s: number; frame: number; seed: number }> = ({ x, y, s, frame, seed }) => {
  const tiers = [
    { w: 200, top: -170, bottom: -30 },
    { w: 160, top: -240, bottom: -120 },
    { w: 118, top: -300, bottom: -200 },
    { w: 70, top: -345, bottom: -270 },
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={90} ry={12} fill="#9fb0de" opacity={0.5} />
      <rect x={-14} y={-36} width={28} height={40} fill="#5b3b2e" />
      {tiers.map((t, i) => (
        <g key={i}>
          <path d={`M0 ${t.top} L${t.w / 2} ${t.bottom} Q0 ${t.bottom + 16} ${-t.w / 2} ${t.bottom} Z`} fill={COLORS.pineDark} />
          <path d={`M0 ${t.top} L${-t.w / 2} ${t.bottom} Q${-t.w / 4} ${t.bottom + 10} 0 ${t.bottom + 8} Z`} fill={COLORS.pine} />
          <path
            d={`M${-t.w / 2 + 4} ${t.bottom - 1} Q${-t.w / 4} ${t.bottom - 16} 0 ${t.bottom - 8} Q${t.w / 4} ${t.bottom - 18} ${t.w / 2 - 4} ${t.bottom - 2} Q${t.w / 4} ${t.bottom + 6} 0 ${t.bottom + 8} Q${-t.w / 4} ${t.bottom + 6} ${-t.w / 2 + 4} ${t.bottom - 1} Z`}
            fill="#fff"
          />
          {/* a few small bulbs */}
          {[-0.28, 0.05, 0.32].map((k, j) => {
            const idx = seed * 7 + i * 3 + j;
            const on = bulbOn(frame, idx);
            const c = BULB_COLORS[idx % BULB_COLORS.length];
            const bx = k * t.w * 0.8;
            const by = t.bottom - 26 - j * 6;
            return (
              <g key={j}>
                {on && <circle cx={bx} cy={by} r={11} fill={c} opacity={0.3} />}
                <circle cx={bx} cy={by} r={5} fill={on ? c : "#47404f"} />
              </g>
            );
          })}
        </g>
      ))}
      <path d={starPath(0, -350, 16, 7)} fill="#ffe066" stroke="#f2a900" strokeWidth={2} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* String of lights hanging across the top of the frame                 */
/* ------------------------------------------------------------------ */
export const Garland: React.FC = () => {
  const frame = useCurrentFrame();
  const swings = [
    { x0: -40, x1: 520, sag: 70 },
    { x0: 520, x1: 1180, sag: 60 },
    { x0: 1180, x1: 1960, sag: 80 },
  ];
  let idx = 0;
  return (
    <AbsoluteFill>
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        {swings.map((sw, si) => {
          const mid = (sw.x0 + sw.x1) / 2;
          const path = `M${sw.x0} 0 Q${mid} ${sw.sag * 2} ${sw.x1} 0`;
          const n = Math.round((sw.x1 - sw.x0) / 70);
          const bulbs: React.ReactNode[] = [];
          for (let k = 1; k < n; k++) {
            const t = k / n;
            const bx = (1 - t) * (1 - t) * sw.x0 + 2 * (1 - t) * t * mid + t * t * sw.x1;
            const by = 2 * (1 - t) * t * sw.sag * 2;
            const i = idx++;
            const on = bulbOn(frame + si * 10, i);
            const c = BULB_COLORS[i % BULB_COLORS.length];
            const sway = Math.sin((frame / 1800) * TAU * 6 + i) * 4;
            bulbs.push(
              <g key={k} transform={`translate(${bx} ${by}) rotate(${sway})`}>
                {on && <circle cx={0} cy={18} r={20} fill={c} opacity={0.28} />}
                <rect x={-4} y={0} width={8} height={8} rx={2} fill="#3c3a46" />
                <ellipse cx={0} cy={18} rx={7} ry={11} fill={on ? c : "#5a5262"} />
                <ellipse cx={-2} cy={14} rx={2} ry={4} fill="#fff" opacity={on ? 0.7 : 0.2} />
              </g>,
            );
          }
          return (
            <g key={si}>
              <path d={path} stroke="#2f4a3c" strokeWidth={4} fill="none" />
              {bulbs}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
