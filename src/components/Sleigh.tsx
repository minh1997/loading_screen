import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { HEIGHT, TAU, WIDTH } from "../constants";

const START = 160;
const END = 760;

/** Bóng xe trượt tuyết + tuần lộc bay ngang qua mặt trăng (chi tiết nhỏ cho vui). */
export const Sleigh: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < START || frame > END) return null;
  const x = interpolate(frame, [START, END], [WIDTH + 200, -300]);
  const y = 210 + Math.sin(((frame - START) / 200) * TAU) * 26 - (frame - START) * 0.06;
  const gallop = Math.sin((frame / 8) * TAU);
  const fill = "#3a2f63";
  return (
    <AbsoluteFill>
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        <g transform={`translate(${x} ${y}) scale(0.55)`} opacity={0.85}>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${i * -70} ${Math.sin((frame / 8) * TAU + i) * 4})`}>
              {/* tuần lộc */}
              <ellipse cx={0} cy={0} rx={26} ry={11} fill={fill} />
              <path d="M-22 -4 L-34 -20 L-28 -22 L-18 -8 Z" fill={fill} />
              <circle cx={-34} cy={-22} r={7} fill={fill} />
              <path d="M-34 -28 L-30 -42 M-30 -36 L-24 -40 M-36 -28 L-42 -40 M-40 -36 L-46 -38" stroke={fill} strokeWidth={3} strokeLinecap="round" />
              <path
                d={`M-16 6 L${-24 - gallop * 8} 26 M-10 6 L${-14 + gallop * 8} 26 M14 6 L${8 - gallop * 8} 26 M20 6 L${26 + gallop * 8} 26`}
                stroke={fill}
                strokeWidth={4}
                strokeLinecap="round"
              />
              <path d="M24 -4 L34 -10" stroke={fill} strokeWidth={4} strokeLinecap="round" />
              {i === 2 && <circle cx={-41} cy={-22} r={4} fill="#ff4a5a" />}
            </g>
          ))}
          {/* dây cương */}
          <path d="M40 0 Q-20 10 -150 0" stroke={fill} strokeWidth={2} fill="none" transform="translate(150 0)" />
          {/* xe trượt */}
          <g transform="translate(130 4)">
            <path d="M-30 -24 L46 -24 Q60 -24 60 -6 L60 8 L-24 8 Q-40 8 -38 -8 Z" fill={fill} />
            <path d="M-46 20 L62 20 Q78 20 78 4" stroke={fill} strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d="M-20 8 L-20 20 M40 8 L40 20" stroke={fill} strokeWidth={4} />
            <circle cx={20} cy={-38} r={16} fill={fill} />
            <path d="M4 -24 L36 -24 L30 -50 L10 -50 Z" fill={fill} />
            <path d="M44 -26 Q50 -54 70 -40 Q60 -30 44 -26 Z" fill={fill} />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
