import React from "react";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { HEIGHT, TAU, WIDTH } from "../constants";

type Layer = "back" | "front";

const LAYER_CONFIG: Record<Layer, { count: number; size: [number, number]; cycles: [number, number]; blur: number; opacity: number }> = {
  back: { count: 110, size: [2, 5], cycles: [2, 3], blur: 0, opacity: 0.85 },
  front: { count: 26, size: [7, 13], cycles: [4, 6], blur: 2.5, opacity: 0.9 },
};

/**
 * Falling snow. Each flake falls a whole number of times over the full video,
 * so the loop has no visible jump.
 */
export const Snow: React.FC<{ layer: Layer }> = ({ layer }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const cfg = LAYER_CONFIG[layer];
  const t = frame / durationInFrames;

  const flakes = React.useMemo(
    () =>
      new Array(cfg.count).fill(0).map((_, i) => {
        const r = (k: string) => random(`snow-${layer}-${k}-${i}`);
        return {
          x: r("x") * WIDTH,
          y0: r("y"),
          size: cfg.size[0] + r("s") * (cfg.size[1] - cfg.size[0]),
          cycles: cfg.cycles[0] + Math.floor(r("c") * (cfg.cycles[1] - cfg.cycles[0] + 1)),
          wobble: 1 + Math.floor(r("w") * 4),
          amp: 10 + r("a") * 30,
          ph: r("p") * TAU,
          crystal: layer === "front" && r("k") > 0.5,
        };
      }),
    [cfg, layer],
  );

  return (
    <AbsoluteFill style={{ filter: cfg.blur ? `blur(${cfg.blur}px)` : undefined, opacity: cfg.opacity }}>
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        {flakes.map((f, i) => {
          const y = ((f.y0 + t * f.cycles) % 1) * (HEIGHT + 60) - 30;
          const x = f.x + Math.sin(t * TAU * f.wobble + f.ph) * f.amp;
          if (f.crystal) {
            const rot = (t * 360 * f.wobble) % 360;
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`} stroke="#fff" strokeWidth={2} strokeLinecap="round">
                {[0, 60, 120].map((a) => (
                  <line
                    key={a}
                    x1={-f.size * Math.cos((a * Math.PI) / 180)}
                    y1={-f.size * Math.sin((a * Math.PI) / 180)}
                    x2={f.size * Math.cos((a * Math.PI) / 180)}
                    y2={f.size * Math.sin((a * Math.PI) / 180)}
                  />
                ))}
              </g>
            );
          }
          return <circle key={i} cx={x} cy={y} r={f.size / 2} fill="#fff" />;
        })}
      </svg>
    </AbsoluteFill>
  );
};
