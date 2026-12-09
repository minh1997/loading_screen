import React from "react";
import { TAU } from "../../constants";
import { starPath } from "../Landscape";

export type TargetKind = "star" | "gingerbread" | "present";

interface TargetDrawProps {
  frame: number;
  rotation: number;
}

/** Smiling golden star – rolls along and leaves a sparkle trail. The default. */
export const LuckyStar: React.FC<TargetDrawProps> = ({ frame, rotation }) => {
  const pulse = 1 + Math.sin((frame / 20) * TAU) * 0.06;
  return (
    <g>
      <circle r={86 * pulse} fill="url(#targetGlow)" />
      <g transform={`rotate(${rotation})`}>
        <path d={starPath(0, 0, 58, 27)} fill="url(#starFill)" stroke="#e39a00" strokeWidth={5} strokeLinejoin="round" />
        <path d={starPath(0, 0, 42, 20)} fill="none" stroke="#fff6c2" strokeWidth={3} strokeLinejoin="round" opacity={0.7} />
        {/* cute face */}
        <ellipse cx={-11} cy={-2} rx={4.5} ry={6.5} fill="#5a3a1a" />
        <ellipse cx={11} cy={-2} rx={4.5} ry={6.5} fill="#5a3a1a" />
        <circle cx={-9.5} cy={-5} r={1.8} fill="#fff" />
        <circle cx={12.5} cy={-5} r={1.8} fill="#fff" />
        <path d="M-6 8 Q0 14 6 8" stroke="#5a3a1a" strokeWidth={3} strokeLinecap="round" fill="none" />
        <ellipse cx={-20} cy={8} rx={6} ry={3.5} fill="#ff9a7a" opacity={0.7} />
        <ellipse cx={20} cy={8} rx={6} ry={3.5} fill="#ff9a7a" opacity={0.7} />
      </g>
    </g>
  );
};

/** Runaway gingerbread cookie. */
export const Gingerbread: React.FC<TargetDrawProps> = ({ frame, rotation }) => {
  const tilt = Math.sin((rotation * Math.PI) / 180) * 12;
  const run = Math.sin((frame / 6) * Math.PI);
  const body = "#c27a3e";
  const edge = "#8a4f22";
  return (
    <g transform={`rotate(${tilt})`}>
      <circle r={80} fill="url(#targetGlow)" opacity={0.5} />
      {/* legs */}
      <g transform={`translate(-12 26) rotate(${run * 30})`}>
        <rect x={-10} y={0} width={20} height={34} rx={10} fill={body} stroke={edge} strokeWidth={3} />
      </g>
      <g transform={`translate(12 26) rotate(${-run * 30})`}>
        <rect x={-10} y={0} width={20} height={34} rx={10} fill={body} stroke={edge} strokeWidth={3} />
      </g>
      {/* tay */}
      <g transform={`translate(-26 -8) rotate(${70 + run * 25})`}>
        <rect x={-10} y={0} width={20} height={32} rx={10} fill={body} stroke={edge} strokeWidth={3} />
      </g>
      <g transform={`translate(26 -8) rotate(${-70 + run * 25})`}>
        <rect x={-10} y={0} width={20} height={32} rx={10} fill={body} stroke={edge} strokeWidth={3} />
      </g>
      {/* body + head */}
      <rect x={-28} y={-22} width={56} height={58} rx={24} fill={body} stroke={edge} strokeWidth={3} />
      <circle cx={0} cy={-40} r={27} fill={body} stroke={edge} strokeWidth={3} />
      {/* face + icing decorations */}
      <circle cx={-9} cy={-45} r={4} fill="#3a2416" />
      <circle cx={9} cy={-45} r={4} fill="#3a2416" />
      <path d="M-9 -33 Q0 -25 9 -33" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" fill="none" />
      <circle cx={0} cy={-8} r={5} fill="#e8283c" />
      <circle cx={0} cy={8} r={5} fill="#2f9a62" />
      <circle cx={0} cy={24} r={5} fill="#e8283c" />
      <path d="M-24 2 q4 -6 8 0 q4 6 8 0 M16 2 q4 -6 8 0" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M-46 -12 q4 -5 8 0 M38 -12 q4 -5 8 0" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Bouncing gift box; the lid pops up every time it lands. */
export const Present: React.FC<TargetDrawProps> = ({ frame, rotation }) => {
  const tilt = Math.sin((rotation * Math.PI) / 180) * 14;
  const lid = Math.max(0, Math.sin((frame / 10) * Math.PI)) * 10;
  return (
    <g transform={`rotate(${tilt})`}>
      <circle r={86} fill="url(#targetGlow)" opacity={0.6} />
      <rect x={-46} y={-26} width={92} height={74} rx={6} fill="#e23b4a" stroke="#a51f30" strokeWidth={4} />
      <rect x={-46} y={-26} width={30} height={74} fill="#fff" opacity={0.12} />
      <rect x={-9} y={-26} width={18} height={74} fill="#ffd34d" stroke="#d99a00" strokeWidth={2} />
      <g transform={`translate(0 ${-lid})`}>
        <rect x={-54} y={-46} width={108} height={24} rx={6} fill="#ef5060" stroke="#a51f30" strokeWidth={4} />
        <rect x={-9} y={-46} width={18} height={24} fill="#ffd34d" stroke="#d99a00" strokeWidth={2} />
        {/* bow */}
        <path d="M0 -46 Q-36 -84 -38 -54 Q-30 -40 0 -46 Z" fill="#ffd34d" stroke="#d99a00" strokeWidth={3} />
        <path d="M0 -46 Q36 -84 38 -54 Q30 -40 0 -46 Z" fill="#ffd34d" stroke="#d99a00" strokeWidth={3} />
        <circle cx={0} cy={-47} r={8} fill="#ffe27a" stroke="#d99a00" strokeWidth={3} />
      </g>
      {/* mischievous eyes */}
      <ellipse cx={-22} cy={8} rx={4.5} ry={6} fill="#3a1820" />
      <ellipse cx={22} cy={8} rx={4.5} ry={6} fill="#3a1820" />
      <path d="M-6 20 Q0 26 6 20" stroke="#3a1820" strokeWidth={3} strokeLinecap="round" fill="none" />
    </g>
  );
};

export const TargetDefs: React.FC = () => (
  <defs>
    <radialGradient id="targetGlow">
      <stop offset="0" stopColor="#fff4b0" stopOpacity="0.75" />
      <stop offset="0.45" stopColor="#ffe27a" stopOpacity="0.25" />
      <stop offset="1" stopColor="#ffe27a" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="starFill" cx="0.4" cy="0.35" r="0.75">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset="0.45" stopColor="#ffe066" />
      <stop offset="1" stopColor="#ffb800" />
    </radialGradient>
  </defs>
);

export const TARGETS: Record<TargetKind, React.FC<TargetDrawProps>> = {
  star: LuckyStar,
  gingerbread: Gingerbread,
  present: Present,
};
