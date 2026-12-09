import React from "react";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, HEIGHT, TAU, WIDTH } from "../constants";

/** Winter dusk sky: gradient, moon, twinkling stars, gently drifting pink clouds. */
export const Sky: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = frame / durationInFrames; // 0..1, periodic

  const stars = React.useMemo(
    () =>
      new Array(46).fill(0).map((_, i) => ({
        x: random(`star-x-${i}`) * WIDTH,
        y: Math.pow(random(`star-y-${i}`), 1.4) * 560,
        r: 3 + random(`star-r-${i}`) * 5,
        n: 2 + Math.floor(random(`star-n-${i}`) * 6),
        ph: random(`star-p-${i}`) * TAU,
        sparkle: random(`star-s-${i}`) > 0.72,
      })),
    [],
  );

  const sway = Math.sin(t * TAU) * 18;

  return (
    <AbsoluteFill>
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={COLORS.skyTop} />
            <stop offset="0.38" stopColor={COLORS.skyMid} />
            <stop offset="0.62" stopColor={COLORS.skyLow} />
            <stop offset="0.8" stopColor={COLORS.horizon} />
            <stop offset="1" stopColor="#fff1e6" />
          </linearGradient>
          <radialGradient id="moonGlow">
            <stop offset="0" stopColor="#fff6d8" stopOpacity="0.85" />
            <stop offset="0.35" stopColor="#fff0c8" stopOpacity="0.25" />
            <stop offset="1" stopColor="#fff0c8" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="cloud" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={COLORS.cloudTop} />
            <stop offset="1" stopColor={COLORS.cloudBottom} />
          </linearGradient>
          <radialGradient id="starGlow">
            <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width={WIDTH} height={HEIGHT} fill="url(#sky)" />

        {/* Crescent moon */}
        <circle cx={1500} cy={170} r={190} fill="url(#moonGlow)" />
        <mask id="crescent">
          <rect x={1400} y={70} width={200} height={200} fill="#000" />
          <circle cx={1500} cy={170} r={68} fill="#fff" />
          <circle cx={1534} cy={146} r={60} fill="#000" />
        </mask>
        <g mask="url(#crescent)">
          <circle cx={1500} cy={170} r={68} fill="#fff4d2" />
          <circle cx={1462} cy={196} r={10} fill="#f1dc9f" opacity={0.7} />
          <circle cx={1478} cy={140} r={6} fill="#f1dc9f" opacity={0.7} />
        </g>

        {/* Twinkling stars */}
        {stars.map((s, i) => {
          const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * TAU * s.n + s.ph));
          if (s.sparkle) {
            const r = s.r * (0.8 + tw * 0.9);
            return (
              <g key={i} transform={`translate(${s.x} ${s.y})`} opacity={tw}>
                <circle r={r * 2.2} fill="url(#starGlow)" opacity={0.5} />
                <path
                  d={`M0 ${-r * 2} Q${r * 0.25} ${-r * 0.25} ${r * 2} 0 Q${r * 0.25} ${r * 0.25} 0 ${r * 2} Q${-r * 0.25} ${r * 0.25} ${-r * 2} 0 Q${-r * 0.25} ${-r * 0.25} 0 ${-r * 2}Z`}
                  fill="#fffbe8"
                />
              </g>
            );
          }
          return <circle key={i} cx={s.x} cy={s.y} r={s.r * 0.45} fill="#fff" opacity={tw} />;
        })}

        {/* Layered pink clouds (like the original) */}
        <g transform={`translate(${sway} 0)`}>
          <Cloud x={-60} y={300} s={1.25} />
          <Cloud x={-120} y={70} s={0.8} flip />
        </g>
        <g transform={`translate(${-sway} 0)`}>
          <Cloud x={1560} y={330} s={1.5} flip />
          <Cloud x={1700} y={120} s={0.9} />
          <Cloud x={1640} y={455} s={0.75} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Rounded multi-tier cloud whose base stretches into a thin streak. */
const Cloud: React.FC<{ x: number; y: number; s: number; flip?: boolean }> = ({ x, y, s, flip }) => {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={0.92}>
      <path
        d="M-260 60 Q-120 52 -40 50 Q-60 20 -10 14 Q-6 -24 40 -26 Q60 -70 110 -62 Q150 -96 196 -60 Q240 -66 246 -24 Q290 -14 280 22 Q300 34 290 50 Q340 54 380 60 Q60 74 -260 60 Z"
        fill="url(#cloud)"
      />
      <path d="M-40 50 Q120 44 290 50" stroke="#ffd0d6" strokeWidth={3} fill="none" opacity={0.6} />
      <path d="M40 -26 Q80 -30 110 -62" stroke="#ffd3c4" strokeWidth={4} fill="none" opacity={0.5} />
    </g>
  );
};
