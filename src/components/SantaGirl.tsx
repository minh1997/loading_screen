import React from "react";
import { TAU } from "../constants";
import type { Expression } from "../timeline";

/**
 * Cô bé chibi (tóc nâu dài, mái bằng, mắt "><", má hồng) – phiên bản Giáng sinh:
 * áo choàng Santa đỏ viền lông trắng, mũ Noel, khăn quàng xanh, găng tay và bốt nâu.
 *
 * Toạ độ: gốc (0,0) là điểm giữa hai bàn chân, nhìn sang phải (+x).
 * Cao khoảng 230 đơn vị.
 */

const C = {
  hair: "#54463f",
  hairDark: "#3a2f2a",
  hairLight: "#6e5d54",
  skin: "#ffece4",
  skinShade: "#f6d2c6",
  blush: "#ff8f9f",
  line: "#3a2a2e",
  coat: "#dd3545",
  coatDark: "#b0263a",
  fur: "#ffffff",
  furShade: "#e4e8f5",
  scarf: "#2f9a62",
  scarfDark: "#1f7149",
  stocking: "#3d3045",
  boot: "#7a4a2e",
  gold: "#ffcf4a",
  mouth: "#c63a48",
  tongue: "#ff8c96",
};

export interface SantaGirlProps {
  frame: number;
  running: boolean;
  stride: number;
  leap: number;
  expression: Expression;
}

export const SantaGirl: React.FC<SantaGirlProps> = ({ frame, running, stride, leap, expression }) => {
  const phi = (frame / stride) * TAU;
  const s = Math.sin(phi);

  let legFront = 0;
  let legBack = 0;
  let armFront = 0;
  let armBack = 0;
  let bob = 0;
  let lean = 0;
  let hairSway = 0;
  let tailSway = 0;

  if (leap > 0) {
    armFront = -150 * leap;
    armBack = -120 * leap;
    legFront = -35 * leap;
    legBack = 45 * leap;
    lean = 10 * leap;
    hairSway = 8 * leap;
    tailSway = 18 * leap;
  } else if (running) {
    legFront = s * 40;
    legBack = -s * 40;
    armFront = -s * 60;
    armBack = s * 60;
    bob = Math.abs(Math.sin(phi)) * 14;
    lean = 7;
    hairSway = Math.sin(phi * 2) * 3 + 4;
    tailSway = Math.sin(phi * 2) * 10 + 8;
  } else {
    const breathe = Math.sin((frame / 50) * TAU);
    armFront = -16 + breathe * 3;
    armBack = 14 - breathe * 3;
    bob = (breathe + 1) * 1.5;
    hairSway = breathe * 1.5;
    tailSway = breathe * 4;
  }

  const scarfWave = (k: number) => Math.sin((frame / (running ? 7 : 20)) + k) * (running ? 7 : 3);

  return (
    <g transform={`translate(0 ${-bob}) rotate(${lean} 0 -20)`}>
      {/* ---------- tóc sau ---------- */}
      <g transform={`rotate(${-hairSway} 0 -140)`}>
        <path
          d={`M-58 -150 Q-84 -96 -70 -44 L-58 -52 L-54 -36 L-42 -50 L-34 -34 L-24 -50 L-8 -46 L18 -48
             L34 -40 L40 -54 L54 -44 Q66 -92 60 -150 Z`}
          fill={C.hair}
          stroke={C.hairDark}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <path d="M-50 -120 Q-62 -86 -56 -58" stroke={C.hairDark} strokeWidth={2.5} fill="none" opacity={0.7} />
        <path d="M-34 -110 Q-40 -80 -34 -56" stroke={C.hairDark} strokeWidth={2} fill="none" opacity={0.5} />
      </g>

      {/* ---------- đuôi khăn quàng bay phía sau ---------- */}
      <path
        d={`M-6 -80 Q-34 ${-84 + scarfWave(0)} -58 ${-78 + scarfWave(1.2)} L-56 ${-64 + scarfWave(1.2)}
            Q-32 ${-70 + scarfWave(0.4)} -4 -68 Z`}
        fill={C.scarf}
        stroke={C.scarfDark}
        strokeWidth={2}
      />
      <path
        d={`M-58 ${-78 + scarfWave(1.2)} L-66 ${-80 + scarfWave(1.6)} M-57 ${-71 + scarfWave(1.2)} L-66 ${-71 + scarfWave(1.6)} M-56 ${-64 + scarfWave(1.2)} L-64 ${-62 + scarfWave(1.6)}`}
        stroke={C.scarfDark}
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* ---------- tay sau ---------- */}
      <Arm x={-14} y={-74} angle={armBack} back />

      {/* ---------- chân sau ---------- */}
      <Leg x={-7} y={-30} angle={legBack} back />

      {/* ---------- chân trước (vẽ trước áo để gấu áo che phần đùi) ---------- */}
      <Leg x={7} y={-30} angle={legFront} />

      {/* ---------- áo choàng Santa ---------- */}
      <path
        d="M-22 -80 Q-30 -50 -40 -26 Q0 -16 38 -26 Q30 -52 24 -80 Q0 -86 -22 -80 Z"
        fill={C.coat}
        stroke={C.coatDark}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <path d="M-22 -80 Q-30 -50 -40 -26 Q-24 -22 -12 -21 Q-16 -52 -10 -82 Z" fill={C.coatDark} opacity={0.55} />
      {/* thắt lưng */}
      <path d="M-30 -50 Q2 -44 31 -50 L33 -42 Q2 -36 -32 -42 Z" fill="#2c2530" />
      <rect x={4} y={-51} width={14} height={12} rx={2} fill="none" stroke={C.gold} strokeWidth={3.5} />
      {/* viền lông dọc trước ngực + gấu áo */}
      <path d="M12 -80 Q14 -60 14 -24" stroke={C.fur} strokeWidth={9} strokeLinecap="round" fill="none" />
      <path
        d="M-44 -30 Q0 -20 42 -30 Q46 -22 40 -15 Q0 -6 -42 -15 Q-48 -22 -44 -30 Z"
        fill={C.fur}
        stroke={C.furShade}
        strokeWidth={2}
      />
      <circle cx={-30} cy={-22} r={2} fill={C.furShade} />
      <circle cx={6} cy={-17} r={2} fill={C.furShade} />
      <circle cx={28} cy={-21} r={2} fill={C.furShade} />

      {/* ---------- đầu ---------- */}
      <Head expression={expression} hairSway={hairSway} tailSway={tailSway} frame={frame} />

      {/* ---------- khăn quàng cổ ---------- */}
      <path
        d="M-24 -84 Q2 -74 30 -84 Q34 -76 28 -70 Q2 -62 -24 -70 Q-30 -76 -24 -84 Z"
        fill={C.scarf}
        stroke={C.scarfDark}
        strokeWidth={2.5}
      />
      <path d="M-12 -80 L-12 -68 M4 -78 L4 -66 M18 -80 L18 -68" stroke="#fff" strokeWidth={3} opacity={0.85} />

      {/* ---------- tay trước ---------- */}
      <Arm x={22} y={-74} angle={armFront} />
    </g>
  );
};

const Arm: React.FC<{ x: number; y: number; angle: number; back?: boolean }> = ({ x, y, angle, back }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <path
      d="M-9 -2 Q-11 18 -8 30 L8 30 Q11 16 9 -2 Z"
      fill={back ? C.coatDark : C.coat}
      stroke={C.coatDark}
      strokeWidth={2.5}
      strokeLinejoin="round"
    />
    <rect x={-10} y={26} width={20} height={9} rx={4.5} fill={back ? C.furShade : C.fur} />
    {/* găng tay */}
    <ellipse cx={0} cy={41} rx={8.5} ry={8} fill={back ? C.scarfDark : C.scarf} stroke={C.scarfDark} strokeWidth={2} />
    <ellipse cx={6} cy={37} rx={3.5} ry={4} fill={back ? C.scarfDark : C.scarf} stroke={C.scarfDark} strokeWidth={1.5} />
  </g>
);

const Leg: React.FC<{ x: number; y: number; angle: number; back?: boolean }> = ({ x, y, angle, back }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <rect x={-6} y={-2} width={12} height={24} rx={5} fill={back ? "#2c2233" : C.stocking} />
    <path d="M-8 18 L8 18 Q18 20 19 29 Q10 33 -8 32 Z" fill={back ? "#5e3822" : C.boot} stroke="#4a2c1b" strokeWidth={2} strokeLinejoin="round" />
    <rect x={-9} y={14} width={18} height={7} rx={3.5} fill={back ? C.furShade : C.fur} />
  </g>
);

const Head: React.FC<{ expression: Expression; hairSway: number; tailSway: number; frame: number }> = ({
  expression,
  hairSway,
  tailSway,
}) => {
  return (
    <g>
      {/* lọn tóc hai bên (phía sau mặt) */}
      <path d="M-52 -134 Q-62 -96 -52 -62 L-44 -72 Q-46 -104 -40 -130 Z" fill={C.hair} stroke={C.hairDark} strokeWidth={2.5} strokeLinejoin="round" />

      {/* mặt */}
      <ellipse cx={8} cy={-112} rx={49} ry={45} fill={C.skin} stroke="#d9a99b" strokeWidth={2} />
      <path d="M-34 -132 Q8 -142 52 -132 Q8 -124 -34 -132 Z" fill={C.skinShade} opacity={0.8} />

      {/* má hồng + gạch chéo kiểu anime */}
      <ellipse cx={-18} cy={-92} rx={12} ry={7.5} fill={C.blush} opacity={0.75} />
      <ellipse cx={42} cy={-92} rx={11} ry={7.5} fill={C.blush} opacity={0.75} />
      <path d="M-24 -89 L-20 -96 M-18 -89 L-14 -96 M-12 -89 L-8 -96 M36 -89 L40 -96 M42 -89 L46 -96" stroke="#e46a7e" strokeWidth={1.6} strokeLinecap="round" />

      <Face expression={expression} />

      {/* tóc mái + đỉnh đầu */}
      <g transform={`rotate(${-hairSway * 0.3} 4 -150)`}>
        <path
          d={`M-54 -112 Q-62 -186 4 -190 Q70 -186 62 -112
             L56 -122 L52 -114 L46 -130 L38 -120 L30 -132 L22 -122 L14 -134 L6 -124 L-2 -134
             L-10 -122 L-18 -133 L-26 -121 L-34 -131 L-40 -118 L-46 -126 Z`}
          fill={C.hair}
          stroke={C.hairDark}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        {/* vệt sáng trên tóc */}
        <path d="M-26 -166 Q-6 -176 16 -172" stroke={C.hairLight} strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.9} />
        <path d="M-6 -150 L-8 -138 M14 -152 L12 -140 M30 -150 L30 -138" stroke={C.hairDark} strokeWidth={2} strokeLinecap="round" />
      </g>
      {/* lọn tóc trước (phía gần người xem) */}
      <path d="M62 -132 Q72 -94 62 -60 L54 -72 Q56 -102 50 -128 Z" fill={C.hair} stroke={C.hairDark} strokeWidth={2.5} strokeLinejoin="round" />

      {/* ---------- mũ Noel ---------- */}
      <g transform="rotate(-10 4 -170)">
        <g transform={`rotate(${tailSway} -4 -222)`}>
          <path d="M-8 -226 Q-52 -236 -70 -198 L-56 -192 Q-42 -214 4 -210 Z" fill={C.coat} stroke={C.coatDark} strokeWidth={2.5} strokeLinejoin="round" />
          <circle cx={-64} cy={-190} r={14} fill={C.fur} stroke={C.furShade} strokeWidth={2} />
        </g>
        <path d="M-46 -166 Q-40 -222 0 -228 Q36 -230 56 -170 Z" fill={C.coat} stroke={C.coatDark} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M-46 -166 Q-40 -222 0 -228 Q-14 -200 -12 -168 Z" fill={C.coatDark} opacity={0.45} />
        <rect x={-54} y={-176} width={118} height={22} rx={11} fill={C.fur} stroke={C.furShade} strokeWidth={2} />
        <circle cx={-34} cy={-166} r={2.5} fill={C.furShade} />
        <circle cx={0} cy={-163} r={2.5} fill={C.furShade} />
        <circle cx={34} cy={-166} r={2.5} fill={C.furShade} />
        {/* nhành ô rô trang trí */}
        <path d="M40 -178 q8 -12 18 -6 q-6 2 -6 8 q-6 -4 -12 -2 Z" fill="#2f9a62" />
        <path d="M40 -178 q-12 -8 -6 -18 q2 6 8 6 q-4 6 -2 12 Z" fill="#2f9a62" />
        <circle cx={40} cy={-178} r={4} fill="#e8283c" />
        <circle cx={45} cy={-182} r={3.5} fill="#e8283c" />
      </g>
    </g>
  );
};

const Face: React.FC<{ expression: Expression }> = ({ expression }) => {
  if (expression === "happy") {
    return (
      <g>
        {/* mắt >< */}
        <path d="M-17 -116 L-3 -107 L-17 -98" stroke={C.line} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M43 -116 L29 -107 L43 -98" stroke={C.line} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* miệng cười há to */}
        <path d="M2 -95 Q13 -92 24 -95 Q22 -76 13 -76 Q4 -76 2 -95 Z" fill={C.mouth} stroke="#8e2430" strokeWidth={1.8} strokeLinejoin="round" />
        <ellipse cx={13} cy={-81} rx={6} ry={3.5} fill={C.tongue} />
      </g>
    );
  }
  const big = expression === "surprised";
  return (
    <g>
      {[-9, 34].map((ex) => (
        <g key={ex}>
          <ellipse cx={ex} cy={-106} rx={big ? 8 : 7} ry={big ? 12 : 10} fill={C.line} />
          <ellipse cx={ex} cy={-102} rx={big ? 6 : 5} ry={big ? 6 : 5} fill="#7a4f6b" />
          <circle cx={ex + 2.5} cy={-111} r={3.2} fill="#fff" />
          <circle cx={ex - 2.5} cy={-100} r={1.6} fill="#fff" />
        </g>
      ))}
      {/* lông mày */}
      {big ? (
        <path d="M-18 -126 Q-9 -131 0 -127 M26 -127 Q34 -131 43 -126" stroke={C.hairDark} strokeWidth={2.5} strokeLinecap="round" fill="none" />
      ) : (
        <path d="M-18 -124 Q-9 -122 0 -125 M26 -125 Q34 -127 43 -122" stroke={C.hairDark} strokeWidth={2.5} strokeLinecap="round" fill="none" />
      )}
      {big ? (
        <ellipse cx={13} cy={-84} rx={6} ry={7} fill={C.mouth} stroke="#8e2430" strokeWidth={1.6} />
      ) : (
        <path d="M6 -86 Q10 -82 14 -86 Q18 -82 22 -86" stroke={C.line} strokeWidth={2.5} strokeLinecap="round" fill="none" />
      )}
    </g>
  );
};
