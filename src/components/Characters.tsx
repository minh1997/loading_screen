import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FAR_GROUND_Y, GROUND_Y, HEIGHT, WIDTH } from "../constants";
import { getGirlPose, getTargetPose, GirlPose } from "../timeline";
import { SantaGirl } from "./SantaGirl";
import { starPath } from "./Landscape";
import { TargetDefs, TargetKind, TARGETS } from "./targets/Targets";

/** Base character scale (height ≈ 232 × 1.25 ≈ 290px at 1080p). */
const GIRL_SCALE = 1.25;
const TRAIL_STEPS = 9;

/**
 * Draws the girl + target for one layer ("front" = foreground, "far" = miniature chase on the far hill).
 */
export const CharacterLayer: React.FC<{ layer: "front" | "far"; target: TargetKind }> = ({ layer, target }) => {
  const frame = useCurrentFrame();
  const girl = getGirlPose(frame);
  const tgt = getTargetPose(frame);
  const Target = TARGETS[target];
  const groundY = layer === "far" ? FAR_GROUND_Y : GROUND_Y;

  // sparkle trail behind the target
  const trail: React.ReactNode[] = [];
  if (tgt.visible && tgt.layer === layer) {
    for (let k = 1; k <= TRAIL_STEPS; k++) {
      const p = getTargetPose(frame - k * 3);
      if (!p.visible || p.layer !== layer) continue;
      const o = 1 - k / (TRAIL_STEPS + 1);
      const jitter = Math.sin(frame * 0.7 + k * 2.1) * 10 * p.scale;
      const size = (8 + (k % 3) * 4) * p.scale * o + 2;
      trail.push(
        <path
          key={k}
          d={starPath(p.x + jitter, p.y + Math.cos(k * 1.7 + frame * 0.3) * 12 * p.scale, size * 1.6, size * 0.35, 4)}
          fill={k % 2 ? "#fff7c2" : "#ffd34d"}
          opacity={o * 0.9}
        />,
      );
    }
  }

  return (
    <AbsoluteFill>
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={{ overflow: "visible" }}>
        <TargetDefs />

        {/* ground shadows */}
        {girl.visible && girl.layer === layer && (
          <Shadow x={girl.x} groundY={groundY} height={groundY - girl.y} w={70 * GIRL_SCALE * girl.scale} />
        )}
        {tgt.visible && tgt.layer === layer && (
          <Shadow x={tgt.x} groundY={groundY} height={groundY - tgt.y - 60 * tgt.scale} w={52 * tgt.scale} />
        )}

        {girl.visible && girl.layer === layer && (
          <>
            <g transform={`translate(${girl.x} ${girl.y}) scale(${GIRL_SCALE * girl.scale * girl.facing} ${GIRL_SCALE * girl.scale})`}>
              <SantaGirl
                frame={frame}
                running={girl.running}
                stride={girl.stride}
                leap={girl.leap}
                expression={girl.expression}
                turn={girl.turn}
              />
            </g>
            {girl.bubble && <Bubble pose={girl} />}
          </>
        )}
        {trail}
        {/* the target is drawn last so it always stays on top */}
        {tgt.visible && tgt.layer === layer && (
          <g
            transform={`translate(${tgt.x} ${tgt.y + 56 * tgt.scale}) scale(${tgt.scale * (1 + tgt.squash * 0.16)} ${
              tgt.scale * (1 - tgt.squash * 0.2)
            }) translate(0 -56)`}
          >
            <Target frame={frame} rotation={tgt.rotation} />
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

const Shadow: React.FC<{ x: number; groundY: number; height: number; w: number }> = ({ x, groundY, height, w }) => {
  const k = Math.max(0.35, 1 - Math.max(0, height) / 400);
  return <ellipse cx={x} cy={groundY + 2} rx={w * k} ry={w * 0.18 * k} fill="#6d79b8" opacity={0.28 * k} />;
};

/** "?" / "!" speech bubble that pops up above her head. */
const Bubble: React.FC<{ pose: GirlPose }> = ({ pose }) => {
  const pop = interpolate(pose.bubbleProgress, [0, 1], [0, 1], { easing: Easing.out(Easing.back(2.6)) });
  const s = GIRL_SCALE * pose.scale;
  const x = pose.x + 54 * s * pose.facing;
  const y = pose.y - 300 * s;
  const isQ = pose.bubble === "?";
  return (
    <g transform={`translate(${x} ${y}) scale(${pop * s})`}>
      <path
        d="M-34 -30 Q-34 -52 0 -52 Q34 -52 34 -30 L34 0 Q34 20 0 20 L-6 20 L-18 36 L-16 20 Q-34 18 -34 0 Z"
        fill="#fff"
        stroke="#7b6bb0"
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <text
        x={0}
        y={4}
        textAnchor="middle"
        fontSize={56}
        fontWeight={800}
        fontFamily="'Arial Rounded MT Bold', 'Nunito', Arial, sans-serif"
        fill={isQ ? "#6c5aa8" : "#e23b4a"}
      >
        {pose.bubble}
      </text>
    </g>
  );
};
