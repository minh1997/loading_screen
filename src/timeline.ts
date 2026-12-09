/**
 * Motion script (unit: frames @ 60fps, 1800 frames total = 30s).
 *
 *    0 – 120  Still scene, falling snow, "Now Loading" text.
 *  120 – 500  The target (star…) drops in from the top right, bounces to the left and leaves the frame.
 *  500 – 760  The Santa girl runs in from the right, chasing it.
 *  760 – 900  Loses track → stops, looks left and right, shows "?".
 *  830 – 960  The target comes back from the left and leaps over her head → "!".
 *  960 – 1420 Chase to the right (with one missed pounce); both leave the frame.
 * 1480 – 1800 Miniature chase on the far hill (right → left).
 *              Frame 0 is empty again, so the loop wraps cleanly.
 */
import { Easing, interpolate } from "remotion";
import { FAR_GROUND_Y, GROUND_Y, WIDTH } from "./constants";

export type Facing = 1 | -1; // 1 = facing right, -1 = facing left

export type Expression = "happy" | "look" | "surprised";

export interface GirlPose {
  visible: boolean;
  x: number;
  y: number; // feet position
  scale: number;
  facing: Facing;
  /** Head turn: 0 = face looks straight at the viewer, 1 = 3/4 view toward `facing`. */
  turn: number;
  running: boolean;
  /** 0..1 – pouncing (arms reaching out) */
  leap: number;
  expression: Expression;
  bubble: "" | "?" | "!";
  bubbleProgress: number; // 0..1, drives the pop-in animation
  /** run cycle speed (frames per stride) */
  stride: number;
  layer: "front" | "far";
}

export interface TargetPose {
  visible: boolean;
  x: number;
  y: number; // center of the object
  rotation: number;
  scale: number;
  facing: Facing;
  /** 0..1 – how much it is touching the ground (for the squash effect) */
  squash: number;
  layer: "front" | "far";
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ramp = (frame: number, input: number[], output: number[]) =>
  interpolate(frame, input, output, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });

/** When the girl flips direction, her head passes through the front view before turning the other way (no sudden snap). */
const turnThroughFront = (frame: number, base: number, flips: number[], halfWidth = 7) =>
  flips.reduce((t, f) => t * ramp(Math.abs(frame - f), [0, halfWidth], [0, 1]), base);

/** Several parabolic bounces between two points. */
const hop = (
  frame: number,
  start: number,
  end: number,
  x0: number,
  x1: number,
  hops: number,
  height: number,
  groundY: number,
) => {
  const p = clamp01((frame - start) / (end - start));
  const local = p * hops;
  const k = Math.min(Math.floor(local), hops - 1);
  const f = local - k;
  const h = height * (k % 2 === 0 ? 1 : 0.78);
  const y = groundY - 4 * f * (1 - f) * h;
  // squash amount when touching the ground
  const edge = Math.min(f, 1 - f);
  const squash = edge < 0.06 ? 1 - edge / 0.06 : 0;
  return { x: lerp(x0, x1, p), y, p, squash };
};

const OFF_LEFT = -260;
const OFF_RIGHT = WIDTH + 260;
const TARGET_LIFT = 62; // the object's center sits above the ground

export const getTargetPose = (frame: number): TargetPose => {
  const hidden: TargetPose = {
    visible: false,
    x: 0,
    y: 0,
    rotation: 0,
    scale: 1,
    facing: 1,
    squash: 0,
    layer: "front",
  };
  const g = GROUND_Y - TARGET_LIFT;

  // 1) Drop in from the top right corner
  if (frame >= 120 && frame < 190) {
    const p = (frame - 120) / 70;
    const x = lerp(WIDTH + 140, 1620, p);
    const y = lerp(260, g, Easing.in(Easing.quad)(p));
    return { ...hidden, visible: true, x, y, rotation: -p * 540, facing: -1 };
  }
  // 2) Bounce to the left and out of the frame
  if (frame >= 190 && frame < 500) {
    const h = hop(frame, 190, 500, 1620, OFF_LEFT, 6, 200, g);
    return {
      ...hidden,
      visible: true,
      x: h.x,
      y: h.y,
      rotation: -540 - (frame - 190) * 4,
      facing: -1,
      squash: h.squash,
    };
  }
  // 3) Come back from the left and leap over the girl's head (she stands at x=760)
  if (frame >= 830 && frame < 960) {
    if (frame < 900) {
      const h = hop(frame, 830, 900, OFF_LEFT, 480, 2, 150, g);
      return { ...hidden, visible: true, x: h.x, y: h.y, rotation: (frame - 830) * 5, squash: h.squash };
    }
    const h = hop(frame, 900, 960, 480, 1080, 1, 300, g);
    return { ...hidden, visible: true, x: h.x, y: h.y, rotation: 350 + (frame - 900) * 9, squash: h.squash };
  }
  // 4) Chase to the right
  if (frame >= 960 && frame < 1380) {
    // high jump dodging the girl's pounce (frames 1110–1180)
    if (frame >= 1110 && frame < 1180) {
      const h = hop(frame, 1110, 1180, 1460, 1720, 1, 320, g);
      return { ...hidden, visible: true, x: h.x, y: h.y, rotation: 890 + (frame - 960) * 6, squash: h.squash };
    }
    const seg = frame < 1110 ? hop(frame, 960, 1110, 1080, 1460, 3, 170, g) : hop(frame, 1180, 1380, 1720, OFF_RIGHT, 3, 170, g);
    return { ...hidden, visible: true, x: seg.x, y: seg.y, rotation: 890 + (frame - 960) * 6, squash: seg.squash };
  }
  // 5) Miniature chase on the far hill (right → left)
  if (frame >= 1480 && frame < 1770) {
    const s = 0.34;
    const h = hop(frame, 1480, 1770, WIDTH + 80, -80, 9, 120, FAR_GROUND_Y - TARGET_LIFT * s);
    return {
      ...hidden,
      visible: true,
      x: h.x,
      y: h.y,
      rotation: -(frame - 1480) * 5,
      scale: s,
      facing: -1,
      squash: h.squash,
      layer: "far",
    };
  }
  return hidden;
};

export const getGirlPose = (frame: number): GirlPose => {
  const base: GirlPose = {
    visible: false,
    x: 0,
    y: GROUND_Y,
    scale: 1,
    facing: -1,
    turn: 1,
    running: true,
    leap: 0,
    expression: "happy",
    bubble: "",
    bubbleProgress: 0,
    stride: 26,
    layer: "front",
  };

  // Run in from the right, slowing down on the way to x = 760
  if (frame >= 500 && frame < 760) {
    const p = (frame - 500) / 260;
    const x = interpolate(p, [0, 1], [OFF_RIGHT, 760], { easing: Easing.out(Easing.quad) });
    // while running the face is fully turned forward; it turns toward the viewer as she stops
    const turn = ramp(frame, [725, 760], [1, 0.55]);
    return { ...base, visible: true, x, facing: -1, turn, stride: p > 0.85 ? 34 : 26 };
  }
  // Stop and look around
  if (frame >= 760 && frame < 960) {
    let facing: Facing = -1;
    if (frame >= 800 && frame < 845) facing = 1;
    if (frame >= 845 && frame < 880) facing = -1;
    if (frame >= 900) facing = 1; // turn to follow the target that just jumped over
    const bubble: GirlPose["bubble"] = frame < 885 ? "?" : "!";
    const bubbleStart = frame < 885 ? 770 : 885;
    const surprised = frame >= 885;
    // looking around: head slightly turned; when startled she faces almost straight at the viewer
    const turnBase = ramp(frame, [878, 888, 898, 908], [0.55, 0.12, 0.12, 0.55]);
    const turn = turnThroughFront(frame, turnBase, [800, 845, 900]);
    // small hop when startled
    const jumpP = clamp01((frame - 885) / 22);
    const y = GROUND_Y - (frame >= 885 && frame < 907 ? 4 * jumpP * (1 - jumpP) * 60 : 0);
    return {
      ...base,
      visible: true,
      x: 760,
      y,
      facing,
      turn,
      running: false,
      expression: surprised ? "surprised" : "look",
      bubble: frame >= 770 && frame < 950 ? bubble : "",
      bubbleProgress: clamp01((frame - bubbleStart) / 14),
    };
  }
  // Chase to the right (+ the pounce)
  if (frame >= 960 && frame < 1420) {
    const x = interpolate(frame, [960, 1420], [760, OFF_RIGHT + 60]);
    const leapP = clamp01((frame - 1100) / 70);
    const leaping = frame >= 1100 && frame < 1170;
    const y = GROUND_Y - (leaping ? 4 * leapP * (1 - leapP) * 160 : 0);
    return {
      ...base,
      visible: true,
      x: leaping ? x + Math.sin(leapP * Math.PI) * 80 : x,
      y,
      facing: 1,
      turn: ramp(frame, [960, 978], [0.55, 1]),
      leap: leaping ? Math.sin(leapP * Math.PI) : 0,
      running: !leaping,
      stride: 22,
    };
  }
  // Miniature chase in the background
  if (frame >= 1510 && frame < 1800) {
    const x = interpolate(frame, [1510, 1800], [WIDTH + 80, -120]);
    return {
      ...base,
      visible: true,
      x,
      y: FAR_GROUND_Y,
      scale: 0.34,
      facing: -1,
      stride: 18,
      layer: "far",
    };
  }
  return base;
};
